# Giải lại câu "HỎI THẦY" (lô ht-NN) — quyết theo nhóm L12, 6/12/2026
Các câu ngân hàng Vật lí 12 dưới đây đã bị agent rà trước để "hỏi thầy" (dựa vào hình chưa ai xem, nghi khoá đáp án sai, tên định luật…). Thầy quyết: agent xem hình + giải lại; ca chắc thì xử lý, chỉ ca còn ngờ thật sự mới đưa thầy.

Worktree: `/Users/MAC/Projects/thachlab/.claude/worktrees/tinh-hinh-viec-dung-thi-nghiem-04ef30`. Đừng Read cả file JSON lô. In gọn từng mẻ 10 câu:
`node scripts/data/phong-cach-bo/_quyet-nhom-l12/in.js ht-NN.json 0 10` (rồi 10 20…). "RÀ" là mối ngờ của agent trước. Câu có [ẢNH url]: tải `curl -s -o /private/tmp/claude-501/s/241000738761/scratchpad/anh/<id>-<n>.png "<url>"` rồi Read ảnh. Để lấy JSON gốc đầy đủ một câu (khi cần viết "moi"): `node -e 'const a=require("./scripts/data/phong-cach-bo/_quyet-nhom-l12/ht-NN.json");console.log(JSON.stringify(a.find(x=>x.id==ID).cu))'`.

Tự giải câu hai lần độc lập, rồi kết luận một trong ba:
- "giu": khoá đúng, câu đủ dữ kiện, hình đọc được và đủ để trả lời → mối ngờ không thành, giữ nguyên.
- "sua": lỗi CHẮC CHẮN sửa được bằng chữ: khoá sai (cả hai lần giải cùng ra đáp án khác khoá, nêu phép tính), Đ/S sai một ý, tên định luật khí trái quy ước (Boyle = đẳng nhiệt, Charles = đẳng áp; đẳng tích không gọi "Charles"/"Sác-lơ"/"Gay-Lussac" — viết "quá trình đẳng tích"), lời giải sai. Trả "moi" chỉ gồm các khoá thay đổi trong {question, options, answer, statements, explanation, distractorNotes}, giữ nguyên HTML/thẻ <img>/SVG của đề, KHÔNG đổi hình, không thêm nhãn "A."/"a)". Trắc nghiệm: answer 0–3; Đ–S: statements đủ 4 ý {text, answer:boolean}. Lời giải ≥80 ký tự, có "Sai vì" cho phương án sai, KaTeX $…$ hợp lệ, mỗi ý một đoạn <p class="text-base leading-relaxed my-2">.
- "hoi_thay": còn ngờ thật (hình mờ/thiếu nhãn khiến không xác định được đáp án, đề thiếu dữ kiện, hai lần giải ra khác nhau, câu nên ẩn vì sai không cứu được hoặc ngoài chương trình) → nêu rõ điều thầy cần quyết và đề nghị (ẩn / sửa thế nào).
Không bịa mô tả hình; không đổi nghĩa câu; không thêm dữ kiện (cần thêm dữ kiện → hoi_thay).

Ghi kết quả dần (sau mỗi mẻ 10 câu) vào `scripts/data/phong-cach-bo/_quyet-nhom-l12/ht-NN.kq.json` — mảng `[{"id":…,"ket_luan":"giu"|"sua"|"hoi_thay","ly_do":"≤250 ký tự, có phép tính nếu đổi khoá","moi":{…chỉ khi sua}}]`, ghi bằng node (đọc mảng cũ nếu có, bỏ id trùng, nối thêm). File kq đã có một phần → làm tiếp câu chưa có. 
**Script ghi phải riêng cho lô**: đặt tên `/private/tmp/claude-501/s/241000738761/scratchpad/ghi-<lô>.js` (vd `ghi-kc-07.js`), KHÔNG dùng tên chung như `ghi.js` — nhiều agent chạy song song đã ghi đè script của nhau (6/12). Trước khi ghi, kiểm mọi id thuộc đúng file lô của mình.
Không sửa file nào khác, không ghi DB, không commit.
Trả về: số giu/sua/hoi_thay và danh sách id sua (một dòng: đổi gì) + id hoi_thay.
