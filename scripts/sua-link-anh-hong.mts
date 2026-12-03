// Sửa link ảnh HỎNG (404) do kiem-anh-nen-xam.mts tìm thấy:
//  1) đề 114, 116: src dạng "/lessons/<slug>/https://…supabase…" (tiền tố thừa) → bỏ tiền tố, kiểm ảnh đích mở được.
//  2) ngân hàng 1543957, 1543958 (nạp VL10 Ch.III): src tương đối "media/image13.png", "media/image14.png" → hình lấy lại từ
//     Word gốc "Chủ đề 4 ĐỊNH LUẬT III NEWTON - GV.docx" (scripts/data/sua-link-anh-hong/vl10-nl3-*.webp), tải lên lesson-media/vl10-c3/.
//   npx tsx scripts/sua-link-anh-hong.mts            # DRY-RUN
//   npx tsx scripts/sua-link-anh-hong.mts --apply
//   npx tsx scripts/sua-link-anh-hong.mts --rollback <file sao lưu>
import { createClient } from "@supabase/supabase-js";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const env = (k: string) => process.env[k] ?? fs.readFileSync(path.resolve(scriptDir, "..", ".env.local"), "utf8").split("\n").find((l) => l.startsWith(k + "="))?.slice(k.length + 1).trim();
const url = env("NEXT_PUBLIC_SUPABASE_URL")!;
const sb = createClient(url, env("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const BUCKET = "lesson-media";
const PUBLIC = `${url}/storage/v1/object/public/${BUCKET}/`;
const APPLY = process.argv.includes("--apply");
const rbI = process.argv.indexOf("--rollback");
if (rbI >= 0) {
  const bk = JSON.parse(fs.readFileSync(process.argv[rbI + 1], "utf8")) as { pairs: { old: unknown; new: unknown }[]; direct: { id: number; questions: unknown }[] };
  for (const p of bk.pairs) { const { data, error } = await sb.rpc("bank_apply_question_fix", { p_old: p.new, p_new: p.old }); console.log(error?.message ?? JSON.stringify(data)); }
  for (const r of bk.direct) { const { error } = await sb.from("exams").update({ questions: r.questions }).eq("id", r.id); console.log("đề", r.id, error?.message ?? "ok"); }
  process.exit(0);
}

const UP: Record<string, { file: string; width: number }> = {
  "media/image13.png": { file: "vl10-nl3-image13.webp", width: 230 },
  "media/image14.png": { file: "vl10-nl3-image14.webp", width: 213 },
};
const upSrc = (f: string) => `${PUBLIC}vl10-c3/${f}`;
function fixStr(h: string): string {
  h = h.replace(/src="\/lessons\/[^"\/]+\/(https:\/\/[^"]+)"/g, 'src="$1"');
  for (const [rel, it] of Object.entries(UP)) {
    h = h.replace(new RegExp(`<img src="${rel.replace(/\./g, "\\.")}"[^>]*>`, "g"), `<img src="${upSrc(it.file)}" style="width:${it.width}px;height:auto" alt="Hình vẽ" />`);
  }
  return h;
}
const fixQ = (q: Record<string, unknown>) => JSON.parse(JSON.stringify(q), (_k, v) => (typeof v === "string" ? fixStr(v) : v)) as Record<string, unknown>;
const changed = (q: unknown) => JSON.stringify(fixQ(q as Record<string, unknown>)) !== JSON.stringify(q);

// kiểm ảnh đích của tiền tố thừa
const examIds = [114, 116];
const exBefore: { id: number; questions: Record<string, unknown>[] }[] = [];
for (const id of examIds) { const { data } = await sb.from("exams").select("id, questions").eq("id", id).single(); exBefore.push(data as never); }
const targets = new Set<string>();
for (const e of exBefore) for (const m of JSON.stringify(e.questions).matchAll(/src=\\"\/lessons\/[^"\\\/]+\/(https:\/\/[^"\\]+)/g)) targets.add(m[1]);
let bad = 0;
for (const t of targets) { const r = await fetch(t, { method: "HEAD" }); if (!r.ok) { bad++; console.log("ĐÍCH HỎNG", r.status, t); } }
console.log(`đề 114/116: ${targets.size} ảnh đích, hỏng ${bad}; câu cần sửa: ${exBefore.map((e) => `${e.id}:${e.questions.filter(changed).length}`).join(", ")}`);
const { data: bankRows } = await sb.from("question_bank").select("id, question").in("id", [1543957, 1543958]);
for (const r of bankRows ?? []) console.log(`ngân hàng ${r.id}:`, String(fixQ(r.question).question).match(/<img[^>]*>/g));
if (bad) process.exit(1);
if (!APPLY) { console.log("DRY-RUN"); process.exit(0); }

for (const it of Object.values(UP)) {
  const { error } = await sb.storage.from(BUCKET).upload(`vl10-c3/${it.file}`, fs.readFileSync(path.join(scriptDir, "data", "sua-link-anh-hong", it.file)), { contentType: "image/webp", upsert: false });
  if (error && !/exists|Duplicate/i.test(error.message)) { console.error(error.message); process.exit(1); }
  const h = await fetch(upSrc(it.file), { method: "HEAD" }); console.log("ảnh", it.file, h.status); if (!h.ok) process.exit(1);
}
const logDir = path.join(scriptDir, "logs"); fs.mkdirSync(logDir, { recursive: true });
const bkFile = path.join(logDir, `sua-link-anh-hong-${new Date().toISOString().replace(/[:.]/g, "-")}.backup.json`);
const backup = { pairs: [] as { old: unknown; new: unknown }[], direct: [] as { id: number; questions: unknown }[], examsBefore: exBefore, bankBefore: bankRows };
const save = () => fs.writeFileSync(bkFile, JSON.stringify(backup)); save();
const runStart = new Date().toISOString();
async function fix(old: Record<string, unknown>) {
  if (!changed(old)) return;
  const nw = fixQ(old);
  const { data, error } = await sb.rpc("bank_apply_question_fix", { p_old: old, p_new: nw });
  const st = error ? `loi ${error.message}` : (data as { status: string }).status;
  if (st === "fixed") { backup.pairs.push({ old, new: nw }); save(); }
  console.log(st);
}
for (const r of bankRows ?? []) await fix(r.question as Record<string, unknown>);
for (const id of examIds) { const { data } = await sb.from("exams").select("questions").eq("id", id).single(); for (const q of (data?.questions ?? []) as Record<string, unknown>[]) await fix(q); }
for (const id of examIds) {
  const { data } = await sb.from("exams").select("questions").eq("id", id).single();
  const qs = (data?.questions ?? []) as Record<string, unknown>[];
  if (!qs.some(changed)) continue;
  backup.direct.push({ id, questions: qs }); save();
  const u = await sb.from("exams").update({ questions: qs.map((q) => (changed(q) ? fixQ(q) : q)) }).eq("id", id);
  console.log(`đề ${id}: thay thẳng`, u.error?.message ?? "ok");
}
const { data: reborn } = await sb.from("question_bank").update({ archived: true, note: `${runStart.slice(0, 10)} sua-link-anh-hong: trigger sync sinh lại câu đã dọn → lưu trữ` })
  .in("source_exam_id", examIds).gte("created_at", runStart).select("id");
console.log(`lưu trữ ${reborn?.length ?? 0} câu trigger sinh lại`, (reborn ?? []).map((r) => r.id).join(", "));
console.log(`Sao lưu: ${bkFile}`);
