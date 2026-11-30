---
name: project-thachlab-ra-soat-website-2026-11-18
description: Rà soát toàn site 18/11/2026 — đợt 1, 2, 3 đã vào main và deploy 2026-11-19; còn thử bằng HS thật, CSP, dọn nhánh
metadata:
  node_type: memory
  type: project
  originSessionId: acbf40de-2fb8-4807-9b39-bc1dfc4fe024
  modified: 2026-11-18T16:04:51.049Z
---

**Mục tiêu:** thầy yêu cầu 2026-11-18 rà soát website thachlab và đề xuất kế hoạch cải tiến. Kế hoạch 3 đợt, thầy đã chọn làm + deploy đợt 1.

**Đã xong — đợt 1 (commit `fa8a41c6f`, vào main, deploy 2026-11-18 17:03, kiểm trang thật 375px bằng tài khoản quản trị):**
- `app/lop-hoc/page.tsx`: effect gọi `get_chapter_mastery` chờ `defaultChapterApplied` (trước đó mọi chương bị coi là đang mở: 5 lượt ở trang lớp, 23 lượt ở màn chọn lớp → nay 1).
- `scripts/build-content.mjs` ghi `staticLessonIds` vào `public/data/catalog.json`; `services/static-content.ts` `loadStaticLesson` chỉ thử tải `/data/lessons/<id>.json` cho bài có trong danh sách (hết 404 mỗi lần mở bài không xem thử). Catalog cũ không có trường này thì vẫn thử tải như trước.
- `services/notifications.ts`: `fetchUnreadCount` dùng chung một lượt RPC trong 3 giây (chuông + thanh tab dưới: 2 → 1), xoá bản nhớ khi `markRead`/`markAllRead`/`deleteNotification`.
- Tiêu đề tab: `document.title` theo tên bài ở `app/lop-hoc/bai/page.tsx`; `app/lop-hoc/ket-qua/layout.tsx` (mới) đặt metadata.

**Đợt 2 + 3 — đã xong (6 phiên nhánh, gộp vào main 2026-11-19 commit `fd5c6342f`, deploy ~07:20):**
- `claude/xu-ly-bao-loi-d26f75`: xử lý 23 báo lỗi. `claude/don-state-memory-0cf697`: dọn STATE.md (14,3 KB) + MEMORY.md, bảng 25 nhánh. `claude/deploy-examdone-cnc-915393`: ExamDoneLocked + bảng điểm CNC.
- `claude/rpc-gop-trang-bai-c50412`: RPC gộp `get_lesson_page_student` + tách `app/lop-hoc/bai/page.tsx`; migration `20261118150000_get_lesson_page_student` + `20261118200000_review_stage_exams` ĐÃ CHẠY 2026-11-19 07:15 (8 hàm có trong pg_proc).
- `claude/test-cham-diem-427504`: vitest 59 test (chấm điểm, RP, mastery, rubric CNC) + CI `.github/workflows/test.yml`.
- Dependency: next + eslint-config-next 16.2.10 → 16.4.6 (ghim đúng bản), zod 4.6.7 — commit `1d63d60d1` trên main, deploy 2026-11-19, site phục vụ build mới từ 08:05. `npm audit --omit=dev` hết critical/high; còn 3 thấp/trung bình (exceljs/uuid) cần `--force` → cố ý để nguyên. next 16.4 typecheck chặt hơn: phải ép `"F" as RubricLevel` ở `tests/cnc-rubric.test.ts:36`.

**Còn chờ:**
- Thử bằng tài khoản HS thật ở 375px: trang bài (đi qua RPC mới), buổi ôn tập theo chặng, đề 1297 sau khi làm xong (khoá đáp án), nút nổi có che tiêu đề "Mở bài" không.
- CSP vẫn report-only; trang chủ quản trị còn 5 truy vấn đếm riêng.
- Checkout chính `~/Projects/thachlab` chậm ~592 commit: pull theo stash có tên rồi `npm install` (vitest, next 16.4.6).
- Nhánh `claude/va-zod-next-df959a` (4d21b824f, chưa push) đã bị bản trên main thay — chờ thầy đồng ý mới lưu trữ phiên/xoá; 6 phiên con đã xong, có thể lưu trữ.

**Cách làm đã chốt:**
- Ruleset `bao-ve-main-deploy` (GH013) chặn workflow tự gộp → gộp tay trên Mac: `git merge origin/main` rồi `git push origin HEAD:main`.
- Worktree muốn chạy `gen-database-doc.mjs` phải chép `supabase/.temp/{project-ref,linked-project.json,pooler-url}` từ checkout chính; migration chạy từ checkout chính bằng `supabase db query --linked -f <đường dẫn tuyệt đối>` (run-migrations.sh trong worktree lỗi IPv6).
- Trước deploy chạy `npx tsc --noEmit`; sau deploy cron hosting trễ ~1 phút → kiểm build ID mới chứ đừng kết luận ngay.

**Ghi chú cách đo (em tự rút ra, không phải lời thầy):**
- Chế độ "Xem như học sinh" lưu ở `sessionStorage` khoá `thachlab_preview_as_student`.
- Đo số request trên trang thật phải dùng tab đang hiện; tab bị đẩy xuống nền đứng ở khung chờ hơn 10 giây, dễ tưởng deploy hỏng.
- Sửa `build-content.mjs` thì chạy lại `node scripts/build-content.mjs` trước khi mở dev server (dev dùng `catalog.json` cũ).
- `bash scripts/deploy.sh` mất khoảng 10 phút; đừng nối `| tail` vì mất hết tiến độ.
