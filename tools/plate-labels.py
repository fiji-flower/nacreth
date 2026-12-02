#!/usr/bin/env python3
"""Bake textbook-style anatomical labels onto the supplied species portraits.

The two supplied portraits (Petalworm, Echo Fungus) are published as labelled
plates. Labels are drawn into the WebP itself, so the card grid and the detail
sheet show the same diagram.

  python3 tools/plate-labels.py            # writes assets/<id>.webp
  cp assets/petalworm.webp assets/echo-fungus.webp review/portraits/

Inputs are the unlabelled originals in review/portraits/source/ (kept out of
the repository), never assets/, so re-running never labels a labelled file.
Requires Pillow and fontTools (`pip install pillow fonttools brotli`).

Labels name only parts that the entry's anatomy/visual lines already describe
and that the picture clearly shows. Placement respects both crops in
styles.css: the species card (cover, 3:2 at >=330 px wide) and the detail
sheet, which shows the plate uncropped via .detail-art.plate.
"""
import math
import os

from fontTools.ttLib import TTFont
from PIL import Image, ImageDraw, ImageFont, ImageFilter

S = 2  # supersample factor
INK = (247, 239, 226)
FONT_WOFF = "assets/atlas-medium.woff2"  # the site's own typeface
FONT_TTF = "/tmp/nacreth-plates/atlas-medium.ttf"
TRACK = 0.105  # letter-spacing, as a fraction of the font size
SRC = "review/portraits/source"
OUT = "assets"

if not os.path.exists(FONT_TTF):
    os.makedirs(os.path.dirname(FONT_TTF), exist_ok=True)
    face = TTFont(FONT_WOFF)
    face.flavor = None
    face.save(FONT_TTF)


def tracked_width(font, text, track):
    return sum(font.getlength(c) for c in text) + track * max(len(text) - 1, 0)


def text_plate(text, font, track):
    """Render one label as a tight RGBA bitmap (letterspaced, no padding)."""
    pad = 8
    w = int(math.ceil(tracked_width(font, text, track))) + pad * 2
    img = Image.new("RGBA", (w, int(font.size * 1.8)), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    x = float(pad)
    for ch in text:
        d.text((x, 0), ch, font=font, fill=INK + (255,))
        x += font.getlength(ch) + track
    return img.crop(img.getbbox())


PLATES = {
    "petalworm": {
        "size": 19.4,
        "labels": [
            # (text, x, y_centre, align, anchor)
            ("SENSORY FILAMENTS", 48, 250, "left", (62, 196)),
            ("PETAL-LIKE FOLDS", 952, 202, "right", (560, 187)),
            ("ATTACHMENT DISC", 700, 330, "left", (668, 389)),
        ],
    },
    "echo-fungus": {
        "size": 19.4,
        "labels": [
            ("FRUITING BODY", 952, 146, "right", (706, 127)),
            ("FINE STALKS", 48, 236, "left", (264, 246)),
            ("LUMINOUS THREADS", 48, 356, "left", (303, 316)),
            ("MANGROVE ROOT", 700, 432, "left", (575, 410)),
        ],
    },
}


def render(name, spec, out_path):
    base = Image.open(f"{SRC}/{name}.webp").convert("RGB")
    W, H = base.width * S, base.height * S
    art = base.resize((W, H), Image.LANCZOS)
    size = spec["size"] * S
    track = size * TRACK
    font = ImageFont.truetype(FONT_TTF, int(round(size)))

    # ---- soft edge vignette so ivory type stays legible in the corners ----
    vig = Image.new("L", (W, H), 0)
    d = ImageDraw.Draw(vig)
    pad = int(W * 0.05)
    d.rectangle([pad, pad, W - pad, H - pad], fill=255)
    vig = vig.filter(ImageFilter.GaussianBlur(W * 0.05))
    dark = Image.new("RGB", (W, H), (10, 7, 16))
    art = Image.composite(art, Image.blend(art, dark, 0.24), vig)

    # ---- lay out the label bitmaps ----
    items = []
    for text, x, y, align, anchor in spec["labels"]:
        bitmap = text_plate(text, font, track)
        bx, by = int(x * S), int(y * S)
        left = bx if align == "left" else bx - bitmap.width
        items.append(dict(bitmap=bitmap, left=left, top=by - bitmap.height // 2,
                          anchor=(anchor[0] * S, anchor[1] * S)))

    # ---- soft pool of shade behind each label (never a visible box) ----
    scrim = Image.new("L", (W, H), 0)
    sd = ImageDraw.Draw(scrim)
    for it in items:
        b = it["bitmap"]
        sd.rounded_rectangle(
            [it["left"] - 34 * S, it["top"] - 13 * S,
             it["left"] + b.width + 34 * S, it["top"] + b.height + 13 * S],
            radius=26 * S, fill=255,
        )
    scrim = scrim.filter(ImageFilter.GaussianBlur(24 * S))
    art = Image.composite(Image.blend(art, dark, 0.5), art, scrim)

    layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)

    for it in items:
        b, l, t = it["bitmap"], it["left"], it["top"]
        ax, ay = it["anchor"]
        # leader leaves the nearest edge of the label and stops short of the dot
        if ay < t:
            start = (min(max(ax, l + b.width * 0.18), l + b.width * 0.82), t - 5 * S)
        elif ay > t + b.height:
            start = (min(max(ax, l + b.width * 0.18), l + b.width * 0.82), t + b.height + 5 * S)
        elif ax < l:
            start = (l - 7 * S, min(max(ay, t + b.height * 0.3), t + b.height * 0.7))
        else:
            start = (l + b.width + 7 * S, min(max(ay, t + b.height * 0.3), t + b.height * 0.7))
        vx, vy = ax - start[0], ay - start[1]
        dist = math.hypot(vx, vy) or 1
        end = (ax - vx / dist * 6.5 * S, ay - vy / dist * 6.5 * S)
        d.line([start, end], fill=(12, 8, 20, 130), width=round(3.4 * S))
        d.line([start, end], fill=INK + (170,), width=max(1, round(1.4 * S)))

        r = 3.1 * S
        d.ellipse([ax - r - S, ay - r - S, ax + r + S, ay + r + S], fill=(12, 8, 20, 160))
        d.ellipse([ax - r, ay - r, ax + r, ay + r], fill=INK + (240,))

        shadow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        shadow.paste((6, 4, 12, 210), (l, t + round(1.3 * S)), b)
        shadow = shadow.filter(ImageFilter.GaussianBlur(2.2 * S))
        layer = Image.alpha_composite(layer, shadow)
        d = ImageDraw.Draw(layer)
        layer.alpha_composite(b, (l, t))
        d = ImageDraw.Draw(layer)

    art = Image.alpha_composite(art.convert("RGBA"), layer)
    out = art.convert("RGB").resize((base.width, base.height), Image.LANCZOS)
    out.save(out_path, "WEBP", quality=86, method=6)
    print(f"{name} -> {out_path} {out.size}")


if __name__ == "__main__":
    for name, spec in PLATES.items():
        render(name, spec, f"{OUT}/{name}.webp")
