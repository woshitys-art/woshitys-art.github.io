# The harbour across the water from the quay, modelled and photographed at night in Blender.
#   python tools/harbour.py city|ship|boat|buoy|box [samples] [scale]     (a Python that has bpy)
#   python tools/harbour.py pack                                          makes img/quay/*.webp of them
# Metres; the visitor stands at 0, 0 and looks along +y, x is to the right. Every picture is taken by
# direction: so many degrees to the side and up, the way the sky in src/quay.js is laid out.
import json, math, os, sys
import numpy as np

OUT, HERE = '/tmp/hb', os.path.dirname(os.path.abspath(__file__))
PPD = 40.96                                   # pixels to a degree in the city's picture
WIDE, LOW, TALL = 100.0, -0.66, 416           # degrees across, the lowest degree, pixels high
HAZE = (0.074, 0.080, 0.150)                  # what the air adds: the colour of the sky at the horizon
rad = math.pi / 180
R = np.random.default_rng(5)
u = lambda a, b: float(R.uniform(a, b))
pick = lambda l: l[int(R.integers(len(l)))]
polar = lambda az, d: (d * math.sin(az * rad), d * math.cos(az * rad))

# ---------- shapes ----------
class Shape:
    """Faces with a colour each; the fourth number is how much the face glows."""
    def __init__(s): s.v, s.f, s.c, s.smooth = [], [], [], []
    def face(s, pts, col, smooth=False):
        n = len(s.v); s.v += [tuple(p) for p in pts]; s.f.append(tuple(range(n, n + len(pts)))); s.c.append(col); s.smooth.append(smooth)
    def hexa(s, p, col):                      # eight corners: four below, four above, both anticlockwise
        n = len(s.v); s.v += [tuple(q) for q in p]
        for f in ((3, 2, 1, 0), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)):
            s.f.append(tuple(n + i for i in f)); s.c.append(col); s.smooth.append(False)
    def box(s, x, y, z, w, d, h, col, turn=0.0, about=None):      # x, y the middle, z the bottom
        c, k = math.cos(turn), math.sin(turn); p = []
        for zz in (z, z + h):
            for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1)):
                X, Y = a * w / 2, b * d / 2
                p.append((x + X * c - Y * k, y + X * k + Y * c, zz))
        s.hexa(p, col)
    def beam(s, a, b, w, col, h=None):
        a, b = np.array(a, float), np.array(b, float); d = b - a; L = np.linalg.norm(d)
        if L < 1e-6: return
        d /= L; side = np.cross(d, (0, 0, 1.0))
        side = np.array((1.0, 0, 0)) if np.linalg.norm(side) < 1e-3 else side / np.linalg.norm(side)
        up = np.cross(side, d); W, H = side * w / 2, up * (h or w) / 2
        s.hexa([a - W - H, a + W - H, a + W + H, a - W + H, b - W - H, b + W - H, b + W + H, b - W + H], col)
    def tube(s, pts, r, col, n=8, shut=False):
        pts = [np.array(p, float) for p in pts]; rings = []
        for i, p in enumerate(pts):
            d = pts[(i + 1) % len(pts)] - pts[i - 1] if shut else pts[min(i + 1, len(pts) - 1)] - pts[max(i - 1, 0)]
            d /= np.linalg.norm(d) + 1e-9; a = np.cross(d, (0.13, 0.21, 0.97)); a /= np.linalg.norm(a); b = np.cross(d, a)
            q = r[i] if hasattr(r, '__len__') else r
            rings.append([p + (a * math.cos(t) + b * math.sin(t)) * q for t in np.arange(n) * 2 * math.pi / n])
        s.skin(rings + ([rings[0]] if shut else []), col)
    def skin(s, rings, col, shut=True, smooth=True):   # a surface through rings of points; col may be a function of (row, column)
        m, n = len(rings), len(rings[0]); at = len(s.v)
        for r in rings: s.v += [tuple(p) for p in r]
        for i in range(m - 1):
            for j in range(n if shut else n - 1):
                k = (j + 1) % n
                s.f.append((at + i * n + j, at + i * n + k, at + (i + 1) * n + k, at + (i + 1) * n + j)); s.c.append(col(i, j) if callable(col) else col); s.smooth.append(smooth)
    def ball(s, x, y, z, r, col, rough=0.0, flat=1.0, n=7):
        rings = []
        for i in range(n + 1):
            e = -math.pi / 2 + math.pi * i / n
            rings.append([(x + (q := r * (1 + rough * u(-1, 1))) * math.cos(e) * math.cos(t), y + q * math.cos(e) * math.sin(t), z + q * flat * math.sin(e)) for t in np.arange(10) * math.pi / 5])
        s.skin(rings, col)
    def moved(s, x, y, z=0, turn=0.0, k=1.0):
        c, q = math.cos(turn), math.sin(turn)
        s.v = [(x + k * (a * c - b * q), y + k * (a * q + b * c), z + k * h) for a, b, h in s.v]; return s
    def add(s, o):
        n = len(s.v); s.v += o.v; s.f += [tuple(n + i for i in f) for f in o.f]; s.c += o.c; s.smooth += o.smooth; return s

GREY, DARK, STEEL, RED, WHITE = (0.30, 0.31, 0.33, 0), (0.05, 0.055, 0.065, 0), (0.42, 0.46, 0.50, 0), (1.0, 0.0, 0.0, 5.0), (0.75, 0.75, 0.72, 0)
WARM, NEUTRAL, COOL = (1.0, 0.60, 0.26), (1.0, 0.80, 0.54), (0.80, 0.92, 1.0)
glow = lambda c, k: (*c[:3], k)

# ---------- fronts of buildings: a picture of the walls, and one of their lights ----------
TX = 0.5                                      # metres to a dot
def front(kind, W, H, base, lit=0.4, tone=None, wash=None, crown=None, seed=0):
    r = np.random.default_rng(seed); w, h = max(8, int(W / TX)), max(8, int(H / TX))
    U, V = (np.arange(w) + 0.5) * TX, (np.arange(h) + 0.5) * TX
    fh, bw = {'glass': (4.1, 1.5), 'fins': (4.1, 1.5), 'grid': (3.8, 3.0), 'flat': (3.2, 3.5), 'hdb': (2.8, 3.0), 'hotel': (3.4, 3.5), 'bands': (4.0, 2.0)}[kind]
    nf, nb = int(H / fh) + 1, int(W / bw) + 1
    fi, bi = (V / fh).astype(int), np.minimum((U / bw).astype(int), nb - 1); fv, fu = V / fh % 1, U / bw % 1
    warm = np.array([(1, .47, .14), (1, .57, .22), (1, .66, .33), (1, .80, .54), (.80, .92, 1.0)])
    odds = {'glass': (.14, .28, .30, .18, .10), 'fins': (.14, .28, .3, .18, .1), 'grid': (.2, .35, .28, .13, .04), 'bands': (.15, .27, .32, .18, .08)}.get(kind, (.34, .34, .2, .08, .04))
    room = np.zeros((nf, nb, 3))
    if kind in ('glass', 'fins', 'grid', 'bands'):    # offices: a tenant has one kind of light over a stretch of one or more floors
        f = 0
        while f < nf:
            many = 1 + int(r.random() < .22) * int(r.integers(1, 4)); b = 0
            busy = r.random() < lit * 1.5
            while b < nb:
                run = int(r.integers(3, 18)); on = busy and r.random() < .68 or r.random() < .07
                if on:
                    c = warm[r.choice(5, p=odds)] * r.lognormal(-.75, .5)
                    hold = r.random((min(many, nf - f), min(run, nb - b), 1))
                    room[f:f + many, b:b + run] = c * (0.55 + 0.6 * hold) * (hold > .08)
                b += run
            f += many
    else:                                             # homes: each window for itself, flats above each other alike
        col = r.random(nb) * .5 + .75
        on = r.random((nf, nb)) < lit * col
        room = warm[r.choice(5, size=(nf, nb), p=odds)] * (on * np.minimum(1.5, r.lognormal(-1.0, .65, (nf, nb))))[..., None]
    A = np.ones((h, w, 4)) * (*base, 0.75); E = np.zeros((h, w, 3)); L = room[fi][:, bi]
    lin = lambda a, lo, hi: ((a > lo) & (a < hi)).astype(float)
    if kind in ('glass', 'fins'):
        glass = np.outer(lin(fv, .24, 1), lin(fu, .0, .84 if kind == 'glass' else .7))
        tint = np.array((.035, .055, .075)) * (1 + .5 * r.random((nf, nb))[fi][:, bi, None])
        A[..., :3] = np.where(glass[..., None] > 0, tint, A[..., :3]); A[..., 3] = np.where(glass > 0, .12, .5)
        E = L * glass[..., None] * (.35 + .85 * fv ** 2)[:, None, None]
    elif kind == 'bands':
        glass = np.outer(lin(fv, .36, .92), lin(fu, .06, 1)); A[..., :3] = np.where(glass[..., None] > 0, (.03, .045, .06), A[..., :3]); A[..., 3] = np.where(glass > 0, .1, .8)
        E = L * glass[..., None]
    elif kind == 'grid':
        glass = np.outer(lin(fv, .3, .86), lin(fu, .2, .82)); A[..., :3] = np.where(glass[..., None] > 0, (.03, .04, .055), A[..., :3]); A[..., 3] = np.where(glass > 0, .12, .8)
        E = L * glass[..., None]
    else:
        deep = r.random(nb)[bi] < (.55 if kind == 'flat' else 0)               # recessed balconies and plain wall
        glass = np.outer(lin(fv, .28, .84), lin(fu, .14, .80)) * (r.random(nb)[bi] > (.12 if kind != 'hotel' else 0))
        A[..., :3] = np.where(glass[..., None] > 0, (.03, .035, .045), A[..., :3]); A[..., 3] = np.where(glass > 0, .15, .85)
        slab = lin(fv, 0, .17)
        A[..., :3] *= (1 - .55 * (deep[None, :] * (1 - slab[:, None])))[..., None]
        drawn = r.random((nf, nb))[fi][:, bi]                                  # curtains drawn halfway
        half = np.where(drawn < .35, (fu[None, :] < .47).astype(float), 1.0)
        E = L * glass[..., None] * half[..., None] + L * (.10 * np.outer(slab, deep))[..., None]
        if kind == 'hdb':                                                      # the common corridors have a lamp at every few doors, all night
            dot = np.outer(lin(fv, .72, .95), ((U % 9.0) < 1.0)); E += dot[..., None] * np.array((.80, .86, .70)) * .75
            E += (np.outer(lin(fv, .2, 1), np.exp(-((U % 9.0) - .5) ** 2 / 6))[..., None]) * np.array((.10, .105, .08))
            stairs = (bi % 13 == 5); E += np.outer(lin(fv, .3, .9), stairs)[..., None] * np.array((.6, .66, .56)) * .5
            A[..., :3] *= np.where((bi % 13 > 9)[None, :, None], np.array(pick([(1.3, .6, .4), (.5, .8, 1.2), (.6, 1.1, .7), (1.3, 1.1, .5)])), 1)
    A[..., :3] *= (.86 + .28 * r.random((nf, nb))[fi][:, bi])[..., None]
    if kind == 'fins': E += (np.outer(V > H * .25, (bi % 6 == 0) & (fu > .7)) * (V / H)[:, None] ** 2)[..., None] * np.array(tone or (.5, .7, 1.0)) * .55
    if wash:                                          # lamps on the ground, shining up the wall
        E += np.maximum(A[..., :3], .10) * np.array(wash[0]) * (wash[1] * np.exp(-V / wash[2]) * 1.0)[:, None, None]
    if crown:
        E += np.maximum(A[..., :3], .16) * np.array(crown[0]) * (crown[1] * np.exp(-(H - V) / crown[2]))[:, None, None]
        E[-3:] += np.array(crown[0]) * .10 * crown[1]
    street = np.outer(V < 7, r.random(nb)[bi] < .8) * (.3 + .5 * r.random(nb)[bi])[None, :]
    E += street[..., None] * np.array((1, .70, .40)) * .55
    if W > 500: pass
    return A, E

LAMPS = []                                    # x, y, z, colour, watts
FRONTS = []                                   # shapes that carry a picture
def tower(foot, z0, z1, pic, turn=0.0, at=(0, 0), top=None, bend=None):
    """A building or a part of one: a ground plan, how high, its front, and how the plan changes on the way up."""
    foot = np.array(foot, float); n = len(foot); c, s = math.cos(turn), math.sin(turn)
    far = np.linalg.norm(np.roll(foot, -1, 0) - foot, axis=1); along = np.concatenate([[0], np.cumsum(far)])
    steps = np.linspace(0, 1, 2 if not bend else 13); rings = []
    for k in steps:
        p = foot * (1 + ((top or 1) - 1) * k)
        if bend: p = bend(p, k)
        rings.append([(at[0] + x * c - y * s, at[1] + x * s + y * c, z0 + (z1 - z0) * k) for x, y in p])
    FRONTS.append((rings, along, [(z1 - z0) * k for k in steps], along[-1], z1 - z0, pic))
    return rings[-1]

def plan(kind, w, d):
    if kind == 'box': return [(-w / 2, -d / 2), (w / 2, -d / 2), (w / 2, d / 2), (-w / 2, d / 2)]
    if kind == 'cut': q = min(w, d) * .22; return [(-w / 2 + q, -d / 2), (w / 2 - q, -d / 2), (w / 2, -d / 2 + q), (w / 2, d / 2 - q), (w / 2 - q, d / 2), (-w / 2 + q, d / 2), (-w / 2, d / 2 - q), (-w / 2, -d / 2 + q)]
    if kind == 'round': return [(w / 2 * abs(math.cos(t)) ** .7 * np.sign(math.cos(t)), d / 2 * abs(math.sin(t)) ** .7 * np.sign(math.sin(t))) for t in np.arange(28) * math.pi / 14]
    if kind == 'wing': return [(-w / 2, -d / 2), (w / 2, -d / 4), (w / 2, d / 2), (-w / 2, d / 2)]
    if kind == 'bow': return [(-w / 2 + w * i / 10, -d / 2 - d * .28 * math.sin(math.pi * i / 10)) for i in range(11)] + [(w / 2, d / 2), (-w / 2, d / 2)]

def roof(S, x, y, z, w, d, turn, beacon=False):
    """What stands on a roof: the parapet, the plant, tanks, a cradle's arm, masts."""
    c, s = math.cos(turn), math.sin(turn); at = lambda a, b: (x + a * c - b * s, y + a * s + b * c)
    for a, b, p, q in ((0, -d / 2, w, .5), (0, d / 2, w, .5), (-w / 2, 0, .5, d), (w / 2, 0, .5, d)): S.box(*at(a, b), z - .3, p, q, 1.9, (.2, .21, .23, 0), turn)
    S.box(*at(u(-.1, .1) * w, u(-.1, .1) * d), z, w * u(.35, .6), d * u(.4, .6), u(3, 8), (.16, .17, .19, 0), turn)
    for _ in range(int(R.integers(2, 6))): S.box(*at(u(-.38, .38) * w, u(-.38, .38) * d), z, u(2, 6), u(2, 6), u(1.5, 5), pick([(.25, .25, .26, 0), (.12, .13, .14, 0)]), turn)
    if R.random() < .45:
        a = at(u(-.3, .3) * w, -d * .3); S.beam((*a, z), (*a, z + 7), .8, GREY); S.beam((*a, z + 6), (a[0] + u(-12, 12), a[1] - 6, z + u(8, 12)), .7, GREY)
    if beacon:
        a = at(u(-.2, .2) * w, 0); h = u(10, 26); S.beam((*a, z), (*a, z + h), .8, GREY)
        S.ball(*a, z + h, 1.7, RED, n=4)

# ---------- trees and small things ----------
def tree(S, x, y, z, h, light=0.0):
    S.beam((x, y, z), (x, y, z + h * .5), h * .05, (.10, .07, .05, 0)); g = u(.6, 1.2)
    for _ in range(6):
        S.ball(x + u(-.3, .3) * h, y + u(-.3, .3) * h, z + h * u(.45, .82), h * u(.15, .27), (.05 * g, .10 * g, .035 * g, light * u(.2, 1.4)), .20, .75, 6)
def palm(S, x, y, z, h):
    S.beam((x, y, z), (x, y, z + h), .5, (.14, .11, .08, .15))
    for i in range(11):
        t = i * 2 * math.pi / 11 + u(-.2, .2); q = h * .34; a = (x, y, z + h)
        b = (x + q * .6 * math.cos(t), y + q * .6 * math.sin(t), z + h + q * .22); e = (x + q * math.cos(t), y + q * math.sin(t), z + h - q * .22)
        S.beam(a, b, .9, (.05, .10, .04, .3), .15); S.beam(b, e, .6, (.05, .10, .04, .2), .15)

BOXES = [(.30, .07, .04), (.34, .11, .05), (.04, .10, .20), (.03, .13, .16), (.05, .16, .11), (.42, .40, .36), (.40, .24, .07), (.20, .05, .07), (.08, .09, .11), (.45, .45, .46), (.03, .07, .15), (.35, .15, .03)]
def steelbox(S, x, y, z, turn=0.0, long=12.2, face=1):
    c = pick(BOXES); k = u(.65, 1.15); c = (c[0] * k, c[1] * k, c[2] * k, 0)
    S.box(x, y, z + .06, long - .12, 2.38, 2.5, c, turn)

# ---------- a ship-to-shore crane: legs on rails, a lattice boom out over the water ----------
def crane(S, up=False, lamps=True):
    """Its own axes: the boom runs along +x over the water, the waterside legs stand at x = 0."""
    P, Q, B = (.26, .33, .42, 0), (.50, .10, .05, 0), (.20, .25, .32, 0)
    gauge, half, deck, apex = 30, 9, 41, 66
    for y in (-half, half):
        for x in (0, -gauge):
            S.beam((x, y, 2), (x + (2 if x else 0), y, deck), 1.7, P, 2.0)
            for q in (-3.4, 3.4): S.box(x, y + q, 0.4, 1.6, 4.6, 1.6, DARK)                 # bogies
        S.beam((0, y, 14), (-gauge, y, 14), 1.6, P); S.beam((0, y, deck - 1), (-gauge, y, deck - 1), 1.6, P)
        S.beam((0, y, 14), (-gauge, y, deck - 2), 1.0, P); S.beam((0, y, deck), (-3, y * .55, apex), 1.3, P); S.beam((-gauge, y, deck), (-3, y * .55, apex), .9, P)
        S.beam((-3, y * .55, apex), (31, y * .3, deck + 4), .45, B); S.beam((-3, y * .55, apex), (56, y * .3, deck + 4), .45, B)
        S.beam((-3, y * .55, apex), (-44, y * .3, deck + 4), .45, B)
    for x, z in ((0, 14), (-gauge, 14), (0, deck - 1), (-gauge, deck - 1), (0, 4.5), (-gauge, 4.5)): S.beam((x, -half, z), (x, half, z), 1.5, P)
    S.beam((-gauge, -half, 14), (-gauge, half, deck - 2), .8, P); S.beam((-3, -5, apex), (-3, 5, apex), 1.6, P)
    x0, x1, lo, hi, w = -46, 64, deck + .5, deck + 4.2, 2.8
    for y in (-w, w):                                                                       # the boom: two trusses, tied across
        S.beam((x0, y, lo), (x1, y, lo), .8, P, 1.1); S.beam((x0, y, hi), (x1 - 3, y, hi), .5, P)
        n = 24; xs = np.linspace(x0, x1 - 3, n)
        for i in range(n - 1):
            S.beam((xs[i], y, lo), (xs[i], y, hi), .32, B); S.beam((xs[i], y, lo if i % 2 else hi), (xs[i + 1], y, hi if i % 2 else lo), .32, B)
    for x in np.linspace(x0, x1, 14): S.beam((x, -w, hi), (x, w, hi), .35, B)
    for i in range(3): S.box(x1 - 2 - i * 4, 0, lo - .4, 2, 6.4, 1.2, Q if i % 2 == 0 else WHITE)
    S.box(-26, 0, hi, 15, 7.5, 6, (.58, .60, .62, 0)); S.box(-26, -3.85, hi + 2.4, 11, .1, 1.3, glow(NEUTRAL, .8))      # the machinery house
    for z in np.arange(4, deck, 4.6): S.beam((-gauge + 1.5, -half - 1.2, z), (-gauge + 6, -half - 1.2, z + 4.6), .45, B)          # stairs
    S.box(8, 0, lo - 4, 3, 3, 2.8, (.5, .5, .5, 0)); S.box(8, -1.6, lo - 3.4, 2.4, .1, 1.5, glow(NEUTRAL, 1.3))              # the driver's cab
    for x in np.arange(-40, 62, 12.0): S.box(x, -w - .5, lo - 1.0, 1.5, .8, .6, glow(NEUTRAL, 3.4))                          # working lamps under the boom
    for x in (0, -gauge): S.box(x, -half - 1.1, 14.6, 1.4, .6, .9, glow(NEUTRAL, 3)); S.box(x, half, deck + 2, 1.4, .6, .9, glow(NEUTRAL, 3))
    S.ball(-3, 0, apex + 2.4, 1.0, RED, n=4); S.ball(x1, 0, hi + .8, .8, RED, n=4)
    return S

# ---------- a container ship: 300 metres, bow to +x, the waterline at 0 ----------
def liner(S, lamps, full=1.0, bays=17):
    L, B = 150.0, 20.0
    deck = lambda x: 13.0 + 5.5 * max(0, (x - 112) / 38) ** 1.4 + (1.0 if x < -128 else 0)
    def half(x, z):                                       # half the beam at x along and z above the water
        k = np.clip(z / 14, -.4, 1.3); nose = 126 + 21 * max(k, 0) ** 1.6 + 3
        run = np.clip((nose - x) / (62 - 26 * max(k, 0)), 0, 1); fore = 1 - (1 - run) ** 2.3
        tail = np.clip((x + 153) / 60, 0, 1); aft = (.80 + .2 * tail) if z > 6 else np.clip((.25 + .75 * tail ** .6) * (.8 + .2 * z / 6), 0, 1)
        return B * fore * min(1, aft)
    xs = np.concatenate([np.linspace(-150, 60, 22), np.linspace(66, 150, 30)]); lev = [-1.2, 0, 1.3, 1.7, 5, 9, 12, None, None]
    NAVY, BOOT, LINE = (.030, .050, .085, 0), (.26, .035, .022, 0), (.5, .5, .48, 0)
    for side in (-1, 1):
        rows = []
        for i, z in enumerate(lev):
            row = []
            for x in xs:
                zz = z if z is not None else deck(x) + (0 if i == 7 else 1.3); row.append((min(x, 129 + 21 * max(0, min(1.15, zz / 14)) ** 1.6), side * half(min(x, 149.5), min(zz, 18)), zz))
            rows.append(row)
        S.skin(rows if side > 0 else rows, lambda i, j: BOOT if i < 2 else LINE if i == 2 else (.18, .2, .22, 0) if i == 7 else NAVY, shut=False)
    S.face([(-150, -16, -1), (-150, 16, -1), (-150, 17, 15), (-150, -17, 15)], NAVY)
    for a, b in zip(xs[:-1], xs[1:]): S.face([(a, -half(a, 14), deck(a)), (b, -half(b, 14), deck(b)), (b, half(b, 14), deck(b)), (a, half(a, 14), deck(a))], (.16, .06, .04, 0))
    for x in (-134, -98, -52, -7, 41, 90): S.box(x, -half(x, 10) - .05, 10.2, .7, .2, .5, glow(WARM, u(.4, .9)))                       # lamps along the side deck
    # the house and the bridge on top of it
    hx, W = -78.0, (.62, .62, .60, 0)
    S.box(hx, 0, 13, 13, 34, 27, W); S.box(hx, 0, 40, 11, 22, 3.6, W); S.box(hx + 1, 0, 43.4, 10, 40, 3.2, W); S.box(hx, 0, 46.6, 8, 12, 2.4, W)
    S.box(hx + 1, -20.05, 44.4, 8.5, .1, 1.5, glow(WARM, .35)); S.box(hx + 6.1, 0, 44.4, .1, 39, 1.5, glow(WARM, .30))
    for z in np.arange(14.5, 39, 3.0):
        S.box(hx, 0, z + 2.0, 14.4, 35.4, .25, (.5, .5, .5, 0))
        for x in np.arange(hx - 5, hx + 6, 2.0):
            on = R.random() < .5; S.box(x, -17.06, z + .4, 1.0, .1, 1.1, glow(pick([WARM, NEUTRAL]), u(.5, 1.6)) if on else (.02, .025, .03, 0))
        for y in np.arange(-15, 16, 3.0):
            on = R.random() < .45; S.box(hx + 6.55, y, z + .4, .1, 1.2, 1.1, glow(pick([WARM, NEUTRAL]), u(.5, 1.6)) if on else (.02, .025, .03, 0))
    S.box(hx - 1, -18.4, 17, 8.5, 2.6, 2.8, (.60, .16, .03, 0))                                                                  # the lifeboat
    S.box(-112, 0, 13, 11, 16, 25, (.50, .50, .48, 0)); S.box(-112, 0, 38, 9, 10, 8, (.04, .07, .12, 0)); S.box(-112, 0, 42, 9.1, 10.1, 1.6, (.5, .5, .5, 0))
    for y in (-2.4, 0, 2.4): S.beam((-113, y, 46), (-114.5, y, 49.5), 1.1, DARK)
    for a in (0, 1): S.beam((hx + a * 3 - 2, 0, 49), (hx + a * 3 - 2, 0, 61 - a * 4), .55, W)
    S.beam((hx - 2, -5, 56), (hx - 2, 5, 56), .35, W); S.box(hx + 1, 0, 57, .5, 6, .7, W); S.ball(hx - 1, 7, 50.4, 1.6, WHITE); S.ball(hx - 1, -7, 50.4, 1.3, WHITE)
    S.ball(hx - 2, 0, 61.6, .75, glow((1, .95, .85), 9), n=4); S.beam((138, 0, 17), (138, 0, 31), .6, W); S.ball(138, 0, 31.4, .75, glow((1, .95, .85), 9), n=4)
    S.ball(hx + 5, -20.4, 46.2, .55, glow((.1, 1, .4), 6), n=4)
    for x in (128, 134, 142): S.box(x, 0, deck(x), 3, 5, 2.2, GREY)
    # the boxes, and the frames between them that they are lashed to
    x, spots = 112.0, []
    while x > -146:
        if abs(x - hx) > 15 and abs(x + 112) > 13: spots.append(x)
        x -= 14.2
    for i, x in enumerate(spots):
        across = int(half(x + 5, 13) * 2 / 2.5); tiers = max(2, int((min(7, 3.4 + i * .8) if x > 0 else 7.4) * full + u(-1.2, .8)))
        S.box(x + 7.1, 0, 14, .7, across * 2.5, 8.2, (.24, .10, .06, 0))
        for z in (16.8, 19.4, 22): S.box(x + 7.1, 0, z, 1.3, across * 2.5 + .6, .25, GREY)
        S.box(x + 7.1, -across * 1.25 - .3, 22.2, .5, .4, .6, glow(NEUTRAL, 2.2))
        S.box(x, 0, 13, 13, across * 2.5, 1.3, (.12, .12, .13, 0))
        for j in range(across):
            t = tiers - int(R.random() < .22) - int(R.random() < .10)
            for k in range(max(1, t)):
                if 0 < j < across - 1 and k < t - 2: continue
                y, z = (j - (across - 1) / 2) * 2.5, 14.4 + k * 2.62
                if R.random() < .3: steelbox(S, x - 3.05, y, z, 0, 6.05); steelbox(S, x + 3.05, y, z, 0, 6.05)
                else: steelbox(S, x, y, z)
    lamps += [(hx + 16, -8, 47, NEUTRAL, 9000), (hx - 14, -14, 41, NEUTRAL, 6000), (128, -6, 27, NEUTRAL, 5000), (-112, -26, 34, WARM, 3000), (30, -34, 40, WARM, 7000), (-20, -34, 40, NEUTRAL, 6000), (85, -34, 38, WARM, 5000)]
    return S

# ---------- the harbour launch, 14 metres, bow to -x ----------
def launch(S, lamps):
    HULL, TRIM, W = (.030, .085, .10, 0), (.55, .16, .04, 0), (.60, .60, .56, 0)
    top = lambda x: 1.35 + .95 * max(0, (-x - 1) / 6.2) ** 1.8 + .12 * max(0, x / 7) ** 2
    def half(x, z):
        k = (z + .5) / (top(x) + .5); nose = -5.6 - 1.7 * k; return 2.15 * (1 - max(0, 1 - (x - nose) / 4.8) ** 2.2) * (.80 + .20 * k) * (1 - .12 * max(0, (x - 3) / 4))
    xs = np.linspace(-7.25, 6.8, 40); hs = [0, .30, .36, .62, .80, .88, 1.0]
    for side in (-1, 1):
        S.skin([[(max(x, -5.6 - 1.7 * k), side * max(0, half(x, -.5 + k * (top(x) + .5))), -.5 + k * (top(x) + .5)) for x in xs] for k in hs],
               lambda i, j: (.25, .04, .025, 0) if i == 0 else W if i == 1 else TRIM if i == 4 else HULL, shut=False)
    S.face([(6.8, -1.8, -.5), (6.8, 1.8, -.5), (6.8, 2, 1.45), (6.8, -2, 1.45)], HULL)
    for a, b in zip(xs[:-1], xs[1:]): S.face([(a, -max(0, half(a, top(a))), top(a) - .28), (b, -half(b, top(b)), top(b) - .28), (b, half(b, top(b)), top(b) - .28), (a, max(0, half(a, top(a))), top(a) - .28)], (.18, .12, .08, 0))
    for x in np.linspace(-4.6, 6.2, 9):                                      # old tyres for fenders
        y = -half(x, .8) - .12; S.tube([(x + .33 * math.cos(t), y, .62 + .33 * math.sin(t)) for t in np.arange(12) * math.pi / 6], .12, (.02, .02, .022, 0), 6, True)
        S.beam((x, y + .05, .95), (x, y + .1, top(x)), .05, (.3, .26, .2, 0))
    # wheelhouse with its windows, the low cabin behind and the awning over the after deck
    S.box(-1.7, 0, 1.0, 2.6, 2.7, 1.05, W); S.box(-1.7, 0, 3.0, 2.9, 3.0, .16, TRIM); S.box(-1.7, 0, 2.05, 2.36, 2.46, .95, glow((1, .62, .28), .55))
    for x in (-2.95, -2.1, -1.3, -.45):
        for y in (-1.3, 1.3): S.box(x, y, 2.0, .13, .1, 1.05, W)
    for y in (-.45, .45): S.box(-2.95, y, 2.0, .1, .1, 1.05, W)
    S.box(-1.5, -1.24, 2.05, .42, .06, .62, (.10, .06, .05, 0)); S.ball(-1.5, -1.2, 2.72, .15, (.12, .08, .06, 0), n=5)           # somebody at the wheel
    S.box(1.4, 0, 1.0, 3.4, 2.5, 1.0, W); S.box(1.4, 0, 2.0, 3.6, 2.7, .1, (.35, .36, .36, 0))
    for x in (.3, 1.1, 1.9, 2.7): S.box(x, -1.27, 1.32, .5, .06, .4, glow((1, .66, .34), .8 if x != 1.9 else .1))
    for x in (3.4, 6.2):
        for y in (-1.6, 1.6): S.beam((x, y, 1.1), (x, y, 2.9), .07, STEEL)
    S.skin([[(x, y, 2.9 + .25 * math.cos(y * .9)) for x in (3.2, 6.4)] for y in np.linspace(-1.75, 1.75, 7)], (.10, .20, .22, 0), shut=False)
    for y in (-1.95, 1.95):
        S.beam((-4.6, y * .72, 2.45), (-3.1, y, 2.25), .05, STEEL); S.beam((-6.6, y * .15, 2.95), (-4.6, y * .72, 2.45), .05, STEEL)
        for x, k in ((-6.6, .15), (-5.6, .45), (-4.6, .72), (-3.1, 1)): S.beam((x, y * k, top(x) - .2), (x, y * k, 2.95 - .33 * (x + 6.6) / 2 if x < -4.5 else 2.25), .05, STEEL)
    S.beam((-1.2, 0, 3.1), (-1.2, 0, 5.2), .09, STEEL); S.beam((-1.2, -.8, 4.3), (-1.2, .8, 4.3), .06, STEEL); S.box(-1.6, 0, 3.5, .2, 1.1, .16, WHITE)
    S.ball(-1.2, 0, 5.25, .10, glow((1, .9, .75), 14), n=4); S.ball(-2.6, 1.55, 3.0, .07, glow((1, .05, .03), 5), n=4)
    S.tube([(-.2, -.9, 3.2 ), (-.2, -.9, 3.9)], .16, DARK, 8); S.box(4.6, 0, 2.78, .5, .2, .08, glow(WARM, 6))
    for x, y in ((4.4, -.5), (5.2, .4), (5.6, -.8)): S.box(x, y, 1.1, .7, .6, .5, pick([(.3, .18, .08, 0), (.05, .15, .25, 0)]))
    S.tube([(-3.8 + .3 * math.cos(t), .1 + .3 * math.sin(t), 1.75) for t in np.arange(10) * math.pi / 5], .07, (.4, .3, .15, 0), 5, True)
    lamps += [(4.7, 0, 2.6, WARM, 26), (-4.2, -.6, 3.6, WARM, 10), (0.6, -3.2, 3.2, NEUTRAL, 9)]
    return S

def hanging(S, lamps):
    """What moves under a crane's boom: two boxes with the frame that grips them, and the trolley."""
    for i, c in enumerate(((.36, .10, .035, 0), (.04, .15, .19, 0))):
        x = (i - 1) * 600 * rad; S.box(x, 600, -2.6, 2.44, 12.2, 2.6, c, .38); S.box(x, 600, 0, 2.2, 12.2, .45, (.45, .33, .06, 0), .38); S.box(x, 600, .45, 1.8, 4, 1.0, (.4, .3, .06, 0), .38)
        for z in (-2.6, -.2): S.box(x, 600, z, 2.56, 12.3, .16, (c[0] * .6, c[1] * .6, c[2] * .6, 0), .38)
    x = 600 * rad; S.box(x, 600, 0, 5.4, 6, 1.1, (.35, .36, .38, 0)); S.box(x + 1.5, 599, -2.5, 1.9, 2.2, 2.4, (.4, .4, .4, 0)); S.box(x + 1.5, 597.8, -1.9, 1.6, .1, 1.3, glow(NEUTRAL, 1.2)); S.box(x - 2, 596.8, -.4, .8, .4, .4, glow(NEUTRAL, 5))
    lamps += [(0, 575, 14, NEUTRAL, 2600)]
    return S

def buoy(S, lamps):
    P = (.34, .035, .022, 0)
    S.tube([(0, 0, -.6), (0, 0, .0), (0, 0, .55), (0, 0, .75)], [1.25, 1.35, 1.35, 1.1], P, 20); S.tube([(0, 0, .22), (0, 0, .36)], 1.42, (.03, .03, .03, 0), 20); S.box(0, 0, .72, 1.6, 1.6, .06, (.2, .05, .04, 0))
    c = [(.75 * math.cos(t), .75 * math.sin(t)) for t in (.5, .5 + math.pi / 2, .5 + math.pi, .5 + 1.5 * math.pi)]
    for i, (x, y) in enumerate(c):
        X, Y = c[(i + 1) % 4]; g = lambda a, b, z: (a * (1 - .62 * (z - .7) / 3), b * (1 - .62 * (z - .7) / 3), z)
        S.beam(g(x, y, .7), g(x, y, 3.7), .11, P)
        for z in (.7, 1.7, 2.7): S.beam(g(x, y, z), g(X, Y, z + 1), .07, P); S.beam(g(x, y, z + 1), g(X, Y, z + 1), .07, P)
    S.box(0, 0, 3.7, .8, .8, .08, P); S.tube([(0, 0, 3.75), (0, 0, 4.15)], .16, WHITE, 8)
    S.box(0, -.52, 2.3, .8, .06, .7, (.5, .5, .46, 0)); lamps += [(1.5, -4, 4, (.6, .7, 1), 8)]
    return S

# ---------- the city ----------
SPOTS = {}
def city():
    S = Shape()
    # the land: a sea wall, the promenade, and darker ground behind
    shore = [(-52, 1180), (-40, 1250), (-31, 1420), (-22, 1480), (-12, 1500), (-3, 1460), (4, 1500), (12, 1560), (20, 1500), (30, 1450), (52, 1300)]
    line = lambda az: float(np.interp(az, *zip(*shore)))
    azs = np.arange(-54, 54.1, .5)
    for a, b in zip(azs[:-1], azs[1:]):
        p, q, P, Q = polar(a, line(a)), polar(b, line(b)), polar(a, 7000), polar(b, 7000)
        S.face([(*p, -1), (*q, -1), (*q, 3.2), (*p, 3.2)], (.22, .21, .20, 0)); S.face([(*p, 3.2), (*q, 3.2), (*Q, 3.2), (*P, 3.2)], (.05, .06, .05, 0))
    a = -50.0
    while a < 52:                                         # the promenade: lamps, trees with a light under some, small pavilions
        d = line(a); x, y = polar(a, d + 5); S.beam((x, y, 3), (x, y, 9.5), .35, GREY); S.ball(x, y, 9.8, .95, glow(WARM if R.random() < .8 else NEUTRAL, u(5, 11)), n=4)
        for _ in range(3):
            t = polar(a + u(-.4, .4), d + u(12, 45)); (tree if R.random() < .8 else palm)(S, *t, 3.2, u(8, 16), *([u(0, 1) ** 4 * 2.4] if 0 else []))
        if R.random() < .30:
            q = polar(a, d + 30); w = u(18, 46); S.box(*q, 3.2, w, 12, u(4, 8), (.2, .19, .18, 0), -a * rad); q = polar(a, d + 23.8); S.box(*q, 4.2, w * .92, .2, 2.4, glow(pick([WARM, WARM, NEUTRAL]), u(.25, .8)), -a * rad); 
            if R.random() < .5: LAMPS.append((*polar(a, d + 15), 9, WARM, 9000))
        a += u(.55, .85)
    k = [0]
    def build(az, d, w, dep, h, kind=None, shape=None, lit=None, crown=None, setback=0, wash=None, top=1.0, turn=None, beacon=None, base=None, tone=None, bend=None):
        k[0] += 1; x, y = polar(az, d); t = -az * rad + (u(-.6, .6) if turn is None else turn); shape = shape or pick(['box', 'box', 'cut', 'round', 'wing', 'bow'])
        kind = kind or pick(['glass', 'glass', 'bands', 'grid', 'fins']); base = base or pick([(.20, .21, .23), (.30, .29, .27), (.13, .15, .18), (.24, .21, .19), (.36, .36, .35)])
        lit = u(.22, .52) if lit is None else lit; z, W, D, parts = 3.2, w, dep, 1 + setback
        S.box(x, y, 3.2, w * 1.35, dep * 1.3, u(8, 18), (*[c * .8 for c in base], 0), t)                     # a podium with shops
        pw = polar(az, d - dep * .75); S.box(*pw, 4.5, w * 1.1, .3, u(2.5, 5), glow(pick([WARM, NEUTRAL, WARM]), u(.15, .6)), t)
        for i in range(parts):
            z1 = 3.2 + h * (1 if i == parts - 1 else (i + 1) / parts * u(.92, 1.12)); f = plan(shape, W, D); per = sum(math.dist(f[j], f[j - 1]) for j in range(len(f)))
            tower(f, z, z1, front(kind, per, z1 - z, base, lit, tone, wash if i == 0 else None, crown if i == parts - 1 else None, k[0] * 7 + i), t, (x, y), top, bend)
            z = z1; W *= u(.70, .86) if i < parts - 1 else top; D *= u(.70, .86) if i < parts - 1 else top
        roof(S, x, y, z, W * .92, D * .92, t, h > 175 if beacon is None else beacon)
        return x, y, z
    # far away, more light than wall
    for a in np.arange(-51, 51, 1.05):
        if R.random() < .82: build(a + u(-.5, .5), u(3600, 5600), u(28, 60), u(24, 34), u(90, 300) * (1.2 if -32 < a < -8 else .85), kind=pick(['flat', 'hdb', 'grid', 'glass']), lit=u(.2, .5), beacon=R.random() < .12)
    # blocks of flats, in groups that share a plan
    for c0, c1, d0 in ((-50, -33, 2500), (12, 26, 2700), (24, 50, 2200), (33, 51, 1800), (4, 12, 3000)):
        a = c0
        while a < c1:
            h, t, kind, base = u(70, 165), u(-.5, .5), pick(['hdb', 'hdb', 'flat']), pick([(.42, .40, .36), (.38, .30, .25), (.45, .45, .44)])
            for _ in range(int(R.integers(2, 5))):
                build(a, d0 + u(-150, 250), u(46, 82) if kind == 'hdb' else u(24, 34), 14 if kind == 'hdb' else 24, h * u(.95, 1.06), kind, 'box', u(.20, .36), turn=t + pick([0, 0, .9]), base=base, beacon=False); a += u(1.3, 2.4)
            a += u(.3, 1.4)
    # the banks and offices, close together: some dressed in light
    ICE, GOLD, TEAL, ROSE = (.55, .75, 1.0), (1.0, .66, .30), (.25, .85, .85), (.85, .45, .75)
    core = [(-31.4, 2100, 48, 34, 118, 'bands', 'box', 0, None), (-29.6, 1900, 40, 40, 165, 'glass', 'cut', 0, (ICE, 1.6, 9)), (-27.7, 2250, 46, 40, 232, 'fins', 'box', 1, (ICE, 2.2, 14)),
            (-26.2, 1850, 44, 36, 176, 'grid', 'box', 0, None), (-24.6, 2150, 46, 46, 288, 'glass', 'cut', 2, (GOLD, 2.4, 16)), (-23.1, 1880, 38, 38, 205, 'bands', 'round', 0, (ICE, 1.5, 8)),
            (-21.4, 2100, 50, 40, 262, 'glass', 'wing', 0, (TEAL, 1.5, 12)), (-19.9, 1840, 46, 34, 152, 'grid', 'bow', 1, (GOLD, 1.6, 9)), (-18.5, 2180, 42, 42, 284, 'fins', 'cut', 1, (ICE, 2.6, 18)),
            (-17.0, 1900, 40, 36, 214, 'glass', 'bow', 0, None), (-15.3, 2080, 50, 36, 246, 'bands', 'box', 2, (GOLD, 1.6, 10)), (-14.0, 1830, 40, 32, 138, 'glass', 'round', 0, (ROSE, 1.2, 7)), (-12.4, 2050, 44, 36, 182, 'glass', 'box', 1, None)]
    for a, d, w, dep, h, kind, shape, sb, crown in core:
        build(a, d, w, dep, h, kind, shape, crown=crown, setback=sb, wash=((1, .72, .42), u(.5, 2.2), u(8, 26)) if R.random() < .7 else None, tone=pick([ICE, GOLD, ICE]), top=u(.88, 1) if sb == 0 else 1, turn=u(-.75, .75))
    for a in np.arange(-33, -10.5, .95): build(a + u(-.3, .3), u(1600, 1760), u(26, 48), u(20, 30), u(24, 84), kind=pick(['grid', 'bands', 'flat', 'glass']), lit=u(.3, .6), wash=((1, .7, .4), u(.5, 2), 12) if R.random() < .4 else None, beacon=False)
    for a in np.arange(-33, -8, 1.25): build(a + u(-.5, .5), u(2400, 3000), u(36, 54), u(30, 40), u(130, 270), crown=(pick([ICE, GOLD]), u(.8, 1.8), 10) if R.random() < .5 else None)
    for a, h in ((-1.4, 120), (.6, 165), (2.5, 142), (3.7, 96), (8.9, 118), (10.4, 152), (11.9, 104), (17.6, 134), (19.4, 172), (21.0, 122), (38, 150), (43, 128), (-36.5, 132), (-42, 108)):
        build(a, u(2100, 2700), u(32, 46), u(26, 36), h, crown=(pick([ICE, GOLD, TEAL]), u(.6, 1.6), 9) if R.random() < .5 else None, wash=((1, .72, .42), u(.4, 1.4), 14) if R.random() < .5 else None)
    # the hotel: three towers that lean together, under one long deck with a garden on it
    D, mid = 1780, -5.4; cx, cy = polar(mid, D); t = -mid * rad + .16; c, s = math.cos(t), math.sin(t); at = lambda a, b, z=0: (cx + a * c - b * s, cy + a * s + b * c, z)
    for i, ox in enumerate((-104, 0, 104)):
        for leg, (y0, lean) in enumerate(((-13, -17), (12, 13))):                    # the front half stands out at the foot and curves in to meet the other
            w, dep = 60 - 2 * i, 13; f = [(-w / 2 + w * j / 6, -dep / 2 - 1.6 * math.sin(math.pi * j / 6)) for j in range(7)] + [(w / 2, dep / 2), (-w / 2, dep / 2)]
            per = sum(math.dist(f[j], f[j - 1]) for j in range(len(f)))
            bend = lambda p, q, y0=y0, lean=lean: np.stack([p[:, 0] * (1.10 - .10 * q), p[:, 1] + y0 * .55 + lean * (1 - q) ** 2.2], 1)
            tower(f, 3.2, 191, front('hotel', per, 188, (.20, .20, .21), .34, None, ((1, .74, .46), 1.8, 20), (GOLD, 1.5, 8), 900 + i * 2 + leg), t, at(ox, 0)[:2], None, bend)
        S.beam(at(ox - 29, -8, 188), at(ox + 29, -8, 188), 1.0, glow(WARM, .9))
    n = 60; rings = []
    for i in range(n + 1):
        a = -186 + 356 * i / n; e = max(.02, 1 - abs(2 * i / n - 1) ** 5); wide = 19.5 * e ** .6; dz = 1.5 * math.sin(math.pi * i / n); y = -6 * math.sin(math.pi * i / n)
        rings.append([at(a, y + wide * math.cos(q), 199.5 + dz + (2.2 if math.sin(q) > 0 else 8.5 * e ** .5) * math.sin(q)) for q in np.linspace(-math.pi, math.pi, 17)[:-1]])
    S.skin(rings, (.42, .43, .45, 0))
    for i in range(n):
        a = -184 + 352 * i / n; b = a + 352 / n; y = lambda q: -6 * math.sin(math.pi * (q + 184) / 352) - 19.3 * max(.02, 1 - abs(2 * (q + 184) / 352 - 1) ** 5) ** .6
        z = lambda q: 201.2 + 1.5 * math.sin(math.pi * (q + 184) / 352); S.beam(at(a, y(a) - .3, z(a)), at(b, y(b) - .3, z(b)), .7, glow((1, .78, .5), 1.0 + .5 * (i % 3 == 0)))
        for _ in range(2):
            if R.random() < .72: (tree if R.random() < .7 else palm)(S, *at(a + u(0, 5), u(-13, 6))[:2], 201.5, u(5, 9.5))
    for a, w, h in ((-118, 26, 7), (-40, 34, 6), (46, 22, 8), (110, 40, 6)): S.box(*at(a, -2)[:2], 201.5, w, 12, h, (.3, .3, .3, 0), t); S.box(*at(a, -8.2)[:2], 202.6, w * .9, .2, 2.6, glow(WARM, .7), t)
    S.box(*at(0, -45)[:2], 3.2, 330, 34, 17, (.24, .24, .25, 0), t); S.box(*at(0, -62.3)[:2], 5, 318, .3, 9, glow((1, .72, .42), .33), t)      # the low arcade along the water
    for a in np.arange(-155, 156, 6.2): S.box(*at(a, -62.8)[:2], 4, .9, .5, 13, (.3, .3, .3, 0), t)
    for a in np.arange(-150, 151, 50): S.skin([[at(a + 24 * math.cos(q), -62 + p * 34, 19 + 7 * math.sin(q)) for q in np.linspace(0, math.pi, 9)] for p in (0, 1)], (.35, .38, .42, .10), shut=False)
    LAMPS.extend([(*at(a, -110, 14), (1, .74, .48), 22000) for a in (-104, 0, 104)]); LAMPS.extend([(*at(a, -40, 176), (1, .78, .5), 6000) for a in (-150, -52, 52, 150)])
    # the museum: ten petals of a lotus, standing on their point
    mx, my = polar(1.9, 1500)
    for i in range(10):
        q0 = i * 2 * math.pi / 10 + .2; long = 34 + 9 * math.sin(i * 1.3); rr = []
        for v in np.linspace(0, 1, 11):
            out, z, w = 5 + long * v ** 1.15, 9 + (24 + 13 * math.sin(i * .9 + 1.6)) * v ** 1.9, 2.5 + 9.5 * math.sin(math.pi * min(1, .12 + .80 * v)) ** .8
            thick = 6.5 * (1 - .75 * v); ring = []
            for a, b in ((-1, .35), (0, 1), (1, .35), (.7, 0), (0, -.35), (-.7, 0)): X, Y = out, a * w; ring.append((mx + X * math.cos(q0) - Y * math.sin(q0), my + X * math.sin(q0) + Y * math.cos(q0), z - thick * (1 - b) * .5 - (thick * .5 if b <= 0 else 0) * 0 + (0 if b > .5 else -thick * .4)))
            rr.append(ring)
        S.skin(rr, (.72, .72, .74, .05)); S.face(rr[-1], glow(NEUTRAL, .45))
    LAMPS.extend([(mx + 46 * math.cos(q), my - 34 + 12 * math.sin(q), 5, (.95, .85, .75), 2600) for q in (0, 1.6, 3.14, 4.7)]); S.box(mx, my, 3, 34, 34, 5, glow(NEUTRAL, .12))
    # the wheel
    wx, wy = polar(6.6, 1800); rw, hz, tw = 72, 88, -6.6 * rad + .45; wc, ws = math.cos(tw), math.sin(tw); wat = lambda a, b, z: (wx + a * wc - b * ws, wy + a * ws + b * wc, z); N = 28
    for off in (-3.2, 3.2):
        S.tube([wat(rw * math.cos(q), off, hz + rw * math.sin(q)) for q in np.arange(84) * math.pi / 42], .75, (.55, .75, 1.0, .75), 6, True)
    for i in range(84):
        q, p = i * math.pi / 42, (i + 1) * math.pi / 42; a = wat(rw * math.cos(q), -3.2, hz + rw * math.sin(q)); b = wat(rw * math.cos(p), 3.2, hz + rw * math.sin(p)); S.beam(a, b, .5, (.6, .65, .75, .10))
    for i in range(N):
        q = i * 2 * math.pi / N; S.beam(wat(0, (-1) ** i * 5, hz), wat(rw * math.cos(q), 0, hz + rw * math.sin(q)), .42, (.55, .62, .75, .10))
        a = wat((rw + 4.6) * math.cos(q), 0, hz + (rw + 4.6) * math.sin(q)); S.ball(*a, 3.4, (.55, .75, 1.0, .5), 0, .8, 6); S.ball(a[0], a[1] - 2.6, a[2] - .3, 1.5, glow(NEUTRAL, 1.4), n=4)
    for a, b in ((-34, -9), (34, -9), (-34, 9), (34, 9)): S.beam(wat(a, b * 1.6, 3), wat(0, b * .8, hz), 2.0, (.5, .52, .55, 0))
    S.ball(*wat(0, 0, hz), 4, (.5, .52, .55, 0)); S.box(wx, wy, 3, 90, 40, 13, (.25, .25, .26, 0), tw); S.box(*wat(0, -20.4, 0)[:2], 5, 86, .3, 7, glow(WARM, .45), tw)
    LAMPS.append((*wat(0, -30, 20), (.7, .8, 1), 26000))
    # two glasshouses with ribs, and a grove of steel trees
    for a, d, w, h in ((12.6, 1700, 76, 40), (15.9, 1720, 62, 54)):
        x, y = polar(a, d); arcs = [[(x + w * v, y + 40 * math.cos(q), 3 + h * math.sin(q) * (1 - v * v) ** .6 * (1 + .35 * v)) for q in np.linspace(math.pi, 2 * math.pi, 14)[::-1] - math.pi] for v in np.linspace(-1, 1, 19)]
        S.skin(arcs, lambda i, j: (.30, .46, .42, .10 + .16 * float(R.random()) ** 2), shut=False)
        for r in arcs[::2]:
            for p, q in zip(r[:-1], r[1:]): S.beam(p, q, 1.1, (.6, .62, .62, .16))
    for i in range(9):
        x, y = polar(8.9 + i * .33 + u(-.1, .1), u(1640, 1760)); h = u(26, 48); S.tube([(x, y, 3 + h * v) for v in (0, .3, .7, .88, 1)], [3.4, 2.2, 1.9, 4.5, h * .28], (.30, .16, .40, .30), 10)
    # ports: a quay that runs away from the visitor, its cranes, the yard and a ship at the berth
    def port(p0, p1, side, cranes, name):
        a, b = np.array(polar(*p0)), np.array(polar(*p1)); far = np.linalg.norm(b - a); e = (b - a) / far; w = np.array((-e[1], e[0])) * side      # w: out over the water
        g = lambda along, out, z=0: (*(a + e * along + w * out), z); turn = math.atan2(e[1], e[0])
        S.face([g(-60, 0, 3.4), g(far + 160, 0, 3.4), g(far + 160, -520, 3.4), g(-60, -520, 3.4)][::side], (.17, .17, .18, 0))
        S.face([g(-60, 0, -1), g(far + 160, 0, -1), g(far + 160, 0, 3.4), g(-60, 0, 3.4)], (.13, .13, .13, 0)); S.face([g(-60, 0, -1), g(-60, -520, -1), g(-60, -520, 3.4), g(-60, 0, 3.4)], (.13, .13, .13, 0))
        for i, (along, k_) in enumerate(cranes):
            q = Shape(); crane(q); q.moved(*g(along, -5)[:2], 3.2, math.atan2(w[1], w[0]), k_); S.add(q)
            f = lambda x, z: g(along, -5 + x * k_, 3.2 + z * k_); SPOTS.setdefault('booms', []).append([f(9, 40.4), f(58, 40.4), k_])
            LAMPS.extend([(*f(20, 36)[:2], f(20, 36)[2], NEUTRAL, 7000), (*g(along - 14, -34 * k_, 30), WARM, 7000), (*g(along - 24, 14, 24), NEUTRAL, 2200)])
        for i, along in enumerate(np.arange(-46, far + 120, 15.0)):                                                 # the yard: blocks of boxes with lanes between
            if i % 7 == 6: continue
            base = u(2, 5.4)
            for j in range(26):
                if j % 8 == 7: continue
                out = -52 - j * 6.0
                for q in range(2):
                    for z in range(int(np.clip(base + u(-1.4, 1.4), 0, 6))):
                        if R.random() < .97 and (j < 9 or z > 1 or along < 0): steelbox(S, *g(along, out - q * 2.5)[:2], 3.4 + z * 2.6, turn)
        for i in range(5):                                                                                          # yard cranes on wheels
            along, out = u(-20, far), -52 - 48 * int(R.integers(0, 3)); q = [g(along + x, out - y, z) for x in (-5, 5) for y in (-3, 24) for z in (3.4, 24)]
            for m in range(0, 8, 2): S.beam(q[m], q[m + 1], 1.1, (.55, .42, .12, 0))
            for m, n_ in ((1, 3), (5, 7), (1, 5), (3, 7)): S.beam(q[m], q[n_], 1.3, (.55, .42, .12, 0))
            S.box(*g(along, out - 11, 0)[:2], 24.4, 5, 5, 2.4, (.5, .5, .48, 0), turn); S.box(*g(along, out - 3, 0)[:2], 23, 3, .8, .7, glow(NEUTRAL, 3.4), turn)
        for along in np.arange(-40, far + 140, 95):                                                                 # high masts with floodlights
            for out in (-47, -240):
                S.beam(g(along, out, 3), g(along, out, 37), .9, GREY); S.box(*g(along, out)[:2], 36.4, 6, 6, 1.6, glow(NEUTRAL, 5.5), turn); LAMPS.append((*g(along, out, 34), pick([NEUTRAL, WARM]), 24000))
        return g, turn, far
    g, turn, far = port((33.5, 600), (17.2, 1220), 1, [(20, 1.0), (165, 1.0), (330, 1.0), (520, 1.0)], 'right')
    q, l2 = Shape(), []; liner(q, l2, .86); q.moved(*g(275, 24)[:2], 0, turn + math.pi, .92); S.add(q)
    g, turn, far = port((-40.0, 660), (-31.4, 1080), -1, [(40, 1.0), (250, 1.0)], 'left')
    # two bulk carriers with their own derricks, and a ferry, at anchor in the roads
    HULL, HOUSE = (.05, .045, .05, 0), (.52, .52, .50, 0)
    for a, d, L in ((-15.6, 1330, 118), (11.2, 1370, 92), (-27.4, 1240, 38)):
        x, y = polar(a, d); q = Shape(); big = L > 50; H, B = (9.5, 20) if big else (3.4, 9); hw = lambda t: B / 2 * (1 - max(0, (t - .72) / .28) ** 2.2) * (1 if t > .08 else .8)
        rows = [[(L * (t - .5) + (z / H) * max(0, t - .8) * 24 * H / 9.5, -hw(t), z + (z > H / 2) * 2.2 * H / 9.5 * max(0, t - .8) * 5) for t in np.linspace(0, 1, 24)] for z in (-1, 1, H)]
        for sgn in (1, -1): q.skin([[(X, sgn * Y, Z) for X, Y, Z in r] for r in rows], lambda i, j: (.20, .04, .03, 0) if i == 0 else HULL, shut=False)
        q.box(0, 0, H - .5, L * .86, B * .8, .8, (.12, .06, .05, 0))
        for f in range(5 if big else 2): q.box(-L * .40 - f * .3, 0, H + f * 3, L * .11 - f * .7 if big else L * .62, B * (.95 if big else .8), 2.8, HOUSE); q.box(-L * .40, -B * .476 - .1, H + f * 3 + 1.0, L * (.09 if big else .56), .2, 1.0, glow(pick([WARM, NEUTRAL]), u(.35, .9)))
        q.beam((-L * .40, 0, H + 6), (-L * .40, 0, H + (27 if big else 13)), .5, GREY); q.ball(-L * .40, 0, H + (27 if big else 13), .8, glow((1, .95, .85), 6), n=4)
        if big:
            q.box(-L * .47, 0, H, 5, 6, 19, (.30, .10, .05, 0)); q.beam((L * .46, 0, H), (L * .46, 0, H + 14), .5, GREY); q.ball(L * .46, 0, H + 14, .8, glow((1, .95, .85), 6), n=4)
            for m in np.arange(-.22, .42, .17): q.beam((L * m, 0, H), (L * m, 0, H + 14), 1.8, (.45, .36, .18, 0)); q.beam((L * m, 0, H + 13), (L * m + 15, 0, H + 19), .9, (.45, .36, .18, 0)); q.box(L * m + 8, 0, H, 11, 14, 1.8, (.22, .10, .06, 0)); q.box(L * m, -1, H + 8, 1, .8, .7, glow(WARM, 3))
        S.add(q.moved(x, y, 0, -a * rad + u(-.35, .35))); LAMPS.append((x, y - 26, 18, WARM, 5000 if big else 900))
    return S

# ---------- Blender ----------
def material(bpy, name, haze, pics=None):
    m = bpy.data.materials.new(name); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; N.clear()
    b, out = N.new('ShaderNodeBsdfPrincipled'), N.new('ShaderNodeOutputMaterial'); em = N.new('ShaderNodeEmission'); add = N.new('ShaderNodeAddShader'); mix, hz = N.new('ShaderNodeMixShader'), N.new('ShaderNodeEmission')
    if pics:
        A, E = [N.new('ShaderNodeTexImage') for _ in pics]
        for n, p, k in zip((A, E), pics, 'AE'):
            h, w = p.shape[:2]; im = bpy.data.images.new(name + k, w, h, alpha=True, float_buffer=True); im.colorspace_settings.name = 'Non-Color'; im.alpha_mode = 'CHANNEL_PACKED'
            q = np.ones((h, w, 4), np.float32); q[..., :p.shape[2]] = p; im.pixels.foreach_set(q.ravel()); im.update(); n.image = im; n.interpolation = 'Linear'
        L.new(A.outputs['Color'], b.inputs['Base Color']); L.new(A.outputs['Alpha'], b.inputs['Roughness']); L.new(E.outputs['Color'], em.inputs['Color'])
    else:
        a = N.new('ShaderNodeAttribute'); a.attribute_name = 'col'; L.new(a.outputs['Color'], b.inputs['Base Color']); L.new(a.outputs['Color'], em.inputs['Color'])
        g = N.new('ShaderNodeAttribute'); g.attribute_name = 'lum'; L.new(g.outputs['Fac'], em.inputs['Strength']); b.inputs['Roughness'].default_value = .55
        # nothing out here is freshly painted
        t, no, ramp, mul = N.new('ShaderNodeTexCoord'), N.new('ShaderNodeTexNoise'), N.new('ShaderNodeMapRange'), N.new('ShaderNodeMix'); mul.data_type = 'RGBA'; mul.blend_type = 'MULTIPLY'; mul.inputs[0].default_value = 1
        no.inputs['Scale'].default_value = .35 if haze else 1.6; no.inputs['Detail'].default_value = 5; ramp.inputs[3].default_value = .45; ramp.inputs[4].default_value = 1.5
        L.new(t.outputs['Object'], no.inputs['Vector']); L.new(no.outputs['Fac'], ramp.inputs[0]); L.new(a.outputs['Color'], mul.inputs[6]); L.new(ramp.outputs[0], mul.inputs[7]); L.new(mul.outputs[2], b.inputs['Base Color'])
    L.new(b.outputs[0], add.inputs[0]); L.new(em.outputs[0], add.inputs[1])
    if haze:
        cam, ex = N.new('ShaderNodeCameraData'), N.new('ShaderNodeMath'); ex.operation = 'MULTIPLY'; ex.inputs[1].default_value = -1 / haze; pw = N.new('ShaderNodeMath'); pw.operation = 'EXPONENT'; inv = N.new('ShaderNodeMath'); inv.operation = 'SUBTRACT'; inv.inputs[0].default_value = 1
        L.new(cam.outputs['View Distance'], ex.inputs[0]); L.new(ex.outputs[0], pw.inputs[0]); L.new(pw.outputs[0], inv.inputs[1]); L.new(inv.outputs[0], mix.inputs[0]); hz.inputs[0].default_value = (*HAZE, 1)
        L.new(add.outputs[0], mix.inputs[1]); L.new(hz.outputs[0], mix.inputs[2]); L.new(mix.outputs[0], out.inputs[0])
    else: L.new(add.outputs[0], out.inputs[0])
    m.cycles.emission_sampling = 'NONE'                    # lamps that must light things are lamps of their own
    return m

def shoot(name, S, lamps, view, samples, scale=1.0, haze=5200, eye=6.0, moon=1.0, ppd=PPD):
    """view: from and to, in degrees across and up"""
    import bpy
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene
    def mesh(name, v, f, mat, smooth):
        me = bpy.data.meshes.new(name); me.from_pydata([tuple(map(float, p)) for p in v], [], f); me.materials.append(mat); me.polygons.foreach_set('use_smooth', smooth)
        o = bpy.data.objects.new(name, me); sc.collection.objects.link(o); return me
    me = mesh('things', S.v, S.f, material(bpy, 'paint', haze), S.smooth); c = np.array(S.c, np.float32); cc = c.copy(); cc[:, 3] = 1
    me.attributes.new('col', 'FLOAT_COLOR', 'FACE').data.foreach_set('color', cc.ravel()); me.attributes.new('lum', 'FLOAT', 'FACE').data.foreach_set('value', c[:, 3])
    for i, (rings, along, up, W, H, pic) in enumerate(FRONTS):
        n, v, f, uv = len(rings[0]), [], [], []
        for r in rings: v += r
        for a in range(len(rings) - 1):
            for j in range(n):
                k = (j + 1) % n; f.append((a * n + j, a * n + k, a * n + n + k, a * n + n + j)); uv += [(along[j] / W, up[a] / H), (along[j + 1] / W, up[a] / H), (along[j + 1] / W, up[a + 1] / H), (along[j] / W, up[a + 1] / H)]
        me = mesh(f'front{i}', v, f, material(bpy, f'front{i}', haze, pic), [False] * len(f)); me.uv_layers.new().data.foreach_set('uv', np.array(uv, np.float32).ravel())
        cap = mesh(f'cap{i}', rings[-1], [tuple(range(n))], bpy.data.materials['paint'], [False]); cap.attributes.new('col', 'FLOAT_COLOR', 'FACE').data.foreach_set('color', [.12, .12, .13, 1])
    for x, y, z, col, w in lamps:
        l = bpy.data.lights.new('lamp', 'POINT'); l.energy = w; l.color = col; l.shadow_soft_size = .5; o = bpy.data.objects.new('lamp', l); o.location = (x, y, z); sc.collection.objects.link(o)
    l = bpy.data.lights.new('moon', 'SUN'); l.energy = .30 * moon; l.color = (.55, .72, 1.0); l.angle = .02; o = bpy.data.objects.new('moon', l); o.rotation_euler = (58 * rad, 0, 62 * rad); sc.collection.objects.link(o)
    w = bpy.data.worlds.new('sky'); sc.world = w; w.use_nodes = True; N, L = w.node_tree.nodes, w.node_tree.links; g, sep, ramp = N.new('ShaderNodeTexCoord'), N.new('ShaderNodeSeparateXYZ'), N.new('ShaderNodeValToRGB')
    L.new(g.outputs['Generated'], sep.inputs[0]); L.new(sep.outputs[2], ramp.inputs[0]); L.new(ramp.outputs[0], N['Background'].inputs[0]); ramp.color_ramp.elements[0].color = (.080, .074, .125, 1); ramp.color_ramp.elements[1].position = .55; ramp.color_ramp.elements[1].color = (.016, .028, .075, 1)
    N['Background'].inputs[1].default_value = 1.25 * moon
    cd = bpy.data.cameras.new('eye'); cam = bpy.data.objects.new('eye', cd); cam.location = (0, 0, eye); cam.rotation_euler = (90 * rad, 0, 0); sc.collection.objects.link(cam); sc.camera = cam; cd.clip_end = 20000
    cd.type = 'PANO'; cd.panorama_type = 'EQUIRECTANGULAR'; cd.longitude_min, cd.longitude_max, cd.latitude_min, cd.latitude_max = [v * rad for v in view]
    sc.render.engine = 'CYCLES'; cy = sc.cycles; cy.device = 'CPU'; cy.samples = samples; cy.use_denoising = True; cy.denoiser = 'OPENIMAGEDENOISE'; cy.denoising_prefilter = 'ACCURATE'; cy.use_adaptive_sampling = False
    cy.seed = 3; cy.max_bounces = 3; cy.diffuse_bounces = 2; cy.glossy_bounces = 2; cy.sample_clamp_indirect = 1.0; cy.filter_width = 1.2
    sc.render.film_transparent = True; sc.render.threads_mode = 'FIXED'; sc.render.threads = 2
    sc.render.resolution_x, sc.render.resolution_y = round((view[1] - view[0]) * ppd * scale), round((view[3] - view[2]) * ppd * scale); sc.render.resolution_percentage = 100
    sc.view_settings.view_transform = 'Raw'; s = sc.render.image_settings; s.file_format = 'OPEN_EXR'; s.color_depth = '16'; s.color_mode = 'RGBA'; sc.render.filepath = f'{OUT}/{name}.exr'; bpy.ops.render.render(write_still=True)
    im = bpy.data.images.load(f'{OUT}/{name}.exr'); im.colorspace_settings.name = 'Non-Color'; w_, h_ = im.size; q = np.empty(w_ * h_ * 4, np.float32); im.pixels.foreach_get(q); np.save(f'{OUT}/{name}.npy', q.reshape(h_, w_, 4)[::-1])

def pack():
    from PIL import Image
    os.makedirs(HERE + '/../img/quay', exist_ok=True)
    code = lambda c: np.clip(np.where(c < .0031308, c * 12.92, 1.055 * np.maximum(c, 1e-6) ** (1 / 2.4) - .055), 0, 1)
    def bare(a):                                          # the colour without its cover, spread out under the clear parts so no edge shows a fringe
        c, k = a[..., :3].astype(float), np.clip(a[..., 3:].astype(float), 0, 1); cs, ks = c.copy(), k.copy()
        out, done = np.where(k > .5, c / np.maximum(k, 1e-4), 0), k > .5
        for step in (1, 1, 1, 2, 3, 4, 6, 9, 14, 22, 40, 80):
            for ax in (0, 1):
                f = lambda q: sum(np.roll(q, i, ax) for i in range(-step, step + 1)) / (2 * step + 1)
                cs, ks = f(cs), f(ks)
            new = ~done & (ks > 1e-3); out = np.where(new, cs / np.maximum(ks, 1e-4), out); done = done | new
        return np.where(done, out, HAZE), k
    def save(name, c, k=None, **o):
        q = np.concatenate([code(c), k], 2) if k is not None else code(c)
        Image.fromarray((q * 255 + .5).astype('uint8')).save(f'{HERE}/../img/quay/{name}.webp', method=6, exact=True, **o); print(name, q.shape, os.path.getsize(f'{HERE}/../img/quay/{name}.webp'))
    a = np.load(f'{OUT}/city.npy'); save('city', *bare(a), quality=int(os.environ.get('Q', 86)), alpha_quality=90)
    # What the sea makes of it: every facet of a wave shows another height, so a light is drawn out into a
    # column. Down goes how far below the horizon, as a square root of 24 degrees; the ripples come later
    rows, up = 64, LOW + (a.shape[0] - .5 - np.arange(a.shape[0])) / PPD; light = np.minimum(a[..., :3], 3.0) - np.array(HAZE) * a[..., 3:] * .35; out = np.zeros((rows, a.shape[1], 3))
    for i in range(rows):
        d = ((i + .5) / rows) ** 2 * 24; s = .30 + .42 * d; w = np.exp(-((up - d * .80) / s) ** 2 / 2) * (up > -.1); out[i] = np.einsum('h,hwc->wc', w, np.maximum(light, 0)) / (s * 2.507 * PPD)
    out = out.reshape(rows, 1024, 4, 3).mean(2); save('water', out * 2.0, quality=82)
    # the ship, the launch, the buoy and the crane's loads share a sheet
    sheet, cover = np.full((320, 640, 3), .02), np.zeros((320, 640, 1))
    for name, x, y in (('ship', 7, 7), ('boat', 7, 170), ('buoy', 274, 170), ('box', 350, 170)):
        c, k = bare(np.load(f'{OUT}/{name}.npy')); h, w = k.shape[:2]; sheet[y - 6:y + h + 6, x - 6:x + w + 6] = np.pad(c, ((6, 6), (6, 6), (0, 0)), 'edge')[:, :646]; cover[y:y + h, x:x + w] = k; print(name, x, y, w, h)
    save('craft', sheet, cover, quality=86, alpha_quality=100)

def degrees_of(p, eye=6.0): return [math.degrees(math.atan2(p[0], p[1])), math.degrees(math.atan2(p[2] - eye, math.hypot(p[0], p[1])))]

if __name__ == '__main__':
    what = sys.argv[1]; n = int(sys.argv[2]) if len(sys.argv) > 2 else 16; k = float(sys.argv[3]) if len(sys.argv) > 3 else 1.0; S = Shape(); lamps = []
    if what == 'city':
        S = city(); view = [float(v) for v in sys.argv[4].split(',')] if len(sys.argv) > 4 else (-WIDE / 2, WIDE / 2, LOW, LOW + TALL / PPD)
        json.dump([[degrees_of(a), degrees_of(b), s / math.hypot(*a[:2]) / rad] for a, b, s in SPOTS['booms']], open(f'{OUT}/booms.json', 'w')); shoot('city', S, LAMPS, view, n, k)
    elif what == 'ship': liner(S, lamps); shoot('ship', S.moved(0, 1300, 0, -.20), [(x * math.cos(-.2) - y * math.sin(-.2), 1300 + x * math.sin(-.2) + y * math.cos(-.2), z, c, w) for x, y, z, c, w in lamps], (-7.1, 7.1, -.75, 2.6), n, k, 0, 13, 1.3, 44)
    elif what == 'boat': launch(S, lamps); c, s = math.cos(.38), math.sin(.38); shoot('boat', S.moved(0, 180, 0, .38), [(x * c - y * s, 180 + x * s + y * c, z, q, w) for x, y, z, q, w in lamps], (-2.4, 2.4, -2.75, -.2), n, k, 0, 7, 1.3, 52)
    elif what == 'buoy': buoy(S, lamps); shoot('buoy', S.moved(0, 180, 0, .3), [(x, 180 + y, z, q, w) for x, y, z, q, w in lamps], (-.55, .55, -2.45, -.55), n, k, 0, 7, 1.3, 52)
    elif what == 'box': hanging(S, lamps); shoot('box', S, lamps, (-1.5, 1.5, -.5, .5), n, k, 0, 0, 1.3, 60)
    elif what == 'pack': pack()
