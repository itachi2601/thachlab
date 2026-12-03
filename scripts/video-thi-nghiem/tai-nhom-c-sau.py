"""Sau khi tải một clip nhóm C: bổ sung tieu_de_hop/nhan/nhin_vao vào kho (lấy từ khung), trỏ khung về URL mới;
với tn-l10-dong-nang-the-nang-03 chép khối video sang kho + khung tn-l10-co-nang-bao-toan-03."""
import json, sys
tn = sys.argv[1]
K = "content/thi-nghiem/"
def doc(p): return open(p, encoding="utf-8").read()
def ghi(p, s): open(p, "w", encoding="utf-8").write(s)
khung = json.loads(doc(f"{K}video-khung/{tn}.json"))
kho_s = doc(f"{K}{tn}.json"); kho = json.loads(kho_s); v = kho["video"]
kiem = next((o.get("kiem") for o in khung["o"] if o["khoa"] == "gia_thuyet" and o.get("kiem")), None)
v.setdefault("tieu_de_hop", "Xem thí nghiệm dựng lại")
if not v.get("nhan") or v["nhan"] == "video": v["nhan"] = khung["ten"]
if not v.get("nhin_vao") and kiem: v["nhin_vao"] = kiem
v.setdefault("nguon", "tự dựng (mô phỏng)")
def dat_video(path_kho, video):
    """Thay/chèn khối "video" bằng chữ, giữ định dạng phần còn lại của kho (thụt lề 1)."""
    s = doc(path_kho); khoi = ' "video": ' + json.dumps(video, ensure_ascii=False, indent=1).replace("\n", "\n ")
    i = s.find('\n "video": {')
    if i >= 0:
        j = s.index("{", i); sau = 0
        for k in range(j, len(s)):
            sau += {"{": 1, "}": -1}.get(s[k], 0)
            if sau == 0: break
        s = s[:i + 1] + khoi + s[k + 1:]
    else:
        e = s.rstrip().rindex("}"); s = s[:e].rstrip() + ",\n" + khoi + "\n}\n"
    d = json.loads(s); assert d["video"] == video
    ghi(path_kho, s)
dat_video(f"{K}{tn}.json", v)
ds = [tn] + (["tn-l10-co-nang-bao-toan-03"] if tn == "tn-l10-dong-nang-the-nang-03" else [])
if len(ds) > 1:
    v2 = dict(v); k2 = json.loads(doc(f"{K}{ds[1]}.json")); 
    v2["nhan"] = json.loads(doc(f"{K}video-khung/{ds[1]}.json"))["ten"]
    dat_video(f"{K}{ds[1]}.json", v2)
for t in ds:
    p = f"{K}video-khung/{t}.json"; s = doc(p); d = json.loads(s)
    s = s.replace(json.dumps(d["video"]), json.dumps(v["mp4"]), 1).replace(json.dumps(d.get("poster", "")), json.dumps(v["poster"]), 1) if d.get("poster") else s.replace(json.dumps(d["video"]), json.dumps(v["mp4"]), 1)
    d2 = json.loads(s); assert d2["video"] == v["mp4"], t
    ghi(p, s); print(f"{t}: kho + khung -> {v['mp4']}")
