---
name: don-worktree
description: Giải phóng ổ Mac bằng cách dọn worktree phiên Claude (rà sạch/dở/chưa gộp, lưu trữ phiên có worktree sạch đã vào main) rồi đề xuất thứ tự các việc dang dở từ STATE.md và các nhánh còn treo. Dùng khi thầy nói "dọn worktree", "ổ đầy", "giải phóng dung lượng", "việc nào đang dở", "/don-worktree". Chạy trên Mac.
---

# Dọn worktree + xếp việc dang dở

Thầy chốt 30/11/2026: báo MỘT lần cuối (số GB trước → sau, việc dở theo thứ tự, việc cần thầy quyết). Không tin nhắn tiến độ.

## Vì sao không chỉ chạy `scripts/don-worktree.sh`
Mỗi phiên trong app Claude giữ một tiến trình `claude` có cwd nằm trong worktree của nó, kể cả phiên đã xong việc nhưng chưa lưu trữ.
`don-worktree.sh` bỏ qua worktree có tiến trình mở → 30/11 nó báo "giữ 102" và không gỡ được gì.
Đường đúng là **lưu trữ phiên** (app dừng tiến trình rồi tự gỡ worktree, nhánh + hội thoại vẫn còn, mở lại được).
`clean_up_worktrees` của app chỉ nhận phiên bỏ ≥30 ngày, nên với phiên mới xong vài ngày cũng không dùng được.

## 1. Đo (chỉ đọc)
- `mcp__ccd_host__get_storage_usage` (refresh) → số worktree, GB, ổ trống.
- `bash scripts/ra-worktree.sh` (~1 phút, chạy được từ mọi worktree) → bảng loại: `SACH`, `DO_DANG`, `CHUA_GOP`, `CHUA_GOP+XUNG_DOT`, `HONG`.
- `mcp__ccd_session_mgmt__list_sessions` (limit 120, include_archived false). Kết quả lớn → tool lưu ra file; đọc bằng `jq -r '.[]|[(.cwd|split("/")|last), .sessionId, .lastActivityAt[0:10], (.pinned//false), .title]|@tsv'`, ghép với cột worktree của `ra-worktree.sh --tsv` (cột cuối).

## 2. Lưu trữ phiên có worktree SACH
Chọn phiên: loại `SACH` + `lastActivityAt` cũ hơn 3 ngày + không ghim + không phải phiên đang chạy việc này.
- `mcp__ccd_session_mgmt__archive_session` từng phiên, `reason` ngắn ("Worktree sạch, nhánh đã vào main").
- Hook của app thêm trường `session` (nhãn) và trả lỗi "a hook changed this call's input" → gửi lại đúng input nó trích. Nhãn có dạng `"<tiêu đề>" (title set by an agent|auto-generated title), worktree <tên>, last active <ngày> (<id>)` — đoán đúng kiểu nhãn thì đi thẳng.
- Gửi 10–15 lệnh một lượt; lỗi "another call in this response was changed" → gửi lại phiên đó **một mình** một lượt.
- Bị auto mode từ chối ("Destructive or Unwanted Actions") → KHÔNG thử lại; ghi tên phiên vào báo cáo để thầy tự lưu trữ (chuột phải → Archive). Lưu trữ phiên mẹ thường kéo theo phiên con đã xong, nên phiên bị từ chối có khi vẫn được lưu trữ gián tiếp — kiểm lại trước khi báo.
- App gỡ thư mục worktree dần sau lưu trữ → đo lại bằng `df -h /System/Volumes/Data` sau vài phút, rồi `git worktree prune`.

## 3. Không tự xử, đưa thầy quyết
- `CHUA_GOP` không xung đột: phiên Mac được `git merge origin/main` vào nhánh rồi `git push origin HEAD:main` (theo AGENTS.md), nhưng chỉ khi nhánh là việc thầy đã duyệt.
- `CHUA_GOP+XUNG_DOT`: liệt kê file xung đột (`git merge-tree --write-tree --name-only origin/main <nhánh>`); thường là bản cũ đã được phiên sau làm lại. Kiểm trước khi hỏi: file nhánh THÊM mà main không có (`git diff --name-only --diff-filter=A $(git merge-base origin/main <nhánh>) <nhánh>` + `git cat-file -e origin/main:<file>`) và `git log origin/main --grep 'cứu'`; chỉ còn nháp lớp ảo/ảnh chụp → đề xuất bỏ (lưu trữ phiên, nhánh vẫn trên origin).
- `DO_DANG`: in `git status --porcelain`; ảnh chụp/`xem-thu/` chưa theo dõi thường bỏ được, file mã/nội dung thì hỏi.
- Không bao giờ: `git worktree remove --force`, `rm -rf` worktree, `git stash`/`reset` trong worktree phiên khác, `clean_up_worktrees` với `include_uncommitted`/`delete_sessions`.

## 4. Thứ tự việc dang dở
Nguồn: `git show origin/main:docs/STATE.md` (mục ĐANG CHỜ, Chờ deploy, Nội dung đang treo) + nhánh `CHUA_GOP` + tiêu đề phiên còn mở dạng "chờ …".
Xếp theo 4 bậc, mỗi việc một dòng `việc · vì sao ở bậc này · bước kế · ai làm`:
1. **Rủi ro dữ liệu/riêng tư, có hạn**: migration CHƯA CHẠY về quyền riêng tư/bảo mật, nhánh có commit sắp mất, việc gắn ngày dạy gần nhất.
2. **Đã xong nhưng HS chưa thấy**: đã vào main chưa deploy, đã deploy chưa thử bằng tài khoản HS/SV thật.
3. **Chờ thầy duyệt/quyết**: lô duyệt (kèm link mở xem), bản in chờ xem.
4. **Nội dung dài hơi**: soạn/rà theo chương, backfill (chỉ sau 22h).

## 5. Báo cáo cuối
- Ổ trống trước → sau, số phiên đã lưu trữ, phiên bị từ chối (link `[tiêu đề](#local_<id>)`).
- Bảng `DO_DANG`/`CHUA_GOP` kèm đề xuất.
- Thứ tự việc dở theo bậc (≤12 dòng).

## Nhật ký rút kinh nghiệm
- 2026-11-30 · `don-worktree.sh` không gỡ được worktree nào vì 102 phiên đều còn tiến trình `claude` → dọn bằng lưu trữ phiên; 47/54 phiên SACH lưu trữ được (+~50 phiên con kéo theo), auto mode từ chối 7 lệnh lẻ.
- 2026-11-30 · `ra-worktree.sh` đầu tiên ghép theo cột thứ 7 bị lệch vì cột rỗng → luôn ghép theo cột CUỐI (`$NF`) hoặc dùng TSV.
- 2026-11-30 · 2 nhánh bản chiếu 22/11 "chưa gộp, xung đột" hoá ra đã được cứu vào main (4eb6774c1c, 28/11), chỉ thiếu 2 file nháp lớp ảo → kiểm file-thiếu trước, rồi mới hỏi thầy.
- 2026-12-05 · Đoán sẵn nhãn `session` (`"<tiêu đề>" (title set by an agent` nếu có `startedBy`, ngược lại `auto-generated title`), worktree, last active, id) → 38/50 lệnh qua ngay lượt đầu; phiên con đã bị lưu trữ kèm phiên mẹ thì bỏ, đừng gửi lại. Lưu trữ 50 phiên → ổ chưa đổi (vào kho "kept ready" 33 GB).
- 2026-12-05 · `ra-worktree.sh` báo `CHUA_GOP` theo nhánh LOCAL; 3/8 nhánh chưa push origin → gộp bằng `refs/heads/claude/<tên>` trong worktree tạm (`git worktree add --detach <scratch> origin/main`), symlink `node_modules` chạy `tsc`, rồi `push HEAD:main` và gỡ worktree tạm.
- 2026-12-05 · Chỉ 1 phiên SACH cũ hơn 3 ngày (đa số phiên mới 3–5/12) → nới mốc tới phiên im ≥2 ngày; lưu trữ 8 phiên kéo theo 25 phiên con (một phiên mẹ clip kéo cả phiên "unread" và phiên có worktree DO_DANG, app giữ lại worktree đó) → ~38 GB sang kho tái dùng, ổ trống chưa đổi ngay. Lọc `state=="unread"` không đủ: phiên con bị kéo theo bất kể state → xem danh sách phiên con trước khi lưu trữ phiên mẹ có nhiều con.
- 2026-12-07 · Lưu trữ 11 lệnh (+3 phiên con kéo theo = 14 phiên SACH, nới ngưỡng thành ≥3 ngày vì ổ còn 30 GB) → df 30 → 59 GB ngay nhưng `git worktree list` vẫn 52 (app gỡ dần). Nhánh `CHUA_GOP+XUNG_DOT` có thể chứa migration ĐÃ CHẠY trên DB mà main chưa có file → luôn kiểm `supabase/migrations/` trong danh sách file nhánh THÊM, đưa lên bậc 1.
- 2026-12-01 · ck-caothang không có `scripts/ra-worktree.sh` → phân loại tay bằng `git rev-list --count main..<nhánh>` + `git status --porcelain` từng worktree. Gộp 5 nhánh: 2 phiên commit thêm trong lúc gộp → đếm lại `main..<nhánh>` ngay trước khi lưu trữ; nhánh nào có migration thì kiểm trùng mốc giờ (2 file cùng `20261201150000`) và giao `kiem-rls` cho `kien-truc-du-lieu`.
- 2026-12-03 · Lưu trữ 28 phiên SACH (+2 phiên con) → app KHÔNG xoá ngay mà chuyển 29 worktree (~42 GB) sang "kept ready for new sessions" (kho tái dùng, app tự gỡ dần) → ổ trống chưa đổi ngay sau khi lưu trữ; báo số GB chuyển sang kho này thay vì hứa số GB trống. ck-caothang chưa có remote → chạy bản sao `ra-worktree.sh` đổi `origin/main` thành `main`.
- 2026-12-07 · Nhiều worktree ck "DO_DANG" chỉ vì `.claude/launch.json` / `supabase/.temp/` (tệp tạm) → xoá đúng 2 đường này rồi lưu trữ (10 phiên). `.claude/skills/` chưa theo dõi KHÔNG phải rác: bộ skill 1/7/8/9 chưa có trong main. Phiên mẹ lưu trữ kéo theo phiên con DO_DANG → worktree thành "kept after archive", không mất. Nhánh có migration ĐÃ CHẠY thật mà chưa vào main = bậc 1.
- 2026-12-08 · Chỉ 7/49 phiên SACH đủ ngưỡng >3 ngày (thầy dọn thường xuyên) → ~2,9 GB sang kho tái dùng, ổ trống không đổi ngay. ck đã có remote → chạy thẳng `thachlab/scripts/ra-worktree.sh` từ repo ck. Phiên ghép được chỉ 62/78 worktree vì list_sessions limit 200 — tăng limit nếu cần đủ.
- 2026-12-11 · Lưu trữ 39 phiên (33 SACH + 6 ck chỉ vướng `launch.json`/`supabase/.temp`) + 7 phiên con → ~26 GB sang kho tái dùng, ổ trống chưa đổi. Lưu trữ phiên mẹ "Triển khai phiên nhánh skill…" kéo theo 7 phiên con DO_DANG (dữ liệu phong-cach-bo) → "kept after archive", không mất. ck `main` cục bộ đi trước `origin/main` (chưa push) → chạy bản sao `ra-worktree.sh` đổi `origin/main` thành `main`, nếu không nhánh vừa gộp bị báo CHUA_GOP. Hook archive không đòi nhãn `session` lần này — gửi thẳng 12 lệnh/lượt được.
- 2026-12-14 · Lưu trữ 27 phiên (23 SACH + 1 phiên con kéo theo + 3 ck chỉ vướng `launch.json`) → ~11,9 GB sang kho tái dùng (29 worktree), ổ trống 62,8 → 62,4 GB (chưa đổi). `list_sessions` limit 300 vượt cỡ kết quả → tool lưu file, jq vẫn đọc được. Nhánh xung đột ck: kiểm file THÊM thiếu ở main trước — `cranky-benz` (biên bản họp) có migration đã vào main nhưng giao diện `app/giang-vien/bien-ban/` thì main làm lại ở `bien-ban-hop/`.
- 2026-12-16 · `don-worktree.sh --yes` chỉ gỡ 2 worktree (65 → 68 GB) rồi lưu trữ 17 phiên SACH im ≥3 ngày (+3 phiên con kéo theo) — gửi sẵn nhãn `session` nên cả 17 lệnh qua ngay lượt đầu; df 68 → 69 GB, phần còn lại vào kho tái dùng. Lệnh `--yes` chạy >5 phút → đặt `run_in_background` từ đầu.
- 2026-12-18 · Lưu trữ 44 phiên SACH im ≥3 ngày (12 thachlab + 32 ck; bỏ 5 phiên ghim và phiên mẹ "Biên bản họp cải tiến" vì kéo theo phiên con `cranky-benz` XUNG_DOT) → 14,5 GB sang kho tái dùng, ổ trống 36 GB chưa đổi. Bảng `cut -c` cắt mất đuôi id → 1 lệnh "not found"; luôn lấy id bằng `cut -f` đủ cột, không cắt theo ký tự.
