# Đề xuất làm gọn bài lý thuyết và bản chiếu — rà toàn bộ 1/12/2026

Phạm vi: 153 bài `content/lesson-samples/*/theory.html` (100 bài Vật lí L9–L12, còn lại CNC/CNCTM/GCPT/AVCN),
25 bản chiếu `tren-lop.src.html` + ghi chú dạy, chế độ trình chiếu trong app (`components/lessons/LessonPresenter.tsx`).
Đo bằng `lint_do_dai.py` (skill soạn bài) và ba script dò trùng tạm (đếm khối lặp, công thức lặp, câu trùng giữa các mục).
Bài đọc kỹ làm mẫu: **L10 Bài 18 Lực ma sát** (bài trung bình, đã qua lớp ảo).

---

## 1. Số đo

### 1.1 Độ dài — hạn mức đang biến thành chỉ tiêu

| Chỉ số (153 bài) | Giá trị |
|---|---|
| Từ hiện ngay, trung vị | **2.420** (~17 phút đọc) |
| Vượt ⚠ 2.000 | **119 / 153** |
| Vượt ✗ 2.500 (lỗi cứng) | **44 / 153** |
| Tổng chữ cả phần ẩn (details, phản hồi quiz), trung vị bài Vật lí | **4.206** |
| "Học kỹ" tác giả tự ghi ở hộp mục tiêu (85 bài) | trung vị **36 phút**, 24–51 phút |

Phân bố dồn cục ở **2.400–2.520 từ**: bài được viết *cho tới sát trần* rồi cắt vừa đủ để qua lint, chứ không
phải viết đủ ý rồi dừng. Hạn mức 2.500 rút từ 5 bài ngày 2/10 nay thành con số mục tiêu.

### 1.2 Trùng lặp trong một bài — mỗi ý nói 4–7 lần

Mỗi mục con (h4) đang theo một khuôn cố định, và khuôn đó tự sinh lặp:

```
dòng tóm tắt in nghiêng  →  dòng 🔑 từ khoá  →  gạch đầu dòng nội dung  →  hộp công thức + bảng ký hiệu
→  "Chốt mục · 🎯 Cần nắm" (câu hỏi + đáp án)  →  "✍️ Tập ô x·y · đối chiếu" (nói lại lần nữa)
```

rồi cuối bài **mục Bẫy** chép lại bảng của mục Kiến thức, **bảng 🧠** tóm tắt lần nữa, **Trả bài** hỏi lại.

Ví dụ thật, bài Lực ma sát — ý "áp lực $N$ trong ba trường hợp" xuất hiện **6 lần**:
gạch đầu dòng mục 4 · hộp công thức · Chốt mục · ✍️ Tập ô 2·4 · bảng Bẫy 2 · phản hồi Câu 2/Câu 4.
Ý "ma sát nghỉ: chưa trượt, bằng lực gây trượt, tối đa $F_{max}$" xuất hiện **8 lần** (dòng tóm tắt, 🔑, gạch
đầu dòng, hộp công thức, Chốt mục, Tập ô, bảng 🧠, bảng Bẫy 1).

| Khối "nói lại" (100 bài Vật lí) | Có ở | Trung vị chữ/bài |
|---|---|---|
| Chốt mục (5 hộp/bài) | 81 bài | 420 từ (10% tổng) |
| ✍️ Tập ô · đối chiếu | 81 bài | (nằm trong Chốt mục) |
| Dòng 🔑 (6 dòng/bài) + dòng tóm tắt | ~100 bài | ~100 từ |
| Mục Bẫy (3 bẫy/bài) | 100 bài | 233 từ |
| Thử thách phân tầng ⭐ | 88 bài | 160 từ |
| "Mang về sau bài học: Ruột tập…" | 100 bài | — |

Công thức lặp ≥ 4 lần trong cùng bài: trung vị **2 công thức/bài**; nặng nhất *Cơ năng dao động* ($E_đ=E_t$ ×13),
*Sóng dừng* ($l=k\lambda/2$ ×9), *Phương trình trạng thái* ($p_1V_1=p_2V_2$ ×8).

Đây là vi phạm **N4** (không lặp thông tin — Mayer, nguyên tắc dư thừa) và làm loãng **N7** (nhấn mọi thứ = không
nhấn gì): 🔑 + chữ đậm + hộp công thức + Chốt mục cùng nhấn một ý.

### 1.3 Trùng giữa các lớp của cùng một bài

Một bài hiện có tới 7 chỗ chứa cùng nội dung: Lý thuyết web · Bài tập mẫu · Kiểm tra nhanh 20 câu · Ôn 5 phút ·
Ruột tập in · bản chiếu · ghi chú dạy. Trong chính bài lý thuyết:

- **Bài toán mẫu** (95/100 bài) + **Thử sức đổi chiều** (23) + **Thử thách ⭐ 3–5 câu** (88) — trong khi tab
  Bài tập mẫu đã có các dạng giải từng bước (19 bài còn ghi rõ "xem Bài mẫu · Dạng n").
- **8 câu quiz + Dự đoán + Trả bài + Kiểm tra hành trang** trong một bài, rồi tab Kiểm tra nhanh 20 câu hỏi lại.
- **3 thí nghiệm + 3 clip** mỗi bài, mỗi cái đủ khung Làm–Quan sát–Rút ra + hộp video "Nhìn vào" + câu tự kiểm.

### 1.4 Bài web đang dính chặt vào Tập in và tiết học

"✍️ Tập ô 2·4 · đối chiếu 2 dòng" (81 bài) và "Mang về sau bài học: Ruột tập: điền đủ các ô…" (100 bài) là
chỉ dẫn cho lớp có Tập. HS tự học trên web, HS lớp khác, phụ huynh đều thấy — nhiễu thuần (N1, N3).

### 1.5 Bản chiếu trên lớp (25 bài)

| Chỉ số | Giá trị |
|---|---|
| Số màn, trung vị | 24 |
| Chữ hiện trên một màn (không tính đáp án ẩn), trung vị | **~67 từ**; màn nhiều nhất 237 từ |
| Màn > 45 từ | 12–23 màn/bài (gần hết) |
| Chữ thuộc thanh `.top` (phút, tr., ô, dòng) | **25%** tổng chữ trên màn |
| Ghi chú dạy, trung vị | **2.650 từ/bài** — dài hơn cả bài lý thuyết hiện ngay |

- Thanh `.top` "2/6 · Ma sát nghỉ · phút 3–10 · tr.1 · ô 1·4 · dòng 1–4" là thông tin **cho thầy**, chiếu lên
  tivi cho cả lớp đọc.
- Màn kiến thức là các dòng HS chép y vào Tập. Lớp ảo bài 18, hs-3: đoạn chán nhất là chép từng dòng chữ xanh.
  Thầy nói + màn đầy chữ giống lời nói = nguyên tắc dư thừa (redundancy) của Mayer.
- Cùng một câu hỏi/bài toán mẫu đang được giữ tay ở **4 file** (theory.src.html, tren-lop.src.html, ruột tập
  `.mjs`, ghi chú). 23 góp ý lớp ảo bài 18 phần lớn là lệch giữa các file (số trang, chữ ô, đáp án lộ).
- Chế độ trình chiếu trong app (cho ~130 bài chưa có bản chiếu riêng) chiếu nguyên mục h4: trung vị 148 từ,
  p90 343 từ/trang, kèm Chốt mục, Tập ô, phản hồi quiz → trang chiếu phải cuộn.

---

## 2. Đề xuất (xếp theo tác dụng / công sức)

### Đ1 — Quy ước "một ý, hai lần": giới thiệu một lần, truy xuất một lần
Mỗi ý chỉ được **trình bày** một lần (gạch đầu dòng *hoặc* hộp công thức) và **hỏi lại** một lần (quiz hoặc
Trả bài). Áp vào khuôn mục con:

| Hiện tại | Đề xuất |
|---|---|
| Dòng tóm tắt + dòng 🔑 | Giữ **một**: dòng 🔑 |
| Gạch đầu dòng nhắc lại công thức + hộp công thức | Gạch đầu dòng chỉ nói điều kiện/ý nghĩa; công thức chỉ ở hộp |
| Chốt mục (hỏi + đáp) **và** ✍️ Tập ô (nói lại) | Gộp thành **một** `<details>`: câu hỏi truy xuất, bấm mới mở đáp án |
| Mục Bẫy: bảng chép lại kiến thức + quiz | Bẫy = **chỉ quiz** (phương án nhiễu chính là bẫy) + 1 dòng "vì sao sai" trong phản hồi |
| Bảng 🧠 so sánh cuối mục | Giữ khi so sánh ≥ 3 khái niệm *chưa* có bảng nào khác; không thì bỏ |

Ước tính: bớt **400–600 từ hiện ngay/bài** mà không mất ý nào (bài ma sát: 2.580 → ~1.950).

### Đ2 — Hạ hạn mức và thêm lint "lặp ý"
- Tổng từ hiện ngay: ⚠ > 1.800, ✗ > 2.200 (thay 2.000/2.500). "Học kỹ" ≤ 30 phút.
- Thêm vào `lint_do_dai.py`: cảnh báo khi một công thức (có dấu =) hoặc một câu ≥ 8 từ lặp **≥ 3 lần ngoài
  phản hồi quiz**; cảnh báo khi mục có cả Chốt mục lẫn Tập ô. Script dò trùng của đợt rà này dùng lại được.

### Đ3 — Tách "bài tự học" khỏi "chỉ dẫn lớp có Tập"
Bỏ "✍️ Tập ô…", "Mang về sau bài học: Ruột tập…" khỏi `theory.html`. Chỉ dẫn Tập để ở bản chiếu + ghi chú +
chính quyển Tập. (Phương án B nếu thầy muốn giữ: bọc trong `data-lop-co-tap`, CSS chỉ hiện với HS thuộc lớp có
Tập — tốn thêm code, không khuyên.)

### Đ4 — Phân vai rõ các khối bài tập
- Lý thuyết giữ **1 bài toán mẫu** (đọc liền có chủ đích — checklist mục 6 ý 6) và **6 câu quiz**.
- Thử thách ⭐ và Thử sức đổi chiều chuyển sang tab Bài tập mẫu / Luyện tập (đúng chỗ HS tìm bài tập).
- Kiểm tra hành trang chỉ để khi bài thật sự cần nền Toán (đang 12 bài — giữ như vậy).

### Đ5 — Thí nghiệm: một cái đầy đủ, còn lại gọn
Một thí nghiệm chính đủ khung 6 ô (theo `QUY-TAC-THI-NGHIEM-TRONG-BAI.md`); các thí nghiệm phụ thành thẻ
"clip + 1 câu hỏi", số liệu để trong `<details>`.

### Đ6 — Bản chiếu: ít chữ, không chép
1. Thanh `.top` trên tivi chỉ còn "2/6 · Ma sát nghỉ" (chữ nhỏ). Phút/tr./ô/dòng sang ghi chú hoặc hiện khi
   bấm phím (vd. `H`) — cắt ~25% chữ màn ngay, không đụng nội dung.
2. Màn kiến thức ≤ 30 từ nhìn thấy: dòng điền khuyết mở dần (HS đoán miệng → mở), không chiếu nguyên câu để chép.
   Câu đầy đủ HS đã có in trong Tập.
3. Ghi chú dạy ≤ 1 trang A4 (~600 từ): bảng mốc phút · màn · việc của HS · câu hỏi gọi. Lý do sư phạm và
   phương án thiếu giờ đưa xuống phụ lục.
4. **Một nguồn dữ liệu cho câu hỏi/bài toán mẫu** (một file JSON mỗi bài) để `build_tren_lop.py`, ruột tập `.mjs`
   và theory cùng đọc — hết lệch giữa 4 file, bớt hẳn loại lỗi chiếm đa số góp ý lớp ảo.

### Đ7 — Chế độ trình chiếu trong app: lọc khối khi chiếu
`LessonPresenter` tự ẩn khi chiếu: Chốt mục, ✍️ Tập ô, phản hồi quiz (mở bằng phím), "Mang về"; mỗi quiz thành
một trang riêng. Bài chưa có bản chiếu riêng sẽ chiếu được mà không cuộn. Việc code, không đụng nội dung.

---

## 3. Cách làm và cách đo

1. **Thử 1 bài trước**: Lực ma sát L10 (đã có lớp ảo, có bản chiếu) — áp Đ1, Đ3, Đ4, Đ5 + Đ6.1–6.2.
   Đo: lint (từ hiện ngay, lặp ý), HS ảo đọc bản cũ/mới so số ý nhớ được ở Trả bài.
2. Nếu đạt → áp theo chương bằng skill `ra-soat-bai-hoc` (mỗi bài một agent), đăng bằng `cap-nhat-ly-thuyet.sh`
   ngoài giờ HS. Ưu tiên 44 bài vượt ✗ 2.500.
3. Đo thật sau 2 tuần: tỉ lệ HS mở tới đoạn cuối (`thachlab-theory-pos-*` — hiện mới lưu máy HS, cần gửi về DB,
   đang treo ở mục 7 `PHUONG-PHAP-NOI-DUNG-LY-THUYET.md`), tỉ lệ làm Trả bài, điểm Kiểm tra nhanh.
4. Đ7 và Đ6.1 là sửa code/template, làm song song được.

## 4. Thầy cần chốt
- Duyệt quy ước Đ1 và hạn mức mới Đ2 (1.800/2.200).
- Đ3: bỏ hẳn chỉ dẫn Tập khỏi bài web (khuyên) hay hiện có điều kiện.
- Bài thử đầu tiên: Lực ma sát L10 hay bài khác.
