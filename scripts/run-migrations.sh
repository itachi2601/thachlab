#!/usr/bin/env bash
# Chạy lần lượt các migration đang chờ lên Supabase production.
# Chạy trên máy Mac (cần supabase CLI đã `supabase link`), KHÔNG chạy trong sandbox.
#
#   bash scripts/run-migrations.sh            # hỏi xác nhận trước từng file
#   bash scripts/run-migrations.sh --yes      # chạy thẳng, không hỏi
#   bash scripts/run-migrations.sh --only 4   # chỉ chạy file thứ 4
#   bash scripts/run-migrations.sh --list     # chỉ xem danh sách, không chạy
#
# Mỗi file ghi log ra scripts/logs/. Dừng ngay khi một file lỗi.
# Quy tắc cho agent: xem AGENTS.md mục "Migration Supabase".
set -euo pipefail
cd "$(dirname "$0")/.."

# "<đường dẫn>|<mô tả ngắn>|<ghi chú thời điểm chạy>"
FILES=(
  "supabase/migrations/20261011200000_streak_moi_bai.sql|Chuỗi ngày tính mọi bài đạt điểm tối thiểu (không chỉ bài thuộc nguồn RP)|ngoài giờ học sinh làm bài"
  "supabase/migrations/20261011230000_phu_dao_don_muc_chi_vi_cau_kho.sql|Đóng ~174 mục phụ đạo chỉ mở vì câu Khó (có sao lưu)|lúc nào cũng được"
  "supabase/migrations/20261012120000_kiem_tra_dau_vao.sql|Kiểm tra đầu vào cho em vào lớp trễ: bảng entry_diagnostics + 4 hàm diagnostic_*|lúc nào cũng được"
  "supabase/migrations/20261013100000_lop_avcn_anh_van_chuyen_nganh.sql|Lớp Anh văn chuyên ngành Cơ khí (avcn): môn + lớp + chương + 10 bài, chỉ Chapter 8 công bố (chỉ chèn dữ liệu)|lúc nào cũng được"
  "supabase/migrations/20261013180000_avcn_de_luyen_tap_mo_cho_moi_nguoi.sql|Gỡ gắn lớp avcn khỏi đề 914 (RLS chặn HS vì lớp vào tự do không có user_classes), có sao lưu|lúc nào cũng được"
  "supabase/migrations/20261013200000_mon_va_lop_avcn_cttc.sql|Môn và 2 lớp học phần Anh văn chuyên ngành CTTC (CĐN CGKL 23A, CĐ CK 23A)|lúc nào cũng được"
  "supabase/migrations/20261013230000_tien_trinh_day_va_moi_chan_doan.sql|Tiến trình bài dạy theo khoá (tick đã dạy + ghi chú, thầy/trợ giảng dùng chung) + RPC thầy mời em làm kiểm tra đầu vào|lúc nào cũng được"
  "supabase/migrations/20261013233000_tien_trinh_day_ds_khoa.sql|Hàm teaching_courses: danh sách khoá + lịch tuần mà thầy/trợ giảng được ghi tiến trình dạy|lúc nào cũng được"
  "supabase/migrations/20261014100000_phu_dao_dang_ky_theo_chu_de.sql|Đăng ký phụ đạo chọn 1–3 chủ đề có đủ câu bài kiểm tra, chốt 6 giờ trước, báo trợ giảng + thầy qua chuông|lúc nào cũng được"
  "supabase/migrations/20261014110000_phu_dao_diem_danh_noi_phieu.sql|Phụ đạo: điểm danh có mặt/vắng, phiếu + bài kiểm tra cuối buổi nối với buổi lịch (slot_id), RPC bảng theo dõi cho thầy|lúc nào cũng được (chạy sau 20261014100000)"
  "supabase/migrations/20261014120000_staff_sua_sdt_hoc_sinh.sql|Hàm staff_set_student_phones: thầy/TA sửa SĐT học sinh + phụ huynh trong hồ sơ|lúc nào cũng được"
  "supabase/migrations/20261014140000_chan_doan_ban_do_xuat_phat.sql|Kiểm tra đầu vào có độ chắc (3 mức) → 4 nhóm vững/chưa vững/hiểu sai/chưa biết; phụ huynh chỉ thấy bản cắt; hàm diagnostic_maps cho trợ giảng|chỉ thay hàm, chạy lúc nào cũng được"
  "supabase/migrations/20261014150000_hsg9_cd17_thien_van.sql|Khoá HSG Vật lí: thêm CĐ17 Thiên văn (ẩn), đổi CĐ14 còn gương phẳng + bóng (chỉ chèn/đổi tên)|lúc nào cũng được"
  "supabase/migrations/20261014170000_teacher_lesson_notes.sql|Bảng teacher_lesson_notes: ghi chú giáo viên lúc dạy (RLS chỉ người viết, is_staff), chỉ thêm bảng mới|lúc nào cũng được"
  "supabase/migrations/20261014150000_giao_em_cho_tro_giang.sql|Nút Giao trợ giảng: bảng ta_student_handoffs + 4 hàm ta_handoff_* + trigger tự gán mục phụ đạo mới cho trợ giảng phụ trách|chạy lúc nào cũng được (chỉ thêm bảng + hàm)"
  "supabase/migrations/20261015200000_rank_ho_so_thanh_tuu_mua.sql|Hồ sơ thành tựu mùa: thêm cột vào rank_season_results + hàm rank_snapshot_season, rank_close_season chụp đầy đủ (chỉ thêm cột/thay hàm)|lúc nào cũng được"
  "supabase/migrations/20261015180000_phu_huynh_tu_noi_con.sql|Phụ huynh tự nối với con bằng tên + ngày sinh + SĐT: bảng parent_link_attempts, parent_link_requests + 4 RPC (claim_parent_by_child_info, request_parent_link_review, review_parent_link_request, search_students_for_link)|lúc nào cũng được (chỉ thêm bảng + hàm)"
  "supabase/migrations/20261015233000_ngay_sinh_tu_dang_ky.sql|Chép ngày sinh HS khai ở /dang-ky (metadata) sang profiles.birth_date (năm 1990–2015, có sao lưu) + handle_new_user tự chép cho tài khoản mới|lúc nào cũng được (chỉ ghi cột đang NULL + thay hàm)"
  "supabase/migrations/20261015234500_staff_sua_ngay_sinh.sql|Hàm staff_set_student_birth: thầy/TA sửa ngày sinh HS (ghi profiles + metadata) ở thẻ Liên lạc gia đình|lúc nào cũng được (chỉ thêm hàm)"
  "supabase/migrations/20261016120000_ta_phong_van_phu_dao.sql|Bảng ta_interviews + hàm ta_interview_save/list: trợ giảng ghi phỏng vấn HS về kênh tự thoát phụ đạo (trang /tro-giang/phong-van)|lúc nào cũng được (chỉ thêm bảng/hàm)"
  "supabase/migrations/20261016150000_ta_diem_thay_mac_dinh_day.sql|Điểm Thầy quan sát mặc định 10 (hàm ta_monthly_policy), không còn chặn chốt tháng vì thiếu điểm này|lúc nào cũng được, chỉ đổi 1 hàm|chạy lại bản trong 20261003150000_phu_dao_kiem_tra_cuoi_buoi.sql"
  "supabase/migrations/20261016170000_ta_he_so_phu_dao_1_1_1_2.sql|Hệ số phụ đạo trợ giảng 1,1 (1–2 em) / 1,2 (3–4 em) để chi phí tăng tối đa ~10% (hàm ta_monthly_policy)|lúc nào cũng được, chỉ đổi 1 hàm|chạy lại bản trong 20261016150000_ta_diem_thay_mac_dinh_day.sql"
  "supabase/migrations/20261016130000_hsg9_dot3_muc_noi_dung.sql|Khoá HSG Vật lí: tạo mục Lý thuyết + Bài tập mẫu (rỗng) cho CĐ15 Âm (150), CĐ16 (164), CĐ12 (153), bài vẫn ẩn|lúc nào cũng được (chỉ chèn)"
  "supabase/migrations/20261017120000_rate_limit_hardening.sql|Giới hạn tần suất: bảng rate_hits + rl_allow, chặn dò resolve_login_email/quiz_join, vá search_path hàm definer|lúc nào cũng được, nhưng nên ngoài giờ HS làm bài"
  "supabase/migrations/20261019120000_lop_casio_giai_vat_li_mtct.sql|Lớp + môn Giải Vật lí trên máy tính cầm tay (Casio): 1 chương + 5 bài ẩn (chỉ chèn dữ liệu)|lúc nào cũng được"
  "supabase/migrations/20261017150000_reset_code_manh_hon.sql|Mã đặt lại mật khẩu RS + 10 hex (trước 6), CHECK hạn tối đa 7 ngày cho bản ghi mới|lúc nào cũng được"
  "supabase/migrations/20261017190000_rank_bat_het_de_kiem_tra.sql|Bật nguồn RP mọi đề Kiểm tra/BTVN còn thiếu + đề đã nộp (mùa 4, 5) rồi tính lại mùa, có sao lưu|ngoài giờ học sinh làm bài"
  "supabase/migrations/20261017200000_rank_thong_bao_cong_bu_nang_nguong.sql|Chuông báo em được cộng bù RP + nâng min_rp mọi bậc mùa 4, 5 lên ×1,07 rồi tính lại, báo em tụt bậc, có sao lưu rank_tiers|ngoài giờ học sinh làm bài (chạy sau 20261017190000)"
  "supabase/migrations/20261017210000_rank_giu_bac_sau_nang_nguong.sql|Bảng rank_tier_floor + rank_refresh_student giữ bậc cho 13 em tụt do nâng ngưỡng, chuông cải chính|ngoài giờ học sinh làm bài (chạy sau 20261017200000)"
  "supabase/migrations/20261017220000_chan_doan_doc_ngan_hang.sql|Policy cho em vào trễ đọc câu ngân hàng của các bài cần bù khi chưa nộp kiểm tra đầu vào (sửa lỗi \"không có câu nào\")|lúc nào cũng được"
  "supabase/migrations/20261017230000_phu_dao_bo_de_luyen_tap.sql|Phụ đạo không sinh từ đề luyện tập: hàm exam_is_assessment + refresh_tutoring_needs chỉ xét đề kiểm tra/BTVN, dọn mục auto đang mở (có rollback)|lúc nào cũng được"
  "supabase/migrations/20261017235000_rank_bat_kiem_tra_nhanh_10rp.sql|Bật nguồn RP 10 cho mọi đề Kiểm tra nhanh/Kiểm tra hiểu bài/Luyện tập lẻ theo lớp mùa đang mở rồi tính lại mùa, có sao lưu|ngoài giờ học sinh làm bài (tính lại mùa)"
  "supabase/migrations/20261017230000_learning_events.sql|DT-01: bảng learning_events + log_learning_events(jsonb) + purge 12 tháng (pg_cron)|lúc nào cũng được"
  "supabase/migrations/20261017231000_feature_flags.sql|DT-12: bảng feature_flags theo lớp + feature_enabled(text)|lúc nào cũng được"
  "supabase/migrations/20261018100000_canh_bao_vang_mat_inactive_absent.sql|DT-07: student_alerts thêm inactive_7d + absent_streak, hàm sweep_engagement_alerts, pg_cron 6:00 VN hằng ngày|lúc nào cũng được; lần quét đầu có thể tạo nhiều cảnh báo"
  "supabase/migrations/20261018110000_on_tap_1_3_7_theo_co.sql|DT-04: trigger đổi lịch ôn câu sai thành 1/3/7 ngày chỉ cho lớp có cờ on_tap_1_3_7 (chưa bật lớp nào)|lúc nào cũng được"
  "supabase/migrations/20261018131000_sua_loc_hs_test_canh_bao.sql|Sửa DT-07: chỉ bỏ email hs.test% (HS thật cũng dùng @thachlab.local) khỏi cảnh báo inactive_7d|lúc nào cũng được; chạy TRƯỚC 6:00 sáng"
  "supabase/migrations/20261018120000_hsg9_dot4_muc_noi_dung.sql|Khoá HSG Vật lí: tạo mục Lý thuyết + Bài tập mẫu (rỗng) cho CĐ06 (151), CĐ07 (156), CĐ14 (158), CĐ08 (152), CĐ09 (163), bài vẫn ẩn|lúc nào cũng được (chỉ chèn)"
  "supabase/migrations/20261018123000_hsg9_yccd_guong_thien_van.sql|Khoá HSG Vật lí: thêm YCCĐ cho CĐ14 Gương phẳng (3 con) và CĐ17 Thiên văn (3 con), để bài tập mẫu gắn được topic|lúc nào cũng được (chỉ chèn)"
  "supabase/migrations/20261018140000_sync_exam_to_bank_khong_sinh_trung.sql|Sửa hàm sync_exam_to_bank: sửa câu trong đề thì cập nhật dòng ngân hàng cũ, không chèn dòng trùng (chỉ thay thân hàm; hoàn tác: scripts/data/gon-ngan-hang/sync_exam_to_bank.truoc.sql)|lúc nào cũng được"
  "supabase/migrations/20261018150000_read_depth_quiz.sql|Độ sâu đọc lý thuyết + quiz đã bấm: bảng lesson_read_depth (1 dòng/HS×mục×ngày) + rollup >90 ngày (pg_cron thứ Hai), nhánh read_depth trong log_learning_events, RPC teacher_lesson_read_depth|lúc nào cũng được"
  "supabase/migrations/20261018170000_canh_bao_bo_bai_kt_dung_han_va_is_test.sql|Cảnh báo Bỏ bài KT chỉ khi quá hạn (class_assessments.due_at) hoặc >=50% lớp đã nộp; thêm profiles.is_test (gắn cờ hs.test%/tên Test/Anonymus); sweep chỉ tính HS thật|lúc nào cũng được; sau đó chạy scripts/don-canh-bao-gia.mts"
  "supabase/migrations/20261018120000_phu_dao_nguong_10_cau.sql|Ngưỡng phụ đạo mới theo HS: cửa sổ 12 câu, >=10 câu sai >=50% (đường tắt >=5 câu sai >=80%), dọn mục auto đang mở rồi refresh (có rollback)|lúc nào cũng được"
  "supabase/migrations/20261018180000_sweep_engagement_bo_is_test.sql|Sửa sweep_engagement_alerts: bỏ tài khoản thử theo cờ profiles.is_test|lúc nào cũng được; chạy SAU 20261018170000"
  "supabase/migrations/20261018181000_user_classes_cho_phep_archived.sql|Cho phép user_classes.status = archived (lưu trữ tài khoản HS bị bỏ)|lúc nào cũng được"
  "supabase/migrations/20261018190000_staff_week_plans.sql|Bảng staff_week_plans: lịch tuần giảng viên hiện ở /tai-khoan (RLS chỉ chủ tài khoản đọc)|lúc nào cũng được"
  "supabase/migrations/20261018150000_push_thong_bao.sql|Thêm notifications.pushed_at + hàm claim_notification_pushes (đẩy thông báo ra màn hình khoá, tối đa 3/ngày)|lúc nào cũng được"
  "supabase/migrations/20261018160000_push_nhac_lui_dan.sql|Nhắc luyện hằng ngày lùi dần theo số ngày không học (ngày 0–3 mỗi ngày, rồi 5/7/14), thêm cột inactive_days|lúc nào cũng được"
  "supabase/migrations/20261018133000_phu_dao_khong_mo_lai_muc_da_dong.sql|Sửa ngưỡng phụ đạo: mục đã đóng (kể cả đạt bài tự kiểm tra) chỉ mở lại khi có đề kiểm tra mới; khôi phục mục bị mở lại nhầm (có rollback)|lúc nào cũng được"
  "supabase/migrations/20261020190000_avcn_tach_10_chuong.sql|AVCN: tách 1 chương 10 bài thành 10 chương, mỗi chương đúng 1 bài (chỉ dữ liệu, idempotent)|lúc nào cũng được"
  "supabase/migrations/20261021120000_on_tap_theo_chang.sql|Buổi ôn tập theo chặng: bảng review_sessions + 6 hàm review_* (thầy/trợ giảng điều phối, học sinh xem chặng; chỉ thêm mới)|lúc nào cũng được"
  "supabase/migrations/20261021130000_khoa_rpc_anon.sql|Rà bảo mật: thu quyền anon khỏi ~23 hàm definer nội bộ, siết đọc cnc_milling_quiz_attempts, hàm mới mặc định không mở anon (có rollback; thử quiz CNC của HS chưa đăng nhập sau khi chạy)|ngoài giờ HS làm quiz CNC"
  "supabase/migrations/20261021140000_khoa_noi_dung_can_dang_nhap.sql|Khoá lesson_items với khách (trừ 3 bài xem thử: 2, 20, 46); thêm lessons.is_preview (có rollback; sau khi chạy phải build + deploy lại)|lúc nào cũng được, rồi build + deploy ngay"
  "supabase/migrations/20261023120000_on_tap_dang_bai_tap.sql|Ôn tập theo chặng — ôn các dạng bài tập: bảng question_dang + hàm dựng đề ôn dạng + review_board thêm by_dang (chỉ thêm, không đụng dữ liệu cũ)|lúc nào cũng được"
  "scripts/sql/gan-dang-chuong3-l12.sql|Nạp 362 câu ngân hàng đã được Claude gán dạng bài tập mẫu (Chương 3 lớp 12) vào question_dang|lúc nào cũng được"
  "scripts/sql/gan-dang-chuong1-l11.sql|Nạp 380 câu ngân hàng gán dạng bài tập mẫu (Chương 1 Dao động, lớp 11) vào question_dang|lúc nào cũng được"
  "scripts/sql/gan-dang-chuong2-l11.sql|Nạp 411 câu ngân hàng gán dạng bài tập mẫu (Chương 2 Sóng, lớp 11) vào question_dang|lúc nào cũng được"
  "scripts/sql/gan-dang-chuong1-l12.sql|Nạp 165 câu ngân hàng gán dạng bài tập mẫu (Chương 1 Vật lí nhiệt, lớp 12) vào question_dang|lúc nào cũng được"
  "scripts/sql/gan-dang-chuong2-l12.sql|Nạp 255 câu ngân hàng gán dạng bài tập mẫu (Chương 2 Khí lí tưởng, lớp 12) vào question_dang|lúc nào cũng được"
  "supabase/migrations/20261024150000_exam_answer_server_grading.sql|P0 #1 chặng 1: chấm điểm server (trigger chấm lại exam_results/exam_question_results) + RPC get_exam_for_taking/submit_exam_attempt/get_exam_review/check_practice_answer/rank_fix_quiz_open + view exams_staff (chỉ thêm, có rollback; chạy xong: npx tsx scripts/doi-chieu-cham-diem-exam.mts 500)|lúc nào cũng được (chỉ tạo hàm)"
  "supabase/migrations/20261024160000_tuyen_sinh_trial_and_stats.sql|Tuyển sinh GĐ 0: bảng trial_requests + submit_trial_request (anon, giới hạn tần suất) + public_stats_cache/get_public_stats (cron 03:00 VN) + referrals|nên chạy sau 22h (lần tính số liệu đầu quét exam_results 12 tháng)"
  "supabase/migrations/20261024170000_on_tap_xem_lai_chang_em_sai.sql|Ôn tập theo chặng: review_board_stage (xem lại chặng cũ) + review_wrong_students (em nào đang sai câu/dạng nào); review_board giữ tên cũ, gọi sang hàm mới (chỉ tạo hàm, có rollback)|lúc nào cũng được"
  "supabase/migrations/20261024200000_lesson_practice_pool_ngan_hang.sql|Chặng 0: RPC lesson_practice_pool + check_bank_practice_answer (kho câu ngân hàng theo bài cho Luyện tập) + cột practice_question_results.bank_id|lúc nào cũng được"
  "supabase/migrations/20261024210000_lesson_practice_pool_noi_loc_de_danh_gia.sql|Chặng 0 bản nới: câu ngân hàng từ đề đánh giá vào kho Luyện tập khi em đã được xem đáp án đề đó (exam_answers_revealed)|lúc nào cũng được"
  "supabase/migrations/20261024220000_lesson_practice_pool_mo_ca_kho.sql|Chặng 0 mở cả kho: chỉ loại câu nguồn là đề kiểm tra thật (class_assessments/BTVN/TA/ôn tập), không tính đề thi thử gắn mục Kiểm tra|lúc nào cũng được"
  "supabase/migrations/20261024190000_lesson_notes.sql|Bảng lesson_notes: ghi chú riêng của học sinh theo mục bài học (RLS chỉ chủ sở hữu, giáo viên không đọc), chỉ thêm bảng mới|lúc nào cũng được"
  "supabase/migrations/20261025100000_on_tap_tu_hoc_ve_nha.sql|Ôn tập theo chặng: chế độ Tự học ở nhà (cột mode/due_at/sequential, hàm review_create_self, review_session_meta; thay review_my_state/list/set_stage/secs_left, buổi live chạy y như cũ)|lúc nào cũng được"
  "supabase/migrations/20261026150000_ta_xem_dap_an_de_trong_bai_hoc.sql|Trợ giảng xem được đáp án đề gắn trong bài học của lớp mình (exam_staff_can_read thêm nhánh lesson_items→chapter_classes)|lúc nào cũng được"
  "supabase/migrations/20261026200000_bucket_lesson_clips.sql|Bucket Storage công khai lesson-clips cho clip hiện tượng tự dựng (mp4 + ảnh bìa webp, ≤ 5 MB), chỉ thêm bucket|lúc nào cũng được"
  "supabase/migrations/20261026210000_on_tap_tu_hoc_thong_bao.sql|Ôn tập ở nhà: review_create_self gửi thông báo chuông trỏ /lop-hoc/on-tap/ cho cả lớp|lúc nào cũng được"
  "supabase/migrations/20261026230000_on_tap_tu_hoc_gui_bu_thong_bao.sql|Gửi bù thông báo chuông cho các buổi ôn ở nhà còn mở tạo trước đó (chỉ thêm dòng notifications, bỏ qua em đã có)|sau 22h, chỉ chạy MỘT lần"
  "supabase/migrations/20261027120000_de_ma_khach_xao_de_bang_diem.sql|Đề làm bằng mã không cần tài khoản: xáo câu + phương án mỗi lượt, nhập họ tên/MSSV/lớp, bảng điểm theo lớp (guest_exam_links/sessions + 3 RPC)|lúc nào cũng được"
  "supabase/migrations/20261027200000_quiz_ly_thuyet_mo_dap_an.sql|Quiz Kiểm tra nhanh ở mục ly_thuyet luôn mở đáp án (đề 1147 bị TA giao BTVN nên bị khoá 3 lượt); chỉ thay hàm exam_answers_revealed|lúc nào cũng được"
  "supabase/migrations/20261028100000_bai_tap_ngay_mo_theo_gio.sql|Ôn tập ở nhà: chặng mở theo giờ (open_at), review_roster (tên bạn đã nộp/chưa nộp), pg_cron mở bài + chuông mỗi sáng|lúc nào cũng được"
  "supabase/migrations/20261030100000_avcn_bai_11_on_thi_noi_cau.sql|AVCN: thêm chương 11 + bài 11 'Ôn thì và nối câu' (published=false, chỉ dữ liệu, idempotent)|lúc nào cũng được"
  "supabase/migrations/20261030120000_clip_choice.sql|Khung video thí nghiệm: bảng lesson_clip_choices (lựa chọn Dự đoán A–D lần đầu / HS / tn_id) + nhánh clip_choice trong log_learning_events + RPC teacher_clip_choice_stats + purge 12 tháng (chỉ thêm, có rollback)|lúc nào cũng được"
  "supabase/migrations/20261030200000_ta_mo_lai_khai_gio_thang.sql|Mở lại khai giờ trợ giảng cả tháng 10 tới 23:59 02/11 (ta_settings.reopen_*, policy + trigger: buổi đã duyệt TA sửa về Chờ duyệt); có rollback|lúc nào cũng được"
  "supabase/migrations/20261030210000_ta_quy_trinh_cuoi_thang.sql|Quy trình công TA hằng tháng: pg_cron ta-month-cycle mỗi giờ (báo cuối tháng 19h, mở ngày 1–3, nhắc ngày 3, khoá + báo thầy chốt), trigger ta_month_lock_guard khoá tháng cũ, bảng ta_month_appeals + 3 RPC khiếu nại; có rollback|lúc nào cũng được"
  "supabase/migrations/20261030230000_ta_he_so_1_15_1_3_1_5.sql|Hệ số trợ giảng từ 11/2026 cho mọi TA: phụ đạo ×1,15 (1–2 em) / ×1,3 (3–4 em), chữa bài thay thầy ×1,5; tháng 10 giữ ×1,1/×1,2/×1,6 (hàm ta_monthly_policy)|lúc nào cũng được, chỉ đổi 1 hàm|chạy lại hàm trong 20261016170000_ta_he_so_phu_dao_1_1_1_2.sql"
  "supabase/migrations/20261101130000_ta_phu_dao_khong_tran_4_em.sql|Bỏ trần 4 em/buổi phụ đạo khi trợ giảng điền tên (trigger ta_policy_session_guard); hệ số vẫn dừng ở mức 3+ em|lúc nào cũng được, chỉ đổi 1 hàm|chạy lại hàm trong docs/supabase-migration-ta-policy-oct2026.sql"
  "supabase/migrations/20261102080000_lop_worldskills_industrial_mechanics.sql|Học phần CTTC WorldSkills — Industrial Mechanics: môn + lớp worldskills-im, 5 chương, 16 bài (chỉ dữ liệu, idempotent, có rollback); nội dung ghi bằng scripts/dang-worldskills-im.sh|lúc nào cũng được"
  "supabase/migrations/20261105120000_similar_dang_questions.sql|RPC get_similar_dang_questions: câu tương tự ĐÚNG DẠNG (question_dang, bài + số dạng) cho nút Làm bài tương tự; chỉ tạo 1 hàm|lúc nào cũng được"
  "scripts/sql/gan-dang-chuong1-l12-bai4.sql|Nạp 46 câu ngân hàng gán dạng bài tập mẫu (L12 Bài 4 thực hành) vào question_dang (rollback: delete ... where source='claude-2026-11-05-chuong1-l12-bai4')|sau 22h"
  "scripts/sql/gan-dang-chuong2-l11-bai34.sql|Nạp 15 câu ngân hàng gán dạng bài tập mẫu (L11 bài 34) vào question_dang (rollback: delete ... where source='claude-2026-11-05-chuong2-l11-bai34')|sau 22h"
  "scripts/sql/gan-dang-chuong4-l12.sql|Nạp 367 câu ngân hàng gán dạng bài tập mẫu (L12 Ch.4 Hạt nhân) vào question_dang (rollback: delete ... where source='claude-2026-11-05-chuong4-l12')|sau 22h"
  "scripts/sql/gan-dang-chuong3-l11.sql|Nạp 351 câu ngân hàng gán dạng bài tập mẫu (L11 Ch.3 Điện trường) vào question_dang (rollback: delete ... where source='claude-2026-11-05-chuong3-l11')|sau 22h"
  "scripts/sql/gan-dang-chuong4-l11.sql|Nạp 89 câu ngân hàng gán dạng bài tập mẫu (L11 Ch.4 Dòng điện) vào question_dang (rollback: delete ... where source='claude-2026-11-05-chuong4-l11')|sau 22h"
  "scripts/sql/gan-dang-chuong1-l10.sql|Nạp 80 câu ngân hàng gán dạng bài tập mẫu (L10 Ch.1 Mở đầu) vào question_dang (rollback: delete ... where source='claude-2026-11-05-chuong1-l10')|sau 22h"
  "scripts/sql/gan-dang-chuong2-l10.sql|Nạp 522 câu ngân hàng gán dạng bài tập mẫu (L10 Ch.2 Động học) vào question_dang (rollback: delete ... where source='claude-2026-11-05-chuong2-l10')|sau 22h"
  "scripts/sql/gan-dang-chuong3-l10.sql|Nạp 348 câu ngân hàng gán dạng bài tập mẫu (L10 Ch.3 Động lực học) vào question_dang (rollback: delete ... where source='claude-2026-11-05-chuong3-l10')|sau 22h"
  "scripts/sql/gan-dang-chuong4-l10.sql|Nạp 319 câu ngân hàng gán dạng bài tập mẫu (L10 Ch.4 Năng lượng) vào question_dang (rollback: delete ... where source='claude-2026-11-05-chuong4-l10')|sau 22h"
  "scripts/sql/gan-dang-chuong5-l10.sql|Nạp 141 câu ngân hàng gán dạng bài tập mẫu (L10 Ch.5 Động lượng) vào question_dang (rollback: delete ... where source='claude-2026-11-05-chuong5-l10')|sau 22h"
  "scripts/sql/gan-dang-chuong6-l10.sql|Nạp 142 câu ngân hàng gán dạng bài tập mẫu (L10 Ch.6 Chuyển động tròn) vào question_dang (rollback: delete ... where source='claude-2026-11-05-chuong6-l10')|sau 22h"
  "scripts/sql/gan-dang-chuong7-l10.sql|Nạp 84 câu ngân hàng gán dạng bài tập mẫu (L10 Ch.7 Biến dạng) vào question_dang (rollback: delete ... where source='claude-2026-11-05-chuong7-l10')|sau 22h"
  "scripts/sql/gan-dang-chuong2-khtn9.sql|Nạp 15 câu ngân hàng gán dạng bài tập mẫu (KHTN9 Ch.2 Ánh sáng) vào question_dang (rollback: delete ... where source='claude-2026-11-05-chuong2-khtn9')|sau 22h"
  "scripts/sql/gan-dang-chuong3-khtn9.sql|Nạp 9 câu ngân hàng gán dạng bài tập mẫu (KHTN9 Ch.3 Điện) vào question_dang (rollback: delete ... where source='claude-2026-11-05-chuong3-khtn9')|sau 22h"
  "scripts/sql/gan-dang-hsg9-nen-tang.sql|Nạp 120 câu ngân hàng gán dạng bài tập mẫu (HSG9 Nền tảng) vào question_dang (rollback: delete ... where source='claude-2026-11-05-hsg9-nen-tang')|sau 22h"
  "scripts/sql/gan-dang-hsg9-co-hoc.sql|Nạp 522 câu ngân hàng gán dạng bài tập mẫu (HSG9 Cơ học) vào question_dang (rollback: delete ... where source='claude-2026-11-05-hsg9-co-hoc')|sau 22h"
  "scripts/sql/gan-dang-hsg9-nhiet-am.sql|Nạp 68 câu ngân hàng gán dạng bài tập mẫu (HSG9 Nhiệt & âm) vào question_dang (rollback: delete ... where source='claude-2026-11-05-hsg9-nhiet-am')|sau 22h"
  "scripts/sql/gan-dang-hsg9-dien.sql|Nạp 17 câu ngân hàng gán dạng bài tập mẫu (HSG9 Điện học) vào question_dang (rollback: delete ... where source='claude-2026-11-05-hsg9-dien')|sau 22h"
  "scripts/sql/gan-dang-hsg9-quang.sql|Nạp 46 câu ngân hàng gán dạng bài tập mẫu (HSG9 Quang) vào question_dang (rollback: delete ... where source='claude-2026-11-05-hsg9-quang')|sau 22h"
  "scripts/sql/gan-dang-hsg9-dien-tu.sql|Nạp 70 câu ngân hàng gán dạng bài tập mẫu (HSG9 Điện từ) vào question_dang (rollback: delete ... where source='claude-2026-11-05-hsg9-dien-tu')|sau 22h"
  "scripts/sql/soan-cau-dang-thieu-ly-thuyet.sql|Nạp 95 câu mới soạn cho 26 dạng lý thuyết/hiện tượng thiếu câu: question_bank (note soan-dang-thieu-ly-thuyet-20261105) + question_dang (unsure=false); CHỈ chạy sau khi thầy duyệt duyet.html|sau 22h|begin; delete from public.question_dang where source = 'claude-2026-11-05-soan-dang-thieu'; delete from public.question_bank where note = 'soan-dang-thieu-ly-thuyet-20261105'; commit;"
  "supabase/migrations/20261105200000_rank_mo_mua_2.sql|Rank: đóng mùa 5 Alpha test (chụp kết quả) + mở 4 mùa 02/11–17/01 theo khối (L12 Lôi Đình Cảm Ứng, L11 Thợ Săn Sóng, L10 Kỷ Nguyên Newton, L9 Bẻ Cong Ánh Sáng): bậc 0/180/…/1080, config chặn nhảy bậc, chép + bật nguồn RP, recompute|ngoài giờ HS làm bài (sau 22h)"
  "supabase/migrations/20261105220000_similar_practice_attempts.sql|Bảng mới similar_practice_attempts: ghi mỗi lượt Làm bài tương tự ở bài tập mẫu để đo Mẹo nhìn (chặng 5); HS chỉ insert, instructor/admin đọc|lúc nào cũng được|drop table if exists public.similar_practice_attempts;"
  "supabase/migrations/20261108120000_cnc_prep_responses.sql|CNC lớp đảo ngược: bảng mới cnc_prep_responses (quiz chuẩn bị tối trước + câu chưa rõ); SV ghi/đọc của mình, GV phân công khoá + admin đọc|lúc nào cũng được|drop table if exists public.cnc_prep_responses;"
  "scripts/sql/cnc-prep-buoi-2.sql|Nạp 5 câu quiz chuẩn bị buổi 2 CNC (exams.cnc_key prep-2, published=false; không ghi đè)|lúc nào cũng được|delete from public.exams where cnc_key = 'prep-2';"
  "supabase/migrations/20261109120000_shcn_lesson_key.sql|SHCN: thêm cột lesson_key (bài đọc tuần, dạng hk1/b03) vào homeroom_weekly_sessions|lúc nào cũng được|alter table public.homeroom_weekly_sessions drop column if exists lesson_key;"
  "supabase/migrations/20261109140000_de_danh_gia_mo_dap_an_sau_2_luot.sql|Đề đánh giá mở đáp án sau 2 lượt (trước 3) + hàm get_exam_wrong_notes (gợi ý vì sao phương án em chọn sai, không lộ đáp án); chỉ thay/thêm hàm|lúc nào cũng được"
  "supabase/migrations/20261111190000_va_bao_mat_buoc_1_ham_moi.sql|Vá bảo mật bước 1: thêm notify_user_staff, get_cnc_quiz_banks, cnc_milling_quiz_save, exam_has_essay; xoá rank_fix_quiz_submit(bigint,int) và 2 policy ghi của bảng checklist phay|lúc nào cũng được, TRƯỚC khi deploy client|supabase db query --linked -f perf/rollback/20261111190000_va_bao_mat_buoc_1_ham_moi.down.sql"
  "supabase/migrations/20261111200000_va_bao_mat_buoc_2_thu_quyen.sql|Vá bảo mật bước 2 (= P0 #1 chặng 3): thu quyền đọc exams.questions, thu notify_user + rank_gate_pool_ids về nội bộ, bỏ policy ghi thẳng cnc_milling_quiz_attempts|SAU khi chạy bước 1 VÀ deploy client; sau 22h|supabase db query --linked -f perf/rollback/20261111200000_va_bao_mat_buoc_2_thu_quyen.down.sql"
  "supabase/migrations/20261114120000_cnc_diem_hoc_phan.sql|Bảng cnc_grades: điểm học phần CNC (Tiện, Phay) mỗi SV, RLS chỉ đọc dòng của mình|lúc nào cũng được (bảng mới, không đụng dữ liệu cũ)|supabase db query --linked -f perf/rollback/20261114120000_cnc_diem_hoc_phan.down.sql"
  "supabase/migrations/20261116120000_bank_apply_question_fix.sql|Hàm bank_apply_question_fix: nút AI sửa lỗi sửa luôn câu gốc trong ngân hàng + mọi đề dùng câu đó|lúc nào cũng được (hàm mới)|supabase db query --linked -f perf/rollback/20261116120000_bank_apply_question_fix.down.sql"
  "supabase/migrations/20261118120000_tap_luyen.sql|Bảng workout_logs + body_measurements cho ứng dụng tập /tai-khoan/tap-luyen, RLS chỉ chủ tài khoản|lúc nào cũng được (bảng mới)|supabase db query --linked -f perf/rollback/20261118120000_tap_luyen.down.sql"
  "supabase/migrations/20261118150000_get_lesson_page_student.sql|RPC get_lesson_page_student: gộp 7 truy vấn trang /lop-hoc/bai (đề, tiến độ, kết quả, bài dở, luyện tập, mastery) thành 1 lần gọi; security invoker, chỉ thêm hàm|lúc nào cũng được (hàm mới); khuyên sau 22h cho đồng bộ deploy client|supabase db query --linked -f perf/rollback/20261118150000_get_lesson_page_student.down.sql"
  "supabase/migrations/20261118200000_review_stage_exams.sql|Báo lỗi #155: buổi ôn tập theo chặng tính cả đề mới của mục bài học (sau publish-theory-quiz --replace) — 2 hàm nội bộ review_stage_exams/review_stage_exam_now, thay review_student_stage/my_state/roster/board_stage/wrong_students; câu sai tách theo đề|ngoài giờ HS làm bài (sau 22h hoặc trước 6h)|supabase db query --linked -f perf/rollback/20261118200000_review_stage_exams.down.sql"
  "supabase/migrations/20261119090000_dinh_duong.sql|Bảng nutrition_days + nutrition_profile cho mục Sức khỏe › Dinh dưỡng, RLS chỉ chủ tài khoản|lúc nào cũng được (bảng mới)|supabase db query --linked -f perf/rollback/20261119090000_dinh_duong.down.sql"
  "supabase/migrations/20261119120000_body_measurements_neck_wrist.sql|Thêm cột neck_cm, wrist_cm (cho phép null) vào body_measurements để ước tính % mỡ và khung xương|lúc nào cũng được (chỉ thêm cột)|supabase db query --linked -f perf/rollback/20261119120000_body_measurements_neck_wrist.down.sql"
  "supabase/migrations/20261120120000_lesson_clip_views.sql|Việc 6 clip: bảng lesson_clip_views (mỗi lượt xem khung video thí nghiệm một dòng) + RPC log_clip_view + bảng cộng dồn lesson_clip_view_rollups, pg_cron rollup >12 tháng|lúc nào cũng được (bảng mới), khuyên sau 22h|supabase db query --linked -f perf/rollback/20261120120000_lesson_clip_views.down.sql"
  "supabase/migrations/20261122090000_bank_hs_khong_doc_dap_an_buoc_1.sql|Vá bảo mật chặng 4 bước 1: RPC bank_questions_for_student (câu ngân hàng đã lược đáp án cho phụ đạo/chẩn đoán), tutoring_exit_quiz_submit (chấm bài thoát phụ đạo ở server), diagnostic_check_answer + bảng entry_diagnostic_checks; chỉ thêm|lúc nào cũng được (TRƯỚC khi deploy client)|supabase db query --linked -f perf/rollback/20261122090000_bank_hs_khong_doc_dap_an_buoc_1.down.sql"
  "supabase/migrations/20261122100000_luyen_tap_cham_server_buoc_1.sql|Vá bảo mật: RPC practice_session_submit — phiên luyện tập chấm lại ở server từ câu gốc (qua check_practice_answer/check_bank_practice_answer), không tin điểm máy HS gửi; chỉ thêm hàm|lúc nào cũng được (TRƯỚC khi deploy client)|supabase db query --linked -f perf/rollback/20261122100000_luyen_tap_cham_server_buoc_1.down.sql"
  "supabase/migrations/20261122110000_bank_hs_khong_doc_dap_an_buoc_2.sql|Vá bảo mật chặng 4 bước 2: bỏ 2 policy HS đọc thẳng question_bank (lộ đáp án) + policy HS INSERT thẳng tutoring_exit_attempts (tự gửi điểm)|SAU khi client mới deploy ≥1 ngày, sau 22h hoặc trước 6h|supabase db query --linked -f perf/rollback/20261122110000_bank_hs_khong_doc_dap_an_buoc_2.down.sql"
  "supabase/migrations/20261122110500_luyen_tap_cham_server_buoc_2.sql|Vá bảo mật: bỏ 2 policy HS INSERT thẳng practice_sessions/practice_question_results (tự gửi điểm luyện tập → RP, chuỗi ngày)|SAU khi client mới deploy ≥1 ngày, sau 22h hoặc trước 6h|supabase db query --linked -f perf/rollback/20261122110500_luyen_tap_cham_server_buoc_2.down.sql"
  "supabase/migrations/20261125120000_on_tap_lich_on.sql|Ôn 5 phút: bảng on_tap_the (lịch ôn giãn cách từng thẻ, RLS không policy) + 3 RPC on_tap_ghi / on_tap_den_han / on_tap_trang_thai|lúc nào cũng được (chỉ thêm bảng rỗng + hàm)"
  "supabase/migrations/20261125180000_rank_my_status_on_tap.sql|Ôn 5 phút: rank_my_status() thêm trường on_tap_den_han (số thẻ đến hạn của chính mình, trần 99) cho /lop-hoc, không thêm round-trip; chữ ký/grant giữ nguyên; PHẢI chạy sau 20261125120000|lúc nào cũng được (chỉ thay 1 hàm)|supabase db query --linked -f perf/rollback/20261125180000_rank_my_status_on_tap.down.sql"
  "supabase/migrations/20261126090000_goi_ten_ngau_nhien.sql|Gọi tên ngẫu nhiên trong bài học: thêm hàm class_call_roster(p_class_id) (SECURITY DEFINER, chỉ GV/trợ giảng/admin của lớp) trả danh sách HS đang học; chỉ đọc|lúc nào cũng được (chỉ thêm 1 hàm)|supabase db query --linked -f perf/rollback/20261126090000_goi_ten_ngau_nhien.down.sql"
  "supabase/migrations/20261126100000_lop_cnctm1_bai_1_2.sql|CTTC Công nghệ chế tạo máy 1 (CĐ CK 25C): môn + lớp 'cnctm' (vào có duyệt), 2 chương/2 bài đầu (published=false), subjects + course_offering CNCTM-25C; chỉ chèn dữ liệu, idempotent|lúc nào cũng được (chỉ chèn dữ liệu); rollback: khối chú thích cuối file"
  "supabase/migrations/20261126140000_lop_gcpt_gia_cong_phi_truyen_thong.sql|CTTC Gia công phi truyền thống: môn + lớp 'gcpt' (vào có duyệt), 12 chương/12 bài (published=false), subjects; chỉ chèn dữ liệu, rollback cuối file|lúc nào cũng được (chỉ chèn vài dòng)"
  "supabase/migrations/20261126100000_goi_ten_chon_danh_sach.sql|Gọi tên ngẫu nhiên: thêm call_roster_lists() (danh sách lớp THPT + khoá CTTC người gọi dạy) + course_call_roster(p_course_id); chỉ đọc; chạy sau 20261126090000|lúc nào cũng được (chỉ thêm 2 hàm)|supabase db query --linked -f perf/rollback/20261126100000_goi_ten_chon_danh_sach.down.sql"
  "supabase/migrations/20261126110000_cnctm1_bai_3_4.sql|CTTC Công nghệ chế tạo máy 1: thêm chương/bài 3 Phôi và lượng dư, chương/bài 4 Chuẩn (published=false); chỉ chèn dữ liệu, idempotent; chạy sau 20261126100000_lop_cnctm1_bai_1_2|lúc nào cũng được (chỉ chèn dữ liệu); rollback: khối chú thích cuối file"
  "supabase/migrations/20261126110500_cnctm1_bai_5_6.sql|CNCTM 1: chương/bài 5 Độ chính xác gia công + 6 Thiết kế quy trình công nghệ (published=false) cho lớp 'cnctm'; chỉ chèn dữ liệu, idempotent; chạy sau 20261126100000_lop_cnctm1_bai_1_2|lúc nào cũng được (chỉ chèn dữ liệu); rollback: khối chú thích cuối file"
  "supabase/migrations/20261126111000_cnctm1_bai_7_9.sql|CNCTM 1: thêm 3 chương/3 bài 7–9 (mặt phẳng, mặt ngoài tròn xoay, mặt tròn xoay trong; published=false) vào môn/lớp cnctm; chỉ chèn dữ liệu, idempotent; chạy sau 20261126100000_lop_cnctm1_bai_1_2|lúc nào cũng được (chỉ chèn dữ liệu); rollback: khối chú thích cuối file"
  "supabase/migrations/20261126111500_cnctm1_bai_10_13.sql|CNCTM 1: thêm 4 chương/4 bài 10–13 (ren, then – then hoa, bánh răng, mặt định hình; published=false) vào lớp 'cnctm'; chỉ chèn dữ liệu, idempotent; chạy sau 20261126100000_lop_cnctm1_bai_1_2|lúc nào cũng được (chỉ chèn dữ liệu); rollback: khối chú thích cuối file"
  "supabase/migrations/20261127090000_lop_cnctm2_bai_14_19.sql|CTTC Công nghệ chế tạo máy 2: môn/lớp 'cnctm2' (vào có duyệt) + 6 chương/bài 14–19 (trục, càng, bạc, hộp, bánh răng, lắp ráp; published=false) + subjects; chỉ chèn dữ liệu, idempotent|lúc nào cũng được (chỉ chèn dữ liệu); rollback: khối chú thích cuối file"
  "supabase/migrations/20261127150000_gcpt_bai_thuyet_trinh.sql|GCPT: thêm bài 'Hướng dẫn thuyết trình nhóm' vào chương 1 (sort 2, published=false); chỉ chèn 1 dòng, rollback cuối file|lúc nào cũng được (chỉ chèn 1 dòng)"
  "supabase/migrations/20261127170000_gcpt_lop_hoc_phan_cdck_25b.sql|GCPT CĐ CK 25B: chuyển lớp học phần 'Các PPGCPTT' từ môn 'khac' sang môn 'gcpt' + ghi danh SV đang học lớp 'gcpt' vào lớp học phần (course_enrollments active); chỉ sửa dữ liệu, idempotent, rollback cuối file|lúc nào cũng được (chỉ sửa vài dòng dữ liệu)"
  "supabase/migrations/20261127180000_cnctm1_lop_hoc_phan_cdck_25c.sql|CNCTM 1 CĐ CK 25C: trigger đồng bộ user_classes (active) → course_enrollments khi môn chỉ có 1 lớp học phần + backfill SV lớp 'cnctm'/'gcpt' vào lớp học phần; idempotent, rollback cuối file|lúc nào cũng được (thêm 1 trigger + ghi danh vài dòng)"
  "supabase/migrations/20261127200000_abet_thu_du_lieu_pi.sql|ABET MET: 4 bảng abet_* (RLS admin) + RPC abet_nop_* theo token cho giáo viên nộp điểm câu PI + bucket riêng tư abet-minh-chung + seed 23 dòng kế hoạch PI và % đạt các năm trước; chỉ tạo mới, rollback cuối file|lúc nào cũng được (chỉ tạo bảng mới + chèn ~50 dòng)"
  "supabase/migrations/20261128100000_cnc_grades_giang_vien_ghi.sql|CNC: cho giảng viên (is_admin) ghi cnc_grades từ màn chấm web (2 policy insert/update + grant); không đụng dữ liệu, rollback cuối file|lúc nào cũng được (chỉ thêm quyền)"
  "supabase/migrations/20261129150000_ta_bat_buoc_ten_bai.sql|Phiếu trợ giảng: bắt buộc ghi tên bài/nội dung (lên lớp, phụ đạo, chấm bài) từ 29/11; chỉ thay 1 hàm trigger|lúc nào cũng được, SAU deploy form mới"
  "supabase/migrations/20261130120000_shcn_video_kiem_tra.sql|SHCN video thông báo tuần + 3 câu kiểm tra: 2 bảng mới (RLS, revoke) + 4 RPC shcn_video_*; chỉ tạo mới, rollback cuối file|lúc nào cũng được (chỉ tạo bảng/hàm mới)"
  "supabase/migrations/20261130150000_trial_requests_rieng_tu.sql|Đơn học thử: thông báo bỏ tên/SĐT (+ làm sạch thông báo cũ kind trial_request), trial_requests/referrals chỉ admin+instructor (bỏ trợ giảng); rollback cuối file|lúc nào cũng được (vài chục dòng notifications)"
  "supabase/migrations/20261130170000_cham_thuc_hanh_rubric.sql|Chấm thực hành theo rubric dùng chung (trang /giang-vien): 2 bảng mới practicum_rubrics/practicum_scores (RLS can_manage_course, SV đọc điểm đã gửi); rollback cuối file|lúc nào cũng được (chỉ tạo bảng mới)"
  "supabase/migrations/20261201120000_giong_van_thong_bao_loi.sql|Giọng văn thông báo lỗi: thay ~56 chuỗi raise exception xưng em/bạn/thầy trong hàm public đang chạy (đọc pg_get_functiondef, replace, create or replace); rollback perf/rollback/20261201120000_giong_van_thong_bao_loi.down.sql|lúc nào cũng được (chỉ thay hàm, không quét bảng)"
  "supabase/migrations/20261202150000_ta_ban_giao_buoi.sql|Bàn giao buổi trợ giảng: RPC ta_handover_feed (GV xem mọi lớp, TA chỉ khối mình) + trigger gửi thông báo cho TA buổi cùng khối diễn ra sau trong tuần khi phiếu lên lớp được nộp; chỉ tạo hàm/trigger mới, rollback cuối file|lúc nào cũng được (không quét bảng)"
  "supabase/migrations/20261203100000_cau_chum_dan_nhom.sql|Câu chùm kiểu đề Bộ: exam_q_public + mistake_q_public giữ dan/nhom, question_content_hash bỏ nhom/noiCauTruoc, guest_exam_start xáo theo khối chùm; chỉ thay 4 hàm, rollback cuối file|lúc nào cũng được (không quét bảng), TRƯỚC deploy giao diện câu chùm"
  "supabase/migrations/20261204150000_nhom_thuyet_trinh.sql|Nhóm thuyết trình theo lớp học phần (GCPT trước): 4 bảng course_group_* (RLS bật, revoke hết, chỉ qua RPC) + 15 RPC nhom_tt_* (GV can_manage_course; SV ghi danh active chọn/rời nhóm khi mở, chặn đủ người); chỉ tạo mới, rollback cuối file|lúc nào cũng được (chỉ tạo bảng/hàm mới), TRƯỚC deploy giao diện"
  "supabase/migrations/20261205090000_bank_apply_explanation_fix.sql|Lời giải ngân hàng không bị đề chép đè: RPC bank_apply_explanation_fix ghi explanation/distractorNotes vào ngân hàng + mọi bản sao cùng hash trong đề; trg_exams_sync_bank bỏ qua khi app.skip_bank_sync=1|lúc nào cũng được (chỉ thay 1 hàm trigger + thêm 1 hàm, không quét bảng)"
  "supabase/migrations/20261206100000_homeroom_portal_snapshots.sql|Bản chụp số liệu lớp chủ nhiệm từ portal Cao Thắng (rèn luyện, nợ môn/chứng nhận/BHYT/học phí, điểm TK, biên bản SHCN; chỉ MSSV): bảng homeroom_portal_snapshots, RLS chỉ GVCN (can_manage_course)/admin đọc; chỉ tạo bảng mới, rollback cuối file|lúc nào cũng được (chỉ tạo bảng mới)"
  "supabase/migrations/20261207100000_bank_review_items.sql|Trợ giảng duyệt câu ngân hàng trên web: bảng bank_review_items (RLS: chỉ is_staff đọc) + RPC bank_review_decide; chỉ tạo bảng/hàm mới, rollback cuối file|lúc nào cũng được (chỉ tạo bảng mới)"
  "supabase/migrations/20261207200000_rank_thi_thang_hang_khoi_9.sql|Thi thăng hạng thích ứng mở cho khối 9 (lớp KHTN 9, HSG 9 — mùa 29): rank_gate_grade nhận lớp tên kết thúc bằng 9; rollback cuối file|lúc nào cũng được (chỉ thay 1 hàm)"
  "supabase/migrations/20261209200000_dong_bo_lop_hoc_phan_vao_lop_noi_dung.sql|Ghi danh lớp học phần → tự có lớp nội dung (trigger trg_sync_course_to_class + backfill ~139 SV CNCTM/GCPT/AVCN; sự cố đề 1445 4/12)|lúc nào cũng được"
  "supabase/migrations/20261210120000_exam_groups_mot_ma_nhieu_de.sql|Nhóm đề: một mã QR chia đề lần lượt cho từng HS (bảng exam_groups + exam_group_assignments, 4 RPC exam_group_*; nhóm AVCN13 = đề 1449–1488); rollback cuối file|lúc nào cũng được (chỉ tạo bảng/hàm mới)"
  "supabase/migrations/20261210150000_shcn_bai_doc_tu_kiem_tra.sql|Bài đọc SHCN: câu tự kiểm tra chấm ở server (bảng homeroom_reading_questions + homeroom_reading_answers, RPC shcn_bai_doc_*), shcn_video_tuan trả đáp án cho GVCN; rollback cuối file|lúc nào cũng được (chỉ tạo bảng/hàm mới)"
  "supabase/migrations/20261211090000_nhom_thuyet_trinh_lam_tron_1.sql|Điểm thuyết trình nhóm làm tròn 1 chữ số theo quy chế: thay 2 hàm nhom_tt_gv_cham, nhom_tt_gv_diem_ca_nhan; rollback ghi cuối file|lúc nào cũng được (chỉ thay 2 hàm)"
  "supabase/migrations/20261211100000_nhom_thuyet_trinh_dong_gop.sql|Điểm xây dựng bài (SV nhóm khác hỏi/bổ sung/phản biện/trả lời): bảng course_contributions + course_contribution_scores (RLS, revoke), 3 RPC nhom_tt_gv_*_dong_gop, nhom_tt_gv_xem/nhom_tt_cua_toi thêm khoá; rollback cuối file|lúc nào cũng được (chỉ tạo bảng mới, thay 2 hàm đọc)"
  "supabase/migrations/20261211150000_ta_chuyen_luong_thang.sql|Chuyển lương trợ giảng: bảng ta_month_payouts (RLS, revoke), cột ta_assistants.qr_account/qr_extra (bí danh Thiên Phúc), 5 RPC admin ta_payouts_for_month/ta_mark_paid/ta_unmark_paid/ta_set_bank/ta_bank_list; rollback cuối file|lúc nào cũng được (chỉ thêm cột + bảng mới)"
  "supabase/migrations/20261211170000_ta_khoan_cong_them.sql|Khoản cộng thêm vào tiền chuyển tháng trợ giảng (hoàn chi phí…): bảng ta_month_extras (RLS, revoke) + RPC admin ta_extras_for_month/ta_set_extra; rollback cuối file|lúc nào cũng được (chỉ tạo bảng mới)"
  "supabase/migrations/20261212100000_mo_dap_an_khi_dat_70.sql|Mọi đề chỉ mở đáp án + lời giải khi có lượt đạt từ 7,0/10: hàm mới exam_review_unlocked, thay exam_submit_payload, get_exam_review, exam_answers_revealed (đề đánh giá bỏ nhánh 2 lượt/pass_score; Luyện tập trộn câu giữ nguyên); rollback perf/rollback/20261212100000_mo_dap_an_khi_dat_70.down.sql|lúc nào cũng được (chỉ thay/thêm hàm)"
  "supabase/migrations/20261212140000_mo_dap_an_70_chi_de_truong_so.sql|Thu hẹp ngưỡng 70%: chỉ đề mục Kiểm tra của bài giữa/cuối kì (kho đề các trường) + bài 132 thi thử trường/sở (trừ Đề nhanh) — hàm exam_reveal_at_70; đề khác về quy tắc 9/11; payload thêm reveal_at_70; bỏ exam_review_unlocked; rollback perf/rollback/20261212140000_mo_dap_an_70_chi_de_truong_so.down.sql|lúc nào cũng được (chỉ thay hàm)"
  "supabase/migrations/20261214150000_bay_cua_lop.sql|Bẫy của lớp: bảng class_traps + class_trap_sessions + class_trap_results (RLS, revoke), RPC GV/TG class_trap_save/_remove/class_traps_of_exam, RPC HS class_trap_overview/_session_start/_answer (câu tương tự cùng dạng từ ngân hàng, sai → student_mistakes); rollback cuối file|lúc nào cũng được (chỉ tạo bảng mới + hàm)"
  "supabase/migrations/20261215100000_gcpt_bai_7b_usm_song_ngu.sql|GCPT: thêm Bài 7b Ultrasonic Machining song ngữ (published=false) + đề Kiểm tra 20 câu gán lớp gcpt; tắt 2 trigger sync ngân hàng trong giao dịch; rollback cuối file|lúc nào cũng được (chỉ chèn 1 bài + 1 đề)"
  "supabase/migrations/20261215110000_gcpt_bai_7b_mo_hoc_tu_do.sql|GCPT Bài 7b học tự do: is_preview=true, bỏ gán lớp đề 1614, mô tả bài; rollback cuối file|lúc nào cũng được"
  "supabase/migrations/20261215140000_mon_gcpt_en_song_ngu_1.sql|Môn mới gcpt-en (GCPT song ngữ): academic_subjects/subjects/classes (vào tự do)/10 chương + bài 1–5 (published=false, is_preview) + đề 20 câu không gán lớp; chuyển lesson 238/đề 1614 sang chương 7; tắt 2 trigger sync ngân hàng; rollback cuối file|lúc nào cũng được (chỉ chèn dữ liệu)"
  "supabase/migrations/20261215140100_mon_gcpt_en_song_ngu_2.sql|Môn gcpt-en phần 2: bài 6, 8, 9, 10 + đề; chạy SAU phần 1; rollback cuối file phần 1|lúc nào cũng được (chỉ chèn dữ liệu)"
  "supabase/migrations/20261216100000_health_checkups.sql|Bảng health_checkups (kết quả khám sức khoẻ, chỉ chủ sở hữu xem, RLS); rollback perf/rollback/20261216100000_health_checkups.down.sql|lúc nào cũng được (bảng mới)"
  "supabase/migrations/20261218160000_ta_ra_soat_hieu_suat.sql|Rà soát trợ giảng ngày 15 + cuối tháng: ta_settings.perf_review_mode (mặc định draft), bảng ta_perf_review_runs/ta_perf_reviews (RLS, revoke), RPC preview/build/list/update/send/set_mode, pg_cron ta-perf-review mỗi giờ (chỉ ngày 15 và ngày cuối tháng, 8h tạo nháp + báo GV, chế độ auto gửi 17h); rollback cuối file|lúc nào cũng được (bảng mới + hàm; lượt tạo nháp đọc ~45 ngày ta_sessions + kết quả bài làm, nhẹ)"
)
# ĐÃ CHẠY 12/12/2026 (chạy tay từ worktree, sau dry-run rollback; 823 đề theo 70%, so với 9/11: 48 cặp HS–đề khoá, 229 mở thêm): 20261212140000_mo_dap_an_70_chi_de_truong_so
# ĐÃ CHẠY 12/12/2026 (chạy tay từ worktree, sau dry-run rollback; 363 cặp HS–đề bị khoá mới, 673 được mở thêm): 20261212100000_mo_dap_an_khi_dat_70
# ĐÃ CHẠY 11/12/2026 (chạy tay `supabase db query --linked -f` từ thư mục chính, sau dry-run rollback): 20261211100000_nhom_thuyet_trinh_dong_gop
# ĐÃ CHẠY 11/12/2026 11:48 (chạy tay, sau thử trong giao dịch rollback): 20261211150000_ta_chuyen_luong_thang
# ĐÃ CHẠY 11/12/2026 22h50 (chạy tay từ worktree, sau dry-run rollback): 20261211223000_rank_tach_mua_hsg9 — mùa 31 lớp 19, 11 em, 2065 RP giữ nguyên
# ĐÃ CHẠY 15/12/2026 (chạy tay `supabase db query --linked -f` từ worktree, sau dry-run rollback): 20261215100000_gcpt_bai_7b_usm_song_ngu
# ĐÃ CHẠY 16/12/2026 (chạy tay `supabase db query --linked -f`, sau dry-run rollback): 20261216100000_health_checkups
# ĐÃ CHẠY 15/12/2026 (chạy tay, sau dry-run rollback): 20261215110000_gcpt_bai_7b_mo_hoc_tu_do
# ĐÃ CHẠY 15/12/2026 (chạy tay `supabase db query --linked -f` từ worktree, sau dry-run rollback): 20261215140000_mon_gcpt_en_song_ngu_1, 20261215140100_mon_gcpt_en_song_ngu_2
# ĐÃ CHẠY 11/12/2026 (chạy tay, sau thử trong giao dịch rollback): 20261211170000_ta_khoan_cong_them
# ĐÃ CHẠY 11/12/2026 (chạy tay `supabase db query --linked -f` từ worktree, sau dry-run rollback): 20261211090000_nhom_thuyet_trinh_lam_tron_1
# ĐÃ CHẠY 10/12/2026 (chạy tay `supabase db query --linked -f` từ worktree, sau dry-run rollback): 20261210120000_exam_groups_mot_ma_nhieu_de
# ĐÃ CHẠY 09/12/2026 (chạy tay `supabase db query --linked -f` từ thư mục chính, sau dry-run rollback): 20261209200000_dong_bo_lop_hoc_phan_vao_lop_noi_dung
# ĐÃ CHẠY 02/12/2026: 20261202150000_ta_ban_giao_buoi
# ĐÃ CHẠY 30/11/2026 (chạy tay `supabase db query --linked -f` từ thư mục chính): 20261130200000_ta_tap_su_theo_don_gia
# ĐÃ CHẠY 30/11/2026 (chạy tay `supabase db query --linked -f` từ thư mục chính): 20261130180000_ta_phan_b_thang_11
# ĐÃ CHẠY 29/11/2026: 20261129150000_ta_bat_buoc_ten_bai
# ĐÃ CHẠY 28/11/2026 09:54: 20261128100000_cnc_grades_giang_vien_ghi
# ĐÃ CHẠY 27/11/2026: 20261127200000_abet_thu_du_lieu_pi
# ĐÃ ÁP 19/11/2026 (memory AVCN: lesson 202 chương 12, đề 1387–1396 đã có trên DB; file idempotent): 20261119150000_avcn_bai_12_de_thi_thu
# ĐÃ CHẠY 19/11/2026 08:05: 20261119090000_dinh_duong
# ĐÃ CHẠY 12/11/2026 08:52: 20261112100000_cnc_quiz_cham_server_buoc_2
# ĐÃ CHẠY 12/11/2026 08:45: 20261112090000_cnc_quiz_cham_server_buoc_1
# ĐÃ CHẠY 12/11/2026 08:15: 20261112070000_cnc_learning_result_kiem_dau_vao
# ĐÃ CHẠY 17/10/2026: 20261017180000_ta_giao_btvn_rieng
# ĐÃ CHẠY 15/10/2026 19:14: 20261015120000_vinh_danh_hoa_diem_xoay_vong
# ĐÃ CHẠY 14/10/2026 17:41: 20261014160000_course_mastery_radar
# ĐÃ CHẠY 13/10/2026 (00:44): 20261013150000_chapter_mastery_radar
# ĐÃ CHẠY 12/10/2026 (09:51): 20261012100000_hsg9_dot2_muc_noi_dung
# ĐÃ CHẠY 11/10/2026 (17:20): 20261011220000_phu_dao_bo_cau_kho
# ĐÃ CHẠY 11/10/2026 (16:49): 20261011210000_live_study_summary
# ĐÃ CHẠY 11/10/2026 (13:57): 20261011190000_mistake_review_mix_ok
# ĐÃ CHẠY 11/10/2026 (13:56): 20261011170000_rank_lop10_bat_nguon, 20261011170000_ta_reminders
# ĐÃ CHẠY 11/10/2026 (08:50): 20261011150000_student_mistakes_spaced_review, 20261011160000_rank_bat_nguon_thuong_chenh_lech
# ĐÃ CHẠY 11/10/2026: 20261011180000_ta_doc_ket_qua_lam_bai (dán tay vào SQL Editor), 20261010500000_notify_rp_thuong, 20261010600000_lop_hsg_vat_ly_9_duyet_tay, 20261010700000_ta_doc_thanh_vien_lop,
#   20261011100000_exam_ta_preview, 20261010800000_an_cau_cat_cut_hien_thi, 20261010150000_ta_sua_buoi_7_ngay_va_doi_anh,
#   20261011120000_question_bank_lint_flags, 20261011130000_bank_set_question_figure_service, 20261011140000_bank_replace_question_imgs
# ĐÃ CHẠY 10/10/2026 (13:11): 20261009180000_an_cau_de_hong_audit, 20261009100000_notify_exam_assigned, 20261006150000_quiz_live; 20261010200000_hsg9_dot1_muc_noi_dung bỏ qua vì DB đã có đủ mục + nội dung bài 154/155/160/162
# ĐÃ CHẠY 10/10/2026: 20261010400000_rank_chan_thuong_qua_cao, 20261010410000_rank_thu_hoi_rp_vuot (thu hồi 4.350 RP/79 dòng), 20261010420000_rank_ly_thuyet_muc_cong,
#   20261010300000_hsg_cham_nhanh (đã có bảng + 1 bài Pre-test; chạy lại báo policy tồn tại), 20261010100000_khoa_hsg9_vat_ly_khung
# ĐÃ CHẠY 14/11/2026 ~09:00 (chạy tay `supabase db query -f`, giao dịch tắt trg_exams_sync_bank): 20261006120000_fix_grade_ngan_hang_5_de_l11, 20261006130000_gan_lai_chu_de_5_de_l11
# ĐÃ CHẠY 8/10/2026 23:27: 20261008120000_rank_streak_week_theory_review
# ĐÃ CHẠY 5–6/10/2026 (đối chiếu log scripts/logs/, dọn khỏi FILES 7/10): 20261005140000_weakest_topics, 20261005100000_bank_grade_lop10,
#   20261005160000_push_subscriptions, 20261006120000_question_bank_dedup, 20261006120000_thpt_fee_ledger, 20261006180000_similar_bank_questions
# ĐÃ CHẠY 7/10/2026: 20261007070000_rls_backup_tables, 20261007120000_tu_vao_lop_thpt
# ĐÃ CHẠY 4/10/2026 22:58: 20261004120000_phu_dao_hang_cho, 20261004130000_phu_dao_xem_lai_ly_thuyet, 20261004230000_thpt_course_pairs
# ĐÃ CHẠY 4/10/2026: 20261004100000_bank_grade_thi_thu_tn
# ĐÃ CHẠY 3/10/2026 22:57: 20261003130000_parent_attendance_announcements, 20261003140000_rank_theory_rp, 20261003150000_phu_dao_kiem_tra_cuoi_buoi
# ĐÃ CHẠY 3/10/2026 13:30: 20261003100000_rank_gate_adaptive, 20261003110000_rank_rp_first_attempt, 20261003120000_distractor_notes
# ĐÃ CHẠY (kiểm trên production 3/10/2026 13:20 — hàm tồn tại, log scripts/logs/ không lỗi): 20260930160000_rank_title_distinct_questions (nhiều lần, idempotent),
#   20260930170000_question_bank_hash_ignore_image_ts + 20260930180000_bank_similarity_per_topic (1/10, file đã bị xoá khỏi đĩa),
#   20261001100000_resolve_login_email, 20261002100000_ta_all_classes, 20261002110000_staff_student_account (2/10 23:54).
# ĐÃ CHẠY 30/9/2026 (17:15): 20260930160000_exit_quiz_bank_children.sql
# ĐÃ CHẠY 30/9/2026 (16:07): 20260930110000_rank_board_by_tier.sql, 20260930120000_rank_gd1b_spacing_progress.sql,
#   20260930130000_rank_streak_freeze.sql, 20260930140000_rank_class_goal.sql, 20260930150000_rank_teacher_reports.sql (thứ tự 1 → 5)
# ĐÃ CHẠY 30/9/2026: 20260930100000_tutoring_exit_cooldown.sql
# ĐÃ CHẠY 29/9/2026 (17:43): 20260929130000_rank_weekly_goal_adaptive.sql
# ĐÃ CHẠY 29/9/2026 (14:04): 20260929100000_rank_restore_daily_streak.sql, 20260929110000_rank_progress_week.sql,
#   20260929120000_rank_honor_progress.sql (file 3 từng bị rollback rồi chạy lại; thứ tự 1 → 2 → 3)
# ĐÃ CHẠY 28/9/2026 (23:47): 20260928190000_rank_tier_names_lien_quan.sql
# ĐÃ CHẠY 28/9/2026 (11:39):
#   20260928170000_question_results_retention.sql (pg_cron đã bật, job question-results-rollup 0 20 1 * *)
# ĐÃ CHẠY 28/9/2026 (10:55):
#   20260928150000_drop_question_bank_backup.sql
# ĐÃ CHẠY 28/9/2026 (13:46): 20260928180000_rank_public_honor_v2.sql
# ĐÃ CHẠY 28/9/2026 (11:39): 20260928160000_rank_public_honor.sql
# ĐÃ CHẠY 28/9/2026 (10:42):
#   20260928100000_rank_specialist_difficulty.sql
#   20260928130000_rank_title_code_in_class_rpcs.sql
# ĐÃ CHẠY 26–27/9/2026, không đưa vào danh sách nữa:
#   20260925120000_perf_indexes.sql
#   20260925130000_perf_rpc_gv.sql
#   20260925140000_perf_rls.sql
#   20260925150000_difficulty_source.sql
#   20260925160000_mastery.sql
#   20260926100000_rank_paragon.sql
#   20260926110000_rank_exclude_staff.sql
#   20260926120000_lesson_item_draft_publish.sql
#   20260926130000_exam_violation_alert.sql
#   20260926140000_fix_rls_tautology.sql
#   20260926150000_fix_question_bank_similarity_timeout.sql
#   20260927100000_class_announcement_exam.sql
#   20260927110000_bug_report_question_link.sql
#   20260927120000_lesson_item_summary.sql
#   20260927130000_homework_check.sql
#   20260927140000_class_review_homework.sql
#   20260927150000_exam_class_access.sql (chạy trực tiếp bằng đường dẫn tuyệt đối,
#     không qua script này vì worktree không có supabase link)

AUTO=0; ONLY=""; LIST=0
while [[ $# -gt 0 ]]; do
  case "$1" in
    --yes|-y) AUTO=1; shift ;;
    --only) ONLY="$2"; shift 2 ;;
    --list|-l) LIST=1; shift ;;
    *) echo "Tham so khong hieu: $1"; exit 2 ;;
  esac
done

if [[ $LIST -eq 1 ]]; then
  printf '%s\n' "Cac migration dang cho:"
  for i in "${!FILES[@]}"; do
    IFS='|' read -r f desc when <<< "${FILES[$i]}"
    printf '  %d. %-52s %s  [%s]\n' "$((i+1))" "$(basename "$f")" "$desc" "$when"
  done
  exit 0
fi

command -v supabase >/dev/null || { echo "Chua cai supabase CLI"; exit 1; }
[[ -f supabase/.temp/project-ref ]] || { echo "Chua 'supabase link' project"; exit 1; }
echo "Project: $(cat supabase/.temp/project-ref)"
echo "Tong: ${#FILES[@]} file."
[[ ${#FILES[@]} -eq 0 ]] && { echo "Khong co migration nao dang cho."; exit 0; }

mkdir -p scripts/logs
STAMP=$(date +%Y%m%d-%H%M%S)

for i in "${!FILES[@]}"; do
  n=$((i+1))
  IFS='|' read -r f desc when <<< "${FILES[$i]}"
  [[ -n "$ONLY" && "$ONLY" != "$n" ]] && continue
  [[ -f "$f" ]] || { echo "Thieu file: $f"; exit 1; }

  echo
  echo "=== [$n/${#FILES[@]}] $(basename "$f") ==="
  echo "    $desc"
  echo "    Thoi diem: $when"


  if [[ $AUTO -eq 0 ]]; then
    read -r -p "    Chay file nay? [y/N] " ans
    [[ "$ans" =~ ^[yY]$ ]] || { echo "    Bo qua."; continue; }
  fi

  log="scripts/logs/${STAMP}-$(basename "$f" .sql).log"
  if supabase db query --linked -f "$f" 2>&1 | tee "$log"; then
    echo "    OK -> $log"
  else
    echo "    LOI o file $n. Da dung. Xem $log"
    down="perf/rollback/$(basename "$f" .sql).down.sql"
    [[ -f "$down" ]] && echo "    Rollback: supabase db query --linked -f $down"
    exit 1
  fi
done

echo
echo "Xong. Kiem tra lai:"
echo "  npx tsx scripts/perf-compare-rpc.mts    # doi chieu RPC vs duong cu"
echo "Backfill muc do (GHI THAT, khong co dry-run) — thu nho truoc:"
echo "  npx tsx scripts/backfill-question-bank-difficulty.mts 20"
