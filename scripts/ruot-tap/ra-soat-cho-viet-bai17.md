# Rà chỗ viết · Ruột tập VL12 Bài 17 (bản tóm tắt) · 18/12/2026

**Cách rà.** Một học sinh ảo lớp 12, mức trung bình–khá, học phần lý thuyết rồi viết bài làm đầy đủ vào mọi chỗ viết (có công thức, thay số, kết quả, đơn vị). Bài làm được quy ra số dòng 8 mm như sau:

- Chữ viết tay rộng khoảng 2,6 mm mỗi kí tự.
- Bề rộng đo trong DOM sau `tachTrang`:
  - dòng toàn khổ rộng **135 mm**, chứa khoảng **52 kí tự**;
  - dòng đầu có nhãn "Lời giải:" chứa khoảng 45 kí tự;
  - cột phải Cornell và khối cạnh hình rộng **91–93 mm**, chứa khoảng **35 kí tự**.
- Mỗi bước tính viết trên một dòng riêng.
- Bước có phân số hoặc lũy thừa chồng tầng tính thêm ½ dòng.
- Số dòng cần là tổng các bước, làm tròn lên.

**Dòng có** là số dòng đếm thật trong PDF sau bước `.gian`: `.ln`/`.lg` trong từng khối, đo bằng Chrome headless. Số trong ngoặc là số dòng gốc trong nguồn, trước khi `.gian` lấp đáy trang. Số dòng gốc là mức tối thiểu chắc chắn có. Phần `.gian` thêm vào thay đổi theo trang, nên không nên trông vào nó.

**Đánh giá:** thiếu (có < cần) · vừa · thừa (có ≥ cần + 2). Khối thừa đều do `.gian` lấp đáy trang, vì đó là chỗ trống sẵn có nên vẫn giữ.

Dựng lại bằng lệnh `RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/bai14.mjs`. Trước và sau khi sửa đều **16 trang**. Sau khi sửa, mọi trang dư 0–7 mm, không trang nào "vẫn tràn".

## Bảng

| Tr. | Chỗ viết | Bài làm mẫu của HS ảo (rút gọn, ⏎ = xuống dòng) | Cần | Có trước | Đánh giá trước | Có sau sửa | Đánh giá sau |
|---|---|---|---|---|---|---|---|
| 1 | Dự đoán | B (lí do, nếu ghi: "vàng phần lớn là chỗ trống") | 1 | 1 | vừa | 1 | vừa |
| 2 | KTN câu 1 | A = 65, Z = 29 → N = 36 → C | 1 | 2 (2) | vừa | 1 (1) | vừa |
| 2 | KTN câu 2 | A: chỉ tác dụng trong cỡ 10⁻¹⁵ m | 1 | 4 (1) | thừa (gian) | 4 (1) | thừa (gian) |
| 2 | KTN câu 3 | A: cùng Z = 8, khác A | 1 | 3 (1) | thừa (gian) | 4 (1) | thừa (gian) |
| 3 | KTN câu 4 | C sai: lệch góc lớn do hạt nhân dương nặng, e quá nhẹ | 1–2 | 6 (1) | thừa (gian) | 6 (1) | thừa (gian) |
| 4 | KTN câu 5 | m = M/N_A (phân số) → B | 2 | 5 (**1**) | vừa, gốc thiếu | 5 (2) | thừa (gian) |
| 5 | KTN câu 6 | B | 1 | 1 | vừa | 1 | vừa |
| 5 | KTN câu 7 | N = 238 − 92 = 146 → C | 1 | 3 (2) | thừa | 1 (1) | vừa |
| 5 | Cornell 1 · hạt nhân gồm gì, vì sao không vỡ | Gồm p (+e) và n (không điện), gọi chung nuclôn ⏎ không vỡ vì lực hạt nhân rất mạnh, thắng lực đẩy điện giữa các p ⏎ chỉ tác dụng trong cỡ 10⁻¹⁵ m | 5 | **3** (3) | **thiếu 2** | 5 (5) | vừa |
| 6 | Cornell 2 · kí hiệu hạt nhân | ᴬ_Z X ⏎ X: kí hiệu hoá học ⏎ Z: số prôtôn ⏎ A: số khối ⏎ N = A − Z: số nơtron | 6 | 7 (3) | vừa, gốc thiếu 3 | 7 (6) | vừa |
| 6 | Cornell 3 · đồng vị | cùng Z, khác N nên khác A ⏎ ¹H, ²H, ³H giống: 1 p, cùng tính chất hoá học ⏎ khác: số n 0/1/2, khối lượng | 5 | 6 (3) | vừa, gốc thiếu 2 | 6 (5) | vừa |
| 6 | Cornell 4 · lá vàng, mô hình Rutherford | Thấy: phần lớn đi thẳng, số ít lệch, rất ít bật ngược ⏎ Rút ra: điện dương và gần hết khối lượng ở hạt nhân rất nhỏ ⏎ Mô hình: hạt nhân nhỏ dương ở tâm, e ở vỏ, nguyên tử gần như trống | 6 | 6 (3) | vừa, gốc thiếu 3 | 7 (6) | vừa |
| 6 | Cornell 5 · đơn vị u, bán kính | 1 u = 1/12 m(¹²C) ≈ 1,66·10⁻²⁷ kg ⏎ ≈ 931,5 MeV/c² ⏎ R = 1,2·10⁻¹⁵·A^(1/3) m | 5 | 6 (3) | vừa, gốc thiếu 2 | 5 (5) | vừa |
| 7 | Ghi chép tự do | (trang tự do, không đánh giá) | – | 25 | – | 25 | – |
| 8 | BTVN · ghi chú về đề | Phần III ghi 4 kí tự; làm trước thứ 5; sai ≥ 3 câu làm lại | 2 | 2 | vừa | 2 | vừa |
| 8 | Thử thách ★ | 2 · 2 (ô điền) | ô | ô | vừa | ô | vừa |
| 8 | Thử thách ★★ | Nơtron không mang điện nên không thêm lực đẩy giữa các p ⏎ nhưng góp thêm lực hạt nhân hút giữ các nuclôn | 4 | **2** | **thiếu 2** | 3 | **thiếu 1** |
| 8 | Thử thách ★★★ | R = 1,2·10⁻¹⁵·197^(1/3) ≈ 7,0·10⁻¹⁵ m ⏎ V_hn/V_nt = (R/r)³ ⏎ = (7,0·10⁻¹⁵/10⁻¹⁰)³ ⏎ = (7·10⁻⁵)³ ≈ 3,4·10⁻¹³ ⏎ kết luận | 6–9 (gộp bước: 6) | **3** | **thiếu 3–6** | 5 | **thiếu 1–4** |
| 8 | PhET · alpha · Dự đoán | phần lớn đi thẳng, vài hạt bật lại (nhãn dài nên dòng chỉ còn khoảng 23 kí tự) | 2 | **1** | **thiếu 1** | 1 | **thiếu 1** |
| 8 | PhET · alpha · Thấy | Hầu hết đi thẳng; đi sát hạt nhân thì lệch mạnh, đi thẳng vào thì bật ngược | 2 | 2 | vừa | 2 | vừa |
| 8 | PhET · neon · Dự đoán | khối lượng khoảng 20 u | 1 | 1 | vừa | 1 | vừa |
| 8 | PhET · neon · Thấy / vì sao 20,18 | Ne-20 khoảng 90 %, Ne-22 khoảng 9 % ⏎ trung bình theo tỉ lệ ra 20,18 u | 3 | **2** | **thiếu 1** | 2 | **thiếu 1** |
| 9 | Ví dụ D1 · Phần I (GV giải, HS chép) | N = A − Z = 63 − 29 = 34 → B | 1–2 | 5 (3) | thừa (gian) | 3 (2) | vừa |
| 9 | Tự làm D1 · Phần I | N = 235 − 92 = 143 → B (nháp trước khi khoanh) | 1 | **0** | **thiếu 1** | 2 (1) | vừa |
| 9 | Ví dụ D2 · Phần II | a) Đúng: cùng Z = 6 ⏎ b) Đúng: N = 8 ⏎ c) Sai: khác Z, chỉ cùng A ⏎ d) Sai: cùng Z → hoá tính giống | 4 | 4 (**3**) | vừa, gốc thiếu 1 | 4 (4) | vừa |
| 10 | Tự làm D2 · Phần II | b) triti N = 3 − 1 = 2 → Sai ⏎ d) N(²H) = 1 = N(³He) → Đúng | 2 | 3 (1) | vừa, gốc thiếu 1 | 3 (2) | vừa |
| 10 | Ví dụ D3 · Phần III (cạnh hình, 93 mm) | R_U/R_Zn = (A_U/A_Zn)^(1/3) ⏎ = (238/64)^(1/3) ⏎ = 3,72^(1/3) ≈ 1,55 ⏎ Đáp số 1,55 | 6 | 6 (**4**) | vừa, gốc thiếu 2 | 6 (6) | vừa |
| 10 | Tự làm D3 · Phần III | V_I/V_Be = (R_I/R_Be)³ = A_I/A_Be ⏎ = 125/8 ≈ 15,6 | 3 | 3 (**2**) | vừa, gốc thiếu 1 | 3 (3) | vừa |
| 11 | Ví dụ D4 · Phần III | n = 14/56 = 0,25 mol ⏎ số hạt nhân = 0,25·6,022·10²³ = 1,5055·10²³ ⏎ mỗi hạt nhân 30 n ⏎ số n = 4,5165·10²⁴ ⏎ x ≈ 4,52 | 6 | 9 (5) | thừa (gian), gốc thiếu 1 | 9 (6) | thừa (gian) |
| 11 | Tự làm D4 · Phần III | n = 6,0/12 = 0,5 mol ⏎ số hạt nhân 3,011·10²³ ⏎ số p = 6·… = 1,8066·10²⁴ ⏎ q = …·1,6·10⁻¹⁹ = 2,89·10⁵ C | 5 | 8 (**3**) | thừa (gian), gốc thiếu 2 | 8 (5) | thừa (gian) |
| 12 | Ví dụ D5 · Phần III (cạnh hình, 93 mm) | gọi x % là ¹⁰B ⏎ [10,013x + 11,009(100 − x)]/100 = 10,811 ⏎ 10,013x + 1100,9 − 11,009x = 1081,1 ⏎ 0,996x = 19,8 → x ≈ 19,9 ⏎ đáp số | 8 | 9 (**5**) | vừa, gốc thiếu 3 | 10 (8) | thừa (gian) |
| 12 | Tự làm D5 · Phần III | gọi x % là ³⁵Cl ⏎ 34,969x + 36,966(100 − x) = 3545,3 ⏎ 3696,6 − 1,997x = 3545,3 ⏎ x = 151,3/1,997 ≈ 75,8 | 5 | 7 (**3**) | thừa (gian), gốc thiếu 2 | 6 (5) | vừa |
| 13 | Tự làm tổng hợp · Phần II (4 ý) | a) N = 14 → Đ ⏎ b) R = 1,2·10⁻¹⁵·27^(1/3) = 3,6·10⁻¹⁵ → Đ ⏎ c) m = 26,98/N_A = 4,48·10⁻²³ g ⏎ = 4,48·10⁻²⁶ kg → S ⏎ d) n = 0,1 mol ⏎ số nguyên tử 6,022·10²² ⏎ số n = 14·… ≈ 8,43·10²³ → Đ | 9 | 16 (**2**) | thừa (gian), gốc thiếu 7 | 16 (9) | thừa (gian) |
| 14–15 | Sửa bài · ô câu Phần III | n = 14/56 = 0,25 mol; N = 0,25·N_A ⏎ số n = 30·N = 4,52·10²⁴ ⏎ (dòng giải thứ 3) ⏎ Mẹo nhớ: hạt nhân → nhân tiếp số hạt trong một hạt nhân | 5 | **3** | **thiếu 2** | 4 (ô đầu mỗi trang) | **thiếu 1** |
| 14–15 | Sửa bài · ô câu Phần I/II | đồng vị phải cùng Z ⏎ Mẹo nhớ: … | 2 | 2–3 | vừa | 2–3 | vừa |
| 14–15 | Ghi nhớ sau buổi sửa | "số khối" ≠ "khối lượng"; đổi g → kg ⏎ Phần III làm tròn đúng chữ số | 2 | 2 | vừa | 2 | vừa |
| 16 | Làm lại câu sai · câu Phần III | n = 0,5 mol ⏎ số p = 1,8066·10²⁴ ⏎ q = 2,89·10⁵ C | 3–4 | **2–3** | **thiếu 1** | 2–3 | **thiếu 1** |
| 16 | Làm lại câu sai · câu Phần I | N = 143 → B | 1 | 2–3 | vừa | 2–3 | vừa |

## Tổng kết

**Trước khi sửa:**

- 9 chỗ thiếu ngay trên bản in:
  - Cornell 1 (−2);
  - Thử thách ★★ (−2) và ★★★ (−3 đến −6);
  - PhET: Dự đoán alpha (−1), Thấy/vì sao neon (−1);
  - Tự làm D1 không có dòng nháp (−1);
  - ô Sửa bài câu Phần III (−2);
  - Làm lại câu Phần III (−1);
  - Ví dụ D2 chỉ vừa khít.
- 12 chỗ "gốc thiếu": số dòng gốc trong nguồn nhỏ hơn số dòng cần, chỉ đủ nhờ `.gian` lấp đáy trang. Các chỗ này gồm:
  - KTN 5;
  - Cornell 2–5;
  - Ví dụ D2, D3, D5;
  - Tự làm D2, D3, D4, D5, tổng hợp.

  Đổi chữ hay sửa trang là chúng thiếu ngay. Nguyên nhân: hàm `d8` quy đổi số dòng 5 mm cũ theo hệ số 0,65. Cách quy đổi này giữ chiều cao, nhưng không giữ được số dòng viết. Một bước tính vẫn chiếm trọn một dòng dù dòng cao 5 mm hay 8 mm.
- Thừa ≥ 2 dòng: KTN 2, 3, 4; Ví dụ D1, D4; Tự làm D4, D5, tổng hợp. Toàn bộ do `.gian`, không do nguồn.

**Đã sửa** (2 file nguồn, PDF dựng lại vẫn 16 trang, dư 0–7 mm/trang):

- `bai14-tomtat.mjs`: bỏ `d8`. Tham số `k` của `vd`/`cot` và số trong `lines()` của `tl` nay là số dòng 8 mm thật, theo bảng trên:
  - `cot`: câu 1–5 lần lượt 5, 6, 5, 6, 5 (trước: 3 dòng mỗi câu);
  - `vd`: D1 2, D2 4, D3 6, D4 6, D5 8 (trước: 3, 3, 4, 5, 5);
  - `tl`: D1 thêm `lines(1)`, D2 2, D3 3, D4 5, D5 5, tổng hợp 9 (trước: 0, 1, 2, 3, 3, 2);
  - KTN `k`: câu 1 2→1, câu 5 1→2, câu 7 2→1;
  - Thử thách: ★★ `lines(2→3)`, ★★★ `lines(3→5)`. Trang 8 trước dư 31 mm, nay dư 7 mm.
- `bai14.mjs`: `ks` trang Sửa bài từ [3,3,3,2,2] thành **[4,3,3,2,2]**, Sửa bài kiểm tra chương từ [3,3,3,3] thành **[4,3,3,3]**. Mỗi trang dùng một dòng còn trống ở đáy.

**Còn thiếu sau khi sửa: 6 chỗ.** Không còn chỗ trên trang, cần thầy quyết:

1. **Thử thách ★★★ (cần 6, có 5).** Đề xuất: thêm vào đề câu "(giải ngắn: tỉ số thể tích = (R/r)³)" để học sinh gộp bước. Cách khác: ★★ còn 2 dòng, ★★★ lên 6 dòng.
2. **Thử thách ★★ (cần 4, có 3).** Học sinh khá viết gọn được trong 3 dòng, nên chấp nhận.
3. **PhET: Dự đoán alpha, Thấy/vì sao neon (mỗi chỗ thiếu 1).** Nhãn in dài ăn nửa dòng viết. Đề xuất: rút nhãn thành `Rutherford · Dự đoán:` và `Neon · vì sao 20,18 u:`. Cách này không tốn thêm dòng.
4. **Ô Sửa bài câu Phần III (cần 5, có 4).** Đề xuất: in nhãn nhỏ "câu Phần III dùng ô đầu" để học sinh xếp câu dài vào ô 4 dòng. Cách khác: `ks` thành [4,4,3,2] (bỏ một ô).
5. **Làm lại câu sai, câu Phần III (cần 3–4, có 2–3).** Trang 16 chỉ dư 1 mm. Đề xuất: 4 câu, mỗi câu 3 dòng (đổi `[1,2,3,4,5]` thành `[1,2,3,4]` và `lines(3)` ở `bai14.mjs`). Cách khác: ghi "câu Phần III làm vào vở".
6. Dự đoán (trang 1) chỉ đủ khi học sinh ghi chữ cái. Nếu muốn học sinh ghi lí do thì cần 2 dòng, nhưng trang 1 chỉ dư 5 mm, nên giữ nguyên.

**Ghi chú về `.gian`:** dòng lấp đáy trang chia vòng cho các khối trên trang. Vì vậy có câu Kiểm tra nhanh trả lời một dòng mà có tới 4–6 dòng. Nếu muốn dòng thừa dồn về Tự làm hoặc Ví dụ, đặt `data-gian="0"` cho `.ktn` (hoặc bỏ lớp `gian` ở `ktn`). Chỗ trống đáy trang 2–5 khi đó dồn vào cột Cornell hay mục kế tiếp. Thay đổi này chưa làm vì cần thầy chọn.

## Đã xử lý tiếp (18/12, thầy chọn "gộp và sửa nốt")
- Thử thách ★★★: 5 → 6 dòng (★★ giữ 3).
- PhET: rút nhãn ("Rutherford · Dự đoán:", "Neon · Dự đoán:", "Thấy, vì sao 20,18 u:") để nhãn không ăn nửa dòng viết.
- Sửa bài trên lớp: 4 câu, ks [5,3,3,3] (bỏ câu thứ 5 để câu Phần III đủ 4 dòng + Mẹo nhớ, không bị bớt dòng). Sửa bài kiểm tra chương: ks [5,3,3,2].
- Làm lại câu sai: 4 câu × 4 dòng (thay 5 câu × 3).
- Kiểm tra nhanh: dòng lấp đáy trang tối đa +2 mỗi khối (data-gian="2"), phần dư dồn cho khối khác.
- Dự đoán trang 1: giữ 1 dòng (ghi chữ cái A/B/C là đủ; trang 1 chỉ dư 5 mm).
- Bỏ khung ô "Làm lại câu sai" và ô ghi nhớ (chỉ khung mục cần ghi nhớ).
- Kết quả: 16 trang, mọi trang dư 2–22 mm, không tràn; build in ra số dòng từng ô sửa bài để kiểm.
