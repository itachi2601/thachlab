#!/usr/bin/env python3
# Dựng BẢN NGANG 16:9 (render.py --ngang) cho cả kho clip, chạy song song N tiến trình. CHƯA CHẠY — chờ thầy duyệt (bước 5
# KE-HOACH-TRINH-CHIEU-VIDEO-NGANG.md). Không tải lên Storage, không ghi kho; chỉ ra ra/<id>-ngang.mp4.
#   /usr/bin/python3 scripts/video-thi-nghiem/dung-ngang-ca-kho.py --dry             # liệt kê việc, không dựng
#   /usr/bin/python3 scripts/video-thi-nghiem/dung-ngang-ca-kho.py -j 4 [--chi a,b] [--gioi-han 20]
# - Bỏ qua clip đã dựng (có ra/<id>-ngang.ok, ghi sau khi render thoát 0); dựng lại: xoá file .ok hoặc --lai.
# - Lỗi một clip không dừng cả lô; clip lỗi xoá mp4 dở. Log: scripts/logs/dung-ngang-<giờ>.log (mỗi clip một dòng) +
#   scripts/logs/dung-ngang/<clip>.log (đầu ra render). Chạy lại sau lỗi: tự bỏ qua clip đã xong.
# - Mỗi tiến trình ~1 lõi (numpy+ffmpeg); máy 8 lõi → -j 4 để còn chừa; 251 clip × ~3 phút ≈ vài giờ với -j 4 (đo bằng 4 clip thử).
# - Máy làm việc: KHÔNG ghi DB nên không bị luật sau-22h; vẫn nên chạy đêm vì chiếm CPU.
import argparse, importlib, os, subprocess, sys, time
from concurrent.futures import ThreadPoolExecutor, as_completed
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
sys.path.insert(0, HERE)
ap = argparse.ArgumentParser()
ap.add_argument("-j", type=int, default=4); ap.add_argument("--dry", action="store_true"); ap.add_argument("--lai", action="store_true")
ap.add_argument("--chi", default=""); ap.add_argument("--gioi-han", type=int, default=0)
a = ap.parse_args(); a.j = max(1, min(a.j, 6))
ten = sorted(f[:-3] for f in os.listdir(os.path.join(HERE, "clips")) if f.endswith(".py") and not f.startswith("_"))
if a.chi: ten = [t for t in ten if t in set(a.chi.split(","))]
RA = os.path.join(HERE, "ra"); os.makedirs(RA, exist_ok=True)
LOGD = os.path.join(ROOT, "scripts", "logs"); os.makedirs(os.path.join(LOGD, "dung-ngang"), exist_ok=True)
def clip_id(t):  # id mp4 nằm trong CLIP["id"]; import chạy cả _kiem_so() nên clip hỏng lộ ngay
    return importlib.import_module("clips." + t).CLIP["id"]
viec, hong = [], []
for t in ten:
    try: cid = clip_id(t)
    except AttributeError: continue   # module phụ (vd bay_chung) không có CLIP
    except BaseException as e: hong.append((t, repr(e)[:150])); continue
    ok = os.path.join(RA, cid + "-ngang.ok")
    if a.lai and os.path.exists(ok): os.remove(ok)
    if not os.path.exists(ok): viec.append((t, cid))
if a.gioi_han: viec = viec[:a.gioi_han]
print(f"tổng {len(ten)} clip · cần dựng {len(viec)} · hỏng khi nạp {len(hong)} · song song {a.j}")
for t, e in hong: print("  ✗ nạp lỗi", t, e)
if a.dry:
    for t, cid in viec: print("  ", t, "→", cid + "-ngang.mp4")
    sys.exit(0)
logf = open(os.path.join(LOGD, time.strftime("dung-ngang-%Y%m%d-%H%M.log")), "a", buffering=1)
def ghi(s): print(s, flush=True); logf.write(s + "\n")
for t, e in hong: ghi(f"NAP-LOI {t} {e}")
def lam(v):
    t, cid = v; t0 = time.time()
    with open(os.path.join(LOGD, "dung-ngang", t + ".log"), "w") as lf:
        r = subprocess.run([sys.executable, os.path.join(HERE, "render.py"), t, "--ngang"], stdout=lf, stderr=subprocess.STDOUT, cwd=ROOT)
    mp4 = os.path.join(RA, cid + "-ngang.mp4")
    if r.returncode == 0 and os.path.exists(mp4): open(os.path.join(RA, cid + "-ngang.ok"), "w").close(); st = "OK"
    else:
        st = f"LOI({r.returncode})"
        if os.path.exists(mp4): os.remove(mp4)
    return f"{st} {t} {cid} {time.time()-t0:.0f}s " + (f"{os.path.getsize(mp4)//1024}KB" if st == "OK" else "")
dem = {"OK": 0, "LOI": 0}
with ThreadPoolExecutor(a.j) as ex:
    fs = [ex.submit(lam, v) for v in viec]
    for i, f in enumerate(as_completed(fs), 1):
        s = f.result(); dem["OK" if s.startswith("OK") else "LOI"] += 1; ghi(f"[{i}/{len(viec)}] {s}")
ghi(f"XONG ok={dem['OK']} loi={dem['LOI']} nap-loi={len(hong)}")
