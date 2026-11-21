#!/usr/bin/env python3
"""Dựng theory.html (hình SVG + số phút) và bundle.json cho CNC Giới thiệu xưởng. Chạy: python3 build.py"""
import json, pathlib, re, math
from svg_lib import RED, BLUE, ORG, GRN, wrap

HERE = pathlib.Path(__file__).resolve().parent
PHUT = 13  # điền theo lint_do_dai.py


def T(x, y, s, c="currentColor", size=15, anchor="middle", w="700"):
    return f'<text x="{x}" y="{y}" fill="{c}" font-size="{size}" font-weight="{w}" text-anchor="{anchor}">{s}</text>'


def box(x, y, w, h, c="currentColor", fill="none"):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="8" fill="{fill}" stroke="{c}" stroke-width="2.5"/>'


def ln(x1, y1, x2, y2, c="currentColor", w=2.5, dash=""):
    d = f' stroke-dasharray="{dash}"' if dash else ""
    return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{c}" stroke-width="{w}"{d}/>'


def dot(x, y, c, r=6):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}"/>'


def arrow(pid, x1, y1, x2, y2, c, w=3):
    return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{c}" stroke-width="{w}" marker-end="url(#{pid})"/>'


def defs(pid, c):
    return (f'<defs><marker id="{pid}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" '
            f'markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="{c}"/></marker></defs>')




def fig1_svg():
    b = defs("cnx-a", "currentColor")
    b += box(15, 8, 390, 46, ORG) + T(210, 28, "8 máy · điều khiển FANUC 21 (WinNC)", ORG, 15) + T(210, 46, "xem tem máy để biết thông số", "currentColor", 12, "middle", "600")
    b += box(15, 76, 185, 70, BLUE) + T(107, 104, "Concept Turn 55", BLUE, 15) + T(107, 124, "TIỆN · trục X, Z", "currentColor", 14, "middle", "600")
    b += box(220, 76, 185, 70, GRN) + T(312, 104, "Concept Mill 55", GRN, 15) + T(312, 124, "PHAY · trục X, Y, Z", "currentColor", 14, "middle", "600")
    b += arrow("cnx-a", 107, 54, 107, 74, "currentColor", 2.5) + arrow("cnx-a", 312, 54, 312, 74, "currentColor", 2.5)
    b += box(15, 170, 185, 62, BLUE) + T(107, 196, "CNC CƠ BẢN", BLUE, 15) + T(107, 217, "2 tuần · lập trình tay", "currentColor", 13, "middle", "600")
    b += box(220, 170, 185, 62, GRN) + T(312, 196, "CNC NÂNG CAO", GRN, 15) + T(312, 217, "lập trình CAM", "currentColor", 13, "middle", "600")
    b += arrow("cnx-a", 202, 201, 218, 201, "currentColor", 2.5)
    return wrap("0 0 420 244", "Xưởng CNC và hai học phần", b,
                "Hình 1. Tám máy gồm tiện Turn 55 và phay Mill 55; học tay trước, CAM sau, cùng trên hệ FANUC 21.")


def fig2_svg():
    b = defs("cnx-b", "currentColor")
    rows = [("1. Đọc bản vẽ", "currentColor"), ("2. Viết chương trình", BLUE), ("3. Mô phỏng trên WinNC", GRN),
            ("4. Gá phôi · cài dao · đặt gốc", ORG), ("5. Chạy thử rồi chạy thật", RED), ("6. Đo và ghi lại", "currentColor")]
    for i, (t, c) in enumerate(rows):
        y = 8 + 52 * i
        b += box(30, y, 360, 38, c) + T(210, y + 25, t, c, 15)
        if i < 5:
            b += arrow("cnx-b", 210, y + 38, 210, y + 50, "currentColor", 2.5)
    return wrap("0 0 420 320", "Vòng làm việc sáu bước ở xưởng CNC", b,
                "Hình 2. Vòng sáu bước: bản vẽ, chương trình, mô phỏng, gá và cài dao, chạy thử, đo.")


src = (HERE / "theory.src.html").read_text(encoding="utf8")
html = (src.replace("__FIG1__", fig1_svg()).replace("__FIG2__", fig2_svg()).replace("__PHUT__", str(PHUT)))
(HERE / "theory.html").write_text(html, encoding="utf8")

MC = "multiple_choice"
qs = []
txt = lambda s: re.sub(r"<[^>]+>", "", s)
for blk in re.findall(r'<div class="tl-quiz">(.*?)<div class="tl-fb tl-fb--no">', html, re.S):
    qm = re.search(r'<p>(.*?)</p>', blk, re.S)
    opts = re.findall(r'<label[^>]*class="tl-opt (tl-ok|tl-no)">[A-D]\. (.*?)</label>', blk, re.S)
    fb = re.search(r'<div class="tl-fb tl-fb--ok"><p>(.*?)</p></div>', blk, re.S)
    if len(opts) != 4 or not qm:
        continue
    qs.append({"type": MC, "question": txt(qm.group(1)), "options": [txt(o[1]) for o in opts],
               "answer": [o[0] for o in opts].index("tl-ok"), "explanation": txt(fb.group(1)) if fb else ""})
bundle = {
    "schema": "thachlab.lesson-bundle/v1",
    "theory_html": html,
    "worked_examples": [],
    "exam": {"title": "Kiểm tra nhanh — Giới thiệu xưởng CNC", "duration_minutes": 8, "questions": qs},
}
(HERE / "bundle.json").write_text(json.dumps(bundle, ensure_ascii=False, indent=1), encoding="utf8")
print("ok", len(html), "bytes;", len(qs), "cau")
