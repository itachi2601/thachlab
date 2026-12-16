#!/usr/bin/env python3
"""GCPT-EN – Bài 2. Electrical Discharge Machining (EDM) — bài song ngữ Anh–Việt + đề kiểm tra 20 câu.

Dùng: python3 build.py  → theory.html + bundle.json
Khuôn theo gcpt-bai-7b-sieu-am-song-ngu/build.py. Số liệu thống nhất với Bài 2 tiếng Việt (gcpt-bai-2-edm),
ghi dạng khoảng + "tham khảo" (docs/MON-GCPT-QUY-CACH.md).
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
    """Khung nhúng YouTube (chỉ nhúng, không tải về). kind: Principle/Nguyên lý hoặc In the shop/Gia công thực tế."""
    q = "?rel=0" + (f"&amp;start={start}" if start is not None else "") + (f"&amp;end={end}" if end is not None else "")
    t = html.escape(f"{title_en} — {title_vi}")
    return ('<div class="tl-box tl-box--video">\n'
            f'<p class="tl-label">🎬 Video · {kind_en} / {kind_vi}: {html.escape(title_en)} — {html.escape(title_vi)}</p>\n'
            f'<div class="tl-video"><iframe src="https://www.youtube-nocookie.com/embed/{vid}{q}" title="{t}" loading="lazy" '
            'allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>\n'
            f'<div class="tl-bi"><p class="tl-bi-en" lang="en"><strong>Watch for:</strong> {watch_en}</p>'
            f'<p class="tl-bi-vi" lang="vi"><strong>Nhìn vào:</strong> {watch_vi}</p></div>\n'
            f'<p class="tl-video-nguon">Source / Nguồn: <a href="https://www.youtube.com/watch?v={vid}" target="_blank" rel="noopener">{html.escape(author)} (YouTube)</a></p>\n'
            '</div>')


# mp3 giọng neural (tao_giong_doc.py); thiếu file thì trang rơi về giọng máy của trình duyệt.
_AUDIO_MAN = HERE.parents[2] / "public/assets/gcpt-en/bai-2/audio.json"
AUDIO = json.loads(_AUDIO_MAN.read_text(encoding="utf-8")) if _AUDIO_MAN.exists() else {}


def speak(word):
    f = AUDIO.get(word)
    audio = f' data-tl-audio="/assets/gcpt-en/bai-2/audio/{f}"' if f else ""
    return f'<button type="button" class="tl-speak" data-tl-speak="{word}"{audio} aria-label="Nghe">🔊</button>'


def quiz(name, q_en, q_vi, opts, ok, fb_ok, fb_no):
    """opts: [(en, vi)], ok: chỉ số đáp án đúng."""
    o = [f'<div class="tl-box tl-box--think tl-check">', '<p class="tl-label">Check / Tự kiểm tra</p>',
         f'<p><strong>{q_en}</strong><br><em>{q_vi}</em></p>', '<div class="tl-quiz">']
    for i, (en, vi) in enumerate(opts):
        k = "abcd"[i]
        cls = "tl-ok" if i == ok else "tl-no"
        o.append(f'<input type="radio" name="tlgen2-{name}" id="tlgen2-{name}{k}">'
                 f'<label for="tlgen2-{name}{k}" class="tl-opt {cls}">{"ABCD"[i]}. {en} <em>({vi})</em></label>')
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



B = "#2563eb"
FLUID = f'fill="{B}" fill-opacity="0.10" stroke="{B}" stroke-width="1.4" stroke-dasharray="5 4"'


def spark(x, y1, y2):
    m = (y1 + y2) / 2
    return (f'<polyline points="{x},{y1} {x + 3},{m - 1} {x - 2},{m + 1} {x},{y2}" fill="none" '
            f'stroke="{R}" stroke-width="1.8"/>')


def fig1():
    o = []
    # bể điện môi
    o.append(f'<rect x="30" y="78" width="226" height="122" rx="4" {FLUID}/>')
    o.append(T(38, 96, "Dielectric", c=B, w="700"))
    o.append(T(38, 112, "Điện môi", c=B, it=True))
    # phôi có hốc
    o.append(poly([(60, 132), (134, 132), (134, 158), (186, 158), (186, 132), (230, 132), (230, 188), (60, 188)], PLATE))
    # đầu servo + điện cực
    o.append(f'<rect x="126" y="10" width="68" height="24" {SOLID}/>')
    o.append(f'<rect x="140" y="34" width="40" height="116" {SOLID}/>')
    o.append(ar(110, 40, 110, 76, "currentColor"))
    o.append(T(38, 52, "Servo feed", w="700"))
    o.append(T(38, 68, "Servo tiến", it=True))
    # tia lửa trong khe
    for x in (148, 160, 172):
        o.append(spark(x, 150, 158))
    # bộ phát xung + dây nối
    o.append(f'<rect x="270" y="8" width="140" height="40" rx="4" {SOLID}/>')
    o.append(T(280, 25, "Pulse generator", w="700"))
    o.append(T(280, 41, "Bộ phát xung", it=True))
    o.append(f'<polyline points="270,22 194,22" fill="none" stroke="currentColor" stroke-width="1.4"/>')
    o.append(f'<polyline points="300,48 300,170 230,170" fill="none" stroke="currentColor" stroke-width="1.4"/>')
    # nhãn
    o.append(T(310, 84, "Electrode", w="700"))
    o.append(T(310, 100, "Điện cực", it=True))
    o.append(f'<line x1="306" y1="88" x2="182" y2="100" stroke="currentColor" stroke-width="0.8"/>')
    o.append(T(310, 130, "Spark gap", c=R, w="700"))
    o.append(T(310, 146, "Khe phóng điện", c=R, it=True))
    o.append(f'<line x1="306" y1="134" x2="188" y2="154" stroke="{R}" stroke-width="0.8"/>')
    o.append(T(310, 184, "Workpiece", w="700"))
    o.append(T(310, 200, "Phôi (thép tôi)", it=True))
    o.append(f'<line x1="306" y1="188" x2="232" y2="184" stroke="currentColor" stroke-width="0.8"/>')
    return fig(svg(214, "Die-sinking EDM set-up / Sơ đồ EDM khuôn chìm", o),
               "Figure 1 / Hình 1. The electrode never touches the work; sparks (red) cross a dielectric-filled gap. "
               "— Điện cực không chạm phôi; tia lửa (đỏ) phóng qua khe chứa điện môi.")


def fig2():
    o = []
    y0, h = 150, 70
    o.append(ar(30, y0, 410, y0, "currentColor", 1.6, 8))
    o.append(ar(30, y0, 30, 40, "currentColor", 1.6, 8))
    o.append(T(36, 44, "Current · Dòng điện", size=11.5))
    o.append(T(372, y0 - 8, "t", it=True))
    for x0 in (60, 180, 300):
        o.append(f'<rect x="{x0}" y="{y0 - h}" width="60" height="{h}" fill="{O}" fill-opacity="0.35" '
                 f'stroke="{O}" stroke-width="1.6"/>')
    # Ip
    o.append(f'<line x1="48" y1="{y0 - h}" x2="48" y2="{y0}" stroke="{R}" stroke-width="1.6"/>'
             + chevron(48, y0 - h, 0, -1, R, 1.6, 7) + chevron(48, y0, 0, 1, R, 1.6, 7))
    o.append(T(44, y0 - h - 8, "Ip", c=R, w="700"))
    # Ton, Toff
    yy = y0 + 16
    for xa, xb, lab, vi, c in ((60, 120, "Ton", "phóng", O), (120, 180, "Toff", "nghỉ", B)):
        o.append(f'<line x1="{xa}" y1="{yy}" x2="{xb}" y2="{yy}" stroke="{c}" stroke-width="1.6"/>'
                 + chevron(xa, yy, -1, 0, c, 1.6, 7) + chevron(xb, yy, 1, 0, c, 1.6, 7))
        o.append(T(xa + 4, yy + 18, lab, c=c, w="700"))
        o.append(T(xa + 4, yy + 33, vi, c=c, it=True, size=11))
    o.append(T(250, y0 + 34, "spark · phóng điện", c=O, size=11.5))
    o.append(T(250, y0 + 50, "rest · nghỉ, rửa mạt", c=B, size=11.5))
    return fig(svg(206, "Pulse parameters / Thông số xung", o),
               "Figure 2 / Hình 2. Current pulses: Ip, Ton, Toff. — Xung dòng: dòng đỉnh Ip, thời gian phóng Ton, "
               "thời gian nghỉ Toff.")


def fig3():
    o = []
    surf = "M30 40 Q60 40 75 56 Q95 72 115 56 Q130 40 160 40 Q185 40 200 54 Q220 68 240 54 Q255 40 270 40"
    o.append(f'<path d="{surf} L270 58 Q255 58 240 72 Q220 86 200 72 Q185 58 160 58 Q130 58 115 74 '
             f'Q95 90 75 74 Q60 58 30 58 Z" fill="#f8fafc" stroke="currentColor" stroke-width="1.6"/>')
    o.append(f'<path d="M30 58 Q60 58 75 74 Q95 90 115 74 Q130 58 160 58 Q185 58 200 72 Q220 86 240 72 Q255 58 270 58 '
             f'L270 92 L30 92 Z" fill="{O}" fill-opacity="0.25" stroke="{O}" stroke-width="1" stroke-dasharray="4 3"/>')
    o.append(f'<rect x="30" y="92" width="240" height="52" {PLATE}/>')
    for x1, y1, x2, y2 in ((92, 72, 98, 84), (212, 70, 216, 82)):
        o.append(f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{R}" stroke-width="1.4"/>')
    o.append(T(280, 44, "Craters · Hố phóng điện", size=11.5))
    o.append(T(280, 62, "Recast (white) layer", w="700", size=12))
    o.append(T(280, 77, "Lớp tái đúc (lớp trắng)", it=True, size=11.5))
    o.append(T(280, 94, "Heat-affected zone", c=O, w="700", size=12))
    o.append(T(280, 109, "Vùng ảnh hưởng nhiệt", c=O, it=True, size=11.5))
    o.append(T(280, 128, "Base metal · Nền", size=11.5))
    o.append(T(70, 22, "micro-cracks · vi nứt", c=R, size=11))
    return fig(svg(156, "EDM surface layers / Các lớp bề mặt sau EDM", o),
               "Figure 3 / Hình 3. Surface layers after EDM. — Các lớp bề mặt sau EDM.")


# ---------------------------------------------------------------- bảng thuật ngữ
GLOSSARY = [
    ("electrical discharge machining (EDM)", "gia công tia lửa điện", "bóc vật liệu bằng chuỗi tia lửa điện"),
    ("die-sinking EDM", "EDM khuôn chìm", "còn gọi sinker EDM; điện cực in hình vào phôi"),
    ("electrode", "điện cực", "dụng cụ dẫn điện mang hình hốc"),
    ("dielectric fluid", "dung dịch điện môi", "chất lỏng cách điện, thường là dầu"),
    ("breakdown", "đánh thủng", "điện môi mất tính cách điện"),
    ("discharge", "phóng điện", "dòng chạy qua kênh vừa đánh thủng"),
    ("spark gap", "khe phóng điện", "khe hở giữa điện cực và phôi"),
    ("servo control", "điều khiển servo", "giữ khe ổn định khi điện cực tiến"),
    ("pulse", "xung", "một lần cấp điện rất ngắn"),
    ("on-time (Ton)", "thời gian phóng xung", "lúc dòng chạy trong một xung"),
    ("off-time (Toff)", "thời gian nghỉ", "khoảng nghỉ để rửa mạt"),
    ("peak current (Ip)", "dòng đỉnh", "dòng lớn nhất trong một xung"),
    ("flushing", "phun rửa", "dòng điện môi cuốn mạt ra khỏi khe"),
    ("debris", "mạt", "hạt kim loại nhỏ sau mỗi tia lửa"),
    ("arcing", "hồ quang", "phóng điện một chỗ liên tục, gây cháy"),
    ("graphite", "than chì", "điện cực dễ phay, hợp bóc thô"),
    ("copper", "đồng", "điện cực cho bề mặt mịn, hợp tinh"),
    ("electrode wear ratio", "tỉ số mòn điện cực", "V điện cực mòn ÷ V phôi bóc"),
    ("overcut", "lượng rộng hốc", "hốc rộng hơn điện cực mỗi bên"),
    ("recast layer", "lớp tái đúc", "còn gọi white layer (lớp trắng)"),
    ("heat-affected zone (HAZ)", "vùng ảnh hưởng nhiệt", "lớp dưới bị đổi tổ chức do nhiệt"),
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
    ("Explain how one electrical discharge removes material.",
     "Giải thích một lần phóng điện bóc vật liệu thế nào."),
    ("Describe how Ip, Ton and Toff change removal rate and surface roughness.",
     "Mô tả ảnh hưởng của Ip, Ton, Toff tới tốc độ bóc và độ nhám."),
    ("Compare graphite and copper electrodes; explain wear and the recast layer.",
     "So sánh điện cực than chì và đồng; giải thích mòn và lớp tái đúc."),
    ("Read and use about 20 English technical terms of EDM.",
     "Đọc hiểu và dùng khoảng 20 thuật ngữ tiếng Anh của EDM."),
]))
A('''<p>Bài này là bản <strong>song ngữ</strong> bổ trợ cho Bài 2 tiếng Việt (phiếu nhóm thuyết trình và câu tự luận mẫu ở bài tiếng Việt): mỗi ý viết tiếng Anh trước, tiếng Việt ngay dưới (màn hình rộng: hai cột cạnh nhau). Đọc câu tiếng Anh trước, đoán nghĩa, rồi mới đối chiếu tiếng Việt. Bấm 🔊 để nghe thuật ngữ.</p>
<p>Cuối bài có đề <strong>Kiểm tra 20 câu</strong> trắc nghiệm song ngữ (tab Kiểm tra).</p>
</div>''')

A('<h3>I. Starting problem / Tình huống mở bài</h3>')
A(bi("A plastic injection mould is made of <strong>hardened steel</strong>. It needs a deep, narrow rib with a square, closed bottom.",
     "Một khuôn ép nhựa làm bằng <strong>thép đã tôi</strong>. Khuôn cần một gân sâu, hẹp, đáy kín và vuông."))
A(bi("No cutter is used. A <strong>graphite</strong> block, shaped like the rib, is lowered towards the steel. Graphite is soft, the steel is hard — yet the steel is cut away.",
     "Không dùng dao. Một khối <strong>than chì</strong> có hình đúng gân được hạ dần xuống thép. Than chì mềm, thép cứng — vậy mà thép bị khoét."))
A(quiz("q1",
       "How can soft graphite machine hardened steel?",
       "Vì sao than chì mềm lại khoét được thép tôi?",
       [("The graphite spins fast and cuts like a milling cutter", "than chì quay nhanh nên cắt như dao phay"),
        ("The graphite hides a very hard core inside", "than chì có lõi rất cứng bên trong"),
        ("Sparks melt and vaporise tiny spots of the steel", "tia lửa điện làm chảy, bốc hơi từng điểm nhỏ trên thép"),
        ("The graphite dissolves the steel with chemicals", "than chì hoà tan thép bằng hoá chất")],
       2,
       "<p><strong>Right.</strong> The electrode never touches the work; sparks do the job, so hardness does not matter.</p>"
       "<p>Điện cực không chạm phôi; tia lửa làm việc nên độ cứng không còn quan trọng.</p>",
       "<p>The electrode does not rotate or touch the work, and there is no chemical reaction. Hint: both are conductive, immersed in an insulating fluid and very close to each other.</p>"
       "<p>Điện cực không quay, không chạm phôi, cũng không có phản ứng hoá học. Gợi ý: cả hai đều dẫn điện, ngâm trong chất cách điện, đặt rất gần nhau.</p>"))

A('<h3>II. Key terms / Thuật ngữ chính</h3>')
A('<p>Đọc lướt bảng một lượt; các mục sau dùng lại đúng những từ này.</p>')
A(glossary())

A('<h3>III. Principle / Nguyên lý</h3>')
A('<p class="tl-meo">🧠 <b>Break down – Melt – Flush · Thủng – Chảy – Rửa</b></p>')
A(bi_list([
    ("<strong>Break down:</strong> a pulse voltage is applied. At the narrowest point of the gap the <strong>dielectric</strong> breaks down and a discharge channel forms.",
     "<strong>Thủng:</strong> đặt điện áp xung. Tại chỗ khe hẹp nhất, <strong>điện môi</strong> bị đánh thủng, hình thành kênh phóng điện."),
    ("<strong>Melt:</strong> the channel is extremely hot for a very short time. It melts and vaporises a tiny volume of the workpiece and leaves a small crater.",
     "<strong>Chảy:</strong> kênh phóng điện rất nóng trong thời gian rất ngắn, làm chảy và bốc hơi một thể tích cực nhỏ trên phôi, để lại một hố nhỏ."),
    ("<strong>Flush:</strong> the pulse stops. The dielectric cools the spot and carries the <strong>debris</strong> away. The next spark jumps at the new narrowest point.",
     "<strong>Rửa:</strong> ngắt xung. Điện môi làm nguội và cuốn <strong>mạt</strong> đi. Tia lửa kế tiếp phóng ở chỗ hẹp nhất mới."),
]))
A('<!--FIG1-->')
A(bi_list([
    ("A <strong>servo</strong> keeps the small <strong>spark gap</strong> steady. Thousands of pulses per second each remove a tiny particle.",
     "<strong>Servo</strong> giữ <strong>khe phóng điện</strong> nhỏ ổn định. Hàng nghìn xung mỗi giây, mỗi xung bóc một hạt cực nhỏ."),
    ("No contact means almost no cutting force: thin ribs do not bend, and the electrode need not be harder than the work.",
     "Không tiếp xúc nên gần như không có lực cắt: gân mỏng không bị cong, điện cực không cần cứng hơn phôi."),
]))
A(video("Principle", "Nguyên lý", "L1D5DLWWMp8",
        "Electrical Discharge Machining", "Gia công tia lửa điện", "Tooling U-SME",
        "each spark melts a tiny spot, and the electrode never touches the work — there is no cutting force.",
        "mỗi tia lửa làm chảy một điểm nhỏ, điện cực không bao giờ chạm phôi — không có lực cắt."))
A(quiz("q2",
       "Which statement about die-sinking EDM is correct?",
       "Phát biểu nào về EDM khuôn chìm là đúng?",
       [("The electrode presses on the work, so it must be harder", "điện cực ép vào phôi nên phải cứng hơn"),
        ("Sparks jump across a dielectric-filled gap; there is no contact", "tia lửa phóng qua khe chứa điện môi; không tiếp xúc"),
        ("Current flows all the time, without pauses, to cut faster", "dòng chạy liên tục, không nghỉ, để cắt nhanh"),
        ("The dielectric only cools; it has no other role", "điện môi chỉ để làm mát, không có vai trò khác")],
       1,
       "<p><strong>Right.</strong> No contact, so almost no cutting force. / Không tiếp xúc nên gần như không có lực cắt.</p>",
       "<p>Current flows in pulses with off-times; the dielectric also breaks down to form the spark and flushes debris.</p>"
       "<p>Dòng chạy theo xung, có thời gian nghỉ; điện môi còn bị đánh thủng để tạo tia lửa và cuốn mạt đi. Nhìn lại Hình 1.</p>"))

A('<h3>IV. Pulse parameters / Thông số xung</h3>')
A('<!--FIG2-->')
A('<p class="tl-meo">🧠 <b>Ip – Ton – Toff</b> · peak current, on-time, off-time · dòng đỉnh, xung phóng, xung nghỉ</p>')
A('''<div class="tl-scroll"><table class="tl-table tl-table--bi">
<thead><tr><th lang="en">Increase… / Tăng…</th><th lang="vi">Gain / Được</th><th>Price / Cái giá</th></tr></thead>
<tbody>
<tr><td lang="en">Ip · dòng đỉnh</td><td lang="vi">faster removal · bóc nhanh hơn</td><td>rougher, thicker recast layer · nhám hơn, lớp tái đúc dày hơn</td></tr>
<tr><td lang="en">Ton · xung phóng</td><td lang="vi">faster removal · bóc nhanh hơn</td><td>rougher, thicker recast layer · nhám hơn, lớp tái đúc dày hơn</td></tr>
<tr><td lang="en">Toff · xung nghỉ</td><td lang="vi">better flushing, stable · phun rửa, thoát mạt tốt, ổn định</td><td>slower · chậm hơn</td></tr>
</tbody></table></div>''')
A(bi_list([
    ("<strong>Roughing:</strong> high Ip, long Ton → fast but rough.",
     "<strong>Bước thô:</strong> Ip lớn, Ton dài → nhanh nhưng nhám."),
    ("<strong>Finishing:</strong> low Ip, short Ton → slow, fine surface.",
     "<strong>Bước tinh:</strong> Ip nhỏ, Ton ngắn → chậm, bề mặt mịn."),
    ("Toff too short → debris cannot escape → <strong>arcing</strong>, short circuits, burn marks on the work.",
     "Toff quá ngắn → mạt không kịp thoát → <strong>hồ quang</strong>, ngắn mạch, cháy xước phôi."),
]))
A('''<details class="tl-details tl-more">
<summary>📊 Typical values / Số liệu điển hình (reference values / giá trị tham khảo)</summary>
<table class="tl-table">
<thead><tr><th>Quantity / Đại lượng</th><th>Range / Khoảng</th></tr></thead>
<tbody>
<tr><td>Spark gap · khe phóng điện</td><td>about 10 µm (finishing) to a few hundred µm (heavy roughing) · cỡ 10 µm (xung tinh) đến vài trăm µm (xung thô mạnh)</td></tr>
<tr><td>Pulse rate · số xung</td><td>thousands to hundreds of thousands per second · hàng nghìn đến hàng trăm nghìn xung/giây</td></tr>
<tr><td>Surface roughness Ra · độ nhám</td><td>below 1 µm (finishing) to over 10 µm (roughing) · dưới 1 µm đến hơn chục µm</td></tr>
<tr><td>Accuracy · độ chính xác</td><td>tens of µm under stable conditions · cỡ hàng chục µm</td></tr>
<tr><td>Recast layer · lớp tái đúc</td><td>a few µm to a few tens of µm · vài µm đến vài chục µm</td></tr>
<tr><td>MRR · tốc độ bóc</td><td>much lower than milling · thấp hơn phay nhiều</td></tr>
</tbody></table>
</details>''')
A('''<div class="tl-box tl-note tl-mo-phong" data-mo-phong="gcpt-edm-xung">
<p class="tl-label">🧪 Try it / Tự chỉnh: Ip, Ton, Toff</p>
<p><strong>Look:</strong> longer Ton — faster or rougher? Then make Toff very short.</p>
<p><strong>Nhìn vào:</strong> tăng Ton thì nhanh hơn hay nhám hơn? Rồi rút Toff thật ngắn để thấy cảnh báo hồ quang.</p>
<p><small>Mô phỏng chưa hiện thì tải lại trang.</small></p>
</div>''')

A('<h3>V. Electrodes, wear, recast layer / Điện cực, mòn, lớp tái đúc</h3>')
A('<h4>Electrodes and wear / Điện cực và mòn</h4>')
A('<p><strong>🔑 Graphite is fast; copper is fine; the electrode wears too.</strong><br><strong>Than chì nhanh; đồng mịn; điện cực cũng mòn.</strong></p>')
A(bi_list([
    ("<strong>Graphite:</strong> light, easy to mill into complex shapes, heat-resistant. Good for roughing and large electrodes.",
     "<strong>Than chì:</strong> nhẹ, dễ phay thành hình phức tạp, chịu nhiệt tốt. Hợp bóc thô, điện cực lớn."),
    ("<strong>Copper:</strong> gives a finer surface. Good for finishing and small details.",
     "<strong>Đồng:</strong> cho bề mặt mịn hơn. Hợp bước tinh và chi tiết nhỏ."),
    ("The electrode also wears. Corners and edges wear first, so the shape copied into the work becomes rounded.",
     "Điện cực cũng mòn. Góc, cạnh mòn trước nên hình in vào phôi tròn dần."),
]))
A(r'''<div class="tl-fx">
<p class="tl-fx-name">Electrode wear ratio / Tỉ số mòn điện cực</p>
<p>$$\text{wear ratio}=\dfrac{V_{\text{electrode worn}}}{V_{\text{workpiece removed}}}$$</p>
<ul class="tl-fx-def">
<li><span class="tl-sym">$V_{\text{electrode worn}}$</span><span>volume of electrode worn · thể tích điện cực mòn (mm³)</span></li>
<li><span class="tl-sym">$V_{\text{workpiece removed}}$</span><span>volume of work removed · thể tích phôi bóc (mm³)</span></li>
</ul>
</div>''')
A(bi_list([
    ("To keep accuracy: use several electrodes for one cavity (rough, semi-finish, finish) or compensate for wear.",
     "Giữ chính xác: dùng nhiều điện cực cho một hốc (thô, bán tinh, tinh) hoặc bù lượng mòn."),
    ("The electrode is made smaller than the cavity by the spark gap on each side — this is the <strong>overcut</strong>.",
     "Điện cực làm nhỏ hơn hốc một lượng bằng khe phóng điện mỗi bên — đó là <strong>lượng rộng hốc</strong> (overcut)."),
]))
A(quiz("q3",
       "One run removes 200 mm³ of steel; the electrode loses 8 mm³. What is the wear ratio?",
       "Một lần chạy bóc 200 mm³ thép; điện cực mòn 8 mm³. Tỉ số mòn là bao nhiêu?",
       [("4%", "4%"), ("25%", "25%"), ("96%", "96%"), ("0.4%", "0,4%")],
       0,
       "<p><strong>Right.</strong> 8 / 200 = 0.04 = 4%. / 8 / 200 = 0,04 = 4%.</p>",
       "<p>Divide electrode wear by work removed, not the other way round (200 / 8 = 25).</p>"
       "<p>Lấy thể tích điện cực mòn chia thể tích phôi bóc, không chia ngược (200 / 8 = 25).</p>"))

A('<h4>Recast layer / Lớp tái đúc</h4>')
A('<!--FIG3-->')
A(bi_list([
    ("Some molten metal is not flushed away. It cools very fast and solidifies on the surface: the <strong>recast layer</strong> (white layer).",
     "Một phần kim loại chảy không bị cuốn đi, nguội rất nhanh và đông lại trên bề mặt: <strong>lớp tái đúc</strong> (lớp trắng)."),
    ("It is hard and brittle, with micro-cracks and tensile residual stress. Below it lies the <strong>heat-affected zone</strong> (HAZ).",
     "Lớp này cứng, giòn, có vi nứt và ứng suất dư kéo. Bên dưới là <strong>vùng ảnh hưởng nhiệt</strong> (HAZ)."),
    ("Parts under fatigue loads (stamping dies, injection moulds): remove it by polishing or by a final finishing pass.",
     "Chi tiết chịu mỏi (khuôn dập, khuôn ép): bóc bỏ lớp này bằng đánh bóng hoặc chạy xung tinh cuối cùng."),
]))

A('<h3>VI. Materials, pros and cons, applications / Vật liệu, ưu nhược, ứng dụng</h3>')
A('<h4>1. Materials / Vật liệu</h4>')
A(bi("The work must <strong>conduct electricity</strong>: hardened steel, cemented carbide, titanium alloys. Non-conductive ceramics, plastics and glass cannot be EDMed.",
     "Phôi phải <strong>dẫn điện</strong>: thép tôi, hợp kim cứng (carbide), hợp kim titan. Gốm không dẫn điện, nhựa, kính thì không EDM được."))
A('<h4>2. Pros and cons / Ưu và nhược</h4>')
A('''<div class="tl-scroll"><table class="tl-table tl-table--bi">
<thead><tr><th lang="en">Advantages / Ưu điểm</th><th lang="vi">Limitations / Nhược điểm</th></tr></thead>
<tbody>
<tr><td lang="en">Hardness does not matter · độ cứng không cản</td><td lang="vi">Conductive work only · chỉ phôi dẫn điện</td></tr>
<tr><td lang="en">No cutting force: thin ribs, deep narrow slots · không lực cắt: gân mỏng, rãnh sâu hẹp</td><td lang="vi">Low MRR · tốc độ bóc thấp</td></tr>
<tr><td lang="en">Sharp inner corners, blind cavities · góc trong sắc, hốc kín đáy</td><td lang="vi">Electrode wear; electrode must be made first · điện cực mòn, phải chế tạo trước</td></tr>
<tr><td lang="en">Fine finish with finishing pulses · mịn khi chạy xung tinh</td><td lang="vi">Recast layer and HAZ · lớp tái đúc và HAZ</td></tr>
</tbody></table></div>''')
A('<h4>3. Applications / Ứng dụng</h4>')
A(bi("Cavities of injection moulds, stamping dies and forging dies; deep narrow ribs; sharp inner corners; parts machined after hardening.",
     "Lòng khuôn ép nhựa, khuôn dập, khuôn rèn; gân sâu hẹp; góc trong nhọn; chi tiết gia công sau khi tôi."))
A(video("In the shop", "Gia công thực tế", "GKFLnJNxc6w",
        "Introduction to Sinker/Ram EDM", "EDM khuôn chìm tại xưởng", "ReliableEDM",
        "a hex electrode plunges a blind hex cavity: the oil turns dark with debris, fumes are extracted, then lower-energy finishing pulses give a fine surface.",
        "điện cực lục giác khoét hốc kín đáy: dầu đen dần vì mạt, khói được hút, rồi xung tinh năng lượng thấp cho bề mặt mịn.",
        start=188, end=345))
A('''<details class="tl-details tl-more">
<summary>⚠️ Safety / An toàn</summary>''')
A(bi_list([
    ("The dielectric oil can catch fire: keep the oil level above the spark area, do not let it overheat, keep a fire extinguisher at the machine.",
     "Dầu điện môi có thể cháy: giữ mức dầu ngập vùng phóng điện, không để dầu quá nóng, có bình chữa cháy tại máy."),
    ("High voltage: never reach into the tank while the generator is on. Extract oil fumes.",
     "Điện áp cao: không thò tay vào bể khi bộ phát đang chạy. Hút khói, hơi dầu."),
    ("Wash your hands after touching oil and debris.",
     "Rửa tay sau khi chạm dầu, mạt."),
]))
A('</details>')

A('<h3>VII. Traps and choosing / Bẫy hay nhầm và chọn EDM</h3>')
A('''<div class="tl-trap">
<h4>Trap 1 / Bẫy 1: “EDM can machine any hard material”</h4>''')
A(bi("Hard or soft does not matter. <strong>Conductive</strong> is the condition: carbide — yes; alumina ceramic — no.",
     "Cứng hay mềm không quan trọng. <strong>Dẫn điện</strong> mới là điều kiện: carbide — được; gốm alumina — không."))
A('''<h4>Trap 2 / Bẫy 2: “An EDM surface is ready to use”</h4>''')
A(bi("An EDM surface carries a brittle recast layer. Dies and moulds need polishing after EDM.",
     "Mặt EDM còn lớp tái đúc giòn. Khuôn cần đánh bóng sau EDM."))
A('</div>')
A(quiz("q4",
       "An alumina ceramic part needs a cavity. Which statement is correct?",
       "Cần làm hốc trên chi tiết gốm alumina. Nhận định nào đúng?",
       [("EDM works, because ceramic is very hard", "EDM được, vì gốm rất cứng"),
        ("EDM works if Ip is made very high", "EDM được nếu tăng Ip thật lớn"),
        ("EDM works with an electrode harder than ceramic", "EDM được nếu điện cực cứng hơn gốm"),
        ("EDM fails: ceramic does not conduct", "không EDM được: gốm không dẫn điện")],
       3,
       "<p><strong>Right.</strong> No conductive path, no breakdown. Ceramics suit USM or water jet (Lessons 6, 7).</p>"
       "<p>Không có đường dẫn điện thì không đánh thủng được điện môi. Gốm hợp siêu âm hoặc tia nước (Bài 6, 7).</p>",
       "<p>Hardness is not the condition. A higher Ip or another electrode cannot make the work conductive.</p>"
       "<p>Độ cứng không phải điều kiện. Tăng Ip hay đổi điện cực không làm phôi dẫn điện được.</p>"))

A('<h4>Choosing / Chọn EDM khuôn chìm</h4>')
A('''<div class="tl-box tl-note">
<p class="tl-label">🧭 Choose · Do not choose / Chọn · Không chọn (nối Bài 11)</p>''')
A(bi_list([
    ("<strong>Choose</strong> for hard, conductive work with deep narrow ribs, sharp inner corners or blind cavities, in small numbers (moulds).",
     "<strong>Chọn</strong> khi phôi dẫn điện, cứng; có gân sâu hẹp, góc trong nhọn, hốc kín đáy; số lượng ít (khuôn)."),
    ("<strong>Do not choose</strong> for non-conductive work, or simple shapes with a lot of material to remove (milling and drilling are faster).",
     "<strong>Không chọn</strong> khi phôi không dẫn điện, hoặc hình đơn giản cần bóc nhiều (phay, khoan nhanh hơn)."),
    ("For a through profile, also consider wire EDM (Lesson 3).",
     "Biên dạng xuyên suốt thì xét thêm cắt dây WEDM (Bài 3)."),
]))
A('</div>')

A('<h3>VIII. Say it back / Trả bài</h3>')
A('''<div class="tl-box tl-box--think tl-check">
<p class="tl-label">🎤 Answer aloud, then open / Nói thành lời rồi mới mở</p>
<details class="tl-details"><summary>The three steps of one discharge? · Ba bước của một lần phóng điện?</summary>
<p>Break down – Melt – Flush. / Thủng – Chảy – Rửa.</p></details>
<details class="tl-details"><summary>What happens when Ip or Ton increases? · Tăng Ip hoặc Ton thì sao?</summary>
<p>Faster removal, rougher surface, thicker recast layer. / Bóc nhanh hơn, nhám hơn, lớp tái đúc dày hơn.</p></details>
<details class="tl-details"><summary>Graphite or copper? · Than chì hay đồng?</summary>
<p>Graphite: easy to machine, roughing. Copper: finer surface, finishing. / Than chì: dễ gia công, bóc thô. Đồng: mịn hơn, bước tinh.</p></details>
<details class="tl-details"><summary>What is the recast layer and how is it treated? · Lớp tái đúc là gì, xử lý thế nào?</summary>
<p>Re-solidified melt: brittle, micro-cracked. Polish it off or finish with fine pulses. / Kim loại chảy rồi đông gấp: giòn, vi nứt. Đánh bóng bỏ hoặc chạy xung tinh cuối.</p></details>
<details class="tl-details"><summary>The one material condition for EDM? · Điều kiện vật liệu để EDM?</summary>
<p>The work must conduct electricity. / Phôi phải dẫn điện.</p></details>
</div>
<div class="tl-box tl-box--rule tl-keep">
<p class="tl-label">Take away / Mang về</p>
<ul>
<li>Sparks, not force: soft graphite machines hardened steel.<br><em>Tia lửa, không lực: than chì mềm khoét thép tôi.</em></li>
<li>Break down – Melt – Flush: one cycle.<br><em>Thủng – Chảy – Rửa: một chu kỳ.</em></li>
<li>Ip – Ton – Toff: faster means rougher.<br><em>Ip – Ton – Toff: nhanh thì nhám.</em></li>
<li>The electrode wears; the recast layer must be polished off.<br><em>Điện cực cũng mòn; lớp tái đúc phải đánh bóng bỏ.</em></li>
<li>First question: is the work conductive?<br><em>Câu hỏi đầu tiên: phôi có dẫn điện không?</em></li>
</ul>
</div>''')

theory = "\n".join(H)
for tag, f in (("<!--FIG1-->", fig1), ("<!--FIG2-->", fig2), ("<!--FIG3-->", fig3)):
    assert theory.count(tag) == 1, tag
    theory = theory.replace(tag, f())
(HERE / "theory.html").write_text(theory, encoding="utf8")

# ---------------------------------------------------------------- đề kiểm tra 20 câu
TOPIC = "GCPT-EN Bài 2: Gia công tia lửa điện (EDM)"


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
    Q("In EDM, what removes material from the workpiece?",
      "Trong EDM, thứ gì bóc vật liệu khỏi phôi?",
      [("Sparks that melt and vaporise tiny spots", "tia lửa làm chảy, bốc hơi điểm nhỏ"),
       ("The sharp cutting edge of the electrode", "lưỡi cắt sắc của điện cực cắt phôi"),
       ("Abrasive grains mixed in the dielectric", "hạt mài lẫn trong dung dịch điện môi"),
       ("Chemical attack by the dielectric oil", "dầu điện môi ăn mòn phôi bằng hoá chất")], 0,
      "Each spark melts and vaporises a tiny volume; the electrode has no cutting edge.",
      "Mỗi tia lửa làm chảy, bốc hơi một thể tích nhỏ; điện cực không có lưỡi cắt."),
    Q("During die-sinking EDM, the electrode and the workpiece…",
      "Trong EDM khuôn chìm, điện cực và phôi…",
      [("are pressed hard against each other", "ép chặt vào nhau bằng lực lớn"),
       ("never touch; a small gap separates them", "không chạm nhau; cách nhau khe nhỏ"),
       ("touch and rub against each other at high speed", "chạm và cọ xát nhau ở tốc độ cao"),
       ("sit in open air instead of a fluid", "đặt ngoài không khí, không ngâm dầu")], 1,
      "They are separated by a small spark gap filled with dielectric fluid.",
      "Chúng cách nhau một khe phóng điện nhỏ chứa dung dịch điện môi."),
    Q("What is the essential condition for a workpiece to be machined by EDM?",
      "Điều kiện bắt buộc để phôi gia công được bằng EDM là gì?",
      [("It must be harder than the electrode", "phải cứng hơn điện cực"),
       ("It must be softer than the electrode", "phải mềm hơn điện cực"),
       ("It must conduct electricity", "phải dẫn điện"),
       ("It must be transparent", "phải trong suốt")], 2,
      "Hardness does not matter; without a conductive path there is no spark.",
      "Độ cứng không quan trọng; không dẫn điện thì không có tia lửa."),
    Q("Which material CANNOT be machined by EDM?",
      "Vật liệu nào KHÔNG gia công được bằng EDM?",
      [("Hardened tool steel", "thép dụng cụ đã tôi"),
       ("Cemented carbide", "hợp kim cứng (carbide)"),
       ("Titanium alloy", "hợp kim titan"),
       ("Alumina ceramic", "gốm alumina")], 3,
      "Alumina is an electrical insulator; the other three conduct.",
      "Gốm alumina cách điện; ba vật liệu kia đều dẫn điện."),
    Q("Which is NOT a role of the dielectric fluid?",
      "Đâu KHÔNG phải vai trò của dung dịch điện môi?",
      [("Dissolving the work chemically", "hoà tan phôi bằng hoá chất"),
       ("Breaking down to form the spark", "bị đánh thủng để tạo tia lửa"),
       ("Flushing debris out of the gap", "phun rửa, cuốn mạt ra khỏi khe"),
       ("Cooling the spark area", "làm nguội vùng phóng điện")], 0,
      "EDM is electro-thermal, not chemical; the dielectric insulates, breaks down, flushes and cools.",
      "EDM là gia công điện – nhiệt, không phải hoá học; điện môi cách điện, bị đánh thủng, rửa mạt và làm nguội."),
    Q("What does the servo control do in die-sinking EDM?",
      "Điều khiển servo trong EDM khuôn chìm làm gì?",
      [("It rotates the electrode", "quay điện cực quanh trục"),
       ("It keeps the spark gap steady", "giữ khe phóng điện ổn định"),
       ("It pumps the dielectric", "bơm dung dịch điện môi"),
       ("It sets the pulse frequency", "đặt tần số phát xung điện")], 1,
      "The servo feeds the electrode down as material is removed, so the gap stays steady.",
      "Servo cho điện cực tiến dần theo lượng bóc để khe phóng điện ổn định."),
    Q("What is the correct order of one discharge cycle?",
      "Thứ tự đúng của một chu kỳ phóng điện là gì?",
      [("Melt → break down → flush", "chảy → thủng → rửa"),
       ("Flush → melt → break down", "rửa → chảy → thủng"),
       ("Break down → melt → flush", "thủng → chảy → rửa"),
       ("Break down → flush → melt", "thủng → rửa → chảy")], 2,
      "The dielectric breaks down, the spark melts the metal, then the pulse stops and the debris is flushed away.",
      "Điện môi bị đánh thủng, tia lửa làm chảy kim loại, rồi ngắt xung và rửa mạt."),
    Q("Increasing the peak current Ip generally…",
      "Tăng dòng đỉnh Ip thường làm…",
      [("slows removal, gives a finer surface", "bóc chậm hơn, bề mặt mịn hơn"),
       ("has no effect on speed or surface", "không ảnh hưởng tốc độ lẫn bề mặt"),
       ("removes the recast layer completely", "làm mất hẳn lớp tái đúc"),
       ("speeds removal, gives a rougher surface", "bóc nhanh hơn, bề mặt nhám hơn")], 3,
      "Bigger sparks remove more metal per pulse but leave bigger craters and a thicker recast layer.",
      "Tia lửa mạnh hơn bóc nhiều hơn mỗi xung nhưng để lại hố lớn hơn và lớp tái đúc dày hơn."),
    Q("What happens if the off-time Toff is set too short?",
      "Đặt thời gian nghỉ Toff quá ngắn thì sao?",
      [("Debris stays in the gap, causing arcing", "mạt kẹt trong khe, gây hồ quang"),
       ("The surface becomes smooth like a mirror", "bề mặt bóng sáng như gương"),
       ("The electrode stops wearing completely", "điện cực hoàn toàn hết mòn"),
       ("The spark gap becomes twice as wide", "khe phóng điện rộng gấp đôi")], 0,
      "There is no time to flush the debris, so arcing and short circuits burn the surface.",
      "Không đủ thời gian rửa mạt nên hồ quang, ngắn mạch làm cháy xước bề mặt.", "trung-binh"),
    Q("Which settings suit a finishing pass?",
      "Chế độ nào hợp bước gia công tinh?",
      [("High Ip, long Ton", "Ip lớn, Ton dài"),
       ("Low Ip, short Ton", "Ip nhỏ, Ton ngắn"),
       ("High Ip, very short Toff", "Ip lớn, Toff rất ngắn"),
       ("Low Ip, long Ton", "Ip nhỏ, Ton dài")], 1,
      "Small, short sparks leave small craters: slow but smooth. A long Ton still makes bigger craters.",
      "Tia lửa nhỏ, ngắn để lại hố nhỏ: chậm nhưng mịn. Ton dài vẫn tạo hố lớn hơn.", "trung-binh"),
    Q("Graphite electrodes are mainly chosen for…",
      "Điện cực than chì chủ yếu được chọn cho…",
      [("the finest mirror finish", "bề mặt bóng nhất"),
       ("cutting non-conductive ceramics", "cắt gốm không dẫn điện"),
       ("roughing and large electrodes", "bóc thô và điện cực lớn"),
       ("drilling with a rotating tool", "khoan bằng dụng cụ quay")], 2,
      "Graphite is light, easy to mill and heat-resistant; copper gives the finer finish.",
      "Than chì nhẹ, dễ phay, chịu nhiệt; đồng mới cho bề mặt mịn hơn."),
    Q("What is the main fire hazard of a die-sinking EDM machine?",
      "Nguy cơ cháy chính của máy EDM khuôn chìm là gì?",
      [("The pulse generator emits X-rays", "bộ phát xung phát ra tia X"),
       ("The workpiece melts completely", "phôi chảy hoàn toàn"),
       ("The servo motor overheats", "động cơ servo quá nóng"),
       ("The dielectric oil can catch fire", "dầu điện môi có thể bắt cháy")], 3,
      "Keep the oil above the spark area, avoid overheating, and keep an extinguisher at the machine.",
      "Giữ dầu ngập vùng phóng điện, không để dầu quá nóng, có bình chữa cháy tại máy."),
    Q("Why does the copied shape become rounded after long EDM runs?",
      "Vì sao hình in vào phôi bị tròn dần sau khi EDM lâu?",
      [("Electrode corners wear first", "góc điện cực mòn trước"),
       ("The dielectric softens the steel", "điện môi làm mềm thép"),
       ("The servo rotates the electrode", "servo xoay điện cực"),
       ("The workpiece expands with heat", "phôi giãn nở vì nhiệt")], 0,
      "Sparks concentrate at corners and edges, so they wear fastest.",
      "Tia lửa tập trung ở góc, cạnh nên chúng mòn nhanh nhất.", "trung-binh"),
    Q("A run removes 300 mm³ of work; the electrode loses 9 mm³. The wear ratio is…",
      "Một lần chạy bóc 300 mm³ phôi; điện cực mòn 9 mm³. Tỉ số mòn là…",
      [("33%", "33%"), ("3%", "3%"), ("97%", "97%"), ("0.3%", "0,3%")], 1,
      "Wear ratio = 9 / 300 = 0.03 = 3%.",
      "Tỉ số mòn = 9 / 300 = 0,03 = 3%.", "trung-binh"),
    Q("Compared with the cavity, the electrode is made…",
      "So với hốc cần làm, điện cực được chế tạo…",
      [("larger by the spark gap on each side", "lớn hơn một khe phóng điện mỗi bên"),
       ("exactly the same size as the cavity", "đúng bằng kích thước của hốc"),
       ("smaller by the spark gap on each side", "nhỏ hơn một khe phóng điện mỗi bên"),
       ("twice as large as the cavity", "lớn gấp đôi kích thước hốc")], 2,
      "Sparks jump across the gap at the sides too, so the cavity is larger than the electrode (overcut).",
      "Tia lửa phóng cả ở thành bên nên hốc rộng hơn điện cực (lượng rộng hốc).", "trung-binh"),
    Q("Which best describes the recast (white) layer?",
      "Mô tả nào đúng nhất về lớp tái đúc (lớp trắng)?",
      [("A soft, ductile coating on the surface", "lớp phủ mềm, dẻo trên bề mặt"),
       ("A thin film of dielectric oil left on top", "màng dầu điện môi bám trên mặt"),
       ("Graphite deposited from the electrode", "than chì từ điện cực bám vào phôi"),
       ("Re-solidified melt: brittle, micro-cracked", "kim loại chảy đông lại: giòn, vi nứt")], 3,
      "Melted metal that was not flushed away cools very fast on the surface: hard, brittle, with micro-cracks.",
      "Kim loại chảy không bị cuốn đi, nguội rất nhanh trên bề mặt: cứng, giòn, có vi nứt."),
    Q("Why should a stamping die be polished after EDM?",
      "Vì sao khuôn dập nên được đánh bóng sau EDM?",
      [("Fatigue cracks start in the recast layer", "vết nứt mỏi bắt đầu từ lớp tái đúc"),
       ("To make the die surface conductive", "để bề mặt khuôn dẫn điện tốt hơn"),
       ("To remove the dark colour left by the oil", "để bỏ màu sẫm do dầu để lại"),
       ("To enlarge the spark gap for the next run", "để nới rộng khe phóng điện lần sau")], 0,
      "A die is loaded again and again; micro-cracks in the brittle recast layer can grow into fatigue cracks.",
      "Khuôn chịu tải lặp lại; vi nứt trong lớp tái đúc giòn có thể lan thành nứt mỏi.", "trung-binh"),
    Q("Typical surface roughness Ra in EDM ranges from… (reference values)",
      "Độ nhám Ra điển hình của EDM nằm trong khoảng… (giá trị tham khảo)",
      [("about 0.001 to 0.01 µm", "khoảng 0,001 đến 0,01 µm"),
       ("below 1 µm to over 10 µm", "dưới 1 µm đến hơn 10 µm"),
       ("about 1 mm to 10 mm", "khoảng 1 mm đến 10 mm"),
       ("always exactly 5 µm, any pulse", "luôn đúng 5 µm với mọi xung")], 1,
      "Below 1 µm with finishing pulses, over 10 µm with roughing pulses.",
      "Dưới 1 µm khi chạy xung tinh, hơn 10 µm khi chạy xung thô."),
    Q("A rib 10 mm deep and 0.5 mm wide, with a blind bottom, is needed in a 55 HRC steel mould. Best process?",
      "Cần gân sâu 10 mm, rộng 0,5 mm, đáy kín trên khuôn thép 55 HRC. Chọn phương pháp nào?",
      [("Milling with a Ø 0.5 mm end mill", "phay bằng dao ngón Ø 0,5 mm"),
       ("Wire EDM", "cắt dây WEDM"),
       ("Die-sinking EDM", "EDM khuôn chìm"),
       ("Abrasive water jet", "tia nước có hạt mài")], 2,
      "Conductive hard steel, narrow blind rib: a long Ø 0.5 mm cutter breaks; wire EDM needs a through profile; a water jet cannot make a blind, square bottom.",
      "Thép cứng dẫn điện, gân hẹp đáy kín: dao Ø 0,5 mm dài dễ gãy; cắt dây cần biên dạng xuyên; tia nước không cho đáy kín, vuông.", "trung-binh"),
    Q("In which case is milling a better choice than die-sinking EDM?",
      "Trường hợp nào nên phay thay vì EDM khuôn chìm?",
      [("A narrow blind rib in hardened steel", "gân hẹp đáy kín trên thép tôi"),
       ("A sharp inner corner in carbide", "góc trong sắc trên carbide"),
       ("A thin rib that would bend under force", "gân mỏng dễ cong khi chịu lực"),
       ("A large open pocket in unhardened steel", "hốc hở lớn trên thép chưa tôi")], 3,
      "Simple shape and a lot of material to remove in soft steel: milling is much faster.",
      "Hình đơn giản, bóc nhiều trên thép mềm: phay nhanh hơn nhiều.", "trung-binh"),
]
assert len(QS) == 20
# Xáo vị trí đáp án (không tuần hoàn), chỉ hoán đổi phương án đúng với phương án ở vị trí đích.
TARGET = [2, 0, 3, 1, 1, 3, 0, 2, 3, 0, 2, 1, 0, 1, 3, 2, 1, 2, 0, 3]
for q, t in zip(QS, TARGET):
    o, a = q["options"], q["answer"]
    o[a], o[t] = o[t], o[a]
    q["answer"] = t
cnt = [sum(q["answer"] == i for q in QS) for i in range(4)]
assert cnt == [5, 5, 5, 5], cnt

exam = {
    "title": "Kiểm tra: Electrical Discharge Machining (EDM) — 20 câu song ngữ",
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
               "lesson_title": "Bài 2. Electrical Discharge Machining (EDM) — Gia công tia lửa điện"},
    "theory_title": "Electrical Discharge Machining · Gia công tia lửa điện",
    "theory_subtitle": "Key terms · Principle · Pulse parameters · Electrodes · Recast layer · Choosing EDM · 20-question test",
    "theory_html": theory,
    "worked_examples": [],
    "exam": exam,
    "raster_images": [],
}
(HERE / "bundle.json").write_text(json.dumps(bundle, ensure_ascii=False, indent=1), encoding="utf8")
print("đã ghi theory.html", len(theory), "ký tự; bundle.json", len(QS), "câu, đáp án a–d:", cnt)
