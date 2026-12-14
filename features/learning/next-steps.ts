// "Bước tiếp theo" ở trang chủ học sinh (thẻ "Hôm nay em làm gì", components/dashboard/TodayCard.tsx) — rule-based, chỉ dùng dữ liệu
// trang chủ đã tải sẵn (tutoring_needs, điểm bài làm, kỹ năng yếu, tiến độ bài). Không có RPC/migration mới. Xem docs/ROADMAP.md, Giai đoạn 2.
// Thầy chốt 8/10/2026: trang chủ chỉ gợi việc THÍCH ỨNG theo hồ sơ em. Thầy chốt lại 17/10/2026: đề KIỂM TRA lớp đã giao mà em
// chưa làm (class_assessments, 21 ngày gần nhất) quay lại thẻ, chung 2 suất đầu với BTVN — em bỏ lỡ chuông thì vẫn thấy.

// Thầy chốt 14/12/2026: vào mùa thi (features/learning/exam-season.ts) thì sau BTVN/đề lớp giao là "Xoá bẫy của lớp" + "Luyện đề ôn thi",
// bỏ "Ôn lại" một bài lẻ, "Học tiếp" xuống cuối (chỉ khi còn suất).
import type { ExamSeason } from "@/features/learning/exam-season";

export type NextStepKind =
  | "resume"
  | "session"
  | "homework"
  | "assigned"
  | "trap"
  | "exam"
  | "unlock"
  | "weak"
  | "retry"
  | "lesson"
  | "review";

export interface NextStep {
  kind: NextStepKind;
  key: string;
  /** Nhãn hành động ngắn, in nhỏ phía trên tên ("Mở khoá", "Luyện kỹ năng yếu", "Làm lại", "Học tiếp", "Ôn lại"). */
  action: string;
  /** Tên việc, không kèm nhãn hành động. */
  title: string;
  hint: string;
  /** Có href → liên kết; không có → bấm gọi onUnlock (unlock) hoặc onQuickPractice (weak). */
  href?: string;
  needId?: number;
  /** Chỉ bước weak: luyện nhanh 10 câu mở ngay tại trang chủ (href là đường lui khi không mở được). */
  practice?: { lessonId: number; topicName: string };
  /** Chỉ bước unlock: chưa tới giờ làm lượt tiếp theo. */
  lockedUntil?: Date;
}

export interface WeakInput {
  topicId: number;
  topicName: string;
  lessonId: number;
  lessonTitle: string;
  chapterId: number;
  pct: number;
}

export interface HomeworkInput {
  examId: number;
  examTitle: string;
  /** ISO; null = không đặt hạn. */
  dueAt: string | null;
  note: string;
}

export interface AssignedInput {
  examId: number;
  examTitle: string;
  /** ISO — ngày thầy giao đề cho lớp. */
  publishedAt: string;
  /** "Giữa kỳ" / "Cuối kỳ" / … (rỗng nếu không rõ). */
  kindLabel: string;
}

export interface ResumeInput {
  examId: number;
  /** Có khi bài làm dở là mục kiểm tra trong bài học — cần để vào lại đúng chế độ. */
  itemId: number | null;
  examTitle: string;
  /** Giây còn lại lúc em thoát (đồng hồ đang tạm dừng). */
  secondsLeft: number;
}

export interface SessionInput {
  mode: "live" | "self";
  title: string;
  /** ISO; chỉ buổi tự học ở nhà có hạn nộp. */
  dueAt: string | null;
  passed: number;
  total: number;
  /** Buổi trên lớp: chặng đang mở (số thứ tự từ 1). */
  stage: number;
}

export interface NextStepInput {
  /** Bài kiểm tra em đang làm dở (đã vào làm, chưa nộp, đồng hồ tạm dừng) — luôn là việc đầu tiên, đặt trước cả buổi ôn/BTVN. */
  resume?: ResumeInput | null;
  /** Buổi ôn tập theo chặng của lớp đang mở (tự học ở nhà hoặc trên lớp), em chưa qua hết chặng — việc đầu tiên. */
  session?: SessionInput | null;
  /** Đề kiểm tra lớp đã giao, em chưa làm — xếp sau BTVN, chung 2 suất đầu. */
  assigned?: AssignedInput[];
  /** BTVN trợ giảng giao riêng cho em và em chưa nộp — việc đầu tiên (giao đích danh, có hạn). */
  homework?: HomeworkInput[];
  need: { id: number; label: string } | null;
  /** Thời điểm được làm lượt tiếp theo của chủ đề (null = làm được ngay). */
  needAvailableAt: Date | null;
  retryExam: { examId: number; examTitle: string; score: number } | null;
  /** completed/total: mục đã xong trong bài đang dở (hiện "Đang dở: 3/8 mục" để em muốn làm nốt). */
  nextLesson: { id: number; chapterId: number; title: string; chapterTitle?: string; completed?: number; total?: number } | null;
  /** Kỹ năng (YCCĐ) yếu nhất, tối đa 2 mục đầu được dùng. */
  weak?: WeakInput[];
  /** Bài đã học xong gần nhất — việc "ôn lại" khi hết việc khác. */
  reviewLesson?: { id: number; chapterId: number; title: string } | null;
  /** Mùa thi đang tới (null = ngày thường). */
  season?: ExamSeason | null;
  /** Bẫy của lớp: số bẫy học sinh chưa xoá / tổng bẫy lớp / lớp đã xoá. Chỉ dùng trong mùa thi. */
  classTrap?: { mine: number; total: number; classCleared: number } | null;
}

function formatLeft(secs: number): string {
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return m > 0 ? `${m} phút${s >= 30 ? " hơn" : ""}` : `${s} giây`;
}

/** "Hạn 21:00 thứ Sáu 23/10" / "Quá hạn, làm bù vẫn được" / "" khi không đặt hạn. */
export function homeworkDueText(dueAt: string | null, now: Date = new Date()): string {
  if (!dueAt) return "";
  const due = new Date(dueAt);
  if (Number.isNaN(due.getTime())) return "";
  if (due.getTime() < now.getTime()) return "Quá hạn, làm bù vẫn được";
  const day = due.toLocaleDateString("vi-VN", { weekday: "long", day: "2-digit", month: "2-digit" });
  const hm = due.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit", hour12: false });
  return `Hạn ${hm} ${day}`;
}

/** Điểm tốt nhất của đề dưới ngưỡng này mới gợi ý làm lại. */
export const RETRY_BELOW_SCORE = 6.5;
/**
 * Dưới ngưỡng này KHÔNG gợi ý làm lại (17/10/2026): màn nộp bài đã khuyên "đọc lại lý thuyết trước, đừng làm lại đề ngay"
 * (ExamAdaptiveFeedback, pct < 0,5), nên thẻ Hôm nay và các nút "Làm lại" phải nói cùng một ý. Cùng ngưỡng cho cả ba chỗ.
 */
export const RETRY_FROM_SCORE = 5;
/** Có nên mời em làm lại đề này ngay không: chỉ khi điểm ở vùng giữa — đã nắm được một nửa nhưng chưa đạt. */
export function shouldOfferRetry(score10: number): boolean {
  return score10 >= RETRY_FROM_SCORE && score10 < RETRY_BELOW_SCORE;
}

/** Số việc tối đa trên thẻ: 1 nút nổi + 3 lựa chọn. */
export const MAX_STEPS = 4;

/** Lời động viên khi em không có chỗ hổng nào: bài kế thành việc đầu, kèm lời này. */
export const ENCOURAGE = "Đang học rất tốt. Tiếp tục tăng tốc và thử sức với các bài giáo viên chưa dạy.";

/**
 * Thứ tự: BTVN trợ giảng giao riêng → đề kiểm tra lớp chưa làm (chung 2 suất) → mở khoá chủ đề phụ đạo → kỹ năng yếu (tối đa 2) → làm lại đề điểm thấp → học bài kế.
 * Việc sửa lỗi đứng đầu khi có; không có thì "Học tiếp" đứng đầu kèm lời động viên. "Học tiếp" luôn có mặt khi còn bài
 * (còn trong 4 việc), để em không toàn việc sửa lỗi. Chủ đề đang chờ giãn cách bị đẩy xuống cuối.
 */
export function rankNextSteps(input: NextStepInput): NextStep[] {
  const steps: NextStep[] = [];
  let locked: NextStep | null = null;

  // Buổi ôn tập theo chặng của lớp (thầy mở): đứng đầu, chiếm 1 trong 2 suất đầu cùng BTVN/đề lớp giao.
  if (input.session) {
    const q = input.session;
    steps.push({
      kind: "session",
      key: "session",
      action: q.mode === "self" ? "Ôn tập ở nhà" : "Ôn tập theo chặng",
      title: q.title,
      hint:
        q.mode === "self"
          ? [`Đã qua ${q.passed}/${q.total} chặng`, homeworkDueText(q.dueAt)].filter(Boolean).join(". ")
          : `Đang ở chặng ${q.stage}/${q.total}. Vào làm cùng cả lớp`,
      href: "/lop-hoc/on-tap/",
    });
  }

  // Tối đa 2 bài BTVN đứng đầu (bài hạn gần nhất trước, do my_pending_homework đã sắp). Còn chỗ cho việc thích ứng.
  for (const h of (input.homework ?? []).slice(0, 2 - steps.length)) {
    steps.push({
      kind: "homework",
      key: `homework-${h.examId}`,
      action: "Bài tập về nhà",
      title: h.examTitle,
      hint: [homeworkDueText(h.dueAt), h.note].filter(Boolean).join(". "),
      href: `/kiem-tra/lam?id=${h.examId}`,
    });
  }

  // Đề kiểm tra lớp đã giao mà em chưa làm: lấp suất còn lại trong 2 suất đầu (đề giao mới nhất trước).
  const homeworkIds = new Set((input.homework ?? []).map((h) => h.examId));
  const assigned = (input.assigned ?? []).filter((a) => !homeworkIds.has(a.examId));
  for (const a of assigned.slice(0, Math.max(0, 2 - steps.length))) {
    const d = new Date(a.publishedAt);
    const day = `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}`;
    steps.push({
      kind: "assigned",
      key: `assigned-${a.examId}`,
      action: "Kiểm tra của lớp",
      title: a.examTitle,
      hint: [a.kindLabel, `Giáo viên giao ngày ${day}, chưa làm`].filter(Boolean).join(". "),
      href: `/kiem-tra/lam?id=${a.examId}`,
    });
  }
  const homeworkCount = steps.length; // BTVN + đề lớp đã giao (tối đa 2)

  // Mùa thi: xoá bẫy của lớp rồi luyện đề như đề thật, đứng trước việc sửa lỗi lẻ và trước "Học tiếp".
  const season = input.season ?? null;
  if (season) {
    const t = input.classTrap;
    if (t && t.mine > 0) {
      steps.push({
        kind: "trap",
        key: "class-trap",
        action: "Xoá bẫy của lớp",
        title: "Câu cả lớp hay sai",
        hint: `Còn ${t.mine} bẫy chưa xoá. Lớp đã xoá ${t.classCleared}/${t.total}`,
        href: "/luyen-tap#bay-cua-lop",
      });
    }
    steps.push({
      kind: "exam",
      key: `exam-${season.key}`,
      action: "Luyện đề",
      title: `Đề ôn thi ${season.label}`,
      hint: "28 câu, 45 phút như đề thật, câu lấy từ các bài đã học",
      href: "/luyen-tap?mode=term",
    });
  }

  if (input.need) {
    const step: NextStep = {
      kind: "unlock",
      key: `unlock-${input.need.id}`,
      action: "Mở khoá chủ đề",
      title: input.need.label,
      hint: "Xem lại lý thuyết, làm bài, đạt từ 80% là mở khoá",
      needId: input.need.id,
    };
    if (input.needAvailableAt) locked = { ...step, lockedUntil: input.needAvailableAt };
    else steps.push(step);
  }

  const weak = input.weak ?? [];
  // Có BTVN thì chỉ 1 kỹ năng yếu, để "Học tiếp" không bị cắt khỏi 4 việc.
  for (const w of weak.slice(0, homeworkCount > 0 || season ? 1 : 2)) {
    steps.push({
      kind: "weak",
      key: `weak-${w.topicId}`,
      action: "Luyện kỹ năng yếu",
      title: w.topicName,
      hint: `Đang đúng ${w.pct}% · 10 câu, khoảng 5 phút`,
      href: `/lop-hoc/bai?id=${w.lessonId}&chapter=${w.chapterId}`,
      practice: { lessonId: w.lessonId, topicName: w.topicName },
    });
  }

  const retryIsHomework = steps.some((st) => st.href === `/kiem-tra/lam?id=${input.retryExam?.examId}`);
  if (input.retryExam && !retryIsHomework && shouldOfferRetry(input.retryExam.score)) {
    steps.push({
      kind: "retry",
      key: `retry-${input.retryExam.examId}`,
      action: "Làm lại",
      title: input.retryExam.examTitle,
      hint: `Lần trước ${input.retryExam.score.toLocaleString("vi-VN")} điểm. Chỉ cộng RP phần điểm vượt lần trước`,
      href: `/kiem-tra/lam?id=${input.retryExam.examId}`,
    });
  }

  if (input.nextLesson && (!season || steps.length < MAX_STEPS)) {
    const l = input.nextLesson;
    const remedial = steps.length > 0;
    const part = l.total && l.completed ? `Đang dở: ${l.completed}/${l.total} mục` : (l.chapterTitle ?? "");
    steps.push({
      kind: "lesson",
      key: `lesson-${l.id}`,
      action: "Học tiếp",
      title: l.title,
      hint: remedial ? part : [part, ENCOURAGE].filter(Boolean).join(". "),
      href: `/lop-hoc/bai?id=${l.id}&chapter=${l.chapterId}`,
    });
  }

  // Không còn việc làm được ngay → "Ôn lại" giữ chỗ nút nổi; chủ đề đang chờ giãn cách (mờ) xếp sau nó.
  if (steps.length === 0) {
    const r = input.reviewLesson;
    steps.push(
      r
        ? {
            kind: "review",
            key: `review-${r.id}`,
            action: "Ôn lại",
            title: r.title,
            hint: "Đọc lại, làm lại phần kiểm tra nhanh và thử câu thử thách ⭐⭐⭐. Ôn cách vài ngày giúp nhớ lâu",
            href: `/lop-hoc/bai?id=${r.id}&chapter=${r.chapterId}`,
          }
        : { kind: "review", key: "review", action: "Ôn lại", title: "Các bài đã học", hint: "Chọn một bài bất kỳ để luyện thêm", href: "/lop-hoc" },
    );
  }
  if (locked) steps.push(locked);
  if (input.resume) {
    const r = input.resume;
    const href = `/kiem-tra/lam?id=${r.examId}${r.itemId ? `&item=${r.itemId}` : ""}`;
    // Cùng đề với một việc khác (đề lớp giao, BTVN, làm lại) thì gộp vào một dòng "làm tiếp".
    const rest = steps.filter((st) => !st.href?.startsWith(`/kiem-tra/lam?id=${r.examId}`));
    rest.unshift({
      kind: "resume",
      key: `resume-${r.examId}`,
      action: "Làm tiếp bài dở",
      title: r.examTitle,
      hint: `Còn ${formatLeft(r.secondsLeft)}, đồng hồ đang tạm dừng. Vào lại là đếm tiếp`,
      href,
    });
    return rest.slice(0, MAX_STEPS);
  }
  return steps.slice(0, MAX_STEPS);
}
