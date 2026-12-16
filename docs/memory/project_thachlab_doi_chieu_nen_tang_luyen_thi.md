---
name: project_thachlab_doi_chieu_nen_tang_luyen_thi
description: 16/12/2026 khảo sát MapStudy, HOCMAI, Tuyensinh247, Moon, VietJack, OLM, Hoc24, Khan, Isaac → 12 đề xuất học liệu A1–C4 trong docs/DOI-CHIEU-NEN-TANG-LUYEN-THI-2026-12-16.md; A1 L12 Ch.1 + Ch.2 + Ch.3 đã ghi mỗi chương 24 câu ẨN, chờ duyệt
metadata:
  type: project
---
Bản đối chiếu + đề xuất: `docs/DOI-CHIEU-NEN-TANG-LUYEN-THI-2026-12-16.md`. Đề xuất bắt đầu A1 (tình huống thực tế dạng câu chùm 4 chương L12 — hạ tầng câu chùm đã deploy 3/12 nhưng chưa có đề chùm thật) → A2 (lối luyện riêng Phần II/III) → A3 (phản hồi đáp số chẩn đoán đơn vị/lũy thừa) + A4 (hiện biểu điểm Phần II, `TF_SCALE` ở `features/exams/types.ts`).
**Why:** MapStudy lấy "mô hình thực tế" làm trục, mở luyện đề 11/2026, tổng ôn 3/2027; 2K9 thi 6/2027.
**How to apply:** chờ thầy chọn mục; mục đổi UI HS phải tư vấn theo nghiên cứu trước (đã ghi sẵn mã quy tắc trong file). Liên quan [[project_thachlab_phong_cach_de_bo_gd]], [[project_thachlab_de_mapstudy]].

**16/12 — A1 Chương 1 Vật lí nhiệt L12 xong bản nháp:** 8 tình huống × 3 câu (5 ABCD, 5 Đ–S, 14 TLN) tự soạn, nguồn `scripts/data/nap-ngan-hang-vl12/tinh-huong-c1/soan.py`; kiem-code giải độc lập khớp 24/24, đã áp góp ý (B6, B9, mẫu Đ/S, làm tròn, KaTeX). Đã ghi `question_bank` ẨN, note `tinh-huong-vl12-c1-20261216` (24 dòng, 8 chùm). Thầy duyệt: `duyet.html` cùng thư mục, hoặc giao diện HS thật `/dev/cau-chum/tinh-huong` (máy dev). Bật hiện: `supabase db query --linked -f .../tinh-huong-c1/hien.sql` từ repo chính. `ghi-ngan-hang-vl10.mts` nay giữ dan/nhom/noiCauTruoc/distractorNotes. Tiếp: chương Khí lí tưởng, Từ trường, Hạt nhân; ghép thành đề luyện tình huống sau khi duyệt.

**16/12 — A1 Chương 2 Khí lí tưởng L12:** 8 tình huống × 3 câu (7 ABCD, 6 Đ–S, 11 TLN), nguồn `scripts/data/nap-ngan-hang-vl12/tinh-huong-c2/soan.py`; kiem.py sạch, kiem-code giải độc lập 24/24 khớp, đã sửa 21c (mơ hồ nhiệt độ), 9b (trùng ý 9d), 15c, lời giải 22, B6 câu 1. Đã ghi ẨN note `tinh-huong-vl12-c2-20261216` (24 dòng, 8 chùm, 24 có dan, 2 noi). Xem: `/dev/cau-chum/tinh-huong?bo=c2`. Bật hiện: `tinh-huong-c2/hien.sql`. 

**16/12 — A1 Chương 3 Từ trường L12:** 8 tình huống × 3 câu (8 ABCD, 7 Đ–S, 9 TLN; TN cân điện tử có bảng số liệu), nguồn `tinh-huong-c3/soan.py`; kiem.py sạch, kiem-code 24/24 khớp, đã sửa 9 ý (ý suy ra nhau 01-3, 06-3; ý lặp giả thiết 03-2, 04-3, 05-3; câu dẫn 05-1; phương án D 07-1). Đã ghi ẨN note `tinh-huong-vl12-c3-20261216` (24 dòng, 8 chùm, 1 noi, 3 có bảng). Xem: `/dev/cau-chum/tinh-huong?bo=c3`. Bật hiện: `tinh-huong-c3/hien.sql`. 

**16/12 — Ch.3 lô B (trùng việc do 2 phiên song song):** phiên heuristic-ardinghelli soạn cùng chương, ghi sau lô A 20 giây với cùng note → đã tách sang note `tinh-huong-vl12-c3b-20261216`, nhóm `th12c3b-NN` (24 dòng ẨN, nguồn `tinh-huong-c3b/`, xem `?bo=c3b`; kiem-code 24/24 khớp). 5/8 bối cảnh trùng lô A (cáp mặt trời, cân dòng điện, thuỷ điện mini, biến áp, máy bay); riêng lô B: loa điện động, bếp từ, máy MRI. Chờ thầy chọn: giữ 3 chùm riêng của B bổ sung cho A, còn lại để ẨN vĩnh viễn.
→ Thầy chọn 16/12: lô A + 3 chùm B (th12c3b-02 loa, -04 bếp từ, -08 MRI). ĐÃ BẬT HIỆN 16/12 bằng `tinh-huong-c3b/hien.sql`: A 24/24, B 9/24 hiện (15 câu B trùng bối cảnh giữ ẨN). Ch.3 hiện có 33 câu, 11 chùm.

**16/12 — A1 Chương 4 Vật lí hạt nhân L12:** 8 tình huống × 3 câu (8 ABCD, 7 Đ–S, 9 TLN), nguồn `tinh-huong-c4/soan.py`; kiem.py sạch, kiem-code 24/24 khớp, đã sửa 01-3a, 05-3a (ý suy ra từ câu khác), 08 (suất liều Ir-192 400 mSv/h, giả thiết tỉ lệ độ phóng xạ, ý d tình huống). Đã ghi ẨN note `tinh-huong-vl12-c4-20261216` (24 dòng, 8 chùm, 1 noi). Xem `/dev/cau-chum/tinh-huong?bo=c4`; bật hiện `tinh-huong-c4/hien.sql`. A1 L12 đủ 4 chương; Ch.4 đã Hiện 16/12.
