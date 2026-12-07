# Clip gioi thieu ThachLab 9:16 (1080x1920, ~46 s, khong giong: tieu de + nhac soi dong tu tong hop, khong ban quyen).
# Anh giao dien la anh chup THAT cua thachlab.id.vn o kho dien thoai 390 px (Chrome headless, x2).
# Dung lai engine cua video thi nghiem (font, nhac, ffmpeg) -- KHONG sua engine.
#
#   ~/.venvs/video-thi-nghiem/bin/python scripts/video-gioi-thieu/dung.py --chup     # chup lai anh trang (can mang) + khung clip
#   ... --chup-clip   chi trich lai khung clip truot bang (CLIP_SRC)
#   ~/.venvs/video-thi-nghiem/bin/python scripts/video-gioi-thieu/dung.py --sheet    # anh ghep khung de soat
#   ~/.venvs/video-thi-nghiem/bin/python scripts/video-gioi-thieu/dung.py            # render -> ra/thachlab-gioi-thieu.mp4
import os, sys, subprocess, wave
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "video-thi-nghiem"))
import engine
from engine import F, W, H, FPS, SR, FF, A, ease, appear, back, lerp, dtext, tw, wrap, music, IMG_REF
from PIL import Image, ImageDraw, ImageFilter

RA = os.path.join(HERE, "ra"); ANH = os.path.join(RA, "anh"); os.makedirs(ANH, exist_ok=True)
SITE = "https://thachlab.id.vn"
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
TRANG = {  # ten anh: (duong dan, chieu cao cua so CSS px)
    "trang-chu": ("/", 1600), "lop-hoc": ("/lop-hoc/", 1600), "de-thi": ("/de-thi/", 1600),
    "phu-huynh": ("/phu-huynh/", 1600), "bai": ("/lop-hoc/bai/?id=2&subject=vat-ly&chapter=2&class=lop-12", 3200),
}

BLUE = (37, 99, 235); INK = (15, 23, 42); MUTED = (71, 85, 105); WHITE = (255, 255, 255); BEZEL = (17, 24, 39)
ORANGE = (234, 88, 12)

def chup():
    for ten, (u, h) in TRANG.items():
        subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", f"--window-size=390,{h}",
                        "--force-device-scale-factor=2", "--virtual-time-budget=12000",
                        f"--screenshot={os.path.join(ANH, ten + '.png')}", SITE + u], stderr=subprocess.DEVNULL, timeout=90)
        print("chụp", ten)

# ---------------- dien thoai ----------------
PW, PH = 600, 1300                 # man hinh dien thoai dung ti le that 390x844 (~9:19,5)
PX0, PY0 = (W - PW) // 2, 490      # goc tren trai man hinh
SRC_W = 780; K = PW / SRC_W        # anh chup rong 780 px (390 CSS x2)
VIEW = int(PH / K)                 # chieu cao vung nhin trong anh nguon
HEAD = 92; TAB = 124               # thanh dau trang + thanh tab duoi (px nguon) giu co dinh khi cuon
_img = {}
def anh(ten):
    if ten not in _img: _img[ten] = Image.open(os.path.join(ANH, ten + ".png")).convert("RGB")
    return _img[ten]

_mask = {}
def bo_goc(w, h, r):
    if (w, h, r) not in _mask:
        m = Image.new("L", (w, h), 0); ImageDraw.Draw(m).rounded_rectangle([0, 0, w - 1, h - 1], r, fill=255); _mask[(w, h, r)] = m
    return _mask[(w, h, r)]

def man_hinh(ten, y):
    """Vung nhin cua anh `ten` tai do cuon y (px nguon), giu thanh dau trang va thanh tab duoi co dinh."""
    src = anh(ten); y = int(max(0, min(y, src.height - VIEW - TAB)))
    v = src.crop((0, y, SRC_W, y + VIEW)).copy()
    if y > 0: v.paste(src.crop((0, 0, SRC_W, HEAD)), (0, 0))
    bar = src.crop((0, src.height - TAB, SRC_W, src.height)); v.paste(bar, (0, VIEW - TAB))
    return v.resize((PW, PH), Image.LANCZOS)

def dien_thoai(img, man, k, dy=0):
    """Ve dien thoai (vien + man hinh) mo dan theo k, truot len dy px."""
    if k <= 0.01: return
    b = 22; x0, y0 = PX0 - b, PY0 - b + int(dy)
    lop = Image.new("RGBA", (PW + 2 * b + 80, PH + 2 * b + 80), (0, 0, 0, 0))
    bong = Image.new("L", lop.size, 0)
    ImageDraw.Draw(bong).rounded_rectangle([40, 56, 40 + PW + 2 * b, 56 + PH + 2 * b], 84, fill=70)
    bong = bong.filter(ImageFilter.GaussianBlur(26))
    lop.paste((15, 23, 42, 255), (0, 0), bong)
    ImageDraw.Draw(lop).rounded_rectangle([40, 40, 40 + PW + 2 * b, 40 + PH + 2 * b], 84, fill=BEZEL + (255,))
    lop.paste(man, (40 + b, 40 + b), bo_goc(PW, PH, 62))
    ImageDraw.Draw(lop).rounded_rectangle([40 + b + PW / 2 - 70, 40 + b + 14, 40 + b + PW / 2 + 70, 40 + b + 50], 18, fill=BEZEL + (255,))  # dao camera
    if k < 0.99:
        a = lop.getchannel("A").point(lambda p: int(p * k)); lop.putalpha(a)
    img.paste(lop, (x0 - 40, y0 - 40), lop)

# ---------------- nen + chu ----------------
def _nen():
    g = Image.new("RGB", (1, H))
    for y in range(H):
        t = y / H; g.putpixel((0, y), (int(lerp(248, 226, t)), int(lerp(250, 234, t)), int(lerp(255, 253, t))))
    g = g.resize((W, H))
    d = ImageDraw.Draw(g, "RGBA")
    d.ellipse([-300, 1100, 700, 2100], fill=(37, 99, 235, 18)); d.ellipse([620, -260, 1400, 520], fill=(234, 88, 12, 14))
    return g
NEN = _nen()

def chu(d, xy, s, size, color, alpha=1.0, anchor="mm", bold=True):
    dtext(d, xy, s, F(size, bold), color, alpha, anchor)

def logo(d, cx, cy, s, alpha=1.0):
    """Logo chu nhu thanh dau trang web: o vuong xanh chu T + ThachLab."""
    f = F(s); w1 = tw(d, "Thach", f); w2 = tw(d, "Lab", f); o = s * 1.25; gap = s * 0.35
    x = cx - (o + gap + w1 + w2) / 2
    d.rounded_rectangle([x, cy - o / 2, x + o, cy + o / 2], radius=o * 0.24, fill=A(BLUE, alpha))
    dtext(d, (x + o / 2, cy + s * 0.02), "T", F(s * 0.78), WHITE, alpha)
    dtext(d, (x + o + gap, cy), "Thach", f, INK, alpha, anchor="lm")
    dtext(d, (x + o + gap + w1, cy), "Lab", f, BLUE, alpha, anchor="lm")

def tieu_de(d, t, T, nhan, dong, ngay=False):
    k = 1.0 if ngay else appear(t, 0.1, 0.5); ra = 1 - appear(t, T - 0.35, 0.35); a = k * ra; sx = (1 - k) * 50
    chu(d, (W / 2 - sx, 165), nhan, 36, BLUE, a)
    f = F(68); ls = dong.split("\n")
    for j, l in enumerate(ls[:2]):
        dtext(d, (W / 2 - sx, 260 + j * 86 + (43 if len(ls) == 1 else 0)), l, f, INK, a)

def chan(d, a=1.0):
    chu(d, (W / 2, 1872), "thachlab.id.vn", 40, MUTED, a, bold=False)

# ---------------- canh ----------------
def canh_anh(ten, y0, y1, nhan, dong):
    def draw(img, d, t, T):
        k = ease(t / 0.45) * (1 - ease((t - T + 0.35) / 0.35)); dy = (1 - ease(t / 0.55)) * 160
        tt = ease((t - 0.7) / max(0.1, T - 1.4))
        dien_thoai(img, man_hinh(ten, lerp(y0, y1, tt)), k, dy)
        d = ImageDraw.Draw(img, "RGBA"); tieu_de(d, t, T, nhan, dong); chan(d)
    return draw

# Clip that cua thay (truot bang, bai doc "Vi sao van dong vien xoay nhanh hon khi thu tay"): HDR HLG -> SDR,
# trich khung 30 fps vao ra/clip-xoay/ (--chup-clip), phat trong man hinh dien thoai.
CLIP_SRC = os.path.expanduser("~/Downloads/v14044g50000dc8oqrnog65qq8f8rfpg.MOV")
CLIP_DIR = os.path.join(RA, "clip-xoay"); CLIP_T0, CLIP_DUR = 4.0, 7.6   # 4,0 s vao spin tay dang -> ~9 s thu tay, quay nhanh
TM = "zscale=t=linear:npl=203,format=gbrpf32le,zscale=p=bt709,tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv"
# Bam theo nguoi truot (thay muon hinh minh to, ngay giua): tam nguoi doc tay tren khung 576x1024 moi 0,5 s
# (giay clip goc, x, y), noi suy + lam muot nhu may lia; khung cat ZOOM lan. Chu gan san trong clip goc (giay 2-6) roi vao
# y ~1300-1500 khung ra -> the tieu de nen dam (THE_Y) che dung vung do..
TAM = [(4.0, 200, 640), (4.5, 280, 640), (5.0, 298, 640), (5.5, 312, 640), (6.0, 318, 640), (6.5, 313, 640), (7.0, 322, 640),
       (7.5, 322, 640), (8.0, 333, 640), (8.5, 333, 640), (9.0, 337, 640), (9.5, 337, 640), (10.0, 340, 640),
       (10.5, 338, 640), (11.0, 342, 640), (11.6, 345, 640)]
ZOOM = 2.0     # clip phat toan man hinh 9:16 (thay 7/12: khung dien thoai lam sai ti le, phong 2,6 bi nhoe)
def tam_tai(t):
    for (t0, x0, y0), (t1, x1, y1) in zip(TAM, TAM[1:]):
        if t <= t1:
            k = ease((t - t0) / (t1 - t0)) if t >= t0 else 0
            return lerp(x0, x1, k) * 1.875, lerp(y0, y1, k) * 1.875
    return TAM[-1][1] * 1.875, TAM[-1][2] * 1.875
def chup_clip():
    import shutil, tempfile
    os.makedirs(CLIP_DIR, exist_ok=True); tam = tempfile.mkdtemp(dir=RA)
    subprocess.run([FF, "-loglevel", "error", "-y", "-ss", str(CLIP_T0), "-t", str(CLIP_DUR), "-i", CLIP_SRC, "-vf",
        f"{TM},format=rgb24,fps={FPS}", "-q:v", "2", os.path.join(tam, "%04d.jpg")], check=True)
    ch = 1920 / ZOOM; cw = 1080 / ZOOM; fs = sorted(os.listdir(tam))
    xs = [tam_tai(CLIP_T0 + i / FPS) for i in range(len(fs))]
    sm = []                                   # lam muot 0,5 s (may lia, khong giat)
    for i in range(len(xs)):
        w = xs[max(0, i - 7): i + 8]; sm.append((sum(a for a, _ in w) / len(w), sum(b for _, b in w) / len(w)))
    for i, f in enumerate(fs):
        cx, cy = sm[i]; x0 = max(0, min(1080 - cw, cx - cw / 2)); y0 = max(0, min(1920 - ch, cy - 600 / ZOOM))   # tam nguoi o y ~600 khung ra (giua vung hinh 0-1180)
        im = Image.open(os.path.join(tam, f)).crop((int(x0), int(y0), int(x0 + cw), int(y0 + ch)))
        im.resize((W, H), Image.LANCZOS).save(os.path.join(CLIP_DIR, f), quality=90)
    shutil.rmtree(tam)
    print("khung clip:", len(os.listdir(CLIP_DIR)))

def _phu_toi():
    g = Image.new("L", (1, H))
    for y in range(H): g.putpixel((0, y), 255 if y >= 1180 else int(255 * ease((y - 1080) / 100)) if y > 1080 else int(110 * ease((240 - y) / 240)))
    return g.resize((W, H))
PHU = _phu_toi(); NEN_CLIP = (15, 23, 42)   # nen dam duoi y 1180 che chu gan san trong clip goc (ra y ~1200-1460)
def canh_clip(nhan, dong, mo_dau=False):
    """Clip toan man hinh 9:16, the tieu de nen dam o duoi. mo_dau: hien ngay tu khung 0 (anh thu nho mang xa hoi)."""
    def draw(img, d, t, T):
        n = len(os.listdir(CLIP_DIR)); i = min(n, max(1, int(t * FPS) + 1))
        v = Image.open(os.path.join(CLIP_DIR, f"{i:04d}.jpg")).convert("RGB")
        v.paste(NEN_CLIP, (0, 0), PHU)
        k = (1.0 if mo_dau else ease(t / 0.4)) * (1 - ease((t - T + 0.35) / 0.35))
        img.paste(Image.blend(img, v, k)); IMG_REF[0] = img; d = ImageDraw.Draw(img, "RGBA")
        a = (1.0 if mo_dau else appear(t, 0.1, 0.4)) * (1 - appear(t, T - 0.35, 0.35))
        chu(d, (W / 2, 1330), nhan, 40, (147, 197, 253), a)
        for j, l in enumerate(dong.split("\n")[:2]):
            chu(d, (W / 2, 1450 + j * 100), l, 80, WHITE, a)
        chu(d, (W / 2, 1872), "thachlab.id.vn", 40, (226, 232, 240), a, bold=False)
    return draw

def mo(img, d, t, T):
    a = appear(t, 0.2, 0.6) * (1 - appear(t, T - 0.4, 0.4))
    logo(d, W / 2, 820 - (1 - appear(t, 0.2, 0.6)) * 40, 110, a)
    b = appear(t, 1.0, 0.5) * (1 - appear(t, T - 0.4, 0.4))
    chu(d, (W / 2, 1010), "Vật lý không chỉ là công thức", 58, INK, b)
    c = appear(t, 1.8, 0.5) * (1 - appear(t, T - 0.4, 0.4))
    chu(d, (W / 2, 1100), "Lớp học Vật lí THCS – THPT trên web", 44, MUTED, c, bold=False)

def ket(img, d, t, T):
    a = appear(t, 0.1, 0.5)
    logo(d, W / 2, 640, 96, a)
    b = appear(t, 0.6, 0.5)
    chu(d, (W / 2, 830), "Học miễn phí trên web,", 56, INK, b)
    chu(d, (W / 2, 905), "theo đúng nhịp lớp trên trường.", 56, INK, b)
    c = appear(t, 1.3, 0.5); s = 1 + 0.04 * max(0, __import__("math").sin((t - 1.8) * 4)) * (t > 1.8)
    bw, bh = 560 * s, 140 * s; cy = 1120
    d.rounded_rectangle([W / 2 - bw / 2, cy - bh / 2, W / 2 + bw / 2, cy + bh / 2], radius=bh / 2, fill=A(BLUE, c))
    chu(d, (W / 2, cy), "Vào lớp học  →", 56, WHITE, c)
    e = appear(t, 1.8, 0.5)
    chu(d, (W / 2, 1320), "thachlab.id.vn", 84, BLUE, e)
    chu(d, (W / 2, 1420), "Vật lí 10 · 11 · 12 · KHTN 9", 44, MUTED, e, bold=False)

CANH = [
    (7.6, canh_clip("VẬT LÝ QUANH TA", "Vì sao thu tay lại\nthì quay nhanh hơn?", mo_dau=True)),
    (4.2, mo),
    (5.0, canh_anh("trang-chu", 0, 180, "THÍ NGHIỆM TỰ LÀM", "Kéo, thả, đo\nngay trên điện thoại")),
    (4.6, canh_anh("lop-hoc", 0, 260, "CHỌN LỚP ĐỂ BẮT ĐẦU", "Vật lí 10 · 11 · 12\nKHTN 9 · Luyện thi HSG")),
    (6.2, canh_anh("bai", 0, 1500, "BÀI HỌC TƯƠNG TÁC", "Dự đoán trước,\nrồi mới học lý thuyết")),
    (4.6, canh_anh("bai", 2850, 3150, "TỰ KIỂM TRA", "Kiểm tra nhanh,\nôn 5 phút mỗi bài")),
    (5.2, canh_anh("de-thi", 0, 1000, "ĐỀ THI CÁC NĂM", "Hơn 700 đề,\nnộp bài là có điểm")),
    (5.2, canh_anh("phu-huynh", 150, 1100, "DÀNH CHO PHỤ HUYNH", "Xem con học tới đâu,\ncòn yếu phần nào")),
    (5.0, ket),
]
TOTAL = sum(c[0] for c in CANH)

# ---------------- nhac soi dong tu tong hop (khong ban quyen, 7/12/2026 thay nhac em cua engine) ----------------
# 124 BPM, trong 4 phach (kick moi phach, clap phach 2-4, hi-hat moc 8), bass theo goc hop am,
# arpeggio pluck not moc 16, vong hop am C - G - Am - F. 2 o nhip dau chi co trong + bass roi moi vao day du.
SRM = 44100
def nhac_soi_dong(total, bpm=124):
    import numpy as np
    n = int((total + 1) * SRM); out = np.zeros(n); beat = 60 / bpm
    rng = np.random.default_rng(3)
    def put(at, sig):
        a = int(at * SRM); b = min(n, a + len(sig))
        if 0 <= a < n: out[a:b] += sig[: b - a]
    def env(L, atk, dec):
        x = np.arange(int(L * SRM)) / SRM
        return x, np.minimum(1, x / atk) * np.exp(-x / dec)
    def kick():
        x, e = env(0.35, 0.002, 0.12); f = 50 + 110 * np.exp(-x * 30)
        return 0.9 * np.sin(2 * np.pi * np.cumsum(f) / SRM) * e
    def clap():
        x, e = env(0.22, 0.001, 0.06); return 0.35 * rng.standard_normal(len(x)) * e
    def hat(open_=False):
        x, e = env(0.12 if open_ else 0.05, 0.001, 0.04 if open_ else 0.012)
        w = rng.standard_normal(len(x)); w = np.diff(np.concatenate([[0], w]))     # thong cao tho
        return 0.12 * w * e
    def bass(f, L):
        x, e = env(L, 0.005, L * 0.8)
        s = np.sin(2 * np.pi * f * x) + 0.35 * np.sign(np.sin(2 * np.pi * f * x)) * 0.5
        return 0.32 * s * e
    def pluck(f):
        x, e = env(0.3, 0.003, 0.09)
        return 0.13 * (np.sin(2 * np.pi * f * x) + 0.5 * np.sin(4 * np.pi * f * x) + 0.25 * np.sin(6 * np.pi * f * x)) * e
    def pad(fs, L):
        x = np.arange(int(L * SRM)) / SRM; e = np.minimum(1, x / 0.08) * np.minimum(1, (L - x) / 0.15)
        return 0.05 * e * sum(np.sin(2 * np.pi * f * x) + np.sin(2 * np.pi * f * 1.004 * x) for f in fs)
    vong = [(130.81, (261.63, 329.63, 392.0)), (98.0, (246.94, 293.66, 392.0)),
            (110.0, (261.63, 329.63, 440.0)), (87.31, (261.63, 349.23, 440.0))]
    nb = int(total / beat) + 1
    for i in range(nb):
        t = i * beat; bar = i // 4; goc, hop = vong[bar % 4]; day_du = bar >= 2
        put(t, kick())
        if i % 4 in (1, 3): put(t, clap())
        put(t + beat / 2, hat(open_=day_du and i % 2 == 1))
        if day_du: put(t, hat())
        put(t, bass(goc, beat * 0.45)); put(t + beat / 2, bass(goc * (2 if i % 2 else 1), beat * 0.4))
        if day_du:
            arp = [hop[0], hop[1], hop[2], hop[1] * 2]
            for j in range(4): put(t + j * beat / 4, pluck(arp[(i * 4 + j) % 4]))
        if i % 4 == 0: put(t, pad(hop, beat * 4))
    tt = np.arange(n) / SRM
    out *= np.minimum(1, tt / 0.3) * np.clip((total - tt) / 2.0, 0, 1)     # mo nhanh, tat dan 2 s cuoi
    out = np.tanh(out * 1.4)                                               # nen nhe cho day tieng
    out = out / (np.abs(out).max() + 1e-9) * 0.8
    return (out[: int(total * SRM)] * 32767).astype(np.int16)

def frame(gt):
    t0 = 0.0
    for T, fn in CANH:
        if gt < t0 + T: break
        t0 += T
    img = NEN.copy(); IMG_REF[0] = img; d = ImageDraw.Draw(img, "RGBA")
    fn(img, d, gt - t0, T)
    d = ImageDraw.Draw(img, "RGBA")
    d.rectangle([0, 0, W, 10], fill=(226, 232, 240)); d.rectangle([0, 0, int(W * gt / TOTAL), 10], fill=BLUE)
    return img

def main(argv):
    if "--chup" in argv: chup(); chup_clip(); return
    if "--chup-clip" in argv: chup_clip(); return
    print(f"tổng {TOTAL:.1f} s")
    if "--sheet" in argv:
        ts = []; t0 = 0
        for T, _ in CANH: ts += [t0 + T * 0.35, t0 + T * 0.8]; t0 += T
        cw, ch = 270, 480; cols = 8; sh = Image.new("RGB", (cw * cols, ch * ((len(ts) + cols - 1) // cols)), "white")
        for i, t in enumerate(ts): sh.paste(frame(t).resize((cw, ch)), ((i % cols) * cw, (i // cols) * ch))
        p = os.path.join(RA, "sheet.jpg"); sh.save(p, quality=80); print(p); return
    wav = os.path.join(RA, "nhac.wav"); a = nhac_soi_dong(TOTAL)
    with wave.open(wav, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SRM); w.writeframes(a.tobytes())
    out = os.path.join(RA, "thachlab-gioi-thieu.mp4")
    p = subprocess.Popen([FF, "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS),
        "-i", "-", "-i", wav, "-c:v", "libx264", "-preset", "medium", "-crf", "22", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "128k", "-shortest", "-movflags", "+faststart", out], stdin=subprocess.PIPE)
    N = int(TOTAL * FPS)
    for i in range(N):
        p.stdin.write(frame(i / FPS).tobytes())
        if i % 300 == 0: print(f"{i}/{N}", flush=True)
    p.stdin.close(); p.wait(); os.remove(wav)
    print("xong", out, round(os.path.getsize(out) / 1e6, 2), "MB")

if __name__ == "__main__":
    main(sys.argv[1:])
