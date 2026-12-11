"use client";

import PayoutBoard, { type PayoutRow } from "@/components/tro-giang/PayoutBoard";
import type { MonthPolicy } from "@/lib/tro-giang/policy";
import type { TaAssistant } from "@/lib/tro-giang/queries";

/** XEM THỬ Chuyển lương — http://localhost:3000/dev/chuyen-luong. Tên, số tài khoản đều giả; nút bấm gọi RPC thật nên sẽ báo lỗi quyền. */
const M = "2026-11-01";
const ta = (id: string, short_name: string, full_name: string): TaAssistant =>
  ({ id, user_id: id, short_name, full_name, tier: "tap_su", retained_rate: null, active: true, started_at: "2026-09-01" }) as unknown as TaAssistant;
const pol = (total_pay: number | null, total_score: number | null, missing: string[] = []): MonthPolicy =>
  ({ month: M, total_pay, total_score, closed_at: null, missing }) as unknown as MonthPolicy;
const bank = (assistant_id: string, bank_name: string, bank_account: string, qr_account: string | null = null, qr_extra: string | null = null) =>
  ({ assistant_id, bank_name, bank_account, qr_account, qr_extra });
const paid = (assistant_id: string, amount: number) =>
  ({ assistant_id, month: M, amount, review_closed_at: null, note: "", paid_at: "2026-12-11T04:48:40Z", paid_by: null, paid_by_name: "Giáo viên" });

const ROWS: PayoutRow[] = [
  { assistant: ta("a", "An", "Trần Văn An"), policy: pol(2320125, 75), bank: bank("a", "BIDV", "1234567890") },
  { assistant: ta("b", "Bình", "Lê Thị Bình"), policy: pol(1836125, 75), bank: bank("b", "MBBANK", "0123456789"), extra: { assistant_id: "b", amount: 565000, note: "Hoàn chi phí mua đồ dùng lớp" } },
  { assistant: ta("c", "Chi", "Phạm Minh Chi"), policy: pol(782500, 80), bank: bank("c", "MBBANK", "0900000000", "VQRDEMO0001", "0107DEMO123") },
  { assistant: ta("d", "Dũng", "Võ Quốc Dũng"), policy: pol(592500, 72), bank: undefined },
  { assistant: ta("e", "Hà", "Nguyễn Thu Hà"), policy: pol(2976500, 88), bank: bank("e", "OCB", "0911111111"), payout: paid("e", 2976500) },
  { assistant: ta("f", "Khải", "Đỗ Minh Khải"), policy: pol(4000000, 90), bank: bank("f", "VIETCOMBANK", "1000000000"), payout: paid("f", 3991208) },
  { assistant: ta("g", "Long", "Hồ Thành Long"), policy: pol(null, null, ["đơn giá"]), bank: bank("g", "TECHCOMBANK", "19000000000019") },
];

export default function Page() {
  return (
    <main className="mx-auto max-w-6xl p-4">
      <PayoutBoard demo={ROWS} />
    </main>
  );
}
