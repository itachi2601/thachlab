#!/bin/bash
# Tải 7 clip mô phỏng nhóm C (hộp vi_du, 2/12/2026) lên lesson-clips + ghi `video` vào kho (thầy đã duyệt làm, KHÔNG trả kho).
# chaotruot dùng cho 2 hộp: tải theo tn-l10-dong-nang-the-nang-03 rồi chép khối video sang tn-l10-co-nang-bao-toan-03.
# Dùng: bash scripts/video-thi-nghiem/tai-nhom-c.sh [tn-id ...]   (BAN=2 nếu dựng lại cùng ngày)
cd "$(dirname "$0")/../.."
LO=(tn-l12-noinang-03 tn-l12-phanbach-03 tn-l10-luc-can-luc-nang-04 tn-l10-ctbdd-02 tn-l10-huongtam-01
  tn-l10-dong-nang-the-nang-03 tn-l11-cuong-do-dong-dien-03)
[ $# -gt 0 ] && LO=("$@")
LOI=()
for TN in "${LO[@]}"; do
  MP4="scripts/video-thi-nghiem/ra/$TN.mp4"
  [ -f "$MP4" ] || { echo "LOI $TN: thieu $MP4"; LOI+=("$TN"); continue; }
  ok=0
  for k in 1 2 3 4; do
    echo "== $TN lan $k"
    if npx tsx scripts/tai-clip-len-storage.mts "$MP4" --tn "$TN" --toi-da 55 ${BAN:+--ban $BAN} --apply; then ok=1; break; fi
    sleep 5
  done
  [ $ok = 1 ] || { echo "LOI $TN"; LOI+=("$TN"); continue; }
  /usr/bin/python3 scripts/video-thi-nghiem/tai-nhom-c-sau.py "$TN" || LOI+=("$TN-sau")
done
for TN in "${LO[@]}" tn-l10-co-nang-bao-toan-03; do u=$(/usr/bin/python3 -c "import json;print(json.load(open('content/thi-nghiem/video-khung/$TN.json'))['video'])"); echo "HEAD $(curl -s -o /dev/null -w '%{http_code}' -I "$u") $(curl -s -o /dev/null -w '%{http_code}' -I "${u%.mp4}.webp") $u"; done
echo "XONG. Loi: ${#LOI[@]} ${LOI[*]}"
