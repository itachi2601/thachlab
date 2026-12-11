#!/usr/bin/env bash
# Đăng 8 bộ luyện tập HSG 9 đã rà 11/12/2026 (64 câu, 2×kiem-code) vào mục luyen_tap của bài. Chỉ ghi mục luyen_tap.
# Chạy trên Mac: bash scripts/dang-luyen-tap-hsg9-dot5.sh --yes   (không --yes: chỉ in danh sách)
set -euo pipefail
PAIRS_ARG="${2:-}"
cd "$(dirname "$0")/.."
PAIRS="${PAIRS_ARG:-cd00-ky-nang-nen:160 cd01-cong-va-cong-suat:161 cd02-dong-nang-the-nang-co-nang:166 cd05-cong-suat-dien-joule-lenz:165 cd10-luc:155 cd11-co-hoc-chat-luu:154 cd13-chuyen-dong-va-do-thi:162 cd15-am-thanh:150}"
for p in $PAIRS; do
  cd_="${p%%:*}"; id="${p##*:}"; f="content/hsg9/$cd_/luyen-tap/bundle.json"
  [ -f "$f" ] || { echo "thiếu $f"; exit 1; }
  if [ "${1:-}" = "--yes" ]; then
    echo "== $id $cd_"; npx tsx scripts/upload-lesson.mts "$f" --lesson "$id" --target luyen_tap
  else
    echo "sẽ đăng $f → bài $id"
  fi
done
