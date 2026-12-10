"""Core drawing helpers for the plate pictures (numpy + Pillow only).

The camera looks straight down at a table; light comes from a window at the
top left. Every object is drawn as an anti-aliased mask, a colour (albedo)
image and a height map; the height map is turned into surface normals and
lit, which is what makes flat shapes read as solid food.
"""
import math
import numpy as np
from PIL import Image

LIGHT = np.array([-0.55, -0.62, 0.56], np.float32)
LIGHT /= np.linalg.norm(LIGHT)
HALF = LIGHT + np.array([0, 0, 1], np.float32)
HALF /= np.linalg.norm(HALF)
LIGHT_ANGLE = math.atan2(LIGHT[1], LIGHT[0])


def C(*v):
    return np.array(v, np.float32)


def mix(a, b, t):
    t = np.asarray(t, np.float32)
    if t.ndim == 2:
        t = t[..., None]
    return a + (b - a) * t


def smooth(e0, e1, x):
    t = np.clip((x - e0) / (e1 - e0), 0, 1)
    return t * t * (3 - 2 * t)


# ---------------------------------------------------------------- blur / noise
def _box(a, r, axis):
    pad = [(0, 0)] * a.ndim
    pad[axis] = (r + 1, r)
    c = np.cumsum(np.pad(a, pad, mode="edge"), axis=axis, dtype=np.float64)
    n = a.shape[axis]
    hi = np.take(c, np.arange(2 * r + 1, 2 * r + 1 + n), axis=axis)
    lo = np.take(c, np.arange(0, n), axis=axis)
    return ((hi - lo) / (2 * r + 1)).astype(np.float32)


def blur(a, s):
    """Gaussian-like blur (three box passes) of a 2-D or HxWx3 array."""
    if s < 0.35:
        return a.astype(np.float32)
    r = max(1, int(round((math.sqrt(4 * s * s + 1) - 1) / 2)))
    out = a.astype(np.float32)
    for _ in range(3):
        out = _box(out, r, 0)
        out = _box(out, r, 1)
    return out


def noise(h, w, scale, octaves=4, seed=0, pers=0.5, sx=1.0, sy=1.0):
    """Fractal value noise in 0..1. sx/sy stretch it (wood grain etc.)."""
    rng = np.random.default_rng(int(seed))
    acc = np.zeros((h, w), np.float32)
    amp, tot = 1.0, 0.0
    for o in range(octaves):
        f = 2 ** o
        gw = max(2, int(w * f / (scale * sx)) + 2)
        gh = max(2, int(h * f / (scale * sy)) + 2)
        g = rng.random((gh, gw), dtype=np.float32)
        acc += np.asarray(Image.fromarray(g, "F").resize((w, h), Image.BICUBIC)) * amp
        tot += amp
        amp *= pers
    acc /= tot
    lo, hi = np.percentile(acc, 0.5), np.percentile(acc, 99.5)
    return np.clip((acc - lo) / (hi - lo + 1e-6), 0, 1)


# ---------------------------------------------------------------- geometry
def grid(w, h):
    Y, X = np.mgrid[0:h, 0:w].astype(np.float32)
    return X - (w - 1) / 2, Y - (h - 1) / 2


def rot(X, Y, a):
    c, s = math.cos(a), math.sin(a)
    return X * c + Y * s, -X * s + Y * c


def m_ellipse(U, V, a, b):
    d = np.sqrt((U / a) ** 2 + (V / b) ** 2)
    return np.clip((1 - d) * min(a, b) + 0.5, 0, 1)


def m_rrect(U, V, hw, hh, r):
    r = min(r, hw, hh)
    qx = np.abs(U) - (hw - r)
    qy = np.abs(V) - (hh - r)
    d = np.hypot(np.maximum(qx, 0), np.maximum(qy, 0)) + np.minimum(np.maximum(qx, qy), 0) - r
    return np.clip(0.5 - d, 0, 1)


def wobble(rng, amp=0.08, ks=(2, 3, 4, 6, 9)):
    parts = [(k, rng.uniform(-1, 1) * amp / math.sqrt(k), rng.uniform(0, 6.283)) for k in ks]

    def f(th):
        out = 1.0
        for k, a, p in parts:
            out = out + a * np.sin(k * th + p)
        return out
    return f


def m_blob(X, Y, r, rng, amp=0.08, ks=(2, 3, 4, 6, 9)):
    f = wobble(rng, amp, ks)
    rho = np.hypot(X, Y)
    th = np.arctan2(Y, X)
    return np.clip(r * f(th) - rho + 0.5, 0, 1)


def disk(size, r, cx=None, cy=None):
    X, Y = grid(size, size)
    if cx is not None:
        X, Y = X - cx, Y - cy
    return np.clip(r - np.hypot(X, Y) + 0.5, 0, 1)


# ---------------------------------------------------------------- shading
def normals(hgt):
    gy, gx = np.gradient(hgt.astype(np.float32))
    inv = 1.0 / np.sqrt(gx * gx + gy * gy + 1.0)
    return -gx * inv, -gy * inv, inv


def shade(alb, hgt, amb=0.45, spec=0.12, shin=28, spec_col=None, lam_max=1.35):
    nx, ny, nz = normals(hgt)
    ndl = np.clip(nx * LIGHT[0] + ny * LIGHT[1] + nz * LIGHT[2], 0, 1)
    lam = np.minimum(amb + (1 - amb) * ndl / LIGHT[2], lam_max)
    out = alb * lam[..., None]
    if spec:
        ndh = np.clip(nx * HALF[0] + ny * HALF[1] + nz * HALF[2], 0, 1)
        s = spec * ndh ** shin
        col = 1.0 if spec_col is None else spec_col
        out = out + s[..., None] * col
    return out


def steel(hgt, X, Y, R, base=0.85, seed=0, aniso=0.22, rings=0.03, tint=None):
    """Brushed (lathe-turned) steel seen from above, lit by a window."""
    nx, ny, nz = normals(hgt)
    rx, ry, rz = 2 * nz * nx, 2 * nz * ny, 2 * nz * nz - 1
    wx, wy = -0.50, -0.58
    env = (0.50 + 0.25 * np.clip(rz, -0.3, 1)
           + 1.00 * np.exp(-((rx - wx) ** 2 + (ry - wy) ** 2) / 0.15)
           + 0.35 * np.exp(-((rx - 0.55) ** 2 + (ry - 0.45) ** 2) / 0.30)
           - 0.30 * np.exp(-((rx - 0.35) ** 2 + (ry - 0.55) ** 2) / 0.05))
    r = np.hypot(X, Y)
    th = np.arctan2(Y, X)
    # broad soft gradient from the window, and the radial "bow tie" highlight
    env = env + 0.10 * np.clip((-X - Y) / (1.4 * R), -1, 1)
    d1 = np.angle(np.exp(1j * (th - LIGHT_ANGLE)))
    d2 = np.angle(np.exp(1j * (th - LIGHT_ANGLE - math.pi)))
    fall = np.clip(r / R, 0, 1) ** 0.6
    env = env + aniso * fall * (np.exp(-d1 ** 2 / 0.035) + 0.45 * np.exp(-d2 ** 2 / 0.035))
    rng = np.random.default_rng(seed)
    lut = blur(rng.standard_normal(int(R * 3 + 10)).astype(np.float32)[None, :], 0.7)[0]
    ring = lut[np.clip((r * 2.5).astype(int), 0, lut.size - 1)]
    env = env + rings * ring
    v = np.clip(base * env, 0, 1.25)
    col = np.stack([v * 0.97, v * 0.985, v * 1.0], -1)
    if tint is not None:
        col = col * tint
    return col


# ---------------------------------------------------------------- canvas
class Canvas:
    def __init__(self, w, h, fill=(0, 0, 0)):
        self.w, self.h = w, h
        self.rgb = np.empty((h, w, 3), np.float32)
        self.rgb[:] = fill

    def _clip(self, x0, y0, pw, ph):
        cx0, cy0 = max(0, x0), max(0, y0)
        cx1, cy1 = min(self.w, x0 + pw), min(self.h, y0 + ph)
        if cx0 >= cx1 or cy0 >= cy1:
            return None
        return ((slice(cy0, cy1), slice(cx0, cx1)),
                (slice(cy0 - y0, cy1 - y0), slice(cx0 - x0, cx1 - x0)))

    def comp(self, rgb, a, x0, y0):
        r = self._clip(x0, y0, a.shape[1], a.shape[0])
        if r is None:
            return
        cs, ps = r
        aa = a[ps][..., None]
        self.rgb[cs] = self.rgb[cs] * (1 - aa) + rgb[ps] * aa

    def shadow(self, a, x0, y0, k=0.4, dx=4, dy=5, s=4, tint=None):
        m = int(3 * s) + 2
        pa = np.pad(a, m)
        b = blur(pa, s) if s > 0 else pa
        r = self._clip(x0 - m + int(dx), y0 - m + int(dy), pa.shape[1], pa.shape[0])
        if r is None:
            return
        cs, ps = r
        f = (k * b[ps])[..., None]
        if tint is None:
            self.rgb[cs] *= 1 - f
        else:
            self.rgb[cs] *= 1 - f + f * np.asarray(tint, np.float32)

    def light(self, a, x0, y0, col, k=1.0):
        r = self._clip(x0, y0, a.shape[1], a.shape[0])
        if r is None:
            return
        cs, ps = r
        self.rgb[cs] += (k * a[ps])[..., None] * np.asarray(col, np.float32)

    def save(self, path, quality=84, grain=0.012, seed=0):
        rgb = self.rgb
        if grain:
            rng = np.random.default_rng(seed)
            rgb = rgb + rng.normal(0, grain, rgb.shape[:2]).astype(np.float32)[..., None]
        img = Image.fromarray((np.clip(rgb, 0, 1) ** (1 / 1.0) * 255 + 0.5).astype(np.uint8))
        if path.endswith(".webp"):
            img.save(path, "WEBP", quality=quality, method=6)
        else:
            img.save(path, quality=quality)
        return img


def put(cv, cx, cy, mask, alb, hgt=None, bevel=None, lift=1.0, amb=0.45, spec=0.1, shin=24,
        cast=(0.26, 3, 4, 3), contact=(0.35, 1, 1, 1.0), hextra=None, spec_col=None):
    """Light and composite one food piece centred on (cx, cy)."""
    h, w = mask.shape
    x0, y0 = int(round(cx - w / 2)), int(round(cy - h / 2))
    if hgt is None:
        r = bevel or max(1.0, min(h, w) / 5)
        hgt = blur(mask, r) * mask * r * lift
    if hextra is not None:
        hgt = hgt + hextra * mask
    rgb = shade(alb, hgt, amb, spec, shin, spec_col)
    if cast:
        cv.shadow(mask, x0, y0, *cast)
    if contact:
        cv.shadow(mask, x0, y0, *contact)
    cv.comp(rgb, mask, x0, y0)
    return x0, y0


def solid(shape, col):
    a = np.empty(shape + (3,), np.float32)
    a[:] = col
    return a
