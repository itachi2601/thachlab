# Archive — memory đã xong / không còn treo (KHÔNG nạp vào context; grep khi cần tra)
Chuyển ra khỏi MEMORY.md 28/9/2026 để giảm ~40% token index mỗi phiên. File memory vẫn còn nguyên.

- [ThachLab vision](project_thachlab_vision.md) — brand-first roadmap, then LMS (500+ students, Supabase candidate, YouTube videos)
- [ThachLab LMS](project_thachlab_lms.md) — Supabase schema sẵn sàng, chờ user gửi URL/anon key; pipeline nhập đề Azota
- [Migrate Supabase Sydney→Singapore](project_thachlab_supabase_region_migration.md) — HOÀN TẤT + cutover production 28/9/2026; chỉ còn treo quyết định Pause/Delete project Sydney cũ
- [CTTC roster import](project_thachlab_cttc_roster_import.md) — Excel→tài khoản+bảng điểm, project's first Edge Function; đã deploy (xác nhận lại 21/9/2026)
- [Lesson importer](project_thachlab_lesson_importer.md) — "upload bài bằng LaTeX" pipeline: JSON bundle → trang /quan-tri/nhap-bai → Supabase
- [Lớp chủ nhiệm CTTC](project_thachlab_homeroom.md) — môn gddd-ptnn: điểm danh + bảng điểm thang 10 + hạnh kiểm; đã deploy 21/9/2026
- [Phân tích & cảnh báo phụ đạo](project_thachlab_exam_analytics.md) — exam_question_results, student_alerts, tab Phân tích; đã deploy 21/9/2026
- [Track CTTC/THPT + trang HS](project_thachlab_track_student_home.md) — profiles.track tách 2 hệ; đã deploy 21/9/2026
- [Khôi phục bài đăng](project_thachlab_restore_posts.md) — posts bị xóa; thầy bỏ qua 21/9/2026, đừng chủ động nhắc lại
- [6 mục bài học](project_thachlab_lesson_sections.md) — bài tập mẫu tự chấm + phiên luyện tập + BTVN; đã deploy (7bb1fa06)
- [Bài 8 Mô tả sóng](project_thachlab_bai8_mo_ta_song.md) — đã đăng; 6 câu nhãn thô + lời giải Câu 38 lệch, chờ thầy quyết
- [Bài 9 Khái niệm từ trường](project_thachlab_bai9_tu_truong.md) — Luyện tập (đề 19) + BTVN (đề 20) 19/9/2026; vài câu chờ thầy chốt
- [Bài 13 Điện xoay chiều](project_thachlab_bai13_dien_xoay_chieu.md) — 2 đề BTVN (21, 22) 19/9/2026; vài câu lỗi đề gốc chờ thầy chốt
- [Đăng đề kiểu Azota](project_thachlab_dang_de_azota.md) — trang /quan-tri/dang-de, đã deploy 19/9/2026; nhap-bai dùng chung UI (5ee6a43c)
- [Đăng đề có nhãn YCCĐ](project_thachlab_dang_de_tags.md) — dòng "Chủ đề:"/"Dạng:" + bảng Phân loại câu; đã deploy 19/9/2026
- [Chống gian lận làm bài](project_thachlab_exam_proctoring.md) — theo dõi rời tab + ép fullscreen; đã deploy 21/9/2026
- [Trang HS 3 mục](project_thachlab_student_home_3muc.md) — việc cần làm · BTVN · chủ đề cần phụ đạo; đã deploy 21/9/2026
- [Thiết kế lại UI bài học](project_thachlab_lesson_ui_redesign.md) — đợt 4 22/9/2026 (fb0ecbb8) xong; kết quả, làm bài chưa làm
- [Thiết kế lại trang quản trị](project_thachlab_admin_redesign.md) — app shell + class admin-*; deploy 21/9/2026 (9ffde8f9); chưa test GV giới hạn khu vực
- [Mô tả bài học](project_thachlab_lesson_description.md) — 118/118 bài THPT có YCCĐ từ PDF Bộ GD 22/9/2026; đã deploy
- [Trang chủ redesign](project_thachlab_home_redesign.md) — 22/9/2026 (06866fcb); thiếu ảnh thầy + ảnh 3 câu hỏi phụ
- [CNC kiểm tra redesign](project_thachlab_cnc_kiem_tra_redesign.md) — bài học CNC hardcode→DB; f75023fe + 2 migration; đã push
- [4 chương HK2 lớp 10](project_thachlab_hk2_lop10_4chuong.md) — 12/12 bài đăng 24/9/2026 (exam 102-113); vài lưu ý cần rà
- [Khôi phục bài làm dở](project_thachlab_exam_resume.md) — ExamRunner tự lưu 15s; deploy 24/9/2026, chưa test thoát giữa chừng
- [Bài tập mẫu lẫn lý thuyết](project_thachlab_mixed_worked_examples_audit.md) — sửa xong 2 bài (83, 131) 25/9/2026
- [Vá lỗ hổng /kiem-tra/lam](project_thachlab_exam_class_access_fix.md) — XONG 27/9/2026, không còn treo
- [Bảng câu hỏi chia mục TN/ĐS/TLN](project_thachlab_exam_question_order.md) — commit+push 26/9/2026, chưa test UI thật
- [Chấm BTVN + BTVN ôn tập](project_thachlab_homework_check.md) — XONG 27/9/2026; chưa test tài khoản thật
- [Xem như SV CTTC 3 môn](project_thachlab_preview_cttc_student.md) — nút admin ghi danh thật rồi giả lập; deploy 25/9/2026
- [Huy chương rank](project_thachlab_rank_badge_medal.md) — RankBadge huy chương + TierLadder; deploy 26/9
- [Huy hiệu Vô Song (Paragon)](project_thachlab_paragon_badge.md) — trên Chí Tôn; aaf7e464 deploy 26/9; thầy chưa xác nhận
- [Chuỗi ngày (streak)](project_thachlab_daily_streak.md) — nhiệm vụ hằng ngày gắn rank; deploy 25/9/2026; chưa test HS thật
- [Kiểm hồi quy AuthProvider](project_thachlab_auth_regression_test.md) — 3 tài khoản test + worktree riêng, PASS 26/9/2026
- [Skill bien-ban-shcn](project_thachlab_bien_ban_shcn_skill.md) — 27/9: đăng nội dung tuần lên tab Sinh hoạt lớp; chưa xác nhận migration shcn prod
- [Quy tắc perf khi đăng](project_thachlab_perf_publish_rule.md) — 28/9: rule vào AGENTS.md + 6 skill
- [Supabase log ingestion](project_thachlab_supabase_log_ingestion.md) — 0,83/1 GB 28/9/2026, đã giảm autosave/heartbeat (af656f0a)
- [Vinh danh tuần trang chủ](project_thachlab_public_honor_board.md) — v2 (20260928180000) deploy + chạy 28/9; còn treo tài khoản test + thầy xem web
- [Lộ trình huy hiệu theo lớp](project_thachlab_title_grade_roadmap.md) — tab "Theo lớp" trang Rank; deploy 28/9/2026, chưa test UI
- [Lớp 12 Từ trường/Điện từ](project_thachlab_l12_tu_truong_dien_tu.md) — 12 chủ đề GV gộp 6 lesson_items, dọn quiz trùng + 24 câu ẩn 26/9; bài học rút ra → feedback_content_images_eyeball

## Chuyển từ MEMORY.md ngày 10/10/2026 (dọn index)
- [Thiết kế huy hiệu](project_thachlab_specialist_badge_design.md)
- [Bảng tuần của lớp](project_thachlab_class_rank_board.md)
- [GĐ 1b rank](project_thachlab_gd1b_rank.md)
- [Welcome panel](project_thachlab_welcome_panel.md)
- [VL12 Ch1 lý thuyết](project_thachlab_vl12_chuong1_ly_thuyet.md) — bài 3,4 CHƯA ghi DB
- [Bài 11 VL12 thực hành](project_thachlab_l12_thuc_hanh_cam_ung_tu.md) — treo ghi DB bài 12 + 4 bài sửa hình
- [L10 lý thuyết Ch5–7](project_thachlab_l10_ly_thuyet_ch5_7.md) — L11 còn 6 bài, L12 còn 1
- [Thay ví dụ xưởng](project_thachlab_vi_du_doi_song_thay_xuong.md) — 53 bài xong
- [Khả năng đọc WCAG](project_thachlab_kha_nang_doc.md) — `npm run check:a11y`
- [Bài mẫu trống](project_thachlab_worked_examples_blank.md) — đã vá, gốc chưa xác nhận
- [Navbar topbar](project_thachlab_navbar_topbar.md) — live; chờ kiểm 360/375px
- [Hero tab Hình chiếu](project_thachlab_hero_hinhchieu.md) — chưa deploy
- [Thiết kế huy hiệu](project_thachlab_specialist_badge_design.md) — design system Cowork; 96/96 + 13 BST đã có
- [Bảng tuần của lớp](project_thachlab_class_rank_board.md) — top tuần / vị trí em; khối phân bố bậc chưa làm
- [GĐ 1b rank – gộp main + deploy](project_thachlab_gd1b_rank.md) — #1–5 đã vào main, còn kiểm deploy + dọn docs/stash
- [Bảng chào mừng theo vai](project_thachlab_welcome_panel.md) — WelcomePanel + gợi ý HS/GV THPT; PR #17 đã merge main + deploy 2026-09-30, còn chờ kiểm bằng mắt từng vai
- [Chương 1 VL12 — lý thuyết tương tác](project_thachlab_vl12_chuong1_ly_thuyet.md) — bài 3 Nội năng/ĐL1 (lesson 4) + bài 4 Thực hành (lesson 5) soạn 4/10/2026, CHƯA ghi DB; số đo độ dài + 6 lỗi hình SVG đã gặp
- [Khả năng đọc WCAG 2/10](project_thachlab_kha_nang_doc.md) — P0+P1/P2 đã vào main; chuẩn docs/UI.md, `npm run check:a11y`; treo: xem ReadingZone khi đăng nhập, text-violet theme sáng
- [Bài mẫu trống dù DB còn (4/10)](project_thachlab_worked_examples_blank.md) — file tĩnh không chứa lời giải, lượt Supabase hỏng → trống; đã vá + deploy 5967310a8; nguyên nhân gốc trên máy thầy chưa xác nhận
- [Top bar Navbar 4/10](project_thachlab_navbar_topbar.md) — sửa N2/D2/M2 + dropdown "Thêm", đã live 2026-10-04 (e1c8e7651, a849aa18c); chờ kiểm khi đăng nhập ở 360/375px
- [Hero tab 4 "Hình chiếu"](project_thachlab_hero_hinhchieu.md) — bóng của M quay đều đồng nhịp với con lắc lò xo nằm ngang trên CÙNG một trục x (4/10); 34 kiểm toán + ảnh 360/375/1440, JS tải đầu trang chủ không đổi (216 KB gzip); quyết định đã chốt: "đồng nhịp ≠ trùng vị trí" (khớp ω chỉ làm hiệu pha THÔI TĂNG) · treo: chưa deploy, chưa nhúng vào bài 1 lớp 11 (repo chưa có cơ chế mount mô phỏng trong ContentHtml)
- [Rà soát 18 bài L12 (6/10)](project_thachlab_l12_ra_soat_2026_10_06.md) — đã sửa + vào main; treo: ghi DB, thầy đối chiếu SGK (Boyle/Charles, khí thực, bếp từ), xem 375px
- [L11: 6 bài lý thuyết còn lại 9/10](project_thachlab_l11_6_bai_con_lai.md) — 6/6 đăng + deploy; treo video + thầy đối chiếu SGK; L10/L11/L12 đã đủ bài tương tác

- [Tối ưu tốc độ](project_thachlab_perf_optimization.md) — 5 đợt xong 27/9
- [Hoạt động lớp học](project_thachlab_hoat_dong_lop_hoc.md) — quiz live PIN; migration đã chạy, deploy 12/10

- [Credit $100 Anthropic API](project_thachlab_anthropic_credit.md) — hết hạn 22/10/2026, chỉ API/Batch
- [Quy chế trợ giảng](project_thachlab_ta_policy.md) — chấm tháng + hệ số lương; đã deploy
- [Dọn dung lượng Mac 11/10](project_thachlab_may_mac_dung_luong.md) — xoá ~/Documents/THPT (không sao lưu), Parallels, TeX Live→BasicTeX, tắt Time Machine; đường dẫn THPT trong memory cũ không còn
- [Dashboard GV THPT](project_thachlab_dashboard_gv_thpt.md) — lọc đề theo khối + gộp tab xong 13/10 (137387c07); chưa thử trình duyệt, chưa push
- [GĐ 1b rank – đã hoàn tất](project_thachlab_gd1b_rank.md) — xong 2/10, migration đã chạy; chỉ còn thầy kiểm bằng mắt

- [HS Test + gieo/dọn dữ liệu thử](project_thachlab_hs_test_accounts.md) — 2 tài khoản lớp 12, đổi mật khẩu bằng scripts/doi-mk-hs-test.mjs
- [Rà UI HS tìm bài/ôn tập 17/10](project_thachlab_ui_hs_tim_bai_on_tap.md) — 4 đợt đã lên site; treo 2 điểm nhỏ
- [Gán lớp cho đề](project_thachlab_gan_lop_de.md) — 17/10 gán hết trừ 10 đề AVCN (cố ý trống); RLS giấu đề lớp khác
- [Tài nguyên bài học + PhET hàng loạt](project_thachlab_tai_nguyen_bai_hoc_skill.md) — 49 bài/55 khối đã đăng 18/10

## Chuyển từ MEMORY.md ngày 22/10/2026
- [Auto-resume hết hạn mức](feedback_spend_limit_auto_resume.md)
- [Cache SGK PDF](reference_sgk_pdf_text_cache.md)
- [Claude API thinking](reference_anthropic_api_thinking_max_tokens.md) — max_tokens ≥16000
- [Bug ExamRunner chuyển câu](project_thachlab_examrunner_nav_bug.md) — trạng thái sửa chưa rõ
- [Kiểm tra định kỳ](project_thachlab_periodic_exam.md) — 11 mục ẩn, chờ gắn đề
- [Chương trình DT 16/10](project_thachlab_dt_audit.md) — DT-01/03/04/07/12/16
- [Rà soát giao diện 13/10](project_thachlab_ra_soat_giao_dien.md) — 10 điểm + 2 lỗi; phân công ở
- [Kiểm tra đầu vào em vào trễ](project_thachlab_kiem_tra_dau_vao.md) — deploy 12/10, chưa thử HS thật
- [Radar có điểm số](project_thachlab_radar_diem_so.md) — deploy 14/10; treo thử 375px thật
- [CNC lớp đảo ngược](project_thachlab_cnc_flipped.md) — 12 buổi; flip-1 lên web; treo duyệt bảng 12 buổi
- [Thẻ Vật lý quanh ta](project_thachlab_vat_ly_quanh_ta_the.md) — xong 14/10; treo Gemini tìm ảnh, chưa deploy
- [Casio Vật lí (MTCT)](project_thachlab_casio_vat_ly.md) — WP-01,03..06 xong 18/10
- [Mobile PWA](project_thachlab_mobile_pwa.md) — push thông báo + nhắc lùi dần đã deploy 18/10 (chuyển 30/10)
- [Cải tiến chương 1 L12 + toàn site](project_thachlab_cai_tien_chuong1_l12.md) — đo 112 bài 18/10 (chuyển 30/10)
- [Rà soát 22/10 + dọn lint](project_thachlab_ra_soat_22_10_lint.md) — lint 0 lỗi; còn CI gate (chuyển 30/10)
- [Decoder MTEF v2](project_thachlab_mtef_decoder_v2.md) — dùng công cụ có sẵn
- [Đăng lý thuyết riêng](project_thachlab_dang_ly_thuyet_only.md) — /quan-tri/bai-hoc, click phải qua JS
- [L10 Ch.4 lý thuyết rà soát](project_thachlab_l10_ly_thuyet_ch4.md) — B23–27 lesson 68–72, đã đăng 30/10 (chuyển 31/10)
- [Video khung bán tương tác](project_thachlab_video_khung_tuong_tac.md) — khung 6 ô; 14 bài L12 đã đăng (chuyển 31/10)

## Chuyển từ MEMORY.md 2026-11-05 (đã xong/đã deploy, chi tiết trong file)
- [AVCN Cơ khí](project_thachlab_avcn.md) — lớp avcn vào tự do; Chapter 8 đăng 13/10
- [Kho bẫy trộn câu ok](project_thachlab_kho_bay_tron_cau_ok.md) — chưa thử HS thật
- [Lịch công tác tuần](project_thachlab_lich_tuan.md) — skill lich-tuan + /tai-khoan
- [Nền SÁNG mặc định](project_thachlab_nen_sang.md) — `docs/MAU-NEN-SANG.md`
- [Báo live đang học](project_thachlab_bao_live_dang_hoc.md) — heartbeat chỉ ở lý thuyết
- [Hình OpenStax cho L12](project_thachlab_hinh_openstax.md) — chèn ảnh thẳng, không vẽ lại SVG
- [Sơ đồ tư duy chương](project_thachlab_so_do_tu_duy_chuong.md) — L12/L10 Ch.3 đã deploy  (chuyển 17/11: đã deploy, chương khác dùng skill so-do-tu-duy-chuong)

## Chuyển từ MEMORY.md khi rút gọn 18/11/2026
- [Video thí nghiệm tự dựng](project_thachlab_video_thi_nghiem_tu_dung.md) — lô 1–9 + sửa hộp exp đã đăng 18/11
- [L11 5 đề: tên chủ đề trong đề](project_thachlab_l11_5_de_chu_de_exams.md) — xong 22/11: 126/129 khớp, không cần vá
## Chuyển từ MEMORY.md 7/12/2026
- [ABET thu dữ liệu PI](project_abet_thu_du_lieu_pi.md) — ĐÃ CHUYỂN sang ck-caothang 01/12/2026; thachlab chỉ còn trang chuyển hướng
- [Đề thi thử trường/sở](project_thachlab_de_thi_thu_truong_so.md) — 304 file CHƯA ĐĂNG
- [Rà quiz + độ dài theo chương](project_thachlab_ra_soat_quiz_do_dai.md) — L12 Ch.3 xong
- [CNC thi tiện + bảng điểm SV](project_thachlab_cnc_thi_tien_diem.md) — đã deploy 28/11
- [Website Khoa Cơ khí mới](project_ck_caothang_website.md) — chờ thầy tạo repo + tên miền

## Gác theo đóng băng 19/12/2026 (soạn nội dung) hoặc đã xong — chuyển từ MEMORY.md
- [Chuyển đổi tự tuyển sinh](user_thach_chuyen_doi_tu_tuyen_sinh.md)
- [Kế hoạch tự tuyển sinh + phòng thuê](user_thach_ke_hoach_tu_tuyen_sinh.md)
- [Cập nhật bài theo Gemini](project_thachlab_cap_nhat_bai_theo_gemini.md) — treo duyệt
- [Bài tập mẫu: quét dạng → đăng](project_thachlab_btm_quet_dang.md) — treo 38/43/45, L10 đợt B
- [Giải cùng hình + một dạng một hình](project_thachlab_giai_cung_hinh.md) — 46 bài chờ đăng
- [Sách in đồng bộ web](project_thachlab_sach_in_chuong2.md) — treo chặng C–E, bản 7
- [Chống đề mất hình](project_thachlab_missing_figures.md) — treo duyệt 80 hình AI
- [Ảnh xấu ngân hàng → SVG](project_thachlab_anh_xau_ngan_hang.md) — 20 câu chờ thầy
- [Đề thi thử trường/sở](project_thachlab_de_thi_thu_truong_so.md) — CK1 25-26
- [Đề MapStudy VL10–12](project_thachlab_de_mapstudy.md) — 33 đề 1512–1544 đã sửa, Hiện 13/12
- [Đề thi thử MapStudy 2026](project_thachlab_mapstudy_thi_thu_2026.md) — 26 đề đã Hiện (1505–1511, 1547–1565)
- [Đề VL10 24-25](project_thachlab_de_lop10_24_25.md) — 167 bộ chưa đăng
- [Đề lớp 11 GHK/HK](project_thachlab_de_lop11_ghk_hk.md) — 40 bộ cần vá tay
- [Đề ôn cuối HK1 L11](project_thachlab_de_on_cuoi_hk1_l11.md) — Đề 1–6 (1572–1577) + Đề 7–12 (1644–1649,…
- [Đề ôn cuối HK1 L10, L12](project_thachlab_de_on_cuoi_hk1_l10_l12.md) — Đề 1–6 (1601–1612) + Đề 7–12 (L10 1638–1643,…
- [Khoá HSG KHTN 9 Vật lí](project_thachlab_khoa_hsg9_vat_ly.md) — còn Âm, Nhiệt, Quang
- [Phong cách đề HSG 9 thật](project_hsg9_phong_cach_de_that.md) — bối cảnh thực, đọc hình
- [KHTN 9 Vật lí](project_thachlab_khtn9_ly_skill_dang_bai.md) — yêu cầu 24/9, chưa làm
- [Đề xuất từ nghiên cứu HS 14–22](project_thachlab_de_xuat_nghien_cuu_hs_14_22.md) — chờ chốt
- [KHTN 9 cơ học 129–131](project_thachlab_l9_co_hoc_129_131.md) — chờ duyệt
- [Sổ lên lớp tự ghi](project_thachlab_so_len_lop_portal.md) — đã gỡ lịch 11/12, chuyển sang ck.thachlab
- [Nạp ngân hàng VL10 (Word)](project_thachlab_nap_ngan_hang_vl10.md) — còn Ch.I, VII + Cơ năng
- [Phong cách đề Bộ GD](project_thachlab_phong_cach_de_bo_gd.md) — L12
- [Nạp ngân hàng VL12 VnTeach](project_thachlab_nap_ngan_hang_vl12_vnteach.md) — còn Đ–S, Ch.3–4
- [Video thí nghiệm tự dựng](project_thachlab_video_thi_nghiem_tu_dung.md) — 2 YouTube nghi sai chờ thầy
- [Mẹo từ khoá 🧠](project_thachlab_meo_tu_khoa.md) — đợt 2 chờ số liệu Trả bài
- [Mẹo nhìn 💡 bài tập mẫu](project_thachlab_meo_nhin_giai_bai.md) — 3/12
- [Chương 4 hạt nhân L12](project_thachlab_chuong4_hat_nhan_ly_thuyet.md) — lịch đăng DB 22h05
- [Rà soát Ch.2 Sóng L11](project_thachlab_ra_soat_ch2_l11.md) — chờ duyệt ảnh
- [L10 Ch.2 Động học rà soát](project_thachlab_l10_ly_thuyet_ch2.md) — chờ duyệt
- [L11 Ch.4 Dòng điện rà soát](project_thachlab_l11_chuong4_ly_thuyet.md) — đã đăng
- [Rà soát L10/L11 31/10](project_thachlab_ra_soat_l10_l11_con_lai.md) — chờ duyệt ảnh
- [Rà soát Ch.3 L12 31/10](project_thachlab_l12_ra_soat_ch3_2026_10_31.md) — chưa đăng
- [Rà soát Ch.1 L12 31/10](project_thachlab_l12_ra_soat_ch1_2026_10_31.md) — chờ deploy
- [Clip nền Dấu chân phía trước](project_thachlab_video_dau_chan_phia_truoc.md) — bản 4 chờ duyệt
- [Rà soát website 18/11](project_thachlab_ra_soat_website_2026_11_18.md) — đợt 2, 3 chờ chọn
- [ABET thu dữ liệu PI](project_abet_thu_du_lieu_pi.md) — ĐÃ CHUYỂN sang ck-caothang 01/12/2026
