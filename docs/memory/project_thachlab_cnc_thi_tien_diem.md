---
name: project-thachlab-cnc-thi-tien-diem
description: "Thi tiện CNC 5 máy (đề, trang chấm, phiếu điểm) + bảng điểm học phần CNC cho SV (cnc_grades, trang /lop-hoc/cnc/bang-diem/) — đã deploy 2026-11-14, chấm trên web từ 28/11, chưa deploy"
metadata:
  node_type: memory
  type: project
  originSessionId: 54ddfff2-234e-4370-9512-82d01b6eb1e1
  modified: 2026-11-20T23:34:22.403Z
---

**Mục tiêu (thầy yêu cầu 2026-11-14):** lớp CĐT 24A (`course_offerings` id 10) thi tiện 5 máy; chấm theo rubric E/G/P/F, gửi SV điểm thành phần + lỗi loại trực tiếp qua thachlab. Học phần có **2 điểm: Tiện và Phay**.

**Đã xong (đều vào main, commit cuối `05532f9e8`, deploy 2026-11-14 ~10:35, trang live trả 200):**
- `docs/cnc-de-thi-tien-5-may.html` (15 đề, ca 1+3 dùng đề 1–5, ca 2 đề 6–10, 11–15 dự phòng), `docs/cnc-nhap-diem.html` (chấm 30 SV, tự cộng, lưu máy, nút "Xuất phiếu từng SV", điểm 30 SV nhúng sẵn từ CSV), `docs/cnc-bang-diem-thi-tien.html` (bảng chung, chỉ tổng).
- Migration `20261114120000_cnc_diem_hoc_phan` ĐÃ CHẠY (bảng `cnc_grades`: PK course_id+student_id+module 'tien'|'phay'; RLS SV chỉ đọc dòng mình, ghi bằng service role). Rollback `perf/rollback/20261114120000_cnc_diem_hoc_phan.down.sql`.
- Trang SV `app/lop-hoc/cnc/bang-diem/page.tsx` + `components/lessons/CncGradesSheet.tsx` + `services/cnc-grades.ts`: 2 thẻ Tiện/Phay, tiêu chí, ô lỗi loại trực tiếp ghi bằng chữ.
- `scripts/gui-diem-thi-tien-cnc.mts "<csv>" --course 10 [--yes]`: khớp tên SV theo tập từ (tên hệ thống hay đảo "Đông Phạm Duy", thiếu dấu/họ), upsert `cnc_grades` module tien, gửi thông báo `notify_user` kind `diem-thi-tien-cnc` (href `/lop-hoc/cnc/bang-diem/`). Chạy lại an toàn (bỏ qua người đã nhận, chỉ cập nhật điểm + link). 28 SV đã nhận; DB kiểm: 28 dòng cnc_grades, anon bị chặn.

**Còn chờ:**
- Điểm **Phay** chưa có: khi thầy gửi file, nạp module 'phay' bằng script mẫu trên (đổi module, tiêu chí).
- Trần Thanh Lộc, Đặng Lê Anh chưa chấm (bỏ qua); chấm xong chạy lại script.
- Chưa bấm thử trang bằng tài khoản SV thật (mới thấy trạng thái chưa đăng nhập ở 375px); chưa chụp thẻ điểm có dữ liệu.
- `docs/STATE.md` còn dòng "CHƯA DEPLOY" trang bảng điểm — đã lỗi thời (deploy xong), cần sửa và chuyển sang STATE-archive.
- Chưa chạy `node scripts/gen-database-doc.mjs` sau migration (DATABASE.md chưa có `cnc_grades`).
- Merge commit `3202cb561` có dòng chú thích lẫn trong tin nhắn (vô hại).

**Quyết định/bài học không suy ra từ code:**
- Phiếu gửi **từng SV riêng** (không gửi bảng chung) để SV không thấy điểm nhau.
- Chưa có công thức "điểm học phần" gộp Tiện+Phay — không bịa, hai điểm hiển thị riêng.
- Main bị ruleset: workflow tự gộp báo GH013 là bình thường; đẩy main bằng `git push origin HEAD:main` (fast-forward, quyền admin của thầy).
- Worktree không có `supabase link`: chạy `run-migrations.sh` cần `cp -R /Users/MAC/Projects/thachlab/supabase/.temp supabase/.temp` rồi xoá sau.
- Công cụ `run_in_terminal` từ chối lệnh có chữ non-ASCII (grep tiếng Việt) → ghi ra file rồi lọc.

**Chuẩn hoá + chấm trên điện thoại (28/11/2026, vào main, ĐÃ DEPLOY 28/11 ~10:10):**
- Nguồn chấm duy nhất `services/cnc-rubric.ts` (`buildCncGradeRow`, `parseCncGradeDetail`, `cncGradeNotificationBody`); kết quả khớp file offline (thử mẫu 7,5 Khá).
- Màn chấm mới `components/dashboard/TeacherRubricExamPanel.tsx` (Bảng điều khiển → Năng lực → Chấm thi thực hành tổng hợp): DS SV lọc Chưa chấm/Chưa gửi, nút E/G/P/F to, lỗi loại trực tiếp = chạm nếu VI PHẠM, nháp localStorage từng SV, "Gửi điểm cho SV" ghi cnc_grades + notify_user_staff. Xem thử `/dev/cnc-cham`.
- Migration `20261128100000_cnc_grades_giang_vien_ghi` ĐÃ CHẠY (admin ghi cnc_grades).
- Từ nay chấm Phay trên web thay `docs/cnc-nhap-diem-phay.html` + script; 2 file HTML offline giữ làm dự phòng. Chưa có Ca/Máy/Đề trên màn web (ghi vào Nhận xét nếu cần).
- Chưa thử bằng tài khoản admin thật (Lưu/Gửi) — làm khi deploy.

Liên quan: [[project_thachlab_cnc_mo_lop_cdt24a]], [[project_thachlab_cnc_flipped]].
