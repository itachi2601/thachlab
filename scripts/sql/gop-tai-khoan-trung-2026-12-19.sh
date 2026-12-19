#!/bin/bash
# Sinh 2 file chạy từ thân chung gop-tai-khoan-trung-2026-12-19.than.sql:
#   gop-tai-khoan-trung-2026-12-19.sql      chạy thật (commit, rồi in số liệu bước h)
#   gop-tai-khoan-trung-2026-12-19-thu.sql  chạy thử (raise exception chứa số liệu → toàn bộ giao dịch huỷ)
set -euo pipefail
D="$(cd "$(dirname "$0")" && pwd)"
B="$D/gop-tai-khoan-trung-2026-12-19"
TONG_KET="json_build_object(
  'ket_qua', (select json_agg(json_build_object('buoc', buoc, 'bang', bang, 'so', so) order by buoc, bang)
              from (select buoc, bang, sum(so) so from ket_qua group by buoc, bang) k),
  'rp', (select json_agg(json_build_object('chinh', left(chinh::text, 8), 'mua', season_id,
              'chinh_truoc', rp_chinh_truoc, 'phu_truoc', rp_phu_truoc, 'sau', rp_sau) order by chinh, season_id) from rp_kq))"
{
  echo "-- FILE SINH TỰ ĐỘNG từ gop-tai-khoan-trung-2026-12-19.than.sql (bash scripts/sql/gop-tai-khoan-trung-2026-12-19.sh). Bản CHẠY THẬT."
  cat "$B.than.sql"
  echo
  echo "commit;"
  echo
  echo "select $TONG_KET as tong_ket;"
} > "$B.sql"
{
  echo "-- FILE SINH TỰ ĐỘNG từ gop-tai-khoan-trung-2026-12-19.than.sql (bash scripts/sql/gop-tai-khoan-trung-2026-12-19.sh). Bản CHẠY THỬ: không ghi gì."
  cat "$B.than.sql"
  echo
  echo "do \$\$ begin raise exception 'CHAY_THU_KHONG_GHI %', $TONG_KET; end \$\$;"
  echo "rollback;"
} > "$B-thu.sql"
echo "Đã sinh: $B.sql và $B-thu.sql"
