# icons/ — 首页姓名旁的矢量图标

替换 `images/email.png` / cv.png / rGate.png / gScholar.png / publon.png / github.png / linkedin.png / dblp.png（32×32 位图）。

当前 index 首页用到：email、cv、dblp、google-scholar、github、linkedin（英文页仍用 researchgate、publons）。

## 规格
- **email.svg / cv.svg**：按旧 email.png、cv.png 的 32×32 像素坐标 1:1 重画（`viewBox 0 0 32 32`），
  内容与旧图一致——email 是白信封 + 黑色 @ + 下半部黄色 V 形；cv 是右上折角文档 + 黑色 CV + 两条横线。无圆角方块底。
- 其余 6 个：`viewBox 0 0 448 448` 圆角方块 r=56，字形镂空（mask），品牌色底，白字；
  字形大小按旧 PNG 实际笔画高度定（`_build_icons.py` 的 target_h / BBOX）：
  researchgate .69 · google-scholar .69 · publons .56 · github .81 · dblp .72 · linkedin .69。
- 页面以 20×20 使用。

## 来源（Iconify API 聚合）
| 文件 | 字形来源 | 许可 |
|---|---|---|
| email.svg | 按旧 PNG 像素坐标重画，@ 取 DejaVu Sans Bold 字形轮廓（`_build_email_cv.py`） | 自绘 |
| cv.svg | 按旧 PNG 像素坐标重画，CV 取 DejaVu Sans Mono Bold 字形轮廓（`_build_email_cv.py`） | 自绘 |
| researchgate.svg | Academicons `academicons:researchgate` | SIL OFL 1.1 |
| google-scholar.svg | Academicons `academicons:google-scholar` | SIL OFL 1.1 |
| publons.svg | Academicons `academicons:publons` | SIL OFL 1.1 |
| github.svg | Tabler Icons `tabler:brand-github-filled`（无圆盘猫剪影） | MIT |
| dblp.svg | Academicons `academicons:dblp` | SIL OFL 1.1 |
| linkedin.svg | Font Awesome Brands `fa6-brands:linkedin-in` | CC BY 4.0（图标） |

## 配色
email #B8394D（站点主色）· cv #5B6770 · researchgate #00A3A3 · google-scholar #4285F4 ·
publons #2E4756 · github #24292F · dblp #006CBA（取自旧图蓝色）· linkedin #0A66C2

## 重新生成
- `env -u PYTHONPATH python3.10 _build_icons.py` —— 6 个圆角方块图标（联网取 Iconify 字形）。
- `env -u PYTHONPATH python3.10 _build_email_cv.py` —— email.svg / cv.svg（需 fontTools 和 DejaVu 字体）。
两者重跑后与仓库内文件逐字节一致。改大小/颜色：调 `SPEC` 的 target_h/底色，email/cv 改 `_build_email_cv.py` 里的坐标常量与字号参数。
