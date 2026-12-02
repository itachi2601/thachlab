import { getSupabase } from "@/services/supabase";

/** Một phiếu buổi lên lớp đã nộp/đã duyệt — từ RPC ta_handover_feed (migration 20261202150000). */
export interface HandoverRow {
  id: string;
  work_date: string;
  start_time: string | null;
  class_id: number | null;
  class_name: string | null;
  course_name: string | null;
  assistant_name: string;
  status: "submitted" | "approved";
  lesson_content: string | null;
  error_note: string | null;
  teaching_note: string | null;
  attention_note: string | null;
  followups: { student: string; lesson: string; difficulty: string }[];
  homework_checked: boolean;
  student_touches: number | null;
  /** Chỉ giáo viên thấy. */
  note: string | null;
}

export async function fetchHandover(from: string, to: string): Promise<HandoverRow[]> {
  const { data, error } = await getSupabase().rpc("ta_handover_feed", { p_from: from, p_to: to });
  if (error) throw error;
  return (data ?? []) as HandoverRow[];
}

/** Trợ giảng hay ghi "Không" vào ô lỗi lớp — coi như trống. */
const EMPTY_WORDS = new Set(["không", "khong", "ko", "không có", "không có lỗi", "-", ".", "x"]);
export function meaningful(text: string | null | undefined): string | null {
  const t = (text ?? "").trim();
  return t && !EMPTY_WORDS.has(t.toLowerCase()) ? t : null;
}

function iso(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/** Thứ 2 của tuần chứa ngày d (giờ địa phương), dịch thêm `offset` tuần. */
export function weekRange(offset = 0, base = new Date()): { from: string; to: string } {
  const d = new Date(base.getFullYear(), base.getMonth(), base.getDate());
  const dow = (d.getDay() + 6) % 7; // 0 = thứ 2
  d.setDate(d.getDate() - dow + offset * 7);
  const end = new Date(d);
  end.setDate(d.getDate() + 6);
  return { from: iso(d), to: iso(end) };
}

const WEEKDAY = ["CN", "Thứ 2", "Thứ 3", "Thứ 4", "Thứ 5", "Thứ 6", "Thứ 7"];
export function dayLabel(isoDate: string): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  return `${WEEKDAY[date.getDay()]} ${String(d).padStart(2, "0")}/${String(m).padStart(2, "0")}`;
}

export interface HandoverClassGroup {
  key: string;
  className: string;
  rows: HandoverRow[];
  /** Nội dung bài của buổi gần nhất có ghi. */
  latestLesson: { text: string; date: string } | null;
  errors: { text: string; who: string; date: string }[];
  attention: { text: string; who: string; date: string }[];
  followups: { student: string; lesson: string; difficulty: string; date: string }[];
}

/** Gom theo khối lớp, buổi xếp theo thời gian — dùng cho cả trang giáo viên và trợ giảng. */
export function groupByClass(rows: HandoverRow[]): HandoverClassGroup[] {
  const map = new Map<string, HandoverClassGroup>();
  for (const r of rows) {
    const key = String(r.class_id ?? "khac");
    let g = map.get(key);
    if (!g) {
      g = {
        key,
        className: r.class_name ? `Khối ${r.class_name}` : "Lớp khác",
        rows: [],
        latestLesson: null,
        errors: [],
        attention: [],
        followups: [],
      };
      map.set(key, g);
    }
    g.rows.push(r);
  }
  for (const g of map.values()) {
    g.rows.sort((a, b) => (a.work_date + (a.start_time ?? "")).localeCompare(b.work_date + (b.start_time ?? "")));
    for (const r of g.rows) {
      const lesson = meaningful(r.lesson_content);
      if (lesson) g.latestLesson = { text: lesson, date: r.work_date };
      const err = meaningful(r.error_note);
      if (err) g.errors.push({ text: err, who: r.assistant_name, date: r.work_date });
      const att = meaningful(r.attention_note);
      if (att) g.attention.push({ text: att, who: r.assistant_name, date: r.work_date });
      for (const f of r.followups ?? []) {
        if (f?.student?.trim()) g.followups.push({ ...f, date: r.work_date });
      }
    }
  }
  return [...map.values()].sort((a, b) => a.className.localeCompare(b.className, "vi", { numeric: true }));
}
