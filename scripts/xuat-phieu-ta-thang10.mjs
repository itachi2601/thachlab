// Chỉ đọc: xuất phiếu công trợ giảng T10/2026 (không rejected) ra JSON để nạp Bảng điều hành.
import { createClient } from "@supabase/supabase-js";
import { writeFileSync } from "node:fs";
const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
const OUT = process.argv[2] || "/tmp/phieu-ta-t10.json";
const [tas, ses] = await Promise.all([
  sb.from("ta_assistants").select("id,short_name,tier,retained_rate").then(r => { if (r.error) throw r.error; return r.data; }),
  sb.from("ta_sessions").select("id,assistant_id,work_date,session_type,class_label,start_time,end_time,hours,papers_graded,phudao_students,status,policy,note")
    .gte("work_date", "2026-10-01").lt("work_date", "2026-11-01").neq("status", "rejected").order("work_date").order("start_time")
    .then(r => { if (r.error) throw r.error; return r.data; }),
]);
const name = Object.fromEntries(tas.map(t => [t.id, t.short_name]));
const rows = ses.map(s => ({
  date: s.work_date, ta: name[s.assistant_id] || s.assistant_id, type: s.session_type, cls: s.class_label || "",
  time: s.start_time && s.end_time ? `${s.start_time.slice(0,5)}-${s.end_time.slice(0,5)}` : "",
  hours: s.hours == null ? null : +s.hours, papers: s.papers_graded ?? null, n_hs: s.phudao_students?.length ?? 0,
  teach_min: +(s.policy?.teaching_minutes || 0), attendance: s.policy?.attendance || "", status: s.status, note: (s.note || "").slice(0, 80),
}));
writeFileSync(OUT, JSON.stringify(rows, null, 1));
console.log("TA:", tas.map(t => `${t.short_name}(${t.tier}${t.retained_rate ? ",rate " + t.retained_rate : ""})`).join(", "));
console.log("Phiếu:", rows.length, "→", OUT);
console.log(rows.map(r => `${r.date} ${r.ta} ${r.type} ${r.cls} ${r.time} h=${r.hours} bài=${r.papers} hs=${r.n_hs} bảng=${r.teach_min}' ${r.attendance} [${r.status}]`).join("\n"));
