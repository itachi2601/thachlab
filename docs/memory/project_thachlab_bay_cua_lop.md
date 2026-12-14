---
name: project_thachlab_bay_cua_lop
description: Bẫy của lớp — GV chọn bẫy ở bảng chữa bài, HS luyện câu tương tự ở /luyen-tap; DB + web đã deploy 14/12; GV đã thử, chưa thử TK HS
metadata:
  type: project
---
Thầy chốt 14/12/2026: (a) hỏi lại bằng câu tương tự cùng dạng, không lặp câu gốc; (b) thầy duyệt từng bẫy.
- DB: `20261214150000_bay_cua_lop.sql` ĐÃ CHẠY 14/12 (class_traps/sessions/results + 6 RPC). Lớp xoá bẫy: ≥5 HS thử và ≥80% đúng 2 ngày khác nhau.
- Code: `components/dashboard/ClassTrapPicker.tsx` (trong ReviewPrep), `components/rank/ClassTrapCard.tsx` + `ClassTrapModal.tsx`, `services/class-traps.ts`.
- Đã deploy 14/12; GV lưu/gỡ bẫy đã thử thật. Còn treo: thử TK HS (luyện, sai → Kho bẫy); đo tỉ lệ đúng cùng chủ đề/dạng ở bài kiểm tra kế tiếp.
**Why:** Kho bẫy chỉ có bẫy cá nhân; lời AI "vì sao dễ nhầm" trước đây chỉ nằm ở localStorage của GV.
**How to apply:** sửa tiếp thì đọc file này + đầu migration; liên quan [[project_thachlab_cau_tuong_tu_dung_dang]].
