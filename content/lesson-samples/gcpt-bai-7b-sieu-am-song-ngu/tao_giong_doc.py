#!/usr/bin/env python3
"""Sinh mp3 giọng neural (Azure) cho mọi nút 🔊 của Bài 7b — dùng lại hàm của skill soan-bai-avcn.
Chạy từ gốc repo: python3 content/lesson-samples/gcpt-bai-7b-sieu-am-song-ngu/tao_giong_doc.py
rồi dựng lại build.py để nút có data-tl-audio. File đã có thì bỏ qua."""
import json, pathlib, sys
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[2]
sys.path.insert(0, str(ROOT / ".claude/skills/soan-bai-avcn/scripts"))
import tao_giong_doc as t  # noqa: E402

OUT = ROOT / "public/assets/gcpt/bai-7b/audio"
MAN = OUT.parent / "audio.json"

def main():
    env = t.doc_env()
    if not env.get("AZURE_SPEECH_KEY"):
        sys.exit("Thiếu AZURE_SPEECH_KEY trong .env.local")
    endpoint = env.get("AZURE_SPEECH_ENDPOINT") or \
        f"https://{env.get('AZURE_SPEECH_REGION', 'southeastasia')}.tts.speech.microsoft.com/cognitiveservices/v1"
    texts = t.gom_chuoi(HERE / "theory.html")
    OUT.mkdir(parents=True, exist_ok=True)
    man = json.loads(MAN.read_text(encoding="utf-8")) if MAN.exists() else {}
    moi = 0
    for text, giong in texts:
        v = t.giong_cua(env, giong)
        f = OUT / t.ten_file(text, v)
        if not f.exists():
            f.write_bytes(t.tong_hop(text, v, "-10%", env, endpoint))
            moi += 1
        man[text] = f.name
    MAN.write_text(json.dumps(man, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"{len(texts)} chuỗi, sinh mới {moi} → {OUT}")

if __name__ == "__main__":
    main()
