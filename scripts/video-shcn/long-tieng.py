# Long tieng cho video thong bao SHCN da render: moi canh co "loi_doc" trong kich ban -> giong doc (edge-tts,
# giong neural vi-VN, mien phi, khong can khoa) dat dung moc canh trong <id>.meta.json, tron voi tieng bao goc.
#   ~/.venvs/video-thi-nghiem/bin/python scripts/video-shcn/long-tieng.py <kich-ban.json> [--kiem] [--giong HoaiMy|NamMinh]
# (30/11/2026: NamMinh bi dich vu tu choi / treo -> mac dinh HoaiMy; Bash sandbox chan websocket -> chay o tab terminal)
#     --kiem   chi sinh giong + bao do dai tung canh so voi khung canh (khong ghep)
# Ban khong giong giu o ra/<id>-khong-giong.mp4; chay lai luon ghep tu ban do (khong chong 2 lop giong).
# Can: dung.py da render ra/<id>.mp4 + <id>.meta.json; pip install edge-tts trong venv video-thi-nghiem.
import asyncio, hashlib, json, os, shutil, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
RA = os.path.join(HERE, "..", "video-thi-nghiem", "ra")
LECH = 0.35        # giong vao sau khi canh bat dau 0,35 s (de the dau kip hien)
DEM_CUOI = 0.4     # chua 0,4 s im truoc khi sang canh sau
TOC_TOI_DA = 1.15  # neu giong dai hon khung canh: tang toc toi 15 %, qua nua thi bao loi -> rut loi doc
RATE = "+5%"


def dur(p):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p],
                       capture_output=True, text=True, check=True)
    return float(r.stdout.strip())


async def tts(text, voice, out, lan=3):
    import edge_tts
    for i in range(lan):
        try:
            await asyncio.wait_for(edge_tts.Communicate(text, voice, rate=RATE).save(out), 40)
            return
        except Exception as e:  # dich vu doi luc dong ket noi -> thu lai
            if i == lan - 1:
                raise
            print(f"  thử lại giọng ({type(e).__name__})"); await asyncio.sleep(2)


def main(argv):
    kb_path = argv[0]; kiem = "--kiem" in argv
    voice = "vi-VN-%sNeural" % (argv[argv.index("--giong") + 1] if "--giong" in argv else "HoaiMy")
    kb = json.load(open(kb_path, encoding="utf-8")); cid = kb["id"]
    meta = json.load(open(os.path.join(RA, cid + ".meta.json"), encoding="utf-8"))
    goc = os.path.join(RA, cid + "-khong-giong.mp4"); mp4 = os.path.join(RA, cid + ".mp4")
    if not os.path.exists(goc):
        shutil.copy(mp4, goc)
    elif os.path.getmtime(mp4) > os.path.getmtime(goc) + 5 and not kiem:
        # dung.py vua render lai -> ban moi la ban khong giong
        shutil.copy(mp4, goc)
    moc = meta["canh"]; tong = meta["duration_s"]
    keys = [c["key"] for c in kb["canh"]]
    tmp = os.path.join(RA, cid + "-giong"); os.makedirs(tmp, exist_ok=True)
    doan, loi = [], 0
    for i, c in enumerate(kb["canh"]):
        s = c.get("loi_doc")
        if not s:
            continue
        bd = moc[c["key"]] + LECH
        kt = (moc[keys[i + 1]] if i + 1 < len(keys) else tong) - DEM_CUOI
        khung = kt - bd
        h = hashlib.sha1(f"{voice}|{RATE}|{s}".encode()).hexdigest()[:10]
        f = os.path.join(tmp, f"{c['key']}-{h}.mp3")   # bo nho dem: loi doc khong doi thi khong goi lai dich vu
        if not (os.path.exists(f) and os.path.getsize(f) > 1000):
            asyncio.run(tts(s, voice, f))
        d = dur(f); toc = max(1.0, d / khung)
        tt = "OK" if toc == 1.0 else ("tăng tốc %.2f×" % toc if toc <= TOC_TOI_DA else "LỖI quá dài")
        if toc > TOC_TOI_DA:
            loi += 1
        print(f"[{c['key']}] giọng {d:.1f}s / khung {khung:.1f}s → {tt}")
        doan.append((f, bd, toc))
    if loi:
        print(f"{loi} LỖI — rút lời đọc cảnh quá dài rồi chạy lại"); return 1
    if kiem:
        print("lồng tiếng: OK (chưa ghép)"); return 0
    # tron: tieng bao goc nho lai (0.35) + cac doan giong dat dung moc
    args = ["ffmpeg", "-y", "-v", "error", "-i", goc]
    for f, _, _ in doan:
        args += ["-i", f]
    loc = ["[0:a]volume=0.35[nen]"]
    for j, (_, bd, toc) in enumerate(doan, 1):
        ms = int(bd * 1000)
        tempo = f"atempo={toc:.3f}," if toc > 1.0 else ""
        loc.append(f"[{j}:a]{tempo}aresample=44100,adelay={ms}|{ms},volume=1.0[g{j}]")
    loc.append("[nen]" + "".join(f"[g{j}]" for j in range(1, len(doan) + 1))
               + f"amix=inputs={len(doan) + 1}:duration=first:normalize=0,alimiter=limit=0.95[a]")
    args += ["-filter_complex", ";".join(loc), "-map", "0:v", "-map", "[a]", "-c:v", "copy",
             "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart", mp4]
    subprocess.run(args, check=True)
    os.utime(goc)   # ban goc moi hon ban da long -> lan sau khong tuong mp4 da long la ban render moi
    print(f"xong {mp4} {os.path.getsize(mp4) / 1e6:.2f} MB · {len(doan)} đoạn giọng ({voice})")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
