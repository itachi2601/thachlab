---
name: project_thachlab_trinh_chieu_video_ngang
description: Trình chiếu bài học chữ to theo vh + clip mô phỏng bản ngang 16:9 cho tivi; hai nhánh chưa vào main, kế hoạch 8 bước
metadata:
  type: project
---

Thầy yêu cầu 3–4/12/2026: chữ trình chiếu quá nhỏ, clip mô phỏng dọc 9:16 chỉ chiếm ~10% màn tivi. Đã làm trên hai nhánh (chưa vào main, chưa deploy, chưa ghi DB): `claude/trinh-chieu-chu-video-2a3ae9` (chữ theo vh, "chế độ chiếu" của `VideoThiNghiemKhung.tsx`, trường `video_ngang` trong JSON khung, trang thử `/dev/trinh-chieu-thu`) và `claude/clip-ban-ngang-16-9-03a8c6` (`render.py <clip> --ngang`, 3 clip thử trên lesson-clips `-20261203-ngang`).

Học thử + dạy thử bằng agent ra 7 lỗi chế độ chiếu (tràn mép lúc dừng, phím cách lật trang, thoát toàn màn hình, lộ đúng/sai…) — đợt sửa 2 đã code (`5e8ad6f695`, 4/12) nhưng CHƯA kiểm bằng bấm thật; ảnh trong `docs/anh-trinh-chieu-2026-12/thu/` là trước đợt sửa 2. Việc tiếp: mục "Bàn giao 4/12/2026" cuối file kế hoạch.

**Why:** tivi 50" 1920×1080, chuẩn bản chiếu của thầy ~5,2vh; chữ trong thân clip ngang chỉ còn 35–38 px (clip dày chữ, `bay-*` 21–28 px).
**How to apply:** kế hoạch + bảng lỗi + điều chưa kiểm ở `docs/KE-HOACH-TRINH-CHIEU-VIDEO-NGANG.md`. Chờ thầy xem 3 clip ngang và thử tivi thật rồi mới gộp main, dựng cả kho (251 clip, chạy đêm), gắn `video_ngang` vào bài thật (dữ liệu khung nằm trong HTML bài ở DB → `gan-khung-video.mts` + `cap-nhat-ly-thuyet.sh --chi-video` sau 22h). Liên quan: [[project_thachlab_video_thi_nghiem_tu_dung]], [[project_thachlab_video_khung_tuong_tac]].
