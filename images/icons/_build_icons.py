#!/usr/bin/env python3
"""重建首页姓名旁的圆角方块矢量图标。

字形来自 Iconify（api.iconify.design），底色/圆角/字形大小统一重排：
按每个字形的**实际笔画边界**（BBOX，用浏览器 SVG getBBox 量得）缩放，
使其笔画高度占画布的 TARGET 比例——比例取自旧 PNG 图标的实际观感。

用法:  env -u PYTHONPATH python3.10 _build_icons.py
依赖:  仅标准库 + 联网访问 api.iconify.design
"""
import os, re, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))

# 文件, Iconify id, 底色, 无障碍名, 目标笔画高度占比(0-1), 字形笔画边界(x,y,w,h)
# 注：email.svg / cv.svg 逐个按旧 PNG 像素坐标手工重画，见 _build_email_cv.py
SPEC = [
    ("researchgate.svg",   "academicons:researchgate",   "#00A3A3", "ResearchGate",   0.69, (14.56, 64, 354.88, 384)),
    ("google-scholar.svg", "academicons:google-scholar", "#4285F4", "Google Scholar", 0.69, (20.48, 64, 343.05, 384)),
    ("publons.svg",        "academicons:publons",        "#2E4756", "Publons",        0.56, (30.25, 64, 259.5, 384)),
    ("github.svg",         "tabler:brand-github-filled", "#24292F", "GitHub",         0.81, (2.03, 2.07, 18.97, 19.93)),
    ("dblp.svg",           "academicons:dblp",             "#006CBA", "DBLP",           0.72, (23.99, 40, 336.03, 432)),
    ("linkedin.svg",       "fa6-brands:linkedin-in",     "#0A66C2", "LinkedIn",       0.69, (0, 0.01, 448, 447.99)),
]

TILE = 448.0   # 画布边长
RX = 56.0      # 圆角半径
MAXW = 0.92    # 字形最大宽度占比


def fetch(icon_id):
    url = "https://api.iconify.design/%s.svg?height=512" % icon_id.replace(":", "/")
    req = urllib.request.Request(url, headers={"User-Agent": "curl/8"})
    return urllib.request.urlopen(req, timeout=30).read().decode()


def build(icon_id, color, title, target_h, bbox):
    s = fetch(icon_id)
    ds = re.findall(r'<path[^>]*\sd="([^"]+)"', s)
    x, y, w, h = bbox
    sc = target_h * TILE / h
    if w * sc > MAXW * TILE:
        sc = MAXW * TILE / w
    tx = (TILE - w * sc) / 2 - x * sc
    ty = (TILE - h * sc) / 2 - y * sc
    paths = "".join('<path d="%s"/>' % d for d in ds)
    return (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 448" role="img" aria-label="{ti}">'
        '<title>{ti}</title>'
        '<defs><mask id="knockout">'
        '<rect width="448" height="448" rx="{rx}" fill="#fff"/>'
        '<g fill="#000" transform="translate({tx:.2f},{ty:.2f}) scale({sc:.4f})">{p}</g>'
        '</mask></defs>'
        '<rect width="448" height="448" rx="{rx}" fill="{c}" mask="url(#knockout)"/>'
        '</svg>\n'
    ).format(rx=int(RX), tx=tx, ty=ty, sc=sc, p=paths, c=color, ti=title)


if __name__ == "__main__":
    for fn, icon_id, color, title, target_h, bbox in SPEC:
        open(os.path.join(HERE, fn), "w").write(build(icon_id, color, title, target_h, bbox))
        print("wrote", fn)
