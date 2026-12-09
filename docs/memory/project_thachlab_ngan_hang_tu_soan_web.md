---
name: project_thachlab_ngan_hang_tu_soan_web
description: Bổ sung ngân hàng bằng câu TỰ SOẠN theo dạng dò trên trang học online (không chép); lô 1 VL12 Ch.4 35 câu ĐANG HIỆN (thầy duyệt 03/12/2026)
metadata:
  type: project
---

Thầy chốt 02/12/2026: trang học online (VietJack, Loigiaihay, Hoc247…) chỉ dùng để dò DẠNG còn thiếu; đề, số liệu, lời giải tự viết (giữ /dieu-khoan).

**Lô 1 — VL12 Chương 4 hạt nhân** (`scripts/data/nap-ngan-hang-vl12/web-c4/`, nguồn `soan.py`): chọn 4 lá mỏng nhất theo `dem-theo-chu-de.mts` — 231 Liều chiếu xạ (11 câu), 232 An toàn phóng xạ (7), 222 Kích thước hạt nhân (7), 228 Các tia phóng xạ (10). 20 trả lời ngắn, 8 Đ–S, 7 ABCD. kiem-code giải độc lập: đạt sau khi sửa 2 câu. Đã ghi `question_bank`, thầy duyệt và bật HIỆN 03/12, note `web-vl12-c4-20261202`; duyệt bằng `duyet.html`, bật hiện bằng `hien.sql` (`supabase db query --linked -f`, chạy từ repo chính).

Lưu ý: Gy/Sv/liều tương đương KHÔNG có trong SGK 3 bộ (chỉ định tính) → câu tính liều là mở rộng, mức vận dụng. Bình phương nghịch đảo và bề dày giảm một nửa cũng là mở rộng.

Lá mỏng còn lại để làm tiếp: Ch.3 Từ trường — 234 Ngẫu lực từ (46), 233 Cảm ứng từ tesla (83), 213 Đường sức từ (98, gần như không có trả lời ngắn), 215 Bàn tay trái (118). Liên quan: [[project_thachlab_nap_ngan_hang_vl12_vnteach]].
