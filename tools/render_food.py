"""Food pieces and fillings. Every function draws onto a Canvas at (cx, cy)."""
import math
import numpy as np
from render_core import (C, mix, smooth, blur, noise, grid, rot, m_ellipse, m_rrect, m_blob,
                         wobble, disk, shade, steel, put, solid, Canvas, LIGHT)


def _rng(rng):
    return int(rng.integers(1 << 30))


def _ang(rng):
    return rng.uniform(0, 2 * math.pi)


# ----------------------------------------------------------------- tiny bits
def cumin(cv, cx, cy, L, rng, col=(0.43, 0.31, 0.17)):
    s = int(L + 4)
    U, V = rot(*grid(s, s), _ang(rng))
    b = max(1.0, L * 0.17)
    m = m_ellipse(U, V, L / 2, b)
    alb = solid((s, s), C(*col)) * (0.8 + 0.35 * np.cos(V / b * 2.4) ** 2)[..., None]
    put(cv, cx, cy, m, alb, bevel=1, lift=0.8, spec=0.15, cast=(0.3, 1, 1, 0.8), contact=None)


def seed(cv, cx, cy, kind, rng, scale=1.0):
    if kind == "jeera":
        cumin(cv, cx, cy, 8 * scale, rng)
    elif kind == "saunf":
        cumin(cv, cx, cy, 9 * scale, rng, col=(0.55, 0.60, 0.36))
    elif kind == "ajwain":
        cumin(cv, cx, cy, 4.5 * scale, rng, col=(0.46, 0.38, 0.27))
    elif kind == "methi":
        s = int(6 * scale + 4)
        U, V = rot(*grid(s, s), _ang(rng))
        m = m_rrect(U, V, 3 * scale, 2.1 * scale, 1.2 * scale)
        put(cv, cx, cy, m, solid((s, s), C(0.78, 0.60, 0.30)), bevel=1, spec=0.1,
            cast=(0.3, 1, 1, 0.8), contact=None)
    elif kind == "pepper":
        s = int(5 * scale + 4)
        X, Y = grid(s, s)
        m = m_blob(X, Y, 2.3 * scale, rng, 0.15)
        alb = solid((s, s), C(0.16, 0.13, 0.11)) * (0.7 + 0.6 * noise(s, s, 1.5, 2, _rng(rng)))[..., None]
        put(cv, cx, cy, m, alb, bevel=1.2, lift=1.2, spec=0.2, cast=(0.35, 1, 1, 0.8), contact=None)
    elif kind == "chia":
        s = int(4 * scale + 4)
        U, V = rot(*grid(s, s), _ang(rng))
        m = m_ellipse(U, V, 1.6 * scale, 1.15 * scale)
        tone = rng.choice([0.25, 0.32, 0.55, 0.8])
        put(cv, cx, cy, m, solid((s, s), C(tone, tone * 0.96, tone * 0.92)), bevel=1, spec=0.25,
            cast=None, contact=(0.3, 0.5, 0.5, 0.6))
    elif kind == "flax":
        s = int(7 * scale + 4)
        U, V = rot(*grid(s, s), _ang(rng))
        m = m_ellipse(U, V, 3.0 * scale, 1.7 * scale)
        put(cv, cx, cy, m, solid((s, s), C(0.47, 0.28, 0.13)), bevel=1, spec=0.45, shin=40,
            cast=(0.3, 1, 1, 0.8), contact=None)
    elif kind == "pumpkin":
        s = int(14 * scale + 4)
        U, V = rot(*grid(s, s), _ang(rng))
        b = 3.0 * scale * (1 - 0.35 * U / (6.5 * scale))
        m = np.clip((1 - np.sqrt((U / (6.5 * scale)) ** 2 + (V / np.maximum(b, 0.5)) ** 2)) * 3 + 0.5, 0, 1)
        t = np.sqrt((U / (6.5 * scale)) ** 2 + (V / np.maximum(b, 0.5)) ** 2)
        alb = mix(solid((s, s), C(0.36, 0.50, 0.22)), C(0.55, 0.64, 0.34), smooth(0.6, 0.95, t))
        put(cv, cx, cy, m, alb, bevel=2, lift=0.8, spec=0.2, cast=(0.3, 1, 2, 1), contact=None)
    elif kind == "sunflower":
        s = int(11 * scale + 4)
        U, V = rot(*grid(s, s), _ang(rng))
        m = m_ellipse(U, V, 5 * scale, 2.1 * scale)
        alb = mix(solid((s, s), C(0.74, 0.71, 0.62)), C(0.50, 0.46, 0.40), smooth(2.5 * scale, 5 * scale, U))
        put(cv, cx, cy, m, alb, bevel=1.5, lift=0.8, spec=0.1, cast=(0.3, 1, 1, 0.8), contact=None)
    elif kind == "sesame":
        s = int(6 * scale + 4)
        U, V = rot(*grid(s, s), _ang(rng))
        m = m_ellipse(U, V, 2.6 * scale, 1.5 * scale)
        put(cv, cx, cy, m, solid((s, s), C(0.93, 0.88, 0.76)), bevel=1, spec=0.15, cast=(0.3, 1, 1, 0.7),
            contact=None)


def leaf(cv, cx, cy, d, rng, col=(0.20, 0.44, 0.12), lobes=True, mint=False):
    s = int(d + 6)
    X, Y = grid(s, s)
    U, V = rot(X, Y, _ang(rng))
    if mint:
        f = wobble(rng, 0.03, (14, 17))
        t = np.sqrt((U / (d * 0.5)) ** 2 + (V / (d * 0.32)) ** 2)
        m = np.clip((f(np.arctan2(V, U)) - t) * d * 0.3 + 0.5, 0, 1)
        vein = np.exp(-(V / 0.7) ** 2) * (np.abs(U) < d * 0.45) + 0.6 * np.exp(
            -((np.abs(V) - np.abs(U - d * 0.1) * 0.5 - 0.5) / 0.6) ** 2) * (np.abs(U) < d * 0.4)
    else:
        th = np.arctan2(V, U)
        rr = d * 0.46 * (0.55 + 0.45 * np.abs(np.cos(1.5 * th)) ** 0.6) * (1 + 0.07 * np.sin(11 * th))
        m = np.clip(rr - np.hypot(U, V) + 0.5, 0, 1) * np.clip((U + d * 0.25) * 0.5, 0, 1)
        vein = 0.6 * (np.exp(-(V / 0.6) ** 2) + np.exp(-((V - U * 0.9) / 0.6) ** 2) +
                      np.exp(-((V + U * 0.9) / 0.6) ** 2)) * (U > 0)
    base = C(*col)
    alb = solid((s, s), base) * (0.85 + 0.3 * noise(s, s, d * 0.4, 2, _rng(rng)))[..., None]
    alb = mix(alb, base * 1.5, 0.35 * np.clip(vein, 0, 1))
    put(cv, cx, cy, m, alb, bevel=1.2, lift=0.6, spec=0.18, shin=20, cast=(0.28, 2, 2, 1.5), contact=None)


def droplet(cv, cx, cy, r, col=(0.98, 0.76, 0.28), k=0.55):
    s = int(2 * r + 4)
    m = disk(s, r) * k
    X, Y = grid(s, s)
    alb = solid((s, s), C(*col))
    hgt = np.sqrt(np.clip(r * r - X * X - Y * Y, 0, None)) * 0.8
    rgb = shade(alb, hgt, amb=0.7, spec=0.9, shin=60)
    cv.comp(rgb, m, int(cx - s / 2), int(cy - s / 2))


def julienne(cv, cx, cy, L, w, col, rng, spec=0.2):
    s = int(L + 6)
    U, V = rot(*grid(s, s), _ang(rng))
    m = m_rrect(U, V, L / 2, w / 2, w / 2.2)
    alb = solid((s, s), C(*col)) * (0.9 + 0.2 * noise(s, s, 3, 2, _rng(rng)))[..., None]
    put(cv, cx, cy, m, alb, bevel=w / 2, lift=1.0, spec=spec, shin=30, cast=(0.3, 2, 2, 1.5))


# ----------------------------------------------------------------- sabzi bits
def okra_slice(cv, cx, cy, d, rng, brown=0.55):
    s = int(d + 6)
    U, V = rot(*grid(s, s), _ang(rng))
    U = U / rng.uniform(0.65, 1.0)
    R = d / 2
    th = np.arctan2(V, U)
    rho = np.hypot(U, V)
    rr = R * (1 + 0.075 * np.cos(5 * th)) * (1 + 0.04 * rng.standard_normal())
    m = np.clip(rr - rho + 0.5, 0, 1)
    t = rho / rr
    alb = solid((s, s), C(0.50, 0.60, 0.25))
    alb = mix(alb, C(0.66, 0.70, 0.42), smooth(0.40, 0.05, t))
    for k in range(5):
        a = k * 2 * math.pi / 5 + math.pi / 5
        dd = np.hypot(U - 0.52 * R * math.cos(a), V - 0.52 * R * math.sin(a))
        alb = mix(alb, C(0.70, 0.73, 0.50), np.clip(0.21 * R - dd + 0.5, 0, 1))
        alb = mix(alb, C(0.80, 0.80, 0.62), np.clip(0.10 * R - dd + 0.5, 0, 1))
    alb = mix(alb, C(0.22, 0.38, 0.11), smooth(0.80, 0.94, t))
    n = noise(s, s, max(2.5, d / 4), 3, _rng(rng))
    alb = mix(alb, C(0.52, 0.42, 0.14), brown * smooth(0.45, 1.0, n))  # masala + roasting
    alb = mix(alb, C(0.30, 0.20, 0.08), 0.5 * brown * smooth(0.82, 1.0, n) * smooth(0.6, 1, t))
    put(cv, cx, cy, m, alb, bevel=R * 0.35, lift=0.9, spec=0.22, shin=22, cast=(0.32, 2, 3, 2))


def okra_piece(cv, cx, cy, L, rng, brown=0.55):
    s = int(L + 6)
    U, V = rot(*grid(s, s), _ang(rng))
    w = L * 0.34
    m = m_ellipse(U, V, L / 2, w / 2) * np.clip((L / 2 - np.abs(U)) * 0.6 + 0.4, 0, 1)
    alb = solid((s, s), C(0.30, 0.47, 0.15)) * (0.75 + 0.35 * np.cos(V / w * 9) ** 2)[..., None]
    n = noise(s, s, max(3, L / 5), 3, _rng(rng))
    alb = mix(alb, C(0.48, 0.40, 0.14), brown * smooth(0.4, 1, n))
    put(cv, cx, cy, m, alb, bevel=w * 0.4, lift=1.0, spec=0.25, cast=(0.32, 2, 3, 2))


def sliver(cv, cx, cy, L, rng, col=(0.86, 0.70, 0.48), k=0.9):
    s = int(L + 6)
    U, V = rot(*grid(s, s), _ang(rng))
    a = L / 2
    outer = m_ellipse(U, V - a * 0.25, a, a * 0.55)
    inner = m_ellipse(U, V - a * 0.25 + a * 0.16, a * 0.93, a * 0.50)
    m = np.clip(outer - inner, 0, 1) * (V < a * 0.15) * k
    alb = solid((s, s), C(*col))
    put(cv, cx, cy, m, alb, bevel=1, lift=0.8, spec=0.35, shin=30, cast=(0.25, 1, 2, 1), contact=None)


def bit(cv, cx, cy, d, rng, col, spec=0.35, amp=0.2, lift=1.0):
    s = int(d + 6)
    X, Y = grid(s, s)
    m = m_blob(X, Y, d / 2, rng, amp)
    alb = solid((s, s), C(*col)) * (0.85 + 0.3 * noise(s, s, max(2, d / 3), 2, _rng(rng)))[..., None]
    put(cv, cx, cy, m, alb, bevel=max(1, d / 4), lift=lift, spec=spec, shin=30, cast=(0.28, 1, 2, 1.2))


# ----------------------------------------------------------------- salad
def cucumber(cv, cx, cy, d, rng):
    s = int(d + 6)
    U, V = rot(*grid(s, s), _ang(rng))
    R = d / 2
    t = np.sqrt((U / R) ** 2 + (V / (R * 0.94)) ** 2)
    m = np.clip((1 - t) * R + 0.5, 0, 1)
    alb = solid((s, s), C(0.80, 0.86, 0.64))
    alb = mix(alb, C(0.90, 0.93, 0.80), smooth(0.62, 0.30, t))
    th = np.arctan2(V, U)
    lobes = 0.42 + 0.10 * np.cos(3 * th)
    seeds = np.zeros((s, s), np.float32)
    for k in range(3):
        for j in range(4):
            a = k * 2.094 + (j - 1.5) * 0.28 + 0.5
            rr = R * (0.30 + 0.05 * (j % 2))
            seeds += m_ellipse(*rot(U - rr * math.cos(a), V - rr * math.sin(a), a), R * 0.09, R * 0.045)
    alb = mix(alb, C(0.95, 0.96, 0.86), np.clip(seeds, 0, 1) * (t < lobes + 0.1))
    alb = mix(alb, C(0.66, 0.78, 0.46), smooth(0.80, 0.90, t))
    alb = mix(alb, C(0.14, 0.32, 0.10), smooth(0.92, 0.97, t))
    put(cv, cx, cy, m, alb, bevel=2, lift=1.0, spec=0.35, shin=40, cast=(0.30, 3, 4, 3))


def tomato_slice(cv, cx, cy, d, rng, half=True):
    s = int(d + 6)
    U, V = rot(*grid(s, s), _ang(rng))
    R = d / 2
    rho = np.hypot(U, V)
    m = np.clip(R - rho + 0.5, 0, 1)
    if half:
        m = m * np.clip(V + 0.5, 0, 1)
    th = np.arctan2(V, U)
    alb = solid((s, s), C(0.80, 0.13, 0.08))
    loc = np.zeros((s, s), np.float32)
    for k in range(4):
        a = k * math.pi / 2 + math.pi / 4
        loc += m_ellipse(*rot(U - R * 0.48 * math.cos(a), V - R * 0.48 * math.sin(a), a), R * 0.27, R * 0.20)
    loc = np.clip(loc, 0, 1)
    alb = mix(alb, C(0.93, 0.42, 0.20), loc * 0.8)
    n = noise(s, s, max(2, R / 4), 2, _rng(rng))
    seeds = (n > 0.78) * loc
    alb = mix(alb, C(0.95, 0.85, 0.45), seeds * 0.9)
    alb = mix(alb, C(0.70, 0.08, 0.05), smooth(0.88 * R, R, rho))
    put(cv, cx, cy, m, alb, bevel=2, lift=1.0, spec=0.45, shin=45, cast=(0.30, 3, 4, 3))


def carrot_round(cv, cx, cy, d, rng):
    s = int(d * 1.3 + 6)
    U, V = rot(*grid(s, s), _ang(rng))
    a, b = d / 2 * 1.25, d / 2
    t = np.sqrt((U / a) ** 2 + (V / b) ** 2)
    m = np.clip((1 - t) * b + 0.5, 0, 1)
    alb = solid((s, s), C(0.96, 0.50, 0.10))
    alb = mix(alb, C(0.99, 0.64, 0.22), smooth(0.62, 0.48, t) * smooth(0.12, 0.30, t))
    alb = mix(alb, C(0.92, 0.55, 0.14), smooth(0.2, 0.0, t))
    alb *= (0.94 + 0.08 * np.cos(np.arctan2(V, U) * 22))[..., None]
    put(cv, cx, cy, m, alb, bevel=2, lift=1.0, spec=0.3, shin=35, cast=(0.30, 3, 4, 3))


def beet_slice(cv, cx, cy, d, rng):
    s = int(d + 6)
    U, V = rot(*grid(s, s), _ang(rng))
    R = d / 2
    rho = np.hypot(U, V)
    m = np.clip(R - rho + 0.5, 0, 1) * np.clip(V + 0.5, 0, 1)
    rings = 0.5 + 0.5 * np.cos(rho / R * 22)
    alb = mix(solid((s, s), C(0.42, 0.03, 0.17)), C(0.66, 0.10, 0.32), rings * 0.6)
    alb = mix(alb, C(0.30, 0.02, 0.10), smooth(0.9 * R, R, rho))
    put(cv, cx, cy, m, alb, bevel=2, lift=1.0, spec=0.45, shin=45, cast=(0.30, 3, 4, 3))


def onion_ring(cv, cx, cy, d, rng):
    s = int(d + 6)
    U, V = rot(*grid(s, s), _ang(rng))
    R = d / 2
    t = np.sqrt((U / R) ** 2 + (V / (R * 0.88)) ** 2) * R
    m = np.zeros((s, s), np.float32)
    alb = solid((s, s), C(0.96, 0.92, 0.94))
    for rr, w in ((R * 0.93, 2.6), (R * 0.68, 2.4)):
        ring = np.clip(w / 2 - np.abs(t - rr) + 0.5, 0, 1)
        m = np.maximum(m, ring)
        alb = mix(alb, C(0.62, 0.22, 0.45), np.clip(1 - np.abs(t - rr - w * 0.3) / 1.2, 0, 1) * 0.8)
    put(cv, cx, cy, m * 0.95, alb, bevel=1, lift=0.8, spec=0.5, shin=40, cast=(0.22, 2, 2, 1.5),
        contact=None)


def lettuce(cv, cx, cy, d, rng, ang=None):
    s = int(d * 1.15 + 8)
    a = _ang(rng) if ang is None else ang
    U, V = rot(*grid(s, s), a)
    f = wobble(rng, 0.05, (11, 17, 23, 29))
    t = np.sqrt(((U + d * 0.05) / (d * 0.52)) ** 2 + (V / (d * 0.40)) ** 2)
    th = np.arctan2(V, U)
    m = np.clip((f(th) - t) * d * 0.25 + 0.5, 0, 1)
    alb = mix(solid((s, s), C(0.72, 0.80, 0.44)), C(0.32, 0.52, 0.18), smooth(0.15, 0.95, t))
    rib = np.exp(-(V / 2.0) ** 2) * (U > -d * 0.5)
    veins = np.exp(-((np.mod(U * 0.85 + np.abs(V) * 0.9, d * 0.16) - d * 0.08) / 1.3) ** 2) * (1 - t)
    alb = mix(alb, C(0.86, 0.92, 0.66), np.clip(rib + 0.45 * veins, 0, 1))
    ruff = noise(s, s, d * 0.12, 3, _rng(rng))
    hgt = (blur(m, 4) * m * 6 + ruff * 4 * smooth(0.4, 1.0, t) + np.sin(th * 17) * 1.5 * smooth(0.55, 1, t)) * m
    put(cv, cx, cy, m, alb, hgt=hgt, spec=0.25, shin=25, amb=0.5, cast=(0.32, 4, 5, 4))


def lemon_wedge(cv, cx, cy, L, rng, ang=None):
    s = int(L + 8)
    a = _ang(rng) if ang is None else ang
    U, V = rot(*grid(s, s), a)
    R = L / 2
    t = np.sqrt((U / R) ** 2 + (V / (R * 0.95)) ** 2)
    m = np.clip((1 - t) * R + 0.5, 0, 1) * np.clip(V * 1.0 + 0.5, 0, 1)
    th = np.arctan2(V, U)
    alb = solid((s, s), C(0.98, 0.90, 0.50))
    seg = np.abs(np.sin(th * 4.0))
    alb = mix(alb, C(1.0, 0.97, 0.85), np.exp(-(seg / 0.08) ** 2) * (t > 0.15))
    alb *= (0.92 + 0.12 * noise(s, s, 2.5, 2, _rng(rng)))[..., None]
    alb = mix(alb, C(0.99, 0.97, 0.90), smooth(0.80, 0.86, t))
    alb = mix(alb, C(0.95, 0.78, 0.10), smooth(0.88, 0.93, t))
    put(cv, cx, cy, m, alb, bevel=4, lift=1.4, spec=0.5, shin=50, cast=(0.32, 4, 5, 3))


# ----------------------------------------------------------------- proteins
def chicken(cv, cx, cy, d, rng):
    s = int(d * 1.3 + 8)
    U, V = rot(*grid(s, s), _ang(rng))
    U = U / rng.uniform(1.0, 1.3)
    m = m_blob(U, V, d * 0.42, rng, 0.20, (2, 3, 4, 5))
    n1 = noise(s, s, d * 0.35, 3, _rng(rng))
    n2 = noise(s, s, d * 0.18, 3, _rng(rng))
    n3 = noise(s, s, d * 0.05, 2, _rng(rng))
    alb = mix(solid((s, s), C(0.86, 0.56, 0.20)), C(0.62, 0.33, 0.10), n1 * 0.9)
    edge = 1 - blur(m, d * 0.10)
    char = smooth(0.55, 0.85, n2 * 0.65 + edge * 0.8)
    alb = mix(alb, C(0.24, 0.12, 0.05), char * 0.85)
    alb = mix(alb, C(0.95, 0.72, 0.36), smooth(0.7, 0.95, n3) * 0.25 * (1 - char))
    hgt = (blur(m, d * 0.22) * d * 0.38 + n1 * d * 0.08 + n3 * 1.2) * m
    put(cv, cx, cy, m, alb, hgt=hgt, spec=0.45, shin=30, amb=0.40, cast=(0.45, 6, 8, 6))


def fish(cv, cx, cy, L, W, ang, rng):
    s = int(L * 1.1 + 10)
    U, V = rot(*grid(s, s), ang)
    taper = 1 - 0.35 * np.clip(U / (L / 2), -1, 1)
    m = m_rrect(U, V / np.maximum(taper, 0.3), L / 2, W / 2, W * 0.45)
    n1 = noise(s, s, W * 0.5, 3, _rng(rng))
    alb = mix(solid((s, s), C(0.92, 0.74, 0.42)), C(0.80, 0.55, 0.25), n1)
    flakes = 0.5 + 0.5 * np.sin((U + 8 * n1) / (W * 0.10))
    alb *= (0.92 + 0.10 * flakes)[..., None]
    b = 0.7
    g = np.abs(np.sin((U * math.cos(b) + V * math.sin(b)) / (W * 0.24) * math.pi / 2))
    marks = np.exp(-((1 - g) / 0.08) ** 2) * smooth(0.25, 0.55, noise(s, s, W * 0.3, 2, _rng(rng)))
    alb = mix(alb, C(0.28, 0.15, 0.06), marks * 0.9)
    edge = 1 - blur(m, W * 0.06)
    alb = mix(alb, C(0.55, 0.30, 0.10), np.clip(edge * 1.2, 0, 1) * 0.6)
    hgt = (blur(m, W * 0.2) * W * 0.22 + n1 * W * 0.05 - marks * 1.5) * m
    put(cv, cx, cy, m, alb, hgt=hgt, spec=0.30, shin=24, cast=(0.40, 6, 8, 6))


def paneer(cv, cx, cy, d, ang, rng):
    s = int(d * 1.5 + 8)
    U, V = rot(*grid(s, s), ang)
    m = m_rrect(U, V, d / 2, d / 2, d * 0.16)
    n1 = noise(s, s, d * 0.4, 3, _rng(rng))
    n2 = noise(s, s, d * 0.1, 3, _rng(rng))
    alb = mix(solid((s, s), C(0.97, 0.88, 0.66)), C(0.92, 0.64, 0.26), 0.45 + 0.5 * n1)
    edge = 1 - blur(m, d * 0.07)
    g = np.abs(np.sin((U + V * 0.3) / (d * 0.33) * math.pi / 2))
    marks = np.exp(-((1 - g) / 0.07) ** 2)
    alb = mix(alb, C(0.32, 0.18, 0.07), np.clip(marks * 0.75 + smooth(0.5, 0.95, edge * 0.8 + n2 * 0.4), 0, 1) * 0.8)
    hgt = (blur(m, d * 0.12) * d * 0.30 + n2 * d * 0.02) * m
    put(cv, cx, cy, m, alb, hgt=hgt, spec=0.22, shin=22, cast=(0.42, 6, 8, 5))


def capsicum(cv, cx, cy, d, ang, rng):
    s = int(d * 1.5 + 8)
    U, V = rot(*grid(s, s), ang)
    m = m_rrect(U, V, d / 2, d * 0.42, d * 0.12) * m_blob(U, V, d * 0.72, rng, 0.10)
    n = noise(s, s, d * 0.25, 3, _rng(rng))
    alb = mix(solid((s, s), C(0.14, 0.40, 0.08)), C(0.08, 0.24, 0.04), n * 0.7)
    edge = 1 - blur(m, d * 0.06)
    alb = mix(alb, C(0.06, 0.05, 0.02), np.clip(smooth(0.72, 0.95, n) + smooth(0.5, 0.9, edge), 0, 1) * 0.75)
    hgt = (blur(m, d * 0.15) * d * 0.18 + np.cos(U / d * 2.5) * d * 0.05) * m
    put(cv, cx, cy, m, alb, hgt=hgt, spec=0.55, shin=45, cast=(0.42, 5, 7, 4))


def onion_petal(cv, cx, cy, d, ang, rng):
    s = int(d * 1.5 + 8)
    U, V = rot(*grid(s, s), ang)
    m = m_rrect(U, V, d * 0.5, d * 0.40, d * 0.18) * m_blob(U, V, d * 0.7, rng, 0.08)
    layers = 0.5 + 0.5 * np.cos((V + d * 0.5) / (d * 0.13) * math.pi)
    alb = mix(solid((s, s), C(0.88, 0.80, 0.72)), C(0.58, 0.32, 0.40), (layers > 0.88) * 0.55)
    n = noise(s, s, d * 0.2, 3, _rng(rng))
    edge = 1 - blur(m, d * 0.06)
    alb = mix(alb, C(0.30, 0.16, 0.07), smooth(0.5, 0.95, edge * 0.8 + n * 0.45) * 0.8)
    put(cv, cx, cy, m, alb, bevel=d * 0.12, lift=1.0, spec=0.35, shin=35, cast=(0.40, 5, 7, 4))


def mushroom(cv, cx, cy, d, rng):
    s = int(d + 8)
    X, Y = grid(s, s)
    m = m_blob(X, Y, d / 2, rng, 0.05)
    r = np.hypot(X, Y)
    n = noise(s, s, d * 0.2, 3, _rng(rng))
    alb = mix(solid((s, s), C(0.86, 0.76, 0.60)), C(0.60, 0.45, 0.28), smooth(0.2 * d, 0.5 * d, r) * 0.5 + n * 0.3)
    alb = mix(alb, C(0.25, 0.15, 0.07), smooth(0.75, 0.95, n) * 0.8)
    hgt = np.sqrt(np.clip((d / 2) ** 2 - r * r, 0, None)) * 0.55 * m
    put(cv, cx, cy, m, alb, hgt=hgt, spec=0.25, shin=25, cast=(0.42, 6, 8, 5))


def skewer(cv, x1, y1, x2, y2, rng, w=5):
    L = math.hypot(x2 - x1, y2 - y1)
    ang = math.atan2(y2 - y1, x2 - x1)
    s = int(L + 12)
    U, V = rot(*grid(s, s), ang)
    m = m_rrect(U, V, L / 2, w / 2, w / 2)
    alb = solid((s, s), C(0.80, 0.64, 0.42)) * (0.9 + 0.15 * np.cos(V * 3 + U * 0.05))[..., None]
    alb = mix(alb, C(0.25, 0.15, 0.08), smooth(L * 0.42, L * 0.5, np.abs(U)))
    put(cv, (x1 + x2) / 2, (y1 + y2) / 2, m, alb, bevel=w / 2, lift=1.0, spec=0.15, cast=(0.4, 4, 6, 3))


def sweet_potato(cv, cx, cy, L, W, ang, rng):
    s = int(L * 1.1 + 10)
    U, V = rot(*grid(s, s), ang)
    taper = 1 - 0.55 * ((U / (L / 2)) ** 2)
    Vt = V / np.maximum(taper, 0.3)
    m = m_rrect(U, Vt, L / 2, W / 2, W * 0.30)
    n1 = noise(s, s, W * 0.4, 3, _rng(rng))
    n2 = noise(s, s, W * 0.15, 3, _rng(rng))
    alb = mix(solid((s, s), C(0.99, 0.66, 0.26)), C(0.90, 0.46, 0.12), n1 * 0.6)
    skin = smooth(W * 0.30, W * 0.40, Vt)
    alb = mix(alb, C(0.36, 0.13, 0.15), skin)
    edge = 1 - blur(m, W * 0.07)
    alb = mix(alb, C(0.40, 0.18, 0.06), smooth(0.55, 1.0, edge * 0.9 + n2 * 0.35) * 0.8)
    alb = mix(alb, C(0.18, 0.08, 0.03), smooth(0.86, 1.0, n2) * 0.6 * (1 - skin))
    ridge = np.exp(-((Vt + W * 0.05) / (W * 0.22)) ** 2)
    hgt = (blur(m, W * 0.2) * W * 0.25 + ridge * W * 0.12 + n2 * W * 0.03) * m
    put(cv, cx, cy, m, alb, hgt=hgt, spec=0.35, shin=28, cast=(0.42, 6, 8, 5))
    for _ in range(8):
        bit(cv, cx + rng.normal(0, L * 0.15), cy + rng.normal(0, W * 0.12), 2.0, rng, (0.38, 0.24, 0.12),
            spec=0.05, lift=0.2)


def avocado_slice(cv, cx, cy, L, ang, rng):
    s = int(L * 1.2 + 10)
    U, V = rot(*grid(s, s), ang)
    w = L * 0.20
    bend = 1.4 / L
    Vc = V - bend * U * U + L * 0.12
    m = np.clip(w / 2 - np.abs(Vc) + 0.5, 0, 1) * np.clip(L / 2 - np.abs(U) + 0.5, 0, 1)
    m = m * np.clip((L / 2 - np.abs(U)) / (L * 0.08), 0, 1) ** 0.5
    t = np.clip(Vc / (w / 2), -1, 1)
    alb = mix(solid((s, s), C(0.86, 0.88, 0.46)), C(0.52, 0.70, 0.20), smooth(-0.35, 0.7, t))
    alb = mix(alb, C(0.26, 0.42, 0.10), smooth(0.72, 1.0, t))
    put(cv, cx, cy, m, alb, bevel=w * 0.35, lift=1.0, spec=0.55, shin=40, cast=(0.4, 4, 6, 4))


def guava_half(cv, cx, cy, R, rng):
    s = int(2 * R + 10)
    X, Y = grid(s, s)
    r = np.hypot(X, Y)
    th = np.arctan2(Y, X)
    m = m_blob(X, Y, R, rng, 0.03, (3, 5))
    pulp_r = R * (0.56 + 0.07 * np.sin(5 * th + 0.5))
    alb = solid((s, s), C(0.975, 0.955, 0.90)) * (0.98 + 0.03 * noise(s, s, R * 0.3, 2, _rng(rng)))[..., None]
    alb = mix(alb, C(0.98, 0.79, 0.73), smooth(pulp_r + 3, pulp_r - 3, r))
    alb = mix(alb, C(0.80, 0.85, 0.40), smooth(R * 0.94, R * 0.985, r))
    hgt = (blur(m, R * 0.1) * R * 0.18) * m
    put(cv, cx, cy, m, alb, hgt=hgt, spec=0.35, shin=35, cast=(0.45, 7, 9, 7))
    for _ in range(46):
        a = rng.uniform(0, 6.283)
        rr = R * 0.50 * math.sqrt(rng.uniform(0.02, 1))
        L = R * 0.075
        ss = int(L + 5)
        U, V = rot(*grid(ss, ss), rng.uniform(0, 6.283))
        sm = m_ellipse(U, V, L / 2, L * 0.33)
        put(cv, cx + math.cos(a) * rr, cy + math.sin(a) * rr, sm, solid((ss, ss), C(0.94, 0.86, 0.58)),
            bevel=1, lift=1.0, spec=0.3, cast=(0.25, 1, 1, 0.8), contact=None)


def cube(cv, cx, cy, d, ang, rng, top, side, spec=0.35, lift=1.3, edge_col=None):
    s = int(d * 1.5 + 8)
    U, V = rot(*grid(s, s), ang)
    m = m_rrect(U, V, d / 2, d / 2 * rng.uniform(0.8, 1.05), d * 0.18) * m_blob(U, V, d * 0.8, rng, 0.05)
    n = noise(s, s, d * 0.3, 3, _rng(rng))
    edge = 1 - blur(m, d * 0.10)
    alb = mix(solid((s, s), C(*top)), C(*side), np.clip(edge * 1.3, 0, 1) * 0.7 + n * 0.15)
    if edge_col is not None:
        cdir = smooth(-d * 0.1, d * 0.5, U * math.cos(rng.uniform(0, 6.28)) + V * 0.3)
        alb = mix(alb, C(*edge_col), cdir * 0.7)
    hgt = (blur(m, d * 0.14) * d * 0.32 * lift + n * d * 0.03) * m
    put(cv, cx, cy, m, alb, hgt=hgt, spec=spec, shin=30, cast=(0.40, 5, 7, 4))


def papaya_cube(cv, cx, cy, d, rng):
    cube(cv, cx, cy, d, _ang(rng), rng, (0.99, 0.56, 0.22), (0.90, 0.40, 0.12), spec=0.45)


def avocado_cube(cv, cx, cy, d, rng):
    cube(cv, cx, cy, d, _ang(rng), rng, (0.85, 0.87, 0.48), (0.62, 0.74, 0.26), spec=0.45,
         edge_col=(0.36, 0.55, 0.14))


# ----------------------------------------------------------------- fruit & nuts
def guava_quarter(cv, cx, cy, R, ang, rng):
    s = int(2 * R + 10)
    X, Y = grid(s, s)
    U, V = rot(X, Y, ang)
    U = U + R * 0.45
    rho = np.hypot(U, V)
    th = np.arctan2(V, U)
    m = np.clip(R - rho + 0.5, 0, 1) * (np.abs(th) < 0.80) * np.clip(U * 2, 0, 1)
    alb = solid((s, s), C(0.97, 0.95, 0.86))
    core = smooth(R * 0.55, R * 0.35, rho)
    alb = mix(alb, C(0.96, 0.88, 0.80), core)
    n = noise(s, s, 2.0, 2, _rng(rng))
    alb = mix(alb, C(0.90, 0.80, 0.55), (n > 0.75) * core * 0.9)
    alb = mix(alb, C(0.70, 0.80, 0.28), smooth(R * 0.88, R * 0.95, rho))
    hgt = blur(m, R * 0.12) * m * R * 0.25
    put(cv, cx, cy, m, alb, hgt=hgt, spec=0.3, shin=35, cast=(0.42, 6, 8, 6))


def guava_whole(cv, cx, cy, R, rng):
    s = int(2.4 * R + 10)
    X, Y = grid(s, s)
    U, V = rot(X, Y, -0.6)
    t = np.sqrt((U / (R * 1.08)) ** 2 + (V / R) ** 2)
    m = np.clip((1 - t) * R + 0.5, 0, 1)
    n = noise(s, s, R * 0.4, 3, _rng(rng))
    alb = mix(solid((s, s), C(0.70, 0.80, 0.30)), C(0.88, 0.88, 0.46), n * 0.8)
    alb = mix(alb, C(0.50, 0.55, 0.22), (noise(s, s, 2.0, 2, _rng(rng)) > 0.86) * 0.4)
    bump = noise(s, s, R * 0.15, 3, _rng(rng))
    hgt = (np.sqrt(np.clip(1 - t * t, 0, None)) * R * 0.9 + bump * 0.8) * m
    put(cv, cx, cy, m, alb, hgt=hgt, spec=0.35, shin=30, cast=(0.45, 10, 13, 9))
    ca, sa = math.cos(-0.6), math.sin(-0.6)
    px, py = cx + R * 0.98 * ca, cy + R * 0.98 * sa
    for k in range(5):
        a = k * 1.2566 + 0.3
        bit(cv, px + math.cos(a) * R * 0.06, py + math.sin(a) * R * 0.06, R * 0.09, rng, (0.32, 0.24, 0.12),
            spec=0.1, lift=0.6)


def almond(cv, cx, cy, L, rng, ang=None):
    s = int(L + 8)
    U, V = rot(*grid(s, s), _ang(rng) if ang is None else ang)
    a = L / 2
    b = L * 0.30 * (1 - 0.40 * np.clip(U / a, -1, 1))
    t = np.sqrt((U / a) ** 2 + (V / np.maximum(b, 0.4)) ** 2)
    m = np.clip((1 - t) * L * 0.25 + 0.5, 0, 1)
    wr = noise(s, s, 2.2, 3, _rng(rng), sx=4, sy=0.6)
    alb = mix(solid((s, s), C(0.60, 0.36, 0.20)), C(0.40, 0.22, 0.11), wr * 0.7)
    hgt = (np.sqrt(np.clip(1 - t * t, 0, None)) * L * 0.18 + wr * 1.2) * m
    put(cv, cx, cy, m, alb, hgt=hgt, spec=0.30, shin=26, cast=(0.42, 3, 4, 3))


def walnut(cv, cx, cy, d, rng):
    s = int(d * 1.2 + 8)
    U, V = rot(*grid(s, s), _ang(rng))
    m1 = m_ellipse(U + d * 0.18, V, d * 0.30, d * 0.43)
    m2 = m_ellipse(U - d * 0.18, V, d * 0.30, d * 0.43)
    m = np.clip(np.maximum(m1, m2) * m_blob(U, V, d * 0.62, rng, 0.08), 0, 1)
    n = noise(s, s, d * 0.22, 3, _rng(rng))
    folds = np.abs(np.sin(n * 14.0))
    alb = mix(solid((s, s), C(0.36, 0.21, 0.09)), C(0.80, 0.60, 0.36), folds ** 0.7)
    split = np.exp(-(U / 2.0) ** 2)
    alb = mix(alb, C(0.22, 0.12, 0.05), split * 0.8)
    hgt = (blur(m, d * 0.14) * d * 0.28 + folds * 3.0 - split * 4) * m
    put(cv, cx, cy, m, alb, hgt=hgt, spec=0.18, shin=18, cast=(0.45, 3, 4, 3))


def fig(cv, cx, cy, d, rng):
    s = int(d * 1.2 + 8)
    X, Y = grid(s, s)
    m = m_blob(X, Y, d / 2, rng, 0.12)
    th = np.arctan2(Y, X)
    r = np.hypot(X, Y)
    n = noise(s, s, d * 0.2, 3, _rng(rng))
    wr = np.sin(th * 13 + n * 6) * smooth(d * 0.1, d * 0.45, r)
    alb = mix(solid((s, s), C(0.58, 0.40, 0.21)), C(0.78, 0.60, 0.36), n * 0.6 + 0.2 * wr)
    alb = mix(alb, C(0.85, 0.78, 0.55), (noise(s, s, 1.6, 2, _rng(rng)) > 0.85) * 0.5)
    hgt = (blur(m, d * 0.15) * d * 0.16 + wr * 1.6) * m
    put(cv, cx, cy, m, alb, hgt=hgt, spec=0.25, shin=22, cast=(0.45, 3, 4, 3))
    a = rng.uniform(0, 6.28)
    bit(cv, cx + math.cos(a) * d * 0.48, cy + math.sin(a) * d * 0.48, d * 0.12, rng, (0.33, 0.22, 0.12), spec=0.1)


# ----------------------------------------------------------------- breads & eggs
def roti(cv, cx, cy, R, rng, fold_angle=None, tone=1.0):
    s = int(2 * R + 10)
    X, Y = grid(s, s)
    m = m_blob(X, Y, R, rng, 0.025, (3, 5, 7))
    if fold_angle is not None:
        U, V = rot(X, Y, fold_angle)
        m = m * np.clip(V + 0.5, 0, 1)
        fold = np.exp(-(V / (R * 0.06)) ** 2)
    else:
        fold = 0
    n1 = noise(s, s, R * 0.30, 4, _rng(rng))
    n2 = noise(s, s, R * 0.07, 3, _rng(rng))
    base = C(0.86, 0.75, 0.58) * tone
    alb = mix(solid((s, s), base), C(0.92, 0.85, 0.72), n2 * 0.4)
    spots = smooth(0.60, 0.85, n1 * 0.7 + n2 * 0.45)
    alb = mix(alb, C(0.60, 0.42, 0.24), spots * 0.75)
    alb = mix(alb, C(0.30, 0.18, 0.09), smooth(0.86, 1.0, n1 * 0.6 + n2 * 0.6) * 0.8)
    r = np.hypot(X, Y)
    alb = mix(alb, C(0.74, 0.60, 0.42), smooth(R * 0.85, R, r) * 0.6)
    hgt = (blur(m, R * 0.06) * R * 0.03 + n1 * R * 0.035 + n2 * 1.5 + fold * R * 0.06) * m
    put(cv, cx, cy, m, alb, hgt=hgt, spec=0.08, shin=15, amb=0.5, cast=(0.40, 5, 7, 6))


def omelette(cv, cx, cy, R, ang, rng):
    s = int(2 * R + 12)
    X, Y = grid(s, s)
    U, V = rot(X, Y, ang)
    f = wobble(rng, 0.045, (5, 7, 11, 13))
    rho = np.hypot(U, V)
    m = np.clip(R * f(np.arctan2(V, U)) - rho + 0.5, 0, 1) * np.clip(V + R * 0.05 + 0.5, 0, 1)
    n1 = noise(s, s, R * 0.35, 3, _rng(rng))
    n2 = noise(s, s, R * 0.08, 3, _rng(rng))
    alb = mix(solid((s, s), C(0.98, 0.93, 0.74)), C(0.99, 0.97, 0.90), smooth(0.45, 0.9, n1) * 0.6)
    alb = mix(alb, C(0.84, 0.60, 0.28), smooth(0.52, 0.85, n2 * 0.75 + (1 - n1) * 0.35) * 0.75)
    edge = 1 - blur(m, R * 0.05)
    alb = mix(alb, C(0.82, 0.58, 0.28), np.clip(edge * 1.4, 0, 1) * 0.6)
    fold = np.exp(-((V + R * 0.03) / (R * 0.10)) ** 2)
    hgt = (blur(m, R * 0.12) * R * 0.10 + n1 * R * 0.05 + n2 * 1.2 + fold * R * 0.08) * m
    put(cv, cx, cy, m, alb, hgt=hgt, spec=0.2, shin=25, amb=0.5, cast=(0.40, 5, 7, 6))
    # what is cooked into it
    ca, sa = math.cos(ang), math.sin(ang)
    def pos():
        while True:
            u, v = rng.uniform(-R * 0.85, R * 0.85), rng.uniform(R * 0.05, R * 0.85)
            if u * u + v * v < (R * 0.82) ** 2:
                return cx + u * ca - v * sa, cy + u * sa + v * ca
    for _ in range(42):
        x, y = pos()
        bit(cv, x, y, R * rng.uniform(0.05, 0.11), rng, (0.10, 0.26, 0.07), spec=0.25, amp=0.4, lift=0.35)
    for _ in range(16):
        x, y = pos()
        bit(cv, x, y, R * rng.uniform(0.04, 0.07), rng, (0.80, 0.16, 0.07), spec=0.35, lift=0.5)
    for _ in range(14):
        x, y = pos()
        sliver(cv, x, y, R * 0.10, rng, col=(0.85, 0.70, 0.78))
    for _ in range(40):
        x, y = pos()
        seed(cv, x, y, "pepper", rng, 0.45)
    for _ in range(6):
        x, y = pos()
        leaf(cv, x, y, R * 0.13, rng, col=(0.28, 0.58, 0.16))


# ----------------------------------------------------------------- pills & props
def tablet(cv, cx, cy, d, rng, ang=0.4):
    s = int(d * 1.3 + 8)
    U, V = rot(*grid(s, s), ang)
    m = m_ellipse(U, V, d * 0.5, d * 0.30)
    alb = solid((s, s), C(0.95, 0.95, 0.94)) * (0.97 + 0.05 * noise(s, s, 2, 2, _rng(rng)))[..., None]
    score = np.exp(-(U / 0.9) ** 2)
    hgt = (blur(m, d * 0.10) * d * 0.14 - score * 1.5) * m
    put(cv, cx, cy, m, alb, hgt=hgt, spec=0.15, shin=20, amb=0.6, cast=(0.40, 3, 4, 3))


def capsule(cv, cx, cy, L, rng, ang=0.6):
    s = int(L * 1.2 + 8)
    U, V = rot(*grid(s, s), ang)
    m = m_ellipse(U, V, L / 2, L * 0.24)
    t = np.sqrt((U / (L / 2)) ** 2 + (V / (L * 0.24)) ** 2)
    alb = mix(solid((s, s), C(0.98, 0.74, 0.14)), C(0.85, 0.48, 0.05), smooth(0.4, 1.0, t))
    hgt = np.sqrt(np.clip(1 - t * t, 0, None)) * L * 0.22 * m
    x0, y0 = int(cx - s / 2), int(cy - s / 2)
    cv.shadow(m, x0, y0, 0.35, 4, 5, 3, tint=(0.95, 0.65, 0.15))
    put(cv, cx, cy, m, alb, hgt=hgt, spec=0.8, shin=70, amb=0.6, cast=None, contact=(0.3, 1, 1, 1))


def chamomile(cv, cx, cy, d, rng, petal=(0.96, 0.95, 0.90)):
    n = 15
    a0 = rng.uniform(0, 6.28)
    for k in range(n):
        a = a0 + k * 2 * math.pi / n + rng.normal(0, 0.06)
        L = d * rng.uniform(0.36, 0.44)
        px, py = cx + math.cos(a) * L * 0.55, cy + math.sin(a) * L * 0.55
        s = int(L + 6)
        U, V = rot(*grid(s, s), a)
        m = m_ellipse(U, V, L / 2, L * 0.15)
        put(cv, px, py, m * 0.95, solid((s, s), C(*petal)), bevel=1, lift=0.6, spec=0.1,
            cast=(0.18, 1, 2, 1), contact=None)
    s = int(d * 0.42)
    X, Y = grid(s, s)
    r0 = d * 0.17
    m = disk(s, r0)
    alb = solid((s, s), C(0.96, 0.76, 0.10)) * (0.8 + 0.4 * noise(s, s, 1.5, 2, _rng(rng)))[..., None]
    hgt = np.sqrt(np.clip(r0 * r0 - X * X - Y * Y, 0, None)) * 0.8
    put(cv, cx, cy, m, alb, hgt=hgt, spec=0.2, cast=(0.3, 1, 2, 1), contact=None)


def lemon_slice(cv, cx, cy, R, rng, k=1.0, tint=None):
    s = int(2 * R + 6)
    X, Y = grid(s, s)
    r = np.hypot(X, Y)
    th = np.arctan2(Y, X) + rng.uniform(0, 1)
    m = np.clip(R - r + 0.5, 0, 1) * k
    alb = solid((s, s), C(0.98, 0.90, 0.52))
    alb *= (0.90 + 0.14 * noise(s, s, 2, 2, _rng(rng)))[..., None]
    memb = np.exp(-(np.abs(np.sin(th * 5)) / 0.07) ** 2) * (r > R * 0.12)
    alb = mix(alb, C(1.0, 0.97, 0.86), np.clip(memb + smooth(R * 0.14, 0, r), 0, 1))
    alb = mix(alb, C(0.99, 0.97, 0.88), smooth(R * 0.80, R * 0.85, r))
    alb = mix(alb, C(0.96, 0.80, 0.12), smooth(R * 0.88, R * 0.92, r))
    if tint is not None:
        alb = mix(alb, C(*tint), 0.25)
    put(cv, cx, cy, m, alb, bevel=2, lift=0.8, spec=0.45, shin=45, cast=(0.22, 2, 3, 2), contact=None)


def ginger_slice(cv, cx, cy, d, rng):
    s = int(d + 8)
    X, Y = grid(s, s)
    m = m_blob(X, Y, d / 2, rng, 0.12)
    r = np.hypot(X, Y)
    th = np.arctan2(Y, X)
    alb = solid((s, s), C(0.93, 0.86, 0.60)) * (0.9 + 0.1 * np.cos(th * 30 + r * 0.5))[..., None]
    alb = mix(alb, C(0.70, 0.56, 0.34), smooth(d * 0.40, d * 0.5, r))
    put(cv, cx, cy, m, alb, bevel=2, lift=0.7, spec=0.2, cast=(0.3, 2, 3, 2))


def turmeric_root(cv, cx, cy, L, ang, rng):
    s = int(L * 1.2 + 10)
    U, V = rot(*grid(s, s), ang)
    m = m_ellipse(U, V, L / 2, L * 0.16)
    m = np.maximum(m, m_ellipse(*rot(U - L * 0.15, V + L * 0.12, -0.7), L * 0.18, L * 0.1))
    alb = solid((s, s), C(0.66, 0.42, 0.20)) * (0.85 + 0.2 * np.cos(U / L * 40) ** 2)[..., None]
    cut = smooth(L * 0.42, L * 0.47, U)
    alb = mix(alb, C(0.98, 0.56, 0.04), cut)
    put(cv, cx, cy, m, alb, bevel=L * 0.08, lift=1.0, spec=0.2, cast=(0.45, 4, 6, 4))


def cinnamon(cv, cx, cy, L, ang, rng):
    s = int(L * 1.1 + 10)
    U, V = rot(*grid(s, s), ang)
    w = L * 0.085
    m = m_rrect(U, V, L / 2, w, w * 0.6)
    fib = noise(s, s, 2.5, 3, _rng(rng), sx=8, sy=0.4)
    alb = mix(solid((s, s), C(0.56, 0.31, 0.16)), C(0.40, 0.20, 0.09), fib * 0.6)
    groove = np.exp(-(V / (w * 0.25)) ** 2)
    alb = mix(alb, C(0.28, 0.13, 0.05), groove * 0.7)
    hgt = (np.sqrt(np.clip(1 - (V / w) ** 2, 0, None)) * w * 0.9 - groove * w * 0.5 + fib * 0.8) * m
    put(cv, cx, cy, m, alb, hgt=hgt, spec=0.15, cast=(0.45, 4, 6, 4))


def spoon(cv, cx, cy, L, ang, rng, fill=None):
    s = int(L * 1.05 + 12)
    U, V = rot(*grid(s, s), ang)
    bw = L * 0.16
    bowl_c = -L * 0.30
    mb = m_ellipse(U - bowl_c, V, L * 0.20, bw)
    mh = m_rrect(U - L * 0.17, V, L * 0.31, L * 0.032, L * 0.03)
    neck = m_rrect(U + L * 0.06, V, L * 0.06, L * 0.022, L * 0.02)
    m = np.clip(np.maximum(np.maximum(mb, mh), neck), 0, 1)
    t = np.sqrt(((U - bowl_c) / (L * 0.20)) ** 2 + (V / bw) ** 2)
    hgt = np.where(t < 1, -np.sqrt(np.clip(1 - t * t, 0, None)) * bw * 0.6 + bw * 0.6 * smooth(0.85, 1, t), 2.0)
    hgt = (hgt + np.sqrt(np.clip(1 - (V / (L * 0.032)) ** 2, 0, None)) * 2 * (mh > 0.5)) * m
    col = steel(hgt, U, V, L * 0.5, base=0.70, aniso=0.0, rings=0.0)
    x0, y0 = int(cx - s / 2), int(cy - s / 2)
    cv.shadow(m, x0, y0, 0.45, 4, 6, 4)
    cv.comp(col, m, x0, y0)
    if fill is not None:
        bx = cx + bowl_c * math.cos(ang)
        by = cy + bowl_c * math.sin(ang)
        fill(cv, bx, by, L * 0.16, bw * 0.75, ang)


def straw(cv, x1, y1, x2, y2, w=9):
    L = math.hypot(x2 - x1, y2 - y1)
    ang = math.atan2(y2 - y1, x2 - x1)
    s = int(L + 14)
    U, V = rot(*grid(s, s), ang)
    m = m_rrect(U, V, L / 2, w / 2, w / 2)
    hgt = np.sqrt(np.clip(1 - (V / (w / 2)) ** 2, 0, None)) * w * 0.8 * m
    col = steel(hgt, U, V, L / 2, base=0.85, aniso=0.0, rings=0.0)
    x0, y0 = int((x1 + x2) / 2 - s / 2), int((y1 + y2) / 2 - s / 2)
    cv.shadow(m, x0, y0, 0.40, 14, 18, 5)
    cv.comp(col, m, x0, y0)
