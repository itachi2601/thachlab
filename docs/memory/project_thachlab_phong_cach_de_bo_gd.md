---
name: project-thachlab-phong-cach-de-bo-gd
description: Phong cách ra đề TN THPT 2025/2026 của Bộ (cấu trúc, kiểu nhiễu, giới hạn chương trình) dùng để soạn lại quiz lý thuyết cuối bài; Chương 3 lớp 12 đang soạn lại bằng batch API
metadata:
  type: project
---

Thầy gửi 2 đề Bộ (2025, 2026 mã 0211) ngày 21/10/2026 để làm chuẩn: quiz lý thuyết cuối bài **không được hỏi ngoài chương trình** (ví dụ cũ: "cực từ Trái Đất lệch trục quay bao nhiêu độ" trong bài 9 L12).

**Why:** câu ngoài chương trình không bao giờ ra thi, làm HS học lan man và mất niềm tin vào bộ câu; nghiên cứu nội dung đề Bộ đã đúc ở `.claude/skills/soan-quiz-ly-thuyet/references/phong-cach-de-bo-gd.md` (cấu trúc 18 TN / 4 Đ–S / 6 TLN, nhiễu là hiểu lầm kinh điển, 6 quy tắc loại câu ngoài chương trình). File này được nối vào prompt sinh VÀ kiểm chéo của `scripts/batch-quiz-ly-thuyet.mts`.

**How to apply:** mọi lần soạn/sửa quiz lý thuyết, đề tự soạn, câu ngân hàng cho L12 thì đọc file phong cách trước. Chương 3 L12 = chapter 4 trong DB, lesson 10, 11, 12, 13, 14, 125, 126, 127 (bài 9–16).

**Tiến độ 21/10:** đã gửi batch sinh `msgbatch_017iJ7GXDhXTyWSkeSLY7cwr` (Sonnet), chuỗi lệnh nhận → kiểm chéo (Opus) → ghi `scripts/data/theory-quiz/<id>.json` chạy ở tab terminal; bản cũ còn trong git. Chưa đăng DB: cần `publish-theory-quiz.mts --replace` + deploy sau khi thầy xem lại (T6). Các chương 1, 2, 4 L12 chưa soạn lại theo chuẩn mới.

Liên quan: [[project_thachlab_cai_tien_chuong1_l12]], [[project_thachlab_giai_lai_ngan_hang]].

**21/10 chốt thêm:** quiz lý thuyết cuối bài KHÔNG có câu trả lời ngắn; cơ cấu mới 14 TN + 6 Đ–S = 20 câu (tập trung lý thuyết, công thức, bẫy). Đã sửa prompt, FORMAT trong batch, cảnh báo cơ cấu ở `lib.ts`. Chạy lại batch Ch.3 L12 theo cơ cấu mới. Lần chạy đầu (10/4/6) bị bỏ.

**21/10 ĐÃ ĐĂNG + DEPLOY Ch.3 L12:** 8 đề mới exam 1055–1062 (lesson 10,11,12,13,14,125,126,127; 19–20 câu, 14 TN + 5–6 Đ–S, có `distractorNotes`, Opus soạn + Opus kiểm + kiem-code soát độc lập). Hiện ghi chú "Vì sao B sai" ở `QuestionCard` khi xem kết quả. Đề cũ 759–762, 768–770, 937 CÒN published (câu cũ ngoài chương trình vẫn nằm trong `question_bank`) — chưa ẩn/dọn, chờ thầy quyết. Chưa soạn lại Ch.1, 2, 4 L12. Bước mới `--buoc ghichu` trong `batch-quiz-ly-thuyet.mts` thêm ghi chú vào bộ có sẵn.

**3/12/2026 — skill rà NGÂN HÀNG theo phong cách đề Bộ:** `.claude/skills/cap-nhat-ngan-hang-phong-cach-bo/` (tiêu chí B1–B12; `scripts/xuat-phong-cach-bo.mts` xuất lô theo chủ đề, agent ghi `kq-NN.json`, `scripts/ap-dung-phong-cach-bo.mts` dry-run → `--apply` nhóm chắc qua RPC `bank_apply_question_fix`, nhóm viết lại/ẩn thầy duyệt bằng `lap-duyet-html.mts`). Mới thử xuất + dry-run, CHƯA có đợt ghi thật; L12 có 10.912 câu chưa lưu trữ, làm từng chủ đề, ghi sau 22h.

**3/12/2026 23h45 — đợt đầu `l12-c5-cd73` (An toàn phóng xạ, 47 câu):** đã ghi 15 câu sửa hình thức (sao lưu `scripts/logs/phong-cach-bo-l12-c5-cd73-2026-12-03T16-4*.backup.json`, 1 câu trigger chép lại #1573948 đã lưu trữ). **Chờ thầy duyệt 22 câu** ở `scripts/data/phong-cach-bo/l12-c5-cd73/duyet/duyet.html` (7 viết lại, 4 sửa máy chưa cho qua, 10 đề nghị ẩn, 1 hỏi thầy #672694 biển laser) → thầy lưu `phan-hoi.json` → `ap-dung-phong-cach-bo.mts l12-c5-cd73 --duyet` rồi `--apply --duyet`, "Bỏ" chạy `ap-dung-duyet.mts`. Góp ý treo: #672138 MRI cũng là vật lí hạt nhân (đề cũ lẫn mới).

**4/12/2026 11h30 — chốt đợt `l12-c5-cd73`:** thầy chọn *quyết theo nhóm* (không duyệt từng câu). Đã ghi thêm 10 bản viết lại/sửa sau khi kiem-code soát (tổng 25 câu sửa), ẩn 11 câu (6 trùng, 4 ngoài YCCĐ/sai khoa học, #672694 biển laser); 7 câu trigger chép lại đã lưu trữ. **Còn treo:** #670742 (kiem-code chê: phương án C "nhiệt độ rất cao" gây tranh cãi, thiếu "Sai vì"/distractorNotes — đề nghị đổi C thành "dễ gây nổ hạt nhân như bom nguyên tử"); đề xuất migration RPC ghi lời giải vào cả bản sao đề khi hash không đổi (hiện trigger trả lời giải cũ mỗi khi đề bị chạm). Chủ đề kế tiếp chưa chọn (Ch.4 Hạt nhân: 70 có 34 câu, 69 có 52 câu, 71 có 54 câu).

**5/12/2026 — chương L12 Ch.3 Từ trường (`l12-c4-*`, 20 đợt, 2.952 câu):** rà xong cả 20 đợt, nhóm chắc qua kiem-code; mỗi đợt có `scripts/data/phong-cach-bo/l12-c4-<cd>/duyet/duyet.html` chờ thầy. Đã ghi DB: cd68 (12 câu, 4/12). Các đợt còn lại ghi sau 22h bằng vòng lặp có chặn giờ (≤300 câu/lượt, nghỉ 130 s). Ca nghi sai khoá đáp án chờ thầy: 670472, 627470, 669990, 579725, 456634, 457411, 457206, 673665, 633679, 1480305/06.

**5/12/2026 — chương L12 Ch.2 Khí lí tưởng (`l12-c3-*`, 15 đợt, 2.453 câu):** rà xong cả 15 đợt, nhóm chắc qua kiem-code, mỗi đợt có `duyet/duyet.html`. Đã ghi DB: cd64 (4/12). Còn lại ghi sau 22h. Cần thầy chốt: cách gọi tên định luật (SGK 2018 Charles = đẳng áp; SGK cũ Sác-lơ = đẳng tích) — câu đổi tên đều để hỏi thầy. Ca nghi khoá sai: 571975, 658085, 614500, 666580, 673504, 8183, 8203, 8204, 670722, 670470, 1475502, 673765, 571992, 455953, 1479961, 1481161, 590957, 1478787, 8122. Nhiều ảnh lời giải mang watermark thukhoadaihoc.vn (để hỏi thầy).

**5/12/2026 — chương L12 Ch.1 Vật lí nhiệt (`l12-c2-*`, 17 đợt, 3.120 câu):** rà xong cả 17 đợt, nhóm chắc qua kiem-code lần 2, mỗi đợt có `scripts/data/phong-cach-bo/l12-c2-<cd>/duyet/duyet.html`. Đã ghi DB: cd59 (27 câu, 4/12). 16 đợt còn lại (874 câu chắc) ghi từ 22h 5/12 bằng vòng tab terminal `vong-ghi.sh` (1 đợt/lượt ≤94 câu, nghỉ 150 s). Ca nghi khoá sai chờ thầy: 1482288, 672862, 672659, 313024, 1549943, 614470, 571219, 575017, 1480169, 1481225/26, 642754, 465668, 597204, 455952, 418663, 324751, 387244, 1475995 (lời giải "d) sai" trái khoá Đúng), 656439 (2,42 hay 242 ml).

**5/12/2026 — chống đề chép đè lời giải:** migration `20261205090000_bank_apply_explanation_fix` ĐÃ CHẠY 22:16. Script `ap-dung-phong-cach-bo.mts` ghi câu chỉ-đổi-lời-giải qua RPC mới (ngân hàng + bản sao đề). Đợt `l12-c5-cd73` đã đồng bộ (6 bản sao đề, dry-run 0 câu). Các đợt khác đã `--apply` TRƯỚC 5/12 (cd59, cd64, cd68…) cần chạy một lần `npx tsx scripts/ap-dung-phong-cach-bo.mts <đợt> --dong-bo-de` rồi dry-run. Còn treo: #670742 (chờ thầy), chủ đề kế của chương 5: 70 → 69 → 71.

**5/12/2026 22h40 — chương L12 Ch.5 (`l12-c5-*`):** cả 16 chủ đề còn lại do phiên ở worktree `physics-9-circuit-exam-df8cde` rà và đang ghi từ 22h (cd70/71/72 đã ghi nhóm chắc bằng script CŨ → 9/17 câu cd70 chỉ ghi ngân hàng). Phiên này đã chạy `--dong-bo-de` cho cd70 (15 bản sao đề) + ghi lại 1 câu bị đè, dry-run 0 câu. cd71, cd72 và các đợt c5 khác ghi bằng script cũ còn cần `--dong-bo-de`. Trước khi rà một chủ đề: `ls scripts/data/phong-cach-bo/` xem đợt đã có chưa — `xuat-phong-cach-bo.mts` ghi đè `lo-*.json` của đợt cùng tên.

**5/12/2026 23h56 — ĐÃ GHI DB cả 15 đợt `l12-c3-*`:** 850 câu nhóm chắc (cd64 13 · cd61 30 · cd211 30 · cd205 39 · cd63 36 · cd62 57 · cd204 72 · cd212 62 · cd210 79 · cd207 96 · cd208 86 · cd206 103 · cd206-p2 11 · cd209 130 · cd209-p2 6), sao lưu `scripts/logs/phong-cach-bo-l12-c3-*`; 30 câu trigger chép lại đã lưu trữ. Lượt 2 phải ghi lại ~190 câu chỉ-đổi-lời-giải bị trigger trả bản cũ; dry-run cuối còn ≤5 câu (trùng/not_in_bank). so-dap-an: 23 lệch toàn hệ, 0 câu thuộc đợt này. Còn chờ thầy: ~1.000 câu ở 15 file `duyet.html`, chốt tên định luật, các ca nghi khoá sai, ảnh watermark.

**6/12/2026 23h40 — Ch.3 L12 ghi bù xong:** sau `bank_apply_explanation_fix`: ghi bù 197 câu (192 chỉ lời giải + 5 đổi hash, gồm 2 câu lỗi fetch cd66; 2 lượt), `--dong-bo-de` sửa 113 bản sao đề; dry-run 20 đợt còn 10 câu RPC từ chối (duplicate: 5333→2166, 443290→5329, 692→675, 1475873→1556899; not_in_bank: 487, 551, 581, 1478673, 594, 595) → thầy quyết. so-dap-an: 23 lệch toàn ngân hàng, Ch.3 chỉ #2063 (đề 21 câu 17 khoá D sai, ngân hàng B đúng, có từ trước).
