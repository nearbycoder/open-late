#!/usr/bin/env python3
"""Sculpts Dot out of distance fields and writes docs/play/dot.bin.

Every piece of the figure is a sum of soft-edged primitives on a grid. Marching cubes turns
the grid into a surface, which is thinned out and painted by asking which primitive each
vertex belongs to. Nothing here is a downloaded or generated model.

    python tools/sculpt.py            # writes the mesh
"""
import json, struct, sys
from pathlib import Path
import numpy as np
from skimage.measure import marching_cubes
import fast_simplification

ROOT = Path(__file__).resolve().parent.parent
rng = np.random.default_rng(11)
# Materials: the shader decides how each one catches the light.
SKIN, HAIR, CLOTH, LEATHER, BRASS, LENS, GLOVE, DENIM, RUBBER, GLASS, LIP, BROW = range(12)
COLOR = {
    'skin': (.66, .355, .215), 'blush': (.70, .245, .16), 'lip': (.46, .135, .115), 'brow': (.10, .04, .035), 'mole': (.16, .07, .05),
    'hair': (.150, .042, .040), 'hair2': (.235, .066, .050), 'cloth': (.63, .52, .375), 'cloth2': (.52, .42, .29), 'button': (.20, .15, .12),
    'leather': (.29, .135, .085), 'leather2': (.36, .17, .10), 'brass': (.80, .52, .20), 'lens': (1., .42, .05), 'glove': (.27, .25, .26), 'glove2': (.36, .33, .33),
    'denim': (.155, .125, .145), 'cuff': (.33, .26, .27), 'boot': (.20, .115, .09), 'sole': (.07, .055, .05), 'pink': (1., .10, .35), 'blue': (.12, .55, 1.), 'white': (.92, .88, .82), 'iris': (.22, .10, .04)
}

class Clay:
    """Grids of points holding the nearest distance and what it belongs to. Each group of
    materials has its own grid, so leather meets skin at a clean edge."""
    def __init__(self, lo, hi, cell):
        self.lo, self.cell = np.array(lo, float), cell
        self.n = np.ceil((np.array(hi) - self.lo) / cell).astype(int) + 1
        self.d, self.m, self.paint, self.group = {}, {}, [], []
    def region(self, lo, hi, pad):
        a = np.clip(np.floor((np.array(lo) - pad - self.lo) / self.cell).astype(int), 0, self.n)
        b = np.clip(np.ceil((np.array(hi) + pad - self.lo) / self.cell).astype(int) + 1, 0, self.n)
        s = tuple(slice(i, j) for i, j in zip(a, b))
        g = np.meshgrid(*[self.lo[k] + self.cell * np.arange(a[k], b[k]) for k in range(3)], indexing='ij')
        return s, np.stack(g, -1).astype(np.float32)
    def tag(self, mat, color, rough=.7, group=0):
        self.paint.append((mat, COLOR[color] if isinstance(color, str) else color, rough)); self.group.append(group)
        if group not in self.d: self.d[group], self.m[group] = np.full(self.n, 9., np.float32), np.zeros(self.n, np.int16)
        return len(self.paint) - 1
    def put(self, e, tag, k=.004):
        g = self.group[tag]; d = self.d[g]; h = np.clip(.5 + .5 * (d - e) / k, 0, 1)
        self.m[g] = np.where(e < d, tag, self.m[g]); self.d[g] = (d + (e - d) * h - k * h * (1 - h)).astype(np.float32)
    def add(self, field, lo, hi, tag, k=.01, cut=False):
        s, p = self.region(lo, hi, k + self.cell * 3)
        if 0 in p.shape: return
        D, M = self.d[self.group[tag]], self.m[self.group[tag]]
        e, d = field(p).astype(np.float32), D[s]
        if cut:
            h = np.clip(.5 - .5 * (d + e) / max(k, 1e-5), 0, 1)
            D[s] = d + (-e - d) * h + k * h * (1 - h)
            return
        h = np.clip(.5 + .5 * (d - e) / max(k, 1e-5), 0, 1)
        M[s] = np.where(e < d, tag, M[s])
        D[s] = d + (e - d) * h - k * h * (1 - h)
    # Primitives.
    def ball(self, c, r, tag, k=.01, cut=False, turn=None):
        c, r = np.array(c, float), np.broadcast_to(np.array(r, float), 3)
        def f(p):
            q = p - c
            if turn is not None: q = q @ turn
            l = np.linalg.norm(q / r, axis=-1); g = np.linalg.norm(q / (r * r), axis=-1)
            return l * (l - 1) / np.maximum(g, 1e-6)
        m = max(r)
        self.add(f, c - m, c + m, tag, k, cut)
    def rod(self, a, b, ra, rb, tag, k=.01, cut=False, squash=None):
        a, b = np.array(a, float), np.array(b, float); ab = b - a
        def f(p):
            q = p - a; t = np.clip((q @ ab) / max(ab @ ab, 1e-9), 0, 1)
            v = q - t[..., None] * ab
            if squash is not None: v = v * squash
            return np.linalg.norm(v, axis=-1) - (ra + (rb - ra) * t)
        m = max(ra, rb) * (1 if squash is None else 1 / min(squash))
        self.add(f, np.minimum(a, b) - m, np.maximum(a, b) + m, tag, k, cut)
    def strand(self, pts, ra, rb, tag, k=.004, mid=None):
        n = len(pts) - 1
        for i in range(n):
            f = lambda t: (ra + (rb - ra) * t) * ((1 + (mid - 1) * np.sin(np.pi * t)) if mid else 1)
            self.rod(pts[i], pts[i + 1], f(i / n), f((i + 1) / n), tag, k)
    def ring(self, c, axis, R, r, tag, k=.004, squash=1.):
        c, axis = np.array(c, float), np.array(axis, float) / np.linalg.norm(axis)
        def f(p):
            q = p - c; h = q @ axis; e = np.linalg.norm(q - h[..., None] * axis, axis=-1) - R
            return np.sqrt(e * e + (h * squash) ** 2) - r
        m = R + r / squash
        self.add(f, c - m, c + m, tag, k)
    def box(self, c, half, tag, k=.004, round=.004, turn=None):
        c, half = np.array(c, float), np.array(half, float)
        def f(p):
            q = p - c
            if turn is not None: q = q @ turn
            q = np.abs(q) - half + round
            return np.linalg.norm(np.maximum(q, 0), axis=-1) + np.minimum(q.max(-1), 0) - round
        m = np.linalg.norm(half)
        self.add(f, c - m, c + m, tag, k)
    def mesh(self, triangles, smooth=1):
        """One surface per group, thinned so that together they come to about `triangles`."""
        from scipy.ndimage import gaussian_filter, map_coordinates
        rough = {}
        for g, d in self.d.items():
            d = gaussian_filter(d, .6 * smooth) if smooth else d
            rough[g] = (d, *marching_cubes(d, 0.)[:2])
        total, out = sum(len(f) for _, _, f in rough.values()), []
        for g, (d, v, f) in rough.items():
            goal = max(int(triangles * len(f) / total), min(len(f), 1800))
            for hard in (5, 7, 9):
                if len(f) > goal * 1.05: v, f = fast_simplification.simplify(v.astype(np.float32), f.astype(np.int64), target_count=goal, agg=hard)
            n = np.stack([map_coordinates(np.gradient(d, axis=a), v.T, order=1, mode='nearest') for a in range(3)], -1)
            n /= np.linalg.norm(n, axis=-1, keepdims=True) + 1e-9
            i = np.clip(np.round(v - n * .35).astype(int), 0, self.n - 1)
            t = np.array([(a, *c, r) for a, c, r in self.paint])[self.m[g][i[:, 0], i[:, 1], i[:, 2]]]
            w = v * self.cell + self.lo
            a, b, c = w[f[:, 0]], w[f[:, 1]], w[f[:, 2]]
            flip = np.sum(np.cross(b - a, c - a) * n[f[:, 0]], -1) < 0
            f[flip] = f[flip][:, ::-1]
            out.append(dict(v=w, n=n, f=f, mat=t[:, 0], rgb=t[:, 1:4].copy(), rough=t[:, 4].copy()))
        base = np.cumsum([0] + [len(m['v']) for m in out])
        return {k: np.concatenate([m[k] + (base[i] if k == 'f' else 0) for i, m in enumerate(out)]) for k in out[0]}

def curve(points, n=12):
    """Catmull-Rom through a few hand-placed points."""
    p = np.array(points, float); p = np.vstack([2 * p[0] - p[1], p, 2 * p[-1] - p[-2]])
    out = []
    for i in range(1, len(p) - 2):
        for t in np.linspace(0, 1, n, endpoint=False):
            a, b, c, d = p[i - 1:i + 3]
            out.append(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    return np.array(out + [p[-2]])
def noise3(p, f, seed=0):
    r = np.random.default_rng(seed); s = 0
    for _ in range(6):
        k = r.normal(size=3); k *= f / np.linalg.norm(k); s = s + np.sin(p @ k + r.random() * 6.28)
    return s / 6
def look(yaw, pitch=0, roll=0):
    y, x, z = np.radians([yaw, pitch, roll]); c, s = np.cos, np.sin
    return np.array([[c(y), 0, s(y)], [0, 1, 0], [-s(y), 0, c(y)]]) @ np.array([[1, 0, 0], [0, c(x), -s(x)], [0, s(x), c(x)]]) @ np.array([[c(z), -s(z), 0], [s(z), c(z), 0], [0, 0, 1]])

def head():
    """Origin between the ears, face towards +z."""
    c = Clay((-.17, -.24, -.20), (.17, .20, .17), .0022)
    skin, lip, brow = c.tag(SKIN, 'skin', .50), c.tag(LIP, 'lip', .36, 1), c.tag(BROW, 'brow', .7, 2)
    hair, hair2 = c.tag(HAIR, 'hair', .42, 3), c.tag(HAIR, 'hair2', .40, 3)
    brass, strap = c.tag(BRASS, 'brass', .32, 4), c.tag(LEATHER, 'leather', .6, 5)
    c.ball((0, .022, -.012), (.086, .104, .102), skin)
    c.ball((0, -.042, .018), (.055, .064, .072), skin, .045)
    c.ball((0, -.092, .060), (.021, .018, .021), skin, .030)
    for s in (-1, 1):
        c.rod((s * .058, -.036, .0), (s * .018, -.088, .054), .024, .019, skin, .03)
        c.ball((s * .042, -.026, .060), (.024, .021, .021), skin, .030)
        c.ball((s * .036, .012, .090), (.021, .015, .016), skin, .014, cut=True)
        c.ball((s * .088, -.012, -.010), (.011, .030, .018), skin, .006, turn=look(s * -18))
        c.ball((s * .093, -.012, -.006), (.006, .018, .010), skin, .004, cut=True)
        c.ball((s * .0120, -.0275, .1020), (.0095, .0080, .0105), skin, .008)
        c.ball((s * .0075, -.0330, .1085), (.0038, .0026, .0045), skin, .003, cut=True)
    c.rod((0, .022, .088), (0, -.016, .107), .0085, .0098, skin, .016)
    c.ball((0, -.0220, .1105), (.0118, .0108, .0112), skin, .010)
    # A mouth that is used to smiling at its own jokes: one corner goes up first.
    c.ball((0, -.058, .076), (.029, .021, .018), skin, .020)
    up = curve([(-.0265, -.0565, .0745), (-.0120, -.0540, .0900), (-.0035, -.0525, .0932), (0, -.0536, .0935), (.0035, -.0525, .0932), (.0130, -.0528, .0893), (.0290, -.0490, .0725)], 6)
    lo = curve([(-.0255, -.0580, .0745), (-.0110, -.0628, .0895), (0, -.0640, .0920), (.0115, -.0615, .0890), (.0275, -.0508, .0730)], 7)
    fwd = np.array([0, 0, .0062])
    c.strand(up + fwd, .0016, .0016, lip, .0012, mid=2.0); c.strand(lo + fwd, .0016, .0016, lip, .0012, mid=2.5)
    for s in (-1, 1):
        b = curve([(s * .0150, .0545 + (.002 if s > 0 else 0), .0925), (s * .036, .0590 + (.004 if s > 0 else 0), .0865), (s * .061, .0480 + (.002 if s > 0 else 0), .0665)], 7)
        c.strand(b, .0038, .0014, brow, .003)
    c.rod((0, -.05, -.030), (0, -.24, -.045), .042, .046, skin, .03)
    # Goggles: brass eyepieces, a hinge and a leather strap. The lenses are added in the page.
    for s in (-1, 1):
        t = look(s * 16, 4); ax = t @ np.array([0, 0, 1.]); e = np.array([s * .0385, .012, .1025])
        c.ring(e - ax * .004, ax, .0275, .0066, brass, .002)
        c.ring(e + ax * .004, ax, .0282, .0040, brass, .002)
        for k in range(8):
            q = k * np.pi / 4 + .2; c.ball(e + t @ np.array([np.cos(q) * .0305, np.sin(q) * .0305, .006]), .0028, brass, .001)
        c.rod(e + t @ np.array([s * .030, 0, -.004]), (s * .080, .012, .060), .0070, .0060, brass, .003)
        c.strand(curve([(s * .078, .012, .062), (s * .101, .016, .010), (s * .104, .026, -.050), (s * .064, .034, -.108), (0, .036, -.126)], 7), .0085, .0085, strap, .003)
    c.rod((-.012, .016, .112), (.012, .016, .112), .0048, .0048, brass, .004)
    c.ball((0, .016, .117), .0046, brass, .002)
    # Hair, swept up in fat locks from the hairline to the bun.
    c.ball((0, .046, -.028), (.094, .096, .100), hair, .004)
    root = np.array([0, .112, -.066])
    for k in range(58):
        a = np.radians(-150 + 300 * (k + .5) / 58 + rng.normal() * 2.)
        w = abs(a); y0 = np.interp(w, (0, .55, 1.0, 1.35, 1.9, 2.7), (.100, .092, .062, .020, -.030, -.055))
        start = np.array([np.sin(a) * .086, y0, np.cos(a) * np.interp(w, (0, 1.2, 2.7), (.080, .088, .098)) - .012])
        mid = start * .5 + root * .5; o = mid - np.array([0, .02, -.02]); mid = np.array([0, .02, -.02]) + o / np.linalg.norm(o) * (.108 + rng.random() * .010)
        end = root + np.array([np.sin(a) * .03, 0, np.cos(a) * .02])
        c.strand(curve([start * (1, .97, 1), start * .66 + mid * .34 + (0, .010, .004 * np.cos(a)), mid, end], 5), .0042 + rng.random() * .001, .0085, hair if rng.random() < .65 else hair2, .0026, mid=1.35)
    # A loose fringe either side, and the wisps that never stay up.
    for s in (-1, 1):
        for k in range(6):
            o = rng.normal(size=3) * .003
            p = curve([(s * (-.012 + k * .012), .124 - k * .005, .052 - k * .006) + o, (s * (.030 + k * .010), .116 - k * .009, .078 - k * .009), (s * (.068 + k * .005), .076 - k * .007, .066 - k * .011), (s * (.088 + k * .003), .024 - k * .010, .044 - k * .012), (s * (.090 + k * .002), -.016 - k * .008, .034 - k * .012)], 6)
            c.strand(p, .0070, .0024, hair2 if k % 2 else hair, .0030, mid=1.35)
        for k in range(4):
            w = rng.random(4)
            p = curve([(s * .086, .03 - k * .012, .040 - k * .022), (s * (.100 + w[0] * .010), -.02 - k * .01, .042 - k * .024), (s * (.088 + w[1] * .016), -.070 - w[2] * .03, .036 - k * .020), (s * (.100 + w[3] * .016), -.108 - w[1] * .03, .040 - k * .020)], 7)
            c.strand(p, .0040, .0011, hair2 if k % 2 else hair, .0016)
    m = c.mesh(26000, .7)
    paint_face(m)
    return m

def paint_face(m):
    v, rgb, skin = m['v'], m['rgb'], m['mat'] == SKIN
    def blend(mask, color): rgb[:] = rgb * (1 - mask[:, None]) + np.array(COLOR[color]) * mask[:, None]
    for s in (-1, 1):
        d = np.linalg.norm((v - (s * .046, -.026, .078)) / (.030, .020, .04), axis=1)
        blend(skin * .45 * np.clip(1.25 - d, 0, 1), 'blush')
    blend(skin * .35 * np.clip(1.2 - np.linalg.norm((v - (0, -.022, .112)) / (.016, .013, .02), axis=1), 0, 1), 'blush')
    blend(skin * .9 * (np.linalg.norm(v - (-.033, -.073, .070), axis=1) < .0045), 'mole')

def bun():
    """Origin at its root. It bobs a little behind the head."""
    c = Clay((-.13, -.06, -.13), (.13, .18, .13), .0026)
    a, b = c.tag(HAIR, 'hair', .42), c.tag(HAIR, 'hair2', .40)
    o = np.array([0, .056, -.008])
    c.ball(o, (.066, .056, .062), a)
    for k in range(30):
        ax = rng.normal(size=3); ax[1] *= .7; ax /= np.linalg.norm(ax); u = np.cross(ax, (0, 1, .3)); u /= np.linalg.norm(u); w = np.cross(ax, u)
        R, off, t0, span = .052 + rng.random() * .022, ax * rng.normal() * .024, rng.random() * 6.28, 2.6 + rng.random() * 1.8
        p = [o + off + (u * np.cos(t) + w * np.sin(t)) * (R + .006 * np.sin(t * 2 + k)) * np.array([1.12, .94, 1.05]) for t in np.linspace(t0, t0 + span, 12)]
        c.strand(p, .0060, .0050, a if k % 3 else b, .0024, mid=1.9)
    for k in range(9):
        d = rng.normal(size=3); d[1] = abs(d[1]) * .7; d /= np.linalg.norm(d)
        p = curve([o + d * .05, o + d * .078, o + d * .092 + rng.normal(size=3) * .018, o + d * .100 + rng.normal(size=3) * .032], 5)
        c.strand(p, .0026, .0008, b, .002)
    return c.mesh(9000, .7)

def body_field(c):
    """The torso under the shirt, reused as the base for everything worn on top."""
    c.ball((0, .32, -.004), (.150, .155, .106), 0); c.ball((0, .16, 0), (.136, .14, .100), 0, .06)
    for s in (-1, 1): c.ball((s * .058, .335, .066), (.066, .062, .054), 0, .05)
    c.ball((0, .02, -.012), (.158, .12, .122), 0, .06)
    c.rod((-.118, .430, -.014), (.118, .430, -.014), .052, .052, 0, .05)
    c.rod((0, .43, -.022), (0, .545, -.030), .070, .050, 0, .06)

def torso():
    """Origin at the waist; the body leans from here."""
    lo, hi, cell = (-.27, -.52, -.20), (.27, .60, .24), .0036
    base = Clay(lo, hi, cell); base.tag(0, 'cloth'); body_field(base); under = base.d[0]
    c = Clay(lo, hi, cell)
    cloth, cloth2, button = c.tag(CLOTH, 'cloth', .9), c.tag(CLOTH, 'cloth2', .9), c.tag(RUBBER, 'button', .4, 1)
    lea, lea2, brass = c.tag(LEATHER, 'leather', .55, 2), c.tag(LEATHER, 'leather2', .5, 3), c.tag(BRASS, 'brass', .3, 4)
    pink, blue, denim, rub = c.tag(GLASS, 'pink', .1, 5), c.tag(GLASS, 'blue', .1, 5), c.tag(DENIM, 'denim', .95, 6), c.tag(RUBBER, 'boot', .5, 7)
    s, p = c.region(lo, hi, 0); x, y, z = p[..., 0], p[..., 1], p[..., 2]; b = under
    smax = lambda *a: np.maximum.reduce(a)
    put = c.put
    folds = .0045 * noise3(p, 34, 3) * np.clip((.42 - y) * 5, .15, 1) + .003 * np.sin(y * 90 + noise3(p, 18, 5) * 3) * np.exp(-((y - .06) / .06) ** 2)
    put(smax(b - .006 + folds, y - .535, -.02 - y), cloth)
    c.ring((0, .522, -.026), (0, 1, .32), .057, .0078, cloth2, .004, squash=.7)
    # The placket and three buttons, half undone.
    put(smax(b - .011, np.abs(x) - .017, .36 - y, y - .52, -z), cloth2, .003)
    for k in range(3): c.ball((0, .492 - k * .030, .070 + k * .012), .0055, button, .002)
    denim_leg = smax(b - .010, y - .035, -.10 - y)
    put(denim_leg, denim)
    # Apron: bib, skirt, belt, straps and pockets, each a thin skin over the last.
    bib_w = .098 + np.clip(.20 - y, 0, .2) * .35
    put(smax(np.abs(b - .019) - .005, np.abs(x) - bib_w, y - .385, -.02 - y, -z), lea, .003)
    flare = np.sqrt((x / (.178 + np.clip(-y, 0, 1) * .16)) ** 2 + ((z + .012) / (.150 + np.clip(-y, 0, 1) * .13)) ** 2)
    ripple = .008 * np.sin(np.arctan2(x, z) * 9 + y * 4) * np.clip(-y * 2.4, 0, 1)
    skirt = (flare - 1) * .165 + ripple
    put(smax(np.abs(skirt) - .0055, y - .03, -.46 - y, -(z + .055)), lea, .004)
    put(smax(np.abs(b - .025) - .006, np.abs(y - .035) - .019), lea2, .002)
    for sx in (-1, 1):
        put(smax(np.abs(b - .020) - .0048, np.abs(x - sx * (.086 + np.clip(y - .36, 0, .2) * .12)) - .0165, .30 - y, -z - .035), lea2, .003)
        put(smax(np.abs(b - .018) - .0045, np.abs(x + sx * np.clip((y - .30) * .62, -.2, .099)) - .016, .04 - y, z + .01), lea2, .003)
        c.box((sx * .088, .372, .104), (.021, .017, .006), brass, .001, .003); c.box((sx * .088, .372, .109), (.013, .009, .006), lea2, .001, .002)
        for yy in (.336, .31): c.ball((sx * .088, yy, .122), .006, brass, .001)
    put(smax(np.abs(b - .029) - .004, np.abs(x) - .056, np.abs(y - .262) - .046, -z), lea2, .002)
    for q in ((-.048, .222), (.048, .222), (-.048, .300), (.048, .300)): c.ball((*q, .150 if q[1] > .25 else .140), .0055, brass, .001)
    for sx in (-1, 1):
        a = sx * .62; out = np.array([np.sin(a), 0, np.cos(a)]); o = np.array([out[0] * .222, -.145, out[2] * .188 - .012])
        c.box(o, (.054, .062, .016), lea2, .004, .008, turn=look(np.degrees(a), 6)); c.box(o + (0, .054, 0) + out * .004, (.057, .011, .018), lea, .003, .005, turn=look(np.degrees(a), 6))
        for u in (-.042, .042): c.ball(o + look(np.degrees(a), 6) @ np.array([u, -.046, .018]), .006, brass, .001)
        for k, tag in enumerate((pink, blue) if sx > 0 else (rub, brass)):
            t = look(np.degrees(a)); q = o + t @ np.array([-.022 + k * .040, .05, 0])
            c.strand([q, q + (0, .05, 0), q + t @ np.array([.008, .064, 0]), q + t @ np.array([.018, .064, 0]), q + t @ np.array([.024, .05, 0]), q + t @ np.array([.024, 0, 0])], .0062, .0062, tag, .002)
    c.box((0, .035, .134), (.022, .024, .007), brass, .002, .004); c.box((0, .035, .139), (.013, .015, .006), lea, .001, .002)
    for u in np.linspace(-1.15, 1.15, 9): c.ball((np.sin(u) * .245, -.43, np.cos(u) * .205 - .012), .006, brass, .001)
    m = c.mesh(24000, .8)
    wear(m)
    return m

def wear(m):
    """Rubs the raised edges of leather pale and lets dirt gather below."""
    v, n = m['v'], m['n']; k = noise3(v, 55, 9) * .5 + noise3(v, 140, 4) * .5
    lea = (m['mat'] == LEATHER)[:, None]
    m['rgb'][:] = np.where(lea, m['rgb'] * (1 + .45 * np.clip(k[:, None] * 1.4, -.55, 1)), m['rgb'])
    cloth = (m['mat'] == CLOTH)[:, None]
    m['rgb'][:] = np.where(cloth, m['rgb'] * (1 + .12 * noise3(v, 20, 2)[:, None]), m['rgb'])

def legs():
    """Hips to boots, from the waist down."""
    c = Clay((-.26, -1.04, -.20), (.26, .04, .24), .0055)
    den, cuff, boot, sole, brass = c.tag(DENIM, 'denim', .95), c.tag(DENIM, 'cuff', .9, 1), c.tag(LEATHER, 'boot', .5, 2), c.tag(RUBBER, 'sole', .8, 3), c.tag(BRASS, 'brass', .4, 3)
    for s in (-1, 1):
        hip, knee, ankle = np.array([s * .082, -.02, -.012]), np.array([s * .108, -.44, .004]), np.array([s * .118, -.80, -.014])
        c.rod(hip, knee, .096, .078, den, .03); c.rod(knee, ankle, .078, .070, den, .03)
        for k in range(5): c.ring(ankle + (0, .02 + k * .036, 0), (.2 * np.sin(k * 2.), 1, .25 * np.cos(k * 3.)), .062, .017, den, .02)
        c.ring(ankle + (0, -.005, 0), (0, 1, 0), .066, .020, cuff, .006, squash=.55); c.ring(ankle + (0, .020, 0), (0, 1, 0), .066, .016, cuff, .006, squash=.7)
        c.rod(ankle, ankle + (0, -.13, 0), .054, .056, boot, .01)
        c.ball(ankle + (s * .006, -.172, .052), (.056, .046, .108), boot, .03, turn=look(s * 10)); c.box(ankle + (s * .010, -.206, .040), (.056, .013, .128), sole, .006, .01, turn=look(s * 10)); c.box(ankle + (0, -.202, -.036), (.048, .022, .040), sole, .006, .008)
        for k in range(5): c.rod(ankle + (-.026, -.055 - k * .024, .046 + k * .012), ankle + (.026, -.055 - k * .024, .046 + k * .012), .0055, .0055, brass if k % 2 else sole, .002)
    m = c.mesh(9000, .8)
    wear(m)
    return m

def upper_arm():
    """Shoulder at the origin, elbow at (0, -.27, 0)."""
    c = Clay((-.11, -.34, -.11), (.11, .11, .11), .0036)
    cloth, cloth2, skin = c.tag(CLOTH, 'cloth', .9), c.tag(CLOTH, 'cloth2', .9), c.tag(SKIN, 'skin', .5, 1)
    c.ball((0, 0, 0), (.058, .058, .058), cloth); c.rod((0, -.01, 0), (0, -.19, 0), .056, .061, cloth, .03)
    for k in range(5): c.ring((0, -.075 - k * .030, 0), (.45 * np.sin(k * 2.3), 1, .45 * np.cos(k * 1.7)), .045 + k * .001, .0150, cloth, .012)
    for k in range(3): c.ring((0, -.200 - k * .017, 0), (.10 * np.sin(k * 3.), 1, .1), .053 - k * .001, .0145, cloth2 if k == 1 else cloth, .003, squash=.8)
    c.rod((0, -.2, 0), (0, -.275, 0), .043, .040, skin, .004)
    return c.mesh(5200, .8)

def forearm():
    """Elbow at the origin, wrist at (0, -.25, 0)."""
    c = Clay((-.09, -.30, -.09), (.09, .06, .09), .0032)
    skin, glove, glove2 = c.tag(SKIN, 'skin', .5), c.tag(GLOVE, 'glove', .62, 1), c.tag(GLOVE, 'glove2', .6, 1)
    c.ball((0, 0, 0), .0405, skin); c.rod((0, 0, 0), (0, -.10, .004), .041, .043, skin, .02); c.rod((0, -.10, .004), (0, -.25, 0), .042, .030, skin, .02)
    c.rod((0, -.105, 0), (0, -.235, 0), .058, .041, glove, .004); c.ring((0, -.105, 0), (.06, 1, .04), .055, .0072, glove2, .003); c.ring((0, -.205, 0), (0, 1, .1), .043, .0052, glove2, .003)
    for k in range(3): c.ring((0, -.135 - k * .025, 0), (.3 * np.sin(k * 2.), 1, .3), .047 - k * .003, .010, glove, .012)
    return c.mesh(4200, .8)

def hand():
    """A right hand in a work glove, wrist at the origin, closed round a rod along x at
    (0, -.082, .030). Mirrored in the page for the left."""
    c = Clay((-.09, -.16, -.06), (.09, .03, .10), .0025)
    glove, glove2 = c.tag(GLOVE, 'glove', .62), c.tag(GLOVE, 'glove2', .58)
    c.ball((0, -.008, 0), (.036, .032, .029), glove)
    c.box((0, -.052, -.002), (.043, .040, .019), glove, .02, .017)
    for k in range(4):
        x = -.033 + k * .022; r = .0122 - abs(k - 1.4) * .0009; j = [(x, -.083, -.004)]
        for a, l in ((35, .034), (100, .028), (168, .022)):
            t = np.radians(a + k * 2); p = np.array(j[-1]); j.append(tuple(p + np.array([0, -np.cos(t) * l, np.sin(t) * l])))
        for q, w in zip(j, j[1:]): c.rod(q, w, r, r * .95, glove, .004)
        for q in j[:2]: c.ball(np.array(q) + (0, 0, -.003), r * 1.12, glove2, .004)
    c.strand([(-.036, -.030, .008), (-.044, -.058, .030), (-.026, -.078, .050), (-.006, -.082, .054)], .0148, .0118, glove, .006)
    for k in range(3): c.rod((-.018 + k * .018, -.028, -.021), (-.020 + k * .02, -.066, -.021), .0028, .0028, glove2, .004)
    return c.mesh(6500, .7)

def write(parts, path):
    head_, blob = {'parts': []}, b''
    for name, m in parts.items():
        v, f = m['v'], m['f']; lo, hi = v.min(0), v.max(0); scale = (hi - lo).max() / 65535
        q = np.round((v - lo) / scale).astype('<u2'); n = np.round(np.clip(m['n'], -1, 1) * 127).astype('i1')
        extra = np.column_stack([m['mat'], np.round(m['rough'] * 255)]).astype('u1')
        data = np.zeros(len(v), dtype=[('p', '<u2', 3), ('m', 'u1', 2), ('n', 'i1', 3), ('x', 'i1'), ('c', 'u1', 4)])
        data['p'], data['m'], data['n'], data['c'][:, :3] = q, extra, n, np.round(np.clip(m['rgb'], 0, 1) ** .5 * 255)
        i = f.astype('<u2').tobytes(); i += b'\0' * (-len(i) % 4)
        assert len(v) < 65536
        head_['parts'].append({'name': name, 'at': len(blob), 'vertices': len(v), 'indices': int(f.size), 'low': lo.round(5).tolist(), 'scale': scale})
        blob += data.tobytes() + i
        print(f'{name:10s} {len(v):6d} vertices {len(f):6d} triangles')
    text = json.dumps(head_).encode(); text += b' ' * (-len(text) % 4)
    path.write_bytes(struct.pack('<I', len(text)) + text + blob)
    print(path, path.stat().st_size // 1024, 'KB')

if __name__ == '__main__':
    from concurrent.futures import ProcessPoolExecutor
    makers = dict(torso=torso, legs=legs, head=head, bun=bun, upper=upper_arm, fore=forearm, hand=hand)
    only = sys.argv[1:] or list(makers)
    with ProcessPoolExecutor(4) as pool: done = {k: pool.submit(makers[k]) for k in only}
    if len(only) == len(makers): write({k: done[k].result() for k in makers}, ROOT / 'docs/play/dot.bin')
