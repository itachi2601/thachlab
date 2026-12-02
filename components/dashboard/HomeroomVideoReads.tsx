"use client";

import { useEffect, useMemo, useState } from "react";
import { Copy } from "lucide-react";
import { fetchShcnVideoStatus, type ShcnVideoStatusRow } from "@/services/shcn-video";

type Nhom = "dat" | "chua_dung" | "chua_het" | "chua_xem";
const NHOM: Record<Nhom, { ten: string; mau: string }> = {
  dat: { ten: "Đã nắm (đúng đủ 3 câu)", mau: "text-emerald-300" },
  chua_dung: { ten: "Xem hết, chưa đúng đủ", mau: "text-amber-300" },
  chua_het: { ten: "Mở video, chưa xem hết", mau: "text-orange-300" },
  chua_xem: { ten: "Chưa mở video", mau: "text-red-300" },
};
const nhomCua = (r: ShcnVideoStatusRow): Nhom =>
  r.passed_at ? "dat" : r.watched_end_at ? "chua_dung" : r.started_at ? "chua_het" : "chua_xem";

/** GVCN: tuần nào có video thì ai đã xem, ai đã trả lời đúng; chép nhanh danh sách chưa xem để nhắc trên Zalo. */
export default function HomeroomVideoReads({ courseId }: { courseId: number }) {
  const [rows, setRows] = useState<ShcnVideoStatusRow[] | null>(null);
  const [error, setError] = useState("");
  const [week, setWeek] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetchShcnVideoStatus(courseId)
      .then((r) => {
        setRows(r);
        setWeek(r[0]?.week_no ?? null);
      })
      .catch((cause) => {
        setRows([]);
        setError(cause instanceof Error ? cause.message : "Không tải được.");
      });
  }, [courseId]);

  const weeks = useMemo(() => [...new Set((rows ?? []).map((r) => r.week_no))], [rows]);
  const groups = useMemo(() => {
    const g: Record<Nhom, ShcnVideoStatusRow[]> = { dat: [], chua_dung: [], chua_het: [], chua_xem: [] };
    for (const r of rows ?? []) if (r.week_no === week) g[nhomCua(r)].push(r);
    return g;
  }, [rows, week]);

  if (rows === null) return <p className="text-sm text-slate-400">Đang tải…</p>;
  if (!weeks.length)
    return (
      <p className="rounded-2xl border border-dashed border-white/10 p-8 text-center text-sm text-slate-500">
        {error || "Chưa tuần nào có video thông báo. Dựng bằng skill video-thong-bao-shcn."}
      </p>
    );

  const chuaXong = [...groups.chua_xem, ...groups.chua_het, ...groups.chua_dung];
  const copy = async () => {
    const text = `Tuần ${week}: học sinh chưa xem/chưa trả lời đúng video thông báo SHCN (tab Sinh hoạt lớp trên ThachLab):\n` + chuaXong.map((r, i) => `${i + 1}. ${r.full_name}`).join("\n");
    await navigator.clipboard.writeText(text).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {weeks.map((w) => (
          <button
            key={w}
            type="button"
            onClick={() => setWeek(w)}
            className={`min-h-11 rounded-xl border px-4 py-2 text-sm font-bold ${w === week ? "border-blue-400/40 bg-blue-500/10 text-blue-200" : "border-white/10 text-slate-400"}`}
          >
            Tuần {w}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {(Object.keys(NHOM) as Nhom[]).map((k) => (
          <div key={k} className="rounded-xl border border-white/10 bg-[#0B1020] p-3">
            <div className={`text-2xl font-bold ${NHOM[k].mau}`}>{groups[k].length}</div>
            <div className="text-xs text-slate-400">{NHOM[k].ten}</div>
          </div>
        ))}
      </div>
      {chuaXong.length > 0 && (
        <button type="button" onClick={copy} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/10 px-4 py-2 text-sm font-bold text-slate-200">
          <Copy size={14} />
          {copied ? "Đã chép" : `Chép danh sách ${chuaXong.length} HS chưa xong để nhắc`}
        </button>
      )}
      {(["chua_xem", "chua_het", "chua_dung", "dat"] as Nhom[]).map(
        (k) =>
          groups[k].length > 0 && (
            <section key={k}>
              <h4 className={`text-sm font-bold ${NHOM[k].mau}`}>
                {NHOM[k].ten} · {groups[k].length}
              </h4>
              <ul className="mt-1 grid gap-x-4 text-sm text-slate-300 sm:grid-cols-2">
                {groups[k].map((r) => (
                  <li key={r.student_id}>
                    {r.full_name}
                    {r.attempts > 0 && !r.passed_at && <span className="text-slate-500"> · {r.last_correct}/{r.total} câu, {r.attempts} lượt</span>}
                  </li>
                ))}
              </ul>
            </section>
          ),
      )}
    </div>
  );
}
