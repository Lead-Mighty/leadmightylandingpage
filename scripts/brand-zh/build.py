#!/usr/bin/env python3
"""The Traditional Chinese logo: the Rising Bars mark with 領先 beside it.

    python3 scripts/brand-zh/build.py path/to/NotoSansHK-Bold.otf

Writes public/brand/lead-mighty-zh.svg and lead-mighty-zh-white.svg. Needs
fontTools (pip install fonttools). The font is Noto Sans HK Bold (SIL Open
Font License, so its outlines may be used in a logo), from
https://github.com/notofonts/noto-cjk/raw/main/Sans/SubsetOTF/HK/NotoSansHK-Bold.otf

The English lockup (lead-mighty.svg) is the source of the geometry: the mark
is copied from it unchanged, the characters stand on the same baseline, start
the same distance after the mark, and share its height box (viewBox height
132), so `h-[30px]` draws both logos at the same scale.
"""
import re
import sys
from pathlib import Path

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parents[2]
BRAND = ROOT / "public/brand"
NAME = "領先"

BASELINE = 146.0   # where the bars and the English letters stand
TEXT_X = 270.86    # where the English wordmark's first letter starts
INK_HEIGHT = 92.0  # Han characters fill their square: a little under the mark's 98
TRACKING = 0.02    # of the character size, between the two characters

def main(font_path: str) -> None:
    font = TTFont(font_path)
    glyphs = font.getGlyphSet()
    cmap = font.getBestCmap()
    names = [cmap[ord(c)] for c in NAME]
    upm = font["head"].unitsPerEm

    # The ink of both characters together, in font units.
    lo, hi = float("inf"), float("-inf")
    for n in names:
        bp = BoundsPen(glyphs)
        glyphs[n].draw(bp)
        x0, y0, x1, y1 = bp.bounds
        lo, hi = min(lo, y0), max(hi, y1)
    scale = INK_HEIGHT / (hi - lo)

    paths, x = [], None
    for i, n in enumerate(names):
        bp = BoundsPen(glyphs)
        glyphs[n].draw(bp)
        left = bp.bounds[0]
        if x is None:
            x = TEXT_X - left * scale  # the first character's ink starts at TEXT_X
        pen = SVGPathPen(glyphs, ntos=lambda v: f"{v:.2f}".rstrip("0").rstrip("."))
        # Font units are y-up from the baseline; the ink's bottom lands on BASELINE.
        glyphs[n].draw(TransformPen(pen, (scale, 0, 0, -scale, x, BASELINE + lo * scale)))
        paths.append(pen.getCommands())
        right_ink = x + bp.bounds[2] * scale
        x += (glyphs[n].width + TRACKING * upm) * scale
    end = right_ink + 2

    english = (BRAND / "lead-mighty.svg").read_text()
    mark = re.search(r"(<g transform=.*?</g></g>)", english, re.S).group(1)
    width = end - 110

    for suffix, colour in (("", "#1E56E8"), ("-white", "#FFFFFF")):
        m = mark.replace("#1E56E8", colour)
        svg = (
            f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="110 44 {width:.2f} 132" '
            f'width="{width:.0f}" height="132" role="img" aria-labelledby="t"><title id="t">{NAME}</title>\n'
            f"{m}\n" + "".join(f'<path fill="{colour}" d="{d}"/>\n' for d in paths) + "</svg>\n"
        )
        (BRAND / f"lead-mighty-zh{suffix}.svg").write_text(svg)
        print(f"public/brand/lead-mighty-zh{suffix}.svg  {width:.0f}x132")

if __name__ == "__main__":
    main(sys.argv[1])
