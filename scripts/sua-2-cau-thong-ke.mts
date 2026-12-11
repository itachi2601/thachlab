// Sửa 2 câu do thống kê bài làm thật bắt được (scripts/thong-ke-cau-hoi.mts, 11/12/2026), Opus giải mù xác nhận.
//
// 1) Chùm sóng đề 881 (Dĩ An, câu 10–12) — "Biên độ của sóng là" (#1244351) bị coi là đề hỏng vì mất hình:
//    thực ra đoạn dẫn + Hình 5 bị dính vào phương án D câu 9 (#1244350). Sửa: trả D câu 9 về đúng chữ, đưa đoạn dẫn
//    vào `dan` (câu chùm) của 3 câu 10–12; sửa lỗi gõ câu 11; câu 12 khoá B (30π) → C (10π mm/s: A = 10 mm, λ = 20 cm,
//    T = 2 s). Đề 909 (KTTX tuần 16) chỉ chép câu 10 → thêm `dan`. Ngân hàng 1244351–53 bỏ lưu trữ, ghi câu đã sửa.
// 2) Ghita điện (#1558421, đề 283 + 1356): A ("nam châm điện") sai rõ; C ("làm tăng suất điện động gấp nhiều lần")
//    mơ hồ (không có nam châm thì gần như không có tín hiệu). Giữ khoá A, viết lại C thành phát biểu đúng rõ —
//    không đổi khoá nên điểm 49 HS đã làm vẫn khớp.
//
// Không đổi khoá câu nào đã có HS làm. Chỉ đổi vị trí-ổn-định (không xoá/chèn câu) nên chỉ số bài làm cũ còn đúng.
//   npx tsx scripts/sua-2-cau-thong-ke.mts            → dry-run: in thay đổi, ghi SQL ra scripts/data/thong-ke-cau-hoi/sua-2-cau/
//   supabase db query --linked -f scripts/data/thong-ke-cau-hoi/sua-2-cau/apply.sql   → ghi thật (giao dịch, sao lưu, tắt trigger)
import { createClient } from "@supabase/supabase-js";
import fs from "node:fs";
import path from "node:path";

const L = fs.readFileSync(".env.local", "utf8").split("\n");
const env = (k: string) => L.find((l) => l.startsWith(k + "="))!.slice(k.length + 1).trim();
const sb = createClient(env("NEXT_PUBLIC_SUPABASE_URL"), env("SUPABASE_SERVICE_ROLE_KEY"), { auth: { persistSession: false } });
const out = "scripts/data/thong-ke-cau-hoi/sua-2-cau";
fs.mkdirSync(out, { recursive: true });

const P = (s: string) => `<p class="text-base leading-relaxed my-2">${s}</p>`;
const loi: string[] = [];
const can = (ok: unknown, msg: string) => { if (!ok) loi.push(msg); };

// ---------- 1) Chùm sóng ----------
const D_CAU9 = "cách vị trí cân bằng một nửa biên độ.";
const NHOM = "g-song-881";
const suaChumSong = (q: any, k: 9 | 10 | 11, dan: string) => {
  const n = structuredClone(q);
  n.dan = dan;
  n.nhom = NHOM;
  if (k === 9) {
    can(q.question.trim() === "Biên độ của sóng là" && q.answer === 1, "câu 10 lệch mẫu");
    n.explanation =
      P("Trên hình, trục dọc là li độ $u$ (mm); đỉnh sóng ở $u = 10$ mm, đáy ở $u = -10$ mm.") +
      P("$\\Rightarrow$ Biên độ $A = 10$ mm. Chọn B.") +
      P("Bẫy: đọc nhầm trục ngang (cm) — 20 cm, 40 cm là toạ độ $x$, không phải biên độ.");
  }
  if (k === 10) {
    can(q.question === "Tại điểm thời điểm quan sát" && q.answer === 2, "câu 11 lệch mẫu");
    n.question = "Tại thời điểm quan sát";
    n.options = [...q.options];
    n.options[3] = "cả ba phần tử sóng M, N và P đang di chuyển sang phải.";
    n.explanation =
      P("Sóng truyền theo chiều dương $Ox$: phần tử ở sườn phía trước đỉnh sóng (theo chiều truyền) đang đi lên, ở sườn phía sau đang đi xuống.") +
      P("M và P nằm trên đoạn đồ thị đi xuống theo chiều $x$ $\\Rightarrow$ đang đi lên; N nằm trên đoạn đi lên $\\Rightarrow$ đang đi xuống.") +
      P("Phần tử sóng chỉ dao động theo phương $u$, không di chuyển theo sóng. Chọn C.");
  }
  if (k === 11) {
    can(String(q.question).includes("Tốc độ dao động cực đại") && q.answer === 1, "câu 12 lệch mẫu");
    n.answer = 2;
    n.explanation =
      P("Từ hình: $A = 10$ mm; hai đỉnh liên tiếp cách nhau $\\lambda = 20$ cm.") +
      P("$T = \\dfrac{\\lambda}{v} = \\dfrac{20}{10} = 2$ s $\\Rightarrow$ $\\omega = \\dfrac{2\\pi}{T} = \\pi$ rad/s.") +
      P("$v_{max} = \\omega A = \\pi \\cdot 10 = 10\\pi$ mm/s. Chọn C.");
  }
  return n;
};

const { data: e881 } = await sb.from("exams").select("id,questions").eq("id", 881).single();
const q881 = structuredClone(e881!.questions) as any[];
const optD = String(q881[8].options[3]);
const cat = optD.indexOf("<br>Sử dụng thông tin");
can(cat > 0 && optD.startsWith(D_CAU9), "phương án D câu 9 đề 881 không như dò");
can(!q881.some((q) => q.nhom || q.dan), "đề 881 đã có câu chùm — kiểm lại");
const danRaw = optD.slice(optD.indexOf("<br>", cat + 4) + 4); // bỏ dòng "Sử dụng thông tin…" (nhãn chùm tự sinh)
const DAN = danRaw.replace("$v=10cm/s$ .", "$v = 10$ cm/s.").replace(/ {2,}/g, " ").replace(/<img /, "<br><img ");
can(DAN.startsWith("Hình vẽ bên dưới") && DAN.includes("1791218639523-hinh-5.png"), "đoạn dẫn cắt sai");
q881[8] = { ...q881[8], options: [...q881[8].options.slice(0, 3), D_CAU9] };
for (const k of [9, 10, 11] as const) q881[k] = suaChumSong(q881[k], k, DAN);

const { data: e909 } = await sb.from("exams").select("id,questions").eq("id", 909).single();
const q909 = structuredClone(e909!.questions) as any[];
can(q909[0].question.trim() === "Biên độ của sóng là" && !q909[0].dan, "đề 909 câu 1 lệch mẫu");
q909[0] = { ...q909[0], dan: DAN, explanation: q881[9].explanation }; // một câu có dan, không nhom = chùm một câu

// ---------- 2) Ghita điện ----------
const C_MOI = "Nam châm vĩnh cửu làm đoạn dây đàn bị nhiễm từ; nếu bỏ nam châm, cuộn dây hầu như không tạo ra tín hiệu.";
const suaGhita = (q: any) => {
  const n = structuredClone(q);
  can(q.answer === 0 && String(q.options[0]).includes("nam châm điện") && String(q.options[2]).startsWith("Nam châm vĩnh cửu có vai trò"), "câu ghita lệch mẫu");
  n.options[2] = C_MOI;
  n.explanation = String(q.explanation).replace(
    /<p class="text-base leading-relaxed my-2">C đúng:.*?<\/p>/,
    P("C đúng: dây đàn chỉ nhiễm từ khi đặt sát nam châm vĩnh cửu; không có nam châm thì dây dao động không làm từ thông qua cuộn dây biến thiên, nên hầu như không có tín hiệu."),
  );
  can(n.explanation !== q.explanation, "không thay được dòng C trong lời giải");
  return n;
};
const examGhita: Record<number, any[]> = {};
for (const [id, idx] of [[283, 0], [1356, 8]] as const) {
  const { data } = await sb.from("exams").select("id,questions").eq("id", id).single();
  const qs = structuredClone(data!.questions) as any[];
  can(String(qs[idx].question).includes("bộ cảm ứng (pickup)"), `đề ${id} câu ${idx} không phải câu ghita`);
  qs[idx] = suaGhita(qs[idx]);
  examGhita[id] = qs;
}

// ---------- Ngân hàng ----------
const bankNew: { id: number; question: any; unarchive?: boolean }[] = [];
const { data: bSong } = await sb.from("question_bank").select("id,archived,source_index,question").eq("source_exam_id", 881).in("source_index", [8, 9, 10, 11]);
for (const r of bSong!) bankNew.push({ id: r.id, question: { ...q881[r.source_index], ...pickTags(r.question) }, unarchive: r.source_index >= 9 });
const { data: bG } = await sb.from("question_bank").select("id,archived,question").ilike("question->>question", "%bộ cảm ứng (pickup)%");
for (const r of bG!) if (String((r.question as any).options?.[0]).includes("nam châm điện")) bankNew.push({ id: r.id, question: suaGhita(r.question) });
// giữ nhãn ngân hàng (độ khó/nguồn…) nếu bản ngân hàng khác bản đề
function pickTags(q: any) {
  const { difficulty, difficultySource, topic, form } = q ?? {};
  return Object.fromEntries(Object.entries({ difficulty, difficultySource, topic, form }).filter(([, v]) => v != null));
}

// ---------- In + SQL ----------
console.log("Đề 881 câu 9 D:", q881[8].options[3]);
console.log("DAN:", DAN.slice(0, 200), "…");
console.log("Đề 881 câu 12 khoá:", q881[11].answer, "· đề 909 câu 1 có dan:", !!q909[0].dan);
console.log("Ngân hàng sẽ ghi:", bankNew.map((b) => `${b.id}${b.unarchive ? "(bỏ lưu trữ)" : ""}`).join(", "));
console.log("Đề ghita:", Object.keys(examGhita).join(", "));
if (loi.length) { console.error("DỪNG — lệch mẫu:\n" + loi.join("\n")); process.exit(1); }

const j = (v: unknown) => `'${JSON.stringify(v).replace(/'/g, "''")}'::jsonb`;
const bk = "public.bk_sua_2_cau_20261211";
const exams: [number, any[]][] = [[881, q881], [909, q909], ...Object.entries(examGhita).map(([k, v]) => [Number(k), v] as [number, any[]])];
const ids = bankNew.map((b) => b.id).join(",");
const sql = [
  "begin;",
  `create table ${bk}_bank as select * from public.question_bank where id in (${ids});`,
  `create table ${bk}_exams as select id, questions from public.exams where id in (${exams.map((e) => e[0]).join(",")});`,
  `alter table ${bk}_bank enable row level security; revoke all on ${bk}_bank from anon, authenticated;`,
  `alter table ${bk}_exams enable row level security; revoke all on ${bk}_exams from anon, authenticated;`,
  "alter table public.exams disable trigger trg_exams_sync_bank;",
  ...exams.map(([id, qs]) => `update public.exams set questions = ${j(qs)} where id = ${id};`),
  ...bankNew.map(
    (b) =>
      `update public.question_bank q set question = v.q, updated_at = now(),${b.unarchive ? " archived = false, note = '[11/12/2026: sửa — đoạn dẫn + hình đưa vào dan; Opus giải mù]'," : ""} ` +
      `content_hash = case when exists (select 1 from public.question_bank x where x.id <> q.id and x.content_hash = public.question_content_hash(v.q)) then q.content_hash else public.question_content_hash(v.q) end ` +
      `from (select ${j(b.question)} as q) v where q.id = ${b.id};`,
  ),
  "alter table public.exams enable trigger trg_exams_sync_bank;",
  `select (select count(*) from public.question_bank b join ${bk}_bank k using (id) where b.question is distinct from k.question) as bank_da_doi, ` +
    `(select count(*) from public.exams e join ${bk}_exams k using (id) where e.questions is distinct from k.questions) as de_da_doi, ` +
    `(select count(*) from public.question_bank where id in (${ids}) and archived) as con_luu_tru;`,
  "commit;",
].join("\n");
fs.writeFileSync(path.join(out, "apply.sql"), sql);
fs.writeFileSync(path.join(out, "xem-truoc.json"), JSON.stringify({ q881: q881.slice(8, 12), q909_0: q909[0], ghita: examGhita[1356][8], bankNew }, null, 1));
console.log(`→ ${out}/apply.sql (${(sql.length / 1024).toFixed(0)} KB), xem-truoc.json`);
