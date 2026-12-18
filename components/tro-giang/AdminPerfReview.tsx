"use client";

import { useCallback, useEffect, useState } from "react";
import { useToast } from "@/components/ui/Toast";
import {
  buildPerfReview,
  fetchPerfMode,
  fetchPerfReviews,
  fetchPerfRuns,
  sendPerfReviews,
  setPerfMode,
  updatePerfReview,
  type PerfMode,
  type PerfReview,
  type PerfRun,
} from "@/lib/tro-giang/ra-soat";

const cls = "mt-1 w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-white";
const errMsg = (e: unknown) => (e as { message?: string })?.message ?? "Không thực hiện được";
const dm = (d: string) => `${d.slice(8, 10)}/${d.slice(5, 7)}`;

const MODES: { value: PerfMode; label: string; hint: string }[] = [
  { value: "off", label: "Tắt", hint: "Không tự tạo bản nháp." },
  {
    value: "draft",
    label: "Chỉ bản nháp",
    hint: "Ngày 15 và ngày cuối tháng lúc 8h: tạo bản nháp, báo giáo viên duyệt. Không gửi cho trợ giảng.",
  },
  {
    value: "auto",
    label: "Tự gửi lúc 17h",
    hint: "Tạo bản nháp lúc 8h; bản nháp còn lại được gửi cho trợ giảng lúc 17h cùng ngày.",
  },
];

const VERDICT: Record<PerfReview["verdict"], { label: string; cls: string }> = {
  khen: { label: "Khen", cls: "bg-emerald-500/15 text-emerald-300" },
  khen_nhac: { label: "Khen + lưu ý", cls: "bg-sky-500/15 text-sky-300" },
  nhac: { label: "Cần điều chỉnh", cls: "bg-amber-500/15 text-amber-300" },
  bo_qua: { label: "Ít dữ liệu", cls: "bg-white/10 text-slate-300" },
};

const STATUS: Record<PerfReview["status"], string> = { draft: "Bản nháp", skipped: "Không gửi", sent: "Đã gửi" };

/** Rà soát hiệu suất trợ giảng ngày 15 và ngày cuối tháng: giáo viên duyệt bản nháp rồi gửi thông báo. */
export default function AdminPerfReview() {
  const toast = useToast();
  const [mode, setMode] = useState<PerfMode | null>(null);
  const [runs, setRuns] = useState<PerfRun[] | null>(null);
  const [key, setKey] = useState<string>("");
  const [rows, setRows] = useState<PerfReview[] | null>(null);
  const [editing, setEditing] = useState<Record<number, { title: string; body: string }>>({});
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [busy, setBusy] = useState(false);

  const loadRuns = useCallback(async (pick?: string) => {
    const list = await fetchPerfRuns().catch(() => [] as PerfRun[]);
    setRuns(list);
    setKey((k) => pick ?? (k || list[0]?.period_key || ""));
  }, []);

  useEffect(() => {
    fetchPerfMode()
      .then(setMode)
      .catch(() => setMode("draft"));
    loadRuns();
  }, [loadRuns]);

  const loadRows = useCallback(() => {
    if (!key) return setRows([]);
    fetchPerfReviews(key)
      .then(setRows)
      .catch(() => setRows([]));
  }, [key]);
  useEffect(loadRows, [loadRows]);

  async function run(job: () => Promise<unknown>, ok: string) {
    setBusy(true);
    try {
      await job();
      toast("success", ok);
      loadRows();
    } catch (e) {
      toast("error", errMsg(e));
    } finally {
      setBusy(false);
    }
  }

  async function changeMode(m: PerfMode) {
    if (
      m === "auto" &&
      !window.confirm("Bật tự gửi: bản nháp chưa duyệt sẽ được gửi cho trợ giảng lúc 17h ngày rà soát. Tiếp tục?")
    )
      return;
    await run(async () => {
      await setPerfMode(m);
      setMode(m);
    }, "Đã đổi chế độ rà soát.");
  }

  async function build() {
    if (!from || !to || from > to) return toast("error", "Vui lòng chọn khoảng ngày hợp lệ.");
    setBusy(true);
    try {
      const n = await buildPerfReview(from, to);
      toast("success", `Đã tạo ${n} bản nháp.`);
      const d = new Date(`${to}T00:00:00Z`);
      d.setUTCDate(d.getUTCDate() + 1);
      await loadRuns(d.toISOString().slice(0, 10));
    } catch (e) {
      toast("error", errMsg(e));
    } finally {
      setBusy(false);
    }
  }

  const drafts = rows?.filter((r) => r.status === "draft" && r.co_tai_khoan) ?? [];
  const run0 = runs?.find((r) => r.period_key === key);

  return (
    <div className="space-y-4">
      <section className="space-y-3 rounded-2xl border border-white/10 p-4">
        <h2 className="font-semibold text-white">Rà soát trợ giảng (ngày 15 và ngày cuối tháng)</h2>
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Chế độ rà soát">
          {MODES.map((m) => (
            <button
              key={m.value}
              type="button"
              role="radio"
              aria-checked={mode === m.value}
              disabled={busy || mode === null}
              onClick={() => mode !== m.value && changeMode(m.value)}
              className={`min-h-11 rounded-xl px-4 py-2 text-sm font-bold transition ${
                mode === m.value ? "bg-primary text-white" : "bg-white/5 text-slate-300 hover:bg-white/10"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
        <p className="text-sm text-slate-400">{MODES.find((m) => m.value === mode)?.hint}</p>
        <div className="flex flex-wrap items-end gap-3">
          <label className="text-sm text-slate-300">
            Từ ngày
            <input type="date" className={cls} value={from} onChange={(e) => setFrom(e.target.value)} />
          </label>
          <label className="text-sm text-slate-300">
            Đến ngày
            <input type="date" className={cls} value={to} onChange={(e) => setTo(e.target.value)} />
          </label>
          <button
            type="button"
            disabled={busy}
            onClick={build}
            className="min-h-11 rounded-xl bg-white/10 px-4 py-2 text-sm font-bold text-white hover:bg-white/15"
          >
            Tạo bản nháp
          </button>
        </div>
        <p className="text-xs text-slate-400">Tạo lại một kỳ sẽ làm mới bản nháp và giữ nguyên tin đã gửi.</p>
      </section>

      {runs && runs.length > 0 ? (
        <div className="flex flex-wrap items-center gap-3">
          <label className="text-sm text-slate-300">
            Kỳ rà soát
            <select className={cls} value={key} onChange={(e) => setKey(e.target.value)}>
              {runs.map((r) => (
                <option key={r.period_key} value={r.period_key}>
                  {dm(r.period_from)} – {dm(r.period_to)}/{r.period_to.slice(0, 4)}
                  {r.auto_sent_at ? " (đã tự gửi)" : ""}
                </option>
              ))}
            </select>
          </label>
          {drafts.length > 0 ? (
            <button
              type="button"
              disabled={busy}
              onClick={() =>
                window.confirm(`Gửi ${drafts.length} thông báo cho trợ giảng?`) &&
                run(() => sendPerfReviews(key), `Đã gửi ${drafts.length} thông báo.`)
              }
              className="ml-auto min-h-11 rounded-xl bg-primary px-4 py-2 text-sm font-bold text-white"
            >
              Gửi tất cả bản nháp ({drafts.length})
            </button>
          ) : null}
        </div>
      ) : runs ? (
        <p className="text-sm text-slate-400">
          Chưa có kỳ rà soát nào. Chọn khoảng ngày và bấm Tạo bản nháp để xem thử.
        </p>
      ) : null}

      {run0 ? (
        <p className="text-xs text-slate-400">
          Dữ liệu tính đến lúc tạo bản nháp. Buổi khai bổ sung sau đó chỉ được tính nếu tạo lại kỳ này.
        </p>
      ) : null}

      {rows?.map((r) => {
        const ed = editing[r.id];
        return (
          <article key={r.id} className="space-y-2 rounded-2xl border border-white/10 p-4">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-semibold text-white">{r.ten}</h3>
              <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${VERDICT[r.verdict].cls}`}>
                {VERDICT[r.verdict].label}
              </span>
              <span className="rounded-full bg-white/5 px-2 py-0.5 text-xs text-slate-300">{STATUS[r.status]}</span>
              {!r.co_tai_khoan ? (
                <span className="rounded-full bg-rose-500/15 px-2 py-0.5 text-xs text-rose-300">
                  Chưa nối tài khoản, không gửi được
                </span>
              ) : null}
            </div>
            {r.flags.length > 0 ? (
              <ul className="rounded-xl bg-amber-500/10 p-3 text-sm text-amber-200">
                <li className="font-semibold">Chỉ giáo viên thấy:</li>
                {r.flags.map((f) => (
                  <li key={f.code}>- {f.text}</li>
                ))}
              </ul>
            ) : null}
            {ed ? (
              <div className="space-y-2">
                <input
                  className={cls}
                  value={ed.title}
                  onChange={(e) => setEditing({ ...editing, [r.id]: { ...ed, title: e.target.value } })}
                />
                <textarea
                  className={`${cls} min-h-80`}
                  value={ed.body}
                  onChange={(e) => setEditing({ ...editing, [r.id]: { ...ed, body: e.target.value } })}
                />
              </div>
            ) : (
              <details>
                <summary className="cursor-pointer text-sm font-semibold text-white">{r.title}</summary>
                <p className="mt-2 whitespace-pre-line text-sm text-slate-200">{r.body}</p>
              </details>
            )}
            {r.status !== "sent" ? (
              <div className="flex flex-wrap gap-2">
                {ed ? (
                  <>
                    <button
                      type="button"
                      disabled={busy}
                      className="min-h-11 rounded-xl bg-primary px-4 py-2 text-sm font-bold text-white"
                      onClick={() =>
                        run(async () => {
                          await updatePerfReview(r.id, { title: ed.title, body: ed.body });
                          const next = { ...editing };
                          delete next[r.id];
                          setEditing(next);
                        }, "Đã lưu nội dung.")
                      }
                    >
                      Lưu
                    </button>
                    <button
                      type="button"
                      className="min-h-11 rounded-xl bg-white/5 px-4 py-2 text-sm text-slate-300"
                      onClick={() => {
                        const next = { ...editing };
                        delete next[r.id];
                        setEditing(next);
                      }}
                    >
                      Huỷ
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    className="min-h-11 rounded-xl bg-white/5 px-4 py-2 text-sm text-slate-300"
                    onClick={() => setEditing({ ...editing, [r.id]: { title: r.title, body: r.body } })}
                  >
                    Sửa nội dung
                  </button>
                )}
                {r.status === "draft" ? (
                  <>
                    <button
                      type="button"
                      disabled={busy}
                      className="min-h-11 rounded-xl bg-white/5 px-4 py-2 text-sm text-slate-300"
                      onClick={() =>
                        run(() => updatePerfReview(r.id, { status: "skipped" }), "Đã chuyển sang Không gửi.")
                      }
                    >
                      Không gửi
                    </button>
                    {r.co_tai_khoan ? (
                      <button
                        type="button"
                        disabled={busy}
                        className="min-h-11 rounded-xl bg-white/10 px-4 py-2 text-sm font-bold text-white"
                        onClick={() =>
                          window.confirm(`Gửi thông báo cho ${r.ten}?`) &&
                          run(() => sendPerfReviews(key, [r.id]), `Đã gửi cho ${r.ten}.`)
                        }
                      >
                        Gửi tin này
                      </button>
                    ) : null}
                  </>
                ) : (
                  <button
                    type="button"
                    disabled={busy}
                    className="min-h-11 rounded-xl bg-white/5 px-4 py-2 text-sm text-slate-300"
                    onClick={() => run(() => updatePerfReview(r.id, { status: "draft" }), "Đã đưa lại vào bản nháp.")}
                  >
                    Đưa lại bản nháp
                  </button>
                )}
              </div>
            ) : (
              <p className="text-xs text-slate-400">
                Đã gửi{" "}
                {r.sent_at
                  ? new Date(r.sent_at).toLocaleString("vi-VN", {
                      timeZone: "Asia/Ho_Chi_Minh",
                      day: "2-digit",
                      month: "2-digit",
                      hour: "2-digit",
                      minute: "2-digit",
                    })
                  : ""}
              </p>
            )}
          </article>
        );
      })}
    </div>
  );
}
