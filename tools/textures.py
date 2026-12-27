"""Turns the generated base-colour scans in art/tex into game textures.

Each one is made to tile, then a height map is guessed from its brightness and turned
into a normal map and a roughness map. Output: <name>.webp (colour) and <name>-n.webp
(normal x, normal y, roughness), 1024 px square.
"""
import sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd

SIZE = 1024
# name: (depth of relief, base roughness, how far dark areas are smoother, brightness)
SETS = {
    'brick': (5.0, .74, .10, .95), 'asphalt': (3.2, .62, .25, .8), 'tin': (4.5, .42, .15, .9),
    'tar': (3.0, .66, .25, .8), 'plaster': (2.4, .78, .1, .95), 'wood': (3.4, .6, .1, 1.0),
    'sidewalk': (3.2, .66, .2, .85), 'leather': (2.2, .55, .1, 1.0),
}

def tile(a):
    """Cross-fades the edges with a copy shifted by half, along noisy seams."""
    h, w = a.shape[:2]
    for axis in (0, 1):
        n = a.shape[axis]
        b = np.roll(a, n // 2, axis)
        t = np.abs(np.arange(n) / n - .5) * 2            # 1 at the edges, 0 in the middle
        m = np.clip((t - .72) / .2, 0, 1)
        m = m[:, None] if axis == 0 else m[None, :]
        noise = nd.gaussian_filter(np.random.default_rng(3).random((h, w)), 14, mode='wrap')
        noise = (noise - noise.min()) / np.ptp(noise)
        m = np.clip(m * 1.6 - noise * .6, 0, 1)
        m = (m * m * (3 - 2 * m))[..., None]
        a = a * (1 - m) + b * m
    return a

for name, (depth, rough, slick, gain) in SETS.items():
    im = Image.open(f'art/tex/{name}.png').convert('RGB').resize((SIZE, SIZE), Image.LANCZOS)
    a = np.asarray(im).astype(np.float32) / 255
    # Even out lighting so repeats don't show as blotches.
    low = np.stack([nd.gaussian_filter(a[..., i], 120, mode='wrap') for i in range(3)], -1)
    a = np.clip(a * (.55 + .45 * low.mean((0, 1)) / np.maximum(low, .02)), 0, 1)
    # Brick and slab patterns already repeat closely enough that only the seam needs hiding.
    a = tile(a)
    lum = a @ np.array([.3, .59, .11], np.float32)
    height = lum - nd.gaussian_filter(lum, 24, mode='wrap')
    height = nd.gaussian_filter(height, 1.1, mode='wrap') + .5 * nd.gaussian_filter(height, 3, mode='wrap')
    dx = nd.sobel(height, 1, mode='wrap') * depth
    dy = nd.sobel(height, 0, mode='wrap') * depth
    inv = 1 / np.sqrt(dx * dx + dy * dy + 1)
    r = np.clip(rough + slick * (lum - lum.mean()) / max(lum.std(), .01) * .5, .12, 1)
    n = np.stack([-dx * inv * .5 + .5, dy * inv * .5 + .5, r], -1)
    Image.fromarray((np.clip(a * gain, 0, 1) * 255).astype(np.uint8)).save(f'docs/play/tex/{name}.webp', quality=82, method=6)
    Image.fromarray((n * 255).astype(np.uint8)).save(f'docs/play/tex/{name}-n.webp', quality=88, method=6)
    print(name, 'mean', a.mean((0, 1)).round(3))
