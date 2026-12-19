---
name: bao-cao-hoc-tap-tuan
description: Báo cáo học tập tuần theo lớp + BA SỐ tuần (tỉ lệ làm bài, tiến bộ đầu–cuối chương, phụ huynh giới thiệu/đã nối) bằng scripts/bao-cao-tuan.mts; phân nhóm HS không làm bài để nhắc. Dùng khi thầy nói "báo cáo học tập tuần này", "em nào bỏ học", "nhắc học sinh không làm bài", "dọn tài khoản không hoạt động", "/bao-cao-hoc-tap-tuan".
---

# Báo cáo học tập tuần + kéo học sinh quay lại + dọn tài khoản bỏ

**Trạng thái:** báo cáo + ba số chạy được (`scripts/bao-cao-tuan.mts`, 19/12/2026). Nhắc HS và dọn tài khoản vẫn là thiết kế. Thầy chốt: 3 bước dọn tài khoản; "hoạt động" = làm bài hoặc mở bài học (đăng nhập suông không tính); báo cáo bản tuần cho thầy chạy theo lệnh, kèm danh sách cho trợ giảng, nhắc học sinh trong web, và phụ huynh (chỉ khi thầy đồng ý từng đợt).

## Cách chạy (phiên Mac, tab terminal — Bash sandbox chặn supabase.co)
```
npx tsx scripts/bao-cao-tuan.mts --tuan 2026-12-14     # ngày bất kỳ trong tuần; tuần = Thứ Hai–CN giờ VN
```
Chỉ đọc DB (mỗi bảng một lượt quét theo cột, vài nghìn dòng — chạy giờ nào cũng được). Ghi `scripts/logs/hoc-tap-<thứ Hai>.md` + `.json` (gitignore, có tên HS — không commit, không gửi ra ngoài). Dòng cuối stderr `BA SỐ<TAB>…` để dán bảng điều hành. `--json` in JSON thay Markdown. Worktree thiếu `node_modules` → `cp -c -R ~/Projects/thachlab/node_modules .`.

Lịch tự động `bao-cao-hoc-tap-tuan-thu-2` (Thứ Hai ~6:45–7:00, Auto mode) chạy tuần vừa xong, ghi Sheet và báo thầy; sửa prompt ở `~/.claude/scheduled-tasks/bao-cao-hoc-tap-tuan-thu-2/SKILL.md`.

### Ghi ba số vào Sheet bảng điều hành (thầy chốt 19/12/2026)
Sheet `1VVj1Blb_Qu6evEnFf2HoKqWFXDqO5oYzL8ZbLdgzM_g`, tab **Ba số tuần**, mỗi tuần một dòng (tuần đã có dòng thì ghi đè dòng đó, không thêm dòng trùng). Lấy `sheetRow` trong `.json` (hoặc dòng `SHEET` ở stderr): ghi `A:H`, `L:P`, `R` bằng connector Google Sheets (`update_values`, số để dạng số). Cột I, J, K, Q là công thức — chép công thức dòng trên xuống, Sheet locale vi nên **dấu phân cách là `;`** (`=IF(J2=0;0;I2/J2)`), dấu `,` ra `#ERROR!`. Đọc lại dòng sau khi ghi. Không ghi tên/điểm từng HS vào Sheet.

## Ba số tuần (điều kiện gỡ đóng băng, AGENTS.md)
1. **Tỉ lệ HS làm bài** = HS có `exam_results` (course_id null) trong tuần / HS **đang theo học** (hoạt động trong 30 ngày trước đầu tuần hoặc quay lại trong tuần); kèm tỉ lệ trên toàn bộ ghi danh. Sĩ số = `user_classes` active lớp 16/17/18, role student, không `is_test`; HS ghi danh nhiều lớp tính vào lớp cao nhất. Mốc so sánh: 19/12 đo tay 135/210 (14 ngày).
2. **Tiến bộ đầu–cuối chương** (giả định, chờ thầy chốt): mỗi cặp (HS, chương) có bài nộp trong tuần và ≥2 bài nộp ở chương (đề gắn `lesson_items` luyen_tap/kiem_tra) → Δ = điểm bài mới nhất trong tuần − điểm bài đầu tiên của chương. Số tuần = Δ TB (kèm trung vị, % cặp tăng).
3. **Phụ huynh giới thiệu** = `referrals` (≠ void) + `trial_requests` có source ≠ 'web' trong tuần. Kèm **phụ huynh đã nối TK** (`parent_links.claimed_at` not null): tổng và mới trong tuần.
Lớp con (12L1, 11L4/L5, 10L3/L4) không có trong DB (`profiles.class_name` phần lớn rỗng) → báo theo khối. Chạy giữa tuần thì số tuần đó chưa đủ 7 ngày.

## Nguồn hoạt động (một em "hoạt động" nếu có ít nhất một trong)
`exam_results.created_at`, `lesson_progress.done_at`, `theory_sessions.opened_at`, `student_learning_presence.last_seen_at`. Ngày hoạt động cuối = lớn nhất của ba nguồn. Chưa có nguồn nào → "chưa từng làm bài", tính mốc từ `profiles.created_at`.

## Nội dung báo cáo (mỗi lớp một mục)
1. **Tóm tắt**: số em hoạt động 7 ngày / sĩ số, số bài nộp, điểm TB, so với tuần trước.
2. **Phân nhóm**: 🟢 đều (≤7 ngày) · 🟡 chững (8–14) · 🟠 nguy cơ bỏ (15–23) · 🔴 sắp bị dọn (24–29). Mỗi em: tên, lớp, ngày hoạt động cuối, bài dở dang, số lần đã nhắc.
3. **Không làm bài**: tách "chưa từng làm" và "học rồi dừng"; gợi ý hành động (nhắc web / trợ giảng gọi / phụ huynh).
4. **Bức tranh học tập**: phân bố điểm, top 5 chủ đề/YCCĐ hay sai (`tutoring_needs`), em chờ phụ đạo / đã thoát phụ đạo, rank và chuỗi ngày.
5. **Nổi bật** để khen: tăng điểm nhiều nhất, quay lại sau nghỉ, chuỗi dài nhất.
6. **Trợ giảng**: lượt tiếp xúc và phụ đạo trong tuần (lấy từ `kiem-tra-tro-giang-tuan`, không làm lại).
7. **Chân báo cáo**: tài khoản sắp bị vô hiệu hoá trong 7 ngày; số tài khoản đã vô hiệu hoá / xoá định danh trong tuần (chỉ đếm, không in lại dữ liệu cá nhân).

## Thúc đẩy (nhắc)
- Học sinh: thông báo trong web (`notifications`), giọng thân thiện, **tối đa 1 tin / 3 ngày / em**, mức nhắc tăng dần theo lịch sử, không dọa. Theo `docs/QUY-TAC-THIET-KE.md` (không gây xấu hổ, không so sánh tên em khác).
- Trợ giảng: danh sách em cần gọi, chỉ lớp mình phụ trách.
- Phụ huynh: chỉ khi thầy bảo, theo `docs/QUY-TAC-THIET-KE-PHU-HUYNH.md`.

## Dọn tài khoản không hoạt động > 30 ngày — 3 bước, KHÔNG xoá cứng
1. **Ngày 23**: cảnh báo trong web + liệt kê ở báo cáo ("còn 7 ngày").
2. **Ngày 30**: vô hiệu hoá (`profiles.disabled_at`, chặn đăng nhập), dữ liệu còn nguyên, mở lại được.
3. **Ngày 30 + 60**: xoá định danh (tên, mã HS, SĐT/email, liên kết phụ huynh), giữ số liệu ẩn danh cho thống kê. Sao lưu trước.
- **Loại trừ**: role ≠ học sinh (admin, trợ giảng, phụ huynh), tài khoản tạo <30 ngày, em trong bảng đóng băng `hoc_sinh_dong_bang`, em thuộc lớp có kỳ kiểm tra sắp tới, và **cả lớp nếu đang nghỉ hè/Tết** (thầy báo).
- Mặc định **dry-run**; bước 2 và 3 chỉ chạy khi thầy đồng ý (`--yes`), ghi log `scripts/logs/`.

## Việc còn lại để skill chạy được
- [ ] Migration (agent không tự chạy production): `profiles.disabled_at`, `hoc_sinh_dong_bang`, `hoc_tap_reminders` (lịch sử nhắc), RLS bật + revoke anon/authenticated; chặn đăng nhập khi `disabled_at` có giá trị.
- [x] `scripts/bao-cao-tuan.mts` — có mục 1–3 + ba số; chưa có mục 4–7 (YCCĐ hay sai, nổi bật, trợ giảng, chân báo cáo) và "số lần đã nhắc" (chờ bảng `hoc_tap_reminders`).
- [ ] `scripts/nhac-hoc-sinh.mts`, `scripts/don-tai-khoan.mts`.
- [ ] Lịch tự động (nếu có) chỉ tạo bản nháp, không tự `--yes`.

## Nhật ký rút kinh nghiệm
- 2026-12-19 · sĩ số ghi danh (293) gồm ~75 TK bỏ ≥30 ngày/chưa từng vào nên tỉ lệ thấp giả (47%) → mẫu số chính là HS đang theo học (223, gần mốc tay 210). Đối chiếu tay lớp 11 bằng `supabase db query --linked` (chạy ở checkout chính, worktree không có link): khớp 99/59/134.
- 2026-10-11 · tạo thiết kế · xoá cứng ở ngày 30 sẽ mất điểm/rank khi nghỉ hè → chọn 3 bước có hoàn tác.
