import { getSupabase } from "@/services/supabase";

// Câu tự kiểm tra trong bài đọc SHCN /sinh-hoat/hkN/bNN (migration 20261210150000_shcn_bai_doc_tu_kiem_tra).
// Đáp án không xuống máy SV: chấm trong shcn_bai_doc_tra_loi; câu sai chỉ trả đoạn cần đọc lại.
// Giáo viên (admin/instructor) nhận kèm dap_an + giai_thich để duyệt.

export interface BaiDocCau {
  id: string;
  /** "nhanh" = 1 câu sau một đoạn; "cuoi" = câu cuối bài, đúng đủ là Đã nắm. */
  nhom: "nhanh" | "cuoi";
  /** id thẻ đoạn trong trang ("chuyen", "nho", "lam"…). */
  doan: string;
  hoi: string;
  lua_chon: string[];
  dap_an?: number;
  giai_thich?: string | null;
}

export interface BaiDocCauHoi {
  la_gv: boolean;
  questions: BaiDocCau[];
  cua_toi: { ket_qua: Record<string, boolean>; passed_at: string | null } | null;
}

export interface BaiDocTraLoi {
  dung: boolean;
  doan: string;
  giai_thich: string | null;
  da_nam: boolean;
}

export interface BaiDocStatusRow {
  session_id: number;
  week_no: number;
  lesson_key: string;
  student_id: string;
  full_name: string;
  student_code: string | null;
  started_at: string | null;
  so_dung_cuoi: number;
  tong_cuoi: number;
  so_lan_chua_khop: number;
  passed_at: string | null;
}

/** null = chưa đăng nhập hoặc bài chưa có câu hỏi. */
export async function fetchBaiDocCauHoi(lessonKey: string): Promise<BaiDocCauHoi | null> {
  const { data, error } = await getSupabase().rpc("shcn_bai_doc_tai", { p_lesson_key: lessonKey });
  if (error) throw error;
  return (data as BaiDocCauHoi | null) ?? null;
}

export async function traLoiBaiDoc(lessonKey: string, cauId: string, chon: number): Promise<BaiDocTraLoi> {
  const { data, error } = await getSupabase().rpc("shcn_bai_doc_tra_loi", {
    p_lesson_key: lessonKey,
    p_cau_id: cauId,
    p_chon: chon,
  });
  if (error) throw error;
  return data as BaiDocTraLoi;
}

/** GVCN: mỗi (tuần có bài đọc có câu hỏi × SV đang học) một dòng, tuần mới trước. */
export async function fetchBaiDocStatus(courseId: number): Promise<BaiDocStatusRow[]> {
  const { data, error } = await getSupabase().rpc("shcn_bai_doc_tinh_hinh", { p_course_id: courseId });
  if (error) throw error;
  return (data ?? []) as BaiDocStatusRow[];
}
