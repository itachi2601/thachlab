---
name: xu-ly-bao-loi
description: Kiểm tra mục Báo lỗi & góp ý (bảng bug_reports, trang /quan-tri/bao-loi) — đọc, phân loại, lập danh sách việc cụ thể, giao đúng agent rẻ nhất làm được, sửa lỗi, đối chiếu rồi đóng báo. Dùng khi thầy nói "kiểm tra báo lỗi", "xử lý góp ý", "học sinh báo lỗi gì", "sửa các lỗi được báo".
---

# Xử lý báo lỗi & góp ý — đọc rẻ, giao đúng người, sửa, đóng

Nguyên tắc tiết kiệm token: **phiên chính chỉ điều phối + sửa việc cần phán đoán**; đọc/kiểm/tự giải giao agent; không đọc ảnh chụp ở phiên chính; không đọc cả file lớn (grep + đọc đoạn).

## B1. Đọc (script, 0 token suy luận) — chạy trên Mac, tab terminal
```
cd /Users/MAC/Projects/thachlab && npx tsx .claude/skills/xu-ly-bao-loi/scripts/doc-bao-loi.mts --json
```
(mặc định chỉ status=moi; `--status dang_xu_ly|all`). Script chỉ ĐỌC, in danh sách đã nhóm A–F kèm agent gợi ý, và ghi `scripts/logs/bao-loi-<ngày>.json`.
Cloud không có service_role → in lệnh cho thầy chạy, đừng giả vờ.

## B2. Lập danh sách việc (phiên chính, ngắn)
Đọc kết quả B1, **gộp báo trùng** (cùng trang/cùng câu), loại spam/không tái hiện được. Ghi bảng:
`# | nhóm | trang/đề-câu | triệu chứng 1 dòng | nguyên nhân giả định | agent | trạng thái`
Báo có ảnh 📷: giao agent đọc ảnh (xem bảng), phiên chính không mở ảnh. Ảnh nằm ở bucket `bug-report-screenshots`.

## B3. Phân công — mỗi việc một agent, đúng sức
| Nhóm | Việc | Agent (model) | Ghi chú tiết kiệm |
|---|---|---|---|
| A. Câu đề sai (`cau_hoi`, có exam_id) | Tự giải độc lập câu bị báo, đối chiếu đáp án đang lưu, kết luận ĐÚNG/SAI/MƠ HỒ | `kiem-code` (sonnet) | Giao theo lô ≤10 câu/agent; chỉ đưa đề-câu + mô tả, không đưa cả đề |
| A (sửa) | Sửa câu đã kết luận SAI | phiên chính, qua `/quan-tri/sua-de?exam=&q=` hoặc PATCH REST (xem memory `feedback_lesson_item_edit_via_rest`) | Không đăng lại cả đề |
| B. Nội dung bài học sai | Soát công thức/đơn vị/số liệu của đoạn bị báo | `kiem-code` | Đưa đúng đoạn HTML, không đưa cả bài |
| B (sửa) | Sửa `theory.src.html` → build → `scripts/cap-nhat-ly-thuyet.sh` | phiên chính theo skill `soan-bai-ly-thuyet-tuong-tac` | Chỉ ghi mục lý thuyết |
| C. Giao diện/code | Tái hiện + sửa component | agent `claude` (hoặc phiên chính nếu nhỏ); sau đó `kiem-code` soát diff theo QUY-TAC-THIET-KE | Mỗi agent một file/cụm file riêng, không chồng lên nhau; chụp 375px |
| D. Điểm/rank/đăng nhập/RLS | Chỉ ĐỌC dữ liệu để tìm nguyên nhân | `kien-truc-du-lieu` (opus) | Chỉ gọi khi thật sự đụng schema/RLS; sửa DB = file migration, **không tự chạy** |
| E. Đề xuất tính năng | Không sửa | — | Gom thành 1 danh sách hỏi thầy |
| F. Chưa rõ | Hỏi lại người báo (qua `admin_note`) | phiên chính | Đừng đoán |
Việc ngoài khả năng Claude (OCR đề nhiều hình, sinh lời giải hàng loạt) → dừng, in hướng dẫn Cursor theo AGENTS.md "Phân công mô hình". Dữ liệu định danh học sinh không đưa ra ngoài Claude.
Các việc độc lập thì **gọi agent song song trong một lượt**. Brief mỗi agent: mục tiêu, đường dẫn/ID cụ thể, "không sửa file ngoài phạm vi", dạng trả về (bảng ngắn).

## B4. Sửa
- Tuân theo AGENTS.md: commit theo đường dẫn cụ thể, không `git add .`; migration chỉ viết file, thầy chạy; sửa lý thuyết chỉ đẩy mục Lý thuyết.
- Lỗi nội dung đã đăng: sửa xong ghi vào `admin_note` đã sửa gì.

## B5. Đối chiếu & đóng báo
- Mỗi mục: `kiem-code` (hoặc tự kiểm với diff nhỏ) xác nhận đã hết lỗi; UI thì xem 375px.
- Đóng báo: trang `/quan-tri/bao-loi` đổi sang "Đã xử lý" + ghi `admin_note` (hoặc đưa thầy danh sách `#id` để đóng). Agent không tự xoá báo.
- Báo cuối cho thầy MỘT lần: bảng `# | đã làm gì | file | còn treo`, kèm các mục E chờ quyết định và mục F chờ hỏi lại.

## Nhật ký rút kinh nghiệm
- 2026-10-10 · tạo skill; chưa chạy thật vòng nào → sau vòng đầu, sửa quy tắc phân nhóm trong `doc-bao-loi.mts` (hàm `route`) cho khớp báo thật.
- 2026-10-10 · vòng thật đầu: 7/9 báo đề 910 có `exam_id` rỗng (báo từ nút chung, không từ nút câu) → `doc-bao-loi.mts` nên suy `id=` từ `page_url` rồi nhóm theo đề. Báo "không đổi được ảnh/lưu" mà toast chung chung = lỗi PostgREST/RLS (không phải `Error`) → kiểm `pg_policies` trước. Đọc DB + ảnh bằng tab terminal (sandbox chặn supabase), ghi `admin_note` hàng loạt bằng 1 script (`scripts/tra-loi-bao-loi-*.mts`).
- 2026-10-16 · bucket `bug-report-screenshots` là private → tải ảnh bằng service role (`scripts/tai-anh-bao-loi.mts <thư-mục>`), curl công khai trả 404; đừng thử lại. Hình "không liên quan" có khi nằm trong PHƯƠNG ÁN (không phải đề) → dump JSON câu trước khi kết luận. Sửa hình đề đã đăng: mẫu `scripts/sua-hinh-de-917-918.mts` (dry-run → `--apply`, sao lưu `scripts/logs/`, kiểm lại Storage 200/≤150 KB/nền trắng/nét ≥35%).
- 2026-10-16 · deploy.sh type-check CẢ `scripts/*.mts`: một script một-lần có khoá object lặp làm build fail → chạy `npx tsc --noEmit -p .` trước khi deploy. Sau push nhánh `deploy`, hosting có thể chậm >10 phút kéo về: kiểm bằng cách grep chuỗi mới trong chunk `_next/static` (Last-Modified của `/` không đổi khi index không đổi), đừng đổi trạng thái "Đã xử lý" trước khi thấy bản mới (hoặc ghi rõ thầy tự theo dõi cron).
- 2026-10-17 · báo "kéo ảnh/không nhập được âm" đều do bàn phím iOS: `inputMode="decimal"` không có dấu trừ → câu đáp án âm dùng `text`. Số "câu N" HS báo lệch vị trí thật trong đề (trộn câu) → tìm theo nội dung ảnh, không theo số. Hình bị chuyển thành bảng LaTeX rỗng `\begin{tabular}` là dấu hiệu mất hình: quét ngân hàng tìm chuỗi này. Deploy khi `.mts` chưa commit của phiên khác làm build fail → worktree sạch + `cp -cR node_modules` (xem soan-bai-hsg9).
- 2026-10-24 · agent chỉ đọc JSON đề không thấy được hiển thị: báo kiểu "đáp án lệch/đối nhau" mà dữ liệu khớp → ghi admin_note hỏi học sinh câu số mấy + ảnh, đừng đoán. Cột ngân hàng là `question` (jsonb), tra theo chuỗi lọc phía client (xem `scripts/tim-cau-bao-loi-141.mts`); lệnh terminal chỉ nhận ASCII nên chuỗi tiếng Việt đưa vào file `.mts`. Dấu ✓ ở ô học sinh đã chọn dễ bị đọc nhầm là đáp án đúng (#142).
- 2026-11-12 · "câu N" HS báo khớp index mảng ở đề 753 nhưng báo thiếu hình ở 1354 là thiếu thật (câu chỉ ghi "Hình 1–4", không có <img>): quét câu có "Hình N" trong phương án mà không có <img>/<svg>. "Đúng một phần nhưng đúng hết" là nhãn ở ExamDoneLocked, nút xanh = ý đã chọn (không phải lỗi chấm). Ảnh công thức `class="eq"` bị ép cao ~7 px gây "số quá nhỏ" → thay bằng LaTeX. Sửa đề: mẫu `scripts/sua-bao-loi-2026-11-12.mts` (sửa cả exams lẫn question_bank theo content_hash cũ, dry-run → 3 file SQL).
- 2026-11-26 · Câu HS báo ở mục Luyện tập có thể KHÔNG nằm trong đề Luyện tập của bài (agent tìm trong đề 71 không thấy #171/#172) → dò mọi `exams` theo chuỗi đặc trưng (`scripts/tim-de-bao-loi-2026-11-26.mts`, chia lô 50 + thử lại; quét `question_bank` một lượt dễ đứt "terminated"). Câu tách từ câu chùm hay mất dữ kiện câu trước (#171 thiếu "đã nung đến 57 °C") → bổ sung dữ kiện, đừng kết luận HS hiểu nhầm. Hình phương án chép từ đề khác phải cho agent mở xem trước: đề 462 có 4 hình 98 px mà hình i_c = 0 lại là Hình 4 lệch đáp án C → đổi sang phương án chữ. `supabase db query --linked` chỉ chạy ở checkout chính (worktree báo "Cannot find project ref"): `cd /Users/MAC/Projects/thachlab` rồi `-f` đường dẫn tuyệt đối. Ảnh báo lỗi giao diện có thể là bundle cũ trên máy người báo → so chuỗi UI với `origin/deploy` trước khi dò code.
- 2026-12-01 · Luyện tập bài lẫn câu chủ đề khác (#180) KHÔNG do đề luyện tập mà do `lesson_practice_pool` bốc câu ngân hàng theo `question_topics.lesson_id` → tra `question_bank` của các topic thuộc bài, nhóm theo `source_exam_id`: đề "Kiểm tra nhanh — Bài tập về sóng" (1004) bị gán chung một topic. Sửa `topic_id`+`topic_name` trong giao dịch có bảng sao lưu; trigger `trg_bank_tags_to_exams` tự chép topic sang `exams.questions` (hash không chứa topic). Mẫu: `scripts/sql/sua-bao-loi-2026-12-01.sql` (thử bằng bản `rollback;` trước). "Không tìm thấy đề này" ngay sau khi đăng đề: xem `exam_attempts` của người báo — có lượt làm sau giờ báo là đã tự hết. "Làm nhanh… chưa tính RP" là cơ chế chống bấm đoán, không phải lỗi. Góp ý sách in/xin tính năng gửi từ trang /kiem-tra bị xếp nhầm nhóm A → đã thêm luật vào `route`.
- 2026-12-01 · Đợt đề xuất: dò "đã có sẵn chưa" bằng MỘT agent Explore trước khi làm (3/10 đề xuất đã có sẵn: chọn tháng ở /tro-giang, ô tìm tên ở form ghi buổi, trang xem-truoc) → trả lời chỉ đường thay vì code lại. Tìm qua view `exams_staff` (security_barrier) chạy hàm quyền trên mọi dòng → tải danh sách 1 lần rồi lọc ở máy, đừng `ilike` mỗi lần gõ. Tìm đề: `examMatchesSearch` (lib/exam-title.ts) không dấu, nhiều từ. Kiểm bản lên hosting bằng cách tìm tên chunk mới trong `out/_next/static/chunks`.
- 2026-12-09 · 17 báo "không tải được đề" (đề 1445, cả lớp quét QR cùng lúc) KHÔNG do đề/mạng: SV ghi danh lớp học phần bằng mã (course_enrollments) nhưng thiếu `user_classes` của lớp nội dung → RPC trả 0 dòng. Gặp báo hàng loạt cùng một đề → đối chiếu `user_classes` + `course_enrollments` của người báo trước tiên. Đã thêm trigger chiều ngược (migration 20261209200000). `supabase db query` chỉ in kết quả câu SELECT CUỐI → gộp số trước/sau vào một select (bảng tạm) khi chạy thử.
