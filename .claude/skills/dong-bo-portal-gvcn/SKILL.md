---
name: dong-bo-portal-gvcn
description: Đồng bộ số liệu lớp chủ nhiệm từ portal Cao Thắng (rèn luyện tháng, nợ môn/chứng nhận/BHYT/học phí, điểm TK, biên bản SHCN đã nộp) vào bảng homeroom_portal_snapshots của thachlab. Thầy đăng nhập portal trong tab, Claude đọc rồi nạp. Dùng khi thầy nói "đồng bộ portal", "lấy số liệu lớp chủ nhiệm từ portal", "/dong-bo-portal-gvcn". Chạy trên Mac.
---

# Đồng bộ portal GVCN → thachlab

Portal (`portal.caothang.edu.vn/giang_vien/*`, CTTC ERP) **không có API**: trang PHP trả HTML, phiên là cookie
`PHPSESSID`. Cách kết nối duy nhất không giữ mật khẩu/cookie: đọc trang ngay trong tab thầy đã đăng nhập.
Skill này chỉ GET các trang tra cứu, không gửi form. Nộp biên bản SHCN là Bước 3b của skill `bien-ban-shcn` (6/12/2026).

Mã lớp portal (`?lop=`): CĐ CK 26C = `30012613` (khoá thachlab `course_offerings.id = 3`), CĐ CK 23C = `30012313`
(chưa có khoá trên thachlab).

## Các bước

1. Mở `https://portal.caothang.edu.vn/giang_vien/dashboard_gvcn.php?lop=<mã>` trong Browser pane
   (`preview_start` url). Thấy trang đăng nhập → nhờ thầy tự đăng nhập trong tab đó (Claude KHÔNG nhập mật khẩu), chờ thầy báo.
2. `javascript_tool`: dán nội dung `scripts/portal-caothang/doc-lop-gvcn.js` dưới dạng
   `window.docLopGvcn = async function docLopGvcn(...) {...}` rồi `window.__pj = await docLopGvcn("<mã>")`.
   Cho JS trả **tóm tắt** (số SV, số C/D, nợ…) trước, đừng in cả JSON khi chưa cần.
3. Lấy `window.__pj` → Write vào `~/Documents/CTTC/10-Công tác chủ nhiệm/portal-gvcn/portal-<mã>-<YYYY-MM-DD>.json`
   (dữ liệu SV, không để trong repo). Đối chiếu SHA-256 trình duyệt (`crypto.subtle.digest`) với `shasum -a 256`.
   Cách rẻ token hơn nếu thầy tự làm: F12 → Console, dán file, `await taiLopGvcn("<mã>")` → file về Downloads.
4. Tab terminal: `node scripts/portal-caothang/nap-portal-gvcn.mjs <file>` (xem trước) → `so_khoa_khop` phải 1,
   xem `chi_co_tren_portal` / `chi_co_tren_web` → chạy lại thêm `--ghi`. Lớp không khớp tên → `--course-id <id>`.
5. Báo thầy: số SV rèn luyện C/D tháng mới nhất, nợ môn, SV thôi học, MSSV lệch giữa portal và web.
   Lệch sĩ số/có mặt trong `bb_shcn` (portal có tuần ghi ngược 2 ô) chỉ báo, không sửa.

## Nhật ký rút kinh nghiệm
- 2026-12-06 · Lần đầu: 83 SV portal khớp 83/85 SV khoá 3; 2 SV chỉ có trên web (đã chuyển/thôi trước khi portal cập nhật). Biên bản 15/11 và 1/11 trên portal ghi đảo sĩ số ↔ có mặt.
