#!/usr/bin/env python3
"""GCPT-EN – Bài 5. Laser Beam Machining (LBM) — bài song ngữ Anh–Việt + đề kiểm tra 20 câu.

Dùng: python3 build.py  → theory.html + bundle.json
Song ngữ theo khuôn `.tl-bi` (EN trái | VI phải trên màn rộng, xếp dọc trên điện thoại; CSS sẵn trong globals.css).
Số liệu kỹ thuật thống nhất với Bài 5 tiếng Việt (gcpt-bai-5-laser), ghi dạng khoảng + "tham khảo"
(docs/MON-GCPT-QUY-CACH.md). Phiếu nhóm và câu tự luận mẫu để ở bài tiếng Việt.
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
_AUDIO_MAN = HERE.parents[2] / "public/assets/gcpt-en/bai-5/audio.json"
AUDIO = json.loads(_AUDIO_MAN.read_text(encoding="utf-8")) if _AUDIO_MAN.exists() else {}


def speak(word):
    f = AUDIO.get(word)
    audio = f' data-tl-audio="/assets/gcpt-en/bai-5/audio/{f}"' if f else ""
    return f'<button type="button" class="tl-speak" data-tl-speak="{word}"{audio} aria-label="Nghe">🔊</button>'


def quiz(name, q_en, q_vi, opts, ok, fb_ok, fb_no):
    """opts: [(en, vi)], ok: chỉ số đáp án đúng."""
    o = [f'<div class="tl-box tl-box--think tl-check">', '<p class="tl-label">Check / Tự kiểm tra</p>',
         f'<p><strong>{q_en}</strong><br><em>{q_vi}</em></p>', '<div class="tl-quiz">']
    for i, (en, vi) in enumerate(opts):
        k = "abcd"[i]
        cls = "tl-ok" if i == ok else "tl-no"
        o.append(f'<input type="radio" name="tlgen5-{name}" id="tlgen5-{name}{k}">'
                 f'<label for="tlgen5-{name}{k}" class="tl-opt {cls}">{"ABCD"[i]}. {en} <em>({vi})</em></label>')
    o.append(f'<div class="tl-fb tl-fb--ok">{fb_ok}</div>')
    o.append(f'<div class="tl-fb tl-fb--no">{fb_no}</div>')
    o.append('</div></div>')
    return "\n".join(o)


# ---------------------------------------------------------------- hình SVG (nhãn song ngữ)
R, O, B = "#dc2626", "#ea580c", "#2563eb"
SOLID = 'fill="#94a3b8" fill-opacity="0.4" stroke="currentColor" stroke-width="1.8"'
PLATE = 'fill="#94a3b8" fill-opacity="0.3" stroke="currentColor" stroke-width="1.8"'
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
    """Đầu cắt laser: chùm song song → thấu kính → hội tụ trên mặt phôi; khí trợ thổi kim loại lỏng."""
    o = []
    # chùm song song
    o.append(f'<rect x="138" y="10" width="24" height="58" fill="{R}" fill-opacity="0.35"/>')
    o.append(ar(150, 14, 150, 58, R))
    o.append(T(200, 28, "Laser beam", c=R, w="700"))
    o.append(T(200, 44, "Chùm laser song song", c=R, it=True))
    # thấu kính
    o.append(f'<ellipse cx="150" cy="76" rx="34" ry="7" fill="#7dd3fc" fill-opacity="0.5" stroke="currentColor" stroke-width="1.6"/>')
    o.append(T(200, 74, "Focusing lens", w="700"))
    o.append(T(200, 90, "Thấu kính hội tụ", it=True))
    # chùm hội tụ
    o.append(poly([(138, 83), (162, 83), (151, 176), (149, 176)], f'fill="{R}" fill-opacity="0.35" stroke="none"'))
    # đầu phun (hai thành)
    o.append(poly([(112, 104), (128, 104), (145, 160), (137, 160)], SOLID))
    o.append(poly([(172, 104), (188, 104), (163, 160), (155, 160)], SOLID))
    o.append(T(200, 124, "Nozzle", w="700"))
    o.append(T(200, 140, "Đầu phun", it=True))
    # khí trợ
    o.append(ar(70, 96, 118, 112, B))
    o.append(T(8, 84, "Assist gas", c=B, w="700"))
    o.append(T(8, 100, "Khí trợ", c=B, it=True))
    o.append(ar(150, 120, 150, 152, B, w=1.6, L=7))
    # phôi với rãnh cắt
    o.append(f'<rect x="40" y="176" width="106" height="30" {PLATE}/>')
    o.append(f'<rect x="154" y="176" width="106" height="30" {PLATE}/>')
    o.append(f'<circle cx="150" cy="176" r="3.5" fill="{R}"/>')
    o.append(T(200, 166, "Focal spot · Điểm hội tụ", c=R, w="700"))
    o.append(T(270, 190, "Workpiece", w="700"))
    o.append(T(270, 206, "Phôi", it=True))
    # kim loại lỏng bị thổi ra
    for x, y in ((150, 216), (146, 226), (154, 234)):
        o.append(f'<circle cx="{x}" cy="{y}" r="3.2" fill="{O}"/>')
    o.append(T(170, 230, "Molten metal blown out", c=O, w="700"))
    o.append(T(170, 246, "Kim loại lỏng bị thổi ra", c=O, it=True))
    # chiều cắt
    o.append(ar(50, 226, 110, 226, "currentColor", w=1.8, L=8))
    o.append(T(40, 246, "Cutting direction", size=11.5))
    o.append(T(40, 260, "Chiều cắt", size=11.5, it=True))
    return fig(svg(268, "Laser cutting head / Sơ đồ đầu cắt laser", o),
               "Figure 1 / Hình 1. The lens focuses the beam to a small spot on the work surface; the assist gas "
               "(blue) flows through the nozzle with the beam and blows the molten metal (orange) out of the kerf. — "
               "Thấu kính hội tụ chùm thành điểm nhỏ trên mặt phôi; khí trợ (xanh) đi qua đầu phun cùng chùm, thổi "
               "kim loại lỏng (cam) ra khỏi rãnh cắt.")


def fig2():
    """Mặt cắt ngang rãnh cắt: độ côn, HAZ hai bên, xỉ bám đáy."""
    o = []
    o.append(ar(140, 4, 140, 34, R))
    o.append(T(150, 18, "Beam · Chùm tia", c=R, size=11.5))
    # hai nửa tấm, rãnh rộng ở trên, hẹp ở dưới
    o.append(poly([(30, 40), (128, 40), (134, 140), (30, 140)], PLATE))
    o.append(poly([(152, 40), (250, 40), (250, 140), (146, 140)], PLATE))
    # HAZ dọc hai thành
    haz = f'fill="{O}" fill-opacity="0.35" stroke="none"'
    o.append(poly([(114, 40), (128, 40), (134, 140), (122, 140)], haz))
    o.append(poly([(152, 40), (166, 40), (158, 140), (146, 140)], haz))
    # đường chuẩn thẳng đứng để thấy độ côn
    o.append('<line x1="128" y1="40" x2="128" y2="140" stroke="currentColor" stroke-width="1" stroke-dasharray="4 3"/>')
    # xỉ bám đáy
    for x in (128, 134, 150, 156):
        o.append(f'<circle cx="{x}" cy="146" r="4" fill="#475569"/>')
    o.append(T(262, 48, "Kerf: wider at top", w="700"))
    o.append(T(262, 64, "Rãnh cắt: rộng ở trên", it=True))
    o.append(T(262, 86, "Taper · Độ côn", w="700"))
    o.append(T(262, 102, "dashed = vertical · nét đứt = đứng", it=True, size=10.5))
    o.append(T(262, 124, "HAZ", c=O, w="700"))
    o.append(T(262, 140, "Vùng ảnh hưởng nhiệt", c=O, it=True))
    o.append(T(262, 162, "Dross", c="#475569", w="700"))
    o.append(T(262, 178, "Xỉ bám đáy", c="#475569", it=True))
    o.append(T(30, 168, "Workpiece · Phôi"))
    return fig(svg(186, "Kerf cross-section / Mặt cắt rãnh cắt", o),
               "Figure 2 / Hình 2. Cross-section of a laser cut: the kerf narrows slightly with depth (taper), a thin "
               "heat-affected zone (orange) lines both walls, and dross may stick to the bottom edge. — Mặt cắt ngang "
               "vết cắt laser: rãnh hẹp dần theo chiều dày (độ côn), vùng ảnh hưởng nhiệt mỏng (cam) dọc hai thành, "
               "xỉ có thể bám ở mép dưới.")


# ---------------------------------------------------------------- bảng thuật ngữ
GLOSSARY = [
    ("laser beam machining (LBM)", "gia công bằng tia laser", "bóc vật liệu bằng nhiệt của chùm hội tụ"),
    ("wavelength", "bước sóng", "quyết định vật liệu hấp thụ tốt hay kém"),
    ("focusing lens", "thấu kính hội tụ", "dồn chùm thành điểm nhỏ"),
    ("focal spot", "điểm hội tụ", "chỗ chùm nhỏ nhất"),
    ("power density", "mật độ công suất", "W/cm², còn gọi cường độ"),
    ("CO₂ laser", "laser CO₂", "10,6 µm; phi kim, thép tấm"),
    ("fiber laser", "laser sợi quang", "≈ 1,06 µm; kim loại tấm"),
    ("Nd:YAG laser", "laser Nd:YAG", "1,064 µm; hay chạy xung"),
    ("pulsed laser", "laser xung", "phát từng xung ngắn, công suất đỉnh cao"),
    ("assist gas", "khí trợ", "thổi kim loại lỏng, bảo vệ thấu kính"),
    ("nozzle", "đầu phun", "dẫn khí trợ đồng trục với chùm"),
    ("kerf", "rãnh cắt", "khe vật liệu bị bóc đi"),
    ("taper", "độ côn", "rãnh hẹp dần theo chiều dày"),
    ("heat-affected zone (HAZ)", "vùng ảnh hưởng nhiệt", "nóng lên nhưng không chảy"),
    ("dross", "xỉ bám đáy", "kim loại đông lại ở mép dưới"),
    ("recast layer", "lớp tái đúc", "lớp chảy rồi đông trên thành lỗ"),
    ("line energy", "năng lượng đường", "E = P/v (J/mm)"),
    ("keyhole welding", "hàn lỗ khoá", "mối hàn sâu, hẹp"),
    ("laser marking", "khắc laser", "mã QR, số seri"),
    ("reflectivity", "độ phản xạ", "đồng, nhôm phản xạ mạnh"),
    ("fume extraction", "hút khói", "hút, lọc khói và bụi kim loại"),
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
    ("Explain why a focused laser beam can melt or vaporise metal.",
     "Giải thích vì sao chùm laser hội tụ làm kim loại nóng chảy hoặc bay hơi."),
    ("Compare CO₂, fiber and Nd:YAG lasers; choose the assist gas (O₂ or N₂).",
     "So sánh laser CO₂, fiber, Nd:YAG; chọn khí trợ (O₂ hay N₂)."),
    ("Describe the HAZ, dross and kerf taper, and the safety rules for lasers.",
     "Mô tả HAZ, xỉ bám đáy, độ côn rãnh cắt và các quy tắc an toàn laser."),
]))
A('''<p>Đọc câu tiếng Anh trước, đoán nghĩa, rồi đối chiếu tiếng Việt. Bấm 🔊 để nghe thuật ngữ. Cuối bài có đề <strong>Kiểm tra 20 câu</strong> song ngữ.</p>
</div>''')

A('<h3>I. Starting problem / Tình huống mở bài</h3>')
A(bi("A jet-engine turbine blade needs hundreds of cooling holes, each only a few tenths of a millimetre wide, drilled at an angle into a very hard superalloy.",
     "Cánh tuabin động cơ phản lực cần hàng trăm lỗ làm mát, mỗi lỗ chỉ cỡ vài phần mười milimét, khoan xiên trên siêu hợp kim rất cứng."))
A(bi("A drill that small breaks at once. The holes are drilled with a beam of light.",
     "Mũi khoan nhỏ như vậy gãy ngay. Người ta khoan bằng một chùm ánh sáng."))
A(quiz("q1",
       "Light has no mass. Why can it still melt or vaporise metal?",
       "Ánh sáng không có khối lượng. Vì sao nó vẫn làm kim loại nóng chảy hoặc bay hơi?",
       [("Light pushes on the metal like a mechanical force", "ánh sáng đẩy mạnh như một lực cơ học"),
        ("The metal absorbs energy focused on a tiny spot, so it heats up very fast",
         "kim loại hấp thụ năng lượng dồn vào điểm rất nhỏ nên nóng lên cực nhanh"),
        ("Light dissolves the metal chemically", "ánh sáng hoà tan kim loại"),
        ("The laser makes electric sparks on the metal", "laser tạo tia lửa điện trên kim loại")],
       1,
       "<p><strong>Right.</strong> Same power, smaller spot → more watts on each cm². That is the key to LBM.</p>"
       "<p>Cùng công suất, điểm càng nhỏ thì năng lượng trên mỗi cm² càng lớn. Đó là chìa khoá của laser.</p>",
       "<p>The force of light is far too small to remove metal; the mechanism is heat.</p>"
       "<p>Lực của ánh sáng quá nhỏ để bóc kim loại; cơ chế là nhiệt. Gợi ý: đèn pin soi rộng và dồn vào một điểm khác nhau thế nào?</p>"))

A('<h3>II. Key terms / Thuật ngữ chính</h3>')
A('<p>Đọc lướt bảng một lượt; các mục sau dùng lại đúng những từ này.</p>')
A(glossary())

A('<h3>III. Principle / Nguyên lý</h3>')
A('<p class="tl-meo">🧠 <b>Focus – Absorb – Melt – Blow · Hội tụ – Hấp thụ – Chảy – Thổi</b></p>')
A(bi_list([
    ("<strong>Focus:</strong> the beam is parallel and of one colour, so a lens focuses it to a spot of a few tenths of a millimetre or less.",
     "<strong>Hội tụ:</strong> chùm song song, một màu nên thấu kính hội tụ được thành điểm cỡ vài phần mười milimét hoặc nhỏ hơn."),
    ("<strong>Absorb:</strong> the workpiece absorbs the light energy at that spot.",
     "<strong>Hấp thụ:</strong> phôi hấp thụ năng lượng ánh sáng tại điểm đó."),
    ("<strong>Melt:</strong> the very high power density melts or vaporises the material.",
     "<strong>Chảy:</strong> mật độ công suất rất lớn làm vật liệu nóng chảy hoặc bay hơi."),
    ("<strong>Blow:</strong> the coaxial assist gas blows the melt out of the kerf and protects the lens.",
     "<strong>Thổi:</strong> khí trợ đồng trục thổi kim loại lỏng ra khỏi rãnh cắt, bảo vệ thấu kính."),
]))
A('<!--FIG1-->')
A(bi("No contact: no cutting force, no tool wear. Material is removed by <strong>heat</strong>.",
     "Không tiếp xúc: không lực cắt, không mòn dụng cụ. Vật liệu bị bóc bằng <strong>nhiệt</strong>."))
A(video("Principle", "Nguyên lý", "SIjUVCho_xU",
        "How does laser cutting work? Basics explained", "Cắt laser hoạt động thế nào",
        "Trotec Laser",
        "the lens focusing the beam to a tiny spot, and how power and speed decide whether the cut goes through.",
        "thấu kính dồn chùm tia vào một điểm rất nhỏ, và công suất – tốc độ quyết định vết cắt có thủng hết hay không."))
A('<h4>Two key numbers / Hai con số then chốt</h4>')
A(r'''<div class="tl-fx">
<p class="tl-fx-name">Power density and line energy / Cường độ chùm và năng lượng đường</p>
<p>$$I=\dfrac{P}{\pi d^2/4},\qquad E=\dfrac{P}{v}$$</p>
<ul class="tl-fx-def">
<li><span class="tl-sym">$I$</span><span>power density · cường độ tại điểm hội tụ (W/cm²)</span></li>
<li><span class="tl-sym">$P$</span><span>beam power · công suất chùm (W)</span></li>
<li><span class="tl-sym">$d$</span><span>focal spot diameter · đường kính điểm hội tụ (cm)</span></li>
<li><span class="tl-sym">$E$</span><span>line energy · năng lượng đường (J/mm)</span></li>
<li><span class="tl-sym">$v$</span><span>cutting speed · tốc độ cắt (mm/s)</span></li>
</ul>
</div>''')
A(bi_list([
    ("Halve $d$ and $I$ becomes 4 times larger, because the spot area depends on $d^2$.",
     "$d$ giảm một nửa thì $I$ tăng 4 lần, vì diện tích điểm tỷ lệ với $d^2$."),
    ("A larger $E$ (slower cutting) sends more heat sideways: the HAZ becomes wider.",
     "$E$ càng lớn (cắt chậm hơn) thì nhiệt truyền sang hai bên càng nhiều: HAZ rộng hơn."),
]))
A(r'''<details class="tl-details tl-more">
<summary>🧮 Worked example / Ví dụ: a 3 kW fiber laser</summary>
<p>$P=3\ \text{kW}$, $d=0{,}2\ \text{mm}=0{,}02\ \text{cm}$, $v=3\ \text{m/min}=50\ \text{mm/s}$.</p>
<p>Spot area / Diện tích điểm: $\pi(0{,}02)^2/4\approx 3{,}14\cdot10^{-4}\ \text{cm}^2$</p>
<p>$I=\dfrac{3000}{3{,}14\cdot10^{-4}}\approx 9{,}5\cdot10^{6}\ \text{W/cm}^2$</p>
<p>$E=\dfrac{3000}{50}=60\ \text{J/mm}$</p>
<p>Slow down to 1.5 m/min (25 mm/s): $E=120$ J/mm, twice as much heat per mm, so a wider HAZ.</p>
<p>Giảm tốc độ còn 1,5 m/min (25 mm/s): $E=120$ J/mm, gấp đôi nhiệt trên mỗi mm nên HAZ rộng hơn.</p>
<p><small>Illustrative numbers; real cutting speeds come from the machine's tables. / Số liệu minh hoạ; tốc độ thật tra bảng của máy.</small></p>
</details>''')
A('''<div class="tl-box tl-note tl-mo-phong" data-mo-phong="gcpt-laser-cuong-do">
<p class="tl-label">🧪 Try it / Tự chỉnh: power, spot size, cutting speed</p>''')
A(bi("Enter the example (3 kW, 0.2 mm, 3 m/min) and check $I$ and $E$. Then change one quantity at a time: which one changes $I$, which one changes $E$?",
     "Đặt số của ví dụ (3 kW, 0,2 mm, 3 m/phút), kiểm lại $I$ và $E$. Rồi đổi riêng từng đại lượng: cái nào làm đổi $I$, cái nào làm đổi $E$?"))
A('''<p><small>Mô phỏng chưa hiện thì tải lại trang.</small></p>
</div>''')
A(quiz("q2",
       "Power stays at 3 kW. The spot diameter changes from 0.2 mm to 0.1 mm. The power density…",
       "Giữ công suất 3 kW. Đường kính điểm hội tụ đổi từ 0,2 mm xuống 0,1 mm. Cường độ chùm…",
       [("doubles", "tăng gấp đôi"),
        ("becomes 4 times larger", "tăng gấp bốn"),
        ("halves", "giảm một nửa"),
        ("stays the same, as the power is the same", "không đổi, vì công suất không đổi")],
       1,
       "<p><strong>Right.</strong> $I\\propto 1/d^2$: half the diameter, $2^2=4$ times the density.</p>"
       "<p>$I$ tỷ lệ nghịch với $d^2$: $d$ nhỏ một nửa, $I$ lớn gấp $2^2=4$ lần.</p>",
       "<p>The power is the same but the spot area changes, and area depends on $d^2$, not on $d$.</p>"
       "<p>Công suất giữ nguyên nhưng diện tích điểm thay đổi; diện tích tỷ lệ với $d^2$, không phải với $d$.</p>"))

A('<h3>IV. Laser types / Các loại laser</h3>')
A('''<div class="tl-scroll"><table class="tl-table tl-table--bi">
<thead><tr><th lang="en">Laser</th><th lang="vi">Wavelength · Bước sóng (tham khảo)</th><th>Features · Đặc điểm</th></tr></thead>
<tbody>
<tr><td lang="en">CO₂</td><td lang="vi">10,6 µm</td><td>Non-metals (wood, acrylic, fabric), steel sheet; mirror delivery. · Phi kim (gỗ, acrylic, vải), thép tấm; dẫn bằng gương.</td></tr>
<tr><td lang="en">Fiber</td><td lang="vi">≈ 1,06 – 1,08 µm</td><td>Metals absorb it well; fiber delivery; efficient; most common for sheet metal. · Kim loại hấp thụ tốt; dẫn bằng sợi quang; hiệu suất cao; phổ biến nhất cho kim loại tấm.</td></tr>
<tr><td lang="en">Nd:YAG</td><td lang="vi">1,064 µm</td><td>Often pulsed, high peak power: drilling, spot welding, marking. · Hay chạy xung, công suất đỉnh cao: khoan, hàn điểm, khắc.</td></tr>
</tbody></table></div>''')

A('<h3>V. Cutting, drilling, welding, marking / Cắt, khoan, hàn, khắc</h3>')
A(bi_list([
    ("<strong>Cutting:</strong> the beam follows the profile; the assist gas blows molten metal out (e.g. sheet-steel cabinets).",
     "<strong>Cắt:</strong> chùm chạy dọc biên dạng, khí trợ thổi kim loại lỏng ra (ví dụ: vỏ tủ điện bằng thép tấm)."),
    ("<strong>Drilling:</strong> short pulses vaporise the material layer by layer (e.g. turbine-blade cooling holes).",
     "<strong>Khoan:</strong> xung ngắn làm bay hơi vật liệu từng lớp (ví dụ: lỗ làm mát cánh tuabin)."),
    ("<strong>Welding:</strong> the beam opens a narrow 'keyhole'; the melt solidifies into a deep, narrow weld (e.g. car body panels).",
     "<strong>Hàn:</strong> chùm tạo “lỗ khoá” hẹp; kim loại chảy đông lại thành mối hàn sâu, hẹp (ví dụ: tấm thân xe)."),
    ("<strong>Marking:</strong> a thin surface layer is vaporised or changes colour (QR codes, serial numbers).",
     "<strong>Khắc:</strong> lớp mỏng bề mặt bay hơi hoặc đổi màu (mã QR, số seri)."),
]))
A('<h4>Assist gas / Khí trợ</h4>')
A('''<div class="tl-scroll"><table class="tl-table tl-table--bi">
<thead><tr><th lang="en">Gas / Khí</th><th lang="vi">Effect · Tác dụng</th><th>Suits · Hợp với</th></tr></thead>
<tbody>
<tr><td lang="en">Oxygen (O₂)</td><td lang="vi">Burns the iron, adds heat → faster, thicker cuts; oxidised edge. · Cháy với sắt, thêm nhiệt → cắt nhanh, dày hơn; cạnh ôxit.</td><td>carbon steel · thép cacbon</td></tr>
<tr><td lang="en">Nitrogen (N₂)</td><td lang="vi">Only blows, no reaction → bright edge, ready to weld. · Chỉ thổi, không phản ứng → cạnh sáng, hàn được ngay.</td><td>stainless steel, aluminium · inox, nhôm</td></tr>
<tr><td lang="en">Compressed air · Khí nén</td><td lang="vi">Cheap; slightly oxidised edge. · Rẻ; cạnh có ít ôxit.</td><td>thin, low-cost sheet · tấm mỏng, vật liệu rẻ</td></tr>
</tbody></table></div>''')
A(quiz("q3",
       "Stainless steel sheet must have a bright edge that can be welded without grinding. Which assist gas?",
       "Cắt tấm inox, cần cạnh sáng để hàn ngay không phải mài. Chọn khí trợ nào?",
       [("Oxygen, because it cuts fastest", "ôxy, vì cắt nhanh nhất"),
        ("No assist gas is needed", "không cần khí trợ"),
        ("High-pressure nitrogen, because it does not oxidise the edge", "nitơ áp suất cao, vì không làm ôxit hoá cạnh"),
        ("Hydrogen, because it is light", "hiđrô, vì nhẹ")],
       2,
       "<p><strong>Right.</strong> Nitrogen only blows the melt away; it does not react. / Nitơ chỉ thổi kim loại lỏng đi, không phản ứng, cạnh sáng.</p>",
       "<p>Oxygen leaves a dark oxide that must be ground off; without gas the melt sticks to the bottom of the kerf.</p>"
       "<p>Ôxy để lại lớp ôxit đen phải mài trước khi hàn; không có khí trợ thì kim loại lỏng bám lại đáy rãnh. Gợi ý: cạnh sáng nghĩa là không ôxit.</p>"))

A(video("In the shop", "Gia công thực tế", "2slJeVFwwyU",
        "TRUMPF laser cutting: TruDisk 24001", "Cắt laser 24 kW trên tấm dày",
        "TRUMPFtube",
        "a 24 kW solid-state laser (same ≈1 µm band as fiber) cutting thick sheet: the molten metal is blown out of the bottom of the kerf.",
        "laser rắn 24 kW (cùng dải ≈1 µm như laser fiber) cắt tấm dày: kim loại lỏng bị khí trợ thổi ra ở đáy rãnh cắt."))
A(video("In the shop", "Gia công thực tế", "ZEnQr5XTtdk",
        "Laser Drilling with LASERTEC PowerDrill Series by DMG MORI", "Khoan lỗ làm mát cánh tuabin bằng laser",
        "DMG MORI",
        "the 5-axis head drilling rows of angled cooling holes in turbine parts — the starting problem of this lesson.",
        "đầu 5 trục khoan từng dãy lỗ làm mát xiên trên chi tiết tuabin — chính là tình huống mở bài."))
A('<h3>VI. Quality, materials and pitfalls / Chất lượng, vật liệu và bẫy</h3>')
A('<h4>1. Heat effects and defects / Ảnh hưởng nhiệt và khuyết tật</h4>')
A('<!--FIG2-->')
A(bi_list([
    ("<strong>HAZ:</strong> metal beside the cut is heated but not melted; it may harden and keep residual stress; thin sheet may warp.",
     "<strong>HAZ:</strong> kim loại sát vết cắt bị nung nóng nhưng không chảy; có thể cứng lên, còn ứng suất dư, tấm mỏng cong vênh."),
    ("<strong>Dross:</strong> melt that sticks to the bottom edge — the gas is too weak or the speed is wrong.",
     "<strong>Xỉ bám đáy:</strong> kim loại lỏng bám mép dưới — khí trợ yếu hoặc tốc độ không hợp."),
    ("<strong>Kerf taper:</strong> the kerf becomes slightly narrower through the thickness.",
     "<strong>Độ côn rãnh cắt:</strong> rãnh cắt hẹp dần một chút theo chiều dày."),
    ("<strong>Recast layer:</strong> a thin re-solidified layer on drilled-hole walls; may have micro-cracks.",
     "<strong>Lớp tái đúc:</strong> lớp mỏng chảy rồi đông lại trên thành lỗ khoan; có thể nứt vi mô."),
]))
A('''<details class="tl-details tl-more">
<summary>📊 Typical values / Số liệu điển hình (reference values / giá trị tham khảo)</summary>
<table class="tl-table">
<thead><tr><th>Quantity / Đại lượng</th><th>Range / Khoảng</th></tr></thead>
<tbody>
<tr><td>Focal spot · điểm hội tụ</td><td>about 0.1 – 0.3 mm · cỡ 0,1 – 0,3 mm</td></tr>
<tr><td>Kerf width · bề rộng rãnh cắt</td><td>about 0.1 – 0.5 mm · cỡ 0,1 – 0,5 mm</td></tr>
<tr><td>Dimensional tolerance (sheet) · sai số kích thước</td><td>about ±0.05 – ±0.1 mm · khoảng ±0,05 – ±0,1 mm</td></tr>
<tr><td>Carbon steel, economical thickness · bề dày thép cacbon cắt kinh tế</td><td>up to a few tens of mm · tới vài chục mm</td></tr>
<tr><td>HAZ</td><td>tens of µm to a few tenths of a mm · vài chục µm đến vài phần mười mm</td></tr>
<tr><td>Smallest drilled holes · lỗ khoan nhỏ nhất</td><td>down to a few tens of µm · tới cỡ vài chục µm</td></tr>
</tbody></table>
</details>''')
A('<h4>2. Materials / Vật liệu</h4>')
A(bi_list([
    ("<strong>Good:</strong> steel, stainless steel, titanium. Non-metals (wood, acrylic, fabric) with a CO₂ laser.",
     "<strong>Tốt:</strong> thép, inox, titan. Phi kim (gỗ, acrylic, vải) dùng laser CO₂."),
    ("<strong>Difficult:</strong> aluminium, copper and brass reflect strongly — use a high-power fiber laser with special settings. Reflection back into the head can damage the laser source.",
     "<strong>Khó:</strong> nhôm, đồng, đồng thau phản xạ mạnh — dùng laser fiber công suất lớn với thông số riêng. Tia phản xạ ngược có thể làm hỏng nguồn laser."),
    ("<strong>Forbidden:</strong> PVC (contains chlorine) — it releases toxic, corrosive gas.",
     "<strong>Cấm:</strong> PVC (nhựa chứa clo) — sinh khí độc, ăn mòn máy."),
]))
A('''<div class="tl-trap">
<h4>Trap / Bẫy hay nhầm</h4>''')
A(bi_list([
    ("“No tool, so no HAZ.” — Wrong: the HAZ is small, not zero.",
     "“Không có dụng cụ nên không có HAZ.” — Sai: HAZ nhỏ chứ không bằng không."),
    ("“The gas is only for cooling.” — Wrong: it mainly blows out the melt; O₂ also adds heat.",
     "“Khí trợ chỉ để làm mát.” — Sai: chủ yếu để thổi kim loại lỏng ra; O₂ còn cháy thêm nhiệt."),
    ("“A laser cuts anything.” — Wrong: reflective metals are hard, PVC is forbidden, transparent materials do not absorb.",
     "“Laser cắt được mọi thứ.” — Sai: kim loại phản xạ mạnh thì khó, PVC bị cấm, vật liệu trong suốt không hấp thụ."),
]))
A('</div>')
A(quiz("q4",
       "Which statement about laser cutting of metal is correct?",
       "Phát biểu nào về cắt kim loại bằng laser là đúng?",
       [("Slower cutting raises the line energy and widens the HAZ", "cắt chậm hơn thì năng lượng đường tăng, HAZ rộng ra"),
        ("There is no HAZ because no tool touches the part", "không có HAZ vì không dụng cụ nào chạm phôi"),
        ("It can cut every material, including PVC", "cắt được mọi vật liệu, kể cả PVC"),
        ("Plates over 100 mm are cut faster and cheaper than by plasma", "tấm dày trên 100 mm cắt nhanh và rẻ hơn plasma")],
       0,
       "<p><strong>Right.</strong> $E=P/v$: slower means more heat per mm. / Chậm hơn thì mỗi mm nhận nhiều nhiệt hơn.</p>",
       "<p>Heat still makes a HAZ; PVC is forbidden; very thick plate is usually cheaper with plasma.</p>"
       "<p>Không có dụng cụ vẫn có nhiệt nên vẫn có HAZ; PVC bị cấm; tấm rất dày thường kinh tế hơn bằng plasma.</p>"))

A('<h3>VII. Pros, cons and choice / Ưu, nhược và lựa chọn</h3>')
A('''<div class="tl-scroll"><table class="tl-table tl-table--bi">
<thead><tr><th lang="en">Advantages</th><th lang="vi">Ưu điểm</th><th>Limitations · Nhược điểm</th></tr></thead>
<tbody>
<tr><td lang="en">No contact, no tool wear, no cutting force</td><td lang="vi">Không tiếp xúc, không mòn dụng cụ, không lực cắt</td><td>Has a HAZ and possible dross · Có HAZ, có thể có xỉ</td></tr>
<tr><td lang="en">Narrow kerf, complex profiles, tiny holes</td><td lang="vi">Rãnh hẹp, biên dạng phức tạp, lỗ rất nhỏ</td><td>Thick plate is slow and costly · Tấm dày chậm và tốn kém</td></tr>
<tr><td lang="en">New part = new program, no special tooling</td><td lang="vi">Đổi chi tiết chỉ đổi chương trình, không cần dụng cụ riêng</td><td>Costly machine; strict safety · Máy đắt; an toàn nghiêm ngặt</td></tr>
</tbody></table></div>''')
A('''<div class="tl-box tl-note">
<p class="tl-label">🧭 When to choose LBM / Khi nào chọn laser</p>''')
A(bi_list([
    ("<strong>Choose</strong> for thin to medium sheet with complex profiles and small holes, any batch size; micro-drilling, marking, narrow welds.",
     "<strong>Chọn</strong> cho tấm mỏng đến trung bình, biên dạng phức tạp, lỗ nhỏ, mọi cỡ loạt; khoan lỗ rất nhỏ, khắc, hàn sâu hẹp."),
    ("<strong>Do not choose</strong> for very thick plate (plasma or water jet), heat-sensitive parts that allow no HAZ (water jet, Lesson 6), deep 3D cavities (EDM, ECM), or PVC.",
     "<strong>Không chọn</strong> khi tấm rất dày (plasma, tia nước), chi tiết nhạy nhiệt không chấp nhận HAZ (tia nước, Bài 6), hốc 3D sâu (EDM, ECM), hoặc PVC."),
]))
A('</div>')
A('''<details class="tl-details tl-more">
<summary>⚠️ Safety / An toàn laser</summary>''')
A(bi_list([
    ("Industrial cutting laser sources are <strong>Class 4</strong>: the direct beam and its reflections injure the eyes and skin and can start fires. The machine is safe only with a closed enclosure and working interlocks.",
     "Nguồn laser cắt công nghiệp thuộc <strong>cấp 4</strong>: chùm trực tiếp và tia phản xạ đều gây tổn thương mắt, da và gây cháy. Máy chỉ an toàn khi buồng kín và khoá liên động còn hoạt động."),
    ("Fiber and Nd:YAG beams (about 1.06 µm) are invisible and reach the retina; CO₂ (10.6 µm) injures the cornea and skin.",
     "Chùm fiber và Nd:YAG (khoảng 1,06 µm) không nhìn thấy và xuyên tới võng mạc; CO₂ (10,6 µm) gây tổn thương giác mạc và da."),
    ("Wear safety glasses rated for the <strong>exact wavelength</strong> when the enclosure must be opened.",
     "Đeo kính bảo hộ đúng <strong>bước sóng</strong> khi buộc phải mở buồng."),
    ("Fumes, metal dust and toxic gases: use fume extraction and filters. Keep paper, plastic and oil away; O₂ makes fires worse.",
     "Khói, bụi kim loại, khí độc: phải hút và lọc. Để xa giấy, nhựa, dầu; O₂ làm cháy mạnh hơn."),
]))
A('</details>')

A('<h3>VIII. Say it back / Trả bài</h3>')
A('''<div class="tl-box tl-box--think tl-check">
<p class="tl-label">🎤 Answer aloud, then open / Nói thành lời rồi mới mở</p>
<details class="tl-details"><summary>Why can a laser machine metal? · Vì sao laser gia công được kim loại?</summary>
<p>A tiny focal spot gives a huge power density $I=P/(\\pi d^2/4)$: the metal melts or vaporises.</p>
<p>Điểm hội tụ rất nhỏ nên cường độ rất lớn: kim loại nóng chảy, bay hơi.</p></details>
<details class="tl-details"><summary>CO₂, fiber, Nd:YAG — what is each for? · Mỗi loại dùng cho việc gì?</summary>
<p>CO₂ 10.6 µm: non-metals and steel. Fiber ≈ 1.06 µm: sheet metal. Nd:YAG 1.064 µm: pulsed drilling, welding.</p>
<p>CO₂: phi kim và thép. Fiber: kim loại tấm. Nd:YAG: khoan, hàn bằng xung.</p></details>
<details class="tl-details"><summary>O₂ or N₂? · Khí trợ O₂ hay N₂?</summary>
<p>O₂: fast on carbon steel, oxidised edge. N₂: bright edge for stainless and aluminium.</p>
<p>O₂: cắt thép cacbon nhanh, cạnh ôxit. N₂: cạnh sáng, hợp inox, nhôm.</p></details>
<details class="tl-details"><summary>Two hard or forbidden materials; two safety rules? · Hai vật liệu khó/cấm; hai điều an toàn?</summary>
<p>Copper, aluminium (reflective); PVC forbidden. Class 4: closed enclosure + correct glasses; fume extraction.</p>
<p>Đồng, nhôm phản xạ; cấm PVC. Cấp 4: buồng kín + kính đúng bước sóng; hút khói.</p></details>
</div>
<div class="tl-box tl-box--rule tl-keep">
<p class="tl-label">Take away / Mang về</p>
<ul>
<li>Half the spot, four times the power density.<br><em>Điểm nhỏ một nửa, cường độ gấp bốn.</em></li>
<li>$E=P/v$: slower is hotter, wider HAZ.<br><em>Chậm thì nóng, HAZ rộng.</em></li>
<li>O₂ fast, oxidised edge; N₂ bright edge.<br><em>O₂ nhanh, cạnh ôxit; N₂ cạnh sáng.</em></li>
<li>Class 4: enclosure, glasses, fume extraction; no PVC.<br><em>Cấp 4: buồng kín, kính, hút khói; cấm PVC.</em></li>
</ul>
</div>''')

theory = "\n".join(H)
for tag, f in (("<!--FIG1-->", fig1), ("<!--FIG2-->", fig2)):
    assert theory.count(tag) == 1, tag
    theory = theory.replace(tag, f())
(HERE / "theory.html").write_text(theory, encoding="utf8")

# ---------------------------------------------------------------- đề kiểm tra 20 câu
TOPIC = "GCPT-EN Bài 5: Gia công bằng tia laser (LBM)"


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
    # 1 — b
    Q("In laser beam machining, what mainly removes the material?",
      "Trong gia công bằng tia laser, yếu tố nào chủ yếu bóc vật liệu?",
      [("The mechanical push of light", "lực đẩy cơ học của ánh sáng"),
       ("Heat: melting or vaporisation", "nhiệt: nóng chảy hoặc bay hơi"),
       ("Chemical dissolution", "sự hoà tan hoá học"),
       ("Sparks in a dielectric", "tia lửa điện trong điện môi")], 1,
      "The absorbed beam energy melts or vaporises the material; the force of light is negligible.",
      "Năng lượng chùm được hấp thụ làm vật liệu chảy hoặc bay hơi; lực của ánh sáng không đáng kể."),
    # 2 — c
    Q("Why is the laser beam focused to a very small spot?",
      "Vì sao chùm laser được hội tụ thành điểm rất nhỏ?",
      [("To cool the focusing lens", "để làm mát thấu kính"),
       ("To lower the beam power", "để giảm công suất chùm"),
       ("To raise the power density", "để tăng mật độ công suất"),
       ("To make the beam visible", "để nhìn thấy chùm tia")], 2,
      "Same power on a smaller area gives a much higher power density (W/cm²).",
      "Cùng công suất trên diện tích nhỏ hơn cho mật độ công suất (W/cm²) lớn hơn nhiều."),
    # 3 — a
    Q("What is the wavelength of a CO₂ laser?",
      "Bước sóng của laser CO₂ là bao nhiêu?",
      [("10.6 µm", "10,6 µm"),
       ("1.06 µm", "1,06 µm"),
       ("0.53 µm", "0,53 µm"),
       ("106 µm", "106 µm")], 0,
      "CO₂ lasers emit far infrared at 10.6 µm; fiber and Nd:YAG are near 1.06 µm.",
      "Laser CO₂ phát hồng ngoại xa 10,6 µm; fiber và Nd:YAG ở khoảng 1,06 µm."),
    # 4 — d
    Q("Which laser is now most common for cutting sheet metal?",
      "Loại laser nào hiện phổ biến nhất để cắt kim loại tấm?",
      [("Helium–neon laser", "laser heli–neon"),
       ("CO₂ laser", "laser CO₂"),
       ("Diode laser pointer", "bút laser điốt"),
       ("Fiber laser", "laser sợi quang")], 3,
      "Metals absorb the ≈1.06 µm fiber wavelength well; fiber lasers are efficient and need little maintenance.",
      "Kim loại hấp thụ tốt bước sóng ≈1,06 µm của fiber; laser fiber hiệu suất cao, ít bảo trì."),
    # 5 — a
    Q("How is the beam of a fiber laser delivered to the cutting head?",
      "Chùm của laser fiber được dẫn tới đầu cắt bằng gì?",
      [("Through an optical fiber", "qua sợi quang"),
       ("Through a set of mirrors", "qua hệ gương"),
       ("Through a copper cable", "qua cáp đồng"),
       ("Through a water jet", "qua tia nước")], 0,
      "A flexible optical fiber carries the beam; CO₂ lasers need mirrors instead.",
      "Sợi quang mềm dẫn chùm tia; laser CO₂ thì phải dùng gương."),
    # 6 — b
    Q("Which laser best suits cutting acrylic and wood?",
      "Loại laser nào hợp nhất để cắt acrylic và gỗ?",
      [("Fiber laser", "laser sợi quang"),
       ("CO₂ laser", "laser CO₂"),
       ("Pulsed Nd:YAG", "laser Nd:YAG xung"),
       ("Femtosecond laser", "laser femto-giây")], 1,
      "Non-metals absorb the 10.6 µm CO₂ wavelength very well.",
      "Phi kim hấp thụ rất tốt bước sóng 10,6 µm của laser CO₂."),
    # 7 — c
    Q("A pulsed Nd:YAG laser is typically used for…",
      "Laser Nd:YAG chạy xung thường được dùng để…",
      [("cutting 50 mm steel plate", "cắt tấm thép dày 50 mm"),
       ("cutting plywood boards", "cắt tấm gỗ dán"),
       ("drilling, spot welding, marking", "khoan, hàn điểm, khắc"),
       ("grinding hardened steel shafts", "mài trục thép đã tôi")], 2,
      "Short pulses with high peak power suit drilling, spot welding and marking.",
      "Xung ngắn, công suất đỉnh cao hợp với khoan, hàn điểm, khắc."),
    # 8 — d
    Q("Which assist gas gives the fastest cutting of carbon steel?",
      "Khí trợ nào cho tốc độ cắt thép cacbon nhanh nhất?",
      [("Nitrogen", "nitơ"),
       ("Argon", "agon"),
       ("Helium", "heli"),
       ("Oxygen", "ôxy")], 3,
      "Oxygen burns the iron and adds heat, so the cut is faster and can be thicker.",
      "Ôxy cháy với sắt, toả thêm nhiệt nên cắt nhanh hơn, cắt được dày hơn."),
    # 9 — b
    Q("Why is nitrogen used to cut stainless steel?",
      "Vì sao dùng khí nitơ để cắt inox?",
      [("It adds heat by burning", "nó cháy, toả thêm nhiệt"),
       ("It leaves an oxide-free edge", "nó để lại cạnh không ôxit"),
       ("It is cheaper than air", "nó rẻ hơn khí nén"),
       ("It cools the laser source", "nó làm mát nguồn laser")], 1,
      "Nitrogen does not react; it only blows out the melt, so the edge stays bright and weldable.",
      "Nitơ không phản ứng, chỉ thổi kim loại lỏng ra nên cạnh sáng, hàn được ngay."),
    # 10 — a
    Q("Why is the beam of a fiber laser (about 1.06 µm) especially dangerous to the eyes?",
      "Vì sao chùm laser fiber (khoảng 1,06 µm) đặc biệt nguy hiểm cho mắt?",
      [("It is invisible and hits the retina", "vô hình, tới võng mạc"),
       ("It is bright red and dazzles the eye", "đỏ chói, làm loá mắt"),
       ("It burns only the skin surface", "chỉ làm bỏng mặt da"),
       ("It gives off strong X-rays", "phát ra tia X rất mạnh")], 0,
      "Near-infrared light is invisible, so you do not know you are exposed, and the eye focuses it on the retina.",
      "Hồng ngoại gần không nhìn thấy nên không biết mình bị chiếu, và mắt hội tụ nó lên võng mạc.", "trung-binh"),
    # 11 — c
    Q("Power stays the same. The focal spot diameter is halved. The power density…",
      "Giữ nguyên công suất, đường kính điểm hội tụ giảm một nửa. Mật độ công suất…",
      [("is 2 times larger", "gấp đôi"),
       ("is half as large", "còn một nửa"),
       ("is 4 times larger", "gấp bốn"),
       ("stays the same", "không đổi")], 2,
      "I = P/(πd²/4): the area depends on d², so half of d gives 4 times I.",
      "I = P/(πd²/4): diện tích tỷ lệ với d² nên d giảm một nửa thì I tăng 4 lần.", "trung-binh"),
    # 12 — d
    Q("A 3 kW laser cuts at 50 mm/s. Using E = P/v, the line energy is…",
      "Laser 3 kW cắt với tốc độ 50 mm/s. Theo E = P/v, năng lượng đường là…",
      [("150 J/mm", "150 J/mm"),
       ("6 J/mm", "6 J/mm"),
       ("0.017 J/mm", "0,017 J/mm"),
       ("60 J/mm", "60 J/mm")], 3,
      "E = 3000 W / 50 mm/s = 60 J/mm.",
      "E = 3000 W / 50 mm/s = 60 J/mm.", "trung-binh"),
    # 13 — a
    Q("The cutting speed is reduced while the power stays the same. What happens to the HAZ?",
      "Giảm tốc độ cắt, giữ nguyên công suất. Vùng ảnh hưởng nhiệt (HAZ) thay đổi thế nào?",
      [("It becomes wider", "rộng ra"),
       ("It becomes narrower", "hẹp lại"),
       ("It disappears", "biến mất"),
       ("It does not change", "không đổi")], 0,
      "E = P/v rises, so more heat per mm flows sideways and the HAZ widens.",
      "E = P/v tăng nên mỗi mm nhận thêm nhiệt truyền sang hai bên, HAZ rộng ra.", "trung-binh"),
    # 14 — b
    Q("In laser cutting, 'dross' is…",
      "Trong cắt laser, “xỉ bám đáy” (dross) là…",
      [("dust stuck on the focusing lens", "bụi bám trên thấu kính"),
       ("melt frozen on the bottom edge", "kim loại đông ở mép dưới"),
       ("the oxide on the top edge", "lớp ôxit ở mép trên"),
       ("the hardened layer in the HAZ", "lớp bị tôi cứng trong HAZ")], 1,
      "Melt that is not fully blown out solidifies on the bottom edge — weak gas or wrong speed.",
      "Kim loại lỏng không bị thổi hết, đông lại ở mép dưới — khí trợ yếu hoặc tốc độ không hợp."),
    # 15 — c
    Q("'Kerf taper' in laser cutting means that…",
      "“Độ côn rãnh cắt” trong cắt laser nghĩa là…",
      [("the sheet bends after cutting", "tấm bị cong sau khi cắt"),
       ("the edge is rough and wavy", "cạnh cắt nhám, gợn sóng"),
       ("the kerf narrows with depth", "rãnh hẹp dần xuống dưới"),
       ("the beam moves in a spiral", "chùm tia chạy theo xoắn ốc")], 2,
      "The kerf is slightly wider at the top than at the bottom.",
      "Rãnh cắt ở trên rộng hơn ở dưới một chút."),
    # 16 — d
    Q("Why are copper and aluminium difficult to cut with a laser?",
      "Vì sao đồng và nhôm khó cắt bằng laser?",
      [("They are harder than steel", "chúng cứng hơn thép"),
       ("They are not magnetic", "chúng không nhiễm từ"),
       ("They melt at very high temperatures", "chúng nóng chảy ở nhiệt độ rất cao"),
       ("They reflect most of the beam", "chúng phản xạ phần lớn chùm tia")], 3,
      "High reflectivity (and high heat conduction) means little energy is absorbed; reflected light can even damage the source.",
      "Độ phản xạ cao (và dẫn nhiệt tốt) nên hấp thụ ít năng lượng; tia phản xạ ngược còn có thể làm hỏng nguồn."),
    # 17 — a
    Q("Why must PVC never be cut with a laser?",
      "Vì sao tuyệt đối không cắt PVC bằng laser?",
      [("It releases toxic, corrosive gas", "sinh khí độc, ăn mòn"),
       ("It reflects the beam back", "phản xạ chùm tia ngược lại"),
       ("It is too hard to melt", "quá cứng, khó nóng chảy"),
       ("It is transparent to all lasers", "trong suốt với mọi loại laser")], 0,
      "PVC contains chlorine; burning it gives toxic gas that also corrodes the machine.",
      "PVC chứa clo; khi cháy sinh khí độc, còn ăn mòn máy."),
    # 18 — d
    Q("Industrial laser cutting sources belong to which laser class?",
      "Nguồn laser cắt công nghiệp thuộc cấp nguy hiểm nào?",
      [("Class 1", "cấp 1"),
       ("Class 2", "cấp 2"),
       ("Class 3R", "cấp 3R"),
       ("Class 4", "cấp 4")], 3,
      "Class 4 is the highest hazard class: direct and reflected beams injure eyes and skin and can start fires.",
      "Cấp 4 là cấp nguy hiểm cao nhất: chùm trực tiếp và phản xạ đều gây tổn thương mắt, da và gây cháy."),
    # 19 — b
    Q("A carbon steel plate 80 mm thick must be cut into simple shapes. Of the four processes below, which is the most economical?",
      "Cần cắt tấm thép cacbon dày 80 mm thành các hình đơn giản. Trong bốn phương pháp dưới đây, phương pháp nào kinh tế nhất?",
      [("Fiber laser cutting", "cắt laser fiber"),
       ("Plasma cutting", "cắt plasma"),
       ("CO₂ laser cutting", "cắt laser CO₂"),
       ("Laser marking", "khắc laser")], 1,
      "Laser cutting is economical only up to a few tens of mm (a 24 kW machine reaches about 40–60 mm); thicker plate goes to high-power plasma, and in practice oxy-fuel is often the cheapest for very thick carbon steel.",
      "Laser chỉ cắt kinh tế tới vài chục mm (máy 24 kW tới khoảng 40–60 mm); tấm dày hơn chuyển sang plasma công suất lớn, thực tế thép cacbon rất dày còn hay cắt bằng ôxy–khí cháy cho rẻ nhất.", "trung-binh"),
    # 20 — c
    Q("Stainless steel 3 mm, complex profile with small holes, new design every month, bright edge for welding. Best choice?",
      "Inox dày 3 mm, biên dạng phức tạp nhiều lỗ nhỏ, mỗi tháng đổi mẫu, cạnh sáng để hàn. Chọn phương án nào?",
      [("Fiber laser with oxygen", "laser fiber, khí trợ ôxy"),
       ("Plasma with compressed air", "cắt plasma, khí nén"),
       ("Fiber laser with nitrogen", "laser fiber, khí trợ nitơ"),
       ("Punching with a new die", "dập bằng bộ khuôn mới")], 2,
      "Thin sheet and complex profiles suit the fiber laser; N₂ gives a bright edge; a new die every month is too costly; plasma has a wide HAZ and poor small holes.",
      "Tấm mỏng, biên dạng phức tạp hợp laser fiber; N₂ cho cạnh sáng; khuôn mới mỗi tháng quá đắt; plasma HAZ rộng, lỗ nhỏ kém chính xác.",
      "trung-binh"),
]
assert len(QS) == 20
cnt = [sum(q["answer"] == i for q in QS) for i in range(4)]
assert cnt == [5, 5, 5, 5], cnt

exam = {
    "title": "Kiểm tra: Laser Beam Machining (LBM) — 20 câu song ngữ",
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
               "lesson_title": "Bài 5. Laser Beam Machining (LBM) — Gia công bằng tia laser"},
    "theory_title": "Laser Beam Machining · Gia công bằng tia laser",
    "theory_subtitle": "Key terms · Principle · Laser types · Assist gas · HAZ & defects · Safety · 20-question test",
    "theory_html": theory,
    "worked_examples": [],
    "exam": exam,
    "raster_images": [],
}
(HERE / "bundle.json").write_text(json.dumps(bundle, ensure_ascii=False, indent=1), encoding="utf8")
print("đã ghi theory.html", len(theory), "ký tự; bundle.json", len(QS), "câu, đáp án a–d:", cnt)
