# Lịch dạy chia thầy – trợ giảng (bản nháp 02/12/2026)

Nguyên tắc (thầy giao 02/12/2026):
- **Thầy** dạy T2–T6, mỗi buổi 2 giờ: **lý thuyết bài mới + các dạng bài tập mới**, giao BTVN cuối buổi.
- **Trợ giảng** dạy T7–CN: **trả bài, sửa BTVN, phụ đạo**.
- Nhịp tuần mỗi lớp: thầy dạy bài mới → (2–5 ngày) trợ giảng trả bài + sửa BTVN + phụ đạo → tuần sau thầy dạy bài tiếp. Khối 60′ đầu buổi cũ (tự ôn → kiểm tra bài cũ → sửa bài) chuyển hết sang buổi trợ giảng, nên 120′ của thầy dành trọn cho bài mới.

Lớp và giờ hiện tại lấy từ `thpt_course_schedules` (lịch tuần 07/12/2026).

## Buổi của thầy (T2–T6)

| Thứ | Giờ | Lớp | Hiện tại |
|---|---|---|---|
| Thứ 2 | 18:00–20:00 | 11L4 | T2 18:00–21:15 |
| Thứ 3 | 18:00–20:00 | 10L3 | T3 18:00–21:15 |
| Thứ 4 | 17:15–19:15 | **10L4** ⚠ | CN 08:00–11:15 → chuyển vào giữa tuần |
| Thứ 4 | 19:30–21:30 | 12L1 nhóm A4 | giữ nguyên |
| Thứ 5 | 19:30–21:30 | 12L1 nhóm A5 | giữ nguyên |
| Thứ 6 | 18:00–20:00 | 11L5 | T6 18:00–21:15 |

Thầy: 6 buổi · 12 giờ/tuần (hiện 4 × 3h15′ + 2 × 2h = 17 giờ, chưa kể B7/B8). Không trùng TKB Cao Thắng (dạy sáng T3, T5, T6).

### Khung 120′ một buổi của thầy
| Phút | Việc |
|---|---|
| 0–5 | Mở bài: tình huống / câu hỏi dự đoán |
| 5–65 | Lý thuyết bài mới (bài web, thí nghiệm, quiz tự chấm) |
| 65–110 | Dạng bài tập mới: mỗi dạng làm mẫu 1 bài → HS tự làm 1 bài tương tự |
| 110–120 | Chốt từ khoá + giao BTVN (đề trên thachlab/Azota, hạn trước buổi trợ giảng) |

Lớp 10/11 trước đây có 135′ cho bài mới, nay còn 120′ → bài dài thì dạng cuối chuyển thành bài làm mẫu ở buổi trợ giảng.

## Buổi của trợ giảng (T7–CN)

| Thứ | Giờ | Lớp | Buổi thầy trước đó | Cách |
|---|---|---|---|---|
| Thứ 7 | 08:00–10:00 | 11L4 | T2 | 5 ngày |
| Thứ 7 | 14:00–16:00 | 12L1 nhóm A4 (thay B7) | T4 | 3 ngày |
| Thứ 7 | 16:15–18:15 | 10L3 | T3 | 4 ngày |
| Chủ nhật | 08:00–10:00 | 10L4 | T4 | 4 ngày |
| Chủ nhật | 14:00–16:00 | 12L1 nhóm A5 (thay B8) | T5 | 3 ngày |
| Chủ nhật | 16:15–18:15 | 11L5 | T6 | 2 ngày |

Trợ giảng: 6 buổi · 12 giờ/tuần. Một trợ giảng làm được hết (không buổi nào trùng); có hai người thì chia mỗi người một ngày. 10L4 và 12L1 giữ khung giờ cuối tuần HS đang học; 11L5 xếp CN chiều cho kịp 2 ngày làm BTVN.

### Khung 120′ một buổi của trợ giảng
| Phút | Việc | Gắn quy chế trợ giảng |
|---|---|---|
| 0–25 | **Trả bài**: HS tự ôn 5′ → gọi từng em trả lời từ khoá/công thức bài thầy vừa dạy, hoặc quiz "Kiểm tra nhanh" trên web | Tiếp xúc ≥12 lượt/buổi |
| 25–65 | **Sửa BTVN**: chữa các câu sai nhiều nhất (xem thống kê đề trên web), HS sửa vào vở | Kiểm tra BTVN |
| 65–110 | **Phụ đạo**: nhóm ≤4 em vướng (danh sách "Cần phụ đạo"), cả lớp còn lại làm đề luyện tập trên web | Phụ đạo ×1,15 (1–2 em) / ×1,3 (3–4 em) |
| 110–120 | Bài cuối buổi 10 câu (đạt ≥7/10) + ghi phiếu buổi | Điểm phụ đạo |

Phiếu buổi trợ giảng ghi "Nội dung đã dạy" theo bài thầy dạy giữa tuần → script `lich-tuan` tự cập nhật mốc bài.

## Cần thầy chốt

1. **10L4** chuyển từ CN sáng sang T4 17:15–19:15 (liền trước 12L1, thầy dạy 4 giờ tối T4). Nếu HS 10L4 không đi được giờ đó: phương án khác T5 17:15–19:15.
2. **12L1**: hiểu nhóm A4 học tiếp B7, nhóm A5 học tiếp B8 — đúng không? B7/B8 hiện là buổi ôn thi HK1 của thầy; theo lịch mới thành buổi trợ giảng.
3. HS 10L3, 11L4, 11L5 hiện chỉ học tối trong tuần — cần hỏi các em có đi được cuối tuần không.
4. Mấy trợ giảng nhận các buổi này, và áp lịch mới từ tuần nào (gợi ý: sau thi HK1).
