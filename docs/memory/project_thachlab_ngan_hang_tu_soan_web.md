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

**Rút kinh nghiệm lô câu chùm L12 Ch.1 (16/12/2026, `tinh-huong-c1/`):**
- 2026-12-16 · Câu chùm tự soạn: kiem-code giải độc lập 24/24 khớp nhưng bắt 4 loại lỗi hình thức máy không thấy (đáp án đúng dài nhất B6, ý Đ/S lộ chiều đáp số câu TLN cùng chùm B9, mẫu Đ/S lặp giữa các câu, thiếu "làm tròn" ở câu đáp số chẵn B10) → luôn cho agent soát hình thức sau bước giải độc lập.
- 2026-12-16 · Chữ Việt trong chỉ số `$W_đ$`, `$Q_{toả}$` render được nhưng KaTeX strict cảnh báo → viết `W_{\text{đ}}`.
- 2026-12-16 · Sửa hàng loạt soan.py bằng thay chuỗi: lệch thụt đầu dòng làm một cặp thay trượt trong khi cặp lời giải đi kèm vẫn thay → khoá Đ/S lệch lời giải; sau mọi lần sửa phải chạy đối chiếu "chuỗi Đ/S của statements = chuỗi a) Đúng/Sai trong explanation".
- 2026-12-16 · `ghi-ngan-hang-vl10.mts` trước đây bỏ dan/nhom → đã sửa giữ; xem thử câu chùm bằng giao diện HS thật ở `/dev/cau-chum/tinh-huong` (import thẳng cau-final.json) thay vì duyet.html (Browser pane không có mạng, KaTeX CDN không tải).
