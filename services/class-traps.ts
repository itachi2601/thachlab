/**
 * Bẫy của lớp (14/12/2026): giáo viên chọn câu cả lớp hay sa bẫy (bảng chữa bài → "Lưu vào Bẫy của lớp"),
 * học sinh luyện bằng câu tương tự cùng dạng, chấm từng câu ngay, sai thì câu gốc vào Kho bẫy cá nhân.
 * Lớp "xoá" một bẫy khi ≥ 5 HS đã thử và ≥ 80% số đó làm đúng ở 2 ngày khác nhau.
 * RPC: migration 20261214150000_bay_cua_lop.sql.
 */
import { getSupabase } from "@/services/supabase";

// ---------- Phía giáo viên ----------

export interface SavedClassTrap {
  question_index: number;
  trap_id: number;
  why: string | null;
  avoid: string | null;
  trap_note: string | null;
}

export async function fetchClassTrapsOfExam(classId: number, examId: number): Promise<SavedClassTrap[]> {
  const { data, error } = await getSupabase().rpc("class_traps_of_exam", { p_class_id: classId, p_exam_id: examId });
  if (error) throw error;
  return (data ?? []) as SavedClassTrap[];
}

export async function saveClassTrap(args: {
  classId: number;
  examId: number;
  questionIndex: number;
  pctCorrect: number | null;
  trapNote: string;
  why: string;
  avoid: string;
}): Promise<number> {
  const { data, error } = await getSupabase().rpc("class_trap_save", {
    p_class_id: args.classId,
    p_exam_id: args.examId,
    p_question_index: args.questionIndex,
    p_pct_correct: args.pctCorrect ?? 0,
    p_trap_note: args.trapNote,
    p_why: args.why,
    p_avoid: args.avoid,
  });
  if (error) throw error;
  return Number(data);
}

export async function removeClassTrap(classId: number, examId: number, questionIndex: number): Promise<void> {
  const { error } = await getSupabase().rpc("class_trap_remove", {
    p_class_id: classId,
    p_exam_id: examId,
    p_question_index: questionIndex,
  });
  if (error) throw error;
}

// ---------- Phía học sinh ----------

export interface ClassTrapSet {
  class_id: number;
  class_name: string;
  chapter_id: number | null;
  chapter_title: string;
  total: number;
  class_cleared: number;
  my_cleared: number;
  my_tried: number;
}

export interface ClassTrapOverview {
  sets: ClassTrapSet[];
  class_total: number;
  class_cleared: number;
}

export interface ClassTrapQuestion {
  item: number;
  type: "multiple_choice" | "true_false" | "short_answer";
  question: string;
  dan?: string | null;
  options: string[];
  statements: { text: string }[];
  is_original: boolean;
}

export interface ClassTrapSessionStart {
  ok: boolean;
  reason?: string;
  session_id?: number;
  questions?: ClassTrapQuestion[];
}

export interface ClassTrapAnswer {
  correct: boolean;
  answer: number | boolean[] | string | null;
  explanation: string | null;
  trap_note: string | null;
  why: string | null;
  avoid: string | null;
  exam_title: string | null;
  question_index: number;
  original: {
    type: ClassTrapQuestion["type"];
    question: string;
    dan?: string | null;
    options: string[];
    statements: { text: string }[];
    answer: number | boolean[] | string | null;
  } | null;
  trap_cleared_me: boolean;
  class_total: number;
  class_cleared: number;
}

/** null khi chưa đăng nhập / chưa chạy migration — thẻ tự ẩn. */
export async function fetchClassTrapOverview(): Promise<ClassTrapOverview | null> {
  try {
    const { data, error } = await getSupabase().rpc("class_trap_overview");
    if (error) return null;
    return (data ?? null) as ClassTrapOverview | null;
  } catch {
    return null;
  }
}

export async function startClassTrapSession(classId: number, chapterId: number | null): Promise<ClassTrapSessionStart> {
  const { data, error } = await getSupabase().rpc("class_trap_session_start", {
    p_class_id: classId,
    p_chapter_id: chapterId,
    p_count: 5,
  });
  if (error) throw error;
  return data as ClassTrapSessionStart;
}

export async function answerClassTrap(sessionId: number, item: number, response: unknown): Promise<ClassTrapAnswer> {
  const { data, error } = await getSupabase().rpc("class_trap_answer", {
    p_session_id: sessionId,
    p_item: item,
    p_response: response,
  });
  if (error) throw error;
  return data as ClassTrapAnswer;
}
