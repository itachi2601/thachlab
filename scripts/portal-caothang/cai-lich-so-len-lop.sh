#!/bin/bash
# Cài/gỡ lịch chạy ghi-so-len-lop.mjs mỗi 15 phút trên Mac (launchd, tài khoản người dùng).
#   bash scripts/portal-caothang/cai-lich-so-len-lop.sh          # cài (hoặc cài lại)
#   bash scripts/portal-caothang/cai-lich-so-len-lop.sh --go     # gỡ
# Script được CHÉP sang ~/.config/thachlab/so-len-lop/ (kèm playwright-core riêng) để lịch không phụ thuộc
# checkout/worktree nào. Sửa script trong repo xong thì chạy lại lệnh cài để chép bản mới.
# Nhật ký: ~/Library/Logs/thachlab-so-len-lop.log · Cấu hình: ~/Documents/CTTC/1 - Giảng dạy/so-len-lop/cau-hinh.json
set -euo pipefail
NHAN="vn.thachlab.so-len-lop"
PLIST="$HOME/Library/LaunchAgents/$NHAN.plist"
REPO="$(cd "$(dirname "$0")/../.." && pwd)"
if [[ "${1:-}" == "--go" ]]; then
  launchctl bootout "gui/$(id -u)/$NHAN" 2>/dev/null || true
  rm -f "$PLIST"
  echo "Đã gỡ lịch $NHAN."
  exit 0
fi
NODE="$(command -v node)"
DICH="$HOME/.config/thachlab/so-len-lop"
mkdir -p "$DICH"
cp "$REPO/scripts/portal-caothang/ghi-so-len-lop.mjs" "$DICH/"
if [[ ! -d "$DICH/node_modules/playwright-core" ]]; then
  [[ -f "$DICH/package.json" ]] || echo '{"private":true,"type":"module"}' > "$DICH/package.json"
  (cd "$DICH" && npm install --silent playwright-core@1.65.2)
fi
mkdir -p "$HOME/Library/LaunchAgents" "$HOME/Library/Logs"
cat > "$PLIST" <<PL
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
  <key>Label</key><string>$NHAN</string>
  <key>ProgramArguments</key><array>
    <string>$NODE</string>
    <string>$DICH/ghi-so-len-lop.mjs</string>
    <string>--yes</string><string>--lich</string>
  </array>
  <key>WorkingDirectory</key><string>$DICH</string>
  <key>StartInterval</key><integer>900</integer>
  <key>RunAtLoad</key><true/>
  <key>StandardOutPath</key><string>$HOME/Library/Logs/thachlab-so-len-lop.log</string>
  <key>StandardErrorPath</key><string>$HOME/Library/Logs/thachlab-so-len-lop.log</string>
</dict></plist>
PL
launchctl bootout "gui/$(id -u)/$NHAN" 2>/dev/null || true
launchctl bootstrap "gui/$(id -u)" "$PLIST"
echo "Đã cài lịch $NHAN: chạy mỗi 15 phút (bản chép ở $DICH). Nhật ký: ~/Library/Logs/thachlab-so-len-lop.log"
