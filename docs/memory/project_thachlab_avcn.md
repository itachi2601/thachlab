---
name: project-thachlab-avcn
description: "Lớp Anh văn chuyên ngành Cơ khí (avcn, CTTC, vào tự do) — Chapter 8 mẫu đã đăng 13/10/2026, skill soan-bai-avcn cho 9 chương còn lại"
metadata:
  node_type: memory
  type: project
  originSessionId: 5a69a7bf-72bc-4878-b485-79b78752f6c3
  modified: 2026-10-12T17:32:37.101Z
---

Thầy dạy AVCN Cơ khí ở CĐ Cao Thắng, SV yếu tiếng Anh; mục tiêu nhớ từ + thi cuối kỳ ≥ 5/10. Lớp **miễn phí, vào tự do**
(thầy chốt 13/10/2026). Đề cuối kỳ 5 Part cố định (Part 1–3 = 7 điểm nhận diện từ + đọc lại Article giáo trình) — mọi
quyết định soạn bài bám vào đó (`docs/DE-XUAT-AVCN-CHUONG-8-2026-10-12.md`).

- Hạ tầng: lớp `avcn` id 20, môn `academic_subjects.avcn`, chương "Technical English…", 10 bài id 168–177 (Chapter n = 167+n),
  chỉ 175 (Chapter 8) `published=true`; đề luyện tập 914. Migration `20261013100000` đã chạy 13/10.
- Code: `MANAGED_CLASSES` có avcn (không hiện dải THPT), hub `/lop-hoc/avcn` lấy môn `avcn`; nút 🔊 `button[data-tl-speak]`
  xử lý trong `components/exams/ContentHtml.tsx`; CSS `.avcn-*` cuối `globals.css`.
- Nội dung: `content/lesson-samples/avcn-chapter-8-chipping-machining/data/bai.json` là nguồn; dựng bằng
  `.claude/skills/soan-bai-avcn/scripts/build_avcn.py`. Ảnh Wikimedia Commons CC BY/CC0 ở `public/assets/avcn/chapter-8/`
  + `credits.json` (thầy nói "lớp miễn phí nên lấy ảnh trên mạng" → vẫn chỉ dùng ảnh giấy phép mở, ghi nguồn; cam kết `/dieu-khoan`).
- Giáo trình: `/Users/MAC/Documents/CTTC/1 - Giảng dạy/Anh văn chuyên ngành/2026/technical english-final-2.docx`; đề cũ
  `…/AVCN (tổng hợp)/TACN (đáp án)/`.
- Còn treo: 9 chương (1–7, 9, 10) chưa soạn — dùng skill `soan-bai-avcn` (Claude điền hoặc Gemini điền JSON rồi Claude đối
  chiếu); chưa thử với SV thật; chưa có kiểu câu "điền một từ" trong engine đề (short_answer chỉ nhận số); 12 quiz/bài
  vượt hạn 8 của lint Vật lí (cố ý).
- Chapter 5 (Mechanical Fasteners): 13/10 thầy dán `bai.json` do Gemini điền (chưa lưu vào repo). Kiểm sơ bộ: JSON có thể lỗi
  dấu `"` trần trong chuỗi, nhiều `fb_no` lộ đáp án, vài câu Article >25 từ, Part 1 có "[hình: …]" bằng chữ, chưa có ảnh Commons.
  Chưa đối chiếu giáo trình. Việc tiếp: lưu vào `content/lesson-samples/avcn-chapter-5-…/data/bai.json`, sửa, đối chiếu, dựng — hoặc Claude soạn thẳng.

Liên quan: [[feedback-xuong-dong-tung-truong-hop]], [[project-thachlab-cttc-roster-import]].

- 16/10/2026: Article mỗi câu ≤2 từ đố 3 phương án + chạm xem nghĩa, đã đăng Chapter 8 (bài 175) và deploy. Hộp Flashcard (link 404) đã gỡ theo thầy; muốn thêm lại thì đặt `meta.flashcard` trong bai.json khi trang flashcard có thật.
- 16/10/2026: Chapter 5 Mechanical Fasteners do Claude soạn thẳng (bỏ nháp Gemini), thầy duyệt → đăng bài 172 (đề luyện tập 920), published, deploy; `content/lesson-samples/avcn-chapter-5-mechanical-fasteners/`. Còn 8 chương (1–4, 6, 7, 9, 10).
- 20/10/2026: Chapter 9 CAD/CAM đăng bài 176 (đề luyện tập 1052), published, deploy; mở bài bằng boi_canh email khách. Chưa có mp3 giọng đọc (.env.local mất AZURE_SPEECH_KEY). Còn lại: bài 1–4, 6, 7, 10 đã soạn ở repo (kiểm xem đã đăng chưa).
- 30/10/2026: Bài 11 "Ôn thì và nối câu" (đề cuối kỳ có thêm phần thì + nối câu; thầy chốt a/b/c/d, and/but/so/because/although + who/which/that) đã chạy migration 20261030100000 và đăng DB: lesson 184, đề luyện tập 1294, `published=false`. Nguồn `content/lesson-samples/avcn-on-tap-thi-noi-cau/build.py`. Chờ thầy duyệt → bật Hiện + deploy; dạng đề thật của phần 2 điểm chưa thấy (giả định trắc nghiệm).
- 19/11/2026: Đề "Kiểm tra từ vựng Chapter n" (25 câu, 15 phút) cho 10 chương, đề 1377–1386 gắn thêm vào mục Kiểm tra bài 168–177, **đang ẩn** chờ thầy duyệt; nguồn `content/lesson-samples/avcn-chapter-*/kiem-tra-tu-vung/`, script trong skill (bước 10).
- 19/11/2026: Mã làm bài (không cần tài khoản, bảng điểm "CĐCK 24A", trang /quan-tri/bang-diem-ma): 307199, 406149, 428148, 495300, 256223, 190082, 205855, 895595, 210760, 294104 (Chapter 1→10; mã số 6 chữ số gõ được ở /quet-ma); mã chạy được cả khi đề còn ẩn.
- 19/11/2026: tab Luyện tập mọi bài AVCN (lesson 168–177) có mục **Luyện từ** kiểu lượt ngắn (11 câu: chọn nghĩa, thấy nghĩa chọn từ, nghe chọn từ, ghép 5 cặp; sai quay lại cuối lượt ≤2 lần; không tim/XP), đề trắc nghiệm cũ thu gọn bên dưới. Sinh câu trên máy SV từ `public/assets/avcn/chapter-N/luyen-tu.json` (`node scripts/avcn-luyen-tu.mjs`), thống kê từ hay sai ở localStorage, không đụng DB. Nhánh `claude/dreamy-bhabha-71e1b9`, chưa deploy. Đợt sau (thầy để lại): xếp từ thành câu, điền từ.
- 19/11/2026: 10 đề thi thử cuối kỳ (27 câu, 45 phút; Part 1–3 + Part 4–5 chọn bản dịch) nằm ở bài 12 (lesson 202, chương 12), đề 1387–1396, đã bật Hiện; nguồn `content/lesson-samples/avcn-de-thi-thu/` (data.py → build.py → sql.py). Chưa deploy (site tĩnh đọc DB lúc build); chưa thử với SV thật.
- 10/12/2026: rà lại 40 đề Kiểm tra từ vựng C1–3 (1449–1488, chưa SV nào nộp): sửa 45 câu/30 đề (17 câu bỏ cặp nhiễu cùng gốc, 30 câu ảnh rối → hỏi nghĩa Việt), đáp án không đổi; sao lưu `exams_bk_avcn_tv_20261210`. Treo: ảnh nên thay — phillips, tire-changer, wheel-balancer (đã tạm ngừng hỏi bằng ảnh), tape-measure, trolley-jack, mask (mặt người), sign-hazard ("bề mặt nóng"), sign-prohibition ("cấm hút thuốc").
- 10/12/2026: 40 đề Kiểm tra từ vựng C1–3 (1449–1488, lớp 20) gom thành **nhóm đề `AVCN13`**: chiếu MỘT mã QR (`/quan-tri/nhom-de` › Chiếu lên bảng), SV quét được chia đề lần lượt, quét lại ra đề cũ; gõ tay `AVCN13` ở /quet-ma cũng được. Cần đăng nhập. Bảng ai nhận đề nào/điểm ở cùng trang. 10/12 chưa SV nào làm (0 lượt).
- 10/12/2026 (tiếp): 8 ảnh thay từ Commons (`*-2.webp` ở chapter-2/3, nguồn `credits.json`), đề ghi tác giả dưới ảnh CC BY/BY-SA, đã deploy. NHƯNG 37 SV đã làm đề sáng 10/12 (08:49–09:23, TB 9,21) trên bản ghi lúc 07:53 (câu ảnh rối hỏi bằng nghĩa Việt) → bản ảnh mới (39 đề) CHƯA ghi DB, chờ thầy quyết; `exams.json` hiện là bản ảnh mới, SQL ở scratchpad phải sinh lại (bảng sao lưu `exams_bk_avcn_tv_20261210b`, chặn đề đã có bài nộp — bỏ chặn nếu thầy đồng ý).
