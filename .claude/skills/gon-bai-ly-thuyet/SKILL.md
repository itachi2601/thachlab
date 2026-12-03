---
name: gon-bai-ly-thuyet
description: Làm GỌN bài lý thuyết thachlab đã đăng theo quy ước "một ý, hai lần" (trình bày 1 lần + hỏi lại 1 lần) để dưới trần 2.200 từ hiện ngay; vá chỗ lộ đáp án; 3 HS ảo (yếu/TB/khá) học lại; kiem-code soát; đăng cap-nhat-ly-thuyet.sh sau 22h. Dùng khi thầy nói "làm gọn bài X", "gọn chương Y", "bài này dài quá", "/gon-bai-ly-thuyet".
---

# Làm gọn bài lý thuyết: "một ý, hai lần"

Nguồn: `docs/DE-XUAT-GON-NOI-DUNG-2026-12-01.md` (Đ1–Đ7, thầy duyệt 2/12/2026). Bài mẫu đã làm và đăng:
`content/lesson-samples/l10-luc-ma-sat` (2.580 → 2.193 từ) và `l12-hat-nhan-mo-hinh-nguyen-tu` (2.420 → 2.174).
Mã quy tắc ghi vào commit: N4 (không lặp, Mayer redundancy), N5, N7 (signaling 1 cấp).

## 0. Chọn bài
- Đo cả lô: `python3 .claude/skills/soan-bai-ly-thuyet-tuong-tac/scripts/lint_do_dai.py content/lesson-samples/*/theory.html`
  — ✗ (>2.200) làm trước, rồi ⚠ (>1.800) nhiều nhất. Mỗi phiên ≤ 3–4 bài (context: đọc `theory.src.html` ~15–30k token/bài).
- lesson_id: số trong tên quiz (`tl15-q…` → 15) hoặc bảng trong `docs/memory/project_*.md`; dry-run ở bước 6 in tên bài để đối chiếu.

## 1. Đọc và lập bảng lặp (trước khi sửa)
Với mỗi mục h4, liệt kê một ý xuất hiện ở đâu: `tl-claim` · 🔑 · gạch đầu dòng · `tl-fx` · thí dụ · bảng · chú thích hình ·
hộp thí nghiệm · clip khung (`data-khung` có sẵn giả thuyết/quan sát/rút ra) · quiz + phản hồi · Chốt mục · ✍️ Tập · Bẫy · Mục tiêu.
Ý nào ≥ 3 chỗ HIỆN NGAY → giữ 1 chỗ trình bày + 1 chỗ hỏi lại.

## 2. Cắt (thứ tự an toàn)
1. `p.tl-claim` trùng dòng 🔑 → bỏ. Mỗi mục một dòng 🔑 (≤ 14 chữ); 🔑 thứ hai trùng tên hộp fx → bỏ.
2. Gạch đầu dòng nhắc lại hộp fx / bảng → gộp hoặc bỏ. `tl-fx-def` bỏ "(không có đơn vị)" lặp.
3. Thí dụ trong thân bài trùng quiz hay bài toán mẫu → bỏ (đó là lộ đáp án, xem 3).
4. Bảng trong hộp Bẫy → một dòng 🔑 + một câu thường. **Hộp Bẫy không được còn trơ tiêu đề** (grep `</h4>\s*</div>`).
5. Gợi ý ⚠ đặt trước câu hỏi → bỏ (phản hồi đã giải thích).
6. Hộp thí nghiệm có clip khung: `<ol class="tl-steps">` bọc vào `<details class="tl-details tl-more"><summary>…cách làm…</summary>`.
7. Mục tiêu bài: 3 gạch ngắn, không kể lại nội dung.
8. Ô tuỳ chọn chen giữa bài (PhET, số liệu lịch sử, mô hình thêm, "Em có biết") → gom MỘT ô
   `<details class="tl-details tl-more tl-doc-them"><summary>📚 Đọc thêm (không thi): …</summary>` trước mục Bẫy.
9. **Chốt mục**: `<p class="tl-chot-h">🎯 {câu hỏi}</p>` + đúng một `<details class="tl-details tl-more tl-chot-ghi"><summary>✍️ Tập ô …`
   (bỏ ô hỏi–đáp riêng). GIỮ NGUYÊN chuỗi class và chữ "✍️ Tập ô": `features/lessons/an-ruot-tap.ts`, `components/exams/ContentHtml.tsx` dò đúng chuỗi.
   Câu 🎯 phải trả lời được bằng chính các dòng ô Tập — lệch thì **sửa câu hỏi, không sửa dòng Tập** (đã in giấy, `scripts/ruot-tap/*.mjs`).
KHÔNG đổi: đánh số Câu (ruột tập + bản chiếu trỏ theo số), dòng Tập, `data-tap`, quiz/đáp án, clip, bài toán mẫu (trừ ghi rõ chuỗi đổi đơn vị trong đáp số).

## 3. Soát lộ đáp án (lỗi gặp ở CẢ hai bài mẫu)
- Chú thích hình, chữ trong SVG (`build_figs.py`), thí dụ thân bài không được chứa kết quả của quiz / bài toán mẫu.
  Grep số liệu từng câu hỏi trong `build_figs.py` + `theory.src.html`. Ví dụ minh hoạ dùng hạt/vật khác mọi quiz và bài mẫu,
  kiểm cả `scripts/ruot-tap/bai*-btm.mjs`.
- Câu khẳng định đặt cạnh ví dụ phải đúng cho chính ví dụ đó (bẫy: "trung bình đồng vị" cạnh nhôm, Al chỉ một đồng vị).

## 4. Dựng và đo
```
cd content/lesson-samples/<bài> && python3 build_figs.py && python3 build_bundle.py
python3 .claude/skills/soan-bai-ly-thuyet-tuong-tac/scripts/dat_phut_hai_moc.py content/lesson-samples/<bài>   # rồi build_figs + build_bundle lại
lint_do_dai.py · lint_theory.py · check_quizzes.py <theory.html>; npx tsx …/validate_bundle.mts <bundle.json>
python3 build_tren_lop.py   # nếu có; script chọn SVG theo thứ tự sẽ gãy khi đếm hình đổi → chọn theo viewBox
node scripts/tren-lop/kiem.mjs <slug>   # so với bản HEAD: tràn có từ trước thì ghi lại, không phải lỗi mới
```
Xem thử: xoá `xem-thu/sec-*` cũ → `build_preview.py <theory.html>` → `chup_anh.py <xem-thu> --rong 375` (cần pillow; venv scratchpad).
Mở trong pane: `preview_start {name: "xem-thu"}` → `http://localhost:8787/content/lesson-samples/<bài>/xem-thu/xem-thu.html`.

## 5. Soát độc lập
- Agent `kiem-code` (nền): diff `theory.src.html` + `build_figs.py`, ý nào mất hẳn, cân thẻ, 🎯 ↔ ô Tập, lộ đáp án, ảnh 375px MỚI.
- 3 agent `general-purpose` model sonnet song song, vai HS yếu / TB / khá giỏi, tự chọn đáp án trước khi xem `tl-ok`;
  trả bảng câu–chọn–đúng/sai, chỗ bỏ cuộc, thiếu/thừa, 3 góp ý (prompt mẫu: phiên 2/12/2026). Kiểm lại MỌI con số agent báo sai
  trước khi sửa (2/12: agent bịa "0,004535" trong bảng). Ca chắc → sửa; ca cần quyết (thêm câu, bỏ câu, đổi số câu) → đưa thầy.
- Commit theo đường dẫn sau mỗi chặng (`git add <bài>/xem-thu` cho ảnh mới), push nhánh + `HEAD:main`.

## 6. Đăng (Mac, sau 22h hoặc trước 6h, thầy đã duyệt)
Repo chính hay có thay đổi chưa commit của phiên khác → KHÔNG stash/reset:
```
cd /Users/MAC/Projects/thachlab && git pull --no-rebase --ff-only origin main
echo n | bash scripts/cap-nhat-ly-thuyet.sh content/lesson-samples/<bài>/bundle.json <lesson_id>   # chạy thử: đúng tên bài, chỉ mục ly_thuyet, khác biệt bắt đầu đúng chỗ mình sửa
bash scripts/cap-nhat-ly-thuyet.sh content/lesson-samples/<bài>/bundle.json <lesson_id> --yes
```
Chạy trong tab terminal (Bash sandbox chặn supabase). Báo thầy: tên bài, mục, file sao lưu `scripts/logs/ly-thuyet-bai<id>-backup-*.json`.

## Nhật ký rút kinh nghiệm
- 2026-12-02 · Hai bài mẫu đều có chú thích/hình/thí dụ lộ đáp án quiz (Ma sát Hình 2 "N = 19,4 N"; Hạt nhân Hình 2 Cu-65 → 36 neutron, thí dụ Al-27 = bài mẫu a) → bước 3 bắt buộc.
- 2026-12-02 · `git pull` trong repo chính dừng vì thay đổi chưa commit của phiên khác → `--no-rebase --ff-only`, không stash.
- 2026-12-02 · Lô 85 bài: `build_figs.py` nhiều bài ghi đè `content/thi-nghiem/tn-*.json` (mất khối video, ghi_chu) → sau mỗi lần dựng `git checkout HEAD -- content/thi-nghiem`, không commit thư mục đó.
- 2026-12-02 · `build_preview.py` chỉ tách mục theo `<h3>` trơn; h3 có `data-tap` → ra 1 mục và xoá sec-* cũ → chạy trên bản tạm bỏ thuộc tính h3 (đừng sửa script dùng chung khi lô song song).
- 2026-12-02 · `lint_do_dai.py` đếm cả trạng thái ẩn `.tl-sim__st` của mô phỏng (thực hành cảm ứng từ: 2.285 máy vs 2.115 thật) → đo lại bằng bản bỏ `st-*` ≠ st-0 trước khi cắt thêm.
- 2026-12-02 · Lỗi hay gặp nhất khi soát (≈ 1/4 bài): ⚠/🔑/tiêu đề Bẫy đặt ngay trên câu hỏi nêu sẵn đáp án; hình có số kết quả đứng trước câu; 🎯 hỏi ý không có trong ô Tập → soát 3 điểm này trước khi gửi kiem-code.
- 2026-12-02 · Điều phối lô lớn: worker Opus 4 bài/agent + kiem-code (sonnet) tự commit bài ĐẠT bằng `ci.sh` (mảng bash, `git add -A -- <bài>`); zsh không tách từ biến → đừng `git add $P`.
- 2026-12-02 · HS ảo L12 (19 bài): kiem-code/HS báo "lộ" ở 🔑, gạch đầu dòng, bảng Bẫy mà thật ra là cặp trình bày + hỏi lại, hoặc quiz T9 hỏi ô Rút ra → xem vị trí và vai trò trước khi sửa; chỉ sửa khi chữ chép gần nguyên đáp án hoặc nêu số kết quả.
- 2026-12-02 · Sửa 🎯 khi bài sát trần đã đẩy ap-suat lên 2.212 → thay chữ, đừng thêm; đo lint_do_dai ngay sau mỗi bài.
- 2026-12-02 · Bảng phân tích bài toán mẫu hay in sẵn kết quả trung gian trùng quiz (T'=360 K, A=+60 J, Δt=170 °C, 7,59 MeV/nuclôn) → mẫu lỗi chung, đưa thầy duyệt cả loạt, không tự sửa (bài mẫu là vùng cấm).
- 2026-12-02 · Lô 19 bài: prompt HS ảo ≤400 từ, kết quả ghi vào file ghi chú, giao sửa cho worker Opus theo lô → phiên chính không phình context.
- 2026-12-02 · HS ảo lô L11 (24 bài): ~17/24 bài còn dòng 🔑 hoặc thân Bẫy nêu sẵn đáp án câu ngay dưới (kể cả sau khi kiem-code đã ĐẠT) → mẫu sửa rẻ, không thêm chữ: đổi 🔑 thành câu hỏi ("Nối nguồn hay đã ngắt: cái gì giữ nguyên?"), bỏ vế kết luận trong thân Bẫy.
- 2026-12-02 · Agent HS ảo báo "1,496 sai, đúng là 1,499" (sdd-pin) — tự tính hồi quy lại ra 1,4957, bản bài đúng; agent cộng sai ΣI → luôn chạy lại phép tính bằng python trước khi sửa số.
- 2026-12-02 · "N câu nhớ lại" ở Mục tiêu hay lệch (6 ô Chốt + 1 câu Trả bài = 7) → đếm `grep -c tl-chot-h` + số câu trong hộp Trả bài.
- 2026-12-02 · Lộ đáp án nằm trong clip `data-khung` (gia_thuyet nói sẵn dung_dua) và trong nhãn hình của bài sát trần 2.200 từ không sửa được trong lô → đưa thầy, đừng tốn lượt thử.
- 2026-12-02 · Báo cáo HS ảo dài (>1.000 từ/bài) làm phiên chính chạm ~260k context sau 20 bài → prompt ngay từ đầu: ≤ 350 từ, mục A chỉ câu có vai sai, B/C ≤ 3 gạch.
- 2026-12-02 · HS ảo lô 29 bài L10 sau gọn: lỗi chắc hay gặp nhất là **tham chiếu treo** do gọn để lại — phản hồi quiz trỏ "dòng ⚠ ngay trên" đã bị bỏ, dòng "Ruột tập: điền đủ các ô …" thiếu ô Chốt có thật (2·4, 3·3) → sau khi gọn, grep `ngay trên|xem lại|Ruột tập` và đối chiếu danh sách ô với mọi `Tập ô` trong bài.
- 2026-12-02 · 🎯 viết rộng hơn ô Tập (hỏi "đỉnh ở đâu", "dấu − nói gì" mà Tập không có, hoặc ngược lại) → khi gọn, đọc 🎯 cạnh ô Tập ngay dưới; chỉ sửa câu 🎯, không đụng dòng Tập.
- 2026-12-02 · Mục tiêu "6 câu nhớ lại" làm HS yếu đếm sai (lẫn 🎯 với quiz) → ghi rõ "(🎯 trong ô Chốt mục và mục Trả bài)".
- 2026-12-02 · Agent HS ảo (sonnet) có lúc trích chuỗi không có trong file hoặc đếm sai số câu → phiên chính grep `-F` từng chuỗi + tính lại số trước khi sửa; bảng có `ok()` trong build_figs.py thì tin assert hơn agent.
- 2026-12-02 · Báo cáo HS ảo dài làm phình context phiên chính → prompt bắt agent ghi báo cáo đầy đủ ra `scratchpad/bao-cao/<bài>.md`, chỉ trả ≤180 từ (SỬA CHẮC/THẦY QUYẾT). Bài không có `build_bundle.py` (bundle chép nguyên theory.html) → thay đúng chuỗi trong bundle.json, kiểm `theory_html == theory.html`, đừng `json.dump` lại (đổi định dạng cả file).
- 2026-12-02 · `git checkout HEAD -- content/thi-nghiem` chạy GIỮA lúc merge origin/main (sau build lại bundle xung đột) đã ghi đè 6 file thi-nghiem main vừa sửa → trong merge, trả thi-nghiem về `origin/main` chứ không về HEAD; sau merge kiểm `git diff --stat origin/main HEAD` chỉ còn file của mình.
- 2026-12-03 · Sửa ô Giả thuyết clip: nguồn là `content/thi-nghiem/video-khung/<id>.json`, không phải `tn-*.json`; sửa JSON → commit → `npx tsx scripts/gan-khung-video.mts --bai <bài> --apply`. Sửa `data-khung` thẳng trong bài (agent bỏ μ ở clip động năng) thì lần gắn khung sau ghi đè → luôn sửa JSON rồi gắn lại.
- 2026-12-03 · Agent dời ô Chốt xuống sau câu hỏi đã nhét ô vào TRONG hộp `tl-check` (lint/check_quizzes vẫn OK) → sau khi dời khối, kiểm độ sâu `<div>` của mọi `tl-chot` bằng script (phải ở mức 0).
- 2026-12-03 · Đổi số câu Hành trang ở web thì KHÔNG đổi bản chiếu nếu ô đó trỏ ruột tập in (`tr.1 · ô 1·4`) — bản chiếu theo giấy; đổi số câu quiz thì grep phản hồi "xem câu b)" trỏ sang ý bài mẫu.
- 2026-12-03 · Đổi số quiz để gỡ trùng bài mẫu (L12, 19 bài): số mới lại trùng bài tập in ruột tập (phân hạch Xe-140 + Sr-94 = `bai16.mjs` Dạng 2) và phản hồi nhiễu viết sai nguồn ("giữ kết quả bài đầu" mà số không khớp) → grep `scripts/ruot-tap/bai*.mjs` (không chỉ `-btm`) trước khi chọn số; kiem-code tính lại từng nhiễu.
- 2026-12-03 · Thêm phương án D cho câu 3 phương án tốn ~8–12 từ/câu → bài sát trần phải cắt bù (bỏ vế lặp hình, rút phương án đúng quá dài — vốn cũng là dấu hiệu lộ đáp án).
- 2026-12-03 · Đổi số quiz ở `theory.src.html` mà quên `build_bundle.py`: nhiều bài L9 có danh sách quiz RIÊNG (chữ thường, không token) trong build_bundle → đổi số/phương án thì `git grep -F '<chuỗi câu cũ>'` cả thư mục bài (gồm `build_bundle.py`) và sửa cả hai.
- 2026-12-03 · Đổi số câu tính (vd 50° → 47°) có thể lật đáp án (phản xạ toàn phần → ló ra) → viết lại phương án nhưng giữ chữ cái đúng cũ (ruột tập/bản chiếu có thể ghi đáp án theo chữ), nhiễu mới phải có phản hồi riêng.
- 2026-12-03 · Giả thuyết clip (`gia_thuyet`) có HAI bản: `content/thi-nghiem/video-khung/<id>.json` và `data-khung` trong `theory.src.html` → sửa cả hai bằng cùng chuỗi, commit json trước khi dựng. Viết dạng "Giả thuyết cần kiểm: A hay B?" thay vì nêu kết luận.
- 2026-12-03 · Đổi số câu Thử sức dùng chung đề bài mẫu (điểm K "cao hơn M 4 cm") đã đưa điểm ra NGOÀI vùng hai bản → khi đổi số, kiểm hình học của đề (khoảng cách bản, vị trí điểm) và grep đáp số mới với MỌI câu/ví dụ khác trong bài, không chỉ bài mẫu.
- 2026-12-03 · Đăng lô 85 bài: 5/85 lesson_id đoán từ tên quiz sai (trỏ sang bài khác lớp) → đăng lô luôn chạy thử cả lô, so `target.lesson_title` của bundle với dòng `Bài #` từ DB, chỉ ghi khi khớp; tra id thiếu bằng `supabase db query --linked -f` theo tên bài.
