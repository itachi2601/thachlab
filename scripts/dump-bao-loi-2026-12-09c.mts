// Chỉ ĐỌC: ghi danh lớp học phần của SV CTTC báo lỗi đề 1445 (4/12/2026).
import { createClient } from "@supabase/supabase-js";
import { readFileSync, writeFileSync } from "node:fs";
for (const l of readFileSync(".env.local", "utf8").split("\n")) { const m = l.match(/^([A-Z_]+)=(.*)$/); if (m) process.env[m[1]] ??= m[2].trim().replace(/^"|"$/g, ""); }
const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
const { data: reps } = await sb.from("bug_reports").select("id,user_id").gte("id", 195).lte("id", 211);
const uids = [...new Set((reps ?? []).map((r) => r.user_id))];
const { data: ce } = await sb.from("course_enrollments").select("course_id,student_id,status,enrolled_at,approved_at").in("student_id", uids);
const { data: co } = await sb.from("course_offerings").select("id,name,join_code,status,subject_id,enrollment_mode");
const { data: all12 } = await sb.from("course_enrollments").select("student_id,status").eq("course_id", 12);
const ids12 = (all12 ?? []).map((r) => r.student_id);
const { data: uc23 } = await sb.from("user_classes").select("user_id,status").eq("class_id", 23);
const in23 = new Set((uc23 ?? []).map((r) => r.user_id));
const { data: profs } = await sb.from("profiles").select("id,created_at,track,role").in("id", uids);
const out = { ce, co, course12: { n: ids12.length, statuses: (all12 ?? []).reduce((a: any, r) => ((a[r.status] = (a[r.status] ?? 0) + 1), a), {}), missing_uc23: ids12.filter((x) => !in23.has(x)).length }, profs };
writeFileSync("scripts/logs/dump-bao-loi-2026-12-09c.json", JSON.stringify(out, null, 1));
console.log("XONG");
