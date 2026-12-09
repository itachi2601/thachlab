"""Bản THỬ "đường trên lớp" (chiếu máy chiếu): tren-lop.src.html + <!--HINHn--> = "Hình n" của trang web (Hình 1 heli-4,
Hình 2 độ hụt khối, Hình 3 ảnh OpenStax đường cong E_lkr) lấy từ theory.html -> tren-lop.html. Chạy sau build_figs.py. Không đăng DB."""
import pathlib, re
HERE = pathlib.Path(__file__).resolve().parent
h = (HERE / "tren-lop.src.html").read_text(encoding="utf8")
import sys; sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[3] / "scripts" / "tren-lop"))
from build import khung; h = khung(h)   # <!--CSS--> <!--JS--> = khung chung
# <!--HINHn--> theo số "Hình n" trong figcaption/chú thích: theory.html xếp figure lệch số (Hình 2 đặt sau Hình 4, Hình 3 ghi
# chú thích ở tl-fns ngoài figure) nên build.hinh_web (đếm figure thứ n) không dùng được. Hình 4 không chiếu: nhãn chồng
# nhau khi phóng; màn 5d dùng hình soSanhNL của hinh-ch4.mjs.
th = (HERE / "theory.html").read_text(encoding="utf8")
figs = {}
for f in re.findall(r"<figure\b[^>]*>(.*?)</figure>", th, re.S):
    c = re.search(r"<figcaption>\s*Hình\s*(\d+)", f)
    if c:
        figs[int(c.group(1))] = f
    elif "hinh-nang-luong-lk-rieng-theo-so-khoi" in f:   # Hình 3: chú thích nằm ở <li id="tl-fn-h3"> ngay sau figure
        figs[3] = f
assert re.search(r'id="tl-fn-h3">Hình 3\.', th)
for n in (1, 2, 3):
    assert h.count(f"<!--HINH{n}-->") == 1, n
    s = re.sub(r"<figcaption>.*?</figcaption>", "", figs[n], flags=re.S).strip()
    s = re.sub(r'\s(loading|style)="[^"]*"', "", s) if s.startswith("<img") else s
    if n == 2:   # màn 4a: che "toả 28,30 MeV" + dòng tính tới khi lớp trả lời "đi đâu?" (góp ý lớp ảo)
        s, k = re.subn(r'<text (?=[^>]*>(?:toả|28,30 MeV|0,030377 u × 931,5 MeV/u = 28,30 MeV)</text>)', '<text class="an-o" data-o="a4a" ', s)
        assert k == 3, k
    h = h.replace(f"<!--HINH{n}-->", s + f'<span class="nho hso">Hình {n}</span>')
assert not re.search(r"<!--(HINH|FIG)\d", h)
qr = (HERE / "tren-lop-qr.svg").read_text(encoding="utf8")   # sinh bằng build_qr.mts (đề 1192, mục 147)
assert h.count("<!--QR-->") == 1
h = h.replace("<!--QR-->", qr)
(HERE / "tren-lop.html").write_text(h, encoding="utf8")
print("tren-lop.html", len(h))
# Bản lên web (tĩnh, không index): /dev/tren-lop/l12-nang-luong-lien-ket.html + ghi chú dạy. Trang mục lục: app/dev/tren-lop/page.tsx
PUB = HERE.parents[2] / "public" / "dev" / "tren-lop"
PUB.mkdir(parents=True, exist_ok=True)
NOI = '<meta name="robots" content="noindex">\n'
for src, dst in ((h, "l12-nang-luong-lien-ket.html"), ((HERE / "tren-lop-ghi-chu.html").read_text(encoding="utf8"), "l12-nang-luong-lien-ket-ghi-chu.html")):
    assert src.count("<meta charset=\"utf-8\">\n") == 1, dst
    (PUB / dst).write_text(src.replace("<meta charset=\"utf-8\">\n", "<meta charset=\"utf-8\">\n" + NOI), encoding="utf8")
    print("public/dev/tren-lop/" + dst)
