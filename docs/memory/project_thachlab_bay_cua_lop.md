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
- 14/12: mùa thi (`features/learning/exam-season.ts`, bảng mốc GK/CK/TN) → thẻ Việc hôm nay gợi "Bẫy của lớp" + "Đề ôn thi" (`/luyen-tap?mode=term`), bỏ Ôn lại, Học tiếp chỉ khi còn suất; /luyen-tap: Bẫy của lớp đứng cạnh Gợi ý luyện tập (mùa thi lên đầu). Xem thử `/dev/viec-hom-nay` (chỉ ở máy dev). Đã deploy 15/12 08:12; chưa thử TK HS.
**Why:** Kho bẫy chỉ có bẫy cá nhân; lời AI "vì sao dễ nhầm" trước đây chỉ nằm ở localStorage của GV.
**How to apply:** sửa tiếp thì đọc file này + đầu migration; liên quan [[project_thachlab_cau_tuong_tu_dung_dang]].
