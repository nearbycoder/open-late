"""Renders the tunes to stems. usage: music.py SAMPLES OUT_DIR [MIX_DIR]"""
import json, os, subprocess, sys
import numpy as np, soundfile as sf
from concurrent.futures import ProcessPoolExecutor
from scipy.signal import lfilter
from band import RATE, Samples
import tunes
ROLL = .1   # seconds of the loop copied before and after itself, so encoders can't put a click in the seam

def lufs(a):
    """ITU-R BS.1770 integrated loudness of one channel at 48 kHz."""
    k = lfilter([1, -2, 1], [1, -1.99004745483398, .99007225036621], lfilter([1.53512485958697, -2.69169618940638, 1.19839281085285], [1, -1.69065929318241, .73248077421585], a))
    n, h = int(.4 * RATE), int(.1 * RATE); c = np.concatenate([[0], np.cumsum(k * k)]); e = (c[n::h] - c[:-n:h][:len(c[n::h])]) / n; g = lambda x: -.691 + 10 * np.log10(max(x, 1e-12))
    e = e[e > 10 ** ((-70 + .691) / 10)]
    if not len(e): return -99.
    e = e[e > e.mean() / 10]; return float(g(e.mean()))
def encode(a, path, kbps=64):
    sf.write(path + '.wav', a, RATE, subtype='FLOAT'); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', path + '.wav', '-ac', str(1 if a.ndim == 1 else 2), '-b:a', f'{kbps}k', '-map_metadata', '-1', path], check=True); os.remove(path + '.wav')
def render(job):
    make, samples, out, mixes = job; t = make(Samples(samples)); parts = t.finish(dict(bass=.06, drums=.14, vibes=.3, trumpet=.34, clarinet=.3, hands=.3)); mix = 0; report = []
    for k, a in parts.items():
        a = a * 10 ** ((tunes.LEVEL[k] - lufs(a)) / 20); parts[k] = np.tanh(a * 1.1) / 1.1
    total = sum(parts.values()); gain = 10 ** ((-17 - lufs(total)) / 20)
    for k, a in parts.items():
        a *= gain; r = int(ROLL * RATE); encode(np.concatenate([a[-r:], a, a[:r]]), f'{out}/{t.name}-{k}.mp3', 56 if k in ('bass', 'drums', 'hands', 'guitar') else 64)
        report.append(f'{k} {lufs(a):.1f}/{np.abs(a).max():.2f}')
    total *= gain; print(f'{t.name:6} {t.length / RATE:.1f}s mix {lufs(total):.1f} LUFS peak {np.abs(total).max():.2f} seam {abs(total[0] - total[-1]):.4f} |', ', '.join(report))
    if mixes: encode(total / max(1, np.abs(total).max()), f'{mixes}/{t.name}.mp3', 128)
    return t.name, dict(length=t.length / RATE, bpm=t.bpm, bar=t.bar, swing=t.swing, roll=ROLL, players=sorted(parts), chords=[[round(at, 2), sorted({c['root'], *c['tones']})] for at, _, c in t.prog])
if __name__ == '__main__':
    samples, out = sys.argv[1:3]; mixes = sys.argv[3] if len(sys.argv) > 3 else None; os.makedirs(out, exist_ok=True); mixes and os.makedirs(mixes, exist_ok=True)
    with ProcessPoolExecutor(4) as pool: book = dict(pool.map(render, [(m, samples, out, mixes) for m in tunes.TUNES]))
    open(f'{out}/tunes.json', 'w').write(json.dumps(book, separators=(',', ':')))
