"use client";

import { useSyncExternalStore } from "react";
import BaiDocTheDoc, { type BaiDocApi, type TheDoan } from "@/components/shcn/BaiDocTheDoc";
import type { BaiDocCau } from "@/services/shcn-bai-doc";

type Doc = { key: string; ten: string; doan: TheDoan[]; cau: (BaiDocCau & { dap_an: number; giai_thich: string })[] };

const noop = () => () => {};

/** Chấm giả ngay trên máy — chỉ cho trang /dev. */
function fakeApi(doc: Doc, gv: boolean): BaiDocApi {
  const kq: Record<string, boolean> = {};
  return {
    tai: async () => ({
      la_gv: gv,
      questions: doc.cau.map((c) => (gv ? c : { id: c.id, nhom: c.nhom, doan: c.doan, hoi: c.hoi, lua_chon: c.lua_chon })),
      cua_toi: null,
    }),
    traLoi: async (id, chon) => {
      const c = doc.cau.find((x) => x.id === id)!;
      kq[id] = chon === c.dap_an;
      const daNam = doc.cau.filter((x) => x.nhom === "cuoi").every((x) => kq[x.id]);
      return { dung: kq[id], doan: c.doan, giai_thich: kq[id] ? c.giai_thich : null, da_nam: daNam };
    },
  };
}

export default function DevBaiDoc({ docs }: { docs: Doc[] }) {
  // Đọc ?bai=&gv= sau khi gắn (SSR và lần hydrate đầu trả null) để không lệch hydrate.
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  if (!mounted) return null;
  const q = new URLSearchParams(window.location.search);
  const doc = docs.find((d) => d.key === q.get("bai")) ?? docs[0];
  const gv = q.get("gv") === "1";
  return (
    <main className="mx-auto min-h-screen w-full max-w-2xl px-4 pt-6 pb-20 sm:px-6">
      <p className="text-sm text-muted">
        Xem thử (dev) · {doc.key}
        {gv ? " · giáo viên" : ""}
      </p>
      <h1 className="mt-2 font-display text-2xl font-bold leading-tight text-ink">{doc.ten}</h1>
      <BaiDocTheDoc key={`${doc.key}-${gv}`} lessonKey={`dev-${doc.key}`} doan={doc.doan} coCauHoi api={fakeApi(doc, gv)} />
    </main>
  );
}
