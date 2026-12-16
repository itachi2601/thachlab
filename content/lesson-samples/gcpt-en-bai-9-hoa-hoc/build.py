#!/usr/bin/env python3
"""GCPT-EN – Bài 9. Chemical and Photochemical Machining (CHM, PCM) — bài song ngữ Anh–Việt + đề kiểm tra 20 câu.

Dùng: python3 build.py  → theory.html + bundle.json
Khuôn: content/lesson-samples/gcpt-bai-7b-sieu-am-song-ngu/build.py (`.tl-bi`, `speak()`, `quiz()`, `Q()`).
Số liệu kỹ thuật thống nhất với Bài 9 tiếng Việt (gcpt-bai-9-hoa-hoc), ghi dạng khoảng + "tham khảo"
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
_AUDIO_MAN = HERE.parents[2] / "public/assets/gcpt-en/bai-9/audio.json"
AUDIO = json.loads(_AUDIO_MAN.read_text(encoding="utf-8")) if _AUDIO_MAN.exists() else {}


def speak(word):
    f = AUDIO.get(word)
    audio = f' data-tl-audio="/assets/gcpt-en/bai-9/audio/{f}"' if f else ""
    return f'<button type="button" class="tl-speak" data-tl-speak="{word}"{audio} aria-label="Nghe">🔊</button>'


def quiz(name, q_en, q_vi, opts, ok, fb_ok, fb_no):
    """opts: [(en, vi)], ok: chỉ số đáp án đúng."""
    o = [f'<div class="tl-box tl-box--think tl-check">', '<p class="tl-label">Check / Tự kiểm tra</p>',
         f'<p><strong>{q_en}</strong><br><em>{q_vi}</em></p>', '<div class="tl-quiz">']
    for i, (en, vi) in enumerate(opts):
        k = "abcd"[i]
        cls = "tl-ok" if i == ok else "tl-no"
        o.append(f'<input type="radio" name="tlgen9-{name}" id="tlgen9-{name}{k}">'
                 f'<label for="tlgen9-{name}{k}" class="tl-opt {cls}">{"ABCD"[i]}. {en} <em>({vi})</em></label>')
    o.append(f'<div class="tl-fb tl-fb--ok">{fb_ok}</div>')
    o.append(f'<div class="tl-fb tl-fb--no">{fb_no}</div>')
    o.append('</div></div>')
    return "\n".join(o)


# ---------------------------------------------------------------- hình SVG (nhãn song ngữ)
R, O, B, V = "#dc2626", "#ea580c", "#2563eb", "#7c3aed"
PLATE = 'fill="#94a3b8" fill-opacity="0.4" stroke="currentColor" stroke-width="1.6"'
RESIST = f'fill="{B}" fill-opacity="0.55" stroke="{B}" stroke-width="1"'
FILM = 'fill="currentColor" fill-opacity="0.85"'
FONT = 'font-family="system-ui, sans-serif" font-size="13"'


def T(x, y, s, c="currentColor", size=12.5, w="400", it=False):
    st = ' font-style="italic"' if it else ""
    return f'<text x="{x}" y="{y}" fill="{c}" font-size="{size}" font-weight="{w}"{st}>{s}</text>'


def ar(x1, y1, x2, y2, c, w=2.2, L=9):
    return (f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{c}" stroke-width="{w}"/>'
            + chevron(x2, y2, x2 - x1, y2 - y1, c, w, L))


def dim(x1, y1, x2, y2, c=R, w=1.6, L=7):
    """Đường kích thước hai đầu mũi tên V."""
    return (f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{c}" stroke-width="{w}"/>'
            + chevron(x2, y2, x2 - x1, y2 - y1, c, w, L) + chevron(x1, y1, x1 - x2, y1 - y2, c, w, L))


def rect(x, y, w, h, attr):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" {attr}/>'


def svg(h, label, body):
    return (f'<svg viewBox="0 0 420 {h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="{label}" {FONT}>'
            + "".join(body) + "</svg>")


def fig(s, cap):
    return f'<figure class="fig" data-tl="1">{s}<figcaption>{cap}</figcaption></figure>'


def fig1():
    """Năm bước PCM, mặt cắt tấm có lớp cản quang hai mặt."""
    o = []
    X0, X1, W0, W1 = 20, 180, 85, 115          # tấm và cửa sổ
    steps = [("1. Clean + coat photoresist", "Làm sạch + phủ lớp cản quang"),
             ("2. UV exposure through film", "Chiếu UV qua phim"),
             ("3. Develop: open the windows", "Hiện hình: mở cửa sổ"),
             ("4. Etch from both sides", "Ăn mòn từ hai mặt"),
             ("5. Strip resist → finished part", "Tẩy cản quang → chi tiết")]
    for i, (en, vi) in enumerate(steps):
        y0 = 8 + i * 70
        t, b = y0 + 30, y0 + 44                  # mặt trên, mặt dưới của tấm
        if i < 3:
            o.append(rect(X0, t, X1 - X0, b - t, PLATE))
        elif i == 3:
            d = (f"M{X0},{t} L{W0 - 5},{t} Q100,{t + 12} {W1 + 5},{t} L{X1},{t} L{X1},{b} L{W1 + 5},{b} "
                 f"Q100,{b - 12} {W0 - 5},{b} L{X0},{b} Z")
            o.append(f'<path d="{d}" {PLATE}/>')
        else:
            m = (t + b) / 2
            o.append(f'<path d="M{X0},{t} L79,{t} Q93,{t + 3} 93,{m} Q93,{b - 3} 79,{b} L{X0},{b} Z" {PLATE}/>')
            o.append(f'<path d="M{X1},{t} L121,{t} Q107,{t + 3} 107,{m} Q107,{b - 3} 121,{b} L{X1},{b} Z" {PLATE}/>')
        if i <= 1:
            o.append(rect(X0, t - 5, X1 - X0, 5, RESIST))
            o.append(rect(X0, b, X1 - X0, 5, RESIST))
        elif i <= 3:
            for yy in (t - 5, b):
                o.append(rect(X0, yy, W0 - X0, 5, RESIST))
                o.append(rect(W1, yy, X1 - W1, 5, RESIST))
        if i == 1:
            for yy in (y0 + 14, y0 + 54):
                o.append(rect(X0, yy, W0 - X0, 5, FILM))
                o.append(rect(W1, yy, X1 - W1, 5, FILM))
            for x in (93, 107):
                o.append(ar(x, y0 + 1, x, y0 + 23, V, 1.8, 7))
                o.append(ar(x, y0 + 69, x, y0 + 51, V, 1.8, 7))
        if i == 3:
            o.append(ar(100, y0 + 6, 100, y0 + 24, O, 1.8, 7))
            o.append(ar(100, y0 + 68, 100, y0 + 50, O, 1.8, 7))
        o.append(T(195, t + 3, en, w="700"))
        o.append(T(195, t + 19, vi, it=True))
    o.append(T(20, 362, "UV", c=V, w="700"))
    o.append(T(48, 362, "Etchant · Dung dịch ăn mòn", c=O, w="700"))
    o.append(T(232, 362, "Photoresist · Cản quang", c=B, w="700"))
    return fig(svg(372, "PCM process / Quy trình PCM", o),
               "Figure 1 / Hình 1. PCM in five steps (cross-section of a thin sheet). Black bars: film (phototool); "
               "blue: photoresist; violet arrows: UV light; orange arrows: etchant spray. — Năm bước PCM (mặt cắt tấm "
               "mỏng). Vạch đen: phim; xanh: lớp cản quang; mũi tên tím: tia UV; mũi tên cam: dung dịch phun.")


def fig2():
    """Ăn lẹm khi ăn một mặt, đẳng hướng: u ≈ d."""
    o = []
    cav = "M110,70 Q110,120 160,120 L220,120 Q270,120 270,70 Z"
    o.append(f'<path d="M30,70 L110,70 Q110,120 160,120 L220,120 Q270,120 270,70 L390,70 L390,150 L30,150 Z" {PLATE}/>')
    o.append(f'<path d="{cav}" fill="{O}" fill-opacity="0.22" stroke="none"/>')
    o.append(rect(30, 60, 130, 10, RESIST))
    o.append(rect(220, 60, 170, 10, RESIST))
    # w: cửa sổ mặt nạ
    o.append(f'<line x1="160" y1="58" x2="160" y2="40" stroke="{R}" stroke-width="1"/>')
    o.append(f'<line x1="220" y1="58" x2="220" y2="40" stroke="{R}" stroke-width="1"/>')
    o.append(dim(160, 46, 220, 46))
    o.append(T(170, 36, "w", c=R, w="700"))
    o.append(T(30, 30, "w = mask window", w="700"))
    o.append(T(30, 46, "w = cửa sổ mặt nạ", it=True))
    # d: độ sâu ăn
    o.append(dim(206, 72, 206, 118))
    o.append(T(190, 100, "d", c=R, w="700"))
    # u: lẹm ngang
    o.append(dim(113, 80, 158, 80))
    o.append(T(130, 98, "u", c=R, w="700"))
    o.append(T(280, 30, "Mask (resist)", c=B, w="700"))
    o.append(T(280, 46, "Mặt nạ", c=B, it=True))
    o.append(T(282, 104, "Workpiece", w="700"))
    o.append(T(282, 120, "Phôi (tấm kim loại)", it=True))
    o.append(T(30, 176, "Undercut u = sideways etch under the mask", w="700"))
    o.append(T(30, 192, "Ăn lẹm u = phần ăn ngang dưới mép mặt nạ", it=True))
    o.append(T(30, 212, "Etch factor  F = d / u;  isotropic: u ≈ d, F ≈ 1", c=R, w="700"))
    return fig(svg(224, "Undercut / Ăn lẹm", o),
               "Figure 2 / Hình 2. One-sided etching: the etchant (orange) attacks in every direction, so the wall "
               "curves under the mask edge. — Ăn một mặt: dung dịch (cam) ăn mọi hướng nên vách lỗ cong vào dưới "
               "mép mặt nạ.")


# ---------------------------------------------------------------- bảng thuật ngữ
GLOSSARY = [
    ("chemical machining (CHM)", "gia công hoá học", "hoà tan kim loại bằng phản ứng hoá học"),
    ("chemical milling", "phay hoá học", "CHM ăn mảng rộng để giảm khối lượng"),
    ("photochemical machining (PCM)", "gia công quang hoá", "tấm mỏng, mặt nạ tạo hình bằng ánh sáng"),
    ("etching", "ăn mòn", "dung dịch hoà tan kim loại để hở"),
    ("etchant", "dung dịch ăn mòn", "hoá chất dùng để ăn kim loại"),
    ("ferric chloride (FeCl₃)", "sắt(III) clorua", "thường dùng cho thép, inox, đồng"),
    ("maskant", "lớp phủ che (mặt nạ)", "lớp cao su hoặc nhựa phủ phôi trong CHM"),
    ("scribe", "vạch, rạch", "cắt lớp che theo dưỡng rồi bóc"),
    ("photoresist", "lớp cản quang", "lớp nhạy sáng làm mặt nạ trong PCM"),
    ("phototool", "phim (mặt nạ quang)", "phim chứa hình chi tiết"),
    ("exposure", "chiếu sáng", "chiếu tia cực tím (UV) qua phim"),
    ("develop", "hiện hình", "rửa bỏ lớp cản quang ở vùng cần ăn"),
    ("strip", "tẩy (bóc) mặt nạ", "bỏ lớp cản quang sau khi ăn"),
    ("undercut", "ăn lẹm", "phần ăn ngang dưới mép mặt nạ"),
    ("etch factor", "hệ số ăn mòn", "tỉ số độ sâu ăn trên lẹm ngang, F = d/u"),
    ("isotropic", "đẳng hướng", "ăn như nhau theo mọi hướng"),
    ("etch rate", "tốc độ ăn mòn", "chiều sâu ăn được trong một phút"),
    ("burr", "bavia", "gờ kim loại thừa ở mép cắt"),
    ("lead frame", "khung chân vi mạch", "khung đồng mỏng mang chân vi mạch"),
    ("neutralise", "trung hoà", "xử lý axit, kiềm thải trước khi xả"),
    ("hydrogen embrittlement", "giòn hidro", "titan hấp thụ hidro nên giòn đi"),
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
    ("List the steps of <strong>CHM</strong> and <strong>PCM</strong> and tell the two apart.",
     "Nêu các bước của <strong>CHM</strong> và <strong>PCM</strong>, phân biệt hai phương pháp."),
    ("Explain <strong>undercut</strong> and estimate it for isotropic etching.",
     "Giải thích <strong>ăn lẹm</strong> và ước tính được lẹm khi ăn đẳng hướng."),
    ("Name common etchants, suitable materials, safety rules and waste treatment.",
     "Nêu dung dịch ăn mòn thường dùng, vật liệu hợp, quy tắc an toàn và xử lý chất thải."),
    ("Use about 20 English terms of chemical machining.",
     "Dùng được khoảng 20 thuật ngữ tiếng Anh của gia công hoá học."),
]))
A('''<p>Bản <strong>song ngữ</strong> bổ trợ Bài 9 tiếng Việt: mỗi ý tiếng Anh trước, tiếng Việt ngay dưới. Đọc tiếng Anh, đoán nghĩa rồi mới đối chiếu. Bấm 🔊 để nghe thuật ngữ. Cuối bài có đề <strong>Kiểm tra 20 câu</strong> song ngữ (tab Kiểm tra).</p>
</div>''')

A('<h3>I. Starting problem / Tình huống mở bài</h3>')
A(bi("A stainless-steel filter mesh, 0.1 mm thick, Ø 60 mm, has 2,000 holes 0.15 mm wide. 5,000 meshes are needed a year.",
     "Lưới lọc inox dày 0,1 mm, Ø 60 mm, có 2.000 lỗ rộng 0,15 mm. Cần 5.000 tấm mỗi năm."))
A(bi("A 0.15 mm drill breaks all the time. A laser makes ten million holes a year one by one, with burrs and heat marks.",
     "Mũi khoan 0,15 mm gãy liên tục. Laser làm mười triệu lỗ mỗi năm, từng lỗ một, lại để bavia và vết nhiệt."))
A(quiz("q1",
       "How can all 2,000 holes be made at the same time, with no burrs and no heat?",
       "Làm sao có cả 2.000 lỗ cùng lúc, không bavia, không nhiệt?",
       [("Punch them with 2,000 tiny punches at once", "dập bằng 2.000 chày nhỏ cùng lúc"),
        ("Coat the sheet, print the hole pattern with light, then dissolve the open areas",
         "phủ tấm, in hình lỗ bằng ánh sáng, rồi hoà tan chỗ để hở"),
        ("Drill them one by one with a laser", "khoan laser lần lượt từng lỗ"),
        ("Grind each hole with a small wheel", "mài từng lỗ bằng đá mài nhỏ")],
       1,
       "<p><strong>Right.</strong> The film holds the image of all 2,000 holes. One exposure and one etch make the whole sheet. No cutting force means no burrs; no heat means no heat-affected zone.</p>"
       "<p>Phim chứa sẵn hình cả 2.000 lỗ. Một lần chiếu, một lần ăn mòn là xong cả tấm. Không lực cắt nên không bavia, không nhiệt nên không vùng ảnh hưởng nhiệt.</p>",
       "<p>A 0.15 mm punch is very fragile and still leaves burrs; laser and grinding work one hole at a time.</p>"
       "<p>Chày 0,15 mm rất mảnh, dễ gãy và vẫn để bavia; laser và đá mài làm từng lỗ một. Gợi ý: cần tạo mọi lỗ bằng một <em>hình</em>, không bằng một dụng cụ.</p>"))

A('<h3>II. Key terms / Thuật ngữ chính</h3>')
A(glossary())

A('<h3>III. Principle / Nguyên lý</h3>')
A('<p><strong>🔑 The mask protects, the etchant eats what is open.</strong><br><strong>Mặt nạ che chỗ giữ, dung dịch ăn chỗ để hở.</strong></p>')
A(bi_list([
    ("Metal is <strong>dissolved by a chemical reaction</strong>. There is no cutting force, no heat source and no external current.",
     "Kim loại bị <strong>hoà tan bằng phản ứng hoá học</strong>. Không có lực cắt, không có nguồn nhiệt, không có dòng điện từ ngoài."),
    ("Areas to keep are covered by a <strong>mask</strong> that resists the etchant; open areas are etched away.",
     "Chỗ cần giữ được phủ <strong>mặt nạ</strong> chịu được dung dịch; chỗ để hở bị ăn đi."),
]))
A('<h4>1. CHM and PCM / CHM và PCM</h4>')
A(bi_list([
    ("<strong>CHM (chemical milling):</strong> thicker parts; a rubber or plastic <strong>maskant</strong> is <strong>scribed</strong> along a template and peeled off by hand. Used to cut weight over large areas.",
     "<strong>CHM (phay hoá học):</strong> phôi dày hơn; <strong>lớp che</strong> cao su hoặc nhựa được <strong>vạch</strong> theo dưỡng rồi bóc tay. Dùng để giảm khối lượng trên mảng rộng."),
    ("<strong>PCM:</strong> thin sheets; the mask is a <strong>photoresist</strong> patterned by light through a <strong>phototool</strong>. Used for small, numerous, very complex parts.",
     "<strong>PCM:</strong> tấm mỏng; mặt nạ là <strong>lớp cản quang</strong> tạo hình bằng ánh sáng qua <strong>phim</strong>. Dùng cho chi tiết nhỏ, số lượng nhiều, hình rất phức tạp."),
]))
A('<h4>2. PCM process / Quy trình PCM</h4>')
A('<p class="tl-meo">🧠 <b>Coat – Expose – Develop – Etch – Strip · Phủ – Chiếu – Hiện – Ăn – Tẩy</b></p>')
A(bi_list([
    ("<strong>Expose:</strong> after cleaning and coating, UV light through the film changes the exposed resist.",
     "<strong>Chiếu:</strong> sau khi làm sạch và phủ, tia UV qua phim làm đổi tính chất phần cản quang bị chiếu."),
    ("<strong>Develop:</strong> wash the resist off where metal must go; the rest is the mask.",
     "<strong>Hiện hình:</strong> rửa bỏ cản quang ở vùng cần ăn; phần còn lại là mặt nạ."),
    ("<strong>Etch, then strip:</strong> spray etchant on both sides at once; remove the resist, rinse, dry.",
     "<strong>Ăn rồi tẩy:</strong> phun dung dịch đồng thời hai mặt; bỏ cản quang, rửa, sấy."),
]))
A('<!--FIG1-->')
A(video("Principle", "Nguyên lý", "A691Jqi14fI",
         "Chemical Etching Process: A Step-by-Step Guide", "Quy trình ăn mòn hoá học từng bước",
         "Precision Micro",
         "the seven steps in order: clean, laminate the photoresist, print with UV through the phototool, develop, etch, strip.",
         "bảy bước theo thứ tự: làm sạch, cán lớp cản quang, chiếu UV qua phim, hiện hình, ăn mòn, tẩy."))
A(quiz("q2",
       "What is the main difference between CHM/PCM and ECM (Lesson 4)?",
       "Điểm khác chính giữa CHM/PCM và ECM (Bài 4) là gì?",
       [("CHM/PCM uses a higher voltage than ECM", "CHM/PCM dùng điện áp cao hơn ECM"),
        ("ECM needs no liquid at all", "ECM không cần dung dịch"),
        ("CHM/PCM works only on non-metals", "CHM/PCM chỉ dùng cho phi kim"),
        ("CHM/PCM uses no forced current and no tool", "CHM/PCM không dùng dòng cưỡng bức, không dụng cụ")],
       3,
       "<p><strong>Right.</strong> ECM drives current between a tool (cathode) and the part (anode), so the tool sets the shape. CHM/PCM only dips or sprays; the mask sets the shape.</p>"
       "<p>ECM ép dòng điện giữa dụng cụ (catốt) và phôi (anốt), hình theo dụng cụ. CHM/PCM chỉ nhúng hoặc phun, hình do mặt nạ quyết định.</p>",
       "<p>Both use a liquid and both remove metal. Ask: is there an external power supply and a shaped tool?</p>"
       "<p>Cả hai đều dùng dung dịch và đều ăn kim loại. Gợi ý: có <em>nguồn điện ngoài</em> và <em>dụng cụ tạo hình</em> không?</p>"))

A('<h3>IV. Material removal and undercut / Cơ chế bóc vật liệu và ăn lẹm</h3>')
A(bi_list([
    ("The etchant dissolves the open metal atom by atom: no chips, no burrs.",
     "Dung dịch hoà tan kim loại để hở theo từng nguyên tử: không phoi, không bavia."),
    ("The <strong>etch rate</strong> depends on etchant type and concentration, temperature and how strongly the etchant is sprayed.",
     "<strong>Tốc độ ăn mòn</strong> phụ thuộc loại và nồng độ dung dịch, nhiệt độ và mức phun mạnh hay yếu."),
]))
A('<p><strong>🔑 It etches down — and sideways, under the mask edge.</strong><br><strong>Ăn xuống thì cũng ăn ngang, dưới mép mặt nạ.</strong></p>')
A('<!--FIG2-->')
A(bi_list([
    ("The etchant attacks in every direction (<strong>isotropic</strong>), so it creeps under the mask edge. This sideways etch is the <strong>undercut</strong> $u$.",
     "Dung dịch ăn mọi hướng (<strong>đẳng hướng</strong>) nên chui vào dưới mép mặt nạ. Phần ăn ngang này là <strong>lẹm</strong> $u$."),
    ("With etch depth $d$, the <strong>etch factor</strong> is $F = d/u$. Fully isotropic etching gives $u \\approx d$, so $F \\approx 1$. Spray etching usually gives a larger $F$, because it etches down faster than sideways.",
     "Với độ sâu ăn $d$, <strong>hệ số ăn mòn</strong> $F = d/u$. Ăn đẳng hướng hoàn toàn thì $u \\approx d$, tức $F \\approx 1$. Phun có áp thường cho $F$ lớn hơn vì ăn xuống nhanh hơn ăn ngang."),
    ("Results: curved walls, a knife edge, smallest hole about the sheet thickness. Remedies: <strong>compensate on the film</strong> (smaller openings) and etch from both sides.",
     "Hệ quả: vách cong, cạnh sắc như lưỡi dao, lỗ nhỏ nhất cỡ chiều dày tấm. Cách xử lý: <strong>bù trên phim</strong> (thu nhỏ cửa sổ) và ăn hai mặt."),
]))
A(r'''<div class="tl-fx">
<p class="tl-fx-name">Hole size after one-sided isotropic etching / Cỡ lỗ mặt trên khi ăn một mặt, đẳng hướng</p>
<p>$$D_{top}\approx w+2u,\qquad u\approx d$$</p>
<ul class="tl-fx-def">
<li><span class="tl-sym">$w$</span><span>mask window · bề rộng cửa sổ mặt nạ (mm)</span></li>
<li><span class="tl-sym">$d$</span><span>etch depth · độ sâu ăn (mm)</span></li>
<li><span class="tl-sym">$u$</span><span>undercut per side · lẹm mỗi bên (mm)</span></li>
</ul>
</div>
<details class="tl-details tl-more">
<summary>🧮 Worked example / Ví dụ: window 0.3 mm, sheet 0.2 mm</summary>
<p>One-sided, isotropic: $u \approx d = 0{,}2$ mm.</p>
<p>$D_{top} \approx 0{,}3 + 2\cdot 0{,}2 = 0{,}7$ mm.</p>
<p>The top of the hole is more than twice the window. Etching from both sides (0.1 mm each) cuts the undercut to about 0.1 mm per side.</p>
<p>Mặt trên lỗ rộng hơn gấp đôi cửa sổ. Ăn hai mặt (mỗi mặt 0,1 mm) thì lẹm còn cỡ 0,1 mm mỗi bên.</p>
</details>''')
A('''<div class="tl-trap">
<h4>Trap / Bẫy: “etching only goes straight down”</h4>''')
A(bi("Wrong. The etchant also works sideways. Always compensate on the film, and etch from both sides when possible.",
     "Sai. Dung dịch ăn cả ngang. Luôn bù trên phim, và nên ăn hai mặt khi có thể."))
A('</div>')
A(quiz("q3",
       "A 0.2 mm sheet is etched through from <strong>one side</strong>, isotropically. About how large is the undercut on each side, just under the mask?",
       "Ăn xuyên tấm dày 0,2 mm từ <strong>một phía</strong>, đẳng hướng. Lẹm mỗi bên ngay dưới mặt nạ xấp xỉ bao nhiêu?",
       [("0.02 mm", "0,02 mm"), ("0.1 mm", "0,1 mm"), ("0.2 mm", "0,2 mm"), ("0.6 mm", "0,6 mm")],
       2,
       "<p><strong>Right.</strong> Isotropic: $u \\approx d = 0.2$ mm. / Đẳng hướng: $u \\approx d = 0{,}2$ mm.</p>",
       "<p>0.1 mm is true only when etching from both sides, half the thickness each.</p>"
       "<p>0,1 mm chỉ đúng khi ăn hai mặt, mỗi mặt nửa chiều dày. Gợi ý: với ăn đẳng hướng, $F = d/u$ bằng bao nhiêu?</p>"))

A('<h3>V. Equipment and parameters / Thiết bị và thông số</h3>')
A('<details class="tl-details tl-more">\n<summary>🏭 Equipment / Thiết bị</summary>')
A(bi_list([
    ("<strong>PCM line:</strong> cleaning tank → resist coater or laminator → UV exposure unit → developer → conveyor spray etcher → stripper → rinse and dryer.",
     "<strong>Dây chuyền PCM:</strong> bể làm sạch → máy phủ hoặc cán lớp cản quang → máy chiếu UV → máy hiện hình → máy phun ăn mòn có băng tải → máy tẩy → rửa, sấy."),
    ("<strong>CHM:</strong> dip or spray tank for the maskant, scribing templates, a large etch tank with temperature control.",
     "<strong>CHM:</strong> bể nhúng hoặc phun lớp che, dưỡng để vạch, bể ăn mòn lớn có điều khiển nhiệt độ."),
    ("Both need fume extraction and a <strong>waste treatment</strong> unit.",
     "Cả hai cần hút khí độc và hệ thống <strong>xử lý chất thải</strong>."),
]))
A('</details>')
A('''<div class="tl-scroll"><table class="tl-table tl-table--bi">
<thead><tr><th lang="en">Increase… / Tăng…</th><th lang="vi">Tốc độ ăn mòn</th><th>Ghi chú</th></tr></thead>
<tbody>
<tr><td lang="en">etchant concentration · nồng độ</td><td lang="vi">tăng (tới một giới hạn)</td><td>dung dịch cũ, nhiều kim loại hoà tan thì chậm lại</td></tr>
<tr><td lang="en">temperature · nhiệt độ</td><td lang="vi">tăng</td><td>quá nóng thì mặt nạ dễ hỏng</td></tr>
<tr><td lang="en">spray pressure · áp lực phun</td><td lang="vi">tăng</td><td>hệ số ăn mòn $F$ lớn hơn</td></tr>
<tr><td lang="en">etching time · thời gian ăn</td><td lang="vi">—</td><td>sâu hơn, nhưng lẹm cũng lớn hơn</td></tr>
</tbody></table></div>
<details class="tl-details tl-more">
<summary>📊 Typical values / Số liệu điển hình (reference values / giá trị tham khảo)</summary>
<table class="tl-table">
<thead><tr><th>Quantity / Đại lượng</th><th>Range / Khoảng</th></tr></thead>
<tbody>
<tr><td>PCM sheet thickness · chiều dày tấm PCM</td><td>tens of µm to about 1–2 mm · vài chục µm đến khoảng 1–2 mm</td></tr>
<tr><td>Etch rate · tốc độ ăn</td><td>about tens of µm/min · cỡ hàng chục µm/phút</td></tr>
<tr><td>Tolerance · dung sai</td><td>often about ±10% of sheet thickness · thường cỡ ±10% chiều dày tấm</td></tr>
<tr><td>Smallest hole · lỗ nhỏ nhất</td><td>about the sheet thickness (one-sided) · cỡ chiều dày tấm (một phía)</td></tr>
<tr><td>CHM depth · độ sâu CHM</td><td>a few mm · vài milimét</td></tr>
</tbody></table>
<p>Check the exact figures with the textbook or the supplier. / Đối chiếu số liệu cụ thể với giáo trình hoặc nhà cung cấp.</p>
</details>''')

A('<h3>VI. Materials and surface / Vật liệu và bề mặt</h3>')
A(r'''<details class="tl-details tl-more">
<summary>🧪 Etchants by material / Dung dịch theo vật liệu</summary>
<div class="tl-scroll"><table class="tl-table tl-table--bi">
<thead><tr><th lang="en">Material / Vật liệu</th><th lang="vi">Common etchant / Dung dịch thường dùng</th></tr></thead>
<tbody>
<tr><td lang="en">steel, stainless steel, copper · thép, inox, đồng</td><td lang="vi">ferric chloride $\mathrm{FeCl_3}$; copper also cupric chloride · đồng còn dùng đồng(II) clorua</td></tr>
<tr><td lang="en">aluminium · nhôm</td><td lang="vi">alkaline solution or $\mathrm{FeCl_3}$ · dung dịch kiềm hoặc $\mathrm{FeCl_3}$</td></tr>
<tr><td lang="en">titanium · titan</td><td lang="vi">acid mixture with HF and $\mathrm{HNO_3}$ · hỗn hợp axit có HF và $\mathrm{HNO_3}$</td></tr>
</tbody></table></div>
</details>''')
A(bi_list([
    ("<strong>Surface layer:</strong> no recast layer as in EDM or laser, no heat-affected zone, no mechanical stress. Titanium is the exception to watch: it can absorb hydrogen and become brittle (<strong>hydrogen embrittlement</strong>).",
     "<strong>Lớp bề mặt:</strong> không có lớp tái đúc như EDM hay laser, không vùng ảnh hưởng nhiệt, không ứng suất cơ. Riêng titan phải chú ý: có thể hấp thụ hidro mà giòn đi (<strong>giòn hidro</strong>)."),
    ("Hardness does not matter; the chemistry of the metal does.",
     "Độ cứng không quan trọng; tính chất hoá học của kim loại mới quyết định."),
]))

A('<h3>VII. Pros, cons and applications / Ưu, nhược và ứng dụng</h3>')
A('''<div class="tl-scroll"><table class="tl-table tl-table--bi">
<thead><tr><th lang="en">Advantages / Ưu điểm</th><th lang="vi">Limitations / Nhược điểm</th></tr></thead>
<tbody>
<tr><td lang="en">no burrs, no stress, no HAZ · không bavia, không ứng suất, không HAZ</td><td lang="vi">undercut · ăn lẹm</td></tr>
<tr><td lang="en">all features on a sheet etched at once · mọi chi tiết trên tấm ăn cùng lúc</td><td lang="vi">no deep, narrow holes · không làm được lỗ sâu hẹp</td></tr>
<tr><td lang="en">cheap film, quick design change · phim rẻ, đổi thiết kế nhanh</td><td lang="vi">thin sheets only (PCM) · chỉ hợp tấm mỏng (PCM)</td></tr>
<tr><td lang="en">complexity costs nothing extra · hình phức tạp không làm tăng giá</td><td lang="vi">toxic chemicals and waste · hoá chất độc, chất thải</td></tr>
</tbody></table></div>''')
A(bi_list([
    ("<strong>PCM applications:</strong> filter meshes, <strong>lead frames</strong>, flat springs, shims, thin heat-sink plates, encoder discs.",
     "<strong>Ứng dụng PCM:</strong> lưới lọc, <strong>khung chân vi mạch</strong>, lò xo lá, lá đệm, tấm tản nhiệt mỏng, đĩa mã hoá."),
    ("<strong>CHM applications:</strong> weight-reduction pockets on aircraft skin panels and fuselage parts.",
     "<strong>Ứng dụng CHM:</strong> hốc giảm khối lượng trên tấm vỏ và chi tiết thân máy bay."),
]))
A('''<div class="tl-trap">
<h4>Trap / Bẫy: “CHM/PCM is just ECM without electricity”</h4>''')
A(bi("Wrong in nature. ECM forces current and copies a tool, so it is fast. CHM/PCM is passive: the <strong>mask</strong> sets the shape; etching is slower.",
     "Sai về bản chất. ECM ép dòng điện, sao hình dụng cụ nên nhanh. CHM/PCM thụ động: <strong>mặt nạ</strong> quyết định hình, ăn chậm hơn."))
A('</div>')
A('''<details class="tl-details tl-more">
<summary>⚠️ Safety / An toàn</summary>''')
A(bi_list([
    ("Etchants burn skin and eyes; HF is extremely dangerous even in small splashes. Wear chemical gloves, goggles or a face shield and an apron.",
     "Dung dịch ăn mòn bỏng da, mắt; HF cực kỳ nguy hiểm dù chỉ bắn ít. Mang găng chịu hoá chất, kính hoặc mặt nạ che mặt và tạp dề."),
    ("Work with fume extraction; never mix acids and other chemicals at random.",
     "Làm việc có hút khí độc; không tự ý trộn axit với hoá chất khác."),
    ("Spent etchant and rinse water must be treated and <strong>neutralised</strong> before discharge, never poured down the drain.",
     "Dung dịch đã dùng và nước rửa phải được xử lý, <strong>trung hoà</strong> trước khi xả, không đổ thẳng xuống cống."),
]))
A('</details>')
A(video("In the shop", "Gia công thực tế", "2HR7qtbXM_4",
         "Chemical Etching Process Video", "Video quy trình ăn mòn hoá học tại xưởng",
         "Precision Micro",
         "the sheet sandwiched between front and rear phototools, then sprayed with etchant from both sides — the burr-free edges come from etching, not cutting.",
         "tấm kẹp giữa phim mặt trước và mặt sau, rồi được phun dung dịch từ hai phía — mép không bavia vì được ăn mòn, không phải cắt."))
A('<h4>Choosing CHM/PCM / Chọn CHM/PCM</h4>')
A('''<div class="tl-box tl-note">
<p class="tl-label">🧭 When to choose / Khi nào chọn (nối sang Bài 11)</p>''')
A(bi_list([
    ("Choose <strong>PCM</strong> for thin sheets, many identical parts, complex shapes, and when no burrs and no stress are required.",
     "Chọn <strong>PCM</strong> khi tấm mỏng, nhiều chi tiết giống nhau, hình phức tạp, cần không bavia và không ứng suất."),
    ("Choose <strong>CHM</strong> to remove weight over a large area, a few millimetres deep, with a simple outline.",
     "Chọn <strong>CHM</strong> khi cần giảm khối lượng trên mảng lớn, sâu vài milimét, hình đơn giản."),
    ("Do not choose them for deep narrow holes, very tight tolerances or thick material. Simple shapes: few parts — wire EDM or laser; many parts — stamping is cheaper.",
     "Không chọn khi cần lỗ sâu hẹp, dung sai rất chặt, vật liệu dày. Hình đơn giản: ít chi tiết — cắt dây hoặc laser; nhiều chi tiết — dập rẻ hơn."),
]))
A('</div>')
A(quiz("q4",
       "Which part is <strong>not</strong> suitable for PCM?",
       "Chi tiết nào <strong>không</strong> hợp với PCM?",
       [("A 0.2 mm steel flat spring", "lò xo lá thép dày 0,2 mm"),
        ("A thin copper lead frame", "khung chân vi mạch bằng đồng mỏng"),
        ("A 40 mm steel block needing a deep, narrow hole", "khối thép dày 40 mm cần lỗ sâu, hẹp"),
        ("A 0.1 mm stainless mesh with many small holes", "lưới inox 0,1 mm có nhiều lỗ nhỏ")],
       2,
       "<p><strong>Right.</strong> Etching also goes sideways, so it cannot dig a deep, narrow hole in a thick block.</p>"
       "<p>Ăn mòn cũng ăn ngang nên không đào được lỗ sâu hẹp trên khối dày.</p>",
       "<p>Thin sheets, many parts and complex shapes are where PCM is strongest. Look for the deep, narrow hole.</p>"
       "<p>Tấm mỏng, nhiều chi tiết, hình phức tạp là vùng mạnh của PCM. Gợi ý: tìm phương án cần lỗ sâu và hẹp.</p>"))
A('''<div class="tl-box tl-note tl-mo-phong" data-mo-phong="gcpt-an-mon-an-lem">
<p class="tl-label">🧪 Try it / Tự chỉnh: undercut, one side vs both sides</p>
<p><strong>Watch / Nhìn vào:</strong> etch until the sheet just breaks through and read the top hole size; switch to both sides, then try etch factor 2 and 3. · Kéo thời gian ăn tới lúc vừa thủng, đọc lỗ mặt trên; đổi sang Hai mặt, rồi thử hệ số ăn mòn 2, 3.</p>
<p><small>Mô phỏng chưa hiện thì tải lại trang.</small></p>
</div>''')

A('<h3>VIII. Say it back / Trả bài</h3>')
A(r'''<div class="tl-box tl-box--think tl-check">
<p class="tl-label">🎤 Answer aloud, then open / Nói thành lời rồi mới mở</p>
<details class="tl-details"><summary>The five PCM steps, in order? · Năm bước PCM theo thứ tự?</summary>
<p>Coat – Expose – Develop – Etch – Strip.</p>
<p>Phủ cản quang → chiếu UV qua phim → hiện hình → ăn mòn → tẩy cản quang.</p></details>
<details class="tl-details"><summary>What is undercut, and how big is it for isotropic etching? · Ăn lẹm là gì, lớn cỡ nào khi ăn đẳng hướng?</summary>
<p>Sideways etching under the mask edge; $u \approx d$, $F = d/u \approx 1$. / Ăn ngang dưới mép mặt nạ; $u \approx d$, $F \approx 1$.</p></details>
<details class="tl-details"><summary>0.1 mm stainless sheet, many Ø 0.15 mm holes, many sheets: which process? · Tấm inox 0,1 mm, nhiều lỗ Ø 0,15 mm, nhiều tấm: chọn gì?</summary>
<p>PCM: thin sheet, all holes at once, no burrs, no heat. / PCM: tấm mỏng, mọi lỗ cùng lúc, không bavia, không nhiệt.</p></details>
</div>
<div class="tl-box tl-box--rule tl-keep">
<p class="tl-label">Take away / Mang về</p>
<ul>
<li>The mask protects; the etchant eats what is open.<br><em>Mặt nạ che chỗ giữ; dung dịch ăn chỗ để hở.</em></li>
<li>PCM: coat – expose – develop – etch – strip.<br><em>PCM: phủ – chiếu – hiện – ăn – tẩy.</em></li>
<li>Undercut $u \approx d$: compensate on the film, etch both sides.<br><em>Ăn lẹm $u \approx d$: bù trên phim, ăn hai mặt.</em></li>
<li>No burrs, no heat; thin sheets; toxic chemicals.<br><em>Không bavia, không nhiệt; tấm mỏng; hoá chất độc.</em></li>
</ul>
</div>''')

theory = "\n".join(H)
for tag, f in (("<!--FIG1-->", fig1), ("<!--FIG2-->", fig2)):
    assert theory.count(tag) == 1, tag
    theory = theory.replace(tag, f())
(HERE / "theory.html").write_text(theory, encoding="utf8")

# ---------------------------------------------------------------- đề kiểm tra 20 câu
TOPIC = "GCPT-EN Bài 9: Gia công hoá học và quang hoá (CHM, PCM)"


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
    Q("In CHM and PCM, how is metal removed?",
      "Trong CHM và PCM, kim loại được bóc đi bằng cách nào?",
      [("Dissolved by a chemical etchant", "hoà tan bằng dung dịch"),
       ("Melted by electric sparks", "nóng chảy do tia lửa điện"),
       ("Chipped by abrasive grains", "bong mảnh do hạt mài"),
       ("Vaporised by a laser beam", "bay hơi do chùm laser")], 0,
      "The etchant reacts with the open metal and dissolves it; there is no cutting force, heat source or current.",
      "Dung dịch phản ứng với kim loại để hở và hoà tan nó; không có lực cắt, nguồn nhiệt hay dòng điện."),
    Q("What is the job of the mask (maskant or photoresist)?",
      "Mặt nạ (lớp che hoặc lớp cản quang) có nhiệm vụ gì?",
      [("To speed up the etching", "làm ăn mòn nhanh hơn"),
       ("To protect areas that must stay", "che chỗ cần giữ lại"),
       ("To carry current to the part", "dẫn dòng điện tới phôi"),
       ("To cool down the etchant", "làm nguội dung dịch")], 1,
      "The mask resists the etchant, so only the open areas are etched.",
      "Mặt nạ chịu được dung dịch nên chỉ chỗ để hở bị ăn."),
    Q("Which is the correct order of the PCM steps?",
      "Thứ tự đúng các bước PCM là gì?",
      [("Coat – develop – expose – etch – strip", "phủ – hiện – chiếu – ăn – tẩy"),
       ("Expose – coat – etch – develop – strip", "chiếu – phủ – ăn – hiện – tẩy"),
       ("Coat – expose – develop – etch – strip", "phủ – chiếu – hiện – ăn – tẩy"),
       ("Coat – expose – etch – develop – strip", "phủ – chiếu – ăn – hiện – tẩy")], 2,
      "The resist must be exposed before it can be developed, and developed before the metal is etched.",
      "Cản quang phải được chiếu rồi mới hiện hình, hiện hình xong mới ăn kim loại."),
    Q("In PCM, how is the part outline transferred to the resist?",
      "Trong PCM, hình chi tiết được chuyển lên lớp cản quang bằng cách nào?",
      [("By hand scribing with a knife", "vạch tay bằng dao"),
       ("By a small CNC milling cutter", "bằng dao phay CNC nhỏ"),
       ("By a hot stamping die", "bằng khuôn dập nóng"),
       ("By UV light through a film", "tia UV chiếu qua phim")], 3,
      "UV light through the phototool changes the exposed resist; hand scribing is used for CHM maskant.",
      "Tia UV chiếu qua phim làm đổi tính chất phần cản quang bị chiếu; vạch tay dùng cho lớp che của CHM."),
    Q("Which etchant is commonly used for steel, stainless steel and copper?",
      "Dung dịch ăn mòn nào thường dùng cho thép, inox và đồng?",
      [("Ferric chloride (FeCl₃)", "sắt(III) clorua"),
       ("Deionised water only", "chỉ nước khử ion"),
       ("Light machine oil", "dầu máy loại nhẹ"),
       ("Liquid nitrogen bath", "bể nitơ lỏng")], 0,
      "FeCl₃ solution is the common etchant for these metals.",
      "Dung dịch FeCl₃ là chất ăn mòn thông dụng cho các kim loại này."),
    Q("How does CHM (chemical milling) mainly differ from PCM?",
      "CHM (phay hoá học) khác PCM chủ yếu ở điểm nào?",
      [("CHM needs an external electric current", "CHM cần dòng điện từ ngoài"),
       ("Thicker parts, hand-scribed maskant", "phôi dày hơn, lớp che vạch tay"),
       ("CHM uses only UV light, with no mask", "CHM chỉ dùng tia UV, không mặt nạ"),
       ("CHM can etch only plastic parts", "CHM chỉ ăn được chi tiết nhựa")], 1,
      "CHM works on thicker parts; a rubber or plastic maskant is scribed along a template and peeled off.",
      "CHM làm phôi dày hơn; lớp che cao su hoặc nhựa được vạch theo dưỡng rồi bóc ra."),
    Q("What is undercut in chemical machining?",
      "Ăn lẹm trong gia công hoá học là gì?",
      [("Etching that stops too early", "ăn mòn dừng quá sớm"),
       ("A burr left on the hole edge", "bavia còn ở mép lỗ"),
       ("Sideways etching under the mask", "ăn ngang dưới mép mặt nạ"),
       ("Damage to the film by UV", "phim bị UV làm hỏng")], 2,
      "The etchant works in all directions, so it also eats under the mask edge.",
      "Dung dịch ăn mọi hướng nên ăn cả dưới mép mặt nạ."),
    Q("With etch depth d and undercut u, the etch factor F is…",
      "Với độ sâu ăn d và lẹm ngang u, hệ số ăn mòn F bằng…",
      [("F = u / d", "F = u / d"),
       ("F = d − u", "F = d − u"),
       ("F = d × u", "F = d × u"),
       ("F = d / u", "F = d / u")], 3,
      "The etch factor compares downward etching with sideways etching: F = d/u.",
      "Hệ số ăn mòn so ăn xuống với ăn ngang: F = d/u."),
    Q("A 0.3 mm sheet is etched through from one side, isotropically. The undercut on each side is about…",
      "Tấm dày 0,3 mm ăn xuyên từ một phía, đẳng hướng. Lẹm mỗi bên xấp xỉ…",
      [("0.3 mm", "0,3 mm"),
       ("0.15 mm", "0,15 mm"),
       ("0.03 mm", "0,03 mm"),
       ("0.6 mm", "0,6 mm")], 0,
      "Isotropic etching: u ≈ d = 0.3 mm.",
      "Ăn đẳng hướng: u ≈ d = 0,3 mm.", "trung-binh"),
    Q("Mask window w = 0.3 mm, sheet 0.2 mm, etched through from one side, isotropic. The hole at the top surface is about…",
      "Cửa sổ mặt nạ w = 0,3 mm, tấm dày 0,2 mm, ăn xuyên một phía, đẳng hướng. Lỗ ở mặt trên rộng khoảng…",
      [("0.5 mm", "0,5 mm"),
       ("0.7 mm", "0,7 mm"),
       ("0.3 mm", "0,3 mm"),
       ("1.1 mm", "1,1 mm")], 1,
      "u ≈ d = 0.2 mm per side, so D ≈ 0.3 + 2 × 0.2 = 0.7 mm.",
      "u ≈ d = 0,2 mm mỗi bên nên D ≈ 0,3 + 2 × 0,2 = 0,7 mm.", "trung-binh"),
    Q("A 0.2 mm sheet is etched through from both sides, isotropically. The undercut on each side is about…",
      "Tấm dày 0,2 mm ăn xuyên từ hai mặt, đẳng hướng. Lẹm mỗi bên xấp xỉ…",
      [("0.4 mm", "0,4 mm"),
       ("0.2 mm", "0,2 mm"),
       ("0.1 mm", "0,1 mm"),
       ("0.05 mm", "0,05 mm")], 2,
      "Each side etches only half the thickness, 0.1 mm, so u ≈ 0.1 mm.",
      "Mỗi mặt chỉ ăn nửa chiều dày, 0,1 mm, nên u ≈ 0,1 mm.", "trung-binh"),
    Q("When the film for a hole is designed, how is undercut usually compensated?",
      "Khi thiết kế phim cho một lỗ, ăn lẹm thường được bù bằng cách nào?",
      [("Use a much thicker sheet of metal", "dùng tấm kim loại dày hơn nhiều"),
       ("Etch for a longer time than usual", "ăn mòn lâu hơn bình thường"),
       ("Remove the mask earlier than planned", "bóc mặt nạ sớm hơn dự kiến"),
       ("Make the hole window on the film smaller", "thu nhỏ cửa sổ lỗ trên phim")], 3,
      "Smaller openings on the film allow for the sideways etch; longer etching makes undercut larger.",
      "Thu nhỏ cửa sổ trên phim để trừ phần ăn ngang; ăn lâu hơn chỉ làm lẹm lớn hơn.", "trung-binh"),
    Q("Compared with dip etching, spray etching under pressure usually…",
      "So với nhúng, phun dung dịch có áp thường…",
      [("gives a larger etch factor", "cho hệ số ăn mòn lớn hơn"),
       ("removes the need for a mask", "không cần mặt nạ nữa"),
       ("leaves burrs on the edges", "để lại bavia ở mép lỗ"),
       ("creates a recast layer", "tạo lớp tái đúc trên mặt")], 0,
      "Spraying etches downward faster than sideways, so F = d/u becomes larger.",
      "Phun làm ăn xuống nhanh hơn ăn ngang nên F = d/u lớn hơn.", "trung-binh"),
    Q("Which change does NOT increase the etch rate?",
      "Thay đổi nào KHÔNG làm tăng tốc độ ăn mòn?",
      [("Raising the etchant temperature", "tăng nhiệt độ dung dịch"),
       ("Using a thicker photoresist", "dùng lớp cản quang dày hơn"),
       ("Raising the spray pressure", "tăng áp lực phun"),
       ("Using fresh, stronger etchant", "dùng dung dịch mới, đặc hơn")], 1,
      "The resist only protects covered areas; it does not change how fast open metal dissolves.",
      "Lớp cản quang chỉ che chỗ được phủ; không làm đổi tốc độ hoà tan ở chỗ để hở."),
    Q("Which part is best suited to PCM?",
      "Chi tiết nào hợp nhất với PCM?",
      [("A cast-iron gearbox housing", "vỏ hộp số bằng gang đúc"),
       ("A 40 mm block with a deep hole", "khối dày 40 mm có lỗ sâu"),
       ("A thin mesh with many small holes", "lưới mỏng có nhiều lỗ nhỏ"),
       ("A long shaft with keyways", "trục dài có rãnh then")], 2,
      "PCM is strongest for thin sheets with many small, complex features.",
      "PCM mạnh nhất với tấm mỏng có nhiều chi tiết nhỏ, phức tạp."),
    Q("Why do PCM parts have no burrs and no heat-affected zone?",
      "Vì sao chi tiết PCM không có bavia và không có vùng ảnh hưởng nhiệt?",
      [("The sheet is cooled with oil", "tấm được làm mát bằng dầu"),
       ("The tool is made of diamond", "dụng cụ làm bằng kim cương"),
       ("The parts are polished afterwards", "chi tiết được đánh bóng sau đó"),
       ("No cutting force, no heat source", "không lực cắt, không nguồn nhiệt")], 3,
      "Metal is dissolved chemically, so nothing pushes or heats the edge.",
      "Kim loại bị hoà tan bằng hoá học nên không có gì ép hay nung mép chi tiết."),
    Q("What are the main limitations of CHM/PCM?",
      "Hạn chế chính của CHM/PCM là gì?",
      [("Undercut and toxic chemical waste", "ăn lẹm và chất thải hoá chất độc"),
       ("Burrs and a heat-affected zone", "bavia và vùng ảnh hưởng nhiệt"),
       ("A recast layer and tool wear", "lớp tái đúc và mòn dụng cụ"),
       ("Cost rising with every extra hole", "giá tăng theo mỗi lỗ thêm")], 0,
      "There are no burrs, HAZ, recast layer or tool; all features are etched at once.",
      "Không có bavia, HAZ, lớp tái đúc hay dụng cụ; mọi chi tiết được ăn cùng lúc."),
    Q("A typical application of CHM (chemical milling) is…",
      "Ứng dụng điển hình của CHM (phay hoá học) là…",
      [("deep cavities in injection moulds", "hốc sâu của khuôn ép nhựa"),
       ("weight-reduction pockets on aircraft skins", "hốc giảm khối lượng vỏ máy bay"),
       ("cutting threads on long bolts", "cắt ren trên bu lông dài"),
       ("Ø 0.1 mm deep holes in steel blocks", "lỗ sâu Ø 0,1 mm trên khối thép")], 1,
      "CHM removes metal over large areas a few millimetres deep to reduce weight.",
      "CHM ăn bớt kim loại trên mảng rộng, sâu vài milimét để giảm khối lượng.", "trung-binh"),
    Q("When titanium is etched in an acid mixture with HF, what must be controlled?",
      "Khi ăn mòn titan bằng hỗn hợp axit có HF, cần kiểm soát điều gì?",
      [("A thick recast layer", "lớp tái đúc dày"),
       ("Breakage of the wire electrode", "đứt dây điện cực"),
       ("Hydrogen embrittlement", "giòn hidro"),
       ("Magnetisation of the part", "phôi bị nhiễm từ")], 2,
      "Titanium can absorb hydrogen during etching and become brittle.",
      "Titan có thể hấp thụ hidro khi ăn mòn mà trở nên giòn.", "trung-binh"),
    Q("What must be done with spent etchant before it leaves the workshop?",
      "Dung dịch ăn mòn đã dùng phải được xử lý thế nào trước khi ra khỏi xưởng?",
      [("Pour it into the floor drain", "đổ xuống cống sàn"),
       ("Dilute it with tap water only", "chỉ pha loãng bằng nước máy"),
       ("Keep it in open tanks", "để trong bể hở"),
       ("Treat and neutralise it", "xử lý và trung hoà")], 3,
      "Etchants are toxic and corrosive; they must be treated and neutralised before discharge.",
      "Dung dịch ăn mòn độc và ăn da; phải xử lý, trung hoà trước khi xả."),
]
# Đặt đáp án đúng theo thứ tự không tuần hoàn (chỉ hoán đổi phương án trong câu), vẫn 5-5-5-5.
ORDER = [2, 0, 3, 1, 1, 3, 0, 2, 3, 2, 0, 1, 2, 3, 1, 0, 3, 0, 2, 1]
for q, k in zip(QS, ORDER):
    a = q["answer"]
    q["options"][a], q["options"][k] = q["options"][k], q["options"][a]
    q["answer"] = k
assert len(QS) == 20
cnt = [sum(q["answer"] == i for q in QS) for i in range(4)]
assert cnt == [5, 5, 5, 5], cnt

exam = {
    "title": "Kiểm tra: Chemical and Photochemical Machining (CHM, PCM) — 20 câu song ngữ",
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
               "lesson_title": "Bài 9. Chemical and Photochemical Machining (CHM, PCM) — Gia công hoá học và quang hoá"},
    "theory_title": "Chemical and Photochemical Machining · Gia công hoá học và quang hoá",
    "theory_subtitle": "Key terms · Mask and etch · PCM steps · Undercut · Parameters · Pros & cons · 20-question test",
    "theory_html": theory,
    "worked_examples": [],
    "exam": exam,
    "raster_images": [],
}
(HERE / "bundle.json").write_text(json.dumps(bundle, ensure_ascii=False, indent=1), encoding="utf8")
print("đã ghi theory.html", len(theory), "ký tự; bundle.json", len(QS), "câu, đáp án a–d:", cnt)
