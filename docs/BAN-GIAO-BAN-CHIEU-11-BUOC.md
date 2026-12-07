# Bàn giao — bản chiếu trên lớp theo trình tự 11 bước (7/12/2026)

Dán khối "Lệnh cho phiên mới" ở cuối vào một phiên Claude Code mới (trên Mac, thư mục `~/Projects/thachlab`).

## Đã xong

- **Mẫu chuẩn** — L11 Bài 20 Điện thế: 17 màn chính (trung bình 15 chữ, tối đa 30) + 3 màn dự phòng, đủ 11 bước.
  - Bản chiếu: https://thachlab.id.vn/dev/tren-lop/l11-dien-the.html
  - Ghi chú dạy: https://thachlab.id.vn/dev/tren-lop/l11-dien-the-ghi-chu.html
  - Nguồn: `content/lesson-samples/l11-dien-the/`
- **Đợt 0** (commit 7dea750cf6, đã deploy 7/12):
  - Cả 25 bài dùng khung chung `scripts/tren-lop/khung.css/js`, có phím G.
  - Script `scripts/tren-lop/chuyen-khung.py` dùng cho bài cũ.
  - `kiem.mjs` kiểm thêm 11 bước (`data-buoc`), phím G, lỗi JS, và in bảng mọi bài bằng `--tat-ca`.
  - Sửa 3 hình chữ nhỏ.
- **Mục lục mọi bản chiếu:** https://thachlab.id.vn/dev/tren-lop

## Tài liệu phiên mới phải đọc (đúng thứ tự)

1. `docs/KE-HOACH-BAN-CHIEU-11-BUOC.md` — kế hoạch: mục 3 là các việc mỗi bài phải làm, mục 4 là các đợt.
2. `.claude/skills/ban-chieu-tren-lop/SKILL.md` — bước 3 (bảng 11 bước, quy ước `.top`/G/`du-phong`/`data-buoc`), bước 5 (kiểm máy).
3. `content/lesson-samples/l11-dien-the/tren-lop.src.html` và `tren-lop-ghi-chu.html` — sao cấu trúc theo đây.

## Còn lại (bảng đo 7/12, chạy lại bằng `node scripts/tren-lop/kiem.mjs --tat-ca`)

| Đợt | Bài | Ghi chú |
|---|---|---|
| 1 | L11: tụ điện, cường độ dòng điện, điện trở–Ohm, nguồn điện, năng lượng–công suất điện, TH đo sđđ pin | nối tiếp Bài 20 |
| 2 | L12 Ch.4: hạt nhân, năng lượng liên kết, phóng xạ, phân hạch–nhiệt hạch, an toàn phóng xạ | |
| 3 | L10: giải bài toán ĐLH, lực cản–lực nâng, ma sát, moment lực, năng lượng–công, TH tổng hợp lực | **lực cản–lực nâng m3a–c và ma sát m3d, m5a–c đang tràn khung (lỗi có từ trước)** |
| 4 | L10 đã có khung (6 bài) + L11 Coulomb | ĐL3 Newton m2a: nhãn "lên thành"/"lên người" sát thanh thành bể |

Cả 24 bài đều "chưa gắn data-buoc". Mỗi bài có 3–11 màn vượt 30 chữ.

## Lưu ý đã trả giá mới biết

- Hình nằm ngang đặt vào cột `.hai` hẹp làm chữ trong hình nhỏ đi. Xem số `kiem.mjs` in ra (tính theo min(cao, rộng)), đừng đoán bằng mắt.
- Đếm kết quả kiểm bằng `--gon`/`--tat-ca`, không grep chuỗi tự đoán. Lần đầu grep "tràn: có" đã bỏ sót 2 bài.
- Màn "học sinh tự làm" phải lấy bài **đã in trong Tập**. Tập đã in nên không thêm ô mới.
- Mỗi phiên làm 2–3 bài rồi `/clear`. Bài 20 làm tay tốn khoảng 250k token.
- Deploy: worktree sạch `.claude/worktrees/deploy-<x>`, `cp .env.local`, `cp -c -R node_modules` (không symlink), `bash scripts/deploy.sh` trong tab terminal. Chờ xong bằng cách dò hash nhánh `deploy`.

## Lệnh cho phiên mới

```
Làm đợt 1 của docs/KE-HOACH-BAN-CHIEU-11-BUOC.md (đọc trước docs/BAN-GIAO-BAN-CHIEU-11-BUOC.md):
đưa 6 bản chiếu L11 về trình tự 11 bước theo mục 3 kế hoạch, mẫu chuẩn content/lesson-samples/l11-dien-the/.
Thứ tự: l11-tu-dien, l11-cuong-do-dong-dien, l11-dien-tro-dinh-luat-ohm, l11-nguon-dien,
l11-nang-luong-cong-suat-dien, l11-thuc-hanh-do-sdd-pin.
Mỗi bài: kiem.mjs báo 11 bước "đủ", 0 màn > 30 chữ, không tràn, hình ≥ 0,7, 0 lỗi JS;
kiem-code soát số liệu màn tự làm + hình; commit riêng từng bài. Làm 2–3 bài thì báo, cuối đợt deploy.
```

Đợt 2–4: thay số đợt và danh sách bài theo bảng trên. Bốn đợt độc lập, chạy song song được (mỗi phiên một worktree, không sửa `scripts/tren-lop/*`).
