"use client";

import LateNightNudge from "@/components/rank/LateNightNudge";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { BookOpen, ChevronRight, ClipboardList, Flame, Trophy } from "lucide-react";
import type { Profile } from "@/components/auth/AuthProvider";
import AvatarUploader from "@/components/account/AvatarUploader";
import type { SchoolClass } from "@/features/exams/types";
import type { Chapter, Lesson } from "@/features/lessons/types";
import { expandClassIdsByGrade, fetchMyClassIds } from "@/services/classes";
import { visibleTo } from "@/services/content";
import { useToast } from "@/components/ui/Toast";
import PwaInstallCard from "@/components/pwa/PwaInstallCard";
import { LazyErrorBoundary } from "@/components/ui/LazyErrorBoundary";
import TodayCard from "@/components/dashboard/TodayCard";
import CuriosityCard from "@/components/dashboard/CuriosityCard";
import TutoringSection, { liveExitWindows } from "@/components/dashboard/TutoringSection";
import SlotTopicPicker from "@/components/results/SlotTopicPicker";
import { rankNextSteps, shouldOfferRetry } from "@/features/learning/next-steps";
import { currentExamSeason, gradeFromClassName } from "@/features/learning/exam-season";
import { fetchClassTrapOverview, type ClassTrapOverview } from "@/services/class-traps";
import { fetchMyOpenExamAttempts, type MyOpenExamAttempt } from "@/services/progress";
import { fetchMyPendingHomework, type PendingHomework } from "@/services/ta-homework";
import { getMyReviewState, type MyReviewState } from "@/services/review-session";
import CatchupCard from "@/components/results/CatchupCard";
import EntryDiagnosticCard from "@/components/results/EntryDiagnosticCard";
import QuickPractice, { type QuickPracticeRequest } from "@/components/mastery/QuickPractice";
import {
  fetchMyProgressMarks,
  summarizeLessonProgress,
  type LessonProgressSummary,
  type LessonWithItemRefs,
  type MyProgressMarks,
} from "@/services/lessons";
import { fetchChaptersStatic, fetchClassesStatic, fetchLessonsStatic } from "@/services/static-content";
import {
  fetchClassAssessments,
  fetchMyAlert,
  KIND_LABEL,
  fetchMyScoreHistory,
  type ClassAssessment,
  type ScorePoint,
  type StudentAlert,
} from "@/services/analytics";
import RankAvatarFrame from "@/components/rank/RankAvatarFrame";
import WornTitle from "@/components/rank/WornTitle";
import type { RankStatus } from "@/features/rank/types";
import { fetchMyRankStatus, fetchMyStreakDays, type StreakDay } from "@/services/rank";
import { fetchMyWeakestTopics, type WeakTopic } from "@/services/mastery";
import WelcomeBackDialog from "@/components/dashboard/WelcomeBackDialog";
import {
  ACTIVE_NEED_STATUSES,
  nextExitAttemptAt,
  cancelRegistration,
  fetchMyExitAttempts,
  fetchMyOpenExitWindows,
  fetchMyNeeds,
  fetchMyRegistrations,
  fetchMyRegistrationTopics,
  fetchMyWaitlist,
  joinWaitlist,
  leaveWaitlist,
  type WaitlistPosition,
  fetchUpcomingSlots,
  needLabel,
  registerForSlot,
  type ExitWindow,
  type TutoringNeed,
  type TutoringSlot,
} from "@/services/tutoring";
import TutoringExitQuiz from "@/components/results/TutoringExitQuizLazy";
import { setTodayBadge } from "@/lib/today-badge";

// Mạng nhện năng lực: khối SVG + RPC riêng, tải trễ để không chặn phần đầu trang (AGENTS: khối nặng ở trang HS dùng dynamic).
const ChapterMasteryRadar = dynamic(() => import("@/components/results/ChapterMasteryRadar"), { ssr: false });

const LAST_LESSON_KEY = "thachlab-last-secondary-lesson";

function HeroStats({ rank, weekGain }: { rank: RankStatus | null | undefined; weekGain: number | null }) {
  const next = rank?.next;
  if (!rank?.season && weekGain === null) return null;
  return (
    <div className="relative mt-4 space-y-3 sm:mt-5">
      {next && rank && (
        <div>
          <div className="flex items-center justify-between gap-3 text-[13px] text-ink">
            <span className="flex items-center gap-1.5">
              <Trophy size={14} className="shrink-0 text-primary" aria-hidden />
              Còn <b className="text-ink">{next.rp_needed} RP</b> nữa là lên {next.name}
            </span>
            <Link href="/lop-hoc/xep-hang" className="-my-3 inline-flex min-h-11 shrink-0 items-center gap-0.5 text-primary hover:underline">
              Xếp hạng <ChevronRight size={14} />
            </Link>
          </div>
          <div className="mt-1 h-2 overflow-hidden rounded-full bg-surface-2">
            <div
              className="h-full rounded-full bg-primary"
              style={{ width: `${Math.max(3, Math.min(100, Math.round((100 * rank.rp) / Math.max(1, rank.rp + next.rp_needed))))}%` }}
            />
          </div>
        </div>
      )}
      {weekGain !== null && (
        <p className="border-t border-line pt-3 text-[13px] text-ink">
          Tiến bộ so với tuần trước:{" "}
          <b className="text-ok">{weekGain > 0 ? `+${String(weekGain).replace(".", ",")} điểm` : "giữ vững phong độ"}</b>
        </p>
      )}
    </div>
  );
}

export default function ThptStudentHome({
  profile,
  studentId,
  classId,
  className,
}: {
  profile: Profile | null;
  email?: string;
  studentId: string;
  classId: number;
  className: string;
  onSignOut: () => void;
}) {
  const toast = useToast();
  const [classes, setClasses] = useState<SchoolClass[] | null>(null);
  const [chapters, setChapters] = useState<Chapter[] | null>(null);
  const [lessons, setLessons] = useState<LessonWithItemRefs[] | null>(null);
  const [progressMarks, setProgressMarks] = useState<MyProgressMarks | null>(null);
  const [scores, setScores] = useState<ScorePoint[]>([]);
  const [rank, setRank] = useState<RankStatus | null | undefined>(undefined);
  const [streakDays, setStreakDays] = useState<StreakDay[] | null>(null);
  // undefined = đang tải; [] = không có / RPC chưa chạy. Một lần tải, dùng cho cả thẻ "Hôm nay" lẫn thẻ kỹ năng yếu.
  const [weakTopics, setWeakTopics] = useState<WeakTopic[] | undefined>(undefined);
  const [alert, setAlert] = useState<StudentAlert | null>(null);
  const [scoresLoaded, setScoresLoaded] = useState(false);
  const [lastLessonId, setLastLessonId] = useState(0);
  // Danh mục lớp/chương/bài đã về (kể cả lỗi) — trước đó chưa biết "bài kế" nên chưa vẽ việc hôm nay, tránh chớp "Ôn lại".
  const [catalogLoaded, setCatalogLoaded] = useState(false);

  const [practice, setPractice] = useState<QuickPracticeRequest | null>(null);
  const [needs, setNeeds] = useState<TutoringNeed[]>([]);
  const [slots, setSlots] = useState<TutoringSlot[]>([]);
  const [myRegistrations, setMyRegistrations] = useState<Set<number>>(new Set());
  const [myRegTopics, setMyRegTopics] = useState<Map<number, string[]>>(new Map());
  const [myWaitlist, setMyWaitlist] = useState<Map<number, WaitlistPosition>>(new Map());
  const [busySlotId, setBusySlotId] = useState<number | null>(null);
  const [pickerSlot, setPickerSlot] = useState<TutoringSlot | null>(null);
  const [lastExitAttempt, setLastExitAttempt] = useState<Map<number, string>>(new Map());
  const [pendingHomework, setPendingHomework] = useState<PendingHomework[]>([]);
  const [homeworkLoaded, setHomeworkLoaded] = useState(false);
  const [openAttempts, setOpenAttempts] = useState<MyOpenExamAttempt[]>([]);
  const [reviewState, setReviewState] = useState<MyReviewState | null>(null);
  const [reviewLoaded, setReviewLoaded] = useState(false);
  // Đề kiểm tra lớp đã giao (17/10/2026: quay lại thẻ Hôm nay khi em chưa làm). null = đang tải.
  const [assessments, setAssessments] = useState<ClassAssessment[] | null>(null);
  // Bẫy của lớp: chỉ tải trong mùa thi (một RPC, cùng lúc với các lời gọi khác) — ngày thường thẻ không gợi bẫy nên không tốn round-trip.
  const [classTrap, setClassTrap] = useState<ClassTrapOverview | null | undefined>(undefined);
  const [quizNeed, setQuizNeed] = useState<TutoringNeed | null>(null);
  // Bài kiểm tra cuối buổi do trợ giảng mở: cửa sổ còn mở + các lượt em đã làm trong từng cửa sổ.
  const [openWindows, setOpenWindows] = useState<ExitWindow[]>([]);
  const [windowDone, setWindowDone] = useState<Set<string>>(new Set());
  const [quizWindow, setQuizWindow] = useState<ExitWindow | null>(null);
  const [nowMs, setNowMs] = useState(() => Date.now());
  useEffect(() => {
    if (openWindows.length === 0) return;
    const t = window.setInterval(() => setNowMs(Date.now()), 15_000);
    return () => window.clearInterval(t);
  }, [openWindows.length]);

  useEffect(() => {
    // Ưu tiên file tĩnh /data/catalog.json; Supabase đối chiếu ngầm, có khác thì setter được gọi lại.
    Promise.all([fetchClassesStatic(setClasses), fetchChaptersStatic(setChapters), fetchLessonsStatic(setLessons)])
      .then(([cs, chs, ls]) => {
        setLastLessonId(Number(window.localStorage.getItem(LAST_LESSON_KEY)) || 0);
        setClasses(cs);
        setChapters(chs);
        setLessons(ls);
      })
      .catch(() => undefined)
      .finally(() => setCatalogLoaded(true));
  }, []);

  useEffect(() => {
    fetchMyScoreHistory(studentId)
      .then(setScores)
      .catch(() => setScores([]))
      .finally(() => setScoresLoaded(true));
    // dấu "đã học" không phụ thuộc lớp/chương/bài → tải ngay, tiến độ tính ở client khi đủ dữ liệu
    fetchMyProgressMarks(studentId).then(setProgressMarks).catch(() => setProgressMarks(null));
    fetchMyAlert(studentId).then(setAlert).catch(() => setAlert(null));
    fetchMyRankStatus().then(setRank).catch(() => setRank(null));
    fetchMyStreakDays().then(setStreakDays);
    fetchMyWeakestTopics(3).then(setWeakTopics).catch(() => setWeakTopics([]));
    // BTVN trợ giảng giao riêng: chạy song song với các truy vấn trên; lỗi thì thẻ Hôm nay chỉ thiếu việc này.
    fetchMyPendingHomework().then(setPendingHomework).catch(() => setPendingHomework([])).finally(() => setHomeworkLoaded(true));
    // Bài kiểm tra em đang làm dở (đồng hồ tạm dừng khi thoát): việc đầu tiên của thẻ Hôm nay.
    fetchMyOpenExamAttempts(studentId).then(setOpenAttempts);
    // Buổi ôn tập theo chặng của lớp (ôn ở nhà / trên lớp): lỗi thì thẻ Hôm nay chỉ thiếu việc này.
    getMyReviewState(null).then(setReviewState).catch(() => setReviewState(null)).finally(() => setReviewLoaded(true));
  }, [studentId]);

  function reloadTutoring() {
    fetchMyNeeds(studentId)
      .then((rows) => {
        const active = rows.filter((n) => ACTIVE_NEED_STATUSES.includes(n.status));
        setNeeds(active);
        fetchMyExitAttempts(studentId, active.map((n) => n.id))
          .then((attempts) => {
            const last = new Map<number, string>();
            for (const a of attempts) {
              const prev = last.get(a.tutoringNeedId);
              if (!prev || a.createdAt > prev) last.set(a.tutoringNeedId, a.createdAt);
            }
            setLastExitAttempt(last);
            setWindowDone(
              new Set(attempts.filter((a) => a.windowId).map((a) => `${a.windowId}|${a.tutoringNeedId}`)),
            );
          })
          .catch(() => setLastExitAttempt(new Map()));
      })
      .catch(() => setNeeds([]));
    fetchMyOpenExitWindows().then(setOpenWindows).catch(() => setOpenWindows([]));
    fetchUpcomingSlots(classId).then(setSlots).catch(() => setSlots([]));
    fetchMyRegistrations(studentId).then((ids) => setMyRegistrations(new Set(ids))).catch(() => setMyRegistrations(new Set()));
    fetchMyRegistrationTopics(studentId).then(setMyRegTopics).catch(() => setMyRegTopics(new Map()));
    fetchMyWaitlist(studentId)
      .then((rows) => setMyWaitlist(new Map(rows.map((r) => [r.slotId, r]))))
      .catch(() => setMyWaitlist(new Map()));
  }
  useEffect(reloadTutoring, [studentId, classId]);
  // Cùng nguồn với khối "Cần chú ý" ở trang Kết quả (mọi lớp em đang học, không giới hạn ngày) để hai chỗ không nói khác nhau.
  useEffect(() => {
    fetchMyClassIds(studentId)
      .then((ids) => Promise.all((ids.length ? ids : [classId]).map((id) => fetchClassAssessments(id))))
      .then((lists) => setAssessments(lists.flat()))
      .catch(() => setAssessments([]));
  }, [studentId, classId]);

  const season = useMemo(
    () => currentExamSeason(new Date(nowMs), gradeFromClassName(classes?.find((c) => c.id === classId)?.name)),
    [nowMs, classes, classId],
  );
  const inSeason = season !== null;
  useEffect(() => {
    if (!inSeason) return;
    fetchClassTrapOverview().then(setClassTrap).catch(() => setClassTrap(null));
  }, [inSeason, studentId]);
  const classTrapInput = useMemo(() => {
    if (!inSeason || !classTrap || classTrap.class_total === 0) return null;
    const mine = classTrap.sets.reduce((sum, st) => sum + Math.max(0, st.total - st.my_cleared), 0);
    return { mine, total: classTrap.class_total, classCleared: classTrap.class_cleared };
  }, [inSeason, classTrap]);

  const classChapters = useMemo(() => {
    if (!classes || !chapters) return null;
    const visibleClassIds = expandClassIdsByGrade([classId], classes);
    return chapters.filter((chapter) => visibleTo(chapter.classIds, visibleClassIds));
  }, [classes, chapters, classId]);

  const classLessons = useMemo(() => {
    if (!classChapters || !lessons) return null;
    const order = new Map(classChapters.map((chapter, index) => [chapter.id, index]));
    return lessons
      .filter((lesson) => order.has(lesson.chapter_id))
      .sort(
        (a, b) =>
          (order.get(a.chapter_id) ?? 0) - (order.get(b.chapter_id) ?? 0) ||
          a.sort_order - b.sort_order,
      );
  }, [classChapters, lessons]);

  const progress = useMemo(
    (): Map<number, LessonProgressSummary> =>
      classLessons && progressMarks ? summarizeLessonProgress(classLessons, progressMarks) : new Map(),
    [classLessons, progressMarks],
  );

  const nextLesson = useMemo(() => {
    if (!classLessons?.length) return null;
    const unfinished = (lesson: Lesson) => {
      const summary = progress.get(lesson.id);
      const total = summary?.total ?? lesson.itemCount;
      return total === 0 || (summary?.completed ?? 0) < total;
    };
    return (
      classLessons.find((lesson) => lesson.id === lastLessonId && unfinished(lesson)) ??
      classLessons.find(unfinished) ??
      null
    );
  }, [classLessons, progress, lastLessonId]);

  const nextChapter = classChapters?.find((chapter) => chapter.id === nextLesson?.chapter_id) ?? null;
  // "Tiến bộ so với tuần trước" (thay Điểm TB, thầy chốt 8/10/2026): điểm TB 7 ngày qua so với 7 ngày trước đó.
  // Chỉ hiện khi tăng hoặc bằng và cả hai tuần đều có bài — điểm giảm thì không khoe số (L4, không so sánh làm nản).
  const weekGain = useMemo(() => {
    const now = nowMs;
    const DAY = 86_400_000;
    const avg = (from: number, to: number) => {
      const xs = scores.filter((p) => {
        const t = new Date(p.at).getTime();
        return t >= from && t < to;
      });
      return xs.length ? { mean: xs.reduce((sum, p) => sum + p.score, 0) / xs.length, n: xs.length } : null;
    };
    const cur = avg(now - 7 * DAY, now + DAY);
    const prev = avg(now - 14 * DAY, now - 7 * DAY);
    if (!cur || !prev) return null;
    const diff = Math.round((cur.mean - prev.mean) * 10) / 10;
    return diff >= 0 ? diff : null;
  }, [scores, nowMs]);
  // Bài đã làm nhưng chưa đạt — gợi ý làm lại khi không còn bài nào tồn đọng.
  const retryExam = useMemo(() => {
    const worst = new Map<number, ScorePoint>();
    for (const point of scores) {
      const cur = worst.get(point.examId);
      if (!cur || point.score > cur.score) worst.set(point.examId, point); // điểm tốt nhất của đề
    }
    // Chỉ đề ở vùng giữa (shouldOfferRetry): điểm quá thấp thì việc đúng là ôn lý thuyết/kỹ năng yếu, không phải làm lại đề.
    return [...worst.values()].filter((p) => shouldOfferRetry(p.score)).sort((a, b) => a.score - b.score)[0] ?? null;
  }, [scores]);

  // Kỹ năng yếu nhất (chỉ khi bài chứa nó có trong lớp để dựng được liên kết) và bài đã học xong gần nhất (để ôn cách quãng).
  const weakList = useMemo(
    () =>
      (weakTopics ?? []).flatMap((t) => {
        const lesson = classLessons?.find((l) => l.id === t.lessonId);
        return lesson
          ? [{ topicId: t.topicId, topicName: t.topicName, lessonId: t.lessonId, lessonTitle: t.lessonTitle, chapterId: lesson.chapter_id, pct: t.pct }]
          : [];
      }),
    [weakTopics, classLessons],
  );
  const reviewLesson = useMemo(() => {
    if (!classLessons) return null;
    const done = classLessons.filter((l) => {
      const summary = progress.get(l.id);
      return summary && summary.total > 0 && summary.completed >= summary.total;
    });
    const last = done[done.length - 1];
    return last ? { id: last.id, chapterId: last.chapter_id, title: last.title } : null;
  }, [classLessons, progress]);

  // Đề lớp đã giao mà em chưa làm, mới giao trước — đúng danh sách "Cần chú ý" ở trang Kết quả (17/10/2026: bỏ cửa sổ 21 ngày
  // vì trang Kết quả báo "còn 1 bài chưa làm" mà thẻ Hôm nay im lặng). rankNextSteps chỉ lấy tối đa 2 đề.
  const assignedTodo = useMemo(() => {
    if (!assessments) return [];
    const done = new Set(scores.map((p) => p.examId));
    const seen = new Set<number>();
    return assessments
      .filter((a) => {
        // Đề đã xoá/ẩn với em (RLS trả exams = null → "(Đề đã xóa)") thì không bày ra.
        if (!a.examTitleKnown || done.has(a.examId) || seen.has(a.examId)) return false;
        seen.add(a.examId);
        return true;
      })
      .map((a) => ({ examId: a.examId, examTitle: a.examTitle, publishedAt: a.publishedAt, kindLabel: KIND_LABEL[a.kind] ?? "" }));
  }, [assessments, scores]);
  const doneToday = useMemo(() => {
    const start = new Date(nowMs);
    start.setHours(0, 0, 0, 0);
    return scores.filter((p) => new Date(p.at).getTime() >= start.getTime()).length;
  }, [scores, nowMs]);

  // Buổi ôn còn mở và em chưa qua hết chặng thì thành việc hôm nay.
  const reviewSession = useMemo(() => {
    const r = reviewState;
    if (!r || r.status === "finished") return null;
    const passed = r.stages.filter((st) => st.mine?.state === "passed").length;
    if (r.mode === "self") {
      if (passed >= r.stages.length) return null;
      return { mode: "self" as const, title: r.title, dueAt: r.due_at ?? null, passed, total: r.stages.length, stage: 0 };
    }
    if (r.current_stage < 0 || r.stages[r.current_stage]?.mine?.state === "passed") return null;
    return { mode: "live" as const, title: r.title, dueAt: null, passed, total: r.stages.length, stage: r.current_stage + 1 };
  }, [reviewState]);

  const nextSteps = useMemo(
    () =>
      rankNextSteps({
        resume: openAttempts[0] ?? null,
        session: reviewSession,
        assigned: assignedTodo,
        homework: pendingHomework.map((h) => ({ examId: h.examId, examTitle: h.examTitle, dueAt: h.dueAt, note: h.note })),
        need: needs[0] ? { id: needs[0].id, label: needLabel(needs[0]) } : null,
        needAvailableAt: needs[0] ? nextExitAttemptAt(lastExitAttempt.get(needs[0].id), nowMs) : null,
        retryExam,
        nextLesson: nextLesson
          ? {
              id: nextLesson.id,
              chapterId: nextLesson.chapter_id,
              title: nextLesson.title,
              chapterTitle: nextChapter?.title,
              completed: progress.get(nextLesson.id)?.completed,
              total: progress.get(nextLesson.id)?.total ?? nextLesson.itemCount,
            }
          : null,
        weak: weakList,
        reviewLesson,
        season,
        classTrap: classTrapInput,
      }),
    [openAttempts, reviewSession, assignedTodo, pendingHomework, needs, lastExitAttempt, nowMs, retryExam, nextLesson, nextChapter, progress, weakList, reviewLesson, season, classTrapInput],
  );

  // Thẻ "Hôm nay em làm gì": chỉ việc thích ứng theo hồ sơ em (rankNextSteps). Việc đầu là nút nổi duy nhất của trang (B2, L5);
  // tối đa 3 lựa chọn khác (N2). Chờ đủ điểm + kỹ năng yếu + danh mục mới vẽ (tránh chớp "Ôn lại").
  const attentionReady = scoresLoaded && catalogLoaded && homeworkLoaded && reviewLoaded && assessments !== null && weakTopics !== undefined && (!inSeason || classTrap !== undefined);
  const todaySteps = attentionReady ? nextSteps : [];
  const primaryStep = todaySteps[0] ?? null;
  const secondarySteps = todaySteps.slice(1);
  const alertText =
    attentionReady && alert && alert.kind !== "missed_assessment"
      ? alert.kind === "exam_violation"
        ? "Bài kiểm tra gần đây bị ghi nhận rời màn hình nhiều lần — trợ giảng sẽ kiểm tra lại kiến thức."
        : "Điểm kiểm tra đang thấp — trợ giảng sẽ liên hệ sắp lịch phụ đạo."
      : null;
  const showToday = attentionReady && (primaryStep !== null || alertText !== null);

  // Chấm đỏ ở nút "Hôm nay" của thanh đáy: chỉ cập nhật khi đã tải đủ dữ liệu (tránh chớp tắt).
  useEffect(() => {
    if (attentionReady) setTodayBadge(studentId, showToday);
  }, [attentionReady, showToday, studentId]);

  const liveWindows = liveExitWindows(openWindows, needs, nowMs);
  const showTutoring = needs.length > 0 || slots.length > 0 || liveWindows.length > 0;

  async function toggleRegistration(slot: TutoringSlot) {
    setBusySlotId(slot.id);
    try {
      if (myRegistrations.has(slot.id)) {
        await cancelRegistration(slot.id, studentId);
        toast("info", "Đã huỷ đăng ký.");
      } else if (myWaitlist.has(slot.id)) {
        await leaveWaitlist(slot.id, studentId);
        toast("info", "Đã rời hàng chờ.");
      } else {
        // Đăng ký/vào hàng chờ phải chọn chủ đề trước (14/10/2026) → mở khung chọn, xác nhận ở confirmSlotTopics.
        setPickerSlot(slot);
        return;
      }
      reloadTutoring();
    } catch (e) {
      toast("error", e instanceof Error ? e.message : "Chưa thực hiện được. Vui lòng thử lại.");
    } finally {
      setBusySlotId(null);
    }
  }

  async function confirmSlotTopics(topicIds: number[]) {
    const slot = pickerSlot;
    if (!slot) return;
    setBusySlotId(slot.id);
    try {
      if (slot.registeredCount >= slot.capacity) {
        await joinWaitlist(slot.id, studentId, topicIds);
        toast("success", "Đã vào hàng chờ. Khi có học sinh huỷ hoặc trợ giảng mở thêm lượt, sẽ được xếp vào tự động.");
      } else {
        await registerForSlot(slot.id, studentId, topicIds);
        toast("success", "Đã đăng ký buổi phụ đạo, trợ giảng đã được báo chủ đề đã chọn.");
      }
      setPickerSlot(null);
      reloadTutoring();
    } catch (e) {
      toast("error", e instanceof Error ? e.message : "Chưa thực hiện được. Vui lòng thử lại.");
    } finally {
      setBusySlotId(null);
    }
  }

  return (
    <div className="space-y-4 sm:space-y-5">
      {pickerSlot && (
        <SlotTopicPicker
          slot={pickerSlot}
          classId={pickerSlot.classId}
          suggestedTopicIds={needs.map((n) => n.topicId)}
          waitlist={pickerSlot.registeredCount >= pickerSlot.capacity}
          busy={busySlotId === pickerSlot.id}
          onConfirm={confirmSlotTopics}
          onClose={() => setPickerSlot(null)}
        />
      )}
      <LateNightNudge />
      <section className="relative overflow-hidden rounded-2xl border border-line bg-panel p-4 sm:rounded-3xl sm:p-7">
        <div className="relative flex items-center gap-4">
          <RankAvatarFrame status={rank} size={72}>
            <AvatarUploader studentId={studentId} url={profile?.avatar_url} name={profile?.full_name} size={72} />
          </RankAvatarFrame>
          <div className="min-w-0">
            <h1 className="font-display text-xl font-bold leading-tight text-ink sm:text-3xl">
              {profile?.full_name || "Học sinh"}
            </h1>
            <p className="mt-0.5 text-[13px] text-muted sm:text-sm">Lớp {className}</p>
            {rank?.display_title && <WornTitle title={rank.display_title} size="md" className="mt-1 max-w-full" />}
            {rank?.season && rank.daily && (
              <p className={`mt-1.5 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[13px] font-semibold ${rank.daily.streak > 0 ? "bg-warn/10 text-warn" : "bg-surface-2 text-muted"}`}>
                <Flame size={15} fill={rank.daily.streak > 0 ? "currentColor" : "none"} aria-hidden />
                {rank.daily.streak > 0 ? `Chuỗi ${rank.daily.streak} ngày` : "Bắt đầu chuỗi ngày"}
              </p>
            )}
          </div>
        </div>
        <HeroStats rank={rank} weekGain={weekGain} />
        <div className="mt-4 flex flex-wrap gap-2">
          {/* Đường tắt tới bài đã làm: trên điện thoại trang Kết quả không có tab riêng (17/10/2026, N1). */}
          <Link
            href="/lop-hoc/ket-qua"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line px-3 text-[13px] font-semibold text-ink transition hover:border-primary hover:text-primary sm:px-4 sm:text-sm"
          >
            <ClipboardList size={15} aria-hidden /> Bài đã làm
          </Link>
          <Link
            href="/quy-che-hoc-tap"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line px-3 text-[13px] font-semibold text-ink transition hover:border-primary hover:text-primary sm:px-4 sm:text-sm"
          >
            <BookOpen size={15} aria-hidden /> Quy tắc học tập
          </Link>
        </div>
      </section>

      {/* Mục 1 — MỘT thẻ việc hôm nay (N4, B2, L5): thay cho NextStepsCard + khối "Việc cần làm" + dòng gợi ý ở thẻ chuỗi ngày (7/10/2026) */}
      {showToday && (
        <TodayCard
          rank={rank}
          primary={primaryStep}
          secondary={secondarySteps}
          alertText={alertText}
          days={streakDays}
          doneToday={doneToday}
          seasonNote={season?.note}
          onUnlock={(needId) => setQuizNeed(needs.find((n) => n.id === needId) ?? null)}
          onQuickPractice={(step) => step.practice && setPractice(step.practice)}
        />
      )}

      {/* Màn đầu chỉ còn khung chào + Việc hôm nay (17/10/2026, N4/B2); radar rồi Góc tò mò, thẻ cài app xuống dưới. */}
      <LazyErrorBoundary>
        <ChapterMasteryRadar studentId={studentId} compact />
      </LazyErrorBoundary>

      <CuriosityCard />

      <WelcomeBackDialog
        userId={studentId}
        name={profile?.full_name}
        rank={rank}
        days={streakDays}
        primary={primaryStep}
        ready={attentionReady}
        onUnlock={(needId) => setQuizNeed(needs.find((n) => n.id === needId) ?? null)}
        onQuickPractice={(step) => step.practice && setPractice(step.practice)}
      />
      <QuickPractice
        request={practice}
        onClose={() => setPractice(null)}
        onFinished={() => fetchMyWeakestTopics(3).then(setWeakTopics).catch(() => undefined)}
        onUnavailable={(req) => {
          setPractice(null);
          const lesson = classLessons?.find((l) => l.id === req.lessonId);
          window.location.assign(`/lop-hoc/bai?id=${req.lessonId}${lesson ? `&chapter=${lesson.chapter_id}` : ""}`);
        }}
      />

      <PwaInstallCard />

      {/* Mục 3 — Luyện thêm: kỹ năng yếu (tự ẩn khi không có), bù bài cho em vào lớp trễ (tự ẩn), rồi MỘT khối phụ đạo */}
      <EntryDiagnosticCard studentId={studentId} viewer="student" />
      <CatchupCard studentId={studentId} classId={classId} viewer="student" showSlots={false} />
      {showTutoring && (
        <TutoringSection
          needs={needs}
          slots={slots}
          windows={liveWindows}
          windowDone={windowDone}
          nowMs={nowMs}
          lastExitAttempt={lastExitAttempt}
          myRegistrations={myRegistrations}
          myRegistrationTopics={myRegTopics}
          myWaitlist={myWaitlist}
          busySlotId={busySlotId}
          onQuiz={(need, w) => {
            setQuizNeed(need);
            setQuizWindow(w ?? null);
          }}
          onToggleSlot={toggleRegistration}
        />
      )}

      {quizNeed && (
        <TutoringExitQuiz
          need={quizNeed}
          studentId={studentId}
          exitWindow={quizWindow ?? undefined}
          onClose={() => {
            setQuizNeed(null);
            setQuizWindow(null);
            reloadTutoring();
          }}
          onCleared={() => {
            setQuizNeed(null);
            setQuizWindow(null);
            reloadTutoring();
          }}
        />
      )}
    </div>
  );
}
