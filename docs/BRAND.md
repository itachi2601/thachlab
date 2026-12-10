# ThachLab — Bộ nhận diện thương hiệu

**ThachLab** là lớp học Vật lí THPT trực tuyến của thầy Ngô Diệu Thạch (thachlab.id.vn): bài lý thuyết tương tác, bài tập mẫu giải từng bước, kiểm tra tự chấm, phụ đạo theo chủ đề. Người dùng chính là học sinh 14–18 tuổi; thứ yếu là phụ huynh 45–60 tuổi và giáo viên/trợ giảng.

Khẩu hiệu: **Vật lý không chỉ là công thức.**
Lời hứa (mô tả trang): *Học Vật lý THPT cùng thầy Thạch: hiểu bản chất, không học vẹt.*

Ba tính cách: **Rõ ràng** (một ý một lúc, không trang trí thừa) · **Có căn cứ** (mọi quy tắc thiết kế dẫn nghiên cứu, mọi màu có số đo tương phản) · **Ấm mà nghiêm** (thân thiện với học sinh, nhưng là một lớp học thật, không phải trò chơi).

Nguồn sự thật trong mã: `app/globals.css` (token màu, bo góc, font), `app/fonts.ts`, `public/brand/`. Quy tắc gốc: `docs/QUY-TAC-THIET-KE.md` (học sinh, mã N/C/M/B/H/V/D/L/E), `docs/QUY-TAC-THIET-KE-PHU-HUYNH.md` (P1–P21), `docs/UI.md`, `docs/MAU-NEN-SANG.md`.

---

## 1. Logo

**Biểu tượng (mark):** ô vuông bo góc lớn (rx = 116/512 ≈ 23%) phủ chuyển sắc xanh `brand-blue` → tím `brand-violet`. Bên trong là chữ **T** trắng (thanh ngang dày 34, thân 22) treo một **con lắc**: cung nét chấm là quỹ đạo dao động — tâm cung đúng ở điểm treo (256, 112), bán kính bằng chiều dài dây 266, biên độ ±35° — quả nặng tròn `brand-cyan` nằm trên cung. Hình phải đúng vật lí: không vẽ cung lệch tâm. Đọc là "T" của Thạch và là một thí nghiệm Vật lí — đúng tinh thần "Lab".

**Chữ (wordmark):** `Thach` + `Lab`, Be Vietnam Pro 800, viết liền, hoa T và L. "Lab" luôn khác màu với "Thach".

| Phiên bản | Dùng khi | File |
|---|---|---|
| Biểu tượng | ảnh đại diện mạng xã hội, góc slide, mọi chỗ ≥ 64px | `public/brand/logo-mark.svg` |
| Biểu tượng cỡ nhỏ | favicon, chân trang, mọi chỗ ≤ 48px (bỏ cung chấm, nét dày hơn) | `public/brand/logo-mark-nho.svg` → `app/favicon.ico` qua `node scripts/gen-favicon.mjs` |
| Logo nền sáng | **mặc định** — web, tài liệu, slide nền trắng | `public/brand/logo-nen-sang.svg` (chữ `ink`, "Lab" `cyan` `#0e7490`) |
| Logo nền tối | chế độ tối, slide/clip nền tối | `public/brand/logo.svg` (chữ `#f1f5f9`, "Lab" `#22d3ee`) |
| Đơn sắc | sách in đen–trắng, ruột tập, khắc, đóng dấu | `public/brand/logo-don-sac.svg` (`currentColor`) |

Quy tắc dùng logo:
- **Khoảng trống quanh logo** ≥ ¼ chiều cao biểu tượng ở mọi phía.
- **Cỡ tối thiểu:** bản đầy đủ 64px; dưới đó dùng bản cỡ nhỏ (tới 16px); in ≥ 8 mm; logo đầy đủ 120px / 30 mm. Nhỏ hơn thì chỉ dùng biểu tượng.
- **Không:** đổi màu chuyển sắc, kéo méo, xoay, thêm bóng/viền, đặt logo màu lên ảnh rối, viết "Thachlab"/"THACHLAB"/"Thach Lab" trong văn bản (luôn là **ThachLab**).
- Chữ trong SVG đang là `<text>` (cần font Be Vietnam Pro). Khi đưa đi in hoặc gửi bên ngoài, xuất sang đường nét (outline) trước.

## 2. Màu

Kỷ luật màu (M3): **một màu nhấn** cho mọi thứ bấm được (`primary`), **ba màu trạng thái** (`ok`, `warn`, `danger`), còn lại trung tính. Màu bão hoà chỉ để báo đúng/sai, không để trang trí. Nền sáng là mặc định toàn site (M1, P5); nền tối là tuỳ chọn người dùng tự bật.

- **Màu thương hiệu** `brand-blue` `#2563eb`, `brand-violet` `#8b5cf6`, `brand-cyan` `#22d3ee` chỉ sống trong logo, ảnh bìa, thumbnail, slide tiêu đề. Không dùng làm màu chữ trên nền trắng (`brand-cyan` chỉ 1,8:1).
- **Màu giao diện** là các token trong bảng Tokens. Chữ thân `ink` (16,6:1), chữ phụ `muted` (7,1:1), nhấn `primary` `#1d4ed8` (nút đặc với chữ trắng 6,7:1).
- **Phụ huynh** (`.parent-page`): nền ấm `parent-bg`, chữ phụ `parent-muted` đạt AAA 7:1 (P2).
- **Dịu mắt**: nền kem `dim-bg`, chữ `dim-ink`.
- `cyan`, `violet`, `accent` chỉ cho nhãn chuyên đề/chương, không tô mảng lớn.
- Không chữ chuyển sắc (`background-clip:text`) trong giao diện; chuyển sắc chỉ có trong biểu tượng.

Đo lại khi đổi màu: `npm run check:a11y` hoặc `node scripts/check-a11y.mjs '#chữ' '#nền'`.

## 3. Chữ

| Họ | Font | Dùng cho |
|---|---|---|
| display | **Be Vietnam Pro** 400/600/700/800 | logo, tiêu đề, số lớn, ô điều hướng |
| body | **Inter** 400/500/600 | thân bài, nút, nhãn |
| mono | **JetBrains Mono** 400 | mã, mốc thời gian, nhãn nhỏ kiểu "eyebrow" |
| exam | **Tinos** (cùng số đo Times New Roman) 400/700 | chỉ vùng đề thi `.exam-paper`, để ngắt dòng như đề giấy |

Cả bốn đều có bộ dấu tiếng Việt đầy đủ (subset `vietnamese`). Sàn cỡ chữ: nhãn 12px · chữ đọc được 14px · ô nhập ≥16px (iOS) · thân bài học/đề 16–18px, giãn dòng 1,65–1,75 (C1). Tài liệu in của thầy dàn trang bằng `_tools/trang-mau-sach/sach_mau.py`.

## 4. Hình khối, khoảng cách, đích chạm

- Ba mức bo góc (B3): `radius-ui-sm` 8px (chip, ô nhỏ) · `radius-ui-md` 14px (nút chính, thẻ, ô nhập) · `radius-ui-pill` (chỉ chip trạng thái, avatar).
- Lưới 4px của Tailwind; thẻ đệm 16–24px.
- Đích chạm ≥ 44px cho học sinh (D2), ≥ 48px cho phụ huynh (P4).
- Bóng đổ gần như không có: một lớp `shadow-card` rất nhẹ; tách khối bằng viền `line` thay vì bóng.
- Không gradient, quầng sáng, blur ở vùng đọc và làm bài (M6) — chỉ ở trang giới thiệu.

## 5. Biểu tượng (icon) và hình minh hoạ

- Icon giao diện: **Lucide** (`lucide-react`), nét 1,75–2, màu `currentColor`, cỡ 16/20/24px. Icon có nghĩa phải đạt 3:1.
- Hình trong bài học là **SVG tự vẽ**, nét `currentColor` để theo theme. Đường sức từ nét đứt, mũi tên chevron 30°, mỗi ý một dòng chú thích. Chất lỏng trong suốt: thuỷ ngân/chất nặng đỏ, nước/chất nhẹ xanh.
- Không emoji làm icon giao diện; không ảnh stock người mẫu.

## 6. Giọng văn

**Chữ giao diện và thông báo hệ thống** — viết như văn bản hướng dẫn của trường:
- Ngôi thứ ba ("Học sinh…", "Giáo viên…", "Phụ huynh…") hoặc lược chủ ngữ. **Không xưng "em"/"bạn"**, không dùng "thầy" thay cho "giáo viên".
- Câu ngắn, chỉ dẫn. Lịch sự bằng "Vui lòng…", "Liên hệ…". Thuật ngữ LMS quen: ghi danh, mã lớp, Khoá học của tôi, nộp bài, hạn nộp.
- Không kể chuyện nội bộ ("đang được nối…", "sẽ có sớm") → "Tạm thời chưa sẵn sàng. Thời gian mở sẽ được thông báo."

| Không viết | Viết |
|---|---|
| Em nhập sai quá nhiều lần. Chờ 15 phút… | Nhập sai quá số lần cho phép. Vui lòng thử lại sau 15 phút. |
| Mã lớp thầy cô đưa cho em | Mã lớp (do giáo viên cung cấp) |
| Chưa em nào nộp | Chưa có học sinh nộp bài |

**Nội dung bài học** có giọng riêng (không áp quy tắc trên): mở bằng tình huống, hỏi dự đoán trước khi giảng, "một ý, hai lần", không đóng vai "thầy" trong lời bài.

**Nhãn câu hỏi** y như đề thi thật: Phần I **A. B. C. D.**, Phần II **a) b) c) d)** + Đúng/Sai, Phần III ô đáp số.

## 7. Ứng dụng

- **Ảnh chia sẻ / thumbnail:** nền `ink` hoặc trắng, biểu tượng góc trái, tiêu đề Be Vietnam Pro 800, một màu thương hiệu làm mảng — không quá ba màu.
- **Slide/clip bài học:** chữ to (≥5,2vh trên tivi 50"), mỗi màn một ý; logo đơn sắc nhỏ ở góc.
- **Sách in, ruột tập:** đen–trắng, logo đơn sắc; luôn có số trang.
- **Ấn phẩm làm cho Khoa Cơ khí** dùng nhận diện của Khoa, không dùng logo ThachLab; ghi công "Biên soạn: Ngô Diệu Thạch" theo quy tắc chung.
- **Màu chủ đề PWA:** `#f5f7fa` (trùng `bg`).

---
Bản xem trực quan (token, logo, ảnh bìa): https://claude.ai/artifact/Uj51TspT3ee4N97bgdPqYE — tạo 10/12/2026. Logo trong repo: `public/brand/` (logo.svg = nền tối, logo-nen-sang.svg, logo-don-sac.svg, logo-mark.svg).
