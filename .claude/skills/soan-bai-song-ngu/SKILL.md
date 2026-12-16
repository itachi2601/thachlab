---
name: soan-bai-song-ngu
description: Soạn MỘT bài song ngữ Anh–Việt cho môn chuyên ngành CTTC (GCPT, CNC, CNCTM…): lý thuyết từng ý EN rồi VI, bảng thuật ngữ có nút 🔊 giọng Microsoft Azure (mp3), hình SVG nhãn song ngữ, đề 20 câu trắc nghiệm song ngữ; đăng bằng SQL tắt trigger ngân hàng, tuỳ chọn mở học tự do. Dùng khi thầy nói "soạn bài song ngữ", "bài tiếng Anh cho môn X", "/soan-bai-song-ngu". ĐĂNG DB chạy trên Mac.
---

# Soạn một bài song ngữ Anh–Việt (môn chuyên ngành CTTC)

Bài mẫu đã đăng (15/12/2026): `content/lesson-samples/gcpt-bai-7b-sieu-am-song-ngu/` — lesson 238, đề 1614,
migration `20261215100000` (đăng) + `20261215110000` (mở học tự do). **Chép thư mục mẫu rồi sửa**, đừng viết lại từ đầu:
`build.py` (nội dung + hình + đề), `sql.py` (sinh migration), `tao_giong_doc.py` (gọi script giọng đọc của skill này).
KHÁC `soan-bai-avcn` (chương giáo trình Anh văn, lớp avcn, data/bai.json + upload-lesson.mts).

## 0. Trước khi soạn (đọc đúng file, không dò rộng)
- Quy cách môn: `docs/MON-<MÔN>-QUY-CACH.md` (GCPT: `docs/MON-GCPT-QUY-CACH.md`, có nhật ký rút kinh nghiệm cuối file).
- Bài tiếng Việt cùng chủ đề (nếu có) trong `content/lesson-samples/` — giữ số liệu khớp, bài song ngữ là **bổ trợ**,
  phiếu nhóm/tự luận để ở bài gốc.
- Quy cách môn có thể cấm bộ 20 câu: thầy yêu cầu rõ thì làm, ghi "ngoại lệ theo yêu cầu" vào nhật ký.

## 1. Soạn `build.py`
- Mỗi ý: `bi(en, vi)` → `.tl-bi > .tl-bi-en[lang=en] + .tl-bi-vi[lang=vi]` (CSS sẵn ở `app/globals.css`; màn rộng
  2 cột, điện thoại xếp dọc). Bảng: `.tl-table--bi` trong `.tl-scroll`.
- Bảng thuật ngữ ~20 từ, mỗi từ một nút `speak(word)` → `<button class="tl-speak" data-tl-speak="…" data-tl-audio="…">🔊</button>`.
  `speak()` đọc `public/assets/<asset>/audio.json`; thiếu file thì nút rơi về giọng trình duyệt (**nhiều máy không có
  giọng tiếng Anh → bấm không ra tiếng**, sự cố 15/12/2026). Vì vậy bước 3 là bắt buộc.
- Hình SVG tự vẽ, nhãn song ngữ, mũi tên đầu V (`svg_lib.chevron`). Quiz tự kiểm 3–4 câu (radio + `label.tl-opt`, không `<script>`).
- Đề 20 câu: câu hỏi `EN<br><em>VI</em>`, phương án `EN <em>(VI)</em>`; assert 20 câu và đáp án chia đều A–D (5-5-5-5).
- Độ dài: song ngữ gấp đôi số từ → số liệu/an toàn cho vào `<details>`, tách mục dài thành h4; chấp nhận ~2.300 từ.

## 2. Kiểm máy + kiểm người
```bash
python3 content/lesson-samples/<bai>/build.py
python3 .claude/skills/soan-bai-ly-thuyet-tuong-tac/scripts/check_quizzes.py content/lesson-samples/<bai>/theory.html
python3 .claude/skills/soan-bai-ly-thuyet-tuong-tac/scripts/lint_do_dai.py content/lesson-samples/<bai>/theory.html
npx tsx .claude/skills/soan-bai-ly-thuyet-tuong-tac/scripts/validate_bundle.mts content/lesson-samples/<bai>/bundle.json
```
- Đo độ dài phương án bằng script: đáp án đúng dài hơn hẳn → sửa (lỗi hay gặp nhất).
- Agent `kiem-code`: tự giải lại 20/20 câu, soát EN↔VI lệch nghĩa/số liệu, câu sau lộ đáp án câu trước, phương án sai cãi được là đúng; chụp 375 + 1280px.

## 3. Giọng đọc Microsoft Azure (mp3)
```bash
python3 .claude/skills/soan-bai-song-ngu/scripts/tao_giong_doc.py content/lesson-samples/<bai> --asset <mon>/<bai>
python3 content/lesson-samples/<bai>/build.py   # dựng lại để nút có data-tl-audio
grep -c 'data-tl-audio' content/lesson-samples/<bai>/theory.html   # = số nút 🔊
```
Khoá `AZURE_SPEECH_KEY`/`AZURE_SPEECH_REGION` ở `.env.local`; giọng mặc định `en-US-AriaNeural`, đọc chậm 10%
(`--giong en-US-GuyNeural` cho giọng nam). ~250 ký tự/bài, ~15 KB/từ. mp3 nằm trong `public/` → **phải deploy**.

## 4. Đăng (Mac)
- `python3 content/lesson-samples/<bai>/sql.py > supabase/migrations/<ts>_<ten>.sql`. Migration: `begin` → **tắt cả
  `trg_exams_sync_bank` lẫn `trg_exam_classes_sync_bank`** (đề không phải Vật lí; sự cố 3/12/2026) → tìm chương theo
  `subject_code` + `sort_order` → chèn bài `published=false` + mục ly_thuyet → chèn đề + `exam_classes` + mục kiem_tra
  → bật lại trigger → `commit` → select kiểm; rollback cuối file. Chạy lại phải an toàn (có bài cùng tên thì cập nhật).
- Thêm vào `FILES` của `scripts/run-migrations.sh`. Thử trước: chép file đổi `commit;` → `rollback;`, chạy
  `supabase db query --linked -f` (từ `/Users/MAC/Projects/thachlab`, cần `supabase link`), rồi chạy thật.
- Kiểm: `question_bank where source_exam_id=<đề>` = 0, số câu = 20, hai trigger `O`.
- Thầy duyệt → `update lessons set published=true where id=<id>`. Commit trước, rồi `bash scripts/deploy.sh` (tab terminal) cho mp3.
- Sửa lý thuyết sau khi đã đăng: chỉ `bash scripts/cap-nhat-ly-thuyet.sh <bundle.json> <lesson_id> --yes` (sau khi xem bản dry-run).

## 5. Mở học tự do (khi lớp là lớp dạy giùm / phải duyệt mới vào)
Không đổi chế độ lớp. Migration riêng (mẫu `20261215110000_gcpt_bai_7b_mo_hoc_tu_do.sql`): `lessons.is_preview=true`
(khách đọc được lý thuyết), xoá `exam_classes` của đề (đề không gán lớp = mọi tài khoản đăng nhập làm được), mô tả
"Bài học tự do: mở cho mọi người, không tính vào điểm học phần." — tắt `trg_exam_classes_sync_bank` trong giao dịch.
Kiểm khách: `curl $URL/rest/v1/lesson_items?lesson_id=eq.<id>` với anon key trả về mục ly_thuyet.

## 6. Kiểm trên trang thật
Mở `https://thachlab.id.vn/lop-hoc/bai/?id=<id>`, chạy JS: đếm `button[data-tl-speak]` có `dataset.tlAudio`, bấm một nút,
xem `HTMLMediaElement.play` nhận đúng URL mp3; `curl -I` một file mp3 trả 200 `audio/mpeg`.
Báo thầy: link bài, giọng đã dùng (Microsoft Azure, tên giọng), điều chưa kiểm (tài khoản SV ngoài lớp, nghe thật).

## Nhật ký rút kinh nghiệm
- 2026-12-15 · Bài 7b USM: EN "thousands" lệch VI "hàng chục nghìn"; đáp án đúng dài hơn phương án khác ở 10 câu → soát cặp EN↔VI theo số liệu, đo độ dài phương án bằng script trước khi giao `kiem-code`.
- 2026-12-15 · Nút 🔊 chỉ có giọng trình duyệt → nhiều máy không phát; thầy hỏi "sao không lấy giọng Microsoft đã cài" → sinh mp3 Azure ngay khi soạn (bước 3), báo rõ tên giọng Microsoft trong báo cáo.
- 2026-12-15 · `upload-lesson.mts` không tắt trigger ngân hàng → đề môn không phải Vật lí đăng bằng SQL sinh từ bundle (bước 4).
- 2026-12-15 · `run_in_terminal` không gõ được "y" vào lời nhắc đang chờ → xem dry-run, Ctrl-C, chạy lại với `--yes`.
- 2026-12-15 · Bài 9 GCPT-EN: `\approx` trong chuỗi Python thường thành ký tự BEL (6 chỗ, mắt không thấy) → chuỗi có `\` dùng r-string; quét ký tự điều khiển (`[\x00-\x08\x0b\x0c\x0e-\x1f]`) trong theory.html trước khi đăng.
- 2026-12-15 · 4/9 bài có khoá đáp án xoay vòng ABCDABCD… (đủ 5-5-5-5 nhưng đoán được) → assert thêm không có đoạn ABCD lặp liên tiếp; đo tỉ lệ độ dài phương án riêng phần EN và phần VI (≤1,3).
- 2026-12-15 · Làm cả môn (9 bài): mỗi bài một agent viết song song từ một file brief chung, `kiem-code` soát 3 bài/agent, lỗi gửi ngược agent viết bằng SendMessage → nhanh, ít context phiên chính; brief viết ra file trước rồi mới gọi Agent (lần đầu gửi nhầm chữ giữ chỗ).
- 2026-12-15 · Migration gộp 9 bài 1,1 MB > giới hạn 0,8 MB của `db query -f` → bộ sinh nhận tham số phần (setup+bài 1–5 / bài 6–10), mỗi phần một file; bản thử (rollback) phải đặt select kiểm TRƯỚC `rollback;` mới thấy kết quả.
- 2026-12-15 · Tách môn song ngữ riêng (gcpt-en): ngoài migration (academic_subjects, subjects, classes, chapters) phải sửa 6 chỗ code (services/classes.ts, /lop-hoc, metadata, OpenClasses, ExamLibraryAdmin, TeacherCourseDashboard) + public/du-lieu/cttc-hoc-phan.json, rồi deploy.
- 2026-12-16 · Chèn video YouTube cho 10 bài: WebSearch hiếm trả link YouTube, WebFetch trang YouTube rỗng → tìm bằng `curl` trang kết quả/trang xem, đọc `ytInitialData` (kênh, độ dài, mô tả), kiểm nhúng được bằng oEmbed (401 = bỏ); tra trùng ID giữa các bài trước khi chèn; ưu tiên kênh hãng máy, ghi "Source / Nguồn" dưới mỗi video.
- 2026-12-16 · Câu "phương pháp nào kinh tế nhất" cãi được (80 mm: ôxy–khí cháy rẻ hơn plasma) → giới hạn "Trong bốn phương pháp dưới đây"; khoảng số liệu ghi đủ cận dưới (khe EDM ~10 µm). Sửa đề đã đăng: SQL cập nhật `exams.questions` tắt `trg_exams_sync_bank`, kiểm bank = 0.
