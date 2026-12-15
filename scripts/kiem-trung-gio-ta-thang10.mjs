// Chỉ đọc: phiếu công T10/2026 của cùng trợ giảng trùng giờ (lop/phudao/khác) hoặc trùng hệt nhau.
import { createClient } from "@supabase/supabase-js";
const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
const tas = Object.fromEntries((await sb.from("ta_assistants").select("id,short_name")).data.map(t => [t.id, t.short_name]));
const { data: ses } = await sb.from("ta_sessions").select("id,assistant_id,work_date,session_type,class_label,start_time,end_time,hours,status").gte("work_date", "2026-10-01").lt("work_date", "2026-11-01").neq("status", "rejected").not("start_time", "is", null).order("work_date");
const f = s => `${tas[s.assistant_id]} ${s.work_date} ${s.session_type} ${s.class_label || ""} ${s.start_time.slice(0,5)}-${s.end_time.slice(0,5)} [${s.status}]`;
let n = 0;
for (let i = 0; i < ses.length; i++) for (let j = i + 1; j < ses.length; j++) {
  const a = ses[i], b = ses[j];
  if (a.assistant_id !== b.assistant_id || a.work_date !== b.work_date) continue;
  if (a.start_time < b.end_time && b.start_time < a.end_time) { n++; console.log("TRÙNG:", f(a), "<>", f(b)); }
}
console.log("Tổng cặp trùng:", n, "/", ses.length, "phiếu có giờ");
