// 3 dạng câu hỏi theo cấu trúc đề thi 2025 (GDPT 2018).
// Các trường *html chứa văn bản + ảnh công thức (<img class="eq">) hoặc hình vẽ.

// Nhãn phân tích, gắn khi soạn đề (skill up-de-kiem-tra hoặc trình soạn):
//  topic  -> tên chủ đề, khớp public.question_topics.name (chuẩn hoá theo lớp).
//            Nên trỏ đúng YÊU CẦU CẦN ĐẠT (chủ đề con của bài) chứ không dừng ở tên bài:
//            mục phụ đạo vẫn gom lên tầng bài, còn nhãn mịn cho biết em hổng phần nào.
//  form   -> "lý thuyết" hay "bài tập" — để tách chỗ hổng của học sinh
export type QuestionForm = "ly_thuyet" | "bai_tap";

export const QUESTION_FORM_LABELS: Record<QuestionForm, string> = {
  ly_thuyet: "Lý thuyết",
  bai_tap: "Bài tập",
};

interface QuestionTags {
  topic?: string;
  form?: QuestionForm | "";
  difficulty?: Difficulty;
  /** Nguồn của nhãn `difficulty`: "gv" = giáo viên tự bấm chọn, "ai" = AI gợi ý (chưa được
   *  giáo viên xác nhận lại) — chỉ có ý nghĩa khi `difficulty` khác rỗng. Thiếu key này (đề cũ
   *  gắn từ trước khi có tính năng phân biệt nguồn) nghĩa là không rõ nguồn. */
  difficultySource?: DifficultySource;
  /** Chỉ có ý nghĩa khi đề này là quiz "Kiểm tra nhanh" gắn cho đúng 1 bài (item.exam_ids[0]):
   *  vị trí (0-based) của khối <h3> lý thuyết liên quan trong body_html mục lý thuyết của
   *  CHÍNH bài đó — dùng để "Ôn ngay" nhảy thẳng + tô màu đúng đoạn thay vì cả mục lý thuyết.
   *  Xem features/lessons/theory-sections.ts (wrapTheorySections sinh id "theory-sec-<itemId>-<n>"). */
  theorySection?: number;
  /** Ghi chú lỗi tư duy cho từng phương án SAI, hiện ở chế độ Luyện tập "Từng câu" khi em chọn sai phương án đó.
   *  Khoá: nhãn phương án ("A"…"D") với trắc nghiệm; chỉ số ý 0-based ("0"…"3") với đúng–sai (chỉ ý em chọn sai).
   *  Một câu ≤ 25 từ, nêu đúng lỗi tư duy, không vai "thầy". Backfill: scripts/backfill-distractor-notes.mts. */
  distractorNotes?: Record<string, string>;
  /** Giáo viên đã bấm "Bỏ qua cảnh báo" cho câu này (lib/question-lint.ts bắt nhầm) — câu không còn bị chặn Lưu/Đăng.
   *  question_content_hash() loại khoá này (migration 20261011…_question_bank_lint_flags) để không sinh câu trùng. */
  lint_ignored?: boolean;
  /** Câu chùm kiểu đề Bộ ("Nội dung câu 1 và 2: …"): html THÔNG TIN CHUNG, chép giống hệt vào mọi câu
   *  của chùm để câu rút lẻ (luyện tập, phụ đạo, thăng hạng) vẫn tự đủ. `question` chỉ còn phần hỏi riêng. */
  dan?: string;
  /** Mã chùm trong đề ("g1", "g2"…): câu LIỀN NHAU cùng mã được gói chung một khung. Xem features/exams/cau-chum.ts. */
  nhom?: string;
  /** Câu dùng kết quả câu trước trong chùm (vd câu 6 tính từ đáp số câu 5) — để phân tích "đúng câu 1, sai câu 2". */
  noiCauTruoc?: boolean;
}

export interface MultipleChoiceQuestion extends QuestionTags {
  type: "multiple_choice";
  question: string;
  options: string[]; // 4 đáp án A–D
  answer: number; // chỉ số đáp án đúng (0–3)
  explanation: string;
}

export interface TrueFalseQuestion extends QuestionTags {
  type: "true_false";
  question: string;
  statements: { text: string; answer: boolean }[]; // 4 ý a) b) c) d)
  explanation: string;
}

export interface ShortAnswerQuestion extends QuestionTags {
  type: "short_answer";
  question: string;
  answer: string; // tối đa 4 ký tự: chữ số, dấu trừ, dấu phẩy (vd "-1,5")
  explanation: string;
}

export interface EssayQuestion extends QuestionTags {
  type: "essay";
  question: string;
  suggestedAnswer: string;
  gradingGuide: string;
  explanation: string;
}

/** Câu dịch tự do (AVCN): học sinh gõ bản dịch, máy chấm theo % số chữ khớp với bản dịch mẫu
 *  (xem `translationScore`). `answers` = các bản dịch chấp nhận được, lấy bản khớp nhất. */
export interface TranslationQuestion extends QuestionTags {
  type: "translation";
  question: string;
  answers: string[];
  /** Điểm tối đa của câu (mặc định 0,5). */
  points?: number;
  explanation: string;
}

export type ExamQuestion =
  | MultipleChoiceQuestion
  | TrueFalseQuestion
  | ShortAnswerQuestion
  | EssayQuestion
  | TranslationQuestion;

export const QUESTION_TYPE_LABELS: Record<ExamQuestion["type"], string> = {
  multiple_choice: "Trắc nghiệm nhiều phương án",
  true_false: "Đúng – Sai",
  short_answer: "Trả lời ngắn",
  essay: "Tự luận",
  translation: "Dịch",
};

/** Thứ tự chuẩn TN 4 đáp án → Đúng–Sai → Trả lời ngắn → Tự luận (cấu trúc đề thi 2025),
 * dùng để nhóm "bảng câu hỏi" lúc học sinh làm bài và sắp lại câu lấy từ ngân hàng câu hỏi. */
export const QUESTION_TYPE_ORDER: ExamQuestion["type"][] = [
  "multiple_choice",
  "true_false",
  "short_answer",
  "essay",
  "translation",
];

/** Gom chỉ số câu (0-based) theo QUESTION_TYPE_ORDER — dùng để vẽ "bảng câu hỏi" chia theo mục
 * mà không đổi số thứ tự câu gốc (giữ nguyên `index+1` để khớp với QuestionCard/chấm điểm). */
export function groupQuestionIndexesByType(
  questions: { type: ExamQuestion["type"] }[],
): { type: ExamQuestion["type"]; indices: number[] }[] {
  return QUESTION_TYPE_ORDER.map((type) => ({
    type,
    indices: questions.map((_, i) => i).filter((i) => questions[i].type === type),
  })).filter((s) => s.indices.length > 0);
}

export interface SchoolClass {
  id: number;
  name: string;
  slug: string;
  color: string;
  icon: string;
  sort_order: number;
  active: boolean;
}

export type Difficulty = "" | "de" | "trung-binh" | "kho";

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  "": "Chưa phân loại",
  de: "Dễ",
  "trung-binh": "Trung bình",
  kho: "Khó",
};

/** Nguồn gắn nhãn mức độ: "gv" = giáo viên tự bấm chọn tay, "ai" = AI gợi ý chưa qua tay giáo
 *  viên xác nhận lại (nút "AI gắn nhãn" ở trang Đăng đề / script backfill ngân hàng câu hỏi). */
export type DifficultySource = "gv" | "ai";

export interface Exam {
  id: number;
  title: string;
  duration_minutes: number;
  published: boolean;
  questions: ExamQuestion[];
  topic?: string;
  difficulty?: Difficulty;
  created_at?: string;
  cnc_key?: string | null;
  pass_score?: number | null; // điểm đạt thang 10, null = giáo viên chưa cấu hình
}

// ── Đề lược đáp án (P0 #1, 24/10/2026) ─────────────────────────────────────────
// Học sinh KHÔNG đọc được exams.questions: RPC get_exam_for_taking trả bản đã lược (danh sách trắng ở
// DB: exam_q_public). Kiểu riêng để code không thể "lỡ tay" đọc q.answer ở chỗ chưa nộp bài; đừng nới
// `Exam` (kiểu của staff) cho khớp. ExamQuestion gán được vào ExamQuestionPublic (thừa trường thì được).
type OmitUnion<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;

export type ExamQuestionPublic = OmitUnion<
  ExamQuestion,
  | "answer"
  | "answers"
  | "explanation"
  | "suggestedAnswer"
  | "gradingGuide"
  | "distractorNotes"
  | "difficultySource"
  | "lint_ignored"
  | "statements"
> &
  // Chỉ true_false có statements; ở bản lược mỗi ý chỉ còn `text`.
  { statements?: { text: string }[] };

export interface ExamForTaking {
  id: number;
  title: string;
  duration_minutes: number;
  published: boolean;
  pass_score?: number | null;
  question_count?: number | null;
  cnc_key?: string | null;
  /** true: người xem là staff được xem đáp án — questions là bản đầy đủ (đề làm thử/xem đáp án). */
  full: boolean;
  /** Đề kiểm tra/BTVN/định kỳ (exam_is_assessment) — không đưa vào pool luyện tập/phụ đạo của học sinh. */
  is_assessment?: boolean;
  questions: ExamQuestionPublic[];
}

/** Đề đầy đủ đáp án (chỉ staff nhận được từ get_exam_for_taking). */
export function isFullExam(e: ExamForTaking): e is ExamForTaking & { full: true; questions: ExamQuestion[] } {
  return e.full === true;
}

/** Gói trả về của submit_exam_attempt: điểm do server chấm + đề ĐỦ đáp án/lời giải để xem lại. */
export type ExamSubmitResult = ExamSubmitBase &
  (
    | { answers_revealed: true; questions: ExamQuestion[] }
    // Đề đánh giá chưa đủ 3 lượt nộp / chưa đạt: câu hỏi vẫn có nhưng đã lược đáp án + lời giải; per_question (đúng/sai) luôn có.
    | { answers_revealed: false; questions: ExamQuestionPublic[] }
  );

interface ExamSubmitBase {
  result_id: number;
  exam_id: number;
  score10: number;
  duration_seconds: number | null;
  created_at: string;
  correct_count: number;
  responses: QuestionResponse[];
  earned: number;
  max: number;
  per_question: { question_index?: number; earned: number; max: number; is_correct: boolean }[];
  /** Đề chỉ mở đáp án khi đạt từ 7,0 (đề ngân hàng các trường / thi thử trường–sở ở mục Kiểm tra). */
  reveal_at_70?: boolean;
}

/** Gói trả về của check_practice_answer: chấm đúng 1 câu + câu đầy đủ (đáp án, lời giải, distractorNotes). */
export interface PracticeAnswerCheck {
  exam_id: number;
  question_index: number;
  earned: number;
  max: number;
  is_correct: boolean;
  question: ExamQuestion;
}

// Bài làm của học sinh: song song với mảng questions
//  multiple_choice → number | null; true_false → (boolean|null)[4]; short_answer → string
export type QuestionResponse = number | null | (boolean | null)[] | string;

export interface GradedQuestion {
  earned: number; // điểm đạt được của câu
  max: number; // điểm tối đa của câu
}

// Trọng số chấm: TN 0,25đ/câu; đúng/sai chấm lũy tiến 0,1/0,25/0,5/1đ;
// trả lời ngắn 0,25đ/câu. Điểm cuối quy về thang 10.
const TF_SCALE = [0, 0.1, 0.25, 0.5, 1];

/** Tách bản dịch thành các "chữ" (tiếng): chữ thường, bỏ dấu câu và dấu thanh (em gõ thiếu dấu
 *  trên điện thoại vẫn được tính — đề kiểm tra nghĩa của từ, không chấm chính tả). */
export function translationTokens(text: string): string[] {
  return text
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/đ/g, "d")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .filter(Boolean);
}

/** Tỉ lệ chữ đúng, 0–1: số chữ trùng (không tính thứ tự, mỗi chữ mẫu chỉ khớp một lần)
 *  chia cho max(số chữ mẫu, số chữ em viết) — viết thừa chữ thì bị trừ, nên dán cả
 *  đoạn từ vựng vào cũng không được điểm cao. Lấy bản dịch mẫu khớp nhất. */
export function translationScore(answers: string[], given: string): number {
  const g = translationTokens(given);
  if (g.length === 0) return 0;
  let best = 0;
  for (const ref of answers) {
    const r = translationTokens(ref);
    if (r.length === 0) continue;
    const pool = new Map<string, number>();
    for (const w of r) pool.set(w, (pool.get(w) ?? 0) + 1);
    let hit = 0;
    for (const w of g) {
      const n = pool.get(w) ?? 0;
      if (n > 0) {
        hit += 1;
        pool.set(w, n - 1);
      }
    }
    best = Math.max(best, hit / Math.max(r.length, g.length));
  }
  return best;
}

export function gradeQuestion(
  q: ExamQuestion,
  r: QuestionResponse,
): GradedQuestion {
  switch (q.type) {
    case "multiple_choice":
      return { earned: r === q.answer ? 0.25 : 0, max: 0.25 };
    case "true_false": {
      const picks = Array.isArray(r) ? r : [];
      const correct = q.statements.filter(
        (s, i) => picks[i] === s.answer,
      ).length;
      return { earned: TF_SCALE[correct] ?? 0, max: 1 };
    }
    case "short_answer": {
      const norm = (v: string) => v.trim().replace(".", ",");
      const given = typeof r === "string" ? r : "";
      return {
        earned: given && norm(given) === norm(q.answer) ? 0.25 : 0,
        max: 0.25,
      };
    }
    case "essay":
      // Tự luận do giáo viên chấm; không cộng vào điểm tự động.
      return { earned: 0, max: 0 };
    case "translation": {
      const max = q.points ?? 0.5;
      const given = typeof r === "string" ? r : "";
      return { earned: Math.round(translationScore(q.answers, given) * max * 100) / 100, max };
    }
  }
}

export interface GradeSummary {
  score10: number; // thang 10, làm tròn 2 chữ số
  earned: number;
  max: number;
  correctCount: number; // số câu đạt trọn điểm
}

export function gradeExam(
  questions: ExamQuestion[],
  responses: QuestionResponse[],
): GradeSummary {
  let earned = 0;
  let max = 0;
  let correctCount = 0;
  questions.forEach((q, i) => {
    const g = gradeQuestion(q, responses[i]);
    earned += g.earned;
    max += g.max;
    if (g.earned === g.max && g.max > 0) correctCount += 1;
  });
  const score10 = max > 0 ? Math.round((earned / max) * 1000) / 100 : 0;
  return { score10, earned, max, correctCount };
}

// Một dòng public.exam_question_results — chốt đúng/sai + nhãn từng câu lúc nộp bài.
export interface QuestionResultRow {
  question_index: number;
  topic_id: number | null;
  topic_name: string;
  form: string;
  qtype: string;
  earned: number;
  max: number;
  is_correct: boolean;
  difficulty: Difficulty;
}

export function buildQuestionResults(
  questions: ExamQuestion[],
  responses: QuestionResponse[],
  topicIdByName?: Map<string, number>,
): QuestionResultRow[] {
  return questions.map((q, i) => {
    const g = gradeQuestion(q, responses[i]);
    const name = (q.topic ?? "").trim();
    return {
      question_index: i,
      topic_id: name ? (topicIdByName?.get(name) ?? null) : null,
      topic_name: name,
      form: q.form ?? "",
      qtype: q.type,
      earned: g.earned,
      max: g.max,
      is_correct: g.max > 0 && g.earned === g.max,
      difficulty: q.difficulty ?? "",
    };
  });
}

/** Tên chủ đề xuất hiện trên các câu của đề. */
export function questionTopicNames(questions: ExamQuestion[]): string[] {
  return [
    ...new Set(
      questions.map((q) => (q.topic ?? "").trim()).filter((t) => t !== ""),
    ),
  ];
}

export function emptyResponses(questions: { type: ExamQuestion["type"] }[]): QuestionResponse[] {
  return questions.map((q) => {
    if (q.type === "true_false") return [null, null, null, null];
    if (q.type === "short_answer" || q.type === "essay" || q.type === "translation") return "";
    return null;
  });
}

export function isAnswered(q: { type: ExamQuestion["type"] }, r: QuestionResponse): boolean {
  if (q.type === "multiple_choice") return r !== null;
  if (q.type === "true_false")
    return Array.isArray(r) && r.some((v) => v !== null);
  return typeof r === "string" && r.trim() !== "";
}

// ── Xem lại bài làm ────────────────────────────────────────────────────────────
// Trạng thái một câu khi xem lại: "manual" là tự luận, thầy chấm tay.
export type QuestionStatus =
  | "correct"
  | "partial"
  | "wrong"
  | "skipped"
  | "manual";

export const QUESTION_STATUS_LABELS: Record<QuestionStatus, string> = {
  correct: "Đúng",
  partial: "Đúng một phần",
  wrong: "Sai",
  skipped: "Bỏ qua",
  manual: "Thầy chấm",
};

export function questionStatus(
  q: ExamQuestion,
  r: QuestionResponse,
): QuestionStatus {
  if (q.type === "essay") return "manual";
  if (!isAnswered(q, r)) return "skipped";
  const g = gradeQuestion(q, r);
  if (g.max > 0 && g.earned >= g.max) return "correct";
  return g.earned > 0 ? "partial" : "wrong";
}

/** Bảng thống kê theo từng dạng câu hỏi có trong đề. */
export interface TypeStat {
  type: ExamQuestion["type"];
  label: string;
  total: number;
  correct: number;
  partial: number;
  wrong: number;
  skipped: number;
  earned: number;
  max: number;
}

export function statsByType(
  questions: ExamQuestion[],
  responses: QuestionResponse[],
): TypeStat[] {
  const byType = new Map<ExamQuestion["type"], TypeStat>();
  questions.forEach((q, i) => {
    let stat = byType.get(q.type);
    if (!stat) {
      stat = {
        type: q.type,
        label: QUESTION_TYPE_LABELS[q.type],
        total: 0,
        correct: 0,
        partial: 0,
        wrong: 0,
        skipped: 0,
        earned: 0,
        max: 0,
      };
      byType.set(q.type, stat);
    }
    const g = gradeQuestion(q, responses[i]);
    const status = questionStatus(q, responses[i]);
    stat.total += 1;
    stat.earned += g.earned;
    stat.max += g.max;
    if (status === "correct") stat.correct += 1;
    else if (status === "partial") stat.partial += 1;
    else if (status === "wrong") stat.wrong += 1;
    else if (status === "skipped") stat.skipped += 1;
  });
  return [...byType.values()];
}

// ---------- Nhãn chủ đề: so khớp với danh mục public.question_topics ----------
// Nhãn chỉ có giá trị khi `topic` khớp ĐÚNG tên trong danh mục: buildQuestionResults
// tra theo tên để lấy topic_id, mà tutoring_needs.topic_id là NOT NULL — lệch một chữ
// là câu đó rơi khỏi mọi thống kê chủ đề, không báo lỗi ở đâu cả.

/** Khoá so khớp tên chủ đề: gom khoảng trắng, không phân biệt hoa/thường. */
export function topicKey(name: string): string {
  return name.trim().replace(/\s+/g, " ").toLowerCase();
}

function cleanTopic(name: string): string {
  return name.trim().replace(/\s+/g, " ");
}

export interface TagAudit {
  total: number;
  tagged: number; // số câu có cả topic + form
  missingTopic: number[]; // số câu (đếm từ 1) thiếu chủ đề
  missingForm: number[]; // số câu thiếu/sai loại
  missingDifficulty: number[]; // số câu chưa gắn mức độ — không chặn Đăng, chỉ nhắc
  known: { name: string; count: number }[]; // chủ đề có trong danh mục
  unknown: { name: string; count: number }[]; // chủ đề chưa có trong danh mục
  // Gắn ở tầng bài trong khi bài đó đã có yêu cầu cần đạt con — vẫn thống kê được,
  // chỉ là thầy sẽ không biết em hổng đúng phần nào. Nhắc, không chặn.
  coarse: { name: string; count: number }[];
}

/**
 * Soát nhãn của cả đề trước khi đăng.
 * `catalog` là tên mọi chủ đề của khối (cả tầng bài lẫn yêu cầu cần đạt);
 * `coarseNames` là tên chủ đề tầng bài đã có yêu cầu cần đạt con.
 */
export function auditQuestionTags(
  questions: ExamQuestion[],
  catalog: string[],
  coarseNames: string[] = [],
): TagAudit {
  const canon = new Map(catalog.map((n) => [topicKey(n), cleanTopic(n)]));
  const counts = new Map<string, { name: string; count: number; known: boolean }>();
  const audit: TagAudit = {
    total: questions.length,
    tagged: 0,
    missingTopic: [],
    missingForm: [],
    missingDifficulty: [],
    known: [],
    unknown: [],
    coarse: [],
  };
  const coarse = new Set(coarseNames.map(topicKey));
  questions.forEach((q, i) => {
    const name = cleanTopic(q.topic ?? "");
    const form = q.form ?? "";
    const formOk = form === "ly_thuyet" || form === "bai_tap";
    if (!name) audit.missingTopic.push(i + 1);
    if (!formOk) audit.missingForm.push(i + 1);
    if (!q.difficulty) audit.missingDifficulty.push(i + 1);
    if (name && formOk) audit.tagged += 1;
    if (!name) return;
    const key = topicKey(name);
    const cur = counts.get(key) ?? {
      name: canon.get(key) ?? name,
      count: 0,
      known: canon.has(key),
    };
    cur.count += 1;
    counts.set(key, cur);
  });
  for (const v of counts.values()) {
    (v.known ? audit.known : audit.unknown).push({ name: v.name, count: v.count });
    if (v.known && coarse.has(topicKey(v.name)))
      audit.coarse.push({ name: v.name, count: v.count });
  }
  const byCount = (a: { name: string; count: number }, b: { name: string; count: number }) =>
    b.count - a.count || a.name.localeCompare(b.name, "vi");
  audit.known.sort(byCount);
  audit.unknown.sort(byCount);
  audit.coarse.sort(byCount);
  return audit;
}

/** Đề đã gắn đủ nhãn và mọi chủ đề đều có trong danh mục? */
export function tagsComplete(audit: TagAudit): boolean {
  return (
    audit.total > 0 &&
    audit.missingTopic.length === 0 &&
    audit.missingForm.length === 0 &&
    audit.unknown.length === 0
  );
}

/** Ghi lại tên chủ đề theo đúng chính tả trong danh mục (khớp bỏ qua hoa/thường). */
export function canonicalizeQuestionTopics(
  questions: ExamQuestion[],
  catalog: string[],
): ExamQuestion[] {
  const canon = new Map(catalog.map((n) => [topicKey(n), cleanTopic(n)]));
  return questions.map((q) => {
    const raw = cleanTopic(q.topic ?? "");
    if (!raw) return q;
    const name = canon.get(topicKey(raw)) ?? raw;
    return name === q.topic ? q : ({ ...q, topic: name } as ExamQuestion);
  });
}

// ---------- Luyện tập: thời lượng theo dạng câu ----------
// Câu lý thuyết 30 giây, câu bài tập 90 giây (1' 30s; nâng từ 15s/45s ngày 30/9/2026 theo góp ý học sinh). Câu chưa gắn nhãn `form` coi như bài tập
// để không ép giờ quá tay. Tổng thời lượng của phiên = tổng thời lượng các câu.
export const SECONDS_PER_FORM: Record<QuestionForm, number> = {
  ly_thuyet: 30,
  bai_tap: 90,
};

export function questionSeconds(q: { form?: QuestionForm | "" }): number {
  return q.form === "ly_thuyet"
    ? SECONDS_PER_FORM.ly_thuyet
    : SECONDS_PER_FORM.bai_tap;
}

export function totalSeconds(questions: { form?: QuestionForm | "" }[]): number {
  return questions.reduce((sum, q) => sum + questionSeconds(q), 0);
}

/** Thời lượng trung bình một câu của ngân hàng — để ước lượng trước khi bốc câu. */
export function averageSeconds(questions: { form?: QuestionForm | "" }[]): number {
  if (questions.length === 0) return SECONDS_PER_FORM.bai_tap;
  return totalSeconds(questions) / questions.length;
}

/** Bốc ngẫu nhiên n phần tử (Fisher–Yates trên bản sao, không đụng mảng gốc). */
export function pickRandom<T>(items: T[], n: number): T[] {
  const pool = [...items];
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, Math.max(0, Math.min(n, pool.length)));
}

/** mm:ss */
export function formatClock(totalSec: number): string {
  const safe = Math.max(0, Math.round(totalSec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}
