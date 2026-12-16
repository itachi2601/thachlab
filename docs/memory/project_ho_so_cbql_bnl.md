---
name: project-ho-so-cbql-bnl
description: Hồ sơ cá nhân bổ nhiệm lại Phó Trưởng BM (CBQL-BNL) — công cụ điền 5 mẫu Word, dữ liệu đã điền, còn chờ gia đình + tài sản
metadata:
  type: project
---

**Mục tiêu:** bộ hồ sơ cá nhân theo "Thông báo về công tác cán bộ 10.26" (5 mẫu: 01 tự nhận xét, 02 SYLL 2C-BNV/2008, 03 cam đoan quan hệ nước ngoài, 04 lý lịch 367-QĐ/TW, 05 kê khai tài sản NĐ 164/2026) + nhận xét nơi cư trú mẫu 221 (chưa có mẫu, lấy ở chi bộ khu phố/phường Xóm Chiếu). Hạn nộp trên thông báo: trước 2026-12-09 — đã qua; QĐ bổ nhiệm lại ký 2026-11-30, hiệu lực 2026-12-01.

**Vị trí (ngoài repo, không commit):** `/Users/MAC/Documents/CTTC/5 - Hồ sơ cá nhân/Hồ sơ cá nhân CBQL-BNL/`
- `_cong-cu/dien_ho_so.py` — điền mẫu `_cong-cu/mau-docx/` → `Đã làm/`. Chạy trong `_cong-cu`: `.venv/bin/python dien_ho_so.py du-lieu-ho-so.json`; `--phieu` dựng lại `00. Phiếu điền thông tin còn thiếu.html` từ `phieu-dien.template.html` + `du-lieu-mac-dinh.json`.
- **Dữ liệu thật: `_cong-cu/du-lieu-ho-so.json`** (thầy xuất từ phiếu 2026-12-15, Claude bổ sung). `du-lieu-mac-dinh.json` chỉ là bản mặc định cũ.
- Phiếu HTML: mặc định chỉ hiện ô thiếu; dữ liệu ở localStorage — điền tiếp phải bấm "Mở file dữ liệu" chọn `du-lieu-ho-so.json`, không thì lần lưu sau mất phần cha mẹ/văn bằng Claude thêm. Mở bằng Safari/Chrome (trình xem trong app không chạy JS).

**Đã chốt 2026-12-15:**
- Quê quán theo CCCD: Phường Xóm Chiếu, TP. HCM (lý lịch Đảng 2023 ghi Quảng Nam → thầy báo chi bộ đính chính). Nơi sinh = nơi đăng ký khai sinh trên CCCD. Không ghi cấp huyện (sau 2025-07-01); script có hàm `bo_cap_huyen`.
- Ngày sinh 26/01/1989. Mã ngạch V.09.02.03, PC chức vụ 0,20. Quản lý nhà nước: Chưa qua bồi dưỡng. Ngoại ngữ: Tiếng Anh bậc 4 (B2).
- Bảng đào tạo 7 dòng: kỹ sư, CC sư phạm bậc 2, Anh B, thạc sĩ, B2 (ĐHSP TP.HCM 01/2019), QPAN đối tượng 4 (TT BDCT Q1, 10/2020), BD chức danh nghề nghiệp GDNN (ĐH SPKT Vinh 03–07/2025).
- Cha, mẹ: họ tên, ngày sinh, quê quán, CCCD, nơi ở lấy từ ảnh CCCD (số CCCD chỉ nằm trong JSON).

**Còn chờ thầy gửi:**
- Số sổ BHXH; phụ cấp khác (thâm niên…%); tháng bắt đầu học CC sư phạm.
- Cha, mẹ: nơi sinh, nghề nghiệp trước/sau 1975, hiện nay làm gì.
- Vợ/con/anh chị em ruột/cha mẹ vợ — đang trống hoàn toàn (ô "không có vợ/chồng" chưa tick).
- Tài sản (mẫu 05): mới có tiền cho vay 600 triệu (cần ghi cho ai vay, minh chứng); nhà, xe, tiết kiệm, thu nhập; tick "đã kê đủ" để mục trống in "Không có".
- Sau mỗi lần bổ sung: chạy lại script, quét ô còn dấu chấm trong `Đã làm/`.

**Sức khoẻ (cập nhật 2026-12-16):** khám định kỳ 18/09/2026 tại BV Nhân dân Gia Định (ảnh HEIC ở `5 - Hồ sơ cá nhân/hồ sơ sức khoẻ 2026/`): phân loại Loại I, 160 cm, 52 kg, BMI 20,3, HA 106/72; mọi xét nghiệm trong khoảng tham chiếu (acid uric 409/416, creatinine 101/106 sát ngưỡng). Giấy khám không ghi nhóm máu, giữ O. Đã ghi "Tốt (Loại I)", 52 kg vào `du-lieu-ho-so.json` (dựng lại 5 mẫu) và `16122026_…_2c_TT06.docx` (trước ghi 53 kg; bản gốc lưu tạm ở scratchpad).
