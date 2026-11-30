# Dung video thong bao SHCN tuan (9:16, khong giong: phu de + tieng bao ngan) tu MOT file kich ban
#   content/shcn-video/<lop>-tuan-<NN>.json   (skill .claude/skills/video-thong-bao-shcn)
# Dung lai engine cua video thi nghiem (scripts/video-thi-nghiem/engine.py) -- KHONG sua engine o day.
#
#   ~/.venvs/video-thi-nghiem/bin/python scripts/video-shcn/dung.py <kich-ban.json> --kiem       # soat kich ban + cau hoi
#   ... --kich-ban    cong A: moc giay, phu de, tong giay (khong ve)
#   ... --do-chu      cong A2: tu/phut moi canh, nhip, co chu (dung lai render.py cua video thi nghiem)
#   ... --sheet-375   cong B: MOT anh ghep khung 283x503 -> scripts/video-thi-nghiem/ra/<id>-sheet-375.png
#   ... (khong co)    render mp4 -> scripts/video-thi-nghiem/ra/<id>.mp4 + <id>.meta.json (moc giay tung canh)
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "video-thi-nghiem"))
import engine
from engine import *          # noqa: F401,F403  (W, H, F, card, ctext, text, appear, back, mix, A, mau...)
import render as vtn          # do_chu_moi, sheet_375

TAG = {"moi": ("MỚI", (176, 64, 8)), "nhac_lai": ("NHẮC LẠI", (90, 96, 120)), "quan_trong": ("QUAN TRỌNG", RED)}
NHIP_THE = 2.6     # moi the hien cach nhau >= 2,6 s (cong --do-chu: 2 khoi chu moi cach < 2 s la LOI)
WPM_DOC = 160      # SV 18+ doc nhanh hon HS (140) va tua lai duoc; cong do-chu van chan 180
DUNG_YEN = 7.0     # the thong bao can dung yen de doc: cho phep toi 7 s (clip thi nghiem: 4 s)

def loi(msg): print("LỖI " + msg); return 1

def kiem(kb):
    """Soat kich ban truoc khi ve: cau truc, do dai chu, cau hoi khong lo dap an."""
    n = 0; keys = {c["key"] for c in kb["canh"]}
    tb = [c for c in kb["canh"] if c.get("loai", "tb") == "tb"]
    if not 1 <= len(tb) <= 6: n += loi(f"{len(tb)} cảnh thông báo (cần 1–6; > 6 thì SV bỏ giữa chừng)")
    for c in tb:
        if not 1 <= len(c.get("the", [])) <= 3: n += loi(f"[{c['key']}] cần 1–3 thẻ")
        for nhan, gt in c.get("the", []):
            if n_tu(gt) > 9: n += loi(f"[{c['key']}] thẻ “{gt}” {n_tu(gt)} từ > 9 — rút thành từ khoá")
            if n_tu(nhan) > 3: n += loi(f"[{c['key']}] nhãn “{nhan}” > 3 từ")
        if n_tu(c["tieu_de"]) > 7: n += loi(f"[{c['key']}] tiêu đề > 7 từ")
        for p in c.get("phu_de", []):
            if n_tu(p) > 8: n += loi(f"[{c['key']}] phụ đề “{p}” > 8 từ")
        if c.get("nhan", "moi") not in TAG: n += loi(f"[{c['key']}] nhan phải là {list(TAG)}")
    q = kb.get("cau_hoi", [])
    if len(q) != 3: n += loi(f"{len(q)} câu hỏi (thầy chốt 30/11: đúng 3)")
    da = []
    for i, c in enumerate(q, 1):
        if c.get("canh") not in keys: n += loi(f"câu {i}: canh “{c.get('canh')}” không có")
        if len(c.get("lua_chon", [])) != 4: n += loi(f"câu {i}: cần 4 lựa chọn A–D")
        if not 0 <= c.get("dap_an", -1) <= 3: n += loi(f"câu {i}: dap_an 0..3")
        if not c.get("giai_thich"): n += loi(f"câu {i}: thiếu giai_thich (hiện khi em chọn đúng)")
        lc = c.get("lua_chon", [])
        if len(lc) == 4:
            dai = [len(x) for x in lc]
            if dai[c["dap_an"]] == max(dai) and max(dai) > 1.5 * sorted(dai)[2]: n += loi(f"câu {i}: đáp án dài hẳn → lộ")
            if len(set(lc)) < 4: n += loi(f"câu {i}: lựa chọn trùng")
        da.append(c.get("dap_an"))
    if len(q) == 3 and len(set(da)) == 1: n += loi("cả 3 câu cùng một vị trí đáp án")
    print("kịch bản: " + ("OK" if n == 0 else f"{n} LỖI")); return n

def ve_tb(c, so, tong):
    """Canh mot thong bao: nhan MOI/NHAC LAI + so thu tu, roi 1-3 the (nhan nho + gia tri lon) hien lan luot."""
    the = c["the"]; tag, mau = TAG[c.get("nhan", "moi")]
    def draw(img, d, t, sc):
        k = appear(t, 0.0, 0.35)      # nhan + the dau hien CUNG nhip (cong do-chu: 2 khoi moi cach < 2 s la LOI)
        pw = tw(d, tag, F(56)) + 64
        card(d, (80, 296, 80 + pw, 384), fill=A(mau, k), r=44); text(d, (80 + pw / 2, 340), tag, 56, WHITE, alpha=k)
        text(d, (1000, 340), f"{so}/{tong}", 60, MUTED, anchor="rm", alpha=k)
        hs = [116 + len(wrap(d, gt, F(72), 840)) * 88 for _, gt in the]
        y = max(420, 940 - (sum(hs) + 36 * (len(hs) - 1)) / 2)     # khoi the can giua vung 420-1460
        for i, (nhan, gt) in enumerate(the):
            at = i * sc["_nhip"]
            if t < at: break
            kk = back((t - at) / 0.5); ka = appear(t, at, 0.35)
            ls = wrap(d, gt, F(72), 840); hh = 116 + len(ls) * 88
            x0 = 60 + (1 - kk) * 40
            card(d, (x0, y, x0 + 960, y + hh), fill=A(WHITE, ka), outline=A(mau, ka), w=6)
            dtext(d, (x0 + 50, y + 60), nhan.upper(), F(56), MUTED, ka, anchor="lm")
            for j, l in enumerate(ls):
                dtext(d, (x0 + 50, y + 136 + j * 88), l, F(72), INK, ka, anchor="lm")
            y += hh + 36
    return draw

def ve_mo(kb):
    def draw(img, d, t, sc):
        k = appear(t, 0.0, 0.5)
        ctext(d, 520, f"Tuần {kb['tuan']}", 150, NAVY, alpha=k)
        ctext(d, 680, f"{kb['tu_ngay']} – {kb['den_ngay']}", 64, MUTED, alpha=k)
        k2 = appear(t, 0.0, 0.5)
        card(d, (110, 860, 970, 1120), fill=A((255, 247, 237), k2), outline=A(ORANGE, k2), w=6)
        n = sum(1 for c in kb["canh"] if c.get("loai", "tb") == "tb")
        ctext(d, 990, f"{n} điều cần nắm · xem hết rồi trả lời 3 câu", 58, (176, 64, 8), maxw=780, alpha=k2)
    return draw

def ve_chot(kb):
    viec = kb.get("viec_cua_em", [])[:3]
    def draw(img, d, t, sc):
        y = 330
        for i, v in enumerate(viec):
            at = i * sc["_nhip"]
            if t < at: break
            ka = appear(t, at, 0.35); ls = wrap(d, v, F(60), 760); hh = 60 + len(ls) * 74
            card(d, (60, y, 1020, y + hh), fill=A((236, 253, 243), ka), outline=A(GREEN, ka), w=6)
            dtext(d, (130, y + hh / 2), "✓", F(72), GREEN, ka)
            for j, l in enumerate(ls):
                dtext(d, (200, y + 30 + 37 + j * 74), l, F(60), INK, ka, anchor="lm")
            y += hh + 30
        at = len(viec) * sc["_nhip"]
        if t >= at:
            ka = appear(t, at, 0.4)
            card(d, (60, y + 20, 1020, y + 240), fill=A(NAVY, ka), r=36)
            ctext(d, y + 130, "Trả lời 3 câu bên dưới video", 60, WHITE, maxw=860, alpha=ka)
    return draw

def build_clip(kb):
    tb = [c for c in kb["canh"] if c.get("loai", "tb") == "tb"]; scenes = []
    for c in kb["canh"]:
        loai = c.get("loai", "tb")
        if loai == "mo":
            sc = dict(key=c["key"], title="Thông báo sinh hoạt lớp", caps=c.get("phu_de", ["Xem hết, rồi trả lời"]), draw=ve_mo(kb))
            so_the = 1
        elif loai == "chot":
            sc = dict(key=c["key"], title=c.get("tieu_de", "Việc của em tuần này"), caps=c.get("phu_de", []), draw=ve_chot(kb))
            so_the = len(kb.get("viec_cua_em", [])[:3]) + 1
        else:
            sc = dict(key=c["key"], title=c["tieu_de"], caps=c.get("phu_de", []), draw=ve_tb(c, tb.index(c) + 1, len(tb)))
            so_the = len(c["the"])
        chu = sum(n_tu(a) + n_tu(b) for a, b in c.get("the", [])) + sum(n_tu(p) for p in sc["caps"]) \
            + (sum(n_tu(v) for v in kb.get("viec_cua_em", [])[:3]) + 6 if loai == "chot" else 0) + (4 if loai == "mo" else 0)
        sc["_can"] = max(0.6 + so_the * NHIP_THE + 2.0, chu * 60 / WPM_DOC + 1.5)
        # gian deu cac the tren ca canh: khong don het vao dau roi dung yen lau (<= DUNG_YEN s)
        sc["_nhip"] = NHIP_THE if so_the < 2 else min(4.5, max(NHIP_THE, (sc["_can"] - 5.0) / (so_the - 1)))
        scenes.append(sc)
    clip = dict(id=kb["id"], header=f"SHCN · TUẦN {kb['tuan']} · {kb['lop']}", footer=f"Sinh hoạt lớp {kb['lop']} · thachlab.id.vn",
                scenes=scenes, cues=cues)
    engine.build(clip)
    t0 = 0.0          # build lai voi tail du cho ca nhip the va mat do chu
    for sc in scenes:
        caps_end = sc["T"] - sc.get("tail", 0.9)
        sc["tail"] = max(0.9, sc["_can"] - caps_end); sc["T"] = caps_end + sc["tail"]; sc["t0"] = t0; t0 += sc["T"]
    clip["TOTAL"] = t0
    return clip

def cues(clip):
    out = []
    for sc in clip["scenes"]:
        out.append((sc["t0"] + 0.2, "open"))
        if sc["key"] == clip["scenes"][-1]["key"]: out.append((sc["t0"] + sc["T"] - 1.2, "ding"))
    return out

def meta(kb, clip):
    t0 = {sc["key"]: round(sc["t0"] + 0.3, 1) for sc in clip["scenes"]}
    q = [dict(hoi=c["hoi"], lua_chon=c["lua_chon"], dap_an=c["dap_an"], giay=t0[c["canh"]], giai_thich=c["giai_thich"])
         for c in kb["cau_hoi"]]
    return dict(id=kb["id"], lop=kb["lop"], tuan=kb["tuan"], duration_s=round(clip["TOTAL"], 1), canh=t0, questions=q)

if __name__ == "__main__":
    kb = json.load(open(sys.argv[1], encoding="utf-8")); argv = sys.argv[2:]
    if kiem(kb): sys.exit(1)
    if "--kiem" in argv: sys.exit(0)
    clip = build_clip(kb)
    if clip["TOTAL"] > 95: print(f"LỖI tổng {clip['TOTAL']:.1f}s > 90 s — bớt thẻ/thông báo (SV bỏ giữa chừng)")
    if "--do-chu" in argv:
        vtn.DUNG_YEN_MAX = DUNG_YEN
        print(f"{clip['id']}: {clip['TOTAL']:.1f}s"); sys.exit(1 if vtn.do_chu_moi(clip) else 0)
    if "--sheet-375" in argv:
        vtn.sheet_375(clip); sys.exit(0)
    if "--kich-ban" in argv:
        for sc in clip["scenes"]:
            print(f"[{sc['key']}] {sc['title']} · bắt đầu {sc['t0']:.1f}s · dài {sc['T']:.1f}s")
            for m, c in zip(sc["M"], sc["caps"]): print(f"  {sc['t0'] + m:5.1f}s  ({n_tu(c)} từ)  {c}")
        print("câu hỏi → mốc xem lại:", ", ".join(f"{q['giay']}s" for q in meta(kb, clip)["questions"]))
        print(f"TỔNG {clip['TOTAL']:.1f}s"); sys.exit(0)
    # render: engine.run goi build() lai -> thay bang ban da chinh tail
    engine.build = lambda c: None
    engine.run(clip, argv)
    mp = os.path.join(engine.OUT, clip["id"] + ".meta.json")
    json.dump(meta(kb, clip), open(mp, "w", encoding="utf-8"), ensure_ascii=False, indent=2); print("meta", mp)
