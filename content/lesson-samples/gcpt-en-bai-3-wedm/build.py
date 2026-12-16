#!/usr/bin/env python3
"""GCPT-EN – Bài 3. Wire Electrical Discharge Machining (WEDM) — bài song ngữ Anh–Việt + đề kiểm tra 20 câu.

Dùng: python3 build.py  → theory.html + bundle.json
Khuôn: content/lesson-samples/gcpt-bai-7b-sieu-am-song-ngu/build.py (khối `.tl-bi`, 🔊 `data-tl-speak`).
Số liệu kỹ thuật thống nhất với bài tiếng Việt gcpt-bai-3-wedm, ghi dạng khoảng + "tham khảo" (docs/MON-GCPT-QUY-CACH.md).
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
    """Khung nhúng video YouTube (CSS .tl-box--video/.tl-video có sẵn). Chỉ nhúng, không tải về."""
    q = "?rel=0" + (f"&amp;start={start}" if start is not None else "") + (f"&amp;end={end}" if end is not None else "")
    e = html.escape
    return (f'<div class="tl-box tl-box--video">\n'
            f'<p class="tl-label">🎬 Video · {kind_en} / {kind_vi}: {e(title_en)} — {e(title_vi)}</p>\n'
            f'<div class="tl-video"><iframe src="https://www.youtube-nocookie.com/embed/{vid}{q}" title="{e(title_en)}" '
            f'loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>\n'
            f'<div class="tl-bi"><p class="tl-bi-en" lang="en"><strong>Watch for:</strong> {watch_en}</p>'
            f'<p class="tl-bi-vi" lang="vi"><strong>Nhìn vào:</strong> {watch_vi}</p></div>\n'
            f'<p class="tl-video-nguon">Source / Nguồn: <a href="https://www.youtube.com/watch?v={vid}" target="_blank" '
            f'rel="noopener">{e(author)} (YouTube)</a></p>\n</div>')


# mp3 giọng neural (tao_giong_doc.py); thiếu file thì trang rơi về giọng máy của trình duyệt.
_AUDIO_MAN = HERE.parents[2] / "public/assets/gcpt-en/bai-3/audio.json"
AUDIO = json.loads(_AUDIO_MAN.read_text(encoding="utf-8")) if _AUDIO_MAN.exists() else {}


def speak(word):
    f = AUDIO.get(word)
    audio = f' data-tl-audio="/assets/gcpt-en/bai-3/audio/{f}"' if f else ""
    return f'<button type="button" class="tl-speak" data-tl-speak="{word}"{audio} aria-label="Nghe">🔊</button>'


def quiz(name, q_en, q_vi, opts, ok, fb_ok, fb_no):
    """opts: [(en, vi)], ok: chỉ số đáp án đúng."""
    o = [f'<div class="tl-box tl-box--think tl-check">', '<p class="tl-label">Check / Tự kiểm tra</p>',
         f'<p><strong>{q_en}</strong><br><em>{q_vi}</em></p>', '<div class="tl-quiz">']
    for i, (en, vi) in enumerate(opts):
        k = "abcd"[i]
        cls = "tl-ok" if i == ok else "tl-no"
        o.append(f'<input type="radio" name="tlgen3-{name}" id="tlgen3-{name}{k}">'
                 f'<label for="tlgen3-{name}{k}" class="tl-opt {cls}">{"ABCD"[i]}. {en} <em>({vi})</em></label>')
    o.append(f'<div class="tl-fb tl-fb--ok">{fb_ok}</div>')
    o.append(f'<div class="tl-fb tl-fb--no">{fb_no}</div>')
    o.append('</div></div>')
    return "\n".join(o)


# ---------------------------------------------------------------- hình SVG (nhãn song ngữ)
R, B, G = "#dc2626", "#0284c7", "#0f766e"   # đỏ: dây/tia lửa · xanh: nước khử ion · xanh lục: bàn máy
WP = 'fill="#94a3b8" fill-opacity="0.35" stroke="currentColor" stroke-width="1.8"'
GUIDE = 'fill="#475569" fill-opacity="0.5" stroke="currentColor" stroke-width="1.6"'
FONT = 'font-family="system-ui, sans-serif" font-size="13"'


def T(x, y, s, c="currentColor", size=12, w="400", it=False, a="start"):
    st = ' font-style="italic"' if it else ""
    return f'<text x="{x}" y="{y}" fill="{c}" font-size="{size}" font-weight="{w}" text-anchor="{a}"{st}>{s}</text>'


def ar(x1, y1, x2, y2, c, w=2.0, L=8, both=False):
    s = f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{c}" stroke-width="{w}"/>'
    s += chevron(x2, y2, x2 - x1, y2 - y1, c, w, L)
    if both:
        s += chevron(x1, y1, x1 - x2, y1 - y2, c, w, L)
    return s


def line(x1, y1, x2, y2, c="currentColor", w=1.6, dash=""):
    d = f' stroke-dasharray="{dash}"' if dash else ""
    return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{c}" stroke-width="{w}"{d}/>'


def rect(x, y, w, h, attr=WP, rx=0):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" {attr}/>'


def svg(h, label, body):
    return (f'<svg viewBox="0 0 420 {h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="{label}" {FONT}>'
            + "".join(body) + "</svg>")


def fig(s, cap):
    return f'<figure class="fig" data-tl="1">{s}<figcaption>{cap}</figcaption></figure>'


def fig1():
    """Sơ đồ máy cắt dây, nhìn nghiêng."""
    o = [rect(60, 112, 200, 50)]
    o.append(T(100, 136, "Workpiece", w="700", a="middle"))
    o.append(T(100, 152, "Phôi", it=True, a="middle"))
    o.append(rect(150, 86, 40, 24, GUIDE, 3))
    o.append(rect(150, 164, 40, 24, GUIDE, 3))
    for y1, y2 in ((30, 86), (110, 164), (188, 238)):
        o.append(line(170, y1, 170, y2, R, 2.4))
    o.append(f'<circle cx="170" cy="20" r="12" fill="none" stroke="currentColor" stroke-width="1.6"/>')
    o.append(f'<circle cx="170" cy="248" r="12" fill="none" stroke="currentColor" stroke-width="1.6"/>')
    o.append(T(150, 18, "Supply spool", size=11.5, w="700", a="end"))
    o.append(T(150, 32, "Cuộn cấp", size=11.5, it=True, a="end"))
    o.append(T(190, 246, "Take-up spool", size=11.5, w="700"))
    o.append(T(190, 260, "Cuộn thu", size=11.5, it=True))
    o.append(ar(182, 50, 182, 80, R, 1.8, 7))
    o.append(T(192, 46, "Wire runs on", c=R, w="700"))
    o.append(T(192, 60, "Dây chạy liên tục", c=R, it=True))
    o.append(T(196, 96, "Upper guide · Ống dẫn trên", size=11.5))
    o.append(T(196, 182, "Lower guide · Ống dẫn dưới", size=11.5))
    for xx, dx in ((160, -6), (180, 6)):
        o.append(line(xx, 110, xx + dx, 118, B, 1.6))
        o.append(line(xx, 164, xx + dx, 156, B, 1.6))
    o.append(T(270, 120, "Deionised water jets", c=B, size=11.5, w="700"))
    o.append(T(270, 134, "Tia nước khử ion", c=B, size=11.5, it=True))
    o.append(f'<polyline points="166,122 172,128 166,134 172,140 166,146 172,152" fill="none" stroke="{R}" stroke-width="1.6"/>')
    o.append(T(270, 150, "Sparks in the kerf", c=R, size=11.5, w="700"))
    o.append(T(270, 164, "Tia lửa trong khe cắt", c=R, size=11.5, it=True))
    o.append(ar(70, 180, 130, 180, G, 2, 8, both=True))
    o.append(T(14, 202, "X–Y table follows", c=G, size=11.5, w="700"))
    o.append(T(14, 216, "the contour", c=G, size=11.5, w="700"))
    o.append(T(14, 230, "Bàn X–Y chạy theo biên dạng", c=G, size=11.5, it=True))
    return fig(svg(268, "WEDM machine / Sơ đồ máy cắt dây", o),
               "Figure 1 / Hình 1. WEDM, side view; not to scale. — Cắt dây nhìn nghiêng; không theo tỉ lệ.")


def fig2():
    """Khe cắt và độ lệch tâm dây, nhìn từ trên."""
    o = [rect(20, 20, 150, 140), rect(250, 20, 150, 140)]
    cx, cy, rd, g = 210, 90, 24, 16
    o.append(line(cx, 14, cx, 166, "currentColor", 1.2, "6 4"))
    o.append(f'<circle cx="{cx}" cy="{cy}" r="{rd}" fill="{R}" fill-opacity="0.3" stroke="{R}" stroke-width="2"/>')
    o.append(T(95, 120, "Workpiece", w="700", a="middle"))
    o.append(T(95, 136, "Phôi", it=True, a="middle"))
    o.append(T(325, 60, "Part contour", w="700", a="middle"))
    o.append(T(325, 76, "Biên chi tiết", it=True, a="middle"))
    o.append(ar(300, 82, 254, 96, "currentColor", 1.4, 6))
    o.append(ar(cx - rd, 180, cx + rd, 180, R, 1.6, 7, both=True))
    o.append(T(cx + rd + 8, 184, "d", c=R, size=12, w="700"))
    o.append(ar(cx - rd - g, 202, cx - rd, 202, B, 1.6, 7, both=True))
    o.append(T(cx - rd + 4, 206, "g", c=B, size=12, w="700"))
    o.append(ar(cx - rd - g, 224, cx + rd + g, 224, "currentColor", 1.6, 7, both=True))
    o.append(T(cx + rd + g + 8, 228, "W = d + 2g", size=12, w="700"))
    o.append(T(14, 184, "d: wire diameter", c=R, size=11.5))
    o.append(T(14, 198, "đường kính dây", c=R, size=11.5, it=True))
    o.append(T(14, 216, "g: spark gap", c=B, size=11.5))
    o.append(T(14, 230, "khe phóng điện", c=B, size=11.5, it=True))
    o.append(T(300, 184, "W: kerf", size=11.5))
    o.append(T(300, 198, "khe cắt", size=11.5, it=True))
    o.append(ar(cx, 150, cx + rd + g - 2, 150, "currentColor", 1.4, 6))
    o.append(T(cx + 3, 144, "d/2+g", size=10.5, w="700"))
    o.append(T(14, 254, "Wire centre → contour = d/2 + g (wire offset)", size=11.5, w="700"))
    o.append(T(14, 270, "Tâm dây → biên = d/2 + g (lượng bù dây)", size=11.5, it=True))
    return fig(svg(282, "Kerf and wire offset / Khe cắt và lượng bù dây", o),
               "Figure 2 / Hình 2. Top view; gap g enlarged. — Nhìn từ trên; khe g vẽ phóng to.")


def fig3():
    """Cắt côn: ống dẫn trên lệch U–V."""
    o = [rect(60, 80, 220, 60)]
    o.append(T(100, 116, "Workpiece", w="700", a="middle"))
    o.append(T(100, 132, "Phôi", it=True, a="middle"))
    o.append(rect(196, 44, 36, 22, GUIDE, 3))
    o.append(rect(150, 154, 36, 22, GUIDE, 3))
    o.append(line(214, 66, 168, 154, R, 2.4))
    o.append(line(168, 40, 168, 190, "currentColor", 1.2, "6 4"))
    o.append(ar(170, 30, 212, 30, G, 1.8, 7))
    o.append(T(240, 30, "U–V shift of upper guide", c=G, size=11.5, w="700"))
    o.append(T(240, 44, "Ống dẫn trên lệch (U–V)", c=G, size=11.5, it=True))
    o.append(T(290, 104, "Tilted wire →", c=R, size=11.5, w="700"))
    o.append(T(290, 118, "inclined wall", c=R, size=11.5, w="700"))
    o.append(T(290, 132, "Dây nghiêng →", c=R, size=11.5, it=True))
    o.append(T(290, 146, "thành côn", c=R, size=11.5, it=True))
    return fig(svg(200, "Taper cutting / Cắt côn", o),
               "Figure 3 / Hình 3. Taper cutting. — Cắt côn.")


# ---------------------------------------------------------------- bảng thuật ngữ
GLOSSARY = [
    ("wire electrical discharge machining (WEDM)", "cắt dây tia lửa điện", "tia lửa giữa dây chạy liên tục và phôi"),
    ("brass wire", "dây đồng thau", "loại dây phổ biến nhất"),
    ("zinc-coated wire", "dây phủ kẽm", "dây có lớp phủ kẽm, cắt nhanh hơn dây đồng thau trần"),
    ("wire guide", "ống dẫn dây", "giữ dây đúng vị trí ở trên và dưới phôi"),
    ("deionised water", "nước khử ion", "nước đã lọc ion, làm điện môi"),
    ("dielectric", "điện môi", "chất lỏng cách điện trong khe"),
    ("flushing", "phun rửa", "dòng nước cuốn mạt ra khỏi khe cắt"),
    ("spark gap", "khe phóng điện", "khoảng hở nhỏ giữa dây và phôi"),
    ("kerf", "khe cắt", "rãnh dây để lại trên phôi, rộng hơn dây"),
    ("wire offset", "lượng bù dây", "khoảng cách từ tâm dây tới biên chi tiết"),
    ("start hole", "lỗ mồi", "lỗ khoan sẵn để xâu dây khi cắt biên kín bên trong"),
    ("rough cut", "cắt thô", "lượt cắt đầu, dòng lớn, chừa lượng dư"),
    ("skim cut", "cắt tinh", "lượt cắt sau, năng lượng nhỏ, bóc lớp mỏng"),
    ("taper cutting", "cắt côn", "cắt thành nghiêng bằng cách cho dây nghiêng"),
    ("recast layer", "lớp tái đúc", "lớp kim loại chảy rồi đông lại trên bề mặt cắt"),
    ("residual stress", "ứng suất dư", "ứng suất còn lại trong phôi, nhả ra khi cắt"),
    ("punch", "chày", "phần đực của khuôn dập"),
    ("die", "cối", "phần cái của khuôn dập, có lỗ"),
    ("die-sinking EDM", "EDM khuôn chìm", "EDM dùng điện cực tạo hình để khoét hốc (Bài 2)"),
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
    ("Describe a WEDM machine: wire, deionised water, guides and X–Y table.",
     "Mô tả máy cắt dây: dây, nước khử ion, ống dẫn và bàn X–Y."),
    ("Calculate the kerf width and the wire offset.",
     "Tính được bề rộng khe cắt và lượng bù dây."),
    ("Explain skim cuts, start holes, taper cutting; compare with die-sinking EDM.",
     "Giải thích cắt tinh, lỗ mồi, cắt côn; so sánh với EDM khuôn chìm."),
]))
A('''<p>Mỗi ý viết tiếng Anh trước, tiếng Việt ngay dưới. Đọc tiếng Anh, đoán nghĩa, rồi đối chiếu. Bấm 🔊 để nghe thuật ngữ. Cuối bài có đề <strong>Kiểm tra 20 câu</strong> song ngữ.</p>
</div>''')

A('<h3>I. Starting problem / Tình huống mở bài</h3>')
A(bi("A <strong>die plate</strong> of hardened tool steel, 25 mm thick, needs a through opening with sharp corners. Milling cannot do it well. The operator threads a thin brass wire through the plate; the wire “saws” along the contour.",
     "Một <strong>tấm cối</strong> thép dụng cụ đã tôi, dày 25 mm, cần lỗ thông có góc sắc. Phay khó làm được. Người thợ xâu một sợi dây đồng thau mảnh qua phôi; sợi dây “cưa” theo biên dạng."))
A(quiz("q1",
       "The thin wire does not break while it “saws” 25 mm of hardened steel. Why?",
       "Sợi dây mảnh không đứt khi “cưa” thép tôi dày 25 mm. Vì sao?",
       [("The wire is harder than hardened steel", "dây cứng hơn thép đã tôi"),
        ("Sparks remove the metal; the wire never touches it and is always renewed",
         "tia lửa bóc kim loại; dây không chạm phôi và luôn được thay mới"),
        ("The wire spins very fast like a cutting disc", "dây quay rất nhanh như đá cắt"),
        ("The wire is red-hot and melts the steel", "dây nung đỏ và làm chảy thép")],
       1,
       "<p><strong>Right.</strong> Same principle as EDM (Lesson 2): sparks across a dielectric gap.</p>"
       "<p>Cùng nguyên lý EDM (Bài 2): tia lửa qua khe điện môi. Đoạn dây bị mòn đã chạy ra khỏi vùng cắt.</p>",
       "<p>Brass is softer than hardened steel; the wire does not spin and is not heated red. Hint: what cuts, and does the wire touch the workpiece?</p>"
       "<p>Đồng thau mềm hơn thép tôi; dây không quay, cũng không nung đỏ. Gợi ý: cái gì cắt, và dây có chạm phôi không?</p>"))

A('<h3>II. Key terms / Thuật ngữ chính</h3>')
A('<p>Đọc lướt bảng một lượt; các mục sau dùng lại đúng những từ này.</p>')
A(glossary())

A('<h3>III. Principle and machine / Nguyên lý và thiết bị</h3>')
A('<p class="tl-meo">🧠 <b>Wire – Water – Table · Dây – Nước – Bàn</b></p>')
A(bi_list([
    ("<strong>Wire:</strong> thin (about 0.1–0.3 mm, reference value), usually brass or zinc-coated. It runs from the supply spool to the take-up spool, held by an upper and a lower guide.",
     "<strong>Dây:</strong> mảnh (khoảng 0,1–0,3 mm, giá trị tham khảo), thường bằng đồng thau hoặc phủ kẽm. Dây chạy từ cuộn cấp sang cuộn thu, căng giữa ống dẫn trên và ống dẫn dưới."),
    ("<strong>Water:</strong> deionised water is the dielectric. It is jetted through both guides for flushing and cools the cut.",
     "<strong>Nước:</strong> nước khử ion làm điện môi. Nước phun qua hai ống dẫn để phun rửa mạt và làm nguội vùng cắt."),
    ("<strong>Table:</strong> a CNC X–Y table moves the workpiece along the contour. The wire only runs along its own axis.",
     "<strong>Bàn:</strong> bàn X–Y điều khiển CNC mang phôi chạy theo biên dạng. Dây chỉ chạy dọc theo trục của nó."),
]))
A('<!--FIG1-->')
A(bi_list([
    ("Like die-sinking EDM: sparks, a dielectric, no cutting force, and the workpiece must conduct electricity.",
     "Giống EDM khuôn chìm: tia lửa, điện môi, không có lực cắt, và phôi phải dẫn điện."),
    ("Unlike die-sinking EDM: the tool is a plain wire, so no shaped electrode has to be made for each part.",
     "Khác EDM khuôn chìm: dụng cụ là sợi dây đơn giản, nên không phải chế tạo điện cực theo hình từng chi tiết."),
]))

A('<h4>Material removal / Cơ chế bóc vật liệu</h4>')
A(bi_list([
    ("Many short sparks per second melt and vaporise tiny craters; flushing carries them out. Poor flushing → unstable sparks, wire breakage.",
     "Rất nhiều tia lửa ngắn mỗi giây làm chảy, bốc hơi những hố nhỏ; phun rửa cuốn chúng đi. Phun rửa kém → tia lửa không ổn định, đứt dây."),
    ("Sparks also erode the wire. The wire keeps moving, so fresh wire always enters the cut and the kerf stays constant.",
     "Tia lửa cũng ăn mòn dây. Dây chạy liên tục nên luôn có đoạn mới vào vùng cắt, khe cắt giữ ổn định."),
]))
A(video("Principle", "Nguyên lý", "pBueWfzb7P0", "How Wire EDM Works", "Máy cắt dây làm việc thế nào", "wireedmguy",
        "the thin wire passes through the part without touching it; sparks in the water gap do the cutting.",
        "sợi dây mảnh đi xuyên qua phôi mà không chạm; tia lửa trong khe nước làm nhiệm vụ cắt."))

A('<h3>IV. Kerf and wire offset / Khe cắt và lượng bù dây</h3>')
A('<p><strong>🔑 The kerf is wider than the wire.</strong><br><strong>Khe cắt rộng hơn dây.</strong></p>')
A('<!--FIG2-->')
A(r'''<div class="tl-fx">
<p class="tl-fx-name">Kerf width and wire offset / Bề rộng khe cắt và lượng bù dây</p>
<p>$$W=d+2g,\qquad \text{offset}=\dfrac{d}{2}+g$$</p>
<ul class="tl-fx-def">
<li><span class="tl-sym">$W$</span><span>kerf width · bề rộng khe cắt (mm)</span></li>
<li><span class="tl-sym">$d$</span><span>wire diameter · đường kính dây (mm)</span></li>
<li><span class="tl-sym">$g$</span><span>spark gap on each side · khe phóng điện mỗi bên (a few tens of µm · vài chục µm, tham khảo)</span></li>
</ul>
</div>''')
A(quiz("q2",
       "Wire d = 0.25 mm, gap g = 0.02 mm. You cut a square hole of 20.00 mm. The wire centre path is a square of side…",
       "Dây d = 0,25 mm, khe g = 0,02 mm. Cắt lỗ vuông cạnh 20,00 mm. Đường tâm dây là hình vuông cạnh…",
       [("20.29 mm", "20,29 mm"), ("19.855 mm", "19,855 mm"), ("19.71 mm", "19,71 mm"), ("19.75 mm", "19,75 mm")],
       2,
       "<p><strong>Right.</strong> Offset = 0.125 + 0.02 = 0.145 mm on each side, inside the hole: 20.00 − 2 × 0.145 = 19.71 mm.</p>"
       "<p>Mỗi bên lệch 0,125 + 0,02 = 0,145 mm vào phía lỗ: 20,00 − 2 × 0,145 = 19,71 mm.</p>",
       "<p>A adds instead of subtracts (that is a punch). B subtracts one side only. D forgets the gap g.</p>"
       "<p>A cộng thay vì trừ (đó là đường tâm khi cắt chày). B chỉ trừ một bên. D quên khe g.</p>"))

A(bi_list([
    ("Offset to the correct side: <strong>outside</strong> the contour for a punch, <strong>inside</strong> for a die opening. The wrong side shifts each edge by 2 × (d/2 + g), so the size is wrong by 4 × (d/2 + g): a 20 mm punch with d = 0.25, g = 0.02 comes out 19.42 mm.",
     "Bù đúng phía: <strong>ra ngoài</strong> biên khi cắt chày, <strong>vào trong</strong> khi cắt lỗ cối. Bù sai phía thì mỗi cạnh lệch 2 × (d/2 + g), kích thước sai 4 × (d/2 + g): chày 20 mm với d = 0,25, g = 0,02 ra 19,42 mm."),
    ("An inner corner always has a radius of at least d/2 + g, so it is never perfectly sharp.",
     "Góc trong luôn có bán kính ít nhất d/2 + g, nên không bao giờ nhọn tuyệt đối."),
]))
A('''<div class="tl-box tl-note tl-mo-phong" data-mo-phong="gcpt-wedm-bu-day">
<p class="tl-label">🧪 Try it / Tự chỉnh: wrong offset side → wrong size</p>
<p>Punch 20 mm, wire Ø 0.25 mm: try each offset side, then switch to the die opening.</p>
<p><strong>Nhìn vào:</strong> cắt chày 20 mm, dây ø0,25 mm; thử Không bù, Lệch ra ngoài, Lệch vào trong rồi đọc kích thước. Đổi sang lỗ cối, phía bù có đổi không?</p>
<p><small>Mô phỏng chưa hiện thì tải lại trang.</small></p>
</div>''')

A('<h3>V. Rough and skim cuts / Cắt thô và cắt tinh</h3>')
A('<p class="tl-meo">🧠 <b>Rough – Skim – Skim again · Thô – Tinh – Tinh nữa</b></p>')
A(bi_list([
    ("<strong>Rough cut:</strong> high current, high speed; it leaves a small allowance on the contour.",
     "<strong>Cắt thô:</strong> dòng lớn, tốc độ cao; chừa một lượng dư nhỏ trên biên dạng."),
    ("<strong>Skim cuts:</strong> lower energy each pass; each removes a thin layer. The surface gets smoother and the recast layer thinner.",
     "<strong>Cắt tinh:</strong> năng lượng nhỏ dần qua từng lượt; mỗi lượt bóc một lớp mỏng. Bề mặt mịn hơn, lớp tái đúc mỏng hơn."),
    ("Skim cuts also correct distortion caused by residual stress released in the rough cut.",
     "Lượt tinh còn sửa lệch hình do ứng suất dư nhả ra khi cắt thô."),
    ("Each extra pass costs time: choose the number by the required accuracy and roughness.",
     "Mỗi lượt thêm tốn thời gian: số lượt tinh tuỳ độ chính xác và độ nhám yêu cầu."),
]))
A('<h4>Start hole and taper / Lỗ mồi và cắt côn</h4>')
A(bi_list([
    ("<strong>Start hole:</strong> a closed inner contour (a die opening) needs a drilled or EDM-drilled hole to thread the wire. An outer contour can start from the edge of the blank.",
     "<strong>Lỗ mồi:</strong> biên kín bên trong (lỗ cối) cần khoan hoặc khoan EDM một lỗ để xâu dây. Biên ngoài có thể bắt đầu từ mép phôi."),
    ("<strong>Taper cutting:</strong> the upper guide moves sideways from the lower guide (U–V axes), the wire tilts and cuts an inclined wall — e.g. the clearance angle of a die.",
     "<strong>Cắt côn:</strong> ống dẫn trên dịch ngang so với ống dẫn dưới (trục U–V), dây nghiêng và cắt ra thành nghiêng — ví dụ góc thoát phế liệu của cối."),
]))
A('<!--FIG3-->')
A('''<details class="tl-details tl-more">
<summary>⚙️ Parameters / Thông số ảnh hưởng</summary>
<div class="tl-scroll"><table class="tl-table tl-table--bi">
<thead><tr><th lang="en">Increase… / Tăng…</th><th lang="vi">Cutting speed · Tốc độ cắt</th><th>Surface / accuracy · Bề mặt, độ chính xác</th></tr></thead>
<tbody>
<tr><td lang="en">discharge current · dòng phóng điện</td><td lang="vi">faster · tăng</td><td>rougher, thicker recast · nhám hơn, lớp tái đúc dày hơn</td></tr>
<tr><td lang="en">number of skim cuts · số lượt cắt tinh</td><td lang="vi">longer total time · tổng thời gian dài hơn</td><td>smoother, more accurate · mịn, chính xác hơn</td></tr>
<tr><td lang="en">workpiece thickness · chiều dày phôi</td><td lang="vi">slower · chậm hơn</td><td>flushing harder · khó phun rửa hơn</td></tr>
<tr><td lang="en">flushing pressure · áp lực phun rửa</td><td lang="vi">more stable · ổn định hơn</td><td>fewer wire breaks · ít đứt dây</td></tr>
</tbody></table></div>
</details>
<details class="tl-details tl-more">
<summary>📊 Typical values / Số liệu điển hình (reference values · giá trị tham khảo)</summary>
<table class="tl-table">
<thead><tr><th>Quantity / Đại lượng</th><th>Range / Khoảng</th></tr></thead>
<tbody>
<tr><td>Wire diameter · đường kính dây</td><td>about 0.1–0.3 mm · khoảng 0,1–0,3 mm</td></tr>
<tr><td>Spark gap g · khe phóng điện</td><td>a few tens of µm · vài chục µm</td></tr>
<tr><td>Thickness · chiều dày cắt</td><td>up to a few hundred mm on large machines · đến vài trăm mm trên máy lớn</td></tr>
<tr><td>Accuracy · độ chính xác</td><td>a few µm to over ten µm after several skim cuts · vài µm đến hơn chục µm sau nhiều lượt tinh</td></tr>
<tr><td>Roughness after skim cuts · độ nhám sau cắt tinh</td><td>below 1 µm Ra is possible · dưới 1 µm Ra là đạt được</td></tr>
<tr><td>Cutting rate · tốc độ cắt</td><td>tens to hundreds of mm² per minute · vài chục đến vài trăm mm²/phút</td></tr>
<tr><td>Taper angle · góc côn</td><td>about ±15–30° depending on the machine · khoảng ±15–30° tuỳ máy (tham khảo)</td></tr>
</tbody></table>
<p>Exact values depend on the machine, wire and material; check the machine catalogue. / Số cụ thể tuỳ máy, dây, vật liệu; xem catalô máy.</p>
</details>''')

A('<h3>VI. Materials and surface / Vật liệu và bề mặt</h3>')
A(bi_list([
    ("<strong>Can cut:</strong> any conductive material, whatever its hardness — hardened tool steel, tungsten carbide, titanium, copper.",
     "<strong>Cắt được:</strong> mọi vật liệu dẫn điện, bất kể độ cứng — thép dụng cụ đã tôi, hợp kim cứng (carbide), titan, đồng."),
    ("<strong>Cannot cut:</strong> non-conductive materials such as glass, most ceramics and plastics.",
     "<strong>Không cắt được:</strong> vật liệu không dẫn điện như kính, phần lớn gốm, nhựa."),
    ("<strong>Surface:</strong> a thin recast layer and a small heat-affected zone remain, thinner after skim cuts. Parts under fatigue load need it polished off.",
     "<strong>Bề mặt:</strong> vẫn còn lớp tái đúc mỏng và vùng ảnh hưởng nhiệt nhỏ, mỏng hơn sau cắt tinh. Chi tiết chịu mỏi cần đánh bóng bỏ lớp này."),
]))
A('''<details class="tl-details tl-more">
<summary>⚠️ Carbide note / Lưu ý với hợp kim cứng</summary>''')
A(bi("Deionised water can leach the cobalt binder from the surface of tungsten carbide, leaving it weak; use a suitable generator setting and water treatment.",
     "Nước khử ion có thể “rửa” mất chất kết dính cobalt ở lớp mặt hợp kim cứng, làm bề mặt yếu; cần chế độ điện và xử lý nước phù hợp."))
A('</details>')

A('<h3>VII. WEDM vs die-sinking EDM / So sánh với EDM khuôn chìm</h3>')
A('''<div class="tl-scroll"><table class="tl-table tl-table--bi">
<thead><tr><th>Criterion · Tiêu chí</th><th lang="en">Die-sinking EDM · EDM khuôn chìm</th><th lang="en">WEDM · Cắt dây</th></tr></thead>
<tbody>
<tr><td>Tool · Dụng cụ</td><td>shaped electrode · điện cực tạo hình</td><td>plain wire · sợi dây</td></tr>
<tr><td>Shapes · Hình làm được</td><td>blind cavities · hốc có đáy</td><td>through profiles · biên dạng xuyên suốt</td></tr>
<tr><td>Tool wear · Mòn dụng cụ</td><td>must be compensated · phải bù</td><td>fresh wire all the time · dây luôn mới</td></tr>
<tr><td>Dielectric · Điện môi</td><td>oil · dầu</td><td>deionised water · nước khử ion</td></tr>
</tbody></table></div>''')
A(bi_list([
    ("<strong>Advantages:</strong> no cutting force, so thin parts do not bend; hardness does not matter; high accuracy; punch and die from one program.",
     "<strong>Ưu điểm:</strong> không lực cắt nên chi tiết mỏng không cong; độ cứng không cản; chính xác cao; chày và cối từ cùng một chương trình."),
    ("<strong>Limitations:</strong> conductive materials and through profiles only; slower than laser or punching; thin recast layer; wire is consumed.",
     "<strong>Nhược điểm:</strong> chỉ vật liệu dẫn điện, chỉ biên dạng xuyên suốt; chậm hơn laser hay dập; còn lớp tái đúc mỏng; tốn dây."),
    ("<strong>Applications:</strong> punches and dies, gauges, cams, extrusion dies, electrodes for die-sinking EDM.",
     "<strong>Ứng dụng:</strong> chày, cối khuôn dập; dưỡng kiểm; cam; khuôn ép đùn; điện cực cho EDM khuôn chìm."),
]))
A(video("In the shop", "Gia công thực tế", "KDFkRl-FHEM", "Machining 15 Flawless Parts Using a Brass Wire",
        "Cắt 15 miếng ghép khuôn bằng dây đồng thau", "TITANS of CNC MACHINING",
        "the operator threads the brass wire, then the rough pass and the next passes cut mould inserts from one plate.",
        "người thợ xâu dây đồng thau, rồi lượt cắt thô và các lượt sau cắt các miếng ghép khuôn từ một tấm phôi.",
        start=82, end=291))

A('<h3>VIII. Traps and choice / Bẫy và lựa chọn</h3>')
A('''<div class="tl-trap">
<h4>Trap 1 / Bẫy 1: “Wire EDM can make any shape”</h4>''')
A(bi("The wire passes right through the workpiece, so it cannot stop at a depth and leave a bottom. Blind cavities need die-sinking EDM or milling.",
     "Dây xuyên suốt phôi nên không dừng ở một độ sâu để chừa đáy được. Hốc có đáy dùng EDM khuôn chìm hoặc phay."))
A('</div>')
A('''<div class="tl-trap">
<h4>Trap 2 / Bẫy 2: “One pass is enough”</h4>''')
A(bi("One rough cut is fast but rough, and the part may be distorted by residual stress. Precision parts need a rough cut plus skim cuts.",
     "Một lượt thô thì nhanh nhưng nhám, chi tiết còn có thể lệch do ứng suất dư. Chi tiết chính xác cần cắt thô rồi cắt tinh."))
A('</div>')
A(quiz("q3",
       "A square pocket 8 mm deep with a closed bottom is needed in hardened steel. Can WEDM make it?",
       "Cần khoét một hốc vuông sâu 8 mm, đáy kín, trên thép đã tôi. Cắt dây làm được không?",
       [("Yes, with more skim cuts", "được, chỉ cần thêm lượt cắt tinh"),
        ("Yes, if the current is raised", "được, nếu tăng dòng"),
        ("No, hardened steel does not conduct", "không, vì thép tôi không dẫn điện"),
        ("No, the wire passes right through the part", "không, vì dây xuyên suốt chiều dày phôi")],
       3,
       "<p><strong>Right.</strong> A blind pocket is a job for die-sinking EDM. / Hốc có đáy dùng EDM khuôn chìm.</p>",
       "<p>Passes or current cannot change the geometry: the wire goes through. Hardened steel still conducts.</p>"
       "<p>Số lượt hay dòng không đổi được hình học: dây đi xuyên suốt. Thép tôi vẫn dẫn điện.</p>"))

A('<h4>Choose or not / Chọn hay không chọn</h4>')
A('''<div class="tl-box tl-note">
<p class="tl-label">🧭 When to choose WEDM / Khi nào chọn cắt dây (nối Bài 11)</p>''')
A(bi_list([
    ("<strong>Choose</strong> for through profiles in hard conductive material that need high accuracy: punches, dies, gauges, cams, thin parts, tapered openings.",
     "<strong>Chọn</strong> cho biên dạng xuyên suốt trên vật liệu dẫn điện cứng, cần chính xác cao: chày, cối, dưỡng, cam, chi tiết mỏng, lỗ có côn."),
    ("<strong>Do not choose</strong> for blind cavities, non-conductive materials, or large batches of thin sheet parts with loose tolerances (punching or laser is cheaper and faster).",
     "<strong>Không chọn</strong> cho hốc có đáy, vật liệu không dẫn điện, hoặc tấm mỏng số lượng lớn, dung sai rộng (dập hoặc laser rẻ và nhanh hơn)."),
]))
A('</div>')
A(quiz("q4",
       "A gauge of hardened steel, 6 mm thick, complex profile, tight tolerance, one piece. Best choice?",
       "Dưỡng kiểm bằng thép đã tôi, dày 6 mm, biên dạng phức tạp, dung sai nhỏ, làm một chiếc. Chọn gì?",
       [("Wire EDM with skim cuts", "cắt dây, có cắt tinh"),
        ("Laser cutting", "cắt laser"),
        ("Milling with an HSS cutter", "phay bằng dao thép gió"),
        ("Ultrasonic machining", "gia công siêu âm")],
       0,
       "<p><strong>Right.</strong> Conductive, hard, through profile, high accuracy → WEDM.</p>"
       "<p>Dẫn điện, cứng, xuyên suốt, chính xác cao → cắt dây.</p>",
       "<p>Laser leaves a heat-affected zone and lower accuracy; HSS cannot cut hardened steel well; USM is for brittle, non-conductive parts.</p>"
       "<p>Laser để lại vùng ảnh hưởng nhiệt, kém chính xác hơn; dao thép gió khó cắt thép tôi; USM dành cho vật liệu giòn không dẫn điện.</p>"))

A('''<details class="tl-details tl-more">
<summary>⚠️ Safety / An toàn</summary>''')
A(bi_list([
    ("The generator uses high voltage near water: never open covers or reach into the work area while it is powered.",
     "Bộ phát có điện áp cao cạnh nước: không mở nắp, không thò tay vào vùng cắt khi đang cấp điện."),
    ("A broken wire can whip out: keep the door closed and wear safety glasses when threading.",
     "Dây đứt có thể văng: đóng cửa máy, đeo kính bảo hộ khi xâu dây."),
    ("Sludge and used filters contain metal particles: dispose of them as industrial waste.",
     "Bùn mạt và lõi lọc đã dùng chứa hạt kim loại: xử lý như chất thải công nghiệp."),
]))
A('</details>')

A('<h3>IX. Say it back / Trả bài</h3>')
A('''<div class="tl-box tl-box--think tl-check">
<p class="tl-label">🎤 Answer aloud, then open / Nói thành lời rồi mới mở</p>
<details class="tl-details"><summary>Main parts of a WEDM machine? · Các bộ phận chính của máy cắt dây?</summary>
<p>Wire – Water – Table: a running wire, deionised water as dielectric, a CNC X–Y table.</p>
<p>Dây – Nước – Bàn: dây chạy liên tục, nước khử ion làm điện môi, bàn X–Y điều khiển CNC.</p></details>
<details class="tl-details"><summary>Kerf width and wire offset? · Bề rộng khe cắt và lượng bù dây?</summary>
<p>W = d + 2g; offset = d/2 + g.</p></details>
<details class="tl-details"><summary>Why rough cut, then skim cuts? · Vì sao cắt thô rồi cắt tinh?</summary>
<p>Rough is fast and leaves an allowance; skim cuts give finish and accuracy and correct distortion.</p>
<p>Thô nhanh, chừa dư; tinh cho bề mặt mịn, chính xác và sửa lệch do ứng suất dư.</p></details>
<details class="tl-details"><summary>WEDM or die-sinking EDM? · Cắt dây hay EDM khuôn chìm?</summary>
<p>Through profile → WEDM. Blind cavity → die-sinking EDM. / Xuyên suốt → cắt dây. Có đáy → EDM khuôn chìm.</p></details>
</div>
<div class="tl-box tl-box--rule tl-keep">
<p class="tl-label">Take away / Mang về</p>
<ul>
<li>Sparks cut, the wire never touches and is always fresh.<br><em>Tia lửa cắt, dây không chạm phôi và luôn mới.</em></li>
<li>W = d + 2g; offset d/2 + g to the correct side.<br><em>W = d + 2g; bù d/2 + g đúng phía.</em></li>
<li>Rough – Skim – Skim again.<br><em>Thô – Tinh – Tinh nữa.</em></li>
<li>Through → wire; blind → die-sinking EDM.<br><em>Xuyên suốt → dây; có đáy → EDM khuôn chìm.</em></li>
</ul>
</div>''')

theory = "\n".join(H)
for tag, f in (("<!--FIG1-->", fig1), ("<!--FIG2-->", fig2), ("<!--FIG3-->", fig3)):
    assert theory.count(tag) == 1, tag
    theory = theory.replace(tag, f())
assert "<!--FIG" not in theory
(HERE / "theory.html").write_text(theory, encoding="utf8")

# ---------------------------------------------------------------- đề kiểm tra 20 câu
TOPIC = "GCPT-EN Bài 3: Cắt dây tia lửa điện (WEDM)"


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
    Q("In WEDM, what removes material from the workpiece?",
      "Trong cắt dây, thứ gì bóc vật liệu khỏi phôi?",
      [("Electric sparks across the gap", "tia lửa điện qua khe hở"),
       ("Friction of the moving wire", "ma sát của dây đang chạy"),
       ("The cutting force of the wire", "lực cắt của sợi dây"),
       ("Abrasive grains in the water", "hạt mài trong nước")], 0,
      "Each spark melts and vaporises a tiny crater; the wire never touches the workpiece.",
      "Mỗi tia lửa làm chảy và bốc hơi một hố nhỏ; dây không chạm phôi."),
    Q("Which material can WEDM NOT cut?",
      "Vật liệu nào cắt dây KHÔNG cắt được?",
      [("Hardened tool steel", "thép dụng cụ đã tôi"),
       ("Tungsten carbide", "hợp kim cứng (carbide)"),
       ("Titanium alloy", "hợp kim titan"),
       ("Alumina ceramic", "gốm alumina")], 3,
      "WEDM needs a conductive workpiece; alumina is an insulator. Hardness does not matter.",
      "Cắt dây cần phôi dẫn điện; gốm alumina cách điện. Độ cứng không quan trọng."),
    Q("What is the most common wire material?",
      "Dây cắt thường làm bằng vật liệu nào nhất?",
      [("Nylon", "nylon"),
       ("Brass", "đồng thau"),
       ("Cast iron", "gang"),
       ("Glass fibre", "sợi thuỷ tinh")], 1,
      "Brass wire, plain or zinc-coated, is the most common; the wire must conduct electricity.",
      "Dây đồng thau, trần hoặc phủ kẽm, là phổ biến nhất; dây phải dẫn điện."),
    Q("The typical wire diameter is about…",
      "Đường kính dây cắt thường vào khoảng…",
      [("1–3 mm", "1–3 mm"),
       ("5–10 mm", "5–10 mm"),
       ("0.1–0.3 mm", "0,1–0,3 mm"),
       ("0.001–0.003 mm", "0,001–0,003 mm")], 2,
      "About 0.1–0.3 mm (reference value); 0.25 mm is very common.",
      "Khoảng 0,1–0,3 mm (giá trị tham khảo); dây 0,25 mm rất phổ biến."),
    Q("Which dielectric do most WEDM machines use?",
      "Phần lớn máy cắt dây dùng điện môi nào?",
      [("Compressed air", "khí nén"),
       ("Hydraulic oil", "dầu thuỷ lực"),
       ("Salt water", "nước muối"),
       ("Deionised water", "nước khử ion")], 3,
      "Deionised water is the dielectric; salt water conducts too well. Die-sinking EDM usually uses oil.",
      "Nước khử ion làm điện môi; nước muối dẫn điện quá tốt. EDM khuôn chìm thường dùng dầu."),
    Q("Why does the wire run continuously from spool to spool?",
      "Vì sao dây phải chạy liên tục từ cuộn này sang cuộn kia?",
      [("So fresh wire always enters the cut", "luôn có dây mới vào vùng cắt"),
       ("To cut the workpiece by friction", "để cắt phôi bằng ma sát"),
       ("To pump the water into the kerf", "để bơm nước vào khe cắt"),
       ("To cool the CNC table and guides", "để làm mát bàn CNC và ống dẫn")], 0,
      "Sparks erode the wire; worn wire leaves the cut, so the kerf stays constant.",
      "Tia lửa ăn mòn dây; đoạn mòn rời vùng cắt nên khe cắt giữ ổn định."),
    Q("Wire diameter d, spark gap g on each side. The kerf width W is…",
      "Dây đường kính d, khe phóng điện g mỗi bên. Bề rộng khe cắt W là…",
      [("W = d", "W = d"),
       ("W = d + 2g", "W = d + 2g"),
       ("W = d + g", "W = d + g"),
       ("W = 2d + g", "W = 2d + g")], 1,
      "The gap lies on both sides of the wire.",
      "Khe phóng điện nằm ở cả hai bên dây."),
    Q("d = 0.25 mm, g = 0.02 mm. The kerf width is…",
      "d = 0,25 mm, g = 0,02 mm. Bề rộng khe cắt là…",
      [("0.25 mm", "0,25 mm"),
       ("0.27 mm", "0,27 mm"),
       ("0.29 mm", "0,29 mm"),
       ("0.31 mm", "0,31 mm")], 2,
      "W = 0.25 + 2 × 0.02 = 0.29 mm.",
      "W = 0,25 + 2 × 0,02 = 0,29 mm.", "trung-binh"),
    Q("The wire offset (distance from wire centre to part contour) equals…",
      "Lượng bù dây (khoảng cách từ tâm dây tới biên chi tiết) bằng…",
      [("d + g", "d + g"),
       ("d + 2g", "d + 2g"),
       ("d/2 + 2g", "d/2 + 2g"),
       ("d/2 + g", "d/2 + g")], 3,
      "Half the wire plus one spark gap.",
      "Nửa đường kính dây cộng một khe phóng điện.", "trung-binh"),
    Q("A square punch of 10.00 mm is cut with d = 0.20 mm, g = 0.03 mm. The wire centre path is a square of side…",
      "Cắt chày vuông cạnh 10,00 mm với d = 0,20 mm, g = 0,03 mm. Đường tâm dây là hình vuông cạnh…",
      [("10.26 mm", "10,26 mm"),
       ("9.74 mm", "9,74 mm"),
       ("10.13 mm", "10,13 mm"),
       ("10.20 mm", "10,20 mm")], 0,
      "For a punch the wire stays outside: offset = 0.10 + 0.03 = 0.13 mm; 10.00 + 2 × 0.13 = 10.26 mm.",
      "Cắt chày thì dây nằm ngoài: lượng bù = 0,10 + 0,03 = 0,13 mm; 10,00 + 2 × 0,13 = 10,26 mm.", "trung-binh"),
    Q("Why is a start hole needed when cutting a die opening?",
      "Vì sao cắt lỗ cối cần lỗ mồi?",
      [("To cool the workpiece before cutting", "để làm nguội phôi trước khi cắt"),
       ("To thread the wire inside the contour", "để xâu dây vào trong biên kín"),
       ("To release residual stress", "để giải phóng ứng suất dư"),
       ("To measure the plate thickness", "để đo chiều dày tấm")], 1,
      "A closed inner contour cannot be reached from the edge, so the wire is threaded through a drilled hole.",
      "Biên kín bên trong không vào được từ mép phôi nên phải xâu dây qua lỗ khoan sẵn."),
    Q("What is the main purpose of skim cuts?",
      "Mục đích chính của các lượt cắt tinh là gì?",
      [("To shorten the total machining time", "rút ngắn tổng thời gian gia công"),
       ("To make the kerf much wider", "làm khe cắt rộng hơn nhiều"),
       ("Better finish and accuracy", "bề mặt mịn hơn và chính xác hơn"),
       ("To cut a tapered wall", "cắt ra thành côn")], 2,
      "Skim cuts remove thin layers with low energy; they add time but improve the surface and accuracy.",
      "Cắt tinh bóc lớp mỏng với năng lượng nhỏ; tốn thêm thời gian nhưng bề mặt mịn và chính xác hơn."),
    Q("Compared with the rough cut, the discharge energy in skim cuts is…",
      "So với lượt cắt thô, năng lượng phóng điện ở lượt cắt tinh…",
      [("higher", "lớn hơn"),
       ("the same", "bằng nhau"),
       ("zero", "bằng không"),
       ("lower", "nhỏ hơn")], 3,
      "Lower energy gives smaller craters, a smoother surface and a thinner recast layer.",
      "Năng lượng nhỏ cho hố nhỏ hơn, bề mặt mịn hơn, lớp tái đúc mỏng hơn."),
    Q("After the rough cut, a hardened part moves slightly out of shape. The main cause is…",
      "Sau lượt cắt thô, chi tiết đã tôi bị lệch hình nhẹ. Nguyên nhân chính là…",
      [("released residual stress", "ứng suất dư nhả ra"),
       ("a worn upper wire guide", "ống dẫn dây bị mòn"),
       ("too cold deionised water", "nước khử ion quá lạnh"),
       ("a too thin brass wire", "dây quá mảnh")], 0,
      "Removing material releases residual stress in the hardened blank; skim cuts correct the shape.",
      "Cắt bớt vật liệu làm ứng suất dư trong phôi tôi nhả ra; lượt tinh sửa lại hình.", "trung-binh"),
    Q("How does a WEDM machine cut a tapered wall?",
      "Máy cắt dây cắt thành côn bằng cách nào?",
      [("By tilting the workpiece by hand", "nghiêng phôi bằng tay"),
       ("By shifting the upper guide (U–V)", "dịch ống dẫn trên (U–V)"),
       ("By using a conical wire", "dùng dây có dạng hình côn"),
       ("By raising the current", "tăng dòng phóng điện")], 1,
      "The upper guide moves sideways relative to the lower guide, so the wire tilts.",
      "Ống dẫn trên dịch ngang so với ống dẫn dưới nên dây nghiêng."),
    Q("Why can WEDM not make a perfectly sharp inner corner?",
      "Vì sao cắt dây không tạo được góc trong nhọn tuyệt đối?",
      [("The water pressure rounds it", "áp lực nước làm tròn góc"),
       ("The table cannot stop in time", "bàn máy không dừng kịp"),
       ("The wire is round, with a gap", "dây tròn, có khe hở bao quanh"),
       ("The recast layer fills it", "lớp tái đúc lấp đầy góc")], 2,
      "The wire is round and has a gap around it, so the smallest inner radius is d/2 + g.",
      "Dây tròn và có khe bao quanh nên bán kính góc trong nhỏ nhất là d/2 + g.", "trung-binh"),
    Q("Which feature needs die-sinking EDM instead of WEDM?",
      "Chi tiết nào cần EDM khuôn chìm thay cho cắt dây?",
      [("A through profile of a punch", "biên dạng xuyên suốt của chày"),
       ("A die opening with a taper", "lỗ cối có góc côn"),
       ("A gear profile in a 30 mm plate", "biên dạng bánh răng trên tấm 30 mm"),
       ("A blind cavity with a flat bottom", "hốc kín có đáy phẳng")], 3,
      "The wire passes right through the part; a bottom needs a shaped electrode.",
      "Dây xuyên suốt phôi; hốc có đáy cần điện cực tạo hình.", "trung-binh"),
    Q("A main advantage of WEDM over die-sinking EDM is that…",
      "Một ưu điểm chính của cắt dây so với EDM khuôn chìm là…",
      [("no shaped electrode is needed", "không cần điện cực tạo hình"),
       ("it cuts non-conductive parts", "cắt được phôi không dẫn điện"),
       ("it leaves no recast layer", "không để lại lớp tái đúc"),
       ("it needs no dielectric", "không cần điện môi")], 0,
      "A plain wire replaces the shaped electrode; both processes need a conductive part, a dielectric, and both leave a recast layer.",
      "Sợi dây thay cho điện cực tạo hình; cả hai đều cần phôi dẫn điện, điện môi và đều để lại lớp tái đúc."),
    Q("Which statement about the WEDM surface is correct?",
      "Phát biểu nào đúng về bề mặt sau cắt dây?",
      [("It has no heat effect at all", "hoàn toàn không chịu ảnh hưởng nhiệt"),
       ("A thin recast layer may remain", "có thể còn lớp tái đúc mỏng"),
       ("It is hardened 5 mm deep", "được tôi cứng sâu 5 mm"),
       ("It is plated with thick brass", "được phủ một lớp đồng thau dày")], 1,
      "Sparks melt the surface; a thin recast layer remains, thinner after skim cuts. Fatigue parts need it polished off.",
      "Tia lửa làm chảy bề mặt; còn lớp tái đúc mỏng, mỏng hơn sau cắt tinh. Chi tiết chịu mỏi cần đánh bóng bỏ đi."),
    Q("Die plate: hardened steel, 25 mm thick, complex through-opening, small even clearance, one piece. Best process?",
      "Tấm cối: thép đã tôi, dày 25 mm, lỗ thông biên dạng phức tạp, khe hở nhỏ đều, làm một bộ. Chọn phương pháp nào?",
      [("Laser cutting", "cắt laser"),
       ("Milling with HSS", "phay bằng dao thép gió"),
       ("Wire EDM", "cắt dây"),
       ("Punching", "đột dập")], 2,
      "Conductive, hard, through profile, high accuracy, single piece → WEDM. Laser loses accuracy at 25 mm; HSS cannot cut hardened steel; punching would need a die that does not exist yet.",
      "Dẫn điện, cứng, xuyên suốt, chính xác cao, một bộ → cắt dây. Laser kém chính xác ở 25 mm; dao thép gió không cắt nổi thép tôi; đột dập lại cần chính cái cối chưa có.", "trung-binh"),
]
assert len(QS) == 20
# Xáo vị trí đáp án (tránh chu kỳ ABCD): đổi chỗ phương án đúng với phương án ở vị trí đích, nội dung không đổi.
POS = [2, 0, 3, 1, 1, 3, 0, 2, 0, 2, 3, 1, 3, 0, 2, 1, 0, 3, 2, 1]
for q, t in zip(QS, POS):
    a = q["answer"]
    q["options"][a], q["options"][t] = q["options"][t], q["options"][a]
    q["answer"] = t
cnt = [sum(q["answer"] == i for q in QS) for i in range(4)]
assert cnt == [5, 5, 5, 5], cnt

exam = {
    "title": "Kiểm tra: Wire Electrical Discharge Machining (WEDM) — 20 câu song ngữ",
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
               "lesson_title": "Bài 3. Wire Electrical Discharge Machining (WEDM) — Cắt dây tia lửa điện"},
    "theory_title": "Wire EDM · Cắt dây tia lửa điện",
    "theory_subtitle": "Key terms · Principle · Kerf & wire offset · Rough & skim cuts · WEDM vs EDM · 20-question test",
    "theory_html": theory,
    "worked_examples": [],
    "exam": exam,
    "raster_images": [],
}
(HERE / "bundle.json").write_text(json.dumps(bundle, ensure_ascii=False, indent=1), encoding="utf8")
print("đã ghi theory.html", len(theory), "ký tự; bundle.json", len(QS), "câu, đáp án a–d:", cnt)
