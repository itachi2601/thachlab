#!/usr/bin/env python3
"""Sinh mp3 giọng Microsoft Azure (neural) cho mọi nút 🔊 của MỘT bài song ngữ — dùng lại hàm của skill soan-bai-avcn.

Chạy từ gốc repo, SAU khi đã dựng theory.html một lần:
  python3 .claude/skills/soan-bai-song-ngu/scripts/tao_giong_doc.py content/lesson-samples/<bai> --asset gcpt/bai-7b
  python3 content/lesson-samples/<bai>/build.py      # dựng lại: speak() đọc audio.json → gắn data-tl-audio
Ghi public/assets/<asset>/audio/<sha1[:10]>.mp3 + public/assets/<asset>/audio.json (chuỗi → tên file).
File đã có thì bỏ qua (chạy lại không tốn hạn mức). Khoá: AZURE_SPEECH_KEY, AZURE_SPEECH_REGION trong .env.local
(checkout chính; worktree có symlink qua `npm run dev`/predev hoặc cp). Giọng: AZURE_SPEECH_VOICE (mặc định
en-US-AriaNeural) hoặc --giong en-US-GuyNeural. Không in khoá.
"""
import argparse, json, pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / ".claude/skills/soan-bai-avcn/scripts"))
import tao_giong_doc as t  # noqa: E402


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("thu_muc_bai")
    ap.add_argument("--asset", required=True, help="thư mục dưới public/assets, vd gcpt/bai-7b")
    ap.add_argument("--giong", help="tên giọng Azure, mặc định AZURE_SPEECH_VOICE hoặc en-US-AriaNeural")
    ap.add_argument("--toc-do", default="-10%")
    ap.add_argument("--dry-run", action="store_true")
    a = ap.parse_args()

    bai = pathlib.Path(a.thu_muc_bai).resolve()
    texts = t.gom_chuoi(bai / "theory.html")
    env = t.doc_env()
    print(f"{len(texts)} chuỗi, {sum(len(x) for x, _ in texts)} ký tự")
    if a.dry_run:
        return
    if not env.get("AZURE_SPEECH_KEY"):
        sys.exit("Thiếu AZURE_SPEECH_KEY trong .env.local")
    endpoint = env.get("AZURE_SPEECH_ENDPOINT") or \
        f"https://{env.get('AZURE_SPEECH_REGION', 'southeastasia')}.tts.speech.microsoft.com/cognitiveservices/v1"
    out = ROOT / "public/assets" / a.asset / "audio"
    man_f = out.parent / "audio.json"
    out.mkdir(parents=True, exist_ok=True)
    man = json.loads(man_f.read_text(encoding="utf-8")) if man_f.exists() else {}
    moi = 0
    for text, giong in texts:
        v = a.giong or t.giong_cua(env, giong)
        f = out / t.ten_file(text, v)
        if not f.exists():
            f.write_bytes(t.tong_hop(text, v, a.toc_do, env, endpoint))
            moi += 1
        man[text] = f.name
    man_f.write_text(json.dumps(man, ensure_ascii=False, indent=1), encoding="utf-8")
    kb = sum(p.stat().st_size for p in out.glob("*.mp3")) / 1024
    print(f"Sinh mới {moi}, tổng {len(man)} chuỗi, {kb:.0f} KB → {out}")


if __name__ == "__main__":
    main()
