"use client";

// Trang giảng viên "Ca thực hành" (/giang-vien) — gom 4 việc của một ca xưởng vào một màn điện thoại:
//   1. Điểm danh (SV tự nhập mã 6 số, GV chạm sửa)   2. Máy (SV tự báo máy, GV gán hộ)
//   3. Cuối ca (GV ghi tình trạng từng máy, báo hỏng kèm ảnh → cán bộ thấy ở /quan-tri/tinh-trang-may)
//   4. Chấm điểm theo rubric (dùng chung mọi môn thực hành, services/practicum.ts)
// Dữ liệu dùng lại bảng điểm danh/máy sẵn có (tab Điểm danh ở Bảng điều khiển vẫn chạy song song).
import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { CalendarCheck, CheckCheck, ClipboardCheck, Copy, Lock, Plus, RefreshCw, Unlock, Wrench } from "lucide-react";
import { useAuth } from "@/components/auth/AuthProvider";
import { getSupabase } from "@/services/supabase";
import { fetchAllCourseOfferings, fetchCourseEnrollments, type CourseOfferingWithSubject } from "@/services/course-enrollments";
import {
  closeAttendanceSession, createAttendanceSession, fetchAttendanceRecords, fetchAttendanceSessions,
  setAttendanceRecord, setAttendanceRecordMachine, setMachineSelectionOpen,
  type AttendanceRecord, type AttendanceSession, type AttendanceStatus,
} from "@/services/course-attendance";
import { fetchMachines, fetchSessionMachineCodes, setSessionMachines, type Machine } from "@/services/attendance-machine";
import { getSubject } from "@/services/subjects";
import { LazyErrorBoundary, LazyPanelFallback } from "@/components/ui/LazyErrorBoundary";

const ShiftEndCheck = dynamic(() => import("@/components/giang-vien/ShiftEndCheck"), { ssr: false });
const ShiftGrading = dynamic(() => import("@/components/giang-vien/ShiftGrading"), { ssr: false });

export type ShiftStudent = { id: string; name: string; className: string };
type Step = "attendance" | "machines" | "end" | "grade";

const STATUS_BUTTONS: { status: AttendanceStatus; label: string; on: string }[] = [
  { status: "present", label: "Có", on: "bg-ok text-white border-ok" },
  { status: "late", label: "Muộn", on: "bg-warn text-white border-warn" },
  { status: "excused", label: "Phép", on: "bg-primary text-white border-primary" },
  { status: "absent", label: "Vắng", on: "bg-danger text-white border-danger" },
];

const COURSE_KEY = "giang-vien:course";
const NO_RECORDS: AttendanceRecord[] = [];

function message(cause: unknown, fallback: string) {
  return cause instanceof Error ? cause.message : cause && typeof cause === "object" && "message" in cause ? String(cause.message) : fallback;
}

function nowLocalInput() {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
}

function sessionLabel(s: AttendanceSession) {
  const d = new Date(s.starts_at);
  return `${d.toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit" })} ${d.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" })} · ${s.title}`;
}

export default function PracticumShift() {
  const { profile, session: auth } = useAuth();
  const [courses, setCourses] = useState<CourseOfferingWithSubject[] | null>(null);
  const [courseId, setCourseId] = useState<number | null>(null);
  const [students, setStudents] = useState<ShiftStudent[]>([]);
  const [sessions, setSessions] = useState<AttendanceSession[]>([]);
  const [sessionId, setSessionId] = useState<number | null>(null);
  const [recordsState, setRecordsState] = useState<{ id: number | null; rows: AttendanceRecord[] }>({ id: null, rows: [] });
  const [step, setStep] = useState<Step>("attendance");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);

  // Lớp thực hành GV được phân (admin thấy hết).
  useEffect(() => {
    if (!profile) return;
    let cancelled = false;
    (async () => {
      const all = (await fetchAllCourseOfferings()).filter((c) => c.isPracticum);
      let mine = all;
      if (profile.role !== "admin" && auth?.user.id) {
        const { data } = await getSupabase().from("course_instructors").select("course_id").eq("instructor_id", auth.user.id);
        const ids = new Set((data ?? []).map((row) => row.course_id as number));
        mine = all.filter((c) => ids.has(c.id));
      }
      if (cancelled) return;
      setCourses(mine);
      let saved: number | null = null;
      try { saved = Number(localStorage.getItem(COURSE_KEY)) || null; } catch { /* trình duyệt chặn storage */ }
      setCourseId(mine.some((c) => c.id === saved) ? saved : mine[0]?.id ?? null);
    })().catch((cause) => { if (!cancelled) setError(message(cause, "Không tải được danh sách lớp.")); });
    return () => { cancelled = true; };
  }, [profile, auth?.user.id]);

  const course = courses?.find((c) => c.id === courseId) ?? null;
  const workshop = course ? getSubject(course.subjectCode).workshop : "";

  const loadSessions = useCallback(async (id: number, pick?: number) => {
    const rows = await fetchAttendanceSessions(id);
    setSessions(rows);
    setSessionId((current) => pick ?? (rows.some((s) => s.id === current) ? current : rows[0]?.id ?? null));
  }, []);

  useEffect(() => {
    if (!courseId) return;
    let cancelled = false;
    try { localStorage.setItem(COURSE_KEY, String(courseId)); } catch { /* bỏ qua */ }
    Promise.all([fetchCourseEnrollments(courseId), fetchAttendanceSessions(courseId)])
      .then(([rows, sessionRows]) => {
        if (cancelled) return;
        setSessions(sessionRows);
        setSessionId((current) => sessionRows.some((s) => s.id === current) ? current : sessionRows[0]?.id ?? null);
        setStudents(rows.filter((r) => r.status === "active").map((r) => ({ id: r.student_id, name: r.profiles?.full_name ?? "—", className: r.profiles?.class_name ?? "" }))
          .sort((a, b) => lastName(a.name).localeCompare(lastName(b.name), "vi")));
      })
      .catch((cause) => { if (!cancelled) setError(message(cause, "Không tải được lớp.")); });
    return () => { cancelled = true; };
  }, [courseId]);

  const records = recordsState.id === sessionId ? recordsState.rows : NO_RECORDS;
  const reloadRecords = useCallback(async () => {
    if (!sessionId) return;
    const rows = await fetchAttendanceRecords(sessionId);
    setRecordsState({ id: sessionId, rows });
  }, [sessionId]);
  useEffect(() => {
    if (!sessionId) return;
    let cancelled = false;
    fetchAttendanceRecords(sessionId)
      .then((rows) => { if (!cancelled) setRecordsState({ id: sessionId, rows }); })
      .catch((cause) => { if (!cancelled) setError(message(cause, "Không tải được điểm danh.")); });
    return () => { cancelled = true; };
  }, [sessionId]);

  const shift = sessions.find((s) => s.id === sessionId) ?? null;

  async function openShift() {
    if (!courseId || !course) return;
    setBusy(true); setError("");
    try {
      const title = `Thực hành ${getSubject(course.subjectCode).label}`;
      const created = await createAttendanceSession({ courseId, title, startsAt: nowLocalInput(), durationMinutes: 60, lateMinutes: 15 });
      await loadSessions(courseId, created.id);
      setStep("attendance");
    } catch (cause) { setError(message(cause, "Không mở được ca.")); } finally { setBusy(false); }
  }

  async function closeShift() {
    if (!shift || !courseId) return;
    if (!window.confirm("Đóng ca? SV sẽ không nhập mã điểm danh được nữa.")) return;
    setBusy(true);
    try { await closeAttendanceSession(shift.id); await loadSessions(courseId); } catch (cause) { setError(message(cause, "Không đóng được ca.")); } finally { setBusy(false); }
  }

  if (!profile) return null;
  if (profile.role !== "admin" && profile.role !== "instructor") return <p className="text-muted">Trang này dành cho giảng viên.</p>;
  if (courses === null) return <p className="text-muted">Đang tải lớp…</p>;
  if (courses.length === 0) return <div className="rounded-2xl border border-line bg-panel p-5 text-ink"><p className="font-bold">Chưa có lớp thực hành nào được phân cho giáo viên.</p><p className="mt-1 text-sm text-muted">Liên hệ quản trị để phân công lớp ở Bảng điều khiển → Danh sách lớp.</p></div>;

  const present = records.filter((r) => r.status === "present" || r.status === "late").length;
  const unmarked = students.filter((s) => !records.some((r) => r.student_id === s.id)).length;

  return <div className="space-y-4 pb-10">
    <header>
      <p className="text-xs font-bold uppercase tracking-[.14em] text-primary">Giảng viên</p>
      <h1 className="mt-1 font-display text-2xl font-bold text-ink">Ca thực hành</h1>
    </header>

    <div className="grid gap-2 sm:grid-cols-2">
      <label className="block text-sm font-semibold text-muted">Lớp
        <select value={courseId ?? ""} onChange={(e) => { setCourseId(Number(e.target.value)); setSessionId(null); setStep("attendance"); }} className="mt-1 min-h-12 w-full rounded-xl border border-line-strong bg-panel px-3 text-base text-ink">
          {courses.map((c) => <option key={c.id} value={c.id}>{c.name} · {c.subjectLabel}</option>)}
        </select>
      </label>
      <label className="block text-sm font-semibold text-muted">Ca
        <div className="mt-1 flex gap-2">
          <select value={sessionId ?? ""} onChange={(e) => setSessionId(Number(e.target.value) || null)} className="min-h-12 min-w-0 flex-1 rounded-xl border border-line-strong bg-panel px-3 text-base text-ink">
            {!sessions.length && <option value="">Chưa có ca nào</option>}
            {sessions.map((s) => <option key={s.id} value={s.id}>{sessionLabel(s)}</option>)}
          </select>
          <button type="button" disabled={busy} onClick={openShift} className="inline-flex min-h-12 shrink-0 items-center gap-1.5 rounded-xl bg-primary px-4 text-sm font-bold text-white disabled:opacity-50"><Plus size={18} />Mở ca</button>
        </div>
      </label>
    </div>

    {error && <p role="alert" className="rounded-xl border border-danger/30 bg-danger/5 p-3 text-sm text-danger">{error}</p>}

    {shift && <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-panel p-4">
      <div>
        <p className="text-xs font-semibold text-muted">Mã điểm danh cho SV {shift.status === "open" ? "" : "(đã đóng)"}</p>
        <p className="font-mono text-4xl font-bold tracking-[.2em] text-ink tabular-nums">{shift.code}</p>
      </div>
      <div className="flex gap-2">
        <button type="button" onClick={() => { void navigator.clipboard?.writeText(shift.code); setCopied(true); setTimeout(() => setCopied(false), 1500); }} className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-line-strong px-3 text-sm font-bold text-ink"><Copy size={16} />{copied ? "Đã chép" : "Chép"}</button>
        {shift.status === "open" && <button type="button" disabled={busy} onClick={closeShift} className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-line-strong px-3 text-sm font-bold text-ink"><Lock size={16} />Đóng ca</button>}
      </div>
    </section>}

    {!shift ? <div className="rounded-2xl border border-dashed border-line-strong p-6 text-center text-muted">Bấm <strong className="text-ink">Mở ca</strong> lúc vào xưởng: hệ thống sinh mã 6 số để SV điểm danh.</div> : <>
      <nav className="sticky top-16 z-30 grid grid-cols-4 gap-1 rounded-2xl border border-line bg-panel p-1 shadow-sm sm:top-20" aria-label="Các bước trong ca">
        {([
          { id: "attendance", label: "Điểm danh", icon: CalendarCheck, badge: `${present}/${students.length}` },
          { id: "machines", label: "Máy", icon: Wrench, badge: "" },
          { id: "end", label: "Cuối ca", icon: ClipboardCheck, badge: "" },
          { id: "grade", label: "Chấm", icon: CheckCheck, badge: "" },
        ] as const).map((item) => {
          const Icon = item.icon;
          return <button key={item.id} type="button" onClick={() => setStep(item.id)} aria-current={step === item.id ? "step" : undefined} className={`flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-xl text-xs font-bold ${step === item.id ? "bg-primary-soft text-primary" : "text-muted"}`}>
            <Icon size={18} />{item.label}{item.badge && <span className="text-[11px] font-semibold tabular-nums">{item.badge}</span>}
          </button>;
        })}
      </nav>

      {step === "attendance" && <AttendanceStep session={shift} students={students} records={records} unmarked={unmarked} onChanged={reloadRecords} onError={setError} />}
      {step === "machines" && <MachinesStep session={shift} workshop={workshop} students={students} records={records} onChanged={async () => { await reloadRecords(); if (courseId) await loadSessions(courseId); }} onError={setError} />}
      <LazyErrorBoundary fallback={<LazyPanelFallback />}>
        {step === "end" && <ShiftEndCheck courseId={shift.course_id} session={shift} students={students} records={records} onError={setError} />}
        {step === "grade" && <ShiftGrading courseId={shift.course_id} session={shift} students={students} records={records} onError={setError} />}
      </LazyErrorBoundary>
    </>}

    <p className="pt-2 text-center text-sm text-muted">
      Cán bộ thiết bị: <Link href="/quan-tri/tinh-trang-may" className="font-bold text-primary underline">xem tình trạng & lịch sử máy</Link> · <Link href="/dashboard" className="font-bold text-primary underline">Bảng điều khiển đầy đủ</Link>
    </p>
  </div>;
}

/** Tên gọi (từ cuối) để sắp danh sách như sổ điểm danh. */
function lastName(full: string) {
  const parts = full.trim().split(/\s+/);
  return `${parts[parts.length - 1] ?? ""} ${full}`;
}

function AttendanceStep({ session, students, records, unmarked, onChanged, onError }: {
  session: AttendanceSession; students: ShiftStudent[]; records: AttendanceRecord[]; unmarked: number;
  onChanged: () => Promise<void>; onError: (m: string) => void;
}) {
  const [pending, setPending] = useState<string | null>(null);
  async function mark(studentId: string, status: AttendanceStatus) {
    setPending(studentId);
    try { await setAttendanceRecord(session.id, studentId, status); await onChanged(); } catch (cause) { onError(message(cause, "Không lưu được điểm danh.")); } finally { setPending(null); }
  }
  async function markRest() {
    setPending("*");
    try {
      await Promise.all(students.filter((s) => !records.some((r) => r.student_id === s.id)).map((s) => setAttendanceRecord(session.id, s.id, "present")));
      await onChanged();
    } catch (cause) { onError(message(cause, "Không lưu được điểm danh.")); } finally { setPending(null); }
  }
  return <section className="space-y-2">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <p className="text-sm text-muted">SV nhập mã sẽ tự hiện <strong className="text-ok">Có</strong>/<strong className="text-warn">Muộn</strong>. Chạm để sửa.</p>
      <div className="flex gap-2">
        <button type="button" onClick={() => void onChanged()} className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-line-strong px-3 text-sm font-bold text-ink"><RefreshCw size={16} />Tải lại</button>
        {unmarked > 0 && <button type="button" disabled={pending !== null} onClick={markRest} className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-primary px-3 text-sm font-bold text-white disabled:opacity-50"><CheckCheck size={16} />{unmarked} SV còn lại: Có mặt</button>}
      </div>
    </div>
    <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-panel">
      {students.map((s, index) => {
        const record = records.find((r) => r.student_id === s.id);
        return <li key={s.id} className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5">
          <div className="min-w-0 basis-full sm:basis-0 sm:flex-1">
            <p className="truncate font-semibold text-ink"><span className="mr-1.5 text-sm text-muted tabular-nums">{index + 1}.</span>{s.name}</p>
            {record?.checked_in_at && <p className="text-xs text-muted">Nhập mã lúc {new Date(record.checked_in_at).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" })}{record.machine_code ? ` · máy ${record.machine_code}` : ""}</p>}
          </div>
          <div className="grid w-full grid-cols-4 gap-1 sm:w-auto">
            {STATUS_BUTTONS.map((b) => <button key={b.status} type="button" disabled={pending !== null} onClick={() => mark(s.id, b.status)} aria-pressed={record?.status === b.status} className={`min-h-11 min-w-12 rounded-lg border px-1.5 text-sm font-bold disabled:opacity-60 ${record?.status === b.status ? b.on : "border-line-strong text-muted"}`}>{b.label}</button>)}
          </div>
        </li>;
      })}
    </ul>
  </section>;
}

function MachinesStep({ session, workshop, students, records, onChanged, onError }: {
  session: AttendanceSession; workshop: string; students: ShiftStudent[]; records: AttendanceRecord[];
  onChanged: () => Promise<void>; onError: (m: string) => void;
}) {
  const [machines, setMachines] = useState<Machine[]>([]);
  const [chosen, setChosen] = useState<string[] | null>(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    let cancelled = false;
    Promise.all([fetchMachines(workshop || undefined), fetchSessionMachineCodes(session.id)])
      .then(([list, codes]) => { if (!cancelled) { setMachines(list); setChosen(codes); } })
      .catch((cause) => { if (!cancelled) onError(message(cause, "Không tải được danh sách máy.")); });
    return () => { cancelled = true; };
  }, [session.id, workshop, onError]);

  const nameOf = useMemo(() => new Map(students.map((s) => [s.id, s.name])), [students]);
  const presentNoMachine = records.filter((r) => (r.status === "present" || r.status === "late") && !r.machine_code);

  async function toggle(code: string) {
    if (!chosen) return;
    const next = chosen.includes(code) ? chosen.filter((c) => c !== code) : [...chosen, code].sort();
    setBusy(true);
    try { await setSessionMachines(session.id, workshop, next); setChosen(next); } catch (cause) { onError(message(cause, "Không lưu được máy của ca.")); } finally { setBusy(false); }
  }
  async function toggleOpen() {
    setBusy(true);
    try { await setMachineSelectionOpen(session.id, !session.machine_selection_open); await onChanged(); } catch (cause) { onError(message(cause, "Không đổi được.")); } finally { setBusy(false); }
  }
  async function assign(studentId: string, code: string) {
    setBusy(true);
    try { await setAttendanceRecordMachine(session.id, studentId, code || null); await onChanged(); } catch (cause) { onError(message(cause, "Không gán được máy.")); } finally { setBusy(false); }
  }

  if (!chosen) return <p className="text-muted">Đang tải máy…</p>;
  const used = machines.filter((m) => chosen.includes(m.code));
  return <section className="space-y-4">
    <div className="rounded-2xl border border-line bg-panel p-4">
      <p className="font-bold text-ink">1. Máy dùng trong ca {workshop && <span className="font-normal text-muted">· xưởng {workshop}</span>}</p>
      <p className="text-sm text-muted">Chạm để chọn. Máy đang hỏng bị khoá.</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {machines.map((m) => {
          const on = chosen.includes(m.code);
          const broken = m.status === "broken";
          return <button key={m.code} type="button" disabled={busy || (broken && !on)} onClick={() => toggle(m.code)} title={m.label} aria-pressed={on} className={`min-h-11 rounded-xl border px-3 text-sm font-bold disabled:opacity-50 ${on ? "border-primary bg-primary text-white" : broken ? "border-danger/40 text-danger line-through" : "border-line-strong text-ink"}`}>{m.code}</button>;
        })}
        {!machines.length && <p className="text-sm text-muted">Chưa có máy nào trong danh mục xưởng này.</p>}
      </div>
    </div>

    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-panel p-4">
      <div><p className="font-bold text-ink">2. SV tự báo máy đang làm</p><p className="text-sm text-muted">{session.machine_selection_open ? "Đang mở — SV chọn máy trong tài khoản của mình." : "Đang khoá."}</p></div>
      <button type="button" disabled={busy || !used.length} onClick={toggleOpen} className={`inline-flex min-h-11 items-center gap-1.5 rounded-xl px-4 text-sm font-bold disabled:opacity-50 ${session.machine_selection_open ? "border border-line-strong text-ink" : "bg-primary text-white"}`}>{session.machine_selection_open ? <><Lock size={16} />Khoá</> : <><Unlock size={16} />Mở cho SV báo</>}</button>
    </div>

    <div className="space-y-2">
      <p className="font-bold text-ink">3. Ai đứng máy nào</p>
      <ul className="grid gap-2 sm:grid-cols-2">
        {used.map((m) => {
          const members = records.filter((r) => r.machine_code === m.code);
          return <li key={m.code} className="rounded-xl border border-line bg-panel p-3">
            <p className="font-bold text-ink">{m.code} <span className="text-xs font-normal text-muted">{m.label}</span></p>
            <p className="mt-1 text-sm text-ink">{members.length ? members.map((r) => nameOf.get(r.student_id) ?? r.profiles?.full_name ?? "—").join(", ") : <span className="text-muted">Chưa có SV</span>}</p>
          </li>;
        })}
      </ul>
      {presentNoMachine.length > 0 && <div className="rounded-xl border border-warn/40 bg-warn/5 p-3">
        <p className="text-sm font-bold text-warn">{presentNoMachine.length} SV có mặt chưa báo máy — gán hộ:</p>
        <ul className="mt-2 space-y-1.5">
          {presentNoMachine.map((r) => <li key={r.student_id} className="flex items-center justify-between gap-2">
            <span className="min-w-0 truncate text-sm text-ink">{nameOf.get(r.student_id) ?? r.profiles?.full_name}</span>
            <select disabled={busy || !used.length} defaultValue="" onChange={(e) => assign(r.student_id, e.target.value)} className="min-h-11 rounded-lg border border-line-strong bg-panel px-2 text-sm text-ink">
              <option value="">Chọn máy…</option>
              {used.map((m) => <option key={m.code} value={m.code}>{m.code}</option>)}
            </select>
          </li>)}
        </ul>
      </div>}
    </div>
  </section>;
}
