---
name: project-thachlab-meo-nhin-giai-bai
description: 💡 Mẹo nhìn + ✓ Soát nhanh + ⚖ Lập tỉ số trong bài tập mẫu — chặng 6–8 đã đăng; đo lại 2026-12-03 (19/11 chưa đủ lượt)
metadata:
  type: project
---

Mô hình đời thường giải nhanh một dạng (`meo` trong `scripts/data/bai-tap-mau/<id>.json`, khối gập sau lời giải). Kế hoạch: `docs/KE-HOACH-MEO-GIAI-BAI-TAP.md`; bảng tra bắt buộc: `docs/BANG-MEO-GIAI.md`. Khác [[project-thachlab-meo-tu-khoa]] (🧠 trong bài lý thuyết).

**Đã đăng:** đợt 1 ngày 2026-11-06 (153 d1–d2, 162 d3–d4, 90 d2, 157 d1, 23 d4, 18 d2, 83 d2); Thang máy dừng tầng lesson 2 d3–d4 ngày 2026-11-07.

**2026-11-17 — L12 Bài 4 (lesson 5):** DB vốn có 4 dạng chuẩn (repo không có `5.json`, ghi chú cũ "chưa có BTM" là sai) → chèn Dạng 3 (trộn kim loại vào nước + vỏ 40 J/K, c ≈ 391, 💡 Đòn bẩy nhiệt) và Dạng 4 (đá 0 °C vào nước 30 °C, không tan hết, còn ≈ 36,8 g, 💡 Quỹ nhiệt) bằng `scripts/data/bai-tap-mau/them-dang-nhiet-5.py` (nguồn `old/5.json` dump từ DB). kiem-code đạt; chữ hình ≥15,4px ở 375px. Commit 58ef800ac + b430b3a43. Thầy duyệt 17/11. **Đã đăng 2026-11-18 10h05** (lịch 22h05 17/11 chạy nhưng bị chặn ở bước duyệt tab terminal) — DB 6 dạng/2 mẹo, sao lưu `scripts/logs/bai-tap-mau-bai5-1794971105058.json`.

**Còn chờ:**
- **Đo 19/11 — chưa đủ dữ liệu:** `similar_practice_attempts` từ 5/11 chỉ có 23 lượt HS (8 HS lượt 1 dạng), 0 lượt HS ở dạng có mẹo (1 lượt admin co_meo=true 5/11 → ghi vẫn chạy); không lượt nào sau 13/11. Không kết luận được, đợt 2 vẫn khoá. Thầy chốt chờ thêm 2 tuần: **đo lại 2026-12-03** (cùng câu SQL, cả chặng 9).
- Chặng 5 đo hiệu quả: từ 2026-11-19 (đủ 2 tuần kể từ 2026-11-05) chạy `scripts/sql/do-meo-nhin.sql`; đợt 2 (15 ứng viên, KE-HOACH mục 4) chỉ mở sau khi có số.
- Mở rộng thầy duyệt 2026-11-18 (KE-HOACH mục 7): ✓ Soát nhanh (1 câu tự trả lời ở bước cuối dạng) + ⚖ Lập tỉ số; chặng 6 ✅ 18/11 (bảng tra mục ✓/⚖ trong BANG-MEO-GIAI, trường `buoc[].soat` có validator + UI, chưa deploy), chặng 7 thí điểm L12 Ch.1 (8 dạng lesson 3/4/5) đã soạn + soát + deploy UI 18/11; **đã đăng DB 23:26 18/11** (lệnh hẹn 22:05 trễ vì máy ngủ làm `sleep` dừng; kiểm DB 8/8 bước `soat`: lesson 3=2, 4=3, 5=3; sao lưu `scripts/logs/bai-tap-mau-bai{3,4,5}-179501917*.json`). Chặng 8 ⚖ Lập tỉ số: vá 4 dạng 26·3, 152·4, 15·3, 40·2 (`them-ti-so-chang8.py`), kiem-code đạt, đã đăng DB 23:01 18/11 (sao lưu `scripts/logs/bai-tap-mau-bai{15,26,40,152}-17950176*.json`); deploy 23:17 18/11 (86b6910c2). deploy.sh phải chạy trong tab terminal — qua `!` sandbox chặn tải font Google, build lỗi. Chặng 9 đo từ 19/11. Main bị ruleset chặn tự gộp: thầy tự `push origin HEAD:main`.
- 2026-11-26: điều kiện Đòn bẩy nhiệt rút 50 → 34 chữ (`meo_nhiet.py`, 153 + 5), đã đăng DB cả hai bài (sao lưu `scripts/logs/bai-tap-mau-bai{153,5}-179567015*.json`/`…160372.json`).

- 2026-11-27: thêm mục "HSG KHTN 9" vào BANG-MEO-GIAI (A mẹo đã có ↔ chuyên đề, B 7 mẹo phương pháp ứng viên chưa vẽ, C 📈 Đọc hình 4 bước, D ví dụ ✓, E thứ tự theo hạn Hiện) + bước tra bảng trong skill `soan-bai-hsg9` mục 2. Chưa gắn mẹo nào vào JSON/DB; việc kế: CĐ05 (165) hạn 12/12. Thầy nêu hướng: ở HSG mẹo chỉ định hướng + soát, lời giải vẫn đủ; cổng đo bằng lượt luyện câu tương tự quá thưa → cân nhắc đo trên lớp (chưa chốt).

- 2026-11-27 (tiếp): CĐ05 (165) soạn xong 💡 Mắt xích yếu nhất ở d4 (`meo_mat_xich_yeu_nhat.py`, gan-meo mục 165) + ✓ Soát nhanh kiểu giới hạn ở d5 (`them-soat-nhanh-hsg9.py`); kiem-code đạt, validator sạch. **CHƯA đăng DB, chờ thầy duyệt.** Lưu ý trước khi đăng: 165 đang Hiện từ 17/10 (dòng lịch "cần duyệt + Hiện" đã cũ) nên là ngoại lệ với quy tắc "không áp Soát nhanh vào bài đã đăng trước số đo chặng 9"; JSON repo có thể mới hơn DB (đợt "giải cùng hình") → `dump-bai-tap-mau-cu.mts 165` và so trước khi `publish-bai-tap-mau.mts --lesson 165`.

**Why:** thầy muốn mẹo đặt đúng chỗ có dạng hợp ⚠ (đủ mọi giả thiết), mỗi bài ≤ 2 dạng có mẹo (G1).
**How to apply:** hẹn giờ bằng `sleep` dài trên Mac trễ khi máy ngủ — sau giờ hẹn thì kiểm log, chạy tay nếu chưa có; lịch tự động cần ghi DB qua tab terminal sẽ kẹt vì không ai duyệt — lịch đăng chỉ đáng tin nếu lệnh ghi chạy được qua Bash (Bash bị sandbox chặn supabase.co) → kiểm lượt chạy sáng hôm sau, đừng coi 'succeeded' là đã đăng;  trước khi gắn mẹo vào bài "chưa có BTM", dump DB (`scripts/dump-bai-tap-mau-cu.mts <id>`); hình `thanh_nang_luong`: nhãn `mui` ≤ 5 ký tự kẻo bị thu dưới 13px.

- **2026-12-03 đo lại:** từ 5/11 chỉ 35 lượt "Làm bài tương tự" / 11 HS, **0 lượt** ở dạng có 💡 hoặc ✓ → không đo được; mẹo nằm cuối phễu BTM, HS không tới. Thầy chọn thử đưa mẹo ra chỗ HS có mặt.
- **2026-12-09 bản thử "💡 ở câu sai khi chữa bài":** `features/exams/meo-cau-sai.ts` (bảng tĩnh exam_id → câu 0-based + đầu câu làm khoá chặn lệch; 9 câu từ question_dang bài 153 d1–d2 qua `question_bank.source_exam_id/source_index`, đề 14, 56, 98, 126, 330, 388, 443, 450), dòng link trong `ExamReviewPager` (màn nộp bài + /lop-hoc/ket-qua/chi-tiet, không cho phụ huynh) → `/lop-hoc/bai/?id=5#muc=bai-tap-mau&dang=3|4&meo=1` mở sẵn lời giải + mẹo (`peekPendingMeo` trong lesson-nav). Dùng `<a>` chứ không next/link (client nav mất hash). Thử 375px đạt, kiem-code đạt. **Chưa deploy.** Phát hiện: question_dang bài 5 còn nhãn CŨ (4 dạng trước khi chèn d3–d4 ngày 17/11) → "Dạng 3/4" trong question_dang bài 5 thực ra là d5/d6 hiện tại; cần gán lại dạng bài 5 (skill `on-tap-dang-bai-tap`) trước khi mở rộng. Chưa có đo lượt bấm link mẹo (cần cột/bảng mới).
