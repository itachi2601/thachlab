---
name: project-thachlab-giang-vien-ca-thuc-hanh
description: "Trang giảng viên /giang-vien \"Ca thực hành\" (điểm danh · máy · cuối ca · chấm rubric dùng chung môn thực hành) — migration đã chạy 30/11, vào main, đã deploy 30/11, admin xem đủ 4 bước; chưa thử instructor/SV thật"
metadata:
  node_type: memory
  type: project
  originSessionId: 38a88e31-809e-4ce2-9a88-a7daf4153f77
  modified: 2026-11-30T07:28:42.629Z
---

**Yêu cầu thầy (30/11/2026):** mục giảng viên chấm điểm cho môn thực hành, dựa trên cách chấm CNC; đơn giản nhất: GV điểm danh, SV báo máy, GV báo cáo cuối ca tình trạng máy, chấm rubric, cán bộ xem tình trạng + quá khứ máy. "Trước tiên lấy tính năng cơ bản nhất".

**Đã làm (commit 4f513b048 + 7957a290b, vào main):**
- `/giang-vien` (`components/giang-vien/PracticumShift.tsx` + `ShiftEndCheck.tsx` + `ShiftGrading.tsx`): chọn lớp thực hành (instructor chỉ thấy lớp trong `course_instructors`), Mở ca = tạo `attendance_sessions` (mã 6 số), 4 bước: Điểm danh (Có/Muộn/Phép/Vắng) · Máy (chọn máy của ca, mở cho SV báo, gán hộ) · Cuối ca (Bình thường/Cần bảo trì/Hỏng + ghi chú → `attendance_machine_scores.equipment_status`; Hỏng + admin → phiếu báo hỏng kèm ảnh) · Chấm (rubric E/G/P/F).
- Dùng lại hạ tầng có sẵn: điểm danh/máy/5S/báo hỏng đã có ở tab Điểm danh của Bảng điều khiển — trang mới chỉ là lối gọn trên điện thoại.
- Rubric dùng chung: bảng `practicum_rubrics` (tiêu chí jsonb {id,label,max}, lỗi loại trực tiếp) + `practicum_scores` (levels, total thang 10 làm tròn 0,25, published). Migration `20261130170000_cham_thuc_hanh_rubric` ĐÃ CHẠY 30/11 14:27. Mẫu mặc định 6 tiêu chí = 10đ trong `services/practicum.ts`.
- SV thấy "Điểm thực hành" cuối `StudentAttendancePanel`; gửi điểm kèm `notify_user_staff` kind `diem-thuc-hanh` href `/tai-khoan`.
- Cán bộ: tab "Cuối ca" trong chi tiết máy ở `/quan-tri/tinh-trang-may`.

**Còn treo:**
- Đã deploy 30/11 (c17bddc8f). Lỗi đầu: thư mục route mới thiếu `layout.tsx` bọc `AuthedShell` → trang luôn báo "cần đăng nhập" (không phải do 2 dự án Supabase). Chưa thử GV role instructor/SV thật, chưa mở ca/chấm thật.
- RPC `report_equipment_breakdown`, `add_machine_status_log` chỉ nhận role `admin` → GV role `instructor` không lập được phiếu báo hỏng (UI đã ẩn form, chỉ ghi "Hỏng"). Muốn mở cho instructor thì migration đổi điều kiện sang `can_manage_course`.
- `equipment_status` mặc định 'normal' (cột cũ) → có dòng 5S là coi như "đã kiểm".
- Rubric thi CNC cũ (`cnc_grades`, `TeacherRubricExamPanel`) vẫn riêng, chưa gộp.

Liên quan: [[project_thachlab_cnc_thi_tien_diem]], [[project_thachlab_cnc_mo_lop_cdt24a]].
