"""The late set: four tunes for a radio that slowly gets its band back. Every tune is built on the
same four notes, D F E A; in the last one the F goes up a half step and the street is in major."""
from band import Tune
CHARLESTON = [[(0, 1.4), (1.5, .4)], [(1, .4), (2.5, 1.2)], [(.5, .4), (2, 1.5)], [(0, .4), (3.5, .5)]]

def brushes(t, kit, ride=.0, back=.5, kick=.35):
    for n in range(t.bars):
        for b in (0, 2): t.hit('drums', 'brush-swirl', n * 4 + b, .5 + .1 * (b == 0), kit, .5)
        for b in (1, 3): t.hit('drums', 'brush-tap', n * 4 + b, back, kit, .8); t.hit('drums', 'hat', n * 4 + b, .35, kit, .34)
        t.hit('drums', 'kick', n * 4, kick, kit, .7)
        if t.rng.random() < .4: t.hit('drums', 'brush-tap', n * 4 + 2.5, .28, kit, .8)
        if n % 8 == 7: [t.hit('drums', 'brush-slap', n * 4 + b, .35 + .12 * b / 3.5, kit, .5) for b in (2.5, 3, 3.5)]
        if ride:
            for b in (0, 1, 1.5, 2, 3, 3.5): t.hit('drums', 'ride', n * 4 + b, ride * (1.15 if b in (1, 3) else .8 if b % 1 else 1), kit, .5)

def twenty_past_nine(kit):
    t = Tune('late', 72, 4, 16, 'Dm9 | Dm9 | Gm9 | A7b9 | Dm9 | Bbmaj7 | Em7b5 | A7b9 | Gm9 | C9 | Fmaj7 | Bbmaj7 | Em7b5 | A7b9 | Dm6 | Em7b5 A7b9', swing=.63, seed=9)
    t.walk(kit, 'two'); brushes(t, kit)
    t.line('vibes', '''r:1 D5:.5 F5:.5 E5!:1.5 A4:.5 | A4,:2 r:2 | r:1 D5:.5 F5:.5 E5:1 Bb4:1 | A4:1.5 C#5,:.5 Bb4:2 | r:1 D5:.5 F5:.5 E5!:1.5 C5:.5 | A4:1 D5:1 C5:1 A4,:1 | G4:1.5 Bb4:.5 D5:1.5 E5,:.5 | C#5:3 r:1 |
        F5!:1.5 D5:.5 A4:1 Bb4:1 | E5:1.5 D5:.5 Bb4:2 | E5:1.5 C5:.5 G4:1 A4:1 | D5:1 F5:1 A5!:2 | G5:1.5 E5:.5 D5:1 Bb4:1 | A4:1 Bb4,:.5 C#5:.5 E5:1 G5:1 | F5:.5 E5:.5 A4:1 D5:2 | r:4''', kit)
    t.comp('piano', kit, CHARLESTON, low=50, high=66, rest=.12, loud=.46)
    t.line('trumpet', '''r:4 | r:1 A4,:.5 C5:.5 D5:1 A4,:1 | r:2 F4,:2 | E4,:3 r:1 | r:4 | r:2 F4:1 G4:1 | Bb4:2 G4,:2 | r:1 A4:.5 B4,:.5 C#5:.5 E5:1.5 | r:4 | r:1 G4:.5 A4:.5 Bb4:1 G4,:1 | A4:3 r:1 | r:4 | G4:2 Bb4:2 | A4,:3 r:1 | r:2 F4:1 E4:1 | D4:1.5 E4,:.5 C#4:2''', kit, sustained=True, gain=.8, late=.02)
    t.line('clarinet', '''r:2 F4:1 E4,:1 | D4:3 r:1 | r:2 D4:1 F4:1 | G4:2 E4:1 C#4,:1 | D4:3 r:1 | r:1 F4:1 A4:1 F4,:1 | E4:3 D4,:1 | E4:3 r:1 | D4:2 F4:2 | E4:3 r:1 | C4:2 E4:2 | D4:3 r:1 | r:1 D4:1 E4:1 G4:1 | E4:3 r:1 | D4:1 E4:1 F4:2 | G4:1 E4:1 A4,:2''', kit, sustained=True, gain=.75)
    t.comp('guitar', kit, [[(0, .8), (1, .8), (2, .8), (3, .8)]], low=48, high=62, size=3, length=.55, spread=.02, loud=.42)
    t.comp('accordion', kit, [[(0, 3.8)]], low=57, high=72, size=3, sustained=True, loud=.4, gain=.55, spread=0)
    return t

def house_lights(kit):
    t = Tune('house', 104, 4, 24, '''F6 | D7b9 | Gm9 | C13 | Am7 D7b9 | Gm9 C13 | F6 | Gm9 C13 | F6 | D7b9 | Gm9 | C13 | Am7 D7b9 | Gm9 C13 | F6 | F9 | Bbmaj7 | Bbm6 | Am7 | D7b9 | G13 | G13 | Gm9 | C13''', swing=.64, seed=4)
    t.walk(kit, 'walk'); brushes(t, kit, ride=.5, back=.62, kick=.42)
    t.line('trumpet', '''r:.5 C5:.5 D5:.5 F5!:1 E5:.5 C5:1 | A4:1.5 C5,:.5 r:2 | r:.5 Bb4:.5 D5:.5 F5!:1 D5:.5 Bb4:1 | A4:1.5 G4,:.5 r:2 | r:.5 C5:.5 E5:.5 C5:.5 F#4:1 A4:1 | Bb4:.5 D5!:1 Bb4:.5 E4:1 G4:1 | F4:2 r:2 | r:4 |
        r:.5 C5:.5 D5:.5 F5!:1 E5:.5 C5:1 | A4:1 C5:.5 D5:.5 r:2 | r:.5 Bb4:.5 D5:.5 F5!:1 D5:.5 A4:1 | G4:1.5 A4,:.5 r:2 | r:.5 C5:.5 E5:.5 G5!:1 F#5:.5 D5:1 | F5:.5 D5:1 Bb4:.5 A4:1 G4:1 | F4:1 A4:.5 C5:.5 D5:2 | Eb5!:3 r:1 |
        D5:2 F5:2 | Db5:3 r:1 | C5:1.5 E5:.5 G5!:2 | F#5:1 Eb5:1 C5:1 A4:1 | B4:1.5 D5:.5 E5:2 | r:.5 D5:.5 E5:.5 D5:.5 B4:2 | Bb4:1.5 D5:.5 F5:1 D5:1 | E5!:1 D5:1 C5:2''', kit, sustained=True, gain=.8)
    t.line('vibes', '''r:4 | r:2 F#5:.5 A5:.5 F#5:.5 Eb5:.5 | D5,:2 r:2 | r:2 E5:.5 G5:.5 D5:1 | r:4 | r:4 | r:2 D5:.5 F5:.5 A5!:1 | G5:.5 F5:.5 D5:1 E5:.5 D5:.5 Bb4:1 | A4,:2 r:2 | r:2 C5:.5 Eb5:.5 F#5:.5 A5:.5 | r:4 | r:1.5 E5:.5 G5:.5 A5:.5 G5:1 | r:4 | r:4 | r:2.5 F5:.5 A5:.5 F5:.5 | r:.5 G5:.5 A5:.5 G5:.5 Eb5:1 C5:1 |
        A4:1 D5:1 F5:1 A5:1 | G5:1 F5:.5 Db5:.5 Bb4:2 | r:2 E5:1 C5:1 | r:2 A4:.5 C5:.5 Eb5:.5 F#5:.5 | r:2 F5:.5 E5:.5 B4:1 | r:2 F5:1 E5:1 | A5:1.5 F5:.5 D5:2 | r:2 A5:.5 G5:.5 E5:1''', kit, gain=.9)
    t.line('clarinet', '''A4:3 r:1 | F#4:2 A4:2 | Bb4:3 r:1 | Bb4:2 E4:2 | E4:2 F#4:2 | F4:2 E4:2 | A4:1 C5:1 D5:2 | Bb4:2 G4:2 | A4:3 r:1 | F#4:1 A4:1 C5:2 | Bb4:3 r:1 | E4:1 G4:1 Bb4:2 | C5:2 A4:2 | A4:2 Bb4:2 | C5:2 A4:2 | G4:1 A4:1 C5:2 |
        F4:2 A4:2 | F4:1 G4:1 Bb4:2 | G4:2 C5:2 | C5:1 A4:1 F#4:2 | F4:2 B4:2 | A4:1 B4:1 D5:2 | F4:2 A4:2 | G4:1 A4:1 Bb4:2''', kit, sustained=True, gain=.62)
    t.comp('piano', kit, CHARLESTON + [[(.5, .4), (1.5, .4), (3, .4)]], low=52, high=68, rest=.08, loud=.52)
    t.comp('guitar', kit, [[(0, .8), (1, .8), (2, .8), (3, .8)]], low=48, high=62, size=3, length=.42, spread=.012, loud=.48)
    t.comp('accordion', kit, [[(0, 3.6)], [(0, 1.6), (2.5, 1.2)]], low=57, high=72, size=3, sustained=True, loud=.42, gain=.5, spread=0)
    for n in range(t.bars):
        for b in (1, 3): t.hit('hands', 'snap', n * 4 + b, .7, kit, .5)
        if n % 8 == 7: t.hit('hands', 'clap', n * 4 + 3.5, .6, kit, .5)
    return t

def far_shore(kit):
    t = Tune('shore', 126, 3, 32, 'Dm | Dm | Gm | Gm | A7 | A7 | Dm | Dm | Dm | D7 | Gm | Gm | Dm | A7 | Dm | Dm | F | F | C | C | Gm | Gm | Dm | Dm | Bb | Bb | F | F | Gm | A7 | Dm | A7', swing=.53, seed=12)
    t.walk(kit, 'waltz')
    t.line('accordion', '''D5!:2 F5:1 | E5:2 A4:1 | Bb4:2 D5:1 | G4:3 | A4:2 C#5:1 | E5:1.5 G5:.5 E5:1 | F5:2 E5:1 | D5:2 r:1 | D5!:2 F5:1 | E5:1 D5:1 F#5:1 | G5:2 D5:1 | Bb4:2 r:1 | A4:1 D5:1 F5:1 | E5:2 C#5:1 | D5:3 | r:3 |
        A5!:2 F5:1 | C5:2 F5:1 | G5:2 E5:1 | C5:3 | Bb4:1 D5:1 G5:1 | F5:1.5 D5:.5 Bb4:1 | A4:2 D5:1 | F5:3 | D5:2 F5:1 | Bb5!:2 F5:1 | A5:1.5 G5:.5 F5:1 | C5:3 | D5:1 G5:1 Bb4:1 | C#5:2 E5:1 | D5:3 | r:3''', kit, sustained=True, gain=.95)
    t.line('clarinet', '''r:3 | r:1 F4:1 A4:1 | G4:3 | r:1 Bb4:1 D5:1 | C#5:2 A4:1 | G4:3 | A4:3 | r:1 A4:1 F4:1 | A4:3 | A4:2 C5:1 | Bb4:3 | r:1 D5:1 G4:1 | F4:3 | G4:2 E4:1 | F4:1 A4:1 D5:1 | A4:1.5 G4:.5 F4:1 |
        A4:3 | A4:2 C5:1 | E4:3 | r:1 G4:1 E4:1 | D4:3 | D4:2 G4:1 | F4:3 | D4:1 F4:1 A4:1 | F4:3 | D5:2 Bb4:1 | C5:3 | A4:1 F4:1 A4:1 | Bb4:2 G4:1 | E4:2 G4:1 | F4:1 E4:1 D4:1 | E4:1 G4:1 C#5:1''', kit, sustained=True, gain=.75)
    t.line('vibes', '''r:3 | r:3 | r:3 | r:1 G5:1 D5:1 | r:3 | r:3 | r:3 | A5:1 F5:1 D5:1 | r:3 | r:3 | r:3 | r:1 D5:.5 G5:.5 A5:1 | r:3 | r:3 | r:1 F5:1 A5:1 | G5:1 E5:1 C#5:1 | r:1 C5:1 A4:1 | r:1 A4:1 C5:1 | r:1 G4:1 C5:1 | r:1 E5:.5 G5:.5 C5:1 | r:1 G4:1 D5:1 | r:3 | r:1 F5:1 D5:1 | r:1 A4:.5 D5:.5 F5:1 |
        r:1 Bb4:1 D5:1 | r:3 | r:1 C5:1 A4:1 | r:1 F5:.5 A5:.5 C5:1 | r:3 | r:1 A4:1 G5:1 | r:1 A5:1 F5:1 | E5:1 C#5:1 A4:1''', kit, gain=.8)
    t.line('trumpet', '''r:3 | r:3 | r:3 | r:3 | r:3 | r:3 | r:3 | r:3 | F4,:3 | F#4:3 | G4:3 | r:3 | A4,:3 | G4:3 | F4:3 | r:3 | C5:3 | A4:3 | G4:3 | r:3 | Bb4:3 | G4:3 | A4:3 | r:3 | F4:3 | D5:3 | C5:3 | r:3 | Bb4:3 | A4:3 | F4:3 | r:3''', kit, sustained=True, gain=.55)
    for name, low, high, size, ln in (('guitar', 50, 64, 3, .5), ('piano', 55, 70, 3, .7)): t.comp(name, kit, [[(1, .6), (2, .6)]], low=low, high=high, size=size, length=ln, loud=.46, spread=.01)
    for n in range(t.bars):
        t.hit('drums', 'kick', n * 3, .4, kit, .7); t.hit('drums', 'brush-swirl', n * 3, .45, kit, .45)
        for b in (1, 2): t.hit('drums', 'brush-tap', n * 3 + b, .5, kit, .75)
        if n % 4 == 3: t.hit('drums', 'rim', n * 3 + 2.5, .4, kit, .35)
        if n % 16 == 15: [t.hit('drums', 'tom', n * 3 + b, .4, kit, .4) for b in (1, 2)]
    return t

def meter_book(kit):
    t = Tune('meter', 80, 4, 20, 'Dadd9 | D/F# G | Em7 A7 | Bm7 | Gmaj7 | D/F# | Em7 | Asus A7 | Bm7 | F#m7 | Gmaj7 | D/F# | Gmaj7 | Gm6 | D/A | A7 | Gmaj7 A7 | F#m7 Bm7 | Em7 Asus | D6', swing=.58, seed=20)
    t.walk(kit, 'two')
    for n in range(t.bars):
        for b in range(4): t.hit('drums', 'ride', n * 4 + b, .5 if b % 2 else .4, kit, .45)
        t.hit('drums', 'kick', n * 4, .55, kit, .8); t.hit('drums', 'kick', n * 4 + 2.5, .35, kit, .7)
        for b in (1, 3): t.hit('drums', 'brush-slap', n * 4 + b, .5, kit, .6); t.hit('hands', 'clap', n * 4 + b, .7, kit, .5)
        if n % 4 == 3: [t.hit('drums', 'tom', n * 4 + b, .35 + .1 * b / 3, kit, .55) for b in (2.5, 3, 3.5)]
    t.line('trumpet', '''r:1 D5:.5 F#5:.5 E5!:1.5 A4:.5 | A4:1 r:1 B4:1 D5:1 | E5:1.5 D5:.5 C#5:1 E5:1 | D5:3 r:1 | r:1 D5:.5 F#5:.5 E5!:1.5 B4:.5 | A4:2 D5:1 F#5:1 | G5!:1.5 F#5:.5 E5:1 B4:1 | D5:2 C#5:2 | r:1 D5:.5 F#5:.5 E5:1.5 D5:.5 | C#5:2 A4:2 | B4:1.5 D5:.5 F#5:1 E5:1 | D5:2 A4:2 |
        B4:1 D5:1 F#5:1 A5!:1 | G5:1.5 E5:.5 D5:1 Bb4:1 | A4:1 D5:1 F#5:1.5 E5:.5 | E5:3 r:1 | r:1 D5:.5 F#5:.5 E5!:1 A4:1 | A4:1 C#5:1 D5:1 F#5:1 | G5!:1.5 F#5:.5 E5:1 C#5:1 | D5:3 r:1''', kit, sustained=True, gain=.85)
    t.line('clarinet', '''F#4:3 r:1 | F#4:2 G4:2 | G4:2 G4:2 | F#4:2 A4:2 | B4:3 r:1 | F#4:2 A4:2 | B4:2 G4:2 | A4:2 G4:2 | F#4:3 r:1 | A4:2 F#4:2 | D4:2 G4:2 | F#4:2 F#4:2 | G4:2 B4:2 | Bb4:2 G4:2 | F#4:2 A4:2 | G4:1 A4:1 C#5:2 | B4:2 C#5:2 | A4:2 F#4:2 | B4:2 A4:2 | F#4:1 A4:1 D5:2''', kit, sustained=True, gain=.7)
    t.line('vibes', '''A5:1 F#5:1 D5:1 E5:1 | r:3 D5:1 | r:4 | F#5:.5 A5:.5 D5:1 r:2 | r:4 | r:1 F#5:.5 A5:.5 r:2 | r:4 | E5:1 D5:1 A5:1 G5:1 | r:4 | r:2 E5:.5 A5:.5 F#5:1 | r:4 | r:2 F#5:.5 A5:.5 F#5:1 | r:4 | r:2 G5:.5 Bb5:.5 G5:1 | r:4 | r:1 A5:.5 G5:.5 E5:1 C#5:1 | D5:1 B4:1 r:2 | E5:1 C#5:1 r:2 | r:4 | A5:.5 F#5:.5 D5:.5 E5:.5 A5!:2''', kit, gain=.8)
    t.comp('piano', kit, [[(0, 1.8), (2, 1.8)], [(0, 1.4), (1.5, .5), (2.5, 1.4)]], low=52, high=68, loud=.56)
    t.comp('guitar', kit, [[(k * .5, .6) for k in range(8)]], low=50, high=64, size=3, length=.6, loud=.34, spread=.03)
    t.comp('accordion', kit, [[(0, 3.9)]], low=57, high=73, size=4, sustained=True, loud=.46, gain=.55, spread=0)
    return t

TUNES = (twenty_past_nine, house_lights, far_shore, meter_book)
# How loud each player sits, in LUFS, before the set as a whole is levelled.
LEVEL = dict(bass=-23, drums=-28, vibes=-23, piano=-26.5, trumpet=-24, clarinet=-26, guitar=-29, accordion=-28, hands=-31)
