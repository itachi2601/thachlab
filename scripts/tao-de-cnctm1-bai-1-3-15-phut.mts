// Đề kiểm tra 15 phút, 25 câu — CNCTM 1 (CĐ CK 25C), Bài 1, Bài 2 và phần CÁC LOẠI PHÔI của Bài 3
// (chưa có lượng dư gia công, chưa có chuẩn bị phôi). Cấu trúc như đề THPT: Phần I 16 câu A–D,
// Phần II 4 câu Đúng/Sai a)–d), Phần III 5 câu trả lời ngắn (số nguyên ≤ 4 ký tự).
// SV làm bằng mã khách (/thi?ma=…): ghi `exams` (published=false, không exam_classes) + `guest_exam_links`.
//   npx tsx scripts/tao-de-cnctm1-bai-1-3-15-phut.mts          # soát + sinh SQL ra scratch, không ghi DB
//   npx tsx scripts/tao-de-cnctm1-bai-1-3-15-phut.mts --sql F   # ghi SQL ra file F để chạy bằng supabase db query
import fs from "node:fs";
import { validateBundle, type LessonBundle } from "@/services/lesson-import";
import type {
  ExamQuestion,
  MultipleChoiceQuestion,
  ShortAnswerQuestion,
  TrueFalseQuestion,
} from "@/features/exams/types";

const TITLE = "Kiểm tra 15 phút — CNCTM 1, Bài 1–3 (khái niệm cơ bản, hình thức gia công, các loại phôi)";
const TOPIC = "CNCTM1 Bài 1–3: khái niệm, hình thức gia công, các loại phôi";
const DURATION = 15;
const GRADEBOOK = "CĐCK 25C";
const NOTE = "CNCTM1 – Kiểm tra 15 phút Bài 1–3 (25 câu)";

type Lv = "de" | "trung-binh" | "kho";
type Form = "ly_thuyet" | "bai_tap";
const B1 = "CNCTM1 Bài 1. Những khái niệm cơ bản";
const B2 = "CNCTM1 Bài 2. Các hình thức gia công";
const B3 = "CNCTM1 Bài 3. Các loại phôi";

const MC = (
  topic: string,
  question: string,
  options: [string, string, string, string],
  answer: number,
  explanation: string,
  difficulty: Lv,
  form: Form = "ly_thuyet",
): MultipleChoiceQuestion => ({
  type: "multiple_choice",
  question,
  options,
  answer,
  explanation,
  topic,
  difficulty,
  form,
  difficultySource: "ai",
});
const TF = (
  topic: string,
  question: string,
  st: [string, boolean][],
  explanation: string,
  difficulty: Lv,
  form: Form = "ly_thuyet",
): TrueFalseQuestion => ({
  type: "true_false",
  question,
  statements: st.map(([text, answer]) => ({ text, answer })),
  explanation,
  topic,
  difficulty,
  form,
  difficultySource: "ai",
});
const SA = (
  topic: string,
  question: string,
  answer: string,
  explanation: string,
  difficulty: Lv,
  form: Form = "bai_tap",
): ShortAnswerQuestion => ({
  type: "short_answer",
  question,
  answer,
  explanation,
  topic,
  difficulty,
  form,
  difficultySource: "ai",
});

// ───────── PHẦN I — 16 câu trắc nghiệm A–D ─────────
const phan1: MultipleChoiceQuestion[] = [
  MC(
    B1,
    "Việc nào sau đây KHÔNG thuộc quá trình công nghệ?",
    [
      "Đúc phôi thân máy bằng gang xám",
      "Ram trục sau khi tôi",
      "Vận chuyển phôi từ kho đến máy",
      "Lắp ráp và kiểm tra hộp số sau cùng",
    ],
    2,
    "Quá trình công nghệ trực tiếp làm thay đổi đối tượng sản xuất (hình dáng, kích thước, tính chất, vị trí tương quan). Đúc, ram, lắp ráp – kiểm tra đều thuộc quá trình công nghệ; vận chuyển phôi không làm phôi thay đổi nên chỉ là quá trình phụ.",
    "de",
  ),
  MC(
    B1,
    "Quy trình công nghệ là:",
    [
      "Quá trình công nghệ hợp lý nhất, đã ghi thành văn kiện",
      "Mọi hoạt động có ích biến nguyên liệu thành sản phẩm",
      "Phần trực tiếp làm thay đổi đối tượng sản xuất",
      "Danh mục máy, đồ gá và dụng cụ cắt hiện có của phân xưởng",
    ],
    0,
    "Quy trình công nghệ = quá trình công nghệ hợp lý nhất + ghi thành văn kiện (phiếu công nghệ, bảng tiến trình). Phương án B là quá trình sản xuất, C là quá trình công nghệ.",
    "de",
  ),
  MC(
    B1,
    "Trên cùng một máy tiện, thợ tiện đầu A cho cả loạt 200 chi tiết, xong mới trở đầu tiện đầu B cho cả loạt. Phiếu công nghệ ghi:",
    ["1 nguyên công, 2 lần gá", "1 nguyên công, 2 vị trí", "1 nguyên công, 2 bước", "2 nguyên công"],
    3,
    "Nguyên công cần hai dấu hiệu: một chỗ làm việc và làm liên tục. Làm hết loạt đầu A rồi mới quay lại đầu B là bị ngắt quãng → 2 nguyên công, dù cùng một máy.",
    "trung-binh",
  ),
  MC(
    B1,
    "Phay 4 mặt đầu vuông của một chốt: sau mỗi mặt, thợ tháo phôi ra, xoay 90° bằng tay rồi kẹp lại trên ê tô. Nguyên công phay này có:",
    ["1 lần gá, 4 vị trí", "4 lần gá, mỗi lần gá 1 vị trí", "4 nguyên công, mỗi nguyên công 1 gá", "1 lần gá, 4 bước"],
    1,
    "Mỗi lần tháo ra định vị và kẹp chặt lại là một lần gá → 4 lần gá, mỗi lần gá 1 vị trí. Vẫn cùng máy, làm liên tục nên chỉ 1 nguyên công. Nếu dùng đầu phân độ xoay mà không tháo phôi thì mới là 1 lần gá, 4 vị trí.",
    "trung-binh",
  ),
  MC(
    B1,
    "Phát biểu nào sau đây đúng?",
    [
      "Tiện thô rồi tiện tinh cùng một mặt là 1 bước",
      "Mỗi đường chuyển dao là một bước",
      "Khoan rồi doa cùng một lỗ là 2 bước",
      "Tiện mặt đầu rồi tiện trụ ngoài bằng cùng dao, cùng chế độ cắt là 1 bước",
    ],
    2,
    "Bước giữ nguyên ba thứ: bề mặt, dụng cụ cắt, chế độ cắt. Khoan rồi doa đổi dao → 2 bước. Thô rồi tinh đổi chế độ cắt → 2 bước; đổi bề mặt (mặt đầu → trụ ngoài) → 2 bước; một bước có thể gồm nhiều đường chuyển dao.",
    "trung-binh",
  ),
  MC(
    B2,
    "Thứ tự các mức gia công có phoi, từ lớp kim loại lấy đi dày nhất đến mỏng nhất, là:",
    [
      "Phá → thô → bán tinh → tinh → tinh nhẵn",
      "Thô → phá → bán tinh → tinh → tinh nhẵn",
      "Phá → bán tinh → thô → tinh → tinh nhẵn",
      "Thô → bán tinh → phá → tinh nhẵn → tinh",
    ],
    0,
    "Phá bóc lớp rất dày (vỏ đúc, vảy rèn) trước khi gia công thô; sau đó thô → bán tinh → tinh → tinh nhẵn, lớp lấy đi mỏng dần, độ chính xác và độ nhẵn tăng dần.",
    "de",
  ),
  MC(
    B2,
    "Khi tiện: tiện thô đạt cấp chính xác 12, $R_a$ 40 – 20 µm; tiện bán tinh cấp 11, $R_a$ 10 – 1,25 µm; tiện tinh cấp 9, $R_a$ 1,25 – 0,63 µm. Mặt trụ cần cấp chính xác 9, $R_a = 1{,}0$ µm. Bước tiện cuối cùng phải là:",
    [
      "Tiện thô, vì cấp 12 lớn hơn cấp 9",
      "Tiện bán tinh, vì $R_a$ đã xuống tới 1,25 µm",
      "Không tiện được, bắt buộc phải mài",
      "Tiện tinh",
    ],
    3,
    "Số cấp và $R_a$ càng nhỏ càng chính xác, càng nhẵn. $R_a = 1{,}0$ µm và cấp 9 chỉ nằm trong khả năng của tiện tinh ($R_a$ 1,25 – 0,63 µm); bán tinh mới xuống tới 1,25 µm nên chưa đạt.",
    "trung-binh",
    "bai_tap",
  ),
  MC(
    B2,
    "So với ren tiện, ren cán (gia công không phoi) có ưu điểm:",
    [
      "Chỉ gia công được thép chưa tôi, độ cứng thấp",
      "Năng suất cao, tiết kiệm vật liệu, mặt ren có lớp biến cứng",
      "Cắt đứt thớ kim loại theo biên dạng ren nên mặt ren nhẵn hơn",
      "Không cần dùng dụng cụ đã tôi cứng",
    ],
    1,
    'Cán ren dùng biến dạng dẻo, không cắt bỏ vật liệu: năng suất cao, tiết kiệm vật liệu, thớ kim loại không bị cắt đứt, bề mặt nhẵn và có lớp biến cứng. Bàn cán phải bằng thép tôi cứng. "Chỉ gia công được thép chưa tôi" là giới hạn, không phải ưu điểm.',
    "trung-binh",
  ),
  MC(
    B2,
    "Phương pháp nhiệt luyện làm nguội chậm cùng lò, làm thép mềm, dễ cắt gọt và giảm ứng suất bên trong là:",
    ["Tôi", "Ram", "Ủ", "Thường hoá"],
    2,
    "Ủ: làm nguội chậm cùng lò → mềm, dễ cắt, giảm ứng suất. Thường hoá nguội trong không khí; tôi nguội nhanh trong nước, dầu; ram là nung lại sau khi tôi.",
    "de",
  ),
  MC(
    B2,
    "Đặc điểm chung của các phương pháp gia công phi truyền thống (tia lửa điện, laser, tia nước…) là:",
    [
      "Dụng cụ không cần cứng hơn vật liệu chi tiết",
      "Chỉ gia công được vật liệu đã ủ mềm",
      "Luôn tạo lớp biến cứng trên bề mặt như cán lăn",
      "Bóc vật liệu chủ yếu bằng lực cắt của lưỡi dao cứng",
    ],
    0,
    "Gia công phi truyền thống dùng năng lượng (cơ, nhiệt, hoá – điện hoá) thay cho lưỡi dao: dụng cụ không cần cứng hơn chi tiết (gia công được thép đã tôi, hợp kim cứng) và làm được hình phức tạp, kích thước rất nhỏ.",
    "de",
  ),
  MC(
    B3,
    "Phôi cán nóng thường đạt cấp chính xác:",
    ["Cấp 6 ÷ 7", "Cấp 7 ÷ 9", "Cấp 16 ÷ 17", "Cấp 12 ÷ 14"],
    3,
    "Cán nóng: cấp 12 ÷ 14; cán nguội chính xác hơn: cấp 9 ÷ 12. Cấp 6 ÷ 7, 7 ÷ 9 là mức của gia công tinh, mặt lắp ghép; cấp 16 ÷ 17 là vật đúc khuôn cát làm bằng tay.",
    "de",
  ),
  MC(
    B3,
    "Phôi rèn khuôn (dập nóng) phù hợp với trường hợp nào?",
    [
      "Đơn chiếc, sửa chữa máy, hoặc vật rèn rất lớn và nặng",
      "Sản xuất hàng loạt trở lên, vì phải chế tạo khuôn",
      "Xưởng chỉ có búa tay và đe phẳng",
      "Chi tiết bằng gang xám cần cơ tính cao, chịu va đập",
    ],
    1,
    "Rèn khuôn chính xác hơn, năng suất cao nhưng phải làm khuôn → hợp hàng loạt trở lên. Đơn chiếc, vật rất lớn, chỉ có búa và đe là rèn tự do. Gang xám giòn, không rèn được.",
    "de",
  ),
  MC(
    B3,
    "So với rèn trong khuôn hở, rèn trong khuôn kín có đặc điểm:",
    [
      "Kim loại thừa tràn thành vành biên, phải cắt vành biên",
      "Phôi ban đầu không cần đúng thể tích",
      "Phôi ban đầu phải đúng thể tích, lực rèn rất lớn",
      "Lực rèn nhỏ, khuôn hầu như không bị quá tải",
    ],
    2,
    "Khuôn kín không có vành biên nên chất lượng tốt, nhưng phôi ban đầu phải đúng thể tích; lực rèn rất lớn, dễ quá tải hỏng khuôn. Vành biên và phôi không cần đúng thể tích là đặc điểm của khuôn hở.",
    "trung-binh",
  ),
  MC(
    B3,
    "Cần làm phôi ống bằng gang, dài 2 m, rỗng, thành dày đều. Chọn cách làm phôi:",
    ["Đúc ly tâm ngang", "Đúc ly tâm đứng", "Đúc áp lực", "Rèn tự do rồi khoan lỗ"],
    0,
    "Vật tròn xoay rỗng → đúc ly tâm, tạo lỗ không cần lõi. Ly tâm đứng làm mặt trong dạng parabol (dưới dày, trên mỏng) nên chỉ hợp vật ngắn; ống dài phải đúc ly tâm ngang. Đúc áp lực chủ yếu cho nhôm, đồng; gang không rèn được.",
    "trung-binh",
    "bai_tap",
  ),
  MC(
    B3,
    "Đúc trong khuôn cát, làm khuôn bằng máy, mẫu kim loại (loạt lớn, hàng khối), vật đúc đạt:",
    ["Cấp 3, khoảng IT16 ÷ 17", "Cấp 2, khoảng IT15 ÷ 16", "Cấp 1, khoảng IT7 ÷ 9", "Cấp 1, khoảng IT14 ÷ 15"],
    3,
    "Khuôn cát: làm bằng tay, mẫu gỗ → cấp 3 (IT16 ÷ 17); bằng máy, mẫu gỗ → cấp 2 (IT15 ÷ 16); bằng máy, mẫu kim loại → cấp 1 (IT14 ÷ 15). Cấp vật đúc 1 là tốt nhất nhưng vẫn thô so với mặt lắp ghép IT7 ÷ 9.",
    "trung-binh",
  ),
  MC(
    B3,
    "Đúc áp lực thường dùng cho:",
    [
      "Vật đúc gang nặng tới hàng chục tấn",
      "Hợp kim nhôm, đồng; vật thành mỏng",
      "Ống, xi lanh rỗng không cần lõi",
      "Cánh tua bin cần bề mặt rất chính xác",
    ],
    1,
    "Đúc áp lực nén kim loại lỏng vào khuôn, đúc được thành mỏng dưới 1 mm, chủ yếu cho hợp kim nhôm, đồng. Vật rất nặng → khuôn cát; ống rỗng → ly tâm; cánh tua bin → vỏ mỏng, mẫu chảy.",
    "de",
  ),
];

// ───────── PHẦN II — 4 câu Đúng/Sai ─────────
const phan2: TrueFalseQuestion[] = [
  TF(
    B1,
    "Trên một máy tiện, mỗi trục bậc được làm liên tục từng chiếc: chống tâm hai đầu, tiện thô trụ Ø40 xuống Ø34 bằng 3 lần chạy dao cùng chế độ cắt; giảm chiều sâu cắt, tăng tốc độ để tiện tinh trụ đó xuống Ø33,5; sau đó tháo ra, trở đầu, chống tâm lại để tiện đầu kia.",
    [
      ["Toàn bộ công việc trên là 1 nguyên công.", true],
      ["Trở đầu là một vị trí mới, không tính là lần gá mới.", false],
      ["Tiện thô bằng 3 lần chạy dao là 3 bước.", false],
      ["Tiện thô và tiện tinh trụ đó là 2 bước khác nhau.", true],
    ],
    "a) Đúng: cùng máy, làm liên tục từng chiếc → 1 nguyên công. b) Sai: trở đầu phải tháo ra rồi định vị, kẹp lại → lần gá mới (2 lần gá). c) Sai: cùng mặt, cùng dao, cùng chế độ cắt → 1 bước gồm 3 đường chuyển dao. d) Đúng: đổi chế độ cắt → bước mới.",
    "trung-binh",
  ),
  TF(
    B1,
    "Công ty lắp ráp 1.000 hộp giảm tốc mỗi năm; mỗi hộp có 2 bánh răng giống nhau, mỗi bánh nặng 6 kg; phế phẩm $\\alpha = 4\\%$, dự trữ $\\beta = 6\\%$. Bảng tra: chi tiết dưới 4 kg — hàng loạt vừa 500 – 5.000 chiếc/năm; chi tiết 4 – 200 kg — hàng loạt vừa 200 – 500, hàng loạt lớn 500 – 5.000 chiếc/năm.",
    [
      ["Sản lượng bánh răng hằng năm là $N = 2.000$ chiếc/năm.", false],
      ["Phải tra bảng theo cột chi tiết 4 – 200 kg.", true],
      ["Bánh răng thuộc dạng sản xuất hàng loạt vừa.", false],
      ["Nếu bánh răng chỉ nặng 2 kg, cùng sản lượng $N$ thì thuộc dạng hàng loạt vừa.", true],
    ],
    "$N = N_1 \\cdot m \\left(1 + \\dfrac{\\alpha + \\beta}{100}\\right) = 1000 \\cdot 2 \\cdot 1{,}1 = 2200$ chiếc/năm. a) Sai (2.000 là chưa cộng phế phẩm, dự trữ). b) Đúng: 6 kg thuộc cột 4 – 200 kg. c) Sai: 2.200 nằm trong 500 – 5.000 → hàng loạt lớn. d) Đúng: cột dưới 4 kg, 2.200 nằm trong 500 – 5.000 → hàng loạt vừa.",
    "kho",
    "bai_tap",
  ),
  TF(
    B2,
    "Chốt bằng thép C45 (0,45 %C), quy trình hiện có: I. Tiện → II. Phay rãnh then. Nay thêm yêu cầu: mặt trụ của chốt, sau khi tôi, đạt 40 – 45 HRC.",
    [
      ["Thép C45 tôi trực tiếp được để mặt cứng, chống mòn, không cần thấm cacbon.", true],
      ["Nên đặt nguyên công tôi trước nguyên công phay rãnh then để dễ kiểm tra độ cứng.", false],
      ["Tôi xong phải ram để giảm giòn và ứng suất, chỉnh độ cứng về mức yêu cầu.", true],
      ["Nếu đổi sang thép C20 (0,2 %C), chỉ cần tôi trực tiếp là mặt đạt khoảng 58 HRC.", false],
    ],
    "a) Đúng: thép từ 0,4 %C trở lên tôi trực tiếp được. b) Sai: thép đã tôi rất khó phay → tôi đặt sau gia công cắt gọt tinh, trước mài. c) Đúng: tôi xong giòn, ứng suất lớn → phải ram. d) Sai: thép dưới 0,3 %C tôi không đủ cứng → phải thấm cacbon rồi mới tôi + ram.",
    "trung-binh",
  ),
  TF(
    B3,
    "Xưởng cần làm phôi cho hai chi tiết: 2.000 thanh truyền bằng thép, chịu kéo – nén va đập liên tục (mỗi thanh nặng 1,8 kg); và 1 thân máy bơm bằng gang xám.",
    [
      ["Thanh truyền nên dùng phôi rèn khuôn vì hạt mịn, thớ chạy theo hình chi tiết, chịu va đập tốt.", true],
      ["Thân máy bơm bằng gang xám có thể dùng phôi rèn tự do để tăng cơ tính.", false],
      ["Nếu phôi thanh truyền nặng 2,4 kg thì hệ số sử dụng vật liệu $K = 0{,}75$, đạt yêu cầu $K \\ge 0{,}7$.", true],
      ["Phôi rèn khuôn chính xác hơn rèn tự do nên tốn công làm phôi hơn (phải làm khuôn) nhưng cắt gọt ít hơn.", true],
    ],
    "a) Đúng: chịu va đập, tải lớn → rèn; 2.000 chiếc là hàng loạt → rèn khuôn. b) Sai: gang xám giòn, chỉ làm phôi bằng đúc. c) Đúng: $K = M_{ct}/M_{ph} = 1{,}8/2{,}4 = 0{,}75 \\ge 0{,}7$. d) Đúng: phôi chính xác thì đắt phôi, rẻ cắt gọt.",
    "trung-binh",
  ),
];

// ───────── PHẦN III — 5 câu trả lời ngắn ─────────
const phan3: ShortAnswerQuestion[] = [
  SA(
    B1,
    "Nhà máy sản xuất 1.500 máy mỗi năm, mỗi máy có 3 bạc giống nhau. Phế phẩm $\\alpha = 5\\%$, chế tạo dự trữ $\\beta = 5\\%$. Sản lượng bạc hằng năm $N$ là bao nhiêu chiếc? (Ghi số liền, không dấu chấm phân cách.)",
    "4950",
    "$N = N_1 \\cdot m \\left(1 + \\dfrac{\\alpha + \\beta}{100}\\right) = 1500 \\cdot 3 \\cdot 1{,}1 = 4950$ chiếc/năm.",
    "trung-binh",
  ),
  SA(
    B1,
    "Phay bánh răng 32 răng: phôi gá một lần trên đầu phân độ, mỗi răng phay một lần rồi xoay đầu phân độ sang răng kế tiếp, không tháo phôi. Nguyên công phay này có bao nhiêu vị trí?",
    "32",
    "Phôi không tháo ra → 1 lần gá. Mỗi lần xoay đầu phân độ là một vị trí mới → số vị trí bằng số răng: 32.",
    "de",
  ),
  SA(
    B1,
    "Trên một máy tiện, một lần gá, làm liên tục và lần lượt từng việc (không có việc nào làm đồng thời): tiện thô trụ ngoài bằng 3 lần chạy dao cùng chế độ cắt; tiện tinh trụ đó 1 lần chạy dao với chế độ cắt khác; vát cạnh bằng dao vát 1 lần; khoan lỗ Ø10 ở mặt đầu bằng mũi khoan lắp ở ụ động. Nguyên công này có bao nhiêu bước?",
    "4",
    "Tiện thô (1 bước, 3 đường chuyển dao) + tiện tinh (đổi chế độ cắt, 1 bước) + vát cạnh (đổi dao, đổi mặt, 1 bước) + khoan (đổi dao, đổi mặt, 1 bước) = 4 bước.",
    "trung-binh",
  ),
  SA(
    B3,
    "Một chi tiết nặng 3,5 kg. Để hệ số sử dụng vật liệu $K$ không nhỏ hơn 0,7 thì khối lượng phôi lớn nhất là bao nhiêu kg? (Ghi số nguyên.)",
    "5",
    "$K = \\dfrac{M_{ct}}{M_{ph}} \\ge 0{,}7 \\Rightarrow M_{ph} \\le \\dfrac{3{,}5}{0{,}7} = 5$ kg.",
    "trung-binh",
  ),
  SA(
    B2,
    "Bánh răng thép 20Cr (khoảng 0,2 %C) cần mặt răng cứng khoảng 58 HRC, lõi dẻo. Các nguyên công: (1) Thấm cacbon; (2) Tiện phôi; (3) Tôi + ram thấp; (4) Phay răng. Viết dãy số chỉ thứ tự đúng của các nguyên công (viết liền 4 chữ số, ví dụ: 1234).",
    "2413",
    "Cắt gọt khi thép còn mềm: tiện phôi (2) → phay răng (4). Thép ít cacbon phải thấm cacbon (1) rồi mới tôi + ram (3) để mặt cứng, lõi dẻo. Thứ tự: 2413.",
    "kho",
  ),
];

const questions: ExamQuestion[] = [...phan1, ...phan2, ...phan3];

// ───── Soát máy ─────
if (phan1.length !== 16 || phan2.length !== 4 || phan3.length !== 5) throw new Error("Phải đúng 16 + 4 + 5 câu.");
const viTri = [0, 0, 0, 0];
let daiNhat = 0;
phan1.forEach((q, i) => {
  if (q.options.length !== 4 || new Set(q.options.map((o) => o.trim())).size !== 4)
    throw new Error(`Câu ${i + 1}: 4 phương án, không trùng.`);
  if (q.answer < 0 || q.answer > 3) throw new Error(`Câu ${i + 1}: đáp án ngoài 0–3.`);
  viTri[q.answer] += 1;
  const dai = q.options.map((o) => o.length);
  if (dai[q.answer] === Math.max(...dai) && dai.filter((d) => d === dai[q.answer]).length === 1) {
    daiNhat += 1;
    console.log("dài nhất: câu", i + 1);
  }
});
phan2.forEach((q, i) => {
  if (q.statements.length !== 4) throw new Error(`Phần II câu ${i + 1}: phải 4 ý.`);
});
phan3.forEach((q, i) => {
  if (!/^-?[0-9]+(,[0-9]+)?$/.test(q.answer) || q.answer.length > 4)
    throw new Error(`Phần III câu ${i + 1}: đáp án "${q.answer}" không hợp lệ.`);
});
for (const q of questions) if (!q.explanation.trim()) throw new Error("Thiếu lời giải.");
console.log(`Phần I: đáp án A/B/C/D = ${viTri.join("/")} · đáp án dài nhất ${daiNhat}/16`);
console.log(`Phần II: ${phan2.map((q) => q.statements.map((s) => (s.answer ? "Đ" : "S")).join("")).join(" · ")}`);
console.log(`Phần III: ${phan3.map((q) => q.answer).join(" · ")}`);

const bundle: LessonBundle = {
  schema: "thachlab.lesson-bundle/v1",
  theory_html: "",
  worked_examples: [],
  exam: { title: TITLE, duration_minutes: DURATION, subject_code: "cnctm", difficulty: "trung-binh", questions },
};
const check = validateBundle(bundle);
if (!check.ok) throw new Error(`Gói đề lỗi: ${check.errors.join("; ")}`);
for (const w of check.warnings) console.log("⚠", w);

const i = process.argv.indexOf("--sql");
if (i > 0) {
  const code = String(100000 + Math.floor(Math.random() * 900000));
  const tag = (s: string) => `$t$${s}$t$`;
  const sql = `begin;
alter table public.exams disable trigger trg_exams_sync_bank;
with e as (
  insert into public.exams (title, duration_minutes, published, questions, topic, difficulty, subject_code)
  select ${tag(TITLE)}, ${DURATION}, false, ${tag(JSON.stringify(questions))}::jsonb, ${tag(TOPIC)}, 'trung-binh', 'cnctm'
  where not exists (select 1 from public.exams where title = ${tag(TITLE)})
  returning id
)
insert into public.guest_exam_links (code, exam_id, gradebook, is_open, note)
select '${code}', e.id, ${tag(GRADEBOOK)}, true, ${tag(NOTE)} from e;
alter table public.exams enable trigger trg_exams_sync_bank;
commit;
select l.code, l.exam_id, l.gradebook, e.question_count, e.type_counts from public.guest_exam_links l
join public.exams e on e.id = l.exam_id where e.title = ${tag(TITLE)};
`;
  fs.writeFileSync(process.argv[i + 1], sql);
  console.log(`SQL → ${process.argv[i + 1]} (mã dự kiến ${code})`);
}
