"""Counts flashes the way WCAG 2.3.1 does: a tenth of full brightness up and down again, over a quarter
of any part of the picture a tenth of the screen wide, more than three times in a second.
usage: flashes.py VIDEO …"""
import subprocess, sys
import numpy as np
W, H, FPS = 64, 36, 30
worst_all = 0
for path in sys.argv[1:]:
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-vf', f'fps={FPS},scale={W}:{H}:flags=area', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True, check=True).stdout
    v = np.frombuffer(raw, np.uint8).reshape(-1, H, W, 3) / 255; lin = np.where(v <= .04045, v / 12.92, ((v + .055) / 1.055) ** 2.4); y = lin @ np.array([.2126, .7152, .0722])
    # Per cell: follow the brightness and note each time it has turned round by a tenth or more, with the darker side below .8.
    ext, way, turns = y[0].copy(), np.zeros((H, W), int), np.zeros(y.shape, bool)
    for i in range(1, len(y)):
        up, down = y[i] - ext >= .1, ext - y[i] >= .1
        flip = (up & (way <= 0) | down & (way >= 0)) & (np.minimum(y[i], ext) < .8); turns[i] = flip; way = np.where(up, 1, np.where(down, -1, way))
        ext = np.where(flip, y[i], np.where(way > 0, np.maximum(ext, y[i]), np.where(way < 0, np.minimum(ext, y[i]), ext)))
    # Each point is counted alone, so a crowd crossing a bright sign counts too. That is stricter than the rule, which wants the points to change together.
    worst, when = 0, 0
    for i in range(0, max(1, len(y) - FPS + 1), 3):
        n = turns[i:i + FPS].sum(0) / 2     # a flash is a pair of turns
        for a in range(0, H - 11, 4):
            for b in range(0, W - 19, 4):
                k = np.sort(n[a:a + 12, b:b + 20].ravel())[-60]
                if k > worst: worst, when = k, i / FPS
    print(f'{path}: at most {worst:.1f} flashes in a second over a quarter of any patch, from {when:.1f} s', 'ok' if worst <= 3 else 'TOO MANY'); worst_all = max(worst_all, worst)
sys.exit(int(worst_all > 3))
