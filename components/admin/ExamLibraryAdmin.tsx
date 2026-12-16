"use client";

import { activeLintFlags, blockingFlags, countBlockingQuestions } from "@/lib/question-lint";
import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { CheckCircle2, ChevronDown } from "lucide-react";
import ClassPicker from "@/components/admin/ClassPicker";
import ExamSection, { type ExamSectionSeed, type TopicGroup } from "@/components/admin/ExamSection";
import ExamQrPanel from "@/components/admin/ExamQrPanel";
import ExamTaSendPanel from "@/components/admin/ExamTaSendPanel";
import { MissingFigureNotice } from "@/components/admin/MissingFigureNotice";
import { useToast } from "@/components/ui/Toast";
import { canonicalizeQuestionTopics, type Difficulty, type ExamQuestion, type SchoolClass } from "@/features/exams/types";
import { fetchQuestionTopics, lessonTopics, outcomesOf, type QuestionTopic } from "@/services/analytics";
import { classGrade, fetchClasses, setItemClasses } from "@/services/classes";
import { BUNDLE_SCHEMA, validateBundle, type LessonBundle } from "@/services/lesson-import";
import { isMissingFigure, questionsMissingFigure } from "@/services/question-figures";
import { getSupabase } from "@/services/supabase";

const inputCls =
  "w-full rounded-xl border border-line-strong bg-surface-2 px-3 py-2 text-sm text-ink placeholder:text-slate-500 focus:border-primary focus:outline-none";
const selectCls = `${inputCls} bg-panel`;
const pageSize = 12;

/** Môn của hệ CTTC trong bảng academic_subjects; ngân hàng CNC thì nhận ra bằng cnc_key (subject_code của chúng là mặc định). */
const CTTC_SUBJECT_CODES = ["avcn", "worldskills-im", "cnctm", "gcpt", "cnctm2", "gcpt-en"];

interface ExamListRow {
  id: number;
  cnc_key: string | null;
  title: string;
  published: boolean;
  duration_minutes: number;
  question_count: number;
  created_at: string;
  classIds: number[];
}

interface FullExam {
  id: number;
  title: string;
  published: boolean;
  duration_minutes: number;
  topic: string;
  difficulty: Difficulty;
  subject_code: string;
  questions: ExamQuestion[];
  pass_score: number | null;
  cnc_key: string | null;
  created_at: string;
  classIds: number[];
}

function fmtDate(iso: string): string {
  return new Date(iso).toLocaleDateString("vi-VN");
}

/** Trang "Sửa đề đã đăng" — tìm một đề có sẵn trong `exams`, sửa trực tiếp nội dung/đáp án/nhãn
 * rồi lưu đè lên đúng id đó, nên mọi bài học / mục đã gắn đề này không cần đổi gì. */
export default function ExamLibraryAdmin({
  initialExamId = null,
  initialQuestionIndex = null,
  area = "thpt",
}: {
  /** "cttc": chỉ liệt kê đề của hệ CTTC (ngân hàng CNC, AVCN, WorldSkills), ẩn bộ lọc lớp/khối của THPT. */
  area?: "thpt" | "cttc";
  /** Mở sẵn đúng đề này (link từ mục "Báo lỗi & góp ý" của một câu cụ thể). */
  initialExamId?: number | null;
  /** Tô đậm + cuộn tới đúng câu này (0-based) sau khi đề đã tải xong. */
  initialQuestionIndex?: number | null;
}) {
  const toast = useToast();
  const [highlightIndex, setHighlightIndex] = useState<number | null>(initialQuestionIndex);

  const [classes, setClasses] = useState<SchoolClass[]>([]);
  useEffect(() => {
    fetchClasses().then(setClasses);
  }, []);
  const classById = useMemo(() => new Map(classes.map((c) => [c.id, c])), [classes]);
  const grades = useMemo(
    () =>
      Array.from(new Set(classes.map((c) => classGrade(c.name)).filter((g): g is string => !!g))).sort((a, b) =>
        a.localeCompare(b, "vi", { numeric: true }),
      ),
    [classes],
  );
  function classNames(ids: number[]): string {
    return ids
      .map((id) => classById.get(id)?.name)
      .filter((n): n is string => !!n)
      .join(", ");
  }

  // ----- Tìm đề -----
  // Bộ lọc giữ trong URL (?q=&st=&cls=&ch=&ls=&recent=) để quay lại từ trang khác không mất.
  const sp = useSearchParams();
  const pathname = usePathname();
  const [search, setSearch] = useState(sp.get("find") ?? "");
  const [status, setStatus] = useState(sp.get("st") ?? "all");
  const [classFilter, setClassFilter] = useState(sp.get("cls") ?? "");
  const [chapterFilter, setChapterFilter] = useState(sp.get("ch") ?? "");
  const [lessonFilter, setLessonFilter] = useState(sp.get("ls") ?? "");
  // Mặc định chỉ hiện đề đăng 30 ngày gần đây (945 đề / 79 trang quá dài); tắt để xem hết.
  // Đang tìm theo tên/mã hoặc đã chọn bài thì không cắt theo ngày.
  // CTTC chỉ có vài chục đề nên mặc định hiện hết.
  const isCttc = area === "cttc";
  const [recentOnly, setRecentOnly] = useState(isCttc ? sp.get("recent") === "1" : sp.get("recent") !== "0");
  const [chapters, setChapters] = useState<Array<{ id: number; title: string; subject_code: string | null; classIds: number[] }>>([]);
  const [lessonsAll, setLessonsAll] = useState<Array<{ id: number; title: string; chapter_id: number }>>([]);
  useEffect(() => {
    const sb = getSupabase();
    Promise.all([
      sb.from("chapters").select("id, title, subject_code, sort_order, chapter_classes(class_id)").order("sort_order"),
      sb.from("lessons").select("id, title, chapter_id, sort_order").order("sort_order"),
    ]).then(([c, l]) => {
      setChapters(
        ((c.data ?? []) as Array<{ id: number; title: string; subject_code: string | null; chapter_classes: { class_id: number }[] | null }>).map((r) => ({
          id: r.id,
          title: r.title,
          subject_code: r.subject_code,
          classIds: (r.chapter_classes ?? []).map((x) => x.class_id),
        })),
      );
      setLessonsAll((l.data ?? []) as Array<{ id: number; title: string; chapter_id: number }>);
    });
  }, []);
  const chapterOptions = useMemo(
    () =>
      chapters.filter((ch) =>
        isCttc
          ? CTTC_SUBJECT_CODES.includes(ch.subject_code ?? "")
          : !classFilter || ch.classIds.length === 0 || ch.classIds.includes(Number(classFilter)),
      ),
    [chapters, classFilter, isCttc],
  );
  const lessonOptions = useMemo(
    () => lessonsAll.filter((l) => chapterFilter && l.chapter_id === Number(chapterFilter)),
    [lessonsAll, chapterFilter],
  );
  useEffect(() => {
    const u = new URLSearchParams(window.location.search);
    const set = (k: string, v: string, def = "") => (v && v !== def ? u.set(k, v) : u.delete(k));
    set("find", search);
    set("st", status, "all");
    set("cls", classFilter);
    set("ch", chapterFilter);
    set("ls", lessonFilter);
    if (recentOnly !== isCttc) u.delete("recent");
    else u.set("recent", isCttc ? "1" : "0");
    const qs = u.toString();
    window.history.replaceState(null, "", qs ? `${pathname}?${qs}` : pathname);
  }, [search, status, classFilter, chapterFilter, lessonFilter, recentOnly, pathname, isCttc]);
  // Danh sách đề thu lại khi đang sửa một đề (đỡ chiếm màn hình); mở lại bằng "Chọn đề khác".
  const [listOpen, setListOpen] = useState(true);
  const [page, setPage] = useState(0);
  const [listRetry, setListRetry] = useState(0);
  const [result, setResult] = useState<{ rows: ExamListRow[]; count: number; key: string } | null>(null);
  const [failure, setFailure] = useState<{ key: string; message: string } | null>(null);
  const requestKey = JSON.stringify([search, status, classFilter, chapterFilter, lessonFilter, recentOnly, page, listRetry]);

  useEffect(() => {
    let cancelled = false;
    const timer = setTimeout(async () => {
      try {
        // Chuỗi select ghép động (có thể nối thêm bản exam_classes!inner) nên kiểu suy luận của Supabase không áp dụng được.
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        let q: any = getSupabase()
          .from("exams")
          .select(
            // Lọc theo lớp: nối thêm một bản exam_classes!inner để chỉ giữ đề có gán lớp đó, mà cột lớp vẫn liệt kê đủ.
            `id, title, published, duration_minutes, question_count, created_at, cnc_key, exam_classes(class_id)${classFilter ? ", filter_cls:exam_classes!inner(class_id)" : ""}`,
            { count: "exact" },
          );
        if (isCttc) q = q.or(`cnc_key.not.is.null,subject_code.in.(${CTTC_SUBJECT_CODES.join(",")})`);
        const term = search.trim();
        // Lọc theo Chương/Bài: đề gắn vào bài qua lesson_items.exam_ids.
        if (lessonFilter || chapterFilter) {
          const sb = getSupabase();
          let lessonIds = lessonFilter ? [Number(lessonFilter)] : lessonsAll.filter((l) => l.chapter_id === Number(chapterFilter)).map((l) => l.id);
          if (lessonIds.length === 0) lessonIds = [-1];
          const { data: items, error: itemErr } = await sb.from("lesson_items").select("exam_ids").in("lesson_id", lessonIds);
          if (itemErr) throw itemErr;
          const ids = Array.from(new Set((items ?? []).flatMap((i: { exam_ids: number[] | null }) => i.exam_ids ?? [])));
          q = q.in("id", ids.length ? ids : [-1]);
        } else if (recentOnly && !term) {
          q = q.gte("created_at", new Date(Date.now() - 30 * 86400000).toISOString());
        }
        if (/^#?\d+$/.test(term)) q = q.eq("id", Number(term.replace("#", "")));
        else if (term) q = q.ilike("title", `%${term.replace(/[\\%_]/g, "\\$&")}%`);
        if (status !== "all") q = q.eq("published", status === "published");
        if (classFilter) q = q.eq("filter_cls.class_id", Number(classFilter));
        const { data, count: total, error } = await q
          .order("created_at", { ascending: false })
          .range(page * pageSize, (page + 1) * pageSize - 1);
        if (error) throw error;
        if (cancelled) return;
        const rows = ((data ?? []) as Array<{ id: number; title: string; published: boolean; duration_minutes: number; question_count: number; created_at: string; cnc_key: string | null; exam_classes: { class_id: number }[] | null }>).map((r) => ({
          id: r.id,
          cnc_key: r.cnc_key ?? null,
          title: r.title,
          published: r.published,
          duration_minutes: r.duration_minutes,
          question_count: r.question_count,
          created_at: r.created_at,
          classIds: ((r.exam_classes as { class_id: number }[] | null) ?? []).map((c) => c.class_id),
        }));
        setResult({ rows, count: total ?? 0, key: requestKey });
        setFailure(null);
      } catch (e) {
        if (!cancelled)
          setFailure({ key: requestKey, message: e instanceof Error ? e.message : "Không tải được danh sách đề." });
      }
    }, 250);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [search, status, classFilter, chapterFilter, lessonFilter, recentOnly, lessonsAll, page, listRetry, requestKey, isCttc]);

  const listError = failure?.key === requestKey ? failure.message : null;
  const listBusy = result?.key !== requestKey && !listError;
  const rows = result?.key === requestKey ? result.rows : [];
  const count = result?.key === requestKey ? result.count : 0;
  const pages = Math.max(1, Math.ceil(count / pageSize));

  // ----- Đề đang chọn để sửa -----
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [full, setFull] = useState<FullExam | null>(null);
  const [loadingFull, setLoadingFull] = useState(false);
  const [seed, setSeed] = useState<ExamSectionSeed | null>(null);
  const [gradeOverride, setGradeOverride] = useState<string | null>(null);
  const [publishedInput, setPublishedInput] = useState(false);
  const [passScoreInput, setPassScoreInput] = useState("");
  const [classIdsInput, setClassIdsInput] = useState<number[]>([]);
  const [examBundle, setExamBundle] = useState<LessonBundle | null>(null);
  const [saving, setSaving] = useState(false);
  const [figureAckFor, setFigureAckFor] = useState<LessonBundle | null>(null);

  const seedCounter = useRef(0);
  // Chọn đề xong tự cuộn tới phần sửa — không bắt kéo xuống cuối trang (N1).
  const editorRef = useRef<HTMLElement | null>(null);
  // Đợi đề tải xong (chiều cao trang đã đổi) mới cuộn — cuộn lúc mới bấm thì trang còn trống nên không tới đâu.
  const loadedId = full?.id ?? null;
  useEffect(() => {
    if (loadedId === null) return;
    const t = requestAnimationFrame(() => editorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    return () => cancelAnimationFrame(t);
  }, [loadedId]);
  async function selectExam(id: number) {
    if (loadingFull) return;
    setSelectedId(id);
    setListOpen(false);
    setHighlightIndex(id === initialExamId ? initialQuestionIndex : null);
    setLoadingFull(true);
    setFull(null);
    setExamBundle(null);
    setFigureAckFor(null);
    try {
      const [{ data, error }, { data: classRows }] = await Promise.all([
        getSupabase().from("exams_staff").select("*").eq("id", id).single(),
        getSupabase().from("exam_classes").select("class_id").eq("exam_id", id),
      ]);
      if (error || !data) throw new Error(error?.message ?? "Không tải được đề.");
      const row: FullExam = {
        id: data.id,
        title: data.title,
        published: data.published,
        duration_minutes: data.duration_minutes,
        topic: data.topic ?? "",
        difficulty: (data.difficulty ?? "") as Difficulty,
        subject_code: data.subject_code ?? "vat-ly",
        questions: (data.questions ?? []) as ExamQuestion[],
        pass_score: data.pass_score ?? null,
        cnc_key: data.cnc_key ?? null,
        created_at: data.created_at,
        classIds: (classRows ?? []).map((r) => r.class_id as number),
      };
      setFull(row);
      setPublishedInput(row.published);
      setPassScoreInput(row.pass_score != null ? String(row.pass_score) : "");
      setClassIdsInput(row.classIds);
      setGradeOverride(null);
      const bundle: LessonBundle = {
        schema: BUNDLE_SCHEMA,
        theory_html: "",
        worked_examples: [],
        exam: {
          title: row.title,
          topic: row.topic || undefined,
          difficulty: row.difficulty || "",
          duration_minutes: row.duration_minutes,
          subject_code: row.subject_code,
          questions: row.questions,
        },
      };
      setExamBundle(bundle);
      seedCounter.current += 1;
      setSeed({ token: seedCounter.current, bundle });
    } catch (e) {
      toast("error", e instanceof Error ? e.message : "Không tải được đề.");
      setSelectedId(null);
    } finally {
      setLoadingFull(false);
    }
  }

  // Mở sẵn đề từ link báo lỗi — chỉ 1 lần lúc vào trang.
  useEffect(() => {
    const id = initialExamId;
    if (!id) return;
    // Không gọi setState đồng bộ trong thân effect: hoãn sang macrotask, vẫn chạy ngay sau khi vào trang.
    const t = setTimeout(() => void selectExam(id), 0);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const grade = gradeOverride ?? (full ? classGrade(classById.get(full.classIds[0] ?? -1)?.name ?? "") : null);

  const [topics, setTopics] = useState<QuestionTopic[]>([]);
  useEffect(() => {
    if (!grade) return;
    fetchQuestionTopics(grade)
      .then(setTopics)
      .catch(() => setTopics([]));
  }, [grade]);
  // `topics` có thể còn giữ dữ liệu khối cũ trong lúc chờ tải khối mới — lọc theo `grade`
  // ngay dưới đây nên không cần tự xoá state khi `grade` tạm thời rỗng.
  const catalogNames = useMemo(() => topics.filter((t) => t.grade === grade).map((t) => t.name), [topics, grade]);
  const topicGroups = useMemo<TopicGroup[]>(() => {
    const parents = lessonTopics(topics.filter((t) => t.grade === grade));
    return parents
      .sort((a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name, "vi"))
      .map((p) => ({ parent: p, names: outcomesOf(topics, p.id).map((o) => o.name) }))
      .filter((g) => g.names.length > 0);
  }, [topics, grade]);

  const questions = examBundle?.exam.questions ?? [];
  const check = examBundle ? validateBundle(examBundle) : null;
  // Đề đã đăng thường có sẵn câu "nhắc đồ thị" mà thật ra mô tả đủ bằng số liệu: chỉ đòi xác nhận với câu
  // MỚI thiếu hình (hoặc câu vừa bị sửa phần đề), còn câu đã thế từ lúc tải đề thì chỉ báo nhẹ, không chặn Lưu.
  const legacyMissingStems = useMemo(
    () => new Set((full?.questions ?? []).filter((q) => isMissingFigure(q)).map((q) => q.question)),
    [full],
  );
  const allMissingFigure = questionsMissingFigure(questions);
  const missingFigure = allMissingFigure.filter((n) => !legacyMissingStems.has(questions[n - 1]?.question));
  const legacyMissingCount = allMissingFigure.length - missingFigure.length;
  const figureAck = figureAckFor !== null && figureAckFor === examBundle;
  const setFigureAck = (v: boolean) => setFigureAckFor(v ? examBundle : null);
  const lintBlocked = countBlockingQuestions(questions);
  const canSave =
    lintBlocked === 0 &&
    !!examBundle &&
    !!full &&
    !!check?.ok &&
    questions.length > 0 &&
    !saving &&
    !!examBundle.exam.title.trim() &&
    (missingFigure.length === 0 || figureAck);

  async function save() {
    if (!examBundle || !full) return;
    setSaving(true);
    try {
      const supabase = getSupabase();
      const passScoreValue = passScoreInput.trim() !== "" ? Number(passScoreInput) : null;
      const payload = {
        title: examBundle.exam.title.trim(),
        duration_minutes: examBundle.exam.duration_minutes ?? full.duration_minutes,
        subject_code: examBundle.exam.subject_code || full.subject_code,
        topic: examBundle.exam.topic?.trim() || "",
        difficulty: examBundle.exam.difficulty ?? "",
        questions: canonicalizeQuestionTopics(examBundle.exam.questions, catalogNames),
        published: publishedInput,
        pass_score: passScoreValue,
      };
      let res = await supabase.from("exams").update(payload).eq("id", full.id);
      // pass_score có thể là cột mới chưa chạy migration ở một số môi trường — lùi về không có ngưỡng.
      if (res.error) {
        const { pass_score, ...rest } = payload;
        void pass_score;
        res = await supabase.from("exams").update(rest).eq("id", full.id);
      }
      if (res.error) throw new Error(res.error.message);
      await setItemClasses("exam_classes", "exam_id", full.id, classIdsInput);
      toast("success", "Đã lưu thay đổi.");
      setFull({ ...full, ...payload, pass_score: passScoreValue, classIds: classIdsInput });
      setResult((old) =>
        old
          ? {
              ...old,
              rows: old.rows.map((r) =>
                r.id === full.id
                  ? {
                      ...r,
                      title: payload.title,
                      duration_minutes: payload.duration_minutes,
                      published: payload.published,
                      question_count: payload.questions.length,
                      classIds: classIdsInput,
                    }
                  : r,
              ),
            }
          : old,
      );
    } catch (e) {
      toast("error", e instanceof Error ? e.message : "Không lưu được.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <header>
        <p className="admin-lead" style={{ marginTop: 0 }}>
          Tìm một đề đã đăng, sửa trực tiếp nội dung, đáp án, lời giải hoặc nhãn Chủ đề/Dạng của từng câu, rồi bấm Lưu.
          Đề vẫn giữ nguyên mã số nên mọi bài học đã gắn đề này không cần đổi gì.
          {isCttc && " Ở đây chỉ liệt kê đề của hệ CTTC: ngân hàng trắc nghiệm CNC, Anh văn chuyên ngành, WorldSkills."}
        </p>
      </header>

      {!listOpen && selectedId !== null && (
        <button
          type="button"
          onClick={() => setListOpen(true)}
          className="flex w-full items-center justify-between gap-2 rounded-2xl border border-line bg-surface-2 px-4 py-3 text-left text-sm font-semibold text-ink"
        >
          <span className="min-w-0 truncate">
            Đang sửa đề #{selectedId}
            {full ? ` · ${full.title}` : ""}
          </span>
          <span className="shrink-0 text-xs font-semibold text-primary">Chọn đề khác</span>
        </button>
      )}

      <section className={`space-y-3 rounded-2xl border border-line bg-surface-2 p-4 ${listOpen || selectedId === null ? "" : "hidden"}`}>
        <div className="flex flex-wrap gap-2">
          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(0);
            }}
            placeholder="Tìm tên đề hoặc mã, ví dụ #123…"
            className={`${inputCls} min-w-0 flex-1 basis-64`}
          />
          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(0);
            }}
            className={`${selectCls} w-auto`}
          >
            <option value="all">Tất cả trạng thái</option>
            <option value="published">Đã xuất bản</option>
            <option value="draft">Bản nháp</option>
          </select>
          {!isCttc && <select
            value={classFilter}
            onChange={(e) => {
              setClassFilter(e.target.value);
              setChapterFilter("");
              setLessonFilter("");
              setPage(0);
            }}
            aria-label="Lọc theo lớp"
            className={`${selectCls} w-auto`}
          >
            <option value="">Mọi lớp</option>
            {classes.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>}
          <select
            value={chapterFilter}
            onChange={(e) => {
              setChapterFilter(e.target.value);
              setLessonFilter("");
              setPage(0);
            }}
            aria-label="Lọc theo chương"
            className={`${selectCls} w-auto max-w-full`}
          >
            <option value="">Mọi chương</option>
            {chapterOptions.map((ch) => (
              <option key={ch.id} value={ch.id}>
                {ch.title}
                {!classFilter && ch.classIds.length > 0 ? ` (${classNames(ch.classIds)})` : ""}
              </option>
            ))}
          </select>
          {chapterFilter && (
            <select
              value={lessonFilter}
              onChange={(e) => {
                setLessonFilter(e.target.value);
                setPage(0);
              }}
              aria-label="Lọc theo bài"
              className={`${selectCls} w-auto max-w-full`}
            >
              <option value="">Cả chương</option>
              {lessonOptions.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.title}
                </option>
              ))}
            </select>
          )}
          <label className="flex min-h-11 items-center gap-2 text-sm text-ink">
            <input
              type="checkbox"
              checked={recentOnly}
              onChange={(e) => {
                setRecentOnly(e.target.checked);
                setPage(0);
              }}
              className="h-4 w-4"
            />
            Đề đăng 30 ngày gần đây
          </label>
        </div>

        <div aria-live="polite" className="text-xs text-muted">
          {listBusy ? "Đang tìm…" : listError ? "Không tải được danh sách" : `${count} đề · Mới nhất trước`}
        </div>
        {listError && (
          <p role="alert" className="text-sm text-red-300">
            {listError}{" "}
            <button type="button" onClick={() => setListRetry((n) => n + 1)} className="underline">
              Thử lại
            </button>
          </p>
        )}
        {!listBusy && !listError && rows.length === 0 && <p className="py-6 text-center text-sm text-muted">Không có đề phù hợp.</p>}

        <div className="divide-y divide-line overflow-hidden rounded-xl border border-line">
          {rows.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => selectExam(r.id)}
              className={`flex w-full flex-wrap items-center gap-3 px-3 py-2.5 text-left text-sm hover:bg-surface-2 ${
                selectedId === r.id ? "bg-primary/10" : ""
              }`}
            >
              <span className="min-w-0 flex-1">
                <span className="block truncate text-ink">{r.title}</span>
                <span className="block text-xs text-muted">
                  #{r.id} · {r.question_count} câu · {r.duration_minutes} phút
                  {r.cnc_key && ` · ngân hàng CNC (${r.cnc_key})`}
                  {r.classIds.length > 0 && ` · ${classNames(r.classIds)}`} · {fmtDate(r.created_at)}
                </span>
              </span>
              <span
                className={`shrink-0 rounded-full px-2 py-0.5 text-[12px] font-semibold ${
                  r.published ? "bg-emerald-500/15 text-emerald-300" : "bg-surface-2 text-muted"
                }`}
              >
                {r.published ? "Đã xuất bản" : "Bản nháp"}
              </span>
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between gap-2">
          <button type="button" disabled={page === 0} onClick={() => setPage((p) => p - 1)} className="admin-chip">
            ← Trước
          </button>
          <span className="text-xs text-muted">
            Trang {page + 1} / {pages}
          </span>
          <button type="button" disabled={listBusy || !!listError || page + 1 >= pages} onClick={() => setPage((p) => p + 1)} className="admin-chip">
            Sau →
          </button>
        </div>
      </section>

      {selectedId !== null && (
        <section ref={editorRef} className="scroll-mt-20 space-y-4 rounded-2xl border border-line bg-surface-2 p-4">
          {loadingFull && <p className="text-sm text-muted">Đang tải đề #{selectedId}…</p>}
          {full && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
                <div>
                  <h2 className="admin-h2">Đề #{full.id}</h2>
                  <p className="mt-1 text-xs text-muted">
                    Tạo lúc {fmtDate(full.created_at)}
                    {full.cnc_key && " · Ngân hàng CNC"}
                  </p>
                </div>
                <label className="inline-flex items-center gap-2 text-sm text-ink">
                  <input type="checkbox" checked={publishedInput} onChange={(e) => setPublishedInput(e.target.checked)} />
                  Xuất bản (học sinh thấy được)
                </label>
              </div>

              <details className="group rounded-2xl border border-line bg-surface-2/60">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-4 py-3 text-sm font-semibold text-ink">
                  <span>Mã QR chiếu lên bảng · Gửi trợ giảng xem trước</span>
                  <ChevronDown size={16} className="transition group-open:rotate-180" />
                </summary>
                <div className="space-y-4 px-4 pb-4">
              <ExamQrPanel
                examId={full.id}
                title={full.title}
                meta={[
                  `${questions.length || full.questions.length} câu`,
                  `${full.duration_minutes} phút`,
                  full.classIds.length > 0 ? classNames(full.classIds) : "",
                ]
                  .filter(Boolean)
                  .join(" · ")}
                hint={
                  publishedInput
                    ? undefined
                    : "Đề đang là BẢN NHÁP — học sinh quét mã sẽ thấy “Đề này đang ẩn”. Tích “Xuất bản” rồi bấm Lưu trước khi chiếu."
                }
              />

              <ExamTaSendPanel examId={full.id} />
                </div>
              </details>

              <details className="group rounded-2xl border border-line bg-surface-2/60">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-4 py-3 text-sm font-semibold text-ink">
                  <span className="min-w-0">
                    Cài đặt đề
                    <span className="ml-2 text-xs font-normal text-muted">
                      {[
                        passScoreInput.trim() ? `đạt ≥ ${passScoreInput}` : "chưa đặt điểm đạt",
                        ...(isCttc ? [] : [grade ? `khối ${grade}` : "chưa chọn khối"]),
                        classIdsInput.length ? classNames(classIdsInput) : "toàn trường",
                      ].join(" · ")}
                    </span>
                  </span>
                  <ChevronDown size={16} className="shrink-0 transition group-open:rotate-180" />
                </summary>
                <div className="space-y-4 px-4 pb-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="text-xs font-semibold text-muted">
                  Điểm đạt, thang 10 (để trống = không đánh giá đạt)
                  <input
                    type="number"
                    min={0}
                    max={10}
                    step={0.25}
                    value={passScoreInput}
                    onChange={(e) => setPassScoreInput(e.target.value)}
                    className={`${inputCls} mt-1`}
                  />
                </label>
                {!isCttc && <label className="text-xs font-semibold text-muted">
                  Khối lớp (để tra yêu cầu cần đạt khi gắn nhãn Chủ đề)
                  <select value={grade ?? ""} onChange={(e) => setGradeOverride(e.target.value || null)} className={`${selectCls} mt-1`}>
                    <option value="">— chọn khối —</option>
                    {grades.map((g) => (
                      <option key={g} value={g}>
                        Khối {g}
                      </option>
                    ))}
                  </select>
                </label>}
              </div>

              <ClassPicker selected={classIdsInput} onChange={setClassIdsInput} />
                </div>
              </details>

              <ExamSection
                subjectCode={full.subject_code}
                topicGroups={topicGroups}
                catalogNames={catalogNames}
                lessonPicked={false}
                onChange={setExamBundle}
                externalSeed={seed}
                hideRawText
                highlightIndex={highlightIndex}
              />

              {check && !check.ok && (
                <ul className="space-y-1 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-200">
                  {check.errors.map((e, i) => (
                    <li key={i}>• {e}</li>
                  ))}
                </ul>
              )}
              {missingFigure.length > 0 && <MissingFigureNotice nums={missingFigure} ack={figureAck} onAck={setFigureAck} />}
              {legacyMissingCount > 0 && (
                <p className="text-xs text-muted">
                  {legacyMissingCount} câu có sẵn từ lúc đề được đăng nhắc tới đồ thị/hình nhưng không có ảnh — không chặn Lưu; chỉ cần xem lại nếu học sinh báo thiếu hình.
                </p>
              )}

              <div className="sticky bottom-20 space-y-2 rounded-2xl border border-line bg-panel/95 p-3 shadow-2xl backdrop-blur sm:bottom-4 sm:p-4">
                {questions.length > 1 && (
                  <nav aria-label="Nhảy tới câu" className="flex items-center gap-1.5 overflow-x-auto pb-1">
                    <span className="shrink-0 text-xs font-semibold text-muted">Câu</span>
                    {questions.map((q, i) => {
                      const bad = blockingFlags(activeLintFlags(q)).length > 0;
                      return (
                        <button
                          key={i}
                          type="button"
                          onClick={() => document.getElementById(`exam-q-${i}`)?.scrollIntoView({ behavior: "smooth", block: "start" })}
                          className={`h-9 min-w-9 shrink-0 rounded-lg px-2 text-xs font-bold ${
                            bad ? "bg-red-500/20 text-red-300" : "bg-surface-2 text-ink hover:bg-primary/10"
                          }`}
                          aria-label={`Câu ${i + 1}${bad ? " (có lỗi)" : ""}`}
                        >
                          {i + 1}
                        </button>
                      );
                    })}
                  </nav>
                )}
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={save}
                    disabled={!canSave}
                    className="rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {saving ? "Đang lưu…" : "Lưu thay đổi"}
                  </button>
                  {lintBlocked > 0 && (
                    <span className="text-xs font-semibold text-red-300">Còn {lintBlocked} câu lỗi — sửa hoặc “Bỏ qua cảnh báo” ở khung đỏ.</span>
                  )}
                  {lintBlocked === 0 && missingFigure.length > 0 && !figureAck && (
                    <span className="text-xs font-semibold text-red-300">Còn {missingFigure.length} câu nhắc hình mà thiếu ảnh — tích xác nhận ở khung đỏ.</span>
                  )}
                  {canSave && (
                    <span className="inline-flex items-center gap-1 text-xs text-emerald-300">
                      <CheckCircle2 size={14} /> Sẵn sàng lưu
                    </span>
                  )}
                </div>
              </div>
            </>
          )}
        </section>
      )}
    </div>
  );
}
