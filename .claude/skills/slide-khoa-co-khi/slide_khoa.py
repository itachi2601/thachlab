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
        parts = [(it["dau"], 26, True, NAVY)] + ([(it["phu"], 20, False, GRAY)] if it.get("phu") else [])
        text(sl, x + 700000, yy, w - 800000, rh, parts, anchor=MSO_ANCHOR.MIDDLE)

def s_bia(prs, d):
    sl = new(prs, d.get("nhan", "KHOA CƠ KHÍ"))
    text(sl, X0, 1500000, W, 2400000, [(l, 54, True, NAVY) for l in d["tieu_de"].split("\n")], anchor=MSO_ANCHOR.MIDDLE)
    if d.get("phu"): text(sl, X0, 3950000, W, 600000, [(d["phu"], 24, False, GRAY)])
    for i, it in enumerate(d.get("o", [])[:3]):
        x = X0 + i * (3200000 + G); box(sl, x, 4700000, 3200000, 1300000)
        text(sl, x, 4700000, 3200000, 1300000, [(it["so"], 34, True, RED), (it["nhan"], 16, False, GRAY)], PP_ALIGN.CENTER, MSO_ANCHOR.MIDDLE)

def s_so(prs, d):
    """Ô số lớn (≤6). 'ket' = một câu rút ra, 30 pt, dưới các ô."""
    sl = new(prs, d["tieu_de"]); o = d["o"]; cols = 2 if len(o) == 4 else (3 if len(o) > 2 else len(o)); rows = (len(o) + cols - 1) // cols
    cw = (W - G * (cols - 1)) // cols; bot = BOT - (350000 if d.get("nguon") else 0) - (900000 if d.get("ket") else 0)
    ch = min((bot - Y0 - G * (rows - 1)) // rows, 2600000); big = 72 if rows == 1 else 60
    for i, it in enumerate(o):
        x = X0 + (i % cols) * (cw + G); y = Y0 + (i // cols) * (ch + G); box(sl, x, y, cw, ch)
        text(sl, x, y + 40000, cw, int(ch * .48), [(it["so"], big, True, BLUE)], PP_ALIGN.CENTER, MSO_ANCHOR.MIDDLE)
        parts = [(it["nhan"], 26, True, NAVY)] + ([(it["ghi"], 20, False, GRAY)] if it.get("ghi") else [])
        text(sl, x + 100000, y + int(ch * .5), cw - 200000, int(ch * .48), parts, PP_ALIGN.CENTER)
    if d.get("ket"):
        yk = Y0 + rows * ch + (rows - 1) * G + 150000
        text(sl, X0, yk, W, 750000, [(d["ket"], 30, True, RED)], PP_ALIGN.CENTER, MSO_ANCHOR.MIDDLE)
    nguon(sl, d.get("nguon"))

def s_the(prs, d):
    """Thẻ đánh số. 'so_lon': {"so","nhan"} → ô số lớn bên trái, thẻ bên phải."""
    sl = new(prs, d["tieu_de"]); m = d["muc"]; bot = BOT - (350000 if d.get("nguon") else 0)
    y = Y0; x0, w0 = X0, W
    if d.get("dan"): text(sl, X0, y, W, 480000, [(d["dan"], 24, True, NAVY)]); y += 560000
    if d.get("so_lon"):
        lw = 3300000; box(sl, X0, y, lw, bot - y)
        text(sl, X0, y, lw, bot - y, [(d["so_lon"]["so"], 66, True, BLUE), (d["so_lon"]["nhan"], 24, True, NAVY)],
             PP_ALIGN.CENTER, MSO_ANCHOR.MIDDLE)
        x0, w0 = X0 + lw + G, W - lw - G
    if len(m) > 4:
        k = (len(m) + 1) // 2; hw = (w0 - G) // 2
        muc_danh_so(sl, m[:k], x0, y, hw, bot - y)
        n = len(m[:k]); rh = min((bot - y - G * (n - 1)) // n, 1100000)
        for i, it in enumerate(m[k:]):
            it = {"dau": it} if isinstance(it, str) else it
            yy = y + i * (rh + G); box(sl, x0 + hw + G, yy, hw, rh); so_tron(sl, x0 + hw + G + 150000, yy + (rh - 420000) // 2, k + i + 1)
            parts = [(it["dau"], 26, True, NAVY)] + ([(it["phu"], 20, False, GRAY)] if it.get("phu") else [])
            text(sl, x0 + hw + G + 700000, yy, hw - 800000, rh, parts, anchor=MSO_ANCHOR.MIDDLE)
    else:
        muc_danh_so(sl, m, x0, y, w0, bot - y)
    nguon(sl, d.get("nguon"))

def s_ngang(prs, d):
    """3–5 thẻ đứng cạnh nhau: 'muc':[{"dau","phu"}] — tên lớn 30 pt, việc làm 22 pt (vd. 5S)."""
    sl = new(prs, d["tieu_de"]); m = d["muc"]; n = len(m)
    if n > 5: sys.exit(f'Slide "{d["tieu_de"]}": tối đa 5 thẻ ngang.')
    cw = (W - G * (n - 1)) // n; y = Y0 + 200000; h = BOT - y - 200000
    for i, it in enumerate(m):
        x = X0 + i * (cw + G); box(sl, x, y, cw, h); box(sl, x, y, cw, 90000, BLUE, MSO_SHAPE.RECTANGLE)
        text(sl, x + 80000, y + 250000, cw - 160000, 1100000, [(it["dau"], 30, True, BLUE)], PP_ALIGN.CENTER, MSO_ANCHOR.MIDDLE)
        text(sl, x + 120000, y + 1450000, cw - 240000, h - 1600000, [(it["phu"], 22, False, NAVY)], PP_ALIGN.CENTER)

def s_dn(prs, d, goc):
    """Giới thiệu doanh nghiệp: logo lớn + ≤3 dòng ngắn 28 pt (làm gì · ở đâu)."""
    sl = new(prs, d["tieu_de"]); f = os.path.join(goc, d["logo"])
    im = Image.open(f); ar = im.width / im.height; lh, lw = 1500000, 6500000
    w_, h_ = (lw, int(lw / ar)) if lw / ar <= lh else (int(lh * ar), lh)
    sl.shapes.add_picture(f, Emu(X0 + (W - w_) // 2), Emu(Y0 + 150000 + (lh - h_) // 2), Emu(w_), Emu(h_))
    y = Y0 + lh + 450000; rh = 720000
    for i, t in enumerate(d["y"][:3]):
        yy = y + i * (rh + 120000); box(sl, X0 + 1500000, yy, 70000, rh, BLUE, MSO_SHAPE.RECTANGLE)
        text(sl, X0 + 1700000, yy, W - 3200000, rh, [(t, 28, True, NAVY)], anchor=MSO_ANCHOR.MIDDLE)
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
                    run.font.name = FONT; run.font.size = Pt(20); run.font.bold = (r == 0 or c == 0)
                    run.font.color.rgb = rgb(WHITE if r == 0 else (NAVY if c == 0 else GRAY))
    if d.get("ghi"): text(sl, X0, BOT - 380000, W, 380000, [(d["ghi"], 14, False, GRAY)])

def anh_nen(tep, cat=None, sang=None):
    """cat = [trái, trên, phải, dưới] theo tỉ lệ 0–1; sang = hệ số làm sáng (vd. 1.3)."""
    from PIL import ImageEnhance
    im = Image.open(tep).convert("RGB")
    if cat: im = im.crop((int(cat[0] * im.width), int(cat[1] * im.height), int(cat[2] * im.width), int(cat[3] * im.height)))
    if sang: im = ImageEnhance.Brightness(im).enhance(sang)
    im.thumbnail((1600, 1600)); b = io.BytesIO(); im.save(b, "JPEG", quality=82); b.seek(0)
    return b, im.width / im.height

def dat_anh(sl, tep, chu, x, y, w, h, nguon_anh=None, cat=None, sang=None):
    """chu: ý ngắn (≤6 chữ) 24 pt đậm dưới ảnh — đọc được từ cuối phòng; nguon_anh: ghi công 13 pt."""
    cap = (480000 if chu else 0) + (300000 if nguon_anh else 0) + 40000
    b, ar = anh_nen(tep, cat, sang); ph = h - cap; pw = int(ph * ar)
    if pw > w: pw = w; ph = int(w / ar)
    yy = y + (h - cap - ph) // 2
    sl.shapes.add_picture(b, Emu(x + (w - pw) // 2), Emu(yy), Emu(pw), Emu(ph))
    parts = ([(chu, 24, True, NAVY)] if chu else []) + ([(nguon_anh, 13, False, GRAY)] if nguon_anh else [])
    if parts: text(sl, x, yy + ph + 30000, w, cap, parts, PP_ALIGN.CENTER)

def s_anh(prs, d, goc):
    a = d["anh"]
    if len(a) > 2: sys.exit(f'Slide "{d["tieu_de"]}": tối đa 2 ảnh mỗi slide — tách thành nhiều slide.')
    sl = new(prs, d["tieu_de"]); cw = (W - G * (len(a) - 1)) // len(a)
    for i, it in enumerate(a):
        dat_anh(sl, os.path.join(goc, it["tep"]), it.get("chu"), X0 + i * (cw + G), Y0, cw, BOT - Y0,
                it.get("nguon"), it.get("cat"), it.get("sang"))

def s_qr(prs, d):
    import segno
    sl = new(prs, d["tieu_de"]); lw = 6600000
    if d.get("cau"): muc_danh_so(sl, d["cau"], X0, Y0, lw, BOT - Y0)
    b = io.BytesIO(); segno.make(d["url"], error="m").save(b, kind="png", scale=20, border=2); b.seek(0)
    q = 3000000; x = X0 + lw + G + (W - lw - G - q) // 2
    sl.shapes.add_picture(b, Emu(x), Emu(Y0 + 150000), Emu(q), Emu(q))
    text(sl, X0 + lw + G, Y0 + q + 250000, W - lw - G, 900000,
         [(d.get("loi", "Quét mã để góp ý"), 20, True, NAVY), (d["url"], 14, False, GRAY)], PP_ALIGN.CENTER)

LIGHT = "9CC7EE"  # xanh nhạt cho chữ phụ trên nền xanh đậm

def s_phong_nen(prs, d, goc="."):
    """Phông nền sự kiện: nền xanh đậm tràn slide, logo Trường, tên sự kiện lớn.
    Có 'logo' (≤4 tệp PNG nền trong) → dải trắng 'ĐỒNG HÀNH CÙNG KHOA CƠ KHÍ' đặt logo doanh nghiệp, thời gian ở dải chân;
    không có → dải dưới chữ (dong_hanh / thoi_gian)."""
    lay = next(l for l in prs.slide_layouts if l.name == "Blank"); sl = prs.slides.add_slide(lay)
    SW, SH = prs.slide_width, prs.slide_height; logos = d.get("logo") or []
    if len(logos) > 4: sys.exit("Phông nền: tối đa 4 logo.")
    box(sl, 0, 0, SW, SH, NAVY, MSO_SHAPE.RECTANGLE)
    if logos:  # họa tiết: vòng tròn đồng tâm ở nửa dưới (phần người đứng che)
        for r_, c_ in ((3400000, "123F68"), (2500000, "174A78"), (1600000, NAVY)):
            box(sl, SW - 2600000 - r_, SH + 300000 - r_, 2 * r_, 2 * r_, c_, MSO_SHAPE.OVAL)
    box(sl, 0, 0, 160000, SH, BLUE, MSO_SHAPE.RECTANGLE)
    box(sl, X0, 380000, 820000, 920000, WHITE)
    sl.shapes.add_picture(os.path.join(HERE, "mau", "logo.png"), Emu(X0 + 110000), Emu(420000), height=Emu(840000))
    text(sl, X0 + 1000000, 380000, 8000000, 920000, [("TRƯỜNG CAO ĐẲNG KỸ THUẬT CAO THẮNG", 20, True, WHITE),
         ("KHOA CƠ KHÍ", 20, True, LIGHT)], anchor=MSO_ANCHOR.MIDDLE)
    if not logos:
        if d.get("nhan"): text(sl, X0, 1750000, W, 450000, [(d["nhan"], 20, True, LIGHT)])
        text(sl, X0, 2150000, W, 2000000, [(l, 54, True, WHITE) for l in d["tieu_de"].split("\n")], anchor=MSO_ANCHOR.MIDDLE)
        if d.get("phu"): text(sl, X0, 4150000, W, 800000, [(d["phu"], 26, False, LIGHT)])
        box(sl, X0, 5250000, W, 22000, BLUE, MSO_SHAPE.RECTANGLE)
        o = [(k, d[v]) for k, v in (("DOANH NGHIỆP ĐỒNG HÀNH", "dong_hanh"), ("THỜI GIAN", "thoi_gian")) if d.get(v)]
        cw = W // max(len(o), 1)
        for i, (k, v) in enumerate(o):
            text(sl, X0 + i * cw, 5380000, cw, 1000000, [(k, 14, True, LIGHT), (v, 26, True, WHITE)],
                 PP_ALIGN.RIGHT if i and i == len(o) - 1 else PP_ALIGN.LEFT)
        return
    # Mọi thứ quan trọng nằm ở 2/3 trên: lúc trao và chụp ảnh, người đứng che phần dưới.
    lw0 = 6300000
    if d.get("nhan"): text(sl, X0, 1500000, lw0, 420000, [(d["nhan"], 20, True, LIGHT)])
    text(sl, X0, 1850000, lw0, 1750000, [(l, 60, True, WHITE) for l in d["tieu_de"].split("\n")], anchor=MSO_ANCHOR.MIDDLE)
    box(sl, X0, 3680000, 1400000, 50000, BLUE, MSO_SHAPE.RECTANGLE)
    if d.get("phu"): text(sl, X0, 3800000, lw0, 450000, [(d["phu"], 22, False, LIGHT)])
    if d.get("thoi_gian"): text(sl, X0, 4250000, lw0, 500000, [(d["thoi_gian"], 28, True, WHITE)])
    px, py = 6950000, 380000; pw_ = SW - px; ph_ = 4400000      # khung trắng logo bên phải, tràn mép
    box(sl, px, py, pw_, ph_, WHITE, MSO_SHAPE.RECTANGLE); box(sl, px, py, 90000, ph_, BLUE, MSO_SHAPE.RECTANGLE)
    nl = d.get("nhan_logo", "KHOA CƠ KHÍ TRÂN TRỌNG CẢM ƠN\nCÁC DOANH NGHIỆP ĐỒNG HÀNH").split("\n")
    text(sl, px + 250000, py + 150000, pw_ - 450000, 900000,
         [(nl[0], 20, True, BLUE)] + [(t, 24, True, NAVY) for t in nl[1:]], PP_ALIGN.CENTER)
    n = len(logos); top = py + 1150000; slot = (ph_ - 1150000 - 150000) // n
    lh, lw = min(slot - 200000, 800000), pw_ - 1300000
    for i, f in enumerate(logos):
        im = Image.open(os.path.join(goc, f)); ar = im.width / im.height
        w_, h_ = (lw, int(lw / ar)) if lw / ar <= lh else (int(lh * ar), lh)
        cy = top + i * slot
        sl.shapes.add_picture(os.path.join(goc, f), Emu(px + 90000 + (pw_ - 90000 - w_) // 2), Emu(cy + (slot - h_) // 2), Emu(w_), Emu(h_))
        if i: box(sl, px + 600000, cy, pw_ - 1200000, 12000, "C9D3DE", MSO_SHAPE.RECTANGLE)

def s_moc(prs, d):
    """Dòng thời gian ngang: [{moc, dau, phu}] tối đa 5 mốc; 'ghi' ở chân."""
    sl = new(prs, d["tieu_de"]); m = d["muc"]; n = len(m)
    if n > 5: sys.exit(f'Slide "{d["tieu_de"]}": tối đa 5 mốc.')
    cw = (W - G * (n - 1)) // n; ly = Y0 + 1250000; r = 420000
    box(sl, X0 + cw // 2, ly + r // 2 - 15000, W - cw, 30000, BLUE, MSO_SHAPE.RECTANGLE)
    for i, it in enumerate(m):
        x = X0 + i * (cw + G)
        text(sl, x, Y0 + 300000, cw, 800000, [(it["moc"], 28, True, BLUE)], PP_ALIGN.CENTER, MSO_ANCHOR.BOTTOM)
        so_tron(sl, x + (cw - r) // 2, ly, i + 1, r)
        cy = ly + r + 300000; ch = min(BOT - (600000 if d.get("ghi") else 0) - cy, 1500000)
        box(sl, x, cy, cw, ch)
        parts = [(it["dau"], 26, True, NAVY)] + ([(it["phu"], 20, False, GRAY)] if it.get("phu") else [])
        text(sl, x + 120000, cy + 150000, cw - 240000, ch - 300000, parts, PP_ALIGN.CENTER)
    if d.get("ghi"): text(sl, X0, cy + ch + 250000, W, 400000, [(d["ghi"], 26, True, BLUE)], PP_ALIGN.CENTER)

def s_anh_y(prs, d, goc):
    """Ảnh lớn bên trái (~62%) + ≤3 ý ngắn bên phải (28 pt, ≤5 chữ). Ý bắt đầu bằng "!" tô đỏ. 'chu' dưới ảnh chỉ là ghi công nhỏ."""
    y = d["y"]
    if len(y) > 3: sys.exit(f'Slide "{d["tieu_de"]}": tối đa 3 ý — người ngồi xa không đọc kịp.')
    sl = new(prs, d["tieu_de"]); lw = int(W * .6)
    dat_anh(sl, os.path.join(goc, d["tep"]), None, X0, Y0, lw, BOT - Y0, d.get("chu"), d.get("cat"), d.get("sang"))
    rx = X0 + lw + G * 2; rw = X0 + W - rx; n = len(y); rh = min((BOT - Y0 - G * (n - 1)) // n, 1300000)
    top = Y0 + (BOT - Y0 - (rh * n + G * (n - 1))) // 2
    for i, t in enumerate(y):
        do = t.startswith("!"); t = t.lstrip("!")
        yy = top + i * (rh + G); box(sl, rx, yy, 70000, rh, RED if do else BLUE, MSO_SHAPE.RECTANGLE)
        text(sl, rx + 200000, yy, rw - 200000, rh, [(t, 28, True, RED if do else NAVY)], anchor=MSO_ANCHOR.MIDDLE)

def bam_la_phat(sl, spid):
    """python-pptx chỉ thêm p:video (không lệnh phát) → bấm video lúc trình chiếu bị hiểu là sang slide.
    Thay p:timing bằng chuỗi 'bấm vào video thì phát/tạm dừng' như PowerPoint tự tạo (Start: When Clicked On)."""
    from lxml import etree
    x = f'''<p:timing xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"><p:tnLst><p:par><p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst>
<p:seq concurrent="1" nextAc="seek"><p:cTn id="2" restart="whenNotActive" fill="hold" evtFilter="cancelBubble" nodeType="interactiveSeq">
<p:stCondLst><p:cond evt="onClick" delay="0"><p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl></p:cond></p:stCondLst>
<p:endSync evt="end" delay="0"><p:rtn val="all"/></p:endSync><p:childTnLst>
<p:par><p:cTn id="3" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>
<p:par><p:cTn id="4" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>
<p:par><p:cTn id="5" presetID="2" presetClass="mediacall" presetSubtype="0" fill="hold" nodeType="clickEffect"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>
<p:cmd type="call" cmd="togglePause"><p:cBhvr><p:cTn id="6" dur="1" fill="hold"/><p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl></p:cBhvr></p:cmd>
</p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn>
<p:nextCondLst><p:cond evt="onClick" delay="0"><p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl></p:cond></p:nextCondLst></p:seq>
<p:video><p:cMediaNode vol="80000"><p:cTn id="7" fill="hold" display="0"><p:stCondLst><p:cond delay="indefinite"/></p:stCondLst></p:cTn><p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl></p:cMediaNode></p:video>
</p:childTnLst></p:cTn></p:par></p:tnLst></p:timing>'''
    root = sl._element; cu = root.find("{http://schemas.openxmlformats.org/presentationml/2006/main}timing")
    moi = etree.fromstring(x.replace("\n", ""))
    if cu is not None: cu.addprevious(moi); root.remove(cu)
    else: root.append(moi)
    # Không sang slide bằng chuột trên slide video (PowerPoint Mac hay nuốt cú bấm đầu thành "sang slide").
    # Sang slide bằng phím mũi tên / bút trình chiếu; bấm chuột vào khung hình chỉ phát/dừng.
    P = "{http://schemas.openxmlformats.org/presentationml/2006/main}"
    tr = root.find(P + "transition")
    if tr is None:
        tr = etree.SubElement(root, P + "transition"); moi.addprevious(tr)
    tr.set("advClick", "0")

def s_video(prs, d, goc):
    """Video lớn giữa slide. Có 'mp4' → nhúng (bấm là phát, không cần mạng, ảnh bìa làm khung chờ);
    không có → ảnh bìa bấm mở link. Dưới: tên video 26 pt + nguồn 16 pt. Không QR (từ xa không quét được)."""
    sl = new(prs, d["tieu_de"]); cap = 900000
    bia = os.path.join(goc, d["bia"]); b, ar = anh_nen(bia); ph = BOT - Y0 - cap; pw = int(ph * ar)
    if pw > W: pw = W; ph = int(W / ar)
    x = X0 + (W - pw) // 2
    if d.get("mp4") and not os.path.exists(os.path.join(goc, d["mp4"])):
        print("CẢNH BÁO: thiếu file mp4 %s → slide '%s' chỉ có ảnh bìa mở link, KHÔNG nhúng video" % (d["mp4"], d["tieu_de"]), file=sys.stderr)
    if d.get("mp4") and os.path.exists(os.path.join(goc, d["mp4"])):
        mv = sl.shapes.add_movie(os.path.join(goc, d["mp4"]), Emu(x), Emu(Y0), Emu(pw), Emu(ph), poster_frame_image=b, mime_type="video/mp4")
        bam_la_phat(sl, mv.shape_id)
    else:
        pic = sl.shapes.add_picture(b, Emu(x), Emu(Y0), Emu(pw), Emu(ph)); pic.click_action.hyperlink.address = d["url"]
        tri = box(sl, x + pw // 2 - 450000, Y0 + ph // 2 - 450000, 900000, 900000, RED, MSO_SHAPE.OVAL)
        tri.click_action.hyperlink.address = d["url"]; tf = tri.text_frame; p = tf.paragraphs[0]; p.alignment = PP_ALIGN.CENTER
        r = p.add_run(); r.text = "▶"; r.font.size = Pt(36); r.font.color.rgb = rgb(WHITE)
    text(sl, X0, Y0 + ph + 60000, W, cap - 60000, [(d["ten"], 26, True, NAVY), (d.get("nguon", ""), 16, False, GRAY)], PP_ALIGN.CENTER)

LOAI = {"bia": s_bia, "so": s_so, "the": s_the, "bang": s_bang, "qr": s_qr, "phong_nen": s_phong_nen, "moc": s_moc, "ngang": s_ngang}

def dung(kb, ra):
    d = json.load(open(kb, encoding="utf-8")); goc = os.path.dirname(os.path.abspath(kb))
    prs = Presentation(os.path.join(HERE, "mau", "khoa-co-khi-mau.pptx"))
    for s in d["slide"]:
        if s["loai"] == "anh": s_anh(prs, s, goc)
        elif s["loai"] == "video": s_video(prs, s, goc)
        elif s["loai"] == "anh_y": s_anh_y(prs, s, goc)
        elif s["loai"] == "phong_nen": s_phong_nen(prs, s, goc)
        elif s["loai"] == "dn": s_dn(prs, s, goc)
        elif s["loai"] in LOAI: LOAI[s["loai"]](prs, s)
        else: sys.exit(f'Loại slide lạ: {s["loai"]}')
        if s.get("ghi_chu"): prs.slides[-1].notes_slide.notes_text_frame.text = s["ghi_chu"]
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
