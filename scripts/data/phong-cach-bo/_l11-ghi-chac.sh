#!/bin/bash
# Ghi nhóm CHẮC của mọi đợt l11-* (đã qua kiem-code) vào question_bank + exams.
# Tự chờ tới 22h; chỉ ghi trong 22h–6h; nghỉ 60 s giữa đợt (mỗi đợt ≤90 câu).
cd "$(dirname "$0")/../../.." || exit 1
LOG=scripts/logs/l11-ghi-chac-$(date +%Y%m%d-%H%M).log
mkdir -p scripts/logs
trong_gio() { h=$(date +%H); [ "$h" -ge 22 ] || [ "$h" -lt 6 ]; }
until trong_gio; do echo "chờ 22h… $(date +%H:%M)"; sleep 300; done
for d in $(ls scripts/data/phong-cach-bo | grep '^l11-' | grep -v cd193-194); do
  trong_gio || { echo "HẾT GIỜ (6h) — dừng trước $d" | tee -a "$LOG"; break; }
  echo "=== $d $(date +%H:%M:%S)" | tee -a "$LOG"
  npx tsx scripts/ap-dung-phong-cach-bo.mts "$d" --apply 2>&1 | grep -v "character metrics" | tail -12 | tee -a "$LOG"
  sleep 60
done
echo "=== DRY-RUN LẠI $(date +%H:%M:%S)" | tee -a "$LOG"
for d in $(ls scripts/data/phong-cach-bo | grep '^l11-'); do
  echo "$d $(npx tsx scripts/ap-dung-phong-cach-bo.mts "$d" 2>&1 | grep -oE 'Sẽ ghi [0-9]+')" | tee -a "$LOG"
done
echo "XONG $(date +%H:%M:%S) log: $LOG" | tee -a "$LOG"
