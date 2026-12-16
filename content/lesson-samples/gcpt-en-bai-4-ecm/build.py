#!/usr/bin/env python3
"""GCPT-EN – Bài 4. Electrochemical Machining (ECM) — bài song ngữ Anh–Việt + đề kiểm tra 20 câu.

Dùng: python3 build.py  → theory.html + bundle.json
Song ngữ theo khuôn `.tl-bi` (EN | VI). Số liệu thống nhất với bài tiếng Việt gcpt-bai-4-ecm (khoảng + "tham khảo").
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
_AUDIO_MAN = HERE.parents[2] / "public/assets/gcpt-en/bai-4/audio.json"
AUDIO = json.loads(_AUDIO_MAN.read_text(encoding="utf-8")) if _AUDIO_MAN.exists() else {}


def speak(word):
    f = AUDIO.get(word)
    audio = f' data-tl-audio="/assets/gcpt-en/bai-4/audio/{f}"' if f else ""
    return f'<button type="button" class="tl-speak" data-tl-speak="{word}"{audio} aria-label="Nghe">🔊</button>'


def quiz(name, q_en, q_vi, opts, ok, fb_ok, fb_no):
    """opts: [(en, vi)], ok: chỉ số đáp án đúng."""
    o = [f'<div class="tl-box tl-box--think tl-check">', '<p class="tl-label">Check / Tự kiểm tra</p>',
         f'<p><strong>{q_en}</strong><br><em>{q_vi}</em></p>', '<div class="tl-quiz">']
    for i, (en, vi) in enumerate(opts):
        k = "abcd"[i]
        cls = "tl-ok" if i == ok else "tl-no"
        o.append(f'<input type="radio" name="tlgen4-{name}" id="tlgen4-{name}{k}">'
                 f'<label for="tlgen4-{name}{k}" class="tl-opt {cls}">{"ABCD"[i]}. {en} <em>({vi})</em></label>')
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


BL = "#2563eb"


def fig1():
    o = []
    # nguồn một chiều
    o.append(f'<rect x="10" y="58" width="100" height="56" {PLATE}/>')
    o.append(T(22, 80, "DC supply", w="700"))
    o.append(T(22, 96, "Nguồn 1 chiều", it=True))
    o.append(T(22, 110, "5–30 V", size=11.5))
    # dây âm tới dụng cụ, dây dương tới phôi
    o.append(f'<line x1="110" y1="70" x2="200" y2="70" stroke="currentColor" stroke-width="1.6"/>')
    o.append(T(114, 64, "−", c=R, w="700", size=15))
    o.append(f'<polyline points="110,104 125,104 125,166 140,166" fill="none" stroke="currentColor" stroke-width="1.6"/>')
    o.append(T(114, 122, "+", c=R, w="700", size=15))
    # dụng cụ (cực âm)
    o.append(f'<rect x="200" y="30" width="80" height="98" {SOLID}/>')
    o.append(ar(240, 4, 240, 26, R))
    o.append(T(250, 18, "Feed · Tiến", c=R, w="700", size=11.5))
    o.append(T(288, 52, "Tool · cathode (−)", w="700"))
    o.append(T(288, 68, "Dụng cụ · cực âm", it=True))
    # bọt khí
    for x in (214, 236, 258):
        o.append(f'<circle cx="{x}" cy="132" r="2.4" fill="none" stroke="currentColor" stroke-width="1"/>')
    # khe hở
    o.append(f'<line x1="300" y1="100" x2="283" y2="131" stroke="currentColor" stroke-width="1"/>')
    o.append(T(288, 96, "Small gap · Khe hở", w="700", size=11.5))
    # phôi (cực dương)
    o.append(f'<rect x="140" y="140" width="200" height="50" {PLATE}/>')
    o.append(T(150, 162, "Workpiece · anode (+)", w="700"))
    o.append(T(150, 179, "Phôi · cực dương", it=True))
    # dòng dung dịch
    o.append(ar(152, 134, 196, 134, BL, 2))
    o.append(ar(284, 134, 330, 134, BL, 2))
    o.append(T(10, 214, "Electrolyte flows fast through the gap (blue)", c=BL, w="700"))
    o.append(T(10, 230, "Dung dịch điện phân chảy nhanh qua khe (xanh)", c=BL, it=True))
    o.append(T(10, 252, "Tool: H₂ bubbles only · Dụng cụ: chỉ sinh bọt H₂"))
    o.append(T(10, 270, "Workpiece: metal dissolves · Phôi: kim loại tan ra"))
    return fig(svg(282, "ECM set-up / Sơ đồ gia công điện hoá", o),
               "Figure 1 / Hình 1. ECM set-up: low-voltage DC; the tool (−) feeds towards the workpiece (+) without "
               "touching it; electrolyte is pumped through the small gap. — Sơ đồ ECM: nguồn một chiều điện áp thấp; "
               "dụng cụ (−) tiến về phía phôi (+) nhưng không chạm; dung dịch điện phân được bơm qua khe hở nhỏ.")


def fig2():
    o = []
    tool = [(60, 20), (300, 20), (300, 70), (220, 70), (220, 100), (140, 100), (140, 70), (60, 70)]
    o.append(poly(tool, SOLID))
    o.append(T(70, 48, "Tool (−) · Dụng cụ", w="700"))
    work = [(40, 84), (126, 84), (126, 114), (234, 114), (234, 84), (320, 84), (320, 170), (40, 170)]
    o.append(poly(work, PLATE))
    o.append('<line x1="126" y1="84" x2="234" y2="84" stroke="currentColor" stroke-width="1.2" stroke-dasharray="5 4"/>')
    o.append(T(60, 150, "Workpiece (+) · Phôi", w="700"))
    for x in (80, 105, 255, 280):
        o.append(f'<line x1="{x}" y1="72" x2="{x}" y2="82" stroke="{R}" stroke-width="1.6"/>')
    for x in (155, 180, 205):
        o.append(f'<line x1="{x}" y1="102" x2="{x}" y2="112" stroke="{R}" stroke-width="1.6"/>')
    o.append(f'<line x1="330" y1="92" x2="322" y2="84" stroke="currentColor" stroke-width="1"/>')
    o.append(T(332, 98, "Gap", w="700", size=11.5))
    o.append(T(332, 112, "Khe hở", it=True, size=11.5))
    o.append(T(10, 196, "Short red lines = current. Narrow gap → high current", c=R, w="700"))
    o.append(T(10, 212, "density → fast dissolution, so the gap evens out.", c=R, w="700"))
    o.append(T(10, 230, "Vạch đỏ = dòng điện. Khe hẹp → mật độ dòng lớn → tan", c=R, it=True))
    o.append(T(10, 246, "nhanh, nên khe tự san đều.", c=R, it=True))
    o.append(T(10, 268, "Dashed line: surface before machining · Nét đứt: mặt phôi ban đầu", size=11.5))
    return fig(svg(280, "Workpiece copies the tool / Phôi sao lại hình dụng cụ", o),
               "Figure 2 / Hình 2. The cavity copies the tool shape plus the gap on every side, so it is larger than "
               "the tool. — Hốc sao lại hình dụng cụ, cộng thêm khe hở ở mọi phía nên rộng hơn dụng cụ.")


# ---------------------------------------------------------------- bảng thuật ngữ
GLOSSARY = [
    ("electrochemical machining (ECM)", "gia công điện hoá", "bóc kim loại bằng điện phân: phôi tan thành ion"),
    ("electrolysis", "điện phân", "phản ứng hoá học do dòng điện một chiều gây ra"),
    ("electrolyte", "dung dịch điện phân", "nước muối dẫn điện: NaCl hoặc NaNO₃ trong nước"),
    ("anode", "cực dương (anode)", "cực nối với (+); trong ECM là phôi"),
    ("cathode", "cực âm (cathode)", "cực nối với (−); trong ECM là dụng cụ"),
    ("anodic dissolution", "hoà tan anode", "kim loại ở cực dương mất electron, tan thành ion"),
    ("DC power supply", "nguồn một chiều", "điện áp thấp, dòng rất lớn"),
    ("inter-electrode gap", "khe hở giữa hai điện cực", "khe nhỏ giữa dụng cụ và phôi, chứa dung dịch"),
    ("current density", "mật độ dòng", "cường độ dòng trên một đơn vị diện tích, A/cm²"),
    ("current efficiency", "hiệu suất dòng điện", "phần dòng thực sự dùng để hoà tan kim loại (η)"),
    ("Faraday's law", "định luật Faraday", "khối lượng tan ra tỷ lệ với điện lượng I·t"),
    ("valency", "hoá trị", "số electron mỗi nguyên tử mất khi tan (z)"),
    ("molar mass", "khối lượng mol", "khối lượng một mol nguyên tử, g/mol (A)"),
    ("feed rate", "tốc độ tiến", "tốc độ dụng cụ tiến về phía phôi, mm/phút"),
    ("hydrogen gas", "khí hiđrô", "khí sinh ở dụng cụ; dễ cháy nổ"),
    ("sludge", "bùn", "hiđroxit kim loại tạo thành trong dung dịch"),
    ("stray cutting", "ăn mòn lan (ăn mòn tản mạn)", "kim loại tan cả ở vùng không cần gia công"),
    ("overcut", "khe hở bên (overcut)", "phần hốc rộng hơn dụng cụ do khe hở hai bên"),
    ("heat-affected zone (HAZ)", "vùng ảnh hưởng nhiệt", "lớp vật liệu bị biến đổi do nhiệt; ECM không có"),
    ("electrochemical grinding (ECG)", "mài điện hoá", "đá mài dẫn điện làm cực âm; điện phân bóc phần lớn"),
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
    ("Explain why the workpiece dissolves while the tool <strong>does not wear</strong>.",
     "Giải thích vì sao phôi tan ra còn dụng cụ <strong>không mòn</strong>."),
    ("Name the parts of an ECM machine and the jobs of the electrolyte.",
     "Gọi tên các bộ phận của máy ECM và nhiệm vụ của dung dịch điện phân."),
    ("Use <strong>Faraday's law</strong> to estimate the removal rate and the tool feed rate.",
     "Dùng <strong>định luật Faraday</strong> ước tính tốc độ bóc và tốc độ tiến dụng cụ."),
    ("Read and use about 20 English technical terms of ECM.",
     "Đọc hiểu và dùng khoảng 20 thuật ngữ tiếng Anh của ECM."),
]))
A('''<p>Bài này là bản <strong>song ngữ</strong> bổ trợ cho bài Gia công điện hoá tiếng Việt (phiếu nhóm thuyết trình và câu tự luận mẫu ở bài tiếng Việt): mỗi ý viết tiếng Anh trước, tiếng Việt ngay dưới (màn hình rộng: hai cột cạnh nhau). Đọc câu tiếng Anh trước, đoán nghĩa, rồi mới đối chiếu tiếng Việt. Bấm 🔊 để nghe thuật ngữ.</p>
<p>Cuối bài có đề <strong>Kiểm tra 20 câu</strong> trắc nghiệm song ngữ (tab Kiểm tra).</p>
</div>''')

A('<h3>I. Starting problem / Tình huống mở bài</h3>')
A(bi("Jet-engine turbine blades are made of a <strong>nickel superalloy</strong>. It stays hard even at temperatures that melt aluminium.",
     "Cánh tuabin động cơ phản lực làm bằng <strong>hợp kim niken chịu nhiệt</strong>. Hợp kim này vẫn cứng ở nhiệt độ làm chảy nhôm."))
A(bi("Milling cutters wear out fast and leave residual stress in the blade. Some plants 'cut' the blades with salt water and electric current instead — and the tool hardly wears.",
     "Dao phay mòn rất nhanh và để lại ứng suất dư trên cánh. Có xưởng lại “cắt” cánh bằng nước muối và dòng điện — dụng cụ gần như không mòn."))
A(quiz("q1",
       "Why does an ECM tool hardly wear?",
       "Vì sao dụng cụ gia công điện hoá hầu như không mòn?",
       [("It is made of a material harder than diamond", "làm bằng vật liệu cứng hơn kim cương"),
        ("It never touches the work, and only gas forms on it", "không chạm phôi, trên nó chỉ sinh khí"),
        ("It rotates very slowly", "quay rất chậm"),
        ("It is cooled with ice water", "được làm lạnh bằng nước đá")],
       1,
       "<p><strong>Right.</strong> The workpiece is the anode and loses metal as ions. The tool is the cathode: only hydrogen bubbles form there.</p>"
       "<p>Phôi là cực dương nên mất kim loại thành ion. Dụng cụ là cực âm, ở đó chỉ sinh bọt khí hiđrô.</p>",
       "<p>Hardness is not the reason: the tool does not cut at all.</p>"
       "<p>Độ cứng không phải lý do: dụng cụ không hề cắt phôi. Gợi ý: cực nào mất electron? Đọc mục III rồi chọn lại.</p>"))

A('<h3>II. Key terms / Thuật ngữ chính</h3>')
A('<p>Đọc lướt bảng một lượt; các mục sau dùng lại đúng những từ này.</p>')
A(glossary())

A('<h3>III. Principle / Nguyên lý</h3>')
A('<p class="tl-meo">🧠 <b>Work (+) dissolves, tool (−) stays · Phôi (+) tan, dụng cụ (−) không mòn</b></p>')
A(bi_list([
    ("A <strong>DC power supply</strong> gives a low voltage and a very high current.",
     "<strong>Nguồn một chiều</strong> cho điện áp thấp, dòng rất lớn."),
    ("The workpiece is the <strong>anode</strong> (+): its metal loses electrons and dissolves into the electrolyte.",
     "Phôi là <strong>cực dương</strong> (anode): kim loại mất electron, tan vào dung dịch."),
    ("The tool is the <strong>cathode</strong> (−): only hydrogen gas forms on it.",
     "Dụng cụ là <strong>cực âm</strong> (cathode): trên nó chỉ sinh khí hiđrô."),
    ("The tool feeds towards the workpiece but <strong>never touches</strong> it; a small <strong>gap</strong> always remains.",
     "Dụng cụ <strong>tiến dần</strong> về phía phôi nhưng <strong>không chạm</strong>; giữa hai bên luôn còn <strong>khe hở</strong> nhỏ."),
]))
A('<!--FIG1-->')
A(bi("For steel (mostly iron), the reactions are:", "Với thép (chủ yếu là sắt), phản ứng ở hai cực:"))
A(r'''<p>Workpiece / Phôi:</p>
<p>$$\mathrm{Fe}\to\mathrm{Fe}^{2+}+2e^-$$</p>
<p>Tool / Dụng cụ:</p>
<p>$$2\mathrm{H_2O}+2e^-\to \mathrm{H_2}\uparrow+2\mathrm{OH}^-$$</p>''')
A(bi("Iron ions join $\\mathrm{OH}^-$ and form <strong>hydroxide sludge</strong>. The flowing electrolyte carries the sludge, gas and heat out of the gap.",
     "Ion sắt kết hợp với $\\mathrm{OH}^-$ thành <strong>bùn hiđroxit</strong>. Dòng dung dịch cuốn bùn, bọt khí và nhiệt ra khỏi khe."))
A('''<details class="tl-details tl-more">
<summary>🔍 Why must the electrolyte flow fast? / Vì sao phải bơm nhanh?</summary>''')
A(bi_list([
    ("The high current heats the narrow gap. Hot electrolyte conducts differently, so the gap becomes uneven.",
     "Dòng lớn làm nóng khe hẹp. Dung dịch nóng thì độ dẫn điện đổi, khe mất đều."),
    ("Gas and sludge build up, the current becomes patchy, the surface gets rough and a short circuit may occur.",
     "Bọt khí và bùn tích lại làm dòng chỗ có chỗ không; bề mặt gồ ghề, có thể đoản mạch."),
    ("So the electrolyte flows through the gap at a few m/s up to a few tens of m/s (reference value).",
     "Vì vậy dung dịch chảy qua khe với vận tốc từ vài m/s đến vài chục m/s (giá trị tham khảo)."),
]))
A('</details>')
A(video("Principle", "Nguyên lý", "DLzyGezKrJQ", "Discover the Power of PECM – part 1: Galvanic process",
        "Nguyên lý điện phân của gia công điện hoá", "Ter Hoek - Precision Solutions",
        "the workpiece is the anode (+) and the tool the cathode (−); the metal removed follows Faraday's law.",
        "phôi là cực dương (+), dụng cụ là cực âm (−); lượng kim loại bóc đi theo định luật Faraday."))

A('<h4>Equipment / Thiết bị chính</h4>')
A(bi_list([
    ("<strong>DC supply:</strong> a few volts to about 30 V, from a few hundred to thousands of amperes (reference values).",
     "<strong>Nguồn một chiều:</strong> vài V đến khoảng 30 V, dòng từ vài trăm đến hàng nghìn A (giá trị tham khảo)."),
    ("<strong>Electrolyte system:</strong> pump, tank, sludge filter, temperature and concentration control.",
     "<strong>Hệ thống dung dịch:</strong> bơm, bể chứa, lọc bùn, giữ nhiệt độ và nồng độ."),
    ("<strong>Tool:</strong> copper, brass or stainless steel; its shape is the <strong>reverse</strong> of the cavity, corrected for the gap.",
     "<strong>Dụng cụ:</strong> đồng, đồng thau, thép không gỉ; hình dạng <strong>ngược</strong> với hốc cần tạo, có tính bù khe hở."),
]))
A('''<div class="tl-scroll"><table class="tl-table tl-table--bi">
<thead><tr><th lang="en">Electrolyte</th><th lang="en">Features</th><th lang="vi">Đặc điểm</th></tr></thead>
<tbody>
<tr><td>NaCl</td><td lang="en">cheap, fast; corrodes the machine; more stray cutting</td><td lang="vi">rẻ, bóc nhanh; ăn mòn thiết bị; ăn mòn lan nhiều hơn</td></tr>
<tr><td>NaNO₃</td><td lang="en">dearer; dissolves mainly where current density is high → more accurate, less corrosive</td><td lang="vi">đắt hơn; chỉ tan mạnh nơi mật độ dòng cao → chính xác hơn, ít ăn mòn thiết bị</td></tr>
</tbody></table></div>''')

A('<h3>IV. Faraday\'s law / Định luật Faraday</h3>')
A(bi("The mass dissolved is proportional to the <strong>electric charge</strong> passed through the gap. So the removal rate can be calculated, not guessed.",
     "Lượng kim loại tan ra tỷ lệ với <strong>điện lượng</strong> chạy qua khe. Nên tốc độ bóc tính được bằng công thức, không phải đoán."))
A(r'''<div class="tl-fx">
<p class="tl-fx-name">Faraday's law for ECM / Định luật Faraday cho ECM</p>
<p>$$m=\dfrac{\eta\,A\,I\,t}{z\,F}$$</p>
<ul class="tl-fx-def">
<li><span class="tl-sym">$m$</span><span>dissolved mass · khối lượng kim loại tan (g)</span></li>
<li><span class="tl-sym">$\eta$</span><span>current efficiency · hiệu suất dòng điện (0–1), thực tế nhỏ hơn 1 vì một phần dòng sinh khí</span></li>
<li><span class="tl-sym">$A$</span><span>molar mass · khối lượng mol (g/mol); iron: 55.85 · sắt: 55,85</span></li>
<li><span class="tl-sym">$I,\ t$</span><span>current (A), time (s) · cường độ dòng, thời gian</span></li>
<li><span class="tl-sym">$z$</span><span>valency · hoá trị khi tan (Fe → Fe²⁺: $z=2$)</span></li>
<li><span class="tl-sym">$F$</span><span>Faraday constant · hằng số Faraday, 96 485 C/mol</span></li>
</ul>
<p class="tl-fx-note">Valid when $I$ and $\eta$ stay constant and the metal dissolves with one valency $z$. · Áp dụng khi $I$, $\eta$ không đổi và kim loại tan với một hoá trị $z$ xác định.</p>
</div>
<div class="tl-fx">
<p class="tl-fx-name">Removal rate and feed rate / Tốc độ bóc và tốc độ tiến</p>
<p>$$\dot V=\dfrac{\eta\,A\,I}{z\,F\,\rho}\qquad v=\dfrac{\dot V}{S}=\dfrac{\eta\,A\,J}{z\,F\,\rho}$$</p>
<ul class="tl-fx-def">
<li><span class="tl-sym">$\dot V$</span><span>volume removed per second · thể tích bóc mỗi giây (cm³/s)</span></li>
<li><span class="tl-sym">$\rho$</span><span>density · khối lượng riêng (g/cm³); iron: 7.86 · sắt: 7,86</span></li>
<li><span class="tl-sym">$J$</span><span>current density · mật độ dòng $=I/S$ (A/cm²)</span></li>
<li><span class="tl-sym">$v$</span><span>tool feed rate · tốc độ tiến dụng cụ (cm/s)</span></li>
</ul>
<p class="tl-fx-note">Hardness does not appear: hard or soft, the same current dissolves the same amount. · Không có độ cứng trong công thức: cứng hay mềm, cùng dòng thì tan cùng lượng.</p>
</div>''')
A('<p class="tl-meo">🧠 <b>Double the current, double the feed · Dòng gấp đôi, tiến gấp đôi</b></p>')
A('''<details class="tl-details tl-more">
<summary>🧮 Worked example / Ví dụ: a cavity in steel</summary>''')
A(bi("A flat-bottomed cavity, area $S = 2$ cm², depth 10 mm, in steel (taken as iron). $I = 200$ A, $\\eta = 0.9$, $z = 2$, $A = 55.85$ g/mol, $\\rho = 7.86$ g/cm³. Find $J$, the volume removed per minute, the feed rate and the machining time.",
     "Hốc đáy phẳng diện tích $S = 2$ cm², sâu 10 mm trên thép (xem như sắt). $I = 200$ A, $\\eta = 0{,}9$, $z = 2$, $A = 55{,}85$ g/mol, $\\rho = 7{,}86$ g/cm³. Tính $J$, thể tích bóc mỗi phút, tốc độ tiến và thời gian gia công."))
A(r'''<ol class="tl-steps">
<li>$J=I/S=200/2=100\ \mathrm{A/cm^2}$</li>
<li>$\dot V=\dfrac{0{,}9\cdot 55{,}85\cdot 200}{2\cdot 96485\cdot 7{,}86}\approx 6{,}63\cdot10^{-3}\ \mathrm{cm^3/s}\approx 0{,}40\ \mathrm{cm^3/min}$</li>
<li>$v=\dot V/S=0{,}40/2=0{,}20\ \mathrm{cm/min}\approx 2{,}0\ \mathrm{mm/min}$</li>
<li>$t=10/2{,}0\approx 5\ \mathrm{min}$</li>
<li>Check / Kiểm tra: $0{,}40\ \mathrm{cm^3}\cdot 7{,}86\approx 3{,}1$ g/min; $\dfrac{0{,}9\cdot 55{,}85\cdot 200\cdot 60}{2\cdot 96485}\approx 3{,}1$ g ✓</li>
</ol>''')
A(bi("Illustrative numbers. In practice $\\eta$ changes with current density and electrolyte; for alloys, $z$ and $\\eta$ must be measured or looked up.",
     "Số liệu minh hoạ. Thực tế $\\eta$ đổi theo mật độ dòng và dung dịch; với hợp kim, $z$ và $\\eta$ phải đo hoặc tra."))
A('</details>')
A(quiz("q2",
       "Same cavity as the example, but the current is raised to 400 A. The feed rate becomes about:",
       "Vẫn hốc như ví dụ, tăng dòng lên 400 A. Tốc độ tiến xấp xỉ:",
       [("2.0 mm/min (unchanged)", "2,0 mm/phút (không đổi)"),
        ("1.0 mm/min", "1,0 mm/phút"),
        ("4.0 mm/min", "4,0 mm/phút"),
        ("8.0 mm/min", "8,0 mm/phút")],
       2,
       "<p><strong>Right.</strong> $v$ is proportional to $J$: double the current, double the feed.</p>"
       "<p>$v$ tỷ lệ thuận với $J$: dòng gấp đôi thì tốc độ gấp đôi.</p>",
       "<p>Look at $v=\\eta A J/(zF\\rho)$: $J$ is in the numerator, to the first power.</p>"
       "<p>Nhìn công thức: $J$ ở tử số, bậc một. Gấp đôi $J$ thì $v$ gấp mấy lần? (Thực tế dòng lớn hơn cần bơm mạnh hơn.)</p>"))

A('<h3>V. Gap and parameters / Khe hở và thông số</h3>')
A('<p><strong>🔑 The cavity copies the tool, plus the gap.</strong><br><strong>Hốc sao lại hình dụng cụ, cộng thêm khe hở.</strong></p>')
A('<!--FIG2-->')
A(bi_list([
    ("Where the gap is narrow, resistance is low, current density is high and the metal dissolves faster. So the gap evens out by itself and the surface copies the tool.",
     "Chỗ khe hẹp thì điện trở nhỏ, mật độ dòng lớn, kim loại tan nhanh hơn. Nên khe tự san đều và mặt phôi sao lại hình dụng cụ."),
    ("The cavity is <strong>larger</strong> than the tool (overcut), so the tool is made smaller to compensate.",
     "Hốc <strong>rộng hơn</strong> dụng cụ (khe hở bên, overcut) nên dụng cụ phải làm nhỏ hơn để bù."),
]))
A('''<div class="tl-box tl-note tl-mo-phong" data-mo-phong="gcpt-ecm-khe-ho">
<p class="tl-label">🧪 Try it / Tự chạy: the ECM gap balances itself</p>
<p><strong>Nhìn vào:</strong> bấm Chạy từ khe 0,8 mm, xem khe về một giá trị cố định; trong lúc chạy kéo tốc độ tiến lên gấp đôi. Khe mới bằng bao nhiêu phần khe cũ? (Start at 0.8 mm, then double the feed: what happens to the gap?)</p>
<p><small>Mô phỏng chưa hiện thì tải lại trang.</small></p>
</div>''')
A('''<details class="tl-details tl-more">
<summary>📊 Typical values / Số liệu điển hình (reference values · giá trị tham khảo)</summary>
<table class="tl-table">
<thead><tr><th>Quantity / Đại lượng</th><th>Range / Khoảng</th></tr></thead>
<tbody>
<tr><td>Voltage · điện áp</td><td>about 5–30 V</td></tr>
<tr><td>Current density · mật độ dòng</td><td>about 20–200 A/cm²</td></tr>
<tr><td>Gap · khe hở</td><td>about 0.1–0.5 mm</td></tr>
<tr><td>Feed rate · tốc độ tiến</td><td>about 0.5–5 mm/min</td></tr>
<tr><td>Roughness $R_a$ · độ nhám</td><td>about 0.2–1.6 µm</td></tr>
<tr><td>Tolerance · sai số kích thước</td><td>about ±0.05 to ±0.1 mm (conventional ECM)</td></tr>
</tbody></table>
</details>''')

A('<h3>VI. Surface, pros and cons / Bề mặt, ưu và nhược</h3>')
A(bi_list([
    ("<strong>No HAZ:</strong> metal is removed ion by ion and the electrolyte carries the heat away. No recast layer like EDM, no residual stress from cutting, no burrs.",
     "<strong>Không HAZ:</strong> kim loại bóc theo từng ion, dung dịch cuốn nhiệt đi. Không có lớp tái đúc như EDM, không ứng suất dư do cắt, không bavia."),
    ("With some alloys ECM can attack grain boundaries or leave a slightly grainy surface, so each material should be tested.",
     "Với vài hợp kim, ECM có thể ăn mòn tinh giới hoặc để bề mặt hơi nhám theo hạt, nên cần thử với từng vật liệu."),
]))
A('''<div class="tl-scroll"><table class="tl-table tl-table--bi">
<thead><tr><th lang="en">Advantages · Ưu điểm</th><th lang="en">Limitations · Nhược điểm</th></tr></thead>
<tbody>
<tr><td>The tool hardly wears<br><em>Dụng cụ gần như không mòn</em></td><td>Conductive materials only<br><em>Chỉ vật liệu dẫn điện</em></td></tr>
<tr><td>No HAZ, no cutting stress<br><em>Không HAZ, không ứng suất cơ học</em></td><td>Each shape needs its own tool, corrected for the gap<br><em>Mỗi hình một dụng cụ, phải bù khe hở</em></td></tr>
<tr><td>Fast; rate does not depend on hardness<br><em>Bóc nhanh, không phụ thuộc độ cứng</em></td><td>Sharp inside corners are hard to make<br><em>Khó đạt góc trong sắc</em></td></tr>
<tr><td>Smooth, burr-free surface<br><em>Bề mặt nhẵn, không bavia</em></td><td>Costly, corrosive equipment; sludge treatment<br><em>Thiết bị đắt, bị ăn mòn; phải xử lý bùn</em></td></tr>
</tbody></table></div>''')
A('''<details class="tl-details tl-more">
<summary>🔍 Electrochemical grinding (ECG) / Mài điện hoá (nhắc ngắn)</summary>''')
A(bi("A conductive grinding wheel is the cathode. Electrolysis removes most of the metal; the wheel only scrapes off the oxide film, so it wears very little compared with normal grinding.",
     "Đá mài dẫn điện làm cực âm. Điện phân bóc phần lớn kim loại; đá chỉ cạo lớp màng ôxit nên mòn rất ít so với mài thường."))
A('</details>')
A('''<details class="tl-details tl-more">
<summary>⚠️ Safety and waste / An toàn và chất thải</summary>''')
A(bi_list([
    ("Low voltage but very high current, in a wet area: keep cables and connections dry and covered.",
     "Điện áp thấp nhưng dòng rất lớn, môi trường ẩm: giữ cáp, mối nối khô và có che chắn."),
    ("Hydrogen gas can explode: ventilate the machine area, no open flames.",
     "Khí hiđrô dễ cháy nổ: thông gió khu máy, không để lửa trần."),
    ("Sludge holds heavy metals (especially chromium): collect and treat it, never pour it into the drain.",
     "Bùn chứa kim loại nặng (nhất là crôm): thu gom, xử lý, không đổ thẳng ra cống."),
]))
A('</details>')

A('<h3>VII. Traps and choices / Bẫy hay nhầm và lựa chọn</h3>')
A('''<div class="tl-trap">
<h4>Trap / Bẫy: “ECM is EDM in salt water”</h4>''')
A(bi_list([
    ("EDM removes metal with <em>sparks</em> (melting, vaporising). ECM has <em>no sparks</em>: it removes metal by electrolysis, cold.",
     "EDM bóc bằng <em>tia lửa điện</em> (nóng chảy, bay hơi). ECM <em>không có tia lửa</em>: bóc bằng điện phân, nguội."),
    ("“A harder workpiece is removed more slowly” — wrong: the rate depends on current, $A$ and $z$, not on hardness.",
     "“Phôi cứng thì bóc chậm” — sai: tốc độ phụ thuộc dòng, $A$ và $z$, không phụ thuộc độ cứng."),
]))
A('</div>')
A(quiz("q3",
       "Which statement about ECM is <strong>false</strong>?",
       "Phát biểu nào về ECM là <strong>sai</strong>?",
       [("It leaves no heat-affected zone", "không có vùng ảnh hưởng nhiệt"),
        ("Its removal rate does not depend on hardness", "tốc độ bóc không phụ thuộc độ cứng"),
        ("Each cavity shape needs its own tool", "mỗi hình hốc cần một dụng cụ riêng"),
        ("It can machine ceramics and plastics", "gia công được gốm và nhựa")],
       3,
       "<p><strong>Right, D is false.</strong> Ceramics and plastics do not conduct, so they cannot be the anode.</p>"
       "<p>Gốm và nhựa không dẫn điện nên không thể làm cực dương.</p>",
       "<p>That statement is true. Find the one that breaks the basic condition: the workpiece must be a conductive anode.</p>"
       "<p>Phát biểu này đúng. Tìm phát biểu mâu thuẫn với điều kiện bắt buộc: phôi phải là cực dương dẫn điện.</p>"))
A('<h4>Choosing ECM / Chọn ECM</h4>')
A('''<div class="tl-box tl-note">
<p class="tl-label">🧭 When to choose ECM / Khi nào chọn ECM</p>''')
A(bi_list([
    ("<strong>Choose</strong> ECM for conductive, very hard or tough alloys (nickel, titanium, hardened steel), complex 3D cavities, medium to large batches, and parts that must have no HAZ, stress or burrs (turbine blades).",
     "<strong>Chọn</strong> ECM cho hợp kim dẫn điện, rất cứng hoặc dai (niken, titan, thép tôi), hốc 3D phức tạp, loạt vừa trở lên, chi tiết không được có HAZ, ứng suất dư, bavia (cánh tuabin)."),
    ("<strong>Do not choose</strong> it for one-off parts (tool cost does not pay back), non-conductive materials, sharp inside corners or very tight tolerances (about ±0.01 mm).",
     "<strong>Không chọn</strong> khi làm đơn chiếc (tiền dụng cụ không hồi vốn), vật liệu không dẫn điện, góc trong sắc hoặc sai số rất nhỏ (cỡ ±0,01 mm)."),
]))
A('<p>So sánh với EDM, cắt dây, laser: xem Bài 11.</p>')
A('</div>')
A(video("In the shop", "Gia công thực tế", "VzmVrJAIhew", "Electro chemical machining EMAG ECM/PECM",
        "Máy gia công điện hoá EMAG", "EMAG",
        "the tool comes close to the part but never touches it, and the finished parts need no deburring.",
        "dụng cụ tiến sát phôi nhưng không chạm, chi tiết làm xong không cần làm sạch bavia."))
A(quiz("q4",
       "A mould maker needs ONE small cavity in a hardened-steel insert, with sharp inside corners. Best choice?",
       "Xưởng khuôn cần MỘT hốc nhỏ trên miếng ghép thép tôi, góc trong sắc. Chọn phương án nào?",
       [("EDM with a graphite electrode", "EDM với điện cực than chì"),
        ("ECM with a custom copper tool", "ECM với dụng cụ đồng riêng"),
        ("Ultrasonic machining", "gia công siêu âm"),
        ("Abrasive water jet", "tia nước có hạt mài")],
       0,
       "<p><strong>Right.</strong> One-off part and sharp corners: ECM tool cost will not pay back and current rounds the corners.</p>"
       "<p>Đơn chiếc, góc sắc: tiền dụng cụ ECM không hồi vốn và dòng điện làm tròn góc.</p>",
       "<p>ECM suits batches without sharp corners; hardened steel is not brittle, so USM is slow; a water jet cannot make a shaped blind cavity.</p>"
       "<p>ECM hợp làm loạt, không góc sắc; thép tôi không giòn nên USM chậm; tia nước khó tạo hốc kín có hình.</p>"))

A('<h3>VIII. Say it back / Trả bài</h3>')
A('''<div class="tl-box tl-box--think tl-check">
<p class="tl-label">🎤 Answer aloud, then open / Nói thành lời rồi mới mở</p>
<details class="tl-details"><summary>Which pole is the work, which is the tool? · Phôi, dụng cụ nối cực nào?</summary>
<p>Work: anode (+), metal dissolves. Tool: cathode (−), only H₂ forms. / Phôi: cực dương, kim loại tan. Dụng cụ: cực âm, chỉ sinh H₂.</p></details>
<details class="tl-details"><summary>Why no tool wear and no HAZ? · Vì sao không mòn dụng cụ, không HAZ?</summary>
<p>No contact, the tool is not the anode; removal is ion by ion and the electrolyte carries heat away. / Không chạm, dụng cụ không là cực dương; bóc theo ion, dung dịch cuốn nhiệt.</p></details>
<details class="tl-details"><summary>Feed-rate formula? · Công thức tốc độ tiến?</summary>
<p>$v=\\eta A J/(zF\\rho)$: proportional to $J$, independent of hardness. / Tỷ lệ với $J$, không phụ thuộc độ cứng.</p></details>
<details class="tl-details"><summary>Why pump the electrolyte fast? · Vì sao bơm dung dịch nhanh?</summary>
<p>To carry away sludge, gas and heat and keep the gap even. / Cuốn bùn, khí, nhiệt; giữ khe đều.</p></details>
</div>
<div class="tl-box tl-box--rule tl-keep">
<p class="tl-label">Take away / Mang về</p>
<ul>
<li>Work (+) dissolves; tool (−) only makes gas, no wear.<br><em>Phôi (+) tan; dụng cụ (−) chỉ sinh khí, không mòn.</em></li>
<li>Small gap, fast electrolyte flow carries sludge, gas, heat.<br><em>Khe nhỏ, dung dịch chảy nhanh cuốn bùn, khí, nhiệt.</em></li>
<li>$v=\\eta A J/(zF\\rho)$: double the current, double the feed.<br><em>Dòng gấp đôi, tiến gấp đôi.</em></li>
<li>No HAZ, no burrs; conductive materials only.<br><em>Không HAZ, không bavia; chỉ vật liệu dẫn điện.</em></li>
</ul>
</div>''')

theory = "\n".join(H)
for tag, f in (("<!--FIG1-->", fig1), ("<!--FIG2-->", fig2)):
    assert theory.count(tag) == 1, tag
    theory = theory.replace(tag, f())
(HERE / "theory.html").write_text(theory, encoding="utf8")

# ---------------------------------------------------------------- đề kiểm tra 20 câu
TOPIC = "GCPT-EN Bài 4: Gia công điện hoá (ECM)"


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
    Q("In ECM, the workpiece is connected to…",
      "Trong ECM, phôi được nối với…",
      [("the positive pole (anode)", "cực dương (anode)"),
       ("the negative pole (cathode)", "cực âm (cathode)"),
       ("an AC supply of 220 V", "nguồn xoay chiều 220 V"),
       ("nothing; only the tool is powered", "không nối; chỉ dụng cụ có điện")], 0,
      "The workpiece is the anode, so its metal loses electrons and dissolves.",
      "Phôi là cực dương nên kim loại mất electron và tan ra."),
    Q("What forms on the tool (cathode) during ECM of steel?",
      "Khi gia công điện hoá thép, ở dụng cụ (cực âm) sinh ra gì?",
      [("Iron ions from the tool", "ion sắt từ dụng cụ"),
       ("Hydrogen gas bubbles", "bọt khí hiđrô"),
       ("Electric sparks", "tia lửa điện"),
       ("A molten recast layer", "lớp kim loại tái đúc")], 1,
      "At the cathode water is reduced: 2H₂O + 2e⁻ → H₂ + 2OH⁻. The tool itself does not dissolve.",
      "Ở cực âm nước bị khử: 2H₂O + 2e⁻ → H₂ + 2OH⁻. Bản thân dụng cụ không tan."),
    Q("Which workpiece material can be machined by ECM?",
      "Vật liệu phôi nào gia công được bằng ECM?",
      [("Alumina ceramic", "gốm ôxit nhôm"),
       ("Quartz glass", "kính thạch anh"),
       ("Nickel alloy", "hợp kim niken"),
       ("Nylon plastic", "nhựa nylon kỹ thuật")], 2,
      "ECM needs a conductive workpiece; ceramics, glass and plastics do not conduct.",
      "ECM cần phôi dẫn điện; gốm, kính, nhựa không dẫn điện."),
    Q("Which liquid is a typical ECM electrolyte?",
      "Chất lỏng nào là dung dịch điện phân điển hình của ECM?",
      [("Kerosene oil", "dầu hoả"),
       ("Pure deionised water", "nước khử ion tinh khiết"),
       ("Abrasive grains in water", "bùn hạt mài trong nước"),
       ("NaCl solution", "dung dịch NaCl")], 3,
      "A salt solution (NaCl or NaNO₃) conducts current; kerosene and deionised water are dielectrics for EDM.",
      "Dung dịch muối (NaCl hoặc NaNO₃) dẫn điện; dầu hoả và nước khử ion là chất điện môi của EDM."),
    Q("Compared with NaCl, a NaNO₃ electrolyte gives…",
      "So với NaCl, dung dịch NaNO₃ cho…",
      [("better accuracy, less stray cutting", "chính xác hơn, ít ăn mòn lan"),
       ("faster removal, lower cost", "bóc nhanh hơn, rẻ hơn"),
       ("more corrosion of the machine", "ăn mòn thiết bị nhiều hơn"),
       ("sparks instead of electrolysis", "tia lửa thay cho điện phân")], 0,
      "NaNO₃ dissolves mainly where current density is high, so the shape is more accurate; it is dearer and less corrosive.",
      "NaNO₃ chỉ tan mạnh nơi mật độ dòng cao nên chính xác hơn; đắt hơn và ít ăn mòn thiết bị.", "trung-binh"),
    Q("What kind of power supply does ECM use?",
      "ECM dùng loại nguồn điện nào?",
      [("High-voltage DC, a few kV", "một chiều điện áp cao, vài kV"),
       ("Low-voltage DC, very high current", "một chiều điện áp thấp, dòng rất lớn"),
       ("220 V AC from the mains", "xoay chiều 220 V của lưới điện"),
       ("High-frequency AC, about 20 kHz", "xoay chiều cao tần, khoảng 20 kHz")], 1,
      "About 5–30 V DC with hundreds to thousands of amperes (reference values).",
      "Khoảng 5–30 V một chiều, dòng vài trăm đến hàng nghìn A (giá trị tham khảo)."),
    Q("The typical gap between tool and workpiece in ECM is about…",
      "Khe hở điển hình giữa dụng cụ và phôi trong ECM khoảng…",
      [("zero — they touch", "bằng 0 — hai bên chạm nhau"),
       ("1–5 cm", "1–5 cm"),
       ("0.1–0.5 mm", "0,1–0,5 mm"),
       ("2–5 mm", "2–5 mm")], 2,
      "The gap is small, about 0.1–0.5 mm (reference value); the tool never touches the work.",
      "Khe nhỏ, khoảng 0,1–0,5 mm (giá trị tham khảo); dụng cụ không chạm phôi."),
    Q("Why must the electrolyte be pumped quickly through the gap?",
      "Vì sao phải bơm dung dịch điện phân nhanh qua khe?",
      [("To bring abrasive grains into the gap", "để đưa hạt mài vào khe"),
       ("To cool the power supply", "để làm mát nguồn điện"),
       ("To press the tool onto the work", "để ép dụng cụ vào phôi"),
       ("To carry away sludge, gas and heat", "để cuốn bùn, khí và nhiệt ra")], 3,
      "Fast flow removes sludge, hydrogen and heat, keeping the gap even and avoiding short circuits.",
      "Dòng chảy nhanh cuốn bùn, khí hiđrô và nhiệt, giữ khe đều, tránh đoản mạch."),
    Q("By Faraday's law, the mass dissolved is proportional to…",
      "Theo định luật Faraday, khối lượng kim loại tan tỷ lệ với…",
      [("the electric charge I·t", "điện lượng I·t"),
       ("the hardness of the work", "độ cứng của phôi"),
       ("the voltage only", "chỉ điện áp"),
       ("the tool's hardness", "độ cứng của dụng cụ")], 0,
      "m = ηAIt/(zF): the mass grows with the charge I·t.",
      "m = ηAIt/(zF): khối lượng tăng theo điện lượng I·t."),
    Q("All else equal, the current is doubled. The tool feed rate…",
      "Giữ nguyên các điều kiện khác, tăng dòng gấp đôi. Tốc độ tiến dụng cụ…",
      [("stays the same", "không đổi"),
       ("doubles", "tăng gấp đôi"),
       ("halves", "giảm một nửa"),
       ("becomes four times", "tăng gấp bốn")], 1,
      "v = ηAJ/(zFρ): v is proportional to the current density J.",
      "v = ηAJ/(zFρ): v tỷ lệ thuận với mật độ dòng J.", "trung-binh"),
    Q("Iron (A = 55.85 g/mol, z = 2) is machined at I = 100 A for 60 s with η = 1, F = 96 485 C/mol. The mass removed is about…",
      "Gia công sắt (A = 55,85 g/mol, z = 2) với I = 100 A trong 60 s, η = 1, F = 96 485 C/mol. Khối lượng bóc được xấp xỉ…",
      [("0.87 g", "0,87 g"),
       ("3.47 g", "3,47 g"),
       ("1.74 g", "1,74 g"),
       ("0.029 g", "0,029 g")], 2,
      "m = 1 × 55.85 × 100 × 60 / (2 × 96 485) ≈ 1.74 g.",
      "m = 1 × 55,85 × 100 × 60 / (2 × 96 485) ≈ 1,74 g.", "trung-binh"),
    Q("ECM removes 0.40 cm³ per minute over a flat area of 2 cm². The tool feed rate is about…",
      "ECM bóc 0,40 cm³ mỗi phút trên mặt phẳng diện tích 2 cm². Tốc độ tiến dụng cụ xấp xỉ…",
      [("0.2 mm/min", "0,2 mm/phút"),
       ("0.8 mm/min", "0,8 mm/phút"),
       ("20 mm/min", "20 mm/phút"),
       ("2 mm/min", "2 mm/phút")], 3,
      "v = V̇/S = 0.40/2 = 0.20 cm/min = 2 mm/min.",
      "v = V̇/S = 0,40/2 = 0,20 cm/phút = 2 mm/phút.", "trung-binh"),
    Q("The same steel is machined first annealed (soft), then hardened. With the same current, the removal rate is…",
      "Cùng một loại thép, gia công lúc ủ mềm rồi lúc đã tôi cứng. Cùng dòng điện thì tốc độ bóc…",
      [("about the same", "gần như như nhau"),
       ("much lower when hardened", "thấp hơn hẳn khi đã tôi"),
       ("much higher when hardened", "cao hơn hẳn khi đã tôi"),
       ("zero when hardened", "bằng 0 khi đã tôi")], 0,
      "Faraday's law has no hardness term: the rate depends on current, A, z and η.",
      "Định luật Faraday không có độ cứng: tốc độ phụ thuộc dòng, A, z và η.", "trung-binh"),
    Q("Why is the current efficiency η in ECM usually below 1?",
      "Vì sao hiệu suất dòng điện η trong ECM thường nhỏ hơn 1?",
      [("Because the tool also dissolves", "vì dụng cụ cũng tan"),
       ("Part of the current produces gas", "một phần dòng dùng để sinh khí"),
       ("Because sparks waste energy", "vì tia lửa làm hao năng lượng"),
       ("The supply is AC, not DC", "nguồn là xoay chiều, không phải một chiều")], 1,
      "Side reactions such as gas evolution use part of the charge, so less metal dissolves than the ideal value.",
      "Phản ứng phụ như sinh khí dùng mất một phần điện lượng nên kim loại tan ít hơn lý thuyết.", "trung-binh"),
    Q("Compared with the tool, the cavity made by ECM is…",
      "So với dụng cụ, hốc tạo bằng ECM…",
      [("exactly the same size", "đúng bằng kích thước dụng cụ"),
       ("smaller than the tool", "nhỏ hơn dụng cụ"),
       ("larger, because of the gap", "lớn hơn, vì có khe hở"),
       ("round, whatever the tool shape", "tròn, dù dụng cụ hình gì")], 2,
      "The cavity copies the tool plus the gap on every side, so the tool is made smaller to compensate.",
      "Hốc sao lại hình dụng cụ cộng khe hở mọi phía, nên dụng cụ phải làm nhỏ hơn để bù."),
    Q("Why does ECM leave no heat-affected zone (HAZ)?",
      "Vì sao ECM không để lại vùng ảnh hưởng nhiệt (HAZ)?",
      [("The work is cooled with liquid nitrogen", "phôi được làm lạnh bằng nitơ lỏng"),
       ("The process runs in a vacuum", "gia công trong chân không"),
       ("The tool is made of diamond", "dụng cụ làm bằng kim cương"),
       ("Ion-by-ion removal; heat is flushed away", "bóc theo từng ion; nhiệt bị cuốn đi")], 3,
      "There is no melting; metal leaves as ions and the flowing electrolyte carries the heat away.",
      "Không có nóng chảy; kim loại tách ra dạng ion và dòng dung dịch cuốn nhiệt đi."),
    Q("Which is a real limitation of ECM?",
      "Đâu là hạn chế thật sự của ECM?",
      [("Only conductive materials", "chỉ vật liệu dẫn điện"),
       ("Heavy tool wear", "dụng cụ mòn nhanh"),
       ("A thick recast layer", "lớp tái đúc dày"),
       ("Slower on harder materials", "chậm hơn với vật liệu cứng hơn")], 0,
      "The workpiece must be an anode, so it must conduct. The other three are myths.",
      "Phôi phải làm cực dương nên phải dẫn điện. Ba ý còn lại là ngộ nhận."),
    Q("Which hazard must be controlled in an ECM workshop?",
      "Mối nguy nào phải kiểm soát ở xưởng ECM?",
      [("X-rays from the electron beam", "tia X từ chùm điện tử"),
       ("Hydrogen gas and sludge", "khí hiđrô và bùn"),
       ("Reflected laser light", "tia laser phản xạ"),
       ("Abrasive grit flying out", "hạt mài bắn ra ngoài")], 1,
      "Hydrogen can explode (ventilate); sludge contains heavy metals such as chromium and must be treated.",
      "Khí hiđrô dễ cháy nổ (thông gió); bùn chứa kim loại nặng như crôm, phải xử lý."),
    Q("Nickel-alloy turbine blades, complex 3D shape, 2 000 parts a year, no recast layer or residual stress allowed. Best process?",
      "Cánh tuabin hợp kim niken, hình 3D phức tạp, 2 000 chi tiết mỗi năm, không được có lớp tái đúc hay ứng suất dư. Chọn phương pháp nào?",
      [("Die-sinking EDM", "gia công EDM khuôn chìm"),
       ("Milling with carbide cutters", "phay bằng dao hợp kim"),
       ("CO₂ laser cutting", "cắt bằng laser CO₂"),
       ("ECM with a shaped tool", "ECM, dụng cụ định hình")], 3,
      "Conductive, hard alloy; repeated 3D shape in a batch pays for the tool; no HAZ, no stress. EDM leaves a recast layer, milling leaves stress and wears the cutter, laser is thermal.",
      "Hợp kim cứng, dẫn điện; hình 3D lặp lại theo loạt bù được tiền dụng cụ; không HAZ, không ứng suất. EDM có lớp tái đúc, phay để ứng suất và mòn dao, laser là nhiệt.", "trung-binh"),
    Q("In electrochemical grinding (ECG), most of the metal is removed by…",
      "Trong mài điện hoá (ECG), phần lớn kim loại được bóc bằng…",
      [("the abrasive grains of the wheel", "hạt mài của đá"),
       ("sparks between wheel and work", "tia lửa giữa đá và phôi"),
       ("electrolysis", "điện phân"),
       ("ultrasonic vibration", "rung siêu âm")], 2,
      "The conductive wheel is the cathode; electrolysis removes most of the metal and the grains only scrape off the oxide film.",
      "Đá mài dẫn điện làm cực âm; điện phân bóc phần lớn kim loại, hạt mài chỉ cạo lớp màng ôxit.", "trung-binh"),
]
assert len(QS) == 20
# Vị trí đáp án đúng không tuần hoàn (5-5-5-5, không có đoạn ABCD): đổi chỗ phương án đúng với phương án ở vị trí đích.
TARGET = "CADABDCBACBDDACBADBC"
assert "ABCD" not in TARGET and len(TARGET) == 20
for q, t in zip(QS, TARGET):
    k = "ABCD".index(t)
    o = q["options"]
    o[q["answer"]], o[k] = o[k], o[q["answer"]]
    q["answer"] = k
cnt = [sum(q["answer"] == i for q in QS) for i in range(4)]
assert cnt == [5, 5, 5, 5], cnt

exam = {
    "title": "Kiểm tra: Electrochemical Machining (ECM) — 20 câu song ngữ",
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
               "lesson_title": "Bài 4. Electrochemical Machining (ECM) — Gia công điện hoá"},
    "theory_title": "Electrochemical Machining · Gia công điện hoá",
    "theory_subtitle": "Key terms · Principle · Faraday's law · Gap & parameters · Pros & cons · 20-question test",
    "theory_html": theory,
    "worked_examples": [],
    "exam": exam,
    "raster_images": [],
}
(HERE / "bundle.json").write_text(json.dumps(bundle, ensure_ascii=False, indent=1), encoding="utf8")
print("đã ghi theory.html", len(theory), "ký tự; bundle.json", len(QS), "câu, đáp án a–d:", cnt)
