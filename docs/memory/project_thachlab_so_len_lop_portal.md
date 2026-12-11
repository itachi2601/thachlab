---
name: project_thachlab_so_len_lop_portal
description: "Tự ghi Sổ lên lớp (lý thuyết) trên portal Cao Thắng: ghi-so-len-lop.mjs + launchd 15 phút, dùng phiên Chrome riêng; ĐÃ GỠ lịch 11/12/2026, chuyển sang nút Kết nối Portal trên ck.thachlab"
metadata:
  type: project
---

10/12/2026 thầy thấy app bên thứ ba (tài khoản GV khác) tự ghi Sổ lên lớp bằng cách giữ mật khẩu Portal → yêu cầu làm cho thachlab, KHÔNG giữ mật khẩu.
Script `scripts/portal-caothang/ghi-so-len-lop.mjs` (HTTP bằng cookie `~/.config/thachlab/portal-chrome/phien-portal.json`, chung với nop-bb-shcn):
lịch `tkb_ds_tkb.php?ngay=&hien_thi=1` (JSON, re_tkb bảng tuần) → sổ đã ghi `so_len_lop.php?ma_ld=&thang=` → POST `th_so_ll_sm.php` (ten_lop, ten_mh, tu_tiet, den_tiet, ngay_day, phong, si_so, hien_dien, noi_dung) → đọc lại sổ để xác nhận.
Ghi khi buổi còn ≤45 phút. Hiện diện KHÔNG tự lấy = sĩ số: buổi trong ngày để trống (portal cho), buổi đã qua thiếu số thì không ghi. Nội dung: kế hoạch trong cấu hình, không có thì lặp buổi trước nếu cách ≤8 ngày.
Cấu hình + nhật ký: `~/Documents/CTTC/1 - Giảng dạy/so-len-lop/` (cau-hinh.json, nhat-ky.jsonl). Lịch: `cai-lich-so-len-lop.sh` chép script sang `~/.config/thachlab/so-len-lop/` (có playwright-core riêng; checkout chính thiếu) và cài launchd `vn.thachlab.so-len-lop`; log `~/Library/Logs/thachlab-so-len-lop.log`. Sửa script → chạy lại lệnh cài.
**Why:** phiên PHPSESSID hết sau vài ngày nếu không dùng; lịch 15 phút giữ phiên sống, hết thì thông báo macOS + `--dang-nhap`.
**How to apply:** chưa POST thật lần nào → lần ghi đầu xem nhat-ky.jsonl + sổ trên portal. Treo: 5 buổi 1–8/12 thiếu hiện diện, chưa có kế hoạch nội dung. Liên quan [[project_thachlab_bien_ban_shcn_skill]], [[project_thachlab_dong_bo_portal_gvcn]].

11/12/2026 thầy gỡ lịch launchd (`cai-lich-so-len-lop.sh --go`): ghi sổ chuyển sang ck.thachlab.id.vn (Kết nối Portal, máy chủ giữ mật khẩu mã hoá — thầy chọn, commit ck-caothang e8ada6a). Script ở đây giữ làm tham khảo cách parse Portal.
