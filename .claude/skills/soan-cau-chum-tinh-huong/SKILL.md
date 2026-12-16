---
name: soan-cau-chum-tinh-huong
description: Tự soạn 6–8 TÌNH HUỐNG THỰC TẾ dạng CÂU CHÙM (một đoạn thông tin chung + 3 câu trộn ABCD/Đ–S/trả lời ngắn) cho MỘT chương Vật lí THPT theo phong cách đề Bộ, kiem-code giải độc lập, ghi question_bank ẨN, thầy duyệt rồi bật hiện. Dùng khi thầy nói "soạn tình huống thực tế chương X", "câu chùm chương Y", "/soan-cau-chum-tinh-huong". Ghi DB chạy trên Mac.
---

# Soạn câu chùm tình huống thực tế (đề xuất A1, `docs/DOI-CHIEU-NEN-TANG-LUYEN-THI-2026-12-16.md`)

Lô mẫu đã duyệt máy + agent: **VL12 Ch.1 Vật lí nhiệt** — `scripts/data/nap-ngan-hang-vl12/tinh-huong-c1/` (24 câu, 8 chùm, note `tinh-huong-vl12-c1-20261216`). Lô mới **chép `soan.py` của lô mẫu làm khung**, giữ nguyên phần hàm trợ giúp và phần xuất file, chỉ thay hằng chủ đề + các khối tình huống.

Phiên chính tự soạn (không gọi API ngoài, không Cursor). Đề, số liệu, lời giải tự viết — không chép MapStudy/SGK/đề trung tâm (bản quyền, `/dieu-khoan`).

## Đọc trước (chỉ phần cần)
- Bảng B1–B12: `.claude/skills/cap-nhat-ngan-hang-phong-cach-bo/SKILL.md` mục "Bảng tiêu chí".
- `docs/QUY-TAC-LOI-GIAI.md` (mỗi bước một `<p>`, "Chọn X.", "Đáp số: …", Đ/S mỗi ý "a) Đúng. …").
- Danh sách tình huống đã dùng (cuối file này) — không lặp bối cảnh giữa các chương.

## Quy trình

**1. Chọn chương + lá chủ đề.** Thư mục lô: `scripts/data/nap-ngan-hang-vl<lớp>/tinh-huong-c<chương>/`. Tên chủ đề lấy NGUYÊN VĂN từ `scripts/data/nap-ngan-hang-vl<lớp>/chu-de-lop<lớp>.json` (lọc theo `chapter_id`, chỉ lá — không có con). Lớp chưa có file chủ đề (L11) → xuất bảng `topics` lớp đó ra JSON cùng dạng `{ "topics": [...] }` trước.

**2. Soạn 6–8 tình huống, mỗi tình huống 3 câu** (2–4 được). Yêu cầu:
- Bối cảnh Việt Nam đời thường/nghề nghiệp, số liệu thực tế (tra bảng thông số thật, không bịa thứ phi lí). Đoạn `dan` 2–4 câu, ghi đủ hằng số cần dùng.
- Trộn loại: cả lô có ABCD, Đ–S và TLN; câu đầu chùm thường dễ (nhận biết/thông hiểu), câu sau vận dụng.
- Câu dùng kết quả câu trước → `sa(..., noi=True)` (`noiCauTruoc`); câu đầu chùm không bao giờ `noi`.
- ABCD: 4 phương án dài xấp xỉ nhau, đáp án đúng KHÔNG dài nhất (B6), mỗi nhiễu sai dứt khoát và có `distractorNotes` "A".."D" nêu vì sao HS chọn nhầm. Rải đáp án A/B/C/D đều.
- Đ–S: 4 ý, không 4 ý cùng đáp án; các câu Đ–S trong lô không trùng mẫu (ĐSĐS…); ý không được lộ chiều/giá trị đáp số của câu TLN cùng chùm (B9); bỏ ý chỉ lặp lại giả thiết.
- TLN: đáp số ≤4 ký tự, dấu phẩy thập phân; đề LUÔN ghi "(làm tròn kết quả đến chữ số hàng …)" kể cả khi ra số chẵn (B10); đơn vị đặt trong câu hỏi.
- KaTeX: chữ Việt trong chỉ số bọc `\text{}` (`W_{\text{đ}}`, `Q_{\text{toả}}`); `\%` trong `$…$`; `\lt`/`\gt` thay `<`/`>`.
- Mã chùm `th<lớp>c<chương>-NN`; độ khó `de`/`trung-binh`/`kho`.

**3. Sinh file + kiểm máy.**
```bash
python3 scripts/data/nap-ngan-hang-vl12/tinh-huong-cN/soan.py
VL_GRADE=12 python3 .claude/skills/soan-cau-chum-tinh-huong/kiem.py scripts/data/nap-ngan-hang-vl12/tinh-huong-cN
```
`kiem.py` thoát 1 khi có LỖI (thiếu dan/nhom, chùm không liền, nhãn chủ đề sai, "Chọn X." ≠ answer, khoá Đ/S ≠ lời giải, đáp số sai dạng/không có dòng "Đáp số:", chữ Việt trong chỉ số, `%` trần); CẢNH BÁO cho B6/B10/mẫu Đ/S lặp — sửa hết cảnh báo trừ khi có lí do.

**4. Agent `kiem-code` giải độc lập rồi soát hình thức.** Xuất đề KHÔNG đáp án ra scratchpad, giao agent: (a) tự giải từng câu, ghi bảng đáp án; (b) sau đó mới mở `cau-final.json` so khoá; (c) soát B1–B12 + KaTeX + chỗ ý Đ/S lộ đáp số + nhiễu không dứt khoát + ý quá dễ. Agent chỉ báo cáo, phiên chính sửa `soan.py` (không sửa json trực tiếp).
- Sửa bằng thay chuỗi trong Python: in "KHÔNG KHỚP" cho cặp trượt và chạy lại `kiem.py` — cặp trượt làm khoá Đ/S lệch lời giải.
- Đổi thứ tự ý Đ/S: đổi CẢ cặp `(text, answer)` lẫn dòng lời giải, đánh lại a) b) c) d).

**5. Xem bằng giao diện HS thật** (không dùng duyet.html trong Browser pane — pane không có mạng, KaTeX CDN không tải): thêm bộ vào `BO` trong `app/dev/cau-chum/tinh-huong/page.tsx` (một dòng import + một khoá), `npm run dev`, mở `http://localhost:3000/dev/cau-chum/tinh-huong?bo=cN` ở 375px. Kiểm bằng JS: số `.katex` > 0, `.katex-error` = 0, không còn `$` thô. (Lỗi hydration `<p>` lồng `<p>` có sẵn ở trang dev, bỏ qua.)

**6. Ghi ngân hàng ẨN** (tab terminal — Bash bị chặn `*.supabase.co`; lô ≤50 câu chạy giờ nào cũng được):
```bash
VL_GRADE=12 VL_TOPICS=scripts/data/nap-ngan-hang-vl12/chu-de-lop12.json VL10_DIR=scripts/data/nap-ngan-hang-vl12/tinh-huong-cN VL10_NOTE=tinh-huong-vl12-cN-YYYYMMDD npx tsx scripts/ghi-ngan-hang-vl10.mts
```
Dry-run phải báo "trùng ngân hàng: 0 · thiếu nhãn: 0"; kiểm `ghi.sql` có đủ `"dan"`/`"nhom"` (= số câu). Rồi từ repo chính (worktree chưa link supabase):
```bash
cd /Users/MAC/Projects/thachlab && supabase db query --linked -f <đường dẫn tuyệt đối>/tinh-huong-cN/ghi.sql
```
Kiểm lại: `select count(*), count(*) filter (where archived), count(*) filter (where question ? 'dan'), count(distinct question->>'nhom') from question_bank where note='<note>'` — mọi số khớp. Viết `hien.sql` (`update ... set archived=false where note=...` + câu đếm) cho bước bật hiện.

**7. Commit + báo thầy.** `git commit -- <thư mục lô> app/dev/cau-chum/tinh-huong/page.tsx …` (không `git add .`), merge origin/main, `git push origin HEAD:main`. Báo cáo: bảng tình huống (tên · chủ đề), kết quả kiem.py + agent, link `duyet.html` + `/dev/cau-chum/tinh-huong?bo=cN`, lệnh chạy `hien.sql`. Thầy duyệt xong → chạy `hien.sql` (duyệt là bật, không hỏi lại). Cập nhật `docs/memory/project_thachlab_doi_chieu_nen_tang_luyen_thi.md` (tiến độ A1) + danh sách tình huống cuối file này.

## Tình huống đã dùng (thêm dòng sau mỗi lô)
- VL12 Ch.1 (16/12/2026): ấm siêu tốc · khay đá tủ lạnh · phanh đĩa xe máy · đo thân nhiệt · nấu nhôm tái chế · TN đo nhiệt dung riêng nước · mồ hôi khi chạy bộ · bình nóng lạnh pha nước tắm.
- VL12 Ch.2 Khí lí tưởng (16/12/2026): bơm lốp xe đạp · bình oxy y tế · bọt khí thợ lặn · khinh khí cầu · không khí phòng học · TN kiểm chứng Boyle · bóng bay heli · máy nén khí xưởng cơ khí.
- VL12 Ch.3 Từ trường (16/12/2026): cáp điện mặt trời trên mái xưởng · TN đo B bằng cân điện tử · máy phát thuỷ điện mini · nồi cơm điện ổ 220 V · trạm biến áp khu dân cư · máy bay qua từ trường Trái Đất · đế sạc không dây · lò vi sóng và wifi.
- VL12 Ch.4 Vật lí hạt nhân (16/12/2026): tổ máy điện hạt nhân Ninh Thuận · C-14 cọc gỗ Bạch Đằng · máy xạ trị Co-60 · radon tầng hầm · nhiệt hạch D–T (ITER) · I-131 lò Đà Lạt · chiếu xạ thanh long xuất khẩu · chụp ảnh phóng xạ mối hàn Ir-192.

## Nhật ký rút kinh nghiệm
- 2026-12-16 · Lô Ch.2: agent giải 24/24 khớp nhưng bắt 2 ý Đ/S mơ hồ/trùng khái niệm ("không khí bên ngoài" không ghi nhiệt độ; ý pV = hằng số kéo theo ý hypebol cùng chùm) → ý so sánh hai khí phải ghi rõ "cùng nhiệt độ X"; mỗi chùm Đ/S không để hai ý suy ra nhau. `ghi-ngan-hang-vl10.mts` có lúc ETIMEDOUT ở lần chạy đầu → chạy lại, không đổi gì.
- 2026-12-16 · Giải độc lập 24/24 khớp nhưng soát hình thức bắt thêm 4 loại lỗi (đáp án dài nhất B6, ý Đ/S lộ đáp số câu cùng chùm B9, mẫu Đ/S lặp, thiếu "làm tròn" B10) → bước 4 luôn có phần (c) sau phần giải; các lỗi máy bắt được nay nằm trong `kiem.py`.
- 2026-12-16 · `$W_đ$`, `$Q_{toả}$` render được nhưng KaTeX strict cảnh báo → bọc `\text{}`.
- 2026-12-16 · Thay chuỗi hàng loạt trong soan.py: lệch thụt đầu dòng làm một cặp trượt trong khi lời giải vẫn đổi → khoá Đ/S lệch lời giải; `kiem.py` đối chiếu tự động.
- 2026-12-16 · `ghi-ngan-hang-vl10.mts` từng bỏ dan/nhom/noiCauTruoc/distractorNotes → đã sửa giữ; vẫn kiểm `ghi.sql` có `"dan"` trước khi chạy.
- 2026-12-16 · Supabase MCP `execute_sql` báo không có quyền → dùng `supabase db query --linked` trong tab terminal.
- 2026-12-16 · Ch.3: kiem-code bắt 2 câu Đ/S có hai ý suy ra nhau (cùng một lập luận), ý chỉ lặp giả thiết (U₀ từ biểu thức u, f từ số vòng/s), nhiễu ABCD là hiện tượng có thật trong thiết bị (toả nhiệt ở máy biến áp), phương án trái giả thiết câu dẫn ("cùng B" mà D đổi B) → khi soạn ý Đ/S tự hỏi "ý này có suy ra từ ý khác/giả thiết không?"; câu hỏi nguyên tắc ghi rõ "nguyên tắc hoạt động dựa trên".
- 2026-12-16 · Hai phiên cùng soạn Ch.3 song song, cùng note + mã chùm, ghi DB cách nhau 20 giây (48 dòng một note) → trước bước 6 `git fetch` + xem `origin/main` có `tinh-huong-cN/` chưa và đếm `where note=...` = 0; trùng thì đổi sang `cNb` thay vì xoá.
- 2026-12-16 · Ch.4: số liệu nguồn công nghiệp phải đúng cỡ thật (Ir-192 chụp mối hàn cỡ TBq → suất liều 1 m cỡ trăm mSv/h, không phải µSv/h); ý Đ/S suy ra từ câu ABCD/TLN cùng chùm (thanh điều khiển ↔ phản ứng có điều khiển; "toả năng lượng" ↔ khối lượng sau nhỏ hơn) → thay bằng ý định lượng. Bước 6 luôn đếm `where note like ...cN%` = 0 và kiểm `origin/main` trước khi ghi.
