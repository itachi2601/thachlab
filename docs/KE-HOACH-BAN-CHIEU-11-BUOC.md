# Kế hoạch đưa 24 bản chiếu còn lại về trình tự 11 bước (7/12/2026)

Mẫu chuẩn: **L11 Bài 20 Điện thế** (`content/lesson-samples/l11-dien-the/`, đã deploy 7/12). Quy ước đầy đủ ở skill
`.claude/skills/ban-chieu-tren-lop/SKILL.md` bước 3. File này chỉ lo **phần còn lại**: làm bài nào trước, mỗi bài làm gì, đo thế nào.

## 1. Hiện trạng (đo bằng `kiem.mjs` ngày 7/12/2026)

| Chỉ số | Số bài / 24 |
|---|---|
| Đã dùng khung chung `khung.css/js` (có phím G) | 6 (L10) — 18 bài còn CSS/JS chép thẳng trong file |
| Có màn vượt 30 chữ | 24 — tổng **145 màn** vượt, bài nặng nhất: moment lực 11, độ dịch chuyển 10, nguồn điện 9 |
| Có màn **Nhắc bài cũ** (bước 1) | ~3 |
| Có màn **HS tự làm** (bước 9) | ~4 |
| Có màn **Tóm tắt** khớp ô Tập (bước 10) | ~4 |
| Có màn **dự phòng** (clip phụ ẩn sau phím G) | 0 |
| Tràn khung ở 1280×720 / 1920×1080 | 0 (tốt) |
| Chữ trong hình < 0,7 chữ thân | 3 hình (an toàn PTH 1, ĐL3 Newton 2) |

Các bài có sẵn câu hỏi mở + dự đoán, hiện tượng, thí nghiệm, bẫy, bài mẫu, QR kiểm tra 15 phút. Phần thiếu chủ yếu là **bước 1, 9, 10**, **cắt chữ**, và **đưa clip phụ ra khỏi luồng chính**.

## 2. Đợt 0 — công cụ (XONG 7/12/2026)

- `scripts/tren-lop/chuyen-khung.py <slug> [--ghi]`: đã chuyển cả 18 bài. CSS cũ còn 0,3–1 KB quy tắc riêng/bài; `build_tren_lop.py` từng bài chỉ chèn `h = khung(h)`, giữ nguyên phần FIG/TAP/QR. Ảnh 1280×720 trước/sau (đáp án đóng + mở, 2 × 420 màn) **giống hệt**, trừ dòng `.top` của Lực ma sát (phím G cũ "hien-gio" thay bằng G của khung; hành vi "Tiếp mở đáp án trước khi phát clip" giữ bằng `<body data-mo-truoc>`).
- `kiem.mjs`: kiểm `data-buoc` (thiếu bước 2–11, sai thứ tự nhóm mở 0–3 → giảng 4–8 → khép 9–11), phím G, lỗi JS; `--gon` (một dòng), `--tat-ca` (bảng mọi bài). Bài 20 đã gắn `data-buoc` làm mẫu: "đủ".
- 3 hình chữ nhỏ đã sửa bằng nới cột hình (an toàn PTH m6s 0,53 → 0,72; ĐL3 Newton m2a 0,69 → 0,72, m5e 0,44 → 0,70, chữ hình 14 → 17).
- **Lộ thêm** (có từ trước, không do đợt 0): tràn khung khi mở từng bước clip/đáp án — Lực cản–lực nâng m3a–c (+29…71 px), Lực ma sát m3d, m5a–c (+14…105 px). Sửa trong đợt 3. ĐL3 Newton m2a: nhãn "lên thành"/"lên người" sát thanh thành bể (hình gốc, chỉ phóng to) — vẽ lại nhãn trong đợt 4.

Bảng tiến độ bất kỳ lúc nào: `node scripts/tren-lop/kiem.mjs --tat-ca`.

## 3. Mỗi bài làm gì (khoảng 40–60 phút, ≤ 80k token)

1. Sắp lại màn theo 11 bước, gắn `data-buoc` (khung đã có ở mọi bài).
2. **Cắt chữ** về ≤ 30 chữ/màn chính. Câu giảng, lời dẫn → `ghi-chu.html`. Số thứ tự, thời lượng → `.top` (ẩn, hiện khi bấm G).
3. **Thêm 3 màn**, nội dung lấy từ chỗ đã có, không bịa:
   - Nhắc bài cũ: 1 câu hỏi hoặc 1 công thức của bài trước.
   - HS tự làm: đúng một bài **đã in trong Tập** (ruột tập), cùng dạng với bài mẫu, đổi số. Không thêm ô mới vì Tập đã in.
   - Tóm tắt: khớp ô tóm tắt của Tập.
4. Clip/PhET thứ hai trở đi → màn `du-phong`.
5. `kiem.mjs`: không tràn, ≤ 30 chữ, đủ 11 bước, hình ≥ 0,7.
6. Agent `kiem-code` soát độc lập **số liệu bài tự làm + hình**. Ở Bài 20, chính agent soát bắt được lỗi hình chim bị nén.
7. Viết lại `tren-lop-ghi-chu.html` theo bảng 11 bước.
8. Commit từng bài (`git commit -- content/lesson-samples/<slug> public/dev/tren-lop/<slug>*`).

## 4. Thứ tự làm — theo lịch dạy, bài sắp dạy làm trước

| Đợt | Bài | Lý do |
|---|---|---|
| 1 | L11: tụ điện, cường độ dòng điện, điện trở–Ohm, nguồn điện, năng lượng–công suất điện, TH đo sđđ pin (6) | Nối tiếp Bài 20 vừa dạy |
| 2 | L12 Ch.4: hạt nhân, năng lượng liên kết, phóng xạ, phân hạch–nhiệt hạch, an toàn phóng xạ (5) | Chương đang dạy học kì này |
| 3 | L10 Ch.3 động lực học chưa có khung: giải bài toán ĐLH, lực cản–lực nâng, ma sát, moment lực, năng lượng–công, TH tổng hợp lực (6) | Bài moment lực vượt nhiều nhất |
| 4 | L10 đã có khung: cắt chữ + thêm bước 1/9/10 (6 bài) + L11 Coulomb (1) | Bài nhẹ nhất vì khung đã sẵn |

Thầy dạy theo thứ tự khác thì đổi đợt. Thứ tự **trong** mỗi đợt theo lịch tuần (`/lich-tuan`).

**Chia phiên:** đợt 0 xong và vào main thì 4 đợt độc lập, chạy được song song (mỗi đợt một phiên, worktree riêng). Các bài không đụng file chung, trừ `scripts/tren-lop/*`. Đợt 0 là nơi duy nhất sửa các file đó. Mỗi phiên làm 2–3 bài rồi `/clear`.

## 5. Deploy và đo

- Deploy cuối mỗi đợt (worktree sạch, `scripts/deploy.sh`). Link `/dev/tren-lop/<slug>.html` giữ nguyên.
- Đo sau mỗi tiết đã dạy bằng bản mới:
  - Tỉ lệ HS làm đúng bước 3 của màn **HS tự làm** (thầy ghi bằng phím N → `/xem-ghi-chu-lop`).
  - Điểm TB kiểm tra 15 phút QR, so với lớp dạy bản cũ cùng bài.
  - Số lần thầy phải mở màn dự phòng.
- Sau 4–6 tiết: chỉnh trần 30 chữ hoặc thứ tự bước nếu số liệu cho thấy cần. Ghi vào nhật ký của skill.

## 6. Việc không làm trong kế hoạch này

- Không sửa lý thuyết web, ruột tập đã in, đề kiểm tra QR.
- Không làm bản chiếu cho bài chưa có `tren-lop.src.html` (đó là việc của skill khi soạn bài mới).
