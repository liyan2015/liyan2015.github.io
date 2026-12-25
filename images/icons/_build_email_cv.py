#!/usr/bin/env python3
"""按旧 email.png / cv.png 的像素坐标重画成矢量图（32x32 画布）。

坐标来自 32x32 原图逐像素分析：
  email:  上边 x3..22；右上折角 (22,0)-(28,7)；右侧 x=28 到 y11 后斜到 (31,13)；
          左侧 x=3 到 y11 后斜到 (0,13)；底边 y=31；V 形折线 (0,13)->(16,21)->(31,13)；
          下方两条斜线 (16,21)->(1,30.6)/(31,30.6)；折线以下填黄 #FFD350。
  cv:     外框 0..32，右上切角 (24.6,0)->(32,7.4)；折角三角 (23.6,1.4)-(23.6,7.6)-(30.6,7.6)；
          'CV' 取 DejaVu Sans Mono Bold 字形路径；两条横线 y=19..21 / 24..26，x=4..27.5。

用法:  env -u PYTHONPATH python3.10 _build_email_cv.py
依赖:  fontTools（pip install fonttools）+ 系统 DejaVu 字体
"""
import os

from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.transformPen import TransformPen

HERE = os.path.dirname(os.path.abspath(__file__))
FB = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
FM = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf"

EMAIL_OUTER = "M3.5 0.9H21.6L28.3 7.1V11.2L31.1 13.4V30.9H0V13.4L3.1 11.2Z"


def glyph_text(font_path, text):
    f = TTFont(font_path)
    gs = f.getGlyphSet()
    cmap = f.getBestCmap()
    parts = []
    x = 0
    minx = miny = 1e9
    maxx = maxy = -1e9
    for ch in text:
        g = gs[cmap[ord(ch)]]
        bp = BoundsPen(gs)
        g.draw(bp)
        b = bp.bounds
        minx = min(minx, b[0] + x)
        maxx = max(maxx, b[2] + x)
        miny = min(miny, b[1])
        maxy = max(maxy, b[3])
        pen = SVGPathPen(gs)
        g.draw(TransformPen(pen, (1, 0, 0, 1, x, 0)))
        parts.append(pen.getCommands())
        x += g.width
    return "".join(parts), (minx, miny, maxx, maxy)


def fit(font_path, text, x0, y0, w, h):
    d, (minx, miny, maxx, maxy) = glyph_text(font_path, text)
    gw, gh = maxx - minx, maxy - miny
    s = min(w / gw, h / gh)
    tx = x0 + (w - gw * s) / 2 - minx * s
    ty = y0 + (h - gh * s) / 2 + maxy * s
    return d, s, tx, ty


def build_email():
    d, s, tx, ty = fit(FB, "@", 10.0, 5.0, 11.4, 11.0)
    return (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" role="img" aria-label="Email">\n'
        "<title>Email</title>\n"
        '<defs><clipPath id="env"><path d="{outer}"/></clipPath></defs>\n'
        '<path d="{outer}" fill="#fff"/>\n'
        '<g clip-path="url(#env)">\n'
        '<path d="M0 13.4L16 21.2L32 13.4V32H0Z" fill="#FFD350"/>\n'
        '<path d="M0.5 13.6L16 21.2L31.5 13.6" fill="none" stroke="#000" stroke-width="1.7"/>\n'
        '<path d="M16 21.2L1.2 30.7M16 21.2L30.8 30.7" fill="none" stroke="#000" stroke-width="1.7"/>\n'
        "</g>\n"
        '<path d="{outer}" fill="none" stroke="#000" stroke-width="1.75" stroke-linejoin="miter"/>\n'
        '<path d="M21.9 0.9V7.1H28.4" fill="#fff" stroke="#000" stroke-width="1.75" stroke-linejoin="miter"/>\n'
        '<g transform="matrix({s:.6f} 0 0 {n:.6f} {tx:.3f} {ty:.3f})"><path d="{d}" fill="#000"/></g>\n'
        "</svg>\n"
    ).format(outer=EMAIL_OUTER, s=s, n=-s, tx=tx, ty=ty, d=d)


def build_cv():
    d, s, tx, ty = fit(FM, "CV", 5.0, 5.0, 16.6, 10.4)
    return (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" role="img" aria-label="CV">\n'
        "<title>CV</title>\n"
        '<path d="M0 0H24.6L32 7.4V32H0Z" fill="#000"/>\n'
        '<path d="M2 2H22.7L30 9.3V30H2Z" fill="#fff"/>\n'
        '<path d="M23.6 1.4V7.6H30.6Z" fill="#fff" stroke="#000" stroke-width="1.6" stroke-linejoin="miter"/>\n'
        '<g transform="matrix({s:.6f} 0 0 {n:.6f} {tx:.3f} {ty:.3f})"><path d="{d}" fill="#000"/></g>\n'
        '<rect x="4" y="19" width="23.5" height="2" fill="#000"/>\n'
        '<rect x="4" y="24" width="23.5" height="2" fill="#000"/>\n'
        "</svg>\n"
    ).format(s=s, n=-s, tx=tx, ty=ty, d=d)


if __name__ == "__main__":
    open(os.path.join(HERE, "email.svg"), "w").write(build_email())
    print("wrote email.svg")
    open(os.path.join(HERE, "cv.svg"), "w").write(build_cv())
    print("wrote cv.svg")
