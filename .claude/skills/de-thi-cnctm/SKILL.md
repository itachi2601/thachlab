---
name: de-thi-cnctm
description: Soạn đề thi Công nghệ chế tạo máy 2 (CNCTM2, Cao Thắng). Mỗi đề gồm bìa, bản vẽ chi tiết, bản vẽ lồng phôi A4 ngang và đáp án quy trình công nghệ. Bản vẽ sinh bằng Python→SVG→PDF theo TCVN và quy ước của thầy. Dùng khi thầy nói "làm thêm đề CNCTM", "sửa bản vẽ đề thi CNCTM2", "vẽ lồng phôi", "/de-thi-cnctm". Chạy trên Mac.
---

# Đề thi CNCTM2: bản vẽ chi tiết, lồng phôi, đáp án

**Thư mục đề:** `~/Documents/CTTC/2 - Đề thi và Điểm/Đề thi - Đáp án/<năm>/CNCTM2/`.
Thư mục này nằm ngoài repo; nguồn của mỗi đề để ở `nguon-de-N/`.

**Đề mẫu do thầy làm:** `CNCTM 2 đề 1.pdf` (gối đỡ D20) và `CNCTM 2 đề 2.pdf` (gối đỡ D40).
Khi phân vân về quy ước, mở đề mẫu ra so trước khi tự quyết.

## 1. Bộ khung

Chép thư mục `mau/` của skill này vào `nguon-de-N/`. Gồm:

- `helpers.py` — lớp `S` vẽ SVG. Có các hàm:
  - kích thước tự canh giữa theo bề rộng chữ thật (Arial Narrow);
  - `rough`, `rough_leader`, `general_rough`;
  - `parting` (ký hiệu T/D), `face_label`, `title`;
  - bộ dò va chạm chạy tự động.
- `gen-bac-bich-vuong.py` — mẫu chi tiết tròn xoay, phôi đúc.
- `gen-cang-gat.py` — mẫu chi tiết dạng càng, phôi rèn khuôn.
- `render.sh` — Chrome headless in ra PDF.
- `bia.html` — trang bìa đề.
- `dap-an-mau.md` và `dap-an.css` — mẫu đáp án.

Chạy, trong `nguon-de-N/`:

```bash
python3 gen.py && bash render.sh bia ban-ve-chi-tiet ban-ve-long-phoi
```

1. `python3 gen.py` phải in `[] 0 cho loi` cho cả hai bản vẽ. Bộ dò báo hai loại lỗi:
   - "net cat chu": một nét cắt qua chữ;
   - "chu chong chu": hai chữ chồng nhau.
2. Ghép thành file đề:
   `pdfunite bia.pdf ban-ve-chi-tiet.pdf ban-ve-long-phoi.pdf "../CNCTM 2 đề N - <tên> (bản thử).pdf"`
3. Làm đáp án:
   `pandoc dap-an.md -s --embed-resources --css dap-an.css --metadata pagetitle="Đáp án" -o dap-an.html`
   rồi in ra PDF bằng Chrome headless, giống `render.sh`.
4. Xem ảnh PNG từng trang, ở 110 dpi, trước khi báo xong.
5. Dọn file trung gian: `png-*`, `*.pdf`, `*.html` sinh ra (giữ lại `bia.html`).

## 2. Quy ước bản vẽ chi tiết (thầy chốt 30/11/2026)

**Nét vẽ (TCVN 8-1993):**
- Bề rộng nét chọn trong dãy 0,18 / 0,25 / 0,35 / 0,5 / 0,75 / 1 / 1,4. Nét đậm dày ít nhất gấp 2 lần nét mảnh.
- Dùng: nét đậm `TK=0.5`, nét mảnh `TN=0.25`, nét cắt 1,0.

**Kích thước:**
- Chữ số đặt giữa, phía trên đường kích thước.
- Không nét nào được chạy qua chữ. Hết chỗ thì đưa chữ ra ngoài bằng `tpos`, kèm `keep=True`; hoặc `mask=True` để ngắt đường tâm dưới chữ.
- Đường gióng vượt đường kích thước 2 mm.
- Ký hiệu: Ø đường kính; **□ hình vuông** (ví dụ `"□80"`, chỉ ghi một lần); R bán kính.
- Dung sai ghi số nhỏ (`tolr=`).

**Không vẽ khung dung sai hình học 3 ô** (⊥, ◎, //) và không vẽ ký hiệu chuẩn D.
Mọi yêu cầu đồng tâm, vuông góc, song song viết thành chữ trong **YÊU CẦU KỸ THUẬT**, ví dụ: "…so với đường tâm lỗ Ø40 không quá 0,02".

**Độ nhám:**
- Đặt ký hiệu **ngay trên đường bao của mặt**, ở phía ngoài vật liệu.
  - Mặt lỗ: đặt trên đường lỗ ở nửa dưới (`rot=0`).
  - Mặt quá hẹp: dùng `rough_leader`, mũi tên chạm đúng mặt đó.
- Không đặt ký hiệu xoay trên đường gióng chung, vì thầy đọc nhầm sang mặt khác.
- Ký hiệu nhám chung ở góc trên khung tên: **`Rz 40 (√)`** (`general_rough(s, "Rz 40")`).
- Mặt chỉ cần thô (ví dụ Ø ngoài bích) thì không ghi riêng; ký hiệu chung đã phủ.

**Độ chính xác gia công:**
- Mặt lắp k6 hoặc tương đương thì ghi **Ra 1,6**, vì tiện tinh đạt được. Không bắt mài, trừ khi thầy yêu cầu.
- Lỗ H7 doa tinh thì ghi Ra 0,8.

**Hình cắt (giáo trình VKT mục 6.2.3):**
- Nét cắt đậm, ngắn.
- **Mũi tên chỉ hướng nhìn vuông góc với nét cắt và xuất phát từ giữa nét đậm.** Chữ ký hiệu đặt cạnh mũi tên.
- Mặt cắt theo đường chéo: **không** vẽ đường chấm gạch nối hai nét cắt.
- Tên hình cắt "A-A" đặt phía trên hình cắt, gạch dưới bằng **nét liền đậm** (`title()`, không dùng `text-decoration`).

**Gạch vật liệu:** nét mảnh nghiêng 45°, bước 2–10 mm (`#h1`, bước 2,2).

**Lỗ nhỏ** (lỗ dầu Ø6…): ghi đường kính ngay tại lỗ (`hdim` ngang miệng lỗ). Không kéo đường dẫn vào trong lỗ lớn.

## 3. Quy ước bản vẽ lồng phôi (theo đề 1, đề 2 của thầy)

**Nét và gạch:**
- Đường bao phôi là nét đậm `TB=1.0`. Đường bao chi tiết là nét mảnh.
- **Phần chi tiết gạch 45° như mặt cắt thường.** Vẽ `white=True` rồi `url(#h1)`.
- **Phần lượng dư và các lỗ không đúc gạch lưới** (`#hx`, bước 2).
- Hình chiếu không cắt: chỉ gạch lưới các vành lượng dư.

**Lượng dư:**
- Mỗi mặt gia công 3 mm.
- **Mặt trên khi rót** (mặt A, nằm ở mặt phân khuôn) lấy 4 mm.
- Ghi kích thước lượng dư bằng các số nhỏ "3", "4", đặt ngoài đường gióng.
- Thầy để ý từng mặt có lượng dư, kể cả đáy lỗ bậc. Thiếu kích thước nào là bị khoanh.

**Dung sai phôi:** đường kính lớn và kích thước bích ±0,8; các kích thước khác ±0,5.

**Ký hiệu mặt phân khuôn** (`parting`): nét đậm ngắn theo mặt phân khuôn, đường mảnh vuông góc, **mũi tên ở cả hai đầu**, chữ T ở phía khuôn trên, D ở phía khuôn dưới.

**Hình cắt trên lồng phôi:** giữ nét cắt A, mũi tên và tên A-A như đề mẫu.
Giáo trình cho phép bỏ khi mặt cắt trùng mặt đối xứng; trên bản in, thầy đã từng gạch bỏ ở đề 3. Nếu thầy nhắc lại thì bỏ.

**Nhám chung của phôi:** `Rz 80 (√○)`, tức ký hiệu không gia công, trong ngoặc cũng là ký hiệu có vòng tròn: `general_rough(s, "Rz 80", nomach=True)`.

**YÊU CẦU KỸ THUẬT của phôi:** ngắn gọn.
- Ghi: "Phôi đúc trong khuôn cát, làm khuôn bằng máy; lỗ … đúc bằng lõi."
- Ghi: phôi không khuyết tật; bán kính không ghi R3.
- **Không** ghi "mẫu kim loại".
- **Không** ghi "mặt phân khuôn tại…", vì ký hiệu T/D trên hình đã thể hiện.

**Khối lượng:** tính từ hình học, công thức nằm trong `gen.py`. Không ghi số tay.

## 4. Đáp án

Theo `dap-an-mau.md`. Gồm:
1. Phân tích chi tiết.
2. Chọn phôi, có lý do và phương án khác.
3. Quy trình công nghệ, ít hơn 10 nguyên công. Mỗi nguyên công ghi đủ: Nội dung, Chuẩn (số bậc tự do), Sơ đồ gá, Máy.
4. Thang điểm 10.
5. Phương án khác vẫn cho điểm.
6. Điểm cần thầy quyết.

**Khi sửa bản vẽ** (nhám, lượng dư, kích thước phôi, khối lượng), sửa đáp án ngay trong cùng lượt. Bỏ một nguyên công thì phải sửa cả:
- đánh số lại các nguyên công;
- số nguyên công ở tiêu đề mục 3 và ở dòng "Kiểm lại";
- điểm từng nguyên công trong thang điểm;
- cột "Máy" của thang điểm.

## 5. Đọc góp ý viết tay của thầy

- Ảnh bản in có chữ khoanh hoặc gạch: liệt kê từng chỗ, chỗ nào chưa chắc thì hỏi bằng AskUserQuestion, một lượt hỏi đủ.
- "Khoanh + gạch chéo" = bỏ hẳn.
- "Khoanh" = sai cách ghi.
- Mũi tên vẽ thêm = thiếu ký hiệu hoặc kích thước ở chỗ đó.

## Nhật ký rút kinh nghiệm

- 2026-11-30 · Chữ kích thước lệch tâm, bị nét cắt qua → đo bề rộng chữ thật từ font, cho bộ dò va chạm chạy mỗi lần sinh. Chưa có `0 cho loi` thì chưa xem ảnh.
- 2026-11-30 · Đặt khung dung sai 3 ô và chuẩn D, thầy bỏ hết → yêu cầu vị trí tương quan chỉ viết thành chữ trong YCKT.
- 2026-11-30 · Đặt Ra 0,8 cho mặt trụ k6 kèm nguyên công mài, thầy cho là thừa → Ra 1,6, tiện tinh; đáp án bỏ nguyên công mài, chỉ để mài trong "phương án khác".
- 2026-11-30 · Vẽ toàn bộ phôi gạch lưới, chi tiết không gạch → theo đề 1–2: chi tiết gạch 45°, lượng dư gạch lưới, mặt trên lượng dư 4.
- 2026-11-30 · Ghi "(√)" thường sau Rz 80 của phôi → trong ngoặc phải là ký hiệu không gia công có vòng tròn.
- 2026-11-30 · Dùng nét đậm 0,6 mm, ngoài dãy TCVN 8 → dùng 0,5. Gạch dưới tên A-A bằng `text-decoration` là nét mảnh → `title()` dùng nét đậm.
- 2026-11-30 · Giáo trình PDF (font VNI) mà WebFetch không đọc được → tải file rồi chạy `pdftotext -layout`, grep "Ký hiệu", "nét cắt", "gạch gạch", "đường gióng".
