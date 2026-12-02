"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import RequireAuth from "@/components/auth/RequireAuth";
import NotRegistered from "@/components/tro-giang/NotRegistered";
import TaDemoBanner from "@/components/tro-giang/TaDemoBanner";
import BanGiaoFeed from "@/components/tro-giang/BanGiaoFeed";
import { useAssistantOrDemo } from "@/lib/tro-giang/useAssistant";

function BanGiaoLoader() {
  const { assistant, demo } = useAssistantOrDemo();
  // ?buoi=<id> từ thông báo "Bàn giao buổi…" — đọc ở client vì site xuất tĩnh.
  const [highlightId] = useState<string | null>(() =>
    typeof window === "undefined" ? null : new URLSearchParams(window.location.search).get("buoi"),
  );

  if (assistant === undefined) return <p className="text-slate-400">Đang tải…</p>;
  if (assistant === null)
    return <NotRegistered note="Liên hệ giáo viên để được thêm vào danh sách trợ giảng." />;

  return (
    <>
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-white">Bàn giao buổi lên lớp</h1>
        <p className="mt-1 text-sm text-slate-400">
          Báo cáo của các buổi trước trong tuần, cùng khối lớp: đã dạy tới đâu, lỗi lớp hay mắc, học sinh cần chú ý.
          Đọc trước khi vào lớp để chữa tiếp đúng chỗ.
        </p>
      </div>
      {demo ? (
        <p className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-400">
          Bản giả lập không có dữ liệu bàn giao. Giáo viên xem báo cáo thật ở Quản trị → Trợ giảng → Bàn giao buổi.
        </p>
      ) : (
        <BanGiaoFeed mode="ta" highlightId={highlightId} />
      )}
      {demo && <TaDemoBanner raised />}
    </>
  );
}

export default function BanGiaoPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto min-h-screen w-full max-w-lg px-5 pt-28 pb-16">
        <RequireAuth>
          <BanGiaoLoader />
        </RequireAuth>
      </main>
      <Footer variant="app" />
    </>
  );
}
