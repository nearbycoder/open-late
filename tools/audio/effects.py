"""Cuts the recordings for the game: one-shots packed end to end in a single file, weather and
crowds as loops, and every spoken line given the room or the machine it comes out of.
usage: effects.py RAW_DIR OUT_DIR (after music.py, whose tunes.json it folds into desk.json)"""
import json, os, sys
import numpy as np, soundfile as sf
from concurrent.futures import ThreadPoolExecutor
from scipy.signal import fftconvolve
from band import RATE, highpass, loudest, lowpass
from music import ROLL, encode, lufs
raw, out = sys.argv[1:3]
def load(path): a, rate = sf.read(path, always_2d=True); assert rate == RATE; return a.mean(1)
db = lambda v: 10 ** (v / 20)

# One-shots: how loud the loudest moment is (dB), and the most seconds worth keeping.
HITS = dict(ignite=(-19, 1.1), bend=(-24, .9), creak=(-22, .6), crack=(-17, .6), seal=(-20, 1.2), ping=(-26, 1.4), gas=(-22, 1.1), switch=(-13, .6), strike=(-19, 2.0), shutter=(-16, 1.8), bell=(-24, 1.3), whoosh=(-26, 1.1),
            hammer=(-19, .9), wipe=(-22, .7), link=(-22, .6), drawer=(-20, .6), tick=(-25, .25), buy=(-17, 1.1), no=(-22, .4), applause=(-22, 4.8), thunder=(-17, 5.8), sag=(-19, 2.3), tram=(-23, 2.9), bridge=(-20, 2.9), ferry=(-19, 3.3), bus=(-22, 2.3), fizz=(-22, .9), van=(-22, 3.6), fiddle=(-21, 4.4), parade=(-19, 4.8), foghorn=(-22, 3.4), fit=(-20, 1.5))
LOOPS = dict(torch=-24, hum=-34, rain=-29, downpour=-25, crowd1=-29, crowd2=-27, kitchen=-33, water=-30, dawn=-28)

def room(a, seconds, wet, dark=3500, seed=3):
    n = int(seconds * RATE); t = np.arange(n) / RATE; h = highpass(lowpass(np.random.default_rng(seed).normal(size=n), dark) * np.exp(-t * 6 / seconds), 250); h /= np.sqrt((h ** 2).sum())
    b = np.concatenate([a, np.zeros(n)]); w = fftconvolve(a, h); b[:len(w)] += w * wet; return b
def wireless(a, low, high, drive, hiss, seed=5):
    """A small speaker: no bottom, no top, a little too loud for itself."""
    b = lowpass(highpass(a, low, 2), high, 3); b = np.tanh(b / np.abs(b).max() * drive) / np.tanh(drive); n = np.random.default_rng(seed).normal(size=len(b)); return b + lowpass(highpass(n, 900), 5200) * db(hiss)
def tape(a):
    """An old cassette: the motor wanders, the top has worn off."""
    t = np.arange(len(a)) / RATE; bend = .0016 * np.sin(2 * np.pi * .7 * t) + .00035 * np.sin(2 * np.pi * 6.3 * t + 1); b = np.interp(t + bend, t, a); return wireless(b, 130, 4300, 1.4, -47, 8)
PLACE = dict(owl=lambda a: wireless(a, 95, 7000, 1.1, -56), dot=lambda a: room(a, .5, .1), mum=tape, abel=lambda a: room(a, .7, .16), ines=lambda a: room(a, .9, .17), maud=lambda a: room(a, .5, .13), rep=lambda a: room(wireless(a, 330, 3600, 1.8, -58), 1.6, .3), skip=lambda a: wireless(a, 380, 3000, 2.4, -38))
CUT = dict(h3=(2.30, None), r1=(1.62, 7.35), t3=(.95, None), p5=(2.25, None), trailer6=(.55, None), f1=(2.4, None), f2=(1.55, None), k2=(.95, None))   # stray words the voices added

def speech(key, who):
    a = highpass(load(f'{raw}/voice/{key}.flac'), 60)
    if key in CUT: lo, hi = CUT[key]; a = a[int(lo * RATE):int(hi * RATE) if hi else None]; a[:480] *= np.linspace(0, 1, 480); a[-960:] *= np.linspace(1, 0, 960)
    a = a / loudest(a, 400) * .2; b = PLACE[who](a); b *= db(-19 - lufs(b)); over = np.abs(b).max()
    if over > .8: b = np.tanh(b / .8) * .8
    b[:240] *= np.linspace(0, 1, 240); b[-1920:] *= np.linspace(1, 0, 1920); return b
def loop(name, level):
    a = highpass(load(f'{raw}/fx/{name}.flac'), 40); f = int(1.2 * RATE); w = np.linspace(0, np.pi / 2, f); body = a[f // 4:-f // 8].copy(); body[:f] = body[:f] * np.sin(w) + body[-f:] * np.cos(w); body = body[:-f]
    body *= db(level - lufs(body)); peak = np.abs(body).max(); body = np.tanh(body / .7) * .7 if peak > .7 else body; return body

lines = json.load(open(sys.argv[3])); desk = dict(tunes=json.load(open(f'{out}/tunes.json')), hits={}, loops={}, voice={}); strip, at = [np.zeros(RATE // 10)], .1
def add(name, a):
    global at
    a = np.concatenate([a, np.zeros(int(.08 * RATE))]); desk['hits'][name] = [round(at, 4), round(len(a) / RATE - .04, 4)]; strip.append(a); at += len(a) / RATE
for name, (level, most) in HITS.items():
    a = highpass(load(f'{raw}/fx/{name}.flac'), 35); a = a[max(0, int(np.argmax(np.abs(a) > .05 * np.abs(a).max())) - 144):][:int(most * RATE)].copy(); r = min(len(a) // 3, RATE // 4); a[:96] *= np.linspace(0, 1, 96); a[-r:] *= np.linspace(1, 0, r) ** 2
    a *= db(level) / loudest(a); add(name, np.tanh(a / .9) * .9 if np.abs(a).max() > .9 else a)
for note in ('F3', 'C4', 'G4', 'D5'):   # struck bars, for the notes that takings play
    a = highpass(load(f'{raw}/inst/vibes-{note}.flac'), 100); a = a[max(0, int(np.argmax(np.abs(a) > .05 * np.abs(a).max())) - 96):][:int(1.5 * RATE)].copy(); a *= np.exp(-np.arange(len(a)) / RATE * 1.6); a[-9600:] *= np.linspace(1, 0, 9600); add('bar' + note, a / loudest(a) * db(-24))
strip = np.concatenate(strip); jobs = [(strip, f'{out}/hits.mp3', 80)]
for name, level in LOOPS.items(): a = loop(name, level); r = int(ROLL * RATE); desk['loops'][name] = round(len(a) / RATE, 5); jobs.append((np.concatenate([a[-r:], a, a[:r]]), f'{out}/{name}.mp3', 56))
for key, (who, _) in lines.items(): a = speech(key, who); desk['voice'][key] = round(len(a) / RATE, 2); jobs.append((a, f'{out}/voice/{key}.mp3', 64))
os.makedirs(f'{out}/voice', exist_ok=True)
with ThreadPoolExecutor(6) as pool: list(pool.map(lambda j: encode(*j), jobs))
desk['roll'] = ROLL; json.dump(desk, open(f'{out}/desk.json', 'w'), separators=(',', ':')); os.remove(f'{out}/tunes.json')
quiet = [k for k, (a, *_) in zip(['hits', *LOOPS, *lines], jobs) if np.abs(a).max() < .02]; print('one-shots', round(at, 1), 's;', len(LOOPS), 'loops;', len(lines), 'lines,', round(sum(desk['voice'].values())), 's; too quiet:', quiet)
