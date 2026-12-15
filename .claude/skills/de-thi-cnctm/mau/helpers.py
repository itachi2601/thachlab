# -*- coding: utf-8 -*-
"""Helper ve ban ve SVG cho de thi CNCTM2 (dung chung de 3, 4, 5).
Don vi: mm, trang A4 ngang 297x210, ti le 1:1."""
import math, os, re

OUT = os.path.dirname(os.path.abspath(__file__))
FONT = "ISOCPEUR, 'Arial Narrow', 'PT Sans Narrow', sans-serif"
TK, TN, TM = 0.5, 0.25, 0.35   # net dam, net manh, net vien chi tiet trong long phoi
FS = 3.5                       # co chu kich thuoc


# ---- do rong chu that theo font Arial Narrow (doc bang hmtx/cmap cua file ttf) ----
import struct, re as _re
_FONTF = "/System/Library/Fonts/Supplemental/Arial Narrow.ttf"


def _load_widths(path):
    d = open(path, "rb").read()
    n = struct.unpack(">H", d[4:6])[0]
    tb = {}
    for i in range(n):
        tag, _, off, ln = struct.unpack(">4sIII", d[12 + 16 * i:28 + 16 * i])
        tb[tag.decode()] = off
    upem = struct.unpack(">H", d[tb["head"] + 18:tb["head"] + 20])[0]
    nhm = struct.unpack(">H", d[tb["hhea"] + 34:tb["hhea"] + 36])[0]
    adv = [struct.unpack(">H", d[tb["hmtx"] + 4 * i:tb["hmtx"] + 4 * i + 2])[0] for i in range(nhm)]
    c = tb["cmap"]; nt = struct.unpack(">H", d[c + 2:c + 4])[0]
    cmap = {}
    for i in range(nt):
        pid, eid, off = struct.unpack(">HHI", d[c + 4 + 8 * i:c + 12 + 8 * i])
        o = c + off
        if struct.unpack(">H", d[o:o + 2])[0] == 4 and pid == 3:
            sc = struct.unpack(">H", d[o + 6:o + 8])[0] // 2
            ends = struct.unpack(f">{sc}H", d[o + 14:o + 14 + 2 * sc])
            st = o + 16 + 2 * sc
            starts = struct.unpack(f">{sc}H", d[st:st + 2 * sc])
            deltas = struct.unpack(f">{sc}h", d[st + 2 * sc:st + 4 * sc])
            ro = st + 4 * sc
            ros = struct.unpack(f">{sc}H", d[ro:ro + 2 * sc])
            for k in range(sc):
                for ch in range(starts[k], min(ends[k], 0x2FFF) + 1):
                    if ros[k] == 0:
                        g = (ch + deltas[k]) & 0xFFFF
                    else:
                        a = ro + 2 * k + ros[k] + 2 * (ch - starts[k])
                        g = struct.unpack(">H", d[a:a + 2])[0]
                        g = (g + deltas[k]) & 0xFFFF if g else 0
                    cmap[ch] = adv[min(g, nhm - 1)] / upem
            break
    return cmap


try:
    _W = _load_widths(_FONTF)
except Exception:
    _W = {}


def plain(t):
    return _re.sub(r"<[^>]+>", "", t)


def tw(t, size=FS):
    """□ tinh rong 0.72 em + 0.75"""
    """do rong (mm) cua chuoi khi ve co chu size"""
    return sum((0.72 + 0.75 / size) if ch == '□' else _W.get(ord(ch), 0.5) for ch in plain(t)) * size


def lean60(fx, fy, ex, ey, side=1):
    """giu ey, chinh ex de duong dan (fx,fy)-(ex,ey) nghieng dung 60 do so voi phuong ngang"""
    d = ex - fx
    sg = (1 if d > 0 else -1) if abs(d) > 1e-6 else (1 if side > 0 else -1)
    return fx + sg * abs(ey - fy) / math.tan(math.radians(60))


class S:
    def __init__(s):
        s.o = []
        s.segs = []     # cac doan thang da ve (de soat chu bi net cat)
        s.boxes = []    # khung chu: (x, y, rot, x0, x1, ya, yb, nhan)
        s.hregs = []    # vung gach vat lieu (list canh)
        s.bands = []    # net kich thuoc/giong: gach vat lieu bi ngat duoi chung, chu cung vay (khong che khuat)

    def _seg(s, x1, y1, x2, y2):
        s.segs.append((x1, y1, x2, y2))

    def _box(s, x, y, w, size, anchor="middle", rot=0, label=""):
        x0 = {"middle": -w / 2, "start": 0.0, "end": -w}[anchor]
        s.boxes.append((x, y, rot, x0, x0 + w, -0.72 * size, 0.1 * size, label, 0))

    def add(s, t):
        s.o.append(t)

    def band(s, x1, y1, x2, y2):
        s.bands.append((x1, y1, x2, y2))

    def line(s, x1, y1, x2, y2, w=TN, dash=None, col="#000"):
        d = f' stroke-dasharray="{dash}"' if dash else ""
        s.add(f'<line x1="{x1:.2f}" y1="{y1:.2f}" x2="{x2:.2f}" y2="{y2:.2f}" stroke="{col}" stroke-width="{w}"{d} stroke-linecap="round"/>')
        if w:
            s._seg(x1, y1, x2, y2)

    def center(s, x1, y1, x2, y2):
        s.line(x1, y1, x2, y2, TN, "8 1.5 1 1.5")

    def circle(s, cx, cy, r, w=TN, fill="none", dash=None):
        d = f' stroke-dasharray="{dash}"' if dash else ""
        if fill.startswith("url(#h"):
            s._hatch(f"M{cx + r:.2f},{cy:.2f} A{r:.2f},{r:.2f} 0 1 0 {cx - r:.2f},{cy:.2f} "
                     f"A{r:.2f},{r:.2f} 0 1 0 {cx + r:.2f},{cy:.2f} Z", fill)
            fill = "none"
        if w or fill != "none":
            s.add(f'<circle cx="{cx:.2f}" cy="{cy:.2f}" r="{r:.2f}" stroke="#000" stroke-width="{w}" fill="{fill}"{d}/>')
        if w:
            pts = [(cx + r * math.cos(k * math.pi / 18), cy + r * math.sin(k * math.pi / 18)) for k in range(37)]
            for a, b in zip(pts, pts[1:]):
                s._seg(a[0], a[1], b[0], b[1])

    def poly(s, pts, w=TK, fill="none", close=True):
        d = "M" + " L".join(f"{x:.2f},{y:.2f}" for x, y in pts) + (" Z" if close else "")
        if fill.startswith("url(#h"):
            s._hatch(d, fill)
            fill = "none"
        if w or fill != "none":
            s.add(f'<path d="{d}" stroke="#000" stroke-width="{w}" fill="{fill}" stroke-linejoin="round"/>')
        if w:
            q = list(pts) + ([pts[0]] if close else [])
            for a, b in zip(q, q[1:]):
                s._seg(a[0], a[1], b[0], b[1])

    def _hatch(s, d, kind, rule="nonzero"):
        """gach vat lieu bang net vector lien mach (nhu CAD), cat theo vung d; khong dung <pattern>
        (pattern lam net bi xen mat nua be rong o mep o mau -> mo, va dut net o mep o)"""
        s.nclip = getattr(s, "nclip", 0) + 1
        cid = f"hc{s.nclip}"
        s.hregs.append(_flatten(d))     # de soat chu nam tren vung gach
        tok = re.findall(r"[MLAZmlaz]|-?[\d.]+", d)
        xs, ys, rmax = [], [], 0.0
        i = 0
        while i < len(tok):
            c = tok[i]
            if c in "ML":
                xs.append(float(tok[i + 1])); ys.append(float(tok[i + 2])); i += 3
            elif c == "A":
                rmax = max(rmax, float(tok[i + 1]), float(tok[i + 2]))
                xs.append(float(tok[i + 6])); ys.append(float(tok[i + 7])); i += 8
            else:
                i += 1
        x0, x1, y0, y1 = min(xs) - rmax, max(xs) + rmax, min(ys) - rmax, max(ys) + rmax
        pitch = 2.2 if "h1" in kind else 2.0
        step = pitch * math.sqrt(2)
        fams = [1] if "h1" in kind else [1, -1]
        ln = []
        for f in fams:       # f=1: x+y=c (net "/"), f=-1: y-x=c (net "\\")
            lo = (x0 + y0) if f == 1 else (y0 - x1)
            hi = (x1 + y1) if f == 1 else (y1 - x0)
            k = math.floor(lo / step)
            while k * step <= hi:
                c = k * step
                if f == 1:
                    ln.append(f"M{c - y0:.2f},{y0:.2f} L{c - y1:.2f},{y1:.2f}")
                else:
                    ln.append(f"M{y0 - c:.2f},{y0:.2f} L{y1 - c:.2f},{y1:.2f}")
                k += 1
        s.add(f'<clipPath id="{cid}"><path d="{d}" clip-rule="{rule}"/></clipPath>'
              f'<path clip-path="url(#{cid})" d="{" ".join(ln)}" stroke="#000" stroke-width="{TN}" fill="none"/>')

    def path(s, d, w=TK, fill="none", rule="nonzero"):
        if fill.startswith("url(#h"):
            s._hatch(d, fill, rule)
            fill = "none"
        if w or fill != "none":
            s.add(f'<path d="{d}" stroke="#000" stroke-width="{w}" fill="{fill}" fill-rule="{rule}" stroke-linejoin="round"/>')
        if w:   # duong path: M/L/A/Z tuyet doi, cung A xap xi bang day cung
            tok = re.findall(r"[MLAZ]|-?[\d.]+", d)
            cur = st = None; i = 0
            while i < len(tok):
                c = tok[i]; i += 1
                if c in "ML":
                    p = (float(tok[i]), float(tok[i + 1])); i += 2
                    if c == "L" and cur:
                        s._seg(cur[0], cur[1], p[0], p[1])
                    if c == "M":
                        st = p
                    cur = p
                elif c == "A":
                    p = (float(tok[i + 5]), float(tok[i + 6])); i += 7
                    s._seg(cur[0], cur[1], p[0], p[1]); cur = p
                elif c == "Z":
                    if cur and st:
                        s._seg(cur[0], cur[1], st[0], st[1])
                    cur = st

    def text(s, x, y, t, size=FS, anchor="middle", rot=0, weight="normal", style="normal"):
        if t.startswith("□") and anchor == "middle" and not rot:
            # dau hinh vuong ve bang net, cao bang chieu cao chu so (giao trinh muc 1.5.2.4)
            w = tw(t, size); h = 0.72 * size; x0 = x - w / 2
            s.add(f'<rect x="{x0 + 0.15:.2f}" y="{y - h:.2f}" width="{h:.2f}" height="{h:.2f}" '
                  f'stroke="#000" stroke-width="{TN}" fill="none"/>')
            s.text(x0 + h + 0.6, y, t[1:], size, "start")
            s._box(x0 + h / 2 + 0.15, y, h, size, "middle", 0, "□")
            return
        tr = f' transform="rotate({rot} {x:.2f} {y:.2f})"' if rot else ""
        # Arial Narrow thieu dau thanh tren chu hoa co mu (vd Ế in ra Ê) -> dung Arial cho chuoi do
        ff = "Arial, sans-serif" if any(0x1EA4 <= ord(c) <= 0x1EF8 and ord(c) % 2 == 0 for c in t) else FONT
        s.add(f'<text x="{x:.2f}" y="{y:.2f}" font-family="{ff}" font-size="{size}" text-anchor="{anchor}" font-weight="{weight}" font-style="{style}"{tr}>{t}</text>')
        if plain(t).strip():
            s._box(x, y, tw(t, size), size, anchor, rot, plain(t))

    def arrow(s, x, y, dx, dy, L=2.6, hw=0.6):
        n = math.hypot(dx, dy); dx, dy = dx / n, dy / n
        bx, by = x - dx * L, y - dy * L
        px, py = -dy * hw, dx * hw
        s.add(f'<path d="M{x:.2f},{y:.2f} L{bx+px:.2f},{by+py:.2f} L{bx-px:.2f},{by-py:.2f} Z" fill="#000"/>')

    # chu co dung sai xep chong: base + tren/duoi
    def tol(s, x, y, base, up, lo, rot=0, anchor="middle", size=FS, mask=False):
        ss = size * 0.7
        w_base = tw(base, size)
        w_tol = max(tw(up, ss), tw(lo, ss))
        tot = w_base + 0.5 + w_tol
        x0 = {"middle": -tot / 2, "start": 0.0, "end": -tot}[anchor]
        g = [f'<g transform="translate({x:.2f} {y:.2f}) rotate({rot})">']
        if mask:   # ngat cac net nam duoi chu (TCVN: duong tam phai ngat tai cho ghi so)
            g.append(f'<rect x="{x0-0.4:.2f}" y="{-size*0.8:.2f}" width="{tot+0.8:.2f}" height="{size*0.95:.2f}" fill="#fff"/>')
        g.append(f'<text x="{x0:.2f}" y="0" font-family="{FONT}" font-size="{size}">{base}</text>')
        xs = x0 + w_base + 0.5
        g.append(f'<text x="{xs:.2f}" y="{-size*0.5:.2f}" font-family="{FONT}" font-size="{ss:.2f}">{up}</text>')
        g.append(f'<text x="{xs:.2f}" y="{size*0.22:.2f}" font-family="{FONT}" font-size="{ss:.2f}">{lo}</text>')
        g.append("</g>")
        s.add("".join(g))
        s.boxes.append((x, y, rot, x0, x0 + tot, -0.72 * size - 0.15, 0.22 * size + 0.1 * ss, base + up + "/" + lo,
                        len(s.segs) if mask else 0))

    def _tw(s, txt, tolr):
        return tw(txt) + (0.5 + max(tw(tolr[0], FS * 0.7), tw(tolr[1], FS * 0.7)) if tolr else 0)

    def _fits(s, txt, tolr, gap):
        """chu dat giua duong kich thuoc neu lot giua 2 duong giong (con thua >= 1 moi ben)"""
        return s._tw(txt, tolr) <= gap - 2.0

    # kich thuoc ngang: duong kich thuoc tai y, gioi han x1..x2
    def hdim(s, x1, x2, y, txt, ext1=None, ext2=None, outside=False, tpos=None, tolr=None, keep=False):
        g = 1.0 if (ext1 is not None and ext1 > y) else -1.0
        if ext1 is not None:
            s.line(x1, ext1, x1, y - 2 * (1 if ext1 > y else -1), TN); s.band(x1, ext1, x1, y)
        if ext2 is not None:
            s.line(x2, ext2, x2, y - 2 * (1 if ext2 > y else -1), TN); s.band(x2, ext2, x2, y)
        tx = (x1 + x2) / 2 if tpos is None or (not keep and s._fits(txt, tolr, abs(x2 - x1))) else tpos
        hw = s._tw(txt, tolr) / 2 + 0.5
        if outside:   # dai ngat gach dung bang doan net that ve (khong rong hon -> khong mat gach vo co)
            s.band(min(x1 - 6, tx - hw), y, max(x2 + 6, tx + hw), y)
        else:
            s.band(x1, y, x2, y)
        if outside:
            s.line(min(x1 - 6, tx - hw), y, max(x2 + 6, tx + hw), y)
            s.arrow(x1, y, 1, 0); s.arrow(x2, y, -1, 0)
        else:
            s.line(x1, y, x2, y)
            s.arrow(x1, y, -1, 0); s.arrow(x2, y, 1, 0)
        if tolr:
            s.tol(tx, y - 1.0, txt, tolr[0], tolr[1])
        else:
            s.text(tx, y - 1.0, txt)

    # kich thuoc dung: duong kich thuoc tai x, gioi han y1..y2; chu xoay doc ben trai
    def vdim(s, y1, y2, x, txt, ext1=None, ext2=None, outside=False, tpos=None, tolr=None, keep=False, mask=False):
        if ext1 is not None:
            s.line(ext1, y1, x + 2 * (1 if x > ext1 else -1), y1, TN); s.band(ext1, y1, x, y1)
        if ext2 is not None:
            s.line(ext2, y2, x + 2 * (1 if x > ext2 else -1), y2, TN); s.band(ext2, y2, x, y2)
        ty = (y1 + y2) / 2 if tpos is None or (not keep and s._fits(txt, tolr, abs(y2 - y1))) else tpos
        hw = s._tw(txt, tolr) / 2 + 0.5
        if outside:
            s.band(x, min(y1 - 6, ty - hw), x, max(y2 + 6, ty + hw))
        else:
            s.band(x, y1, x, y2)
        if outside:
            s.line(x, min(y1 - 6, ty - hw), x, max(y2 + 6, ty + hw))
            s.arrow(x, y1, 0, 1); s.arrow(x, y2, 0, -1)
        else:
            s.line(x, y1, x, y2)
            s.arrow(x, y1, 0, -1); s.arrow(x, y2, 0, 1)
        if tolr:
            s.tol(x - 1.0, ty, txt, tolr[0], tolr[1], rot=-90, mask=mask)
        else:
            s.text(x - 1.0, ty, txt, rot=-90)

    # ky hieu nham: dinh tai (x,y), rot=0 -> ky hieu nam phia tren be mat
    def rough(s, x, y, txt, rot=0, shelf=None, nomach=False):
        L = shelf if shelf else tw(txt) + 1.5
        a = math.radians(rot)
        T = lambda lx, ly: (x + lx * math.cos(a) - ly * math.sin(a), y + lx * math.sin(a) + ly * math.cos(a))
        for p1, p2 in (((-2.89, -5), (0, 0)), ((0, 0), (5.77, -10)), ((5.77, -10), (5.77 + L, -10))):
            q1, q2 = T(*p1), T(*p2); s._seg(q1[0], q1[1], q2[0], q2[1])
        if txt:
            s.boxes.append((x, y, rot, 6.4, 6.4 + tw(txt), -6.0 - 0.72 * FS, -6.0 + 0.1 * FS, txt, 0))
        g = [f'<g transform="translate({x:.2f} {y:.2f}) rotate({rot})" stroke="#000" stroke-width="{TN}" fill="none">']
        g.append('<path d="M-2.89,-5 L0,0 L5.77,-10" stroke-linejoin="round"/>')
        if nomach:
            g.append('<circle cx="0" cy="-3.1" r="1.45"/>')
        else:
            g.append('<path d="M-2.89,-5 L2.89,-5"/>')
        g.append(f'<path d="M5.77,-10 L{5.77+L:.2f},-10"/>')
        g.append(f'<text x="6.4" y="-6.0" font-family="{FONT}" font-size="{FS}" stroke="none" fill="#000">{txt}</text>')
        g.append("</g>")
        s.add("".join(g))


    def rough_leader(s, fx, fy, ex, ey, side, txt):
        """mui ten cham be mat (fx,fy), duong dan toi (ex,ey), gia nam ngang ve phia side (+1 phai/-1 trai), ky hieu dat tren gia"""
        Lsh = tw(txt) + 1.5
        span = 2.89 + 5.77 + Lsh
        ex = lean60(fx, fy, ex, ey, side)
        s.line(fx, fy, ex, ey)
        s.arrow(fx, fy, fx - ex, fy - ey)
        if side > 0:
            tip = ex + 5
            s.line(ex, ey, tip + 3, ey)
        else:
            tip = ex - 3 - 5.77 - Lsh
            s.line(ex, ey, tip - 3, ey)
        s.rough(tip, ey, txt, shelf=Lsh)

    # khung dung sai hinh hoc
    def gtol(s, x, y, sym, val, dat, h=6.0):
        w1, w2, w3 = 7.0, len(val) * 2.1 + 3, 6.0
        s.add(f'<rect x="{x:.2f}" y="{y:.2f}" width="{w1+w2+w3:.2f}" height="{h}" stroke="#000" stroke-width="{TN}" fill="#fff"/>')
        W = w1 + w2 + w3
        for q in ((x, y, x + W, y), (x + W, y, x + W, y + h), (x, y + h, x + W, y + h), (x, y, x, y + h)):
            s._seg(*q)
        s.line(x + w1, y, x + w1, y + h); s.line(x + w1 + w2, y, x + w1 + w2, y + h)
        cx, cy = x + w1 / 2, y + h / 2
        if sym == "perp":
            s.line(cx - 2.2, cy + 2, cx + 2.2, cy + 2, 0.3); s.line(cx, cy + 2, cx, cy - 2.2, 0.3)
        elif sym == "par":
            s.line(cx - 2.4, cy + 2, cx - 0.6, cy - 2.2, 0.3); s.line(cx + 0.6, cy + 2, cx + 2.4, cy - 2.2, 0.3)
        elif sym == "conc":
            s.circle(cx, cy, 2.2, 0.3); s.circle(cx, cy, 1.1, 0.3)
        s.text(x + w1 + w2 / 2, y + h - 1.6, val)
        s.text(x + w1 + w2 + w3 / 2, y + h - 1.6, dat)
        return w1 + w2 + w3

    def datum(s, x, y, dx, dy, letter, L=8):
        """tam giac chuan to den tai (x,y), than huong (dx,dy), o chu o cuoi"""
        n = math.hypot(dx, dy); dx, dy = dx / n, dy / n
        px, py = -dy, dx
        b = 3.0
        s.add(f'<path d="M{x+px*b/2:.2f},{y+py*b/2:.2f} L{x-px*b/2:.2f},{y-py*b/2:.2f} L{x+dx*2.6:.2f},{y+dy*2.6:.2f} Z" fill="#000"/>')
        ex, ey = x + dx * L, y + dy * L
        s.line(x + dx * 2.6, y + dy * 2.6, ex, ey)
        bx, by = ex + dx * 3, ey + dy * 3
        s.add(f'<rect x="{bx-3:.2f}" y="{by-3:.2f}" width="6" height="6" stroke="#000" stroke-width="{TN}" fill="#fff"/>')
        s.text(bx, by + 1.25, letter)

    def face_label(s, tx, ty, letter, x, y):
        """chu ten mat (A,B,C) + duong dan co mui ten nghieng 60 do"""
        tx = lean60(x, y, tx, ty, 1 if tx >= x else -1)
        s.line(tx, ty, x, y)
        s.arrow(x, y, x - tx, y - ty)
        d = 1 if x < tx else -1      # gia chu nam ve phia nguoc voi duong dan
        s.line(tx, ty, tx + d * 3.5, ty)
        s.text(tx + d * 1.8, ty - 0.8, letter)

    def check(s, name=""):
        """in cac cho chu bi net ve cat qua hoac chu chong len chu"""
        def inside(b, px, py, m=0.15):
            x, y, rot, x0, x1, ya, yb = b[:7]
            a = math.radians(rot); dx, dy = px - x, py - y
            lx = dx * math.cos(a) + dy * math.sin(a); ly = -dx * math.sin(a) + dy * math.cos(a)
            return x0 + m < lx < x1 - m and ya + m < ly < yb - m
        def corners(b):
            x, y, rot, x0, x1, ya, yb = b[:7]
            a = math.radians(rot)
            return [(x + lx * math.cos(a) - ly * math.sin(a), y + lx * math.sin(a) + ly * math.cos(a))
                    for lx, ly in ((x0, ya), (x1, ya), (x1, yb), (x0, yb))]
        bad = []
        for b in s.boxes:
            for (x1, y1, x2, y2) in s.segs[b[8]:]:   # chu co nen trang: bo qua net ve truoc no
                n = max(2, int(math.hypot(x2 - x1, y2 - y1) / 0.2))
                if any(inside(b, x1 + (x2 - x1) * k / n, y1 + (y2 - y1) * k / n) for k in range(n + 1)):
                    bad.append(f"  net cat chu '{b[7]}' tai ({b[0]:.0f},{b[1]:.0f}) [doan {x1:.1f},{y1:.1f}-{x2:.1f},{y2:.1f}]")
                    break
        for i, b in enumerate(s.boxes):
            for c in s.boxes[i + 1:]:
                cb = corners(b); cc = corners(c)
                edge = lambda P: [(P[k][0] + (P[(k + 1) % 4][0] - P[k][0]) * t / 10, P[k][1] + (P[(k + 1) % 4][1] - P[k][1]) * t / 10) for k in range(4) for t in range(10)]
                if any(inside(c, *p, 0) for p in edge(cb)) or any(inside(b, *p, 0) for p in edge(cc)):
                    bad.append(f"  chu chong chu '{b[7]}' / '{c[7]}' tai ({b[0]:.0f},{b[1]:.0f})")
        print(f"[{name}] {len(bad)} cho loi")
        for l in bad:
            print(l)
        return bad

    def svg(s):
        s.check(os.environ.get('BV', ''))
        head = (f'<svg xmlns="http://www.w3.org/2000/svg" width="297mm" height="210mm" viewBox="0 0 297 210">'
                '<defs>'
                '<pattern id="h1" width="2.2" height="2.2" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">'
                f'<line x1="0" y1="0" x2="0" y2="2.2" stroke="#000" stroke-width="0.2"/></pattern>'
                '<pattern id="hx" width="2.0" height="2.0" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">'
                f'<line x1="0" y1="0" x2="0" y2="2.0" stroke="#000" stroke-width="0.22"/>'
                f'<line x1="0" y1="0" x2="2.0" y2="0" stroke="#000" stroke-width="0.22"/></pattern>'
                '</defs><rect width="297" height="210" fill="#fff"/>')
        body = "\n".join(s.o)
        if s.bands:   # TCVN: gach vat lieu ngat cho duong kich thuoc di qua, net kich thuoc khong bi che
            m = "".join(f'<line x1="{a:.2f}" y1="{b:.2f}" x2="{c:.2f}" y2="{d:.2f}"/>' for a, b, c, d in s.bands)
            head += ('<mask id="dm" maskUnits="userSpaceOnUse" x="0" y="0" width="297" height="210">'
                     '<rect width="297" height="210" fill="#fff"/>'
                     f'<g stroke="#000" stroke-width="0.9" stroke-linecap="butt">{m}</g></mask>')
            for bx in s.boxes:   # gach cung ngat duoi chu (TCVN: chu so ghi tren mat cat thi gach ngat)
                x, y, rot, x0, x1, ya, yb = bx[:7]
                head = head.replace('</g></mask>', f'</g><rect x="{x0 - 0.5:.2f}" y="{ya - 0.4:.2f}" width="{x1 - x0 + 1:.2f}" '
                                    f'height="{yb - ya + 0.8:.2f}" transform="translate({x:.2f} {y:.2f}) rotate({rot})" fill="#000"/></mask>')
            body = body.replace('<path clip-path=', '<path mask="url(#dm)" clip-path=')
        out = head + body + "</svg>"
        # Arial Narrow ve thieu dau sac tren chu co mu/trang (Ấ ấ Ắ ắ Ế ế Ố ố) -> rieng cac chu nay dung Arial
        for c in "ẤấẮắẾếỐố":
            out = out.replace(c, f'<tspan font-family="Arial, sans-serif">{c}</tspan>')
        return out


def _flatten(d):
    """path tuyet doi M/L/A/Z -> list canh (cung xap xi bang day cung)"""
    tok = re.findall(r"[MLAZ]|-?[\d.]+", d)
    E = []; cur = st = None; i = 0
    while i < len(tok):
        c = tok[i]; i += 1
        if c in "ML":
            p = (float(tok[i]), float(tok[i + 1])); i += 2
            if c == "L" and cur:
                E.append((cur, p))
            if c == "M":
                if cur and st and cur != st:
                    E.append((cur, st))
                st = p
            cur = p
        elif c == "A":
            p = (float(tok[i + 5]), float(tok[i + 6])); i += 7
            E.append((cur, p)); cur = p
        elif c == "Z":
            if cur and st:
                E.append((cur, st))
            cur = st
    if cur and st and cur != st:
        E.append((cur, st))
    return E


def _inreg(E, px, py):
    """chan-le: diem nam trong vung gach"""
    n = 0
    for (x1, y1), (x2, y2) in E:
        if (y1 > py) != (y2 > py) and px < x1 + (py - y1) * (x2 - x1) / (y2 - y1):
            n += 1
    return n % 2 == 1


def frame_title(s, name, mat, scale, kl):
    s.add(f'<rect x="20" y="5" width="272" height="200" stroke="#000" stroke-width="0.7" fill="none"/>')
    x0, y0t = 152.0, 170.0
    W, H = 140.0, 35.0
    s.add(f'<rect x="{x0}" y="{y0t}" width="{W}" height="{H}" stroke="#000" stroke-width="0.7" fill="none"/>')
    # cot trai 70: 2 hang 7 + khoi truong 21
    s.line(x0 + 70, y0t, x0 + 70, y0t + H, 0.7)
    s.line(x0, y0t + 7, x0 + 70, y0t + 7); s.line(x0, y0t + 14, x0 + 70, y0t + 14, 0.5)
    s.line(x0 + 15, y0t, x0 + 15, y0t + 14); s.line(x0 + 50, y0t, x0 + 50, y0t + 14)
    s.text(x0 + 7.5, y0t + 5, "Người vẽ", 2.8)
    s.text(x0 + 7.5, y0t + 12, "Kiểm tra", 2.8)
    s.text(x0 + 32.5, y0t + 5, "Ngô Diệu Thạch", 2.8)
    s.text(x0 + 35, y0t + 20.5, "TRƯỜNG CAO ĐẲNG KỸ THUẬT CAO THẮNG", 2.8)
    s.text(x0 + 35, y0t + 25.5, "KHOA CƠ KHÍ", 2.8)
    s.text(x0 + 35, y0t + 30.5, "BỘ MÔN CHẾ TẠO CƠ KHÍ", 2.8)
    # cot phai 70: hang tren 14 (ten + ti le), duoi 21 (vat lieu + KL)
    s.line(x0 + 70, y0t + 14, x0 + W, y0t + 14, 0.5)
    s.line(x0 + 120, y0t, x0 + 120, y0t + H, 0.5)
    s.text(x0 + 95, y0t + 9.3, name, 5)
    s.text(x0 + 130, y0t + 8.3, f"Tỉ lệ: {scale}", 2.8)
    s.text(x0 + 95, y0t + 26.3, mat, 4.6)
    s.text(x0 + 130, y0t + 25.8, f"KL: {kl}", 2.8)


def yckt(s, lines, x=25, y=160):
    s.text(x, y, '<tspan text-decoration="underline">YÊU CẦU KỸ THUẬT:</tspan>', 3.8, "start", weight="bold")
    yy = y + 6
    for ln in lines:
        s.add(f'<text x="{x}" y="{yy}" font-family="{FONT}" font-size="3.3">{ln}</text>')
        yy += 5.6




# nham chung goc ban ve: chi tiet "Rz 40 (√)"; phoi "Rz 80 (√o)" ky hieu khong gia cong
def general_rough(s, txt, x=232, paren=True, nomach=False):
    L = tw(txt) + 1.5
    s.rough(x, 162, txt, shelf=L, nomach=nomach)
    if paren:   # ky hieu trong ngoac cung co bang ky hieu chinh (thay chot 30/11)
        e = x + 5.77 + L
        px = e + 8.5
        s.text(e + 3.2, 162.5, "(", 14); s.text(px + 9.6, 162.5, ")", 14)
        s.add(f'<g transform="translate({px:.2f} 162)" stroke="#000" stroke-width="{TN}" fill="none">'
              '<path d="M-2.89,-5 L0,0 L5.77,-10" stroke-linejoin="round"/>'
              + ('<circle cx="0" cy="-3.1" r="1.45"/>' if nomach else '') + '</g>')


# mat phan khuon: net dam ngan + duong mong 2 dau co mui ten, chu T (tren) D (duoi)
def parting(s, x, y, half=8, w=1.0):
    s.line(x, y - 5, x, y + 5, w)
    s.line(x - half, y, x + half, y, TN)
    s.arrow(x - half, y, -1, 0, 2.6); s.arrow(x + half, y, 1, 0, 2.6)
    s.text(x - half + 2, y - 1.5, "T", 4.2)
    s.text(x + half - 3, y - 1.5, "D", 4.2)


TB = 1.0   # net dam duong bao phoi tren ban ve long phoi


# ten hinh cat "A-A": chu + gach duoi bang net lien dam (TCVN 7-1993 / giao trinh muc 6.2.3.1)
def title(s, x, y, txt, size=5):
    s.text(x, y, txt, size)
    w = tw(txt, size)
    s.line(x - w / 2, y + 1.3, x + w / 2, y + 1.3, TK)
