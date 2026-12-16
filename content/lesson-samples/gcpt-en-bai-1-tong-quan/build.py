#!/usr/bin/env python3
"""GCPT-EN – Bài 1. Introduction to Non-traditional Machining — bài song ngữ Anh–Việt + đề kiểm tra 20 câu.

Dùng: python3 build.py  → theory.html + bundle.json
Song ngữ theo khuôn `.tl-bi` (EN trái | VI phải trên màn rộng, xếp dọc trên điện thoại; CSS sẵn trong globals.css).
Số liệu thống nhất với Bài 1 tiếng Việt (gcpt-bai-1-tong-quan) và các bài công nghệ 2–9; ghi dạng khoảng + "tham khảo"
(docs/MON-GCPT-QUY-CACH.md). Bỏ phần "cách học môn / nhóm / rubric" (để ở bài tiếng Việt).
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
_AUDIO_MAN = HERE.parents[2] / "public/assets/gcpt-en/bai-1/audio.json"
AUDIO = json.loads(_AUDIO_MAN.read_text(encoding="utf-8")) if _AUDIO_MAN.exists() else {}


def speak(word):
    f = AUDIO.get(word)
    audio = f' data-tl-audio="/assets/gcpt-en/bai-1/audio/{f}"' if f else ""
    return f'<button type="button" class="tl-speak" data-tl-speak="{word}"{audio} aria-label="Nghe">🔊</button>'


def quiz(name, q_en, q_vi, opts, ok, fb_ok, fb_no):
    """opts: [(en, vi)], ok: chỉ số đáp án đúng."""
    o = [f'<div class="tl-box tl-box--think tl-check">', '<p class="tl-label">Check / Tự kiểm tra</p>',
         f'<p><strong>{q_en}</strong><br><em>{q_vi}</em></p>', '<div class="tl-quiz">']
    for i, (en, vi) in enumerate(opts):
        k = "abcd"[i]
        cls = "tl-ok" if i == ok else "tl-no"
        o.append(f'<input type="radio" name="tlgen1-{name}" id="tlgen1-{name}{k}">'
                 f'<label for="tlgen1-{name}{k}" class="tl-opt {cls}">{"ABCD"[i]}. {en} <em>({vi})</em></label>')
    o.append(f'<div class="tl-fb tl-fb--ok">{fb_ok}</div>')
    o.append(f'<div class="tl-fb tl-fb--no">{fb_no}</div>')
    o.append('</div></div>')
    return "\n".join(o)


# ---------------------------------------------------------------- hình SVG (nhãn song ngữ)
R, O, B = "#dc2626", "#ea580c", "#2563eb"
SOLID = 'fill="#94a3b8" fill-opacity="0.4" stroke="currentColor" stroke-width="1.8"'
PLATE = 'fill="#94a3b8" fill-opacity="0.3" stroke="currentColor" stroke-width="1.8"'
BOX = 'fill="none" stroke="currentColor" stroke-width="1.4"'
FONT = 'font-family="system-ui, sans-serif" font-size="13"'


def T(x, y, s, c="currentColor", size=12.5, w="400", it=False, anchor="start"):
    st = ' font-style="italic"' if it else ""
    an = f' text-anchor="{anchor}"' if anchor != "start" else ""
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
    """Truyền thống (dao cứng + lực cắt) | Phi truyền thống (năng lượng, không chạm)."""
    o = []
    # --- trái: truyền thống
    o.append(T(105, 20, "Conventional", w="700", anchor="middle"))
    o.append(T(105, 36, "Truyền thống", it=True, anchor="middle"))
    o.append(poly([(62, 52), (112, 52), (112, 92), (96, 118), (62, 92)], SOLID))
    o.append(T(18, 76, "Tool", w="700"))
    o.append(T(18, 92, "Dao", it=True))
    o.append(ar(140, 56, 140, 112, R))
    o.append(T(148, 76, "Cutting", c=R, w="700"))
    o.append(T(148, 92, "force F", c=R, w="700"))
    o.append(T(148, 108, "Lực cắt", c=R, it=True))
    o.append(f'<path d="M98 118 q14 -6 18 -20 q2 -8 -6 -8" fill="none" stroke="{O}" stroke-width="2.4"/>')
    o.append(f'<rect x="16" y="120" width="180" height="36" {PLATE}/>')
    o.append(T(106, 143, "Workpiece · Phôi", anchor="middle"))
    o.append(T(105, 180, "Tool harder than work", w="700", anchor="middle"))
    o.append(T(105, 196, "Dao cứng hơn phôi", it=True, anchor="middle"))
    # vạch chia
    o.append('<line x1="210" y1="8" x2="210" y2="200" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4"/>')
    # --- phải: phi truyền thống
    o.append(T(315, 20, "Non-traditional", w="700", anchor="middle"))
    o.append(T(315, 36, "Phi truyền thống", it=True, anchor="middle"))
    o.append(f'<rect x="236" y="48" width="56" height="30" {SOLID}/>')
    o.append(T(300, 60, "Energy", w="700", size=12))
    o.append(T(300, 75, "Năng lượng", it=True, size=12))
    for x in (248, 264, 280):
        o.append(ar(x, 82, x, 114, O, w=2, L=8))
    o.append(T(300, 98, "gap, no contact", size=11.5))
    o.append(T(300, 112, "khe hở, không chạm", it=True, size=11.5))
    o.append(f'<rect x="226" y="120" width="180" height="36" {PLATE}/>')
    o.append(T(316, 143, "Workpiece · Phôi", anchor="middle"))
    o.append(T(315, 180, "No cutting force", w="700", anchor="middle"))
    o.append(T(315, 196, "Không cần lực cắt", it=True, anchor="middle"))
    return fig(svg(208, "Conventional vs non-traditional / Truyền thống và phi truyền thống", o),
               "Figure 1 / Hình 1. Left: a hard tool removes chips by cutting force. Right: energy (spark, beam, jet, "
               "solution) removes material without a hard tool. — Trái: dao cứng bóc phoi bằng lực cắt. Phải: năng "
               "lượng (tia lửa, chùm tia, tia nước, dung dịch) bóc vật liệu, không cần dao cứng.")


def fig2():
    """Cây phân loại theo dạng năng lượng."""
    o = []
    o.append(f'<rect x="100" y="8" width="220" height="42" rx="6" {SOLID}/>')
    o.append(T(210, 26, "Non-traditional machining", w="700", anchor="middle"))
    o.append(T(210, 42, "Gia công phi truyền thống", it=True, anchor="middle"))
    cols = [
        (8, "Mechanical", "Cơ", "impact · va đập", ["USM", "WJM", "AWJ"], O),
        (146, "Electro-thermal", "Điện – nhiệt", "melt · nóng chảy", ["EDM", "WEDM", "LBM", "EBM", "PAM"], R),
        (284, "(Electro)chemical", "Hoá – điện hoá", "dissolve · hoà tan", ["ECM", "CHM", "PCM"], B),
    ]
    for x, en, vi, hint, items, c in cols:
        cx = x + 64
        o.append(ar(210, 50, cx, 80, "currentColor", w=1.6, L=8))
        o.append(f'<rect x="{x}" y="84" width="128" height="{70 + 18 * len(items)}" rx="6" {BOX}/>')
        o.append(T(cx, 102, en, c=c, w="700", anchor="middle"))
        o.append(T(cx, 118, vi, c=c, it=True, anchor="middle"))
        o.append(T(cx, 136, hint, size=11.5, anchor="middle"))
        for i, s in enumerate(items):
            o.append(T(cx, 160 + 18 * i, s, w="700", anchor="middle"))
    return fig(svg(250, "Classification by energy / Phân loại theo dạng năng lượng", o),
               "Figure 2 / Hình 2. Three groups by the energy that removes material. — Ba nhóm theo dạng năng lượng "
               "bóc vật liệu: cơ (va đập), điện – nhiệt (nóng chảy, bốc hơi), hoá – điện hoá (hoà tan).")


# ---------------------------------------------------------------- bảng thuật ngữ (bộ từ nền của cả môn)
GLOSSARY = [
    ("non-traditional machining (NTM)", "gia công phi truyền thống", "bóc vật liệu chủ yếu không bằng lực cắt của dao cứng hơn phôi"),
    ("conventional machining", "gia công truyền thống", "tiện, phay, khoan, mài: dao cứng hơn phôi, cắt bằng lực"),
    ("cutting force", "lực cắt", "lực dao tác dụng lên phôi để tách phoi"),
    ("workpiece", "phôi", "chi tiết đang được gia công"),
    ("hardness", "độ cứng", "khả năng chống lõm, chống mài; thép tôi khoảng 55–65 HRC"),
    ("brittle", "giòn", "nứt vỡ khi bị đập, ít biến dạng (kính, gốm)"),
    ("electrically conductive", "dẫn điện", "câu hỏi đầu tiên khi chọn EDM, ECM, plasma"),
    ("material removal rate (MRR)", "năng suất bóc vật liệu", "thể tích vật liệu bóc được trong một phút"),
    ("ultrasonic machining (USM)", "gia công siêu âm", "dụng cụ rung đập hạt mài vào phôi giòn (Bài 7)"),
    ("water jet machining (WJM)", "gia công tia nước", "tia nước áp suất rất cao, cắt vật liệu mềm (Bài 6)"),
    ("abrasive water jet (AWJ)", "tia nước có hạt mài", "thêm hạt mài vào tia nước, cắt được vật liệu cứng (Bài 6)"),
    ("electrical discharge machining (EDM)", "gia công tia lửa điện", "tia lửa làm chảy, bốc hơi phôi dẫn điện (Bài 2)"),
    ("wire EDM (WEDM)", "cắt dây tia lửa điện", "dây mảnh chạy liên tục làm điện cực (Bài 3)"),
    ("laser beam machining (LBM)", "gia công laser", "chùm sáng hội tụ làm chảy, bốc hơi vật liệu (Bài 5)"),
    ("electron beam machining (EBM)", "gia công chùm điện tử", "chùm điện tử trong buồng chân không (Bài 8)"),
    ("plasma arc machining (PAM)", "cắt plasma", "hồ quang plasma cắt tấm kim loại dày (Bài 8)"),
    ("electrochemical machining (ECM)", "gia công điện hoá", "hoà tan kim loại phôi trong dung dịch điện phân (Bài 4)"),
    ("chemical machining (CHM)", "gia công hoá học", "ăn mòn vùng hở bằng hoá chất, có mặt nạ che (Bài 9)"),
    ("photochemical machining (PCM)", "ăn mòn quang hoá", "mặt nạ tạo bằng chiếu sáng, cho tấm mỏng (Bài 9)"),
    ("heat-affected zone (HAZ)", "vùng ảnh hưởng nhiệt", "lớp vật liệu bị đổi tổ chức do nhiệt"),
    ("recast layer", "lớp tái đúc", "lớp kim loại chảy rồi đông lại trên bề mặt (EDM, laser)"),
    ("residual stress", "ứng suất dư", "ứng suất còn lại trong chi tiết sau gia công"),
]


PROC = slice(8, 19)  # GLOSSARY[8:19] là tên 11 công nghệ → để trong <details> cho gọn phần hiện ngay


def _table(items):
    rows = "\n".join(
        f'<tr><td lang="en"><strong>{en}</strong> {speak(en.split(" (")[0].split(" /")[0])}</td>'
        f'<td lang="vi">{vi}</td><td>{note}</td></tr>'
        for en, vi, note in items)
    return ('<div class="tl-scroll"><table class="tl-table tl-table--bi">\n'
            '<thead><tr><th lang="en">English</th><th lang="vi">Tiếng Việt</th><th>Ghi chú</th></tr></thead>\n'
            f'<tbody>\n{rows}\n</tbody></table></div>')


def glossary():
    proc = GLOSSARY[PROC]
    other = GLOSSARY[:PROC.start] + GLOSSARY[PROC.stop:]
    return ('<p><strong>General terms / Từ chung</strong></p>\n' + _table(other)
            + '\n<details class="tl-details tl-more">\n'
            f'<summary>🔤 Process names / Tên {len(proc)} công nghệ (dùng suốt môn)</summary>\n'
            + _table(proc) + '\n</details>')


# ---------------------------------------------------------------- lý thuyết
H = []
A = H.append

A('''<div class="tl-box tl-note">
<p class="tl-label">🎯 Learning outcomes / Mục tiêu bài học</p>''')
A(bi_list([
    ("Give the <strong>reasons</strong> why industry needs non-traditional machining.",
     "Nêu được <strong>các lý do</strong> cần gia công phi truyền thống."),
    ("Sort the processes into <strong>three groups</strong> by the energy they use.",
     "Xếp các công nghệ vào <strong>ba nhóm</strong> theo dạng năng lượng."),
    ("Compare the processes roughly: mechanism, materials, accuracy.",
     "So sánh sơ bộ các công nghệ: cơ chế, vật liệu, độ chính xác."),
    ("Read and use the core English terms of the whole course.",
     "Đọc hiểu và dùng bộ thuật ngữ tiếng Anh nền của cả môn."),
]))
A('''<p>Mỗi ý viết tiếng Anh trước, tiếng Việt ngay dưới (màn hình rộng: hai cột cạnh nhau). Đọc câu tiếng Anh trước, đoán nghĩa, rồi mới đối chiếu tiếng Việt. Bấm 🔊 để nghe thuật ngữ.</p>
<p>Cuối bài có đề <strong>Kiểm tra 20 câu</strong> trắc nghiệm song ngữ (tab Kiểm tra).</p>
</div>''')

A('<h3>I. Starting problem / Tình huống mở bài</h3>')
A(bi("A plastic injection mould needs a rib slot <strong>10 mm deep</strong> and only <strong>0.3 mm wide</strong>, with straight walls and a square bottom. The mould steel is already hardened.",
     "Khuôn ép nhựa cần một rãnh gân <strong>sâu 10 mm</strong>, rộng chỉ <strong>0,3 mm</strong>, thành đứng, đáy vuông. Thép khuôn đã tôi cứng."))
A(bi("The smallest end mill bends, vibrates and then breaks.",
     "Dao phay nhỏ nhất đưa vào sẽ cong, rung, rồi gãy."))
A(quiz("q1",
       "Why can a carbide end mill not make this slot?",
       "Vì sao dao phay carbide không làm nổi rãnh này?",
       [("The milling machine has too little power", "máy phay thiếu công suất"),
        ("Hardened steel cannot be machined in any way", "thép đã tôi không gia công được bằng cách nào"),
        ("A tiny, long tool is weaker than the cutting force", "dao nhỏ, dài yếu hơn lực cắt"),
        ("There is not enough coolant", "thiếu dung dịch trơn nguội")],
       2,
       "<p><strong>Right.</strong> Milling works by <em>force</em>. The tool is over 30 times longer than its diameter, and hard steel needs a large force. The tool is also round, so inside corners are always rounded.</p>"
       "<p>Phay cắt bằng <em>lực</em>. Dao dài hơn 30 lần đường kính, thép cứng lại đòi lực lớn. Dao còn tròn nên góc trong luôn bo theo dao.</p>",
       "<p>The tool breaks long before the machine is overloaded. Hardened steel can be machined — just in another way. Hint: what does milling cut with?</p>"
       "<p>Dao gãy trước khi máy quá tải. Thép tôi vẫn gia công được, chỉ là bằng cách khác. Gợi ý: phay cắt bằng gì?</p>"))

A('<h3>II. Key terms / Thuật ngữ chính</h3>')
A('<p>Đây là bộ từ nền của cả môn; các bài sau dùng lại đúng những từ này. Đọc lướt một lượt, bấm 🔊 các tên viết tắt.</p>')
A(glossary())

A('<h3>III. Why non-traditional machining? / Vì sao cần phi truyền thống?</h3>')
A('<h4>1. Definition / Định nghĩa</h4>')
A(bi_list([
    ("<strong>Conventional machining</strong> (turning, milling, drilling, grinding): a tool <strong>harder</strong> than the workpiece removes chips by <strong>cutting force</strong>.",
     "<strong>Gia công truyền thống</strong> (tiện, phay, khoan, mài): dao <strong>cứng hơn</strong> phôi, bóc phoi bằng <strong>lực cắt</strong>."),
    ("<strong>Non-traditional machining (NTM)</strong> removes material mainly by other energy: mechanical impact of grains or a jet, electrical, thermal or chemical energy. The tool need not be harder than the workpiece.",
     "<strong>Gia công phi truyền thống</strong> bóc vật liệu chủ yếu bằng năng lượng khác: va đập của hạt mài hay tia nước, năng lượng điện, nhiệt, hoá. Dụng cụ không cần cứng hơn phôi."),
]))
A('<!--FIG1-->')
A('<h4>2. Four reasons / Bốn lý do</h4>')
A('<p class="tl-meo">🧠 <b>Hard – Complex – Small – No force · Cứng – Phức tạp – Nhỏ – Không lực</b></p>')
A(bi_list([
    ("<strong>Hard:</strong> the material is as hard as the tool or harder (hardened steel, carbide, ceramics).",
     "<strong>Cứng:</strong> vật liệu cứng bằng hoặc hơn dao (thép tôi, carbide, gốm)."),
    ("<strong>Complex:</strong> sharp inside corners, deep narrow slots, closed cavities, odd-shaped holes.",
     "<strong>Phức tạp:</strong> góc trong nhọn, rãnh sâu hẹp, hốc kín, lỗ hình đặc biệt."),
    ("<strong>Small or thin:</strong> tiny holes and thin, weak parts that cannot take clamping and cutting forces.",
     "<strong>Nhỏ, mỏng:</strong> lỗ rất nhỏ, chi tiết mỏng yếu không chịu nổi lực kẹp và lực cắt."),
    ("<strong>No force, no burr:</strong> fragile or brittle parts (glass, thin foil) must be machined without cutting force.",
     "<strong>Không lực, không bavia:</strong> chi tiết dễ vỡ, giòn (kính, lá kim loại mỏng) phải gia công không có lực cắt."),
]))
A('''<details class="tl-details tl-more">
<summary>🔍 Hard-to-cut materials / Vật liệu “khó cắt” thường gặp</summary>''')
A(bi_list([
    ("Hardened tool steel (about 55–65 HRC, reference value).", "Thép dụng cụ đã tôi (khoảng 55–65 HRC, giá trị tham khảo)."),
    ("Cemented carbide, technical ceramics, glass.", "Carbide xi măng, gốm kỹ thuật, kính."),
    ("Titanium alloys, heat-resistant nickel alloys.", "Hợp kim titan, hợp kim niken chịu nhiệt."),
    ("Fibre composites (they wear the tool very fast).", "Composite sợi (mài mòn dao rất nhanh)."),
]))
A('</details>')
A(quiz("q2",
       "Which statement about non-traditional machining is <strong>true</strong>?",
       "Phát biểu nào về gia công phi truyền thống là <strong>đúng</strong>?",
       [("The tool must always be harder than the workpiece", "dụng cụ luôn phải cứng hơn phôi"),
        ("Every process can machine every material", "công nghệ nào cũng gia công được mọi vật liệu"),
        ("It fully replaces turning, milling and drilling", "thay thế hoàn toàn tiện, phay, khoan"),
        ("The tool need not be harder than the workpiece", "dụng cụ không cần cứng hơn phôi")],
       3,
       "<p><strong>Right.</strong> Material is not removed by cutting force, so hardness is no longer the barrier.</p>"
       "<p>Không bóc bằng lực cắt nên độ cứng không còn là rào cản.</p>",
       "<p>A describes conventional machining. EDM needs a conductive workpiece; USM suits brittle ones. NTM is slow and costly, so it is used only where cutting fails.</p>"
       "<p>A là gia công truyền thống. EDM cần phôi dẫn điện; siêu âm hợp vật liệu giòn. Phi truyền thống chậm, đắt nên chỉ dùng chỗ dao cắt bó tay.</p>"))

A('<h3>IV. Classification by energy / Phân loại theo dạng năng lượng</h3>')
A('<p><strong>🔑 Mechanical · Electro-thermal · (Electro)chemical</strong><br><strong>Cơ · Điện – nhiệt · Hoá – điện hoá</strong></p>')
A('<!--FIG2-->')
A(bi_list([
    ("<strong>Mechanical</strong> (USM, WJM, AWJ): abrasive grains or a high-speed water jet hit the workpiece and erode it.",
     "<strong>Cơ</strong> (USM, WJM, AWJ): hạt mài hoặc tia nước tốc độ rất cao va vào phôi, bào mòn nó."),
    ("<strong>Electro-thermal</strong> (EDM, WEDM, LBM, EBM, PAM): a spark, a light beam, an electron beam or a plasma arc melts and vaporises tiny spots.",
     "<strong>Điện – nhiệt</strong> (EDM, WEDM, LBM, EBM, PAM): tia lửa điện, chùm laser, chùm điện tử hay hồ quang plasma làm nóng chảy, bốc hơi từng điểm nhỏ."),
    ("<strong>Chemical / electrochemical</strong> (ECM, CHM, PCM): the metal is dissolved — no heat, no force.",
     "<strong>Hoá – điện hoá</strong> (ECM, CHM, PCM): kim loại bị hoà tan — không nhiệt, không lực."),
]))
A(video("Principle", "Nguyên lý", "j8_nZVIsNdI",
        "Non-traditional machining processes", "Tổng quan các phương pháp phi truyền thống", "Manufacturing Processes course",
        "the reasons for NTM (hard materials, complex shapes, no surface damage) and the energy groups. The lecture splits chemical and electrochemical into two groups; this lesson puts them together.",
        "các lý do cần phi truyền thống (vật liệu cứng, hình phức tạp, không hại bề mặt) và các nhóm năng lượng. Bài giảng tách hoá và điện hoá thành hai nhóm; bài này gộp làm một.",
        start=0, end=185))
A('<h4>Rough comparison / So sánh sơ bộ</h4>')
A('''<div class="tl-scroll"><table class="tl-table tl-table--bi">
<thead><tr><th lang="en">Process · Công nghệ</th><th lang="en">Mechanism · Cơ chế</th><th>Workpiece · Vật liệu hợp</th><th>Accuracy · Độ chính xác</th></tr></thead>
<tbody>
<tr><td lang="en"><strong>EDM, WEDM</strong></td><td>spark melts, vaporises<br><em>tia lửa làm chảy, bốc hơi</em></td><td>conductive only, any hardness<br><em>chỉ vật liệu dẫn điện, cứng mấy cũng được</em></td><td>high · cao</td></tr>
<tr><td lang="en"><strong>LBM</strong></td><td>focused light melts, vaporises<br><em>ánh sáng hội tụ làm chảy, bốc hơi</em></td><td>most metals and non-metals<br><em>đa số kim loại, phi kim</em></td><td>medium · trung bình</td></tr>
<tr><td lang="en"><strong>EBM</strong></td><td>electron beam in vacuum<br><em>chùm điện tử trong chân không</em></td><td>most materials, small parts<br><em>đa số vật liệu, chi tiết nhỏ</em></td><td>high (micro-holes) · cao</td></tr>
<tr><td lang="en"><strong>PAM</strong></td><td>plasma arc melts<br><em>hồ quang plasma làm chảy</em></td><td>conductive plates, thick<br><em>tấm kim loại dẫn điện, dày</em></td><td>low · thấp</td></tr>
<tr><td lang="en"><strong>ECM</strong></td><td>anodic dissolution<br><em>hoà tan anode</em></td><td>conductive only<br><em>chỉ vật liệu dẫn điện</em></td><td>medium · trung bình</td></tr>
<tr><td lang="en"><strong>CHM, PCM</strong></td><td>etching through a mask<br><em>ăn mòn qua mặt nạ</em></td><td>thin sheet metal<br><em>tấm kim loại mỏng</em></td><td>good on thin sheet · tốt với tấm mỏng</td></tr>
<tr><td lang="en"><strong>USM</strong></td><td>grains hammered in<br><em>hạt mài bị đập vào phôi</em></td><td>brittle: glass, ceramics, silicon<br><em>giòn: kính, gốm, silic</em></td><td>medium · trung bình</td></tr>
<tr><td lang="en"><strong>WJM, AWJ</strong></td><td>jet erosion<br><em>tia nước bào mòn</em></td><td>almost all (AWJ)<br><em>hầu hết (AWJ)</em></td><td>medium · trung bình</td></tr>
</tbody></table></div>''')
A(bi("Qualitative only (reference). Each row is studied in its own lesson.",
     "Bảng chỉ định tính, để định hướng (tham khảo). Mỗi dòng được học kỹ ở bài riêng."))
A('''<details class="tl-details tl-more">
<summary>📊 Typical values / Số liệu điển hình (tham khảo, tuỳ máy và vật liệu)</summary>
<table class="tl-table">
<thead><tr><th>Quantity / Đại lượng</th><th>Range / Khoảng</th></tr></thead>
<tbody>
<tr><td>Hardened tool steel · thép dụng cụ đã tôi</td><td>about 55–65 HRC</td></tr>
<tr><td>WEDM wire diameter · đường kính dây cắt</td><td>about 0.1–0.3 mm</td></tr>
<tr><td>AWJ water pressure · áp suất tia nước</td><td>about 200–400 MPa</td></tr>
<tr><td>USM vibration frequency · tần số rung siêu âm</td><td>about 20 kHz</td></tr>
<tr><td>EBM working space · môi trường làm việc</td><td>vacuum chamber · buồng chân không</td></tr>
</tbody></table>
<p>Reference values only; each lesson gives the details. / Giá trị tham khảo; chi tiết ở từng bài.</p>
</details>''')
A(quiz("q3",
       "Which process does <strong>not</strong> use heat to remove material?",
       "Công nghệ nào <strong>không</strong> dùng nhiệt để bóc vật liệu?",
       [("ECM", "gia công điện hoá"),
        ("EDM", "gia công tia lửa điện"),
        ("LBM", "gia công laser"),
        ("PAM", "cắt plasma")],
       0,
       "<p><strong>Right.</strong> ECM dissolves the metal; there is no melting. / ECM hoà tan kim loại, không nóng chảy.</p>",
       "<p>Spark, laser and plasma all melt and vaporise the material. Look at Figure 2.</p>"
       "<p>Tia lửa, laser, plasma đều làm chảy, bốc hơi vật liệu. Nhìn lại Hình 2.</p>"))

A('<h3>V. Surface after machining / Bề mặt sau gia công</h3>')
A(bi_list([
    ("<strong>Electro-thermal</strong> processes leave a <strong>heat-affected zone (HAZ)</strong>, often a <strong>recast layer</strong> and <strong>residual stress</strong>; important parts may need finishing afterwards.",
     "Nhóm <strong>điện – nhiệt</strong> để lại <strong>vùng ảnh hưởng nhiệt (HAZ)</strong>, thường có <strong>lớp tái đúc</strong> và <strong>ứng suất dư</strong>; chi tiết quan trọng có thể phải gia công tinh lại."),
    ("<strong>Mechanical</strong> and <strong>chemical</strong> processes are cold: no HAZ. ECM and CHM also leave no stress from cutting.",
     "Nhóm <strong>cơ</strong> và <strong>hoá</strong> là gia công nguội: không HAZ. ECM, CHM còn không để lại ứng suất do cắt."),
]))

A('<h3>VI. The price, pros and cons / Cái giá, ưu và nhược</h3>')
A('<p><strong>🔑 Slower, costlier, conditional · Chậm hơn, đắt hơn, có điều kiện</strong></p>')
A('''<div class="tl-scroll"><table class="tl-table tl-table--bi">
<thead><tr><th lang="en">Criterion · Tiêu chí</th><th lang="en">Conventional · Truyền thống</th><th>Non-traditional · Phi truyền thống</th></tr></thead>
<tbody>
<tr><td>Mechanism · Cơ chế</td><td>cutting force · lực cắt</td><td>electrical, thermal, chemical, jet… · điện, nhiệt, hoá, tia…</td></tr>
<tr><td>MRR · Năng suất bóc</td><td>high · cao</td><td>usually lower · thường thấp hơn</td></tr>
<tr><td>Cost · Chi phí</td><td>low · thấp</td><td>higher (machine, energy, consumables) · cao hơn (máy, năng lượng, vật tư)</td></tr>
<tr><td>Material limit · Giới hạn vật liệu</td><td>softer than the tool · mềm hơn dao</td><td>conditional (conductive, brittle, thin…) · có điều kiện (dẫn điện, giòn, mỏng…)</td></tr>
<tr><td>Strong point · Chỗ mạnh</td><td>large volume, simple shapes · khối lượng lớn, hình đơn giản</td><td>hard, complex, small parts · cứng, phức tạp, nhỏ</td></tr>
</tbody></table></div>''')
A(bi("Usually conventional machining removes most of the material; NTM finishes the difficult features.",
     "Thường gia công truyền thống bóc phần lớn khối lượng, phi truyền thống làm nốt chỗ khó."))
A('<h4>Applications / Ứng dụng</h4>')
A(bi_list([
    ("<strong>Moulds and dies:</strong> deep ribs, sharp corners, punch and die profiles (EDM, WEDM).",
     "<strong>Khuôn mẫu:</strong> gân sâu, góc nhọn, biên dạng chày – cối (EDM, WEDM)."),
    ("<strong>Aerospace:</strong> hundreds of small cooling holes in turbine blades (LBM, EDM, EBM); shaping nickel alloys (ECM).",
     "<strong>Hàng không:</strong> hàng trăm lỗ làm mát nhỏ trên cánh tuabin (laser, EDM, EBM); tạo hình hợp kim niken (ECM)."),
    ("<strong>Electronics and thin parts:</strong> filter meshes, thin metal parts (PCM); holes in glass and ceramics (USM).",
     "<strong>Điện tử, chi tiết mỏng:</strong> lưới lọc, chi tiết kim loại mỏng (PCM); lỗ trên kính, gốm (siêu âm)."),
    ("<strong>Sheet and plate cutting:</strong> composites, stone, glass (AWJ); thick steel plate (PAM).",
     "<strong>Cắt tấm:</strong> composite, đá, kính (tia nước có hạt mài); thép tấm dày (plasma)."),
]))
A(video("In the shop", "Gia công thực tế", "5OMH00G7JJM",
        "Blade and Vane Cooling Hole EDM Drilling", "Khoan lỗ làm mát cánh tuabin bằng EDM", "Makino Inc.",
        "a tube electrode sparks a cooling hole with a shaped diffuser into 5 mm thick Inconel 718 — a nickel alloy that is hard to drill.",
        "điện cực ống phóng tia lửa khoan lỗ làm mát có miệng loe trên Inconel 718 dày 5 mm — hợp kim niken khó khoan."))

A('''<div class="tl-trap">
<h4>Trap / Bẫy: “NTM is better, so always use it”</h4>''')
A(bi_list([
    ("NTM is not “better”; it is <strong>different</strong>. If milling can do the job, mill it — it is faster and cheaper.",
     "Phi truyền thống không “tốt hơn”, chỉ <strong>khác</strong>. Phay được thì phay — nhanh hơn, rẻ hơn."),
    ("Also: “hard” does not mean “suits every NTM”. Hardened steel suits EDM (conductive) but USM removes it slowly (not brittle).",
     "Thêm nữa: “cứng” không có nghĩa hợp mọi công nghệ. Thép tôi hợp EDM (dẫn điện) nhưng siêu âm bóc rất chậm (không giòn)."),
]))
A('</div>')

A('<h3>VII. Choose or not? / Chọn hay không chọn?</h3>')
A('''<div class="tl-box tl-note">
<p class="tl-label">🧭 Quick guide / Gợi ý nhanh (chi tiết ở Bài 11)</p>''')
A(bi_list([
    ("<strong>Consider NTM</strong> for hard materials, difficult shapes (sharp inside corners, deep narrow slots) and thin, weak parts.",
     "<strong>Cân nhắc phi truyền thống</strong> khi vật liệu cứng, hình khó (góc trong nhọn, rãnh sâu hẹp), chi tiết mỏng yếu."),
    ("<strong>Keep turning, milling, drilling</strong> for soft materials, simple shapes, large removal and large batches.",
     "<strong>Vẫn tiện, phay, khoan</strong> khi vật liệu mềm, hình đơn giản, cần bóc nhiều, số lượng lớn."),
    ("Always ask first: is the workpiece <strong>electrically conductive</strong>?",
     "Luôn hỏi trước: phôi có <strong>dẫn điện</strong> không?"),
]))
A('</div>')
A('''<details class="tl-details tl-more">
<summary>⚠️ Safety / An toàn (each lesson has its own rules)</summary>''')
A(bi_list([
    ("EDM, ECM, EBM and plasma use high voltage or high current: never open covers while powered.",
     "EDM, ECM, EBM, plasma dùng điện áp hoặc dòng điện lớn: không mở nắp khi đang cấp điện."),
    ("Laser light burns eyes and skin; EBM produces X-rays — run only with shields closed.",
     "Tia laser gây bỏng mắt, da; EBM phát tia X — chỉ chạy khi che chắn đã đóng."),
    ("A water jet at hundreds of MPa cuts flesh; etchants and electrolytes are corrosive — wear gloves and goggles.",
     "Tia nước vài trăm MPa cắt đứt da thịt; dung dịch ăn mòn, điện phân gây bỏng — mang găng, kính."),
    ("Fumes and dust from thermal cutting must be extracted.",
     "Khói, bụi khi cắt bằng nhiệt phải được hút."),
]))
A('</details>')
A(quiz("q4",
       "A closed hole is needed in a 5 mm glass plate. Can EDM do it?",
       "Cần khoét lỗ kín trên tấm kính dày 5 mm. EDM làm được không?",
       [("Yes, because EDM ignores hardness", "được, vì EDM không ngại độ cứng"),
        ("No: glass is not conductive; use USM or AWJ", "không: kính không dẫn điện; dùng siêu âm hoặc tia nước"),
        ("Yes, if the electrode is made of diamond", "được, nếu điện cực bằng kim cương"),
        ("No: glass is too soft for sparks", "không: kính quá mềm với tia lửa")],
       1,
       "<p><strong>Right.</strong> No conduction, no spark. USM or AWJ suit brittle glass (Lessons 6, 7).</p>"
       "<p>Không dẫn điện thì không có tia lửa. Siêu âm hoặc tia nước hợp với kính giòn (Bài 6, 7).</p>",
       "<p>EDM ignores hardness but needs a conductive workpiece. Glass is hard and brittle, not soft. Ask first: is the workpiece conductive?</p>"
       "<p>EDM không ngại độ cứng nhưng cần phôi dẫn điện. Kính cứng và giòn, không mềm. Hỏi trước: phôi có dẫn điện không?</p>"))

A('<h3>VIII. Say it back / Trả bài</h3>')
A('''<div class="tl-box tl-box--think tl-check">
<p class="tl-label">🎤 Answer aloud, then open / Nói thành lời rồi mới mở</p>
<details class="tl-details"><summary>How does NTM differ from conventional machining? · Phi truyền thống khác truyền thống ở đâu?</summary>
<p>Conventional: a harder tool, cutting force. NTM: electrical, thermal, chemical or jet energy; the tool need not be harder.</p>
<p>Truyền thống: dao cứng hơn, lực cắt. Phi truyền thống: điện, nhiệt, hoá, tia; dụng cụ không cần cứng hơn.</p></details>
<details class="tl-details"><summary>Why do we need NTM? · Vì sao cần phi truyền thống?</summary>
<p>Hard – Complex – Small – No force. / Cứng – Phức tạp – Nhỏ – Không lực.</p></details>
<details class="tl-details"><summary>Three groups, one process each? · Ba nhóm, mỗi nhóm một công nghệ?</summary>
<p>Mechanical: USM, AWJ. Electro-thermal: EDM, laser. Chemical: ECM, CHM.</p>
<p>Cơ: siêu âm, tia nước. Điện – nhiệt: EDM, laser. Hoá – điện hoá: ECM, CHM.</p></details>
<details class="tl-details"><summary>Two general drawbacks of NTM? · Hai nhược điểm chung?</summary>
<p>Low MRR and high cost; each process suits only certain materials. / Năng suất thấp, chi phí cao; mỗi công nghệ chỉ hợp một số vật liệu.</p></details>
</div>
<div class="tl-box tl-box--rule tl-keep">
<p class="tl-label">Take away / Mang về</p>
<ul>
<li>A 0.3 mm rib in hardened steel: the end mill breaks → another way.<br><em>Gân 0,3 mm trong thép tôi: dao gãy → cần cách khác.</em></li>
<li>Hard – Complex – Small – No force.<br><em>Cứng – Phức tạp – Nhỏ – Không lực.</em></li>
<li>Mechanical · Electro-thermal · (Electro)chemical.<br><em>Cơ · Điện – nhiệt · Hoá – điện hoá.</em></li>
<li>Slow, costly, conditional: do not use it where milling works.<br><em>Chậm, đắt, có điều kiện: đừng dùng khi phay được.</em></li>
<li>First question: is it conductive?<br><em>Câu hỏi đầu tiên: phôi có dẫn điện không?</em></li>
</ul>
</div>''')

theory = "\n".join(H)
for tag, f in (("<!--FIG1-->", fig1), ("<!--FIG2-->", fig2)):
    assert theory.count(tag) == 1, tag
    theory = theory.replace(tag, f())
(HERE / "theory.html").write_text(theory, encoding="utf8")

# ---------------------------------------------------------------- đề kiểm tra 20 câu
TOPIC = "GCPT-EN Bài 1: Tổng quan gia công phi truyền thống (NTM)"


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
    Q("In conventional machining, the cutting tool must be…",
      "Trong gia công truyền thống, dao cắt phải…",
      [("harder than the workpiece", "cứng hơn phôi"),
       ("softer than the workpiece", "mềm hơn phôi"),
       ("electrically conductive", "dẫn điện"),
       ("made of glass", "làm bằng thuỷ tinh")], 0,
      "Turning, milling and drilling remove chips by cutting force, so the tool must be harder than the work.",
      "Tiện, phay, khoan bóc phoi bằng lực cắt nên dao phải cứng hơn phôi."),
    Q("Non-traditional machining removes material mainly by…",
      "Gia công phi truyền thống bóc vật liệu chủ yếu bằng…",
      [("the cutting force of a harder tool", "lực cắt của dao cứng hơn phôi"),
       ("other energy forms, not cutting force", "năng lượng khác ngoài lực cắt"),
       ("pressing the part in a forging die", "ép chi tiết trong khuôn rèn"),
       ("casting it again in a new mould", "đúc lại chi tiết trong khuôn mới")], 1,
      "NTM uses mechanical impact, electrical, thermal or chemical energy instead of a cutting edge.",
      "Phi truyền thống dùng va đập, năng lượng điện, nhiệt, hoá thay cho lưỡi cắt."),
    Q("Which is NOT a usual reason for choosing NTM?",
      "Đâu KHÔNG phải lý do thường gặp để chọn phi truyền thống?",
      [("A very hard material (hardened steel)", "vật liệu phôi rất cứng (thép tôi)"),
       ("A complex shape with sharp corners", "hình phức tạp, có góc trong nhọn"),
       ("A large, simple part in soft steel", "chi tiết lớn, đơn giản, thép mềm"),
       ("A very small or very thin part", "chi tiết rất nhỏ hoặc rất mỏng")], 2,
      "Large, simple, soft parts are faster and cheaper by conventional machining.",
      "Chi tiết lớn, đơn giản, mềm thì gia công truyền thống nhanh và rẻ hơn."),
    Q("Which process belongs to the mechanical group?",
      "Công nghệ nào thuộc nhóm cơ?",
      [("EDM", "gia công tia lửa điện"),
       ("ECM", "gia công điện hoá"),
       ("LBM", "gia công laser"),
       ("AWJ", "tia nước có hạt mài")], 3,
      "AWJ removes material by the impact of a jet carrying abrasive grains.",
      "AWJ bóc vật liệu bằng va đập của tia nước mang hạt mài."),
    Q("Which process belongs to the electro-thermal group?",
      "Công nghệ nào thuộc nhóm điện – nhiệt?",
      [("USM", "gia công siêu âm"),
       ("CHM", "gia công hoá học"),
       ("EBM", "chùm điện tử"),
       ("WJM", "gia công tia nước")], 2,
      "An electron beam melts and vaporises the material.",
      "Chùm điện tử làm nóng chảy, bốc hơi vật liệu."),
    Q("How does ECM remove metal?",
      "ECM bóc kim loại bằng cách nào?",
      [("By anodic dissolution in an electrolyte", "hoà tan anode trong chất điện phân"),
       ("By sparks that melt the surface", "tia lửa điện làm chảy bề mặt"),
       ("By grains hammered into the surface", "hạt mài bị đập mạnh vào bề mặt"),
       ("By a focused beam of light", "chùm ánh sáng hội tụ làm chảy")], 0,
      "ECM is electrochemical: the workpiece is the anode and its metal dissolves.",
      "ECM là điện hoá: phôi làm anode và kim loại bị hoà tan."),
    Q("EDM can only machine workpieces that are…",
      "EDM chỉ gia công được phôi…",
      [("brittle, like glass or ceramic", "giòn như kính, gốm"),
       ("electrically conductive", "dẫn điện"),
       ("transparent to laser light", "trong suốt với ánh laser"),
       ("softer than the electrode", "mềm hơn điện cực")], 1,
      "A spark needs a conductive path between electrode and workpiece; hardness does not matter.",
      "Tia lửa cần dòng điện giữa điện cực và phôi; độ cứng không quan trọng."),
    Q("A hole is needed in a glass plate. Which process suits it?",
      "Cần khoét lỗ trên tấm kính. Công nghệ nào phù hợp?",
      [("EDM", "tia lửa điện"),
       ("WEDM", "cắt dây"),
       ("PAM", "cắt plasma"),
       ("USM", "siêu âm")], 3,
      "Glass is brittle and non-conductive; EDM, WEDM and plasma need a conductive workpiece.",
      "Kính giòn, không dẫn điện; EDM, cắt dây, plasma cần phôi dẫn điện.", "trung-binh"),
    Q("Which process is most likely to leave a heat-affected zone (HAZ)?",
      "Công nghệ nào dễ để lại vùng ảnh hưởng nhiệt (HAZ) nhất?",
      [("ECM", "điện hoá"),
       ("USM", "siêu âm"),
       ("LBM", "laser"),
       ("CHM", "hoá học")], 2,
      "Laser melts and vaporises the material, so the edge is heated; the other three are cold processes.",
      "Laser làm chảy, bốc hơi vật liệu nên mép bị nung nóng; ba công nghệ kia gia công nguội."),
    Q("Why does ECM leave no heat-affected zone?",
      "Vì sao ECM không để lại vùng ảnh hưởng nhiệt?",
      [("The part is cooled by liquid nitrogen", "phôi làm lạnh bằng nitơ lỏng"),
       ("Metal dissolves without melting", "kim loại tan ra, không nóng chảy"),
       ("The tool is made of diamond", "dụng cụ làm bằng kim cương"),
       ("It runs in a vacuum chamber", "chạy trong buồng chân không")], 1,
      "Removal is electrochemical, not thermal; the electrolyte also carries heat away.",
      "Bóc bằng điện hoá, không bằng nhiệt; dung dịch còn mang nhiệt đi.", "trung-binh"),
    Q("What are the general drawbacks of NTM?",
      "Nhược điểm chung của phi truyền thống là gì?",
      [("Only very soft materials", "chỉ làm được vật liệu rất mềm"),
       ("Always poor accuracy", "độ chính xác lúc nào cũng kém"),
       ("It needs a very hard tool", "luôn cần dao cứng hơn phôi"),
       ("Lower MRR and higher cost", "năng suất thấp hơn, chi phí cao hơn")], 3,
      "Most NTM processes remove material slowly and need costly machines, energy and consumables.",
      "Đa số công nghệ phi truyền thống bóc chậm, cần máy, năng lượng, vật tư đắt."),
    Q("Plasma arc cutting (PAM) is best for…",
      "Cắt plasma (PAM) hợp nhất với…",
      [("thick conductive steel plate", "thép tấm dày dẫn điện"),
       ("micro-holes in ceramics", "lỗ vi mô trên gốm"),
       ("holes in thin glass plate", "lỗ trên tấm kính mỏng"),
       ("precise moulds with fine detail", "khuôn chính xác, chi tiết nhỏ")], 0,
      "Plasma cuts thick conductive plate fast but with low accuracy.",
      "Plasma cắt tấm dẫn điện dày nhanh nhưng độ chính xác thấp.", "trung-binh"),
    Q("Which process must work inside a vacuum chamber?",
      "Công nghệ nào phải làm việc trong buồng chân không?",
      [("AWJ", "tia nước có hạt mài"),
       ("PAM", "cắt plasma"),
       ("ECM", "điện hoá"),
       ("EBM", "chùm điện tử")], 3,
      "Electrons would scatter on air molecules, so EBM needs a vacuum.",
      "Điện tử va vào phân tử khí sẽ tán xạ nên EBM cần chân không."),
    Q("Which process uses a mask and an etchant to make thin sheet parts?",
      "Công nghệ nào dùng mặt nạ và dung dịch ăn mòn để làm chi tiết tấm mỏng?",
      [("WEDM", "cắt dây tia lửa điện"),
       ("PCM", "ăn mòn quang hoá"),
       ("USM", "gia công siêu âm"),
       ("PAM", "cắt hồ quang plasma")], 1,
      "Photochemical machining etches the open areas of a photo-made mask.",
      "Ăn mòn quang hoá ăn mòn các vùng hở của mặt nạ tạo bằng chiếu sáng."),
    Q("A slot 0.3 mm wide and 10 mm deep is needed in hardened steel. Why does milling fail?",
      "Cần rãnh rộng 0,3 mm, sâu 10 mm trên thép tôi. Vì sao phay không làm được?",
      [("The steel conducts electricity", "thép dẫn điện nên không cắt được"),
       ("The steel is too soft and sticks", "thép quá mềm, dính vào dao"),
       ("A thin, long tool breaks under force", "dao mảnh, dài gãy dưới lực cắt"),
       ("Milling machines cannot use coolant", "máy phay không dùng được dung dịch")], 2,
      "The tool would be over 30 times longer than its diameter and too weak for the cutting force.",
      "Dao dài hơn 30 lần đường kính, quá yếu so với lực cắt.", "trung-binh"),
    Q("When choosing an NTM process for a new part, which workpiece property is checked first?",
      "Khi chọn công nghệ phi truyền thống cho một chi tiết mới, cần kiểm tra tính chất nào của phôi trước tiên?",
      [("Colour of the surface", "màu bề mặt"),
       ("Electrical conductivity", "tính dẫn điện"),
       ("Density of the material", "khối lượng riêng của vật liệu"),
       ("Price per kilogram", "giá mỗi kilôgam")], 1,
      "It decides at once whether EDM, WEDM, ECM and plasma are possible.",
      "Tính chất này cho biết ngay có dùng được EDM, cắt dây, ECM, plasma hay không."),
    Q("Hardened tool steel (about 55–65 HRC) needs a sharp inside corner. Which group suits it best?",
      "Thép dụng cụ đã tôi (khoảng 55–65 HRC) cần góc trong nhọn. Nhóm nào hợp nhất?",
      [("Electro-thermal, e.g. EDM", "điện – nhiệt, ví dụ EDM"),
       ("Mechanical, e.g. USM", "cơ, ví dụ siêu âm"),
       ("Conventional carbide milling", "phay truyền thống, dao carbide"),
       ("Chemical, e.g. PCM", "hoá học, ví dụ PCM")], 0,
      "The steel is conductive, so a shaped EDM electrode prints the sharp corner; the steel is not brittle, so USM is slow; PCM is for thin sheet.",
      "Thép dẫn điện nên điện cực EDM in được góc nhọn; thép không giòn nên siêu âm chậm; PCM dành cho tấm mỏng.", "trung-binh"),
    Q("Why is NTM said to complement, not replace, turning and milling?",
      "Vì sao nói phi truyền thống “bổ sung” chứ không “thay thế” tiện, phay?",
      [("It cannot machine metals", "không gia công được kim loại"),
       ("It is always less accurate", "luôn kém chính xác hơn"),
       ("It is slower and costlier", "chậm hơn và đắt hơn"),
       ("It needs harder tools", "cần dụng cụ cứng hơn")], 2,
      "Bulk removal is done by cutting; NTM finishes only the difficult features.",
      "Bóc khối lượng lớn bằng cắt gọt; phi truyền thống chỉ làm nốt chỗ khó.", "trung-binh"),
    Q("What does AWJ add to a pure water jet (WJM)?",
      "AWJ thêm gì so với tia nước thuần (WJM)?",
      [("An electric arc", "hồ quang điện"),
       ("A laser beam", "chùm laser"),
       ("Hot steam", "hơi nước nóng"),
       ("Abrasive grains", "hạt mài")], 3,
      "The grains let the jet cut hard materials such as metal, stone and glass.",
      "Hạt mài giúp tia nước cắt được vật liệu cứng như kim loại, đá, kính."),
    Q("Which process uses a thin, moving wire as the electrode?",
      "Công nghệ nào dùng một dây mảnh chạy liên tục làm điện cực?",
      [("Wire EDM (WEDM)", "cắt dây tia lửa điện"),
       ("Laser (LBM)", "gia công laser"),
       ("Electrochemical (ECM)", "gia công điện hoá"),
       ("Chemical (CHM)", "gia công hoá học")], 0,
      "In wire EDM a brass wire (about 0.1–0.3 mm, reference) is fed continuously.",
      "Trong cắt dây, dây đồng thau (cỡ 0,1–0,3 mm, tham khảo) được cấp liên tục."),
]
assert len(QS) == 20
cnt = [sum(q["answer"] == i for q in QS) for i in range(4)]
assert cnt == [5, 5, 5, 5], cnt

exam = {
    "title": "Kiểm tra: Introduction to Non-traditional Machining — 20 câu song ngữ",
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
               "lesson_title": "Bài 1. Introduction to Non-traditional Machining — Tổng quan gia công phi truyền thống"},
    "theory_title": "Introduction to Non-traditional Machining · Tổng quan gia công phi truyền thống",
    "theory_subtitle": "Why NTM · Key terms · Classification · Comparison · Pros & cons · 20-question test",
    "theory_html": theory,
    "worked_examples": [],
    "exam": exam,
    "raster_images": [],
}
(HERE / "bundle.json").write_text(json.dumps(bundle, ensure_ascii=False, indent=1), encoding="utf8")
print("đã ghi theory.html", len(theory), "ký tự; bundle.json", len(QS), "câu, đáp án a–d:", cnt)
