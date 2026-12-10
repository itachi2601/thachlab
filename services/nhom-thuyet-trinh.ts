import { getSupabase } from "@/services/supabase";
import { lamTron1 } from "@/services/quy-che-diem";

/**
 * Nhóm thuyết trình theo lớp học phần (migration 20261204150000_nhom_thuyet_trinh).
 * Mọi đọc/ghi qua RPC security definer: giảng viên `nhom_tt_gv_*`, sinh viên `nhom_tt_cua_toi/chon/roi`.
 */

export interface RubricCriterion { key: string; label: string; weight: number }

export interface GroupSettings { selectionOpen: boolean; maxMembers: number; showScores: boolean; rubric: RubricCriterion[] }

export interface GroupMember {
  id: string; name: string; isLeader: boolean; scoreOverride: number | null; joinedAt: string; selfJoined: boolean; enrolled: boolean;
}

export interface Presentation {
  id: number; lessonId: number | null; topic: string; presentsOn: string | null;
  scores: Record<string, number>; total: number | null; comment: string; gradedAt: string | null;
}

export interface CourseGroup { id: number; name: string; sortOrder: number; members: GroupMember[]; presentations: Presentation[] }

export interface TeacherGroupBoard {
  settings: GroupSettings;
  groups: CourseGroup[];
  roster: { id: string; name: string; studentCode: string | null }[];
  lessons: { id: number; title: string }[];
}

export interface MyGroupView {
  courseId: number; courseName: string; selectionOpen: boolean; maxMembers: number; showScores: boolean;
  rubric: RubricCriterion[]; myGroupId: number | null;
  groups: {
    id: number; name: string;
    members: { name: string; isLeader: boolean; isMe: boolean }[];
    presentations: { topic: string; presentsOn: string | null; total: number | null; scores: Record<string, number> | null; comment: string | null }[];
  }[];
}

async function rpc<T>(fn: string, args: Record<string, unknown>): Promise<T> {
  const { data, error } = await getSupabase().rpc(fn, args);
  // Thông báo do hàm CSDL raise (tiếng Việt) thì hiện nguyên văn; lỗi kỹ thuật (tiếng Anh) thay bằng câu chung.
  if (error) throw new Error(/[à-ỹđ]/i.test(error.message ?? "") ? error.message : "Thao tác chưa thực hiện được. Vui lòng thử lại.");
  return data as T;
}

// ---- Giảng viên ----
export const fetchGroupBoard = (courseId: number) => rpc<TeacherGroupBoard>("nhom_tt_gv_xem", { p_course: courseId });
export const saveGroupSettings = (courseId: number, s: GroupSettings) =>
  rpc<void>("nhom_tt_gv_cai_dat", { p_course: courseId, p_open: s.selectionOpen, p_max: Math.trunc(s.maxMembers), p_show: s.showScores, p_rubric: s.rubric });
export const createGroups = (courseId: number, count: number) => rpc<void>("nhom_tt_gv_tao_nhom", { p_course: courseId, p_count: Math.trunc(count) });
export const renameGroup = (groupId: number, name: string) => rpc<void>("nhom_tt_gv_doi_ten", { p_group: groupId, p_name: name });
export const deleteGroup = (groupId: number) => rpc<void>("nhom_tt_gv_xoa_nhom", { p_group: groupId });
export const placeStudent = (courseId: number, studentId: string, groupId: number | null) =>
  rpc<void>("nhom_tt_gv_xep", { p_course: courseId, p_student: studentId, p_group: groupId });
export const placeRemaining = (courseId: number) => rpc<number>("nhom_tt_gv_xep_con_lai", { p_course: courseId });
export const toggleLeader = (courseId: number, studentId: string) => rpc<void>("nhom_tt_gv_truong_nhom", { p_course: courseId, p_student: studentId });
export const savePresentation = (p: { id: number | null; groupId: number; lessonId: number | null; topic: string; presentsOn: string | null }) =>
  rpc<number>("nhom_tt_gv_luu_buoi", { p_id: p.id, p_group: p.groupId, p_lesson: p.lessonId, p_topic: p.topic, p_date: p.presentsOn });
export const deletePresentation = (id: number) => rpc<void>("nhom_tt_gv_xoa_buoi", { p_id: id });
export const gradePresentation = (id: number, scores: Record<string, number>, comment: string) =>
  rpc<number | null>("nhom_tt_gv_cham", { p_id: id, p_scores: scores, p_comment: comment });
export const setIndividualScore = (courseId: number, studentId: string, score: number | null) =>
  rpc<void>("nhom_tt_gv_diem_ca_nhan", { p_course: courseId, p_student: studentId, p_score: score });

// ---- Sinh viên ----
export const fetchMyGroup = (subjectCode: string) => rpc<MyGroupView | null>("nhom_tt_cua_toi", { p_subject_code: subjectCode });
export const joinGroup = (groupId: number) => rpc<void>("nhom_tt_chon", { p_group: groupId });
export const leaveGroup = (courseId: number) => rpc<void>("nhom_tt_roi", { p_course: courseId });

// ---- Tính điểm (dùng chung bảng điểm + file xuất) ----

/** Tổng thang 10 theo rubric; thiếu tiêu chí nào thì null (giống hàm nhom_tt_gv_cham). */
export function rubricTotal(rubric: RubricCriterion[], scores: Record<string, number | null | undefined>): number | null {
  let sum = 0;
  for (const c of rubric) {
    const v = scores[c.key];
    if (typeof v !== "number" || Number.isNaN(v)) return null;
    sum += (v * c.weight) / 100;
  }
  return lamTron1(sum);
}

/** Điểm nhóm = trung bình các buổi đã chấm đủ; null khi chưa có buổi nào. */
export function groupAverage(group: Pick<CourseGroup, "presentations">): number | null {
  const done = group.presentations.map((p) => p.total).filter((t): t is number => typeof t === "number");
  if (!done.length) return null;
  return lamTron1(done.reduce((a, b) => a + Number(b), 0) / done.length);
}

/** Điểm cá nhân = điểm ghi đè nếu có, không thì điểm nhóm. */
export function memberScore(group: Pick<CourseGroup, "presentations">, member: Pick<GroupMember, "scoreOverride">): number | null {
  return member.scoreOverride ?? groupAverage(group);
}

export function formatScore(v: number | null | undefined) {
  return typeof v === "number" ? Number(v).toLocaleString("vi-VN", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) : "—";
}

/** CSV (UTF-8 có BOM để Excel đọc đúng dấu) — mỗi SV một dòng. */
export function boardToCsv(board: TeacherGroupBoard): string {
  const byStudent = new Map<string, { group: CourseGroup; member: GroupMember }>();
  for (const g of board.groups) for (const m of g.members) byStudent.set(m.id, { group: g, member: m });
  const esc = (s: string) => (/[",\n;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s);
  const num = (v: number | null) => (typeof v === "number" ? String(v).replace(".", ",") : "");
  const rows = [["STT", "MSSV", "Họ tên", "Nhóm", "Trưởng nhóm", "Điểm nhóm", "Điểm cá nhân"]];
  board.roster.forEach((s, i) => {
    const hit = byStudent.get(s.id);
    rows.push([
      String(i + 1), s.studentCode ?? "", s.name, hit?.group.name ?? "", hit?.member.isLeader ? "x" : "",
      num(hit ? groupAverage(hit.group) : null), num(hit ? memberScore(hit.group, hit.member) : null),
    ]);
  });
  return "﻿" + rows.map((r) => r.map(esc).join(";")).join("\n");
}
