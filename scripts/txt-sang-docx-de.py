#!/usr/bin/env python3
"""Dựng file .docx đề chuẩn (cho scripts/upload-exam-docx.mts) từ de.txt do agent chep-de chép từ PDF.

    PATH=/usr/bin:$PATH /usr/bin/python3 scripts/txt-sang-docx-de.py <thu-muc-de>   # đọc de.txt → ghi de_thachlab.docx

de.txt theo dạng Azota (PHẦN I/II/III, "Câu n.", `*` trước phương án/ý đúng, "Đáp án:" ở Phần III,
công thức trong $…$). Dòng `[[HINH: fig-N.png]]` (đứng riêng hoặc sau "A. ") → chèn ảnh inline
cùng đoạn; ảnh đã nằm trong thư mục đề, nén ≤1200px trước khi gọi.
"""
import os
import re
import subprocess
import sys

from docx import Document
from docx.shared import Cm

d = sys.argv[1]
src = os.path.join(d, "de.txt")
out = os.path.join(d, "de_thachlab.docx")
doc = Document()
HINH = re.compile(r"\[\[HINH:\s*([^\]]+?)\s*\]\]")
miss = []
for line in open(src, encoding="utf-8").read().splitlines():
    line = line.rstrip()
    if not line.strip():
        continue
    p = doc.add_paragraph()
    pos = 0
    for m in HINH.finditer(line):
        if m.start() > pos:
            p.add_run(line[pos:m.start()])
        f = os.path.join(d, m.group(1))
        if os.path.exists(f) and os.path.getsize(f) > 150_000:
            # ảnh đăng DB ≤150 KB (AGENTS.md) → JPEG 80, rộng ≤1200px
            j = os.path.splitext(f)[0] + ".nen.jpg"
            for q in ("80", "65", "50", "40"):
                subprocess.run(["sips", "-Z", "1200", "-s", "format", "jpeg", "-s", "formatOptions", q, f, "--out", j],
                               check=True, capture_output=True)
                if os.path.getsize(j) <= 150_000:
                    break
            f = j
        if os.path.exists(f):
            p.add_run().add_picture(f, width=Cm(9))
        else:
            miss.append(m.group(1))
        pos = m.end()
    if pos < len(line):
        p.add_run(line[pos:])
doc.save(out)
print(f"→ {out}" + (f"  (THIẾU ẢNH: {', '.join(miss)})" if miss else ""))
sys.exit(1 if miss else 0)
