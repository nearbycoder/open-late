"""Listens the only way a script can: pitch, level, length, silence, and for speech the
words. usage: check.py inst|fx|voice DIR"""
import sys, json, glob, os, re, difflib
import numpy as np, soundfile as sf
NAMES = dict(zip(['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'], range(12)))
def midi(name): m = re.match(r'([A-G]#?)(\d)', name); return NAMES[m[1]] + 12 * (int(m[2]) + 1)
def load(p): a, sr = sf.read(p, always_2d=True); return a.mean(1), sr
def pitch(a, sr, near=None):
    """Harmonic-sum pitch over the loud part, in midi numbers."""
    e = np.convolve(a * a, np.ones(2400) / 2400, 'same'); s = int(np.argmax(e)); w = a[max(0, s - 2000):s + 40000]
    n = 1 << 18; S = np.abs(np.fft.rfft(w * np.hanning(len(w)), n)); f = np.fft.rfftfreq(n, 1 / sr)
    grid = np.arange(24, 100, .05) if near is None else np.arange(near - 14, near + 14, .02); best = (-1, 0)
    for m in grid:
        h = 440 * 2 ** ((m - 69) / 12); v = sum(np.interp(h * k, f, S) / k ** .6 for k in range(1, 7)) - .5 * sum(np.interp(h * (k - .5), f, S) for k in range(1, 5))
        if v > best[0]: best = (v, m)
    return best[1]
def shape(a, sr):
    db = lambda v: 20 * np.log10(max(v, 1e-7)); fr = np.abs(a[:len(a) // 480 * 480]).reshape(-1, 480).max(1); on = np.flatnonzero(fr > max(.02 * fr.max(), 1e-4))
    return dict(sec=round(len(a) / sr, 2), peak=round(db(np.abs(a).max()), 1), rms=round(db(np.sqrt((a * a).mean())), 1), lead=round(on[0] * .01, 2) if len(on) else -1, tail=round((len(fr) - on[-1]) * .01, 2) if len(on) else -1, clip=int((np.abs(a) > .999).sum()))
if __name__ == '__main__':
    kind, d = sys.argv[1:3]
    if kind == 'voice':
        import mlx_whisper
        script = json.load(open(sys.argv[3])); bad = 0; norm = lambda s: re.sub(r"[^a-z0-9 ]", '', s.lower().replace('’', "'").replace('-', ' ')).split()
        for key, (who, text) in script.items():
            p = f'{d}/{key}.flac'
            if not os.path.exists(p): print('MISSING', key); continue
            a, sr = load(p); heard = mlx_whisper.transcribe(p, path_or_hf_repo='mlx-community/whisper-small.en-mlx')['text']
            r = difflib.SequenceMatcher(None, norm(text), norm(heard)).ratio(); s = shape(a, sr)
            if r < .97 or s['clip'] or s['lead'] > .5 or s['tail'] > .8: bad += 1; print(f'{key:7} {r:.2f} {s}\n   want {text}\n   got {heard}')
        print('checked', len(script), 'flagged', bad)
    else:
        for p in sorted(glob.glob(d + '/*.flac')):
            a, sr = load(p); n = os.path.basename(p)[:-5]; m = re.search(r'-([A-G]#?\d)$', n); extra = ''
            if m: q = pitch(a, sr, midi(m[1])); extra = f' want {midi(m[1])} got {q:.2f} ({q - midi(m[1]):+.2f})'
            print(f'{n:14}', shape(a, sr), extra)
