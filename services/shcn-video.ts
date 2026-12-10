import { getSupabase } from "@/services/supabase";

// Video thông báo SHCN tuần + 3 câu kiểm tra đã đọc (migration 20261130120000_shcn_video_kiem_tra).
// Đáp án không bao giờ xuống máy SV: chấm trong shcn_video_nop, câu sai chỉ trả mốc giây để xem lại.

export interface ShcnVideoQuestion {
  hoi: string;
  lua_chon: string[];
  /** Mốc giây đầu cảnh có thông báo này — nút "Xem lại đoạn này". */
  giay: number;
  /** Chỉ có khi người xem là GVCN/admin (la_gv) — để duyệt câu hỏi, không phải xem hết video. */
  dap_an?: number;
  giai_thich?: string | null;
}

export interface ShcnVideoMine {
  started_at: string;
  watched_end_at: string | null;
  attempts: number;
  last_correct: number;
  total: number;
  passed_at: string | null;
}

export interface ShcnVideo {
  video_url: string;
  poster_url: string | null;
  duration_s: number | null;
  questions: ShcnVideoQuestion[];
  cua_em: ShcnVideoMine | null;
  /** GVCN/admin của lớp: nhận kèm đáp án (migration 20261210150000). */
  la_gv?: boolean;
}

export interface ShcnVideoResult {
  ket_qua: { dung: boolean; giay: number; giai_thich: string | null }[];
  dung: number;
  tong: number;
  dat: boolean;
}

export interface ShcnVideoStatusRow {
  session_id: number;
  week_no: number;
  student_id: string;
  full_name: string;
  student_code: string | null;
  started_at: string | null;
  watched_end_at: string | null;
  attempts: number;
  last_correct: number;
  total: number;
  passed_at: string | null;
}

/** null = tuần này chưa có video (hoặc không thuộc lớp). */
export async function fetchShcnVideo(sessionId: number): Promise<ShcnVideo | null> {
  const { data, error } = await getSupabase().rpc("shcn_video_tuan", { p_session_id: sessionId });
  if (error) throw error;
  return (data as ShcnVideo | null) ?? null;
}

export async function logShcnVideo(sessionId: number, event: "bat_dau" | "xem_het") {
  const { error } = await getSupabase().rpc("shcn_video_ghi", { p_session_id: sessionId, p_su_kien: event });
  if (error) throw error;
}

export async function submitShcnVideo(sessionId: number, answers: number[]): Promise<ShcnVideoResult> {
  const { data, error } = await getSupabase().rpc("shcn_video_nop", { p_session_id: sessionId, p_tra_loi: answers });
  if (error) throw error;
  return data as ShcnVideoResult;
}

/** GVCN: mỗi (tuần có video × SV đang học) một dòng, tuần mới trước. */
export async function fetchShcnVideoStatus(courseId: number): Promise<ShcnVideoStatusRow[]> {
  const { data, error } = await getSupabase().rpc("shcn_video_tinh_hinh", { p_course_id: courseId });
  if (error) throw error;
  return (data ?? []) as ShcnVideoStatusRow[];
}
