---
name: project_thachlab_mapstudy_thi_thu_2026
description: "93 đề thi thử TN 2026 Vật lí từ dethi2026.mapstudy.vn đã tải về máy (09/12/2026); 53 đề đã có trên thachlab, 40 đề chưa có, chưa đăng đề nào"
metadata:
  node_type: memory
  type: project
  originSessionId: ec147667-d5d6-4816-90fa-9d68e58eb392
  modified: 2026-12-09T13:08:22.760Z
---

09/12/2026: tải 93 đề Vật lí (PDF chữ, đề gốc sở/trường, KHÔNG kèm đáp án) + 45 file lời giải MapStudy về
`~/Documents/THPT/số hoá THPT/chưa đăng/MapStudy-thi-thu-2026-VL/` (bảng `TONG-HOP.md`, `phan-loai.json`).
Đối chiếu nội dung câu với `question_bank` (trigram trên `question_bank_plain_text`): 53 đề đã có, 40 đề chưa có
(gồm Đề chính thức TN 2025 mã 0201). Trong 40 đề mới: 8 có lời giải gõ, 8 lời giải viết tay (ảnh scan), 23 không có
đáp án, 1 link hỏng.

**Why:** lời giải "VNA" là của MapStudy (có bản quyền) — chỉ dùng đối chiếu đáp án, không chép; đề gốc sở/trường đăng
được theo tiền lệ mục 277 [[project_thachlab_de_thi_thu_truong_so]] nếu ghi nguồn.
09/12/2026: đăng NHÁP 7 đề có lời giải gõ vào mục 277 → exam 1505 Hưng Yên 0204, 1506 Hà Tĩnh L1, 1507 "Kiểm tra các môn thi TN" 1201,
1508 Chuyên Vinh L1 (lược câu 25–26 railgun: khoá MapStudy x=1 sai, đúng 10, câu 25 phụ thuộc), 1509 Hải Phòng cụm 13 L2, 1510 Bắc Ninh 0207,
1511 Nghệ An L3. Đã sửa khoá đề 1507 câu 5 (MapStudy ghi B "Khí, lỏng, rắn" → A). Thầy duyệt, đã bật Hiện 9/12 (bat-hien-de.mts).
Đề 0a (chính thức TN 2025 mã 0201) CHƯA đăng: file lời giải MapStudy kèm theo là của đề tham khảo, cần khoá mã 0201.
Làm lại: `work/<n>/de.txt` (agent chep-de) → `bash work/dang.sh [--dry] [--only n]`.
11/12/2026: đăng + Hiện thêm 5 đề → 1547 Đề chính thức TN 2025 mã 0201 (khoá báo Nghệ An + Tuyensinh247 + agent tự giải; lược câu II.1, II.3 lệch khoá),
1548 Chuyên Tuyên Quang L1 (lược 3), 1549 Chuyên Hà Giang (lược 1), 1550 Vĩnh Long 0201, 1551 Sơn La L3 (lược 1). Lời giải viết tay đọc bằng agent chep-de.
11 đề còn lại có lời giải đã được phiên khác đăng nháp ở lô kho MapStudy (1513, 1514, 1531–1535, 1537, 1538, 1540, 1544) [[project_thachlab_de_mapstudy]].
11/12/2026 (thầy cho tự giải): 14 đề không đáp án đăng + Hiện 1552–1565. Đáp án = 2 lượt giải độc lập (chep-de giải khoa-a.txt, kiem-code giải de-trong.txt → khoa-b.txt; script work/so_khoa.py), câu lệch hoặc mơ hồ lược (work/bo-cau.tsv). Bỏ 60 (trùng nội dung đề 38 Lê Thánh Tông), 90 (5 câu lỗi in → còn <25).
**How to apply:** lô dethi2026 đã xong, chỉ còn đề 43 link hỏng; đáp án tự giải nên theo dõi Báo lỗi 1552–1565 trước; thầy chọn lô rồi đi đường PDF của skill `up-de-kiem-tra` / `dang-de-hang-loat`.
Dò trùng bằng `ilike` trên `question_bank_plain_text(question)` nhanh (~9 s cho 1.600 đoạn); ĐỪNG quét `exams.questions::text`
bằng regexp (treo >2 phút).
