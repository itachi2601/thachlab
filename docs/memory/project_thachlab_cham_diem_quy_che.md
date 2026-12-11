---
name: project-thachlab-cham-diem-quy-che
description: "Chuẩn hoá chấm điểm CTTC theo Quy chế đào tạo Cao Thắng (10/12/2026) — code xong, đã ghi lại 101 dòng điểm và deploy 10/12"
metadata:
  type: project
---

**Yêu cầu thầy (10/12/2026):** chuẩn hoá chấm kỹ năng (thực hành CNC, tiện phay, thuyết trình nhóm) theo quy chế `/Users/MAC/Documents/CTTC/1 - Giảng dạy/quy-che-dao-tao-khoa-2025-a5cd0c8b.pdf`; ghi quy tắc đối chiếu cho mọi việc chấm CTTC.

**Thầy chốt:** (1) điểm đã gửi → tính lại từ mức E/G/P/F, bảng cũ ↔ mới, duyệt rồi ghi; (2) tổng kết CNC giữ 45/45/10 nhưng chuyên cần theo bảng quy chế, BỎ điểm cộng/trừ.

**Đã làm:** `services/quy-che-diem.ts` (nguồn duy nhất), `docs/QUY-CHE-CHAM-DIEM-CTTC.md` (bảng đối chiếu + quy tắc), dòng trong AGENTS.md. Rubric CNC KT 6 (1,5/1/2/1,5) + TP 4 (1/1/1/1), ngưỡng 3, lỗi loại trực tiếp = 0, xếp loại Điều 8.4. Rubric ca thực hành tách nhóm (TP cố định, bài cũ có nút "Chuyển sang mẫu quy chế"). Tổng kết: chuyên cần = trần theo bảng (GV chỉ hạ), nghỉ >20% cờ không dự thi.

**Còn chờ:**
- ĐÃ `--apply` 10/12/2026 07:38: ghi 101/101 dòng (56 cnc_grades + 45 rubric_exam_attempts), chạy lại dry-run đổi 0. Sao lưu: `~/Projects/thachlab/scripts/logs/tinh-lai-diem-quy-che-2026-12-10T00-38-55.sao-luu.json` (+ .html/.csv). Có báo SV điểm đổi không: chưa quyết.
- Đã deploy 10/12/2026 08:14 (deploy 11b0652). Chưa thử /giang-vien bằng tài khoản thật.
- Giả định chuyên cần 5 tiết/buổi, 3 ĐVHT (`tranDiemChuyenCan`) — chờ thầy xác nhận theo TKB/đề cương CNC; với giả định này nghỉ 1 buổi → trần 5.
- Thuyết trình nhóm: chưa đổi (đã thang 10; hệ số trong ĐTBKT theo đề cương, chưa có công thức gộp).
- Chưa deploy.

Liên quan: [[project_thachlab_cnc_thi_tien_diem]], [[project_thachlab_giang_vien_ca_thuc_hanh]].
- 11/12/2026: thuyết trình nhóm làm tròn 1 chữ số (migration 20261211090000 đã chạy, deploy 3da8d78); chưa có buổi nào chấm nên không tính lại.
- 11/12/2026: chuyên cần 3 tiết/buổi (thầy chốt; ĐVHT vẫn giả định 3). Thêm điểm xây dựng bài (SV nhóm khác hỏi/bổ sung/phản biện/trả lời; GV ghi tại lớp trong thẻ buổi trình bày, gợi ý Tốt 2/Đạt 1 tối đa 10, GV chốt; kiểm tra thường xuyên hệ số 1 trong ĐTBKT) — migration 20261211100000 đã chạy, deploy d8424cc. Chưa thử bằng tài khoản thật.
