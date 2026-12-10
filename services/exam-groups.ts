import { getSupabase } from "@/services/supabase";

/**
 * services/exam-groups.ts — nhóm đề "một mã QR, mỗi học sinh một đề" (migration
 * 20261210120000_exam_groups_mot_ma_nhieu_de). Chia đề do RPC `exam_group_take` làm trong một giao dịch
 * có khoá dòng: chia lần lượt theo thứ tự quét, đã giao thì giữ nguyên khi quét lại.
 */

export type ExamGroupTakeError = "auth_required" | "group_not_found" | "group_closed" | "network";

export async function takeExamFromGroup(
  code: string,
): Promise<{ examId: number } | { error: ExamGroupTakeError }> {
  const { data, error } = await getSupabase().rpc("exam_group_take", { p_code: code });
  if (error) {
    const msg = error.message ?? "";
    if (msg.includes("auth_required")) return { error: "auth_required" };
    if (msg.includes("group_not_found")) return { error: "group_not_found" };
    if (msg.includes("group_closed")) return { error: "group_closed" };
    return { error: "network" };
  }
  const id = Number(data);
  return Number.isFinite(id) && id > 0 ? { examId: id } : { error: "network" };
}

export interface ExamGroupRow {
  id: number;
  code: string;
  title: string;
  exam_ids: number[];
  next_index: number;
  active: boolean;
  created_at: string;
  assigned_count: number;
}

export interface ExamGroupAssignment {
  student_id: string;
  full_name: string | null;
  exam_id: number;
  assigned_at: string;
  submitted_at: string | null;
  score: number | null;
}

export async function listExamGroups(): Promise<ExamGroupRow[]> {
  const { data, error } = await getSupabase().rpc("exam_group_admin_list");
  if (error) throw new Error(error.message);
  return ((data ?? []) as ExamGroupRow[]).map((g) => ({
    ...g,
    exam_ids: (g.exam_ids ?? []).map(Number),
    assigned_count: Number(g.assigned_count),
  }));
}

export async function listExamGroupAssignments(groupId: number): Promise<ExamGroupAssignment[]> {
  const { data, error } = await getSupabase().rpc("exam_group_admin_assignments", { p_group_id: groupId });
  if (error) throw new Error(error.message);
  return ((data ?? []) as ExamGroupAssignment[]).map((a) => ({
    ...a,
    exam_id: Number(a.exam_id),
    score: a.score == null ? null : Number(a.score),
  }));
}

export async function upsertExamGroup(input: {
  code: string;
  title: string;
  examIds: number[];
  active: boolean;
}): Promise<void> {
  const { error } = await getSupabase().rpc("exam_group_admin_upsert", {
    p_code: input.code,
    p_title: input.title,
    p_exam_ids: input.examIds,
    p_active: input.active,
  });
  if (error) throw new Error(error.message);
}

/** "1449-1488, 1500" → [1449, …, 1488, 1500]; bỏ trùng, giữ thứ tự gõ. */
export function parseExamIdList(text: string): number[] {
  const out: number[] = [];
  for (const part of text.split(/[,;\s]+/).filter(Boolean)) {
    const range = part.match(/^(\d{1,7})-(\d{1,7})$/);
    if (range) {
      const a = Number(range[1]);
      const b = Number(range[2]);
      if (b >= a && b - a < 200) for (let i = a; i <= b; i++) out.push(i);
      continue;
    }
    if (/^\d{1,7}$/.test(part)) out.push(Number(part));
  }
  return [...new Set(out)];
}
