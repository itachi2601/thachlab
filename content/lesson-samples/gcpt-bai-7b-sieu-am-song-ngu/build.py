#!/usr/bin/env python3
"""GCPT song ngữ (môn gcpt-en, từ 15/12/2026 là Bài 7; lesson 238) – trước là Bài 7b. Ultrasonic Machining (USM) — bài song ngữ Anh–Việt + đề kiểm tra 20 câu.

Dùng: python3 build.py  → theory.html + bundle.json
Song ngữ theo khuôn `.tl-bi` (EN trái | VI phải trên màn rộng, xếp dọc trên điện thoại; CSS sẵn trong globals.css).
Số liệu kỹ thuật thống nhất với Bài 7 (gcpt-bai-7-sieu-am), ghi dạng khoảng + "tham khảo" (docs/MON-GCPT-QUY-CACH.md).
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
_AUDIO_MAN = HERE.parents[2] / "public/assets/gcpt/bai-7b/audio.json"
AUDIO = json.loads(_AUDIO_MAN.read_text(encoding="utf-8")) if _AUDIO_MAN.exists() else {}


def speak(word):
    f = AUDIO.get(word)
    audio = f' data-tl-audio="/assets/gcpt/bai-7b/audio/{f}"' if f else ""
    return f'<button type="button" class="tl-speak" data-tl-speak="{word}"{audio} aria-label="Nghe">🔊</button>'


def quiz(name, q_en, q_vi, opts, ok, fb_ok, fb_no):
    """opts: [(en, vi)], ok: chỉ số đáp án đúng."""
    o = [f'<div class="tl-box tl-box--think tl-check">', '<p class="tl-label">Check / Tự kiểm tra</p>',
         f'<p><strong>{q_en}</strong><br><em>{q_vi}</em></p>', '<div class="tl-quiz">']
    for i, (en, vi) in enumerate(opts):
        k = "abcd"[i]
        cls = "tl-ok" if i == ok else "tl-no"
        o.append(f'<input type="radio" name="tlg7b-{name}" id="tlg7b-{name}{k}">'
                 f'<label for="tlg7b-{name}{k}" class="tl-opt {cls}">{"ABCD"[i]}. {en} <em>({vi})</em></label>')
    o.append(f'<div class="tl-fb tl-fb--ok">{fb_ok}</div>')
    o.append(f'<div class="tl-fb tl-fb--no">{fb_no}</div>')
    o.append('</div></div>')
    return "\n".join(o)


# ---------------------------------------------------------------- hình SVG (nhãn song ngữ)
R, O = "#dc2626", "#ea580c"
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
    o = []
    o.append(f'<rect x="120" y="18" width="60" height="36" {SOLID}/>')
    o.append(T(190, 30, "Generator + transducer", w="700"))
    o.append(T(190, 46, "Bộ phát + đầu biến đổi", it=True))
    o.append(poly([(125, 54), (175, 54), (158, 118), (142, 118)], SOLID))
    o.append(T(190, 82, "Horn (sonotrode)", w="700"))
    o.append(T(190, 98, "Cần khuếch đại", it=True))
    o.append(f'<rect x="142" y="118" width="16" height="36" {SOLID}/>')
    o.append(T(190, 128, "Tool (soft steel)", w="700"))
    o.append(T(190, 144, "Dụng cụ (thép mềm)", it=True))
    o.append(f'<line x1="104" y1="122" x2="104" y2="152" stroke="{R}" stroke-width="2.2"/>'
             + chevron(104, 122, 0, -1, R, 2.2, 9) + chevron(104, 152, 0, 1, R, 2.2, 9))
    o.append(T(8, 118, "Vibration", c=R, w="700"))
    o.append(T(8, 134, "Rung dọc", c=R, it=True))
    o.append(T(8, 150, "~ tens of µm", c=R))
    for x in (140, 148, 156, 164):
        o.append(f'<circle cx="{x}" cy="161" r="3" fill="{O}"/>')
    o.append(T(190, 164, "Abrasive slurry", c=O, w="700"))
    o.append(T(190, 180, "Bùn hạt mài", c=O, it=True))
    o.append(f'<rect x="70" y="170" width="160" height="40" {PLATE}/>')
    o.append(T(240, 200, "Brittle workpiece", w="700"))
    o.append(T(240, 216, "Phôi giòn", it=True))
    return fig(svg(232, "USM machine / Sơ đồ máy USM", o),
               "Figure 1 / Hình 1. USM set-up: generator, transducer, horn and vibrating tool; abrasive slurry (orange) "
               "fills the gap. — Sơ đồ máy USM: bộ phát, đầu biến đổi, cần khuếch đại, dụng cụ rung; bùn hạt mài (cam) "
               "nằm trong khe giữa dụng cụ và phôi.")


def fig2():
    o = []
    o.append(f'<rect x="40" y="56" width="170" height="26" {SOLID}/>')
    for x in (80, 170):
        o.append(ar(x, 14, x, 52, R))
    o.append(T(220, 66, "Vibrating tool", w="700"))
    o.append(T(220, 82, "Dụng cụ rung", it=True))
    for x, y in ((80, 96), (125, 100), (170, 96)):
        o.append(f'<circle cx="{x}" cy="{y}" r="11" fill="{O}" fill-opacity="0.8" stroke="{O}" stroke-width="1.5"/>')
    o.append(T(220, 104, "Abrasive grains · Hạt mài", c=O, w="700"))
    d = "M40 112 L68 112 L80 130 L92 112 L112 112 L125 136 L138 112 L158 112 L170 128 L182 112 L210 112 L210 176 L40 176 Z"
    o.append(f'<path d="{d}" {PLATE}/>')
    o.append(T(220, 130, "Micro-cracks → chips", w="700"))
    o.append(T(220, 146, "Vi nứt → bong mảnh", it=True))
    o.append(T(220, 170, "Brittle workpiece · Phôi giòn"))
    return fig(svg(196, "Grain impact / Hạt mài đập vào phôi", o),
               "Figure 2 / Hình 2. The tool hammers the grains into the work surface; brittle material cracks and "
               "chips away. — Dụng cụ đẩy hạt mài đập xuống; phôi giòn vi nứt và bong mảnh nhỏ.")


# ---------------------------------------------------------------- bảng thuật ngữ
GLOSSARY = [
    ("ultrasonic machining (USM)", "gia công siêu âm", "bóc vật liệu bằng hạt mài được dụng cụ rung siêu âm đập vào phôi"),
    ("ultrasonic", "siêu âm", "dao động từ khoảng 20 kHz trở lên, trên ngưỡng nghe của người"),
    ("transducer", "đầu biến đổi", "bộ biến đổi (thường là áp điện): biến dao động điện thành dao động cơ"),
    ("piezoelectric", "áp điện", "loại đầu biến đổi dùng gốm áp điện, phổ biến nhất"),
    ("horn / sonotrode", "cần khuếch đại", "thanh thu hẹp dần, tăng biên độ rung tới dụng cụ"),
    ("tool", "dụng cụ", "phần rung có hình của lỗ cần làm"),
    ("abrasive slurry", "bùn hạt mài", "hạt mài trộn trong nước, bơm vào khe gia công"),
    ("abrasive grain", "hạt mài", "hạt rất cứng (B₄C, SiC, Al₂O₃) — lưỡi cắt thật"),
    ("workpiece", "phôi", "chi tiết đang được gia công"),
    ("brittle", "giòn", "nứt vỡ khi bị đập, ít biến dạng (kính, gốm)"),
    ("ductile", "dẻo", "biến dạng trước khi đứt (đồng, nhôm, thép mềm)"),
    ("amplitude", "biên độ", "độ dịch chuyển lớn nhất của đầu dụng cụ khi rung"),
    ("frequency", "tần số", "số lần rung mỗi giây (Hz)"),
    ("resonance", "cộng hưởng", "rung mạnh nhất khi chiều dài cần khớp bước sóng"),
    ("static feed force", "lực ép tĩnh", "lực đẩy dụng cụ xuống phôi"),
    ("overcut", "lượng rộng lỗ", "độ rộng thừa: phần lỗ rộng hơn dụng cụ"),
    ("material removal rate (MRR)", "năng suất bóc vật liệu", "thể tích vật liệu bóc được trong một phút"),
    ("tool wear", "mòn dụng cụ", "dụng cụ cũng bị hạt mài bào mòn"),
    ("heat-affected zone (HAZ)", "vùng ảnh hưởng nhiệt", "lớp vật liệu bị biến đổi do nhiệt; USM không có"),
    ("rotary ultrasonic machining (RUM)", "gia công siêu âm quay", "dụng cụ kim cương vừa quay vừa rung, không dùng bùn"),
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
    ("Explain how a <strong>soft tool</strong> can machine a <strong>hard, brittle</strong> workpiece.",
     "Giải thích vì sao <strong>dụng cụ mềm</strong> vẫn gia công được <strong>phôi cứng, giòn</strong>."),
    ("Name the main parts of a USM machine and the role of the abrasive slurry.",
     "Gọi tên các bộ phận chính của máy USM và vai trò của bùn hạt mài."),
    ("Describe how the process parameters affect MRR, accuracy and surface finish.",
     "Mô tả ảnh hưởng của các thông số tới năng suất, độ chính xác và độ nhám."),
    ("Read and use about 20 English technical terms of USM.",
     "Đọc hiểu và dùng khoảng 20 thuật ngữ tiếng Anh của USM."),
]))
A('''<p>Bài này là bản <strong>song ngữ</strong> bổ trợ cho Bài 7 (phiếu nhóm thuyết trình và câu tự luận mẫu ở Bài 7): mỗi ý viết tiếng Anh trước, tiếng Việt ngay dưới (màn hình rộng: hai cột cạnh nhau). Đọc câu tiếng Anh trước, đoán nghĩa, rồi mới đối chiếu tiếng Việt. Bấm 🔊 để nghe thuật ngữ.</p>
<p>Cuối bài có đề <strong>Kiểm tra 20 câu</strong> trắc nghiệm song ngữ (tab Kiểm tra).</p>
</div>''')

A('<h3>I. Starting problem / Tình huống mở bài</h3>')
A(bi("An alumina ceramic plate, 5 mm thick, needs a <strong>square</strong> hole of 6 × 6 mm with a flat bottom and no cracked edges.",
     "Một tấm gốm alumina dày 5 mm cần khoét lỗ <strong>vuông</strong> 6 × 6 mm, đáy phẳng, mép không nứt."))
A(bi("A twist drill wears out at once and only makes round holes. Milling chips the edges. The ceramic does not conduct electricity, so EDM is impossible.",
     "Mũi khoan mòn ngay và chỉ khoan được lỗ tròn. Phay làm vỡ mép. Gốm không dẫn điện nên không dùng EDM được."))
A(quiz("q1",
       "A square steel bar, softer than the ceramic, can still 'press out' a square hole. How does it work?",
       "Một thanh thép vuông, mềm hơn gốm, vẫn “ấn” ra được lỗ vuông. Thanh thép làm việc bằng cách nào?",
       [("It cuts the ceramic like a knife under high pressure", "cứa vào gốm như dao nhờ ép mạnh"),
        ("It vibrates tens of thousands of times per second and hammers abrasive grains into the ceramic",
         "rung hàng chục nghìn lần mỗi giây, đập hạt mài vào gốm"),
        ("It is heated until the ceramic melts", "nung nóng cho gốm chảy"),
        ("It sparks between the bar and the ceramic", "phóng điện giữa thanh thép và gốm")],
       1,
       "<p><strong>Right.</strong> The bar is a vibrating hammer; the hard grains do the cutting.</p>"
       "<p>Thanh thép là “cái búa” rung; hạt mài cứng mới là thứ bóc vật liệu.</p>",
       "<p>Steel is softer than ceramic, ceramic does not conduct, and melting ceramic would crack it.</p>"
       "<p>Thép mềm hơn gốm, gốm không dẫn điện, nung chảy gốm thì gốm nứt. Gợi ý: tên bài là <em>ultrasonic</em>.</p>"))

A('<h3>II. Key terms / Thuật ngữ chính</h3>')
A('<p>Đọc lướt bảng một lượt; các mục sau dùng lại đúng những từ này.</p>')
A(glossary())

A('<h3>III. Principle / Nguyên lý</h3>')
A('<p class="tl-meo">🧠 <b>Vibrate – Hammer – Chip · Rung – Đập – Bong</b></p>')
A(bi_list([
    ("<strong>Vibrate:</strong> the generator produces a high-frequency electrical signal; the <strong>transducer</strong> turns it into mechanical vibration at about 20 kHz (reference value).",
     "<strong>Rung:</strong> bộ phát tạo tín hiệu điện cao tần; <strong>đầu biến đổi</strong> đổi nó thành dao động cơ khoảng 20 kHz (giá trị tham khảo)."),
    ("<strong>Hammer:</strong> the <strong>horn</strong> amplifies the <strong>amplitude</strong> to a few tens of micrometres; the tool hits the abrasive grains against the workpiece.",
     "<strong>Đập:</strong> <strong>cần khuếch đại</strong> tăng <strong>biên độ</strong> lên vài chục micromet; dụng cụ đập hạt mài vào phôi."),
    ("<strong>Chip:</strong> each impact makes tiny micro-cracks; small chips break away and the slurry carries them out.",
     "<strong>Bong:</strong> mỗi cú đập tạo vi nứt; mảnh nhỏ bong ra và bùn cuốn chúng đi."),
]))
A('<!--FIG1-->')
A(bi_list([
    ("The tool does <strong>not</strong> cut. The abrasive grains are the real cutting edges.",
     "Dụng cụ <strong>không</strong> cắt. Hạt mài mới là lưỡi cắt thật."),
    ("So the tool can be softer than the workpiece: low-carbon steel, stainless steel or brass. A tough tool does not crack under vibration.",
     "Vì vậy dụng cụ được phép mềm hơn phôi: thép ít cacbon, thép không gỉ, đồng thau. Dụng cụ dai nên không nứt khi rung."),
    ("The slurry is abrasive grains (B₄C, SiC, Al₂O₃) in water. The water carries fresh grains in, flushes chips out and cools the gap.",
     "Bùn là hạt mài (B₄C, SiC, Al₂O₃) trộn trong nước. Nước đưa hạt mới vào, cuốn mảnh vụn ra và làm mát khe gia công."),
]))
A(video("Principle", "Nguyên lý", "Xt5Oo8vsmn8", "Ultrasonic machining animation", "Hoạt hình gia công siêu âm",
        "Bullen Ultrasonics",
        "the tool only moves up and down a tiny distance; the abrasive grains in the slurry do the chipping.",
        "dụng cụ chỉ rung lên xuống rất ngắn; hạt mài trong bùn mới là thứ làm bong mảnh."))
A('<h4>Resonance / Cộng hưởng</h4>')
A(bi("The generator, transducer, horn and tool must work at <strong>resonance</strong>: the horn length is about half a wavelength.",
     "Bộ phát, đầu biến đổi, cần và dụng cụ phải <strong>cộng hưởng</strong>: chiều dài cần xấp xỉ nửa bước sóng."))
A(r'''<div class="tl-fx">
<p class="tl-fx-name">Resonant horn length / Chiều dài cần cộng hưởng (gần đúng, thanh trụ)</p>
<p>$$L=\dfrac{\lambda}{2}=\dfrac{c}{2f},\qquad c=\sqrt{\dfrac{E}{\rho}}$$</p>
<ul class="tl-fx-def">
<li><span class="tl-sym">$L$</span><span>horn length · chiều dài cần (m)</span></li>
<li><span class="tl-sym">$c$</span><span>speed of sound in the horn · tốc độ sóng dọc trong vật liệu cần (m/s)</span></li>
<li><span class="tl-sym">$f$</span><span>frequency · tần số (Hz)</span></li>
<li><span class="tl-sym">$E,\ \rho$</span><span>Young's modulus (Pa), density (kg/m³) · môđun đàn hồi, khối lượng riêng</span></li>
</ul>
</div>
<details class="tl-details tl-more">
<summary>🧮 Worked example / Ví dụ: a steel horn at 20 kHz</summary>
<p>Steel / Thép: $E \approx 200\ \text{GPa}$, $\rho \approx 7850\ \text{kg/m}^3$.</p>
<p>$c=\sqrt{\dfrac{2\cdot10^{11}}{7850}}\approx 5050\ \text{m/s}$</p>
<p>$L=\dfrac{5050}{2\cdot 20000}\approx 0{,}126\ \text{m}\approx 126\ \text{mm}$</p>
<p>The horn is about a hand-span long — its length is set by the frequency, not chosen freely.</p>
<p>Cần dài cỡ một gang tay — chiều dài do tần số quyết định, không chọn tuỳ ý.</p>
</details>''')
A(quiz("q2",
       "In USM, what directly removes material from the workpiece?",
       "Trong USM, thứ gì trực tiếp bóc vật liệu khỏi phôi?",
       [("The sharp edge of the tool", "cạnh sắc của dụng cụ"),
        ("Heat produced by the ultrasound", "nhiệt do siêu âm sinh ra"),
        ("Abrasive grains hammered by the vibrating tool", "hạt mài bị dụng cụ rung đập vào phôi"),
        ("An electric current through the gap", "dòng điện qua khe hở")],
       2,
       "<p><strong>Right.</strong> The tool only transmits vibration. / Dụng cụ chỉ truyền dao động.</p>",
       "<p>The tool is soft and has no cutting edge; ultrasound here is mechanical vibration, not heat; USM uses no current.</p>"
       "<p>Dụng cụ mềm, không có lưỡi; siêu âm ở đây là dao động cơ, không phải nhiệt; USM không dùng dòng điện. Nhìn lại Hình 1.</p>"))

A('<h3>IV. Material removal / Cơ chế bóc vật liệu</h3>')
A('<!--FIG2-->')
A(bi_list([
    ("<strong>Brittle</strong> materials (glass, ceramics, silicon) crack quickly, so every impact removes a small chip.",
     "Vật liệu <strong>giòn</strong> (kính, gốm, silic) nứt nhanh nên mỗi cú đập bong một mảnh nhỏ."),
    ("<strong>Ductile</strong> metals (copper, aluminium, mild steel) are dented and deform instead of chipping, so removal is very slow.",
     "Kim loại <strong>dẻo</strong> (đồng, nhôm, thép mềm) bị lõm, biến dạng thay vì bong mảnh nên bóc rất chậm."),
    ("Grains also break and wear, so the slurry must be renewed regularly.",
     "Hạt mài cũng vỡ và mòn dần nên bùn phải thay định kỳ."),
]))
A('''<div class="tl-trap">
<h4>Trap / Bẫy: “hard” ≠ “brittle”</h4>''')
A(bi("Hardened steel is very hard but not brittle; USM removes it slowly. USM suits <strong>brittle</strong> materials, not simply hard ones.",
     "Thép đã tôi rất cứng nhưng không giòn; USM bóc rất chậm. USM hợp vật liệu <strong>giòn</strong>, không phải cứ cứng là hợp."))
A('</div>')

A('<h3>V. Hole shape and parameters / Hình dạng lỗ và thông số</h3>')
A('<p><strong>🔑 The hole copies the tool.</strong><br><strong>Dụng cụ thế nào, lỗ thế ấy.</strong></p>')
A(bi_list([
    ("The tool only moves down; it does not travel along a path. A square tool gives a square hole, a star-shaped tool a star-shaped hole.",
     "Dụng cụ chỉ ấn xuống, không chạy theo đường như dao phay. Dụng cụ vuông cho lỗ vuông, dụng cụ hình sao cho lỗ hình sao."),
    ("The hole is slightly larger than the tool because grains also hit the side walls. This difference is the <strong>overcut</strong> (a few grain sizes, reference value).",
     "Lỗ rộng hơn dụng cụ một chút vì hạt mài đập cả thành bên. Phần chênh này là <strong>lượng rộng lỗ</strong> (overcut, độ rộng thừa của lỗ — cỡ vài lần kích thước hạt, tham khảo)."),
    ("Use coarse grains for roughing and fine grains for finishing.",
     "Hạt thô cho bước thô, hạt mịn cho bước tinh."),
]))
A('''<div class="tl-scroll"><table class="tl-table tl-table--bi">
<thead><tr><th lang="en">Increase… / Tăng…</th><th lang="vi">Năng suất bóc (MRR)</th><th>Bề mặt / độ chính xác</th></tr></thead>
<tbody>
<tr><td lang="en">amplitude · biên độ</td><td lang="vi">tăng</td><td>thô hơn</td></tr>
<tr><td lang="en">grain size · cỡ hạt</td><td lang="vi">tăng (tới một giới hạn)</td><td>nhám hơn, lỗ rộng hơn</td></tr>
<tr><td lang="en">slurry concentration · nồng độ bùn</td><td lang="vi">tăng rồi chững lại (đặc quá khó lưu thông)</td><td>—</td></tr>
<tr><td lang="en">static feed force · lực ép tĩnh</td><td lang="vi">tăng tới giá trị tối ưu, quá lớn thì giảm (hạt bị nghiền vỡ)</td><td>—</td></tr>
<tr><td lang="en">workpiece ductility · độ dẻo của phôi</td><td lang="vi">giảm mạnh</td><td>—</td></tr>
</tbody></table></div>
<details class="tl-details tl-more">
<summary>📊 Typical values / Số liệu điển hình (tham khảo, tuỳ máy và vật liệu)</summary>
<table class="tl-table">
<thead><tr><th>Quantity / Đại lượng</th><th>Range / Khoảng</th></tr></thead>
<tbody>
<tr><td>Frequency · tần số</td><td>about 18–40 kHz (often ~20 kHz)</td></tr>
<tr><td>Tool amplitude · biên độ đầu dụng cụ</td><td>a few tens of µm · vài chục µm</td></tr>
<tr><td>Grain size · cỡ hạt mài</td><td>about 10 to ~100 µm</td></tr>
<tr><td>Surface roughness · độ nhám</td><td>a few tenths of a µm to a few µm</td></tr>
<tr><td>MRR · năng suất bóc</td><td>low — much slower than drilling or milling ordinary materials</td></tr>
</tbody></table>
</details>''')
A(quiz("q3",
       "A square USM tool is 6.00 mm wide. The machined hole will be:",
       "Dụng cụ USM vuông cạnh 6,00 mm. Lỗ gia công ra sẽ:",
       [("Square and slightly larger than 6.00 mm", "vuông, lớn hơn 6,00 mm một chút"),
        ("Exactly 6.00 mm", "đúng 6,00 mm"),
        ("Round, because the tool vibrates", "tròn, vì dụng cụ rung"),
        ("Smaller than 6.00 mm", "nhỏ hơn 6,00 mm")],
       0,
       "<p><strong>Right.</strong> Shape from the tool, plus a small overcut. / Hình theo dụng cụ, cộng lượng rộng lỗ.</p>",
       "<p>The tool vibrates along its axis only, so the hole is not rounded; grains hit the side walls too.</p>"
       "<p>Dụng cụ chỉ rung dọc trục nên lỗ không bị tròn hoá; hạt mài đập cả thành bên nên lỗ rộng hơn.</p>"))

A('<h3>VI. Pros, cons and applications / Ưu, nhược và ứng dụng</h3>')
A('<h4>1. Pros and cons / Ưu và nhược</h4>')
A(bi_list([
    ("<strong>Advantages:</strong> a cold process — no heat-affected zone (HAZ), low residual stress (subsurface micro-cracks may remain in ceramics); machines non-conductive materials; any hole shape the tool can have.",
     "<strong>Ưu điểm:</strong> gia công nguội — không có vùng ảnh hưởng nhiệt (HAZ), ứng suất dư nhỏ (gốm vẫn có thể còn vi nứt dưới bề mặt); gia công được vật liệu không dẫn điện; lỗ có hình bất kỳ miễn làm được dụng cụ."),
    ("<strong>Limitations:</strong> low MRR; the tool wears, so deep holes become tapered; slurry hardly reaches the bottom of a deep hole; each shape needs its own tool.",
     "<strong>Nhược điểm:</strong> năng suất thấp; dụng cụ mòn nên lỗ sâu bị côn; bùn khó vào – ra ở đáy lỗ sâu; mỗi hình cần một dụng cụ riêng."),
]))
A('<h4>2. Applications / Ứng dụng</h4>')
A(bi_list([
    ("<strong>Typical work:</strong> holes and cavities in glass, technical ceramics, silicon, quartz, ferrite; engraving gemstones.",
     "<strong>Ứng dụng:</strong> lỗ, hốc trên kính, gốm kỹ thuật, silic, thạch anh, ferrite; khắc đá quý."),
    ("<strong>RUM:</strong> a diamond tool rotates and vibrates at the same time, with coolant instead of slurry — faster and cleaner for drilling ceramics and glass.",
     "<strong>RUM:</strong> dụng cụ kim cương vừa quay vừa rung, dùng dung dịch làm mát thay bùn — khoan gốm, kính nhanh và sạch hơn."),
]))
A(video("In the shop", "Gia công thực tế", "x-2Qp-Tb9do", "Ultrasonic drill overview", "Máy khoan siêu âm",
        "Highland Park Lapidary",
        "a stainless-steel tip (softer than the stone) and a pump that keeps grit and water flowing over the hole.",
        "đầu khoan thép không gỉ (mềm hơn đá) và bơm giữ dòng hạt mài – nước chảy liên tục qua chỗ khoan."))
A(video("In the shop", "Gia công thực tế", "XRIeI7c9cQ8", "Ultrasonic machining with ULTRASONIC 50", "Gia công siêu âm quay (RUM) trên máy ULTRASONIC 50",
        "DMG MORI",
        "this is RUM: a rotating diamond tool with coolant, no slurry, machining glass and ceramic parts.",
        "đây là RUM: dụng cụ kim cương quay, có dung dịch làm mát, không dùng bùn, gia công chi tiết kính và gốm."))
A('''<details class="tl-details tl-more">
<summary>⚠️ Safety / An toàn</summary>''')
A(bi_list([
    ("Slurry splashes and makes the floor slippery: wear goggles and gloves, clean up at once.",
     "Bùn bắn, sàn trơn: mang kính, găng tay, dọn ngay."),
    ("The generator uses high voltage: never open the cover while it is powered.",
     "Bộ phát có điện áp cao: không mở nắp khi đang cấp điện."),
    ("Dry ceramic or silicon dust harms the lungs: wipe wet, never blow it off.",
     "Bụi gốm, silic khô hại phổi: lau ướt, không thổi bụi."),
]))
A('</details>')
A('<h4>3. Choosing USM / Chọn USM</h4>')
A('''<div class="tl-box tl-note">
<p class="tl-label">🧭 When to choose USM / Khi nào chọn USM</p>''')
A(bi_list([
    ("Choose USM for brittle, hard, <strong>non-conductive</strong> parts that need odd-shaped holes or cavities.",
     "Chọn USM cho chi tiết giòn, cứng, <strong>không dẫn điện</strong>, cần lỗ hay hốc hình đặc biệt."),
    ("Do not choose it for conductive metals (EDM is faster), ductile parts, very deep holes or large batches.",
     "Không chọn khi phôi là kim loại dẫn điện (EDM nhanh hơn), phôi dẻo, lỗ rất sâu hoặc số lượng lớn."),
]))
A('</div>')
A(quiz("q4",
       "A Ø 0.3 mm hole, 5 mm deep, is needed in hardened (conductive) steel. Best choice?",
       "Cần lỗ Ø 0,3 mm sâu 5 mm trên thép đã tôi (dẫn điện). Chọn phương án nào hợp lý nhất?",
       [("USM, because hardened steel is very hard", "USM, vì thép tôi rất cứng"),
        ("Milling with an HSS cutter", "phay bằng dao thép gió"),
        ("Abrasive water jet", "tia nước có hạt mài"),
        ("EDM drilling, because the part is conductive", "khoan EDM, vì phôi dẫn điện")],
       3,
       "<p><strong>Right.</strong> Conductive part → EDM; USM is for non-conductive brittle parts.</p>"
       "<p>Phôi dẫn điện → EDM; USM dành cho vật liệu giòn không dẫn điện.</p>",
       "<p>Hardened steel is hard but not brittle, so USM is slow; HSS cannot cut hardened steel; a water jet cannot make a Ø 0.3 mm deep hole.</p>"
       "<p>Thép tôi cứng nhưng không giòn nên USM chậm; dao thép gió không cắt nổi thép tôi; tia nước khó làm lỗ Ø 0,3 mm sâu. Hỏi trước: phôi có dẫn điện không?</p>"))
A('''<div class="tl-box tl-note tl-mo-phong" data-mo-phong="gcpt-sieu-am">
<p class="tl-label">🧪 Try it / Tự chỉnh: horn, frequency, amplitude</p>
<p><strong>Nhìn vào:</strong> đổi tần số từ 20 lên 40 kHz, chiều dài cần cộng hưởng đổi thế nào?</p>
<p><small>Mô phỏng chưa hiện thì tải lại trang.</small></p>
</div>''')

A('<h3>VII. Say it back / Trả bài</h3>')
A('''<div class="tl-box tl-box--think tl-check">
<p class="tl-label">🎤 Answer aloud, then open / Nói thành lời rồi mới mở</p>
<details class="tl-details"><summary>Explain the USM principle in three words. · Nguyên lý USM trong ba từ?</summary>
<p>Vibrate – Hammer – Chip. The tool vibrates, the grains hammer, the brittle work chips.</p>
<p>Rung – Đập – Bong. Dụng cụ rung, hạt mài đập, phôi giòn bong mảnh.</p></details>
<details class="tl-details"><summary>Why can the tool be softer than the workpiece? · Vì sao dụng cụ được mềm hơn phôi?</summary>
<p>The abrasive grains, not the tool, do the cutting. / Hạt mài cắt, không phải dụng cụ.</p></details>
<details class="tl-details"><summary>Brittle or ductile — which suits USM? · Giòn hay dẻo thì hợp USM?</summary>
<p>Brittle: micro-cracks and chips. Ductile: deforms, very slow. / Giòn: vi nứt, bong mảnh. Dẻo: biến dạng, rất chậm.</p></details>
<details class="tl-details"><summary>Two main limitations of USM? · Hai hạn chế chính?</summary>
<p>Low MRR and tool wear (deep holes become tapered). / Năng suất thấp, dụng cụ mòn (lỗ sâu bị côn).</p></details>
</div>
<div class="tl-box tl-box--rule tl-keep">
<p class="tl-label">Take away / Mang về</p>
<ul>
<li>Vibrate – Hammer – Chip; grains are the cutters.<br><em>Rung – Đập – Bong; hạt mài là lưỡi cắt.</em></li>
<li>Soft tool; the hole copies the tool plus an overcut.<br><em>Dụng cụ mềm; lỗ theo dụng cụ cộng lượng rộng lỗ.</em></li>
<li>Brittle, non-conductive: yes. Ductile: no.<br><em>Giòn, không dẫn điện: hợp. Dẻo: không hợp.</em></li>
<li>Cold, no HAZ; slow, tool wear.<br><em>Nguội, không HAZ; chậm, mòn dụng cụ.</em></li>
</ul>
</div>''')

theory = "\n".join(H)
for tag, f in (("<!--FIG1-->", fig1), ("<!--FIG2-->", fig2)):
    assert theory.count(tag) == 1, tag
    theory = theory.replace(tag, f())
(HERE / "theory.html").write_text(theory, encoding="utf8")

# ---------------------------------------------------------------- đề kiểm tra 20 câu
TOPIC = "GCPT Bài 7: Gia công siêu âm (USM)"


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
    Q("In USM, what actually removes material from the workpiece?",
      "Trong USM, thứ gì thực sự bóc vật liệu khỏi phôi?",
      [("The cutting edge of the tool", "lưỡi cắt của dụng cụ"),
       ("Abrasive grains hit by the tool", "hạt mài bị dụng cụ đập vào phôi"),
       ("Heat produced by the ultrasound", "nhiệt do siêu âm sinh ra"),
       ("Electric sparks in the gap", "tia lửa điện trong khe hở")], 1,
      "The tool only transmits vibration; the hard grains are the real cutters.",
      "Dụng cụ chỉ truyền dao động; hạt mài cứng mới là lưỡi cắt thật."),
    Q("The transducer of a USM machine converts…",
      "Đầu biến đổi (transducer) của máy USM biến…",
      [("electrical oscillation into mechanical vibration", "dao động điện thành dao động cơ"),
       ("mechanical vibration into electrical energy", "dao động cơ thành điện năng"),
       ("heat into vibration", "nhiệt thành dao động"),
       ("slurry flow into pressure", "dòng bùn thành áp suất")], 0,
      "A piezoelectric transducer turns the generator's electrical signal into vibration.",
      "Đầu biến đổi áp điện biến tín hiệu điện của bộ phát thành dao động cơ."),
    Q("What is the typical working frequency of USM?",
      "Tần số làm việc điển hình của USM là bao nhiêu?",
      [("50–60 Hz", "tần số lưới điện"),
       ("2–5 kHz", "âm thanh nghe được"),
       ("18–40 kHz", "ngay trên ngưỡng nghe"),
       ("2–5 MHz", "dải siêu âm y tế")], 2,
      "USM works just above the audible range, usually around 20 kHz (reference value).",
      "USM làm việc ngay trên ngưỡng nghe, thường khoảng 20 kHz (giá trị tham khảo)."),
    Q("What is the main job of the horn (sonotrode)?",
      "Nhiệm vụ chính của cần khuếch đại (horn) là gì?",
      [("To cool the tool and the workpiece", "làm mát dụng cụ và phôi"),
       ("To pump slurry into the cutting gap", "bơm bùn vào khe gia công"),
       ("To produce the high-frequency signal", "tạo tín hiệu điện cao tần"),
       ("To amplify the vibration amplitude", "tăng biên độ rung")], 3,
      "The horn narrows towards the tool, so the amplitude at the tool tip increases.",
      "Cần thu hẹp dần về phía dụng cụ nên biên độ ở đầu dụng cụ tăng lên."),
    Q("The vibration amplitude at the tool tip is about…",
      "Biên độ rung ở đầu dụng cụ vào khoảng…",
      [("a few tens of µm", "vài chục micromet"),
       ("a few millimetres", "vài milimet"),
       ("a few centimetres", "vài centimet"),
       ("a few nanometres", "vài nanomet")], 0,
      "Typical amplitude is a few tens of µm (reference value).",
      "Biên độ điển hình vài chục µm (giá trị tham khảo)."),
    Q("Which workpiece material is most suitable for USM?",
      "Vật liệu phôi nào hợp nhất với USM?",
      [("Pure copper", "đồng đỏ"),
       ("Aluminium alloy", "hợp kim nhôm"),
       ("Alumina ceramic", "gốm alumina"),
       ("Natural rubber", "cao su tự nhiên")], 2,
      "USM suits hard, brittle materials; ductile metals and rubber absorb the impacts.",
      "USM hợp vật liệu cứng, giòn; kim loại dẻo và cao su hấp thụ va đập."),
    Q("Why is USM poor for ductile metals such as mild steel?",
      "Vì sao USM kém hiệu quả với kim loại dẻo như thép mềm?",
      [("They conduct electricity well", "chúng dẫn điện tốt"),
       ("They deform instead of chipping", "chúng biến dạng thay vì bong mảnh"),
       ("They melt under ultrasound", "chúng nóng chảy dưới siêu âm"),
       ("They are harder than the abrasive", "chúng cứng hơn hạt mài")], 1,
      "Impacts only dent a ductile metal; few chips break away, so MRR is very low.",
      "Va đập chỉ làm kim loại dẻo lõm xuống, ít mảnh bong ra nên năng suất rất thấp."),
    Q("USM tools are usually made of…",
      "Dụng cụ USM thường làm bằng…",
      [("hard, brittle diamond", "kim cương cứng, giòn"),
       ("hard, brittle glass", "thuỷ tinh cứng, giòn"),
       ("hard technical ceramic", "gốm kỹ thuật cứng"),
       ("tough mild steel or brass", "thép mềm hoặc đồng thau, dai")], 3,
      "The tool does not cut, it only hammers the grains; it must be tough so it does not crack under vibration.",
      "Dụng cụ không cắt, chỉ đập hạt mài; nó cần dai để không nứt khi rung."),
    Q("Which mixture is a typical USM abrasive slurry?",
      "Hỗn hợp nào là bùn hạt mài điển hình của USM?",
      [("B₄C grains in water", "hạt bo cacbua trong nước"),
       ("Graphite powder in oil", "bột than chì trong dầu"),
       ("Copper chips in air", "phoi đồng trong không khí"),
       ("Deionised water only", "chỉ nước khử ion")], 0,
      "Hard grains (B₄C, SiC, Al₂O₃) are mixed with water.",
      "Hạt cứng (B₄C, SiC, Al₂O₃) được trộn với nước."),
    Q("Which is NOT a function of the liquid in the slurry?",
      "Đâu KHÔNG phải nhiệm vụ của chất lỏng trong bùn?",
      [("Carrying fresh grains into the gap", "đưa hạt mới vào khe"),
       ("Flushing chips out of the gap", "cuốn mảnh vụn ra khỏi khe"),
       ("Cooling the tool and workpiece", "làm mát dụng cụ và phôi"),
       ("Conducting current to the workpiece", "dẫn dòng điện tới phôi")], 3,
      "USM uses no electric current through the workpiece.",
      "USM không cho dòng điện chạy qua phôi."),
    Q("A square tool is used. What hole does USM produce?",
      "Dùng dụng cụ hình vuông. USM tạo ra lỗ như thế nào?",
      [("A round hole", "lỗ tròn"),
       ("A slightly larger square hole", "lỗ vuông lớn hơn một chút"),
       ("A slightly smaller square hole", "lỗ vuông nhỏ hơn một chút"),
       ("A hole of random shape", "lỗ hình bất kỳ")], 1,
      "The hole copies the tool shape; grains also hit the side walls, so it is slightly larger.",
      "Lỗ sao lại hình dụng cụ; hạt mài đập cả thành bên nên lỗ lớn hơn một chút."),
    Q("The difference between the hole size and the tool size is called…",
      "Phần chênh giữa kích thước lỗ và kích thước dụng cụ gọi là…",
      [("taper", "độ côn"),
       ("runout", "độ đảo"),
       ("overcut", "lượng rộng lỗ"),
       ("backlash", "khe hở ngược")], 2,
      "Overcut is caused by grains working on the side walls.",
      "Lượng rộng lỗ (độ rộng thừa) do hạt mài làm việc ở thành bên."),
    Q("Using coarser abrasive grains generally…",
      "Dùng hạt mài thô hơn thường làm…",
      [("increases MRR but gives a rougher surface", "tăng năng suất nhưng bề mặt nhám hơn"),
       ("decreases MRR and improves surface finish", "giảm năng suất, bề mặt nhẵn hơn"),
       ("has no effect", "không ảnh hưởng gì"),
       ("increases MRR and gives a smoother surface", "tăng năng suất và bề mặt nhẵn hơn")], 0,
      "Bigger grains remove bigger chips: faster but rougher, with a larger overcut.",
      "Hạt lớn bóc mảnh lớn: nhanh hơn nhưng nhám hơn, lỗ rộng hơn.", "trung-binh"),
    Q("What happens if the static feed force is raised far above its optimum?",
      "Tăng lực ép tĩnh vượt xa giá trị tối ưu thì sao?",
      [("MRR keeps rising steadily", "năng suất tiếp tục tăng đều"),
       ("Grains are crushed and MRR falls", "hạt mài bị nghiền vỡ, năng suất giảm"),
       ("The surface becomes mirror-like", "bề mặt bóng như gương"),
       ("The frequency doubles", "tần số tăng gấp đôi")], 1,
      "Too much force crushes the grains and blocks slurry flow in the gap.",
      "Lực quá lớn nghiền vỡ hạt mài và cản bùn lưu thông trong khe.", "trung-binh"),
    Q("What are the main limitations of USM?",
      "Hạn chế chính của USM là gì?",
      [("Very loud noise", "tiếng ồn rất lớn"),
       ("A very large machine", "máy rất cồng kềnh"),
       ("It makes only round holes", "chỉ làm được lỗ tròn"),
       ("Low MRR and tool wear", "năng suất thấp và dụng cụ mòn")], 3,
      "USM is slow and the tool wears; it works above the audible range, the machine is compact, and it makes any tool shape.",
      "USM chậm, dụng cụ mòn; máy làm việc trên ngưỡng nghe, gọn, và làm được mọi hình dụng cụ."),
    Q("Why does USM leave no heat-affected zone (HAZ)?",
      "Vì sao USM không để lại vùng ảnh hưởng nhiệt (HAZ)?",
      [("The work is cooled by liquid nitrogen", "phôi được làm lạnh bằng nitơ lỏng"),
       ("The tool is made of diamond", "dụng cụ làm bằng kim cương"),
       ("Removal is by mechanical impact", "bóc vật liệu bằng va đập cơ học"),
       ("The process runs in a vacuum", "gia công trong chân không")], 2,
      "USM is a mechanical, cold process; the slurry also cools the gap.",
      "USM là gia công cơ học, nguội; bùn còn làm mát khe gia công."),
    Q("Why are deep holes difficult in USM?",
      "Vì sao USM khó làm lỗ sâu?",
      [("Poor slurry flow at the bottom", "bùn khó lưu thông ở đáy lỗ"),
       ("The frequency drops with depth", "tần số giảm theo độ sâu"),
       ("The workpiece melts at the bottom", "phôi nóng chảy ở đáy lỗ"),
       ("The horn gets shorter with depth", "cần khuếch đại ngắn dần")], 0,
      "Fresh grains cannot reach the bottom easily, chips are not flushed out, and tool wear tapers the hole.",
      "Hạt mới khó tới đáy, mảnh vụn khó thoát, dụng cụ mòn làm lỗ côn.", "trung-binh"),
    Q("A steel horn (c ≈ 5050 m/s) works at 20 kHz. Using L = c/(2f), its resonant length is about…",
      "Cần thép (c ≈ 5050 m/s) làm việc ở 20 kHz. Theo L = c/(2f), chiều dài cộng hưởng xấp xỉ…",
      [("63 mm", "63 mm"),
       ("126 mm", "126 mm"),
       ("252 mm", "252 mm"),
       ("12.6 mm", "12,6 mm")], 1,
      "L = 5050 / (2 × 20 000) ≈ 0.126 m = 126 mm.",
      "L = 5050 / (2 × 20 000) ≈ 0,126 m = 126 mm.", "trung-binh"),
    Q("A hexagonal hole, 3 mm across flats, is needed in a 4 mm thick glass plate. Which process is the best choice?",
      "Cần khoét lỗ lục giác 3 mm trên tấm kính dày 4 mm. Nên chọn phương pháp nào?",
      [("EDM with a shaped electrode", "EDM với điện cực định hình"),
       ("Wire EDM", "cắt dây tia lửa điện"),
       ("Twist drilling", "khoan bằng mũi khoan xoắn"),
       ("USM with a shaped tool", "USM với dụng cụ định hình")], 3,
      "Glass is brittle and non-conductive, so EDM and wire EDM cannot work; a twist drill makes only round holes. USM copies the tool shape.",
      "Kính giòn, không dẫn điện nên EDM và cắt dây không làm được; mũi khoan xoắn chỉ tạo lỗ tròn. USM sao lại hình dụng cụ.", "trung-binh"),
    Q("How does rotary ultrasonic machining (RUM) differ from USM?",
      "Gia công siêu âm quay (RUM) khác USM ở điểm nào?",
      [("Electric sparks remove material", "tia lửa điện bóc vật liệu"),
       ("A softer brass tool is used", "dùng dụng cụ đồng thau mềm hơn"),
       ("Rotating diamond tool, no slurry", "dụng cụ kim cương quay, không dùng bùn"),
       ("It machines only ductile metals", "chỉ gia công kim loại dẻo")], 2,
      "In RUM the diamond grains are bonded to the rotating tool; coolant replaces the slurry.",
      "Trong RUM hạt kim cương gắn trên dụng cụ quay; dung dịch làm mát thay cho bùn."),
]
assert len(QS) == 20
cnt = [sum(q["answer"] == i for q in QS) for i in range(4)]
assert cnt == [5, 5, 5, 5], cnt

exam = {
    "title": "Kiểm tra: Ultrasonic Machining (USM) — 20 câu song ngữ",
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
               "lesson_title": "Bài 7. Ultrasonic Machining (USM) — Gia công siêu âm"},
    "theory_title": "Ultrasonic Machining · Gia công siêu âm (song ngữ)",
    "theory_subtitle": "Key terms · Principle · Material removal · Parameters · Pros & cons · 20-question test",
    "theory_html": theory,
    "worked_examples": [],
    "exam": exam,
    "raster_images": [],
}
(HERE / "bundle.json").write_text(json.dumps(bundle, ensure_ascii=False, indent=1), encoding="utf8")
print("đã ghi theory.html", len(theory), "ký tự; bundle.json", len(QS), "câu, đáp án a–d:", cnt)
