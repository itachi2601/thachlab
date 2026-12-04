"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import RequireAuth from "@/components/auth/RequireAuth";
import StudentGroupPicker from "@/components/lop-hoc/StudentGroupPicker";
import { learningHrefOf } from "@/services/subjects";

/** Chọn nhóm thuyết trình: /lop-hoc/nhom-thuyet-trinh?mon=<mã môn> (mặc định gcpt). */
function Inner() {
  const mon = useSearchParams().get("mon") || "gcpt";
  const back = learningHrefOf(mon);
  return (
    <>
      <Link href={back} prefetch={false} className="mb-3 inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-primary">
        <ArrowLeft size={16} aria-hidden /> Về lớp học
      </Link>
      <StudentGroupPicker subjectCode={mon} />
    </>
  );
}

export default function NhomThuyetTrinhPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto min-h-screen w-full max-w-xl px-4 pt-24 pb-24 sm:px-5 sm:pt-28">
        <RequireAuth>
          <Suspense fallback={<p className="text-[15px] text-muted">Đang tải…</p>}>
            <Inner />
          </Suspense>
        </RequireAuth>
      </main>
      <Footer variant="app" />
    </>
  );
}
