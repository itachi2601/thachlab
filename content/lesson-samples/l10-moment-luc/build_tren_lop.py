"""Bản THỬ "đường trên lớp" (chiếu tivi): tren-lop.src.html + hình của trang bài web -> tren-lop.html.
<!--HINHn--> = "Hình n" trên web (build.hinh_web): Hình 1 búa nhổ đinh, Hình 2 (ảnh OpenStax lực xiên) KHÔNG dùng:
nhãn r sin θ lộ đáp án màn 2d, đặt vào đáp án thì tràn/ép hình → màn 2d giữ hình lực xiên chép từ scripts/ruot-tap/hinh-l10-bai21.mjs (khớp Tập), Hình 3 thước có trục,
Hình 4 vô lăng. Hình 5 (thanh + túi gạo, mũi tên tỉ lệ lực lộ đáp án) vẽ lại inline ở m5b. Chạy sau build_figs.py. Không đăng DB."""
import pathlib, re
HERE = pathlib.Path(__file__).resolve().parent
svgs = re.findall(r"<svg.*?</svg>", (HERE / "theory.html").read_text(encoding="utf8"), re.S)
assert len(svgs) == 4, len(svgs)
h = (HERE / "tren-lop.src.html").read_text(encoding="utf8")
import sys; sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[3] / "scripts" / "tren-lop"))
from build import khung; h = khung(h)   # <!--CSS--> <!--JS--> = khung chung
# cắt lề trắng (đo getBBox khi đã phóng chữ) để hình to ra trong cột 34–44% màn
CAT = {1: ('viewBox="0 0 440 222"', 'viewBox="4 24 432 196"'), 2: ('viewBox="0 0 440 270"', 'viewBox="10 0 422 270"'),
       3: ('viewBox="0 0 440 290"', 'viewBox="80 -6 280 280"'), 4: ('viewBox="0 0 440 270"', 'viewBox="22 6 396 262"')}
# Hình 4 (thanh + túi gạo) đã vẽ lại inline trong src (m5b: thứ tự A–O–G–B, OA, OG) nên không còn <!--FIG4-->
# Hình 2: thay nhãn "quay ngược/thuận kim" bằng mũi tên cong ↺ ↻ (góp ý lớp ảo lượt 2, mục 11)
ARROW = 'font-family="Segoe UI Symbol,Apple Symbols,sans-serif"'
LAB2 = (('>quay ngược kim<', f'><tspan style="font-size:40px" {ARROW}>↺</tspan> ngược kim<'), ('>quay thuận kim<', f'>thuận kim <tspan style="font-size:40px" {ARROW}>↻</tspan><'))
from build import hinh_web
h = hinh_web(h, HERE)
for n, hinh in ((1, 1), (2, 3), (3, 4)):   # svg thứ n trong theory.html = Hình `hinh` trên web
    assert h.count(svgs[n - 1]) == 1, n
    cu, moi = CAT[n]
    assert svgs[n - 1].count(cu) == 1, n
    sv = svgs[n - 1].replace(cu, moi)
    if n == 2:
        for x, y in LAB2:
            assert sv.count(x) == 1, x
            sv = sv.replace(x, y)
    h = h.replace(svgs[n - 1], sv)
assert "<!--FIG" not in h and not re.search(r"<!--HINH\d", h)
qr = (HERE / "tren-lop-qr.svg").read_text(encoding="utf8")   # sinh bằng build_qr.mts (đề 1242, mục 129)
assert h.count("<!--QR-->") == 1
h = h.replace("<!--QR-->", qr)
(HERE / "tren-lop.html").write_text(h, encoding="utf8")
print("tren-lop.html", len(h))
# Bản lên web (tĩnh, không index): /dev/tren-lop/l10-moment-luc.html + ghi chú dạy. Trang mục lục: app/dev/tren-lop/page.tsx
PUB = HERE.parents[2] / "public" / "dev" / "tren-lop"
PUB.mkdir(parents=True, exist_ok=True)
NOI = '<meta name="robots" content="noindex">\n'
for src, dst in ((h, "l10-moment-luc.html"), ((HERE / "tren-lop-ghi-chu.html").read_text(encoding="utf8"), "l10-moment-luc-ghi-chu.html")):
    assert src.count("<meta charset=\"utf-8\">\n") == 1, dst
    (PUB / dst).write_text(src.replace("<meta charset=\"utf-8\">\n", "<meta charset=\"utf-8\">\n" + NOI), encoding="utf8")
    print("public/dev/tren-lop/" + dst)
