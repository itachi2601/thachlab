#!/usr/bin/env python3
"""GCPT-EN – Bài 8. Electron Beam and Plasma Arc Machining (EBM, PAM) — bài song ngữ Anh–Việt + đề 20 câu.

Dùng: python3 build.py  → theory.html + bundle.json
Khuôn song ngữ `.tl-bi` như bài mẫu gcpt-bai-7b-sieu-am-song-ngu (môn `gcpt-en`).
Số liệu kỹ thuật thống nhất với bài tiếng Việt gcpt-bai-8-ebm-plasma, ghi dạng khoảng + "tham khảo"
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
_AUDIO_MAN = HERE.parents[2] / "public/assets/gcpt-en/bai-8/audio.json"
AUDIO = json.loads(_AUDIO_MAN.read_text(encoding="utf-8")) if _AUDIO_MAN.exists() else {}


def speak(word):
    f = AUDIO.get(word)
    audio = f' data-tl-audio="/assets/gcpt-en/bai-8/audio/{f}"' if f else ""
    return f'<button type="button" class="tl-speak" data-tl-speak="{word}"{audio} aria-label="Nghe">🔊</button>'


def quiz(name, q_en, q_vi, opts, ok, fb_ok, fb_no):
    """opts: [(en, vi)], ok: chỉ số đáp án đúng."""
    o = [f'<div class="tl-box tl-box--think tl-check">', '<p class="tl-label">Check / Tự kiểm tra</p>',
         f'<p><strong>{q_en}</strong><br><em>{q_vi}</em></p>', '<div class="tl-quiz">']
    for i, (en, vi) in enumerate(opts):
        k = "abcd"[i]
        cls = "tl-ok" if i == ok else "tl-no"
        o.append(f'<input type="radio" name="tlgen8-{name}" id="tlgen8-{name}{k}">'
                 f'<label for="tlgen8-{name}{k}" class="tl-opt {cls}">{"ABCD"[i]}. {en} <em>({vi})</em></label>')
    o.append(f'<div class="tl-fb tl-fb--ok">{fb_ok}</div>')
    o.append(f'<div class="tl-fb tl-fb--no">{fb_no}</div>')
    o.append('</div></div>')
    return "\n".join(o)


# ---------------------------------------------------------------- hình SVG (nhãn song ngữ)
R, O, B = "#dc2626", "#ea580c", "#2563eb"
SOLID = 'fill="#94a3b8" fill-opacity="0.4" stroke="currentColor" stroke-width="1.8"'
PLATE = 'fill="#94a3b8" fill-opacity="0.3" stroke="currentColor" stroke-width="1.8"'
FONT = 'font-family="system-ui, sans-serif" font-size="13"'


def T(x, y, s, c="currentColor", size=12.5, w="400", it=False, anchor=None):
    st = ' font-style="italic"' if it else ""
    an = f' text-anchor="{anchor}"' if anchor else ""
    return f'<text x="{x}" y="{y}" fill="{c}" font-size="{size}" font-weight="{w}"{st}{an}>{s}</text>'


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
    """Sơ đồ EBM: súng điện tử – anốt – thấu kính từ – cuộn lệch – phôi trong buồng chân không."""
    o = []
    # buồng chân không (nét đứt)
    o.append('<rect x="30" y="8" width="160" height="242" rx="6" fill="none" stroke="currentColor" '
             'stroke-width="1.4" stroke-dasharray="6 4"/>')
    # chùm electron: loe nhẹ tới thấu kính rồi hội tụ về phôi
    o.append(poly([(107, 34), (113, 34), (122, 112), (110, 206), (98, 112)],
                  f'fill="{B}" fill-opacity="0.35" stroke="{B}" stroke-width="1.2"'))
    # catốt (sợi đốt hình V)
    o.append(f'<path d="M98 18 L110 32 L122 18" fill="none" stroke="{R}" stroke-width="2.4"/>')
    o.append(T(200, 22, "Cathode (heated)", w="700"))
    o.append(T(200, 38, "Catốt nung nóng", it=True))
    # anốt: hai tấm có lỗ ở giữa
    o.append(f'<rect x="62" y="54" width="40" height="8" {SOLID}/>')
    o.append(f'<rect x="118" y="54" width="40" height="8" {SOLID}/>')
    o.append(T(200, 60, "Anode · 50–150 kV", w="700"))
    o.append(T(200, 76, "Anốt · điện áp tăng tốc", it=True))
    # thấu kính từ
    o.append(f'<rect x="62" y="102" width="26" height="22" {SOLID}/>')
    o.append(f'<rect x="132" y="102" width="26" height="22" {SOLID}/>')
    o.append(T(200, 110, "Magnetic lens", w="700"))
    o.append(T(200, 126, "Thấu kính từ (hội tụ)", it=True))
    # cuộn lệch
    o.append(f'<rect x="76" y="148" width="16" height="16" {SOLID}/>')
    o.append(f'<rect x="128" y="148" width="16" height="16" {SOLID}/>')
    o.append(T(200, 156, "Deflection coils", w="700"))
    o.append(T(200, 172, "Cuộn lệch (dẫn chùm)", it=True))
    # phôi
    o.append(f'<rect x="50" y="206" width="120" height="22" {PLATE}/>')
    o.append(T(200, 214, "Workpiece · Phôi", w="700"))
    # tia X (đỏ) toả từ điểm đập
    o.append(ar(118, 202, 150, 186, R, 1.8, 7))
    o.append(ar(102, 202, 70, 186, R, 1.8, 7))
    o.append(T(200, 192, "X-rays · Tia X", c=R, w="700"))
    # hút chân không
    o.append(ar(190, 236, 214, 236, "currentColor", 1.8, 7))
    o.append(T(220, 240, "Vacuum pump · Bơm chân không"))
    return fig(svg(258, "EBM set-up / Sơ đồ máy EBM", o),
               "Figure 1 / Hình 1. EBM: the heated cathode emits electrons, high voltage accelerates them, the "
               "magnetic lens focuses the beam (blue) and the deflection coils steer it; everything sits in a vacuum "
               "chamber (dashed). — Sơ đồ EBM: catốt nung nóng phát electron, điện áp cao tăng tốc, thấu kính từ hội "
               "tụ chùm (xanh), cuộn lệch dẫn chùm; toàn bộ nằm trong buồng chân không (nét đứt).")


def fig2():
    """Đầu cắt plasma: điện cực, khí, vòi phun thắt hồ quang, tia plasma xuyên tấm, xỉ thổi xuống."""
    o = []
    # nguồn điện DC và dây
    o.append(f'<rect x="4" y="40" width="44" height="28" {SOLID}/>')
    o.append(T(26, 59, "DC", w="700", anchor="middle"))
    o.append('<path d="M26 40 L26 8 L110 8 L110 22" fill="none" stroke="currentColor" stroke-width="1.6"/>')
    o.append('<path d="M26 68 L26 150 L40 150" fill="none" stroke="currentColor" stroke-width="1.6"/>')
    o.append(T(56, 20, "−", w="700", size=16))
    o.append(T(30, 140, "+", w="700", size=16))
    # vòi phun (hai vách)
    o.append(poly([(70, 22), (86, 22), (86, 90), (104, 112), (104, 122), (96, 122), (70, 96)], SOLID))
    o.append(poly([(150, 22), (134, 22), (134, 90), (116, 112), (116, 122), (124, 122), (150, 96)], SOLID))
    # điện cực
    o.append(f'<rect x="102" y="22" width="16" height="70" fill="#94a3b8" fill-opacity="0.7" '
             'stroke="currentColor" stroke-width="1.6"/>')
    # khí vào
    for x in (93, 127):
        o.append(ar(x, 30, x, 76, B, 2, 7))
    # tia plasma
    o.append(poly([(106, 96), (114, 96), (116, 122), (113, 176), (107, 176), (104, 122)],
                  f'fill="{O}" fill-opacity="0.85" stroke="{R}" stroke-width="1.2"'))
    # phôi có rãnh cắt
    o.append(f'<rect x="40" y="140" width="64" height="30" {PLATE}/>')
    o.append(f'<rect x="116" y="140" width="64" height="30" {PLATE}/>')
    # xỉ thổi xuống
    for x, y in ((108, 186), (113, 194), (106, 200)):
        o.append(f'<circle cx="{x}" cy="{y}" r="3" fill="{R}"/>')
    o.append(T(196, 30, "Electrode (−)", w="700"))
    o.append(T(196, 46, "Điện cực (âm)", it=True))
    o.append(T(196, 66, "Plasma gas (air, N₂)", c=B, w="700"))
    o.append(T(196, 82, "Khí plasma (không khí, nitơ)", c=B, it=True))
    o.append(T(196, 106, "Nozzle squeezes the arc", w="700"))
    o.append(T(196, 122, "Vòi phun thắt hồ quang", it=True))
    o.append(T(196, 150, "Metal plate (+) · kerf", w="700"))
    o.append(T(196, 166, "Tấm kim loại (dương) · rãnh cắt", it=True))
    o.append(T(196, 192, "Molten metal blown out", c=R, w="700"))
    o.append(T(196, 208, "Kim loại lỏng bị thổi ra", c=R, it=True))
    return fig(svg(218, "Plasma torch / Đầu cắt plasma", o),
               "Figure 2 / Hình 2. Plasma torch: the arc runs from the electrode (−) to the plate (+); the nozzle "
               "squeezes the arc and gas into a hot, fast jet (orange) that melts the metal and blows it out of the "
               "kerf. — Đầu cắt plasma: hồ quang đi từ điện cực (âm) tới tấm (dương); vòi phun thắt hồ quang và khí "
               "thành tia nóng, nhanh (cam), làm chảy kim loại và thổi ra khỏi rãnh cắt.")


# ---------------------------------------------------------------- bảng thuật ngữ
GLOSSARY = [
    ("electron beam machining (EBM)", "gia công chùm tia điện tử", "chùm electron nhanh bóc vật liệu, trong chân không"),
    ("electron gun", "súng điện tử", "catốt + anốt: tạo và tăng tốc electron"),
    ("cathode", "catốt", "điện cực nung nóng, phát ra electron"),
    ("accelerating voltage", "điện áp tăng tốc", "cỡ 50–150 kV (tham khảo)"),
    ("vacuum chamber", "buồng chân không", "hút gần hết khí để chùm không tán xạ"),
    ("magnetic lens", "thấu kính từ", "cuộn dây hội tụ chùm thành vết nhỏ"),
    ("deflection coil", "cuộn lệch", "đưa chùm tới đúng điểm"),
    ("spot diameter", "đường kính vết", "kích thước vết chùm trên phôi"),
    ("power density", "mật độ công suất", "công suất trên diện tích (W/cm²)"),
    ("pulsed beam", "chùm xung", "chùm bật – tắt theo từng xung ngắn"),
    ("electron beam welding (EBW)", "hàn chùm điện tử", "mối hàn sâu, hẹp"),
    ("X-rays", "tia X", "phát ra khi electron bị hãm ở phôi"),
    ("plasma arc machining (PAM)", "gia công hồ quang plasma", "dạng phổ biến: cắt plasma"),
    ("constricted arc", "hồ quang thắt", "hồ quang bị vòi phun ép nhỏ"),
    ("nozzle", "vòi phun (béc cắt)", "lỗ nhỏ ở đầu cắt, thắt hồ quang"),
    ("plasma gas", "khí plasma", "không khí, nitơ, hỗn hợp…"),
    ("kerf", "rãnh cắt", "khe vật liệu bị bóc đi khi cắt"),
    ("bevel", "độ vát cạnh", "cạnh nghiêng vài độ"),
    ("dross", "xỉ bám", "kim loại đông bám mép dưới"),
    ("heat-affected zone (HAZ)", "vùng ảnh hưởng nhiệt", "lớp biến đổi do nhiệt"),
    ("recast layer", "lớp tái đúc", "kim loại chảy rồi đông lại trên thành lỗ"),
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
    ("Explain how an electron beam turns into heat and why EBM needs a <strong>vacuum</strong>.",
     "Giải thích chùm electron biến thành nhiệt thế nào và vì sao EBM cần <strong>chân không</strong>."),
    ("Explain plasma arc cutting and say which materials it can and cannot cut.",
     "Giải thích cắt plasma và nêu vật liệu cắt được, không cắt được."),
    ("Compare EBM, plasma and laser, and choose one for a given part.",
     "So sánh EBM, plasma, laser và chọn công nghệ cho một chi tiết."),
    ("Read and use about 20 English technical terms of EBM and plasma cutting.",
     "Đọc hiểu và dùng khoảng 20 thuật ngữ tiếng Anh của EBM và cắt plasma."),
]))
A('''<p>Mỗi ý: tiếng Anh trước, tiếng Việt sau. Đọc tiếng Anh, đoán nghĩa rồi mới đối chiếu. Bấm 🔊 để nghe thuật ngữ. Phiếu nhóm và câu tự luận mẫu ở bài tiếng Việt; đề <strong>Kiểm tra 20 câu</strong> ở tab Kiểm tra.</p>
</div>''')

A('<h3>I. Starting problem / Tình huống mở bài</h3>')
A(bi_list([
    ("<strong>Part A.</strong> A turbine blade needs hundreds of angled cooling holes, Ø 0.3 mm, over ten diameters deep. A drill that small breaks at once.",
     "<strong>Chi tiết A.</strong> Cánh tuabin cần hàng trăm lỗ làm mát nghiêng Ø 0,3 mm, sâu hơn mười lần đường kính. Mũi khoan nhỏ thế gãy ngay."),
    ("<strong>Part B.</strong> Frame ribs from 30 mm steel plate, dozens per shift, ±1 mm, fast and cheap.",
     "<strong>Chi tiết B.</strong> Gân khung từ thép tấm 30 mm, vài chục chi tiết mỗi ca, ±1 mm, nhanh và rẻ."),
]))
A(quiz("q1",
       "To keep an electron beam straight and focused to a spot of a few tens of µm, what must the chamber be like?",
       "Muốn chùm electron đi thẳng và hội tụ thành vết vài chục µm, buồng gia công phải thế nào?",
       [("Filled with oil to cool the part", "ngâm phôi trong dầu để làm mát"),
        ("Filled with inert gas at high pressure", "bơm khí trơ áp suất cao"),
        ("Pumped down to a high vacuum", "hút chân không cao"),
        ("Cooled to below 0 °C", "làm lạnh dưới 0 °C")],
       2,
       "<p><strong>Right.</strong> Electrons are very light; gas molecules scatter them and the beam spreads out.</p>"
       "<p>Electron rất nhẹ; gặp phân tử khí là bị tán xạ, chùm loe ra và mất năng lượng.</p>",
       "<p>Oil and high-pressure gas put many molecules in the beam's path.</p>"
       "<p>Dầu hay khí áp suất cao đều có rất nhiều phân tử cản đường electron. Gợi ý: muốn đường thông thì làm gì với vật chất trên đường đi?</p>"))

A('<h3>II. Key terms / Thuật ngữ chính</h3>')
A('<p>Đọc lướt bảng một lượt; các mục sau dùng lại đúng những từ này.</p>')
A(glossary())

A('<h3>III. EBM principle / Nguyên lý EBM</h3>')
A('<p class="tl-meo">🧠 <b>Emit – Accelerate – Focus – Hit – Heat · Phát – Tăng tốc – Hội tụ – Va – Nóng</b></p>')
A(bi_list([
    ("<strong>Emit:</strong> the heated <strong>cathode</strong> of the <strong>electron gun</strong> releases electrons.",
     "<strong>Phát:</strong> <strong>catốt</strong> nung nóng của <strong>súng điện tử</strong> phát ra electron."),
    ("<strong>Accelerate:</strong> a high <strong>accelerating voltage</strong> (about 50–150 kV, reference value) speeds the electrons up to about half the speed of light.",
     "<strong>Tăng tốc:</strong> <strong>điện áp tăng tốc</strong> cao (khoảng 50–150 kV, giá trị tham khảo) đưa electron tới khoảng một nửa tốc độ ánh sáng."),
    ("<strong>Focus:</strong> the <strong>magnetic lens</strong> focuses the beam to a spot of a few tens of µm; <strong>deflection coils</strong> steer it to the right point.",
     "<strong>Hội tụ:</strong> <strong>thấu kính từ</strong> hội tụ chùm thành vết cỡ vài chục µm; <strong>cuộn lệch</strong> đưa chùm tới đúng điểm."),
    ("<strong>Hit and heat:</strong> the electrons strike the workpiece; their kinetic energy becomes heat in a thin surface layer.",
     "<strong>Va và nóng:</strong> electron đập vào phôi; động năng đổi thành nhiệt ngay trong lớp mỏng bề mặt."),
]))
A('<!--FIG1-->')
A(bi("Why a vacuum? Electrons are very light. Gas molecules scatter them, so the beam spreads and loses energy.",
     "Vì sao cần chân không? Electron rất nhẹ. Phân tử khí làm chúng tán xạ, chùm loe ra và mất năng lượng."))
A(video("Principle", "Nguyên lý", "Cy_R-iZpH8Q", "Electron beam welding animation: CGI explainer", "Hoạt hình chùm điện tử (hàn chùm điện tử)",
        "Cambridge Vacuum Engineering",
        "the heated cathode, the high voltage that accelerates the electrons, the magnetic lens and deflection coils, and the vacuum chamber. The same gun is used for EBM; here the beam welds.",
        "catốt nung nóng, điện áp cao tăng tốc electron, thấu kính từ và cuộn lệch, buồng chân không. Súng điện tử này cũng dùng cho EBM; trong video chùm được dùng để hàn."))
A(r'''<details class="tl-details tl-more">
<summary>🧮 Worked example / Ví dụ: power density of a small beam</summary>
<p>$U = 100\ \text{kV}$, beam current / dòng chùm $I_b = 1\ \text{mA}$: $P = U\cdot I_b = 100\ \text{W}$.</p>
<p>Spot / vết $d = 0{,}1\ \text{mm}$: area / diện tích $\approx 8\cdot10^{-5}\ \text{cm}^2$ → power density / mật độ công suất $\approx 10^{6}\ \text{W/cm}^2$.</p>
<p>Only about a hundred watts, but on a tiny spot — enough to vaporise metal.</p>
<p>Chỉ cỡ trăm oát nhưng dồn vào vết rất nhỏ — đủ làm kim loại bốc hơi.</p>
</details>''')

A('<h3>IV. EBM: removal, parameters, limits / EBM: cơ chế, thông số, giới hạn</h3>')
A('<h4>1. Material removal / Cơ chế bóc vật liệu</h4>')
A('<p class="tl-meo">🧠 <b>Short pulse → vaporise → eject · Xung ngắn → bốc hơi → phun ra</b></p>')
A(bi_list([
    ("At the spot the metal melts and vaporises in an extremely short time. The expanding vapour pushes the molten metal out of the hole.",
     "Tại vết, kim loại nóng chảy rồi bốc hơi trong thời gian cực ngắn. Hơi giãn nở đẩy kim loại lỏng ra khỏi lỗ."),
    ("Drilling uses a <strong>pulsed beam</strong>: each pulse removes a layer; between pulses the material cools, so little heat spreads around the hole.",
     "Khoan lỗ dùng <strong>chùm xung</strong>: mỗi xung bóc một lớp; giữa các xung vật liệu kịp nguội nên nhiệt ít lan ra quanh lỗ."),
    ("Deeper hole: more pulses or more energy per pulse. Smaller hole: a smaller focused spot.",
     "Muốn lỗ sâu hơn: tăng số xung hoặc năng lượng mỗi xung. Muốn lỗ nhỏ hơn: thu nhỏ vết hội tụ."),
]))
A('''<details class="tl-details tl-more">
<summary>📊 Typical EBM values / Số liệu điển hình của EBM (reference values / giá trị tham khảo)</summary>
<table class="tl-table">
<thead><tr><th>Quantity / Đại lượng</th><th>Range / Khoảng</th></tr></thead>
<tbody>
<tr><td>Accelerating voltage · điện áp tăng tốc</td><td>about 50–150 kV</td></tr>
<tr><td>Spot diameter · đường kính vết</td><td>tens to a few hundred µm · vài chục đến vài trăm µm</td></tr>
<tr><td>Drilled holes · lỗ khoan</td><td>from about 0.1 mm; depth up to tens of diameters · từ cỡ 0,1 mm; sâu tới hàng chục lần đường kính</td></tr>
<tr><td>Environment · môi trường</td><td>high vacuum · chân không cao</td></tr>
</tbody></table>
<p>Check machine catalogues before using these values in design. / Đối chiếu catalô máy trước khi dùng trong thiết kế.</p>
</details>''')
A(quiz("q2",
       "Why does EBM drilling of small holes usually use a pulsed beam instead of a continuous one?",
       "Vì sao khoan lỗ nhỏ bằng EBM thường dùng chùm xung thay vì chùm liên tục?",
       [("So that electrons scatter less in the vacuum", "để electron đỡ tán xạ trong chân không"),
        ("So that no X-rays are produced", "để không phát ra tia X"),
        ("So that a lower voltage can be used", "để dùng điện áp thấp hơn"),
        ("So that the work cools between pulses", "để phôi kịp nguội giữa các xung")],
       3,
       "<p><strong>Right.</strong> Short pulses keep the hot zone small and the hole clean.</p>"
       "<p>Xung ngắn giữ vùng nóng nhỏ, hạn chế lớp nóng chảy tái đông, lỗ gọn.</p>",
       "<p>Scattering depends on the vacuum; X-rays appear whenever electrons are stopped, pulsed or not.</p>"
       "<p>Tán xạ do chân không quyết định; tia X sinh ra mỗi khi electron bị hãm, xung hay liên tục đều có. Gợi ý: nghĩ tới vùng nhiệt quanh lỗ.</p>"))

A('<h4>2. Materials and recast layer / Vật liệu và lớp tái đúc</h4>')
A(bi_list([
    ("<strong>Materials:</strong> metals, heat-resistant alloys and ceramics. Non-conductive parts become charged under the beam and need special handling.",
     "<strong>Vật liệu:</strong> kim loại, hợp kim chịu nhiệt, gốm. Phôi cách điện bị tích điện dưới chùm nên cần xử lý riêng."),
    ("<strong>Thermal damage:</strong> hole walls carry a very thin <strong>recast layer</strong>; check it if the part works under fatigue.",
     "<strong>Biến đổi nhiệt:</strong> thành lỗ có <strong>lớp tái đúc</strong> rất mỏng; vẫn phải kiểm tra nếu chi tiết chịu mỏi."),
]))
A('<h4>3. Pros, cons and uses / Ưu, nhược và ứng dụng</h4>')
A('''<div class="tl-scroll"><table class="tl-table tl-table--bi">
<thead><tr><th lang="en">EBM</th><th lang="en">English</th><th lang="vi">Tiếng Việt</th></tr></thead>
<tbody>
<tr><td>Pros · Ưu</td><td lang="en">tiny spot; small, deep, angled holes; very hard or heat-resistant materials; fast electrical steering</td><td lang="vi">vết rất nhỏ; lỗ nhỏ, sâu, nghiêng; vật liệu rất cứng hoặc chịu nhiệt; lái chùm bằng điện, rất nhanh</td></tr>
<tr><td>Cons · Nhược</td><td lang="en">expensive; vacuum pump-down for every load; part size limited by the chamber; slightly tapered holes</td><td lang="vi">đắt; mỗi lần nạp phôi phải hút chân không; phôi giới hạn theo buồng; lỗ hơi côn</td></tr>
<tr><td>Uses · Ứng dụng</td><td lang="en">turbine-blade cooling holes, filter-screen holes, micro-drilling, <strong>electron beam welding</strong> (deep, narrow welds)</td><td lang="vi">lỗ làm mát cánh tuabin, lỗ lưới lọc, khoan vi mô, <strong>hàn chùm điện tử</strong> (mối hàn sâu, hẹp)</td></tr>
</tbody></table></div>''')
A(video("In the shop", "Gia công thực tế", "-Ghqda-s45w", "Electron beam perforation", "Khoan lỗ hàng loạt bằng chùm điện tử",
        "pro beam Group",
        "the pulsed beam drilling hole after hole while the part turns — thousands of equal holes of about 0.1 mm, like a filter screen.",
        "chùm xung khoan hết lỗ này tới lỗ khác khi phôi quay — hàng nghìn lỗ đều nhau cỡ 0,1 mm, như lưới lọc."))
A('''<div class="tl-trap">
<h4>Trap / Bẫy: “X-rays, so everyone nearby is exposed”?</h4>''')
A(bi("X-rays appear when electrons are stopped in the workpiece. The chamber is fully shielded (often with lead); the operator stays outside. The real danger: opening the door wrongly or repairing without the interlock.",
     "Tia X sinh ra khi electron bị hãm ở phôi. Buồng che chắn kín (thường có lớp chì), người vận hành đứng ngoài. Nguy hiểm thật: mở cửa sai quy trình hoặc sửa chữa khi chưa khoá liên động."))
A('</div>')
A('''<details class="tl-details tl-more">
<summary>⚠️ EBM safety / An toàn EBM</summary>''')
A(bi_list([
    ("Never bypass the chamber-door interlock.",
     "Không bao giờ vô hiệu hoá khoá liên động cửa buồng."),
    ("High voltage: switch off and discharge before opening.",
     "Điện áp cao: ngắt và xả điện trước khi mở."),
]))
A('</details>')

A('<h3>V. Plasma arc cutting / Cắt plasma</h3>')
A('<p class="tl-meo">🧠 <b>Arc + gas → plasma → melt and blow · Hồ quang + khí → plasma → chảy và thổi</b></p>')
A(bi_list([
    ("An arc between the electrode and the plate <strong>ionises</strong> the gas into plasma at tens of thousands of kelvin (reference value).",
     "Hồ quang giữa điện cực và tấm <strong>ion hoá</strong> khí thành plasma nhiệt độ cỡ hàng chục nghìn kelvin (tham khảo)."),
    ("The narrow <strong>nozzle</strong> squeezes it into a <strong>constricted arc</strong>: a thin, very fast jet.",
     "<strong>Vòi phun</strong> hẹp ép nó thành <strong>hồ quang thắt</strong>: tia nhỏ, tốc độ rất cao."),
    ("The jet melts the metal and blows it out of the <strong>kerf</strong>. <strong>Plasma gas</strong>: air, nitrogen or mixtures.",
     "Tia làm chảy kim loại và thổi khỏi <strong>rãnh cắt</strong>. <strong>Khí plasma</strong>: không khí, nitơ hoặc hỗn hợp."),
]))
A('<!--FIG2-->')
A(bi(
    "<strong>Conductive metals only:</strong> the arc must pass through the plate to close the circuit. Steel, stainless steel, aluminium and copper: yes. Wood, plastic, glass, ceramics: no (with an ordinary transferred-arc torch).",
    "<strong>Chỉ kim loại dẫn điện:</strong> hồ quang phải đi qua tấm để khép mạch. Thép, inox, nhôm, đồng: cắt được. Gỗ, nhựa, kính, gốm: không (với đầu cắt hồ quang chuyển thông thường)."))
A(video("Principle", "Nguyên lý", "aQ7pfjtlVUk", "How does plasma cutting work", "Cắt plasma hoạt động thế nào",
        "Hypertherm Asia Pacific",
        "gas becomes plasma when the arc ionises it; the nozzle squeezes the arc; the jet melts the metal and blows it out of the kerf.",
        "khí thành plasma khi hồ quang ion hoá nó; vòi phun thắt hồ quang; tia làm chảy kim loại và thổi khỏi rãnh cắt."))
A(video("In the shop", "Gia công thực tế", "k_KFfgF9HNw", "XPR460: pierce and cut 50 mm aluminium", "XPR460: xuyên lỗ và cắt nhôm dày 50 mm",
        "Hypertherm Asia Pacific",
        "the torch pierces first, then moves; watch the bright arc and the molten metal blown out under the plate.",
        "mỏ cắt xuyên lỗ trước rồi mới chạy; nhìn hồ quang sáng và kim loại chảy bị thổi ra phía dưới tấm."))
A('<details class="tl-details tl-more"><summary>🔥 Plasma vs oxy-fuel / Plasma khác cắt oxy – khí cháy</summary>')
A(bi_list([
    ("<strong>Not oxy-fuel:</strong> an oxy-fuel flame burns (oxidises) carbon steel, so it cannot cut stainless steel or aluminium. Plasma melts and blows, so it cuts any conductive metal.",
     "<strong>Khác oxy – khí cháy:</strong> ngọn lửa đốt cháy (oxy hoá) thép cacbon nên không cắt được inox, nhôm. Plasma làm chảy rồi thổi nên cắt được mọi kim loại dẫn điện."),
]))
A('</details>')
A('''<details class="tl-details tl-more">
<summary>📊 Typical plasma values / Số liệu điển hình của cắt plasma (reference values / giá trị tham khảo)</summary>
<table class="tl-table">
<thead><tr><th>Quantity / Đại lượng</th><th>Range / Khoảng</th></tr></thead>
<tbody>
<tr><td>Common thickness · chiều dày phổ biến</td><td>a few mm to about 50 mm · vài mm đến khoảng 50 mm</td></tr>
<tr><td>Kerf width · bề rộng rãnh cắt</td><td>about 1.5–4 mm · cỡ 1,5–4 mm</td></tr>
<tr><td>Usual tolerance · dung sai thông dụng</td><td>about ±0.5–1 mm; high-definition systems do better · cỡ ±0,5–1 mm; hệ độ nét cao tốt hơn</td></tr>
<tr><td>Cut edge · cạnh cắt</td><td>a few degrees of bevel, some dross · vát vài độ, có xỉ bám</td></tr>
</tbody></table>
<p>Check machine catalogues before use. / Đối chiếu catalô máy trước khi dùng.</p>
</details>''')
A(quiz("q3",
       "Which of these can NOT be cut with an ordinary plasma arc torch?",
       "Vật liệu nào KHÔNG cắt được bằng đầu cắt plasma thông thường?",
       [("Carbon steel, 20 mm thick", "thép cacbon dày 20 mm"),
        ("Aluminium sheet", "nhôm tấm"),
        ("Stainless steel", "inox"),
        ("Insulating glass or ceramic", "kính hoặc gốm cách điện")],
       3,
       "<p><strong>Right.</strong> The arc must pass through the plate; an insulator cannot close the circuit.</p>"
       "<p>Hồ quang phải đi qua tấm về cực dương; phôi cách điện không khép được mạch.</p>",
       "<p>Steel, aluminium and stainless steel all conduct, so plasma cuts them.</p>"
       "<p>Thép, nhôm, inox đều dẫn điện nên cắt được. Gợi ý: hồ quang cần điều kiện gì ở phía phôi?</p>"))

A('<h3>VI. Plasma vs laser / Plasma so với laser</h3>')
A('''<div class="tl-scroll"><table class="tl-table tl-table--bi">
<thead><tr><th></th><th lang="en">Plasma · Plasma</th><th lang="en">Fibre laser · Laser sợi quang</th></tr></thead>
<tbody>
<tr><td>Thin sheet · Tấm mỏng</td><td>cuts, but wide kerf · cắt được nhưng rãnh rộng</td><td>fast, narrow kerf, clean edge · nhanh, rãnh hẹp, cạnh sạch</td></tr>
<tr><td>Thick plate · Tấm dày</td><td>fast, cheaper · nhanh, rẻ hơn</td><td>needs very high power, costly · cần công suất rất lớn, đắt</td></tr>
<tr><td>Materials · Vật liệu</td><td>conductive metals only · chỉ kim loại dẫn điện</td><td>metals and many non-metals · kim loại và nhiều phi kim</td></tr>
<tr><td>Heat zone · Vùng nhiệt</td><td>wide · rộng</td><td>narrow · hẹp</td></tr>
</tbody></table></div>''')
A(bi_list([
    ("<strong>Plasma:</strong> + fast on thick plate, cheaper than a high-power laser, no vacuum; − wide kerf, bevel, low accuracy, wider <strong>HAZ</strong>, noise, fumes, glare.",
     "<strong>Plasma:</strong> + tấm dày nhanh, rẻ hơn laser công suất lớn, không cần chân không; − rãnh rộng, cạnh vát, kém chính xác, <strong>vùng ảnh hưởng nhiệt</strong> rộng, ồn, khói, chói."),
]))
A('''<div class="tl-trap">
<h4>Trap / Bẫy: “plasma is hotter, so it beats laser”?</h4>''')
A(bi("Hotter is not more accurate. The wide plasma jet gives a wide kerf and a bevel; the thin laser beam is more accurate on thin sheet. Each wins in its own thickness range.",
     "Nóng hơn không có nghĩa chính xác hơn. Tia plasma to nên rãnh rộng, cạnh vát; tia laser nhỏ nên chính xác hơn trên tấm mỏng. Mỗi loại thắng ở một khoảng chiều dày."))
A('</div>')
A('''<details class="tl-details tl-more">
<summary>⚠️ Plasma safety / An toàn khi cắt plasma</summary>''')
A(bi_list([
    ("Wear a dark face shield against arc glare and UV.",
     "Đeo mặt nạ kính tối chống chói hồ quang và tia UV."),
    ("Extract fumes: stainless and coated steel give toxic metal fumes.",
     "Hút khói: inox, thép mạ sinh khói kim loại độc."),
    ("High open-circuit voltage; loud noise — wear ear protection.",
     "Điện áp không tải cao; tiếng ồn lớn — đeo bảo vệ tai."),
]))
A('</details>')
A(quiz("q4",
       "500 small parts are cut from 2 mm steel sheet; edges must be clean and tolerances tight. Better choice?",
       "Cắt 500 chi tiết nhỏ từ thép tấm 2 mm, cạnh phải sạch, dung sai chặt. Chọn công nghệ nào hợp hơn?",
       [("Fibre laser: narrow kerf, fast on thin sheet", "laser sợi quang: rãnh hẹp, nhanh trên tấm mỏng"),
        ("Plasma, because plasma is hotter", "plasma, vì plasma nóng hơn"),
        ("EBM, because the beam is the smallest", "EBM, vì chùm điện tử nhỏ nhất"),
        ("Oxy-fuel cutting, because it is cheap", "cắt oxy – khí cháy cho rẻ")],
       0,
       "<p><strong>Right.</strong> Thin sheet, small parts, clean edges: the laser's strong zone.</p>"
       "<p>Tấm mỏng, chi tiết nhỏ, cạnh sạch là vùng mạnh của laser; rãnh hẹp, vùng nhiệt nhỏ giữ được dung sai.</p>",
       "<p>Plasma and oxy-fuel give wide kerfs; EBM needs a vacuum chamber and is too costly for 500 sheet parts.</p>"
       "<p>Plasma và oxy – khí cháy cho rãnh rộng; EBM cần buồng chân không, quá đắt cho 500 chi tiết tấm. Xem lại bảng so sánh.</p>"))

A('<h3>VII. Choosing / Chọn khi nào</h3>')
A('''<div class="tl-box tl-note">
<p class="tl-label">🧭 When to choose / Khi nào chọn (nối sang Bài 11)</p>''')
A(bi_list([
    ("<strong>EBM:</strong> tiny, deep or angled holes, deep narrow welds, high-value parts. <strong>Not</strong> for parts too big for the chamber or cheap large batches.",
     "<strong>EBM:</strong> lỗ rất nhỏ, sâu, nghiêng, mối hàn sâu – hẹp, chi tiết giá trị cao. <strong>Không</strong> chọn cho chi tiết không vừa buồng, số lượng lớn giá rẻ."),
    ("<strong>Plasma:</strong> conductive metal, thick plate, ±1 mm, fast and cheap. <strong>Not</strong> for clean edges, tight tolerances, small thin-sheet parts or insulators → laser or water jet.",
     "<strong>Plasma:</strong> kim loại dẫn điện, tấm dày, ±1 mm, nhanh và rẻ. <strong>Không</strong> chọn khi cần cạnh sạch, dung sai chặt, chi tiết nhỏ tấm mỏng hoặc vật liệu cách điện → laser hoặc tia nước."),
]))
A('</div>')

A('<h3>VIII. Say it back / Trả bài</h3>')
A('''<div class="tl-box tl-box--think tl-check">
<p class="tl-label">🎤 Answer aloud, then open / Nói thành lời rồi mới mở</p>
<details class="tl-details"><summary>Three steps that turn electrons into heat in EBM? · Ba bước biến electron thành nhiệt trong EBM?</summary>
<p>Accelerate with high voltage → focus with a magnetic lens → hit the work; kinetic energy becomes heat.</p>
<p>Tăng tốc bằng điện áp cao → hội tụ bằng thấu kính từ → va phôi, động năng đổi thành nhiệt.</p></details>
<details class="tl-details"><summary>Why does EBM need a vacuum but plasma does not? · Vì sao EBM cần chân không, plasma thì không?</summary>
<p>Gas scatters electrons. A plasma jet is hot gas, so it works in air.</p>
<p>Khí làm electron tán xạ. Tia plasma vốn là khí nóng nên làm việc ngoài không khí.</p></details>
<details class="tl-details"><summary>30 mm steel plate, ±1 mm: which process, and why? · Thép tấm 30 mm, ±1 mm: chọn gì, vì sao?</summary>
<p>Plasma: conductive metal, thick plate, wide tolerance, fast and cheap.</p>
<p>Plasma: kim loại dẫn điện, tấm dày, dung sai rộng, nhanh và rẻ.</p></details>
</div>
<div class="tl-box tl-box--rule tl-keep">
<p class="tl-label">Take away / Mang về</p>
<ul>
<li>EBM: accelerate – focus – hit – heat; vacuum stops scattering.<br><em>EBM: tăng tốc – hội tụ – va – nóng; chân không để không tán xạ.</em></li>
<li>X-rays: full shielding, door interlock.<br><em>Tia X: che chắn kín, khoá liên động cửa.</em></li>
<li>Plasma: arc + gas; conductive metals only.<br><em>Plasma: hồ quang + khí; chỉ kim loại dẫn điện.</em></li>
<li>Plasma: thick, cheap, rough. Laser: thin, precise.<br><em>Plasma: tấm dày, rẻ, thô. Laser: tấm mỏng, nét.</em></li>
</ul>
</div>''')

theory = "\n".join(H)
for tag, f in (("<!--FIG1-->", fig1), ("<!--FIG2-->", fig2)):
    assert theory.count(tag) == 1, tag
    theory = theory.replace(tag, f())
(HERE / "theory.html").write_text(theory, encoding="utf8")

# ---------------------------------------------------------------- đề kiểm tra 20 câu
TOPIC = "GCPT-EN Bài 8: Gia công chùm tia điện tử và plasma (EBM, PAM)"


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
    Q("In EBM, which energy turns into heat at the workpiece?",
      "Trong EBM, năng lượng nào biến thành nhiệt tại phôi?",
      [("Chemical energy of a fuel gas", "hoá năng của khí cháy"),
       ("Kinetic energy of the electrons", "động năng của electron"),
       ("Energy of an electric spark", "năng lượng tia lửa điện"),
       ("Energy of ultrasonic vibration", "năng lượng dao động siêu âm")], 1,
      "Fast electrons hit the work; their kinetic energy becomes heat in a thin surface layer.",
      "Electron nhanh đập vào phôi; động năng đổi thành nhiệt trong lớp mỏng bề mặt."),
    Q("Why must EBM work in a high vacuum?",
      "Vì sao EBM phải làm việc trong chân không cao?",
      [("Gas molecules would scatter the beam", "phân tử khí làm chùm tán xạ"),
       ("The vacuum cools the workpiece", "chân không làm mát phôi"),
       ("The vacuum stops all X-rays", "chân không chặn hết tia X"),
       ("The vacuum removes fumes faster", "chân không hút khói nhanh hơn")], 0,
      "Electrons are very light; gas molecules scatter them and the beam spreads and loses energy.",
      "Electron rất nhẹ; phân tử khí làm chúng tán xạ, chùm loe ra và mất năng lượng."),
    Q("Which part of an EBM machine focuses the beam into a small spot?",
      "Bộ phận nào của máy EBM hội tụ chùm thành vết nhỏ?",
      [("The heated cathode", "catốt nung nóng"),
       ("The vacuum pump", "bơm chân không"),
       ("The magnetic lens", "thấu kính từ"),
       ("The workpiece table", "bàn gá phôi")], 2,
      "Magnetic lens coils focus the beam; deflection coils then steer it.",
      "Cuộn dây thấu kính từ hội tụ chùm; cuộn lệch sau đó dẫn chùm tới đúng điểm."),
    Q("What is a typical accelerating voltage in EBM?",
      "Điện áp tăng tốc điển hình của EBM là bao nhiêu?",
      [("About 50–60 V", "khoảng 50–60 V"),
       ("About 0.5–1.5 kV", "khoảng 0,5–1,5 kV"),
       ("About 5–15 MV", "khoảng 5–15 MV"),
       ("About 50–150 kV", "khoảng 50–150 kV")], 3,
      "Reference value: about 50–150 kV.",
      "Giá trị tham khảo: khoảng 50–150 kV."),
    Q("An EBM beam has U = 100 kV and beam current I = 1 mA. Using P = U·I, its power is…",
      "Chùm EBM có U = 100 kV, dòng chùm I = 1 mA. Theo P = U·I, công suất chùm là…",
      [("100 W", "100 W"),
       ("10 W", "10 W"),
       ("1 kW", "1 kW"),
       ("100 kW", "100 kW")], 0,
      "P = 100 000 V × 0.001 A = 100 W — small power, but on a tiny spot.",
      "P = 100 000 V × 0,001 A = 100 W — công suất nhỏ nhưng dồn vào vết rất nhỏ.", "trung-binh"),
    Q("Why are small holes drilled with a pulsed electron beam?",
      "Vì sao khoan lỗ nhỏ bằng chùm điện tử dạng xung?",
      [("Pulses stop X-ray emission", "xung làm hết phát tia X"),
       ("Pulses need a lower voltage", "xung cần điện áp thấp hơn"),
       ("Less heat spreads around the hole", "nhiệt ít lan ra quanh lỗ"),
       ("Electrons scatter less in a pulse", "electron ít tán xạ hơn khi phát xung")], 2,
      "Each pulse removes a layer; the work cools between pulses, so the hot zone stays small.",
      "Mỗi xung bóc một lớp; phôi nguội giữa các xung nên vùng nóng nhỏ.", "trung-binh"),
    Q("Where do the X-rays in an EBM machine come from?",
      "Tia X trong máy EBM sinh ra từ đâu?",
      [("The vacuum pump's motor", "động cơ bơm chân không"),
       ("Electrons braked at the work", "electron bị hãm ở phôi"),
       ("The hot metal vapour cloud", "đám hơi kim loại nóng"),
       ("The magnetic lens current", "dòng điện cuộn thấu kính")], 1,
      "Fast electrons braked in the workpiece emit X-rays, so the chamber is shielded.",
      "Electron nhanh bị hãm ở phôi phát ra tia X, nên buồng phải che chắn kín."),
    Q("Which is a real disadvantage of EBM?",
      "Đâu là nhược điểm thật của EBM?",
      [("It cannot machine hard alloys", "không gia công được hợp kim cứng"),
       ("It only makes holes over 5 mm", "chỉ làm được lỗ trên 5 mm"),
       ("It needs an abrasive slurry", "cần bùn hạt mài"),
       ("Costly, needs vacuum pump-down", "đắt, phải hút chân không")], 3,
      "EBM handles hard alloys and very small holes; its drawbacks are cost, vacuum time and chamber size.",
      "EBM gia công được hợp kim cứng và lỗ rất nhỏ; nhược điểm là đắt, mất thời gian hút chân không, phôi giới hạn theo buồng."),
    Q("Which job is a typical EBM application?",
      "Việc nào là ứng dụng điển hình của EBM?",
      [("Cooling holes in turbine blades", "lỗ làm mát cánh tuabin"),
       ("Cutting 30 mm steel frame ribs", "cắt gân khung thép 30 mm"),
       ("Cutting large wooden panels", "cắt tấm gỗ lớn"),
       ("Cutting thick stone slabs", "cắt tấm đá dày")], 0,
      "Small, deep, angled holes in superalloy blades are a classic EBM job.",
      "Lỗ nhỏ, sâu, nghiêng trên cánh tuabin siêu hợp kim là việc điển hình của EBM."),
    Q("An electron beam weld is typically…",
      "Mối hàn chùm điện tử thường…",
      [("wide and shallow", "rộng và nông"),
       ("wide and deep", "rộng và sâu"),
       ("narrow and shallow", "hẹp và nông"),
       ("deep and narrow", "sâu và hẹp")], 3,
      "The focused beam has a very high power density, so it penetrates deep with a narrow weld.",
      "Chùm hội tụ có mật độ công suất rất cao nên ngấu sâu, mối hàn hẹp."),
    Q("What is found on the wall of a hole drilled by EBM?",
      "Thành lỗ khoan bằng EBM có gì?",
      [("A hardened case several mm thick", "lớp tôi cứng dày vài mm"),
       ("A very thin recast layer", "lớp tái đúc rất mỏng"),
       ("A coating of abrasive grains", "lớp hạt mài bám"),
       ("A layer of deposited copper", "lớp đồng bám vào")], 1,
      "Molten metal that is not ejected re-solidifies as a thin recast layer; check it for fatigue parts.",
      "Kim loại lỏng không bị đẩy hết đông lại thành lớp tái đúc mỏng; chi tiết chịu mỏi phải kiểm tra.", "trung-binh"),
    Q("In plasma cutting, what turns the gas into plasma?",
      "Trong cắt plasma, cái gì biến khí thành plasma?",
      [("Burning acetylene in oxygen", "đốt axetylen trong oxy"),
       ("A laser heating the gas", "laser đốt nóng khí"),
       ("An electric arc ionising the gas", "hồ quang điện ion hoá khí"),
       ("Electrons fired in a vacuum", "electron bắn trong chân không")], 2,
      "The arc between the electrode and the plate ionises the gas.",
      "Hồ quang giữa điện cực và tấm ion hoá dòng khí."),
    Q("What does the nozzle of a plasma torch do?",
      "Vòi phun của đầu cắt plasma có nhiệm vụ gì?",
      [("Squeezes the arc into a thin jet", "ép hồ quang thành tia nhỏ"),
       ("Cools the plate after cutting", "làm nguội tấm sau khi cắt"),
       ("Collects dross under the plate", "gom xỉ rơi dưới tấm"),
       ("Supplies power to the arc", "cấp điện cho hồ quang")], 0,
      "The narrow nozzle constricts the arc and gas into a hot, fast jet.",
      "Vòi phun hẹp thắt hồ quang và dòng khí thành tia nóng, nhanh."),
    Q("Which material can an ordinary plasma torch cut?",
      "Đầu cắt plasma thông thường cắt được vật liệu nào?",
      [("Window glass sheet", "tấm kính cửa"),
       ("Stainless steel plate", "tấm inox"),
       ("Plywood board", "tấm gỗ dán"),
       ("Ceramic floor tile", "gạch gốm lát nền")], 1,
      "Stainless steel conducts electricity; glass, wood and ceramic do not.",
      "Inox dẫn điện; kính, gỗ, gốm thì không."),
    Q("Which protection is essential for the operator during plasma cutting?",
      "Người vận hành cắt plasma bắt buộc phải có bảo hộ nào?",
      [("A lead apron against X-rays", "áo chì chống tia X"),
       ("A mask against abrasive slurry", "khẩu trang chống bùn hạt mài"),
       ("Rubber gloves against electrolyte", "găng cao su chống dung dịch điện phân"),
       ("A dark face shield against arc UV", "mặt nạ kính tối chống UV")], 3,
      "The plasma arc gives strong glare and UV; fume extraction and ear protection are also needed. X-rays belong to EBM, slurry to USM, electrolyte to ECM.",
      "Hồ quang plasma chói và phát nhiều tia UV; còn cần hút khói và bảo vệ tai. Tia X thuộc EBM, bùn hạt mài thuộc USM, dung dịch điện phân thuộc ECM."),
    Q("What can plasma cut that an oxy-fuel flame cannot?",
      "Plasma cắt được gì mà ngọn lửa oxy – khí cháy không cắt được?",
      [("Thin paper and cardboard", "giấy và bìa mỏng"),
       ("Glass and ceramic plates", "tấm kính và gốm"),
       ("Stainless steel and aluminium", "inox và nhôm"),
       ("Only plain carbon steel", "chỉ thép cacbon thường")], 2,
      "Oxy-fuel burns (oxidises) carbon steel only; plasma melts and blows any conductive metal.",
      "Oxy – khí cháy chỉ đốt cháy được thép cacbon; plasma làm chảy rồi thổi mọi kim loại dẫn điện.", "trung-binh"),
    Q("What is a typical kerf width in plasma cutting?",
      "Bề rộng rãnh cắt plasma điển hình là bao nhiêu?",
      [("About 0.01–0.05 mm", "khoảng 0,01–0,05 mm"),
       ("About 1.5–4 mm", "khoảng 1,5–4 mm"),
       ("About 10–20 mm", "khoảng 10–20 mm"),
       ("About 30–50 mm", "khoảng 30–50 mm")], 1,
      "Reference value: about 1.5–4 mm — much wider than a laser kerf.",
      "Giá trị tham khảo: cỡ 1,5–4 mm — rộng hơn nhiều so với rãnh laser."),
    Q("A typical plasma-cut edge is…",
      "Cạnh cắt plasma điển hình…",
      [("slightly bevelled, with some dross", "hơi vát, có xỉ bám"),
       ("perfectly square and mirror-bright", "vuông tuyệt đối, bóng gương"),
       ("rounded and full of cracks", "bo tròn, đầy vết nứt"),
       ("coated with abrasive grains", "phủ đầy hạt mài")], 0,
      "The edge has a few degrees of bevel and some dross on the bottom.",
      "Cạnh vát vài độ và có xỉ bám ở mép dưới."),
    Q("40 frame ribs are cut from 30 mm steel plate, tolerance ±1 mm, in one shift. Best choice?",
      "Cắt 40 gân khung từ thép tấm 30 mm, dung sai ±1 mm, xong trong một ca. Chọn công nghệ nào?",
      [("EBM in a vacuum chamber", "EBM trong buồng chân không"),
       ("Low-power fibre laser", "laser sợi quang công suất thấp"),
       ("Wire EDM", "cắt dây tia lửa điện"),
       ("Plasma cutting", "cắt plasma")], 3,
      "Conductive, thick plate, wide tolerance, fast and cheap → plasma. EBM chambers do not suit large plates; a low-power laser cannot cut 30 mm well; wire EDM is far too slow.",
      "Dẫn điện, tấm dày, dung sai rộng, cần nhanh và rẻ → plasma. Buồng EBM không hợp tấm lớn; laser công suất thấp khó cắt 30 mm; cắt dây quá chậm.", "trung-binh"),
    Q("Compared with plasma, a fibre laser on thin sheet gives…",
      "So với plasma, laser sợi quang trên tấm mỏng cho…",
      [("a wider kerf and a wider HAZ", "rãnh rộng hơn, vùng nhiệt rộng hơn"),
       ("more dross and a bevelled edge", "nhiều xỉ hơn, cạnh vát hơn"),
       ("a narrower kerf and a cleaner edge", "rãnh hẹp hơn, cạnh sạch hơn"),
       ("lower accuracy on small parts", "độ chính xác thấp hơn với chi tiết nhỏ")], 2,
      "The laser beam is thin, so the kerf is narrow, the HAZ small and the edge clean.",
      "Tia laser nhỏ nên rãnh hẹp, vùng nhiệt nhỏ, cạnh sạch.", "trung-binh"),
]
assert len(QS) == 20
cnt = [sum(q["answer"] == i for q in QS) for i in range(4)]
assert cnt == [5, 5, 5, 5], cnt

exam = {
    "title": "Kiểm tra: Electron Beam and Plasma Arc Machining (EBM, PAM) — 20 câu song ngữ",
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
               "lesson_title": "Bài 8. Electron Beam and Plasma Arc Machining (EBM, PAM) — "
                               "Gia công chùm tia điện tử và plasma"},
    "theory_title": "Electron Beam & Plasma Arc Machining · Gia công chùm tia điện tử và plasma",
    "theory_subtitle": "Key terms · EBM principle · Plasma cutting · Plasma vs laser · Choosing · 20-question test",
    "theory_html": theory,
    "worked_examples": [],
    "exam": exam,
    "raster_images": [],
}
(HERE / "bundle.json").write_text(json.dumps(bundle, ensure_ascii=False, indent=1), encoding="utf8")
print("đã ghi theory.html", len(theory), "ký tự; bundle.json", len(QS), "câu, đáp án a–d:", cnt)
