// Gộp lịch tuần: thachlab (dạy vật lí) + TKB Cao Thắng (cache JSON) + lịch cố định + lịch công tác khoa/giao ban, rồi xếp trượt băng/gym vào chỗ trống.
// CHẠY TRÊN MAC (cần .env.local). Chỉ đọc DB. Gồm cả nội dung buổi học thêm lấy từ tờ khai trợ giảng (ta_sessions, session_type='phudao').
//   npx tsx .claude/skills/lich-tuan/scripts/lich-tuan.mts [--tuan YYYY-MM-DD] [--tkb file.json] [--cong-tac file.txt] [--ghi email]
//   --ghi <email>  ghi tuần này vào staff_week_plans của tài khoản đó (hiện ở /tai-khoan); không có cờ = chỉ in ra
// TKB Cao Thắng: file JSON [{weekday,start,end,title,where}] (mặc định scripts/data/lich-tuan/tkb-caothang.json).
// Lịch công tác: mặc định tự tải từ caothang.edu.vn; --cong-tac nhận văn bản dán tay nếu tải lỗi.
import { createClient } from "@supabase/supabase-js";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const arg = (k: string) => (process.argv.includes(k) ? process.argv[process.argv.indexOf(k) + 1] : undefined);
const envLocal = (k: string) => fs.readFileSync(path.join(root, ".env.local"), "utf8").split("\n").find((l) => l.startsWith(`${k}=`))?.slice(k.length + 1).trim();
const rules = JSON.parse(fs.readFileSync(path.join(root, ".claude/skills/lich-tuan/references/lich-co-dinh.json"), "utf8"));

type Ev = { weekday: number; start: string; end: string; title: string; where?: string; src: string; note?: string; lesson?: string; buoi?: string };
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const vnNow = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Ho_Chi_Minh" }));
const base = arg("--tuan") ? new Date(`${arg("--tuan")}T00:00:00`) : vnNow;
const mon = new Date(base); mon.setDate(mon.getDate() - ((mon.getDay() + 6) % 7)); mon.setHours(0, 0, 0, 0);
const dayOf = (w: number) => { const d = new Date(mon); d.setDate(d.getDate() + w - 1); return d; };
const fmt = (d: Date) => `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}`;
const toMin = (t: string) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
const hhmm = (n: number) => `${String(Math.floor(n / 60)).padStart(2, "0")}:${String(n % 60).padStart(2, "0")}`;
const warn: string[] = [];
const evs: Ev[] = [];

// 1. cố định (+ buổi HSG KHTN 9: mốc bài theo scripts/data/btvn-hsg9/tuan.json, cùng nguồn với lộ trình HS)
const hsgFile = path.join(root, "scripts/data/btvn-hsg9/tuan.json");
const hsgTuan: { buoi: number; ngay: string; chu_de: string; btvn: string }[] = fs.existsSync(hsgFile) ? JSON.parse(fs.readFileSync(hsgFile, "utf8")).tuan : [];
for (const e of rules.co_dinh) {
  const ev: Ev = { ...e, src: "cố định" };
  if (/HSG/i.test(e.title)) {
    const d = dayOf(e.weekday);
    const row = hsgTuan.find((t) => t.ngay === fmt(d));
    ev.lesson = row ? `Buổi ${row.buoi}: ${row.chu_de}` : "Không có buổi trong lộ trình tuần này (xem tuan.json)";
    if (row?.btvn) ev.note = `BTVN đã giao: ${row.btvn}`;
  }
  evs.push(ev);
}
// 1b. việc một lần theo ngày (lich-co-dinh.json → viec_le): tính như lịch công tác (ưu tiên khi trùng giờ)
for (const v of rules.viec_le ?? []) {
  if (!v.ngay) continue;
  const w = [1, 2, 3, 4, 5, 6, 7].find((x) => iso(dayOf(x)) === v.ngay);
  if (w) evs.push({ weekday: w, start: v.start, end: v.end, title: v.title, where: v.where || undefined, note: v.note, src: "lịch công tác" });
}
// HSG KHTN 9 trong tuần: chỉ việc của thầy (gửi bài tuần sau). Tự học của HS không đưa vào lịch thầy (thầy chốt 19/10/2026).
{
  const sat = fmt(dayOf(6));
  const i = hsgTuan.findIndex((t: any) => t.ngay === sat);
  const row: any = i >= 0 ? hsgTuan[i] : null;
  const next: any = i >= 0 ? hsgTuan[i + 1] : null;
  const prev: any = i > 0 ? hsgTuan[i - 1] : null;
  if (next) evs.push({ weekday: 6, start: "11:00", end: "11:20", title: `HSG 9: giao BTVN & tự học tuần tới (buổi ${next.buoi}: ${next.chu_de})`, src: "HSG KHTN 9", note: next.btvn });
}

// 2. thachlab
const sb = createClient(envLocal("NEXT_PUBLIC_SUPABASE_URL")!, envLocal("SUPABASE_SERVICE_ROLE_KEY")!);
const today = iso(mon);
const { data: courses, error } = await sb.from("thpt_courses").select("id,name,status,starts_at,ends_at,current_topic_id,classes(name)").neq("status", "closed");
if (error) throw error;
const live = (courses ?? []).filter((c: any) => (!c.starts_at || c.starts_at <= iso(dayOf(7))) && (!c.ends_at || c.ends_at >= today));
const { data: sch } = await sb.from("thpt_course_schedules").select("course_id,weekday,start_time,end_time,location").in("course_id", live.map((c: any) => c.id));
// Mốc bài: chủ đề tầng bài (parent_id null) theo khối, sắp theo sort_order → "Đã tới … · Tiếp …"
const { data: topics } = await sb.from("question_topics").select("id,name,grade,sort_order").is("parent_id", null).order("sort_order");
const lessonOf = (c: any): string => {
  const over = rules.buoi_day?.ghi_chu_khoa?.[String(c.id)];
  if (over) return over;
  if (!c.current_topic_id) return "Chưa đặt mốc bài (dashboard giáo viên → tiến trình)";
  const cur = (topics ?? []).find((t: any) => t.id === c.current_topic_id);
  if (!cur) return "Chưa đặt mốc bài";
  const next = (topics ?? []).find((t: any) => t.grade === cur.grade && t.sort_order > cur.sort_order);
  return `Đã tới: ${cur.name} · Tiếp: ${next ? next.name : "hết chương trình"}`;
};
for (const s of sch ?? []) {
  const c: any = live.find((x: any) => x.id === s.course_id);
  evs.push({ weekday: s.weekday, start: s.start_time.slice(0, 5), end: s.end_time.slice(0, 5), title: `Dạy ${c.name}`, where: s.location ?? "", src: "thachlab", lesson: lessonOf(c), note: rules.buoi_day?.nhip });
}

// 2b. Buổi học thêm (phụ đạo) theo TỜ KHAI của trợ giảng (ta_sessions): nội dung = bài/BT từng em được kèm (policy.followups[].lesson), ghi chú dạy, BTVN.
{
  const { data: tk, error: te } = await sb.from("ta_sessions")
    .select("work_date,class_label,start_time,end_time,homework_given,note,status,policy,classes(name),ta_assistants(short_name,full_name)")
    .eq("session_type", "phudao").neq("status", "rejected").gte("work_date", iso(mon)).lte("work_date", iso(dayOf(7))).order("work_date").order("start_time");
  if (te) throw te;
  for (const t of (tk ?? []) as any[]) {
    const d = new Date(`${t.work_date}T00:00:00`);
    const weekday = ((d.getDay() + 6) % 7) + 1;
    const fu: { lesson?: string; student?: string; difficulty?: string }[] = t.policy?.followups ?? [];
    const lessons = [...new Set(fu.map((f) => (f.lesson ?? "").trim()).filter(Boolean))];
    const hard = fu.filter((f) => (f.difficulty ?? "").trim()).map((f) => `${(f.student ?? "").trim()}: ${f.difficulty!.trim().replace(/\s*\n\s*/g, "; ")}`);
    const ta = (t.ta_assistants?.short_name || t.ta_assistants?.full_name);
    evs.push({
      weekday, start: t.start_time.slice(0, 5), end: t.end_time.slice(0, 5),
      title: `Học thêm ${t.classes?.name ?? "lớp " + t.class_label}`, where: "", src: "ta-to-khai",
      lesson: lessons.length ? lessons.join(" | ") : "Tờ khai chưa ghi nội dung bài",
      note: [ta && `TG: ${ta}`, hard.length && `Vướng: ${hard.join(" · ")}`, t.policy?.teaching_note?.trim() && `Ghi chú dạy: ${t.policy.teaching_note.trim()}`, t.homework_given?.trim() && `BTVN: ${t.homework_given.trim()}`, t.note?.trim()].filter(Boolean).join(" — ") || undefined,
    });
  }
}

// 3. TKB Cao Thắng (cache)
const tkbFile = arg("--tkb") ?? path.join(root, "scripts/data/lich-tuan/tkb-caothang.json");
// Mục có "tu"/"den" (YYYY-MM-DD, tính theo thứ Hai của tuần) chỉ áp trong khoảng đó — vd SHCN đổi giờ giữa học kỳ.
if (fs.existsSync(tkbFile)) for (const { tu, den, ...e } of JSON.parse(fs.readFileSync(tkbFile, "utf8"))) {
  if ((tu && iso(mon) < tu) || (den && iso(mon) > den)) continue;
  evs.push({ ...e, src: "TKB Cao Thắng" });
}
else warn.push(`Chưa có TKB Cao Thắng (${tkbFile}) — portal cần đăng nhập, xem SKILL.md bước 2. Lịch dưới đây CHƯA tính giờ dạy ở Cao Thắng.`);

// 4. lịch công tác
const COMB: Record<string, string> = { acute: "\u0301", grave: "\u0300", tilde: "\u0303", circ: "\u0302", uml: "\u0308", caron: "\u030C", ring: "\u030A" };
const decode = (h: string) =>
  h.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&([a-z])(acute|grave|tilde|circ|uml|caron|ring);/gi, (_, c, a) => (c + COMB[a.toLowerCase()]).normalize("NFC"))
    .replace(/&dstrok;/g, "đ").replace(/&Dstrok;/g, "Đ")
    .replace(/&([a-z]+);/gi, (m, n) => ({ amp: "&", quot: '"', ldquo: "“", rdquo: "”", lsquo: "‘", rsquo: "’", nbsp: " ", ndash: "–", hellip: "…" } as any)[n.toLowerCase()] ?? m);
let ct = "";
try {
  if (arg("--cong-tac")) ct = fs.readFileSync(arg("--cong-tac")!, "utf8");
  else {
    const list = await (await fetch("https://caothang.edu.vn/m/bai_viet/Lich-Cong-Tac-Tuan-14")).text();
    // Link tuần có lúc viết "den-ngay-29112026", có lúc "den-29112026" (tuần 13–14/2026) → khớp số ngày cuối tuần
    const key = `-${fmt(dayOf(7)).replace("/", "")}${dayOf(7).getFullYear()}`;
    const m = [...list.matchAll(/href="([^"]*Lich-cong-tac[^"]*)"/gi)].map((x) => x[1]).find((h) => new RegExp(`den(-ngay)?${key}\\b`, "i").test(h));
    if (!m) warn.push("Chưa thấy trang lịch công tác của tuần này trên caothang.edu.vn (có thể chưa đăng).");
    else ct = decode((await (await fetch(new URL(m, "https://caothang.edu.vn/m/").href)).text()).replace(/<(br|\/p|\/tr|\/li|\/div)[^>]*>/gi, "\n").replace(/<[^>]+>/g, " ")).replace(/[ \t]+/g, " ");
  }
} catch (e) { warn.push(`Không tải được lịch công tác: ${e}`); }
const ctLines: { day: number; text: string }[] = [];
let cur = 0;
for (const raw of ct.split("\n").map((l) => l.trim()).filter(Boolean)) {
  if (/^Ghi chú/i.test(raw)) break; // phần ghi chú cuối trang không phải sự kiện (tuần 14/2026 bị gán nhầm vào CN)
  const mm = raw.match(/^TH[ỨỪ]\s+(HAI|BA|TƯ|NĂM|SÁU|BẢY)|^CHỦ NHẬT/i);
  if (mm) { cur = ({ HAI: 1, BA: 2, TƯ: 3, NĂM: 4, SÁU: 5, BẢY: 6 } as any)[(mm[1] ?? "").toUpperCase()] ?? 7; continue; }
  if (cur) ctLines.push({ day: cur, text: raw });
}
// mỗi mục bắt đầu bằng giờ "09h00"; gộp các dòng tiếp theo cho tới giờ kế
const blocks: { day: number; text: string }[] = [];
for (const l of ctLines) {
  if (/^\d{1,2}h\d{0,2}\b/.test(l.text) || !blocks.length || blocks[blocks.length - 1].day !== l.day) blocks.push({ ...l });
  else blocks[blocks.length - 1].text += " | " + l.text;
}
const kw = (rules.loc_lich_cong_tac as string[]).map((s) => s.toLowerCase());
const myName = ((rules.ten_thay ?? []) as string[]).map((s) => s.toLowerCase()); // mục có đích danh thầy: luôn giữ
for (const b of blocks) {
  const low = b.text.toLowerCase();
  const byName = myName.find((k) => low.includes(k));
  const hit = byName ?? kw.find((k) => low.includes(k));
  if (!hit) continue;
  const t = b.text.match(/^(\d{1,2})h(\d{0,2})/);
  const r = b.text.match(/^(\d{1,2})h(\d{0,2})\s*[-–]\s*(\d{1,2})h(\d{0,2})/);
  const p2 = (h: string, m: string) => `${h.padStart(2, "0")}:${(m || "00").padStart(2, "0")}`;
  const start = t ? p2(t[1], t[2]) : "08:00";
  const end = r ? p2(r[3], r[4]) : hhmm(toMin(start) + 90);
  const parts = b.text.split(" | ");
  const where = parts[0].match(/tại\s+(.+)$/i)?.[1];
  const title = parts.length > 1 ? parts[1] : parts[0];
  const tp = parts.slice(2).join(" | ");
  evs.push({ weekday: b.day, start, end, title: title.slice(0, 200), where, src: "lịch công tác", note: [byName ? "CÓ TÊN THẦY" : "", tp.slice(0, 300), !t ? "KHÔNG rõ giờ — kiểm bản gốc" : r ? "" : "giờ kết thúc ước 90 phút"].filter(Boolean).join(" · ") });
  console.error(`  [lịch công tác] "${title.slice(0, 60)}" khớp "${hit}"`);
}
if (ct && !blocks.length) warn.push("Tải được trang công tác nhưng không tách được mục — dán nội dung vào file rồi dùng --cong-tac.");

// 5. xếp thể thao vào chỗ trống
const PAD = 45; // đệm di chuyển/thay đồ trước-sau buổi tập
const busy = (w: number, a: number, b: number) => evs.some((e) => e.weekday === w && e.src !== "ta-to-khai" && toMin(e.start) < b + PAD && toMin(e.end) > a - PAD);
const slots = (spec: any, kind: string, n: number, avoidDays: number[], seed: number[] = []) => {
  n += seed.length;
  const base = [2, 4, 6, 3, 5, 7, 1].filter((d) => !avoidDays.includes(d)); // tránh T2 (họp) và T7 (dạy HSG) nếu được
  // gym: thử mọi vòng xoay thứ tự ngày, lấy cách xếp được nhiều buổi nhất (tham lam một vòng dễ chặn mất ngày, 30/11/2026)
  const plan = (order: number[]) => {
    const placed: number[] = [...seed], add: Ev[] = [];
    for (const d of order) {
      if (placed.length >= n) break;
      if (placed.includes(d)) continue;
      if (placed.some((p) => Math.abs(p - d) === 1 || Math.abs(p - d) === 6) && kind === "Tập gym") continue; // gym cách ngày (CN–T2 tính liền)
      for (const g of spec.gio_uu_tien as string[]) {
        const [a] = g.split("-").map(toMin);
        const dur = spec.thoi_luong_phut;
        if (!busy(d, a, a + dur)) { add.push({ weekday: d, start: hhmm(a), end: hhmm(a + dur), title: kind, src: "xếp tự động" }); placed.push(d); break; }
      }
    }
    return { placed, add };
  };
  const tries = kind === "Tập gym" ? base.map((_, i) => [...base.slice(i), ...base.slice(0, i)]) : [base];
  const best = tries.map(plan).reduce((x, y) => (y.placed.length > x.placed.length ? y : x));
  evs.push(...best.add);
  const placed = best.placed;
  if (placed.length < (seed.length ? n : spec.min_buoi)) warn.push(`${kind}: chỉ xếp được ${placed.length}/${seed.length ? n : spec.min_buoi} buổi — tuần quá kín.`);
  return placed;
};
// 4c. khung sáng (lich-co-dinh.json → khung_sang, thầy chốt 30/11/2026): gym 5h00–6h15 thay gym rải trong ngày.
//     Chọn bộ sáng gym không liền nhau (CN–T2 tính liền), nhiều buổi nhất, rồi nhiều sáng "sau tối không dạy" nhất.
const ks = rules.khung_sang;
let gymSang: number[] = [];
if (ks) {
  const toiDay = (w: number) => evs.some((e) => e.weekday === w && /^Dạy/.test(e.title) && toMin(e.start) >= toMin(ks.toi_day_tu));
  const prev = (w: number) => (w === 1 ? 7 : w - 1); // T2 nhìn tối CN (giả định tuần trước giống tuần này)
  const g0 = toMin(ks.gym_sang[0].start), g1 = toMin(ks.gym_sang[ks.gym_sang.length - 1].end);
  const ok = [1, 2, 3, 4, 5, 6, 7].filter((w) => !toiDay(prev(w))).filter((w) => !evs.some((e) => e.weekday === w && e.src !== "ta-to-khai" && toMin(e.start) < g1 + 15 && toMin(e.end) > g0));
  const adj = (a: number, b: number) => Math.abs(a - b) === 1 || Math.abs(a - b) === 6;
  let best: number[] = [];
  const score = (s: number[]) => s.length;
  const go = (i: number, cur: number[]) => {
    if (score(cur) > score(best)) best = [...cur];
    if (cur.length >= ks.so_buoi_gym) return;
    for (let j = i; j < ok.length; j++) if (!cur.some((c) => adj(c, ok[j]))) go(j + 1, [...cur, ok[j]]);
  };
  go(0, []);
  if (rules.lich_mau_tap) best = Object.keys(rules.lich_mau_tap.gym).map(Number).filter((w) => !evs.some((e) => e.weekday === w && e.src !== "ta-to-khai" && toMin(e.start) < g1 + 15 && toMin(e.end) > g0)); // lịch mẫu 12/12/2026: ngày gym cố định
  for (const w of best) for (const m of ks.gym_sang) evs.push({ weekday: w, start: m.start, end: m.end, title: m.title, note: m.note, src: "khung sáng" });
  gymSang = best; // thiếu buổi → xếp trưa/chiều trống ở bước 5 (thầy chốt 30/11/2026)
  // làm việc sâu: lấp khoảng trống trong khung, mỗi khoảng ≥ toi_thieu_phut
  const lv = ks.lam_viec_sau;
  for (let w = 1; w <= 7; w++) {
    const ev = evs.filter((e) => e.weekday === w).map((e) => [toMin(e.start), toMin(e.end)]).sort((x, y) => x[0] - y[0]);
    let cur = toMin(lv.tu);
    const nhe = !best.includes(w) && toiDay(prev(w)) && !rules.lich_mau_tap;
    for (const [a, b] of [...ev, [toMin(lv.den), toMin(lv.den)]]) {
      const gs = cur, ge = Math.min(a, toMin(lv.den)) - (a < toMin(lv.den) ? lv.dem : 0);
      if (ge - gs >= lv.toi_thieu_phut) evs.push({ weekday: w, start: hhmm(gs), end: hhmm(ge), title: lv.title, src: "khung sáng", note: nhe ? ks.sau_toi_day_khong_gym : undefined });
      cur = Math.max(cur, b + (b > cur ? lv.dem : 0));
    }
  }
}
// 5-mẫu. lịch tập mẫu (lich-co-dinh.json → lich_mau_tap, thầy duyệt 12/12/2026): ngày cố định, không dời ngày
const lm = rules.lich_mau_tap;
const placeOn = (spec: any, kind: string, d: number, after = 0) => {
  for (const g of spec.gio_uu_tien as string[]) {
    const [a] = g.split("-").map(toMin);
    if (a < after) continue;
    if (!busy(d, a, a + spec.thoi_luong_phut)) { evs.push({ weekday: d, start: hhmm(a), end: hhmm(a + spec.thoi_luong_phut), title: kind, src: "lịch mẫu" }); return true; }
  }
  warn.push(`${kind} ${["", "T2", "T3", "T4", "T5", "T6", "T7", "CN"][d]}: không còn giờ trống theo lịch mẫu — xếp tay hoặc bỏ buổi này.`);
  return false;
};
if (lm) {
  for (const [w, buoi] of Object.entries(lm.gym as Record<string, string>)) {
    const d = Number(w);
    if (!gymSang.includes(d)) placeOn(rules.the_thao.gym, "Tập gym", d);
    const g = evs.find((e) => e.weekday === d && /gym/i.test(e.title) && !/Dậy|Tắm/.test(e.title));
    if (g) g.buoi = buoi;
  }
  for (const d of lm.truot_bang as number[]) {
    const g = evs.find((e) => e.weekday === d && /gym/i.test(e.title) && !/Dậy|Tắm/.test(e.title));
    placeOn(rules.the_thao.truot_bang, "Trượt băng", d, g ? toMin(g.end) + (lm.cach_gym_truot_phut ?? 0) : 0);
  }
  for (const d of lm.nghi ?? []) evs.push({ weekday: d, start: "06:00", end: "06:30", title: "Nghỉ tập hẳn", note: "Đi bộ nhẹ nếu muốn", src: "lịch mẫu" });
} else {
const sk = slots(rules.the_thao.truot_bang, "Trượt băng", rules.the_thao.truot_bang.min_buoi, [1]);
if (!ks) slots(rules.the_thao.gym, "Tập gym", rules.the_thao.gym.min_buoi, []);
else if (gymSang.length < ks.so_buoi_gym) slots(rules.the_thao.gym, "Tập gym", ks.so_buoi_gym - gymSang.length, [], gymSang); // gym được cùng ngày với trượt băng (gym trước, trượt sau)
}

// 5a. nội dung từng buổi tập (references/lich-co-dinh.json → noi_dung_tap): lesson = tên buổi, note = chi tiết
{
  const nd = rules.noi_dung_tap;
  if (nd) {
    const pick = (kind: string, list: { ten: string; note: string }[], khung: string, chooser: (e: Ev, left: { ten: string; note: string }[]) => { ten: string; note: string } | undefined) => {
      const left = [...list];
      const ses = evs.filter((e) => e.title === kind).sort((a, b) => a.weekday - b.weekday || toMin(a.start) - toMin(b.start));
      for (const e of ses) {
        const c = chooser(e, left) ?? left[0] ?? list[(ses.indexOf(e)) % list.length];
        const i = left.indexOf(c); if (i >= 0) left.splice(i, 1);
        e.lesson = c.ten; e.note = [c.note, khung].filter(Boolean).join(" · ");
      }
    };
    const sameDay = (e: Ev, other: string) => evs.some((o) => o.weekday === e.weekday && o.title === other);
    pick("Trượt băng", nd.truot_bang, nd.khung_truot_bang, (e, left) => {
      if (toMin(e.start) >= 17 * 60) return left.find((x) => /Ôn nhẹ/.test(x.ten));
      if (sameDay(e, "Tập gym")) return left.find((x) => /Edge/.test(x.ten));
      return left.find((x) => !/Ôn nhẹ|Edge/.test(x.ten)) ?? left[0];
    });
    pick("Tập gym", nd.gym, nd.khung_gym, (e, left) => e.buoi ? left.find((x) => x.ten.startsWith(`Gym · ${e.buoi} `)) : (sameDay(e, "Trượt băng") ? left.find((x) => /Thân trên/.test(x.ten)) : left.find((x) => !/Thân trên/.test(x.ten)) ?? left[0]));
  }
}

// 5b. thời gian phát triển thachlab: sau khi xếp thể thao, lấy khoảng trống dài nhất mỗi ngày (>= tối thiểu), tối đa `toi_da_phut`
{
  const pt = rules.phat_trien_thachlab ?? { min_buoi: 4, toi_thieu_phut: 120, toi_da_phut: 180, tu: "08:00", den: "21:30", dem: 15 };
  const cand: { w: number; a: number; b: number }[] = [];
  for (let w = 1; w <= 7; w++) {
    const ev = evs.filter((e) => e.weekday === w).map((e) => [toMin(e.start), toMin(e.end)]).sort((x, y) => x[0] - y[0]);
    let cur = toMin(pt.tu), best: [number, number] | null = null;
    for (const [a, b] of [...ev, [toMin(pt.den), toMin(pt.den)]]) {
      const gs = cur + (cur === toMin(pt.tu) ? 0 : pt.dem), ge = Math.min(a, toMin(pt.den)) - pt.dem;
      if (ge - gs >= pt.toi_thieu_phut && (!best || ge - gs > best[1] - best[0])) best = [gs, ge];
      cur = Math.max(cur, b);
    }
    if (best) cand.push({ w, a: best[0], b: Math.min(best[1], best[0] + pt.toi_da_phut) });
  }
  cand.sort((x, y) => y.b - y.a - (x.b - x.a));
  for (const c of cand.slice(0, pt.min_buoi)) evs.push({ weekday: c.w, start: hhmm(c.a), end: hhmm(c.b), title: "Phát triển thachlab", src: "xếp tự động" });
  if (cand.length < pt.min_buoi) warn.push(`Phát triển thachlab: chỉ có ${cand.length}/${pt.min_buoi} khoảng trống đủ ${pt.toi_thieu_phut} phút.`);
}

// 5c. kế hoạch thương hiệu cá nhân (references/ke-hoach-thuong-hieu.json): việc của tuần (không có thì lấy việc của tháng)
//     gắn vào buổi cà phê bộ môn, cắt 90′ đầu khối "Phát triển thachlab" dài nhất, thêm 20′ xem lại tối Chủ nhật. Không thêm giờ làm mới.
{
  const f = path.join(root, ".claude/skills/lich-tuan/references/ke-hoach-thuong-hieu.json");
  if (fs.existsSync(f)) {
    const kh = JSON.parse(fs.readFileSync(f, "utf8"));
    const wk = kh.tuan?.[iso(mon)], th = kh.thang?.[iso(mon).slice(0, 7)];
    const trong: string | undefined = wk?.trong_truong ?? th?.trong_truong?.join(" · ");
    const ngoai: string | undefined = wk?.ngoai_truong ?? th?.ngoai_truong?.join(" · ");
    const nt = kh.nhip_tuan ?? {};
    const SRC = "cố định";
    const cf = evs.find((e) => /cà phê/i.test(e.title));
    if (cf && trong) { cf.lesson = `Trong trường: ${trong}`; cf.note = nt.ca_phe; }
    else if (trong) warn.push(`Thương hiệu trong trường (chưa có giờ): ${trong}`);
    if (ngoai && !wk?.nghi) {
      const n = nt.ngoai_truong_phut ?? 90, keep = nt.ngoai_truong_con_lai_toi_thieu_phut ?? 60;
      const len = (e: Ev) => toMin(e.end) - toMin(e.start);
      const p = evs.filter((e) => e.title === "Phát triển thachlab" && len(e) >= n + keep).sort((a, b) => len(b) - len(a))[0];
      if (p) {
        const cut = hhmm(toMin(p.start) + n);
        evs.push({ weekday: p.weekday, start: p.start, end: cut, title: "Thương hiệu ngoài trường", src: SRC, lesson: ngoai });
        p.start = cut;
      } else warn.push(`Thương hiệu ngoài trường: không có khối trống đủ ${n + keep} phút — việc tuần này: ${ngoai}`);
    }
    const xl = nt.xem_lai;
    if (xl && (trong || ngoai)) {
      const gio = (xl.gio as string[]).find((g) => !evs.some((e) => e.weekday === xl.weekday && toMin(e.start) < toMin(g) + xl.phut && toMin(e.end) > toMin(g)));
      if (gio) evs.push({ weekday: xl.weekday, start: gio, end: hhmm(toMin(gio) + xl.phut), title: "Xem lại tuần: thương hiệu", src: SRC, lesson: wk?.nghi ? "Tuần nghỉ — chỉ ghi số" : "Ghi 5 số, chốt việc tuần tới", note: xl.noi_dung });
    }
  }
}

// 5b. ưu tiên lịch công tác: việc khác trùng giờ thì ghi "nhờ người xem hộ"; hai mục công tác trùng nhau thì để thầy chọn
{
  const DN = ["", "Thứ 2", "Thứ 3", "Thứ 4", "Thứ 5", "Thứ 6", "Thứ 7", "Chủ nhật"];
  const cts = evs.filter((e) => e.src === "lịch công tác");
  const over = (a: Ev, b: Ev) => a !== b && a.weekday === b.weekday && toMin(a.start) < toMin(b.end) && toMin(a.end) > toMin(b.start);
  for (const c of cts) {
    const when = `${DN[c.weekday]} ${fmt(dayOf(c.weekday))}`;
    for (const e of evs) {
      if (!over(c, e)) continue;
      if (e.src === "lịch công tác") {
        if (cts.indexOf(c) < cts.indexOf(e)) warn.push(`${when}: hai mục công tác trùng giờ — "${c.title.slice(0, 45)}" (${c.start}–${c.end}) và "${e.title.slice(0, 45)}" (${e.start}–${e.end}). Thầy chọn mục dự, mục còn lại nhờ người dự hộ.`);
        continue;
      }
      e.note = [e.note, `NHƯỜNG LỊCH CÔNG TÁC — cần nhờ người xem hộ`].filter(Boolean).join(" · ");
      warn.push(`${when}: "${e.title.slice(0, 45)}" (${e.start}–${e.end}) trùng "${c.title.slice(0, 45)}" (${c.start}–${c.end}). Ưu tiên lịch công tác — cần nhờ người dạy/dự thay.`);
    }
  }
}

// 6. xuất
const NAME = ["", "Thứ 2", "Thứ 3", "Thứ 4", "Thứ 5", "Thứ 6", "Thứ 7", "Chủ nhật"];
let out = `# Lịch tuần ${fmt(mon)}–${fmt(dayOf(7))}/${mon.getFullYear()}\n\n`;
for (let w = 1; w <= 7; w++) {
  out += `## ${NAME[w]} ${fmt(dayOf(w))}\n`;
  const day = evs.filter((e) => e.weekday === w).sort((a, b) => a.start.localeCompare(b.start));
  if (!day.length) out += "- (trống)\n";
  for (const e of day) {
    const clash = e.src === "ta-to-khai" ? [] : day.filter((o) => o !== e && o.src !== "ta-to-khai" && toMin(o.start) < toMin(e.end) && toMin(o.end) > toMin(e.start));
    out += `- ${e.start}–${e.end} · ${e.title}${e.where ? ` (${e.where})` : ""} _[${e.src}]_${e.lesson ? ` — ${e.lesson}` : ""}${e.note && e.src !== "thachlab" && !e.lesson ? ` — ${e.note}` : ""}${clash.length ? " ⚠ TRÙNG GIỜ với " + clash.map((c) => c.title.slice(0, 30)).join("; ") : ""}\n`;
  }
  out += "\n";
}
if (warn.length) out += `## Cần chú ý\n${warn.map((w) => `- ${w}`).join("\n")}\n`;
if (arg("--ghi")) {
  const email = arg("--ghi")!.toLowerCase();
  let uid: string | undefined;
  for (let page = 1; page <= 10 && !uid; page++) {
    const { data, error: ue } = await sb.auth.admin.listUsers({ page, perPage: 200 });
    if (ue) throw ue;
    uid = (data.users as { id: string; email?: string }[]).find((u) => u.email?.toLowerCase() === email)?.id;
    if (data.users.length < 200) break;
  }
  if (!uid) throw new Error(`Không tìm thấy tài khoản ${email}`);
  const events = evs.map((e) => ({ ...e, clash: e.src !== "ta-to-khai" && evs.some((o) => o !== e && o.src !== "ta-to-khai" && o.weekday === e.weekday && toMin(o.start) < toMin(e.end) && toMin(o.end) > toMin(e.start)) }));
  const { error: we } = await sb.from("staff_week_plans").upsert({ user_id: uid, week_start: iso(mon), events, warnings: warn, updated_at: new Date().toISOString() });
  if (we) throw we;
  console.log(`Đã ghi ${events.length} mục vào staff_week_plans (${email}, tuần ${iso(mon)}).`);
}
// 7. .ics cho Lịch Apple: UID cố định theo ngày+tiêu đề nên chạy lại rồi nhập lại sẽ cập nhật, không tạo trùng. Giờ đổi sang UTC (VN = UTC+7, không DST).
{
  const esc = (t: string) => t.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
  const utc = (d: Date, t: string) => { const [y, mo, da] = iso(d).split("-").map(Number); const m = toMin(t) - 7 * 60; return new Date(Date.UTC(y, mo - 1, da, 0, m)).toISOString().replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z"); };
  const fold = (l: string) => (l.length <= 70 ? l : l.match(/.{1,70}/g)!.join("\r\n "));
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//thachlab//lich-tuan//VI", "CALSCALE:GREGORIAN", "X-WR-CALNAME:Thạch – công tác"];
  for (const e of evs) {
    const d = dayOf(e.weekday);
    const slug = Buffer.from(e.title).toString("base64url").slice(0, 24);
    const desc = [e.lesson, e.note, `Nguồn: ${e.src}`].filter(Boolean).join("\n");
    lines.push("BEGIN:VEVENT", `UID:${iso(d)}-${slug}@thachlab.id.vn`, `DTSTAMP:${stamp}`, `DTSTART:${utc(d, e.start)}`, `DTEND:${utc(d, e.end)}`, `SUMMARY:${esc(e.title)}`);
    if (e.where) lines.push(`LOCATION:${esc(e.where)}`);
    lines.push(`DESCRIPTION:${esc(desc)}`, "END:VEVENT");
  }
  lines.push("END:VCALENDAR");
  const icsFile = path.join(root, `scripts/data/lich-tuan/${iso(mon)}.ics`);
  fs.mkdirSync(path.dirname(icsFile), { recursive: true });
  fs.writeFileSync(icsFile, lines.map(fold).join("\r\n") + "\r\n");
  console.log(`→ ${icsFile}  (mở bằng: open "${icsFile}")`);
}
const file = path.join(root, `scripts/data/lich-tuan/${iso(mon)}.md`);
fs.writeFileSync(file, out);
console.log(out + `\n→ ${file}`);
