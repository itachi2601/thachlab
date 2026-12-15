// Chỉ đọc: lương trợ giảng tháng 10/2026 theo quy chế mới (hệ số ×1,0 tháng thử), hiện tại + dự phóng hết tháng.
import { createClient } from "@supabase/supabase-js";
const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
const TODAY = process.argv[2] || new Date().toISOString().slice(0, 10);
const [tas, rates, ses] = await Promise.all([
  sb.from("ta_assistants").select("id,short_name,tier,retained_rate").then(r => r.data),
  sb.from("ta_rates").select("*").then(r => r.data),
  sb.from("ta_sessions").select("*").gte("work_date", "2026-10-01").lt("work_date", "2026-11-01").then(r => r.data),
]);
console.log("ta_rates", JSON.stringify(rates));
const dim = 31, elapsed = +TODAY.slice(8), remain = dim - elapsed;
const money = n => Math.round(n).toLocaleString("vi-VN");
let T = { now: 0, proj: 0 };
for (const t of tas) {
  const rate = t.retained_rate ?? rates.filter(r => r.tier === t.tier && r.effective_from <= "2026-10-01").sort((a, b) => b.effective_from.localeCompare(a.effective_from))[0]?.base_rate ?? 0;
  const x = ses.filter(s => s.assistant_id === t.id && s.status !== "rejected");
  if (!x.length) { console.log(t.short_name, "0 phiếu"); continue; }
  const off = s => ["excused_absence", "unexcused_absence"].includes(s.policy?.attendance);
  const calc = list => {
    let cls = 0, teach = 0, tut = 0, papers = 0;
    for (const s of list) {
      if (s.session_type === "lop" && !off(s)) { const tm = +(s.policy?.teaching_minutes || 0) / 60; cls += +s.hours - tm; teach += tm; }
      else if (s.session_type === "phudao") tut += +s.hours * ((s.phudao_students?.length || 0) <= 2 ? 1.2 : 1.4);
      else if (s.session_type === "chambai") papers += +s.papers_graded || 0;
    }
    return { cls, teach, tut, papers, pay: cls * rate + teach * rate * 1.6 + tut * rate + papers * 1500 };
  };
  const now = calc(x), ap = calc(x.filter(s => s.status === "approved"));
  // dự phóng: tốc độ theo ngày lịch (31/elapsed) cho giờ lớp+phụ đạo; chấm bài giữ nguyên
  const k = dim / elapsed;
  const proj = now.pay + (now.pay - now.papers * 1500) * (remain / elapsed);
  const byStatus = x.reduce((m, s) => (m[s.status] = (m[s.status] || 0) + 1, m), {});
  console.log([t.short_name, "rate", rate, "phiếu", JSON.stringify(byStatus), "lop", now.cls.toFixed(1), "đứng bảng", now.teach.toFixed(1), "pd(hs)", now.tut.toFixed(1), "bài", now.papers, "| duyệt:", money(ap.pay), "| gồm chờ duyệt:", money(now.pay), "| dự phóng:", money(proj)].join(" "));
  T.now += now.pay; T.proj += proj;
}
console.log("TỔNG hiện tại", money(T.now), "dự phóng", money(T.proj), "(ngày", elapsed + "/" + dim + ")");
