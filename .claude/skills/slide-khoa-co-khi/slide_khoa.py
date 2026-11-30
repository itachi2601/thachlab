"""Dựng slide Khoa Cơ khí (Cao Thắng) từ kịch bản JSON, theo khuôn mau/khoa-co-khi-mau.pptx.
Mỗi slide một ý; ảnh tối đa 2 tấm/slide. Xem SKILL.md để biết các loại slide."""
import io, json, os, sys, glob
from pptx import Presentation
from pptx.util import Pt, Emu
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
NAVY, BLUE, GRAY, PALE, RED, WHITE = "0E3558", "3B86CB", "4A5560", "EAF2FB", "A31F24", "FFFFFF"
X0, W, Y0, BOT, G = 548640, 11064240, 1051560, 6150000, 182880
FONT = "Calibri"

def rgb(h): return RGBColor.from_string(h)

def text(sl, x, y, w, h, parts, align=PP_ALIGN.LEFT, anchor=MSO_ANCHOR.TOP):
    """parts: [(chuỗi, cỡ, đậm, màu)] — mỗi phần một đoạn."""
    tb = sl.shapes.add_textbox(Emu(x), Emu(y), Emu(w), Emu(h)); tf = tb.text_frame
    tf.word_wrap = True; tf.vertical_anchor = anchor
    for i, (s, size, bold, color) in enumerate(parts):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.alignment = align; p.space_after = Pt(4)
        r = p.add_run(); r.text = s; f = r.font
        f.size = Pt(size); f.bold = bold; f.name = FONT; f.color.rgb = rgb(color)
    return tb

def box(sl, x, y, w, h, fill=PALE, shape=MSO_SHAPE.ROUNDED_RECTANGLE):
    s = sl.shapes.add_shape(shape, Emu(x), Emu(y), Emu(w), Emu(h))
    s.fill.solid(); s.fill.fore_color.rgb = rgb(fill); s.line.fill.background(); s.shadow.inherit = False
    if shape == MSO_SHAPE.ROUNDED_RECTANGLE: s.adjustments[0] = 0.08
    return s

def new(prs, title):
    lay = next(l for l in prs.slide_layouts if l.name == "Title Only")
    sl = prs.slides.add_slide(lay); t = sl.shapes.title; t.text_frame.text = title
    p = t.text_frame.paragraphs[0]; p.alignment = PP_ALIGN.CENTER
    r = p.runs[0]; r.font.bold = True; r.font.size = Pt(32 if len(title) < 38 else 28)
    return sl

def nguon(sl, s):
    if s: text(sl, X0, BOT - 300000, W, 300000, [(s, 12, False, GRAY)])

def so_tron(sl, x, y, n, d=420000):
    c = box(sl, x, y, d, d, BLUE, MSO_SHAPE.OVAL); tf = c.text_frame
    tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = 0
    p = tf.paragraphs[0]; p.alignment = PP_ALIGN.CENTER; r = p.add_run(); r.text = str(n)
    r.font.size = Pt(18); r.font.bold = True; r.font.name = FONT; r.font.color.rgb = rgb(WHITE)

def muc_danh_so(sl, items, x, y, w, h):
    """Danh sách thẻ đánh số: [{dau, phu}] hoặc chuỗi."""
    n = len(items); rh = min((h - G * (n - 1)) // n, 1100000)
    for i, it in enumerate(items):
        it = {"dau": it} if isinstance(it, str) else it
        yy = y + i * (rh + G); box(sl, x, yy, w, rh)
        so_tron(sl, x + 150000, yy + (rh - 420000) // 2, i + 1)
        parts = [(it["dau"], 20, True, NAVY)] + ([(it["phu"], 16, False, GRAY)] if it.get("phu") else [])
        text(sl, x + 700000, yy, w - 800000, rh, parts, anchor=MSO_ANCHOR.MIDDLE)

def s_bia(prs, d):
    sl = new(prs, d.get("nhan", "KHOA CƠ KHÍ"))
    text(sl, X0, 1500000, W, 2400000, [(l, 54, True, NAVY) for l in d["tieu_de"].split("\n")], anchor=MSO_ANCHOR.MIDDLE)
    if d.get("phu"): text(sl, X0, 3950000, W, 600000, [(d["phu"], 24, False, GRAY)])
    for i, it in enumerate(d.get("o", [])[:3]):
        x = X0 + i * (3200000 + G); box(sl, x, 4700000, 3200000, 1300000)
        text(sl, x, 4700000, 3200000, 1300000, [(it["so"], 34, True, RED), (it["nhan"], 16, False, GRAY)], PP_ALIGN.CENTER, MSO_ANCHOR.MIDDLE)

def s_so(prs, d):
    sl = new(prs, d["tieu_de"]); o = d["o"]; cols = 3 if len(o) > 2 else len(o); rows = (len(o) + cols - 1) // cols
    cw = (W - G * (cols - 1)) // cols; bot = BOT - (350000 if d.get("nguon") else 0)
    ch = min((bot - Y0 - G * (rows - 1)) // rows, 2300000)
    for i, it in enumerate(o):
        x = X0 + (i % cols) * (cw + G); y = Y0 + (i // cols) * (ch + G); box(sl, x, y, cw, ch)
        text(sl, x, y + 40000, cw, int(ch * .45), [(it["so"], 54, True, BLUE)], PP_ALIGN.CENTER, MSO_ANCHOR.MIDDLE)
        parts = [(it["nhan"], 22, True, NAVY)] + ([(it["ghi"], 16, False, GRAY)] if it.get("ghi") else [])
        text(sl, x, y + int(ch * .47), cw, int(ch * .5), parts, PP_ALIGN.CENTER)
    nguon(sl, d.get("nguon"))

def s_the(prs, d):
    sl = new(prs, d["tieu_de"]); m = d["muc"]; bot = BOT - (350000 if d.get("nguon") else 0)
    y = Y0
    if d.get("dan"): text(sl, X0, y, W, 420000, [(d["dan"], 20, True, NAVY)]); y += 460000
    if len(m) > 4:
        k = (len(m) + 1) // 2; hw = (W - G) // 2
        muc_danh_so(sl, m[:k], X0, y, hw, bot - y)
        n = len(m[:k]); rh = min((bot - y - G * (n - 1)) // n, 1100000)
        for i, it in enumerate(m[k:]):
            it = {"dau": it} if isinstance(it, str) else it
            yy = y + i * (rh + G); box(sl, X0 + hw + G, yy, hw, rh); so_tron(sl, X0 + hw + G + 150000, yy + (rh - 420000) // 2, k + i + 1)
            parts = [(it["dau"], 20, True, NAVY)] + ([(it["phu"], 16, False, GRAY)] if it.get("phu") else [])
            text(sl, X0 + hw + G + 700000, yy, hw - 800000, rh, parts, anchor=MSO_ANCHOR.MIDDLE)
    else:
        muc_danh_so(sl, m, X0, y, W, bot - y)
    nguon(sl, d.get("nguon"))

def s_bang(prs, d):
    sl = new(prs, d["tieu_de"]); cot, dong = d["cot"], d["dong"]
    bot = BOT - (400000 if d.get("ghi") else 0); h = min(bot - Y0, 560000 * (len(dong) + 1) + 400000 * len(dong))
    tb = sl.shapes.add_table(len(dong) + 1, len(cot), Emu(X0), Emu(Y0), Emu(W), Emu(h)).table
    rong = d.get("rong")
    if rong:
        for i, r in enumerate(rong): tb.columns[i].width = Emu(int(W * r / sum(rong)))
    for r in range(len(dong) + 1):
        for c in range(len(cot)):
            cell = tb.cell(r, c); cell.fill.solid(); cell.vertical_anchor = MSO_ANCHOR.MIDDLE
            cell.fill.fore_color.rgb = rgb(NAVY if r == 0 else (PALE if r % 2 else WHITE))
            cell.text = str(cot[c] if r == 0 else dong[r - 1][c])
            for p in cell.text_frame.paragraphs:
                for run in p.runs:
                    run.font.name = FONT; run.font.size = Pt(18); run.font.bold = (r == 0 or c == 0)
                    run.font.color.rgb = rgb(WHITE if r == 0 else (NAVY if c == 0 else GRAY))
    if d.get("ghi"): text(sl, X0, BOT - 380000, W, 380000, [(d["ghi"], 14, False, GRAY)])

def anh_nen(tep):
    im = Image.open(tep).convert("RGB"); im.thumbnail((1600, 1600)); b = io.BytesIO(); im.save(b, "JPEG", quality=82); b.seek(0)
    return b, im.width / im.height

def dat_anh(sl, tep, chu, x, y, w, h, cap=520000):
    b, ar = anh_nen(tep); ph = h - cap; pw = int(ph * ar)
    if pw > w: pw = w; ph = int(w / ar)
    yy = y + (h - cap - ph) // 2
    sl.shapes.add_picture(b, Emu(x + (w - pw) // 2), Emu(yy), Emu(pw), Emu(ph))
    if chu: text(sl, x, yy + ph + 20000, w, cap, [(chu, 16, False, GRAY)], PP_ALIGN.CENTER)

def s_anh(prs, d, goc):
    a = d["anh"]
    if len(a) > 2: sys.exit(f'Slide "{d["tieu_de"]}": tối đa 2 ảnh mỗi slide — tách thành nhiều slide.')
    sl = new(prs, d["tieu_de"]); cw = (W - G * (len(a) - 1)) // len(a)
    for i, it in enumerate(a):
        dat_anh(sl, os.path.join(goc, it["tep"]), it.get("chu"), X0 + i * (cw + G), Y0, cw, BOT - Y0)

def s_qr(prs, d):
    import segno
    sl = new(prs, d["tieu_de"]); lw = 6600000
    if d.get("cau"): muc_danh_so(sl, d["cau"], X0, Y0, lw, BOT - Y0)
    b = io.BytesIO(); segno.make(d["url"], error="m").save(b, kind="png", scale=20, border=2); b.seek(0)
    q = 3000000; x = X0 + lw + G + (W - lw - G - q) // 2
    sl.shapes.add_picture(b, Emu(x), Emu(Y0 + 150000), Emu(q), Emu(q))
    text(sl, X0 + lw + G, Y0 + q + 250000, W - lw - G, 900000,
         [(d.get("loi", "Quét mã để góp ý"), 20, True, NAVY), (d["url"], 14, False, GRAY)], PP_ALIGN.CENTER)

LOAI = {"bia": s_bia, "so": s_so, "the": s_the, "bang": s_bang, "qr": s_qr}

def dung(kb, ra):
    d = json.load(open(kb, encoding="utf-8")); goc = os.path.dirname(os.path.abspath(kb))
    prs = Presentation(os.path.join(HERE, "mau", "khoa-co-khi-mau.pptx"))
    for s in d["slide"]:
        if s["loai"] == "anh": s_anh(prs, s, goc)
        elif s["loai"] in LOAI: LOAI[s["loai"]](prs, s)
        else: sys.exit(f'Loại slide lạ: {s["loai"]}')
    if os.path.exists(os.path.join(os.path.dirname(ra) or ".", "~$" + os.path.basename(ra))):
        sys.exit(f"{ra} đang mở trong PowerPoint — đổi tên file ra, không ghi đè.")
    prs.save(ra); print(f"Đã dựng {len(prs.slides)} slide → {ra}")

def bang_anh(thu_muc):
    fs = sorted(glob.glob(os.path.join(thu_muc, "p-*.png")))
    if not fs: return
    ims = [Image.open(f) for f in fs]; w, h = ims[0].size; cols = 4; rows = (len(ims) + cols - 1) // cols
    S = Image.new("RGB", (w * cols, h * rows), "white")
    for i, im in enumerate(ims): S.paste(im, ((i % cols) * w, (i // cols) * h))
    S.save(os.path.join(thu_muc, "bang-anh.jpg"), quality=80)

if __name__ == "__main__":
    if sys.argv[1] == "--bang-anh": bang_anh(sys.argv[2])
    else: dung(sys.argv[1], sys.argv[2])
