# Kiểm tự động một bộ câu chùm tình huống (cau-final.json + gan-nhan.json do soan.py sinh). Không ghi gì.
#   python3 .claude/skills/soan-cau-chum-tinh-huong/kiem.py scripts/data/nap-ngan-hang-vl12/tinh-huong-cN
# Thoát mã 1 nếu có LỖI; CẢNH BÁO chỉ in ra để xem.
import json, os, re, sys
from collections import Counter

d = sys.argv[1] if len(sys.argv) > 1 else "."
cau = json.load(open(os.path.join(d, "cau-final.json")))
nhan = json.load(open(os.path.join(d, "gan-nhan.json")))
grade = os.environ.get("VL_GRADE", "12")
topics_file = os.environ.get("VL_TOPICS", f"scripts/data/nap-ngan-hang-vl{grade}/chu-de-lop{grade}.json")
topics = {t["name"] for t in json.load(open(topics_file))["topics"]} if os.path.exists(topics_file) else None
loi, canh = [], []
E = lambda k, m: loi.append(f"LỖI  {k}: {m}")
W = lambda k, m: canh.append(f"CẢNH {k}: {m}")
txt = lambda s: re.sub(r"<[^>]+>", " ", s or "")

# 1. chùm liền nhau, cùng dan, 2–4 câu
seen, prev = set(), None
for q in cau:
    g = q.get("nhom")
    if not g or not q.get("dan"): E(q["key"], "thiếu dan/nhom")
    if g != prev and g in seen: E(q["key"], f"chùm {g} không liền nhau")
    seen.add(g); prev = g
for g, n in Counter(q["nhom"] for q in cau).items():
    dans = {q["dan"] for q in cau if q["nhom"] == g}
    if len(dans) > 1: E(g, "các câu trong chùm có dan khác nhau")
    if not 2 <= n <= 4: W(g, f"chùm có {n} câu (nên 2–4)")
# câu đầu chùm không được noiCauTruoc
first = {}
for q in cau:
    first.setdefault(q["nhom"], q["key"])
    if q.get("noiCauTruoc") and first[q["nhom"]] == q["key"]: E(q["key"], "câu đầu chùm không thể dùng kết quả câu trước")

for q in cau:
    k, t, ex = q["key"], q["type"], q.get("explanation", "")
    n = nhan.get(k)
    if not n: E(k, "thiếu nhãn gan-nhan.json")
    elif topics is not None and n["topic"] not in topics: E(k, f"chủ đề không có trong {topics_file}: {n['topic']}")
    if n and n.get("difficulty") not in ("de", "trung-binh", "kho"): E(k, "difficulty phải de/trung-binh/kho")
    if t == "multiple_choice":
        if len(q["options"]) != 4: E(k, "không đủ 4 phương án")
        if re.search(r"^\s*[A-D][.)]", txt(" ".join(q["options"])) ): W(k, "phương án mang nhãn A./B. trong chữ (E1)")
        m = re.findall(r"Chọn ([A-D])\.", ex)
        if not m or m[-1] != "ABCD"[q["answer"]]: E(k, f"'Chọn X.' trong lời giải không khớp answer={'ABCD'[q['answer']]}")
        L = [len(txt(o)) for o in q["options"]]
        if L[q["answer"]] == max(L) and L.count(max(L)) == 1 and max(L) - sorted(L)[-2] >= 3: W(k, f"đáp án đúng dài nhất {L} (B6)")
    elif t == "true_false":
        st = q["statements"]
        if len(st) != 4: E(k, "không đủ 4 ý")
        key = "".join("Đ" if s["answer"] else "S" for s in st)
        ex_key = "".join("Đ" if v == "Đúng" else "S" for _, v in re.findall(r"([abcd])\) (Đúng|Sai)\.", ex))
        if key != ex_key: E(k, f"khoá Đ/S {key} ≠ lời giải {ex_key}")
        if key in ("ĐĐĐĐ", "SSSS"): E(k, "4 ý cùng đáp án (B8)")
    elif t == "short_answer":
        a = str(q["answer"])
        if len(a) > 4 or not re.fullmatch(r"-?[0-9]+(,[0-9]+)?", a): E(k, f"đáp số '{a}' sai định dạng (≤4 ký tự, dấu phẩy)")
        if "làm tròn" not in txt(q["question"]): W(k, "đề chưa ghi yêu cầu làm tròn (B10)")
        if f"Đáp số: {a}" not in txt(ex): E(k, f"dòng 'Đáp số: {a}' không có trong lời giải")
    # KaTeX: chữ Việt có dấu trong chỉ số không bọc \text
    for f in re.findall(r"\$[^$]*\$", q.get("question", "") + ex + q.get("dan", "") + json.dumps(q.get("statements", []), ensure_ascii=False) + " ".join(q.get("options", []))):
        if re.search(r"_\{?[^}\\$ ]*[à-ỹđÀ-ỸĐ]", f) and "\\text" not in f: E(k, f"chữ Việt trong chỉ số chưa bọc \\text: {f[:40]}")
    allq = json.dumps(q, ensure_ascii=False).replace("\\\\", "\\")
    if any(re.search(r"(?<!\\)%", f) for f in re.findall(r"\$[^$]*\$", allq)): E(k, "% trong $…$ phải viết \\%")

# mẫu Đ/S lặp, phân bố đáp án ABCD
pats = Counter("".join("Đ" if s["answer"] else "S" for s in q["statements"]) for q in cau if q["type"] == "true_false")
for p, n in pats.items():
    if n > 1: W(p, f"{n} câu Đ/S cùng mẫu — đổi thứ tự ý (đổi cả lời giải)")
pos = Counter("ABCD"[q["answer"]] for q in cau if q["type"] == "multiple_choice")
print("Đáp án ABCD:", dict(pos), "· loại câu:", dict(Counter(q["type"] for q in cau)), "·", len(set(q["nhom"] for q in cau)), "chùm")
print("\n".join(loi + canh) or "Không có lỗi/cảnh báo.")
sys.exit(1 if loi else 0)
