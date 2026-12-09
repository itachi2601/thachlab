// Chỉ ĐỌC: dữ liệu cho đợt báo lỗi 9/12/2026 (#190–#216).
import { createClient } from "@supabase/supabase-js";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
for (const l of readFileSync(".env.local", "utf8").split("\n")) { const m = l.match(/^([A-Z_]+)=(.*)$/); if (m) process.env[m[1]] ??= m[2].trim().replace(/^"|"$/g, ""); }
const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
const out: Record<string, unknown> = {};

const { data: reps } = await sb.from("bug_reports").select("id,created_at,user_id,reporter_name,page_url,description,screenshot_path").gte("id", 190).lte("id", 216).order("id");
const uids = [...new Set((reps ?? []).map((r) => r.user_id).filter(Boolean))];
const { data: profs } = await sb.from("profiles").select("id,full_name,class_name,role,student_code,track").in("id", uids);
const pm = new Map((profs ?? []).map((p) => [p.id, p]));
out.reports = (reps ?? []).map((r) => ({ ...r, profile: pm.get(r.user_id) ?? null }));

const { data: exams } = await sb.from("exams").select("id,created_at,title,published,question_count,duration_minutes,subject_code,topic").in("id", [1444, 1445, 1500]);
out.exams = exams;
const { data: ec } = await sb.from("exam_classes").select("exam_id,class_id").in("exam_id", [1444, 1445, 1500]);
out.exam_classes = ec;
const { data: cls } = await sb.from("classes").select("id,name,slug");
out.classes = cls;
for (const id of [1444, 1445, 1500]) {
  const { data: at } = await sb.from("exam_attempts").select("student_id,started_at,submitted_at,item_id").eq("exam_id", id).order("started_at");
  out[`attempts_${id}`] = {
    n: at?.length,
    first: at?.[0],
    last: at?.at(-1),
    reporters_with_attempt: (at ?? []).filter((a) => uids.includes(a.student_id)).map((a) => ({ who: pm.get(a.student_id)?.full_name, started_at: a.started_at, submitted_at: a.submitted_at })),
  };
}
const { data: li } = await sb.from("lesson_items").select("id,lesson_id,kind,title,exam_ids,published_at,due_at").or("exam_ids.cs.{1444},exam_ids.cs.{1445},exam_ids.cs.{1500},lesson_id.eq.7");
out.lesson_items = li;
const { data: les } = await sb.from("lessons").select("id,title,chapter_id,published").eq("id", 7);
out.lesson7 = les;
const { data: e1500 } = await sb.from("exams").select("questions").eq("id", 1500).single();
out.exam1500_questions = e1500?.questions;
mkdirSync("scripts/logs", { recursive: true });
writeFileSync("scripts/logs/dump-bao-loi-2026-12-09.json", JSON.stringify(out, null, 1));
console.log("XONG", Object.keys(out));
