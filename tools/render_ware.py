"""Table, steel thali, katoris, ceramic plates and bowls, glasses and cups."""
import math
import numpy as np
from render_core import (C, mix, smooth, blur, noise, grid, disk, steel, shade, Canvas, LIGHT)


def wood_table(w, h, seed=1, dark=(0.25, 0.15, 0.085), light=(0.47, 0.30, 0.17), plank=230):
    rng = np.random.default_rng(seed)
    Y, X = np.mgrid[0:h, 0:w].astype(np.float32)
    off = rng.uniform(0, plank)
    pi = np.floor((Y + off) / plank).astype(int)
    tone = 1 + 0.10 * rng.standard_normal(pi.max() + 2)
    shift = rng.uniform(0, 1000, pi.max() + 2)
    g1 = noise(h, w, 60, 5, seed + 1, sx=9, sy=0.6)
    g2 = noise(h, w, 18, 3, seed + 2, sx=14, sy=0.5)
    low = noise(h, w, 260, 3, seed + 3)
    rings = 0.5 + 0.5 * np.sin((Y + shift[pi]) * 0.42 + 22 * low + 6 * g1)
    t = np.clip(0.55 * g1 + 0.25 * rings * g2 + 0.2 * low, 0, 1)
    col = mix(np.broadcast_to(C(*dark), (h, w, 3)), C(*light), t) * tone[pi][..., None]
    # plank seams with a little bevel
    m = (Y + off) % plank
    seam = np.exp(-(m ** 2) / 3.0) + np.exp(-((plank - m) ** 2) / 3.0)
    col *= (1 - 0.65 * np.clip(seam, 0, 1))[..., None]
    col *= (1 + 0.10 * np.exp(-((m - 3.5) ** 2) / 4.0))[..., None]
    # window light from the top left and a soft vignette
    gx = X / w - 0.25
    gy = Y / h - 0.2
    lightf = 1.18 - 0.42 * np.sqrt(gx * gx * 0.8 + gy * gy)
    return col * np.clip(lightf, 0.55, 1.2)[..., None]


def linen(w, h, seed=5, base=(0.86, 0.84, 0.80)):
    n1 = noise(h, w, 2.5, 2, seed, sx=6, sy=0.4)
    n2 = noise(h, w, 2.5, 2, seed + 1, sx=0.4, sy=6)
    low = noise(h, w, 180, 3, seed + 2)
    v = 0.92 + 0.05 * (n1 - 0.5) + 0.05 * (n2 - 0.5) + 0.06 * (low - 0.5)
    col = np.broadcast_to(C(*base), (h, w, 3)) * v[..., None]
    Y, X = np.mgrid[0:h, 0:w].astype(np.float32)
    lightf = 1.12 - 0.35 * np.hypot(X / w - 0.2, Y / h - 0.15)
    return col * lightf[..., None]


# ----------------------------------------------------------------- steel ware
def thali(cv, cx, cy, R, seed=3):
    s = int(2 * R + 8)
    X, Y = grid(s, s)
    r = np.hypot(X, Y)
    mask = np.clip(R - r + 0.5, 0, 1)
    rin = R * 0.885
    t = np.clip((r - rin) / (R - rin), 0, 1)
    wall = np.sin(np.pi / 2 * np.clip(t / 0.62, 0, 1)) ** 0.9
    lip = np.where(t > 0.62, np.clip(np.cos(np.pi / 2 * np.clip((t - 0.62) / 0.38, 0, 1)), 0, 1) ** 1.4, 1.0)
    hgt = R * 0.075 * wall * np.where(t > 0.62, 0.55 + 0.45 * lip, 1.0)
    hgt = hgt + R * 0.004 * (1 - smooth(0, rin * 0.98, r))  # very slight dome
    col = steel(hgt, X, Y, R, base=0.86, seed=seed, aniso=0.20)
    x0, y0 = int(cx - s / 2), int(cy - s / 2)
    cv.shadow(mask, x0, y0, 0.55, 10, 13, 12)
    cv.shadow(mask, x0, y0, 0.35, 2, 3, 3)
    cv.comp(col, mask, x0, y0)
    return rin


def katori(cv, cx, cy, R, fill_fn, seed=7, food_tint=None, food_r=0.80, wall_dark=0.30):
    """A steel bowl. fill_fn(size, radius) returns the food image (size x size x 3)."""
    s = int(2 * R + 8)
    X, Y = grid(s, s)
    r = np.hypot(X, Y)
    mask = np.clip(R - r + 0.5, 0, 1)
    rf = R * food_r
    lip_c = R * 0.955
    lip = np.exp(-((r - lip_c) / (R * 0.045)) ** 2)
    inner = smooth(rf, R * 0.92, r)
    hgt = R * 0.22 * (0.55 * inner + 0.45 * lip) * (r > rf * 0.98)
    hgt = np.where(r > lip_c, R * 0.22 * (0.55 + 0.45 * lip) * smooth(R * 1.02, lip_c, r), hgt)
    col = steel(hgt, X, Y, R, base=0.84, seed=seed, aniso=0.12, rings=0.02)
    # inner wall: darker on the window side, picks up the food colour
    band = np.clip((r - rf) / (R * 0.92 - rf), 0, 1) * (r < R * 0.92)
    side = np.clip((X * LIGHT[0] + Y * LIGHT[1]) / (R * 0.9), -1, 1)  # +1 toward light
    dark = 1 - wall_dark * band * np.clip(0.55 + 0.6 * side, 0, 1)
    col = col * dark[..., None]
    if food_tint is not None:
        col = mix(col, col * 0.6 + np.asarray(food_tint, np.float32) * 0.5, 0.35 * band * (r < R * 0.92))
    x0, y0 = int(cx - s / 2), int(cy - s / 2)
    cv.shadow(mask, x0, y0, 0.50, 9, 11, 9)
    cv.shadow(mask, x0, y0, 0.45, 2, 2, 2)
    cv.comp(col, mask, x0, y0)
    food_into(cv, cx, cy, rf, fill_fn, R)


def food_into(cv, cx, cy, rf, fill_fn, R, rim_shadow=0.42):
    fs = int(2 * rf + 4)
    food = fill_fn(fs, rf)
    fm = disk(fs, rf)
    # the rim shades the food on the window side
    X, Y = grid(fs, fs)
    sh_off = R * 0.10
    shifted = np.clip(rf - np.hypot(X + LIGHT[0] / LIGHT[2] * sh_off * 0.6,
                                    Y + LIGHT[1] / LIGHT[2] * sh_off * 0.6) + 0.5, 0, 1)
    sh = blur(np.clip(fm - shifted, 0, 1), R * 0.035)
    edge = 1 - blur(disk(fs, rf * 0.96), R * 0.03)
    food = food * (1 - rim_shadow * sh - 0.22 * edge * fm)[..., None]
    fx0, fy0 = int(round(cx - fs / 2)), int(round(cy - fs / 2))
    cv.comp(food, fm, fx0, fy0)


# ----------------------------------------------------------------- ceramics
def plate(cv, cx, cy, R, color=(0.93, 0.925, 0.905), seed=11, speck=0.5, gloss=0.35, well=0.70):
    s = int(2 * R + 8)
    X, Y = grid(s, s)
    r = np.hypot(X, Y)
    mask = np.clip(R - r + 0.5, 0, 1)
    rw = R * well
    rise = smooth(rw, rw + R * 0.08, r)
    edge = smooth(R * 0.93, R, r)
    hgt = R * 0.05 * rise + R * 0.012 * smooth(rw + R * 0.08, R * 0.93, r) - R * 0.05 * edge ** 2
    rng = np.random.default_rng(seed)
    alb = np.broadcast_to(C(*color), (s, s, 3)).copy()
    sp = (rng.random((s, s)) < 0.0035).astype(np.float32)
    sp = blur(sp, 0.6) * 3
    speck_col = C(0.35, 0.30, 0.27) if sum(color) > 1.5 else C(0.55, 0.53, 0.50)
    alb = mix(alb, speck_col, np.clip(sp * speck, 0, 1))
    low = noise(s, s, 90, 3, seed + 2)
    alb = alb * (0.97 + 0.05 * low)[..., None]
    amb = 0.70 if sum(color) > 1.5 else 0.55
    col = shade(alb, hgt, amb=amb, spec=gloss, shin=55)
    # window reflection in the glaze
    wx, wy = -0.45 * R, -0.5 * R
    refl = np.exp(-(((X - wx) / (R * 0.38)) ** 2 + ((Y - wy) / (R * 0.22)) ** 2))
    col = col + (gloss * 0.35 * refl * smooth(rw * 0.9, rw + R * 0.1, r))[..., None]
    x0, y0 = int(cx - s / 2), int(cy - s / 2)
    cv.shadow(mask, x0, y0, 0.45, 9, 12, 11)
    cv.shadow(mask, x0, y0, 0.40, 2, 2, 2)
    cv.comp(col, mask, x0, y0)
    return rw


def bowl(cv, cx, cy, R, fill_fn, color=(0.94, 0.935, 0.92), seed=13, food_r=0.78, gloss=0.4,
         food_tint=None):
    s = int(2 * R + 8)
    X, Y = grid(s, s)
    r = np.hypot(X, Y)
    mask = np.clip(R - r + 0.5, 0, 1)
    rf = R * food_r
    lip = np.exp(-((r - R * 0.95) / (R * 0.05)) ** 2)
    hgt = R * 0.25 * (0.6 * smooth(rf, R * 0.93, r) + 0.4 * lip)
    hgt = np.where(r > R * 0.95, R * 0.25 * (0.6 + 0.4 * lip) * smooth(R * 1.02, R * 0.95, r), hgt)
    alb = np.broadcast_to(C(*color), (s, s, 3)).copy()
    band = np.clip((r - rf) / (R * 0.93 - rf), 0, 1) * (r < R * 0.93)
    side = np.clip((X * LIGHT[0] + Y * LIGHT[1]) / (R * 0.9), -1, 1)
    alb = alb * (1 - 0.40 * band * np.clip(0.55 + 0.6 * side, 0, 1))[..., None]
    if food_tint is not None:
        alb = mix(alb, np.asarray(food_tint, np.float32), 0.18 * band)
    amb = 0.72 if sum(color) > 1.5 else 0.55
    col = shade(alb, hgt, amb=amb, spec=gloss, shin=50)
    x0, y0 = int(cx - s / 2), int(cy - s / 2)
    cv.shadow(mask, x0, y0, 0.45, 9, 12, 10)
    cv.shadow(mask, x0, y0, 0.45, 2, 2, 2)
    cv.comp(col, mask, x0, y0)
    food_into(cv, cx, cy, rf, fill_fn, R, rim_shadow=0.35)


# ----------------------------------------------------------------- glass & cup
def glass(cv, cx, cy, R, fill_fn, liquid=(0.9, 0.9, 0.85), shadow_tint=None, height=1.0):
    """A tumbler seen from above. fill_fn(size, radius) draws the liquid surface."""
    s = int(2 * R + 8)
    X, Y = grid(s, s)
    r = np.hypot(X, Y)
    mask = np.clip(R - r + 0.5, 0, 1)
    # tall object: long soft shadow with a bright caustic inside it
    dx, dy = R * 0.32 * height, R * 0.38 * height
    tint = shadow_tint if shadow_tint is not None else (0.7, 0.7, 0.7)
    x0, y0 = int(cx - s / 2), int(cy - s / 2)
    cv.shadow(mask, x0, y0, 0.42, dx, dy, R * 0.16, tint=tint)
    cv.shadow(mask, x0, y0, 0.30, 3, 4, 3)
    caus = blur(disk(s, R * 0.35, cx=dx * 0.85, cy=dy * 0.85), R * 0.12)
    cv.light(caus, x0, y0, np.asarray(liquid, np.float32) * 0.22)
    # glass wall: mostly clear, a little darker, with a bright rim
    wall_band = smooth(R * 0.86, R * 0.93, r) * mask
    wall_col = solid_like(s, (0.0, 0.0, 0.0))
    # liquid
    rf = R * 0.90
    fs = int(2 * rf + 4)
    liq = fill_fn(fs, rf)
    fm = disk(fs, rf)
    LX, LY = grid(fs, fs)
    lr = np.hypot(LX, LY)
    men = smooth(rf * 0.80, rf, lr)
    side = np.clip((LX * LIGHT[0] + LY * LIGHT[1]) / rf, -1, 1)
    liq = liq * (1 - 0.30 * men * np.clip(0.6 + 0.5 * side, 0, 1.2))[..., None]
    liq = liq + (0.22 * men * np.clip(-side, 0, 1))[..., None]
    # window reflections on the surface
    for (wx, wy, a, b, k) in ((-0.30, -0.42, 0.16, 0.07, 0.55), (-0.08, -0.52, 0.05, 0.035, 0.45)):
        e = np.exp(-(((LX - wx * rf) / (a * rf)) ** 2 + ((LY - wy * rf) / (b * rf)) ** 2) ** 2)
        liq = liq + (k * e)[..., None]
    fx0, fy0 = int(round(cx - fs / 2)), int(round(cy - fs / 2))
    cv.comp(liq, fm, fx0, fy0)
    cv.comp(wall_col, wall_band * 0.16, x0, y0)
    inner_line = np.exp(-((r - R * 0.915) / (R * 0.012)) ** 2) * mask
    cv.comp(wall_col, inner_line * 0.30, x0, y0)
    rim_line = np.exp(-((r - R * 0.975) / (R * 0.018)) ** 2) * mask
    cv.light(rim_line, x0, y0, C(1, 1, 1), 0.35)
    # crisp rim highlights
    th = np.arctan2(Y, X)
    hl = np.exp(-((r - R * 0.965) / (R * 0.012)) ** 2) * (
        np.exp(-np.angle(np.exp(1j * (th + 2.30))) ** 2 / 0.25) +
        0.5 * np.exp(-np.angle(np.exp(1j * (th - 0.85))) ** 2 / 0.15))
    cv.light(hl * mask, x0, y0, C(1, 1, 1), 0.9)


def solid_like(s, col):
    a = np.empty((s, s, 3), np.float32)
    a[:] = col
    return a


def saucer(cv, cx, cy, R, color=(0.95, 0.945, 0.93), seed=21):
    return plate(cv, cx, cy, R, color=color, seed=seed, speck=0.15, gloss=0.45, well=0.55)


def cup(cv, cx, cy, R, fill_fn, color=(0.96, 0.955, 0.94), handle_angle=0.35, seed=23):
    """A tea cup from above with a handle; fill_fn draws the tea."""
    # handle first (it sits under the cup's shadow edge)
    hx = cx + math.cos(handle_angle) * R * 1.18
    hy = cy + math.sin(handle_angle) * R * 1.18
    hs = int(R * 1.1)
    X, Y = grid(hs, hs)
    from render_core import rot, m_rrect
    U, V = rot(X, Y, handle_angle)
    outer = m_rrect(U, V, R * 0.34, R * 0.20, R * 0.19)
    inner = m_rrect(U + R * 0.02, V, R * 0.20, R * 0.075, R * 0.07)
    hm = np.clip(outer - inner, 0, 1)
    hh = blur(hm, R * 0.05) * hm * R * 0.15
    hcol = shade(np.broadcast_to(C(*color), (hs, hs, 3)).copy(), hh, amb=0.65, spec=0.4, shin=45)
    x0, y0 = int(hx - hs / 2), int(hy - hs / 2)
    cv.shadow(hm, x0, y0, 0.45, 7, 9, 6)
    cv.comp(hcol, hm, x0, y0)
    bowl(cv, cx, cy, R, fill_fn, color=color, seed=seed, food_r=0.86, gloss=0.45)
