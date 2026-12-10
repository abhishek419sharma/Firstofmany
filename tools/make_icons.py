"""Make the app icons from the drawn lunch thali (img/lunch-chicken.webp).

Run after tools/render_plates.py:  python3 tools/make_icons.py
"""
import os

from PIL import Image, ImageDraw, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GREEN = (17, 59, 41, 255)          # the app's header green, #113b29
CX, CY, R = 540, 455, 404          # where the thali sits in the lunch picture


def thali(size):
    """The round thali, cut out with a smooth edge, size x size pixels."""
    src = Image.open(os.path.join(ROOT, "img", "lunch-chicken.webp")).convert("RGBA")
    disc = src.crop((CX - R, CY - R, CX + R, CY + R)).resize((size, size), Image.LANCZOS)
    big = Image.new("L", (size * 4, size * 4), 0)
    ImageDraw.Draw(big).ellipse((2, 2, size * 4 - 3, size * 4 - 3), fill=255)
    disc.putalpha(big.resize((size, size), Image.LANCZOS))
    return disc


def icon(size, plate_frac, background=GREEN, shadow=True):
    out = Image.new("RGBA", (size, size), background)
    d = round(size * plate_frac)
    x = (size - d) // 2
    y = (size - d) // 2 - round(size * 0.012)
    if shadow:
        sh = Image.new("RGBA", (size, size), (0, 0, 0, 0))
        off = round(size * 0.025)
        ImageDraw.Draw(sh).ellipse((x, y + off, x + d, y + d + off), fill=(0, 0, 0, 120))
        sh = sh.filter(ImageFilter.GaussianBlur(size * 0.03))
        out = Image.alpha_composite(out, sh)
    out.alpha_composite(thali(d), (x, y))
    return out


def save_small(im, path):
    """Save an opaque icon as a 256-colour PNG: much smaller, no visible change."""
    im.convert("RGB").quantize(256, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.FLOYDSTEINBERG).save(path, optimize=True)


def main():
    icons = os.path.join(ROOT, "icons")
    os.makedirs(icons, exist_ok=True)
    big = icon(512, 0.84)
    save_small(big, os.path.join(icons, "icon-512.png"))
    save_small(big.resize((192, 192), Image.LANCZOS), os.path.join(icons, "icon-192.png"))
    # Maskable: the launcher may crop to a circle of 80% of the width, so keep the thali inside it.
    save_small(icon(512, 0.70), os.path.join(icons, "icon-maskable-512.png"))
    save_small(icon(180, 0.80), os.path.join(icons, "apple-touch-icon.png"))
    thali(32).save(os.path.join(icons, "favicon-32.png"), optimize=True)
    print("icons written to", icons)


if __name__ == "__main__":
    main()
