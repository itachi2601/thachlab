import type { SchoolClass } from "@/features/exams/types";
import { getSupabase } from "@/services/supabase";

interface ManagedClassSeed {
  name: string;
  slug: string;
  color: string;
  icon: string;
  sort_order: number;
}

/** Lớp Anh văn chuyên ngành Cơ khí (CTTC) — không phải khối THPT: không hiện ở dải "Em học lớp mấy?", môn là 'avcn'. */
export const AVCN_CLASS_SLUG = "avcn";
export const AVCN_SUBJECT_CODE = "avcn";

/** Lớp "Giải Vật lí trên máy tính cầm tay" (Casio fx-580VN X) — lớp riêng, môn riêng, không thuộc khối THPT 9–12. */
export const CASIO_CLASS_SLUG = "casio-vat-ly";
export const CASIO_SUBJECT_CODE = "casio-vat-ly";

/** Học phần CTTC "WorldSkills — Industrial Mechanics" (2/11/2026): bộ dịch song ngữ đề thi, thang điểm, phiếu tự chấm. */
export const WORLDSKILLS_CLASS_SLUG = "worldskills-im";
export const WORLDSKILLS_SUBJECT_CODE = "worldskills-im";

/** Học phần CTTC "Công nghệ chế tạo máy 1" (26/11/2026, CĐ CK 25C): vào có duyệt; nội dung = môn 'cnctm'. */
export const CNCTM_CLASS_SLUG = "cnctm";
export const CNCTM_SUBJECT_CODE = "cnctm";

/** Học phần CTTC "Các phương pháp gia công phi truyền thống" (26/11/2026): SV lập nhóm thuyết trình, thầy tổng kết. */
export const GCPT_CLASS_SLUG = "gcpt";
export const GCPT_SUBJECT_CODE = "gcpt";

/** Học phần CTTC "Công nghệ chế tạo máy 2" (27/11/2026): QTCN chi tiết điển hình + lắp ráp (chương 14–19); vào có duyệt; môn 'cnctm2'. */
export const CNCTM2_CLASS_SLUG = "cnctm2";
export const CNCTM2_SUBJECT_CODE = "cnctm2";

/** Học phần CTTC "Non-traditional Machining — GCPT song ngữ Anh–Việt" (15/12/2026): tách từ 'gcpt', vào tự do, bài mở học tự do. */
export const GCPT_EN_CLASS_SLUG = "gcpt-en";
export const GCPT_EN_SUBJECT_CODE = "gcpt-en";

/** Các lớp thuộc không gian CTTC: gốc đường dẫn về /lop-hoc/cttc, không về bộ chọn lớp THPT. */
export const CTTC_CLASS_SLUGS: ReadonlySet<string> = new Set([AVCN_CLASS_SLUG, WORLDSKILLS_CLASS_SLUG, CNCTM_CLASS_SLUG, GCPT_CLASS_SLUG, CNCTM2_CLASS_SLUG, GCPT_EN_CLASS_SLUG]);
export const isCttcClassSlug = (slug: string | null | undefined) => !!slug && CTTC_CLASS_SLUGS.has(slug);

export const MANAGED_CLASSES: ManagedClassSeed[] = [
  {
    name: "KHTN 9",
    slug: "khtn-9",
    color: "#10B981",
    icon: "🔬",
    sort_order: 1,
  },
  {
    name: "10",
    slug: "lop-10",
    color: "#22D3EE",
    icon: "🎓",
    sort_order: 2,
  },
  {
    name: "11",
    slug: "lop-11",
    color: "#3B82F6",
    icon: "🎓",
    sort_order: 3,
  },
  {
    name: "12",
    slug: "lop-12",
    color: "#8B5CF6",
    icon: "🎓",
    sort_order: 4,
  },
  // Lớp CTTC "Anh văn chuyên ngành Cơ khí" (13/10/2026): vào tự do, không duyệt; nội dung = môn academic_subjects 'avcn'.
  {
    name: "Anh văn chuyên ngành Cơ khí",
    slug: AVCN_CLASS_SLUG,
    color: "#0284C7",
    icon: "📘",
    sort_order: 6,
  },
  // Lớp ôn thi Giải Vật lí trên máy tính cầm tay (19/10/2026): nội dung = môn academic_subjects 'casio-vat-ly'.
  {
    name: "Giải Vật lí trên máy tính cầm tay",
    slug: CASIO_CLASS_SLUG,
    color: "#F59E0B",
    icon: "🧮",
    sort_order: 7,
  },
  // Học phần CTTC "WorldSkills — Industrial Mechanics" (2/11/2026): vào tự do; nội dung = môn 'worldskills-im'.
  {
    name: "WorldSkills — Industrial Mechanics",
    slug: WORLDSKILLS_CLASS_SLUG,
    color: "#C2410C",
    icon: "🛠️",
    sort_order: 8,
  },
  // Học phần CTTC "Công nghệ chế tạo máy 1" (26/11/2026): vào có duyệt; mỗi bài một chương, môn 'cnctm'.
  {
    name: "Công nghệ chế tạo máy 1",
    slug: CNCTM_CLASS_SLUG,
    color: "#475569",
    icon: "⚙️",
    sort_order: 9,
  },
  // Học phần CTTC "Các phương pháp gia công phi truyền thống" (26/11/2026): vào có duyệt; mỗi bài một chương, môn 'gcpt'.
  {
    name: "Các phương pháp gia công phi truyền thống",
    slug: GCPT_CLASS_SLUG,
    color: "#7C3AED",
    icon: "⚡",
    sort_order: 10,
  },
  // Học phần CTTC "Công nghệ chế tạo máy 2" (27/11/2026): vào có duyệt; mỗi bài một chương (Bài 14–19 theo giáo trình), môn 'cnctm2'.
  {
    name: "Công nghệ chế tạo máy 2",
    slug: CNCTM2_CLASS_SLUG,
    color: "#334155",
    icon: "🔩",
    sort_order: 11,
  },
  // Học phần CTTC "GCPT song ngữ Anh–Việt" (15/12/2026): vào tự do; mỗi bài một chương, cùng số bài với 'gcpt'; môn 'gcpt-en'.
  {
    name: "Non-traditional Machining — Gia công phi truyền thống (song ngữ)",
    slug: GCPT_EN_CLASS_SLUG,
    color: "#6D28D9",
    icon: "🌐",
    sort_order: 12,
  },
];

const MANAGED_CLASS_NAMES = new Set(MANAGED_CLASSES.map((c) => c.name));
const MANAGED_CLASS_SLUGS = new Set(MANAGED_CLASSES.map((c) => c.slug));

export function isManagedClass(schoolClass: Pick<SchoolClass, "name" | "slug">) {
  return (
    MANAGED_CLASS_NAMES.has(schoolClass.name) ||
    MANAGED_CLASS_SLUGS.has(schoolClass.slug)
  );
}

export function classGrade(className: string): string | null {
  return className.match(/\d+/)?.[0] ?? null;
}

export function displayClassesByGrade(classes: SchoolClass[]): SchoolClass[] {
  const result: SchoolClass[] = [];
  for (const managed of MANAGED_CLASSES) {
    const exact = classes.find(
      (schoolClass) =>
        schoolClass.name === managed.name || schoolClass.slug === managed.slug,
    );
    if (exact) {
      result.push(exact);
      continue;
    }

    const grade = classGrade(managed.name);
    const fallback = classes.find((schoolClass) => classGrade(schoolClass.name) === grade);
    if (fallback) result.push(fallback);
  }
  return result;
}

export function expandClassIdsByGrade(
  classIds: number[] | null,
  classes: SchoolClass[],
): number[] | null {
  if (classIds === null) return null;
  const grades = new Set(
    classes
      .filter((schoolClass) => classIds.includes(schoolClass.id))
      .map((schoolClass) => classGrade(schoolClass.name))
      .filter(Boolean),
  );
  if (grades.size === 0) return classIds;
  return classes
    .filter((schoolClass) => grades.has(classGrade(schoolClass.name)))
    .map((schoolClass) => schoolClass.id);
}

export async function fetchClasses(includeHidden = false) {
  let q = getSupabase()
    .from("classes")
    .select("id, name, slug, color, icon, sort_order, active")
    .order("sort_order")
    .order("name");
  if (!includeHidden) q = q.eq("active", true);
  const { data } = await q;
  return (data as SchoolClass[]) ?? [];
}

/** Ghi lại danh sách lớp gán cho 1 đề/bài đăng (xóa hết rồi chèn lại). */
export async function setItemClasses(
  table: "exam_classes" | "post_classes" | "chapter_classes",
  idColumn: "exam_id" | "post_id" | "chapter_id",
  itemId: number,
  classIds: number[],
) {
  const supabase = getSupabase();
  await supabase.from(table).delete().eq(idColumn, itemId);
  if (classIds.length > 0) {
    await supabase
      .from(table)
      .insert(classIds.map((class_id) => ({ [idColumn]: itemId, class_id })));
  }
}

/** Lớp đã được duyệt của học sinh đang đăng nhập (không tính yêu cầu còn chờ duyệt). */
export async function fetchMyClassIds(userId: string): Promise<number[]> {
  const { data } = await getSupabase()
    .from("user_classes")
    .select("class_id")
    .eq("user_id", userId)
    .eq("status", "active");
  return (data ?? []).map((r) => r.class_id as number);
}

export interface ClassStudent {
  id: string;
  full_name: string;
  class_name: string;
  student_code: string | null;
  /** Ngày vào lớp (ngày duyệt, không có thì ngày xin vào) — để nhận ra em mới. */
  joined_at?: string | null;
}

/** Học sinh đã được duyệt vào 1 khối lớp — dùng cho dashboard giáo viên THPT. */
export async function fetchClassStudents(
  classId: number,
  opts: { includeNonStudents?: boolean } = {},
): Promise<ClassStudent[]> {
  const { data, error } = await getSupabase()
    .from("user_classes")
    .select("reviewed_at, requested_at, profiles!user_classes_user_id_fkey(id, full_name, class_name, student_code, role, is_test)")
    .eq("class_id", classId)
    .eq("status", "active");
  if (error) throw error;
  return (data ?? [])
    .map((row): ClassStudent | null => {
      const raw = Array.isArray(row.profiles) ? row.profiles[0] ?? null : row.profiles;
      // Thống kê dashboard GV chỉ tính HS thật: bỏ admin/giáo viên/trợ giảng và tài khoản thử (profiles.is_test).
      if (raw && !opts.includeNonStudents && (raw.role !== "student" || raw.is_test)) return null;
      const profile = raw ? { id: raw.id, full_name: raw.full_name, class_name: raw.class_name, student_code: raw.student_code } : null;
      return profile ? { ...profile, joined_at: (row.reviewed_at ?? row.requested_at ?? null) as string | null } : null;
    })
    .filter((profile): profile is ClassStudent => Boolean(profile));
}

/** Chỉ mã học sinh đang học trong lớp — dùng cho trang chữa bài của trợ giảng (không cần tên). */
export async function fetchClassStudentIds(classId: number): Promise<string[]> {
  const { data, error } = await getSupabase()
    .from("user_classes")
    .select("user_id")
    .eq("class_id", classId)
    .eq("status", "active");
  if (error) throw error;
  return (data ?? []).map((row) => row.user_id as string);
}

export type ClassJoinStatus = "pending" | "active" | "rejected";

export interface MyClassRequest {
  classId: number;
  className: string;
  status: ClassJoinStatus;
}

/** Trạng thái mới nhất của học sinh với 1 khối lớp bất kỳ — dùng cho /tai-khoan. */
export async function fetchMyClassRequest(userId: string): Promise<MyClassRequest | null> {
  const { data, error } = await getSupabase()
    .from("user_classes")
    .select("class_id, status, classes(name)")
    .eq("user_id", userId);
  if (error) throw error;
  const rows = (data ?? []) as {
    class_id: number;
    status: ClassJoinStatus;
    classes: { name: string } | { name: string }[] | null;
  }[];
  if (!rows.length) return null;
  const rank: Record<ClassJoinStatus, number> = { active: 0, pending: 1, rejected: 2 };
  const best = rows.slice().sort((a, b) => rank[a.status] - rank[b.status])[0];
  const schoolClass = Array.isArray(best.classes) ? best.classes[0] : best.classes;
  return { classId: best.class_id, className: schoolClass?.name ?? "", status: best.status };
}

/** Lớp phải được giáo viên duyệt tay (khớp cột classes.requires_approval; DB chặn học sinh tự đặt 'active'). */
export const APPROVAL_CLASS_SLUGS = ["hsg-vat-ly-9"];

/** Học sinh tự vào 1 khối lớp, không cần giáo viên duyệt (alpha test miễn phí, 7/10/2026), trừ lớp trong APPROVAL_CLASS_SLUGS: lớp đó chỉ gửi yêu cầu 'pending'. Vào lại được sau khi bị từ chối/đang chờ. */
export async function requestClassJoin(classId: number): Promise<"active" | "pending"> {
  const supabase = getSupabase();
  const { data: auth } = await supabase.auth.getUser();
  const userId = auth.user?.id;
  if (!userId) throw new Error("Cần đăng nhập.");

  const { data: target } = await supabase.from("classes").select("slug").eq("id", classId).maybeSingle();
  const status = APPROVAL_CLASS_SLUGS.includes(target?.slug ?? "") ? "pending" : "active";

  const { error: insertError } = await supabase
    .from("user_classes")
    .insert({ user_id: userId, class_id: classId, status });
  if (!insertError) return status;
  if (insertError.code !== "23505") throw insertError; // đã có dòng (ví dụ đã từng bị từ chối) -> chuyển sang cập nhật

  const { error: updateError } = await supabase
    .from("user_classes")
    .update({ status, requested_at: new Date().toISOString(), reviewed_by: null, reviewed_at: null })
    .eq("user_id", userId)
    .eq("class_id", classId);
  if (updateError) throw updateError;
  return status;
}

export interface ClassJoinRequest {
  userId: string;
  fullName: string;
  requestedAt: string;
}

/** Học sinh đang chờ duyệt vào 1 khối lớp — dùng cho trang quản trị Học sinh. */
export async function fetchPendingClassRequests(classId: number): Promise<ClassJoinRequest[]> {
  const { data, error } = await getSupabase()
    .from("user_classes")
    .select("user_id, requested_at, profiles!user_classes_user_id_fkey(full_name)")
    .eq("class_id", classId)
    .eq("status", "pending")
    .order("requested_at");
  if (error) throw error;
  return (data ?? []).map((row) => {
    const profile = Array.isArray(row.profiles) ? row.profiles[0] : row.profiles;
    return { userId: row.user_id as string, fullName: profile?.full_name ?? "(chưa rõ tên)", requestedAt: row.requested_at as string };
  });
}

/** Duyệt/từ chối yêu cầu vào lớp, hoặc admin gán thẳng 1 học sinh vào lớp (upsert -> 'active'). */
export async function setUserClassStatus(userId: string, classId: number, status: ClassJoinStatus): Promise<void> {
  const supabase = getSupabase();
  const { data: auth } = await supabase.auth.getUser();
  const { error } = await supabase
    .from("user_classes")
    .upsert(
      { user_id: userId, class_id: classId, status, reviewed_by: auth.user?.id ?? null, reviewed_at: new Date().toISOString() },
      { onConflict: "user_id,class_id" },
    );
  if (error) throw error;
}

/** Gỡ hẳn 1 học sinh khỏi khối lớp (xóa dòng user_classes) — dùng khi gán nhầm lớp. */
export async function removeStudentFromClass(userId: string, classId: number): Promise<void> {
  const { error } = await getSupabase()
    .from("user_classes")
    .delete()
    .eq("user_id", userId)
    .eq("class_id", classId);
  if (error) throw error;
}

/**
 * Trong số danh sách học sinh này, ai thuộc hệ CTTC (profiles.track = 'cttc') —
 * dấu hiệu bị gán nhầm nếu xuất hiện trong roster lớp THPT.
 */
export async function fetchCttcStudentIds(studentIds: string[]): Promise<Set<string>> {
  if (studentIds.length === 0) return new Set();
  const { data, error } = await getSupabase()
    .from("profiles")
    .select("id")
    .in("id", studentIds)
    .eq("track", "cttc");
  // Giữ tương thích với hosting chưa chạy migration profiles.track.
  if (error?.code === "42703" && error.message.includes("track")) {
    const { data: enrolled, error: enrollmentError } = await getSupabase()
      .from("course_enrollments").select("student_id").in("student_id", studentIds);
    if (enrollmentError) throw enrollmentError;
    return new Set((enrolled ?? []).map((row) => row.student_id as string));
  }
  if (error) throw error;
  return new Set((data ?? []).map((row) => row.id as string));
}

export interface UnassignedStudent {
  id: string;
  full_name: string;
}

/**
 * Học sinh (role='student') chưa có yêu cầu hoặc chưa thuộc khối lớp THPT nào —
 * thường là tài khoản tự đăng ký ở /dang-ky. Loại học sinh hệ CTTC
 * (profiles.track = 'cttc') ra khỏi danh sách này, tránh giáo viên/quản trị THPT
 * lỡ gán nhầm học sinh CTTC vào lớp.
 */
export async function fetchUnassignedStudents(): Promise<UnassignedStudent[]> {
  const supabase = getSupabase();
  const [
    { data: students, error: studentsError },
    { data: classed, error: classedError },
  ] = await Promise.all([
    supabase
      .from("profiles")
      .select("id, full_name")
      .eq("role", "student")
      .or("track.is.null,track.eq.thpt"),
    supabase.from("user_classes").select("user_id").in("status", ["active", "pending"]),
  ]);
  if (classedError) throw classedError;

  const linked = new Set<string>((classed ?? []).map((row) => row.user_id as string));
  if (studentsError?.code === "42703" && studentsError.message.includes("track")) {
    const [{ data: allStudents, error: profileError }, { data: enrolled, error: enrollmentError }] = await Promise.all([
      supabase.from("profiles").select("id, full_name").eq("role", "student"),
      supabase.from("course_enrollments").select("student_id"),
    ]);
    if (profileError) throw profileError;
    if (enrollmentError) throw enrollmentError;
    const cttc = new Set((enrolled ?? []).map((row) => row.student_id as string));
    return (allStudents ?? []).filter((student) => !linked.has(student.id) && !cttc.has(student.id));
  }
  if (studentsError) throw studentsError;
  return (students ?? []).filter((student) => !linked.has(student.id));
}
