import { getSupabase } from "@/services/supabase";

/** Một SV trong bản chụp portal Cao Thắng (scripts/portal-caothang/doc-lop-gvcn.js) — chỉ MSSV, không tên. */
export interface PortalSv {
  rl?: Record<string, string>; // "2026-09" → "A" | "B" | "C" | "D"
  no_mon?: number;
  no_cc_ta?: 1;
  no_cc_th?: 1;
  bhyt?: string;
  hoc_phi?: Record<string, string>; // "HK1" → "Đã đóng" | …
  diem?: Record<string, number>;
  ghi_chu?: string;
}

export interface PortalBienBan {
  ngay: string; // yyyy-mm-dd
  si_so: number | null;
  co_mat: number | null;
  file: string | null; // đường dẫn tương đối trên portal (giang_vien/)
}

export interface PortalSnapshot {
  id: number;
  portal_lop: string;
  captured_at: string;
  data: { lop_ten?: string; bb_shcn?: PortalBienBan[]; sv: Record<string, PortalSv> };
}

/** Bản chụp mới nhất của khoá GVCN (RLS: chỉ GVCN của khoá và admin đọc được). */
export async function fetchLatestPortalSnapshot(courseId: number) {
  const { data, error } = await getSupabase()
    .from("homeroom_portal_snapshots")
    .select("id, portal_lop, captured_at, data")
    .eq("course_id", courseId)
    .order("captured_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (error) throw error;
  return (data as PortalSnapshot | null) ?? null;
}

export const PORTAL_GV_BASE = "https://portal.caothang.edu.vn/giang_vien/";
