#!/usr/bin/env python3
"""Dựng 40 đề KIỂM TRA TỪ VỰNG Chapter 1–3 AVCN (thầy yêu cầu 3/12/2026): mỗi sinh viên một đề khác nhau.

Mỗi đề 30 câu / 20 phút:
  - 10 câu Chapter 1 (20 từ ⭐: kỹ sư, ngành, động từ nghề)
  - 10 câu Chapter 2 (20 từ ⭐ + 3 thiết bị an toàn ⭐⭐ có ảnh)
  - 10 câu Chapter 3 — CHỈ từ vựng dụng cụ (15 dụng cụ ⭐ + tool kit + 6 thiết bị xưởng ⭐⭐)
Mỗi đề bốc từ, kiểu hỏi (định nghĩa→từ · nghĩa Việt→từ · ảnh→từ · từ→nghĩa Việt), phương án nhiễu và vị trí đáp án
theo hạt giống riêng → 40 đề khác nhau, đáp án rải đều a–d. Nhiễu lấy trong cùng chương, loại cặp gần nghĩa (CAM).

Chạy: python3 content/lesson-samples/avcn-kiem-tra-c1-c3/build.py  → exams.json + xem-truoc.html
"""
import html, json, pathlib, random, re, sys

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[2]
sys.path.insert(0, str(ROOT / ".claude/skills/soan-bai-avcn/scripts"))
from build_kiem_tra_tu_vung import clean_vi  # noqa: E402

SO_DE = 40
TOPIC = "AVCN: Kiểm tra từ vựng Chapter 1–3"

# Cặp KHÔNG được làm nhiễu cho nhau (gần nghĩa → hai đáp án đúng)
CAM = {frozenset(p) for p in [
    ("general safety sign", "fire safety sign"), ("hazard sign", "prohibition sign"),
    ("pliers", "diagonal cutters"), ("pliers", "wire strippers"), ("diagonal cutters", "wire strippers"),
    ("wrench", "tool kit"), ("design", "invent"), ("invent", "improve"), ("test", "assess"),
    ("manufacturing", "hardware"), ("electrical engineering", "electronics engineering"),
    ("safety gloves", "dorsal belt"), ("safety helmet", "safety shoes"),
    ("tire changer", "tire levers"), ("tire changer", "wheel balancer"), ("trolley jack", "vehicle lift"),
    ("eyewash station", "first-aid kit"), ("overexertion", "sprain"),
    ("qualified", "degree"), ("manufacturing", "invent"), ("safety harness", "dorsal belt"),
    ("mandatory sign", "safety gloves"), ("safety harness", "safety helmet"), ("fire safety sign", "fire extinguisher"),
    ("wrench", "slip-joint pliers"), ("pliers", "utility knife"),
]}
# Ảnh dễ hiểu sai (ảnh minh hoạ khái niệm, không phải vật) → không hỏi ảnh→từ
ANH_BO = {"apprentice", "locker room", "confined areas", "sprain", "hardware", "tool kit",
          "general safety sign", "fire safety sign",
          # kiem-code 3/12: ảnh có chữ lộ đáp án / sai vật / có vật thừa cũng là đáp án
          "screwdriver", "protective apron", "first-aid kit", "eyewash station", "air compressor",
          "safety harness", "fire extinguisher", "mandatory sign"}
# 10/12: wheel-balancer có cuộn thước đỏ (= tape measure) + lốp; tire-changer cảnh xưởng rối, máy chiếm phần nhỏ;
# phillips là hình vector khó nhận ở 240px; trolley-jack có búa nhỏ ở nền (chỉ đổi khi claw hammer là nhiễu)
# → cùng ngày đã thay ảnh mới (IMG_MOI, tên file mới vì ảnh cache 30 ngày; nguồn trong credits.json) nên hỏi lại bằng ảnh
ANH_DOI_VI: set[str] = set()
IMG_MOI = {"phillips screwdriver": "phillips-2", "tape measure": "tape-measure-2", "trolley jack": "trolley-jack-2",
           "wheel balancer": "wheel-balancer-2", "tire changer": "tire-changer-2", "protective mask": "mask-2",
           "hazard sign": "sign-hazard-2", "prohibition sign": "sign-prohibition-2"}
EN_SUA = {"phillips screwdriver": "Phillips screwdriver", "paint-sprayer": "paint sprayer"}
# Chapter 1 chỉ hỏi chữ (ảnh minh hoạ khái niệm)
VI_SUA = {"hazard sign": "biển cảnh báo nguy hiểm", "general safety sign": "biển chỉ dẫn an toàn (lối thoát, cứu thương)"}


def load(ch: int) -> dict:
    return json.load(open(next(ROOT.glob(f"content/lesson-samples/avcn-chapter-{ch}-*/data/bai.json"))))


def items() -> dict[int, list[dict]]:
    out = {}
    b1, b2, b3 = load(1), load(2), load(3)
    w1 = [t for c in b1["tu_vung"] for t in c["tu"]]
    w2 = [t for c in b2["tu_vung"] for t in c["tu"]]
    w2 += [t for t in b2["tu_vung_them"] if t["term"] in ("fire extinguisher", "first-aid kit", "eyewash station")]
    # Chapter 3: cụm 2–4 (dụng cụ) + tool kit + thiết bị xưởng ⭐⭐ (bỏ từ đồng nghĩa spanner, side cutters, measuring tape)
    w3 = [t for c in b3["tu_vung"][1:] for t in c["tu"]] + [t for t in b3["tu_vung"][0]["tu"] if t["term"] == "tool kit"]
    w3 += [t for t in b3["tu_vung_them"] if t["term"] in
           ("flashlight", "air compressor", "trolley jack", "wheel balancer", "tire changer", "vehicle lift")]
    for ch, ws in ((1, w1), (2, w2), (3, w3)):
        lst = []
        for t in ws:
            vi = VI_SUA.get(t["term"], clean_vi(t["vi"]))
            img = None
            if ch > 1 and t.get("img") and t["term"] not in ANH_BO:
                p = ROOT / f"public/assets/avcn/chapter-{ch}/{IMG_MOI.get(t['term'], t['img'])}.webp"
                if p.exists():
                    img = f"/assets/avcn/chapter-{ch}/{p.stem}.webp"
            d = t.get("def")
            # định nghĩa chứa chữ của đáp án (bỏ qua "safety sign": nhiễu nhóm biển cũng là biển) (A hammer… ↔ claw hammer) → không hỏi kiểu định nghĩa
            if d and any(len(w) > 3 and re.search(rf"\b{re.escape(w[:5])}", d, re.I)
                         for w in re.split(r"[\s-]+", t["term"]) if w not in ("safety", "sign")):
                d = None
            lst.append({"term": EN_SUA.get(t["term"], t["term"]), "def": d, "vi": vi, "img": img, "ch": ch})
        out[ch] = lst
    return out


def credit(img: str) -> str:
    """Dòng ghi tác giả dưới ảnh (CC BY/BY-SA bắt buộc; ảnh public domain/CC0 không ghi)."""
    ch, key = re.search(r"chapter-(\d+)/([^/]+)\.webp", img).groups()
    c = next((x for x in json.load(open(ROOT / f"public/assets/avcn/chapter-{ch}/credits.json")) if x["key"] == key), None)
    if not c or not c["license"].startswith("CC BY"):
        return ""
    au = re.split(r"\s*[(@]", c["author"])[0].strip()
    return f"<br><small>Ảnh: {html.escape(au)}, {c['license']}, Wikimedia Commons</small>"


def clash(a: str, b: str) -> bool:
    a, b = a.lower(), b.lower()
    return a == b or a in b or b in a or frozenset((a, b)) in CAM


def build_exam(n: int, pool: dict[int, list[dict]]) -> dict:
    rng = random.Random(31000 + n)
    chosen: list[tuple[dict, str]] = []
    for ch in (1, 2, 3):
        words = rng.sample(pool[ch], 10)
        for w in words:
            kinds = ["vi"] + (["def"] if w["def"] else []) + (["img", "img"] if w["img"] else []) + ["nghia"]
            chosen.append((w, rng.choice(kinds)))
    rng.shuffle(chosen)
    pos = [i % 4 for i in range(len(chosen))]
    rng.shuffle(pos)
    qs = []
    for (w, kind), k in zip(chosen, pos):
        same = [x for x in pool[w["ch"]] if not clash(x["term"], w["term"])]
        if kind == "nghia":  # nhiễu là nghĩa Việt: không trùng/chứa nhau
            same = [x for x in same if not clash(x["vi"], w["vi"])]
        # nhóm biển báo: nhiễu cũng là biển (không đoán được chỉ nhờ chữ "sign")
        if w["term"].endswith(" sign") and kind != "nghia":
            same = [x for x in same if x["term"].endswith(" sign")]
        rng.shuffle(same)
        wrong, heads = [], {w["vi"].split()[0].lower()} if kind == "nghia" else set()
        for x in same:  # kiểu nghĩa Việt: không để nhiễu trùng chữ đầu (3 nhiễu "kìm…" → đoán bằng loại trừ)
            h = x["vi"].split()[0].lower()
            if kind == "nghia" and h in heads:
                continue
            # rà 10/12: hai nhiễu cùng gốc ("screwdriver" + "Phillips screwdriver") → SV loại cả cặp, còn 2 phương án
            # (lọc sau shuffle nên không đổi chuỗi ngẫu nhiên — chỉ 17 câu dính lỗi đổi một nhiễu)
            if kind != "nghia" and any(x["term"].lower() in y["term"].lower() or y["term"].lower() in x["term"].lower() for y in wrong):
                continue
            heads.add(h)
            wrong.append(x)
            if len(wrong) == 3:
                break
        assert len(wrong) == 3, (w["term"], kind)
        # nhiễu không được gần nghĩa với nhau đến mức trùng chữ
        if kind == "nghia":
            right, opts = w["vi"], [x["vi"] for x in wrong]
            q = f"What does <strong>{w['term']}</strong> mean?"
            why = f"<strong>{w['term']}</strong> = {w['vi']}."
        else:
            right, opts = w["term"], [x["term"] for x in wrong]
            if kind == "def":
                q = f"Which word matches this definition?<br><em>{w['def']}</em>"
            elif kind == "vi" or w["term"] in ANH_DOI_VI:
                # ảnh rối/có vật thừa → hỏi bằng nghĩa Việt (đổi sau khi bốc nên không đổi chuỗi ngẫu nhiên)
                q = f"Which English word means <strong>“{w['vi']}”</strong>?"
            else:
                q = (f'What is this called in English?<br><img src="{w["img"]}" alt="" width="240">'
                     + credit(w["img"]))
            why = f"<strong>{w['term']}</strong> = {w['vi']}."
        opts.insert(k, right)
        qs.append({"type": "multiple_choice", "question": q, "options": opts, "answer": k, "explanation": why,
                   "topic": TOPIC, "form": "ly_thuyet", "difficulty": "de"})
    return {"title": f"Kiểm tra từ vựng Chapter 1–3 – Đề {n:02d}", "topic": TOPIC, "difficulty": "de",
            "duration_minutes": 20, "subject_code": "avcn", "questions": qs}


def main():
    pool = items()
    print({ch: len(v) for ch, v in pool.items()}, "ảnh:", sum(1 for v in pool.values() for w in v if w["img"]))
    exams = [build_exam(n, pool) for n in range(1, SO_DE + 1)]
    sigs = {json.dumps([q["question"] for q in e["questions"]]) for e in exams}
    assert len(sigs) == SO_DE, "có đề trùng"
    for e in exams:
        cnt = [sum(q["answer"] == i for q in e["questions"]) for i in range(4)]
        assert max(cnt) <= 8, cnt
        for q in e["questions"]:
            assert len(set(q["options"])) == 4, q
    json.dump(exams, open(HERE / "exams.json", "w"), ensure_ascii=False, indent=1)
    # bản xem trước cho thầy / kiem-code
    h = ['<!doctype html><meta charset="utf-8"><title>Xem trước 40 đề</title><style>body{font:16px system-ui;max-width:760px;margin:auto;padding:16px}'
         'img{max-width:240px;display:block;margin:6px 0}.ok{color:#15803d;font-weight:600}h2{margin-top:40px;border-top:2px solid #333}</style>']
    for e in exams:
        h.append(f"<h2>{html.escape(e['title'])}</h2>")
        for i, q in enumerate(e["questions"], 1):
            q2 = q["question"].replace('src="/assets', f'src="{ROOT}/public/assets')
            h.append(f"<p><b>Câu {i}.</b> {q2}<br>" + "<br>".join(
                f'<span class="{"ok" if j == q["answer"] else ""}">{"abcd"[j]}. {html.escape(o)}</span>'
                for j, o in enumerate(q["options"])) + "</p>")
    (HERE / "xem-truoc.html").write_text("\n".join(h))
    print(f"{len(exams)} đề × {len(exams[0]['questions'])} câu → exams.json, xem-truoc.html")


if __name__ == "__main__":
    main()
