# Quy tắc chấm điểm CTTC theo Quy chế đào tạo (thầy chốt 10/12/2026)

Áp cho **mọi việc chấm điểm sinh viên CTTC** (CĐ Kỹ thuật Cao Thắng): thi/bài thực hành CNC, tiện, phay, ca thực hành;
thuyết trình nhóm, thảo luận, bài tập lớn; chuyên cần; điểm tổng kết học phần; file xuất bảng điểm; rubric mới.

- **Nguồn gốc:** `/Users/MAC/Documents/CTTC/1 - Giảng dạy/quy-che-dao-tao-khoa-2025-a5cd0c8b.pdf` (Quy chế đào tạo hệ chính quy trình độ cao đẳng, 16 trang A5).
- **Hằng số + công thức trong code:** `services/quy-che-diem.ts` — nguồn duy nhất. Không viết lại con số quy chế ở nơi khác.
- Quy chế ghi "hệ số/hình thức do đề cương chi tiết quy định" ở nhiều chỗ → trọng số riêng học phần là của đề cương, không bịa; hỏi thầy khi chưa có.

## Bảng đối chiếu (điều → quy định → chỗ áp)

| Điều | Quy định | Áp trong code |
|---|---|---|
| 4.2b | Điểm một bài thực hành = **Kỹ thuật 6 + Thành phần 4** (Thao tác 1 · An toàn 1 · 5S 1 · Thời gian 1). **Kỹ thuật < 3 → không tính Thành phần**, tổng = Kỹ thuật | `BAI_THUC_HANH`, `diemBaiThucHanh`; rubric thi CNC `services/cnc-rubric.ts`; rubric ca thực hành `services/practicum.ts` (Thành phần cố định, GV chỉ sửa tiêu chí Kỹ thuật, tự quy về 6) |
| 4.2a | ĐHP thực hành = TB có hệ số các bài; **bài tổng hợp cuối học phần hệ số 3**; lấy 1 chữ số | `diemHocPhanThucHanh`, `HE_SO_BAI_TONG_HOP` |
| 4.1a | ĐHP lý thuyết = (ĐHT + ĐTHP)/2; ĐHT = (4·ĐTBKT + ĐCC)/5; KT thường xuyên hệ số 1 (≥1 bài), định kỳ hệ số 2 (≥45′ LT, ≥1 giờ TH; số bài theo ĐVHT: ≤2→1, 3–4→2, ≥5→3); **thuyết trình/thảo luận/bài tập nhóm là một loại điểm trong ĐTBKT, hệ số ghi trong đề cương** | `diemHocTap`, `diemHocPhanLyThuyet` |
| 4.1a | **Chuyên cần (10%) theo bảng mức**: không nghỉ không phép + không trễ → 10; trễ 1–2 → 9; nghỉ ≤3 tiết (HP ≤3 ĐVHT; ≤4 nếu ≥4 ĐVHT) → 8/7; nghỉ ≤6 (≤8) tiết → 5; nghỉ ≤20% → 4–1; **nghỉ >20% → 0**. Thái độ, kết quả học tập phải tương xứng | `tranDiemChuyenCan`: máy tính TRẦN, GV chỉ hạ xuống (nhập cao hơn bị giữ ở trần). 3 tiết/buổi (thầy chốt 11/12/2026), 3 ĐVHT (giả định) |
| 5.1 | **Nghỉ >20% thời lượng → không được dự thi** | Cờ `duDieuKienThi` trên bảng tổng kết (ô đỏ) và thẻ điểm SV |
| 4.4 | Mô-đun: ĐHP = (ĐLT + ĐTH)/2; ĐLT hoặc ĐTH < 5 → tối đa 4,9 | `diemHocPhanModule` |
| 4.1a, 4.2a | ĐHP, ĐHT làm tròn **1 chữ số thập phân** | `lamTron1` (điểm bài, tổng kết, file xuất) |
| 7 | Thi LT 90–120′; trắc nghiệm 45–60′; **thực hành tổng hợp 4–8 giờ** | `THOI_GIAN_THI_THUC_HANH_GIO` (đề thi thực hành phải khớp) |
| 8.4 | Xếp loại: ≥9 Xuất sắc · ≥8 Giỏi · ≥7 Khá · ≥5 Trung bình · <5 Kém/Không đạt | `xepLoai` (thay thang cũ ≥8,5 Xuất sắc · ≥7 Khá · ≥5 Đạt) |
| 14.2 | Vi phạm khi kiểm tra/thi: khiển trách −25%; cảnh cáo −50%; đình chỉ → 0 (tài liệu cấm, gian dối/làm sai lệch kết quả, dùng bài người khác…) | `VI_PHAM_THI`, `apDungViPhamThi`; "báo sai kết quả đo" trong rubric CNC = đình chỉ → 0 |
| — | **Không có "điểm cộng/trừ"** trong quy chế | Bỏ khỏi công thức tổng kết CNC (10/12/2026); điểm cộng ở điểm danh chỉ còn ghi nhận quá trình |

## Quy tắc làm việc (mọi phiên)

1. **Trước khi tạo/sửa bất kỳ phiếu chấm, rubric, công thức điểm, bảng điểm, file xuất của CTTC:** mở bảng trên, đối chiếu từng dòng liên quan; dùng hàm trong `services/quy-che-diem.ts`. Ghi số Điều vào comment code và mô tả commit (VD `QC 4.2b`).
2. **Bài thực hành** nào cũng phải tách Kỹ thuật 6 / Thành phần 4 với ngưỡng 3; không đổi tỉ lệ 6/4 hay ngưỡng, kể cả khi thầy muốn nhấn mạnh tiêu chí — đổi trong nội bộ nhóm Kỹ thuật.
3. **Lỗi loại trực tiếp** ngoài Điều 14 (đâm dao, vi phạm an toàn nghiêm trọng, chạy AUTO chưa mô phỏng…) là quy định bộ môn → phải ghi trong đề thi/đề cương công bố trước cho SV; kết quả là 0 điểm (không chỉ đổi chữ xếp loại).
4. **Thuyết trình nhóm / thảo luận:** điểm thang 10, là một loại điểm trong ĐTBKT; hệ số lấy từ đề cương. Điểm cá nhân có thể khác điểm nhóm (`score_override`) nhưng phải có căn cứ (phiếu chấm, mức tham gia).
5. **Chuyên cần:** không tính tuyến tính theo buổi có mặt; dùng bảng mức. SV nghỉ >20% phải báo thầy trước kỳ thi (không được dự thi).
6. **Không có điểm cộng** vào ĐHP. Thưởng/khích lệ thì để ngoài điểm (huy hiệu, nhận xét).
7. **Đổi cách tính với điểm đã gửi SV:** không ghi đè thẳng — tính lại từ mức đã chấm, lập bảng cũ ↔ mới (mẫu `scripts/tinh-lai-diem-thuc-hanh-quy-che.mts`), thầy duyệt rồi mới `--apply` (có sao lưu JSON).
8. Quy chế không quy định (VD hệ số từng bài, số tiết/buổi, trọng số Tiện/Phay 45/45): ghi rõ "theo đề cương" và hỏi thầy, không tự đặt.

## Nhật ký áp dụng
- 2026-12-10 · Rubric thi CNC đổi KT 7 + TP 3 (ngưỡng 3,5) → KT 6 + TP 4 (ngưỡng 3); lỗi loại trực tiếp → 0 điểm; xếp loại theo Điều 8.4; làm tròn 1 chữ số. Rubric ca thực hành tách hai nhóm, Thành phần cố định. Tổng kết CNC: chuyên cần theo bảng, bỏ cộng/trừ, cờ không đủ điều kiện dự thi. Bảng tính lại 60 dòng `cnc_grades` + 45 `rubric_exam_attempts` — thầy duyệt, đã `--apply` 10/12 (101 dòng; sao lưu `scripts/logs/tinh-lai-diem-quy-che-2026-12-10T00-38-55.sao-luu.json` ở checkout chính).
- 2026-12-10 · Bài chấm GV trước 28/11 lưu `zero_tolerance_confirmed` theo nghĩa ngược (false = không vi phạm) → đọc vi phạm từ `xep_loai` đã lưu; `--apply` ghi lại cờ theo nghĩa mới.
- 2026-12-11 · Thuyết trình nhóm (`nhom_tt_gv_cham`, điểm cá nhân ghi đè, `services/nhom-thuyet-trinh.ts`) làm tròn 2 → 1 chữ số; migration 20261211090000. Lúc đổi chưa có buổi nào được chấm nên không phải tính lại.
- 2026-12-11 · Chuyên cần: 3 tiết/buổi (thầy chốt). Thêm **điểm xây dựng bài** (SV nhóm khác hỏi/bổ sung/phản biện/trả lời khi nhóm khác trình bày): GV ghi từng lượt tại lớp (mức Tốt 2 / Đạt 1, gợi ý tối đa 10), GV chốt điểm 0–10; là một bài kiểm tra thường xuyên hệ số 1 trong ĐTBKT (Điều 4.1a), không phải điểm cộng. Migration 20261211100000.
