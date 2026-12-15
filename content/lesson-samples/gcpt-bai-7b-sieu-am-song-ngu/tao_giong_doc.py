#!/usr/bin/env python3
"""Bài 7b: gọi script chung của skill soan-bai-song-ngu (giọng Microsoft Azure). Chạy từ gốc repo."""
import pathlib, subprocess, sys
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[2]
sys.exit(subprocess.call([sys.executable, str(ROOT / ".claude/skills/soan-bai-song-ngu/scripts/tao_giong_doc.py"),
                          str(HERE), "--asset", "gcpt/bai-7b", *sys.argv[1:]]))
