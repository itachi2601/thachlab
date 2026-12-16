#!/usr/bin/env python3
"""GCPT-EN – Bài 6. Water Jet and Abrasive Water Jet Machining (WJM, AWJ) — bài song ngữ Anh–Việt + đề 20 câu.

Dùng: python3 build.py  → theory.html + bundle.json
Song ngữ theo khuôn `.tl-bi` (EN trái | VI phải trên màn rộng, xếp dọc trên điện thoại; CSS sẵn trong globals.css).
Số liệu kỹ thuật thống nhất với bài tiếng Việt gcpt-bai-6-tia-nuoc, ghi dạng khoảng + "tham khảo"
(docs/MON-GCPT-QUY-CACH.md). Khuôn code: gcpt-bai-7b-sieu-am-song-ngu/build.py.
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
_AUDIO_MAN = HERE.parents[2] / "public/assets/gcpt-en/bai-6/audio.json"
AUDIO = json.loads(_AUDIO_MAN.read_text(encoding="utf-8")) if _AUDIO_MAN.exists() else {}


def speak(word):
    f = AUDIO.get(word)
    audio = f' data-tl-audio="/assets/gcpt-en/bai-6/audio/{f}"' if f else ""
    return f'<button type="button" class="tl-speak" data-tl-speak="{word}"{audio} aria-label="Nghe">🔊</button>'


def quiz(name, q_en, q_vi, opts, ok, fb_ok, fb_no):
    """opts: [(en, vi)], ok: chỉ số đáp án đúng."""
    o = [f'<div class="tl-box tl-box--think tl-check">', '<p class="tl-label">Check / Tự kiểm tra</p>',
         f'<p><strong>{q_en}</strong><br><em>{q_vi}</em></p>', '<div class="tl-quiz">']
    for i, (en, vi) in enumerate(opts):
        k = "abcd"[i]
        cls = "tl-ok" if i == ok else "tl-no"
        o.append(f'<input type="radio" name="tlgen6-{name}" id="tlgen6-{name}{k}">'
                 f'<label for="tlgen6-{name}{k}" class="tl-opt {cls}">{"ABCD"[i]}. {en} <em>({vi})</em></label>')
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
    """Đầu cắt AWJ: nước áp cao → lỗ phun → buồng trộn (hạt mài hút vào) → ống trộn → phôi → bể hứng."""
    o = []
    # nước áp suất cao vào
    o.append(ar(150, 6, 150, 38, B))
    o.append(T(190, 18, "High-pressure water", c=B, w="700"))
    o.append(T(190, 34, "Nước áp suất cao", c=B, it=True))
    # thân giữ lỗ phun + lỗ phun
    o.append(f'<rect x="122" y="40" width="56" height="28" {SOLID}/>')
    o.append(f'<rect x="145" y="60" width="10" height="8" fill="{R}"/>')
    o.append(T(190, 56, "Orifice (sapphire / diamond)", w="700"))
    o.append(T(190, 72, "Lỗ phun (saphia / kim cương)", it=True))
    # buồng trộn
    o.append(f'<rect x="116" y="68" width="68" height="38" {SOLID}/>')
    o.append(T(190, 92, "Mixing chamber", w="700"))
    o.append(T(190, 108, "Buồng trộn", it=True))
    # hạt mài hút vào từ bên
    o.append(ar(30, 87, 113, 87, O))
    for x in (44, 60, 76, 92):
        o.append(f'<circle cx="{x}" cy="78" r="2.6" fill="{O}"/>')
    o.append(T(8, 108, "Abrasive (garnet)", c=O, w="700", size=12))
    o.append(T(8, 124, "Hạt mài garnet", c=O, it=True, size=12))
    # ống trộn
    o.append(f'<rect x="140" y="106" width="20" height="70" {SOLID}/>')
    o.append(T(190, 138, "Mixing (focusing) tube", w="700"))
    o.append(T(190, 154, "Ống trộn (ống tập trung)", it=True))
    # tia nước xuyên suốt
    o.append(f'<line x1="150" y1="68" x2="150" y2="262" stroke="{B}" stroke-width="3"/>')
    for y in (90, 120, 150, 184, 200, 216, 236):
        o.append(f'<circle cx="150" cy="{y}" r="2.4" fill="{O}"/>')
    # khoảng cách đầu cắt – phôi
    o.append(T(8, 186, "Stand-off · khoảng cách", size=10.5))
    # phôi có rãnh cắt
    o.append(f'<rect x="60" y="190" width="84" height="34" {PLATE}/>')
    o.append(f'<rect x="156" y="190" width="84" height="34" {PLATE}/>')
    o.append(ar(196, 182, 236, 182, R))
    o.append(T(250, 186, "Traverse · chạy dao", c=R, w="700", size=12))
    o.append(T(250, 210, "Workpiece", w="700"))
    o.append(T(250, 226, "Phôi", it=True))
    # bể hứng
    o.append(f'<rect x="90" y="246" width="120" height="40" fill="{B}" fill-opacity="0.15" '
             f'stroke="currentColor" stroke-width="1.8"/>')
    o.append(T(220, 264, "Catcher tank", w="700"))
    o.append(T(220, 280, "Bể hứng tia", it=True))
    return fig(svg(296, "AWJ cutting head / Đầu cắt tia nước mài", o),
               "Figure 1 / Hình 1. AWJ cutting head: the water jet from the orifice sucks garnet into the mixing "
               "chamber; the mixing tube accelerates and focuses the grains; the catcher tank absorbs the jet. — Đầu "
               "cắt AWJ: tia nước từ lỗ phun hút hạt garnet vào buồng trộn; ống trộn tăng tốc và gom hạt thành tia; "
               "bể hứng nhận tia sau khi xuyên phôi.")


def fig2():
    """Trái: mặt cắt ngang rãnh cắt (độ côn). Phải: nhìn cạnh vết cắt (vệt trễ, vết sọc)."""
    o = []
    # --- trái: độ côn
    o.append(poly([(20, 44), (88, 44), (98, 134), (20, 134)], PLATE))
    o.append(poly([(122, 44), (190, 44), (190, 134), (112, 134)], PLATE))
    o.append(T(105, 34, "wide · rộng", anchor="middle", size=12))
    o.append(T(105, 152, "narrow · hẹp", anchor="middle", size=12))
    o.append(T(105, 178, "Cross-section: taper", anchor="middle", w="700"))
    o.append(T(105, 194, "Mặt cắt ngang: độ côn", anchor="middle", it=True))
    # --- phải: vệt trễ
    o.append(f'<rect x="230" y="44" width="170" height="90" {PLATE}/>')
    for dx in (0, 30, 60, 90):
        x = 378 - dx
        op = "1" if dx == 0 else "0.5"
        o.append(f'<path d="M{x},44 Q{x},104 {x - 34},134" fill="none" stroke="currentColor" '
                 f'stroke-width="{1.8 if dx == 0 else 1.2}" stroke-opacity="{op}"/>')
    o.append(f'<rect x="371" y="18" width="14" height="22" {SOLID}/>')
    o.append(ar(296, 26, 352, 26, R))
    o.append(T(236, 30, "Traverse", c=R, w="700", size=12))
    o.append(f'<line x1="344" y1="142" x2="378" y2="142" stroke="{R}" stroke-width="1.8"/>')
    o.append(T(361, 158, "lag · trễ", c=R, anchor="middle", size=12))
    o.append(T(315, 178, "Side view: lag, striations", anchor="middle", w="700"))
    o.append(T(315, 194, "Nhìn cạnh: vệt trễ, vết sọc", anchor="middle", it=True))
    return fig(svg(206, "Taper and jet lag / Độ côn và vệt trễ", o),
               "Figure 2 / Hình 2. Left: the kerf is wider at the top than at the bottom (taper). Right: at the bottom "
               "the jet lags behind the head, leaving curved striation lines. — Trái: miệng rãnh rộng hơn đáy (độ côn). "
               "Phải: ở đáy tia tụt lại sau đầu cắt, để lại các vết sọc cong.")


# ---------------------------------------------------------------- bảng thuật ngữ
GLOSSARY = [
    ("water jet machining (WJM)", "gia công tia nước", "cắt bằng tia nước thuần, không có hạt mài"),
    ("abrasive water jet (AWJ)", "tia nước mài", "tia nước mang hạt mài; hạt mài là tác nhân bóc chính"),
    ("intensifier pump", "bơm tăng áp", "bơm nâng nước lên áp suất hàng trăm MPa"),
    ("orifice", "lỗ phun", "lỗ rất nhỏ bằng saphia hoặc kim cương"),
    ("mixing chamber", "buồng trộn", "nơi tia nước hút hạt mài vào"),
    ("mixing tube / focusing tube", "ống trộn (ống tập trung)", "tăng tốc hạt mài, gom thành tia; mòn, phải thay"),
    ("garnet", "garnet (ngọc hồng lựu)", "hạt mài phổ biến nhất"),
    ("jet velocity", "vận tốc tia", "tốc độ nước ra khỏi lỗ phun"),
    ("stand-off distance", "khoảng cách đầu cắt – phôi", "xa quá thì tia loe, rãnh rộng và nhám"),
    ("traverse speed", "tốc độ chạy đầu cắt", "tốc độ đầu cắt di chuyển dọc đường cắt"),
    ("kerf", "rãnh cắt", "khe vật liệu bị bóc đi; bề rộng rãnh cắt"),
    ("taper", "độ côn", "miệng rãnh rộng hơn đáy"),
    ("jet lag", "vệt trễ", "ở đáy, tia tụt lại sau đầu cắt"),
    ("striation", "vết sọc", "các vệt cong trên mặt cắt, rõ dần về phía đáy"),
    ("piercing", "khoan mồi (xuyên)", "tia xuyên thủng phôi trước khi chạy biên dạng"),
    ("delamination", "tách lớp", "các lớp composite bị tách ra khi khoan mồi"),
    ("catcher tank", "bể hứng tia", "bể nước dưới phôi, nhận năng lượng dư của tia"),
    ("heat-affected zone (HAZ)", "vùng ảnh hưởng nhiệt", "lớp vật liệu biến đổi do nhiệt; tia nước không có"),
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
    ("Explain how water at <strong>very high pressure</strong> can cut a solid material.",
     "Giải thích vì sao nước ở <strong>áp suất rất cao</strong> cắt được vật liệu rắn."),
    ("Compare <strong>WJM</strong> (pure water) and <strong>AWJ</strong> (water + abrasive): equipment, materials, accuracy.",
     "So sánh <strong>WJM</strong> (nước thuần) và <strong>AWJ</strong> (nước + hạt mài): thiết bị, vật liệu, độ chính xác."),
    ("Describe <strong>taper</strong> and <strong>jet lag</strong> and how to reduce them.",
     "Mô tả <strong>độ côn</strong>, <strong>vệt trễ</strong> và cách giảm."),
]))
A('''<p>Mỗi ý tiếng Anh trước, tiếng Việt ngay dưới. Đọc tiếng Anh, đoán nghĩa rồi mới đối chiếu. Bấm 🔊 để nghe thuật ngữ. Tab Kiểm tra có đề 20 câu song ngữ.</p>
</div>''')

A('<h3>I. Starting problem / Tình huống mở bài</h3>')
A(bi("A carbon-fibre composite (CFRP) plate, 12 mm thick, must be cut into a part with a <strong>curved profile</strong>.",
     "Một tấm composite sợi carbon (CFRP) dày 12 mm cần cắt thành chi tiết có <strong>biên dạng cong</strong>."))
A(bi("A laser burns the resin and leaves black edges. A carbide milling cutter wears out fast on the carbon fibres and the edges fray.",
     "Laser làm cháy nhựa, mép đen. Dao phay hợp kim mòn rất nhanh vì sợi carbon, mép bị xơ."))
A(quiz("q1",
       "One process cuts this plate cleanly, with no burning and no hard tool. What is the cutting “tool”?",
       "Có một cách cắt tấm này gọn, không cháy, không cần dao cứng. “Dụng cụ cắt” là gì?",
       [("A very sharp HSS cutter spinning very fast", "dao thép gió rất sắc, quay rất nhanh"),
        ("A thin water jet at several hundred MPa carrying abrasive grains",
         "tia nước nhỏ vài trăm MPa mang hạt mài"),
        ("An electric arc between a wire and the plate", "hồ quang điện giữa dây và tấm"),
        ("An acid that slowly dissolves the plate", "axit ăn mòn tấm từ từ")],
       1,
       "<p><strong>Right.</strong> A very fast jet carries hard grains into the plate. There is almost no heat and no solid tool to wear like a cutter.</p>"
       "<p>Tia nước rất nhanh mang hạt mài cứng đập vào tấm. Hầu như không có nhiệt, không có dụng cụ rắn bị mòn như dao.</p>",
       "<p>A hard cutter is worn by carbon fibres; an arc needs a uniformly conductive work; acid is far too slow for thick plates.</p>"
       "<p>Dao cứng bị sợi carbon mài mòn; hồ quang cần phôi dẫn điện ổn định; axit quá chậm với tấm dày. Gợi ý: đề đòi <em>không nhiệt</em> và <em>không dao cứng</em>.</p>"))

A('<h3>II. Key terms / Thuật ngữ chính</h3>')
A('<p>Đọc lướt bảng một lượt; các mục sau dùng lại đúng những từ này.</p>')
A(glossary())

A('<h3>III. Principle / Nguyên lý</h3>')
A('<p class="tl-meo">🧠 <b>Compress – Jet – Impact · Nén – Phun – Va đập</b></p>')
A(bi_list([
    ("<strong>Compress:</strong> the <strong>intensifier pump</strong> raises water to about 200–400 MPa (reference value).",
     "<strong>Nén:</strong> <strong>bơm tăng áp</strong> đưa nước lên khoảng 200–400 MPa (giá trị tham khảo)."),
    ("<strong>Jet:</strong> water passes a tiny <strong>orifice</strong> (Ø 0.1–0.4 mm); pressure turns into speed.",
     "<strong>Phun:</strong> nước qua <strong>lỗ phun</strong> rất nhỏ (Ø 0,1–0,4 mm); áp suất đổi thành tốc độ."),
    ("<strong>Impact:</strong> the jet hits a very small spot; the local stress exceeds the material strength, so material is removed and the kerf goes deeper.",
     "<strong>Va đập:</strong> tia đập vào một điểm rất nhỏ; ứng suất cục bộ vượt độ bền vật liệu nên vật liệu bị bóc, rãnh sâu dần."),
]))
A(r'''<div class="tl-fx">
<p class="tl-fx-name">Jet velocity / Vận tốc tia (Bernoulli, bỏ qua tổn thất)</p>
<p>$$v \approx \sqrt{\dfrac{2p}{\rho}}$$</p>
<ul class="tl-fx-def">
<li><span class="tl-sym">$v$</span><span>jet velocity · vận tốc tia (m/s)</span></li>
<li><span class="tl-sym">$p$</span><span>water pressure before the orifice · áp suất nước trước lỗ phun (Pa)</span></li>
<li><span class="tl-sym">$\rho$</span><span>density of water · khối lượng riêng của nước, khoảng 1000 kg/m³</span></li>
</ul>
<p class="tl-fx-note">Real jets are a few to ~20 % slower (losses). · Thực tế chậm hơn vài đến ~20 % do tổn thất (tham khảo).</p>
</div>
<details class="tl-details tl-more">
<summary>🧮 Worked example / Ví dụ: how fast is a 300 MPa jet?</summary>
<p>$p = 300\ \text{MPa} = 3\cdot 10^{8}\ \text{Pa}$</p>
<p>$v \approx \sqrt{\dfrac{2\cdot 3\cdot 10^{8}}{1000}} \approx 775\ \text{m/s}$</p>
<p>About 2.3 times the speed of sound in air (340 m/s). Enough for soft materials; hard materials need abrasive.</p>
<p>Khoảng 2,3 lần tốc độ âm thanh trong không khí (340 m/s). Đủ bóc vật liệu mềm; vật liệu cứng phải thêm hạt mài.</p>
</details>''')

A('<h3>IV. WJM and AWJ / Hai biến thể WJM và AWJ</h3>')
A('<p><strong>🔑 Pure water cuts soft materials; abrasive is needed for hard ones.</strong><br><strong>Nước thuần cắt vật liệu mềm; thêm hạt mài mới cắt vật liệu cứng.</strong></p>')
A(bi_list([
    ("<strong>WJM</strong> (water only) cuts soft, thin materials: foam, rubber, paper, food.",
     "<strong>WJM</strong> (chỉ có nước) cắt vật liệu mềm, mỏng: xốp, cao su, giấy, thực phẩm."),
    ("<strong>AWJ:</strong> the fast jet creates suction in the <strong>mixing chamber</strong> and draws in <strong>garnet</strong> (about #80 mesh). The <strong>mixing tube</strong> accelerates the grains.",
     "<strong>AWJ:</strong> tia nước nhanh tạo lực hút trong <strong>buồng trộn</strong>, kéo hạt <strong>garnet</strong> (cỡ khoảng #80 mesh) vào. <strong>Ống trộn</strong> tăng tốc hạt mài."),
]))
A('<!--FIG1-->')
A(bi_list([
    ("In AWJ the <strong>grains</strong> cut: each one erodes a tiny chip (micro-cutting in metals, micro-cracking in stone or glass). Water is only the carrier; garnet is used once.",
     "Trong AWJ, <strong>hạt mài</strong> mới cắt: mỗi hạt bóc một mảnh rất nhỏ (cắt vi mô ở kim loại, nứt vi mô ở đá, kính). Nước chỉ là chất mang; garnet dùng một lần."),
]))
A(video("Principle", "Nguyên lý", "1dk0FxLaDg8",
        "An Introduction to Waterjet Abrasive Cutting Heads", "Cấu tạo đầu cắt tia nước hạt mài",
        "Hennco Waterjet Supply",
        "the path inside the head: orifice → mixing chamber (garnet drawn in) → mixing tube — compare with Figure 1.",
        "đường đi trong đầu cắt: lỗ phun → buồng trộn (garnet bị hút vào) → ống trộn — so với Hình 1."))
A('''<div class="tl-scroll"><table class="tl-table tl-table--bi">
<thead><tr><th>Item / Mục</th><th lang="en">WJM</th><th lang="en">AWJ</th></tr></thead>
<tbody>
<tr><td>Cutting agent · tác nhân</td><td>water · nước</td><td>water + abrasive · nước + hạt mài</td></tr>
<tr><td>Mixing tube · ống trộn</td><td>no · không</td><td>yes, about Ø 0.7–1.2 mm · có, khoảng Ø 0,7–1,2 mm</td></tr>
<tr><td>Materials · vật liệu</td><td>soft, thin · mềm, mỏng</td><td>almost all, incl. hard · hầu hết, cả vật liệu cứng</td></tr>
</tbody></table></div>''')
A(quiz("q2",
       "A stainless-steel plate 15 mm thick must be cut. Which choice is correct?",
       "Cần cắt tấm thép không gỉ dày 15 mm. Phương án nào đúng?",
       [("WJM, because pure water has enough pressure", "WJM, vì nước thuần đủ áp suất"),
        ("Either one; the abrasive only cleans the kerf", "loại nào cũng được; hạt mài chỉ làm sạch rãnh"),
        ("AWJ, because grains are needed to remove metal", "AWJ, vì cần hạt mài để bóc kim loại"),
        ("No water jet can cut steel", "tia nước không cắt được thép")],
       2,
       "<p><strong>Right.</strong> Pure water cannot remove thick metal; the impacting grains make the kerf.</p>"
       "<p>Nước thuần không bóc nổi kim loại dày; hạt mài va đập mới tạo rãnh cắt.</p>",
       "<p>In AWJ the abrasive is the main cutting agent, not a cleaner; and AWJ cuts steel routinely.</p>"
       "<p>Trong AWJ hạt mài là tác nhân bóc chính, không phải để làm sạch; AWJ cắt thép bình thường. Nhìn lại bảng WJM / AWJ.</p>"))

A('<h3>V. Equipment and parameters / Thiết bị và thông số</h3>')
A('<p><strong>🔑 The pump makes pressure, the head makes the jet, the CNC table guides it.</strong><br><strong>Bơm tạo áp, đầu cắt tạo tia, bàn CNC dẫn đường.</strong></p>')
A(bi_list([
    ("<strong>Intensifier pump:</strong> the most expensive part and the one that needs most maintenance.",
     "<strong>Bơm tăng áp:</strong> bộ phận đắt nhất, tốn bảo trì nhất."),
    ("<strong>Cutting head:</strong> orifice, mixing chamber, mixing tube. The mixing tube wears and must be replaced.",
     "<strong>Đầu cắt:</strong> lỗ phun, buồng trộn, ống trộn. Ống trộn mòn dần nên phải thay."),
    ("<strong>CNC table:</strong> usually 2 axes; a 5-axis tilting head can compensate the taper.",
     "<strong>Bàn CNC:</strong> thường 2 trục; đầu nghiêng 5 trục bù được độ côn."),
    ("<strong>Catcher tank:</strong> a water tank under the work that absorbs the energy left in the jet.",
     "<strong>Bể hứng tia:</strong> bể nước dưới phôi, nhận năng lượng còn lại của tia."),
]))
A('''<div class="tl-scroll"><table class="tl-table tl-table--bi">
<thead><tr><th lang="en">Increase… / Tăng…</th><th lang="vi">Effect / Ảnh hưởng</th></tr></thead>
<tbody>
<tr><td lang="en">pressure · áp suất</td><td>faster jet, thicker and faster cuts · tia nhanh hơn, cắt dày hơn, nhanh hơn</td></tr>
<tr><td lang="en">traverse speed · tốc độ chạy đầu cắt</td><td>faster, but more taper and jet lag · nhanh hơn nhưng côn và vệt trễ tăng</td></tr>
<tr><td lang="en">abrasive flow rate · lưu lượng hạt mài</td><td>faster up to a limit, then no gain · cắt nhanh hơn tới một mức, vượt mức thì không có lợi</td></tr>
<tr><td lang="en">stand-off distance · khoảng cách đầu cắt – phôi</td><td>jet spreads, kerf wider and rougher · tia loe, rãnh rộng và nhám hơn</td></tr>
</tbody></table></div>
<details class="tl-details tl-more">
<summary>📊 Typical values / Số liệu điển hình (reference values / giá trị tham khảo, tuỳ máy và vật liệu)</summary>
<table class="tl-table">
<thead><tr><th>Quantity / Đại lượng</th><th>Range / Khoảng</th></tr></thead>
<tbody>
<tr><td>Working pressure · áp suất làm việc</td><td>200–400 MPa (some machines up to ~600)</td></tr>
<tr><td>Orifice · lỗ phun</td><td>Ø 0.1–0.4 mm</td></tr>
<tr><td>Mixing tube · ống trộn</td><td>Ø 0.7–1.2 mm</td></tr>
<tr><td>AWJ kerf width · bề rộng rãnh AWJ</td><td>about 0.8–1.5 mm</td></tr>
<tr><td>Usual tolerance · dung sai thường gặp</td><td>about ±0.1–0.25 mm</td></tr>
<tr><td>AWJ cutting thickness · chiều dày cắt AWJ</td><td>100 mm or more, depending on material · tới 100 mm trở lên, tuỳ vật liệu</td></tr>
</tbody></table>
</details>''')

A('<h3>VI. Cut quality / Chất lượng vết cắt</h3>')
A('<p><strong>🔑 The jet spreads, so the kerf tapers; the jet lags, so the lines curve.</strong><br><strong>Tia loe nên côn; tia trễ nên cong.</strong></p>')
A('<!--FIG2-->')
A(bi_list([
    ("<strong>Taper:</strong> the jet loses energy as it goes deeper, so the bottom of the kerf is narrower than the top.",
     "<strong>Độ côn:</strong> tia mất năng lượng khi đi sâu nên đáy rãnh hẹp hơn miệng."),
    ("<strong>Jet lag:</strong> near the bottom the jet trails behind the head; cut lines curve back, sharp corners get rounded.",
     "<strong>Vệt trễ:</strong> ở gần đáy tia tụt lại sau đầu cắt; vết cắt cong ngược, góc nhọn bị bo."),
    ("Both grow when the head moves <strong>faster</strong>. Slow down where accuracy matters, or tilt the head to compensate the taper.",
     "Cả hai tăng khi đầu cắt chạy <strong>nhanh</strong>. Giảm tốc ở chỗ cần chính xác, hoặc nghiêng đầu cắt để bù côn."),
    ("<strong>Roughness</strong> grows with depth; <strong>striations</strong> are clearest near the bottom.",
     "<strong>Độ nhám</strong> tăng theo chiều sâu; <strong>vết sọc</strong> rõ nhất ở gần đáy."),
]))
A(quiz("q3",
       "A part needs straight, vertical edges with little jet lag. What should be changed?",
       "Chi tiết cần mép thẳng đứng, ít vệt trễ. Nên điều chỉnh gì?",
       [("Raise the traverse speed to finish sooner", "tăng tốc độ chạy đầu cắt cho nhanh xong"),
        ("Move the head farther away so the jet is softer", "đưa đầu cắt ra xa để tia êm hơn"),
        ("Remove the abrasive so pure water cuts smoother", "bỏ hạt mài để nước thuần cắt mịn hơn"),
        ("Lower the traverse speed or use a tilting head", "giảm tốc độ chạy đầu cắt hoặc dùng đầu nghiêng")],
       3,
       "<p><strong>Right.</strong> Moving slowly lets the jet pass the full thickness; a tilting head corrects the taper.</p>"
       "<p>Chạy chậm cho tia kịp xuyên hết chiều dày; đầu nghiêng bù lại độ côn.</p>",
       "<p>Faster travel increases taper and lag; a larger stand-off spreads the jet; without abrasive hard materials are not cut.</p>"
       "<p>Chạy nhanh làm côn và trễ tăng; xa phôi hơn làm tia loe; bỏ hạt mài thì không cắt nổi vật liệu cứng. Nhìn lại Hình 2.</p>"))

A('<h3>VII. Materials, pros and cons / Vật liệu, ưu và nhược</h3>')
A('<h4>1. Materials and surface layer / Vật liệu và lớp bề mặt</h4>')
A(bi_list([
    ("<strong>Cuts well:</strong> steel, aluminium, titanium, stone, tiles, glass, ceramics, composites, rubber, foam.",
     "<strong>Cắt tốt:</strong> thép, nhôm, titan, đá, gạch, kính, gốm, composite, cao su, xốp."),
    ("<strong>Cold cutting:</strong> water carries the heat away, so there is <strong>no HAZ</strong> and residual stress is low.",
     "<strong>Cắt nguội:</strong> nước mang nhiệt đi nên <strong>không có HAZ</strong>, ứng suất dư nhỏ."),
    ("But “no heat” is not “no defect”: taper and jet lag remain, and grains can embed in soft materials.",
     "Nhưng “không nhiệt” chưa phải “không khuyết tật”: vẫn có côn, vệt trễ, và hạt mài có thể găm vào vật liệu mềm."),
]))
A('''<div class="tl-trap">
<h4>Trap / Bẫy: materials that need care · vật liệu cần thận trọng</h4>''')
A(bi_list([
    ("<strong>Tempered glass</strong> shatters because of its internal residual stress.",
     "<strong>Kính tôi</strong> vỡ vụn vì ứng suất dư bên trong."),
    ("<strong>Laminated composites</strong> may delaminate during piercing: pierce in scrap areas or at reduced pressure.",
     "<strong>Composite nhiều lớp</strong> dễ tách lớp lúc khoan mồi: khoan mồi ở vùng phế hoặc giảm áp lúc xuyên."),
    ("<strong>Water-absorbing materials</strong> (particle board, plaster, open-cell foam) swell.",
     "<strong>Vật liệu hút nước</strong> (ván dăm, thạch cao, xốp hở) bị phồng."),
]))
A('</div>')

A('<h4>2. Pros and cons / Ưu và nhược</h4>')
A('''<div class="tl-scroll"><table class="tl-table tl-table--bi">
<thead><tr><th lang="en">Advantages / Ưu điểm</th><th lang="en">Limitations / Nhược điểm</th></tr></thead>
<tbody>
<tr><td>cold cut, no HAZ · cắt nguội, không HAZ</td><td>slower than laser or plasma on thin sheet · chậm hơn laser, plasma với tấm mỏng</td></tr>
<tr><td>metals and non-metals · kim loại lẫn phi kim</td><td>wide kerf, taper · rãnh rộng, có côn</td></tr>
<tr><td>any 2D profile · biên dạng tuỳ ý</td><td>costly, noisy, wet · đắt, ồn, ướt</td></tr>
</tbody></table></div>''')
A('<details class="tl-details tl-more">\n<summary>🏭 Applications / Ứng dụng</summary>')
A(bi_list([
    ("<strong>AWJ:</strong> aircraft composite panels, titanium parts, stone and tile inlays, glass, thick plates in small batches.",
     "<strong>AWJ:</strong> tấm composite máy bay, chi tiết titan, khảm đá và gạch, kính, tấm dày số lượng ít."),
    ("<strong>WJM:</strong> rubber gaskets, foam, paper, and food (cakes, frozen products) — clean and hygienic.",
     "<strong>WJM:</strong> gioăng cao su, xốp, giấy, thực phẩm (bánh, đồ đông lạnh) — sạch, vệ sinh."),
]))
A('</details>')
A(video("In the shop", "Gia công thực tế", "0QldRMYen98",
        "Cutting Composites", "Cắt composite bằng AWJ",
        "OMAXCorp",
        "clean composite edges with no burnt resin — the CFRP plate of the starting problem.",
        "mép composite gọn, nhựa không cháy — đúng tấm CFRP ở tình huống mở bài."))
A(video("In the shop", "Gia công thực tế", "b1Gan91P3aI",
        "KMT Waterjet - Cutting fresh and frozen fish with pure water", "Cắt cá tươi và cá đông lạnh bằng nước thuần",
        "KMTWaterjetCuttingEU",
        "pure water (no abrasive) cutting fresh and frozen fish at about 360 MPa: WJM for soft materials and food.",
        "nước thuần (không hạt mài) cắt cá tươi và đông lạnh ở khoảng 360 MPa: WJM cho vật liệu mềm và thực phẩm."))
A('''<details class="tl-details tl-more">
<summary>⚠️ Safety / An toàn</summary>''')
A(bi_list([
    ("A 300 MPa jet cuts flesh and bone: never put a hand near the jet, even if it “looks weak”.",
     "Tia 300 MPa cắt được thịt và xương: không bao giờ đưa tay gần tia, kể cả khi tia “có vẻ yếu”."),
    ("A cracked high-pressure line or fitting can release a dangerous jet: inspect regularly, keep away from the pump while it runs.",
     "Ống, khớp nối áp cao bị nứt có thể phun tia nguy hiểm: kiểm tra định kỳ, không đứng gần bơm khi chạy."),
    ("The process is loud: wear ear protection. Dispose of abrasive sludge as the workshop rules require.",
     "Tiếng ồn lớn: đeo bảo vệ tai. Bùn hạt mài xử lý theo quy định xưởng."),
]))
A('</details>')

A('<h4>3. Choosing a water jet / Chọn tia nước khi nào</h4>')
A('''<div class="tl-box tl-note">
<p class="tl-label">🧭 When to choose AWJ / Khi nào chọn AWJ</p>''')
A(bi_list([
    ("<strong>Choose AWJ</strong> for heat-sensitive materials, hard non-metals (stone, glass, ceramics), thick plates with free profiles, or frequent material changes.",
     "<strong>Chọn AWJ</strong> khi vật liệu sợ nhiệt, phi kim cứng (đá, kính, gốm), tấm dày biên dạng tuỳ ý, hoặc đổi vật liệu liên tục."),
    ("<strong>Do not choose it</strong> for µm accuracy with polished edges, large batches of thin sheet (laser is faster, cheaper) or very sharp inside corners.",
     "<strong>Không chọn</strong> khi cần chính xác tới µm và mép bóng, tấm mỏng số lượng lớn (laser nhanh, rẻ hơn) hoặc góc trong rất nhọn."),
]))
A('</div>')
A(quiz("q4",
       "Thousands of parts from 1 mm steel sheet, moderate tolerance. Most reasonable choice?",
       "Cắt hàng nghìn chi tiết từ thép tấm dày 1 mm, dung sai vừa phải. Phương án hợp lý nhất?",
       [("Laser: thin sheet in large batches", "laser: tấm mỏng, số lượng lớn"),
        ("AWJ: cold cutting is always better", "AWJ: cắt nguội luôn tốt hơn"),
        ("WJM: the sheet is already thin", "WJM: tấm đã mỏng"),
        ("High-speed milling of each part", "phay cao tốc từng chi tiết")],
       0,
       "<p><strong>Right.</strong> Thin steel does not mind heat; the laser cuts faster and the cost per part is lower.</p>"
       "<p>Tấm mỏng không sợ nhiệt; laser cắt nhanh hơn, chi phí mỗi chi tiết thấp hơn.</p>",
       "<p>Cold cutting matters only when the material fears heat; WJM cannot cut steel; milling each part is slow.</p>"
       "<p>Cắt nguội chỉ là lợi thế khi vật liệu sợ nhiệt; WJM không cắt được thép; phay từng chi tiết chậm. Tự hỏi: số lượng bao nhiêu, vật liệu có sợ nhiệt không?</p>"))
A('''<div class="tl-box tl-note tl-mo-phong" data-mo-phong="gcpt-tia-nuoc">
<p class="tl-label">🧪 Try it / Tự chỉnh: pump pressure and traverse speed</p>
<p><strong>Look at / Nhìn vào:</strong> pressure × 4 → jet velocity × ? Speed up the head until the jet no longer cuts through.</p>
<p>Áp suất gấp 4 thì vận tốc tia gấp mấy? Chạy đầu cắt nhanh dần tới khi tia không cắt thủng.</p>
<p><small>Mô phỏng chưa hiện thì tải lại trang.</small></p>
</div>''')

A('<h3>VIII. Say it back / Trả bài</h3>')
A(r'''<div class="tl-box tl-box--think tl-check">
<p class="tl-label">🎤 Answer aloud, then open / Nói thành lời rồi mới mở</p>
<details class="tl-details"><summary>The water-jet principle and the jet-velocity formula? · Nguyên lý tia nước và công thức vận tốc tia?</summary>
<p>Compress – Jet – Impact; $v \approx \sqrt{2p/\rho}$. / Nén – Phun – Va đập.</p></details>
<details class="tl-details"><summary>The key difference between WJM and AWJ? · Điểm khác quan trọng nhất giữa WJM và AWJ?</summary>
<p>AWJ adds abrasive and a mixing tube; the grains cut metal, stone, glass. / AWJ có hạt mài và ống trộn; hạt mài mới cắt kim loại, đá, kính.</p></details>
<details class="tl-details"><summary>What causes taper and jet lag? How to reduce them? · Độ côn và vệt trễ do đâu, giảm thế nào?</summary>
<p>The jet loses energy with depth. Move slower; tilt the head. / Tia mất năng lượng khi đi sâu. Chạy chậm; nghiêng đầu cắt.</p></details>
<details class="tl-details"><summary>Two pros and two cons of AWJ? · Hai ưu, hai nhược của AWJ?</summary>
<p>Pros: cold cut, many materials. Cons: slower than laser on thin sheet; high cost. / Ưu: cắt nguội, đa vật liệu. Nhược: chậm hơn laser với tấm mỏng; chi phí cao.</p></details>
</div>
<div class="tl-box tl-box--rule tl-keep">
<p class="tl-label">Take away / Mang về</p>
<ul>
<li>Compress – Jet – Impact; $v \approx \sqrt{2p/\rho}$.<br><em>Nén – Phun – Va đập.</em></li>
<li>WJM: soft materials. AWJ: abrasive, cuts almost anything.<br><em>WJM: vật liệu mềm. AWJ: có hạt mài, cắt hầu hết.</em></li>
<li>Taper and jet lag grow with traverse speed.<br><em>Côn và vệt trễ tăng khi chạy nhanh.</em></li>
<li>Cold, no HAZ; slow, noisy, costly.<br><em>Nguội, không HAZ; chậm, ồn, đắt.</em></li>
</ul>
</div>''')

theory = "\n".join(H)
for tag, f in (("<!--FIG1-->", fig1), ("<!--FIG2-->", fig2)):
    assert theory.count(tag) == 1, tag
    theory = theory.replace(tag, f())
(HERE / "theory.html").write_text(theory, encoding="utf8")

# ---------------------------------------------------------------- đề kiểm tra 20 câu
TOPIC = "GCPT-EN Bài 6: Gia công tia nước và tia nước mài (WJM, AWJ)"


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
    Q("In AWJ, what mainly removes material from a hard workpiece?",
      "Trong AWJ, thứ gì chủ yếu bóc vật liệu khỏi phôi cứng?",
      [("The water on its own", "riêng dòng nước"),
       ("Abrasive grains in the jet", "hạt mài trong tia"),
       ("Heat released by the jet", "nhiệt do tia toả ra"),
       ("Electric sparks in the gap", "tia lửa điện ở khe")], 1,
      "Water is only the carrier; the impacting grains erode the material.",
      "Nước chỉ là chất mang; hạt mài va đập mới bóc vật liệu."),
    Q("Water at 300 MPa leaves the orifice (ρ ≈ 1000 kg/m³, no losses). The jet velocity is about…",
      "Nước 300 MPa ra khỏi lỗ phun (ρ ≈ 1000 kg/m³, bỏ qua tổn thất). Vận tốc tia khoảng…",
      [("77 m/s", "77 m/s"),
       ("245 m/s", "245 m/s"),
       ("775 m/s", "775 m/s"),
       ("7750 m/s", "7750 m/s")], 2,
      "v ≈ √(2p/ρ) = √(2 × 3·10⁸ / 1000) ≈ 775 m/s.",
      "v ≈ √(2p/ρ) = √(2 × 3·10⁸ / 1000) ≈ 775 m/s.", "trung-binh"),
    Q("Which rule is correct near a running water-jet machine?",
      "Quy tắc nào đúng khi đứng gần máy tia nước đang chạy?",
      [("Test the jet with a gloved hand", "thử tia bằng tay có găng"),
       ("Stand near the pump to hear faults", "đứng gần bơm để nghe tiếng lạ"),
       ("Ear protection is not needed", "không cần bảo vệ tai"),
       ("Never put a hand near the jet", "không bao giờ đưa tay gần tia")], 3,
      "A high-pressure jet cuts flesh and bone, gloves give no protection; the pump area and the noise are also hazards.",
      "Tia áp cao cắt được thịt và xương, găng tay không bảo vệ được; khu vực bơm và tiếng ồn cũng nguy hiểm."),
    Q("Typical working pressure of an industrial water-jet machine (reference value):",
      "Áp suất làm việc điển hình của máy tia nước công nghiệp (giá trị tham khảo):",
      [("200–400 MPa", "200–400 MPa"),
       ("2–4 MPa", "2–4 MPa"),
       ("20–40 MPa", "20–40 MPa"),
       ("2000–4000 MPa", "2000–4000 MPa")], 0,
      "Usually 200–400 MPa; some machines reach about 600 MPa.",
      "Thường 200–400 MPa; có máy tới khoảng 600 MPa."),
    Q("What is the main job of the intensifier pump?",
      "Nhiệm vụ chính của bơm tăng áp là gì?",
      [("Raise the water pressure", "nâng áp suất nước"),
       ("Mix the abrasive into the water", "trộn hạt mài vào nước"),
       ("Cool the cutting head", "làm mát đầu cắt"),
       ("Collect the used abrasive", "thu gom hạt mài đã dùng")], 0,
      "The intensifier creates the pressure; the abrasive is mixed in the cutting head.",
      "Bơm tăng áp tạo áp suất; hạt mài được trộn ở đầu cắt."),
    Q("The orifice of a water-jet head is usually made of…",
      "Lỗ phun của đầu cắt tia nước thường làm bằng…",
      [("Ordinary mild steel", "thép cacbon thường"),
       ("Sapphire or diamond", "saphia, kim cương"),
       ("Pure soft copper", "đồng nguyên chất"),
       ("Hard nylon plastic", "nhựa nylon cứng")], 1,
      "The orifice must resist a very fast jet, so very hard sapphire or diamond is used.",
      "Lỗ phun phải chịu tia cực nhanh nên dùng saphia hoặc kim cương rất cứng."),
    Q("In AWJ, what does the mixing (focusing) tube do?",
      "Trong AWJ, ống trộn (ống tập trung) làm gì?",
      [("Lowers the pressure before the orifice", "giảm áp suất nước trước lỗ phun"),
       ("Heats the water before cutting", "làm nóng nước trước khi cắt"),
       ("Stores garnet for the next cut", "chứa garnet cho lần cắt sau"),
       ("Speeds up and focuses the grains", "tăng tốc, gom hạt mài")], 3,
      "Grains are drawn into the mixing chamber; the tube accelerates and focuses them.",
      "Hạt mài được hút vào buồng trộn; ống trộn tăng tốc và gom chúng thành tia."),
    Q("The most common abrasive in AWJ is…",
      "Hạt mài phổ biến nhất trong AWJ là…",
      [("Diamond powder", "bột kim cương"),
       ("Steel shot", "bi thép"),
       ("Garnet", "garnet"),
       ("Salt crystals", "tinh thể muối")], 2,
      "Garnet (about #80 mesh) is hard enough and cheap; it is used once.",
      "Garnet (cỡ khoảng #80 mesh) đủ cứng và rẻ; dùng một lần."),
    Q("Pure-water WJM is suitable for…",
      "WJM (nước thuần) phù hợp để cắt…",
      [("Hardened tool steel", "thép dụng cụ đã tôi"),
       ("Thick granite slabs", "tấm đá granite dày"),
       ("Ceramic floor tiles", "gạch gốm lát nền"),
       ("Foam, rubber, food", "xốp, cao su, thực phẩm")], 3,
      "Without abrasive, the jet cuts only soft, thin materials.",
      "Không có hạt mài, tia chỉ cắt được vật liệu mềm, mỏng."),
    Q("What is the catcher tank for?",
      "Bể hứng tia dùng để làm gì?",
      [("Absorb the jet's leftover energy", "hấp thụ năng lượng dư của tia"),
       ("Store new abrasive for the head", "chứa hạt mài mới cho đầu cắt"),
       ("Feed clean water to the pump", "cấp nước sạch cho bơm"),
       ("Keep the workpiece warm", "giữ ấm phôi khi cắt")], 0,
      "After passing the workpiece, the jet still has energy; the water in the tank absorbs it.",
      "Sau khi xuyên phôi, tia vẫn còn năng lượng; nước trong bể hấp thụ nó."),
    Q("In a typical AWJ cut, the kerf is…",
      "Ở vết cắt AWJ thông thường, rãnh cắt…",
      [("Wider at the bottom than at the top", "đáy rộng hơn miệng"),
       ("Wider at the top than at the bottom", "miệng rộng hơn đáy"),
       ("Exactly the same width everywhere", "rộng đều tuyệt đối"),
       ("Wider in the middle than at the ends", "giữa rộng hơn hai đầu")], 1,
      "The jet loses energy with depth, so the bottom is narrower: this is taper.",
      "Tia mất năng lượng khi đi sâu nên đáy hẹp hơn: đó là độ côn."),
    Q("If the traverse speed is increased, …",
      "Nếu tăng tốc độ chạy đầu cắt thì…",
      [("jet lag decreases", "vệt trễ giảm"),
       ("the bottom gets smoother", "đáy vết cắt mịn hơn"),
       ("taper and lag increase", "côn và trễ tăng"),
       ("the kerf has no taper at all", "rãnh hết hẳn côn")], 2,
      "Moving faster gives the jet less time to cut through, so taper and lag grow.",
      "Chạy nhanh làm tia ít thời gian xuyên hết chiều dày nên côn và trễ tăng.", "trung-binh"),
    Q("If the stand-off distance is too large, …",
      "Nếu khoảng cách đầu cắt – phôi quá lớn thì…",
      [("the jet spreads; the kerf is wider and rougher", "tia loe; rãnh rộng, nhám hơn"),
       ("the kerf becomes narrower and smoother", "rãnh cắt hẹp hơn và mịn hơn"),
       ("the jet gets faster at the workpiece", "tia nhanh hơn khi tới mặt phôi"),
       ("the pump pressure rises by itself", "áp suất của bơm tự tăng lên")], 0,
      "Far from the head, the jet spreads and loses energy.",
      "Xa đầu cắt, tia loe ra và mất năng lượng.", "trung-binh"),
    Q("Raising the abrasive flow rate beyond a certain level…",
      "Tăng lưu lượng hạt mài vượt quá một mức nhất định thì…",
      [("always doubles the cutting speed", "luôn làm tốc độ cắt gấp đôi"),
       ("makes the cut hot", "làm vết cắt nóng lên"),
       ("removes the taper completely", "làm hết hẳn độ côn"),
       ("gives no further benefit", "không còn có lợi thêm")], 3,
      "More abrasive helps only up to a limit; beyond it there is no gain.",
      "Thêm hạt mài chỉ có lợi tới một mức; vượt mức thì không có lợi thêm.", "trung-binh"),
    Q("Why does water-jet cutting leave no heat-affected zone (HAZ)?",
      "Vì sao cắt tia nước không để lại vùng ảnh hưởng nhiệt (HAZ)?",
      [("The workpiece is preheated beforehand", "phôi được nung nóng từ trước"),
       ("The machine works in a vacuum", "máy làm việc trong chân không"),
       ("It is mechanical; water carries heat away", "bóc cơ học; nước mang nhiệt đi"),
       ("The pump freezes the workpiece", "bơm làm đông lạnh phôi")], 2,
      "Material is removed mechanically by impact, and the water carries the small heat away.",
      "Vật liệu bị bóc cơ học do va đập, nước mang phần nhiệt nhỏ đi.", "trung-binh"),
    Q("Which material easily shatters when cut by AWJ?",
      "Vật liệu nào dễ vỡ vụn khi cắt bằng AWJ?",
      [("Mild steel plate", "thép tấm thường"),
       ("Tempered glass", "kính tôi"),
       ("Aluminium plate", "nhôm tấm"),
       ("Granite slab", "tấm đá granite")], 1,
      "Tempered glass holds internal residual stress and shatters.",
      "Kính tôi có ứng suất dư bên trong nên vỡ vụn."),
    Q("When piercing a laminated composite with AWJ, the main risk is…",
      "Khi khoan mồi composite nhiều lớp bằng AWJ, rủi ro chính là…",
      [("burnt edges", "mép bị cháy"),
       ("magnetized fibres", "sợi bị nhiễm từ"),
       ("delamination", "tách lớp"),
       ("a large HAZ", "HAZ lớn")], 2,
      "Pierce in scrap areas or at reduced pressure to avoid delamination.",
      "Khoan mồi ở vùng phế hoặc giảm áp lúc xuyên để tránh tách lớp.", "trung-binh"),
    Q("Thousands of parts, 1 mm steel sheet, moderate tolerance. Best process?",
      "Hàng nghìn chi tiết, thép tấm 1 mm, dung sai vừa. Công nghệ hợp lý nhất?",
      [("Abrasive water jet", "tia nước mài"),
       ("Laser cutting", "cắt laser"),
       ("Pure water jet", "tia nước thuần"),
       ("Ultrasonic machining", "gia công siêu âm")], 1,
      "Thin steel is not heat-sensitive; laser is faster and cheaper per part.",
      "Thép mỏng không sợ nhiệt; laser nhanh hơn, rẻ hơn trên mỗi chi tiết.", "trung-binh"),
    Q("A 12 mm CFRP plate needs a curved profile with no burnt resin. Best process?",
      "Tấm CFRP dày 12 mm cần biên dạng cong, nhựa không được cháy. Công nghệ hợp lý nhất?",
      [("AWJ", "tia nước mài"),
       ("Laser cutting", "cắt laser"),
       ("Plasma cutting", "cắt plasma"),
       ("Wire EDM", "cắt dây EDM")], 0,
      "AWJ cuts cold, so the resin does not burn; laser and plasma burn it, and wire EDM works poorly on CFRP: the resin matrix is an insulator.",
      "AWJ cắt nguội nên nhựa không cháy; laser và plasma làm cháy nhựa, cắt dây EDM kém trên CFRP vì nhựa nền cách điện.", "trung-binh"),
    Q("Typical AWJ kerf width (reference value):",
      "Bề rộng rãnh cắt AWJ điển hình (giá trị tham khảo):",
      [("0.01–0.02 mm", "0,01–0,02 mm"),
       ("5–10 mm", "5–10 mm"),
       ("20–30 mm", "20–30 mm"),
       ("0.8–1.5 mm", "0,8–1,5 mm")], 3,
      "The kerf is about the mixing-tube size, roughly 0.8–1.5 mm.",
      "Rãnh cắt cỡ đường kính ống trộn, khoảng 0,8–1,5 mm."),
]

assert len(QS) == 20
cnt = [sum(q["answer"] == i for q in QS) for i in range(4)]
assert cnt == [5, 5, 5, 5], cnt

exam = {
    "title": "Kiểm tra: Water Jet and Abrasive Water Jet Machining (WJM, AWJ) — 20 câu song ngữ",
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
               "lesson_title": "Bài 6. Water Jet and Abrasive Water Jet Machining (WJM, AWJ) — "
                               "Gia công tia nước và tia nước mài"},
    "theory_title": "Water Jet Machining · Gia công tia nước",
    "theory_subtitle": "Key terms · Principle · WJM vs AWJ · Cut quality · Pros & cons · 20-question test",
    "theory_html": theory,
    "worked_examples": [],
    "exam": exam,
    "raster_images": [],
}
(HERE / "bundle.json").write_text(json.dumps(bundle, ensure_ascii=False, indent=1), encoding="utf8")
print("đã ghi theory.html", len(theory), "ký tự; bundle.json", len(QS), "câu, đáp án a–d:", cnt)
