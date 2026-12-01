"use client";

import { useCallback, useEffect, useState } from "react";
import { AlertTriangle, Check, Undo2, X } from "lucide-react";
import { useToast } from "@/components/ui/Toast";
import { TA_PENDING_CHANGED } from "./TroGiangAdminNav";
import { SESSION_TYPE_META } from "@/lib/tro-giang/constants";
import { formatHours } from "@/lib/tro-giang/format";
import { missingParts } from "@/lib/tro-giang/thieu";
import FlagLegend from "./FlagLegend";
import { FLAG_INFO, flagSession, type SessionFlag } from "@/lib/tro-giang/co-bat-thuong";
import {
  approveSessions,
  fetchFlagContext,
  fetchPendingSessions,
  fetchTouchBaselines,
  rejectSession,
  returnSessionForFix,
  type TaPendingSession,
} from "@/lib/tro-giang/queries";

/** Cao hơn 1,5 lần trung bình của chính bạn đó thì nhấn mạnh để giáo viên đối chiếu ngẫu nhiên. */
const ANOMALY_RATIO = 1.5;

function detailLine(s: TaPendingSession): string {
  if (s.session_type === "lop")
    return `${s.student_touches ?? 0} lượt chạm${s.touch_names?.length ? ` · ${s.touch_names.join(", ")}` : ""}`;
  if (s.session_type === "phudao") {
    const students = s.phudao_students?.length
      ? `${s.phudao_students.length} HS (${s.phudao_students.join(", ")})`
      : "chưa ghi tên học sinh nào";
    const recap =
      s.student_recap_ok === null
        ? "xác nhận bằng bài tự kiểm tra (quy chế mới)"
        : s.student_recap_ok
          ? "HS trình bày lại được"
          : "HS chưa trình bày lại được";
    return `${students} · ${s.homework_given || "chưa ghi bài giao"} · ${recap}`;
  }
  if (s.session_type === "chambai") return `${s.papers_graded ?? 0} bài đã chấm`;
  if (s.session_type === "video") return `${s.video_tier === "dung_ky" ? "Dựng kỹ" : "Đơn giản"} · ${s.video_url ?? "chưa có link"}`;
  return "";
}

export default function AdminSessionQueue({ onChanged }: { onChanged?: () => void }) {
  const toast = useToast();
  const notifyChanged = () => {
    onChanged?.();
    window.dispatchEvent(new Event(TA_PENDING_CHANGED));
  };
  const [rows, setRows] = useState<TaPendingSession[] | null>(null);
  const [baselines, setBaselines] = useState<Map<string, number>>(new Map());
  const [flags, setFlags] = useState<Map<string, SessionFlag[]>>(new Map());
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState("");
  const [busy, setBusy] = useState(false);

  const reload = useCallback(() => {
    fetchPendingSessions()
      .then((data) => {
        setRows(data);
        setSelected(new Set());
        fetchFlagContext(data)
          .then(({ history, passRatios }) =>
            setFlags(new Map(data.map((r) => [r.id, flagSession(r, history, passRatios.get(r.id))] as const))),
          )
          .catch(() => setFlags(new Map()));
      })
      .catch(() => setRows([]));
    fetchTouchBaselines().then(setBaselines).catch(() => {});
  }, []);

  useEffect(reload, [reload]);

  async function approveSelected() {
    setBusy(true);
    try {
      await approveSessions([...selected]);
      toast("success", `Đã duyệt ${selected.size} buổi.`);
      reload();
      notifyChanged();
    } catch (error) {
      toast("error", error instanceof Error ? error.message : "Không duyệt được.");
    } finally {
      setBusy(false);
    }
  }

  async function confirmReject(id: string) {
    if (!rejectReason.trim()) {
      toast("error", "Nhập lý do từ chối để trợ giảng biết cần sửa gì.");
      return;
    }
    setBusy(true);
    try {
      await rejectSession(id, rejectReason.trim());
      toast("success", "Đã từ chối buổi này.");
      setRejectingId(null);
      setRejectReason("");
      reload();
      notifyChanged();
    } catch (error) {
      toast("error", error instanceof Error ? error.message : "Không từ chối được.");
    } finally {
      setBusy(false);
    }
  }

  async function returnForFix(s: TaPendingSession) {
    const reason = `Thiếu: ${missingParts(s).join(", ")}. Con bổ sung rồi gửi lại nhé.`;
    setBusy(true);
    try {
      await returnSessionForFix(s, reason);
      toast("success", `Đã trả về ${s.assistant_name} để bổ sung.`);
      reload();
      notifyChanged();
    } catch (error) {
      toast("error", error instanceof Error ? error.message : "Không trả về được.");
    } finally {
      setBusy(false);
    }
  }

  if (rows === null) return <p className="text-slate-400">Đang tải hàng chờ duyệt…</p>;

  if (rows.length === 0)
    return (
      <p className="rounded-2xl border border-dashed border-white/10 p-8 text-center text-sm text-slate-500">
        Không còn buổi nào chờ duyệt. Buổi mới trợ giảng ghi sẽ xuất hiện ở đây.
      </p>
    );

  const complete = rows.filter((r) => missingParts(r).length === 0);
  const incompleteCount = rows.length - complete.length;
  const allCompleteSelected = complete.length > 0 && complete.every((r) => selected.has(r.id));

  return (
    <div className="space-y-3">
      <FlagLegend />
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-2 text-sm text-slate-300">
          <input
            type="checkbox"
            checked={allCompleteSelected}
            onChange={(e) => setSelected(e.target.checked ? new Set(complete.map((r) => r.id)) : new Set())}
            className="h-4 w-4 accent-blue-500"
          />
          Chọn tất cả phiếu đủ dữ liệu ({complete.length})
        </label>
        {incompleteCount > 0 && (
          <span className="text-xs font-semibold text-red-300">Bỏ qua {incompleteCount} phiếu thiếu dữ liệu</span>
        )}
        <button
          type="button"
          disabled={selected.size === 0 || busy}
          onClick={approveSelected}
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-bold text-white disabled:opacity-40"
        >
          <Check size={15} />
          Duyệt {selected.size > 0 ? `${selected.size} buổi` : ""}
        </button>
      </div>

      {rows.map((s) => {
        const meta = SESSION_TYPE_META[s.session_type];
        const Icon = meta.icon;
        const baseline = baselines.get(s.assistant_id);
        const anomaly =
          s.session_type === "lop" &&
          s.student_touches != null &&
          baseline != null &&
          baseline > 0 &&
          s.student_touches >= baseline * ANOMALY_RATIO;

        const missing = missingParts(s);
        const sFlags = flags.get(s.id) ?? [];
        const hasRed = sFlags.some((f) => f.level === "red");

        return (
          <div
            key={s.id}
            className={`rounded-2xl border p-4 ${hasRed ? "border-red-400/40 bg-red-500/5" : anomaly || sFlags.length ? "border-amber-400/40 bg-amber-500/5" : "border-white/10 bg-white/5"}`}
          >
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={selected.has(s.id)}
                onChange={(e) => {
                  const next = new Set(selected);
                  if (e.target.checked) next.add(s.id);
                  else next.delete(s.id);
                  setSelected(next);
                }}
                className="mt-1 h-4 w-4 shrink-0 accent-blue-500"
              />
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-slate-300">
                <Icon size={16} />
              </span>
              <div className="min-w-0 flex-1">
                {missing.length > 0 && (
                  <p className="mb-1.5 inline-flex items-center gap-1.5 rounded-full bg-red-500/20 px-2.5 py-1 text-xs font-bold text-red-300">
                    <AlertTriangle size={12} />
                    Thiếu: {missing.join(", ")}
                  </p>
                )}
                <p className="font-semibold text-white">
                  {s.assistant_name} · {meta.label}
                  {s.class_label ? ` · ${s.class_label}` : ""}
                </p>
                <p className="text-xs text-slate-400">
                  {new Date(s.work_date).toLocaleDateString("vi-VN")}
                  {s.hours ? ` · ${formatHours(s.hours)} giờ` : ""}
                </p>
                <p className="mt-1 text-sm text-slate-300">{detailLine(s)}</p>
                {s.error_note && <p className="mt-1 text-xs text-slate-400">Lỗi lớp: {s.error_note}</p>}
                {s.policy && <div className="mt-2 space-y-1 text-xs text-blue-200"><p>Chữa bài: {s.policy.teaching_minutes || 0} phút · {s.policy.homework_checked ? "Đã kiểm tra bài tập" : "Chưa kiểm tra bài tập"}</p>{s.policy.lesson_content && <p>Bài / nội dung: {s.policy.lesson_content}</p>}{s.policy.teaching_note && <p>Nội dung chữa bài: {s.policy.teaching_note}</p>}{s.policy.attention_note && <p>Học sinh cần chú ý: {s.policy.attention_note}</p>}{s.policy.followups?.map((f,i)=><p key={i}>{f.student} · {f.lesson || "Chưa ghi bài"} · {f.difficulty || "Chưa ghi nhận xét"}</p>)}</div>}
                {s.note && <p className="mt-1 text-xs text-slate-500">Ghi chú: {s.note}</p>}
                {sFlags.map((f) => (
                  <p
                    key={f.code}
                    className={`mt-2 mr-1.5 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${f.level === "red" ? "bg-red-500/20 text-red-300" : "bg-amber-500/15 text-amber-300"}`}
                  >
                    <AlertTriangle size={12} />
                    {f.text}
                  </p>
                ))}
                {sFlags.length > 0 && (
                  <p className="mt-1.5 text-xs text-slate-400">Nên làm: {sFlags.map((f) => FLAG_INFO[f.code]?.todo).filter(Boolean)[0]}</p>
                )}
                {anomaly && (
                  <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-2.5 py-1 text-xs font-semibold text-amber-300">
                    <AlertTriangle size={12} />
                    Cao hơn thường lệ — trung bình của trợ giảng này là {baseline!.toFixed(1)} lượt/buổi
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => {
                  setRejectingId(rejectingId === s.id ? null : s.id);
                  setRejectReason("");
                }}
                className="shrink-0 rounded-xl border border-white/15 px-3 py-2 text-xs font-semibold text-slate-300"
              >
                <X size={14} />
              </button>
            </div>

            {missing.length > 0 && (
              <button
                type="button"
                disabled={busy}
                onClick={() => returnForFix(s)}
                className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-red-600 px-3 py-2.5 text-sm font-bold text-white disabled:opacity-40"
              >
                <Undo2 size={14} />
                Trả về bổ sung
              </button>
            )}

            {rejectingId === s.id && (
              <div className="mt-3 flex flex-wrap gap-2 border-t border-white/10 pt-3">
                <input
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                  placeholder="Lý do từ chối (trợ giảng sẽ thấy)…"
                  className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-slate-500"
                />
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => confirmReject(s.id)}
                  className="rounded-xl bg-red-600 px-4 py-2 text-sm font-bold text-white disabled:opacity-40"
                >
                  Từ chối
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
