import { getSupabase } from "@/services/supabase";

/** Rà soát hiệu suất trợ giảng 2 lần/tháng (migration 20261218160000_ta_ra_soat_hieu_suat.sql). */
export type PerfVerdict = "khen" | "khen_nhac" | "nhac" | "bo_qua";
export type PerfStatus = "draft" | "skipped" | "sent";
export type PerfMode = "off" | "draft" | "auto";

export interface PerfFlag {
  code: string;
  text: string;
}

export interface PerfReview {
  id: number;
  assistant_id: string;
  ten: string;
  co_tai_khoan: boolean;
  verdict: PerfVerdict;
  metrics: Record<string, number | string | null>;
  praises: { code: string; text: string }[];
  items: { code: string; text: string }[];
  flags: PerfFlag[];
  title: string;
  body: string;
  status: PerfStatus;
  sent_at: string | null;
}

export interface PerfRun {
  period_key: string;
  period_from: string;
  period_to: string;
  built_at: string;
  admin_notified_at: string | null;
  auto_sent_at: string | null;
}

const rpc = async <T>(fn: string, args?: Record<string, unknown>): Promise<T> => {
  const { data, error } = await getSupabase().rpc(fn, args);
  if (error) throw error;
  return data as T;
};

export const fetchPerfRuns = () => rpc<PerfRun[]>("ta_perf_review_runs_list");
export const fetchPerfReviews = (periodKey: string) => rpc<PerfReview[]>("ta_perf_review_list", { p_key: periodKey });
export const fetchPerfMode = () => rpc<PerfMode>("ta_perf_review_get_mode");
export const setPerfMode = (mode: PerfMode) => rpc<null>("ta_perf_review_set_mode", { p_mode: mode });
export const buildPerfReview = (from: string, to: string) =>
  rpc<number>("ta_perf_review_build", { p_from: from, p_to: to });
export const updatePerfReview = (id: number, patch: { status?: "draft" | "skipped"; title?: string; body?: string }) =>
  rpc<null>("ta_perf_review_update", {
    p_id: id,
    p_status: patch.status ?? null,
    p_title: patch.title ?? null,
    p_body: patch.body ?? null,
  });
export const sendPerfReviews = (periodKey: string, ids?: number[]) =>
  rpc<number>("ta_perf_review_send", { p_key: periodKey, p_ids: ids ?? null });
