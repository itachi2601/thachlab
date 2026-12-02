"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Check, Loader2, X } from "lucide-react";
import { useToast } from "@/components/ui/Toast";
import { formatMultiplier, phudaoMultiplier } from "@/lib/tro-giang/format";
import { SESSION_TYPE_META } from "@/lib/tro-giang/constants";
import { demoClasses, demoTopic, isDemoAssistant } from "@/lib/tro-giang/demo";
import {
  createSession,
  fetchMyAssistantClasses,
  fetchTopicSuggestion,
  type TaAssistant,
  type TaAssistantClass,
  type TaSessionType,
  type TaTopicSuggestion,
  type TaVideoTier,
} from "@/lib/tro-giang/queries";

import PolicySessionFields from "./PolicySessionFields";
import PhudaoPlanner, { type PickedStudent } from "./PhudaoPlanner";
import TaAssignHomework from "./TaAssignHomework";
import { classGrade } from "@/services/classes";
import {
  fetchRegistrationsForSlots,
  fetchSlotById,
  saveSessionCoverage,
  type CoverageInput,
  type TutoringSlot,
} from "@/services/tutoring";
import { emptyPolicy, POLICY_START, tutoringFactor, type SessionPolicy } from "@/lib/tro-giang/policy";

const DRAFT_KEY = "tro-giang-ghi-draft-v1";
/** Bản giả lập giữ nháp riêng, không đè lên nháp thật nếu máy này có trợ giảng dùng chung. */
const DEMO_DRAFT_KEY = "tro-giang-ghi-draft-demo-v1";
const TOUCH_TARGET = 12;

const TYPE_OPTIONS = (Object.keys(SESSION_TYPE_META) as TaSessionType[]).map((value) => ({
  value,
  ...SESSION_TYPE_META[value],
}));

const TIME_CHIPS = ["16:30", "17:00", "17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00"];

function todayStr() {
  return new Date().toLocaleDateString("sv-SE"); // yyyy-mm-dd theo giờ máy
}

interface Draft {
  sessionType: TaSessionType;
  touchCount: string;
  policy: SessionPolicy;
  workDate: string;
  classLabel: string;
  startTime: string | null;
  endTime: string | null;
  touchNames: string[];
  errorNote: string;
  phudaoStudents: string[];
  /** id tài khoản của từng em, khớp thứ tự với phudaoStudents. */
  phudaoStudentIds: string[];
  /** studentId -> các chủ đề đã dạy trong buổi này. */
  phudaoCoverage: Record<string, number[]>;
  homeworkGiven: string;
  studentRecapOk: boolean;
  papersGraded: string;
  videoUrl: string;
  videoTier: TaVideoTier | null;
  publishedAt: string;
  note: string;
}

function emptyDraft(): Draft {
  return {
    sessionType: "lop",
    touchCount: "0",
    policy: emptyPolicy(),
    workDate: todayStr(),
    classLabel: "",
    startTime: null,
    endTime: null,
    touchNames: [],
    errorNote: "",
    phudaoStudents: [],
    phudaoStudentIds: [],
    phudaoCoverage: {},
    homeworkGiven: "",
    studentRecapOk: false,
    papersGraded: "",
    videoUrl: "",
    videoTier: null,
    publishedAt: todayStr(),
    note: "",
  };
}

function loadDraft(key: string): Draft {
  if (typeof window === "undefined") return emptyDraft();
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return emptyDraft();
    const draft = { ...emptyDraft(), ...JSON.parse(raw) } as Draft;
    // Nháp cũ (thời còn gõ tay tên em) không có id -> bỏ danh sách em, chọn lại từ lớp.
    if (draft.phudaoStudentIds.length !== draft.phudaoStudents.length) {
      draft.phudaoStudents = [];
      draft.phudaoStudentIds = [];
      draft.phudaoCoverage = {};
    }
    return draft;
  } catch {
    return emptyDraft();
  }
}

function TimeChips({
  value,
  onChange,
  label,
}: {
  value: string | null;
  onChange: (v: string) => void;
  label: string;
}) {
  const [customOpen, setCustomOpen] = useState(false);
  return (
    <div>
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">{label}</p>
      <div className="flex flex-wrap gap-2">
        {TIME_CHIPS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => {
              onChange(t);
              setCustomOpen(false);
            }}
            className={`rounded-full border px-3.5 py-2 font-mono text-sm tabular-nums transition ${
              value === t
                ? "border-blue-500 bg-blue-600 text-white"
                : "border-white/10 bg-white/5 text-slate-300 active:bg-white/10"
            }`}
          >
            {t}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setCustomOpen((v) => !v)}
          className={`rounded-full border px-3.5 py-2 text-sm transition ${
            customOpen || (value && !TIME_CHIPS.includes(value))
              ? "border-blue-500 bg-blue-600 text-white"
              : "border-dashed border-white/20 text-slate-400"
          }`}
        >
          Giờ khác…
        </button>
      </div>
      {(customOpen || (value && !TIME_CHIPS.includes(value))) && (
        <input
          type="time"
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value)}
          className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 font-mono text-white tabular-nums"
        />
      )}
    </div>
  );
}

function NameChipsInput({
  label,
  names,
  onChange,
  target,
  badge,
  placeholder = "Gõ tên rồi Enter…",
}: {
  label: string;
  names: string[];
  onChange: (n: string[]) => void;
  /** Có target thì hiện bộ đếm n/target và đổi màu khi đạt. */
  target?: number;
  /** Không có target thì hiện chữ này ở góc phải (ví dụ hệ số giờ phụ đạo). */
  badge?: string;
  placeholder?: string;
}) {
  const [text, setText] = useState("");
  const reachedTarget = target !== undefined && names.length >= target;

  const commit = useCallback(() => {
    const v = text.trim();
    if (!v) return;
    if (!names.includes(v)) onChange([...names, v]);
    setText("");
  }, [text, names, onChange]);

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{label}</p>
        <span
          className={`rounded-full px-2.5 py-1 font-mono text-xs font-bold tabular-nums transition-colors ${
            reachedTarget
              ? "bg-emerald-500/20 text-emerald-300"
              : target !== undefined
                ? "bg-amber-500/15 text-amber-300"
                : "bg-blue-500/15 text-blue-200"
          }`}
        >
          {target !== undefined ? `${names.length}/${target}` : badge}
        </span>
      </div>
      <div className="flex flex-wrap gap-2 rounded-2xl border border-white/10 bg-white/5 p-3">
        {names.map((n) => (
          <span
            key={n}
            className="flex items-center gap-1.5 rounded-full bg-blue-600/20 py-1.5 pl-3 pr-1.5 text-sm font-medium text-blue-200"
          >
            {n}
            <button
              type="button"
              onClick={() => onChange(names.filter((x) => x !== n))}
              className="rounded-full p-0.5 hover:bg-white/10"
              aria-label={`Bỏ ${n}`}
            >
              <X size={13} />
            </button>
          </span>
        ))}
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === ",") {
              e.preventDefault();
              commit();
            } else if (e.key === "Backspace" && !text && names.length > 0) {
              onChange(names.slice(0, -1));
            }
          }}
          onBlur={commit}
          placeholder={placeholder}
          className="min-w-[140px] flex-1 bg-transparent py-1.5 text-sm text-white outline-none placeholder:text-slate-500"
        />
      </div>
    </div>
  );
}

export default function GhiBuoiForm({
  assistant,
  initialTopicId,
  initialWorkDate,
  previewDraftScope,
  initialSlotId,
}: {
  assistant: TaAssistant;
  initialTopicId?: string | null;
  /** Đến từ /tro-giang/phu-dao?tab=slots → điền sẵn phiếu từ buổi trong lịch (em có mặt + chủ đề đã đăng ký). */
  initialSlotId?: number | null;
  initialWorkDate?: string;
  previewDraftScope?: string;
}) {
  const toast = useToast();
  // Giáo viên đang xem trước: dùng lớp/đề tài mẫu và KHÔNG ghi gì vào database.
  const demo = isDemoAssistant(assistant);
  const draftKey = demo ? `${DEMO_DRAFT_KEY}${previewDraftScope ? `-${previewDraftScope}` : ""}` : DRAFT_KEY;
  const [draft, setDraft] = useState<Draft>(() => {
    const d = loadDraft(draftKey);
    // Đến từ /tro-giang/video?topic=<id> — chuyển thẳng sang loại "video" kèm đề tài điền sẵn.
    if (initialTopicId) d.sessionType = "video";
    if (demo && initialWorkDate) d.workDate = initialWorkDate;
    return d;
  });
  const [myClasses, setMyClasses] = useState<TaAssistantClass[]>(() => (demo ? demoClasses() : []));
  const [topicSourceId, setTopicSourceId] = useState<string | null>(initialTopicId ?? null);
  const [topicInfo, setTopicInfo] = useState<TaTopicSuggestion | null>(() =>
    demo && initialTopicId ? demoTopic(initialTopicId) : null,
  );
  const [submitting, setSubmitting] = useState(false);
  const [justSaved, setJustSaved] = useState(false);
  const hydrated = useRef(false);
  const [linkedSlot, setLinkedSlot] = useState<TutoringSlot | null>(null);
  const [slotNote, setSlotNote] = useState<string | null>(null);
  const slotApplied = useRef(false);

  // Điền sẵn phiếu từ buổi trong lịch: chỉ các em đã đăng ký VÀ được điểm danh có mặt, mỗi em kèm chủ đề đã chọn.
  useEffect(() => {
    if (demo || !initialSlotId || slotApplied.current || myClasses.length === 0) return;
    slotApplied.current = true;
    (async () => {
      try {
        const slot = await fetchSlotById(initialSlotId);
        if (!slot || slot.assistantId !== assistant.id) {
          setSlotNote("Không tìm thấy buổi này trong lịch của trợ giảng.");
          return;
        }
        const regs = (await fetchRegistrationsForSlots([slot.id])).filter((r) => r.attended === true);
        const cls = myClasses.find((c) => c.class_id === slot.classId);
        setLinkedSlot(slot);
        if (regs.length === 0) setSlotNote("Chưa có học sinh nào được điểm danh có mặt. Vào Lịch phụ đạo để điểm danh trước.");
        const coverage: Record<string, number[]> = {};
        for (const r of regs) coverage[r.studentId] = r.topicIds;
        setDraft((d) => ({
          ...d,
          sessionType: "phudao",
          workDate: slot.workDate,
          classLabel: cls?.name ?? d.classLabel,
          startTime: slot.startTime.slice(0, 5),
          endTime: slot.endTime.slice(0, 5),
          phudaoStudents: regs.map((r) => r.studentName),
          phudaoStudentIds: regs.map((r) => r.studentId),
          phudaoCoverage: coverage,
        }));
      } catch {
        setSlotNote("Chưa đọc được buổi trong lịch, thử tải lại trang.");
      }
    })();
  }, [initialSlotId, myClasses, assistant.id, demo]);

  useEffect(() => {
    if (!initialTopicId || demo) return;
    fetchTopicSuggestion(initialTopicId)
      .then((info) => setTopicInfo(info))
      .catch(() => {});
  }, [initialTopicId, demo]);

  useEffect(() => {
    if (demo) return;
    fetchMyAssistantClasses(assistant.id)
      .then(setMyClasses)
      .catch(() => {});
  }, [assistant.id, demo]);

  // Lưu nháp — bỏ qua lần render đầu (vừa load từ localStorage lên, khỏi ghi lại chính nó).
  useEffect(() => {
    if (!hydrated.current) {
      hydrated.current = true;
      return;
    }
    if (justSaved) return;
    try {
      window.localStorage.setItem(draftKey, JSON.stringify(draft));
    } catch {
      // localStorage đầy/bị chặn — bỏ qua, không chặn việc nhập liệu.
    }
  }, [draft, justSaved, draftKey]);

  function patch(fields: Partial<Draft>) {
    setJustSaved(false);
    setDraft((d) => ({ ...d, ...fields }));
  }

  // Lớp đang chọn -> nguồn danh sách em cho phiếu phụ đạo.
  const selectedClassName = draft.classLabel;
  const selectedClassId = useMemo(
    () => myClasses.find((item) => item.name === draft.classLabel)?.class_id ?? null,
    [myClasses, draft.classLabel],
  );
  const pickedStudents = useMemo<PickedStudent[]>(
    () => draft.phudaoStudentIds.map((id, i) => ({ id, name: draft.phudaoStudents[i] ?? "" })),
    [draft.phudaoStudentIds, draft.phudaoStudents],
  );
  const setPickedStudents = useCallback(
    (list: PickedStudent[]) => {
      patch({
        phudaoStudents: list.map((s) => s.name),
        phudaoStudentIds: list.map((s) => s.id),
      });
    },
    // patch chỉ gọi setDraft nên giữ nguyên qua các lần render.
    [],
  );

  const newPolicy = draft.workDate >= POLICY_START;
  const needsTime = draft.sessionType !== "video";
  const timeValid =
    !needsTime || (draft.startTime && draft.endTime && draft.endTime > draft.startTime);

  const validationError = useMemo(() => {
    if (!draft.workDate) return "Chọn ngày làm việc.";
    if (!demo && draft.workDate > todayStr()) return "Chỉ ghi buổi đã diễn ra.";
    if (newPolicy && draft.sessionType === "hanhchinh") return "Từ tháng 10 không ghi công hành chính.";
    if (newPolicy && ["lop", "phudao"].includes(draft.sessionType) && !draft.classLabel.trim()) return "Chọn lớp.";
    if (newPolicy && draft.sessionType === "lop") {
      if (!/^\d+$/.test(draft.touchCount)) return "Số lượt tiếp xúc phải là số nguyên không âm.";
      if (!(draft.policy.lesson_content ?? "").trim() && !draft.policy.attendance.includes('absence')) return "Ghi nội dung giáo viên đã dạy buổi hôm đó.";
      const minutes = draft.policy.teaching_minutes;
      const timeMinutes = (t: string) => Number(t.slice(0,2))*60+Number(t.slice(3,5));
      if (!Number.isInteger(minutes) || minutes < 0 || (draft.startTime && draft.endTime && minutes > timeMinutes(draft.endTime)-timeMinutes(draft.startTime))) return "Phút chữa bài phải nằm trong thời lượng buổi.";
      if (minutes > 0 && !draft.policy.teaching_note.trim()) return "Ghi nội dung chữa bài thay giáo viên.";
      if (draft.policy.attendance.includes('absence') && (minutes > 0 || Number(draft.touchCount) > 0)) return "Buổi vắng không ghi lượt tiếp xúc hoặc chữa bài.";
    }
    if (newPolicy && draft.sessionType === "phudao" && draft.phudaoStudents.length < 1) return "Buổi phụ đạo phải có ít nhất 1 học sinh.";
    if (newPolicy && ["phudao", "chambai"].includes(draft.sessionType) && !(draft.policy.lesson_content ?? "").trim())
      return draft.sessionType === "phudao" ? "Ghi tên bài / nội dung buổi phụ đạo." : "Ghi tên bài / đề đã chấm.";
    if (newPolicy && draft.sessionType === "phudao" && draft.phudaoStudentIds.length !== draft.phudaoStudents.length)
      return "Chọn từng học sinh trong danh sách lớp (học sinh chưa có tài khoản thì đăng ký trước).";
    if (needsTime && (!draft.startTime || !draft.endTime)) return "Chọn giờ bắt đầu và kết thúc.";
    if (needsTime && draft.startTime && draft.endTime && draft.endTime <= draft.startTime)
      return "Giờ kết thúc phải sau giờ bắt đầu.";
    if (draft.sessionType === "lop" && !draft.errorNote.trim())
      return "Buổi lên lớp bắt buộc phải ghi lỗi sai lặp lại của lớp.";
    if (draft.sessionType === "chambai" && !(Number(draft.papersGraded) > 0))
      return "Nhập số bài đã chấm.";
    if (draft.sessionType === "video") {
      if (!draft.videoUrl.trim()) return "Dán link video đã đăng.";
      if (!draft.videoTier) return "Chọn loại video: đơn giản hay dựng kỹ.";
    }
    return null;
  }, [draft, needsTime, newPolicy, demo]);

  async function submit() {
    if (validationError) {
      toast("error", validationError);
      return;
    }
    setSubmitting(true);
    try {
      if (demo) {
        toast("success", "Chế độ giả lập — form chạy đúng như thật nhưng không lưu gì vào hệ thống.");
      } else {
        const sessionId = await createSession({
          ...(newPolicy && ["lop", "phudao"].includes(draft.sessionType) ? { policy: { ...draft.policy, followups: draft.phudaoStudents.map(student => draft.policy.followups.find(f=>f.student===student) ?? {student,lesson:'',difficulty:''}) } } : {}),
          ...(newPolicy && draft.sessionType === "chambai" ? { policy: { lesson_content: (draft.policy.lesson_content ?? "").trim() } } : {}),
          assistant_id: assistant.id,
          work_date: draft.workDate,
          session_type: draft.sessionType,
          class_label: draft.classLabel.trim() || null,
          start_time: needsTime ? draft.startTime : null,
          end_time: needsTime ? draft.endTime : null,
          student_touches: draft.sessionType === "lop" ? (newPolicy ? Number(draft.touchCount) : draft.touchNames.length) : null,
          touch_names: draft.sessionType === "lop" ? draft.touchNames : [],
          error_note: draft.sessionType === "lop" ? draft.errorNote.trim() : null,
          homework_given: draft.sessionType === "phudao" ? draft.homeworkGiven.trim() || null : null,
          student_recap_ok: draft.sessionType === "phudao" && !newPolicy ? draft.studentRecapOk : null,
        phudao_students: draft.sessionType === "phudao" ? draft.phudaoStudents : [],
          phudao_student_ids: draft.sessionType === "phudao" ? draft.phudaoStudentIds : [],
          class_id: selectedClassId,
          slot_id: draft.sessionType === "phudao" ? linkedSlot?.id ?? null : null,
          papers_graded: draft.sessionType === "chambai" ? Number(draft.papersGraded) : null,
          video_url: draft.sessionType === "video" ? draft.videoUrl.trim() : null,
          video_tier: draft.sessionType === "video" ? draft.videoTier : null,
          published_at:
            draft.sessionType === "video" && draft.publishedAt
              ? new Date(`${draft.publishedAt}T12:00:00`).toISOString()
              : null,
          topic_source_id: draft.sessionType === "video" ? topicSourceId : null,
          note: draft.note.trim() || null,
        });
        if (draft.sessionType === "phudao") {
          // Ghi "buổi này đã dạy phần nào cho em nào" -> mục cần phụ đạo chuyển sang
          // "đã phụ đạo". Lỗi ở bước này không được làm mất buổi công vừa ghi.
          const items: CoverageInput[] = draft.phudaoStudentIds.flatMap((studentId) =>
            (draft.phudaoCoverage[studentId] ?? []).map((topicId) => ({ studentId, topicId })),
          );
          try {
            await saveSessionCoverage(sessionId, items);
          } catch {
            toast("error", "Đã ghi buổi, nhưng chưa lưu được phần đã phụ đạo. Vui lòng báo giáo viên.");
          }
        }
        toast("success", "Đã ghi buổi làm việc — chờ giáo viên duyệt.");
      }
      setJustSaved(true);
      try {
        window.localStorage.removeItem(draftKey);
      } catch {}
      const type = draft.sessionType;
      setDraft({ ...emptyDraft(), sessionType: type });
      setLinkedSlot(null);
      setSlotNote(null);
      setTopicSourceId(null);
      setTopicInfo(null);
    } catch (error) {
      toast("error", error instanceof Error ? error.message : "Không lưu được, thử lại.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="pb-28">
      <div className="mb-5 flex gap-2 overflow-x-auto pb-1">
        {TYPE_OPTIONS.filter(o => o.value !== "hanhchinh").map(({ value, label, icon: Icon }) => (
          <button
            key={value}
            type="button"
            onClick={() => patch({ sessionType: value })}
            className={`flex shrink-0 items-center gap-2 rounded-2xl border px-4 py-3 text-sm font-bold transition ${
              draft.sessionType === value
                ? "border-blue-500 bg-blue-600 text-white"
                : "border-white/10 bg-white/5 text-slate-300"
            }`}
          >
            <Icon size={16} />
            {label}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-5">
        {draft.sessionType === "video" && topicInfo && (
          <div className="rounded-2xl border border-amber-400/30 bg-amber-500/10 p-4 text-sm text-amber-100">
            <p className="font-bold">Đề tài từ buổi {topicInfo.work_date}{topicInfo.class_label ? ` · ${topicInfo.class_label}` : ""}</p>
            <p className="mt-1 text-amber-200/90">{topicInfo.error_note}</p>
          </div>
        )}

        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-400">
            Ngày
          </label>
          <input
            type="date"
            value={draft.workDate}
            onChange={(e) => patch({ workDate: e.target.value })}
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white"
          />
        </div>

        {draft.sessionType !== "video" && draft.sessionType !== "hanhchinh" && (
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-400">
              Lớp
            </label>
            {/* Buổi lên lớp/chấm bài chọn trong danh sách lớp được phân công để tên lớp
                không bị phân mảnh ("12A2" vs "12 A2"); chưa được gán lớp nào thì gõ tay. */}
            {myClasses.length > 0 ? (
              <select
                value={draft.classLabel}
                onChange={(e) => patch({ classLabel: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-panel px-4 py-3 text-white"
              >
                <option value="">Chọn lớp…</option>
                {myClasses.map((item) => (
                  <option key={item.class_id} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>
            ) : (
              <input
                value={draft.classLabel}
                onChange={(e) => patch({ classLabel: e.target.value })}
                placeholder="12A2"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-500"
              />
            )}
          </div>
        )}

        {needsTime && (
          <>
            <TimeChips label="Giờ bắt đầu" value={draft.startTime} onChange={(t) => patch({ startTime: t })} />
            <TimeChips label="Giờ kết thúc" value={draft.endTime} onChange={(t) => patch({ endTime: t })} />
            {!timeValid && draft.startTime && draft.endTime && (
              <p className="-mt-3 text-xs font-medium text-red-300">Giờ kết thúc phải sau giờ bắt đầu.</p>
            )}
          </>
        )}

        {draft.sessionType === "lop" && (
          <>
            {newPolicy && <label className="block text-sm text-slate-300">Số lượt tiếp xúc (mục tiêu 12 lượt/buổi)<input type="number" min="0" step="1" value={draft.touchCount} onChange={e=>patch({touchCount:e.target.value})} className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white"/><span className="mt-1 block text-xs text-slate-400">Một học sinh được giúp 3 lần tính 3 lượt. Danh sách tên bên dưới chỉ để đối chiếu.</span></label>}
            <NameChipsInput
              label="Học sinh đã hỗ trợ"
              names={draft.touchNames}
              onChange={(n) => patch({ touchNames: n })}
              target={newPolicy ? undefined : TOUCH_TARGET}
            />
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-400">
                Lỗi sai lặp lại của lớp <span className="text-red-400">*</span>
              </label>
              <textarea
                value={draft.errorNote}
                onChange={(e) => patch({ errorNote: e.target.value })}
                rows={3}
                placeholder="Ví dụ: sai dấu khi chuyển vế, nhầm công thức chu kỳ…"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-500"
              />
            </div>
          </>
        )}

        {draft.sessionType === "phudao" && (
          <>
            {(linkedSlot || slotNote) && (
              <div className="rounded-xl border border-blue-400/30 bg-blue-500/10 p-3 text-sm text-slate-200">
                {linkedSlot && (
                  <p>
                    Phiếu của buổi {linkedSlot.workDate.split("-").reverse().join("/")} · {linkedSlot.startTime.slice(0, 5)}–
                    {linkedSlot.endTime.slice(0, 5)}. Chỉ ghi được học sinh đã đăng ký và được điểm danh có mặt.
                  </p>
                )}
                {slotNote && <p className="text-amber-200">{slotNote}</p>}
              </div>
            )}
            <PhudaoPlanner
              assistantId={demo ? null : assistant.id}
              slotId={linkedSlot?.id ?? null}
              classId={selectedClassId}
              grade={selectedClassName ? classGrade(selectedClassName) : null}
              students={pickedStudents}
              onChange={setPickedStudents}
              coverage={draft.phudaoCoverage}
              onCoverageChange={(phudaoCoverage) => patch({ phudaoCoverage })}
              demo={demo}
              badge={`hệ số ×${formatMultiplier(newPolicy ? tutoringFactor(draft.phudaoStudents.length, draft.workDate) ?? 0 : phudaoMultiplier(draft.phudaoStudents.length))}`}
            />
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-400">
                Các câu đã giao
              </label>
              <textarea
                value={draft.homeworkGiven}
                onChange={(e) => patch({ homeworkGiven: e.target.value })}
                rows={2}
                placeholder="Bài 5, 6, 7 trang 42…"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-500"
              />
            </div>
            <TaAssignHomework
              classId={selectedClassId}
              students={pickedStudents}
              taughtTopicIds={Array.from(new Set(Object.values(draft.phudaoCoverage).flat()))}
              demo={demo}
            />
            {!newPolicy && (
              <button
                type="button"
                onClick={() => patch({ studentRecapOk: !draft.studentRecapOk })}
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5"
              >
                <span className="text-sm font-medium text-white">Học sinh tự trình bày lại được</span>
                <span
                  className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
                    draft.studentRecapOk ? "bg-emerald-500" : "bg-white/15"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-transform ${
                      draft.studentRecapOk ? "translate-x-5" : "translate-x-0.5"
                    }`}
                  />
                </span>
              </button>
            )}
          </>
        )}

        {newPolicy && ["lop", "phudao"].includes(draft.sessionType) && <PolicySessionFields type={draft.sessionType} value={draft.policy} onChange={policy=>patch({policy})} students={draft.phudaoStudents}/>}

        {draft.sessionType === "chambai" && newPolicy && (
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-400">
              Tên bài / đề đã chấm <span className="text-red-400">*</span>
            </label>
            <textarea
              value={draft.policy.lesson_content ?? ""}
              onChange={(e) => patch({ policy: { ...draft.policy, lesson_content: e.target.value } })}
              rows={2}
              placeholder="Ví dụ: đề kiểm tra 15 phút Bài 15 – Lực ma sát, lớp 10"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-500"
            />
          </div>
        )}

        {draft.sessionType === "chambai" && (
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-400">
              Số bài đã chấm
            </label>
            <input
              type="number"
              inputMode="numeric"
              min={0}
              value={draft.papersGraded}
              onChange={(e) => patch({ papersGraded: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 font-mono text-white tabular-nums"
            />
          </div>
        )}

        {draft.sessionType === "video" && (
          <>
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-400">
                Link video đã đăng
              </label>
              <input
                value={draft.videoUrl}
                onChange={(e) => patch({ videoUrl: e.target.value })}
                placeholder="https://www.tiktok.com/@..."
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-500"
              />
            </div>
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">Loại video</p>
              <div className="flex gap-2">
                {(
                  [
                    ["don_gian", "Đơn giản"],
                    ["dung_ky", "Dựng kỹ"],
                  ] as [TaVideoTier, string][]
                ).map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => patch({ videoTier: value })}
                    className={`flex-1 rounded-xl border px-4 py-3 text-sm font-bold transition ${
                      draft.videoTier === value
                        ? "border-blue-500 bg-blue-600 text-white"
                        : "border-white/10 bg-white/5 text-slate-300"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-400">
                Ngày đăng
              </label>
              <input
                type="date"
                value={draft.publishedAt}
                onChange={(e) => patch({ publishedAt: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white"
              />
            </div>
          </>
        )}

        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-400">
            Ghi chú thêm (không bắt buộc)
          </label>
          <textarea
            value={draft.note}
            onChange={(e) => patch({ note: e.target.value })}
            rows={2}
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white"
          />
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#05070B]/95 p-4 backdrop-blur-md">
        <div className="mx-auto flex max-w-lg gap-2">
          <button
            type="button"
            disabled={submitting || !!validationError}
            onClick={submit}
            className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-blue-600 py-4 text-base font-bold text-white transition disabled:cursor-not-allowed disabled:opacity-40"
          >
            {submitting ? (
              <Loader2 size={18} className="animate-spin" />
            ) : justSaved ? (
              <Check size={18} />
            ) : null}
            {submitting ? "Đang lưu…" : justSaved ? "Đã lưu — Ghi buổi tiếp theo" : "Lưu buổi"}
          </button>
          {justSaved && (
            <Link
              href="/tro-giang"
              className="flex shrink-0 items-center justify-center rounded-2xl border border-white/15 px-5 text-sm font-bold text-slate-200"
            >
              Về trang chính
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
