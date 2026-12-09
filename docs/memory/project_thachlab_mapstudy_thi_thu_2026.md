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
**How to apply:** chưa đăng gì; thầy chọn lô rồi đi đường PDF của skill `up-de-kiem-tra` / `dang-de-hang-loat`.
Dò trùng bằng `ilike` trên `question_bank_plain_text(question)` nhanh (~9 s cho 1.600 đoạn); ĐỪNG quét `exams.questions::text`
bằng regexp (treo >2 phút).
