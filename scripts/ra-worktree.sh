#!/bin/bash
# Rà mọi worktree phiên Claude, chỉ ĐỌC, không xoá gì. Dùng cho skill /don-worktree.
#
#   bash scripts/ra-worktree.sh            # bảng phân loại + tóm tắt
#   bash scripts/ra-worktree.sh --tsv      # chỉ in TSV (cột: loai, so_file_sua, commit_chua_vao_main, ngay_commit_cuoi, nhanh, worktree)
#
# Loại:
#   SACH        git status trống + mọi commit đã có trong origin/main  → lưu trữ phiên là gỡ được
#   CHUA_GOP    có commit chưa vào main (theo patch-id, `git cherry`)   → gộp hoặc hỏi thầy trước
#   DO_DANG     có file sửa/chưa theo dõi                               → xem, commit hoặc bỏ có chủ đích
#   HONG        thư mục không còn là worktree hợp lệ                    → `git worktree prune`
# Kèm cờ XUNG_DOT khi CHUA_GOP mà gộp vào origin/main sẽ xung đột (git merge-tree, không đụng cây làm việc).
set -uo pipefail
TSV=0; [ "${1:-}" = "--tsv" ] && TSV=1
ROOT="$(git rev-parse --path-format=absolute --git-common-dir 2>/dev/null)"; ROOT="${ROOT%/.git}"
WT="$ROOT/.claude/worktrees"
[ -d "$WT" ] || { echo "Không thấy $WT"; exit 1; }
git -C "$ROOT" fetch -q origin main 2>/dev/null || echo "(không fetch được origin — dùng origin/main cũ)" >&2

out="$(for p in "$WT"/*/; do
  p="${p%/}"; w="$(basename "$p")"
  if ! git -C "$p" rev-parse --git-dir >/dev/null 2>&1; then printf 'HONG\t-\t-\t-\t-\t%s\n' "$w"; continue; fi
  br="$(git -C "$p" branch --show-current)"; [ -z "$br" ] && br="(detached)"
  sua="$(git -C "$p" status --porcelain 2>/dev/null | wc -l | tr -d ' ')"
  chua="$(git -C "$p" cherry origin/main HEAD 2>/dev/null | grep -c '^+')"
  ngay="$(git -C "$p" log -1 --format=%cs)"
  if [ "$chua" -gt 0 ]; then
    loai=CHUA_GOP
    git -C "$ROOT" merge-tree --write-tree origin/main "$(git -C "$p" rev-parse HEAD)" >/dev/null 2>&1 || loai=CHUA_GOP+XUNG_DOT
  elif [ "$sua" -gt 0 ]; then loai=DO_DANG
  else loai=SACH; fi
  printf '%s\t%s\t%s\t%s\t%s\t%s\n' "$loai" "$sua" "$chua" "$ngay" "$br" "$w"
done)"

if [ $TSV = 1 ]; then echo "$out"; exit 0; fi
echo "$out" | grep -v '^SACH' | sort | column -t -s $'\t'
echo "---"
echo "$out" | cut -f1 | sort | uniq -c
echo "Trống: $(df -k "$WT" | awk 'NR==2{printf "%.1f GB", $4/1048576}')"
echo "SACH = lưu trữ phiên (app gỡ worktree, nhánh còn). Danh sách: bash scripts/ra-worktree.sh --tsv | grep ^SACH"
