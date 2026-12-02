#!/usr/bin/env python3
"""Cut chroma-key green backgrounds out of generated anime unit art.

Usage: python3 tools/cut-green.py assets/anime/units/trike.png [...]
Writes <name>-sprite.png next to the source, cropped to content.
"""
import sys
from pathlib import Path
from PIL import Image

TARGET_WIDTH = 560


def key_out(src: Path) -> Path:
    img = Image.open(src).convert('RGBA')
    px = img.load()
    w, h = img.size
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            # Green screen: green clearly dominates both other channels.
            if g > 70 and g > r * 1.32 and g > b * 1.32:
                px[x, y] = (r, g, b, 0)
            elif g > 60 and g > r * 1.12 and g > b * 1.12:
                # Despill the fringe so outlines stay dark instead of neon.
                g2 = int(max(r, b) * 1.02)
                px[x, y] = (r, min(g, g2), b, a)
    bbox = img.getbbox()
    if bbox:
        img = img.crop(bbox)
    if img.width > TARGET_WIDTH:
        ratio = TARGET_WIDTH / img.width
        img = img.resize((TARGET_WIDTH, max(1, round(img.height * ratio))), Image.LANCZOS)
    out = src.with_name(src.stem + '-sprite.png')
    img.save(out, optimize=True)
    return out


if __name__ == '__main__':
    for arg in sys.argv[1:]:
        path = Path(arg)
        result = key_out(path)
        print(f'{path} -> {result} {result.stat().st_size // 1024} KB')
