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
Mọi yêu cầu đồng tâm, vuông góc, song song viết thành chữ trong **YÊU CẦU KỸ THUẬT**. Cách ghi (thầy chốt 01/12/2026):
- Câu bắt đầu bằng **"Dung sai độ …"** thì dùng **"là"**: "Dung sai độ đồng tâm của mặt trụ ngoài Ø56 so với đường tâm lỗ Ø40 là 0,02."
- Câu nói **"Độ không song song / Độ không vuông góc / Độ không đồng tâm …"** thì dùng **"không quá"**: "Độ không vuông góc của mặt B so với đường tâm lỗ Ø40 không quá 0,02."

**Độ nhám:**
- Đặt ký hiệu **trực tiếp lên đường bao của mặt**, ở phía ngoài vật liệu, không dùng đường dẫn nếu đặt thẳng được.
  - Mặt nằm ngang phía trên, mặt lỗ ở nửa dưới: `rot=0`.
  - **Chữ nhám, chữ kích thước phải đọc được khi nhìn từ dưới lên hoặc từ phải qua; không bao giờ ngược.** Mặt đứng có phía ngoài bên trái: `rot=-90`, chữ đọc từ dưới lên. Mặt đứng có phía ngoài bên phải (mặt vai B): đặt thẳng sẽ ngược chữ (`rot=90` bị cấm), nên dùng `rough_leader` chỉ vào mặt.
  - Mặt trụ ngoài khi đường bao bị kích thước chiếm chỗ: đặt trên đường gióng riêng của đường kính đó (ví dụ Ø56 tại `xC + 4`).
  - Chỉ khi mặt quá hẹp hay úp xuống mới dùng `rough_leader`.
- Không đặt ký hiệu xoay trên đường gióng chung, vì thầy đọc nhầm sang mặt khác.
- **Mặt đầu chỉ cần gia công thô: Rz 40, theo ký hiệu chung, không ghi riêng.** Chi tiết rèn có ký hiệu chung là "không gia công" thì ghi `Rz 40` thẳng lên mặt đầu.

**Đường dẫn có mũi tên** (ký hiệu nhám, tên mặt, "4 lỗ Ø…", "3x1", R…): **nghiêng đúng 60° so với phương ngang**, đều nhau trên cả bản vẽ.
- `rough_leader` và `face_label` tự chỉnh qua `lean60()`.
- Đường dẫn vào lỗ hay cung tròn: đi theo hướng bán kính ở góc 60° (`math.radians(±60)` hoặc `120`).
- Ký hiệu nhám chung ở góc trên khung tên: **`Rz 40 (√)`** (`general_rough(s, "Rz 40")`).
- Mặt chỉ cần thô (ví dụ Ø ngoài bích) thì không ghi riêng; ký hiệu chung đã phủ.

**Độ chính xác gia công:**
- Mặt lắp k6 hoặc tương đương thì ghi **Ra 1,6**, vì tiện tinh đạt được. Không bắt mài, trừ khi thầy yêu cầu.
- Lỗ H7: Ra 1,6 (doa tinh đạt được); đề 3 và đề 4 thầy đều sửa Ra 0,8 thành Ra 1,6 (30/11, 01/12). Không ghi Ra 0,8 cho lỗ trừ khi thầy yêu cầu.

**Hình cắt (giáo trình VKT mục 6.2.3):**
- Nét cắt đậm, ngắn.
- **Mũi tên chỉ hướng nhìn vuông góc với nét cắt. Đầu mũi tên chạm giữa nét đậm**, thân mũi tên nằm phía ngoài. Chữ ký hiệu đặt cạnh thân mũi tên.
- Mặt cắt theo đường chéo: **không** vẽ đường chấm gạch nối hai nét cắt.
- Tên hình cắt "A-A" đặt phía trên hình cắt, gạch dưới bằng **nét liền đậm** (`title()`, không dùng `text-decoration`).

**Giao tuyến và cạnh sau mặt cắt (thầy nhắc 01/12/2026, lỗi hay gặp):** trên hình cắt qua lỗ phải vẽ đủ mọi cạnh nằm sau mặt phẳng cắt mà nhìn thấy được:
- đường bao mặt đầu lỗ, mép vát, bậc lỗ chạy ngang qua khoảng trống của lỗ;
- rãnh vòng trong lỗ (rãnh dầu, rãnh thoát dao): 2 đường của rãnh ở thành sau chạy suốt qua khoảng trống lỗ, không chỉ vẽ ở phần thành bị cắt;
- rãnh then trong lỗ nằm ở thành sau: 2 đường cạnh rãnh suốt chiều dài lỗ;
- lỗ ngang/lỗ dầu/cửa ren đâm vào lỗ chính hoặc xuyên qua trục: vẽ giao tuyến hai mặt trụ (đường cong tính điểm, hoặc quy ước cung tròn bán kính bằng bán kính trụ lớn, cong về phía trục trụ lớn; hai trụ bằng nhau là đường thẳng);
- giao tuyến mặt phẳng (thân, gân, mặt dẹt) với mặt trụ.
Áp dụng cả trên lồng phôi (trừ vát). Soi vùng có lỗ ở 200 dpi trước khi gửi.

**Gạch vật liệu:** nét mảnh nghiêng 45°, bước 2–10 mm (`#h1`, bước 2,2).
- **Nét vẽ như CAD: mọi nét đen đặc, liền mạch, chỉ khác nhau bề rộng.** Gạch vật liệu vẽ bằng nét vector thật cắt theo vùng (`S._hatch`, tự gọi khi `fill="url(#h1)"`/`"url(#hx)"`). Không dùng `<pattern>` SVG: nét nằm ở mép ô mẫu bị xén nửa bề rộng nên in ra mờ xám, và đứt ở mép mỗi ô.
- Kiểm bằng `pdftoppm -r 250` một vùng nhỏ, đặt cạnh đề mẫu 1 cùng độ phóng.

**Chữ và đường kích thước không bị gạch vật liệu che khuất** (thầy chốt 30/11): gạch tự ngắt dưới mọi đường kích thước, đường gióng và chữ (mask `dm` trong `S.svg()`, dải `S.bands`). Vẫn ưu tiên đặt chữ ở khoảng trống; trong lòng lỗ bậc hẹp có nhiều nét đứng thì đưa đường kích thước ra lỗ trống, chữ để ngoài (`tpos`, `keep=True`).

**Rãnh thoát dao:** ghi hai kích thước riêng, rộng `3` (`hdim`) và sâu `1` (`vdim`). Không ghi "3x1" bằng đường dẫn.

**Ký hiệu nhám chung `Rz 40 (√)`:** ký hiệu trong ngoặc to bằng ký hiệu chính (`general_rough` tự vẽ đúng cỡ).

**Lỗ bậc, mặt phụ** không lắp ghép thì không ghi Ra riêng, để theo Rz 40 chung.

**Lỗ nhỏ** (lỗ dầu Ø6…): ghi đường kính ngay tại lỗ (`hdim` ngang miệng lỗ). Không kéo đường dẫn vào trong lỗ lớn.

## 3. Quy ước bản vẽ lồng phôi (theo đề 1, đề 2 của thầy)

**Nét và gạch:**
- **Đường bao phôi và mọi đường của chi tiết dùng cùng một kiểu nét đậm `TK=0.5`** (mặt cắt, hình chiếu, lỗ). Không dùng nét mảnh, `TM` hay `TB` cho đường bao. Phân biệt phôi với chi tiết bằng gạch lưới và gạch 45°, không bằng bề rộng nét.
- **Phần chi tiết gạch 45° như mặt cắt thường.** Vẽ `white=True` rồi `url(#h1)`.
- **Phần lượng dư và các lỗ không đúc gạch lưới** (`#hx`, bước 2).
- Hình chiếu không cắt: chỉ gạch lưới các vành lượng dư.
- **Chi tiết trên lồng phôi vẽ không vát mép** (gọi `ch=0`): không vẽ vòng tròn vát trên hình chiếu, không vẽ đường vát và cạnh lỗ chi tiết chạy ngang lỗ phôi trên mặt cắt (`bore_edges=False`/`edges=False`). Vát làm thành nét đôi sát nhau, thầy khoanh là nét thừa; đề mẫu 2 không vẽ.
- Kích thước lượng dư không đặt trùng đường bao chi tiết: dời đường kích thước vào giữa khoảng trống (ví dụ hốc lỗ bậc phôi).

**Lượng dư:**
- Mỗi mặt gia công 3 mm.
- **Lỗ đúc bằng lõi lấy 4 mm mỗi phía** (như đề 2 mẫu của thầy: Ø40 → phôi Ø32); đáy lỗ bậc hướng về phía mặt trên khi rót cũng lấy 4. Biến `AH` trong `gen.py`. Bảng 3-95 Sổ tay CNCTM = **Bảng 16 Phụ lục C3** (gang xám cấp II, PDF đính kèm Lý thuyết Bài 3 CNCTM1): số tra lớn hơn quy ước (vd Ø140 mặt bên 4,0 ±1) → quy ước 3/4 là số làm tròn của đề thi; bài tập web tách rõ câu "tra bảng" và câu "theo quy ước" (thầy chốt 11/12).
- **Mặt trên khi rót** (mặt A, nằm ở mặt phân khuôn) lấy 4 mm.
- Ghi kích thước lượng dư bằng các số nhỏ "3", "4", đặt ngoài đường gióng.
- Thầy để ý từng mặt có lượng dư, kể cả đáy lỗ bậc. Thiếu kích thước nào là bị khoanh.

**Dung sai phôi:** đường kính lớn và kích thước bích ±0,8; các kích thước khác ±0,5. **Mặt không gia công (không phủ lượng dư, ví dụ bốn mặt bên bích vuông) ghi kích thước như bản vẽ chi tiết, không dung sai**: `"□80"`.

**Không ghi tên mặt A, B, C trên lồng phôi** (chỉ ghi trên bản vẽ chi tiết).

**Ký hiệu mặt phân khuôn** (`parting`): nét đậm ngắn theo mặt phân khuôn, đường mảnh vuông góc, **mũi tên ở cả hai đầu**, chữ T ở phía khuôn trên, D ở phía khuôn dưới.

**Hình cắt trên lồng phôi:** giữ nét cắt A, mũi tên và tên A-A như đề mẫu.
Giáo trình cho phép bỏ khi mặt cắt trùng mặt đối xứng; trên bản in, thầy đã từng gạch bỏ ở đề 3. Nếu thầy nhắc lại thì bỏ.

**Nhám chung của phôi:** chỉ ký hiệu không gia công (có vòng tròn) ghi `Rz 80`, **không có phần trong ngoặc** (thầy chốt 30/11): `general_rough(s, "Rz 80", x=240, paren=False, nomach=True)`.

**YÊU CẦU KỸ THUẬT của phôi:** chỉ hai ý.
- Phôi sau khi đúc không khuyết tật, rỗ khí, nứt, cong vênh; được ủ (thường hoá) trước khi gia công.
- Các bán kính không ghi có giá trị R3.
- **Không** ghi "Phôi đúc trong khuôn cát, làm khuôn bằng máy; lỗ … đúc bằng lõi" (đáp án mới nói phương pháp đúc).
- **Không** ghi "lỗ … không đúc", "mặt bên … giữ nguyên bề mặt đúc": gạch lưới và kích thước trên hình đã thể hiện.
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
- 2026-11-30 · Mũi tên mặt cắt mọc ra từ nét cắt → đầu mũi tên phải chạm giữa nét đậm, thân mũi tên nằm ngoài.
- 2026-11-30 · Ghi Ra 3,2 cho mặt đầu, kèm đáp án khỏa 2 lát → mặt đầu chỉ cần thô, theo Rz 40 chung; đáp án ghi một lát thô.
- 2026-11-30 · Kéo đường dẫn ra cho mọi ký hiệu nhám, góc nghiêng tuỳ chỗ → đặt nhám thẳng lên mặt (mặt đứng dùng rot ±90); đường dẫn còn lại nghiêng đều 60°.
- 2026-11-30 · Ghi Ra mặt vai B bằng rot=90 nên chữ bị ngược → chữ nhám phải đọc được từ dưới lên hoặc từ phải qua; mặt đứng có phía ngoài bên phải thì dùng đường dẫn 60°.
- 2026-11-30 · Vẽ đường chi tiết trên lồng phôi bằng nét mảnh → mọi đường của chi tiết trên lồng phôi là nét đậm TK; phôi đậm hơn (TB).
- 2026-11-30 · Đường bao phôi 1,0 khác nét chi tiết 0,5 → thầy muốn một kiểu nét đậm cho cả hai.
- 2026-11-30 · YCKT phôi ghi phương pháp đúc, lõi, lỗ không đúc, mặt giữ nguyên → thầy bỏ hết, chỉ giữ khuyết tật/ủ và R3. Ghi □80±0,8 cho mặt không gia công → chỉ "□80".
- 2026-11-30 · Gạch vật liệu bằng `<pattern>` SVG, in ra mờ xám và đứt quãng → vẽ nét gạch vector thật bằng clipPath (`_hatch`); so ảnh 250 dpi với đề mẫu trước khi gửi.
- 2026-11-30 · Lồng phôi ghi "Rz 80 (√○)", thầy bỏ phần ký hiệu trong ngoặc → nhám chung phôi chỉ là √○ Rz 80 (`paren=False`).
- 2026-11-30 · Chữ và mũi tên kích thước lượng dư nằm trong vùng gạch, bị nét gạch che → gạch tự ngắt dưới đường kích thước, đường gióng và chữ. Bộ dò cũ chỉ soát nét vẽ, không soát nét gạch, nên lọt lỗi này.
- 2026-11-30 · Lồng phôi có ghi tên mặt A/B/C, rãnh ghi "3x1" bằng đường dẫn, (√) trong ngoặc nhỏ, lỗ bậc ghi Ra 3,2, lỗ H7 ghi Ra 0,8 → thầy bỏ tên mặt trên lồng phôi; rãnh ghi kích thước rộng và sâu riêng; (√) to bằng ký hiệu chính; lỗ bậc theo nhám chung; lỗ H7 đề 3 sửa thành Ra 1,6.
- 2026-11-30 · Dải ngắt gạch dưới kích thước kéo dài hơn nét thật 6 mm, để lại vệt trắng như mất nét → dải ngắt gạch dài đúng bằng nét vẽ, rộng 0,9 mm. Kích thước nhỏ giữa hai mặt cách 4 mm bị `_fits` kéo chữ vào giữa, nằm trên gạch → dùng `keep=True`.
- 2026-11-30 · Lượng dư lỗ lấy 3 như mặt ngoài, thầy bảo tra lại → lỗ đúc bằng lõi lấy 4 (theo đề 2 mẫu); khối lượng phôi tự tính lại, đáp án sửa kích thước phôi.
- 2026-11-30 · Lồng phôi vẽ lại cả vát mép và cạnh lỗ của chi tiết → nét đôi sát nhau ở vành ngoài, vành thân, mặt đầu; thầy khoanh. Lồng phôi vẽ chi tiết không vát (`ch=0`), không vẽ cạnh lỗ chi tiết; so với đề mẫu 2 trước khi gửi.
- 2026-12-01 · Đề 4 để Ra 0,8 cho lỗ Ø32H7, thầy sửa thành Ra 1,6 → lỗ H7 mặc định Ra 1,6 (doa tinh), sửa luôn đáp án (phân tích, bước doa, thang điểm).
- 2026-12-01 · Đề 3, 4 ghi "Dung sai độ đồng tâm/vuông góc … không quá 0,02" → "Dung sai độ …" đi với "là"; "Độ không song song/vuông góc …" đi với "không quá".
- 2026-12-11 · Bài 3 CNCTM1 (web) vẽ lồng phôi kiểu riêng (phôi nét mảnh tô cam, lượng dư 6/4/5 theo giáo trình) → thầy chốt: phần phôi – lượng dư trong BÀI HỌC và BÀI KIỂM TRA CNCTM cũng theo mục 3 (gạch 45°/gạch lưới, một nét đậm, T/D, √○ Rz 80, lượng dư 3, mặt trên khi rót và lỗ lõi 4, dung sai ±0,8/±0,5). Trên web dùng `currentColor` + `<pattern>` để hợp chế độ tối (mẫu: `content/lesson-samples/cnctm1-bai-3-phoi-luong-du/build_figs.py`).
- 2026-12-11 · Bài tập tra lượng dư CNCTM1 Bài 3: số Phụ lục C3 khác quy ước lồng phôi → mỗi câu ghi rõ "tra Bảng N" hay "theo quy ước", lời giải bài khó có 1 dòng đối chiếu; hỏi thầy trước khi chọn đáp án. C3 có lớp chữ: `pdftotext -layout` tìm trang, chỉ ô dùng làm đáp án mới cho subagent đối chiếu ảnh trang.
- 2026-12-11 · kiem-code bắt: đề tra bảng thiếu "mặt nào phía trên khi rót" → tra ra số khác; Đúng/Sai dựa "sát giới hạn" Bảng 23 đọc theo chữ thành đúng → viết ý dứt khoát; trả lời ngắn số nguyên ghi "(Ghi số nguyên.)".
- 2026-12-11 · Lồng phôi SVG trên web: viewBox 480 co ở 375px còn chữ ~8px → `min-width:440px` trong `.table-scroll` (cuộn ngang); kiểm chạm chữ bằng JS so getBBox với toạ độ line, Chrome headless không chụp được 375 (cửa sổ tối thiểu ~500).
- 2026-12-01 · Bộ 10 đề CNCTM1+2: Arial Narrow vẽ thiếu dấu sắc trên Ấ ấ Ắ ắ Ế ế Ố ố ("CHẾ TẠO" → "CHÊ", "khuyết" → "khuyêt", "Số răng" → "Sô") → `S.svg()` bọc riêng 8 chữ này bằng tspan Arial, chuỗi có chữ hoa mũ+dấu dùng Arial; soi khung tên + YCKT ở 150 dpi trước khi gửi. Đề CNCTM1 = bìa 3 câu + bản vẽ chi tiết; lồng phôi đi kèm đáp án. Khung chung: `2026/CNCTM 1-2 - 10 đề/_chung/` (lam-bia.py, dong-goi.sh, CAU-TRUC-DAP-AN.md).
- 2026-12-01 · Thân bơm đề 08: đặt lỗ bắt vít Ø9 đúng chỗ cửa hút/xả M18 khoan vào → soát giao nhau giữa các lỗ khác phương trước khi chốt bản vẽ.
- 2026-12-01 · Bộ 10 đề: thầy nhận xét các hình hay thiếu giao tuyến mặt cắt của lỗ (rãnh dầu, rãnh then ở thành sau, lỗ ngang vào lỗ chính) → thêm mục "Giao tuyến và cạnh sau mặt cắt" ở phần quy ước; soát từng lỗ trên mọi hình cắt.
