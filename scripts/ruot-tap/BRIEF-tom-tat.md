# Brief: soạn ruột tập bố cục TÓM TẮT cho MỘT bài (thầy giao 18/12/2026)
Worktree: /Users/MAC/Projects/thachlab/.claude/worktrees/keen-euclid-599bf7 (chạy mọi lệnh ở đây; 15 agent khác cùng làm các bài khác trong worktree này).

## Đọc trước (đúng các phần này, không đọc cả skill)
1. `.claude/skills/sach-in-tu-web/SKILL.md` mục "Bố cục tóm tắt + chữ to — quy tắc thầy chốt 17–18/12/2026" (dòng ~148–180) + các mục nhật ký 2026-12-17/18.
2. MẪU: `scripts/ruot-tap/bai14-tomtat.mjs` (bài 17 VL12 — thầy đã duyệt hướng này). Bắt chước sát: cấu trúc 9 trang gốc, giọng văn, mật độ, cách dùng khối.
3. `scripts/ruot-tap/tom-tat.mjs` (bộ dựng khối `T`: vd, tl, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, box, lines, wl) và đầu file khung `scripts/ruot-tap/khung.mjs` hàm `khoiTao`/`dung` (K.head, K.foot, K.tag, K.btvn, K.m, K.hinh).
4. Nguồn nội dung của bài: `content/lesson-samples/<thư mục>/theory.src.html` (bản ĐÃ khớp SGK KNTT 17/12 — lấy số bài, tên mục, số liệu, câu tl-quiz, Trả bài, bẫy, PhET từ đây; ruột tập cũ còn số cũ) + `scripts/data/bai-tap-mau/<lid>.json` (các dạng bài tập mẫu) + file ruột tập cũ `scripts/ruot-tap/<file>.mjs` và module hình của nó (dùng lại hình SVG đã vẽ).

## Làm
- Tạo `scripts/ruot-tap/tt-<file>.mjs`: `export const tomTat = (K, T) => \`…9 <section class="page">…\``; `export const traTT = '…'` (chuỗi "Xem lại ở Tập" theo nhãn K.tag thật trong bản tóm tắt, vd 'động năng 1·1 · thế năng 2·1 · bẫy 3·1 · dạng 1–2 → 7·1 · …').
  9 trang gốc như mẫu: 1–3 lý thuyết VIẾT ĐỦ dạng tóm tắt (Mục tiêu, Dự đoán trước khi học, từng mục + `ktn([...])` Kiểm tra nhanh ngay sau mục tương ứng, Lỗi thường gặp `.bay`) · 4 Ghi chú sau buổi học (Cornell `T.cot`, 5–6 câu Trả bài) · 5 trang trống `.page.trong` kẻ dòng · 6 `K.btvn()` + Thử thách phân tầng ★/★★/★★★ + PhET `T.phet` (URL lấy từ theory.src.html, bản `_all.html?locale=vi`; không có PhET thì QR trỏ video thí nghiệm của bài) · 7–9 Bài tập mẫu: MỖI dạng một Ví dụ (`T.vd`, đề theo cấu trúc đề TN THPT của Bộ: Phần I A–D / Phần II a)–d) Đúng-Sai / Phần III trả lời ngắn ≤4 kí tự, có câu làm tròn) để giáo viên giải, rồi một bài Tự làm cùng dạng (`T.tl`); cuối có Bài tổng hợp Phần II gộp các dạng; dòng `<div class="dap">` đáp án phần tự làm. Ví dụ không in đáp án.
  Đầu bài là `K.head('BÀI <số SGK> · <TÊN>', K.sub)` — số bài theo theory.src.html; nếu khác `bai` trong khoiTao của file cũ thì báo lại (không sửa khung).
- Sửa file cũ `scripts/ruot-tap/<file>.mjs` tối thiểu: import `{ tomTat, traTT }` từ `./tt-<file>.mjs`, import `TOM_TAT` từ `./khung.mjs`, rồi trong `K.dung({...})` thêm `tomTat,` và đổi `tra:` thành `tra: TOM_TAT ? traTT : '<chuỗi cũ>'`. Không bật env thì bản cũ phải dựng y nguyên.
- Hình mới (nếu cần) thêm vào module hình riêng của bài (`hinh-l10-bai<N>.mjs` / với L12 Ch.4 tạo `hinh-tt-<file>.mjs` riêng — KHÔNG sửa `hinh-ch4.mjs`, file chung).
- Đáp số mọi câu tự làm/tổng hợp/ thử thách tính bằng Python; đề đúng MỘT đáp án; in sẵn hằng số trước khi hỏi; Mục tiêu/hình cạnh Dự đoán không lộ đáp án.
- Giọng trung tính như sách in (không "em/bạn/thầy" trong lời văn nội dung, không "Giải cùng thầy", "Theo em"); chính tả theo tập. Chỉ đóng khung công thức/kết luận/bẫy/bảng.
- Số dòng viết (8 mm) đặt theo bài làm mẫu: ~52 kí tự/dòng toàn khổ, ~35 kí tự cột Cornell/cạnh hình, mỗi bước tính một dòng.

## Dựng & kiểm
`RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/<file>.mjs` → `scripts/ruot-tap/out/ruot-tap-vl<lớp>-bai<bai>-tomtat.pdf` (+ `.pdf.html`).
- katexErr=0 mọi trang; không trang nào dư âm; mọi trang dư ≤ 15 mm (trừ trang cuối bài có QR). Trang dư nhiều: `RUOT_TAP_DO=1` xem khối nào chặn; sửa nội dung/số dòng, không sửa khung.
- `pdffonts <pdf>` không còn Helvetica/Lucida/Times/Symbols.
- Xem ảnh: `pdftoppm -r 50 -png <pdf> /private/tmp/<file>-p` rồi Read từng ảnh trang 1–(cuối) một lượt; soát chữ tràn, hình vỡ, trang (tiếp) mồ côi.
- QR PhET/video: giải mã lại từ ảnh in (`pdftoppm -r 200`, rồi `node` + jsqr trong `/Users/MAC/Projects/thachlab/book/node_modules` hoặc `npx tsx scripts/ruot-tap/giai-ma-qr.mts <png>`).
- Tự đóng vai HS trung bình lớp đó đọc `.pdf.html` (text) điền thử: chỗ nào thiếu dòng, ô hẹp, đề mơ hồ, thiếu dữ kiện → sửa.
- Bản cũ không bật env vẫn chạy: `node scripts/ruot-tap/<file>.mjs /private/tmp/<file>-cu.pdf` không lỗi.

## Không được
Không sửa `khung.mjs`, `tom-tat.mjs`, `bai14*.mjs`, `hinh-ch4.mjs`, `hinh.mjs`, script dựng quyển, skill, STATE, file bài khác. Cần đổi khung → ghi vào báo cáo.
Không push, không ghi DB.

## Xong
Commit theo đường dẫn (chỉ file của bài mình; gặp `index.lock` thì chờ 5 giây thử lại):
`git commit -m "Ruột tập tóm tắt <lớp> bài <N>: … (C1, C3, E1)" -- scripts/ruot-tap/tt-<file>.mjs scripts/ruot-tap/<file>.mjs [file hình]` (file mới phải `git add` theo đường dẫn trước).
Báo về ≤10 dòng: số trang, dư min–max, điểm cần thầy quyết (số liệu web lệch SGK, dạng bỏ/gộp…), commit hash.
