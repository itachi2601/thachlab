---
name: project_thachlab_bien_ban_shcn_skill
description: "Skill bien-ban-shcn — 2 bản phải sửa cả hai, 1 bản không lưu vào account; 27/9 thêm bước đăng nội dung tuần lên thachlab; 6/12 Bước 3b nộp portal bằng script Playwright nop-bb-shcn.mjs (hồ sơ Chrome riêng, thầy tự đăng nhập), điền tay là dự phòng"
metadata:
  node_type: memory
  type: project
  originSessionId: 982c5db6-c992-4a02-8a78-23638ad5ef23
  modified: 2026-09-27T15:54:33.564Z
---

Skill `anthropic-skills:bien-ban-shcn` (soạn biên bản SHCN hàng tuần) có 2 bản file, giống pattern
của [[project_thachlab_azota_skill]] / [[project_thachlab_ngan_hang_cau_hoi_skill]] — sửa 1 bản
không tự động ra bản kia:

- `~/.claude/skills/synced/f7f31a21.../bien-ban-shcn/SKILL.md` — bản đơn giản, dùng cho Code tab.
  **Cảnh báo của chính tool Edit**: đây là bản cache "synced" từ account claude.ai, sửa ở đây
  KHÔNG lưu về account và có thể bị đè mất ở lần đồng bộ sau. Không có tool nào trong Code tab lưu
  ngược lên account — muốn lưu bền phải vào Settings trên claude.ai.
- `~/Library/Application Support/Claude/local-agent-mode-sessions/skills-plugin/f7f31a21.../skills/bien-ban-shcn/SKILL.md`
  — bản nâng cao hơn nhiều (dùng khi chat trực tiếp trong Claude Desktop, không qua Code tab): có
  script `10-Công tác chủ nhiệm/mau/bbshcn.py` xuất Word từ JSON, xuất thêm bản PDF, lưu 2 thư mục
  con `bien-ban/word` + `bien-ban/pdf`, ghi nhật ký tiến độ dạy GDĐĐ&PTNN. Hai bản đã lệch nội dung
  khá nhiều trước khi sửa lần này — mỗi lần sửa skill này phải đọc cả hai, giữ phần nâng cao riêng
  của bản Library, không chỉ copy nguyên bản synced sang.

**Đổi 27/9/2026 (theo yêu cầu thầy)**: bỏ hẳn Bước 3 cũ (tự dùng trình duyệt đăng ký buổi + upload
file lên `portal.caothang.edu.vn/giang_vien/ds_bb_shcn.php`) — thầy tự đăng portal, skill không
đụng vào nữa. Thay bằng Bước 3 mới: đăng lại đúng nội dung tuần lên thachlab, dùng module SHCN đã
có sẵn trong code (xem [[project_thachlab_homeroom]] — module riêng, khác bảng
`homeroom_term_records`): dựng JSON kiểu `tuan-XX.json` từ dữ liệu đã thu thập ở Bước 0-1, chạy
`node scripts/import-shcn-tuan.mjs --lop "<lớp>" file.json` (đọc `SUPABASE_SERVICE_ROLE_KEY` từ
`.env.local`, ghi thẳng bảng `homeroom_weekly_sessions`, upsert theo course_id+week_no). Sinh viên
xem lại ở `/tai-khoan` → tab "Sinh hoạt lớp" (`ShcnWeekList.tsx`).

Module này (`docs/supabase-migration-shcn.sql`, `services/homeroom-shcn.ts`,
`components/dashboard/HomeroomWeeklyEditor.tsx`/`ShcnWeekList.tsx`, `docs/SHCN-MODULE.md`) đã được
code từ 14/9, merge lại vào main 24/9/2026 (commit 322c903d, "khôi phục module" — nhánh cũ từng bị
bỏ sót không merge). **Chưa xác nhận `docs/supabase-migration-shcn.sql` đã chạy trên production**
— không thấy nhắc trong `docs/STATE.md`. Trước khi dùng Bước 3 mới lần đầu, kiểm tra bằng cách vào
`/dashboard` → môn GDĐĐ&PTNN → lớp chủ nhiệm → tab "Sinh hoạt lớp" thử lưu 1 tuần trên web; nếu lỗi
bảng không tồn tại thì cần chạy migration đó trước (theo quy tắc ở AGENTS.md — viết file, để thầy
chạy, không tự `db push`).

**Đổi 6/12/2026 — Bước 3b nộp portal bằng script**: `scripts/portal-caothang/nop-bb-shcn.mjs` (devDependency
`playwright-core`, `channel:"chrome"` dùng Chrome đã cài, không tải trình duyệt). Hồ sơ Chrome lưu bền ở
`~/.config/thachlab/portal-chrome` (ngoài repo); phiên hết → script chờ thầy tự đăng nhập, không bao giờ nhập
mật khẩu. `--tuan NN --dry-run` điền form + in tóm tắt; chạy thật hỏi y/N (hoặc `--yes`); chặn trùng nếu lớp
đã có biên bản từ thứ Hai tuần này (mã thoát 2); sau khi lưu kiểm dòng mới + SHA-256 file tải lại. `--xem-ds`
in danh sách đã nộp; `--kiem-file` so file tuần này. PHPSESSID là cookie phiên (Chrome bỏ khi đóng dù hồ sơ bền) → script cất cookie portal ở `phien-portal.json` quyền 600 trong hồ sơ. Thử 6/12: dry-run tuần 15 chặn trùng (mã 2), `--bo-kiem-trung` điền đủ form + gắn PDF, lần chạy 2–3 không phải đăng nhập, SHA-256 file đã nộp khớp. Lý do: trình duyệt trong app không gắn được file vào `<input type=file>`.

## Nhật ký tuần
- 2026-10-18 · Tuần 08 (T2 12/10/2026), CĐ CK 26C, sĩ số 82 (đổi từ 85), có mặt 76. GDĐĐ: Chủ đề 2 mục III Quản lý thời gian và tiền bạc (tuần 07 đã dạy mục II). Tuần sau dạy tiếp IV Biết yêu thương / VI Thoát hiểm. File bien-ban/{word,pdf}/BBSHCN_CĐ-CK-26C_2026-10-12. Đã nạp ThachLab bằng import-shcn-tuan.mjs trong tab terminal (bỏ --lop vì JSON có `lop`; lệnh run_in_terminal chỉ nhận ASCII → dùng glob `10*/`). Bảng homeroom_weekly_sessions đã có trên production. Chưa nộp portal.
- 2026-11-01 · Tuần 10 (T2 26/10/2026, chạy Chủ nhật 1/11 cho "tuần vừa rồi"), CĐ CK 26C, sĩ số 82, có mặt 75. Nguồn: file Drive "Tuần 10" (19–24/10, đăng 17/10; file Tuần 11 đề ngày 31/10 là của tuần sau). GDĐĐ: Chủ đề 3 mục II Tác phong công nghiệp (mục I đã dạy tuần 09) → Chủ đề 3 xong. File bien-ban/{word,pdf}/BBSHCN_CĐ-CK-26C_Tuan10. Đã nạp ThachLab (dry-run rồi thật, tab terminal). Chưa nộp portal. Chưa tìm thấy nhat-ky-bien-ban-shcn.md local (nằm trong project claude.ai).
