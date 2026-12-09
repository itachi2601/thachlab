#!/bin/bash
# Ghi các câu "de_xuat" (quyết theo nhóm) của mọi đợt l12-* vào question_bank + exams. Chạy 22h–6h. Nghỉ 10 s giữa đợt.
cd "$(dirname "$0")/../../../.." || exit 1
LOG=scripts/logs/quyet-nhom-l12-ghi-db-$(date +%Y%m%d-%H%M).log
for d in $(ls scripts/data/phong-cach-bo | grep '^l12-'); do
  [ -f "scripts/data/phong-cach-bo/$d/duyet/phan-hoi.json" ] || continue
  true
  echo "=== $d $(date +%H:%M:%S)" | tee -a "$LOG"
  npx tsx scripts/ap-dung-phong-cach-bo.mts "$d" --apply 2>&1 | grep "K.t qu. ghi\|.i chi.u\|Sao l" | tee -a "$LOG"; sleep 3
  npx tsx scripts/ap-dung-phong-cach-bo.mts "$d" --apply --duyet 2>&1 | grep -v "archived\|tr. t. l\|character metrics" | tail -40 | tee -a "$LOG"
  sleep 10
done
echo "XONG $(date +%H:%M:%S) log: $LOG" | tee -a "$LOG"
