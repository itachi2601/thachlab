import { getSupabase } from "@/services/supabase";
import { policyError } from "./policy";

/** Một lượt "đã chuyển" lương tháng (bảng ta_month_payouts, đọc qua RPC chỉ admin). */
export interface TaPayout {
  assistant_id: string;
  month: string;
  amount: number;
  review_closed_at: string | null;
  note: string;
  paid_at: string;
  paid_by: string | null;
  paid_by_name: string;
}

export interface TaBank {
  assistant_id: string;
  bank_name: string | null;
  bank_account: string | null;
  /** Tài khoản/bí danh ghi trong mã QR khi khác số hiển thị. */
  qr_account: string | null;
  /** Trường con thêm vào tag 62 của mã. */
  qr_extra: string | null;
}

export async function getPayouts(month: string): Promise<TaPayout[]> {
  const { data, error } = await getSupabase().rpc("ta_payouts_for_month", { p_month: month });
  if (error) throw policyError(error);
  return ((data ?? []) as TaPayout[]).map((p) => ({ ...p, amount: Number(p.amount) }));
}

export async function getBanks(): Promise<Map<string, TaBank>> {
  const { data, error } = await getSupabase().rpc("ta_bank_list");
  if (error) throw policyError(error);
  return new Map(((data ?? []) as TaBank[]).map((b) => [b.assistant_id, b]));
}

export async function markPaid(id: string, month: string, amount: number, note = ""): Promise<void> {
  const { error } = await getSupabase().rpc("ta_mark_paid", { p_assistant_id: id, p_month: month, p_amount: Math.round(amount), p_note: note });
  if (error) throw policyError(error);
}

export async function unmarkPaid(id: string, month: string): Promise<void> {
  const { error } = await getSupabase().rpc("ta_unmark_paid", { p_assistant_id: id, p_month: month });
  if (error) throw policyError(error);
}

export async function saveBank(b: TaBank): Promise<void> {
  const { error } = await getSupabase().rpc("ta_set_bank", {
    p_assistant_id: b.assistant_id,
    p_bank_name: b.bank_name ?? "",
    p_bank_account: b.bank_account ?? "",
    p_qr_account: b.qr_account ?? "",
    p_qr_extra: b.qr_extra ?? "",
  });
  if (error) throw policyError(error);
}

/** Lệch giữa lúc chuyển và hiện tại: số tiền đổi, hoặc tháng đã mở lại/chốt lại. */
export function payoutDrift(p: TaPayout, currentPay: number | null, currentClosedAt: string | null): string | null {
  if (currentPay !== null && Math.round(currentPay) !== p.amount) {
    const diff = Math.round(currentPay) - p.amount;
    return `Số tiền hiện tại khác số đã chuyển ${diff > 0 ? "+" : "−"}${Math.abs(diff).toLocaleString("vi-VN")} đ.`;
  }
  // Chuyển khi tháng đã chốt, nay tháng đang mở (admin sửa công) → số có thể còn đổi.
  if (p.review_closed_at && !currentClosedAt) return "Tháng đã được mở lại sau khi chuyển. Vui lòng kiểm tra lại số tiền.";
  return null;
}

/** Khoản cộng thêm vào tiền chuyển tháng (hoàn chi phí…), ngoài lương theo quy chế. */
export interface TaExtra {
  assistant_id: string;
  amount: number;
  note: string;
}

export async function getExtras(month: string): Promise<Map<string, TaExtra>> {
  const { data, error } = await getSupabase().rpc("ta_extras_for_month", { p_month: month });
  if (error) throw policyError(error);
  return new Map(((data ?? []) as TaExtra[]).map((e) => [e.assistant_id, { ...e, amount: Number(e.amount) }]));
}

/** amount = 0 → xoá khoản cộng thêm. */
export async function saveExtra(id: string, month: string, amount: number, note: string): Promise<void> {
  const { error } = await getSupabase().rpc("ta_set_extra", { p_assistant_id: id, p_month: month, p_amount: Math.round(amount), p_note: note });
  if (error) throw policyError(error);
}
