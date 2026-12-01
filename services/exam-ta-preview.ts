import { getSupabase } from "@/services/supabase";

/** Đường dẫn trợ giảng làm thử một đề (giữ `?exam=` — trang /tro-giang/xem-truoc đọc đúng tham số này). */
export function taPreviewPath(examId: number, classId?: number): string {
  return `/tro-giang/xem-truoc/?exam=${examId}${classId ? `&class=${classId}` : ""}`;
}

export interface TaPreviewRow {
  exam_id: number;
  class_id: number;
  sent_at: string;
  exams: { title: string; question_count: number | null } | null;
  classes: { name: string } | null;
}

/** Lớp nào đã được gửi đề này (để panel hiện sẵn tick). */
export async function fetchTaPreviewClassIds(examId: number): Promise<number[]> {
  const { data, error } = await getSupabase().from("exam_ta_previews").select("class_id").eq("exam_id", examId);
  if (error) throw error;
  return (data ?? []).map((r) => r.class_id as number);
}

/** Đặt danh sách lớp được gửi đề: thêm lớp mới tick, bỏ lớp bỏ tick. */
export async function setTaPreviewClasses(examId: number, classIds: number[]): Promise<void> {
  const supabase = getSupabase();
  const current = await fetchTaPreviewClassIds(examId);
  const add = classIds.filter((id) => !current.includes(id));
  const drop = current.filter((id) => !classIds.includes(id));
  if (add.length) {
    const { error } = await supabase.from("exam_ta_previews").insert(add.map((class_id) => ({ exam_id: examId, class_id })));
    if (error) throw error;
  }
  if (drop.length) {
    const { error } = await supabase.from("exam_ta_previews").delete().eq("exam_id", examId).in("class_id", drop);
    if (error) throw error;
  }
}

/** Các đề thầy đã gửi cho trợ giảng, mới nhất trước. */
export async function fetchMyTaPreviews(): Promise<TaPreviewRow[]> {
  const { data, error } = await getSupabase()
    .from("exam_ta_previews")
    .select("exam_id, class_id, sent_at, exams(title, question_count), classes(name)")
    .order("sent_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as unknown as TaPreviewRow[];
}

export async function fetchPreviewExam(examId: number) {
  const { data, error } = await getSupabase()
    .from("exams_staff") // đề đủ đáp án cho trợ giảng được phép (P0 #1); không đọc exams.questions trực tiếp
    .select("id, title, duration_minutes, published, questions")
    .eq("id", examId)
    .single();
  if (error || !data) throw error ?? new Error("Không tìm thấy đề đã gửi.");
  return data;
}

export interface StaffExamHit {
  id: number;
  title: string;
  question_count: number | null;
}

/** Mọi đề đã đăng trợ giảng được đọc kèm đáp án (view exams_staff tự lọc quyền: đề của lớp mình, đề trong bài học
 *  của lớp, đề thầy gửi). Tải MỘT lần rồi lọc ở máy (không dấu) — view security_barrier chạy hàm quyền trên mọi
 *  dòng nên không gọi lại mỗi lần gõ. Báo lỗi #179: trợ giảng làm trước mọi đề để chữa bài cho em. */
export async function fetchStaffExamIndex(): Promise<StaffExamHit[]> {
  const { data, error } = await getSupabase()
    .from("exams_staff")
    .select("id, title, question_count")
    .eq("published", true)
    .order("created_at", { ascending: false })
    .limit(3000);
  if (error) throw error;
  return (data ?? []) as StaffExamHit[];
}

/** Lớp để sang trang chữa bài khi trợ giảng mở đề tự tìm (chưa được gửi): ưu tiên lớp đang mở có gắn đề,
 *  không có thì lớp đang mở đầu tiên (mọi trợ giảng phụ trách mọi khối lớp đang mở — fetchMyAssistantClasses). */
export async function fetchExamClassId(examId: number): Promise<number> {
  const supabase = getSupabase();
  const [{ data: ec }, { data: open }] = await Promise.all([
    supabase.from("exam_classes").select("class_id").eq("exam_id", examId),
    supabase.from("classes").select("id").eq("active", true).order("sort_order"),
  ]);
  const openIds = (open ?? []).map((c) => c.id as number);
  const tagged = (ec ?? []).map((r) => r.class_id as number);
  return tagged.find((id) => openIds.includes(id)) ?? openIds[0] ?? 0;
}
