#!/usr/bin/env python3
"""Kiểm cấu trúc theory.html của bài lý thuyết tương tác. Dùng: lint_theory.py <theory.html>"""
import re, sys
h = open(sys.argv[1], encoding="utf8").read()
err, warn = [], []
if re.search(r"<script\b|<style\b", h, re.I): err.append("có <script>/<style> (bị validate chặn)")
if re.search(r"\son\w+\s*=", h, re.I): err.append("có thuộc tính on*=")
if re.search(r"\\\[|\\\]|\\textbf\{|\\includegraphics", h): err.append("còn sót LaTeX thô")
if h.count("$") % 2: err.append("số dấu $ lẻ")
if re.search(r"<p\b[^>]*>\s*[-•●▪]\s", h): err.append('<p> mở bằng "-"/"•" (bị đổi thành bullet)')
if re.search(r"\.{4,}", h): warn.append('có chuỗi "...." (bị xoá khi hiển thị)')
for t in ("details", "div", "figure", "table", "svg", "ul", "p"):
    o = len(re.findall(rf"<{t}\b", h)); c = len(re.findall(rf"</{t}>", h))
    if o != c: err.append(f"<{t}> mở {o} ≠ đóng {c}")
if not re.search(r"<h3\b", h): err.append("không có <h3> mốc I., II.… (Ôn ngay không cuộn được)")
ids = re.findall(r'\bid="([^"]+)"', h)
dup = {i for i in ids if ids.count(i) > 1}
if dup: err.append(f"id trùng: {sorted(dup)}")
if "<img" in h: warn.append("có <img> — ảnh phải .webp ≤150 KB, qua Storage")
for i, qz in enumerate(re.split(r'(?=<div class="tl-quiz")', h)[1:], 1):
    seg = qz.split("</div>\n</div>")[0] if "</div>\n</div>" in qz else qz
    # Chỉ <label> mới là phương án; link phụ (vd. nút "Mở bộ Flashcard" dùng lại class tl-opt tl-ok)
    # không được tính là đáp án thứ hai — báo giả này từng chặn đăng 7 chương AVCN (20/10/2026).
    ok = len(re.findall(r'<label[^>]*class="tl-opt tl-ok"', seg))
    no = len(re.findall(r'<label[^>]*class="tl-opt tl-no"', seg))
    if ok != 1: err.append(f"quiz #{i}: có {ok} đáp án tl-ok (cần đúng 1)")
    if no < 1: err.append(f"quiz #{i}: không có đáp án tl-no")
    ins = re.findall(r'<input type="radio" name="([^"]+)" id="([^"]+)">\s*<label for="([^"]+)"', seg)
    if any(a[1] != a[2] for a in ins): err.append(f"quiz #{i}: for/id không khớp")
    if len({a[0] for a in ins}) > 1: err.append(f"quiz #{i}: nhiều name trong một quiz")
    if "tl-fb--ok" not in seg or "tl-fb--no" not in seg: err.append(f"quiz #{i}: thiếu .tl-fb--ok/--no")
if not re.search(r"Trả bài", h): warn.append('thiếu mục "Trả bài" trước bài tập')
if "tl-box--exp" not in h: warn.append("chưa có thí nghiệm/ví dụ (.tl-box--exp)")
# Mỗi ý một dòng (thầy chốt 7/10/2026): không ghép nhiều ý bằng " · " trong <li>/<p> (trừ <svg>, bảng)
_txt = re.sub(r"<svg.*?</svg>|<table.*?</table>", "", h, flags=re.S)
for m in re.finditer(r"<(?:li|p)[^>]*>([^<]*(?:<(?!/?(?:li|p)\b)[^>]*>[^<]*)*?)</(?:li|p)>", _txt, flags=re.S):
    if m.group(1).count(" · ") >= 1 and "🔑" in m.group(1) or m.group(1).count(" · ") >= 2:
        warn.append("ghép nhiều ý bằng \" · \" (mỗi ý một dòng): " + re.sub(r"<[^>]+>|\s+", " ", m.group(1)).strip()[:70])
# 🔑 chỉ một ý, ngắn
for m in re.finditer(r"🔑([^<]*(?:<(?!/p)[^>]*>[^<]*)*)</p>", h):
    if len(re.sub(r"<[^>]+>|\$[^$]*\$", "", m.group(1)).split()) > 14:
        warn.append("dòng 🔑 quá dài (>14 chữ): " + re.sub(r"<[^>]+>", "", m.group(1)).strip()[:60])
# --- Ba kiểm tra theo kế hoạch cải tiến lý thuyết 12/12/2026 (chỉ cảnh báo) ---
def _sau_details(pos):  # đang nằm trong ô <details> (thu gọn) hay không
    return h.count("<details", 0, pos) - h.count("</details>", 0, pos) > 0
def _chu(s):
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", s)).strip()
# M3: dòng mục tiêu đầu tiên mở bằng / chứa công thức; mục tiêu quá 6 dòng
_mt = re.search(r'Mục tiêu.*?</p>\s*<ul>(.*?)</ul>', h, flags=re.S)
if _mt:
    _li = re.findall(r"<li>(.*?)</li>", _mt.group(1), flags=re.S)
    if _li and "$" in _li[0]:
        warn.append("M3: dòng mục tiêu đầu có công thức — viết câu đời thường, công thức để dòng sau: " + _chu(_li[0])[:60])
    if len(_li) > 6:
        warn.append(f"M3: mục tiêu {len(_li)} dòng (nên 3–5)")
# M2: hộp công thức không có dòng thay số trong 60 chữ hiện ngay sau hộp
for m in re.finditer(r'<div class="tl-fx">', h):
    i, d = m.end(), 1
    while d and i < len(h):
        a, b = h.find("<div", i), h.find("</div>", i)
        if b < 0: break
        if 0 <= a < b: d, i = d + 1, a + 4
        else: d, i = d - 1, b + 6
    sau = re.split(r"<h3\b", h[i:], maxsplit=1)[0]
    sau = re.sub(r"<details.*?</details>|<svg.*?</svg>", " ", sau, flags=re.S)
    w = _chu(sau).split()[:60]
    if not re.search(r"[=≈]\s*\$?\s*-?\d", " ".join(w)) and not re.search(r"\d[^$]*\$?\s*[=≈]", " ".join(w)):
        ten = re.search(r'tl-fx-name">(.*?)</p>', h[m.end():i])
        warn.append("M2: hộp công thức chưa có ví dụ thay số ngay sau: " + (_chu(ten.group(1))[:50] if ten else "?"))
# M1: đề câu hỏi nhắc "bảng" mà bảng gần nhất phía trên đang nằm trong ô thu gọn
for m in re.finditer(r'<div class="tl-quiz"', h):
    de = _chu(h[max(0, m.start() - 500):m.start()].split("</div>")[-1])
    if re.search(r"\bbảng (trên|ở trên|số liệu|vừa|đo)", de, flags=re.I):
        tb = h.rfind("<table", 0, m.start())
        if tb >= 0 and _sau_details(tb) and not _sau_details(m.start()):
            warn.append("M1: câu hỏi dùng số trong bảng đang thu gọn — ghi số ngay trong đề: " + de[-60:])
if "tl-table--data" not in h: warn.append("chưa có bảng Câu trong đề / Dữ liệu / Kiến thức (.tl-table--data)")
fig = len(re.findall(r'<figure class="fig"', h))
print(f"{len(h)/1024:.1f} KB · {fig} hình · {len(re.findall('tl-quiz', h))} quiz · {len(re.findall('<details', h))} details")
for w in warn: print("⚠", w)
for e in err: print("✗", e)
sys.exit(1 if err else 0)
