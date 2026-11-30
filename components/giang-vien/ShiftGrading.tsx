"use client";

// Bước "Chấm": chọn bài chấm (rubric của lớp) → danh sách SV → chạm một SV → mỗi tiêu chí 1 hàng nút E/G/P/F
// → lỗi loại trực tiếp (chạm nếu VI PHẠM) → nhận xét → Lưu nháp / Gửi cho SV.
// Rubric do GV tự tạo, mẫu mặc định 6 tiêu chí tổng 10 điểm (services/practicum.ts DEFAULT_CRITERIA).
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Loader2, Pencil, Plus, Send, Trash2 } from "lucide-react";
import { getSupabase } from "@/services/supabase";
import {
  DEFAULT_CRITERIA, DEFAULT_ZERO_TOLERANCE, RUBRIC_LEVEL_LABEL, RUBRIC_LEVELS, classify, computeTotal, deletePracticumRubric,
  fetchPracticumRubrics, fetchPracticumScores, rubricMax, savePracticumRubric, savePracticumScore, slugCriterion,
  type PracticumCriterion, type PracticumRubric, type PracticumScore, type RubricLevel,
} from "@/services/practicum";
import type { AttendanceRecord, AttendanceSession } from "@/services/course-attendance";
import type { ShiftStudent } from "@/components/giang-vien/PracticumShift";

const LEVEL_ON: Record<RubricLevel, string> = {
  E: "bg-ok text-white border-ok",
  G: "bg-primary text-white border-primary",
  P: "bg-warn text-white border-warn",
  F: "bg-danger text-white border-danger",
};

function message(cause: unknown, fallback: string) {
  return cause instanceof Error ? cause.message : cause && typeof cause === "object" && "message" in cause ? String(cause.message) : fallback;
}
function fmt(n: number) { return n.toLocaleString("vi-VN", { maximumFractionDigits: 2 }); }

export default function ShiftGrading({ courseId, session, students, records, onError }: {
  courseId: number; session: AttendanceSession; students: ShiftStudent[]; records: AttendanceRecord[]; onError: (m: string) => void;
}) {
  const [rubrics, setRubrics] = useState<PracticumRubric[] | null>(null);
  const [rubricId, setRubricId] = useState<number | null>(null);
  const [editing, setEditing] = useState<PracticumRubric | "new" | null>(null);
  const [scores, setScores] = useState<PracticumScore[]>([]);
  const [studentId, setStudentId] = useState<string | null>(null);
  const [onlyPresent, setOnlyPresent] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetchPracticumRubrics(courseId)
      .then((rows) => { if (!cancelled) { setRubrics(rows); setRubricId((cur) => rows.some((r) => r.id === cur) ? cur : rows[rows.length - 1]?.id ?? null); } })
      .catch((cause) => { if (!cancelled) onError(message(cause, "Không tải được bài chấm.")); });
    return () => { cancelled = true; };
  }, [courseId, onError]);

  const rubric = rubrics?.find((r) => r.id === rubricId) ?? null;
  useEffect(() => {
    if (!rubricId) return;
    let cancelled = false;
    fetchPracticumScores(rubricId).then((rows) => { if (!cancelled) setScores(rows); }).catch((cause) => { if (!cancelled) onError(message(cause, "Không tải được điểm.")); });
    return () => { cancelled = true; };
  }, [rubricId, onError]);

  const presentIds = useMemo(() => new Set(records.filter((r) => r.status === "present" || r.status === "late").map((r) => r.student_id)), [records]);

  if (rubrics === null) return <p className="text-muted">Đang tải bài chấm…</p>;

  if (editing) return <RubricEditor courseId={courseId} rubric={editing === "new" ? null : editing} nextOrder={rubrics.length}
    onCancel={() => setEditing(null)}
    onSaved={(saved) => { setRubrics((cur) => [...(cur ?? []).filter((r) => r.id !== saved.id), saved].sort((a, b) => a.sort_order - b.sort_order || a.id - b.id)); setRubricId(saved.id); setEditing(null); }}
    onDeleted={(id) => { setRubrics((cur) => (cur ?? []).filter((r) => r.id !== id)); setRubricId(null); setEditing(null); }}
    onError={onError} />;

  if (!rubric) return <div className="rounded-2xl border border-dashed border-line-strong p-6 text-center">
    <p className="text-muted">Lớp này chưa có bài chấm. Tạo một bài (VD “Bài 1 – Tiện trụ bậc”), sửa tiêu chí từ mẫu 10 điểm có sẵn.</p>
    <button type="button" onClick={() => setEditing("new")} className="mt-3 inline-flex min-h-12 items-center gap-1.5 rounded-xl bg-primary px-5 text-sm font-bold text-white"><Plus size={18} />Tạo bài chấm</button>
  </div>;

  const visible = onlyPresent && presentIds.size ? students.filter((s) => presentIds.has(s.id)) : students;
  const student = students.find((s) => s.id === studentId);
  if (student) return <GradeSheet key={student.id} rubric={rubric} student={student} sessionId={session.id}
    score={scores.find((s) => s.student_id === student.id)}
    onBack={() => setStudentId(null)}
    onSaved={(row, next) => { setScores((cur) => [...cur.filter((s) => s.student_id !== row.student_id), row]); setStudentId(next ? nextStudent(student.id) : null); }}
    onError={onError} />;

  function nextStudent(current: string) {
    const list = visible.filter((s) => !scores.some((sc) => sc.student_id === s.id && sc.total !== null) || s.id === current);
    const i = list.findIndex((s) => s.id === current);
    return list[i + 1]?.id ?? null;
  }

  const graded = scores.filter((s) => s.total !== null).length;
  const published = scores.filter((s) => s.published).length;

  return <section className="space-y-3">
    <div className="flex gap-2">
      <select value={rubric.id} onChange={(e) => setRubricId(Number(e.target.value))} className="min-h-12 min-w-0 flex-1 rounded-xl border border-line-strong bg-panel px-3 text-base text-ink">
        {rubrics.map((r) => <option key={r.id} value={r.id}>{r.title}</option>)}
      </select>
      <button type="button" onClick={() => setEditing(rubric)} aria-label="Sửa bài chấm" className="inline-flex min-h-12 min-w-12 items-center justify-center rounded-xl border border-line-strong text-ink"><Pencil size={18} /></button>
      <button type="button" onClick={() => setEditing("new")} aria-label="Tạo bài chấm mới" className="inline-flex min-h-12 min-w-12 items-center justify-center rounded-xl border border-line-strong text-ink"><Plus size={18} /></button>
    </div>
    <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted">
      <span>Đã chấm <strong className="text-ink tabular-nums">{graded}</strong> · đã gửi SV <strong className="text-ink tabular-nums">{published}</strong> / {students.length}</span>
      {presentIds.size > 0 && <label className="inline-flex min-h-11 items-center gap-2"><input type="checkbox" checked={onlyPresent} onChange={(e) => setOnlyPresent(e.target.checked)} className="size-5" />Chỉ SV có mặt ca này</label>}
    </div>
    <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-panel">
      {visible.map((s) => {
        const sc = scores.find((x) => x.student_id === s.id);
        return <li key={s.id}>
          <button type="button" onClick={() => setStudentId(s.id)} className="flex min-h-14 w-full items-center justify-between gap-3 px-3 py-2 text-left hover:bg-surface-2">
            <span className="min-w-0 truncate font-semibold text-ink">{s.name}</span>
            {sc?.total != null
              ? <span className="shrink-0 text-right"><strong className="text-lg text-ink tabular-nums">{fmt(sc.total)}</strong><span className={`block text-xs font-semibold ${sc.published ? "text-ok" : "text-warn"}`}>{sc.published ? "Đã gửi" : "Nháp"}</span></span>
              : <span className="shrink-0 text-sm text-muted">Chưa chấm</span>}
          </button>
        </li>;
      })}
    </ul>
  </section>;
}

function GradeSheet({ rubric, student, sessionId, score, onBack, onSaved, onError }: {
  rubric: PracticumRubric; student: ShiftStudent; sessionId: number; score?: PracticumScore;
  onBack: () => void; onSaved: (row: PracticumScore, next: boolean) => void; onError: (m: string) => void;
}) {
  const [levels, setLevels] = useState<Record<string, RubricLevel>>(score?.levels ?? {});
  const [violations, setViolations] = useState<number[]>(score?.violations ?? []);
  const [comment, setComment] = useState(score?.comment ?? "");
  const [busy, setBusy] = useState(false);
  const total = computeTotal(rubric, levels, violations);
  const max = rubricMax(rubric);

  async function save(publish: boolean, next: boolean) {
    setBusy(true);
    try {
      const row = await savePracticumScore(rubric, { studentId: student.id, sessionId, levels, violations, comment, published: publish });
      if (publish && row.published) {
        // Thông báo trong web cho SV; điểm đã ghi rồi nên lỗi thông báo không chặn.
        await getSupabase().rpc("notify_user_staff", {
          p_user: student.id, p_kind: "diem-thuc-hanh",
          p_title: `Điểm thực hành: ${rubric.title}`,
          p_body: `${fmt(row.total ?? 0)}/10 — ${row.grade}${row.comment ? `. Nhận xét: ${row.comment}` : ""}`,
          p_href: "/tai-khoan",
        });
      }
      onSaved(row, next);
    } catch (cause) { onError(message(cause, "Không lưu được điểm.")); } finally { setBusy(false); }
  }

  return <section className="space-y-3">
    <button type="button" onClick={onBack} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-primary"><ArrowLeft size={18} />Danh sách SV</button>
    <div className="sticky top-16 z-20 flex items-center justify-between gap-3 rounded-2xl border border-line bg-panel p-3 shadow-sm sm:top-20">
      <div className="min-w-0"><p className="truncate font-bold text-ink">{student.name}</p><p className="truncate text-xs text-muted">{rubric.title}</p></div>
      <div className="shrink-0 text-right">
        <p className="text-2xl font-bold text-ink tabular-nums">{total === null ? "—" : fmt(total)}<span className="text-sm font-semibold text-muted">/10</span></p>
        <p className="text-xs font-semibold text-muted">{total === null ? `Còn ${rubric.criteria.filter((c) => !levels[c.id]).length} tiêu chí` : classify(total)}</p>
      </div>
    </div>

    <p className="text-xs text-muted">{RUBRIC_LEVELS.map((l) => `${l} = ${RUBRIC_LEVEL_LABEL[l]}`).join(" · ")} (E 100% · G 75% · P 50% · F 0% điểm tiêu chí)</p>
    <ol className="space-y-2">
      {rubric.criteria.map((c, i) => <li key={c.id} className="rounded-2xl border border-line bg-panel p-3">
        <p className="text-sm font-semibold text-ink">{i + 1}. {c.label} <span className="font-normal text-muted">({fmt(c.max)}đ)</span></p>
        <div className="mt-2 grid grid-cols-4 gap-1.5">
          {RUBRIC_LEVELS.map((l) => <button key={l} type="button" onClick={() => setLevels((cur) => ({ ...cur, [c.id]: l }))} aria-pressed={levels[c.id] === l} aria-label={`${l} – ${RUBRIC_LEVEL_LABEL[l]}`} className={`min-h-12 rounded-xl border text-base font-bold ${levels[c.id] === l ? LEVEL_ON[l] : "border-line-strong text-ink"}`}>{l}</button>)}
        </div>
      </li>)}
    </ol>
    {max !== 10 && <p className="text-xs text-muted">Tổng điểm tiêu chí là {fmt(max)} → quy về thang 10.</p>}

    {rubric.zero_tolerance.length > 0 && <div className="rounded-2xl border border-danger/30 bg-panel p-3">
      <p className="text-sm font-bold text-danger">Lỗi loại trực tiếp — chạm nếu SV VI PHẠM (điểm = 0)</p>
      <ul className="mt-2 space-y-1.5">
        {rubric.zero_tolerance.map((z, i) => {
          const on = violations.includes(i);
          return <li key={i}><button type="button" onClick={() => setViolations((cur) => on ? cur.filter((x) => x !== i) : [...cur, i])} aria-pressed={on} className={`min-h-11 w-full rounded-xl border px-3 py-2 text-left text-sm ${on ? "border-danger bg-danger text-white font-bold" : "border-line-strong text-ink"}`}>{on ? "✕ Vi phạm: " : ""}{z}</button></li>;
        })}
      </ul>
    </div>}

    <textarea value={comment} onChange={(e) => setComment(e.target.value)} rows={3} maxLength={2000} placeholder="Nhận xét cho SV (không bắt buộc)" className="w-full rounded-xl border border-line-strong bg-panel p-3 text-base text-ink" />

    <div className="grid grid-cols-2 gap-2">
      <button type="button" disabled={busy} onClick={() => save(false, false)} className="min-h-12 rounded-xl border border-line-strong text-sm font-bold text-ink disabled:opacity-50">Lưu nháp</button>
      <button type="button" disabled={busy || total === null} onClick={() => save(true, true)} className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-xl bg-primary text-sm font-bold text-white disabled:opacity-50">{busy ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}Gửi SV · tiếp</button>
    </div>
    {score?.published && <p className="text-center text-xs text-ok">SV đã nhận điểm này lúc {score.graded_at ? new Date(score.graded_at).toLocaleString("vi-VN") : ""}. Gửi lại sẽ cập nhật.</p>}
  </section>;
}

function RubricEditor({ courseId, rubric, nextOrder, onCancel, onSaved, onDeleted, onError }: {
  courseId: number; rubric: PracticumRubric | null; nextOrder: number;
  onCancel: () => void; onSaved: (r: PracticumRubric) => void; onDeleted: (id: number) => void; onError: (m: string) => void;
}) {
  const [title, setTitle] = useState(rubric?.title ?? `Bài ${nextOrder + 1} – `);
  const [criteria, setCriteria] = useState<PracticumCriterion[]>(rubric?.criteria ?? DEFAULT_CRITERIA);
  const [zero, setZero] = useState((rubric?.zero_tolerance ?? DEFAULT_ZERO_TOLERANCE).join("\n"));
  const [busy, setBusy] = useState(false);
  const total = criteria.reduce((s, c) => s + (Number(c.max) || 0), 0);
  const valid = title.trim().length > 0 && criteria.length > 0 && criteria.every((c) => c.label.trim() && Number(c.max) > 0);

  function update(i: number, patch: Partial<PracticumCriterion>) { setCriteria((cur) => cur.map((c, j) => j === i ? { ...c, ...patch } : c)); }
  function add() { setCriteria((cur) => [...cur, { id: slugCriterion(`tieu-chi-${cur.length + 1}`, cur.map((c) => c.id)), label: "", max: 1 }]); }

  async function save() {
    setBusy(true);
    try {
      // Tiêu chí mới đặt id theo tên; tiêu chí cũ giữ id để điểm đã chấm không lệch.
      const keep = new Set(rubric?.criteria.map((c) => c.id) ?? []);
      const ids: string[] = [];
      const fixed = criteria.map((c) => {
        const id = keep.has(c.id) ? c.id : slugCriterion(c.label, [...ids, ...keep]);
        ids.push(id);
        return { ...c, id };
      });
      onSaved(await savePracticumRubric({ id: rubric?.id, courseId, title, criteria: fixed, zeroTolerance: zero.split("\n"), sortOrder: rubric ? undefined : nextOrder }));
    } catch (cause) { onError(message(cause, "Không lưu được bài chấm.")); } finally { setBusy(false); }
  }
  async function remove() {
    if (!rubric || !window.confirm(`Xoá "${rubric.title}" và toàn bộ điểm đã chấm của bài này?`)) return;
    setBusy(true);
    try { await deletePracticumRubric(rubric.id); onDeleted(rubric.id); } catch (cause) { onError(message(cause, "Không xoá được.")); } finally { setBusy(false); }
  }

  return <section className="space-y-3 rounded-2xl border border-line bg-panel p-4">
    <p className="font-bold text-ink">{rubric ? "Sửa bài chấm" : "Tạo bài chấm"}</p>
    <label className="block text-sm font-semibold text-muted">Tên bài
      <input value={title} onChange={(e) => setTitle(e.target.value)} className="mt-1 min-h-12 w-full rounded-xl border border-line-strong bg-panel px-3 text-base text-ink" />
    </label>
    <div>
      <p className="text-sm font-semibold text-muted">Tiêu chí · điểm tối đa <span className={`tabular-nums ${total === 10 ? "text-ok" : "text-warn"}`}>(tổng {fmt(total)})</span></p>
      <ul className="mt-1 space-y-1.5">
        {criteria.map((c, i) => <li key={`${c.id}-${i}`} className="flex gap-1.5">
          <input value={c.label} onChange={(e) => update(i, { label: e.target.value })} placeholder="Tên tiêu chí" className="min-h-11 min-w-0 flex-1 rounded-lg border border-line-strong bg-panel px-2.5 text-sm text-ink" />
          <input value={c.max} onChange={(e) => update(i, { max: Number(e.target.value.replace(",", ".")) || 0 })} inputMode="decimal" aria-label="Điểm tối đa" className="min-h-11 w-16 rounded-lg border border-line-strong bg-panel px-2 text-center text-sm text-ink tabular-nums" />
          <button type="button" onClick={() => setCriteria((cur) => cur.filter((_, j) => j !== i))} aria-label="Bỏ tiêu chí" className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-line-strong text-muted"><Trash2 size={16} /></button>
        </li>)}
      </ul>
      <button type="button" onClick={add} className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-primary"><Plus size={16} />Thêm tiêu chí</button>
    </div>
    <label className="block text-sm font-semibold text-muted">Lỗi loại trực tiếp (mỗi dòng một lỗi, để trống nếu không dùng)
      <textarea value={zero} onChange={(e) => setZero(e.target.value)} rows={4} className="mt-1 w-full rounded-xl border border-line-strong bg-panel p-2.5 text-sm text-ink" />
    </label>
    <div className="flex flex-wrap gap-2">
      <button type="button" disabled={busy || !valid} onClick={save} className="min-h-12 flex-1 rounded-xl bg-primary px-4 text-sm font-bold text-white disabled:opacity-50">Lưu</button>
      <button type="button" disabled={busy} onClick={onCancel} className="min-h-12 rounded-xl border border-line-strong px-4 text-sm font-bold text-ink">Huỷ</button>
      {rubric && <button type="button" disabled={busy} onClick={remove} className="min-h-12 rounded-xl border border-danger/50 px-4 text-sm font-bold text-danger">Xoá</button>}
    </div>
  </section>;
}
