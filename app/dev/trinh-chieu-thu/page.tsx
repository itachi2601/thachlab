"use client";
// Trang thử trình chiếu (dev): chiếu thật LessonPresenter với khung video thí nghiệm.
// ?tn=boylecharles|chuyenthe|camungdt  ?ngang (dùng video_ngang trong JSON; không có = bản dọc)  ?dark  ?p=<trang>
// Trang 1 = khung video, 2 = hộp video tĩnh, 3 = hình/bảng/công thức, 4 = trang lý thuyết chữ thường.
import dynamic from "next/dynamic";
import { useEffect, useMemo } from "react";
import boyle from "@/content/thi-nghiem/video-khung/tn-l12-boylecharles-01.json";
import chuyenthe from "@/content/thi-nghiem/video-khung/tn-l12-chuyenthe-01.json";
import camungdt from "@/content/thi-nghiem/video-khung/tn-l12-camungdt-01.json";
import type { LessonItem } from "@/features/lessons/types";
const P = dynamic(() => import("@/components/lessons/LessonPresenter"), { ssr: false });
const CLIPS: Record<string, Record<string, unknown>> = { boylecharles: boyle, chuyenthe, camungdt };
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
const q = () => (typeof window === "undefined" ? "" : window.location.search);
export default function Page() {
  const items = useMemo(() => {
    const sp = new URLSearchParams(q());
    if (typeof window !== "undefined") localStorage.setItem("thachlab-presenter-bg", sp.has("dark") ? "dark" : "light");
    const d: Record<string, unknown> = { ...(CLIPS[sp.get("tn") ?? "boylecharles"] ?? boyle) };
    if (!sp.has("ngang")) delete d.video_ngang;
    const src = d.video as string;
    const body = `<h2>I. Khung tương tác</h2><p>Đoạn dẫn.</p>
<!--video:x--><div class="tl-box tl-box--video tl-box--khung" data-khung="${esc(JSON.stringify(d))}"><p class="tl-label">Video thí nghiệm</p><div class="tl-video tl-video--doc"><video src="${src}" controls></video></div></div>
<h2>II. Video tĩnh</h2><div class="tl-box tl-box--video"><p class="tl-label">Video thí nghiệm</p><div class="tl-video tl-video--doc"><video src="${src}" controls></video></div><p>Nhìn vào: hình dạng đồ thị.</p></div>
<h2>III. Hình, bảng, công thức</h2><p>Công thức $F = ma$ và</p><svg viewBox="0 0 800 300" width="800" height="300"><rect width="800" height="300" fill="#dbeafe"/><text x="40" y="150" font-size="40">SVG 800x300</text></svg><div class="table-scroll"><table><tr><th>A</th><th>B</th></tr><tr><td>1</td><td>2</td></tr></table></div><p>$$\\frac{a}{b}=c$$</p>
<h2>IV. Lý thuyết chữ thường</h2><p>Chất khí gồm các phân tử chuyển động hỗn loạn không ngừng. Khi nhiệt độ tăng, động năng trung bình của phân tử tăng, nên áp suất lên thành bình tăng nếu thể tích không đổi.</p><ul><li>Thể tích giảm thì áp suất tăng (nhiệt độ không đổi).</li><li>Nhiệt độ tăng thì áp suất tăng (thể tích không đổi).</li></ul><p>Công thức: $pV = nRT$.</p>`;
    return [{ id: 1, lesson_id: 1, kind: "ly_thuyet", title: "Bài thử", subtitle: "", body_html: body, summary_html: "", video_url: "", pdf_url: "", questions: [], exam_ids: [], due_at: null, sort_order: 1, required: true, quiz_min_correct: null }] as unknown as LessonItem[];
  }, []);
  useEffect(() => {
    const p = Number(new URLSearchParams(q()).get("p") ?? 0);
    const t = setTimeout(() => {
      document.querySelector<HTMLElement>(".presenter-cover-start")?.click();
      for (let i = 1; i < p; i++) document.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
    }, 1500);
    return () => clearTimeout(t);
  }, []);
  return <P lessonTitle="Bài thử" items={items} onClose={() => {}} />;
}
