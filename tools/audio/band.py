"""A small sampled band. Plays written parts on single recorded notes and renders each player
as a loop that joins up with itself: anything ringing past the last bar wraps to the first."""
import glob, os, re
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, fftconvolve
from check import midi, pitch
RATE = 48000
NOTE = re.compile(r'^([A-G])([#b]?)(\d)([!,]?):([\d.]+)$')
STEP = dict(C=0, D=2, E=4, F=5, G=7, A=9, B=11)

def lowpass(a, hz, order=1): return sosfilt(butter(order, min(hz, RATE * .45), 'low', fs=RATE, output='sos'), a)
def highpass(a, hz, order=2): return sosfilt(butter(order, hz, 'high', fs=RATE, output='sos'), a)
def loudest(a, ms=60):
    n = int(RATE * ms / 1000); return np.sqrt(np.convolve(a * a, np.ones(n) / n, 'same').max())

class Samples:
    """Recorded notes, trimmed to their attack, levelled and measured for true pitch."""
    def __init__(self, folder):
        self.tuned, self.hits = {}, {}
        for path in sorted(glob.glob(folder + '/*.flac')):
            a, rate = sf.read(path, always_2d=True); a = highpass(a.mean(1), 28); assert rate == RATE
            name = os.path.basename(path)[:-5]; m = re.search(r'^(\w+)-([A-G]#?\d)$', name)
            edge = np.abs(a) > (.04 if m else .06) * np.abs(a).max(); start = max(0, int(np.argmax(edge)) - 96); a = a[start:].copy()
            a[:48] *= np.linspace(0, 1, 48); a[-2400:] *= np.linspace(1, 0, 2400)
            if m: self.tuned.setdefault(m[1], []).append((pitch(a, RATE, midi(m[2])), a / loudest(a)))
            else: self.hits[name] = a / np.abs(a).max()
    def note(self, player, want, seconds, loud, sustained):
        true, a = min(self.tuned[player], key=lambda s: abs(s[0] - want)); rate = 2 ** ((want - true) / 12)
        if sustained and seconds > len(a) / RATE / rate - .35:   # hold: loop the steady middle, crossfaded
            lo, hi = int(.9 * RATE), int(min(len(a) / RATE - .45, 2.1) * RATE); fade = int(.25 * RATE); body, out = a[lo:hi].copy(), a[:hi].copy()
            while len(out) < (seconds + .5) * RATE * rate:
                w = np.linspace(0, np.pi / 2, fade); out[-fade:] = out[-fade:] * np.cos(w) + body[:fade] * np.sin(w); out = np.concatenate([out, body[fade:]])
            a = out
        n = int(min(len(a) / rate - 2, (seconds + (.18 if sustained else .5)) * RATE)); b = np.interp(np.arange(n) * rate, np.arange(len(a)), a)
        rel = int((.12 if sustained else .4) * RATE); rel = min(rel, n // 2); b[-rel:] *= np.cos(np.linspace(0, np.pi / 2, rel)) ** 2
        return lowpass(b, 900 + 9000 * loud ** 1.6) * loud ** 1.3

def parse(text, bar):
    """'D5:1 F5:.5 | r:2' -> [(beat, midi, beats, loudness)]. Bars are checked so slips show up."""
    out, at = [], 0.
    for n, measure in enumerate(text.split('|')):
        begin = at
        for tok in measure.split():
            if tok.startswith('r:'): at += float(tok[2:]); continue
            m = NOTE.match(tok); assert m, tok
            out.append((at, STEP[m[1]] + (m[2] == '#') - (m[2] == 'b') + 12 * (int(m[3]) + 1), float(m[5]), {'!': .9, ',': .45, '': .68}[m[4]])); at += float(m[5])
        assert abs((at - begin) / bar - round((at - begin) / bar)) < 1e-6 and at > begin, f'bar {n + 1}: {at - begin} beats: {measure}'
    return out, at

QUALITY = {'m9': (3, 7, 10, 14), 'm7': (3, 7, 10, 12), 'm6': (3, 7, 9, 14), 'm': (0, 3, 7, 12), 'maj7': (4, 7, 11, 14), '6': (4, 7, 9, 14), '': (0, 4, 7, 12), '7': (4, 10, 12, 7), '9': (4, 10, 14, 7),
           '13': (4, 10, 14, 21), '7b9': (4, 10, 13, 7), 'm7b5': (3, 6, 10, 12), 'sus': (5, 7, 10, 14), 'add9': (4, 7, 12, 14)}
def chord(symbol):
    m = re.match(r'([A-G][#b]?)([^/]*)(?:/([A-G][#b]?))?$', symbol); pc = lambda s: (STEP[s[0]] + s.count('#') - s.count('b')) % 12
    root = pc(m[1]); return dict(root=root, bass=pc(m[3]) if m[3] else root, tones=[(root + q) % 12 for q in QUALITY[m[2]]], minor=m[2].startswith('m') and not m[2].startswith('maj'), name=symbol)
def changes(text, bar):
    """'Dm9 | Gm9 A7 |' -> [(beat, beats, chord)]"""
    out, at = [], 0.
    for measure in text.split('|'):
        names = measure.split()
        for n in names: out.append((at, bar / len(names), chord(n))); at += bar / len(names)
    return out
def voicings(prog, low=52, high=70, size=4):
    """Close hands: each chord moves as little as it can from the last."""
    last, out = None, []
    for at, beats, c in prog:
        best = None
        for base in range(low, high):
            v = sorted({next(p for p in range(base, base + 12) if p % 12 == t) for t in c['tones']})[:size]
            if v[-1] > high + 5: continue
            cost = abs(np.mean(v) - (low + high) / 2) * .3 + (0 if last is None else sum(min(abs(a - b) for b in last) for a in v)) + (3 if len(v) > 1 and min(np.diff(v)) < 2 and v[1] - v[0] < 2 else 0)
            if best is None or cost < best[0]: best = (cost, v)
        last = best[1]; out.append((at, beats, last))
    return out

class Tune:
    def __init__(self, name, bpm, bar, bars, harmony, swing=.5, seed=1):
        self.name, self.bpm, self.bar, self.bars, self.swing = name, bpm, bar, bars, swing
        self.beats = bar * bars; self.prog = changes(harmony, bar); assert abs(self.prog[-1][0] + self.prog[-1][1] - self.beats) < 1e-6, (name, self.prog[-1])
        self.length = int(round(self.beats * 60 / bpm * RATE)); self.rng = np.random.default_rng(seed); self.parts = {}
    def at(self, beat):
        """Where a beat falls in seconds once the off-beats lean back."""
        whole, part = divmod(beat, 1); part = part * 2 * self.swing if part <= .5 else self.swing + (part - .5) * 2 * (1 - self.swing)
        return (whole + part) * 60 / self.bpm
    def put(self, part, sound, seconds, gain):
        buf = self.parts.setdefault(part, np.zeros(self.length)); start = int(seconds * RATE) % self.length
        while len(sound):
            n = min(len(sound), self.length - start); buf[start:start + n] += sound[:n] * gain; sound = sound[n:]; start = 0
    def play(self, part, notes, kit, player=None, gain=1., sustained=False, loose=.009, late=0.):
        for beat, pitch_, beats, loud in notes:
            t = self.at(beat) + late + self.rng.normal(0, loose); secs = self.at(beat + beats) - self.at(beat)
            self.put(part, kit.note(player or part, pitch_, secs * (.97 if sustained else 1), float(np.clip(loud * self.rng.uniform(.9, 1.08), .1, 1)), sustained), t, gain)
    def line(self, part, text, kit, **kw):
        notes, total = parse(text, self.bar); assert abs(total - self.beats) < 1e-6, f'{self.name} {part}: {total} of {self.beats} beats'
        self.play(part, notes, kit, **kw)
    def hit(self, part, name, beat, loud, kit, gain=1., late=0.):
        self.put(part, lowpass(kit.hits[name], 1800 + 14000 * loud) * loud, self.at(beat) + late + self.rng.normal(0, .005), gain)
    def chord_at(self, beat): return next(c for at, n, c in self.prog if at <= beat % self.beats < at + n)
    def walk(self, kit, feel='two', gain=1.):
        """Upright bass. Root on the change, a leading note into the next one."""
        r, notes, near = self.rng, [], 36
        reach = lambda pc, to: min((p for p in range(28, 49) if p % 12 == pc), key=lambda p: abs(p - to) + (4 if p > 45 else 0))
        for i, (at, beats, c) in enumerate(self.prog):
            nxt = self.prog[(i + 1) % len(self.prog)][2]; root = reach(c['bass'], near); target = reach(nxt['bass'], root); fifth = reach((c['root'] + (6 if 'b5' in c['name'] else 7)) % 12, root); third = reach((c['root'] + (3 if c['minor'] else 4)) % 12, root)
            lead = target + int(r.choice([-1, 1, -1, 2]))
            if feel == 'waltz': notes += [(at, root, beats * .8, .72)]
            elif feel == 'two' and beats >= 4:
                notes += [(at, root, 1.9, .74), (at + 2, fifth, 1.4 if r.random() < .5 else 1.9, .64)]
                if r.random() < .45: notes.append((at + 3.5, lead, .5, .5))
            else:
                run = [root, *([third, fifth] if r.random() < .5 else [fifth, third]), lead] if beats >= 4 else [root, lead if beats == 2 and r.random() < .6 else fifth]
                notes += [(at + k, p, .95, .76 if k == 0 else .64) for k, p in enumerate(run[:int(beats)])]
                if r.random() < .2: notes.append((at + int(beats) - .5, notes[-1][1], .4, .4))
            near = int(np.clip(target, 31, 43))
        self.play('bass', notes, kit, gain=gain, loose=.006)
    def comp(self, part, kit, rhythms, player=None, gain=1., low=52, high=70, size=4, length=None, sustained=False, spread=.012, loud=.5, rest=.0):
        """Chords in the gaps: a rhythm is picked per bar from the list."""
        voices = voicings(self.prog, low, high, size); find = lambda b: next(v for at, n, v in voices if at <= b % self.beats < at + n)
        for n in range(self.bars):
            if self.rng.random() < rest: continue
            for beat, beats in rhythms[int(self.rng.integers(len(rhythms)))]:
                b = n * self.bar + beat
                for k, p in enumerate(find(min(b + (.5 if beat % 1 else 0), self.beats - .01))): self.play(part, [(b, p, length or beats, loud * (1.1 if k == size - 1 else .92))], kit, player=player, gain=gain, sustained=sustained, loose=.004, late=k * spread)
    def finish(self, wet):
        """A small room for everybody, joined at the loop."""
        r = np.random.default_rng(7); n = int(1.5 * RATE); t = np.arange(n) / RATE; room = lowpass(r.normal(size=n), 4200) * np.exp(-t * 5.2); room[:int(.012 * RATE)] = 0; room = highpass(room, 220); room /= np.sqrt((room ** 2).sum())
        for k, a in self.parts.items():
            tail = fftconvolve(a, room); w = tail[:self.length].copy(); w[:len(tail) - self.length] += tail[self.length:]; self.parts[k] = a + w * wet.get(k, .22)
        return self.parts
