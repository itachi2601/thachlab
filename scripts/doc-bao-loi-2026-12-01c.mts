// Chỉ ĐỌC: câu question_bank có source_exam_id=1004 + topic, để gán lại chủ đề (#180)
import { createClient } from "@supabase/supabase-js";
import { readFileSync, writeFileSync } from "node:fs";
for (const l of readFileSync(".env.local", "utf8").split("\n")) { const m = l.match(/^([A-Z_]+)=(.*)$/); if (m) process.env[m[1]] ??= m[2].trim().replace(/^"|"$/g, ""); }
const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
const { data: ex } = await sb.from("exams").select("id,title,topic").eq("id", 1004).maybeSingle();
const { data } = await sb.from("question_bank").select("id,topic_id,topic_name,source_index,archived,question").eq("source_exam_id", 1004).order("source_index");
writeFileSync("scripts/logs/bao-loi-2026-12-01-c.json", JSON.stringify({ ex, rows: (data ?? []).map((b) => ({ id: b.id, topic_id: b.topic_id, topic_name: b.topic_name, i: b.source_index, archived: b.archived, text: String((b.question as { question?: string })?.question ?? "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").slice(0, 200) })) }, null, 1));
console.log("xong", data?.length);
