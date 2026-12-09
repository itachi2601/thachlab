// Chỉ ĐỌC: lớp (user_classes) của người báo #190–#216, 9/12/2026.
import { createClient } from "@supabase/supabase-js";
import { readFileSync, writeFileSync } from "node:fs";
for (const l of readFileSync(".env.local", "utf8").split("\n")) { const m = l.match(/^([A-Z_]+)=(.*)$/); if (m) process.env[m[1]] ??= m[2].trim().replace(/^"|"$/g, ""); }
const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
const { data: reps } = await sb.from("bug_reports").select("id,user_id").gte("id", 190).lte("id", 216).order("id");
const uids = [...new Set((reps ?? []).map((r) => r.user_id))];
const { data: uc } = await sb.from("user_classes").select("*").in("user_id", uids);
const { data: at } = await sb.from("exam_attempts").select("student_id,started_at,submitted_at").eq("exam_id", 1445).in("student_id", uids);
// Có bao nhiêu thành viên lớp 23 đang active / pending
const { data: c23 } = await sb.from("user_classes").select("status,requested_at,reviewed_at").eq("class_id", 23);
const byStatus: Record<string, number> = {};
for (const r of c23 ?? []) byStatus[r.status] = (byStatus[r.status] ?? 0) + 1;
const out = { reports: reps, user_classes: uc, attempts1445_reporters: at, class23: byStatus,
  class23_reviewed_after_0204: (c23 ?? []).filter((r) => r.reviewed_at && r.reviewed_at > "2026-12-04T02:00").length };
writeFileSync("scripts/logs/dump-bao-loi-2026-12-09b.json", JSON.stringify(out, null, 1));
console.log("XONG");
