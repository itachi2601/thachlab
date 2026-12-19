# Khối trình bày vùng đọc (thầy duyệt 26/10/2026 — lấy từ cách Apple trình bày, CSS sẵn trong `app/globals.css`)

Chỉ HTML + CSS, không JS, lọt qua DOMPurify. Bài cũ chưa có thì vẫn hiển thị bình thường.
1. **Câu chốt đầu mục** (N5, G3): ngay sau `<h3>` thêm `<p class="tl-claim">Đang chuyển thể thì nhiệt độ đứng yên.</p>` — một câu
   kết luận ≤ 12 chữ, lấy từ từ khoá 🔑 của mục. Có câu chốt thì `<h3>` tự thu thành nhãn nhỏ in hoa.
2. **Mỗi đoạn một chỗ in đậm** (N7): kiểm bằng `npx tsx scripts/kiem-dam-moi-doan.mts <file>` (thoát mã 1 khi vi phạm). Nhãn đầu
   dòng `<strong>Rời:</strong>`, dòng 🔑, ô quiz không tính.
3. **Ô "Số cần nhớ"** (L1, truy xuất): `<div class="tl-nums"><details class="tl-num"><summary>Nước đá tan</summary><p>0 °C</p></details>…</div>`
   — số bị che, học sinh nhớ rồi bấm. 2–4 ô, chỉ hằng số/ngưỡng thật sự phải thuộc.
4. **Bảng đặt cạnh nhau cho bẫy**: `<table class="tl-table tl-cmp">`, hàng = tiêu chí (`<th>` đầu hàng), ô khác nhau `<td class="tl-diff">`.
   ≤ 3 cột để vừa 375px.
5. **Nhịp mục**: tự động (CSS) — giữa hai mốc `<h3>` cách ~56px. Không chèn `<br>`/đoạn rỗng để tạo khoảng.
6. **Thuật ngữ mở tại chỗ** (N8): `<span class="tl-term"><input type="checkbox" id="tl<lớp>b<bài>-t1"><label for="…">ngưng tụ</label><span class="tl-def">định nghĩa 1 câu</span></span>`.
   Chú thích số mũ CHỈ cho nguồn/điều kiện đo: `<sup class="tl-fn"><a href="#tl-fn-1">1</a></sup>` + cuối bài `<ol class="tl-fns"><li id="tl-fn-1">…</li></ol>`.
   **Nguồn ảnh (OpenStax, Commons…)**: `</figure>` LIỀN `<ol class="tl-fns">` (code dựa vào đó: ≥1280 đưa nguồn ra cột lề ngang đầu hình,
   màn hẹp và hình trong `.tl-box`/`.tl-trap` thì nằm dưới hình). Số mũ dẫn tới nguồn ảnh
   chỉ gắn khi có `<p>` cấp đầu đứng SÁT hình (không chen danh sách/hộp/công thức); không gắn ở dòng 🔑, đoạn xa, hay ngoài `<details>`
   chứa hình — không có chỗ sát thì bỏ số mũ (`_margin_fig.py` đã làm vậy). Ảnh là một ô của hình sách → ghi số kèm ô (14.11a).
7. **Cột lề phải ≥ 1280px** (tự động, `features/lessons/margin-notes.ts`): thuật ngữ, chú thích số nằm trong một `<p>` ở cấp đầu
   (không trong `.tl-box`/quiz/bảng) và `.tl-nums` đặt NGAY sau đoạn nó thuộc về thì lên lề, ngang đoạn đó. Trong hộp thì giữ
   như mục 6. Mỗi đoạn tối đa ~2 ghi chú + 1 ô số, định nghĩa ≤ 1 câu, để cột lề (140–240px) không dài hơn đoạn.

