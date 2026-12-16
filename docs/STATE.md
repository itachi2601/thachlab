# STATE — Hiện trạng ThachLab (rút gọn 25/11/2026)

Nạp mỗi phiên, giữ dưới 15 KB: hiện trạng + ĐANG CHỜ (1–2 dòng/việc). Xong → nguyên văn sang `docs/STATE-archive.md`; chi tiết ở `docs/memory/project_*.md`.

## Hạ tầng
- Next.js App Router + TS + Tailwind v4, `output: "export"`, deploy `scripts/deploy.sh` → nhánh `deploy`.
- Supabase `jgvbdbpvjdntdgzthumv` (Singapore, gói PRO). Sơ đồ: `docs/DATABASE.md`, RPC: `docs/DATABASE-RPC.md`.
- KaTeX 0.17; học liệu tĩnh `public/data/` sinh ở `prebuild` CHỈ cho bài xem thử (`lessons.is_preview`: 2, 20, 46) — bài khác HS đọc thẳng DB, ghi `cap-nhat-ly-thuyet.sh` là lên ngay, chỉ deploy khi đổi CSS/code.
- Nền SÁNG mặc định (11/10): token `app/globals.css`, `docs/MAU-NEN-SANG.md`.

## Migration — ĐANG CHỜ (nguồn đúng: `bash scripts/run-migrations.sh --list` + `scripts/logs/`; sau migration chạy `node scripts/gen-database-doc.mjs`)
- **Bẫy của lớp (14/12)**: `20261214150000_bay_cua_lop.sql` ĐÃ CHẠY 14/12 . GV chọn bẫy ở bảng chữa bài → HS luyện câu tương tự ở /luyen-tap; ĐÃ DEPLOY 14/12, chưa thử TK HS thật.
- **Mở đáp án khi đạt 70% (12/12)**: `20261212100000` + `20261212140000` ĐÃ CHẠY — chỉ đề Kiểm tra kho giữa/cuối kì các trường + thi thử trường/sở (823 đề, `exam_reveal_at_70`); mục khác giữ quy tắc 9/11. Web (ExamDoneLocked, nút Làm lại bài) chưa deploy.
- Chuyển lương trợ giảng (11/12): đã chạy + deploy; còn mở thử bằng tài khoản admin thật (chi tiết: STATE-archive 12/12).
- **Bài đọc SHCN dạng thẻ + câu tự chấm (10/12)**: DB đã chạy + nạp 6 câu hk1/b02; web CHƯA deploy. Chờ thầy duyệt mẫu b02 (`/dev/shcn-bai-doc?bai=hk1/b02`, thêm `&gv=1`) rồi soạn `bNN.cau-hoi.json` các bài HK1 còn lại.
- **Thi thăng hạng khối 9 (7/12)**: bước A ĐÃ CHẠY 7/12 (`20261207200000`, mùa 29 lớp 15+19, kho 595 câu; 2 em 409/368 RP đã `can_start`). Chờ bước B: pool riêng lớp HSG 19 (từ mức TB, câu luyện tập HSG 931–940, thêm câu Khó cho Cao Thủ/Thách Đấu) — memory `project_thachlab_rank_gate_adaptive`.
- **Câu chùm kiểu đề Bộ (3/12)**: migration đã chạy + giao diện đã deploy 3/12; chưa có đề chùm thật trên DB, chưa thử với HS thật. Thử: `/dev/cau-chum` (máy dev).
- **Trang giảng viên Ca thực hành `/giang-vien` (30/11)**: điểm danh · máy · cuối ca (`attendance_machine_scores.equipment_status`) · chấm rubric dùng chung (`practicum_rubrics/_sc… (đủ: STATE-archive 7/12)
- **Video thông báo SHCN + kiểm tra (30/11)**: migration `20261130120000` ĐÃ CHẠY 30/11 09:20, web đã deploy 30/11; (đủ: STATE-archive 7/12)
- **Đồng bộ portal GVCN Cao Thắng (6/12)**: migration `20261206100000` ĐÃ CHẠY 6/12 (RLS đã kiểm: anon bị chặn, SV 0 dòng); (đủ: STATE-archive 7/12)
- **Nhóm thuyết trình GCPT (4/12)**: migration `20261204150000` ĐÃ CHẠY 4/12 06:51, giao diện ĐÃ DEPLOY 06:53 (`/lop-hoc/nhom-thuyet-trinh` 200); chưa thử bằng tài khoản GV/SV thật → GV tạo nhóm, mở chọn ở tab "Nhóm thuyết trình".
- **GCPT Bài 7b USM song ngữ (15/12)**: migration `20261215100000` ĐÃ CHẠY 15/12 — lesson 238 ĐÃ BẬT HIỆN, **học tự do** (migration `20261215110000`: is_preview, đề 1614 bỏ gán lớp — mọi tài khoản làm được), 0 câu lọt ngân hàng; nút 🔊 có mp3 `public/assets/gcpt/bai-7b/`. Nguồn `content/lesson-samples/gcpt-bai-7b-sieu-am-song-ngu/`.
- **Môn gcpt-en — GCPT song ngữ (15/12)**: migration `20261215140000` + `20261215140100` ĐÃ CHẠY 15/12 — lớp `gcpt-en` (vào tự do), 10 chương; bài 1–6, 8–10 = lesson 249–253, 259, 260, 261, 258 (is_preview), đề 1625–1629, 1634–1637 (không gán lớp, 0 câu lọt ngân hàng); lesson 238/đề 1614 chuyển thành Bài 7. ĐÃ BẬT HIỆN 16/12; 16/12 thêm 26 video YouTube (kênh hãng máy) + sửa B2/B5, đã ghi DB. Treo: xem nhanh video (agent chọn theo kênh/mô tả), thử TK SV ngoài lớp, nghe mp3 thật. Nguồn `content/lesson-samples/gcpt-en-*`, mp3 `public/assets/gcpt-en/`.
- **GCPT (26/11)**: lớp `gcpt` id 24, 12 bài id 216–227 đã đăng và BẬT HIỆN (26/11); còn: thầy đối chiếu số liệu "tham khảo".
- GCPT lớp học phần 25B (27/11): đã chạy + deploy; chờ thầy mở tab lớp môn GCPT kiểm bảng điểm 10 SV.
- **CNCTM 2 (27/11)**: đã đăng 6 bài (lesson 229–234, đề 1424–1429); còn thiếu course_offering (chờ thầy báo lớp/năm học).
- AI sửa lỗi → sửa câu gốc ngân hàng (16/11): migration đã chạy; client chưa vào main/deploy (STATE-archive 7/12).
- Điểm học phần CNC (14/11): migration đã chạy, `/lop-hoc/cnc/bang-diem/` đã deploy 18/11; điểm Phay chưa nạp (mẫu `scripts/gui-diem-thi-tien-cnc.mts`, module 'phay').
- Bài tập ngày 28/10 (đề 1289–1293): chưa rõ đã deploy `ClassRoster.tsx`.
- L11 đề 701 câu 16, 28: có dòng bank 1248678/1248701 (đúng chủ đề) nhưng hash lệch bản trong đề (đề đã sửa định dạng sau) → lưu lại đề 701 một lần ở /quan-tri/sua-de là `sync_exam_to_bank` cập nhật đúng dòng đó.
- Vá bảo mật 11/11: đã chạy + deploy; chưa thử TK HS/TA; script đọc `exams.questions` dùng `exams_staff` (STATE-archive 7/12).
- Quiz CNC chấm ở server (12/11): đã chạy + deploy; chưa thử TK SV thật; đáp án còn trong `get_cnc_quiz_banks` (STATE-archive 7/12).
- Vá bảo mật 22/11 bước 2 ĐÃ CHẠY 23/11; chưa thử HS thật (luyện tập, phụ đạo) — rollback `perf/rollback/*buoc_2.down.sql`.
- Còn lỗ: bài CNC chấm ở máy (dịch lệnh trả lời ngắn, điền khuyết, viết chương trình, checklist — đáp án nằm trong mã client); (đủ: STATE-archive 7/12)
- **Sức khỏe mở cho HS/SV (19/11)**: `student` vào được `/suc-khoe` (THPT + CTTC), chương trình riêng không dụng cụ `PROGRAM_HS` (3 buổi ~30′), không thấy Số đo/ngực–eo; (đủ: STATE-archive 7/12)
- 19/11 RPC gộp trang bài + buổi ôn: đã chạy + deploy; chưa thử bằng HS thật.
- **Ôn 5 phút (25/11)**: cả 2 migration đã chạy; 81 bài có thẻ + dòng ở /lop-hoc đã vào main, CHƯA deploy (chi tiết `docs/memory/project_thachlab_on_5_phut.md`).
- Gọi tên ngẫu nhiên (26/11): 2 migration đã chạy bằng `db query -f` (chưa log, chưa gen-database-doc), đã deploy; chưa thử bằng GV với lớp thật.
- **Giọng văn thông báo lỗi (1/12)**: `20261201120000_giong_van_thong_bao_loi` CHƯA CHẠY — đổi chuỗi raise exception sang ngôi thứ ba (không đổi logic); rollback `perf/rollback/20261201120000_*.down.sql`.
- Sau mỗi migration: `node scripts/gen-database-doc.mjs`.

## Chờ deploy / chờ thử thật
- **Nhóm đề một mã QR (10/12)**: `/quan-tri/nhom-de`, mã `AVCN13` = đề 1449–1488 (chia lần lượt, quét lại ra đề cũ); migration đã chạy, chưa thử với SV thật.
- **Báo lỗi 9/12**: "Xem lời giải" #215 đã deploy 10/12; còn đề luyện tập 71 câu idx 68, 87 thiếu hình (#212/#213, còn mở). DB đã sửa xong (STATE-archive 9/12).
- Sức khỏe HS + trang chủ (23/11): đã deploy; 3 chỗ Sức khỏe chưa xem bằng tài khoản HS.
- Dashboard GV CNC tab "Buổi học" (`TeacherFlipBoard`): đã deploy 10/11; chưa thử trong buổi dạy thật.
- `ExamDoneLocked`: đã deploy 18/11; thử bằng HS thật (đề 1297, lớp 11, 375px).
- 30/10 · Công TA hằng tháng tự chạy (cron `ta-month-cycle`): báo 19h cuối tháng → mở ngày 1–3 → khoá, báo thầy chốt; (đủ: STATE-archive 7/12)
- Ôn tập theo chặng + Tự học ở nhà + "Việc hôm nay": đã deploy, chưa thử bằng HS thật/tivi; thông báo buổi tạo MỚI chưa thử (memory `project_thachlab_on_tap_theo_chang`).
- Ngân hàng→Luyện tập chặng 0: đã deploy; còn gắn `lint_flags` cho 127 câu `_can_xac_nhan`, thử ghi `bank_id` bằng HS thật (`docs/BAO-CAO-NGAN-HANG-THEO-BAI-2026-10-24.md`).
- Quiz lý thuyết: 129–131 chờ đăng lý thuyết tương tác trước; 178 còn 18 câu.
- Hình OpenStax L10/L11 (nhánh `claude/distracted-gauss-2d45d4`, 20 bài): CHƯA đăng DB/deploy ảnh; L12 chờ thầy xem 375 px (`docs/ra-soat/hinh-openstax-*.md`).
- Làm bài "tự nhảy câu" (24/10): 4 sửa đã deploy, chờ HS phản hồi.
- Push thông báo: đã chạy cron; chưa thử điện thoại thật. Push nhắc hằng ngày: còn VAPID + `send-daily-push` (`docs/PUSH-NHAC-HANG-NGAY.md`).
- AVCN: chờ thầy nghe thử giọng Guy/Andrew/Brian.
- Mạng nhện Theo chương: chờ thầy xem 375 px; chưa có "Theo học kì".
- Kiểm tra hành trang (L10 ch.3, bài 58–67): chờ đo tỉ lệ đọc hết + đúng quiz.
- Mã QR đề: chưa thử iPhone/Android thật; chưa có QR cho CNC, `LessonImporter`.
- RP lý thuyết: chưa có khoá → `sinh-khoa-quiz-ly-thuyet.mts` rồi `--ghi`; chưa thử nộp thật.
- Độ sâu đọc: chưa có UI GV đọc `teacher_lesson_read_depth`. DT-01: kiểm `learning_events` có dữ liệu chưa.
- DT-16 RLS: chưa kiểm grant cho `anon` và `learning_events`.
- Casio: mini-test WP-01 lặp bài luyện, kiểm `suggestedAnswer` markdown trên trang HS.
- Sự cố 23/10 (CF chậm, Disk IO): chưa xác nhận lớp thật; 30/10 đo lại CPU + mean_ms `rank_my_status` (mốc 80 % / 272 ms).
- Lint 0 lỗi: thầy thử `/lop-hoc` trên điện thoại; bật CI gate eslint/tsc (P0 #4).
- Sách in Ch.2 L10: bản 7 (134 trang, dựng từ DB 10/11) chờ thầy xem + chỉnh `book/sach/l10-ch2-dong-hoc.json` (Dạng chung, vạch tiết); `public/sach-data` bản 7 CHƯA commit/deploy; chặng C–E theo `docs/THIET-KE-SKILL-SACH-DONG-BO.md` chưa làm.
- Sách in Ch.3 L10 (Động lực học): bản 1 (144 trang, 10/11) chờ thầy xem; `public/sach-data` ch3 CHƯA commit/deploy (sinh lại bằng `make.py l10-ch3-dong-luc-hoc`).
- Ruột tập VL10 Ch.4 (bài 23–27): bản 1, 60 trang (`bash scripts/ruot-tap/dung-l10-chuong4.sh`), đã sửa theo HS ảo; (đủ: STATE-archive 7/12)
- `.htaccess` thêm `Cache-Control: no-cache` cho HTML — chờ thầy gật.

## Nội dung đang treo
- **Phong cách đề Bộ L12 (7/12)**: đã ghi 2.539 câu; 512 câu còn treo giao trợ giảng duyệt trên web `/tro-giang/duyet-cau` (bảng `bank_review_items`, migration `20261207100000` ĐÃ CHẠY 7/12 09:19, deploy 7/12, đã báo 9 trợ giảng). Lấy kết quả: `scripts/duyet-cau-tro-giang.mts lay _quyet-nhom-l12` → `quyet-nhom-tach-phan-hoi.mts --ghi` → ap-dung (22h–6h) → `xong`. Memory `project_thachlab_phong_cach_de_bo_gd`.
- Phong cách đề Bộ L11 (7/12): 51 đợt rà + kiem-code xong; 1.526 câu chắc ghi 22h 7/12 bằng `_l11-ghi-chac.sh` (tab terminal, worktree sample-presentation-size-b511d7) → kiểm log, rồi quyết theo nhóm như L12.
- **Dọn worktree 28/11** (phiên `cntt-website-learning-no-copy`): đã gộp vào main 6 nhánh sót + cứu 6 bản chiếu đợt 2. (đủ: STATE-archive 7/12)
- **HS học thử 26/11 (nhánh `claude/thachlab-16-ui-fixes-4f6a2f`)**: nhóm 1 + mục 10–16 đã vào main; (đủ: STATE-archive 7/12)
- Sửa định dạng ngân hàng+đề (11/11 06:44, nhánh `claude/ai-question-review-feature-8b092c`): đã ghi 1.910 câu NH + 666 đề, ẩn 670225; (đủ: STATE-archive 7/12)
- Mẹo từ khoá đợt 2 chờ số liệu Trả bài; 5 bài >2.500 từ để phiên video giảm chữ.
- Thí nghiệm L12: nhánh `claude/data-tap-lessons-16-19-e5e3b0` KHÔNG đăng từ đó (phải merge main trước); `video-theo-bai.json` còn vị trí cũ video id 12, 126.
- Motion graphic chặng C, D: đã deploy (1/11, 17/11); chưa xem 375px bằng HS, đo bằng `scripts/sql/do-clip-bay-phu-dao.sql`.
- 22/11 23h: đề chưa gán lớp 362 → 16 (còn 16 đề CNC không thuộc lớp nào trong `classes`): 146 suy từ bài học + 200 theo đề sinh đôi/môn (`gan-lop-de-song-sinh.mts`, undo bằng file `scripts/logs/gan-lop-*`). 16 câu L10 YCCĐ NONE vẫn chờ.
- Bài tập mẫu L12 soạn lại 12 bài (9, 11, 13–19, 125–127); kế hoạch 42 bài L10/L11 chờ duyệt.
- Bài 11 L12 Thực hành chưa ghi DB; 4 bài L12 sửa đường sức — kiểm `so-file-voi-db.mts` trước.
- Trùng slug lesson 126: `content/lesson-samples/l12-ung-dung-cam-ung/` là bản cũ, đừng đăng từ đó.
- Bài 65 L10: 3 góp ý Hình 3/4/5; bài 65/67 chưa xem 375 px.
- Audit đáp án ngân hàng: 127 câu `_can_xac_nhan`, `scripts/logs/db-sai-can-duyet.csv` (656 câu).
- Backfill mức độ: ~3.500 câu rỗng — `backfill-question-bank-difficulty.mts 20` (**ghi thật**).
- Video thí nghiệm: mọi TN đã có clip; lô 20 clip L12 + 3 mẫu đã lên DB (21–22/11). (đủ: STATE-archive 7/12)
- Lô 12/11: clip đề Bộ, 12 clip bẫy, `MoPhongPortals` bài 7, 8, 11 đã lên; bài 7, 8 `theory.src.html` còn trỏ clip cũ (DB/`theory.html` mới hơn).
- Rank mùa 2 (5/11): 4 mùa theo khối 02/11–17/01 đang chạy (id 26–29); chưa thử bằng HS thật — memory `project_thachlab_rank_system`.
- Rank: gắn `challenge_exam_id` season 4; spec `docs/BAN-GIAO-RANK-THI-THANG-HANG-2026-10-03.md`.
- KHTN 9 cơ học 129–131: chờ thầy duyệt (memory `project_thachlab_l9_co_hoc_129_131`).
- L10 Bài 6 Thực hành đo tốc độ (lesson 51): đã đăng 10/11; còn 4 điểm chờ thầy quyết — `content/lesson-samples/l10-thuc-hanh-do-toc-do/ra-soat.md`; đề quiz cũ 1227 chờ dọn.
- Cải tiến lý thuyết sau học thử vai HS (26/11, nhánh `claude/theory-improvement-review-5ca7c7`): bài 63 + 35 đã đăng lý thuyết 26/11 22h05 (sao lưu `scripts/logs/ly-thuy… (đủ: STATE-archive 7/12)
- Rà quiz + độ dài (26/11, mục 17–20): đã đăng lý thuyết 59, 79, 35, 38, 33, 13, 17, 126 + L12 Ch.3 (10, 11, 12, 125, 127). (đủ: STATE-archive 7/12)


- Cổng mới L11b: 26 clip (L11 bài 34–45 + tdhphantu-04) ĐÃ GHI DB 30/11 09:33 (13/13 bài, kèm sửa hộp exp). Treo: đề luyện tập bài 42 câu NTC 25→45 °C trùng clip; bản chiếu tren-lop chưa soát.

## CHƯA làm (roadmap)
- `/luyen-tap` lọc Lớp → Chương → Bài → YCCĐ → mức; `/lo-trinh`; Động học 10 ≥30 câu/bài.
- Trang chương: `docs/DE-XUAT-TRANG-CHUONG-2026-10.md` (§7), `docs/NGHIEN-CUU-DONG-BO-TRANG-CHUONG-TRANG-BAI.md` (§9).
- Bài tập mẫu → ngân hàng → nút "Bài tương đương" (RPC gộp).
- Đo độ trễ Supabase từ VN trước khi xoá project Sydney; cột `updated_at` cho `lessons`/`lesson_items`.
- Đề xuất nghiên cứu HS 14–22 (chờ chốt mục 5): `docs/DE-XUAT-NGHIEN-CUU-HS-14-22-2026-10-11.md`.
- Lộ trình học kiểu Duolingo (bản thiết kế, chờ chốt mục 9): `docs/LO-TRINH-KIEU-DUOLINGO.md`.
- 5 việc CSS bài lý thuyết đã duyệt (mục 1,3,4,5,6): `docs/PHAN-TICH-HIEN-THI-LY-THUYET-TUONG-TAC-2026-10-11.md` §5.
- "Một dạng — một hình" (8/11): 46 bài L10/L11/L12/KHTN9 đã lên DB + deploy; 7 chỗ lệch nhỏ chờ sửa component (`docs/MOT-DANG-MOT-HINH.md` mục 8/11).
- Dụng cụ đo tương tác · thư viện `/mo-phong` công khai · thí nghiệm ảo theo bộ thiết bị SGK (kế hoạch 21/11, chưa bắt đầu, giao phiên khác): `docs/KE-HOACH-MO-PHONG-HOC-TU-EDUTOOLKIT.md`.
  - 26/11: Gói C có 4 bài (56, 75 đã đăng; 51, 67 gắn hộp `thuc-hanh-toc-do`/`thuc-hanh-tong-hop-luc`, đã đăng DB 26/11 23h25 + deploy 23h45; chưa thử bằng tài khoản HS thật). Xem thử `/dev/thuc-hanh`.
- `/mo-phong` Gói B + 4 dụng cụ đo Gói A: đã lên production 23–25/11. Thêm trang: 1 dòng `lib/mo-phong-trang.ts` + 1 dòng `MoPhongTheoSlug.tsx` → `npx tsx scripts/gen-thu-vien-mo-phong.mts`.
- Trình chiếu chữ to + clip mô phỏng bản ngang 16:9 (4/12): hai nhánh `claude/trinh-chieu-chu-video-2a3ae9`, `claude/clip-ban-ngang-16-9-03a8c6` chưa vào main; (đủ: STATE-archive 7/12)
