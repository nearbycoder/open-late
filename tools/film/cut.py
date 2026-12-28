"""Joins the shots, lays the tune, the narration and the game's own sounds under them, and writes
both films, the captions and the transcript.
usage: cut.py SHOTS_DIR RAW_DIR SCORE.wav OUT_DIR"""
import json, os, subprocess, sys
import numpy as np, soundfile as sf
here = os.path.dirname(os.path.abspath(__file__)); root = os.path.join(here, '..', '..')
shots_dir, raw, score, out = sys.argv[1:5]
sound = f'{root}/docs/play/sound'
sys.path.insert(0, f'{root}/tools/audio'); sys.argv = ['effects.py', raw, '/dev/null']
from band import RATE, highpass, loudest, lowpass
from music import lufs
src = open(f'{root}/tools/audio/effects.py').read().split('\nlines = ')[0]; fx = {}; exec(compile(src, 'effects', 'exec'), fx)   # only its tools: the rooms and the wireless
plan = json.load(open(f'{shots_dir}/shots.json')); shots = plan['shots']; total = max(s['from'] + s['seconds'] for s in shots.values())
# When each line is said, and what it is.
SAY = [(.75, 'trailer1', 'Twenty past nine, on a street that has been dark for eleven years.'), (6.75, 'trailer2', 'Somebody has just lit a burner.'),
       (9.05, 'trailer3', 'Draw one line, any shape you like. Throw the switch, and see who looks up.'), (18.5, 'trailer4', 'Red, if they are hungry. Blue, if they are tired. Gold, if they feel like dancing.'),
       (27.85, 'trailer5', 'One light makes a corner. Five in a row make a night out.'), (34.75, 'trailer6', 'Then the trams come back. And the ferry. And, good heavens, a queue.'),
       (51.0, 'trailer7', 'They remember the way, you know. They only needed something to walk towards.'), (57.6, 'trailer8', 'Open Late. Bend the light. Bring them back.')]
n = int(total * RATE); mix = np.zeros((n, 2)); db = lambda v: 10 ** (v / 20)
def put(a, at, gain=1., pan=0.):
    i = int(at * RATE)
    if i >= n: return
    a = a[:n - i]; p = (pan + 1) * np.pi / 4; mix[i:i + len(a), 0] += a * gain * np.cos(p) * 1.2; mix[i:i + len(a), 1] += a * gain * np.sin(p) * 1.2
# Weather and people, joined at every cut.
def bed(name, at, seconds, level):
    a = fx['loop'](name, level); k = int(seconds * RATE) + RATE // 2; a = np.tile(a, k // len(a) + 1)[:k].copy(); f = RATE // 4; a[:f] *= np.linspace(0, 1, f); a[-f:] *= np.linspace(1, 0, f); put(a, max(0, at - .12))
bed('rain', 0, total, -33)
for k, s in shots.items():
    for name, level in dict(bend=[('torch', -31)], red=[('crowd1', -33)], blue=[('crowd1', -35)], gold=[('kitchen', -34)], parade=[('crowd2', -29)], tram=[('crowd1', -35)], ferry=[('water', -31), ('crowd1', -33)], queue=[('crowd2', -29), ('water', -34)], hang=[('crowd1', -32)], square=[('crowd2', -31)], works=[('crowd2', -29)], crowd=[('crowd2', -28)]).get(k, []): bed(name, s['from'], s['seconds'], level)
# Whatever the game played while it was being filmed, at the frame it played it.
desk = json.load(open(f'{sound}/desk.json')); strip, _ = sf.read(subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{sound}/hits.mp3', '-ar', str(RATE), '-ac', '1', f'{shots_dir}/hits.wav'], check=True) and f'{shots_dir}/hits.wav')
skip = {'tick', 'coin', 'tuned', 'no'}; used = 0
def hit(name, at, gain=1.):
    global used
    if name not in desk['hits']: return
    a, d = desk['hits'][name]; put(strip[int(a * RATE):int((a + d) * RATE)].copy(), at, gain); used += 1
for k, s in shots.items():
    path = f'{shots_dir}/{k}.json'
    if not os.path.exists(path): continue
    log = json.load(open(path)); first = log['sounds'][0][0] if log['sounds'] else 0; end = max([f for f, *_ in log['sounds']] + [0]); began = log.get('began', 0); last = {}
    for frame, name, o in log['sounds']:
        t = (frame - began) / log['fps']
        if t < 0 or t > s['seconds'] or name in skip or t - last.get(name, -9) < .12: continue
        last[name] = t; hit(name, s['from'] + t, (o.get('gain', 1) or 1) * (1.15 if k == 'bend' else .5))
T = shots['title']['from']
for name, at, gain in (('ignite', T + .05, .8), ('bend', T + .7, .7), ('creak', T + 1.6, .6), ('seal', T + 2.7, .7), ('strike', T + 3.55, 1.1), ('bell', T + 5.6, .5), ('tram', shots['tram']['from'], .9), ('ferry', shots['ferry']['from'] + .3, .8), ('applause', shots['works']['from'] + .4, .5)): hit(name, at, gain)
# The Night Owl, and everybody else making way.
tune, _ = sf.read(score, always_2d=True); tune = np.pad(tune, ((0, max(0, n - len(tune))), (0, 0)))[:n]; duck = np.ones(n); cues = []; voice = np.zeros((n, 2))
def say(a, at): i = int(at * RATE); voice[i:i + len(a)] += a[:n - i, None] * .85
for at, key, text in SAY:
    a = fx['speech'](key, 'owl') * db(4); say(a, at); i, j = int((at - .18) * RATE), int((at + len(a) / RATE + .1) * RATE); duck[max(0, i):j] = db(-12); cues.append((at, at + len(a) / RATE, text))
w = int(.16 * RATE); duck = np.convolve(np.pad(duck, w, mode='edge'), np.hanning(2 * w + 1) / np.hanning(2 * w + 1).sum(), 'same')[w:-w]
mix = mix * (.35 + .65 * duck)[:, None] + voice; mix += tune * duck[:, None] * db(1)
f = int(1.1 * RATE); mix[-f:] *= np.linspace(1, 0, f)[:, None] ** 1.5
mix *= db(-19 - lufs(mix.mean(1))); over = np.abs(mix).max(); mix = np.where(np.abs(mix) > .7, np.sign(mix) * (.7 + .22 * np.tanh((np.abs(mix) - .7) / .22)), mix); sf.write(f'{shots_dir}/mix.wav', mix, RATE, subtype='PCM_24')
heard = float([l for l in subprocess.run(['ffmpeg', '-i', f'{shots_dir}/mix.wav', '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr.split('\n') if ' I: ' in l][-1].split()[1]); mix *= db(-16 - heard); sf.write(f'{shots_dir}/mix.wav', mix, RATE, subtype='PCM_24')
print(f'{total:.1f} s, {used} effects, peak before the limiter {over:.2f}')
os.makedirs(out, exist_ok=True)
if os.environ.get('SOUND_ONLY'): sys.exit()
stamp = lambda t: f'00:{int(t // 60):02d}:{t % 60:06.3f}'; lines = ['WEBVTT', '']
for a, b, text in cues: lines += [f'{stamp(a)} --> {stamp(b + .25)}', text, '']
open(f'{out}/trailer.vtt', 'w').write('\n'.join(lines)); open(f'{out}/trailer.txt', 'w').write('Open Late, the trailer. The Night Owl, a voice on the radio, says all of it.\n\n' + open(f'{here}/transcript.txt').read())
order = sorted(shots, key=lambda k: shots[k]['from']); ins = sum((['-i', f'{shots_dir}/{k}.mp4'] for k in order), []); m = len(order)
# Each shot starts exactly on its bar; a frame is held or dropped if rounding needs it.
marks = [round(shots[k]['from'] * 30) for k in order] + [round(total * 30)]
graph = ''.join(f'[{i}:v]tpad=stop_mode=clone:stop=4,trim=end_frame={marks[i + 1] - marks[i]},setpts=PTS-STARTPTS,fps=30,setsar=1[v{i}];' for i in range(m)) + ''.join(f'[v{i}]' for i in range(m)) + f'concat=n={m}:v=1:a=0,fade=in:0:12,fade=out:st={total - .9:.2f}:d=0.8,format=yuv420p'
def film(name, scale, crf, rate): subprocess.run(['ffmpeg', '-v', 'error', '-y', *ins, '-i', f'{shots_dir}/mix.wav', '-filter_complex', graph + (f',scale={scale}:flags=lanczos' if scale else '') + '[v]', '-map', '[v]', '-map', f'{m}:a', '-c:v', 'libx264', '-preset', 'slow', '-crf', str(crf), '-maxrate', rate, '-bufsize', '10M', '-profile:v', 'high', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', '-map_metadata', '-1', f'{out}/{name}'], check=True)
from concurrent.futures import ThreadPoolExecutor
with ThreadPoolExecutor(2) as pool: list(pool.map(lambda a: film(*a), [('trailer-1080.mp4', None, 23, '5200k'), ('trailer-720.mp4', '1280:-2', 24, '2200k')]))
