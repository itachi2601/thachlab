"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import RequireAuth from "@/components/auth/RequireAuth";
import PracticumShift from "@/components/giang-vien/PracticumShift";

// Trang giảng viên môn thực hành: điểm danh · máy · cuối ca · chấm rubric trong một ca (mobile-first).
export default function GiangVienPage() {
  return <>
    <Navbar />
    <main className="mx-auto min-h-screen w-full max-w-3xl px-4 pb-16 pt-24 sm:px-6 sm:pt-28">
      <RequireAuth><PracticumShift /></RequireAuth>
    </main>
    <Footer variant="app" />
  </>;
}
