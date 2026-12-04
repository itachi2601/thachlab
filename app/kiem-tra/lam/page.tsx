"use client";

import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import RequireAuth from "@/components/auth/RequireAuth";
import ReadingZone from "@/components/ui/ReadingZone";
import { useAuth } from "@/components/auth/AuthProvider";
import TeacherViewBanner from "@/components/auth/TeacherViewBanner";
import { useTeacherView } from "@/components/auth/useTeacherView";
import ExamRunner from "@/components/exams/ExamRunner";
import type { ExamForTaking } from "@/features/exams/types";
import { getSupabase } from "@/services/supabase";
import { fetchExamForTaking } from "@/services/exam-server";
import { fetchMyClassIds } from "@/services/classes";
import { visibleTo } from "@/services/content";
import { joinSampleClassIfUnset } from "@/services/exam-sample-join";

// Một số iOS/Safari đời cũ không cập nhật useSearchParams() đúng lúc khi trang
// được phục hồi từ bfcache (nút Back) hoặc mở thẳng từ link ngoài (Zalo/Messenger) —
// khi đó searchParams rỗng dù địa chỉ thật sự có "?id=...". Đọc thẳng
// window.location.search làm phương án dự phòng để không báo nhầm "thiếu mã đề".
function readIdFromLocation(): number | null {
  if (typeof window === "undefined") return null;
  const raw = new URLSearchParams(window.location.search).get("id");
  return raw ? Number(raw) : null;
}

type LoadError = "network" | "not_found" | "hidden" | "not_in_class" | "unavailable";

const ERROR_TEXT: Record<LoadError, string> = {
  network: "Không kết nối được máy chủ. Kiểm tra mạng rồi bấm Thử lại.",
  not_found: "Không tìm thấy đề này. Mã đề có thể chưa đúng hoặc đề đã được thay bằng đề khác.",
  hidden: "Đề này đang ẩn, chưa thể làm bài. Vui lòng liên hệ giáo viên.",
  not_in_class: "Đề này không thuộc lớp của tài khoản đang đăng nhập. Kiểm tra lại tài khoản hoặc liên hệ giáo viên để được thêm vào lớp.",
  unavailable:
    "Chưa mở được đề này. Đề có thể đang ẩn, đã được thay bằng đề khác, hoặc tài khoản chưa được duyệt vào lớp. Bấm Thử lại; nếu vẫn lỗi, vui lòng liên hệ giáo viên.",
};

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Thử lại khi lỗi mạng/5xx: 3 lượt (0 · 0,5 s · 1,5 s). Cả lớp vào cùng lúc trên Wi-Fi trường hay chập một nhịp. */
async function withRetry<T>(fn: () => Promise<T>): Promise<T> {
  const waits = [500, 1500];
  for (let i = 0; ; i++) {
    try {
      return await fn();
    } catch (e) {
      if (i >= waits.length) throw e;
      await sleep(waits[i]);
    }
  }
}

/**
 * RPC trả 0 dòng cho học sinh trong nhiều ca (đề không tồn tại, đang ẩn, không thuộc lớp). Đoán ca nào
 * từ những gì học sinh đọc được, để câu báo chỉ đúng hướng thay vì luôn "không tìm thấy". Lỗi khi đoán
 * → câu chung có nút Thử lại.
 */
async function explainMissing(examId: number, userId: string): Promise<LoadError> {
  try {
    const [{ data: rows, error }, mine] = await Promise.all([
      getSupabase().from("exam_classes").select("class_id").eq("exam_id", examId),
      fetchMyClassIds(userId),
    ]);
    if (error) return "unavailable";
    const examClassIds = (rows ?? []).map((r) => r.class_id as number);
    if (examClassIds.length > 0 && !visibleTo(examClassIds, mine)) return "not_in_class";
    return "unavailable";
  } catch {
    return "unavailable";
  }
}

function ExamLoader() {
  const { session, realProfile } = useAuth();
  const { isTeacherView } = useTeacherView();
  const searchParams = useSearchParams();
  const [fallbackId, setFallbackId] = useState<number | null>(() => readIdFromLocation());

  useEffect(() => {
    const sync = () => setFallbackId(readIdFromLocation());
    window.addEventListener("pageshow", sync);
    return () => window.removeEventListener("pageshow", sync);
  }, []);

  const id = Number(searchParams.get("id")) || fallbackId || 0;
  const itemIdParam = searchParams.get("item");
  const itemId = itemIdParam ? Number(itemIdParam) : null;
  const [exam, setExam] = useState<ExamForTaking | null>(null);
  const [minCorrect, setMinCorrect] = useState<number | null>(null);
  const [theoryLessonId, setTheoryLessonId] = useState<number | null>(null);
  const [error, setError] = useState<LoadError | null>(null);
  const [attempt, setAttempt] = useState(0);

  // Chỉ tải đề MỘT lần cho mỗi (học sinh, đề). Trước đây effect phụ thuộc cả object `session`/`realProfile`:
  // mỗi lần Supabase làm mới token (~1 giờ/lần, rơi đúng lúc đang làm bài) là tải lại đề; mạng chập một nhịp
  // → `setError` → ExamRunner bị gỡ giữa chừng, em mất bài đang làm (báo "tự nhảy câu" 24/10/2026).
  // Lần tải HỎNG thì xoá khoá (12/2026): trước đây lỗi mạng bị nuốt thành "Không tìm thấy đề" và khoá luôn
  // việc tải lại — học sinh phải tải lại cả trang. Nay tự thử lại 2 lần, rồi hiện nút "Thử lại" (`attempt`).
  const userId = session?.user.id ?? null;
  const role = realProfile?.role ?? null;
  const loadedKeyRef = useRef<string | null>(null);
  useEffect(() => {
    if (!userId || !id) return;
    const key = `${userId}:${id}:${attempt}`;
    if (loadedKeyRef.current === key) return;
    loadedKeyRef.current = key;
    void (async () => {
      const supabase = getSupabase();
      const fail = (e: LoadError) => {
        setError(e);
      };
      // Đề lấy qua RPC get_exam_for_taking: học sinh nhận bản đã lược đáp án (P0 #1) — không còn
      // select exams.questions. Không có quyền/không tồn tại/đang ẩn → RPC không trả dòng nào (null);
      // lỗi mạng/5xx/401 → ném lỗi, KHÔNG được coi là "không có đề".
      const loadExam = () => withRetry(() => fetchExamForTaking(id));
      let data: ExamForTaking | null;
      try {
        data = await loadExam();
      } catch {
        fail("network");
        return;
      }
      // Đề mẫu: em vừa đăng ký có thể chưa có dòng lớp, RLS chặn đọc đề.
      // Vào đúng lớp của đề rồi đọc lại một lần.
      const isStaff = role === "admin" || role === "instructor" || role === "tro_giang";
      if (!data && !isStaff) {
        const joined = await joinSampleClassIfUnset(id, userId).catch(() => false);
        if (joined) data = await loadExam().catch(() => null);
      }
      if (!data) {
        fail(isStaff ? "not_found" : await explainMissing(id, userId));
        return;
      }
      if (!data.published) {
        fail("hidden");
        return;
      }
      // Chặn học sinh làm đề không thuộc lớp của mình (đoán/chia sẻ id đề) —
      // staff (admin/instructor/tro_giang) không bị chặn, khớp RLS phía DB
      // (migration 20260927150000_exam_class_access.sql).
      if (!isStaff) {
        let examClassIds: number[];
        let myClassIds: number[] | null;
        try {
          const [{ data: examClasses, error: ecErr }, mine] = await withRetry(() =>
            Promise.all([supabase.from("exam_classes").select("class_id").eq("exam_id", id), fetchMyClassIds(userId)]),
          );
          if (ecErr) throw ecErr;
          examClassIds = (examClasses ?? []).map((r) => r.class_id as number);
          myClassIds = mine;
        } catch {
          fail("network");
          return;
        }
        let allowed = visibleTo(examClassIds, myClassIds);
        if (!allowed) {
          const joined = await joinSampleClassIfUnset(id, userId).catch(() => false);
          if (joined) {
            const again = await fetchMyClassIds(userId).catch(() => myClassIds);
            allowed = visibleTo(examClassIds, again);
          }
        }
        if (!allowed) {
          fail("not_in_class");
          return;
        }
      }
      setError(null);
      setExam(data);
    })();
  }, [userId, id, role, attempt]);

  useEffect(() => {
    if (!session || !itemId) return;
    getSupabase()
      .from("lesson_items")
      .select("kind, quiz_min_correct, lesson_id, exam_ids")
      .eq("id", itemId)
      .single()
      .then(({ data }) => {
        if (data?.kind === "ly_thuyet") {
          // Link cũ (tab mở sẵn, dấu trang, tin nhắn): quiz của mục đã được tạo lại với mã đề mới (vd. 945 → 1226,
          // 27/10/2026). Đề cũ không còn gắn mục lý thuyết nên server khoá đáp án và nút Kiểm tra báo "kiểm tra mạng"
          // (báo lỗi #151). Chuyển sang đề hiện tại của mục.
          const current = (data.exam_ids as number[] | null) ?? [];
          if (current.length > 0 && !current.includes(id)) {
            window.location.replace(`/kiem-tra/lam/?id=${current[0]}&item=${itemId}`);
            return;
          }
          setMinCorrect((data.quiz_min_correct as number | null) ?? null);
          setTheoryLessonId((data.lesson_id as number | null) ?? null);
        }
      });
  }, [session, itemId, id]);

  let body: ReactNode;
  if (!id) body = <p className="text-center text-slate-400">Thiếu mã đề trong địa chỉ.</p>;
  else if (error)
    body = (
      <div role="alert" className="mx-auto max-w-md text-center">
        <p className="text-danger">{ERROR_TEXT[error]}</p>
        {error === "network" || error === "unavailable" ? (
          <button
            type="button"
            onClick={() => {
              setError(null);
              setAttempt((n) => n + 1);
            }}
            className="mt-4 min-h-11 rounded-ui-md bg-primary px-5 text-sm font-semibold text-white"
          >
            Thử lại
          </button>
        ) : null}
      </div>
    );
  else if (!exam) body = <p className="text-center text-slate-400">Đang tải đề…</p>;
  else body = <ExamRunner exam={exam} itemId={itemId} minCorrect={minCorrect} theoryLessonId={theoryLessonId} teacherView={isTeacherView} />;
  return (
    <>
      <TeacherViewBanner />
      {body}
    </>
  );
}

export default function TakeExamPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto min-h-screen w-full max-w-6xl px-6 pt-28 pb-20 lg:px-8">
        <RequireAuth>
          <ReadingZone>
            <Suspense
              fallback={<p className="text-center text-slate-400">Đang tải…</p>}
            >
              <ExamLoader />
            </Suspense>
          </ReadingZone>
        </RequireAuth>
      </main>
      <Footer variant="app" />
    </>
  );
}
