// Chỉ ĐỌC: dữ liệu cho báo lỗi #178 #180 #181 #182 (01/12/2026). Ghi scripts/logs/bao-loi-2026-12-01-chi-tiet.json
import { createClient } from "@supabase/supabase-js";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
for (const l of readFileSync(".env.local", "utf8").split("\n")) { const m = l.match(/^([A-Z_]+)=(.*)$/); if (m) process.env[m[1]] ??= m[2].trim().replace(/^"|"$/g, ""); }
const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
const out: Record<string, unknown> = {};

// #182 đề 1444 câu 28 (+ lân cận để kiểm câu chùm)
{
  const { data, error } = await sb.from("exams").select("id,title,published,question_count,questions").eq("id", 1444).maybeSingle();
  const qs = (data?.questions as unknown[]) ?? [];
  out.e1444 = { error: error?.message, title: data?.title, n: qs.length, q25_29: qs.slice(24, 29).map((q, i) => ({ idx: 24 + i, q })) };
}
// #178 đề 1430 có tồn tại / published?
{
  const { data, error } = await sb.from("exams").select("id,title,published,question_count,created_at").eq("id", 1430).maybeSingle();
  const { data: li } = await sb.from("lesson_items").select("id,lesson_id,kind,title,published_at").contains("exam_ids", [1430]);
  const { data: ca } = await sb.from("class_assessments").select("id,class_id,published_at").eq("exam_id", 1430);
  out.e1430 = { error: error?.message, exam: data, lesson_items: li, class_assessments: ca };
}
// #180 bài 32 mục luyện tập: chủ đề từng câu
{
  const { data: lesson } = await sb.from("lessons").select("id,title,chapter_id").eq("id", 32).maybeSingle();
  const { data: items } = await sb.from("lesson_items").select("id,kind,title,exam_ids").eq("lesson_id", 32);
  const ids = (items ?? []).flatMap((i) => (i.exam_ids as number[] | null) ?? []);
  const { data: exams } = await sb.from("exams").select("id,title,topic,question_count,questions").in("id", ids.length ? ids : [-1]);
  out.l32 = {
    lesson, items: (items ?? []).map((i) => ({ id: i.id, kind: i.kind, title: i.title, exam_ids: i.exam_ids })),
    exams: (exams ?? []).map((e) => ({
      id: e.id, title: e.title, topic: e.topic, n: e.question_count,
      keys: Object.keys(((e.questions as Record<string, unknown>[]) ?? [])[0] ?? {}),
      cau: ((e.questions as Record<string, unknown>[]) ?? []).map((q, k) => ({
        k, chu_de: q.topic ?? q.chu_de ?? q.tag ?? null, dang: q.dang ?? null,
        text: String(q.question ?? q.content ?? q.text ?? "").replace(/<[^>]+>/g, "").slice(0, 160),
      })),
    })),
  };
}
// #181 người báo + mục bài 166
{
  const { data: r } = await sb.from("bug_reports").select("id,description,page_url,screenshot_path").eq("id", 181).maybeSingle();
  const { data: items } = await sb.from("lesson_items").select("id,kind,title,exam_ids").eq("lesson_id", 166);
  out.b181 = { report: r, items };
}
mkdirSync("scripts/logs", { recursive: true });
writeFileSync("scripts/logs/bao-loi-2026-12-01-chi-tiet.json", JSON.stringify(out, null, 1));
console.log("xong");
