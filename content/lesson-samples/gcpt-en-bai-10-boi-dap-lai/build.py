#!/usr/bin/env python3
"""GCPT-EN – Bài 10. Additive Manufacturing and Hybrid Processes — bài song ngữ Anh–Việt + đề kiểm tra 20 câu.

Dùng: python3 build.py  → theory.html + bundle.json
Song ngữ theo khuôn `.tl-bi` (EN trái | VI phải trên màn rộng, xếp dọc trên điện thoại; CSS sẵn trong globals.css).
Số liệu kỹ thuật thống nhất với Bài 10 tiếng Việt (gcpt-bai-10-boi-dap-lai), ghi dạng khoảng + "tham khảo"
(docs/MON-GCPT-QUY-CACH.md).
"""
import html
import json
import pathlib
import sys

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[2] / ".claude/skills/soan-bai-ly-thuyet-tuong-tac/scripts"))
from svg_lib import chevron  # noqa: E402

# ---------------------------------------------------------------- khối song ngữ


def bi(en, vi):
    return (f'<div class="tl-bi"><div class="tl-bi-en" lang="en"><span class="tl-bi-tag">EN</span>{en}</div>'
            f'<div class="tl-bi-vi" lang="vi"><span class="tl-bi-tag">VI</span>{vi}</div></div>')


def bi_list(pairs):
    return "\n".join(bi(en, vi) for en, vi in pairs)


def video(kind_en, kind_vi, vid, title_en, title_vi, author, watch_en, watch_vi, start=None, end=None):
    """Khung nhúng video YouTube (chỉ nhúng, không tải về) — CSS .tl-box--video/.tl-video có sẵn."""
    q = "?rel=0" + (f"&amp;start={start}" if start else "") + (f"&amp;end={end}" if end else "")
    t = html.escape(title_en)
    return (f'<div class="tl-box tl-box--video">\n'
            f'<p class="tl-label">🎬 Video · {kind_en} / {kind_vi}: {t} — {html.escape(title_vi)}</p>\n'
            f'<div class="tl-video"><iframe src="https://www.youtube-nocookie.com/embed/{vid}{q}" title="{t}" '
            f'loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>\n'
            f'<div class="tl-bi"><p class="tl-bi-en" lang="en"><strong>Watch for:</strong> {watch_en}</p>'
            f'<p class="tl-bi-vi" lang="vi"><strong>Nhìn vào:</strong> {watch_vi}</p></div>\n'
            f'<p class="tl-video-nguon">Source / Nguồn: <a href="https://www.youtube.com/watch?v={vid}" '
            f'target="_blank" rel="noopener">{html.escape(author)} (YouTube)</a></p>\n'
            f'</div>')


# mp3 giọng neural (tao_giong_doc.py); thiếu file thì trang rơi về giọng máy của trình duyệt.
_AUDIO_MAN = HERE.parents[2] / "public/assets/gcpt-en/bai-10/audio.json"
AUDIO = json.loads(_AUDIO_MAN.read_text(encoding="utf-8")) if _AUDIO_MAN.exists() else {}


def speak(word):
    f = AUDIO.get(word)
    audio = f' data-tl-audio="/assets/gcpt-en/bai-10/audio/{f}"' if f else ""
    return f'<button type="button" class="tl-speak" data-tl-speak="{word}"{audio} aria-label="Nghe">🔊</button>'


def quiz(name, q_en, q_vi, opts, ok, fb_ok, fb_no):
    """opts: [(en, vi)], ok: chỉ số đáp án đúng."""
    o = [f'<div class="tl-box tl-box--think tl-check">', '<p class="tl-label">Check / Tự kiểm tra</p>',
         f'<p><strong>{q_en}</strong><br><em>{q_vi}</em></p>', '<div class="tl-quiz">']
    for i, (en, vi) in enumerate(opts):
        k = "abcd"[i]
        cls = "tl-ok" if i == ok else "tl-no"
        o.append(f'<input type="radio" name="tlgen10-{name}" id="tlgen10-{name}{k}">'
                 f'<label for="tlgen10-{name}{k}" class="tl-opt {cls}">{"ABCD"[i]}. {en} <em>({vi})</em></label>')
    o.append(f'<div class="tl-fb tl-fb--ok">{fb_ok}</div>')
    o.append(f'<div class="tl-fb tl-fb--no">{fb_no}</div>')
    o.append('</div></div>')
    return "\n".join(o)


# ---------------------------------------------------------------- hình SVG (nhãn song ngữ)
R, O, B = "#dc2626", "#ea580c", "#0284c7"
SOLID = 'fill="#94a3b8" fill-opacity="0.4" stroke="currentColor" stroke-width="1.8"'
PLATE = 'fill="#94a3b8" fill-opacity="0.3" stroke="currentColor" stroke-width="1.8"'
POWDER = f'fill="{O}" fill-opacity="0.18" stroke="currentColor" stroke-width="1.5"'
FONT = 'font-family="system-ui, sans-serif" font-size="13"'


def T(x, y, s, c="currentColor", size=12.5, w="400", it=False):
    st = ' font-style="italic"' if it else ""
    return f'<text x="{x}" y="{y}" fill="{c}" font-size="{size}" font-weight="{w}"{st}>{s}</text>'


def ar(x1, y1, x2, y2, c, w=2.2, L=9):
    return (f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{c}" stroke-width="{w}"/>'
            + chevron(x2, y2, x2 - x1, y2 - y1, c, w, L))


def poly(pts, attr):
    return f'<polygon points="{" ".join(f"{x},{y}" for x, y in pts)}" {attr}/>'


def svg(h, label, body):
    return (f'<svg viewBox="0 0 420 {h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="{label}" {FONT}>'
            + "".join(body) + "</svg>")


def fig(s, cap):
    return f'<figure class="fig" data-tl="1">{s}<figcaption>{cap}</figcaption></figure>'


def fig1():
    """L-PBF: laser + gương quét, lưỡi gạt, bể bột, bàn hạ, piston cấp bột nâng."""
    o = []
    o.append(f'<rect x="20" y="14" width="70" height="28" {SOLID}/>')
    o.append(T(32, 33, "Laser", w="700"))
    o.append(f'<line x1="90" y1="28" x2="219" y2="28" stroke="{R}" stroke-width="2.2"/>')
    o.append('<line x1="215" y1="20" x2="235" y2="38" stroke="currentColor" stroke-width="3"/>')
    o.append(ar(225, 30, 225, 144, R))
    o.append(T(244, 24, "Scanner mirror", w="700"))
    o.append(T(244, 40, "Gương quét", it=True))
    # lưỡi gạt
    o.append(f'<rect x="132" y="104" width="14" height="14" {SOLID}/>')
    o.append(ar(150, 111, 186, 111, "currentColor", 1.8, 8))
    o.append(T(20, 96, "Recoater", w="700"))
    o.append(T(20, 112, "Lưỡi gạt", it=True))
    # khí trơ
    o.append(ar(300, 106, 258, 106, B))
    o.append(T(300, 78, "Inert gas", c=B, w="700"))
    o.append(T(300, 94, "Khí trơ", c=B, it=True))
    # bể cấp bột + bể chế tạo
    o.append(f'<rect x="40" y="120" width="90" height="88" {POWDER}/>')
    o.append(f'<rect x="160" y="120" width="130" height="78" {POWDER}/>')
    o.append(f'<rect x="200" y="146" width="50" height="52" {SOLID}/>')
    o.append(f'<circle cx="225" cy="146" r="4.5" fill="{R}"/>')
    o.append(f'<rect x="160" y="198" width="130" height="10" fill="currentColor" fill-opacity="0.55"/>')
    o.append(T(300, 132, "Powder bed", c=O, w="700"))
    o.append(T(300, 148, "Lớp bột", c=O, it=True))
    o.append(T(300, 172, "Part", w="700"))
    o.append(T(300, 188, "Chi tiết", it=True))
    o.append(T(300, 210, "Build plate", w="700"))
    o.append(T(300, 226, "Bàn chế tạo", it=True))
    o.append(ar(225, 214, 225, 246, "currentColor", 2, 8))
    o.append(ar(85, 246, 85, 214, "currentColor", 2, 8))
    o.append(T(20, 266, "Powder supply rises", w="700"))
    o.append(T(20, 282, "Bột cấp nâng lên", it=True))
    o.append(T(190, 266, "Plate lowers one layer", w="700"))
    o.append(T(190, 282, "Bàn hạ một lớp", it=True))
    return fig(svg(292, "L-PBF machine / Sơ đồ máy L-PBF", o),
               "Figure 1 / Hình 1. L-PBF machine (red dot = melt pool). — Máy LPBF (chấm đỏ = vũng chảy).")


def fig2():
    """DED: đầu phun bột + laser, vũng chảy, các lớp đã đắp trên chi tiết có sẵn."""
    o = []
    o.append(poly([(150, 20), (210, 20), (195, 88), (165, 88)], SOLID))
    o.append(ar(180, 26, 180, 126, R))
    for x1, x2 in ((166, 177), (194, 183)):
        o.append(f'<line x1="{x1}" y1="90" x2="{x2}" y2="126" stroke="{O}" stroke-width="2.5" stroke-dasharray="2 4"/>')
    o.append(T(226, 30, "Nozzle: laser + powder", w="700"))
    o.append(T(226, 46, "Đầu phun: laser + bột", it=True))
    o.append(ar(226, 70, 262, 70, "currentColor", 2, 8))
    o.append(T(268, 66, "Travel", w="700"))
    o.append(T(268, 82, "Đầu di chuyển", it=True))
    for x in range(70, 231, 20):
        o.append(f'<ellipse cx="{x}" cy="154" rx="10" ry="7" {SOLID}/>')
    for x in range(70, 171, 20):
        o.append(f'<ellipse cx="{x}" cy="141" rx="10" ry="7" {SOLID}/>')
    o.append(f'<ellipse cx="180" cy="133" rx="9" ry="5" fill="{R}"/>')
    o.append(f'<line x1="190" y1="128" x2="236" y2="114" stroke="{R}" stroke-width="1.2"/>')
    o.append(T(240, 112, "Melt pool", c=R, w="700"))
    o.append(T(240, 128, "Vũng chảy", c=R, it=True))
    o.append(f'<line x1="76" y1="134" x2="60" y2="110" stroke="currentColor" stroke-width="1.2"/>')
    o.append(T(14, 88, "Deposited layers", w="700"))
    o.append(T(14, 104, "Các lớp đã đắp", it=True))
    o.append(f'<rect x="40" y="161" width="240" height="36" {PLATE}/>')
    o.append(T(52, 184, "Existing part · Chi tiết có sẵn"))
    return fig(svg(206, "DED nozzle / Đầu đắp DED", o),
               "Figure 2 / Hình 2. DED: powder (orange) is blown into the melt pool. — DED: bột (cam) phun vào vũng chảy.")


STEPS = [
    ("Print near-net shape", "In gần hình, chừa lượng dư"),
    ("Stress relief on the plate", "Giảm ứng suất khi còn trên bàn"),
    ("Cut off the plate (wire EDM)", "Cắt khỏi bàn (cắt dây)"),
    ("Remove supports, clean powder", "Bỏ chống đỡ, làm sạch bột"),
    ("Heat treatment / HIP", "Nhiệt luyện / ép đẳng tĩnh nóng"),
    ("Finish-machine mating faces", "Gia công tinh mặt lắp ghép"),
    ("Inspect (dimensions, CT)", "Kiểm tra (kích thước, CT)"),
]


def fig3():
    """Chuỗi hậu xử lý chi tiết LPBF."""
    o = []
    y = 8
    for i, (en, vi) in enumerate(STEPS):
        o.append(f'<rect x="40" y="{y}" width="340" height="42" rx="6" {PLATE}/>')
        o.append(T(54, y + 18, f"{i + 1}. {en}", w="700", size=14))
        o.append(T(72, y + 35, vi, it=True, size=14))
        if i < len(STEPS) - 1:
            o.append(ar(210, y + 43, 210, y + 55, O, 2, 6))
        y += 56
    return fig(svg(y - 6, "Post-processing chain / Chuỗi hậu xử lý", o),
               "Figure 3 / Hình 3. Typical L-PBF post-processing (order may vary). — Hậu xử lý LPBF thường gặp (thứ tự có thể đổi).")


# ---------------------------------------------------------------- bảng thuật ngữ
GLOSSARY = [
    ("additive manufacturing (AM)", "gia công bồi đắp", "thêm vật liệu từng lớp (in 3D)"),
    ("subtractive manufacturing", "gia công cắt bớt", "bóc vật liệu: tiện, phay, EDM…"),
    ("laser powder bed fusion (L-PBF)", "nung chảy lớp bột bằng laser", "còn gọi SLM"),
    ("directed energy deposition (DED)", "đắp năng lượng định hướng", "đắp bột/dây vào vũng chảy trên nền"),
    ("recoater", "lưỡi gạt", "trải lớp bột mới"),
    ("build plate", "bàn chế tạo", "tấm nền chi tiết dính lên khi in"),
    ("support structure", "kết cấu chống đỡ", "đỡ phần nhô ra; bỏ sau khi in"),
    ("melt pool", "vũng chảy", "kim loại lỏng dưới tia laser"),
    ("conformal cooling channel", "kênh làm mát bám dạng", "uốn theo lòng khuôn"),
    ("lattice structure", "kết cấu lưới", "khung rỗng mắt lưới, nhẹ mà cứng"),
    ("near-net shape", "gần hình hoàn chỉnh", "chỉ còn lượng dư nhỏ"),
    ("machining allowance", "lượng dư gia công", "chừa lại để gia công tinh"),
    ("residual stress", "ứng suất dư", "còn lại khi không có tải"),
    ("porosity", "độ xốp (rỗ)", "lỗ rỗng nhỏ trong kim loại"),
    ("lack of fusion", "thiếu ngấu", "bột chảy chưa hết, lỗ rỗng méo"),
    ("stress relief", "ủ khử ứng suất", "nung trong lò giảm ứng suất"),
    ("hot isostatic pressing (HIP)", "ép đẳng tĩnh nóng", "nhiệt + áp suất khí, bịt rỗ bên trong"),
    ("anisotropy", "tính dị hướng", "tính chất đổi theo hướng xây"),
    ("hybrid machine", "máy lai", "vừa đắp (DED) vừa cắt gọt"),
]


def glossary():
    rows = "\n".join(
        f'<tr><td lang="en"><strong>{en}</strong> {speak(en.split(" (")[0].split(" /")[0])}</td>'
        f'<td lang="vi">{vi}</td><td>{note}</td></tr>'
        for en, vi, note in GLOSSARY)
    return ('<div class="tl-scroll"><table class="tl-table tl-table--bi">\n'
            '<thead><tr><th lang="en">English</th><th lang="vi">Tiếng Việt</th><th>Ghi chú</th></tr></thead>\n'
            f'<tbody>\n{rows}\n</tbody></table></div>')


# ---------------------------------------------------------------- lý thuyết
H = []
A = H.append

A('''<div class="tl-box tl-note">
<p class="tl-label">🎯 Learning outcomes / Mục tiêu bài học</p>''')
A(bi_list([
    ("Explain how <strong>L-PBF</strong> and <strong>DED</strong> build metal parts layer by layer.",
     "Giải thích <strong>LPBF</strong> và <strong>DED</strong> xây chi tiết kim loại từng lớp thế nào."),
    ("List the post-processing steps and the defects of printed metal parts.",
     "Kể các bước hậu xử lý và các khuyết tật của chi tiết kim loại in 3D."),
    ("Decide when adding material beats cutting it away, and when a hybrid process fits.",
     "Biết khi nào đắp thêm hơn cắt bớt, khi nào nên dùng công nghệ lai."),
]))
A('''<p>Mỗi ý: tiếng Anh trước, tiếng Việt sau. Đọc tiếng Anh, đoán nghĩa rồi mới đối chiếu. Bấm 🔊 để nghe thuật ngữ. Cuối bài: đề <strong>Kiểm tra 20 câu</strong> (tab Kiểm tra).</p>
</div>''')

A('<h3>I. Starting problem / Tình huống mở bài</h3>')
A(bi("A plastic mould cools slowly in a deep corner, so the products warp. It needs a cooling channel that <strong>curves along the cavity</strong>. A drill makes only straight channels.",
     "Khuôn ép nhựa nguội chậm ở góc sâu nên sản phẩm cong vênh. Khuôn cần kênh làm mát <strong>uốn theo lòng khuôn</strong>. Mũi khoan chỉ ra kênh thẳng."))
A(quiz("q1",
       "Why can metal 3D printing make this curved channel, while milling and drilling cannot?",
       "Vì sao in 3D kim loại làm được kênh cong này, còn phay và khoan thì không?",
       [("A tiny tool inside the printer enters the channel", "dao rất nhỏ trong máy in chui vào kênh"),
        ("Each layer simply leaves the channel unmelted", "mỗi lớp chừa vùng kênh không nung chảy"),
        ("The metal is cast into a mould that already has the channel", "kim loại được rót vào khuôn có sẵn kênh"),
        ("A water jet cuts the curved channel afterwards", "tia nước cắt kênh cong sau khi in")],
       1,
       "<p><strong>Right.</strong> Cutting needs a tool that reaches the material. Building up needs no access: the channel is just empty space.</p>"
       "<p>Cắt gọt cần dụng cụ tới được chỗ cần bóc. Bồi đắp xây từ dưới lên nên kênh cong chỉ là chỗ để trống.</p>",
       "<p>No tool can bend along a long, closed channel; a long curved core inside a casting is very hard to remove.</p>"
       "<p>Không dao nào uốn theo kênh dài, kín; lõi cong dài trong vật đúc rất khó lấy ra. Gợi ý: <em>adding</em> so với <em>removing</em>.</p>"))

A('<h3>II. Key terms / Thuật ngữ chính</h3>')
A('<p>Đọc lướt bảng một lượt; các mục sau dùng lại đúng những từ này.</p>')
A(glossary())

A('<h3>III. Principle / Nguyên lý</h3>')
A('<h4>1. L-PBF (SLM) / Nung chảy lớp bột</h4>')
A('<p class="tl-meo">🧠 <b>Spread – Melt – Lower – Repeat · Trải – Nung – Hạ – Lặp</b></p>')
A(bi_list([
    ("<strong>Spread:</strong> the <strong>recoater</strong> spreads a thin layer of metal powder on the <strong>build plate</strong>.",
     "<strong>Trải:</strong> <strong>lưỡi gạt</strong> trải lớp bột kim loại mỏng lên <strong>bàn chế tạo</strong>."),
    ("<strong>Melt:</strong> the laser melts powder only inside the slice of the 3D model.",
     "<strong>Nung:</strong> laser chỉ nung chảy bột trong lát cắt của mô hình 3D."),
    ("<strong>Lower – Repeat:</strong> the plate drops one layer; repeat thousands of times in <strong>inert gas</strong>.",
     "<strong>Hạ – Lặp:</strong> bàn hạ một lớp; lặp hàng nghìn lần trong <strong>khí trơ</strong>."),
]))
A('<!--FIG1-->')
A(video("Principle", "Nguyên lý", "r8_M995cwAA",
         "What Is Laser Powder Bed Fusion?", "Nung chảy lớp bột bằng laser là gì?",
         "AM Media | The Cool Parts Show",
         "the recoater spreading a thin powder layer, the laser melting only the slice, the plate dropping one layer.",
         "lưỡi gạt trải lớp bột mỏng, laser chỉ nung chảy lát cắt, bàn hạ xuống một lớp.",
         start=30, end=235))
A(bi("Overhangs need <strong>supports</strong>: they hold, anchor and cool the part.",
     "Phần nhô ra cần <strong>chống đỡ</strong>: đỡ, neo và dẫn nhiệt cho chi tiết."))
A('<h4>2. DED / Đắp năng lượng định hướng</h4>')
A('<!--FIG2-->')
A(bi_list([
    ("A nozzle feeds powder or wire into a <strong>melt pool</strong> made by a heat source (laser, electron beam or electric arc).",
     "Đầu phun đưa bột hoặc dây vào <strong>vũng chảy</strong> do nguồn nhiệt tạo ra (laser, chùm điện tử hoặc hồ quang)."),
    ("No powder bed: DED builds on an existing part, so it suits large parts and <strong>repair</strong>.",
     "Không cần bể bột: DED đắp lên chi tiết có sẵn nên hợp chi tiết lớn và <strong>sửa chữa</strong>."),
    ("Compared with L-PBF: thicker layers, faster, but a rough shape that must be machined.",
     "So với LPBF: lớp dày hơn, nhanh hơn, nhưng hình thô, phải gia công tinh."),
]))
A(quiz("q2",
       "Worn areas on a 1.5 m long shaft must be built up again, directly on the shaft. Which process fits better?",
       "Cần đắp bù phần mòn của một trục dài 1,5 m ngay trên trục đang có. Công nghệ nào hợp hơn?",
       [("L-PBF, because it is more accurate", "LPBF, vì chính xác hơn"),
        ("Wire EDM along the worn areas", "cắt dây dọc vùng mòn"),
        ("DED, building directly on the shaft", "DED, đắp thẳng lên trục"),
        ("Electrochemical machining", "gia công điện hoá")],
       2,
       "<p><strong>Right.</strong> Adding material to a large existing part is DED's strong point. Then turn or grind it to size.</p>"
       "<p>Thêm vật liệu lên chi tiết lớn có sẵn là thế mạnh của DED. Sau đó tiện hoặc mài lại kích thước.</p>",
       "<p>Wire EDM and ECM remove material; L-PBF builds new parts in a powder bed and cannot add material onto an existing shaft.</p>"
       "<p>Cắt dây và điện hoá đều bóc vật liệu; LPBF in chi tiết mới trong buồng bột, không đắp được lên trục có sẵn.</p>"))

A('<h3>IV. Deposition mechanism / Cơ chế đắp vật liệu</h3>')
A(bi_list([
    ("The tiny melt pool melts new powder and re-melts the top of the layer below, so the layers fuse.",
     "Vũng chảy nhỏ nung chảy bột mới và nung lại mặt lớp dưới nên các lớp liền vào nhau."),
    ("Very fast cooling gives a very fine microstructure, unlike rolled or forged metal.",
     "Nguội rất nhanh nên tổ chức rất mịn, khác kim loại cán hay rèn."),
    ("The hot top shrinks on a cold base, locking in <strong>residual stress</strong>.",
     "Lớp nóng co lại trên nền đã nguội nên giữ lại <strong>ứng suất dư</strong>."),
]))
A('<p><strong>🔑 Energy must be “just right”. · Năng lượng phải “vừa đủ”.</strong></p>')
A(r'''<div class="tl-fx">
<p class="tl-fx-name">Volumetric energy density / Mật độ năng lượng thể tích (L-PBF)</p>
<p>$$E=\dfrac{P}{v\,h\,t}$$</p>
<ul class="tl-fx-def">
<li><span class="tl-sym">$P$</span><span>laser power · công suất laser (W)</span></li>
<li><span class="tl-sym">$v$</span><span>scan speed · tốc độ quét (mm/s)</span></li>
<li><span class="tl-sym">$h$</span><span>hatch spacing · khoảng quét (mm)</span></li>
<li><span class="tl-sym">$t$</span><span>layer thickness · độ dày lớp (mm); $E$ in J/mm³</span></li>
</ul>
</div>
<details class="tl-details tl-more">
<summary>🧮 Worked example / Ví dụ</summary>
<p>$P = 200\ \text{W}$, $v = 1000\ \text{mm/s}$, $h = 0{,}1\ \text{mm}$, $t = 0{,}03\ \text{mm}$.</p>
<p>$E=\dfrac{200}{1000\cdot0{,}1\cdot0{,}03}=\dfrac{200}{3}\approx 67\ \text{J/mm}^3$</p>
<p>Double the scan speed and E halves — the risk of lack of fusion rises.</p>
<p>Tăng gấp đôi tốc độ quét thì E giảm một nửa — dễ thiếu ngấu hơn.</p>
</details>''')
A(bi_list([
    ("<strong>Too little energy:</strong> powder does not fully melt → <strong>lack of fusion</strong>: irregular voids with loose powder.",
     "<strong>Năng lượng quá thấp:</strong> bột chảy không hết → <strong>thiếu ngấu</strong>: lỗ rỗng méo, còn bột."),
    ("<strong>Too much energy:</strong> the pool becomes deep and unstable → round <strong>gas pores</strong>, spatter, more stress.",
     "<strong>Năng lượng quá cao:</strong> vũng chảy sâu, không ổn định → <strong>rỗ khí</strong> tròn, bắn toé, ứng suất lớn hơn."),
]))

A('<h4>Equipment and parameters / Thiết bị và thông số</h4>')
A('<details class="tl-details tl-more">\n<summary>🔧 Equipment / Thiết bị</summary>')
A(bi_list([
    ("<strong>L-PBF machine:</strong> fibre laser, scanner mirrors, recoater, build plate, closed chamber with argon or nitrogen flow, powder sieving station.",
     "<strong>Máy LPBF:</strong> laser sợi quang, gương quét, lưỡi gạt, bàn chế tạo, buồng kín có dòng argon hoặc nitơ, trạm sàng bột."),
    ("<strong>DED machine:</strong> deposition head (powder nozzle or wire feeder), heat source, CNC axes or a robot, local shielding gas.",
     "<strong>Máy DED:</strong> đầu đắp (vòi bột hoặc bộ cấp dây), nguồn nhiệt, trục CNC hoặc rô bốt, khí bảo vệ cục bộ."),
]))
A('</details>')
A('''<div class="tl-scroll"><table class="tl-table tl-table--bi">
<thead><tr><th lang="en">Increase… / Tăng…</th><th lang="vi">Main effect · Ảnh hưởng chính</th><th>Too much · Quá mức thì</th></tr></thead>
<tbody>
<tr><td lang="en">laser power · công suất</td><td lang="vi">chảy đủ, mật độ tăng</td><td>rỗ khí, bắn toé</td></tr>
<tr><td lang="en">scan speed · tốc độ quét</td><td lang="vi">in nhanh hơn</td><td>thiếu ngấu</td></tr>
<tr><td lang="en">layer thickness · độ dày lớp</td><td lang="vi">in nhanh hơn, mặt nhám hơn</td><td>thiếu ngấu giữa các lớp</td></tr>
<tr><td lang="en">hatch spacing · khoảng quét</td><td lang="vi">in nhanh hơn</td><td>khe hở giữa các vệt</td></tr>
</tbody></table></div>
<details class="tl-details tl-more">
<summary>📊 Typical values / Số liệu điển hình (reference values / giá trị tham khảo, tuỳ máy và vật liệu)</summary>
<table class="tl-table">
<thead><tr><th>Quantity / Đại lượng</th><th>Range / Khoảng</th></tr></thead>
<tbody>
<tr><td>L-PBF layer thickness · độ dày lớp</td><td>about 20–100 µm · cỡ 20–100 µm</td></tr>
<tr><td>L-PBF laser power · công suất laser</td><td>a few hundred W to about 1 kW · vài trăm W đến cỡ 1 kW</td></tr>
<tr><td>Relative density · mật độ chi tiết</td><td>above 99% with correct parameters · trên 99% nếu thông số đúng</td></tr>
<tr><td>As-built roughness Ra · độ nhám khi mới in</td><td>a few to tens of µm · vài đến hàng chục µm</td></tr>
<tr><td>Dimensional deviation · sai lệch kích thước</td><td>about ±0.1–0.3 mm, more for large parts · cỡ ±0,1–0,3 mm, lớn hơn với chi tiết lớn</td></tr>
<tr><td>DED layers · lớp DED</td><td>much thicker than L-PBF, rougher, faster · dày hơn nhiều so với LPBF, thô hơn, nhanh hơn</td></tr>
</tbody></table>
<p>Check against the machine supplier's data before use. · Đối chiếu số liệu của nhà cung cấp máy trước khi dùng.</p>
</details>''')

A('<h3>V. Materials and defects / Vật liệu và khuyết tật</h3>')
A('<h4>1. Materials / Vật liệu</h4>')
A(bi_list([
    ("<strong>Common:</strong> 316L stainless, maraging steel, Ti-6Al-4V, Inconel 718, AlSi10Mg.",
     "<strong>Phổ biến:</strong> thép không gỉ 316L, thép maraging, Ti-6Al-4V, Inconel 718, AlSi10Mg."),
    ("<strong>Difficult:</strong> pure copper reflects the usual infrared laser and conducts heat away; some high-strength aluminium alloys crack.",
     "<strong>Khó:</strong> đồng nguyên chất phản xạ laser hồng ngoại thông dụng và dẫn nhiệt đi nhanh; vài hợp kim nhôm bền cao dễ nứt."),
]))
A('<h4>2. Defects and post-processing / Khuyết tật và hậu xử lý</h4>')
A(bi_list([
    ("<strong>Residual stress:</strong> the plate holds the part flat; cut off too early, it warps.",
     "<strong>Ứng suất dư:</strong> bàn giữ chi tiết phẳng; cắt ra sớm là cong vênh."),
    ("<strong>Porosity</strong> lowers fatigue strength. <strong>HIP</strong> closes internal pores, not those open to the surface.",
     "<strong>Rỗ</strong> làm giảm bền mỏi. <strong>HIP</strong> bịt rỗ bên trong, không bịt rỗ thông ra bề mặt."),
    ("<strong>Anisotropy:</strong> properties along Z may differ from the layer plane.",
     "<strong>Dị hướng:</strong> tính chất theo phương Z có thể khác trong mặt lớp."),
]))
A('<!--FIG3-->')
A(quiz("q3",
       "Why is an L-PBF part stress-relieved in a furnace <em>before</em> it is cut off the build plate?",
       "Vì sao chi tiết LPBF được ủ khử ứng suất trong lò <em>trước</em> khi cắt khỏi bàn chế tạo?",
       [("To make the powder stick to it", "để bột bám chặt vào"),
        ("To roughen it for painting", "làm nhám cho dễ sơn"),
        ("To change the metal colour", "để đổi màu kim loại"),
        ("So the part does not warp when cut", "để cắt ra không cong vênh")],
       3,
       "<p><strong>Right.</strong> The plate restrains the part. Relieve the stress first, then cut (often by wire EDM).</p>"
       "<p>Bàn đang kìm chi tiết. Khử ứng suất trước rồi mới cắt (thường bằng cắt dây).</p>",
       "<p>This step has nothing to do with powder or colour. Hint: the metal melts and solidifies locally thousands of times.</p>"
       "<p>Bước này không liên quan tới bột hay màu. Gợi ý: kim loại bị nung chảy rồi đông cục bộ hàng nghìn lần.</p>"))
A('''<div class="tl-trap">
<h4>Trap / Bẫy: “printed = ready to use”</h4>''')
A(bi("A fresh part still sits on the plate, with supports, a rough skin and residual stress. Mating faces always need finish machining.",
     "Chi tiết mới in còn dính bàn, có chống đỡ, mặt nhám và ứng suất dư. Mặt lắp ghép luôn phải gia công tinh."))
A('</div>')

A('<h3>VI. Hybrid processes / Công nghệ lai</h3>')
A('<p><strong>🔑 Each process does what it does best.</strong><br><strong>Mỗi công nghệ làm phần nó giỏi nhất.</strong></p>')
A(bi_list([
    ("<strong>DED + milling, one machine:</strong> deposit, mill, deposit again — inner faces are finished before they are covered.",
     "<strong>DED + phay, một máy:</strong> đắp, phay, đắp tiếp — mặt trong được làm tinh trước khi bị che kín."),
    ("<strong>Print, then finish:</strong> print near-net with an allowance; mill or grind mating faces.",
     "<strong>In rồi làm tinh:</strong> in gần hình, chừa lượng dư; phay, mài mặt lắp ghép."),
    ("<strong>Milling + EDM:</strong> milling removes the bulk; EDM makes deep sharp corners in hardened steel.",
     "<strong>Phay + EDM:</strong> phay bóc phần lớn; EDM làm góc sâu, sắc trên thép đã tôi."),
    ("<strong>Assisted machining:</strong> tool vibration (ultrasonic) or a laser heating the metal ahead of the tool lowers cutting force.",
     "<strong>Gia công có hỗ trợ:</strong> rung siêu âm dụng cụ hoặc laser nung mềm kim loại trước dao làm giảm lực cắt."),
]))
A(video("In the shop", "Gia công thực tế", "L3CkzQQFZXs",
         "Additive Manufacturing – LASERTEC 65 DED", "Máy lai đắp laser + phay LASERTEC 65 DED",
         "DMG MORI",
         "the powder nozzle building up a wall, then the milling cutter finishing faces that will later be hard to reach.",
         "vòi bột đắp thành vách, rồi dao phay làm tinh các mặt mà về sau khó tiếp cận."))
A(quiz("q4",
       "Why is a metal part usually printed near-net and then machined, instead of printed to final size?",
       "Vì sao chi tiết kim loại thường được in gần hình rồi gia công tinh, thay vì in đúng kích thước cuối?",
       [("Printing is rough; machining gives tight fits", "in thì nhám; cắt gọt mới đạt dung sai"),
        ("Printing cannot make complex shapes", "in 3D không làm được hình phức tạp"),
        ("Machining makes hollow shapes better than printing", "cắt gọt làm hình rỗng tốt hơn in"),
        ("Metal powder is never hard enough", "bột kim loại không bao giờ đủ cứng")],
       0,
       "<p><strong>Right.</strong> Give the hard geometry to AM, the precise faces to milling or grinding; leave an allowance on those faces.</p>"
       "<p>Phần hình khó giao cho bồi đắp, mặt chính xác giao cho phay, mài; chừa lượng dư ở các mặt đó.</p>",
       "<p>The complex shape is the very reason to print. Hint: look at the as-built roughness and deviation.</p>"
       "<p>Hình phức tạp chính là lý do chọn in. Gợi ý: xem độ nhám và sai lệch khi mới in.</p>"))

A('<h3>VII. Pros, cons and applications / Ưu, nhược và ứng dụng</h3>')
A('''<div class="tl-scroll"><table class="tl-table tl-table--bi">
<thead><tr><th lang="en">Additive · Bồi đắp</th><th lang="vi">Subtractive · Cắt bớt</th><th>Point · Tiêu chí</th></tr></thead>
<tbody>
<tr><td lang="en">hollow, lattice, curved channels · rỗng, lưới, kênh cong</td><td lang="vi">blocks, slots, straight holes · khối, rãnh, lỗ thẳng</td><td>shape · hình dạng</td></tr>
<tr><td lang="en">one-off to small batch · đơn chiếc đến loạt nhỏ</td><td lang="vi">any; clear edge in large batches · mọi cỡ loạt; lợi rõ khi loạt lớn</td><td>quantity · số lượng</td></tr>
<tr><td lang="en">very little · rất ít</td><td lang="vi">a lot from a large blank · nhiều nếu phôi lớn</td><td>waste · vật liệu bỏ đi</td></tr>
<tr><td lang="en">rough, needs finishing · nhám, cần gia công tinh</td><td lang="vi">ready to tolerance · đạt dung sai ngay</td><td>surface · bề mặt</td></tr>
<tr><td lang="en">slow; costly machine and powder · chậm; máy, bột đắt</td><td lang="vi">fast for simple parts · nhanh với chi tiết đơn giản</td><td>cost, time · chi phí, thời gian</td></tr>
</tbody></table></div>''')
A(bi_list([
    ("<strong>Applications:</strong> conformal-cooled mould inserts, lattice titanium implants, light aerospace brackets, repair of turbine blades, dies and shafts.",
     "<strong>Ứng dụng:</strong> lõi khuôn có kênh làm mát bám dạng, cấy ghép titan dạng lưới, giá đỡ hàng không nhẹ, sửa cánh tuabin, khuôn, trục."),
]))
A(video("In the shop", "Gia công thực tế", "eMKojh1ynA4",
         "DED for Gas Turbine Blade MRO", "DED sửa chữa cánh tuabin khí",
         "Optomec",
         "the machine first locating the worn blade tip, then cladding new metal only where it is missing.",
         "máy dò vị trí đỉnh cánh mòn trước, rồi chỉ đắp kim loại mới vào chỗ bị thiếu."))
A('''<div class="tl-trap">
<h4>Trap / Bẫy: “AM will replace machining”</h4>''')
A(bi("No. Simple solid parts in large numbers are much faster and cheaper by turning and milling.",
     "Không. Khối đặc đơn giản, số lượng lớn thì tiện, phay nhanh và rẻ hơn nhiều."))
A('</div>')
A('''<div class="tl-box tl-note">
<p class="tl-label">🧭 When to choose / Khi nào chọn</p>''')
A(bi_list([
    ("<strong>AM:</strong> hollow or complex shapes, small numbers, expensive material (little waste), repair (DED).",
     "<strong>Bồi đắp:</strong> hình rỗng hoặc phức tạp, số lượng nhỏ, vật liệu đắt (ít bỏ đi), sửa chữa (DED)."),
    ("<strong>Hybrid:</strong> a hard shape plus precise mating faces.",
     "<strong>Lai:</strong> vừa có hình khó vừa có mặt lắp ghép chính xác."),
    ("<strong>Not AM:</strong> simple shapes in large batches, or all faces precise with no allowance possible.",
     "<strong>Không bồi đắp:</strong> hình đơn giản, loạt lớn, hoặc mọi mặt phải chính xác mà không chừa được lượng dư."),
]))
A('</div>')
A('''<details class="tl-details tl-more">
<summary>⚠️ Safety / An toàn</summary>''')
A(bi_list([
    ("Fine metal powder (titanium, aluminium) can burn or explode and harms the lungs: use a respirator, ground equipment, no sparks.",
     "Bột kim loại mịn (titan, nhôm) dễ cháy nổ và hại phổi: đeo mặt nạ lọc bụi, nối đất thiết bị, tránh tia lửa."),
    ("The laser is invisible and powerful: never bypass the door interlocks.",
     "Laser không nhìn thấy và rất mạnh: không vô hiệu hoá khoá liên động cửa."),
    ("Argon and nitrogen can cause suffocation in a closed room: ventilate and monitor oxygen.",
     "Argon, nitơ có thể gây ngạt trong phòng kín: thông gió và đo nồng độ ôxy."),
]))
A('</details>')

A('<h3>VIII. Say it back / Trả bài</h3>')
A('''<div class="tl-box tl-box--think tl-check">
<p class="tl-label">🎤 Answer aloud, then open / Nói thành lời rồi mới mở</p>
<details class="tl-details"><summary>The four steps of L-PBF? · Bốn bước của LPBF?</summary>
<p>Spread powder – melt the slice – lower the plate – repeat.</p>
<p>Trải bột – nung chảy lát cắt – hạ bàn – lặp lại.</p></details>
<details class="tl-details"><summary>Three jobs after printing an L-PBF part? · Ba việc sau khi in LPBF?</summary>
<p>Stress relief → cut off the plate, remove supports → finish-machine the mating faces.</p>
<p>Khử ứng suất → cắt khỏi bàn, bỏ chống đỡ → gia công tinh mặt lắp ghép.</p></details>
<details class="tl-details"><summary>When does AM beat cutting, and when not? · Khi nào bồi đắp hơn cắt gọt, khi nào không?</summary>
<p>Better: hollow or complex shapes, small numbers, expensive material, repair. Not: simple shapes, large batches.</p>
<p>Hơn: hình rỗng hoặc khó, số lượng nhỏ, vật liệu đắt, sửa chữa. Không: hình đơn giản, số lượng lớn.</p></details>
</div>
<div class="tl-box tl-box--rule tl-keep">
<p class="tl-label">Take away / Mang về</p>
<ul>
<li>Additive adds layers; subtractive removes material.<br><em>Bồi đắp thêm từng lớp; cắt gọt bóc vật liệu.</em></li>
<li>L-PBF: fine, accurate, in a bed. DED: large, fast, rough, repair.<br><em>LPBF: mịn, chính xác, trong bể bột. DED: lớn, nhanh, thô, sửa chữa.</em></li>
<li>Energy too low → lack of fusion; too high → gas pores.<br><em>Năng lượng thấp → thiếu ngấu; cao → rỗ khí.</em></li>
<li>Hybrid: print the hard shape, machine the precise faces.<br><em>Lai: in phần hình khó, cắt gọt mặt chính xác.</em></li>
</ul>
</div>''')

theory = "\n".join(H)
for tag, f in (("<!--FIG1-->", fig1), ("<!--FIG2-->", fig2), ("<!--FIG3-->", fig3)):
    assert theory.count(tag) == 1, tag
    theory = theory.replace(tag, f())
(HERE / "theory.html").write_text(theory, encoding="utf8")

# ---------------------------------------------------------------- đề kiểm tra 20 câu
TOPIC = "GCPT-EN Bài 10: Gia công bồi đắp và công nghệ lai (AM)"


def Q(en, vi, opts, ans, ex_en, ex_vi, diff="de"):
    return {
        "type": "multiple_choice",
        "question": f"{en}<br><em>{vi}</em>",
        "options": [f"{a} <em>({b})</em>" for a, b in opts],
        "answer": ans,
        "explanation": f"{ex_en}<br><em>{ex_vi}</em>",
        "topic": TOPIC,
        "form": "ly_thuyet",
        "difficulty": diff,
    }


QS = [
    Q("What is the basic idea of additive manufacturing?",
      "Ý tưởng cơ bản của gia công bồi đắp là gì?",
      [("Removing chips with a hard tool", "bóc phoi bằng dụng cụ cứng"),
       ("Adding material layer by layer", "thêm vật liệu từng lớp"),
       ("Pouring metal into a mould", "rót kim loại vào khuôn"),
       ("Pressing a blank in a die", "ép phôi trong khuôn dập")], 1,
      "AM builds the part by adding material, one layer at a time.",
      "Bồi đắp xây chi tiết bằng cách thêm vật liệu, mỗi lần một lớp."),
    Q("In L-PBF, which part spreads each new layer of powder?",
      "Trong LPBF, bộ phận nào trải từng lớp bột mới?",
      [("The scanner mirror", "gương quét"),
       ("The gas nozzle", "vòi khí"),
       ("The recoater", "lưỡi gạt"),
       ("The laser source", "nguồn laser")], 2,
      "The recoater blade or roller spreads powder over the build plate.",
      "Lưỡi gạt (hoặc con lăn) trải bột lên bàn chế tạo."),
    Q("Why is the L-PBF chamber filled with argon or nitrogen?",
      "Vì sao buồng LPBF được nạp argon hoặc nitơ?",
      [("To stop hot metal oxidising", "chống ôxy hoá kim loại nóng"),
       ("To cool the laser and optics", "làm mát laser và quang học"),
       ("To make the powder flow easily", "để bột chảy dễ hơn"),
       ("To raise the chamber pressure", "tăng áp suất trong buồng")], 0,
      "Molten metal reacts with oxygen; inert gas protects it and carries fumes away.",
      "Kim loại lỏng phản ứng với ôxy; khí trơ bảo vệ nó và cuốn khói đi."),
    Q("What is a typical L-PBF layer thickness?",
      "Độ dày lớp điển hình của LPBF là bao nhiêu?",
      [("About 1–2 cm", "cỡ 1–2 cm"),
       ("About 2–5 mm", "cỡ 2–5 mm"),
       ("About 0.1–1 nm", "cỡ 0,1–1 nm"),
       ("About 20–100 µm", "cỡ 20–100 µm")], 3,
      "Typical layers are about 20–100 µm (reference value).",
      "Lớp điển hình cỡ 20–100 µm (giá trị tham khảo)."),
    Q("How does DED differ from L-PBF?",
      "DED khác LPBF ở điểm nào?",
      [("It needs no heat source at all", "không cần nguồn nhiệt nào"),
       ("It works only with plastic parts", "chỉ làm chi tiết nhựa"),
       ("Powder or wire is fed by a nozzle", "bột hoặc dây cấp qua đầu phun"),
       ("It is more accurate and smoother", "chính xác và nhẵn hơn")], 2,
      "DED feeds material through a nozzle onto a substrate; it is faster but rougher than L-PBF.",
      "DED cấp vật liệu qua đầu phun lên nền; nhanh hơn nhưng thô hơn LPBF."),
    Q("A worn turbine blade tip must be rebuilt. Which process is most suitable?",
      "Cần đắp lại đỉnh cánh tuabin bị mòn. Công nghệ nào phù hợp nhất?",
      [("DED onto the blade tip", "DED đắp lên đỉnh cánh"),
       ("Chemical milling of the tip", "phay hoá học đỉnh cánh"),
       ("Ultrasonic machining of the tip", "gia công siêu âm đỉnh cánh"),
       ("Wire EDM of the damaged tip", "cắt dây phần đỉnh hỏng")], 0,
      "Repair means adding material to an existing part — the job of DED. The other three remove material.",
      "Sửa chữa là thêm vật liệu lên chi tiết có sẵn — việc của DED. Ba phương án kia đều bóc vật liệu."),
    Q("What is a conformal cooling channel?",
      "Kênh làm mát bám dạng là gì?",
      [("A straight hole drilled through", "lỗ khoan thẳng xuyên khuôn"),
       ("A channel following the cavity", "kênh uốn theo lòng khuôn"),
       ("A groove milled on the mould face", "rãnh phay trên mặt khuôn"),
       ("A pipe welded outside the mould", "ống hàn bên ngoài khuôn")], 1,
      "It curves along the cavity at an even distance, so the moulding cools evenly.",
      "Kênh uốn theo lòng khuôn, cách đều bề mặt nên sản phẩm nguội đều."),
    Q("Why can AM build a closed, curved channel inside a part?",
      "Vì sao bồi đắp làm được kênh cong, kín bên trong chi tiết?",
      [("A small tool travels through the channel", "dao nhỏ chạy dọc trong kênh"),
       ("The channel is cut by a laser afterwards", "laser cắt kênh sau khi in"),
       ("The powder melts away from the channel", "bột tự chảy khỏi kênh"),
       ("Each layer leaves the channel area unmelted", "mỗi lớp chừa kênh không nung")], 3,
      "No tool access is needed: the channel is simply not melted in each layer; loose powder is removed later.",
      "Không cần dụng cụ tiếp cận: mỗi lớp chừa vùng kênh không nung; bột rời được lấy ra sau.", "trung-binh"),
    Q("Why are supports needed under overhangs in L-PBF?",
      "Vì sao LPBF cần chống đỡ dưới phần nhô ra?",
      [("To hold and anchor overhangs", "đỡ và neo phần nhô ra"),
       ("To make the part heavier", "để chi tiết nặng hơn"),
       ("To decorate the finished part", "trang trí chi tiết"),
       ("To speed up the laser", "để laser quét nhanh hơn")], 0,
      "Supports carry the overhang, anchor it against warping and conduct heat to the plate.",
      "Chống đỡ đỡ phần nhô, neo chống cong vênh và dẫn nhiệt xuống bàn."),
    Q("If the energy density in L-PBF is too low, the main defect is…",
      "Nếu mật độ năng lượng LPBF quá thấp, khuyết tật chính là…",
      [("round gas pores", "rỗ khí tròn"),
       ("a heat-affected zone", "vùng ảnh hưởng nhiệt"),
       ("lack of fusion", "thiếu ngấu"),
       ("a recast layer", "lớp tái đúc")], 2,
      "Powder does not fully melt, leaving irregular voids; too much energy gives round gas pores.",
      "Bột chảy không hết, để lại lỗ rỗng méo; năng lượng quá cao mới gây rỗ khí tròn.", "trung-binh"),
    Q("P = 200 W, v = 1000 mm/s, h = 0.1 mm, t = 0.03 mm. Using E = P/(v·h·t), E is about…",
      "P = 200 W, v = 1000 mm/s, h = 0,1 mm, t = 0,03 mm. Theo E = P/(v·h·t), E xấp xỉ…",
      [("6.7 J/mm³", "6,7 J/mm³"),
       ("67 J/mm³", "67 J/mm³"),
       ("667 J/mm³", "667 J/mm³"),
       ("2000 J/mm³", "2000 J/mm³")], 1,
      "E = 200 / (1000 × 0.1 × 0.03) = 200 / 3 ≈ 67 J/mm³.",
      "E = 200 / (1000 × 0,1 × 0,03) = 200 / 3 ≈ 67 J/mm³.", "trung-binh"),
    Q("A printed part with high residual stress is cut off the plate without heat treatment. What is the most likely result?",
      "Chi tiết in còn ứng suất dư lớn bị cắt khỏi bàn khi chưa nhiệt luyện. Điều gì dễ xảy ra nhất?",
      [("The pores close by themselves", "rỗ tự bịt lại"),
       ("The surface becomes smoother", "bề mặt nhẵn hơn hẳn"),
       ("The supports fall off by themselves", "chống đỡ tự rơi ra"),
       ("The part warps", "chi tiết bị cong vênh")], 3,
      "The plate restrains the stressed part; released without stress relief, it springs and warps.",
      "Bàn đang kìm chi tiết có ứng suất; cắt ra khi chưa khử ứng suất thì chi tiết bật, cong vênh.", "trung-binh"),
    Q("Which process can close internal pores in a printed part?",
      "Quá trình nào bịt được rỗ bên trong chi tiết in?",
      [("Sand blasting of the outer surface", "phun cát mặt ngoài chi tiết"),
       ("Painting with a thick epoxy coating", "sơn phủ lớp epoxy dày"),
       ("Electropolishing the outer surface", "đánh bóng điện hoá mặt ngoài"),
       ("Hot isostatic pressing (HIP)", "ép đẳng tĩnh nóng (HIP)")], 3,
      "HIP uses heat and high gas pressure to close internal pores; surface treatments do not reach inside.",
      "HIP dùng nhiệt và áp suất khí cao bịt rỗ bên trong; xử lý bề mặt không tới được bên trong."),
    Q("Mating faces of an L-PBF part need Ra ≤ 0.8 µm. What should be planned?",
      "Mặt lắp ghép của chi tiết LPBF cần Ra ≤ 0,8 µm. Cần chuẩn bị gì?",
      [("Print with thicker layers", "in với lớp dày hơn"),
       ("Add allowance, then grind", "chừa lượng dư rồi mài"),
       ("Print the part twice over", "in chi tiết hai lần"),
       ("Raise the laser power", "tăng công suất laser")], 1,
      "As-built Ra is a few to tens of µm, so precise faces must be finish-machined.",
      "Độ nhám khi mới in vài đến hàng chục µm nên mặt chính xác phải gia công tinh.", "trung-binh"),
    Q("'Anisotropy' of a printed part means…",
      "“Tính dị hướng” của chi tiết in nghĩa là…",
      [("properties vary with direction", "tính chất đổi theo hướng"),
       ("the part has no pores inside", "chi tiết không có rỗ bên trong"),
       ("the part is non-magnetic", "chi tiết không nhiễm từ"),
       ("the colour changes with light", "màu đổi theo ánh sáng")], 0,
      "Strength and ductility along the build direction (Z) can differ from those in the layer plane.",
      "Độ bền, độ dẻo theo phương xây (Z) có thể khác trong mặt lớp."),
    Q("Which pure metal is hardest to process by L-PBF with a usual infrared laser?",
      "Kim loại nguyên chất nào khó in LPBF nhất với laser hồng ngoại thông dụng?",
      [("Titanium", "titan"),
       ("Nickel", "niken"),
       ("Copper", "đồng"),
       ("Iron", "sắt")], 2,
      "Copper reflects most infrared light and conducts heat away fast, so the pool forms poorly.",
      "Đồng phản xạ phần lớn ánh sáng hồng ngoại và dẫn nhiệt đi nhanh nên khó tạo vũng chảy.", "trung-binh"),
    Q("For which part is milling better than metal AM?",
      "Chi tiết nào phay hợp hơn in 3D kim loại?",
      [("A lattice titanium implant", "cấy ghép titan dạng lưới"),
       ("A mould insert with curved channels", "lõi khuôn có kênh cong"),
       ("10 000 simple steel plates", "10 000 tấm thép đơn giản"),
       ("A one-off hollow bracket", "một giá đỡ rỗng đơn chiếc")], 2,
      "Simple solid shapes in large batches are faster and cheaper by cutting.",
      "Hình đặc đơn giản, số lượng lớn thì cắt gọt nhanh và rẻ hơn."),
    Q("What is the main benefit of DED + milling on one hybrid machine?",
      "Lợi ích chính của DED + phay trên cùng một máy lai là gì?",
      [("No heat source is needed at all", "không cần nguồn nhiệt nào"),
       ("No residual stress in the part", "chi tiết hết hẳn ứng suất dư"),
       ("The metal powder becomes cheaper", "bột kim loại rẻ hơn"),
       ("Inner faces milled before covering", "phay mặt trong trước khi kín")], 3,
      "Alternating deposit and mill lets the cutter reach faces that later become closed; one setup also saves re-clamping.",
      "Xen kẽ đắp và phay giúp dao tới được mặt sau này bị che kín; một lần gá còn tránh gá lại.", "trung-binh"),
    Q("In a 'milling + EDM' route for a hardened-steel mould, EDM is used to…",
      "Trong quy trình “phay + EDM” cho khuôn thép đã tôi, EDM dùng để…",
      [("make deep, sharp inner corners", "làm góc trong sâu, sắc"),
       ("remove most of the material fast", "bóc nhanh phần lớn vật liệu"),
       ("print the cooling channels", "in kênh làm mát"),
       ("polish non-conductive parts", "đánh bóng chi tiết không dẫn điện")], 0,
      "Milling removes the bulk; EDM reaches sharp deep corners a round cutter cannot.",
      "Phay bóc phần lớn; EDM làm góc sâu, sắc mà dao phay tròn không làm được."),
    Q("In laser-assisted machining, the laser…",
      "Trong gia công có hỗ trợ laser, tia laser…",
      [("cuts the part instead of the tool", "cắt chi tiết thay cho dao"),
       ("softens the material ahead of the tool", "nung mềm vật liệu ngay trước dao"),
       ("measures the size of the part", "đo kích thước của chi tiết"),
       ("melts powder into a new layer", "nung chảy bột thành lớp mới")], 1,
      "Local heating lowers the strength just ahead of the cutting edge, so the cutting force drops.",
      "Nung cục bộ làm giảm độ bền ngay trước lưỡi cắt nên lực cắt giảm."),
]
assert len(QS) == 20
cnt = [sum(q["answer"] == i for q in QS) for i in range(4)]
assert cnt == [5, 5, 5, 5], cnt

exam = {
    "title": "Kiểm tra: Additive Manufacturing and Hybrid Processes — 20 câu song ngữ",
    "topic": TOPIC,
    "subject_code": "gcpt-en",
    "difficulty": "de",
    "duration_minutes": 25,
    "new_topics": [TOPIC],
    "questions": QS,
}
bundle = {
    "schema": "thachlab.lesson-bundle/v1",
    "target": {"class_name": "Non-traditional Machining — Gia công phi truyền thống (song ngữ)",
               "lesson_title": "Bài 10. Additive Manufacturing and Hybrid Processes — Gia công bồi đắp và công nghệ lai"},
    "theory_title": "Additive Manufacturing and Hybrid Processes · Gia công bồi đắp và công nghệ lai",
    "theory_subtitle": "Key terms · L-PBF & DED · Deposition · Post-processing · Hybrid · 20-question test",
    "theory_html": theory,
    "worked_examples": [],
    "exam": exam,
    "raster_images": [],
}
(HERE / "bundle.json").write_text(json.dumps(bundle, ensure_ascii=False, indent=1), encoding="utf8")
print("đã ghi theory.html", len(theory), "ký tự; bundle.json", len(QS), "câu, đáp án a–d:", cnt)
