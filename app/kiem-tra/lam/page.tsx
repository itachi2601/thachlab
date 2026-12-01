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
  const [error, setError] = useState("");

  // Chỉ tải đề MỘT lần cho mỗi (học sinh, đề). Trước đây effect phụ thuộc cả object `session`/`realProfile`:
  // mỗi lần Supabase làm mới token (~1 giờ/lần, rơi đúng lúc đang làm bài) là tải lại đề; mạng chập một nhịp
  // → `setError` → ExamRunner bị gỡ giữa chừng, em mất bài đang làm (báo "tự nhảy câu" 24/10/2026).
  const userId = session?.user.id ?? null;
  const role = realProfile?.role ?? null;
  const loadedKeyRef = useRef<string | null>(null);
  useEffect(() => {
    if (!userId || !id) return;
    const key = `${userId}:${id}`;
    if (loadedKeyRef.current === key) return;
    loadedKeyRef.current = key;
    void (async () => {
      const supabase = getSupabase();
      // Đề lấy qua RPC get_exam_for_taking: học sinh nhận bản đã lược đáp án (P0 #1) — không còn
      // select exams.questions. Không có quyền/không tồn tại → RPC không trả dòng nào.
      const loadExam = () => fetchExamForTaking(id).catch(() => null);
      let data = await loadExam();
      // Đề mẫu: em vừa đăng ký có thể chưa có dòng lớp, RLS chặn đọc đề.
      // Vào đúng lớp của đề rồi đọc lại một lần.
      const isStaff = role === "admin" || role === "instructor" || role === "tro_giang";
      if (!data && !isStaff) {
        const joined = await joinSampleClassIfUnset(id, userId).catch(() => false);
        if (joined) data = await loadExam();
      }
      if (!data) {
        setError("Không tìm thấy đề này.");
        return;
      }
      if (!data.published) {
        setError("Đề này đang ẩn, chưa thể làm bài.");
        return;
      }
      // Chặn học sinh làm đề không thuộc lớp của mình (đoán/chia sẻ id đề) —
      // staff (admin/instructor/tro_giang) không bị chặn, khớp RLS phía DB
      // (migration 20260927150000_exam_class_access.sql).
      if (!isStaff) {
        const [{ data: examClasses }, myClassIds] = await Promise.all([
          supabase.from("exam_classes").select("class_id").eq("exam_id", id),
          fetchMyClassIds(userId),
        ]);
        const examClassIds = (examClasses ?? []).map((r) => r.class_id as number);
        let allowed = visibleTo(examClassIds, myClassIds);
        if (!allowed) {
          const joined = await joinSampleClassIfUnset(id, userId).catch(() => false);
          if (joined) {
            const again = await fetchMyClassIds(userId);
            allowed = visibleTo(examClassIds, again);
          }
        }
        if (!allowed) {
          setError("Đề này không thuộc lớp của tài khoản, không thể làm bài.");
          return;
        }
      }
      setExam(data);
    })();
  }, [userId, id, role]);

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
  else if (error) body = <p className="text-center text-red-400">{error}</p>;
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
