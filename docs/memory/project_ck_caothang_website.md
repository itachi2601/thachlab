---
name: project-ck-caothang-website
description: "Website mới Khoa Cơ khí Cao Thắng — dự án riêng ~/Projects/ck-caothang (Next 16), công khai + cổng GV/SV dữ liệu mẫu; dựng 28/11/2026"
metadata:
  node_type: memory
  type: project
  originSessionId: e6b0930f-436b-4197-ac46-7aaa060e1b3a
  modified: 2026-11-28T03:17:44.237Z
---

Thầy chốt 28/11/2026: trang thay ck.caothang.edu.vn là **dự án riêng** (không nằm trong thachlab) để bàn giao phòng IT trường. Repo git cục bộ `~/Projects/ck-caothang`, chưa có remote, chưa deploy.

- Công khai (dữ liệu thật từ trang cũ): `/`, `/nganh/[slug]`, `/tin-tuc`, `/tuyen-dung`, `/gioi-thieu`, `/lien-he`. Tin vẫn trỏ về trang cũ đọc toàn văn.
- `/giang-vien` (lịch dạy, lịch thi cá nhân, vật tư BM→Khoa→Kho, việc cần làm) và `/sinh-vien` (lớp đảo ngược 3 pha) dùng dữ liệu mẫu `lib/data/mau-noi-bo.ts`.
- Lớp dữ liệu duy nhất `lib/repo.ts`; lộ trình + bảng CSDL dự kiến ở `docs/KIEN-TRUC.md`.
- 28/11 soát nội dung: mã ngành/thời gian/ABET/KOSEN/hotline đã đối chiếu trang tuyển sinh 2026; SĐT 028 3821 2360 đúng. Câu còn hỏi khoa ở `docs/PHIEU-SOAT-NOI-DUNG.md` (máy lẻ, BCN khoa, số liệu việc làm, mã ngành Bảo trì, gỡ mục Điểm môn học…). Chưa có hosting.
- Bẫy: hằng số export từ file "use client" import vào server component thành client reference (undefined) → để hằng ở file thường (`lib/icons.ts`).

Liên quan: [[project-thachlab-cnc-flipped]]

**Chặng 1 bản thử (28/11/2026, commit 4600899):** xuất tĩnh lên tên miền con hosting thachlab bằng `scripts/deploy-ban-thu.sh` (XUAT_TINH=1 tắt PPR; robots/sitemap bỏ khỏi bản tĩnh vì force-static xung đột Cache Components; `.htaccess` sinh từ bảng chuyển hướng). Chờ thầy: repo GitHub công khai cho nhánh deploy, tên miền RIÊNG (subdomain nằm trong public_html thachlab sẽ bị `git clean -fdx` xoá), cron, Google Form, `.env.ban-thu`. Hướng dẫn: `docs/BAN-THU.md`.

**Tên miền con đã tạo (29/11/2026):** `ck.thachlab.id.vn`, docroot RIÊNG `/domains/ck.thachlab.id.vn/public_html` (chọn Default, không Legacy). DNS Cloudflare đã trỏ 150.95.109.197 (xám). Bật ACME trong DirectAdmin, TẮT "Prefer wildcard" (DNS-01 thất bại vì DNS ở Cloudflare) → cert Let's Encrypt HTTP-01 chung cho thachlab.id.vn + ck + www/mail/ftp/pop/smtp, hạn 27/02/2027, tự gia hạn; thachlab.id.vn vẫn 200. Còn chờ: repo GitHub, cron kéo nhánh deploy vào docroot trên, Google Form, `.env.ban-thu`.
**Đã lên web (29/11/2026):** https://ck.thachlab.id.vn chạy bản build fa28ecf (từ commit 8393161), repo công khai `itachi2601/ck-caothang-ban-thu` nhánh `deploy`, docroot đã `git clone`. Deploy lại: commit ở ck-caothang rồi `bash scripts/deploy-ban-thu.sh`. Còn chờ: thầy dán cron 10 phút (Claude bị chặn sửa cron), link Google Form → `NEXT_PUBLIC_GOP_Y_URL` trong `.env.ban-thu`.

**E-learning CTTC (30/11/2026, commit 84692dc):** 7 học phần ThachLab (CNC, Tiện–Phay, CNCTM1/2, GCPT, AVCN, WorldSkills IM) ở `lib/data/elearning.ts`, hiện ở /bo-mon/co-khi-che-tao#e-learning và /dao-tao#e-learning (menu Đào tạo › E-learning). **Từ 30/11 (chiều): một nguồn** — sửa `public/du-lieu/cttc-hoc-phan.json` trong thachlab (trang /lop-hoc/cttc đọc file này, chia nhóm xuong/ly-thuyet/doi-tuyen/chu-nhiem; nhóm `webKhoa:false` chỉ hiện ở ThachLab), rồi bên ck chạy `npm run dong-bo-elearning` (tải https://thachlab.id.vn/du-lieu/cttc-hoc-phan.json, hoặc truyền đường dẫn file khi thachlab chưa deploy) → commit `lib/data/elearning.json` → deploy. KHÔNG sửa tay elearning.json. Đã đẩy nhánh deploy; web chỉ đổi khi cron hosting chạy.

**Đếm lượt truy cập (30/11/2026, commit e9d1357):** chân trang "Đang xem · Hôm nay · Tổng lượt truy cập" (`components/DemLuotTruyCap.tsx`, 1 lượt/phiên trình duyệt, lỗi thì ẩn). Bản thử gọi `/dem.php` (nguồn `scripts/hosting/dem.php`, deploy script chép vào out/; .htaccess chỉ cho chạy đúng file PHP này); số liệu ở `~/domains/ck.thachlab.id.vn/dem-luot/so-lieu.json` NGOÀI docroot để `git clean` không xoá. Thầy deploy 30/11, đã kiểm trên ck.thachlab.id.vn: dem.php trả JSON, đếm 1 lượt/phiên, file số liệu không truy cập được qua web. Lên máy chủ Node thì thay bằng route handler cùng dạng JSON.

**Kế hoạch trang quản trị (30/11/2026):** `~/Projects/ck-caothang/docs/KE-HOACH-QUAN-TRI.md` — Supabase + `/quan-tri` client thuần (web vẫn xuất tĩnh, Xuất bản qua GitHub Actions), 3 chặng, phân công Opus (schema/RLS/soát bảo mật) · Sonnet (UI, script, review) · Haiku (đối chiếu). Chưa viết mã; thầy giao phiên khác làm. Chờ thầy: dự án Supabase riêng, cách đăng nhập, repo GitHub riêng tư cho mã nguồn.

**Nhóm sửa nhanh sau góp ý 3 vai (30/11/2026, commit aef6778, đã lên ck.thachlab.id.vn):** trang `/phu-huynh` (nút gọi to, 6 ngành, học phí/KTX dẫn sang trang Trường, học bổng, xưởng, việc làm, GVCN qua văn phòng; lối vào ở trang chủ + chân trang); `components/NgayMau.tsx` dời ngày dữ liệu mẫu nguyên tuần theo ngày xem (mốc `TUAN_MAU` trong mau-noi-bo.ts); điện thoại ở cổng GV/SV chỉ còn một dải báo. Cùng ngày thêm (commit 24122e7, c05ff1f, đã lên web): đơn vật tư "Trả lại" + lý do + Sửa/gửi lại/Huỷ; việc cần làm có Nộp (đính kèm tệp nếu `nopTep`) + Hoàn tác; nút "Thêm vào lịch điện thoại" xuất .ics (`lib/ics.ts`, lặp 15 tuần) ở lịch dạy, lịch thi, lịch SV — chưa thử nhập trên điện thoại thật. Còn treo: tên GV mẫu, số liệu việc làm chờ khoa, báo nghỉ/dạy bù. Dev server cũ (28/11) kẹt lỗi thiếu tin.json — cần khởi động lại `npm run dev`. Bẫy: Browser pane không mở được `localhost:3000` → dùng `127.0.0.1:3000`.

**Banner trình chiếu trang chủ (1/12/2026, commit 17cd36c, đã đẩy deploy):** `components/BannerTrinhChieu.tsx` — slide 0 là khối chữ nền xanh, slide sau là ảnh trong mảng `BANNER` ở `app/(cong-khai)/page.tsx` (`nen` = màu mép ảnh, `hienDen` = ngày tự ẩn). Banner Giáng sinh CTTC hiện tới 15/1/2027. Thêm banner: ảnh webp ≤1200px + một dòng BANNER (có `nen` = thiệp contain giữa nền màu; không `nen` = ảnh chụp cover + `chu`). 1/12 thêm ảnh xưởng tiện, phay (1eb003b), CNC (44d69ed), hàn = robot ABB ảnh tin (5931cf4), cơ điện tử PLC–MPS (e9e2d06), nguội (18c986b) — đã đẩy deploy, banner 8 slide. Ảnh hàn ở trang bộ môn chỉ 500px, không dùng làm banner. Dev server cũ kẹt lỗi tin.json, auto mode không cho kill → kiểm bằng build tĩnh trong worktree tạm + `python3 -m http.server`.
