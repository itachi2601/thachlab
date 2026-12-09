"""Chuyển bản chiếu cũ (CSS/JS chép thẳng trong tren-lop.src.html) sang khung chung scripts/tren-lop/khung.css + khung.js.
Dùng: python3 scripts/tren-lop/chuyen-khung.py <slug> [--ghi]   (không --ghi = chỉ in sẽ đổi gì)
- CSS: bỏ quy tắc đã có y hệt trong khung.css; khối @media trùng đầu với khung chỉ giữ quy tắc con riêng; còn lại (cỡ hình .fN,
  đổi màu hình, #mXX…) giữ trong <style><!--CSS--> … </style>. Quy tắc cùng bộ chọn mà khác giá trị: giữ (ghi đè khung) + cảnh báo.
- JS: chỉ thay khi khối <script> khớp một bản cũ đã biết (BIET); khác → dừng, sửa tay.
  · bản cũ tô đáp án khi mở nút data-mo="m5c…" → gắn data-to cho các nút đó (khung tô theo data-to).
  · bản Lực ma sát (Tiếp mở đáp án trước khi phát clip) → <body data-mo-truoc>; G cũ "hien-gio" thay bằng G của khung.
- build_tren_lop.py: chèn `h = khung(h)` ngay sau dòng đọc src (giữ nguyên phần FIG/TAP/QR riêng của bài).
Sau khi --ghi: chạy build_tren_lop.py của bài rồi so ảnh trước/sau (kế hoạch docs/KE-HOACH-BAN-CHIEU-11-BUOC.md, đợt 0)."""
import hashlib, pathlib, re, sys

KHUNG = pathlib.Path(__file__).resolve().parent
ROOT = KHUNG.parents[1]
# sha1 khối <script> inline (kể cả thẻ) của các bản cũ → kiểu xử lý
BIET = {"a21d29e3fc": "m5c", "f417f7e4ed": "masat", "f527d6a234": "chi-a"}   # 16 bài · Lực ma sát · Năng lượng liên kết


def rules(css):
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    out, depth, start = [], 0, 0
    for j, c in enumerate(css):
        if c == "{":
            depth += 1
        elif c == "}":
            depth -= 1
            if depth == 0:
                out.append(re.sub(r"\s+", " ", css[start:j + 1]).strip())
                start = j + 1
    return out


def dau(r):
    return r.split("{", 1)[0].strip()


def ruot(r):  # quy tắc con của một khối @media
    return rules(r.split("{", 1)[1].rsplit("}", 1)[0])


def chuyen(slug, ghi):
    d = ROOT / "content" / "lesson-samples" / slug
    src = d / "tren-lop.src.html"
    h = src.read_text(encoding="utf8")
    if "<!--CSS-->" in h:
        print(slug, ": đã dùng khung"); return
    canh = []
    # --- CSS
    ms = list(re.finditer(r"<style>(.*?)</style>", h, re.S))
    assert len(ms) == 1, "cần đúng 1 <style>"
    K = rules((KHUNG / "khung.css").read_text(encoding="utf8"))
    Kset, Kdau = set(K), {dau(r): r for r in K}
    giu = []
    for r in rules(ms[0].group(1)):
        if r in Kset:
            continue
        if "hien-gio" in r or r == ".top>span:not(.so):not(.tap){display:none}":
            continue  # G cũ của bài Lực ma sát — khung có body.gv
        sel = dau(r)
        if sel.startswith("@") and sel in Kdau:
            kc = set(ruot(Kdau[sel]))
            con = [x for x in ruot(r) if x not in kc]
            if con:
                giu.append(sel + "{" + " ".join(con) + "}")
            continue
        if sel in Kdau:
            canh.append("giữ quy tắc khác khung: " + r[:120])
        giu.append(r)
    css_moi = "<style><!--CSS-->\n/* riêng bài (chuyen-khung.py tách từ CSS cũ) */\n" + "\n".join(giu) + "\n</style>"
    # --- JS
    js = list(re.finditer(r"<script>\n.*?\n</script>", h, re.S))
    assert len(js) == 1, "cần đúng 1 <script> inline"
    sha = hashlib.sha1(js[0].group(0).encode()).hexdigest()[:10]
    kieu = BIET.get(sha)
    if kieu is None:
        sys.exit(f"{slug}: <script> lạ (sha {sha}) — so với khung.js rồi thêm vào BIET")
    moi = h[:ms[0].start()] + css_moi + h[ms[0].end():js[0].start()] + "<script><!--JS--></script>" + h[js[0].end():]
    if kieu == "m5c":
        n = len(re.findall(r'data-mo="m5c', moi))
        moi = re.sub(r'(<button\b[^>]*data-mo="m5c[^"]*")(?![^>]*data-to)', r"\1 data-to", moi)
        if n:
            canh.append(f"gắn data-to cho {n} nút data-mo=m5c…")
    elif kieu == "masat":
        moi = re.sub(r'(<button\b[^>]*data-mo="m5c[^"]*")(?![^>]*data-to)', r"\1 data-to", moi)
        assert moi.count("<body>") == 1
        moi = moi.replace("<body>", "<body data-mo-truoc>")
        canh.append("<body data-mo-truoc>; G hien-gio → G khung")
    elif kieu == "chi-a":
        r_ = re.findall(r'data-mo="(r[^"]*)"', moi)
        if r_:
            canh.append("bản cũ chỉ tô theo id a…, khung tô cả r…: " + " ".join(r_))
    # --- build_tren_lop.py
    b = d / "build_tren_lop.py"
    bs = b.read_text(encoding="utf8")
    if "from build import" in bs:
        b_moi = None
    else:
        m = re.search(r'^(\s*)h = \((HERE|here) / "tren-lop\.src\.html"\)\.read_text\(encoding="utf8"\)\n', bs, re.M)
        assert m, "không thấy dòng đọc src trong build_tren_lop.py"
        chen = (f'{m.group(1)}import sys; sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[3] / "scripts" / "tren-lop"))\n'
                f"{m.group(1)}from build import khung; h = khung(h)   # <!--CSS--> <!--JS--> = khung chung\n")
        b_moi = bs[:m.end()] + chen + bs[m.end():]
    print(f"{slug}: CSS {len(ms[0].group(1))}→{len(css_moi)} B, giữ {len(giu)} quy tắc riêng; JS kiểu {kieu}")
    for c in canh:
        print("   ⚠", c)
    if ghi:
        src.write_text(moi, encoding="utf8")
        if b_moi:
            b.write_text(b_moi, encoding="utf8")



if __name__ == "__main__":
    ghi = "--ghi" in sys.argv
    for s in [a for a in sys.argv[1:] if not a.startswith("--")]:
        chuyen(s, ghi)
