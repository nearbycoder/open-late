"""The trailer's own tune: twenty-eight bars at 104, written to the cut. It opens on the four notes
every tune in the game is built from, waits for the switch, and then lets the whole band in.
usage: score.py SAMPLES OUT.wav"""
import sys, os
import numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'audio'))
from band import RATE, Samples, Tune
from music import lufs
R = 'r:4'
def bars(*b): return ' | '.join(b)
def lights_on(kit):
    t = Tune('trailer', 104, 4, 30, bars('Dm9', 'Dm9', 'Bbmaj7', 'Gm9', 'Em7b5', 'A7b9',          # 0  dark; the burner; one line
        'F6', 'D7b9', 'Gm9', 'C13', 'Am7 D7b9', 'Gm9 C13',                                       # 6  the switch
        'F6', 'F9', 'Bbmaj7', 'Bbm6', 'Am7 D7b9', 'Gm9 C13',                                     # 12 a corner, a parade, trams
        'Bbmaj7', 'Bbm6', 'Am7 D7b9', 'G13 C13',                                                 # 18 the city
        'Gm9', 'Em7b5 A7b9', 'Dadd9', 'Bm7', 'Gmaj7', 'Asus A7', 'D6', 'D6'), swing=.62, seed=31)  # 22 they remember the way; and the tune comes home a half step brighter
    # The street before anybody came: struck bars and one guitar.
    t.line('vibes', bars('r:1 D5:.5 F5:.5 E5!:1.5 A4:.5', 'A4,:2 r:2', 'r:1 D5:.5 F5:.5 E5:1 C5:1', 'A4:1.5 D5,:.5 Bb4:2', 'r:1 E5:.5 G5:.5 D5:1 Bb4:1', 'C#5:1 E5:1 G5:1 Bb5!:1',
        'A5!:3 r:1', R, 'r:2 D5:.5 F5:.5 A5:1', R, R, 'r:2 G5:.5 F5:.5 D5:1',
        'A5:1 r:3', 'r:2 G5:.5 A5:.5 Eb5:1', 'A4:1 D5:1 F5:1 A5:1', 'G5:1 F5:.5 Db5:.5 Bb4:2', R, 'r:2 F5:.5 E5:.5 D5:1',
        'A5:1.5 F5:.5 D5:2', 'r:2 G5:1 Db5:1', 'r:2 E5:.5 C5:.5 A4:1', 'B4:1 D5:1 E5:1 G5:1',
        'r:1 D5:.5 F5:.5 A5!:1.5 G5:.5', 'G5:1 E5:1 C#5:2', 'r:1 D5:.5 F#5:.5 E5!:1.5 A4:.5', 'A4:2 F#5:2', 'r:1 D5:.5 F#5:.5 A5!:2', 'G5:1 E5:1 D5:1 C#5:1', 'D5:.5 F#5:.5 E5:.5 A5:.5 D5:2', R), kit)
    t.line('trumpet', bars(R, R, R, R, R, 'r:2 A4,:.5 B4:.5 C#5:.5 E5:.5',
        'F5!:2 E5:.5 C5:1.5', 'A4:1.5 C5,:.5 r:2', 'r:.5 Bb4:.5 D5:.5 F5!:1 D5:.5 Bb4:1', 'A4:2 r:2', 'r:.5 C5:.5 E5:.5 C5:.5 F#4:1 A4:1', 'Bb4:.5 D5!:1 Bb4:.5 E4:1 G4:1',
        'r:.5 C5:.5 D5:.5 F5!:1 E5:.5 C5:1', 'A4:1 C5:.5 D5:.5 Eb5:2', 'D5:2 F5:2', 'Db5:3 r:1', 'C5:1.5 E5:.5 F#5:1 A5!:1', 'G5:1 F5:.5 D5:.5 E5:2',
        'F5!:2 D5:1 F5:1', 'G5!:3 F5:1', 'E5:1 C5:.5 E5:.5 A5!:2', 'B5!:1 A5:.5 G5:.5 E5:2',
        'D5,:3 r:1', R, R, 'r:2 D5:1 F#5:1', 'F#5:1.5 E5:.5 D5:1 B4:1', 'A4:2 C#5:1 E5:1', 'D5:4', R), kit, sustained=True, gain=.8)
    t.line('clarinet', bars(R, 'r:2 F4,:1 E4,:1', 'D4:3 r:1', 'D4:2 F4:2', 'E4:2 G4:2', 'E4:1 G4:1 Bb4:2', 'A4:3 r:1', 'F#4:2 A4:2', 'Bb4:3 r:1', 'Bb4:2 E4:2', 'E4:2 F#4:2', 'F4:2 E4:2',
        'A4:3 r:1', 'G4:1 A4:1 C5:2', 'F4:2 A4:2', 'F4:1 G4:1 Bb4:2', 'G4:2 C5:2', 'Bb4:2 G4:2', 'D5:2 Bb4:2', 'Bb4:2 Db5:2', 'C5:2 F#4:2', 'F4:2 E4:2',
        'Bb4:2 D4:2', 'G4:2 E4:2', 'F#4:3 r:1', 'F#4:2 A4:2', 'B4:2 D5:2', 'D5:2 C#5:2', 'A4:4', R), kit, sustained=True, gain=.7)
    full = lambda n: 6 <= n < 22 or 25 <= n < 28
    t.walk(kit, 'walk')
    quiet = np.zeros(t.length); cut = lambda a, b: slice(int(t.at(a * 4) * RATE), int(t.at(b * 4) * RATE))
    a = t.parts['bass']; a[cut(0, 1.98)] = 0; a[cut(2, 6)] *= .55; a[cut(22, 24)] *= .7
    for n in range(t.bars):
        if n >= 29: continue
        for b in (0, 2): t.hit('drums', 'brush-swirl', n * 4 + b, .5 if full(n) else .3, kit, .5 if n > 1 else .25)
        if full(n):
            t.hit('drums', 'kick', n * 4, .5, kit, .8)
            for b in (1, 3): t.hit('drums', 'brush-slap' if n >= 18 else 'brush-tap', n * 4 + b, .62, kit, .75); t.hit('drums', 'hat', n * 4 + b, .4, kit, .34); t.hit('hands', 'snap' if n < 12 else 'clap', n * 4 + b, .7, kit, .5)
            for b in (0, 1, 1.5, 2, 3, 3.5): t.hit('drums', 'ride', n * 4 + b, .5 * (1.15 if b in (1, 3) else .8), kit, .5)
        elif n > 2 and n < 28: t.hit('drums', 'rim', n * 4 + 3, .3, kit, .3)
        if n in (11, 17, 21, 24): [t.hit('drums', 'tom', n * 4 + b, .35 + .1 * b / 3, kit, .55) for b in (2.5, 3, 3.5)]
    [t.hit('drums', 'tom', 5 * 4 + b, .25 + .12 * b, kit, .5) for b in (2, 2.5, 3, 3.5)]
    t.comp('piano', kit, [[(0, 1.4), (1.5, .4)], [(1, .4), (2.5, 1.2)], [(.5, .4), (2, 1.5)]], low=52, high=68, loud=.52); t.parts['piano'][cut(0, 5.98)] *= 0
    t.comp('guitar', kit, [[(0, .8), (1, .8), (2, .8), (3, .8)]], low=48, high=62, size=3, length=.5, spread=.018, loud=.46); t.parts['guitar'][cut(0, .98)] *= 0
    t.comp('accordion', kit, [[(0, 3.7)]], low=57, high=72, size=3, sustained=True, loud=.44, gain=.5, spread=0); t.parts['accordion'][cut(0, 6)] *= 0
    return t
LEVEL = dict(bass=-23, drums=-27, vibes=-22, piano=-26, trumpet=-22.5, clarinet=-26, guitar=-28, accordion=-28, hands=-30)
if __name__ == '__main__':
    t = lights_on(Samples(sys.argv[1])); parts = t.finish(dict(bass=.06, drums=.14, vibes=.3, trumpet=.34, clarinet=.3, hands=.3)); total = 0
    for k, a in parts.items(): total = total + np.tanh(a * 10 ** ((LEVEL[k] - lufs(a)) / 20) * 1.1) / 1.1
    # Panned as they'd stand, so there's some width without a second microphone.
    pan = dict(vibes=-.35, trumpet=.25, clarinet=-.2, guitar=.4, accordion=.35, piano=-.3, hands=.2); L = R_ = 0
    for k, a in parts.items(): a = np.tanh(a * 10 ** ((LEVEL[k] - lufs(a)) / 20) * 1.1) / 1.1; p = (pan.get(k, 0) + 1) * np.pi / 4; L = L + a * np.cos(p); R_ = R_ + a * np.sin(p)
    out = np.stack([L, R_], 1); out *= 10 ** ((-17 - lufs(out.mean(1))) / 20); sf.write(sys.argv[2], out, RATE, subtype='PCM_24'); print(f'{len(out) / RATE:.1f} s, peak {np.abs(out).max():.2f}, {lufs(out.mean(1)):.1f} LUFS')
