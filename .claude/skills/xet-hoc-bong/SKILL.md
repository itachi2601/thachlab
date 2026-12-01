---
name: xet-hoc-bong
description: Xét học bổng cho sinh viên từ Google Sheet đơn đăng ký — lọc điều kiện, chấm 6 tiêu chí thang 100 (hoàn cảnh, khu vực, học tập, thành tích, rèn luyện, động lực), xếp hạng, lý giải từng em, xuất Excel có công thức chỉnh trọng số. Dùng khi thầy nói "xét học bổng", "chấm điểm học bổng", "xếp hạng danh sách học bổng", "/xet-hoc-bong".
---

# Xét học bổng sinh viên (Cao Thắng)

Việc tư vấn, không đụng schema thachlab. Dữ liệu định danh sinh viên chỉ đi qua Claude, không gửi dịch vụ ngoài. Làm lần đầu cho "Học bổng Công ty Linh Phong 2026" (30/11/2026, 42 hồ sơ, 14 suất).

## Quy trình

1. **Đọc Sheet** bằng connector Google Sheets (`ToolSearch select:mcp__...__get_spreadsheet,get_values`). Ưu tiên tab đã dọn trùng (`TH (3)`), không đọc tab form thô. "Permission denied" → nhờ thầy chia sẻ file cho tài khoản đã kết nối hoặc dán nội dung; đừng thử lại.
2. **Hỏi 2 điều nếu chưa rõ**: số suất, và điều kiện đợt này (TB tối thiểu, rèn luyện tối thiểu, có bắt buộc cam kết với công ty tài trợ không). Không hỏi thêm gì khác, tự chấm.
3. **Loại trước khi chấm**: TB < 6.5; rèn luyện dưới Tốt; bị kỷ luật; đã nhận học bổng khác (thầy sẽ báo, ví dụ Acecook — đánh "x" ở cột Loại trừ, vẫn giữ dòng để thầy thấy); nộp trùng đơn → gộp một.
4. **Chấm 6 tiêu chí** (thang 100). Đọc kỹ từng đơn, không chấm theo ấn tượng.
5. **Xếp hạng**; cùng điểm thì em có Hoàn cảnh cao hơn xếp trước (quỹ ưu tiên hỗ trợ khó khăn).
6. **Báo cáo + xuất Excel** (mục dưới). Ghi vào Sheet chỉ khi tài khoản có quyền sửa và thầy bảo; nếu không thì giao file .xlsx, nói rõ Sheet chưa được ghi.

## Bước 0: bám thông báo của đợt (thầy chốt 1/12/2026)

Trước khi chấm, **đọc Thông báo xét học bổng của đợt** (thầy thường để trong `~/Documents/CTTC/4 - Quản lý bộ môn/Học bổng sinh viên/`, kèm file xlsx tổng hợp). Tiêu chí chấm phải bám từng ý ở mục "Đối tượng và tiêu chí xét chọn"; ý nào có trong thông báo thì thành một tiêu chí có điểm, ý nào không có thì không chấm (bản đầu có "Khu vực" và "Động lực" nhưng thông báo không nhắc nên bỏ: khoảng cách xa gộp vào Hoàn cảnh, tối đa +2). Lấy **số suất và giá trị suất từ thông báo** (Linh Phong 2026: 14 suất × 5 triệu), không tự đặt. Điều kiện bắt buộc trong thông báo (chưa nhận học bổng năm nay, hồ sơ viết tay có chữ ký, chấp hành nội quy) là cổng loại/trừ điểm, không phải tiêu chí.

Bộ trọng số bám thông báo Linh Phong 2026 (7 tiêu chí, thang 100): Hoàn cảnh 30 · Ý chí vượt khó 10 · Học tập 20 · Rèn luyện, nội quy 5 · Hoạt động học thuật, phong trào 15 · Rèn luyện chuyên môn, kỹ năng nghề 15 · Hồ sơ, minh chứng 5. Học tập quy đổi: ≥9.0→20; 8.5–8.99→18; 8.0–8.49→15; 7.5–7.99→12; 7.0–7.49→9; <7.0→6; tạm tính XS 16, Giỏi 13. Hồ sơ: đơn + bảng điểm đủ 2 (đơn đánh máy 1), giấy tờ hoàn cảnh +2, minh chứng thành tích +1. Chi tiết từng mức: tab "Cách chấm" của file Excel. Thang 6 tiêu chí ở dưới là bản tổng quát dùng khi thông báo không nêu ý nào cụ thể.

## Sinh viên năm nhất chưa có điểm (thầy chốt 1/12/2026)

Dùng kết quả đầu vào thay điểm cao đẳng, **tối đa 18/20** (thang 6 tiêu chí: tối đa 22/25) để không vượt em năm 2 có điểm thật. Mỗi em ghi "Học tập tạm tính theo <nguồn>".

- **Học tập** — lấy nguồn đầu tiên có được: (1) điểm HK1 đã có, kể cả một phần (giữa kỳ, môn đã thi) → quy đổi như thang chính; (2) điểm thi TN THPT, TB các môn xét tuyển; (3) TB học bạ lớp 12 (hệ 9+/trung cấp: TB lớp 9 hoặc TB trung cấp); (4) chỉ có xếp loại tự khai → XS 16, Giỏi 13. Quy đổi (2)(3): ≥8.5→18; 8.0–8.49→15; 7.0–7.99→12; 6.0–6.99→9; <6.0→6.
- **Hoạt động học thuật, phong trào**: HSG tỉnh/quốc gia, KHKT, Olympic, cán bộ Đoàn/lớp ở THPT — **hạ một bậc** so với giải cùng cấp ở cao đẳng; cộng hoạt động Khoa từ đầu năm (CLB, tình nguyện, cuộc thi).
- **Chuyên môn, kỹ năng nghề**: đã học nghề/chứng chỉ (hàn, tiện, AutoCAD), sản phẩm KHKT liên quan cơ khí, làm thêm đúng nghề; không có → 0, không suy đoán.
- **Rèn luyện**: hạnh kiểm lớp 12 (Tốt → 4); có điểm rèn luyện HK1 do GVCN cho thì dùng điểm đó.
- **Hồ sơ**: học bạ, giấy chứng nhận tốt nghiệp hoặc giấy báo trúng tuyển tính như bảng điểm.
- Hoàn cảnh, Vượt khó: chấm như mọi em.
- Cả nhóm năm nhất chỉ có xếp loại tự khai mà rơi vào sát ngưỡng suất → báo thầy xin học bạ/điểm thi THPT trước khi chốt. Cách thay thế (xếp riêng nhóm năm nhất theo thứ hạng trong nhóm) chỉ dùng khi thầy chọn.

## Thang chấm (tổng quát, 6 tiêu chí)

| Tiêu chí | Tối đa | Cách chấm |
|---|---|---|
| Hoàn cảnh gia đình | 30 | Hộ nghèo/cận nghèo, mồ côi, cha mẹ mất sức lao động, bệnh nặng: 27–30. Thu nhập bấp bênh, thất nghiệp, nợ nần, nhiều con đi học: 20–26. "Khó khăn" chung chung: 12–19. Tự ghi "bình thường": 5–11. Bỏ trống: 0. Có giấy xác nhận thì giữ điểm; chỉ khai miệng thì chấm thận trọng |
| Khu vực / chi phí sinh hoạt | 10 | Theo khoảng cách nhà–trường: tỉnh xa (Gia Lai, Nghệ An, Quảng Ngãi): 10; Tây Nam Bộ, Tây Nguyên, Cà Mau: 7–9; Đồng Nai, Vĩnh Long, Lâm Đồng: 5–9; ngoại thành, Tây Ninh: 4–6; nội thành gần trường: 2–3. Ước lượng, chưa đối chiếu tên hành chính sau sáp nhập |
| Học tập | 25 | TB ≥9.0: 25; 8.5–8.99: 22; 8.0–8.49: 19; 7.5–7.99: 16; 7.0–7.49: 13; <7.0: 10. Chưa có điểm số: xem mục "Sinh viên năm nhất chưa có điểm"; chỉ có xếp loại tự khai thì tạm Xuất sắc 20, Giỏi 17 và **đánh dấu "Học tập tạm tính"** |
| Thành tích / hoạt động | 20 | Quốc tế/quốc gia: 17–20; cấp tỉnh, nghiên cứu có sản phẩm: 12–16; cấp trường, đội tuyển, học bổng khuyến khích: 6–11; chỉ tham gia: 2–5; không: 0 |
| Rèn luyện | 5 | Xuất sắc 5, Tốt 4, Khá 3 |
| Động lực / kế hoạch dùng tiền | 10 | Nêu cụ thể mua gì, mục tiêu nghề: 8–10; có nêu nhưng chung: 5–7; rất ngắn: 1–4 |

Hai bộ trọng số thay thế (thứ tự HC/KV/HT/TT/RL/ĐL): nghiêng hoàn cảnh 40/10/20/15/5/10; nghiêng năng lực 20/5/30/30/5/10. Mặc định dùng 30/10/25/20/5/10, thầy muốn đổi thì chỉnh trong Excel.

## Việc phải soát khi đọc dữ liệu (lỗi thường gặp)

- Hai dòng cùng tên/SĐT (nộp đơn lần 2) → chỉ tính một, ghi chú.
- Ngày sinh vô lý (năm 2026), điểm rèn luyện lẫn chữ/số, TB không khớp xếp loại (8.9 mà "Khá"), mục hoàn cảnh bỏ trống → ghi vào cột Lưu ý, không tự sửa.
- Sinh viên lớn tuổi hơn mặt bằng chung (sinh 1997, 2001) → ghi chú, quyết định là của thầy.
- Giấy tờ hoàn cảnh: đếm bao nhiêu em có (cột "(3) Giấy tờ minh chứng hoàn cảnh"). Phần lớn chỉ khai miệng → nói rõ để thầy xin bổ sung trước khi chốt.
- Điểm Hoàn cảnh, Khu vực, Động lực là đánh giá của người chấm → ước lượng; từ hạng ~2–12 thường chênh chỉ ~10 điểm, thứ tự nhạy với trọng số. Nói rõ, và nêu cặp hòa điểm sát ngưỡng.
- Tên đúng như trong đơn (có em tên giống nhau khác khoá) — ghi thêm năm sinh/lớp khi cần.

## Đầu ra

Báo cáo gồm: (1) một câu nêu quy tắc đồng hạng; (2) bảng top N (Hạng, Sinh viên, Tổng); (3) một dòng nhắc thứ tự điểm thành phần: Hoàn cảnh /30, Khu vực /10, Học tập /25, Thành tích /20, Rèn luyện /5, Động lực /10; (4) **lý giải từng em**; (5) mục "Lưu ý khi dùng bảng này". Thầy hay nhờ thêm: "lấy top 16 xếp lại kèm lý giải", loại em đã nhận học bổng khác rồi xếp lại.

### Cách viết lý giải từng em (thầy chốt 1/12/2026: phải ghi rõ như bản mẫu này)

Mỗi em một đoạn, đánh số theo hạng, tên đậm kèm tổng trong ngoặc. **Đủ cả 6 tiêu chí, theo đúng thứ tự trên, mỗi tiêu chí: tên + điểm + "vì" + dữ kiện lấy từ đơn** (số liệu, tên giải, nghề cha mẹ, tên tỉnh, có/không giấy tờ). Không viết kiểu "hoàn cảnh khó, điểm cao". Tiêu chí không có gì thì ghi điểm và "0"/"không có". Điểm chấm tạm hoặc thiếu dữ kiện phải nói thẳng trong đoạn ("tạm tính", "chưa giấy tờ", "mô tả ngắn").

Mẫu (giữ đúng giọng và mức chi tiết):

> **1. Trần Tiến Đạt (79).** Hoàn cảnh 22 vì nhà 5 người, cha làm rẫy và mẹ buôn cá đều thu nhập bấp bênh, anh học đại học, em lớp 3, em tự làm thêm (chưa có giấy tờ). Khu vực 7 vì ở Đồng Nai xa trường. Học tập 25 (TB 9.09). Thành tích 12 (danh hiệu Xuất sắc toàn ngành Sửa chữa cơ khí K2025). Rèn luyện 4 (Tốt). Động lực 9 vì kế hoạch dùng tiền rõ ràng (tài liệu, dụng cụ).

Quy tắc con:
- Hoàn cảnh: nêu ai kiếm tiền, ai không làm được, số người phải nuôi, **có giấy tờ hay chưa**.
- Học tập: ghi con số TB; nhóm tạm tính ghi "(tạm tính vì chưa có điểm số)"; TB <7.0 ghi rõ "mức thấp/thấp nhất trong top".
- Thành tích: liệt kê tên giải thật, nói rõ nếu chưa biết hạng.
- Động lực: một vế lý do ("viết quá ngắn", "kế hoạch mua linh kiện, giảm giờ làm thêm").
- Điểm lệch sự thật dễ gây hiểu nhầm (sinh 1997, ngày sinh sai, 2 đơn trùng) thì thêm một câu cuối đoạn.
- Cùng nội dung phải có trong tab "Lý giải từng em" của Excel: mỗi ô `N điểm: <dữ kiện>` đủ ý như trên, không rút gọn thành vài chữ.

Đủ 42 em thì viết đoạn cho top N trong báo cáo, còn tab Excel viết cho **tất cả**.

**File Excel** (openpyxl; không có sẵn → `python3 -m venv v && v/bin/pip install openpyxl`; file đặt trong thư mục scratchpad rồi `SendUserFile`, display attach) gồm 3 tab:
1. **Chấm điểm**: hàng "Trọng số gốc" (D3:I3) và "Trọng số mới" (D4:I4, ô vàng sửa được); bảng từ hàng 7: STT, Họ tên, Ghi chú, 6 cột điểm, **Tổng** `=ROUND(SUMPRODUCT(D7:I7/$D$3:$I$3,$D$4:$I$4),1)`, **Loại trừ** (gõ "x"), **Hạng** `=IF(K7<>"","Loại",COUNTIFS(J,">"&J7,K,"")+COUNTIFS(J,J7,D,">"&D7,K,"")+1)` (cùng điểm → Hoàn cảnh cao hơn trước). Tô xám dòng loại, tô xanh 16 hạng đầu. Đóng băng hàng 6 và cột C.
2. **Lý giải từng em**: mỗi ô `='Chấm điểm'!D7&" điểm: <lý do>"` (nháy kép trong lý do phải nhân đôi) để đổi điểm thì lý giải theo; cột Lưu ý.
3. **Cách chấm**: bảng thang trên, điều kiện loại, cách xếp hạng, lưu ý.

Công thức chưa mở thử bằng Excel/Sheets thì nói thẳng "chưa kiểm". Đưa vào Sheet: File → Import → Insert new sheet(s).

## Nhật ký rút kinh nghiệm

- 2026-12-01 · Chấm xong mới được thầy chỉ ra phải bám Thông báo: bản đầu tự đặt Khu vực/Động lực (thông báo không có), bỏ sót "hoạt động Khoa/Trường" và "huấn luyện kỹ năng nghề", và xếp top 16 trong khi thông báo ghi 14 suất → mở thông báo trước, lấy số suất và tiêu chí từ đó rồi mới chọn trọng số.

- 2026-11-30 · Sheet gốc chỉ cho tài khoản kết nối quyền xem, ghi "Permission denied" → đừng hứa "thêm tab vào Sheet"; kiểm quyền (thử một lệnh ghi nhỏ) hoặc nói ngay sẽ giao .xlsx.
- 2026-11-30 · Context bị nén giữa chừng làm mất lý do chấm của các em ngoài top 16 → lưu bảng điểm (tuple tên/6 điểm/cờ) ra file trong scratchpad ngay sau khi chấm, và viết lý giải từng em vào file luôn, đừng để trong lời giải thích.
- 2026-11-30 · Thầy báo thêm em đã có học bổng khác sau khi xếp → dựng cột "Loại trừ" ngay từ đầu để loại/đưa em kế tiếp vào mà không phải tính lại.
