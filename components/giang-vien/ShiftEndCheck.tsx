"use client";

// Bước "Cuối ca": giảng viên đi một vòng, mỗi máy chạm Bình thường / Cần bảo trì / Hỏng + ghi chú.
// Ghi vào attendance_machine_scores.equipment_status (+ note) — cán bộ xem lại ở /quan-tri/tinh-trang-may
// (tab "Cuối ca" của từng máy). Chọn "Hỏng" thì báo hỏng kèm ảnh (equipment_breakdown_reports) để
// máy hiện trong danh sách "máy đang hư" và SV ca sau không chọn được máy đó.
import { useEffect, useState } from "react";
import { Camera, Check, Loader2 } from "lucide-react";
import {
  EQUIPMENT_STATUS_LABELS, fetchAttendanceMachineScores, fetchSessionMachineCodes, updateAttendanceMachineScore,
  type AttendanceMachineScore, type EquipmentStatus,
} from "@/services/attendance-machine";
import { fetchEquipmentBreakdownReports, reportEquipmentBreakdown, type EquipmentBreakdownReport } from "@/services/equipment-breakdown";
import type { AttendanceRecord, AttendanceSession } from "@/services/course-attendance";
import type { ShiftStudent } from "@/components/giang-vien/PracticumShift";
import { useAuth } from "@/components/auth/AuthProvider";

const STATUS_ORDER: EquipmentStatus[] = ["normal", "maintenance", "broken"];
const STATUS_ON: Record<EquipmentStatus, string> = {
  normal: "bg-ok text-white border-ok",
  maintenance: "bg-warn text-white border-warn",
  broken: "bg-danger text-white border-danger",
};

function message(cause: unknown, fallback: string) {
  return cause instanceof Error ? cause.message : cause && typeof cause === "object" && "message" in cause ? String(cause.message) : fallback;
}

export default function ShiftEndCheck({ courseId, session, students, records, onError }: {
  courseId: number; session: AttendanceSession; students: ShiftStudent[]; records: AttendanceRecord[]; onError: (m: string) => void;
}) {
  const [codes, setCodes] = useState<string[] | null>(null);
  const [scores, setScores] = useState<AttendanceMachineScore[]>([]);
  const [breakdowns, setBreakdowns] = useState<EquipmentBreakdownReport[]>([]);
  const [nonce, setNonce] = useState(0);
  // RPC report_equipment_breakdown hiện chỉ nhận role admin; giảng viên thường ghi "Hỏng" + ghi chú (cán bộ vẫn thấy ở tab Cuối ca).
  const canReport = useAuth().profile?.role === "admin";

  useEffect(() => {
    let cancelled = false;
    Promise.all([fetchSessionMachineCodes(session.id), fetchAttendanceMachineScores(session.id), fetchEquipmentBreakdownReports(courseId)])
      .then(([sessionCodes, rows, reports]) => {
        if (cancelled) return;
        const usedCodes = records.map((r) => r.machine_code).filter((c): c is string => Boolean(c));
        setCodes([...new Set([...sessionCodes, ...usedCodes])].sort());
        setScores(rows);
        setBreakdowns(reports);
      })
      .catch((cause) => { if (!cancelled) onError(message(cause, "Không tải được tình trạng máy.")); });
    return () => { cancelled = true; };
  }, [session.id, courseId, records, nonce, onError]);

  if (!codes) return <p className="text-muted">Đang tải máy…</p>;
  if (!codes.length) return <p className="rounded-2xl border border-dashed border-line-strong p-5 text-center text-muted">Ca này chưa chọn máy nào — chọn ở bước <strong className="text-ink">Máy</strong> trước.</p>;
  const checked = codes.filter((c) => scores.some((s) => s.machine_code === c)).length;
  const nameOf = new Map(students.map((s) => [s.id, s.name]));

  return <section className="space-y-3">
    <p className="text-sm text-muted">Đã kiểm <strong className="text-ink tabular-nums">{checked}/{codes.length}</strong> máy. Chạm tình trạng từng máy trước khi SV rời xưởng.</p>
    <ul className="space-y-3">
      {codes.map((code) => <MachineRow key={code} code={code} courseId={courseId} session={session}
        score={scores.find((s) => s.machine_code === code)}
        members={records.filter((r) => r.machine_code === code).map((r) => nameOf.get(r.student_id) ?? r.profiles?.full_name ?? "—")}
        openReport={breakdowns.find((b) => b.machine_code === code && (b.status === "open" || b.status === "in_progress"))}
        onSaved={(row) => setScores((current) => [...current.filter((s) => s.machine_code !== code), row])}
        canReport={canReport} onReported={() => setNonce((n) => n + 1)} onError={onError} />)}
    </ul>
  </section>;
}

function MachineRow({ code, courseId, session, score, members, openReport, canReport, onSaved, onReported, onError }: {
  code: string; courseId: number; session: AttendanceSession; score?: AttendanceMachineScore; members: string[];
  openReport?: EquipmentBreakdownReport; canReport: boolean; onSaved: (row: AttendanceMachineScore) => void; onReported: () => void; onError: (m: string) => void;
}) {
  const status = score ? (score.equipment_status ?? "normal") : null;
  const [note, setNote] = useState(score?.note ?? "");
  const [saving, setSaving] = useState(false);

  async function save(next: EquipmentStatus, nextNote = note) {
    setSaving(true);
    try {
      await updateAttendanceMachineScore(session.id, code, { equipment_status: next, note: nextNote.trim() });
      onSaved({
        session_id: session.id, machine_code: code, sang_loc: score?.sang_loc ?? false, sap_xep: score?.sap_xep ?? false,
        sach_se: score?.sach_se ?? false, san_soc: score?.san_soc ?? false, san_sang: score?.san_sang ?? false,
        note: nextNote.trim(), updated_at: new Date().toISOString(), equipment_status: next,
      });
    } catch (cause) { onError(message(cause, "Không lưu được tình trạng máy.")); } finally { setSaving(false); }
  }

  return <li className="rounded-2xl border border-line bg-panel p-3">
    <div className="flex items-start justify-between gap-2">
      <div className="min-w-0">
        <p className="font-bold text-ink">Máy {code}{status && <Check size={16} className="ml-1 inline text-ok" aria-label="đã kiểm" />}</p>
        <p className="truncate text-sm text-muted">{members.length ? members.join(", ") : "Không có SV báo máy này"}</p>
      </div>
      {saving && <Loader2 size={18} className="mt-1 shrink-0 animate-spin text-muted" />}
    </div>
    <div className="mt-2 grid grid-cols-3 gap-1.5">
      {STATUS_ORDER.map((s) => <button key={s} type="button" disabled={saving} onClick={() => save(s)} aria-pressed={status === s} className={`min-h-12 rounded-xl border text-sm font-bold disabled:opacity-60 ${status === s ? STATUS_ON[s] : "border-line-strong text-ink"}`}>{EQUIPMENT_STATUS_LABELS[s]}</button>)}
    </div>
    <input value={note} onChange={(e) => setNote(e.target.value)} onBlur={() => { if (status && note.trim() !== (score?.note ?? "")) void save(status); }} placeholder="Ghi chú (VD: dầu bôi trơn thấp, kẹt mâm cặp…)" className="mt-2 min-h-11 w-full rounded-xl border border-line-strong bg-panel px-3 text-sm text-ink" />
    {status === "broken" && (openReport
      ? <p className="mt-2 rounded-xl bg-danger/5 p-2.5 text-sm text-danger">Đã báo hỏng {new Date(openReport.broken_at).toLocaleDateString("vi-VN")} · {openReport.status === "in_progress" ? "đang sửa" : "chờ cán bộ xử lý"}: {openReport.description}</p>
      : !canReport ? <p className="mt-2 text-sm text-danger">Đã ghi “Hỏng” vào lịch sử máy. Nhờ quản trị xưởng lập phiếu báo hỏng kèm ảnh để khoá máy.</p>
      : <BreakdownForm code={code} courseId={courseId} sessionId={session.id} defaultText={note} onReported={onReported} onError={onError} />)}
  </li>;
}

function BreakdownForm({ code, courseId, sessionId, defaultText, onReported, onError }: {
  code: string; courseId: number; sessionId: number; defaultText: string; onReported: () => void; onError: (m: string) => void;
}) {
  const [text, setText] = useState(defaultText);
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  async function submit() {
    if (!file || !text.trim()) return;
    setBusy(true);
    try {
      await reportEquipmentBreakdown({ courseId, sessionId, machineCode: code, description: text, brokenAt: new Date().toISOString(), file });
      onReported();
    } catch (cause) { onError(message(cause, "Không gửi được báo hỏng.")); } finally { setBusy(false); }
  }
  return <div className="mt-2 space-y-2 rounded-xl border border-danger/30 bg-danger/5 p-3">
    <p className="text-sm font-bold text-danger">Báo hỏng cho cán bộ thiết bị</p>
    <textarea value={text} onChange={(e) => setText(e.target.value)} rows={2} placeholder="Hỏng ở đâu, hiện tượng gì?" className="w-full rounded-xl border border-line-strong bg-panel p-2.5 text-sm text-ink" />
    <div className="flex flex-wrap gap-2">
      <label className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-xl border border-line-strong px-3 text-sm font-bold text-ink">
        <Camera size={16} />{file ? "Đã chụp ảnh" : "Chụp ảnh"}
        <input type="file" accept="image/*" capture="environment" className="hidden" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
      </label>
      <button type="button" disabled={busy || !file || !text.trim()} onClick={submit} className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-danger px-4 text-sm font-bold text-white disabled:opacity-50">{busy && <Loader2 size={16} className="animate-spin" />}Gửi báo hỏng</button>
    </div>
  </div>;
}
