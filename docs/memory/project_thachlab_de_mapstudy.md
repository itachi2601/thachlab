---
name: project_thachlab_de_mapstudy
description: "9/12/2026 tải 310 file đề Vật lí 10–12 từ kho tài liệu MapStudy về ~/Documents/THPT/LopXX/00_Dung_chung/Ngan_hang_de/ (tiền tố \"MapStudy - \"); 33 đề nháp 1512–1544 (Ẩn); 11/12 đã sửa 70 câu chắc; chờ thầy duyệt nhóm B/D + Cho biết lô 1505–1511 (DUYET-NHOM-B-D-2026-12-11.html)"
metadata:
  node_type: memory
  type: project
  originSessionId: ae05719b-2d55-4397-a26c-097ed70837dc
  modified: 2026-12-09T13:27:38.077Z
---

9/12/2026 tải 310 file đề Vật lí 10–12 từ https://mapstudy.edu.vn/tai-lieu/kho-tai-lieu (8 kho Vật lí + đề HK1 lọc tag `ly`; bỏ Toán/Hoá, bỏ "Tổng hợp công thức").
- Nơi lưu: `~/Documents/THPT/Lop10|11|12/00_Dung_chung/Ngan_hang_de/MapStudy - *.pdf` (L10: 3, L11: 11, L12: 296 gồm 1 .docx), kèm `MapStudy - danh muc 2026-12-09.csv` (tên gốc, kho, link trang).
- Cách lấy danh sách: trang kho SSR, phân trang bằng `?trang=N`; link PDF nằm sẵn trong payload RSC (`documents.documents[].document.typeData.file`, ở DigitalOcean Spaces).
- PDF đều có lớp chữ (0 bản scan). 95 file "Giải/Đáp án/Lời giải" = đề + lời giải MapStudy, mỗi câu kết thúc "Chọn X." → rút được bảng đáp án; lời giải KHÔNG đưa vào ngân hàng (quy tắc bản quyền: lời giải tự soạn).
- 12 file do MapStudy tự soạn ("Bộ 15 Đề Trúng Tủ", "Đề kiểm tra định kì … - Mapstudy") → không nạp ngân hàng.
- Đối chiếu tên với 1.261 đề vat-ly trên thachlab: so tên không tin được (chỉ khớp tên tỉnh); phải dò trùng theo nội dung câu khi nạp.

**Why:** thầy muốn bổ sung ngân hàng đề trường/Sở; chỉ đề của Sở/trường được đăng (ghi nguồn).
**How to apply:** nạp bằng đường `up-de-kiem-tra`/`dang-de-hang-loat` (PDF → câu + đáp án từ "Chọn X."), dò trùng nội dung, để Ẩn chờ duyệt. Liên quan [[project_thachlab_de_thi_thu_truong_so]]; trùng phần lớn đề thi thử TN 2026 với lô dethi2026.mapstudy.vn [[project_thachlab_mapstudy_thi_thu_2026]] (93 đề, 7 đề nháp 1505–1511) — dò trùng nội dung bằng `ilike` trên `question_bank_plain_text` như lô đó.

**9/12 tối — đã đăng nháp 33 đề (exam 1512–1544, Ẩn, lesson 132 / mục 277):**
- Dò trùng theo nội dung (đoạn 6 chữ/câu, `question_bank_plain_text ilike`): 201 đề → 98 đã có, 103 mới; 37 đề mới có file lời giải → đăng 33 (bỏ L12003 sai file lời giải, L12096 trùng L12082; script tự bỏ L12058≈đề 448, L12080≈đề 161). 64 đề mới không có đáp án → chưa đăng.
- Thư mục làm việc `~/Documents/THPT/số hoá THPT/chưa đăng/MapStudy-kho-VL-2026-12-09/work/` (mỗi đề một thư mục; `dang.tsv` tên đề; `ma-de.txt` mã → exam id; `HUONG-DAN-CHEP.md` cho agent chep-de; `CAN-THAY-SOAT.md` ~15 câu lời giải MapStudy nghi sai, 2 câu đã sửa).
- L001–L018 là đề KS đầu năm 2026–2027 (nhiệt học/khí) nhưng đang gắn mục 277 "thi thử 2026" → thầy quyết chuyển mục.
- Bài học: đoạn dẫn chung "Nội dung câu x và y:" phải ghép vào từng câu (script `gop_dan.py` ở scratchpad đã mất; logic: dòng riêng trước câu đầu, chép vào đầu mỗi câu trong khoảng). Lời giải MapStudy sai ~1 câu/2 đề → luôn để agent tự tính lại.

**11/12 — soát 33 đề bằng 7 agent kiem-code** (đối chiếu ảnh gốc + tự giải): 15 đề đạt; 13 lỗi chắc ở 10 đề; ~10 điểm thầy quyết. Tổng hợp: `work/TONG-HOP-KIEM-2026-12-11.md`, chi tiết `<mã>/kiem-agent.md`, nội dung DB đã xuất `<mã>/db.json` + `db-img/`.
- Lời giải MapStudy sai đáp án 9 câu/33 đề (có câu tự mâu thuẫn) → bước tự giải lại là bắt buộc.
- `docxTextToBundle` bỏ dòng "Cho biết: …" đầu đề (exams không có ô mô tả) → khi chép phải chèn hằng số vào từng câu cần; lô 1505–1511 (đã Hiện) có thể cùng lỗi.
- Câu ở 1505–1544 đã sync vào question_bank (1.112 dòng) → sửa phải ghi cả exams.questions lẫn question_bank.

**11/12 chiều — đã sửa 70 câu / 21 đề** bằng `scripts/sua-de-mapstudy-1512-1544.mts` (dữ liệu + 4 ảnh webp ở `scripts/data/sua-de-mapstudy-1512-1544/`; sao lưu `scripts/logs/sua-de-mapstudy-1512-1544-2026-12-11T05-34-09-571Z.backup.json`, hoàn tác `--rollback <file>`): 10 đáp án sai (nhóm A), đoạn dẫn + 2 hình 1513 c23–28, mô tả đồ thị 1521 c25–26, cắt lại 2 hình 1536, `%`→`\%` trong $…$ (22 câu), "(Cho biết …)" vào 34 câu cần (12 đề, agent chọn). Ghi qua RPC `bank_apply_question_fix` → 70/70 fixed cả đề lẫn ngân hàng, kiểm lại 0 lệch, ngân hàng 587 dòng trước = sau, trigger không sinh lại dòng nào. RPC chậm (~4 s/câu, quét mọi đề).
- Chờ thầy: trang `work/DUYET-NHOM-B-D-2026-12-11.html` (17 điểm nhóm B, 7 điểm D, lô 1505/1508/1509/1510/1511 đang Hiện mất dòng Cho biết — chưa sửa). 1534 dòng gốc in k = 1,38.10^-21 (sai) nên câu 24 chưa chèn k.
- 11/12 thầy "Chèn luôn": đã chèn "(Cho biết …)" 14 câu ở 5 đề đang Hiện 1505/1508/1509/1510/1511 (0 lượt làm lúc ghi; vẫn Hiện) — `--data cho-biet-1505-1511.json`, 14/14 fixed, 0 lệch, ngân hàng 136 = 136. Treo: 1508 câu 26 đáp án 2,14 nhưng tính ra 2,07; 1508 câu 25 thiếu M = 44, 58 g/mol; 1509 câu 19 đơn vị L "J/K" → J/kg.
- 11/12 tối: thầy duyệt "sửa hết theo gợi ý" trang DUYET-NHOM-B-D → ghi 23 câu/15 đề (data `goi-y-b-d.json`, `hinh-1512-1536.json`, `don-vi-1509-c19.json`, `mol-1508-c25.json`), 0 lệch, 0 lượt làm. Đề 1508 (đang Hiện) bị rơi 2 đoạn dẫn chung câu 23–24, 25–26 → đã chèn; đáp án c26 2,14→2,07 (MapStudy dùng 298 K). Quét 59 đề MapStudy: chỉ 1508 thiếu đoạn dẫn. Đổi tiêu đề 1520 Bắc Ninh → Bắc Giang. Giữ nguyên: 1512 c19a, 1514 c23/c27, 1538 c19; 1532 c10 chờ đáp án chính thức.
- 13/12: thầy duyệt, đã bật Hiện cả 33 đề 1512–1544 (bat-hien-de.mts). Còn treo: 1532 c10 chờ đáp án chính thức.
