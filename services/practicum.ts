// Chấm thực hành theo rubric — dùng chung mọi môn thực hành (CNC, Tiện–Phay truyền thống…).
// Bảng: practicum_rubrics, practicum_scores (migration 20261130170000_cham_thuc_hanh_rubric).
// Mức E/G/P/F và thang xếp loại lấy y như rubric thi CNC (services/cnc-rubric.ts) để GV quen tay.
import { getSupabase } from "@/services/supabase";
import { RUBRIC_LEVEL_LABEL, RUBRIC_LEVEL_PCT, RUBRIC_LEVELS, type RubricLevel } from "@/services/cnc-rubric";
import { BAI_THUC_HANH, TIEU_CHI_THANH_PHAN, diemBaiThucHanh, lamTron1, xepLoai } from "@/services/quy-che-diem";

export { RUBRIC_LEVEL_LABEL, RUBRIC_LEVELS, type RubricLevel };

/** group: "ky-thuat" | "thanh-phan" theo Điều 4.2b quy chế. Bài chấm tạo trước 10/12/2026 không có group → cách tính cũ. */
export type PracticumGroup = "ky-thuat" | "thanh-phan";
export interface PracticumCriterion { id: string; label: string; max: number; group?: PracticumGroup }

export interface PracticumRubric {
  id: number; course_id: number; title: string;
  criteria: PracticumCriterion[]; zero_tolerance: string[]; sort_order: number;
}

export interface PracticumScore {
  rubric_id: number; student_id: string; session_id: number | null;
  levels: Record<string, RubricLevel>; violations: number[];
  total: number | null; grade: string; comment: string; published: boolean;
  graded_at: string | null; updated_at: string;
}

/** Mẫu mặc định theo quy chế (Điều 4.2b): Kỹ thuật 6 điểm (GV sửa tên/điểm, tổng tự quy về 6)
 *  + Thành phần 4 điểm cố định (Thao tác · An toàn · 5S · Thời gian, mỗi mục 1). */
export const DEFAULT_KY_THUAT: PracticumCriterion[] = [
  { id: "chuan-bi", label: "Chuẩn bị máy, dao, phôi, dụng cụ đo", max: 1, group: "ky-thuat" },
  { id: "quy-trinh", label: "Đúng quy trình công nghệ", max: 1.5, group: "ky-thuat" },
  { id: "kich-thuoc", label: "Kích thước, dung sai đạt bản vẽ", max: 2.5, group: "ky-thuat" },
  { id: "be-mat", label: "Chất lượng bề mặt, hình dáng", max: 1, group: "ky-thuat" },
];
export const FIXED_THANH_PHAN: PracticumCriterion[] = TIEU_CHI_THANH_PHAN.map((c) => ({ ...c, group: "thanh-phan" as const }));
export const DEFAULT_CRITERIA: PracticumCriterion[] = [...DEFAULT_KY_THUAT, ...FIXED_THANH_PHAN];

export const DEFAULT_ZERO_TOLERANCE = [
  "Vi phạm an toàn nghiêm trọng (đưa tay vào vùng cắt khi máy chạy, không bảo hộ…)",
  "Gây va chạm/hỏng máy do làm sai thao tác",
  "Gian lận kết quả đo, sản phẩm không phải tự làm",
];

/** Xếp loại theo Điều 8.4 quy chế (≥9 Xuất sắc · ≥8 Giỏi · ≥7 Khá · ≥5 Trung bình · <5 Không đạt). */
export function classify(total: number) {
  return xepLoai(total);
}

export function rubricMax(rubric: Pick<PracticumRubric, "criteria">) {
  return rubric.criteria.reduce((sum, c) => sum + (Number(c.max) || 0), 0);
}

/** Bài chấm theo quy chế: có cả nhóm Kỹ thuật và Thành phần. */
export function isQuyCheRubric(rubric: Pick<PracticumRubric, "criteria">) {
  return rubric.criteria.some((c) => c.group === "ky-thuat") && rubric.criteria.some((c) => c.group === "thanh-phan");
}

function groupRaw(rubric: Pick<PracticumRubric, "criteria">, levels: Record<string, RubricLevel>, group: PracticumGroup) {
  const list = rubric.criteria.filter((c) => c.group === group);
  const max = list.reduce((s, c) => s + (Number(c.max) || 0), 0);
  const raw = list.reduce((s, c) => s + (Number(c.max) || 0) * RUBRIC_LEVEL_PCT[levels[c.id]], 0);
  return { max, raw };
}

/** Điểm Kỹ thuật (quy về 6) và Thành phần (quy về 4) — chỉ bài chấm theo quy chế, chấm đủ tiêu chí. */
export function computeParts(rubric: Pick<PracticumRubric, "criteria">, levels: Record<string, RubricLevel>) {
  if (!isQuyCheRubric(rubric) || rubric.criteria.some((c) => !levels[c.id])) return null;
  const kt = groupRaw(rubric, levels, "ky-thuat");
  const tp = groupRaw(rubric, levels, "thanh-phan");
  if (kt.max <= 0 || tp.max <= 0) return null;
  const kyThuat = (kt.raw / kt.max) * BAI_THUC_HANH.kyThuat;
  const thanhPhan = (tp.raw / tp.max) * BAI_THUC_HANH.thanhPhanTong;
  return { kyThuat, thanhPhan, ...diemBaiThucHanh(kyThuat, thanhPhan) };
}

/** Tổng thang 10, làm tròn 1 chữ số. Chưa chấm đủ tiêu chí → null. Vi phạm lỗi loại trực tiếp → 0.
 *  Bài theo quy chế: Kỹ thuật 6 + Thành phần 4, Kỹ thuật < 3 thì bỏ Thành phần (Điều 4.2b). */
export function computeTotal(rubric: Pick<PracticumRubric, "criteria">, levels: Record<string, RubricLevel>, violations: number[]) {
  if (!rubric.criteria.length) return null;
  if (rubric.criteria.some((c) => !levels[c.id])) return null;
  if (violations.length) return 0;
  const parts = computeParts(rubric, levels);
  if (parts) return parts.tong;
  const max = rubricMax(rubric);
  if (max <= 0) return null;
  const raw = rubric.criteria.reduce((sum, c) => sum + (Number(c.max) || 0) * RUBRIC_LEVEL_PCT[levels[c.id]], 0);
  return lamTron1((raw / max) * 10);
}

export function slugCriterion(label: string, taken: string[]) {
  const base = label.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/gi, "d").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 24) || "tieu-chi";
  let id = base; let n = 2;
  while (taken.includes(id)) id = `${base}-${n++}`;
  return id;
}

const RUBRIC_FIELDS = "id, course_id, title, criteria, zero_tolerance, sort_order";
const SCORE_FIELDS = "rubric_id, student_id, session_id, levels, violations, total, grade, comment, published, graded_at, updated_at";

function toRubric(row: Record<string, unknown>): PracticumRubric {
  return {
    ...(row as unknown as PracticumRubric),
    criteria: Array.isArray(row.criteria) ? (row.criteria as PracticumCriterion[]) : [],
    zero_tolerance: Array.isArray(row.zero_tolerance) ? (row.zero_tolerance as string[]) : [],
  };
}

function toScore(row: Record<string, unknown>): PracticumScore {
  return {
    ...(row as unknown as PracticumScore),
    total: row.total === null || row.total === undefined ? null : Number(row.total),
    levels: (row.levels && typeof row.levels === "object" ? row.levels : {}) as Record<string, RubricLevel>,
    violations: Array.isArray(row.violations) ? (row.violations as number[]) : [],
  };
}

export async function fetchPracticumRubrics(courseId: number) {
  const { data, error } = await getSupabase().from("practicum_rubrics").select(RUBRIC_FIELDS)
    .eq("course_id", courseId).order("sort_order").order("id");
  if (error) throw error;
  return (data ?? []).map(toRubric);
}

export async function savePracticumRubric(input: { id?: number; courseId: number; title: string; criteria: PracticumCriterion[]; zeroTolerance: string[]; sortOrder?: number }) {
  const supabase = getSupabase();
  const payload = {
    course_id: input.courseId, title: input.title.trim(),
    criteria: input.criteria.map((c) => ({ id: c.id, label: c.label.trim(), max: Number(c.max) || 0, ...(c.group ? { group: c.group } : {}) })),
    zero_tolerance: input.zeroTolerance.map((z) => z.trim()).filter(Boolean),
    updated_at: new Date().toISOString(),
    ...(input.sortOrder !== undefined ? { sort_order: input.sortOrder } : {}),
  };
  if (input.id) {
    const { data, error } = await supabase.from("practicum_rubrics").update(payload).eq("id", input.id).select(RUBRIC_FIELDS).single();
    if (error) throw error;
    return toRubric(data);
  }
  const { data: auth } = await supabase.auth.getUser();
  const { data, error } = await supabase.from("practicum_rubrics").insert({ ...payload, created_by: auth.user?.id ?? null }).select(RUBRIC_FIELDS).single();
  if (error) throw error;
  return toRubric(data);
}

export async function deletePracticumRubric(id: number) {
  const { error } = await getSupabase().from("practicum_rubrics").delete().eq("id", id);
  if (error) throw error;
}

export async function fetchPracticumScores(rubricId: number) {
  const { data, error } = await getSupabase().from("practicum_scores").select(SCORE_FIELDS).eq("rubric_id", rubricId);
  if (error) throw error;
  return (data ?? []).map(toScore);
}

export async function savePracticumScore(rubric: PracticumRubric, input: {
  studentId: string; sessionId: number | null; levels: Record<string, RubricLevel>; violations: number[]; comment: string; published: boolean;
}) {
  const supabase = getSupabase();
  const { data: auth } = await supabase.auth.getUser();
  const total = computeTotal(rubric, input.levels, input.violations);
  const now = new Date().toISOString();
  const { data, error } = await supabase.from("practicum_scores").upsert({
    rubric_id: rubric.id, student_id: input.studentId, session_id: input.sessionId,
    levels: input.levels, violations: input.violations, total,
    grade: total === null ? "" : classify(total), comment: input.comment.trim(),
    published: input.published && total !== null, graded_by: auth.user?.id ?? null, graded_at: now, updated_at: now,
  }, { onConflict: "rubric_id,student_id" }).select(SCORE_FIELDS).single();
  if (error) throw error;
  return toScore(data);
}

/** Điểm thực hành đã gửi của chính SV đang đăng nhập trong 1 lớp (RLS chỉ trả dòng published của mình). */
export async function fetchMyPracticumScores(courseId: number, studentId: string) {
  const supabase = getSupabase();
  const rubrics = await fetchPracticumRubrics(courseId);
  if (!rubrics.length) return [] as { rubric: PracticumRubric; score: PracticumScore }[];
  const { data, error } = await supabase.from("practicum_scores").select(SCORE_FIELDS)
    .eq("student_id", studentId).eq("published", true).in("rubric_id", rubrics.map((r) => r.id));
  if (error) throw error;
  const scores = (data ?? []).map(toScore);
  return rubrics.flatMap((rubric) => {
    const score = scores.find((s) => s.rubric_id === rubric.id);
    return score ? [{ rubric, score }] : [];
  });
}
