"use client";

// Xem thử khung video thông báo SHCN + 3 câu kiểm tra, không cần DB (API giả, chấm ngay trên máy).
//   /dev/shcn-video?src=<url mp4>   (mặc định /_tmp-shcn.mp4: chép ra/<id>.mp4 vào public/ lúc thử, KHÔNG commit)
import { useMemo } from "react";
import ShcnWeekVideo, { type ShcnVideoApi } from "@/components/dashboard/ShcnWeekVideo";
import kb from "@/content/shcn-video/cdck26c-tuan-14.json";

export default function Page() {
  const src = typeof window === "undefined" ? "/_tmp-shcn.mp4" : new URLSearchParams(window.location.search).get("src") ?? "/_tmp-shcn.mp4";
  const api = useMemo<ShcnVideoApi>(
    () => ({
      load: async () => ({
        video_url: src,
        poster_url: null,
        duration_s: 84.7,
        questions: kb.cau_hoi.map((q, i) => ({ hoi: q.hoi, lua_chon: q.lua_chon, giay: [18.6, 5.5, 50.1][i] ?? 0 })),
        cua_em: null,
      }),
      log: async () => {},
      submit: async (answers) => {
        const ket_qua = kb.cau_hoi.map((q, i) => ({ dung: answers[i] === q.dap_an, giay: [18.6, 5.5, 50.1][i] ?? 0, giai_thich: answers[i] === q.dap_an ? q.giai_thich : null }));
        const dung = ket_qua.filter((k) => k.dung).length;
        return { ket_qua, dung, tong: ket_qua.length, dat: dung === ket_qua.length };
      },
    }),
    [src],
  );
  return (
    <main className="mx-auto max-w-xl p-4">
      <h1 className="mb-2 text-lg font-bold">Xem thử: video thông báo SHCN tuần {kb.tuan}</h1>
      <ShcnWeekVideo sessionId={0} weekNo={kb.tuan} api={api} />
    </main>
  );
}
