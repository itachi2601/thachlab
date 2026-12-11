"use client";

import { useEffect, useState } from "react";
import { Crown, Download, MessageSquarePlus, Plus, Printer, Shuffle, Trash2, Users2, X } from "lucide-react";
import { RUBRIC_DESCRIPTORS, RUBRIC_LEVELS, levelOf, levelRange } from "@/services/nhom-thuyet-trinh-rubric";
import { buildScoreSheetsHtml } from "@/components/dashboard/group-score-sheet";
import { lamTron1 } from "@/services/quy-che-diem";
import {
  addContribution, boardToCsv, CONTRIBUTION_KINDS, CONTRIBUTION_QUALITY, createGroups, deleteContribution, deleteGroup,
  deletePresentation, fetchGroupBoard, formatScore, gradePresentation, groupAverage, memberScore, placeRemaining, placeStudent,
  renameGroup, rubricTotal, saveGroupSettings, savePresentation, setContributionScore, setIndividualScore, suggestContributionScore,
  toggleLeader, type ContributionKind, type ContributionQuality, type CourseGroup, type GroupSettings, type Presentation,
  type RubricCriterion, type TeacherGroupBoard,
} from "@/services/nhom-thuyet-trinh";

/**
 * Tab "Nhóm thuyết trình" của dashboard giảng viên (môn lý thuyết, dùng trước cho GCPT).
 * Quy trình: tạo nhóm → mở cho SV tự chọn → khoá, xếp SV còn lại → giao đề tài/ngày → chấm theo rubric.
 */
const input = "min-h-11 min-w-0 rounded-xl border border-line-strong bg-panel-deep px-3 text-[15px] text-ink";
const btn = "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-[15px] font-bold disabled:opacity-50";
const btnPrimary = `${btn} bg-primary text-white hover:bg-primary-dark`;
const btnGhost = `${btn} border border-line-strong text-ink hover:bg-surface-2`;

export default function TeacherGroupPanel({ courseId, courseLabel, preview }: { courseId: number; courseLabel: string; preview?: TeacherGroupBoard }) {
  const [board, setBoard] = useState<TeacherGroupBoard | null>(preview ?? null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [newCount, setNewCount] = useState(3);

  const [nonce, setNonce] = useState(0);

  useEffect(() => {
    if (preview) return;
    let off = false;
    fetchGroupBoard(courseId)
      .then((b) => { if (!off) setBoard(b); })
      .catch((e: unknown) => { if (!off) setError(e instanceof Error ? e.message : "Không tải được danh sách nhóm."); });
    return () => { off = true; };
  }, [courseId, nonce, preview]);

  const run = async (fn: () => Promise<unknown>, done?: string) => {
    setBusy(true); setNotice(""); setError("");
    try {
      await fn();
      if (done) setNotice(done);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Thao tác chưa thực hiện được.");
    } finally {
      setNonce((n) => n + 1);
      setBusy(false);
    }
  };

  if (!board) return <div className="rounded-2xl border border-line bg-panel p-6 text-[15px] text-muted">{error || "Đang tải nhóm…"}</div>;

  const grouped = new Set(board.groups.flatMap((g) => g.members.map((m) => m.id)));
  const ungrouped = board.roster.filter((s) => !grouped.has(s.id));
  const groupOptions = board.groups.map((g) => ({ id: g.id, label: `${g.name} (${g.members.length})` }));

  // Phiếu chấm A4 ngang, mỗi buổi trình bày của mỗi nhóm một trang (đã chấm thì in kèm điểm).
  const printSheets = () => {
    const w = window.open("", "_blank");
    if (!w) { setError("Trình duyệt chặn cửa sổ in. Vui lòng cho phép cửa sổ bật lên rồi thử lại."); return; }
    w.document.write(buildScoreSheetsHtml(board, courseLabel));
    w.document.close();
  };

  const downloadCsv = () => {
    const blob = new Blob([boardToCsv(board)], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `diem-thuyet-trinh-${courseLabel.replace(/\s+/g, "-")}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <div className="space-y-5">
      <SettingsCard settings={board.settings} busy={busy} onSave={(s) => run(() => saveGroupSettings(courseId, s), "Đã lưu cài đặt.")} />

      <section className="flex flex-wrap items-center gap-2 rounded-2xl border border-line bg-panel p-4">
        <label className="flex items-center gap-2 text-[15px] text-ink">
          Tạo thêm
          <input type="number" min={1} max={20} value={newCount} onChange={(e) => setNewCount(Number(e.target.value))} className={`${input} w-20`} aria-label="Số nhóm tạo thêm" />
          nhóm
        </label>
        <button type="button" className={btnPrimary} disabled={busy || newCount < 1} onClick={() => run(() => createGroups(courseId, newCount), `Đã tạo ${newCount} nhóm.`)}>
          <Plus size={16} aria-hidden /> Tạo nhóm
        </button>
        <button type="button" className={btnGhost} disabled={busy || !ungrouped.length || !board.groups.length}
          onClick={() => run(async () => { const n = await placeRemaining(courseId); setNotice(`Đã xếp ${n} sinh viên vào nhóm ít người nhất.`); })}>
          <Shuffle size={16} aria-hidden /> Xếp {ungrouped.length} SV chưa có nhóm
        </button>
        <button type="button" className={btnGhost} disabled={!board.roster.length} onClick={downloadCsv}>
          <Download size={16} aria-hidden /> Tải bảng điểm (CSV)
        </button>
        <button type="button" className={btnGhost} disabled={!board.groups.length} onClick={printSheets}>
          <Printer size={16} aria-hidden /> In phiếu chấm từng nhóm
        </button>
      </section>

      {(error || notice) && (
        <p role="status" className={`rounded-xl px-4 py-3 text-[15px] ${error ? "bg-red-50 text-red-800" : "bg-primary-soft text-primary"}`}>
          {error || notice}
          {error && <button type="button" className="ml-3 underline" onClick={() => setError("")}>Đóng</button>}
        </p>
      )}

      {ungrouped.length > 0 && (
        <section className="rounded-2xl border border-amber-300 bg-amber-50/60 p-4 dark:bg-amber-500/10">
          <h3 className="text-[15px] font-bold text-ink">Chưa có nhóm · {ungrouped.length}/{board.roster.length} SV</h3>
          <ul className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {ungrouped.map((s) => (
              <li key={s.id} className="flex items-center justify-between gap-2 rounded-xl bg-panel px-3 py-2">
                <span className="text-[15px] text-ink">{s.name}</span>
                <select aria-label={`Xếp ${s.name} vào nhóm`} className={`${input} max-w-[10rem]`} value="" disabled={busy || !board.groups.length}
                  onChange={(e) => run(() => placeStudent(courseId, s.id, Number(e.target.value)))}>
                  <option value="">Xếp vào…</option>
                  {groupOptions.map((g) => <option key={g.id} value={g.id}>{g.label}</option>)}
                </select>
              </li>
            ))}
          </ul>
        </section>
      )}

      {board.groups.length === 0 ? (
        <section className="rounded-2xl border border-dashed border-line bg-panel p-8 text-center">
          <Users2 size={28} className="mx-auto text-muted" aria-hidden />
          <p className="mt-3 text-[15px] font-bold text-ink">Lớp chưa có nhóm thuyết trình</p>
          <p className="mt-1 text-[15px] text-muted">Tạo nhóm ở trên, rồi bật “Mở cho sinh viên tự chọn nhóm”. Sinh viên chọn nhóm tại trang lớp học.</p>
        </section>
      ) : (
        <div className="grid min-w-0 gap-4 xl:grid-cols-2">
          {board.groups.map((g) => (
            <GroupCard key={`${g.id}:${g.name}`} group={g} board={board} busy={busy} groupOptions={groupOptions}
              onRename={(name) => run(() => renameGroup(g.id, name))}
              onDelete={() => { if (confirm(`Xoá ${g.name}? Thành viên trở về "Chưa có nhóm"; buổi trình bày và điểm của nhóm bị xoá.`)) void run(() => deleteGroup(g.id), `Đã xoá ${g.name}.`); }}
              onMove={(sid, gid) => run(() => placeStudent(courseId, sid, gid))}
              onLeader={(sid) => run(() => toggleLeader(courseId, sid))}
              onIndividual={(sid, v) => run(() => setIndividualScore(courseId, sid, v))}
              onSavePresentation={(p) => run(() => savePresentation(p), "Đã lưu buổi trình bày.")}
              onDeletePresentation={(id) => { if (confirm("Xoá buổi trình bày này cùng điểm đã chấm?")) void run(() => deletePresentation(id)); }}
              onGrade={(id, scores, comment) => run(() => gradePresentation(id, scores, comment), "Đã lưu điểm.")}
              onAddContribution={(c) => run(() => addContribution(c), "Đã ghi nhận đóng góp.")}
              onDeleteContribution={(id) => run(() => deleteContribution(id))}
            />
          ))}
        </div>
      )}

      {board.groups.length > 0 && (
        <ContributionScores board={board} busy={busy}
          onSave={(sid, v) => run(() => setContributionScore(courseId, sid, v), "Đã lưu điểm xây dựng bài.")}
          onSaveMany={(list) => run(async () => { for (const [sid, v] of list) await setContributionScore(courseId, sid, v); }, `Đã chốt điểm xây dựng bài cho ${list.length} SV.`)} />
      )}
    </div>
  );
}

function SettingsCard({ settings, busy, onSave }: { settings: GroupSettings; busy: boolean; onSave: (s: GroupSettings) => void }) {
  const [draft, setDraft] = useState(settings);
  const [seen, setSeen] = useState(settings);
  // Chỉ thay bản nháp khi cài đặt trên máy chủ đổi thật (mỗi lần tải lại là object mới).
  if (JSON.stringify(seen) !== JSON.stringify(settings)) { setSeen(settings); setDraft(settings); }
  const changed = JSON.stringify(draft) !== JSON.stringify(settings);
  return (
    <section className="rounded-2xl border border-line bg-panel p-4 sm:p-5">
      <h3 className="text-base font-bold text-ink">Cài đặt chọn nhóm</h3>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        <label className="flex min-h-11 items-center gap-3 text-[15px] text-ink">
          <input type="checkbox" className="h-5 w-5" checked={draft.selectionOpen} onChange={(e) => setDraft({ ...draft, selectionOpen: e.target.checked })} />
          Mở cho sinh viên tự chọn nhóm
        </label>
        <label className="flex items-center gap-2 text-[15px] text-ink">
          Tối đa
          <input type="number" min={1} max={30} className={`${input} w-20`} value={draft.maxMembers}
            onChange={(e) => setDraft({ ...draft, maxMembers: Number(e.target.value) })} />
          SV/nhóm
        </label>
        <label className="flex min-h-11 items-center gap-3 text-[15px] text-ink">
          <input type="checkbox" className="h-5 w-5" checked={draft.showScores} onChange={(e) => setDraft({ ...draft, showScores: e.target.checked })} />
          Sinh viên xem điểm nhóm mình
        </label>
      </div>
      <p className="mt-3 text-[15px] text-muted">
        Thang điểm (mỗi tiêu chí 0–10): {settings.rubric.map((c) => `${c.label} ${c.weight}%`).join(" · ")}
      </p>
      <RubricTable rubric={settings.rubric} />
      <div className="mt-3 flex items-center gap-3">
        <button type="button" className={btnPrimary} disabled={busy || !changed} onClick={() => onSave(draft)}>Lưu cài đặt</button>
        {settings.selectionOpen
          ? <span className="text-[15px] font-semibold text-green-700 dark:text-green-400">Đang mở chọn nhóm</span>
          : <span className="text-[15px] text-muted">Đang khoá — sinh viên chỉ xem nhóm</span>}
      </div>
    </section>
  );
}

type GroupCardProps = {
  group: CourseGroup; board: TeacherGroupBoard; busy: boolean; groupOptions: { id: number; label: string }[];
  onRename: (name: string) => void; onDelete: () => void;
  onMove: (studentId: string, groupId: number | null) => void; onLeader: (studentId: string) => void;
  onIndividual: (studentId: string, score: number | null) => void;
  onSavePresentation: (p: { id: number | null; groupId: number; lessonId: number | null; topic: string; presentsOn: string | null }) => void;
  onDeletePresentation: (id: number) => void;
  onGrade: (id: number, scores: Record<string, number>, comment: string) => void;
  onAddContribution: (c: { presentationId: number; studentId: string; kind: ContributionKind; quality: ContributionQuality; note: string }) => void;
  onDeleteContribution: (id: number) => void;
};

function GroupCard({ group, board, busy, groupOptions, onRename, onDelete, onMove, onLeader, onIndividual, onSavePresentation, onDeletePresentation, onGrade, onAddContribution, onDeleteContribution }: GroupCardProps) {
  const [name, setName] = useState(group.name);
  const avg = groupAverage(group);
  const over = group.members.length > board.settings.maxMembers;
  return (
    <section className="min-w-0 rounded-2xl border border-line bg-panel p-4">
      <div className="flex flex-wrap items-center gap-2">
        <input aria-label="Tên nhóm" className={`${input} grow basis-[12rem] font-bold`} value={name} maxLength={60}
          onChange={(e) => setName(e.target.value)} onBlur={() => name.trim() && name !== group.name && onRename(name.trim())} />
        <span className={`text-[15px] ${over ? "font-bold text-amber-700" : "text-muted"}`}>{group.members.length}/{board.settings.maxMembers} SV</span>
        <span className="rounded-lg bg-surface-2 px-2.5 py-1 text-[15px] font-bold text-ink" title="Trung bình các buổi đã chấm">Điểm nhóm {formatScore(avg)}</span>
        <button type="button" aria-label={`Xoá ${group.name}`} className={`${btn} px-3 text-muted hover:text-red-700`} disabled={busy} onClick={onDelete}><Trash2 size={16} /></button>
      </div>

      {group.members.length === 0 ? <p className="mt-3 text-[15px] text-muted">Chưa có thành viên.</p> : (
        <ul className="mt-3 divide-y divide-line">
          {group.members.map((m) => (
            <li key={m.id} className="flex flex-wrap items-center gap-2 py-2">
              <button type="button" aria-label={m.isLeader ? `Bỏ trưởng nhóm ${m.name}` : `Đặt ${m.name} làm trưởng nhóm`} aria-pressed={m.isLeader}
                className={`${btn} px-2.5 ${m.isLeader ? "text-amber-600" : "text-line-strong hover:text-amber-600"}`} disabled={busy} onClick={() => onLeader(m.id)}>
                <Crown size={17} fill={m.isLeader ? "currentColor" : "none"} />
              </button>
              <span className="min-w-[8rem] flex-1 text-[15px] text-ink">
                {m.name}{m.isLeader && <span className="ml-1 text-[15px] font-semibold text-amber-700"> · Trưởng nhóm</span>}
                {!m.selfJoined && <span className="ml-1 text-[15px] text-muted"> · GV xếp</span>}
                {!m.enrolled && <span className="ml-1 text-[15px] font-semibold text-red-700"> · Không còn ghi danh</span>}
              </span>
              <IndividualScore value={m.scoreOverride} fallback={memberScore(group, { scoreOverride: null })} disabled={busy} onSave={(v) => onIndividual(m.id, v)} name={m.name} />
              <select aria-label={`Chuyển ${m.name}`} className={`${input} max-w-[9rem]`} value={group.id} disabled={busy}
                onChange={(e) => onMove(m.id, e.target.value === "" ? null : Number(e.target.value))}>
                {groupOptions.map((g) => <option key={g.id} value={g.id}>{g.label}</option>)}
                <option value="">Bỏ khỏi nhóm</option>
              </select>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-4 space-y-3">
        {group.presentations.map((p) => (
          <PresentationEditor key={p.id} p={p} groupId={group.id} board={board} busy={busy}
            onSave={onSavePresentation} onDelete={() => onDeletePresentation(p.id)} onGrade={(s, c) => onGrade(p.id, s, c)}
            onAddContribution={onAddContribution} onDeleteContribution={onDeleteContribution} />
        ))}
        <button type="button" className={btnGhost} disabled={busy}
          onClick={() => onSavePresentation({ id: null, groupId: group.id, lessonId: null, topic: "", presentsOn: null })}>
          <Plus size={16} aria-hidden /> Thêm buổi trình bày
        </button>
      </div>
    </section>
  );
}

function IndividualScore({ value, fallback, disabled, onSave, name }: { value: number | null; fallback: number | null; disabled: boolean; onSave: (v: number | null) => void; name: string }) {
  const [text, setText] = useState(value == null ? "" : String(value));
  const commit = () => {
    const t = text.trim().replace(",", ".");
    const v = t === "" ? null : lamTron1(Number(t));
    if (v !== null && (Number.isNaN(v) || v < 0 || v > 10)) { setText(value == null ? "" : String(value)); return; }
    if (v !== value) onSave(v);
  };
  return (
    <input aria-label={`Điểm cá nhân ${name} (để trống = điểm nhóm)`} inputMode="decimal" className={`${input} w-20 text-center`}
      placeholder={fallback == null ? "—" : formatScore(fallback)} title="Điểm cá nhân; để trống = lấy điểm nhóm"
      value={text} disabled={disabled} onChange={(e) => setText(e.target.value)} onBlur={commit} />
  );
}

function PresentationEditor({ p, groupId, board, busy, onSave, onDelete, onGrade, onAddContribution, onDeleteContribution }: {
  p: Presentation; groupId: number; board: TeacherGroupBoard; busy: boolean;
  onSave: GroupCardProps["onSavePresentation"]; onDelete: () => void; onGrade: (scores: Record<string, number>, comment: string) => void;
  onAddContribution: GroupCardProps["onAddContribution"]; onDeleteContribution: (id: number) => void;
}) {
  const rubric: RubricCriterion[] = board.settings.rubric;
  const [lessonId, setLessonId] = useState<number | null>(p.lessonId);
  const [topic, setTopic] = useState(p.topic);
  const [date, setDate] = useState(p.presentsOn ?? "");
  const [scores, setScores] = useState<Record<string, string>>(() =>
    Object.fromEntries(rubric.map((c) => [c.key, p.scores?.[c.key] == null ? "" : String(p.scores[c.key])])));
  const [comment, setComment] = useState(p.comment);
  const parsed: Record<string, number> = {};
  for (const c of rubric) {
    const v = Number((scores[c.key] ?? "").replace(",", "."));
    if ((scores[c.key] ?? "").trim() !== "" && !Number.isNaN(v)) parsed[c.key] = v;
  }
  const invalid = Object.values(parsed).some((v) => v < 0 || v > 10);
  for (const k of Object.keys(parsed)) if (parsed[k] < 0 || parsed[k] > 10) delete parsed[k]; // levelOf chỉ nhận điểm hợp lệ
  const live = rubricTotal(rubric, parsed);
  const infoChanged = lessonId !== p.lessonId || topic !== p.topic || date !== (p.presentsOn ?? "");
  const lessonTitle = board.lessons.find((l) => l.id === lessonId)?.title;

  return (
    <div className="min-w-0 rounded-xl border border-line bg-surface-2 p-3">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-[minmax(0,1fr)_10rem]">
        <select aria-label="Bài trình bày" className={`${input} w-full`} value={lessonId ?? ""} onChange={(e) => setLessonId(e.target.value ? Number(e.target.value) : null)}>
          <option value="">— Chọn bài —</option>
          {board.lessons.map((l) => <option key={l.id} value={l.id}>{l.title}</option>)}
        </select>
        <input type="date" aria-label="Ngày trình bày" className={`${input} w-full`} value={date} onChange={(e) => setDate(e.target.value)} />
        <input aria-label="Đề tài cụ thể" placeholder={lessonTitle ? `Đề tài (mặc định: ${lessonTitle})` : "Đề tài"} className={`${input} w-full sm:col-span-2`}
          value={topic} maxLength={200} onChange={(e) => setTopic(e.target.value)} />
      </div>
      {infoChanged && (
        <button type="button" className={`${btnGhost} mt-2`} disabled={busy}
          onClick={() => onSave({ id: p.id, groupId, lessonId, topic, presentsOn: date || null })}>Lưu đề tài và ngày</button>
      )}
      <div className="mt-3 space-y-3">
        {rubric.map((c) => {
          const desc = RUBRIC_DESCRIPTORS[c.key];
          const lv = levelOf(parsed[c.key]);
          return (
            <fieldset key={c.key} className="rounded-xl border border-line bg-panel p-3">
              <legend className="px-1 text-[15px] font-bold text-ink">{c.label} · {c.weight}%</legend>
              <div className="flex flex-wrap items-center gap-1.5">
                {desc && RUBRIC_LEVELS.map((l) => (
                  <button key={l.id} type="button" aria-pressed={lv?.id === l.id} title={`${levelRange(l)}: ${desc[l.id]}`}
                    onClick={() => setScores({ ...scores, [c.key]: String(l.pick) })}
                    className={`min-h-11 rounded-lg border px-3 text-[15px] font-semibold ${lv?.id === l.id ? "border-primary bg-primary text-white" : "border-line-strong text-ink hover:bg-surface-2"}`}>
                    {l.label}
                  </button>
                ))}
                <input inputMode="decimal" aria-label={`${c.label} (0–10)`} className={`${input} w-20 text-center`} placeholder="0–10"
                  value={scores[c.key] ?? ""} onChange={(e) => setScores({ ...scores, [c.key]: e.target.value })} />
              </div>
              {desc && lv && <p className="mt-2 text-[15px] text-muted"><b className="text-ink">{lv.label}:</b> {desc[lv.id]}</p>}
            </fieldset>
          );
        })}
      </div>
      <textarea aria-label="Nhận xét" placeholder="Nhận xét cho nhóm" rows={2} maxLength={2000} className={`${input} mt-2 w-full py-2`}
        value={comment} onChange={(e) => setComment(e.target.value)} />
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <span className="text-[15px] text-ink">Tổng: <b>{invalid ? "điểm phải từ 0 đến 10" : formatScore(live)}</b></span>
        <span className="flex-1" />
        <button type="button" className={`${btn} px-3 text-muted hover:text-red-700`} disabled={busy} onClick={onDelete} aria-label="Xoá buổi trình bày"><Trash2 size={16} /></button>
        <button type="button" className={btnPrimary} disabled={busy || invalid} onClick={() => onGrade(parsed, comment)}>
          {p.gradedAt ? "Lưu lại điểm" : "Lưu điểm"}
        </button>
      </div>
      <ContributionLogger p={p} groupId={groupId} board={board} busy={busy} onAdd={onAddContribution} onDelete={onDeleteContribution} />
    </div>
  );
}

const kindLabel = (k: ContributionKind) => CONTRIBUTION_KINDS.find((x) => x.id === k)?.label ?? k;
const qualityLabel = (q: ContributionQuality) => CONTRIBUTION_QUALITY.find((x) => x.id === q)?.label ?? q;

/** Ghi tại lớp: chọn SV nhóm khác → loại đóng góp → bấm mức Tốt/Đạt là lưu. */
function ContributionLogger({ p, groupId, board, busy, onAdd, onDelete }: {
  p: Presentation; groupId: number; board: TeacherGroupBoard; busy: boolean;
  onAdd: GroupCardProps["onAddContribution"]; onDelete: (id: number) => void;
}) {
  const [studentId, setStudentId] = useState("");
  const [kind, setKind] = useState<ContributionKind>("hoi");
  const [note, setNote] = useState("");
  const own = new Set(board.groups.find((g) => g.id === groupId)?.members.map((m) => m.id) ?? []);
  const groupOf = new Map(board.groups.flatMap((g) => g.members.map((m) => [m.id, g.name] as const)));
  const eligible = board.roster.filter((s) => !own.has(s.id));
  const nameOf = new Map(board.roster.map((s) => [s.id, s.name]));
  const items = (board.contributions ?? []).filter((c) => c.presentationId === p.id);
  return (
    <details className="mt-3 rounded-xl border border-line bg-panel" open={items.length > 0}>
      <summary className="flex min-h-11 cursor-pointer items-center gap-2 px-3 text-[15px] font-bold text-primary">
        <MessageSquarePlus size={16} aria-hidden /> Đóng góp từ nhóm khác{items.length ? ` · ${items.length} lượt` : ""}
      </summary>
      <div className="space-y-2 px-3 pb-3">
        <select aria-label="Sinh viên đóng góp" className={`${input} w-full`} value={studentId} onChange={(e) => setStudentId(e.target.value)}>
          <option value="">— Chọn sinh viên nhóm khác —</option>
          {eligible.map((s) => <option key={s.id} value={s.id}>{s.name}{groupOf.get(s.id) ? ` (${groupOf.get(s.id)})` : ""}</option>)}
        </select>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Loại đóng góp">
          {CONTRIBUTION_KINDS.map((k) => (
            <button key={k.id} type="button" aria-pressed={kind === k.id} onClick={() => setKind(k.id)}
              className={`min-h-11 rounded-lg border px-3 text-[15px] font-semibold ${kind === k.id ? "border-primary bg-primary-soft text-primary" : "border-line-strong text-ink hover:bg-surface-2"}`}>
              {k.label}
            </button>
          ))}
        </div>
        <input aria-label="Ghi chú (không bắt buộc)" placeholder="Ghi chú (không bắt buộc)" maxLength={300} className={`${input} w-full`}
          value={note} onChange={(e) => setNote(e.target.value)} />
        <div className="flex flex-wrap gap-2">
          {CONTRIBUTION_QUALITY.map((q) => (
            <button key={q.id} type="button" title={q.hint} disabled={busy || !studentId}
              className={q.id === "tot" ? btnPrimary : btnGhost}
              onClick={() => { onAdd({ presentationId: p.id, studentId, kind, quality: q.id, note }); setStudentId(""); setNote(""); }}>
              Ghi mức {q.label}
            </button>
          ))}
        </div>
        {items.length > 0 && (
          <ul className="divide-y divide-line">
            {items.map((c) => (
              <li key={c.id} className="flex items-center gap-2 py-1.5 text-[15px] text-ink">
                <span className="min-w-0 flex-1">
                  <b>{nameOf.get(c.studentId) ?? "Sinh viên"}</b> · {kindLabel(c.kind)} · {qualityLabel(c.quality)}
                  {c.note && <span className="text-muted"> — {c.note}</span>}
                </span>
                <button type="button" aria-label="Xoá lượt đóng góp" className={`${btn} px-2.5 text-muted hover:text-red-700`} disabled={busy}
                  onClick={() => { if (confirm("Xoá lượt đóng góp này?")) onDelete(c.id); }}><X size={16} /></button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </details>
  );
}

/** Điểm xây dựng bài: một điểm kiểm tra thường xuyên trong ĐTBKT (Quy chế Điều 4.1a), không phải điểm cộng. */
function ContributionScores({ board, busy, onSave, onSaveMany }: {
  board: TeacherGroupBoard; busy: boolean; onSave: (studentId: string, v: number | null) => void; onSaveMany: (list: [string, number][]) => void;
}) {
  const items = board.contributions ?? [];
  const scores = board.contribScores ?? {};
  const rows = board.roster.map((s) => {
    const mine = items.filter((c) => c.studentId === s.id);
    return { ...s, count: mine.length, good: mine.filter((c) => c.quality === "tot").length, suggest: suggestContributionScore(mine), score: scores[s.id] ?? null };
  });
  const pending = rows.filter((r) => r.score == null && r.suggest != null).map((r) => [r.id, r.suggest as number] as [string, number]);
  return (
    <section className="rounded-2xl border border-line bg-panel p-4 sm:p-5">
      <h3 className="text-base font-bold text-ink">Điểm xây dựng bài</h3>
      <p className="mt-1 text-[15px] text-muted">
        Ghi nhận sinh viên nhóm khác đặt câu hỏi, bổ sung, phản biện, trả lời câu hỏi trong buổi trình bày. Gợi ý: mức Tốt 2 điểm, Đạt 1 điểm,
        tối đa 10. Điểm này là một bài kiểm tra thường xuyên (hệ số 1) trong điểm trung bình kiểm tra, không phải điểm cộng (Quy chế Điều 4.1a);
        chỉ điểm giảng viên đã chốt mới vào bảng điểm.
      </p>
      {pending.length > 0 && (
        <button type="button" className={`${btnGhost} mt-3`} disabled={busy} onClick={() => onSaveMany(pending)}>
          Chốt theo gợi ý cho {pending.length} SV chưa có điểm
        </button>
      )}
      <ul className="mt-3 divide-y divide-line">
        {rows.map((r) => (
          <li key={r.id} className="flex items-center gap-2 py-2">
            <span className="min-w-0 flex-1 text-[15px] text-ink">
              {r.name}
              <span className="block text-muted">{r.count ? `${r.count} lượt · ${r.good} Tốt` : "Chưa có lượt"}</span>
            </span>
            <ScoreInput key={`${r.id}:${r.score}`} value={r.score} placeholder={r.suggest == null ? "—" : formatScore(r.suggest)} disabled={busy}
              label={`Điểm xây dựng bài ${r.name} (để trống = chưa chốt)`} onSave={(v) => onSave(r.id, v)} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function ScoreInput({ value, placeholder, disabled, label, onSave }: { value: number | null; placeholder: string; disabled: boolean; label: string; onSave: (v: number | null) => void }) {
  const [text, setText] = useState(value == null ? "" : formatScore(value));
  const commit = () => {
    const t = text.trim().replace(",", ".");
    const v = t === "" ? null : lamTron1(Number(t));
    if (v !== null && (Number.isNaN(v) || v < 0 || v > 10)) { setText(value == null ? "" : formatScore(value)); return; }
    if (v !== value) onSave(v);
  };
  return (
    <input aria-label={label} title={label} inputMode="decimal" className={`${input} w-20 text-center`} placeholder={placeholder}
      value={text} disabled={disabled} onChange={(e) => setText(e.target.value)} onBlur={commit} />
  );
}

/** Bảng rubric đủ 4 mức — dùng chung cho tab giảng viên (trang SV có bản riêng gọn hơn). */
function RubricTable({ rubric }: { rubric: RubricCriterion[] }) {
  if (!rubric.some((c) => RUBRIC_DESCRIPTORS[c.key])) return null;
  return (
    <details className="mt-3 rounded-xl border border-line">
      <summary className="flex min-h-11 cursor-pointer items-center px-3 text-[15px] font-bold text-primary">Xem rubric chi tiết (mô tả 4 mức)</summary>
      <div className="overflow-x-auto px-3 pb-3">
        <table className="w-full min-w-[48rem] border-collapse text-[15px]">
          <thead>
            <tr>
              <th className="border border-line bg-surface-2 p-2 text-left">Tiêu chí</th>
              {RUBRIC_LEVELS.map((l) => <th key={l.id} className="border border-line bg-surface-2 p-2 text-left">{l.label} ({levelRange(l)})</th>)}
            </tr>
          </thead>
          <tbody>
            {rubric.map((c) => (
              <tr key={c.key}>
                <th className="border border-line p-2 text-left align-top">{c.label}<span className="block font-normal text-muted">{c.weight}%</span></th>
                {RUBRIC_LEVELS.map((l) => <td key={l.id} className="border border-line p-2 align-top text-ink">{RUBRIC_DESCRIPTORS[c.key]?.[l.id] ?? "—"}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}
