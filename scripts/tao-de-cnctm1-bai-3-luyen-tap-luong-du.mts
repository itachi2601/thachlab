// Luyện tập tự chấm — CNCTM 1 (CĐ CK 25C), Bài 3 "Phôi và lượng dư gia công" (lesson 205, mục Luyện tập 491).
// Ba mức dễ → khó: tra lượng dư (Phụ lục C3: Bảng 1, 16, 22, 23), chọn phôi, chọn phương pháp chế tạo phôi.
// Khớp mục VIII của bài lý thuyết (content/lesson-samples/cnctm1-bai-3-phoi-luong-du). Số tra bảng đã đối chiếu
// với ảnh trang bản PDF đã đăng (11/12/2026). Câu theo "quy ước đề thi" ghi rõ là quy ước (skill de-thi-cnctm mục 3).
// Cấu trúc như đề THPT: Phần I A–D, Phần II Đúng/Sai a)–d), Phần III trả lời ngắn (số nguyên).
//   npx tsx scripts/tao-de-cnctm1-bai-3-luyen-tap-luong-du.mts            # soát, không ghi DB
//   npx tsx scripts/tao-de-cnctm1-bai-3-luyen-tap-luong-du.mts --sql F    # sinh SQL → supabase db query --linked -f F
import fs from "node:fs";
import { validateBundle, type LessonBundle } from "@/services/lesson-import";
import type {
  ExamQuestion,
  MultipleChoiceQuestion,
  ShortAnswerQuestion,
  TrueFalseQuestion,
} from "@/features/exams/types";

const TITLE = "Luyện tập — Tra lượng dư, chọn phôi (CNCTM 1, Bài 3)";
const TOPIC = "CNCTM1 Bài 3: tra lượng dư, chọn phôi, chọn phương pháp chế tạo phôi";
const DURATION = 30;
const ITEM_ID = 491;

type Lv = "de" | "trung-binh" | "kho";
type Form = "ly_thuyet" | "bai_tap";
const B3 = "CNCTM1 Bài 3. Phôi và lượng dư gia công";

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

// ───────── PHẦN I — 6 câu A–D (dễ → khó) ─────────
const phan1: MultipleChoiceQuestion[] = [
  MC(
    B3,
    "Trục khuỷu bằng thép, chịu va đập, sản xuất 10.000 chiếc/năm. Loại phôi hợp lý nhất là:",
    ["Phôi cán thanh tròn", "Đúc khuôn cát, làm khuôn bằng tay", "Rèn khuôn", "Đúc ly tâm"],
    2,
    "Chịu va đập → cần thớ kim loại chạy theo hình chi tiết, hạt mịn → rèn. Loạt lớn nên đáng làm khuôn rèn. Phôi cán phay bỏ nhiều; đúc khuôn tay hạt thô, chỉ hợp đơn chiếc; ly tâm dành cho vật tròn xoay rỗng.",
    "de",
  ),
  MC(
    B3,
    "Tra Bảng 16 Phụ lục C3 (gang xám, khuôn cát, cấp chính xác II). Nắp gang có kích thước lớn nhất 220 mm; mặt trên khi rót và mặt đáy đều gia công, cách nhau 40 mm. Lượng dư hai mặt này là:",
    [
      "Mặt trên 4,0; mặt đáy 3,0 (±0,5)",
      "Mặt trên 4,5; mặt đáy 3,5 (±0,8)",
      "Mặt trên 3,0; mặt đáy 4,0 (±0,5)",
      "Mặt trên 3,5; mặt đáy 2,5 (±0,5)",
    ],
    0,
    'Hàng "> 120 ÷ 260" (kích thước lớn nhất 220), cột "Đến 50" (hai mặt cách nhau 40) → Trên 4,0; Dưới, bên 3,0; dung sai ±0,5. Phương án 3,5/2,5 là hàng "Đến 120" (tra nhầm hàng); 4,5/3,5 là cột "> 50 – 120" (tra nhầm cột).',
    "de",
    "bai_tap",
  ),
  MC(
    B3,
    "Tra Bảng 16 Phụ lục C3. Bàn máy gang xám, vật đúc cấp II, dài 400 mm (kích thước lớn nhất); hai mặt đầu đều gia công và là mặt bên khi rót. Chiều dài phôi là:",
    ["406 ± 0,8 mm", "410 ± 1,5 mm", "411,5 ± 1,5 mm", "413 ± 1,5 mm"],
    1,
    'Hàng "> 260 ÷ 500", cột "> 260 – 500" (khoảng cách hai mặt đầu 400), dòng "Dưới, bên": 5,0 (±1,5) mỗi mặt → 400 + 5 + 5 = 410 ± 1,5. 406 là cộng 3 mm mỗi mặt theo quy ước đề thi, không phải số tra bảng; 411,5 và 413 là lấy nhầm số của mặt trên (6,5).',
    "trung-binh",
    "bai_tap",
  ),
  MC(
    B3,
    "Trục bậc thép C45 nặng 2,6 kg, cần làm 20 chiếc để sửa máy. Phôi cán nặng 4,3 kg ($K \\approx 0{,}60$); phôi rèn khuôn nặng 3,4 kg ($K \\approx 0{,}76$). Nên chọn:",
    [
      "Rèn khuôn, vì $K \\ge 0{,}7$ là điều kiện bắt buộc",
      "Phôi cán, vì tiền làm khuôn rèn chia cho 20 chiếc quá đắt",
      "Đúc khuôn cát, vì rẻ nhất cho số lượng ít",
      "Rèn khuôn, vì cơ tính luôn quan trọng hơn giá thành",
    ],
    1,
    "Đơn chiếc, loạt nhỏ: chi phí làm khuôn rèn chia cho 20 chiếc không bù được 0,9 kg thép tiết kiệm mỗi chiếc → dùng phôi cán có sẵn, chấp nhận $K$ thấp. $K \\lt 0{,}7$ là dấu hiệu nên xem lại, không phải điều cấm. Phôi đúc hạt thô, cơ tính kém hơn rèn, không hợp trục chịu lực.",
    "trung-binh",
  ),
  MC(
    B3,
    "Bích gang xám có lỗ lắp ghép Ø50, sản xuất 800 chiếc/năm (hàng loạt vừa). Theo ghi chú dưới Bảng 22 Phụ lục C3, lỗ Ø50 nên:",
    [
      "Khoan từ đặc, vì không vượt 50 mm",
      "Khoan từ đặc, vì lỗ lắp ghép cần chính xác",
      "Đúc bằng lõi, vì lớn hơn 30 mm",
      "Đúc ly tâm cả chi tiết để có lỗ",
    ],
    2,
    "Ghi chú: lỗ lớn nhất gia công bằng khoan vật đúc đặc thường là 20 mm (sản xuất lớn), 30 mm (hàng loạt), 50 mm (đơn chiếc). Hàng loạt mà lỗ 50 > 30 → đúc lỗ bằng lõi rồi khoét, doa. Mốc 50 mm chỉ cho đơn chiếc. Bích có đế rộng, không đúc ly tâm.",
    "kho",
  ),
  MC(
    B3,
    "Bích có cổ đúc khuôn cát: mặt phân khuôn ở mặt đáy đế, cả vật nằm trong khuôn dưới, cổ quay xuống. Theo quy ước bản vẽ lồng phôi của môn, lượng dư mặt đáy đế và mặt đầu cổ lần lượt là:",
    ["3 mm và 4 mm", "3 mm và 3 mm", "4 mm và 4 mm", "4 mm và 3 mm"],
    3,
    "Mặt đáy đế quay lên, là mặt trên khi rót (xỉ, rỗ khí nổi lên) → 4 mm. Mặt đầu cổ nằm dưới → 3 mm như các mặt gia công khác.",
    "kho",
    "bai_tap",
  ),
];

// ───────── PHẦN II — 3 câu Đúng/Sai (dễ → khó) ─────────
const phan2: TrueFalseQuestion[] = [
  TF(
    B3,
    "Chọn loại phôi theo vật liệu và dạng sản xuất.",
    [
      ["Thân máy bằng gang xám làm phôi đúc.", true],
      ["Gang xám rèn khuôn được nếu nung đủ nóng.", false],
      ["Ống lót đồng thanh rỗng, 3.000 chiếc: đúc ly tâm.", true],
      ["Chốt thép làm 5 chiếc để sửa máy: nên rèn khuôn để tiết kiệm thép.", false],
    ],
    "a) Đúng: gang chỉ đúc. b) Sai: gang giòn, không biến dạng dẻo nên không rèn, cán. c) Đúng: vật tròn xoay rỗng, đúc ly tâm không cần lõi. d) Sai: 5 chiếc không đáng làm khuôn rèn → dùng phôi cán có sẵn.",
    "de",
  ),
  TF(
    B3,
    "Tấm đế gang xám dài 240, rộng 160, cao 60 mm, mọi mặt gia công, hàng loạt vừa (vật đúc cấp II); mặt 240 × 160 ở phía trên khi rót. Tra Bảng 16 Phụ lục C3.",
    [
      ['Tra ở hàng "> 120 ÷ 260" vì kích thước lớn nhất là 240.', true],
      ["Chiều cao phôi là 68 ± 0,8 mm.", true],
      ["Chiều rộng phôi là 166 mm.", false],
      ["Mặt đáy có lượng dư lớn hơn mặt trên vì chịu sức nặng của kim loại lỏng.", false],
    ],
    'a) Đúng. b) Đúng: cột "> 50 – 120" (vì 60): trên 4,5, dưới 3,5 → 60 + 4,5 + 3,5 = 68, dung sai ±0,8. c) Sai: cột "> 120 – 260" (vì 160), mặt bên 4,0 → 160 + 4 + 4 = 168 ± 1; 166 là cộng 3 mm theo quy ước đề thi. d) Sai: xỉ, rỗ khí nổi lên nên mặt trên có lượng dư lớn nhất.',
    "trung-binh",
    "bai_tap",
  ),
  TF(
    B3,
    "Bích gang xám GX 15-32, khoảng 2,5 kg, 800 chiếc/năm: đế Ø140 dày 20, cổ Ø80 cao 30, lỗ suốt Ø50, 4 lỗ Ø11 trên đế.",
    [
      ["Loại phương án rèn khuôn vì gang không biến dạng dẻo được.", true],
      ["Đúc khuôn cát, làm khuôn bằng máy, mẫu gỗ (vật đúc cấp II) hợp với sản lượng này.", true],
      ["4 lỗ Ø11 chắc chắn đúc được bằng lõi vì lớn hơn 10 mm.", false],
      ["Theo quy ước lồng phôi của môn, nếu 4 lỗ Ø11 khoan từ đặc thì vùng lỗ được gạch lưới.", true],
    ],
    "a) Đúng. b) Đúng: hàng loạt vừa → làm khuôn bằng máy, cấp II. c) Sai: đế dày 20 → Bảng 23 (gang, thành 20 – 30) cho lỗ đúc nhỏ nhất 10 – 15 mm, tức Ø11 chưa chắc đúc được; lõi nhỏ dễ gãy, lệch → khoan từ đặc. d) Đúng: lỗ không đúc là kim loại sẽ khoan bỏ → gạch lưới như lượng dư.",
    "kho",
  ),
];

// ───────── PHẦN III — 5 câu trả lời ngắn (dễ → khó) ─────────
const phan3: ShortAnswerQuestion[] = [
  SA(
    B3,
    "Tra Bảng 1 Phụ lục C3 (phôi thép cán). Trục bậc có đường kính lớn nhất Ø30, dài 150 mm. Đường kính phôi là bao nhiêu mm?",
    "33",
    '$L/d = 150/30 = 5$ → cột "> 4 – 8"; dòng đường kính 30 → phôi Ø33.',
    "de",
  ),
  SA(
    B3,
    "Tấm đế gang xám dài 240, rộng 160, cao 60 mm, mọi mặt gia công, vật đúc cấp II; mặt 240 × 160 ở phía trên khi rót. Tra Bảng 16 Phụ lục C3: chiều dài phôi là bao nhiêu mm?",
    "248",
    'Hàng "> 120 ÷ 260" (vì 240), cột "> 120 – 260" (vì 240), mặt bên 4,0 → 240 + 4 + 4 = 248 (±1).',
    "trung-binh",
  ),
  SA(
    B3,
    "Chi tiết nặng 3,2 kg. Để hệ số sử dụng vật liệu $K$ không nhỏ hơn 0,8 thì phôi nặng nhiều nhất bao nhiêu kg? (Ghi số nguyên.)",
    "4",
    "$K = \\dfrac{M_{ct}}{M_{ph}} \\ge 0{,}8 \\Rightarrow M_{ph} \\le \\dfrac{3{,}2}{0{,}8} = 4$ kg.",
    "trung-binh",
  ),
  SA(
    B3,
    "Bích gang có lỗ Ø50 đúc bằng lõi. Theo quy ước bản vẽ lồng phôi của môn (lỗ đúc bằng lõi lấy 4 mm mỗi phía), đường kính lỗ trên phôi là bao nhiêu mm?",
    "42",
    "Lỗ: phôi nhỏ hơn chi tiết. $50 - 4 - 4 = 42$ mm (ghi Ø42 ± 0,5).",
    "kho",
  ),
  SA(
    B3,
    "Bích có cổ cao tổng 50 mm, mặt đáy đế là mặt trên khi rót, mặt đầu cổ nằm dưới, cả hai đều gia công. Theo quy ước lồng phôi của môn (mặt trên khi rót 4 mm, mặt gia công khác 3 mm), chiều cao phôi là bao nhiêu mm?",
    "57",
    "$50 + 4 + 3 = 57$ mm (ghi 57 ± 0,5).",
    "kho",
  ),
];

const questions: ExamQuestion[] = [...phan1, ...phan2, ...phan3];

// ───── Soát máy ─────
if (phan1.length !== 6 || phan2.length !== 3 || phan3.length !== 5) throw new Error("Phải đúng 6 + 3 + 5 câu.");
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
console.log(`Phần I: đáp án A/B/C/D = ${viTri.join("/")} · đáp án dài nhất ${daiNhat}/6`);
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
  const tag = (s: string) => `$t$${s}$t$`;
  // Ghi đề môn cnctm, tắt trigger chép sang ngân hàng (mặc định môn vat-ly); không gán exam_classes.
  // Nối id đề vào exam_ids của mục Luyện tập 491 (giữ đề 1400 đang có).
  const sql = `begin;
alter table public.exams disable trigger trg_exams_sync_bank;
with e as (
  insert into public.exams (title, duration_minutes, published, questions, topic, difficulty, subject_code)
  select ${tag(TITLE)}, ${DURATION}, true, ${tag(JSON.stringify(questions))}::jsonb, ${tag(TOPIC)}, 'trung-binh', 'cnctm'
  where not exists (select 1 from public.exams where title = ${tag(TITLE)})
  returning id
)
update public.lesson_items li set exam_ids = li.exam_ids || array[e.id]
from e where li.id = ${ITEM_ID} and li.lesson_id = 205 and li.kind = 'luyen_tap' and not (e.id = any(li.exam_ids));
alter table public.exams enable trigger trg_exams_sync_bank;
commit;
select e.id, e.subject_code, e.published, e.question_count, e.type_counts,
  (select count(*) from public.question_bank b where b.source_exam_id = e.id) as vao_ngan_hang,
  (select exam_ids from public.lesson_items where id = ${ITEM_ID}) as exam_ids_491
from public.exams e where e.title = ${tag(TITLE)};
`;
  fs.writeFileSync(process.argv[i + 1], sql);
  console.log(`SQL → ${process.argv[i + 1]}`);
}
