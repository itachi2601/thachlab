// Chỉ ĐỌC: #212/#213 (bài 7 L12 Luyện tập "thiếu đề"/"không có hình") — đề 71 + câu ngân hàng theo topic của bài 7.
import { createClient } from "@supabase/supabase-js";
import { readFileSync, writeFileSync } from "node:fs";
for (const l of readFileSync(".env.local", "utf8").split("\n")) { const m = l.match(/^([A-Z_]+)=(.*)$/); if (m) process.env[m[1]] ??= m[2].trim().replace(/^"|"$/g, ""); }
const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
const { data: e71 } = await sb.from("exams").select("id,title,published,question_count,questions").eq("id", 71).single();
const { data: topics } = await sb.from("question_topics").select("id,name,lesson_id").eq("lesson_id", 7);
const tids = (topics ?? []).map((t) => t.id);
const { data: bank } = await sb.from("question_bank").select("id,topic_id,source_exam_id,question,archived").eq("archived", false).in("topic_id", tids.length ? tids : [-1]).limit(2000);
const { data: att } = await sb.from("exam_attempts").select("exam_id,item_id,started_at,submitted_at,responses").eq("student_id", "928677cb-7f26-4db3-bde2-0a34195a0d56").gte("started_at", "2026-12-05").limit(20);
writeFileSync("scripts/logs/dump-bao-loi-2026-12-09d.json", JSON.stringify({ e71, topics, bank, att }, null, 1));
console.log("XONG", e71?.question_count, topics?.length, bank?.length);
