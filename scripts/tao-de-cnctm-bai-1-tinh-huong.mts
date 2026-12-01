// Đề kiểm tra 20 câu "tình huống xưởng" — CNCTM 1, Bài 1. Những khái niệm cơ bản (lớp CĐ CK 25C).
// Khác đề 1430 (15 câu khái niệm): mọi câu đặt trong một ca gia công thật (bạc lót, mặt bích,
// trung tâm gia công CNC, hộp số máy nông nghiệp…). Chỉ gán lớp 23 (exam_classes), KHÔNG thêm mục
// vào bài 203 — đề chỉ lộ khi thầy phát mã/QR lúc kiểm tra.
//   npx tsx scripts/tao-de-cnctm-bai-1-tinh-huong.mts         # xem trước + soát máy
//   npx tsx scripts/tao-de-cnctm-bai-1-tinh-huong.mts --yes   # ghi DB
import { createClient } from "@supabase/supabase-js";
import fs from "node:fs";
import { validateBundle, bundleToRows, type LessonBundle } from "@/services/lesson-import";
import type { MultipleChoiceQuestion } from "@/features/exams/types";

const CLASS_ID = 23; // Công nghệ chế tạo máy 1 (CĐ CK 25C)
const LESSON_ID = 203; // Bài 1. Những khái niệm cơ bản
const TITLE = "Kiểm tra Bài 1 — Tình huống gia công tại xưởng (20 câu)";
const DURATION = 25; // phút
const PASS_SCORE = 7.5;
const N_CAU = 20;
const yes = process.argv.includes("--yes");

const Q = (
  question: string,
  options: [string, string, string, string],
  answer: number,
  explanation: string,
  difficulty: "de" | "trung-binh" | "kho",
  form: "ly_thuyet" | "bai_tap",
): MultipleChoiceQuestion => ({
  type: "multiple_choice",
  question,
  options,
  answer,
  explanation,
  difficulty,
  form,
  difficultySource: "ai",
});

const questions: MultipleChoiceQuestion[] = [
  // ---------- Tình huống 1: xưởng làm bạc lót thép C45 ----------
  Q(
    "Xưởng làm bạc lót thép C45. Trong các việc sau, việc nào thuộc quá trình công nghệ?",
    [
      "Phòng vật tư lập kế hoạch mua thép ống cho quý sau",
      "Thợ bảo trì thay dầu bôi trơn cho máy tiện",
      "Tôi cao tần mặt ngoài bạc để tăng độ cứng",
      "Xe đẩy chở bạc đã tiện xong sang kho chờ",
    ],
    2,
    "Tôi cao tần làm thay đổi tính chất của chính chiếc bạc nên thuộc quá trình công nghệ. Mua vật tư, bảo trì máy, vận chuyển không làm bạc thay đổi → quá trình phụ.",
    "de",
    "ly_thuyet",
  ),
  Q(
    "Trên máy tiện, phôi bạc kẹp mâm cặp không tháo ra. Lỗ được gia công lần lượt: khoan Ø18 → khoét Ø19,8 → doa Ø20, mỗi việc một dụng cụ lắp ở ụ động. Đoạn gia công lỗ này gồm:",
    [
      "1 bước, 3 đường chuyển dao vì cùng một lỗ",
      "3 bước, vì mỗi lần đổi dụng cụ cắt là bước mới",
      "3 nguyên công, vì khoan, khoét, doa là ba phương pháp",
      "3 vị trí, vì ụ động đổi dụng cụ ba lần",
    ],
    1,
    "Cùng bề mặt (lỗ) nhưng đổi dụng cụ cắt (mũi khoan, mũi khoét, mũi doa) → 3 bước. Không đổi máy, không tháo phôi nên vẫn 1 nguyên công, 1 lần gá.",
    "trung-binh",
    "bai_tap",
  ),
  Q(
    "Tiện mặt ngoài bạc từ Ø40 xuống Ø34. Dùng cùng một dao, mỗi lượt ăn sâu $t = 1$ mm, giữ nguyên số vòng quay và lượng chạy dao. Đoạn tiện này gồm:",
    [
      "1 bước, 6 đường chuyển dao",
      "3 bước, mỗi bước 1 đường chuyển dao",
      "6 bước, mỗi bước 1 đường chuyển dao",
      "1 bước, 3 đường chuyển dao",
    ],
    3,
    "Lượng dư một phía $= (40 - 34)/2 = 3$ mm, mỗi lượt hớt 1 mm → 3 lượt = 3 đường chuyển dao. Cùng mặt, cùng dao, cùng chế độ cắt → 1 bước. Lấy hiệu đường kính 6 mm là sai (chiều sâu cắt tính theo bán kính).",
    "kho",
    "bai_tap",
  ),
  Q(
    "Để tăng năng suất, thợ cho mũi khoan ở ụ động khoan lỗ bạc cùng lúc với dao tiện trên bàn dao tiện mặt ngoài, mỗi dao một chế độ cắt riêng. Cách làm này gọi là:",
    ["Bước ghép", "Hai nguyên công chạy song song", "Một bước có hai đường chuyển dao", "Hai vị trí của cùng một lần gá"],
    0,
    "Nhiều dao cắt đồng thời nhiều bề mặt, mỗi dao một chế độ cắt riêng → bước ghép (mục đích: tăng năng suất).",
    "de",
    "ly_thuyet",
  ),
  Q(
    "Bạc lót đi qua phiếu công nghệ sau. NC I (máy tiện): gá 1 kẹp mặt ngoài, tiện mặt đầu, khoan và tiện lỗ; gá 2 trở đầu kẹp lại, tiện mặt đầu còn lại. NC II (máy khoan): khoan 3 lỗ dầu hướng kính trên đồ gá chia độ, phôi không tháo, mỗi lần xoay 120°. NC III (máy mài): mài lỗ. Kết luận đúng là:",
    [
      "3 nguyên công, 3 lần gá; NC II có 1 vị trí",
      "4 nguyên công, 4 lần gá; NC II có 3 vị trí",
      "3 nguyên công, 4 lần gá; NC II có 3 vị trí",
      "3 nguyên công, 6 lần gá; NC II có 1 vị trí",
    ],
    2,
    "3 máy → 3 nguyên công (trở đầu ngay trên cùng máy, làm liên tục, không thành nguyên công mới). Lần gá: NC I có 2 (trở đầu là tháo ra kẹp lại), NC II 1, NC III 1 → 4. NC II xoay mà không tháo → 3 vị trí.",
    "kho",
    "bai_tap",
  ),

  // ---------- Tình huống 2: mặt bích ----------
  Q(
    "Tiện mặt bích trên một máy tiện: tiện mặt đầu A và lỗ, sau đó tháo ra, lật mặt kẹp lại tiện mặt đầu B, làm xong chiếc này mới sang chiếc khác. Với mỗi mặt bích, phần việc trên máy tiện là:",
    [
      "2 nguyên công, mỗi nguyên công 1 lần gá",
      "1 nguyên công, 2 lần gá",
      "1 nguyên công, 1 lần gá, 2 vị trí",
      "2 nguyên công, 2 vị trí",
    ],
    1,
    "Cùng máy và làm liên tục trên cùng chiếc → 1 nguyên công. Lật mặt là tháo ra kẹp lại → thêm một lần gá: tổng 2 lần gá.",
    "trung-binh",
    "bai_tap",
  ),
  Q(
    "Một loạt 50 mặt bích cần tiện mặt A rồi lật tiện mặt B trên cùng một máy. Để đỡ chỉnh dao, tổ trưởng cho tiện mặt A cho cả loạt 50 chiếc, xong mới lật cả loạt tiện mặt B. Phiếu công nghệ phải ghi:",
    [
      "Giữ 1 nguyên công, vì vẫn cùng máy và cùng người đứng máy",
      "Giữ 1 nguyên công nhưng ghi thêm 50 lần gá",
      "Thành 2 nguyên công, vì bị ngắt quãng",
      "Thành 50 nguyên công, mỗi chiếc một nguyên công",
    ],
    2,
    "Nguyên công cần đủ hai dấu hiệu: một chỗ làm việc VÀ làm liên tục. Làm hết loạt rồi mới quay lại là bị ngắt quãng → tách thành 2 nguyên công (mặt A, mặt B).",
    "trung-binh",
    "bai_tap",
  ),
  Q(
    "Phay 6 rãnh hướng kính trên mặt bích: phôi kẹp trên bàn quay chia độ, không tháo ra, mỗi lần quay 60° rồi phay một rãnh. Nguyên công phay có:",
    ["6 lần gá, 1 vị trí", "1 lần gá, 1 vị trí, 6 đường chuyển dao", "6 lần gá, 6 vị trí", "1 lần gá, 6 vị trí"],
    3,
    "Phôi không tháo ra → 1 lần gá. Mỗi lần quay 60° là phôi đổi chỗ so với dao mà không tháo → 1 vị trí mới: 6 vị trí.",
    "trung-binh",
    "bai_tap",
  ),
  Q(
    "Tiện trục bậc: tiện trụ Ø50 rồi tiện tiếp vai bậc (mặt đầu nối sang Ø60), cùng một dao, giữ nguyên chế độ cắt. Phần việc này là:",
    [
      "2 bước, vì đổi bề mặt gia công",
      "1 bước, vì cùng dao và cùng chế độ cắt",
      "1 bước, 2 đường chuyển dao",
      "1 bước, 1 đường chuyển dao vì dao chạy liền một mạch",
    ],
    0,
    "Một bước giữ nguyên cả ba: bề mặt, dụng cụ cắt, chế độ cắt. Ở đây đổi bề mặt (trụ → vai bậc) → bước mới, tổng 2 bước.",
    "trung-binh",
    "bai_tap",
  ),
  Q(
    "Thợ phay gạt cần bật chạy dao tự động, khi dao cắt hết rãnh thì quay tay quay lùi bàn máy về. Gạt cần và quay tay quay là:",
    ["Hai bước", "Hai đường chuyển dao", "Hai vị trí", "Hai động tác"],
    3,
    "Động tác là một hành động của người thợ (gạt cần, bấm nút, quay tay quay…). Nó không làm đổi bề mặt, dao hay chế độ cắt nên không phải bước.",
    "de",
    "ly_thuyet",
  ),

  // ---------- Tình huống 3: trục, máy CNC, tổ chức xưởng ----------
  Q(
    "Trục máy trộn đi qua: tiện các bậc trên máy tiện → phay rãnh then trên máy phay → mài cổ trục trên máy mài tròn ngoài; mỗi máy làm liên tục trên từng chiếc. Phần gia công cơ của trục có:",
    ["3 nguyên công", "1 nguyên công", "2 nguyên công", "3 bước trong 1 nguyên công"],
    0,
    "Mỗi máy là một chỗ làm việc khác → 3 nguyên công (tiện, phay, mài).",
    "de",
    "bai_tap",
  ),
  Q(
    "Trung tâm gia công CNC có ổ dao tự động. Phôi hộp kẹp một lần trên ê tô; máy tự thay dao lần lượt: phay mặt trên, khoan 4 lỗ, taro 4 lỗ M8. Kết luận đúng là:",
    [
      "3 nguyên công, vì dùng 3 loại dao",
      "1 nguyên công, 3 lần gá, vì máy thay dao 3 lần",
      "1 nguyên công, 1 lần gá, gồm nhiều bước",
      "3 nguyên công, 1 lần gá",
    ],
    2,
    "Một máy, làm liên tục → 1 nguyên công. Phôi không tháo → 1 lần gá. Đổi dao là đổi bước, không phải đổi lần gá hay nguyên công.",
    "trung-binh",
    "bai_tap",
  ),
  Q(
    "Xưởng làm chốt bậc thay 3 máy (tiện, phay, khoan) bằng một máy tiện CNC có dao phay động và trục C, làm trọn chốt trên máy đó. Hướng thay đổi này gọi là:",
    ["Phân tán nguyên công", "Tập trung nguyên công", "Bước ghép", "Tăng số vị trí trong một bước"],
    1,
    "Một máy gộp nhiều việc nên số nguyên công giảm → tập trung nguyên công. Phân tán là chiều ngược lại: chia nhỏ cho nhiều máy.",
    "trung-binh",
    "ly_thuyet",
  ),
  Q(
    "Xưởng thử 3 cách tiện trục: cách nào nhanh, rẻ, đạt yêu cầu nhất thì kỹ sư viết thành phiếu công nghệ để mọi ca làm theo. Bản phiếu đó gọi là:",
    ["Quá trình sản xuất", "Bản vẽ chi tiết", "Quá trình công nghệ", "Quy trình công nghệ"],
    3,
    "Quy trình công nghệ = quá trình công nghệ hợp lý nhất, đã ghi thành văn kiện (phiếu công nghệ, bảng tiến trình).",
    "de",
    "ly_thuyet",
  ),

  // ---------- Tình huống 4: dạng sản xuất ----------
  Q(
    "Xưởng khuôn nhận đơn làm 3 bộ khuôn ép nhựa theo thiết kế riêng của một khách hàng, làm xong không lặp lại. Dạng sản xuất là:",
    ["Hàng loạt nhỏ", "Hàng loạt vừa", "Hàng loạt lớn", "Đơn chiếc"],
    3,
    "Vài chiếc, không lặp lại → đơn chiếc.",
    "de",
    "ly_thuyet",
  ),
  Q(
    "Nhà máy xe máy làm 600.000 xe/năm, mỗi xe 1 piston nặng 0,3 kg; $\\alpha = 4\\%$, $\\beta = 6\\%$. Dạng sản xuất của piston là:",
    ["Hàng khối", "Hàng loạt vừa", "Hàng loạt lớn", "Đơn chiếc"],
    0,
    "$N = 600000 \\cdot 1 \\cdot 1{,}10 = 660000$ chiếc/năm. Cột < 4 kg: trên 50.000 → hàng khối.",
    "de",
    "bai_tap",
  ),
  Q(
    "Nhà máy lắp 1.500 hộp số máy cày/năm, mỗi hộp có 4 bánh răng giống nhau; phế phẩm 3%, dự trữ 5%. Sản lượng bánh răng hằng năm $N$ là:",
    ["6.000 chiếc", "6.480 chiếc", "1.620 chiếc", "6.120 chiếc"],
    1,
    "$N = 1500 \\cdot 4 \\cdot \\left(1 + \\dfrac{3 + 5}{100}\\right) = 6000 \\cdot 1{,}08 = 6480$ chiếc/năm.",
    "trung-binh",
    "bai_tap",
  ),
  Q(
    "Bánh răng trục trung gian của hộp số nặng 1,8 kg, sản lượng tính được $N = 12.000$ chiếc/năm. Dạng sản xuất của bánh răng này là:",
    ["Hàng loạt nhỏ", "Hàng loạt vừa", "Hàng loạt lớn", "Hàng khối"],
    2,
    "1,8 kg < 4 kg → cột đầu. 12.000 nằm trong 5.000 – 50.000 → hàng loạt lớn.",
    "trung-binh",
    "bai_tap",
  ),
  Q(
    "Nhà máy làm 1.500 máy nén khí công nghiệp/năm, mỗi máy 1 thân máy đúc gang nặng 250 kg; $\\alpha = 3\\%$, $\\beta = 5\\%$. Dạng sản xuất của thân máy là:",
    ["Hàng khối", "Hàng loạt nhỏ", "Hàng loạt vừa", "Hàng loạt lớn"],
    0,
    "$N = 1500 \\cdot 1 \\cdot 1{,}08 = 1620$ chiếc/năm. 250 kg > 200 kg → cột cuối: trên 1.000 → hàng khối. Sản lượng nghe nhỏ nhưng chi tiết rất nặng nên lên hạng.",
    "kho",
    "bai_tap",
  ),
  Q(
    "Xưởng xác định trục bơm thuộc sản xuất hàng loạt. Cách tổ chức nào phù hợp?",
    [
      "Máy vạn năng bố trí theo nhóm, thợ bậc cao, lắp ráp phải sửa nguội từng chiếc",
      "Máy vạn năng kèm đồ gá chuyên dùng, bố trí dây chuyền không liên tục",
      "Dây chuyền tự động, phôi đúc áp lực, lắp lẫn hoàn toàn",
      "Không dùng đồ gá, vạch dấu rồi rà gá từng chiếc trên máy",
    ],
    1,
    "Hàng loạt: máy vạn năng + đồ gá chuyên dùng, dây chuyền không liên tục, lắp lẫn có chỉnh một số chi tiết. Phương án nhóm máy/sửa nguội/vạch dấu là đơn chiếc; dây chuyền tự động là hàng khối.",
    "trung-binh",
    "ly_thuyet",
  ),
];

// ---- Soát máy: 4 phương án, đáp án 0–3, không trùng, đủ lời giải, vị trí đáp án cân, đáp án ít khi dài nhất ----
if (questions.length !== N_CAU) throw new Error(`Phải đúng ${N_CAU} câu, đang có ${questions.length}.`);
const viTri = [0, 0, 0, 0];
let dapAnDaiNhat = 0;
questions.forEach((q, i) => {
  if (q.options.length !== 4) throw new Error(`Câu ${i + 1}: phải có 4 phương án.`);
  if (q.answer < 0 || q.answer > 3) throw new Error(`Câu ${i + 1}: đáp án ngoài 0–3.`);
  if (new Set(q.options.map((o) => o.trim())).size !== 4) throw new Error(`Câu ${i + 1}: phương án trùng nhau.`);
  if (!q.explanation.trim()) throw new Error(`Câu ${i + 1}: thiếu lời giải.`);
  viTri[q.answer] += 1;
  const dai = q.options.map((o) => o.length);
  if (dai[q.answer] === Math.max(...dai) && new Set(dai).size > 1) dapAnDaiNhat += 1;
});
console.log(`Vị trí đáp án A/B/C/D: ${viTri.join("/")} · đáp án dài nhất: ${dapAnDaiNhat}/${N_CAU}`);
if (Math.max(...viTri) - Math.min(...viTri) > 2) throw new Error("Vị trí đáp án lệch quá 2.");
if (dapAnDaiNhat > N_CAU / 4) throw new Error("Đáp án dài nhất quá nhiều — cân lại độ dài nhiễu.");

const bundle: LessonBundle = {
  schema: "thachlab.lesson-bundle/v1",
  theory_html: "",
  worked_examples: [],
  exam: {
    title: TITLE,
    duration_minutes: DURATION,
    subject_code: "cnctm",
    difficulty: "",
    questions,
  },
};
const check = validateBundle(bundle);
if (!check.ok) throw new Error(`Gói đề lỗi: ${check.errors.join("; ")}`);
for (const w of check.warnings) console.log("⚠", w);

const rows = bundleToRows(bundle, LESSON_ID);
console.log(`Đề: ${rows.exam.title}`);
console.log(`  ${questions.length} câu · ${DURATION} phút · đạt ${PASS_SCORE}/10 · môn ${rows.exam.subject_code} · chỉ lớp ${CLASS_ID}`);
if (!yes) {
  console.log("DRY-RUN: thêm --yes để ghi DB.");
  process.exit(0);
}

const env = Object.fromEntries(
  fs
    .readFileSync(".env.local", "utf8")
    .split("\n")
    .filter((l) => l.includes("="))
    .map((l) => [l.slice(0, l.indexOf("=")), l.slice(l.indexOf("=") + 1).trim()]),
);
const sb = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);

// Không tạo trùng nếu chạy lại.
const { data: dup } = await sb.from("exams").select("id").eq("title", TITLE);
if (dup?.length) throw new Error(`Đã có đề cùng tên (#${dup[0].id}) — không tạo lại.`);

const { data: ex, error: e1 } = await sb
  .from("exams")
  .insert({ ...rows.exam, published: true, pass_score: PASS_SCORE })
  .select("id")
  .single();
if (e1 || !ex) throw new Error(`Tạo đề lỗi: ${e1?.message}`);
const examId = ex.id as number;
console.log(`  ✓ đề #${examId}`);

const { error: e2 } = await sb.from("exam_classes").insert({ exam_id: examId, class_id: CLASS_ID });
if (e2) throw new Error(`Gán lớp lỗi: ${e2.message}`);
console.log(`  ✓ gán lớp ${CLASS_ID}`);

console.log(`\nMã đề: ${examId}`);
console.log(`Link:  https://thachlab.id.vn/kiem-tra/lam/?id=${examId}`);
