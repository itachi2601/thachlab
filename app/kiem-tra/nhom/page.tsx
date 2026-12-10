"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import RequireAuth from "@/components/auth/RequireAuth";
import { EXAM_GROUP_CODE_RE, examTakePath } from "@/lib/exam-link";
import { takeExamFromGroup, type ExamGroupTakeError } from "@/services/exam-groups";

/**
 * /kiem-tra/nhom/?ma=<CODE> — đích của mã QR "nhóm đề": cả lớp quét CHUNG một mã, mỗi người được chia
 * một đề lần lượt (RPC `exam_group_take`), rồi chuyển thẳng sang /kiem-tra/lam. Quét lại → đúng đề cũ.
 * Cần đăng nhập để biết ai nhận đề nào; RequireAuth giữ `?next=` nên đăng nhập xong quay lại đúng mã.
 * N1 một màn một việc: chỉ một dòng trạng thái hoặc một câu lỗi + nút Thử lại.
 */

const ERROR_TEXT: Record<ExamGroupTakeError | "bad_code", string> = {
  bad_code: "Mã nhóm đề không hợp lệ. Vui lòng quét lại mã trên bảng.",
  auth_required: "Vui lòng đăng nhập để nhận đề.",
  group_not_found: "Không tìm thấy nhóm đề này. Vui lòng kiểm tra lại mã trên bảng.",
  group_closed: "Nhóm đề này đã đóng. Vui lòng liên hệ giáo viên.",
  network: "Không kết nối được máy chủ. Kiểm tra mạng rồi bấm Thử lại.",
};

function readCode(params: URLSearchParams | null): string {
  const fromHook = params?.get("ma");
  const raw = fromHook ?? (typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("ma") : "");
  return (raw ?? "").trim().toUpperCase();
}

function GroupLoader() {
  const router = useRouter();
  const params = useSearchParams();
  const code = readCode(params);
  const validCode = EXAM_GROUP_CODE_RE.test(code);
  const [takeError, setTakeError] = useState<ExamGroupTakeError | null>(null);
  const [attempt, setAttempt] = useState(0);
  const error: ExamGroupTakeError | "bad_code" | null = validCode ? takeError : "bad_code";

  useEffect(() => {
    if (!validCode) return;
    let cancelled = false;
    void takeExamFromGroup(code).then((res) => {
      if (cancelled) return;
      if ("examId" in res) router.replace(examTakePath(res.examId));
      else setTakeError(res.error);
    });
    return () => {
      cancelled = true;
    };
  }, [code, validCode, attempt, router]);

  if (!error) return <p className="text-center text-slate-400">Đang nhận đề…</p>;

  return (
    <div className="mx-auto max-w-md rounded-2xl border border-white/10 bg-panel p-6 text-center">
      <p className="text-slate-200">{ERROR_TEXT[error]}</p>
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {error === "network" && (
          <button
            type="button"
            onClick={() => {
              setTakeError(null);
              setAttempt((n) => n + 1);
            }}
            className="min-h-11 rounded-xl bg-primary px-5 text-sm font-semibold text-white"
          >
            Thử lại
          </button>
        )}
        <Link
          href="/quet-ma"
          className="inline-flex min-h-11 items-center rounded-xl border border-white/15 px-5 text-sm font-semibold text-white"
        >
          Quét mã khác
        </Link>
      </div>
    </div>
  );
}

export default function ExamGroupPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto min-h-screen w-full max-w-6xl px-6 pt-28 pb-20 lg:px-8">
        <RequireAuth>
          <Suspense fallback={<p className="text-center text-slate-400">Đang tải…</p>}>
            <GroupLoader />
          </Suspense>
        </RequireAuth>
      </main>
      <Footer variant="app" />
    </>
  );
}
