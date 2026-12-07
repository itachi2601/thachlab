"""Bản THỬ "đường trên lớp" (chiếu tivi): tren-lop.src.html + Hình 1 (nhà máy, OpenStax), Hình 2 (phân hạch 4 bước, OpenStax), Hình 3 (hệ số k)
và Hình 4 (nhiệt hạch, Mặt trời) lấy từ theory.html -> tren-lop.html. Hình nhà máy (m4a, nhãn Việt), phân hạch (m6c), phản ứng D + T chép sẵn trong src từ scripts/ruot-tap/hinh-ch4.mjs. Không đăng DB."""
import pathlib, re
HERE = pathlib.Path(__file__).resolve().parent
h = (HERE / "tren-lop.src.html").read_text(encoding="utf8")
import sys; sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[3] / "scripts" / "tren-lop"))
from build import khung; h = khung(h)   # <!--CSS--> <!--JS--> = khung chung
figs = {}   # <!--HINHn--> ← figure có chú thích "Hình n" trong theory.html (Hình 1 chỉ ở m1; m4a, m6c giữ hình tự vẽ nhãn Việt vì nhãn tiếng Anh của Hình 1 quá nhỏ ở nửa màn)
for f in re.findall(r"<figure\b[^>]*>(.*?)</figure>", (HERE / "theory.html").read_text(encoding="utf8"), re.S):
    c = re.search(r"<figcaption>\s*Hình\s*(\d+)", f)
    if c:
        figs[int(c.group(1))] = f
for n, so in ((1, 1), (2, 1), (3, 1), (4, 1)):
    assert h.count(f"<!--HINH{n}-->") == so, n
    media = re.sub(r"<figcaption>.*?</figcaption>", "", figs[n], flags=re.S).strip()
    media = re.sub(r'\s(loading|style)="[^"]*"', "", media) if media.startswith("<img") else media
    h = h.replace(f"<!--HINH{n}-->", media + f'<span class="nho hso">Hình {n}</span>')
assert not re.search(r"<!--(HINH|FIG)\d", h)
qr = (HERE / "tren-lop-qr.svg").read_text(encoding="utf8")   # sinh bằng build_qr.mts (đề 1193, mục 181)
assert h.count("<!--QR-->") == 1
h = h.replace("<!--QR-->", qr)
(HERE / "tren-lop.html").write_text(h, encoding="utf8")
print("tren-lop.html", len(h))
# Bản lên web (tĩnh, không index): /dev/tren-lop/l12-phan-hach-nhiet-hach.html + ghi chú dạy. Trang mục lục: app/dev/tren-lop/page.tsx
SLUG = "l12-phan-hach-nhiet-hach"
PUB = HERE.parents[2] / "public" / "dev" / "tren-lop"
PUB.mkdir(parents=True, exist_ok=True)
NOI = '<meta name="robots" content="noindex">\n'
for src, dst in ((h, SLUG + ".html"), ((HERE / "tren-lop-ghi-chu.html").read_text(encoding="utf8"), SLUG + "-ghi-chu.html")):
    assert src.count("<meta charset=\"utf-8\">\n") == 1, dst
    (PUB / dst).write_text(src.replace("<meta charset=\"utf-8\">\n", "<meta charset=\"utf-8\">\n" + NOI), encoding="utf8")
    print("public/dev/tren-lop/" + dst)
