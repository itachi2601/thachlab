"use client";

import { Fragment, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, ChevronDown, Network, RotateCcw, Search, Users, X } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { SkeletonGrid } from "@/components/ui/Skeleton";
import EmptyState from "@/components/ui/EmptyState";
import ExamShelf from "@/components/lop-hoc/ExamShelf";
import ContentSearch from "@/components/home/ContentSearch";
import type { SchoolClass } from "@/features/exams/types";
import {
  LESSON_KIND_META,
  chapterDisplayTitle,
  isPeriodicExam,
  isSemesterExam,
  type Chapter,
  type Lesson,
} from "@/features/lessons/types";
import {
  classGrade,
  displayClassesByGrade,
  AVCN_CLASS_SLUG,
  AVCN_SUBJECT_CODE,
  CASIO_CLASS_SLUG,
  CASIO_SUBJECT_CODE,
  WORLDSKILLS_CLASS_SLUG,
  WORLDSKILLS_SUBJECT_CODE,
  CNCTM_CLASS_SLUG,
  CNCTM_SUBJECT_CODE,
  GCPT_CLASS_SLUG,
  GCPT_SUBJECT_CODE,
  CNCTM2_CLASS_SLUG,
  CNCTM2_SUBJECT_CODE,
  GCPT_EN_CLASS_SLUG,
  GCPT_EN_SUBJECT_CODE,
  isCttcClassSlug,
  expandClassIdsByGrade,
  fetchMyClassRequest,
} from "@/services/classes";
import {
  fetchMyProgressMarks,
  summarizeLessonProgress,
  type LessonWithItemRefs,
  type MyProgressMarks,
} from "@/services/lessons";
import { coSoDoChuong, soDoHref } from "@/features/lessons/so-do-tu-duy";
import { fetchChaptersStatic, fetchClassesStatic, fetchLessonsStatic } from "@/services/static-content";
import { unassignedExamFitsGrade } from "@/features/exams/exam-grade";
import {
  fetchPublishedExams,
  fetchPublishedPosts,
  visibleTo,
  type ExamMeta,
  type PostMeta,
} from "@/services/content";
import { useAuth } from "@/components/auth/AuthProvider";
import TeacherViewBanner from "@/components/auth/TeacherViewBanner";
import { useTeacherView } from "@/components/auth/useTeacherView";
import { supabaseConfigured } from "@/services/supabase";
import { HSG_HREF, HSG_SUBJECT_CODE, academicSubject, subjectsForGrade } from "@/services/academic-subjects";
import type { InlineLessonProgress } from "@/components/lessons/InlineLessonAccordion";
import { fetchChapterMastery, type MasteryLevel } from "@/services/mastery";
// Bảng ôn lỗi sai kéo theo QuestionCard + framer-motion (~140 KB); tách chunk riêng.
// Panel vốn trả null khi chưa có dữ liệu nên lúc chờ cũng không hiện gì — không nhảy layout.
import { MistakeVaultChip } from "@/components/lessons/MistakeReviewPanel";
import { ClassProgressLine, ParentBand } from "@/components/lessons/ClassOverview";
import { stripHtmlToText } from "@/lib/strip-html";
import { fetchMyChildren, type LinkedChild } from "@/services/parent-links";
import { fetchMyRankStatus, fetchRankStatusOf } from "@/services/rank";
import LiveStudyStrip from "@/components/lessons/LiveStudyStrip";
import ReviewBanner from "@/components/review/ReviewBanner";
import type { RankStatus } from "@/features/rank/types";
import type { ChapterTreeEntry } from "@/components/lessons/ChapterTree";
import Hsg9WeekCard from "@/components/lop-hoc/Hsg9WeekCard";
import { readResumeSpot } from "@/features/lessons/resume-spot";

const LAST_LESSON_KEY = "thachlab-last-secondary-lesson";

const GRADE_LABELS: Record<string, string> = { "9": "KHTN 9" };
const GRADE_ORDER = ["10", "11", "12", "9"];
const GRADE_DESCRIPTIONS: Record<string, string> = {
  "10": "Xây nền tảng cơ học",
  "11": "Dao động, sóng và điện",
  "12": "Củng cố kiến thức, ôn thi",
  "9": "Kiến thức nền tảng Khoa học tự nhiên",
};

function subjectFromParam(param: string | null): string {
  return ["hoa-hoc", "sinh-hoc", HSG_SUBJECT_CODE].includes(param ?? "") ? param! : "vat-ly";
}

export default function ClassHubPage({ classSlug }: { classSlug?: string } = {}) {
  return <Suspense fallback={<div className="mx-auto max-w-6xl px-6 pt-28"><SkeletonGrid count={3} /></div>}>
    <ClassHubContent classSlug={classSlug} />
  </Suspense>;
}

function ClassHubContent({ classSlug }: { classSlug?: string }) {
  const { session, profile } = useAuth();
  const { isTeacherView } = useTeacherView();
  const searchParams = useSearchParams();
  const router = useRouter();
  const [classes, setClasses] = useState<SchoolClass[] | null>(null);
  const [activeId, setActiveId] = useState<number | null>(null);
  // ?subject= đổi được khi bấm menu trên cùng trong cùng trang (KHTN 9 ↔ Luyện thi chuyên & HSG).
  // Khởi tạo từ URL; đổi URL thì đồng bộ ngay lúc render (mẫu "so khoá trước", thay effect + setState).
  const subjectParam = searchParams.get("subject");
  const [activeSubjectCode, setActiveSubjectCode] = useState(() => subjectFromParam(subjectParam));
  const [seenSubjectParam, setSeenSubjectParam] = useState(subjectParam);
  // ?chapter= là giá trị dẫn xuất từ URL, không cần state riêng.
  const chapterParam = Number(searchParams.get("chapter"));
  const requestedChapterId = chapterParam > 0 ? chapterParam : null;
  const [collapsedChapters, setCollapsedChapters] = useState<Set<number>>(new Set());
  // >= 1024: chương đang chọn (cột giữa chỉ hiện chương này) + chương người dùng tự mở trong cây.
  // Tách khỏi collapsedChapters của accordion điện thoại để hai chế độ không giật nhau.
  const [pickedChapterId, setPickedChapterId] = useState<number | null>(null);
  const [defaultChapterApplied, setDefaultChapterApplied] = useState(false);
  const [handledRequestedChapterKey, setHandledRequestedChapterKey] = useState<string | null>(null);
  // Bài học cuối cùng đã mở, đọc từ localStorage lúc khởi tạo. Toàn trang nằm trong Suspense + useSearchParams
  // nên chỉ render ở client (không lệch hydrate với static export).
  const [lastLessonId, setLastLessonId] = useState<number | null>(() => {
    if (typeof window === "undefined") return null;
    try {
      const saved = Number(window.localStorage.getItem(LAST_LESSON_KEY));
      return saved > 0 ? saved : null;
    } catch {
      return null;
    }
  });
  const [chapters, setChapters] = useState<Chapter[] | null>(null);
  const [lessons, setLessons] = useState<LessonWithItemRefs[] | null>(null);
  const [progressMarks, setProgressMarks] = useState<MyProgressMarks | null>(null);
  const [exams, setExams] = useState<ExamMeta[] | null>(null);
  // Phụ huynh xem trang này thay cho con: tiến độ phải đọc theo id của con (policy "parent reads child
  // lesson progress"), không phải id của chính phụ huynh — nếu không mọi bài đều hiện "Chưa học".
  const isParent = profile?.role === "parent";
  const [parentChildren, setParentChildren] = useState<LinkedChild[] | null>(null);
  const [selectedChildId, setSelectedChildId] = useState<string | null>(null);
  const [rank, setRank] = useState<RankStatus | null>(null);
  // Chờ profile tải xong mới biết đang xem với tư cách nào (tránh đọc nhầm tiến độ của phụ huynh).
  const viewId = !session || !profile ? null : isParent ? selectedChildId : session.user.id;
  const [posts, setPosts] = useState<PostMeta[] | null>(null);
  // Nhãn ✅🟡🔴⚪ cạnh tên bài, theo chương: chapterId -> (lessonId -> nhãn). Chỉ tải cho chương
  // đang MỞ (get_chapter_mastery) — mặc định trang chỉ mở sẵn đúng 1 chương nên vẫn đúng quy ước
  // "1 RPC là đủ, không lặp query"; chương khác chỉ tải khi người dùng tự mở.
  const [chapterMastery, setChapterMastery] = useState<Map<number, Map<number, MasteryLevel>>>(new Map());
  const chapterMasteryFetching = useRef<Set<number>>(new Set());

  if (subjectParam !== seenSubjectParam) {
    setSeenSubjectParam(subjectParam);
    setActiveSubjectCode(subjectFromParam(subjectParam));
    setCollapsedChapters(new Set());
  }

  // link cũ /lop-hoc?tab=cttc → luồng CTTC riêng
  useEffect(() => {
    if (searchParams.get("tab") === "cttc") router.replace("/lop-hoc/cttc");
  }, [searchParams, router]);

  useEffect(() => {
    if (!supabaseConfigured) return;
    // Lớp/chương/bài: ưu tiên file tĩnh /data/catalog.json (cùng origin); Supabase đối chiếu
    // ngầm phía sau, có khác thì thay (setter được gọi lần nữa với bản mới).
    const applyClasses = (cs: SchoolClass[]) => {
      setClasses(cs);
      if (classSlug) {
        const selectedClass = cs.find((item) => item.slug === classSlug);
        setActiveId(selectedClass?.id ?? null);
      }
    };
    fetchClassesStatic(applyClasses).then(applyClasses);
    fetchChaptersStatic(setChapters).then(setChapters);
    fetchLessonsStatic(setLessons).then(setLessons);
    fetchPublishedPosts().then(setPosts);
  }, [classSlug]);

  // Sinh viên CTTC không học ở khối THPT: /lop-hoc (không kèm lớp) → hub CTTC.
  useEffect(() => {
    if (!classSlug && profile?.role === "student" && profile.track === "cttc") router.replace("/lop-hoc/cttc");
  }, [classSlug, profile, router]);

  // Học sinh THPT đã được duyệt vào lớp thì không cần bộ chọn lớp: vào thẳng lớp của em (thầy chốt 7/10/2026).
  const [classRedirect, setClassRedirect] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  useEffect(() => {
    if (classSlug || !classes || !supabaseConfigured || !session || profile?.role !== "student" || profile.track === "cttc") return;
    let cancelled = false;
    fetchMyClassRequest(session.user.id)
      .then((request) => {
        if (cancelled || request?.status !== "active") return;
        const grade = classGrade(request.className);
        const target = displayClassesByGrade(classes).find((c) => classGrade(c.name) === grade);
        if (!target) return;
        setClassRedirect(true);
        router.replace(`/lop-hoc/${target.slug}`);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [classSlug, classes, session, profile, router]);

  // đề thi yêu cầu đăng nhập (RLS) — chỉ tải khi có session
  // đề thi yêu cầu đăng nhập (RLS) — chỉ tải khi có session; dấu "đã học" tải cùng lúc,
  // không chờ danh sách bài (tiến độ tính từ itemRefs của fetchLessons, không truy vấn thêm).
  useEffect(() => {
    if (!supabaseConfigured || !session || !profile || isParent) return;
    fetchPublishedExams().then(setExams);
  }, [session, profile, isParent]);

  useEffect(() => {
    if (!supabaseConfigured || !session || !isParent) return;
    fetchMyChildren(session.user.id)
      .then((rows) => {
        setParentChildren(rows);
        setSelectedChildId((current) => current ?? rows[0]?.studentId ?? null);
      })
      .catch(() => setParentChildren([]));
  }, [session, isParent]);

  useEffect(() => {
    if (!supabaseConfigured || !viewId || isTeacherView) return;
    let cancelled = false;
    fetchMyProgressMarks(viewId)
      .then((m) => { if (!cancelled) setProgressMarks(m); })
      .catch(() => { if (!cancelled) setProgressMarks(null); });
    (isParent ? fetchRankStatusOf(viewId) : fetchMyRankStatus())
      .then((r) => { if (!cancelled) setRank(r); })
      .catch(() => { if (!cancelled) setRank(null); });
    return () => { cancelled = true; };
  }, [viewId, isParent, isTeacherView]);

  const lessonProgress = useMemo(
    (): Map<number, InlineLessonProgress> =>
      session && lessons?.length && progressMarks ? summarizeLessonProgress(lessons, progressMarks) : new Map(),
    [session, lessons, progressMarks],
  );

  // Tải nhãn mastery của một chương khi nó được mở ra (mặc định 1 chương/khi thầy tự mở thêm) —
  // cache theo chapterId để mở/đóng lại không gọi lại RPC.
  function ensureChapterMastery(chapterId: number) {
    if (!session || isParent || isTeacherView) return;
    if (chapterMastery.has(chapterId) || chapterMasteryFetching.current.has(chapterId)) return;
    chapterMasteryFetching.current.add(chapterId);
    fetchChapterMastery(chapterId)
      .then((m) => setChapterMastery((prev) => new Map(prev).set(chapterId, m)))
      .catch(() => {
        /* RPC chưa chạy/lỗi mạng — bỏ qua lặng lẽ, icon mastery chỉ là trang trí. */
      })
      .finally(() => chapterMasteryFetching.current.delete(chapterId));
  }

  const effectiveSlug = classSlug;
  const active = classes?.find((c) =>
    effectiveSlug ? c.slug === effectiveSlug : c.id === activeId,
  );
  const isAvcn = active?.slug === AVCN_CLASS_SLUG;
  const isCasio = active?.slug === CASIO_CLASS_SLUG;
  const isWorldSkills = active?.slug === WORLDSKILLS_CLASS_SLUG;
  const isCnctm = active?.slug === CNCTM_CLASS_SLUG;
  const isGcpt = active?.slug === GCPT_CLASS_SLUG;
  const isCnctm2 = active?.slug === CNCTM2_CLASS_SLUG;
  const isGcptEn = active?.slug === GCPT_EN_CLASS_SLUG;
  const isCttc = isCttcClassSlug(active?.slug);
  const subjectCode = isAvcn
    ? AVCN_SUBJECT_CODE
    : isCasio
    ? CASIO_SUBJECT_CODE
    : isWorldSkills
    ? WORLDSKILLS_SUBJECT_CODE
    : isCnctm
    ? CNCTM_SUBJECT_CODE
    : isGcpt
    ? GCPT_SUBJECT_CODE
    : isCnctm2
    ? CNCTM2_SUBJECT_CODE
    : isGcptEn
    ? GCPT_EN_SUBJECT_CODE
    : classGrade(active?.name ?? "") === "9"
    ? activeSubjectCode
    : "vat-ly";
  const activeDisplayName = active
    ? isAvcn || isCasio || isWorldSkills || isCnctm || isGcpt || isCnctm2 || isGcptEn
      ? active.name
      : classGrade(active.name) === "9"
      ? subjectCode === HSG_SUBJECT_CODE
        ? academicSubject(subjectCode).label
        : `KHTN 9 · ${academicSubject(subjectCode).label}`
      : `Vật lý ${classGrade(active.name) ?? active.name}`
    : undefined;
  const displayClasses = classes ? displayClassesByGrade(classes) : [];
  const visibleClassIds = classes && active ? expandClassIdsByGrade([active.id], classes) : null;
  const classChapters = (chapters ?? []).filter(
    (ch) => visibleTo(ch.classIds, visibleClassIds) && ch.subjectCode === subjectCode,
  );
  const classPosts = (posts ?? []).filter(
    (p) => visibleTo(p.classIds, visibleClassIds) && p.subjectCode === subjectCode,
  );
  // Đề không gán lớp (phần lớn đề đăng hàng loạt) mặc định hiện ở mọi lớp → kệ lớp 12 bày cả đề lớp 11 (17/10/2026).
  // Lọc thêm: đề gắn trong bài học thì theo lớp của chương chứa bài; không gắn thì đoán khối từ tiêu đề; mù thì giữ.
  const activeGrade = active ? classGrade(active.name) : null;
  const examGradeByLesson = (() => {
    const map = new Map<number, string | null>();
    if (!classes || !chapters || !lessons) return map;
    const chapterGrade = new Map<number, string | null>();
    for (const ch of chapters) {
      const grades = new Set(classes.filter((c) => ch.classIds.includes(c.id)).map((c) => classGrade(c.name)).filter(Boolean));
      chapterGrade.set(ch.id, grades.size === 1 ? [...grades][0]! : null);
    }
    for (const l of lessons) {
      const g = chapterGrade.get(l.chapter_id);
      if (g === undefined) continue;
      for (const item of l.itemRefs) for (const id of item.exam_ids) if (!map.has(id)) map.set(id, g);
    }
    return map;
  })();
  const classExams = (exams ?? []).filter(
    (e) =>
      visibleTo(e.classIds, visibleClassIds) &&
      e.subjectCode === subjectCode &&
      (e.classIds.length > 0 || visibleClassIds === null || unassignedExamFitsGrade(e.id, e.title, activeGrade, examGradeByLesson)),
  );

  // Cây chương cột trái (>= 1024): cùng quy tắc gom với courseChapters của trang bài — bài thường
  // trước, kiểm tra giữa/cuối kì cuối chương, bỏ chương không có bài. (Không useMemo: classChapters
  // được tính lại mỗi lần render nên memo cũng không giữ được — xem cảnh báo react-hooks.)
  const treeEntries: ChapterTreeEntry[] = (() => {
    const all = lessons ?? [];
    return classChapters
      .map((chapter) => {
        const inChapter = all.filter((lesson) => lesson.chapter_id === chapter.id);
        return {
          chapter,
          lessons: [
            ...inChapter.filter((lesson) => !isSemesterExam(lesson.lesson_kind)),
            ...inChapter.filter((lesson) => isSemesterExam(lesson.lesson_kind)),
          ],
        };
      })
      .filter((entry) => entry.lessons.length > 0);
  })();

  // Chương đang chọn ở chế độ máy tính: ưu tiên người dùng bấm trong cây, rồi ?chapter= trên URL,
  // cuối cùng là chương đầu tiên có bài. Chưa có dữ liệu thì null (cột giữa vẫn hiện skeleton).
  const selectedChapterId =
    pickedChapterId !== null && classChapters.some((c) => c.id === pickedChapterId)
      ? pickedChapterId
      : requestedChapterId !== null && classChapters.some((c) => c.id === requestedChapterId)
        ? requestedChapterId
        : treeEntries[0]?.chapter.id ?? null;

  const selectedChapterIndex = classChapters.findIndex((c) => c.id === selectedChapterId);
  const selectedChapter = selectedChapterIndex >= 0 ? classChapters[selectedChapterIndex] : null;


  // Mặc định chỉ mở một chương: chương trên URL, không thì chương của bài đang dở.
  // Điện thoại thu các chương còn lại để danh sách bài bắt đầu sớm. Chỉ áp dụng một lần.
  // Chạy đúng một lần ngay lúc render khi đủ dữ liệu (setState có điều kiện trong render, không dùng effect).
  if (
    !defaultChapterApplied &&
    classes && chapters && lessons &&
    classChapters.length > 0 &&
    !(session && !isParent && !isTeacherView && progressMarks === null)
  ) {
    setDefaultChapterApplied(true);
    let targetId = requestedChapterId;
    if (targetId === null && progressMarks) {
      const regular = lessons.filter(
        (lesson) => classChapters.some((chapter) => chapter.id === lesson.chapter_id) && !isPeriodicExam(lesson.lesson_kind),
      );
      const pct = (lesson: LessonWithItemRefs) => {
        const progress = lessonProgress.get(lesson.id);
        return progress?.total ? Math.round((progress.completed / progress.total) * 100) : 0;
      };
      const current = regular.find((lesson) => {
        const done = pct(lesson);
        return done > 0 && done < 100;
      }) ?? regular.find((lesson) => pct(lesson) < 100);
      targetId = current?.chapter_id ?? null;
    }
    if (targetId === null) targetId = classChapters[0]?.id ?? null;
    const openId = targetId;
    setCollapsedChapters(new Set(classChapters.filter((chapter) => chapter.id !== openId).map((chapter) => chapter.id)));
    if (openId !== null) setPickedChapterId((current) => current ?? openId);
  }

  // Nhãn mastery cho các chương ĐANG MỞ — chạy lại mỗi khi mở thêm chương hoặc session tới sau
  // (ensureChapterMastery tự bỏ qua chương đã tải/đang tải nên gọi lặp không tốn thêm request).
  useEffect(() => {
    if (!session || isParent || isTeacherView) return;
    // Chờ bước "mặc định chỉ mở một chương" chạy xong: trước đó collapsedChapters còn rỗng nên MỌI chương
    // bị coi là đang mở và mỗi chương gọi một RPC (18/11/2026: 5 lượt ở trang lớp, 23 lượt ở màn chọn lớp).
    if (!defaultChapterApplied) return;
    if (selectedChapterId !== null) ensureChapterMastery(selectedChapterId);
    for (const ch of classChapters) {
      if (!collapsedChapters.has(ch.id)) ensureChapterMastery(ch.id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session, isParent, isTeacherView, defaultChapterApplied, collapsedChapters, classChapters, selectedChapterId]);

  function lessonHref(lesson: Lesson) {
    const params = new URLSearchParams({
      id: String(lesson.id),
      subject: subjectCode,
      chapter: String(lesson.chapter_id),
    });
    if (effectiveSlug) params.set("class", effectiveSlug);
    return `/lop-hoc/bai?${params.toString()}`;
  }

  function continueLesson(lesson: Lesson) {
    setLastLessonId(lesson.id);
    window.localStorage.setItem(LAST_LESSON_KEY, String(lesson.id));
    // resume=1: trang bài học sẽ tự cuộn tới mục đầu tiên chưa hoàn thành nếu xác định được.
    router.push(`${lessonHref(lesson)}&resume=1`);
  }

  // ?chapter= trên URL: mở chương đó (trang lớp) hoặc chuyển sang lớp chứa chương (trang chung) — một lần cho
  // mỗi (chương, lớp) khi đã có dữ liệu, ngay lúc render.
  const requestedChapterKey = requestedChapterId && classes && chapters ? `${requestedChapterId}|${classSlug ?? ""}` : null;
  if (requestedChapterKey !== null && requestedChapterKey !== handledRequestedChapterKey && requestedChapterId && classes && chapters) {
    setHandledRequestedChapterKey(requestedChapterKey);
    if (classSlug) {
      setCollapsedChapters((prev) => {
        if (!prev.has(requestedChapterId)) return prev;
        const next = new Set(prev);
        next.delete(requestedChapterId);
        return next;
      });
    } else {
    const requestedChapter = chapters.find((chapter) => chapter.id === requestedChapterId);
    const targetClassId = requestedChapter?.classIds[0];
    if (targetClassId) {
      const targetClass = classes.find((item) => item.id === targetClassId);
      const representative = targetClass
        ? displayClassesByGrade(classes).find(
            (item) => classGrade(item.name) === classGrade(targetClass.name),
          )
        : undefined;
      setActiveId(representative?.id ?? targetClassId);
    }
    }
  }

  useEffect(() => {
    if (!requestedChapterId || !lessons) return;
    const timer = window.setTimeout(() => {
      document
        .getElementById(`chapter-${requestedChapterId}`)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [activeId, lessons, requestedChapterId]);
  function toggleChapter(chapterId: number) {
    setCollapsedChapters((prev) => {
      const next = new Set(prev);
      if (next.has(chapterId)) next.delete(chapterId);
      else next.add(chapterId);
      return next;
    });
  }

  function toggleAllChapters() {
    setCollapsedChapters((prev) => (prev.size > 0 ? new Set() : new Set(classChapters.map((c) => c.id))));
  }

  function rememberLesson(lesson: Lesson) {
    setLastLessonId(lesson.id);
    window.localStorage.setItem(LAST_LESSON_KEY, String(lesson.id));
  }

  /** Bấm tên chương trên cây (>= 1024): đổi cột giữa + ghi ?chapter= lên URL để F5/chia sẻ link vẫn đúng. */
  function pickChapter(chapterId: number) {
    setPickedChapterId(chapterId);
    ensureChapterMastery(chapterId);
    const params = new URLSearchParams(window.location.search);
    params.set("chapter", String(chapterId));
    router.replace(`/lop-hoc/${effectiveSlug}?${params.toString()}`, { scroll: false });
  }

  /**
   * "Nên làm tiếp" (A2): bài đang dở (ưu tiên bài vừa học) → bài có nhãn mastery thấp → bài đầu chưa học.
   * Suy từ dữ liệu đã tải nên máy khác vẫn ra cùng gợi ý (không dựa vào localStorage).
   */
  const nextAction = (() => {
    if (isParent || !session || !progressMarks) return null;
    const regular = treeEntries.flatMap((e) => e.lessons).filter((l) => !isPeriodicExam(l.lesson_kind));
    if (regular.length === 0) return null;
    const pct = (l: Lesson) => {
      const p = lessonProgress.get(l.id);
      return p?.total ? Math.round((p.completed / p.total) * 100) : 0;
    };
    const started = regular.filter((l) => pct(l) > 0 && pct(l) < 100);
    if (started.length > 0) {
      const lesson = started.find((l) => l.id === lastLessonId) ?? started[0];
      const p = lessonProgress.get(lesson.id)!;
      return { lesson, why: `Xong ${p.completed}/${p.total} mục` };
    }
    for (const lesson of regular) {
      const level = chapterMastery.get(lesson.chapter_id)?.get(lesson.id);
      if (level === "weak" || level === "practicing") {
        return { lesson, why: "Ôn lại bài này trước khi học bài mới." };
      }
    }
    const next = regular.find((l) => pct(l) < 100);
    if (next) {
      const anyDone = regular.some((l) => pct(l) === 100);
      return { lesson: next, why: anyDone ? "Bài kế tiếp." : "Bắt đầu từ bài này." };
    }
    return { lesson: null, why: "Đã học xong mọi bài. Vào Luyện tập để giữ phong độ." };
  })();

  /** Một dòng bấm được (B1/G1, 18/10/2026): "Tiếp theo: <bài> · <vì sao>" — thay thẻ 3 dòng + nút riêng. */
  function renderNextCard() {
    if (isTeacherView || !nextAction) return null;
    const { lesson, why } = nextAction;
    if (!lesson) return <p className="class-next-line class-next-line--done">{why}</p>;
    // B2/L5 (26/10/2026): điểm nổi DUY NHẤT của trang chương — khối màu đặc, ghi chỗ đang dở theo "x/y mục"
    // (cùng đơn vị với dòng bài và rail, L2).
    // Có chỗ dừng ghi trên máy này (trang bài ghi khi đọc lý thuyết) → "Dừng ở mục IV. Trả bài · còn ~8 phút";
    // không có thì quay về "Đã học x/y mục" từ tiến độ đã tải (không thêm round-trip).
    const p = lessonProgress.get(lesson.id);
    const spot = readResumeSpot(session?.user.id, lesson.id);
    const where = spot
      ? `Dừng ở mục ${spot.heading}${spot.minutesLeft > 0 ? ` · còn ~${spot.minutesLeft} phút` : ""}`
      : p && p.completed > 0 && p.total > 0
        ? `Đã học ${p.completed}/${p.total} mục`
        : why;
    return (
      <button type="button" className="class-next-line" onClick={() => continueLesson(lesson)}>
        <span className="class-next-line-text">
          <span className="class-next-line-label">Học tiếp</span>
          <span className="class-next-line-title">{lesson.title}</span>
          <span className="class-next-line-why">{where}</span>
        </span>
        <span className="class-next-line-go">
          Học tiếp <ArrowRight size={16} aria-hidden />
        </span>
      </button>
    );
  }

  /** Dòng bài đang học: "Đang học · mục 4/6" theo chỗ dừng trên máy này; không có thì "x/y mục" (tab). */
  function startedLabel(lessonId: number, progress: InlineLessonProgress | undefined) {
    const spot = readResumeSpot(session?.user.id, lessonId);
    if (spot && spot.total > 1) return `Đang học · mục ${spot.index + 1}/${spot.total}`;
    return `Đang học · ${progress?.completed ?? 0}/${progress?.total ?? 0} mục`;
  }

  /** Tiến độ một chương theo "x/y mục" (L2) — cùng công thức với dòng tiến độ đầu chương. */
  function chapterProgress(chapterId: number) {
    const inChapter = (lessons ?? []).filter((l) => l.chapter_id === chapterId && !isSemesterExam(l.lesson_kind));
    const total = inChapter.reduce((sum, l) => sum + (lessonProgress.get(l.id)?.total ?? l.itemCount), 0);
    const completed = inChapter.reduce((sum, l) => sum + (lessonProgress.get(l.id)?.completed ?? 0), 0);
    return { total, completed };
  }

  /** Số liệu cho dải A1: chỉ tính bài thường (kiểm tra giữa/cuối kì không nằm trong "x mục"). */
  const statsLessons = treeEntries.flatMap((e) => e.lessons).filter((l) => !isPeriodicExam(l.lesson_kind));
  const statsTotalItems = statsLessons.reduce((n, l) => n + (lessonProgress.get(l.id)?.total ?? l.itemCount), 0);
  const statsDoneItems = statsLessons.reduce((n, l) => n + (lessonProgress.get(l.id)?.completed ?? 0), 0);

  /**
   * Một chương của mục lục: tiêu đề + thanh tiến độ + danh sách bài, kèm các bài kiểm tra giữa/cuối
   * kì hiện ngay sau chương. `desktop` = bản ở cột giữa từ 1024px (chương đang chọn: luôn mở, không
   * nút gấp, id khác bản accordion để không trùng id trong DOM).
   */
  function renderChapterSection(ch: Chapter, chapterIndex: number, desktop: boolean) {
    // Kiểm tra giữa/cuối học kì không nằm trong nội dung chương:
    // tách ra khỏi danh sách bài, hiện thành mục riêng ngay sau chương.
    const all = lessons ?? [];
    const chapterLessons = all.filter((l) => l.chapter_id === ch.id && !isSemesterExam(l.lesson_kind));
    const semesterExams = all.filter((l) => l.chapter_id === ch.id && isSemesterExam(l.lesson_kind));
    const chapterTotal = chapterLessons.reduce((sum, lesson) => sum + (lessonProgress.get(lesson.id)?.total ?? lesson.itemCount), 0);
    const chapterCompleted = chapterLessons.reduce((sum, lesson) => sum + (lessonProgress.get(lesson.id)?.completed ?? 0), 0);
    const collapsed = !desktop && collapsedChapters.has(ch.id);
    const showAccountProgress = !!session && !isTeacherView;
    // Chương chỉ có đúng 1 bài (AVCN: mỗi chương là 1 bài): tiêu đề chương chính là link vào bài —
    // không lặp lại một dòng bài cùng tên ngay bên dưới (N4 — không lặp thông tin).
    const only = chapterLessons.length === 1 && semesterExams.length === 0 ? chapterLessons[0] : null;
    const onlyP = only ? lessonProgress.get(only.id) : undefined;
    const onlyPercent = onlyP?.total ? Math.round((onlyP.completed / onlyP.total) * 100) : 0;
    const onlyMeta = !only
      ? ""
      : !showAccountProgress
        ? only.minutes ? `~${only.minutes} phút` : "" // "x mục" không có nghĩa với HS → số phút từ catalog (HS học thử 26/11, N3)
        : onlyPercent === 100
          ? "Hoàn thành"
          : onlyPercent > 0
            ? `Đang học · ${onlyP?.completed ?? 0}/${onlyP?.total ?? 0} mục`
            : "";
    let lessonNumber = 0;
    // Sơ đồ tư duy chương: một dòng ở cuối danh sách bài, ngay TRƯỚC bài kiểm tra chương (ôn rồi mới kiểm tra — L1, G1).
    // Chỉ hiện khi chương đã có sơ đồ trong sổ đăng ký; phụ huynh không có dòng này (trang phụ huynh chỉ xem tiến độ).
    let soDoShown = false;
    const soDoRow =
      !isParent && effectiveSlug && coSoDoChuong(ch.id) ? (
        <li key="so-do">
          <Link prefetch={false} href={soDoHref(ch.id, effectiveSlug)} className="class-lesson">
            <span className="class-num class-num--exam" aria-hidden>
              <Network size={13} />
            </span>
            <span className="class-lesson-title">
              Sơ đồ tư duy chương
              <small>Cả chương trên một trang, có ô tự kiểm công thức</small>
            </span>
            <span className="class-meta">Ôn tập</span>
          </Link>
        </li>
      ) : null;
    return (
      <Fragment key={ch.id}>
        <section id={desktop ? `chapter-pick-${ch.id}` : `chapter-${ch.id}`} className="class-chapter">
          {only ? (
            <Link prefetch={false}
              href={lessonHref(only)}
              onClick={() => rememberLesson(only)}
              className="class-chapter-head class-chapter-head--link"
            >
              <span className="class-chapter-title">
                <span className="class-chapter-num">Chương {chapterIndex + 1}</span> · {chapterDisplayTitle(ch.title)}
              </span>
              <small className={`class-chapter-count ${onlyPercent === 100 ? "is-done" : ""}`}>
                {onlyPercent === 100 ? <Check size={13} aria-label="Xong" /> : onlyMeta}
              </small>
              <ArrowRight size={16} aria-hidden />
            </Link>
          ) : desktop ? (
            <div className="class-chapter-head class-chapter-head--static">
              <span className="class-chapter-title">
                <span className="class-chapter-num">Chương {chapterIndex + 1}</span> · {chapterDisplayTitle(ch.title)}
              </span>
            </div>
          ) : (
            <button
              type="button"
              className="class-chapter-head"
              onClick={() => toggleChapter(ch.id)}
              aria-expanded={!collapsed}
              aria-controls={`chapter-lessons-${ch.id}`}
            >
              <span className="class-chapter-title">
                <span className="class-chapter-num">Chương {chapterIndex + 1}</span> · {chapterDisplayTitle(ch.title)}
              </span>
              {showAccountProgress && chapterTotal > 0 && (
                <small className={`class-chapter-count ${chapterCompleted === chapterTotal ? "is-done" : ""}`}>
                  {chapterCompleted === chapterTotal ? <Check size={13} aria-label="Xong" /> : `${chapterCompleted}/${chapterTotal}`}
                </small>
              )}
              <ChevronDown size={17} className={collapsed ? "" : "rotate-180"} />
            </button>
          )}
          {!only && showAccountProgress && chapterTotal > 0 && (
            <div className="class-chapter-progress">
              <span className="class-chapter-progress-bar">
                <i style={{ width: `${Math.round((chapterCompleted / chapterTotal) * 100)}%` }} />
              </span>
              <small>{chapterCompleted}/{chapterTotal} mục</small>
            </div>
          )}
          {!only && !collapsed && (
            <ol id={desktop ? `chapter-lessons-pick-${ch.id}` : `chapter-lessons-${ch.id}`} className="class-lessons">
              {chapterLessons.length === 0 && (
                <li className="lesson-muted">Chưa có bài học trong chương này.</li>
              )}
              {chapterLessons.map((lesson) => {
                const progress = lessonProgress.get(lesson.id);
                const percent = progress?.total
                  ? Math.round((progress.completed / progress.total) * 100)
                  : 0;
                const periodic = isPeriodicExam(lesson.lesson_kind);
                if (!periodic) lessonNumber += 1;
                const complete = showAccountProgress && percent === 100;
                const started = showAccountProgress && percent > 0 && !complete;
                const level = chapterMastery.get(ch.id)?.get(lesson.id);
                const review = (started || complete) && (level === "weak" || level === "practicing");
                const isNext = lesson.id === nextAction?.lesson?.id;
                const rowClass = `class-lesson ${complete && !review ? "is-complete" : isNext ? "is-started" : ""}`;
                const rowInner = (
                  <>
                      <span className={`class-num ${periodic ? "class-num--exam" : ""}`}>
                        {complete && !review ? <Check size={13} /> : periodic ? "KT" : lessonNumber}
                      </span>
                      <span className="class-lesson-title">
                        {lesson.title}
                        {lesson.description && <small>{lesson.description}</small>}
                      </span>
                      <span className={`class-meta ${showAccountProgress && !periodic && !review && !complete && !started ? "class-meta--idle" : ""}`}>
                        {periodic
                          ? showAccountProgress ? (complete ? "Đã làm" : "Chưa làm") : "Kiểm tra"
                          : !showAccountProgress
                            ? lesson.minutes ? `~${lesson.minutes} phút` : ""
                            : review
                              ? "Ôn lại"
                              : complete
                                ? "Hoàn thành"
                                : started
                                  ? startedLabel(lesson.id, progress)
                                  : null}
                      </span>
                  </>
                );
                const soDoTruoc = periodic && !soDoShown ? soDoRow : null;
                if (periodic) soDoShown = true;
                return (
                  <Fragment key={lesson.id}>
                  {soDoTruoc}
                  <li>
                    {isParent ? (
                      <div className={`${rowClass} class-lesson--static`}>{rowInner}</div>
                    ) : (
                      <Link prefetch={false} href={lessonHref(lesson)} onClick={() => rememberLesson(lesson)} className={rowClass}>
                        {rowInner}
                      </Link>
                    )}
                  </li>
                  </Fragment>
                );
              })}
              {!soDoShown && chapterLessons.length > 0 && soDoRow}
            </ol>
          )}
        </section>
        {semesterExams.length > 0 && (
          <div className="class-semester">
            {semesterExams.map((exam) => {
              const meta = LESSON_KIND_META[exam.lesson_kind];
              const examProgress = lessonProgress.get(exam.id);
              const done = showAccountProgress && !!examProgress?.total && examProgress.completed >= examProgress.total;
              const examClass = `class-lesson ${done ? "is-complete" : ""}`;
              const examInner = (
                <>
                  <span className="class-num class-num--exam">{done ? <Check size={13} /> : "KT"}</span>
                  <span className="class-lesson-title">
                    {exam.title}
                    <small>{meta.label}</small>
                  </span>
                  <span className="class-meta">{showAccountProgress ? (done ? "Đã làm" : "Chưa làm") : "Kiểm tra"}</span>
                </>
              );
              return isParent ? (
                <div key={exam.id} className={`${examClass} class-lesson--static`}>{examInner}</div>
              ) : (
                <Link prefetch={false}
                  key={exam.id}
                  id={desktop ? undefined : `lesson-${exam.id}`}
                  href={lessonHref(exam)}
                  onClick={() => rememberLesson(exam)}
                  className={examClass}
                >
                  {examInner}
                </Link>
              );
            })}
          </div>
        )}
      </Fragment>
    );
  }

  // Trang của một lớp: mục lục chương → bài, cùng ngôn ngữ với trang bài học.
  if (effectiveSlug) {
    const grade = active ? classGrade(active.name) : null;
    const gradeDescription = grade ? GRADE_DESCRIPTIONS[grade] ?? "" : "";
    const streakDays =
      !isParent && !isTeacherView && session && rank?.season && rank.daily ? rank.daily.streak : 0;
    const rootHref = isCttc ? "/lop-hoc/cttc" : "/lop-hoc";
    const rootLabel = isCttc ? "CTTC" : "Lớp học";
    const showRailProgress = !!session && !isTeacherView;
    return (
      <>
        <Navbar />
        <main className="min-h-screen w-full pt-[76px]">
          <div className={isCttc ? "lesson-shell lesson-shell--cttc" : "lesson-shell"}>
            <TeacherViewBanner />
            <div className="lesson-layout lesson-layout--pick">
              {/* Rail chương (≥1024) theo bản duyệt (L2/B5): lối về Lớp học, khung "<lớp> · Chương", mỗi chương có
                  tiến độ x/y mục ("—" khi chưa học). Cùng khung với rail mục lục ở trang bài. */}
              <aside className="lesson-nav class-rail" aria-label="Chương trình lớp">
                <Link prefetch={false} href={rootHref} className="lesson-rail-back">
                  <ArrowLeft size={15} aria-hidden />
                  <span>{rootLabel}</span>
                </Link>
                {active && chapters && lessons && treeEntries.length > 0 && (
                  <nav className="class-rail-box" aria-label="Chương">
                    <p className="class-rail-title">
                      {activeDisplayName}
                      <span>Chương</span>
                    </p>
                    <ol>
                      {treeEntries.map(({ chapter }) => {
                        const index = classChapters.findIndex((c) => c.id === chapter.id);
                        const progress = chapterProgress(chapter.id);
                        const isCurrent = chapter.id === selectedChapterId;
                        return (
                          <li key={chapter.id}>
                            <button
                              type="button"
                              className={`class-rail-item ${isCurrent ? "is-active" : ""}`}
                              aria-current={isCurrent ? "true" : undefined}
                              onClick={() => pickChapter(chapter.id)}
                            >
                              <span className="class-rail-n">{index + 1}</span>
                              <span>{chapterDisplayTitle(chapter.title)}</span>
                              {showRailProgress && (
                                <span className="class-rail-st">
                                  {progress.completed > 0 ? `${progress.completed}/${progress.total}` : "—"}
                                </span>
                              )}
                            </button>
                          </li>
                        );
                      })}
                    </ol>
                  </nav>
                )}
              </aside>
              <div className="lesson-main lesson-main--single">
                {!supabaseConfigured ? (
                  <p className="lesson-notice">Hệ thống đang được cấu hình.</p>
                ) : !classes ? (
                  <div className="pt-8"><SkeletonGrid count={2} /></div>
                ) : !active ? (
                  <p className="lesson-notice">Không tìm thấy lớp học này.</p>
                ) : (
                  <>
                    {/* Đầu trang cùng mẫu trang bài (C3): đường dẫn + Tìm bài một hàng, H1, một dòng meta — chuỗi ngày
                        là một mục của dòng meta, không còn nhãn tròn riêng. */}
                    <header className="lesson-head class-head">
                      <div className="class-crumb-row">
                        <nav className="lesson-breadcrumb" aria-label="Đường dẫn">
                          <Link prefetch={false} href={rootHref}>{rootLabel}</Link>
                          <span aria-hidden className="lesson-crumb-sep">›</span>
                          <span>{activeDisplayName}</span>
                        </nav>
                        {/* Ô tìm bài thu thành nút (B1): bấm mới mở ô nhập ngay dưới tiêu đề. */}
                        <button
                          type="button"
                          className="class-search-btn"
                          aria-label={searchOpen ? "Đóng ô tìm bài" : "Tìm bài"}
                          aria-expanded={searchOpen}
                          aria-controls="class-search"
                          onClick={() => setSearchOpen((v) => !v)}
                        >
                          {searchOpen ? <X size={18} aria-hidden /> : <Search size={18} aria-hidden />}
                          <span className="class-search-text" aria-hidden>
                            {searchOpen ? "Đóng" : "Tìm bài"}
                          </span>
                        </button>
                      </div>
                      <h1>{activeDisplayName}</h1>
                      {(gradeDescription || streakDays > 0) && (
                        <p className="lesson-meta class-head-meta">
                          {gradeDescription && <span className="class-head-desc">{gradeDescription}</span>}
                          {streakDays > 0 && <span>Chuỗi {streakDays} ngày</span>}
                        </p>
                      )}
                      {grade === "9" && activeSubjectCode === HSG_SUBJECT_CODE && (
                        <p className="lesson-lead">
                          <Link prefetch={false} href="/lop-hoc/khtn-9" className="lesson-link">
                            <ArrowLeft size={14} /> Về KHTN 9
                          </Link>
                        </p>
                      )}
                      {grade === "9" && activeSubjectCode !== HSG_SUBJECT_CODE && (
                        <div className="class-subjects" role="tablist" aria-label="Môn học">
                          {subjectsForGrade("9").map((subject) => (
                            <button
                              key={subject.code}
                              type="button"
                              role="tab"
                              aria-selected={activeSubjectCode === subject.code}
                              onClick={() => {
                                setActiveSubjectCode(subject.code);
                                setCollapsedChapters(new Set());
                              }}
                              className={activeSubjectCode === subject.code ? "is-active" : ""}
                            >
                              {subject.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </header>

                    {!chapters || !lessons ? (
                      <SkeletonGrid count={2} />
                    ) : classChapters.length === 0 ? (
                      <p className="lesson-muted">Chưa có chương trình học cho lớp này.</p>
                    ) : (
                      <div className="class-toc">
                        {isParent && parentChildren && parentChildren.length > 0 && selectedChildId && (
                          <ParentBand childList={parentChildren} selectedId={selectedChildId} onSelect={setSelectedChildId} />
                        )}
                        {isParent && parentChildren?.length === 0 && (
                          <p className="class-parent-band">
                            Tài khoản chưa nối với học sinh nào. <Link prefetch={false} href="/phu-huynh">Nối mã phụ huynh ở đây</Link> để xem tiến độ của con.
                          </p>
                        )}
                        {isParent && session && progressMarks && (
                          <ClassProgressLine completedItems={statsDoneItems} totalItems={statsTotalItems} />
                        )}
                        {renderNextCard()}
                        {/* Buổi ôn tập theo chặng: một dòng ngay dưới "Học tiếp", không còn banner thứ hai ở đầu trang (B2). */}
                        <ReviewBanner compact />
                        {/* GCPT: SV chọn nhóm thuyết trình, xem lịch và điểm nhóm — link tĩnh, không thêm round-trip. */}
                        {!isParent && isGcpt && (
                          <Link prefetch={false} href="/lop-hoc/nhom-thuyet-trinh?mon=gcpt" className="class-task-row">
                            <Users size={18} className="shrink-0 text-primary" aria-hidden />
                            <span className="class-task-title">Nhóm thuyết trình</span>
                            <span className="class-task-sub">Chọn nhóm · lịch trình bày</span>
                          </Link>
                        )}
                        {/* Ôn 5 phút: một dòng khi có thẻ đến hạn (thầy chốt 25/11/2026) — số lấy sẵn từ rank_my_status,
                            không thêm round-trip; không banner, không huy hiệu (B2, L3, G2). Phụ huynh không có trường này. */}
                        {!isParent && (rank?.on_tap_den_han ?? 0) > 0 && (
                          <Link prefetch={false} href="/lop-hoc/on-the" className="class-task-row">
                            <RotateCcw size={18} className="shrink-0 text-primary" aria-hidden />
                            <span className="class-task-title">
                              {rank!.on_tap_den_han! >= 99 ? "99+" : rank!.on_tap_den_han} thẻ đến hạn ôn
                            </span>
                            <span className="class-task-sub">Ôn 5 phút</span>
                          </Link>
                        )}
                        {/* Khoá HSG Vật lí 9: buổi thứ Bảy tới + việc hôm nay (lộ trình 18 buổi ở /lop-hoc/lo-trinh-hsg). */}
                        {!isParent && subjectCode === HSG_SUBJECT_CODE && (
                          <Hsg9WeekCard
                            userId={session?.user.id ?? null}
                            lessons={lessons}
                            progress={isTeacherView ? null : session && progressMarks ? lessonProgress : null}
                          />
                        )}

                        {/* Ô tìm bài chỉ hiện khi bấm icon kính lúp ở tiêu đề (B1, 18/10/2026). */}
                        {searchOpen && (
                          <div id="class-search">
                            <ContentSearch variant="account" autoFocus />
                          </div>
                        )}

                        {/* iPad dọc (640–1023px): rail chương thành dải nút ngang ngay dưới đầu trang (B5) — bấm là
                            chọn chương, cột giữa chỉ hiện chương đó như máy tính. */}
                        {classChapters.length > 1 && (
                          <div className="class-chapter-chips" role="tablist" aria-label="Chọn chương">
                            {classChapters.map((ch, i) => (
                              <button
                                key={ch.id}
                                type="button"
                                role="tab"
                                aria-selected={ch.id === selectedChapterId}
                                className={ch.id === selectedChapterId ? "is-active" : ""}
                                onClick={() => pickChapter(ch.id)}
                              >
                                Ch. {i + 1} · {chapterDisplayTitle(ch.title)}
                              </button>
                            ))}
                          </div>
                        )}

                        {classChapters.length > 1 && (
                          <div className="class-toc-toolbar">
                            <button type="button" className="lesson-link" onClick={toggleAllChapters}>
                              {collapsedChapters.size > 0 ? "Mở tất cả" : "Thu gọn"}
                            </button>
                          </div>
                        )}

                        {/* <1024: accordion cả khoá như trước. >= 1024: chỉ chương đang chọn, cây chương ở cột trái. */}
                        <div className="class-pick-mobile">
                          {classChapters.map((ch, chapterIndex) => renderChapterSection(ch, chapterIndex, false))}
                        </div>

                        {selectedChapter && (
                          <div className="class-pick-desktop">
                            {renderChapterSection(selectedChapter, selectedChapterIndex, true)}
                          </div>
                        )}

                        {/* Lối tắt hạ xuống cuối danh sách (N2/B2): không tranh chỗ với "Học tiếp". Chip Kho bẫy tự ẩn
                            khi chưa có câu sai (N3); hàng tự ẩn khi không còn chip nào (CSS :has). */}
                        {!isParent && session && (
                          <div className="class-chips class-more" aria-label="Ôn thêm">
                            <span className="class-more-label">Ôn thêm:</span>
                            <MistakeVaultChip />
                            {classExams.length > 0 && (
                              <a href="#de-thi" className="class-chip">Đề thi</a>
                            )}
                            {rank && (rank.rp > 0 || (rank.daily?.streak ?? 0) > 0) && (
                              <Link prefetch={false} href="/lop-hoc/xep-hang/" className="class-chip">Xếp hạng</Link>
                            )}
                          </div>
                        )}
                        {!isParent && session && <LiveStudyStrip />}
                      </div>
                    )}

                    {!isParent && <ExamShelf exams={classExams} bestScores={session && !isTeacherView ? progressMarks?.bestScores ?? null : null} />}

                    {!session && (
                      <p className="lesson-muted class-login-hint">
                        <Link prefetch={false} href="/dang-nhap" className="lesson-link">Đăng nhập</Link> để xem đề thi và lưu tiến độ học.
                      </p>
                    )}

                    {classPosts.length > 0 && (
                      <section className="lesson-section">
                        <h2>Thông báo và học liệu</h2>
                        <ol className="class-lessons class-lessons--flat">
                          {classPosts.map((p) => (
                            <li key={p.id}>
                              <Link prefetch={false} href={`/tin-tuc#post-${p.id}`} className="class-lesson">
                                <span className="class-lesson-title">
                                  {p.title}
                                  {(p.body || p.video_url) && (
                                    <small className="line-clamp-1">{p.body ? stripHtmlToText(p.body) : "Video bài giảng"}</small>
                                  )}
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ol>
                      </section>
                    )}
                  </>
                )}
              </div>
            </div>

          </div>
        </main>
        <Footer variant="app" />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen w-full pt-[76px]">
        <div className="lesson-shell">
          <TeacherViewBanner />
            <ReviewBanner />
          <div className="lesson-main lesson-main--single">
            <header className="lesson-head">
              <p className="lesson-eyebrow">Học sinh THPT · THCS</p>
              <h1>
                Chọn lớp để <span className="text-gradient">bắt đầu học.</span>
              </h1>
              <p className="lesson-lead">
                Vật lý 10–12 và Khoa học tự nhiên 9 theo chương trình GDPT 2018. Mở lớp để xem
                chương trình và lưu tiến độ.
              </p>
            </header>
            {!supabaseConfigured ? (
              <p className="lesson-muted">Hệ thống đang được cấu hình.</p>
            ) : !classes || classRedirect ? (
              <SkeletonGrid count={2} />
            ) : classes.length === 0 ? (
              <EmptyState title="Chưa có lớp nào" description="Lớp học sẽ hiện ở đây khi hệ thống mở." />
            ) : (
              <div className="hub-grid">
                {GRADE_ORDER.map((grade) => {
                  const schoolClass = displayClasses.find((c) => classGrade(c.name) === grade);
                  if (!schoolClass) return null;
                  return (
                    <Link prefetch={false} key={grade} href={`/lop-hoc/${schoolClass.slug}`} className="hub-card">
                      <span className="hub-tile">{grade}</span>
                      <span className="hub-card-body">
                        <span className="hub-card-title">{GRADE_LABELS[grade] ?? `Vật lý ${grade}`}</span>
                        <span className="hub-card-desc">{GRADE_DESCRIPTIONS[grade]}</span>
                      </span>
                      <ArrowRight size={18} />
                    </Link>
                  );
                })}
                <Link prefetch={false} href={HSG_HREF} className="hub-card">
                  <span className="hub-tile">🏆</span>
                  <span className="hub-card-body">
                    <span className="hub-card-title">Luyện thi chuyên & HSG</span>
                    <span className="hub-card-desc">Vật lí lớp 9: ôn thi vào lớp 10 chuyên, học sinh giỏi</span>
                  </span>
                  <ArrowRight size={18} />
                </Link>
              </div>
            )}
            <p className="hub-switch">
              Sinh viên CTTC?
              <Link prefetch={false} href="/lop-hoc/cttc" className="lesson-link">
                Sang không gian CTTC <ArrowRight size={14} />
              </Link>
            </p>
          </div>
        </div>
      </main>
      <Footer variant="app" />
    </>
  );
}
