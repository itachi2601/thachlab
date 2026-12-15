---
name: cham-cnctm2
description: Chấm bài thi/kiểm tra Công nghệ chế tạo máy 2 (CNCTM2, lập quy trình công nghệ viết tay) từ ảnh chụp HEIC — đối chiếu đúng bản đề đã phát, lập đáp án + barem, nhận diện SV, agent chấm từng bài, xuất bảng điểm Excel + lỗi chung. Dùng khi thầy nói "chấm bài CNCTM 2", "chấm thi lại công nghệ 2", "làm đáp án và chấm", "/cham-cnctm2". Chạy trên Mac.
---

# Chấm bài CNCTM2 (lập quy trình công nghệ)

Đi cùng skill `de-thi-cnctm` (soạn đề + đáp án). Kho đề: `~/Documents/CTTC/2 - Đề thi và Điểm/Đề thi - Đáp án/<năm>/CNCTM2/` (`nguon-de-N/dap-an.md`).
Thư mục chấm: `~/Documents/CTTC/2 - Đề thi và Điểm/Cham-bai-hang-loat/<đợt>/` — nằm ngoài repo, có tên SV: **không commit bảng điểm, ảnh, CSV vào git.**
Tiền lệ đầy đủ: `Cham-bai-hang-loat/Bài kiểm tra công nghệ 2/` (README, barem gối đỡ trục 13/11, thanh truyền–càng đảo 24/11, bảng điểm 3 sheet, `loi-chung*.md`, ABET).

## 0. Quy chế (bắt buộc)
Đối chiếu `docs/QUY-CHE-CHAM-DIEM-CTTC.md`: làm tròn **1 chữ số** (QC 4.1a), xếp loại Điều 8.4, không điểm cộng. Đợt thi chính 11/2026 làm tròn lên mốc 0,5 (trước khi thầy chốt quy chế 10/12) — khác cách cũ thì nêu trong báo cáo để thầy chọn; script có `--tron 0.5`.

## 1. Đúng bản đề đã phát (lỗi dễ mắc nhất)
Đề trong thư mục chấm có thể là **bản in sớm**, khác bản kho đã sửa (Ra, nhám chung, lượng dư, kích thước phôi). Không lấy đáp án kho chấm thẳng.
```bash
pdftotext -layout "<đề đã phát>.pdf" /tmp/a.txt; pdftotext -layout "<đề kho>.pdf" /tmp/b.txt; diff /tmp/a.txt /tmp/b.txt
```
Có khác → render trang bản vẽ (`pdftoppm -r 80 -png -f 2 -l 3`), xem, ghi bảng "bản đã phát ↔ bản kho" ở đầu file đáp án và sửa đáp án theo bản đã phát (Ra 0,8 → thêm mài/doa tinh; Ra 3,2 mặt đầu → bán tinh; kích thước phôi → lỗ đúc to/nhỏ).

## 2. Đáp án + barem
Viết `dap-an-barem-<đợt>.md` trong thư mục chấm. Khung lấy từ đáp án kho (`nguon-de-N/dap-an.md`) + barem tiền lệ. **Điểm từng cột lấy theo bảng trên bìa đề** (đề thi chính 11/2026: 1·3·1·4·1; đề 3–4: 1·4·1·3·1). Nếu khác 1·4·1·3·1 thì sửa mảng `MUC` trong `xuat-bang-diem.mjs`.
Nguyên tắc giữ qua các đợt (thầy chốt 12–13/11, 24/11/2026):
- Thô và tinh mặt chính xác tách NC riêng; mặt chỉ Ra 3,2–Rz 40 không dung sai hình học được làm cùng NC.
- Cột Chuẩn trống → suy từ ký hiệu định vị trên sơ đồ.
- Không chấm cột Dao, Đồ gá, Dụng cụ đo, Chế độ cắt, Bậc thợ; NC chuẩn bị phôi không cộng không trừ.
- Lỗ đúc sẵn không khoan; lỗ đặc phải khoan trước.
- Sơ đồ chấm 4 ý: định vị · kẹp · chuyển động · bề mặt tô đậm + KT/Ra. Siêu định vị mất ý định vị.
- **Lỗ H7 và trụ k6: chỉ cần tiện thô → tiện tinh** (thầy chốt 15/12/2026), kể cả khi bản vẽ ghi Ra 0,8; mài/doa tinh là phương án nâng cao, không trừ điểm khi thiếu.
- Mã lỗi L1–L13 giữ số như cũ (để so ABET); mã mới đánh tiếp L14…
- Mục "Phương án khác vẫn đủ điểm" phải có (CNC một lần gá, mài thay tiện tinh, chuẩn ngoài trước…).
Thầy chưa duyệt barem thì vẫn chấm, nhưng báo rõ "barem chưa duyệt".

## 3. Ảnh → nhận diện SV
```bash
mkdir -p $SCR/img; cd "<thư mục ảnh>"; for f in *.HEIC; do sips -s format jpeg -Z 1800 "$f" --out $SCR/img/${f%.HEIC}.jpg >/dev/null; done
```
($SCR = scratchpad phiên.) Xuất danh sách lớp ra TSV bằng `xlsx` (node), rồi giao agent `nhap-du-lieu-hoc-sinh` đọc ảnh → `phan-loai.csv` (Ảnh, STT, Họ tên, MSSV, Đề, Trang/NC, Độ tin cậy, Chữ đọc được, Ghi chú). SV thi lại có thể ngoài danh sách lớp. Ảnh số bị nhảy (thiếu IMG) → ghi cảnh báo "có thể thiếu tờ".
Phiên chính **không đọc ảnh bài làm** (token): chỉ đọc CSV.

## 4. Chấm
Mỗi SV một agent `general-purpose` (Opus nếu ≤ 10 bài hoặc chấm thử; Sonnet khi chấm hàng loạt theo barem đã chốt), chạy song song. Brief mỗi agent gồm: đường dẫn ảnh của SV đó (đúng thứ tự trang), đường dẫn file đáp án + barem, đề số mấy, và yêu cầu ghi `$SCR/cham/<STT>-<tên-không-dấu>.json`:
```json
{"stt":"", "ho_ten":"", "mssv":"", "de":"Đề 03 Bạc có vai", "anh":["IMG_…"],
 "d1":0, "d2":0, "d3":0, "d4":0, "d5":0,
 "ly_do":{"d1":"từng tiêu chí: đạt/max","d2":"…","d3":"…","d4":"từng sơ đồ","d5":"…"},
 "tom_tat":"I – … \nII – … (mỗi NC một dòng: nội dung · chuẩn · máy · sơ đồ)",
 "nhan_xet":"≤ 20 chữ", "co":"Thầy xem lại | PA khác | ''", "ma_loi":["L5","L11"], "canh_bao":""}
```
Agent phải: chép tóm tắt từng NC trước khi cho điểm; mỗi tiêu chí barem ghi điểm/tối đa; chữ không đọc được ghi rõ, không đoán; điểm mục không vượt tối đa.

## 5. Kiểm và xuất
1. Phiên chính đọc các JSON: tổng mục khớp, bài cùng lỗi lạ / cùng câu chữ → cờ nghi chép; điểm 4,5–5,4 → cờ sát ngưỡng.
2. Chấm thử ≥ 1 bài trùng với bài thầy đã chấm tay (nếu có) để hiệu chỉnh.
3. Xuất:
```bash
node .claude/skills/cham-cnctm2/xuat-bang-diem.mjs $SCR/cham "<thư mục chấm>/ket-qua/bang-diem-<đợt>.xlsx"
```
   Chạy từ checkout có `node_modules` (worktree không có thì script tự tìm `~/Projects/thachlab`). Exit 2 = điểm mục ngoài khoảng.
4. Viết `ket-qua/loi-chung-<đợt>.md`: tỉ lệ mắc từng mã lỗi, bề mặt hay bỏ sót, 3–5 điểm chữa bài trên lớp.
5. Báo thầy: bảng điểm từng SV (tên · đề · điểm · cờ), điểm cần thầy quyết (barem chưa duyệt, làm tròn, PA khác), link file.

## Nhật ký rút kinh nghiệm
- 2026-12-15 · Thi lại đề 3–4: đề phát cho SV là bản 30/11 (lỗ/trụ Ra 0,8, mặt đầu Ra 3,2, phôi lỗ Ø34/Ø26), đáp án kho là bản đã sửa (Ra 1,6, Rz 40) → luôn diff bản đề đã phát với bản kho trước khi dùng đáp án kho (mục 1).
- 2026-12-15 · 3/7 SV ghi kích thước phôi khớp bản KHO (Ø24/Ø34/72, 77/21) chứ không khớp PDF trong thư mục chấm → PDF trong thư mục chấm chưa chắc là bản đã in; đối chiếu số SV chép từ lồng phôi rồi hỏi thầy bản nào đã phát TRƯỚC khi chấm các tiêu chí Ra.
- 2026-12-15 · Agent nhận diện (haiku) gán sai trang không header (5485 của Khang gán cho Lâm) → brief agent chấm luôn kèm "trang nghi ngờ + ảnh của SV kề" để so nét chữ, mạch số NC; phiên chính đối chiếu hai agent trước khi xuất.
- 2026-12-15 · Barem đòi mài/doa tinh cho Ra 0,8 → thầy: tiện tinh là đủ; chấm lại 7 bài, mỗi bài +0 → +0,7. Barem mới bỏ L14 và dòng sơ đồ "Mài".
