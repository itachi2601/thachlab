"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AlertTriangle, Check, Copy, Pencil, Plus, QrCode } from "lucide-react";
import { useToast } from "@/components/ui/Toast";
import { makeQrCode, QR_QUIET_ZONE } from "@/lib/qr";
import { formatVnd } from "@/lib/tro-giang/format";
import { getExtras, getPayouts, getBanks, markPaid, payoutDrift, saveBank, saveExtra, unmarkPaid, type TaBank, type TaExtra, type TaPayout } from "@/lib/tro-giang/payouts";
import { getPolicyMonth, type MonthPolicy } from "@/lib/tro-giang/policy";
import { fetchAssistants, type TaAssistant } from "@/lib/tro-giang/queries";
import { BANKS, findBank, payNote, vietQrPayload } from "@/lib/tro-giang/vietqr";

export interface PayoutRow {
  assistant: TaAssistant;
  policy?: MonthPolicy;
  error?: string;
  bank?: TaBank;
  payout?: TaPayout;
  extra?: TaExtra;
}

/** Tháng trước (lương trả sau khi hết tháng), không sớm hơn 10/2026. */
function defaultMonth() {
  const d = new Date();
  d.setDate(1);
  d.setMonth(d.getMonth() - 1);
  const v = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
  return v < "2026-10" ? "2026-10" : v;
}

const fmtTime = (s: string) =>
  new Date(s).toLocaleString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });

function QrSvg({ text, label }: { text: string; label: string }) {
  const { d, count } = useMemo(() => makeQrCode(text), [text]);
  const box = count + QR_QUIET_ZONE * 2;
  return (
    <svg
      viewBox={`${-QR_QUIET_ZONE} ${-QR_QUIET_ZONE} ${box} ${box}`}
      role="img"
      aria-label={label}
      shapeRendering="crispEdges"
      className="mx-auto block aspect-square w-full max-w-[240px] rounded-lg bg-white"
    >
      <rect x={-QR_QUIET_ZONE} y={-QR_QUIET_ZONE} width={box} height={box} fill="#fff" />
      <path d={d} fill="#000" />
    </svg>
  );
}

function CopyButton({ value, label }: { value: string; label: string }) {
  const toast = useToast();
  return (
    <button
      type="button"
      aria-label={`Sao chép ${label}`}
      onClick={() => navigator.clipboard?.writeText(value).then(() => toast("success", `Đã sao chép ${label}.`))}
      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line text-muted hover:bg-surface-2"
    >
      <Copy size={14} />
    </button>
  );
}

function BankForm({ initial, onSaved, onCancel }: { initial: TaBank; onSaved: (b: TaBank) => void; onCancel: () => void }) {
  const toast = useToast();
  const [b, setB] = useState<TaBank>(initial);
  const [busy, setBusy] = useState(false);
  const [advanced, setAdvanced] = useState(Boolean(initial.qr_account || initial.qr_extra));
  const known = findBank(b.bank_name);
  const input = "w-full rounded-xl border border-line-strong bg-panel px-3 py-2 text-sm text-ink";

  async function submit() {
    setBusy(true);
    try {
      await saveBank(b);
      toast("success", "Đã lưu thông tin ngân hàng.");
      onSaved(b);
    } catch (e) {
      toast("error", e instanceof Error ? e.message : "Không lưu được.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-2 rounded-xl border border-line bg-surface-2 p-3">
      <label className="block text-xs font-semibold text-muted">
        Ngân hàng
        <select value={known?.code ?? b.bank_name ?? ""} onChange={(e) => setB({ ...b, bank_name: e.target.value })} className={`mt-1 ${input}`}>
          <option value="">— Chọn ngân hàng —</option>
          {BANKS.map((x) => (
            <option key={x.code} value={x.code}>
              {x.label}
            </option>
          ))}
          {b.bank_name && !known ? <option value={b.bank_name}>{b.bank_name} (chưa có mã BIN)</option> : null}
        </select>
      </label>
      <label className="block text-xs font-semibold text-muted">
        Số tài khoản
        <input inputMode="numeric" value={b.bank_account ?? ""} onChange={(e) => setB({ ...b, bank_account: e.target.value })} className={`mt-1 font-mono ${input}`} />
      </label>
      <button type="button" onClick={() => setAdvanced((v) => !v)} className="text-xs font-semibold text-primary">
        {advanced ? "Ẩn tuỳ chọn mã QR" : "Tuỳ chọn mã QR (tài khoản bí danh)"}
      </button>
      {advanced && (
        <>
          <label className="block text-xs font-semibold text-muted">
            Tài khoản ghi trong mã QR (để trống nếu trùng số tài khoản)
            <input value={b.qr_account ?? ""} onChange={(e) => setB({ ...b, qr_account: e.target.value })} className={`mt-1 font-mono ${input}`} />
          </label>
          <label className="block text-xs font-semibold text-muted">
            Trường thêm vào mục 62 (ví dụ 0107NPS6869)
            <input value={b.qr_extra ?? ""} onChange={(e) => setB({ ...b, qr_extra: e.target.value })} className={`mt-1 font-mono ${input}`} />
          </label>
        </>
      )}
      <div className="flex gap-2 pt-1">
        <button type="button" disabled={busy} onClick={submit} className="min-h-11 rounded-xl bg-primary px-4 text-sm font-bold text-white disabled:opacity-50">
          Lưu
        </button>
        <button type="button" onClick={onCancel} className="min-h-11 rounded-xl border border-line px-4 text-sm font-semibold text-ink">
          Huỷ
        </button>
      </div>
    </div>
  );
}

function ExtraForm({ row, month, onSaved, onCancel }: { row: PayoutRow; month: string; onSaved: (e: TaExtra | undefined) => void; onCancel: () => void }) {
  const toast = useToast();
  const [amount, setAmount] = useState(row.extra ? String(row.extra.amount) : "");
  const [note, setNote] = useState(row.extra?.note ?? "");
  const [busy, setBusy] = useState(false);
  const value = Number(amount.replace(/\D/g, "")) || 0;
  const input = "w-full rounded-xl border border-line-strong bg-panel px-3 py-2 text-sm text-ink";

  async function submit(v: number) {
    setBusy(true);
    try {
      await saveExtra(row.assistant.id, month, v, note.trim());
      onSaved(v > 0 ? { assistant_id: row.assistant.id, amount: v, note: note.trim() } : undefined);
      toast("success", v > 0 ? "Đã lưu khoản cộng thêm." : "Đã xoá khoản cộng thêm.");
    } catch (e) {
      toast("error", e instanceof Error ? e.message : "Không lưu được.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-2 rounded-xl border border-line bg-surface-2 p-3">
      <label className="block text-xs font-semibold text-muted">
        Số tiền cộng thêm (đồng)
        <input
          inputMode="numeric"
          value={value ? value.toLocaleString("vi-VN") : amount === "" ? "" : "0"}
          onChange={(e) => setAmount(e.target.value.replace(/\D/g, ""))}
          placeholder="565.000"
          className={`mt-1 text-right font-mono ${input}`}
        />
      </label>
      <label className="block text-xs font-semibold text-muted">
        Lý do
        <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Hoàn chi phí mua đồ dùng lớp" className={`mt-1 ${input}`} />
      </label>
      <div className="flex flex-wrap gap-2 pt-1">
        <button type="button" disabled={busy || value <= 0} onClick={() => submit(value)} className="min-h-11 rounded-xl bg-primary px-4 text-sm font-bold text-white disabled:opacity-50">
          Lưu
        </button>
        {row.extra ? (
          <button type="button" disabled={busy} onClick={() => submit(0)} className="min-h-11 rounded-xl border border-line px-4 text-sm font-semibold text-danger">
            Xoá khoản
          </button>
        ) : null}
        <button type="button" onClick={onCancel} className="min-h-11 rounded-xl border border-line px-4 text-sm font-semibold text-ink">
          Huỷ
        </button>
      </div>
    </div>
  );
}

function PayoutCard({ row, month, onChange }: { row: PayoutRow; month: string; onChange: (r: PayoutRow) => void }) {
  const toast = useToast();
  const { assistant, policy: m, bank, payout } = row;
  const [editing, setEditing] = useState(false);
  const [editingExtra, setEditingExtra] = useState(false);
  const [showQr, setShowQr] = useState(!payout);
  const [busy, setBusy] = useState(false);

  const salary = m?.total_pay ?? null;
  const extra = row.extra?.amount ?? 0;
  /** Số chuyển = lương theo quy chế + khoản cộng thêm. */
  const pay = salary === null ? null : salary + extra;
  const bankInfo = findBank(bank?.bank_name);
  const account = bank?.qr_account || bank?.bank_account || "";
  const note = payNote(month, assistant.short_name);
  const qr = pay && pay > 0 && bankInfo && account ? vietQrPayload({ bin: bankInfo.bin, account, amount: pay, note, extra62: bank?.qr_extra }) : null;
  const drift = payout ? payoutDrift(payout, pay, m?.closed_at ?? null) : null;

  async function toggle() {
    if (!payout && pay === null) return;
    const ok = payout
      ? window.confirm(`Bỏ đánh dấu đã chuyển cho ${assistant.short_name}?`)
      : window.confirm(`Xác nhận đã chuyển ${formatVnd(pay ?? 0)} cho ${assistant.short_name}?`);
    if (!ok) return;
    setBusy(true);
    try {
      if (payout) {
        await unmarkPaid(assistant.id, month);
        onChange({ ...row, payout: undefined });
        setShowQr(true);
      } else {
        await markPaid(assistant.id, month, pay ?? 0);
        const fresh = (await getPayouts(month)).find((p) => p.assistant_id === assistant.id);
        onChange({ ...row, payout: fresh });
        setShowQr(false);
        toast("success", `Đã ghi nhận chuyển lương cho ${assistant.short_name}.`);
      }
    } catch (e) {
      toast("error", e instanceof Error ? e.message : "Không ghi được.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <li className={`flex min-w-0 flex-col gap-3 rounded-2xl border bg-panel p-4 ${payout ? (drift ? "border-warn" : "border-ok/50") : "border-line"}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-semibold text-ink">{assistant.short_name}</p>
          <p className="truncate text-xs text-muted">
            {assistant.full_name}
            {m ? ` · điểm ${m.total_score ?? "—"}` : ""}
            {m?.closed_at ? " · đã chốt tháng" : m ? " · chưa chốt tháng" : ""}
          </p>
        </div>
        {payout ? (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-ok/15 px-2.5 py-1 text-xs font-bold text-ok">
            <Check size={12} /> Đã chuyển
          </span>
        ) : (
          <span className="shrink-0 rounded-full bg-surface-2 px-2.5 py-1 text-xs font-bold text-muted">Chưa chuyển</span>
        )}
      </div>

      <p className="font-mono text-2xl font-bold tabular-nums text-ink">
        {row.error ? <span className="text-sm text-danger">{row.error}</span> : pay === null ? <span className="font-sans text-base text-muted">Chưa có số tiền</span> : formatVnd(pay)}
      </p>
      {salary !== null && (
        <div className="space-y-1 text-sm">
          {extra > 0 && (
            <div className="flex items-center justify-between gap-2">
              <span className="text-muted">Lương theo quy chế</span>
              <span className="font-mono tabular-nums text-ink">{formatVnd(salary)}</span>
            </div>
          )}
          {editingExtra ? (
            <ExtraForm
              row={row}
              month={month}
              onCancel={() => setEditingExtra(false)}
              onSaved={(e) => {
                onChange({ ...row, extra: e });
                setEditingExtra(false);
              }}
            />
          ) : extra > 0 ? (
            <div className="flex items-start justify-between gap-2">
              <span className="min-w-0 text-muted">
                Cộng thêm{row.extra?.note ? `: ${row.extra.note}` : ""}{" "}
                <button type="button" onClick={() => setEditingExtra(true)} className="font-semibold text-primary">
                  Sửa
                </button>
              </span>
              <span className="shrink-0 font-mono tabular-nums text-ink">+{formatVnd(extra)}</span>
            </div>
          ) : (
            <button type="button" onClick={() => setEditingExtra(true)} className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
              <Plus size={12} /> Thêm khoản cộng thêm
            </button>
          )}
        </div>
      )}
      {m && pay === null && m.missing.length > 0 && <p className="text-xs text-muted">Còn thiếu: {m.missing.join(", ")}</p>}

      {payout && (
        <p className="text-xs text-muted">
          Đã chuyển {formatVnd(payout.amount)} · {fmtTime(payout.paid_at)}
          {payout.paid_by_name ? ` · ${payout.paid_by_name}` : ""}
        </p>
      )}
      {drift && (
        <p role="alert" className="flex items-start gap-1.5 rounded-xl bg-warn/10 p-2 text-xs font-semibold text-warn">
          <AlertTriangle size={14} className="mt-0.5 shrink-0" /> {drift}
        </p>
      )}

      {editing ? (
        <BankForm
          initial={bank ?? { assistant_id: assistant.id, bank_name: null, bank_account: null, qr_account: null, qr_extra: null }}
          onCancel={() => setEditing(false)}
          onSaved={(b) => {
            onChange({ ...row, bank: b });
            setEditing(false);
          }}
        />
      ) : (
        <div className="space-y-1.5 text-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="text-muted">Ngân hàng</span>
            <span className="font-semibold text-ink">{bankInfo?.label ?? bank?.bank_name ?? "Chưa có"}</span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-muted">Số tài khoản</span>
            <span className="flex items-center gap-2">
              <span className="font-mono text-ink">{bank?.bank_account ?? "—"}</span>
              {bank?.bank_account ? <CopyButton value={bank.bank_account} label="số tài khoản" /> : null}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-muted">Nội dung</span>
            <span className="flex items-center gap-2">
              <span className="font-mono text-xs text-ink">{note}</span>
              <CopyButton value={note} label="nội dung" />
            </span>
          </div>
          <button type="button" onClick={() => setEditing(true)} className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
            <Pencil size={12} /> Sửa thông tin ngân hàng
          </button>
        </div>
      )}

      {qr ? (
        showQr ? (
          <div>
            <QrSvg text={qr} label={`Mã VietQR chuyển ${formatVnd(pay ?? 0)} cho ${assistant.short_name}`} />
            {bank?.qr_account && bank.qr_account !== bank.bank_account ? (
              <p className="mt-1 text-center text-xs text-muted">Mã trỏ tới tài khoản bí danh {bank.qr_account}</p>
            ) : null}
          </div>
        ) : (
          <button type="button" onClick={() => setShowQr(true)} className="inline-flex items-center gap-1.5 self-start text-xs font-semibold text-primary">
            <QrCode size={14} /> Hiện mã QR
          </button>
        )
      ) : pay !== null && pay > 0 && !payout ? (
        <p className="text-xs text-warn">{!bank?.bank_account ? "Chưa có số tài khoản — chưa tạo được mã QR." : "Ngân hàng chưa có mã BIN — chưa tạo được mã QR."}</p>
      ) : null}

      {(payout || (pay !== null && pay > 0)) && (
        <button
          type="button"
          disabled={busy}
          onClick={toggle}
          className={`mt-auto min-h-11 rounded-xl px-4 text-sm font-bold disabled:opacity-50 ${payout ? "border border-line text-ink" : "bg-primary text-white"}`}
        >
          {payout ? "Bỏ đánh dấu" : "Đánh dấu đã chuyển"}
        </button>
      )}
    </li>
  );
}

/** Số chuyển của một người: lương theo quy chế + khoản cộng thêm (null khi chưa có lương). */
const payOf = (x: PayoutRow) => (x.policy?.total_pay == null ? null : x.policy.total_pay + (x.extra?.amount ?? 0));

/** demo: dữ liệu giả cho trang /dev/chuyen-luong (bỏ qua tải dữ liệu thật). */
export default function PayoutBoard({ demo }: { demo?: PayoutRow[] } = {}) {
  const [month, setMonth] = useState(defaultMonth());
  const [rows, setRows] = useState<PayoutRow[] | null>(demo ?? null);
  const [error, setError] = useState("");
  const monthDate = `${month}-01`;

  useEffect(() => {
    if (demo) return;
    let active = true;
    (async () => {
      const [assistants, banks, payouts, extras] = await Promise.all([fetchAssistants(), getBanks(), getPayouts(monthDate), getExtras(monthDate)]);
      const paidIds = new Set(payouts.map((p) => p.assistant_id));
      const list = assistants.filter((a) => a.active || paidIds.has(a.id));
      const loaded = await Promise.all(
        list.map(async (assistant): Promise<PayoutRow> => {
          const base = { assistant, bank: banks.get(assistant.id), payout: payouts.find((p) => p.assistant_id === assistant.id), extra: extras.get(assistant.id) };
          try {
            return { ...base, policy: await getPolicyMonth(assistant.id, monthDate) };
          } catch (e) {
            return { ...base, error: e instanceof Error ? e.message : "Không tải được" };
          }
        }),
      );
      if (active) setRows(loaded);
    })().catch((e) => {
      if (active) setError(e instanceof Error ? e.message : "Không tải được dữ liệu.");
    });
    return () => {
      active = false;
    };
  }, [monthDate, demo]);

  const update = useCallback((r: PayoutRow) => setRows((prev) => prev?.map((x) => (x.assistant.id === r.assistant.id ? r : x)) ?? prev), []);

  const sorted = useMemo(
    () => [...(rows ?? [])].sort((a, b) => Number(Boolean(a.payout)) - Number(Boolean(b.payout)) || (payOf(b) ?? -1) - (payOf(a) ?? -1)),
    [rows],
  );
  const sum = useMemo(() => {
    const r = rows ?? [];
    const total = r.reduce((s, x) => s + (payOf(x) ?? 0), 0);
    const paid = r.reduce((s, x) => s + (x.payout?.amount ?? 0), 0);
    const remaining = r.filter((x) => !x.payout).reduce((s, x) => s + (payOf(x) ?? 0), 0);
    return { total, paid, remaining, paidCount: r.filter((x) => x.payout).length, waitCount: r.filter((x) => !x.payout && (payOf(x) ?? 0) > 0).length };
  }, [rows]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <label className="text-sm text-ink">
          Tháng{" "}
          <input
            aria-label="Tháng chuyển lương"
            type="month"
            min="2026-10"
            value={month}
            onChange={(e) => {
              if (!e.target.value) return;
              setRows(null);
              setError("");
              setMonth(e.target.value < "2026-10" ? "2026-10" : e.target.value);
            }}
            className="rounded-xl border border-line-strong bg-panel px-3 py-2 text-ink"
          />
        </label>
        <span className="text-sm text-muted">Số tiền = lương ở bảng Chấm điểm &amp; lương + khoản cộng thêm (nếu có). Mã QR tạo ngay trên máy, không gửi số tài khoản ra ngoài.</span>
      </div>

      {error ? (
        <p role="alert" className="rounded-xl bg-danger/10 p-4 text-danger">{error}</p>
      ) : rows === null ? (
        <p className="text-muted">Đang tải…</p>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-line bg-panel p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">Còn phải chuyển</p>
              <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-ink">{formatVnd(sum.remaining)}</p>
              <p className="mt-1 text-xs text-muted">{sum.waitCount} người chưa chuyển</p>
            </div>
            <div className="rounded-2xl border border-line bg-panel p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">Đã chuyển</p>
              <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-ok">{formatVnd(sum.paid)}</p>
              <p className="mt-1 text-xs text-muted">{sum.paidCount} người</p>
            </div>
            <div className="rounded-2xl border border-line bg-panel p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">Tổng lương tháng</p>
              <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-ink">{formatVnd(sum.total)}</p>
              <p className="mt-1 text-xs text-muted">{rows.length} trợ giảng</p>
            </div>
          </div>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {sorted.map((r) => (
              <PayoutCard key={`${monthDate}-${r.assistant.id}`} row={r} month={monthDate} onChange={update} />
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
