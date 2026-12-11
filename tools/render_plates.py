#!/usr/bin/env python3
"""Draws the meal pictures for Daily Plate: img/*.webp and spots.js.

No photographs are used: every plate, bowl and piece of food is drawn from
code (numpy + Pillow), lit from a window at the top left, seen from above.
spots.js records where each dish sits in each picture so the app can show a
round close-up of it next to its name.

    python3 tools/render_plates.py
"""
import json
import math
import os
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(__file__))
from render_core import C, mix, smooth, blur, noise, grid, disk, shade, solid, Canvas  # noqa: E402
from render_ware import (wood_table, linen, thali, katori, plate, bowl, glass, saucer,  # noqa: E402
                         cup)
import render_food as F  # noqa: E402

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
OUT = os.path.join(ROOT, "img")
SPOTS = {}


def rng_for(name):
    return np.random.default_rng(abs(hash(name)) % (2 ** 32) if False else sum(map(ord, name)) * 7919)


def in_disk(rng, r):
    while True:
        x, y = rng.uniform(-r, r, 2)
        if x * x + y * y <= r * r:
            return x, y


# ----------------------------------------------------------------- fillings
def base_fill(size, rf, c0, c1, seed, relief=3.0, scale=0.55, fine=0.08, fine_amp=0.06, spec=0.3,
              shin=35, amb=0.5, fine_relief=0.25):
    n1 = noise(size, size, rf * scale, 3, seed)
    n2 = noise(size, size, max(1.5, rf * fine), 3, seed + 1)
    alb = mix(solid((size, size), C(*c0)), C(*c1), n1) * (1 - fine_amp / 2 + fine_amp * n2)[..., None]
    hgt = blur(n1, 1.5) * relief + n2 * fine_relief
    cv = Canvas(size, size)
    cv.rgb = shade(alb, hgt, amb=amb, spec=spec, shin=shin)
    return cv


def dal_fill(size, rf):
    rng = rng_for("dal")
    cv = base_fill(size, rf, (0.96, 0.78, 0.28), (0.88, 0.60, 0.15), 101, relief=7, scale=0.45, fine=0.05,
                   fine_amp=0.03, spec=0.75, shin=70, fine_relief=0.15)
    c = size / 2
    for _ in range(28):
        x, y = in_disk(rng, rf * 0.45)
        F.cumin(cv, c + x - rf * 0.15, c + y - rf * 0.1, rf * 0.11, rng)
    for _ in range(9):
        x, y = in_disk(rng, rf * 0.6)
        F.leaf(cv, c + x, c + y, rf * 0.16, rng)
    for _ in range(5):
        x, y = in_disk(rng, rf * 0.6)
        F.bit(cv, c + x, c + y, rf * 0.07, rng, (0.86, 0.30, 0.10), lift=0.4)
    for _ in range(12):
        x, y = in_disk(rng, rf * 0.75)
        F.droplet(cv, c + x, c + y, rf * rng.uniform(0.015, 0.04))
    return cv.rgb


def bharta_fill(size, rf):
    """Baingan bharta: a coarse, glossy mash of flame-roasted baingan with onion, tomato and coriander."""
    rng = rng_for("bharta")
    cv = base_fill(size, rf, (0.62, 0.43, 0.21), (0.40, 0.25, 0.11), 202, relief=8, scale=0.22, fine=0.05,
                   fine_amp=0.16, spec=0.55, shin=40, fine_relief=0.8)
    c = size / 2
    for _ in range(56):  # soft lumps of roasted flesh
        x, y = in_disk(rng, rf * 0.9)
        col = (0.58, 0.41, 0.20) if rng.random() < 0.55 else (0.36, 0.23, 0.10)
        F.bit(cv, c + x, c + y, rf * rng.uniform(0.07, 0.14), rng, col, spec=0.45, amp=0.45, lift=0.35)
    for _ in range(150):  # the seeds
        x, y = in_disk(rng, rf * 0.92)
        F.bit(cv, c + x, c + y, rng.uniform(1.2, 2.2), rng, (0.24, 0.17, 0.08), spec=0.1, lift=0.15)
    for _ in range(7):  # flakes of charred skin
        x, y = in_disk(rng, rf * 0.85)
        F.bit(cv, c + x, c + y, rf * rng.uniform(0.05, 0.08), rng, (0.20, 0.12, 0.16), amp=0.4, lift=0.3)
    for _ in range(10):
        x, y = in_disk(rng, rf * 0.8)
        F.bit(cv, c + x, c + y, rf * rng.uniform(0.06, 0.09), rng, (0.82, 0.30, 0.13), lift=0.5)
    for _ in range(9):
        x, y = in_disk(rng, rf * 0.8)
        F.sliver(cv, c + x, c + y, rf * 0.22, rng, col=(0.88, 0.74, 0.50))
    for _ in range(14):
        x, y = in_disk(rng, rf * 0.6)
        F.cumin(cv, c + x, c + y, rf * 0.1, rng)
    for _ in range(7):
        x, y = in_disk(rng, rf * 0.65)
        F.leaf(cv, c + x, c + y, rf * 0.16, rng)
    for _ in range(10):
        x, y = in_disk(rng, rf * 0.8)
        F.droplet(cv, c + x, c + y, rf * rng.uniform(0.015, 0.035), col=(0.80, 0.58, 0.22))
    return cv.rgb


def saag_fill(size, rf):
    rng = rng_for("saag")
    cv = base_fill(size, rf, (0.22, 0.38, 0.11), (0.12, 0.24, 0.05), 303, relief=7, scale=0.35, fine=0.06,
                   fine_amp=0.12, spec=0.5, shin=45, fine_relief=0.6)
    c = size / 2
    for _ in range(35):
        x, y = in_disk(rng, rf * 0.95)
        F.bit(cv, c + x, c + y, rng.uniform(1.5, 3.0), rng, (0.28, 0.45, 0.14), spec=0.2, lift=0.3)
    for _ in range(7):
        x, y = in_disk(rng, rf * 0.5)
        F.julienne(cv, c + x, c + y, rf * 0.22, 3, (0.93, 0.82, 0.50), rng)
    for _ in range(5):
        x, y = in_disk(rng, rf * 0.5)
        F.bit(cv, c + x, c + y, rf * 0.07, rng, (0.86, 0.62, 0.28), lift=0.5)
    for _ in range(6):
        x, y = in_disk(rng, rf * 0.75)
        F.droplet(cv, c + x, c + y, rf * rng.uniform(0.015, 0.03), col=(0.70, 0.66, 0.20))
    return cv.rgb


def dahi_fill(size, rf, jeera=True):
    rng = rng_for("dahi")
    cv = base_fill(size, rf, (0.975, 0.972, 0.955), (0.94, 0.935, 0.91), 404, relief=5, scale=0.5, fine=0.1,
                   fine_amp=0.015, spec=0.35, shin=22, amb=0.66, fine_relief=0.08)
    c = size / 2
    n = noise(size, size, rf * 0.25, 3, 405)
    crack = np.exp(-((n - 0.5) / 0.012) ** 2) * 0.06
    cv.rgb *= (1 - crack)[..., None]
    if jeera:
        for _ in range(90):
            x, y = in_disk(rng, rf * 0.34)
            F.bit(cv, c + x + rf * 0.05, c + y, rng.uniform(1.0, 2.0), rng, (0.62, 0.42, 0.24), spec=0.0, lift=0.1)
        F.leaf(cv, c - rf * 0.25, c - rf * 0.2, rf * 0.32, rng, col=(0.20, 0.45, 0.15), mint=True)
    return cv.rgb


def raita_fill(size, rf):
    rng = rng_for("raita")
    rgb = dahi_fill(size, rf, jeera=False)
    cv = Canvas(size, size)
    cv.rgb = rgb
    c = size / 2
    for _ in range(26):
        x, y = in_disk(rng, rf * 0.85)
        F.cube(cv, c + x, c + y, rf * 0.11, rng.uniform(0, 6), rng, (0.80, 0.88, 0.62), (0.30, 0.48, 0.18),
               spec=0.4, lift=0.6)
    for _ in range(90):
        x, y = in_disk(rng, rf * 0.3)
        F.bit(cv, c + x, c + y, 1.6, rng, (0.48, 0.30, 0.16), spec=0.0, lift=0.1)
    return cv.rgb


def chutney_fill(size, rf):
    rng = rng_for("chutney")
    cv = base_fill(size, rf, (0.47, 0.56, 0.17), (0.33, 0.42, 0.09), 505, relief=6, scale=0.4, fine=0.08,
                   fine_amp=0.12, spec=0.35, shin=30, fine_relief=0.5)
    c = size / 2
    for _ in range(35):
        x, y = in_disk(rng, rf * 0.92)
        col = (0.22, 0.32, 0.09) if rng.random() < 0.6 else (0.62, 0.68, 0.30)
        F.bit(cv, c + x, c + y, rng.uniform(1.2, 2.8), rng, col, spec=0.15, lift=0.3)
    return cv.rgb


def chaas_fill(size, rf):
    rng = rng_for("chaas")
    cv = base_fill(size, rf, (0.965, 0.962, 0.93), (0.92, 0.915, 0.88), 606, relief=2.0, spec=0.45, amb=0.66,
                   fine_amp=0.02, fine_relief=0.05)
    c = size / 2
    for _ in range(45):
        x, y = in_disk(rng, rf * 0.92)
        r = rng.uniform(1.5, 4.5)
        s = int(2 * r + 6)
        X, Y = grid(s, s)
        ring = np.clip(1 - np.abs(np.hypot(X, Y) - r) / 0.9, 0, 1) * 0.25
        cv.comp(solid((s, s), C(0.80, 0.80, 0.75)), ring, int(c + x - s / 2), int(c + y - s / 2))
    for _ in range(80):
        x, y = in_disk(rng, rf * 0.5)
        F.bit(cv, c + x, c + y, 1.6, rng, (0.50, 0.32, 0.16), spec=0, lift=0.1)
    for _ in range(26):
        x, y = in_disk(rng, rf * 0.8)
        F.seed(cv, c + x, c + y, "flax", rng, 0.6)
    for _ in range(5):
        x, y = in_disk(rng, rf * 0.6)
        F.leaf(cv, c + x, c + y, rf * 0.22, rng, col=(0.20, 0.45, 0.15), mint=True)
    return cv.rgb


def shake_fill(size, rf):
    rng = rng_for("shake")
    cv = base_fill(size, rf, (0.87, 0.77, 0.62), (0.78, 0.64, 0.47), 707, relief=1.6, scale=0.35,
                   spec=0.35, amb=0.55)
    c = size / 2
    X, Y = grid(size, size)
    froth = smooth(rf * 0.55, rf * 0.95, np.hypot(X, Y)) * noise(size, size, rf * 0.08, 3, 708)
    cv.rgb = mix(cv.rgb, C(0.93, 0.88, 0.79), froth * 0.7)
    for _ in range(220):
        x, y = in_disk(rng, rf * 0.35)
        F.bit(cv, c + x - rf * 0.1, c + y + rf * 0.05, rng.uniform(1.0, 2.0), rng, (0.48, 0.27, 0.13), spec=0,
              lift=0.1)
    return cv.rgb


def soup_fill(size, rf):
    rng = rng_for("soup")
    cv = base_fill(size, rf, (0.92, 0.78, 0.50), (0.85, 0.68, 0.40), 808, relief=0.8, spec=0.55, amb=0.6)
    c = size / 2
    items = ["c"] * 12 + ["b"] * 10 + ["l"] * 10 + ["t"] * 5
    rng.shuffle(items)
    for it in items:
        x, y = in_disk(rng, rf * 0.85)
        if it == "c":
            F.cube(cv, c + x, c + y, rf * 0.16, rng.uniform(0, 6), rng, (0.98, 0.52, 0.12), (0.85, 0.40, 0.08),
                   spec=0.3, lift=0.6)
        elif it == "b":
            F.cucumber(cv, c + x, c + y, rf * 0.12, rng)
        elif it == "l":
            F.cube(cv, c + x, c + y, rf * 0.14, rng.uniform(0, 6), rng, (0.90, 0.92, 0.78), (0.75, 0.80, 0.55),
                   spec=0.3, lift=0.6)
        else:
            F.bit(cv, c + x, c + y, rf * 0.09, rng, (0.85, 0.28, 0.12))
    broth = solid((size, size), C(0.90, 0.74, 0.45))
    cv.rgb = mix(cv.rgb, broth, 0.12)
    for _ in range(8):
        x, y = in_disk(rng, rf * 0.6)
        F.leaf(cv, c + x, c + y, rf * 0.14, rng)
    for _ in range(40):
        x, y = in_disk(rng, rf * 0.8)
        F.seed(cv, c + x, c + y, "pepper", rng, 0.5)
    for _ in range(16):
        x, y = in_disk(rng, rf * 0.8)
        F.droplet(cv, c + x, c + y, rf * rng.uniform(0.012, 0.03), col=(0.95, 0.78, 0.35))
    return cv.rgb


def haldi_tea_fill(size, rf):
    rng = rng_for("haldi")
    cv = base_fill(size, rf, (0.95, 0.64, 0.12), (0.84, 0.48, 0.06), 909, relief=0.6, spec=0.6, shin=60,
                   amb=0.55)
    c = size / 2
    F.lemon_slice(cv, c + rf * 0.12, c + rf * 0.10, rf * 0.42, rng, k=0.97, tint=(0.95, 0.65, 0.15))
    for _ in range(24):
        x, y = in_disk(rng, rf * 0.75)
        F.seed(cv, c + x, c + y, "pepper", rng, 0.45)
    F.ginger_slice(cv, c - rf * 0.45, c - rf * 0.05, rf * 0.25, rng)
    return cv.rgb


def chamomile_fill(size, rf):
    rng = rng_for("chamomile")
    cv = base_fill(size, rf, (0.95, 0.85, 0.55), (0.90, 0.76, 0.42), 1010, relief=0.5, spec=0.6, shin=60,
                   amb=0.6)
    c = size / 2
    for (x, y) in ((-0.30, -0.10), (0.28, 0.18), (0.05, -0.42)):
        F.chamomile(cv, c + x * rf, c + y * rf, rf * 0.5, rng, petal=(0.97, 0.95, 0.86))
    return cv.rgb


def seedwater_fill(size, rf):
    rng = rng_for("seedwater")
    cv = base_fill(size, rf, (0.90, 0.80, 0.52), (0.80, 0.66, 0.38), 1111, relief=0.3, spec=0.0, amb=0.9)
    c = size / 2
    kinds = ["jeera"] * 26 + ["saunf"] * 24 + ["methi"] * 22 + ["ajwain"] * 30
    rng.shuffle(kinds)
    for k in kinds:
        x, y = in_disk(rng, rf * 0.8)
        F.seed(cv, c + x, c + y, k, rng, rf / 62)
    cv.rgb = mix(blur(cv.rgb, 0.8), C(0.90, 0.80, 0.50), 0.22)
    return cv.rgb


def isabgol_fill(size, rf):
    rng = rng_for("isabgol")
    cv = base_fill(size, rf, (0.91, 0.89, 0.81), (0.83, 0.80, 0.70), 1212, relief=1.0, spec=0.4, amb=0.6)
    c = size / 2
    for _ in range(260):
        x, y = in_disk(rng, rf * 0.9)
        col = (0.98, 0.97, 0.92) if rng.random() < 0.7 else (0.70, 0.62, 0.48)
        F.bit(cv, c + x, c + y, rng.uniform(1.2, 3.2), rng, col, spec=0.2, lift=0.2)
    return mix(cv.rgb, C(0.90, 0.88, 0.80), 0.15)


def steel_floor(size, rf, seed=1313):
    X, Y = grid(size, size)
    from render_core import steel as steel_shade
    return steel_shade(np.zeros((size, size), np.float32), X, Y, rf, base=0.50, aniso=0.15, rings=0.03) * 0.9


def nuts_fill(size, rf):
    rng = rng_for("nuts")
    cv = Canvas(size, size)
    cv.rgb = steel_floor(size, rf)
    c = size / 2
    for (x, y) in ((-0.34, 0.30), (0.36, -0.28)):
        F.fig(cv, c + x * rf, c + y * rf, rf * 0.62, rng)
    for (x, y) in ((0.34, 0.34), (-0.36, -0.32), (0.04, 0.55), (-0.02, -0.05)):
        F.walnut(cv, c + x * rf, c + y * rf, rf * 0.48, rng)
    for k in range(15):
        a = k * 0.45 + rng.uniform(-0.2, 0.2)
        rr = rf * rng.uniform(0.15, 0.70)
        F.almond(cv, c + math.cos(a) * rr, c + math.sin(a) * rr, rf * 0.34, rng)
    return cv.rgb


def papaya_fill(size, rf):
    rng = rng_for("papaya")
    cv = base_fill(size, rf, (0.93, 0.92, 0.89), (0.88, 0.87, 0.84), 1414, relief=0.5, spec=0.2, amb=0.7)
    c = size / 2
    pts = []
    for layer, (n, rad, d) in enumerate(((16, 0.82, 0.36), (12, 0.6, 0.36), (6, 0.35, 0.34))):
        for _ in range(n):
            x, y = in_disk(rng, rf * rad)
            pts.append((x, y, d))
    for (x, y, d) in pts:
        F.papaya_cube(cv, c + x, c + y, rf * d, rng)
    for _ in range(70):
        x, y = in_disk(rng, rf * 0.55)
        F.seed(cv, c + x, c + y, "chia", rng, 1.1)
    return cv.rgb


def avocado_salad_fill(size, rf):
    rng = rng_for("avocado")
    cv = base_fill(size, rf, (0.90, 0.90, 0.88), (0.85, 0.85, 0.82), 1515, relief=0.5, spec=0.2, amb=0.7)
    c = size / 2
    for k in range(4):
        a = k * 1.6 + 0.3
        F.lettuce(cv, c + math.cos(a) * rf * 0.45, c + math.sin(a) * rf * 0.45, rf * 0.9, rng, ang=a)
    items = ["a"] * 12 + ["c"] * 5 + ["t"] * 5 + ["o"] * 3
    rng.shuffle(items)
    for it in items:
        x, y = in_disk(rng, rf * 0.72)
        if it == "a":
            F.avocado_cube(cv, c + x, c + y, rf * 0.24, rng)
        elif it == "c":
            F.cucumber(cv, c + x, c + y, rf * 0.30, rng)
        elif it == "t":
            F.tomato_slice(cv, c + x, c + y, rf * 0.30, rng)
        else:
            F.onion_ring(cv, c + x, c + y, rf * 0.34, rng)
    for k in range(6):
        F.avocado_slice(cv, c - rf * 0.28 + k * rf * 0.11, c + rf * 0.02, rf * 0.78, -1.75 + k * 0.10, rng)
    for _ in range(18):
        x, y = in_disk(rng, rf * 0.6)
        F.seed(cv, c + x, c + y, "pumpkin", rng, rf / 110)
    for _ in range(30):
        x, y = in_disk(rng, rf * 0.6)
        F.seed(cv, c + x, c + y, "pepper", rng, 0.5)
    return cv.rgb


# ----------------------------------------------------------------- shared bits
def salad_heap(cv, cx, cy, R, rng):
    for k in range(4):
        a = k * 1.7 + 0.6
        F.lettuce(cv, cx + math.cos(a) * R * 0.35, cy + math.sin(a) * R * 0.35, R * 0.95, rng, ang=a + 0.3)
    items = ["c"] * 8 + ["t"] * 5 + ["k"] * 6 + ["b"] * 5 + ["o"] * 3
    rng.shuffle(items)
    for it in items:
        x, y = in_disk(rng, R * 0.62)
        if it == "c":
            F.cucumber(cv, cx + x, cy + y, R * 0.40, rng)
        elif it == "t":
            F.tomato_slice(cv, cx + x, cy + y, R * 0.46, rng)
        elif it == "k":
            F.carrot_round(cv, cx + x, cy + y, R * 0.26, rng)
        elif it == "b":
            F.beet_slice(cv, cx + x, cy + y, R * 0.34, rng)
        else:
            F.onion_ring(cv, cx + x, cy + y, R * 0.42, rng)
    for _ in range(10):
        x, y = in_disk(rng, R * 0.5)
        F.seed(cv, cx + x, cy + y, "pumpkin", rng, R / 120)
    for _ in range(14):
        x, y = in_disk(rng, R * 0.5)
        F.seed(cv, cx + x, cy + y, "sunflower", rng, R / 120)


def finish(cv, warm=(1.03, 1.0, 0.95), vignette=0.28, lift=0.0):
    h, w = cv.h, cv.w
    Y, X = np.mgrid[0:h, 0:w].astype(np.float32)
    v = 1 - vignette * (((X / w - 0.5) ** 2 + (Y / h - 0.5) ** 2) * 2.2)
    rgb = cv.rgb * v[..., None] * np.asarray(warm, np.float32)
    rgb = np.clip(rgb, 0, 1.2)
    rgb = rgb / (1 + 0.12 * rgb)          # soft highlight roll-off
    rgb = rgb * (1 + 0.12) + lift
    cv.rgb = np.clip(rgb, 0, 1)


def spot(scene, key, cx, cy, r, W, H):
    SPOTS.setdefault(scene, {"w": W, "h": H})[key] = [round(cx / W, 4), round(cy / H, 4), round(r / W, 4)]


# ----------------------------------------------------------------- scenes
def scene_lunch(side):
    W, H = 1200, 900
    name = "lunch-" + side
    rng = rng_for(name)
    cv = Canvas(W, H)
    cv.rgb = wood_table(W, H, seed=3)
    TX, TY, TR = 540, 455, 405
    thali(cv, TX, TY, TR)
    spot(name, "plate", TX, TY, TR - 1, W, H)
    KR = 100
    ring = 0.885 * TR - KR - 8
    kat = {"dal": (-170, dal_fill, (0.9, 0.65, 0.2)), "sabzi": (-120, bharta_fill, (0.45, 0.33, 0.15)),
           "saag": (-70, saag_fill, (0.2, 0.35, 0.1)), "dahi": (-20, dahi_fill, (0.95, 0.95, 0.92))}
    for i, (key, (deg, fn, tint)) in enumerate(kat.items()):
        x = TX + ring * math.cos(math.radians(deg))
        y = TY + ring * math.sin(math.radians(deg))
        katori(cv, x, y, KR, fn, seed=40 + i, food_tint=tint)
        spot(name, key, x, y, KR * 0.8, W, H)
    katori(cv, 468, 398, 52, chutney_fill, seed=50, food_tint=(0.4, 0.5, 0.15))
    spot(name, "chutney", 468, 398, 44, W, H)
    # rotis, folded in half
    F.roti(cv, 352, 612, 138, rng, fold_angle=-0.55)
    F.roti(cv, 398, 650, 138, rng, fold_angle=-0.35, tone=1.02)
    spot(name, "roti", 380, 650, 95, W, H)
    salad_heap(cv, 660, 625, 140, rng)
    F.lemon_wedge(cv, 772, 560, 70, rng, ang=-0.9)
    spot(name, "salad", 668, 628, 110, W, H)
    if side == "chicken":
        for (x, y) in ((556, 458), (628, 436), (598, 512), (664, 494), (540, 528), (606, 570)):
            F.chicken(cv, x, y, 70, rng)
        F.onion_ring(cv, 690, 440, 48, rng)
        spot(name, "side", 600, 488, 82, W, H)
    else:
        F.fish(cv, 598, 486, 210, 92, -0.42, rng)
        spot(name, "side", 598, 486, 90, W, H)
    for _ in range(4):
        F.leaf(cv, 600 + rng.normal(0, 40), 480 + rng.normal(0, 30), 22, rng)
    # chaas and the omega-3 capsule beside the thali
    glass(cv, 1062, 238, 96, chaas_fill, liquid=(0.95, 0.95, 0.9), shadow_tint=(0.75, 0.74, 0.70))
    spot(name, "chaas", 1062, 238, 80, W, H)
    F.capsule(cv, 1058, 452, 46, rng, ang=0.5)
    spot(name, "omega", 1058, 452, 34, W, H)
    F.leaf(cv, 1110, 395, 34, rng, col=(0.20, 0.45, 0.15), mint=True)
    F.leaf(cv, 1135, 410, 30, rng, col=(0.22, 0.48, 0.16), mint=True)
    finish(cv)
    cv.save(os.path.join(OUT, name + ".webp"))


def scene_breakfast():
    W, H = 1200, 900
    name = "breakfast"
    rng = rng_for(name)
    cv = Canvas(W, H)
    cv.rgb = linen(W, H, seed=8)
    plate(cv, 450, 470, 300)
    spot(name, "plate", 450, 470, 299, W, H)
    F.omelette(cv, 446, 440, 232, -0.30, rng)
    for _ in range(4):
        F.leaf(cv, 520 + rng.normal(0, 40), 560 + rng.normal(0, 20), 20, rng, col=(0.26, 0.56, 0.15))
    spot(name, "omelette", 440, 470, 150, W, H)
    glass(cv, 955, 248, 120, shake_fill, liquid=(0.85, 0.74, 0.58), shadow_tint=(0.80, 0.72, 0.62))
    F.straw(cv, 985, 232, 1130, 88)
    spot(name, "shake", 955, 248, 100, W, H)
    bowl(cv, 945, 650, 160, papaya_fill, food_r=0.8, food_tint=(0.95, 0.55, 0.2))
    spot(name, "papaya", 945, 650, 126, W, H)
    F.cinnamon(cv, 1090, 430, 140, 1.25, rng)
    F.cinnamon(cv, 1112, 445, 132, 1.32, rng)
    finish(cv, warm=(1.02, 1.0, 0.96), vignette=0.22)
    cv.save(os.path.join(OUT, name + ".webp"))


def scene_morning():
    W, H = 1200, 900
    name = "morning"
    rng = rng_for(name)
    cv = Canvas(W, H)
    cv.rgb = wood_table(W, H, seed=11, dark=(0.30, 0.19, 0.11), light=(0.56, 0.38, 0.22))
    for _ in range(46):
        x, y = in_disk(rng, 75)
        F.seed(cv, 150 + x * 1.4, 590 + y, rng.choice(["jeera", "saunf", "methi", "ajwain"]), rng, 1.5)
    glass(cv, 300, 300, 142, seedwater_fill, liquid=(0.92, 0.82, 0.55), shadow_tint=(0.85, 0.72, 0.45))
    spot(name, "water", 300, 300, 122, W, H)
    saucer(cv, 815, 325, 232)
    cup(cv, 802, 312, 158, haldi_tea_fill, handle_angle=0.45)
    spot(name, "tea", 802, 312, 130, W, H)
    katori(cv, 500, 668, 196, nuts_fill, seed=61, food_r=0.84, wall_dark=0.3)
    spot(name, "nuts", 500, 668, 160, W, H)
    F.lemon_wedge(cv, 905, 700, 128, rng, ang=-2.2)
    F.turmeric_root(cv, 1010, 800, 160, -0.4, rng)
    F.ginger_slice(cv, 820, 815, 58, rng)
    finish(cv, warm=(1.04, 1.0, 0.94))
    cv.save(os.path.join(OUT, name + ".webp"))


def scene_dinner():
    W, H = 1200, 900
    name = "dinner"
    rng = rng_for(name)
    cv = Canvas(W, H)
    cv.rgb = wood_table(W, H, seed=21, dark=(0.17, 0.10, 0.06), light=(0.36, 0.22, 0.12)) * 0.92
    plate(cv, 470, 470, 335, color=(0.20, 0.205, 0.21), seed=31, speck=0.6, gloss=0.18)
    spot(name, "plate", 470, 470, 334, W, H)
    # two paneer-mushroom tikka skewers
    for k, (x1, y1, x2, y2) in enumerate(((205, 250, 720, 400), (190, 365, 700, 515))):
        F.skewer(cv, x1, y1, x2, y2, rng, w=6)
        seq = ["o", "p", "c", "m", "p", "o", "c", "p"]
        for j, it in enumerate(seq):
            t = 0.13 + j * 0.105
            x, y = x1 + (x2 - x1) * t, y1 + (y2 - y1) * t
            a = math.atan2(y2 - y1, x2 - x1) + rng.normal(0, 0.15)
            if it == "p":
                F.paneer(cv, x, y, 62, a, rng)
            elif it == "c":
                F.capsicum(cv, x, y, 54, a, rng)
            elif it == "m":
                F.mushroom(cv, x, y, 58, rng)
            else:
                F.onion_petal(cv, x, y, 50, a, rng)
    spot(name, "tikka", 455, 380, 120, W, H)
    for k, (x, y, a) in enumerate(((300, 610, 0.5), (372, 650, 0.1), (450, 628, -0.35), (340, 700, 0.75),
                                   (470, 705, -0.6))):
        F.sweet_potato(cv, x, y, 128, 66, a, rng)
    for _ in range(6):
        F.leaf(cv, 400 + rng.normal(0, 50), 630 + rng.normal(0, 25), 16, rng)
    spot(name, "sweetpotato", 390, 630, 100, W, H)
    F.lemon_wedge(cv, 600, 610, 72, rng, ang=-1.0)
    bowl(cv, 975, 270, 140, soup_fill, color=(0.92, 0.91, 0.88), food_r=0.80, food_tint=(0.85, 0.62, 0.3))
    spot(name, "soup", 975, 270, 110, W, H)
    bowl(cv, 965, 650, 165, avocado_salad_fill, color=(0.93, 0.925, 0.91), food_r=0.82,
         food_tint=(0.6, 0.75, 0.3))
    spot(name, "avocado", 965, 650, 132, W, H)
    katori(cv, 720, 800, 56, chutney_fill, seed=71, food_tint=(0.4, 0.5, 0.15))
    spot(name, "chutney", 720, 800, 46, W, H)
    finish(cv, warm=(1.05, 0.99, 0.92), vignette=0.32)
    cv.save(os.path.join(OUT, name + ".webp"))


def scene_fruit():
    W, H = 720, 540
    name = "fruit"
    rng = rng_for(name)
    cv = Canvas(W, H)
    cv.rgb = linen(W, H, seed=14)
    plate(cv, 300, 285, 205, seed=41)
    F.guava_half(cv, 250, 250, 92, rng)
    F.guava_half(cv, 355, 325, 88, rng)
    F.guava_whole(cv, 590, 180, 82, rng)
    spot(name, "guava", 300, 290, 125, W, H)
    finish(cv, vignette=0.2)
    cv.save(os.path.join(OUT, name + ".webp"))


def isabgol_spoon(cv, bx, by, a, b, ang):
    rng = rng_for("spoonfill")
    for _ in range(140):
        x, y = in_disk(rng, 1)
        u, v = x * a * 0.9, y * b * 0.9
        px = bx + u * math.cos(ang) - v * math.sin(ang)
        py = by + u * math.sin(ang) + v * math.cos(ang)
        F.bit(cv, px, py, rng.uniform(2, 4), rng, (0.93, 0.90, 0.80), spec=0.2, lift=0.4)


def scene_isabgol():
    W, H = 720, 540
    name = "isabgol"
    rng = rng_for(name)
    cv = Canvas(W, H)
    cv.rgb = wood_table(W, H, seed=17)
    glass(cv, 290, 255, 118, isabgol_fill, liquid=(0.9, 0.88, 0.8), shadow_tint=(0.8, 0.78, 0.72))
    spot(name, "isabgol", 290, 255, 100, W, H)
    F.spoon(cv, 545, 330, 210, -1.15, rng, fill=isabgol_spoon)
    finish(cv)
    cv.save(os.path.join(OUT, name + ".webp"))


def scene_night():
    W, H = 720, 540
    name = "night"
    rng = rng_for(name)
    cv = Canvas(W, H)
    cv.rgb = wood_table(W, H, seed=27, dark=(0.15, 0.09, 0.055), light=(0.32, 0.20, 0.11)) * 0.85
    saucer(cv, 285, 275, 170)
    cup(cv, 276, 266, 114, chamomile_fill, handle_angle=0.5)
    spot(name, "tea", 276, 266, 96, W, H)
    saucer(cv, 575, 395, 62, color=(0.93, 0.92, 0.90))
    F.tablet(cv, 575, 392, 40, rng, ang=0.6)
    spot(name, "magnesium", 575, 395, 50, W, H)
    for (x, y) in ((560, 135), (610, 175), (585, 225)):
        F.chamomile(cv, x, y, 44, rng, petal=(0.95, 0.92, 0.80))
    finish(cv, warm=(1.06, 0.98, 0.88), vignette=0.38)
    cv.save(os.path.join(OUT, name + ".webp"))


SCENES = {
    "lunch-chicken": lambda: scene_lunch("chicken"),
    "lunch-fish": lambda: scene_lunch("fish"),
    "breakfast": scene_breakfast,
    "morning": scene_morning,
    "dinner": scene_dinner,
    "fruit": scene_fruit,
    "isabgol": scene_isabgol,
    "night": scene_night,
}

if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    want = sys.argv[1:] or list(SCENES)
    for n in want:
        SCENES[n]()
        print("drew", n)
    if not sys.argv[1:]:
        with open(os.path.join(ROOT, "spots.js"), "w") as f:
            f.write("// Where each dish sits in each picture: [x, y, radius] as fractions of the\n"
                    "// picture width/height. Written by tools/render_plates.py - do not edit.\n")
            f.write("window.SPOTS = " + json.dumps(SPOTS, separators=(",", ":")) + ";\n")
