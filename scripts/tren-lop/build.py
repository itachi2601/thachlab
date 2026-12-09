"""Khung build bản chiếu "trên lớp" dùng chung (skill ban-chieu-tren-lop). Mẫu gốc: content/lesson-samples/l11-dien-the.
CSS/JS chung = scripts/tren-lop/khung.css + khung.js (rút nguyên khối từ bài mẫu; mỗi bài khai cỡ hình .fN trong <style> riêng).
tren-lop.src.html của từng bài có <!--CSS-->, <!--JS-->, <!--FIGn--> (hình thứ n trong theory.html), tuỳ chọn <!--QR-->.
Ra tren-lop.html (cạnh src) + public/dev/tren-lop/<slug>.html và <slug>-ghi-chu.html (noindex).
Dùng trong build_tren_lop.py của bài:  import sys; sys.path.insert(0, ...); from build import dung; dung(__file__)"""
import json, pathlib, re

KHUNG = pathlib.Path(__file__).resolve().parent
ROOT = KHUNG.parents[1]


KHUNG_JSON = ROOT / "content" / "thi-nghiem" / "video-khung"


def dung_ngang(h):
    """<video data-tn="<id>">: nếu JSON khung có video_ngang thì đổi src/poster sang bản 16:9 và gắn class
    "ngang" cho .vg cha (CSS bố trí ngang). Không có JSON/không có video_ngang → giữ bản dọc như cũ.
    Cùng nguồn với trình chiếu trong web (trường video_ngang của content/thi-nghiem/video-khung/<id>.json)."""
    def sua(m):
        vg, tag = m.group(1), m.group(2)
        tn = re.search(r'data-tn="([^"]+)"', tag)
        f = KHUNG_JSON / f"{tn.group(1)}.json" if tn else None
        url = json.loads(f.read_text(encoding="utf8")).get("video_ngang") if f and f.exists() else None
        if not url:
            return m.group(0)
        tag = re.sub(r'\ssrc="[^"]*"', f' src="{url}"', tag)
        tag = re.sub(r'\sposter="[^"]*"', f' poster="{re.sub(r"[.]mp4$", ".webp", url)}"', tag)
        print("video ngang:", tn.group(1))
        return vg.replace('class="vg"', 'class="vg ngang"') + tag
    return re.sub(r'(<div class="vg"[^>]*>\s*)(<video\b[^>]*>)', sua, h)


def khung(h):
    """Thay <!--CSS--> và <!--JS--> bằng khung.css/khung.js. Bài có build_tren_lop.py riêng (hình Tập, FIG đánh số lệch…)
    gọi hàm này ngay sau khi đọc src — xem scripts/tren-lop/chuyen-khung.py."""
    for tag, f in (("CSS", "khung.css"), ("JS", "khung.js")):
        assert h.count(f"<!--{tag}-->") == 1, tag
        h = h.replace(f"<!--{tag}-->", (KHUNG / f).read_text(encoding="utf8"))
    return h


def hinh_web(h, here):
    """<!--HINHn--> = "Hình n" của trang bài trên web: <figure> thứ n trong theory.html (SVG hoặc ảnh <img> /assets/…),
    bỏ figcaption (chú thích web thường lộ đáp án — N4), gắn nhãn nhỏ "Hình n" để học sinh đối chiếu với web.
    Khác <!--FIGn--> (chỉ đếm <svg>, bỏ sót ảnh chụp/OpenStax). Ảnh /assets/… chạy được ở bản public/dev (cùng gốc web)."""
    ns = sorted({int(x) for x in re.findall(r"<!--HINH(\d+)-->", h)})
    if not ns:
        return h
    figs = re.findall(r"<figure\b[^>]*>(.*?)</figure>", (here / "theory.html").read_text(encoding="utf8"), re.S)
    # tìm theo số trong chú thích "Hình n" (không theo thứ tự: bài có thể có <figure> không đánh số đứng trước)
    theo_so = {}
    for f in figs:
        cap = re.search(r"<figcaption>\s*Hình\s*(\d+)", f)
        if cap: theo_so.setdefault(int(cap.group(1)), f)
    for n in ns:
        assert n in theo_so, f"theory.html không có <figure> chú thích Hình {n}"
        media = re.sub(r"<figcaption>.*?</figcaption>", "", theo_so[n], flags=re.S).strip()
        media = re.sub(r'\s(loading|style)="[^"]*"', "", media) if media.startswith("<img") else media
        h = h.replace(f"<!--HINH{n}-->", media + f'<span class="nho hso">Hình {n}</span>')
    return h


def dung(file, qr=None):
    here = pathlib.Path(file).resolve().parent
    slug = here.name
    svgs = re.findall(r"<svg.*?</svg>", (here / "theory.html").read_text(encoding="utf8"), re.S)
    h = khung((here / "tren-lop.src.html").read_text(encoding="utf8"))
    h = hinh_web(h, here)
    for n in sorted({int(x) for x in re.findall(r"<!--FIG(\d+)-->", h)}):
        assert n <= len(svgs), (n, len(svgs))
        h = h.replace(f"<!--FIG{n}-->", svgs[n - 1])
    if "<!--QR-->" in h:
        assert qr, "thiếu file QR"
        h = h.replace("<!--QR-->", (here / qr).read_text(encoding="utf8"))
    h = dung_ngang(h)
    assert "<!--" + "FIG" not in h
    (here / "tren-lop.html").write_text(h, encoding="utf8")
    print("tren-lop.html", len(h))
    pub = ROOT / "public" / "dev" / "tren-lop"
    pub.mkdir(parents=True, exist_ok=True)
    noi = '<meta name="robots" content="noindex">\n'
    for src, dst in ((h, f"{slug}.html"), ((here / "tren-lop-ghi-chu.html").read_text(encoding="utf8"), f"{slug}-ghi-chu.html")):
        assert src.count('<meta charset="utf-8">\n') == 1, dst
        (pub / dst).write_text(src.replace('<meta charset="utf-8">\n', '<meta charset="utf-8">\n' + noi), encoding="utf8")
        print("public/dev/tren-lop/" + dst)
