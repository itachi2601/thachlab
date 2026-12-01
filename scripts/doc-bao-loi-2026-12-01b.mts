// Chỉ ĐỌC: #178 (quyền đọc đề 1430) và #180 (câu ngân hàng gắn chủ đề bài 32 Sóng dừng). Ghi scripts/logs/bao-loi-2026-12-01-b.json
import { createClient } from "@supabase/supabase-js";
import { readFileSync, writeFileSync } from "node:fs";
for (const l of readFileSync(".env.local", "utf8").split("\n")) { const m = l.match(/^([A-Z_]+)=(.*)$/); if (m) process.env[m[1]] ??= m[2].trim().replace(/^"|"$/g, ""); }
const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
const out: Record<string, unknown> = {};

// #178
{
  const { data: ec } = await sb.from("exam_classes").select("*").eq("exam_id", 1430);
  const { data: lesson } = await sb.from("lessons").select("id,title,chapter_id,published").eq("id", 203).maybeSingle();
  const { data: ch } = await sb.from("chapters").select("id,title,subject_code").eq("id", lesson?.chapter_id ?? -1).maybeSingle();
  const { data: r } = await sb.from("bug_reports").select("user_id").eq("id", 178).maybeSingle();
  const { data: prof } = await sb.from("profiles").select("role").eq("id", r?.user_id ?? "").maybeSingle();
  const { data: mine } = await sb.from("user_classes").select("class_id,status").eq("user_id", r?.user_id ?? "");
  const { data: att } = await sb.from("exam_attempts").select("id,started_at,submitted_at").eq("exam_id", 1430).eq("student_id", r?.user_id ?? "");
  const { count } = await sb.from("exam_attempts").select("id", { count: "exact", head: true }).eq("exam_id", 1430);
  out.b178 = { exam_classes: ec, lesson, chapter: ch, reporter_role: prof?.role, reporter_classes: mine, reporter_attempts: att, total_attempts: count };
}
// #180
{
  const { data: topics } = await sb.from("question_topics").select("id,name,lesson_id,chapter_id").eq("lesson_id", 32);
  const tids = (topics ?? []).map((t) => t.id);
  const rows: { id: number; topic_id: number; source_exam_id: number | null; text: string }[] = [];
  for (let from = 0; ; from += 500) {
    const { data, error } = await sb.from("question_bank").select("id,topic_id,source_exam_id,question,archived").in("topic_id", tids).eq("archived", false).range(from, from + 499);
    if (error) { console.log(error.message); break; }
    for (const b of data ?? []) rows.push({ id: b.id, topic_id: b.topic_id, source_exam_id: b.source_exam_id, text: String((b.question as { question?: string })?.question ?? "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").slice(0, 220) });
    if ((data ?? []).length < 500) break;
  }
  const re = /giao thoa|điện từ|hai nguồn|S_?1|S_?2|cực đại|cực tiểu|ánh sáng|khe|tia|vô tuyến|anten|ăng.?ten|mạch dao động|điện trường|từ trường/i;
  const nghi = rows.filter((r) => re.test(r.text) && !/sóng dừng|nút|bụng/i.test(r.text));
  // Chủ đề cùng chương 7 (để biết gán về đâu)
  const { data: chTopics } = await sb.from("question_topics").select("id,name,lesson_id").eq("chapter_id", topics?.[0]?.chapter_id ?? -1);
  out.b180 = { topics, tong: rows.length, nghi_count: nghi.length, nghi, chTopics };
}
writeFileSync("scripts/logs/bao-loi-2026-12-01-b.json", JSON.stringify(out, null, 1));
console.log("xong");
