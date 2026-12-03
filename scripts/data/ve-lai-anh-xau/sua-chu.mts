// Sửa CHỮ trong câu (ngân hàng + mọi đề dùng câu) theo cặp thay chuỗi; cùng đường ghi như thay-anh-ve-lai.mts.
// Đầu vào: scripts/data/ve-lai-anh-xau/sua-chu.json = { pairs: [[cũ, mới], ...], bankIds: [...], examIds: [...] }
//   npx tsx scripts/data/ve-lai-anh-xau/sua-chu.mts            # DRY-RUN: in số chỗ khớp
//   npx tsx scripts/data/ve-lai-anh-xau/sua-chu.mts --apply    # RPC bank_apply_question_fix → đề còn sót thay thẳng → lưu trữ câu trigger sinh lại
//   npx tsx scripts/data/ve-lai-anh-xau/sua-chu.mts --rollback <file sao lưu>
import { createClient } from "@supabase/supabase-js";
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const env = (k: string) => process.env[k] ?? fs.readFileSync(path.resolve(scriptDir, "..", "..", "..", ".env.local"), "utf8").split("\n").find((l) => l.startsWith(k + "="))?.slice(k.length + 1).trim();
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

const cfg = JSON.parse(fs.readFileSync(path.join(scriptDir, "sua-chu.json"), "utf8")) as { pairs: [string, string][]; bankIds: number[]; examIds: number[] };
const map = new Map<string, string>(cfg.pairs);
const swapQ = (q: unknown) => { let s = JSON.stringify(q), k = 0; for (const [o, nw] of map) if (s.includes(o)) { s = s.split(o).join(nw); k++; } return { out: JSON.parse(s), k }; };
const bankIds = cfg.bankIds, examIds = cfg.examIds;
if (!APPLY) {
  const { data } = await sb.from("question_bank").select("id, question").in("id", bankIds);
  for (const r of data ?? []) console.log("bank", r.id, "khớp", swapQ(r.question).k);
  for (const id of examIds) { const { data: e } = await sb.from("exams").select("questions").eq("id", id).single(); console.log("đề", id, "khớp", swapQ(e?.questions).k); }
  process.exit(0);
}
const logDir = path.join(scriptDir, "..", "..", "logs"); fs.mkdirSync(logDir, { recursive: true });
const bkFile = path.join(logDir, `sua-chu-${new Date().toISOString().replace(/[:.]/g, "-")}.backup.json`);
const backup = { pairs: [] as { old: unknown; new: unknown }[], direct: [] as { id: number; questions: unknown }[], examsBefore: [] as unknown[] };
const save = () => fs.writeFileSync(bkFile, JSON.stringify(backup));
for (const id of examIds) { const { data } = await sb.from("exams").select("id, questions").eq("id", id).single(); if (data) backup.examsBefore.push(data); }
save();
const runStart = new Date().toISOString();
const stat: Record<string, number> = {};
async function fix(old: unknown, tag: string) {
  const { out, k } = swapQ(old); if (!k) return;
  const { data, error } = await sb.rpc("bank_apply_question_fix", { p_old: old, p_new: out });
  const st = error ? "loi" : (data as { status: string }).status;
  if (error) console.error("RPC", error.message);
  if (st === "fixed") { backup.pairs.push({ old, new: out }); save(); }
  stat[`${tag}:${st}`] = (stat[`${tag}:${st}`] ?? 0) + 1;
}
{ const { data } = await sb.from("question_bank").select("id, question").in("id", bankIds); for (const r of data ?? []) await fix(r.question, "bank"); }
for (const id of examIds) { const { data } = await sb.from("exams").select("questions").eq("id", id).single(); for (const q of (data?.questions ?? []) as unknown[]) await fix(q, "de"); }
for (const id of examIds) {
  const { data } = await sb.from("exams").select("questions").eq("id", id).single();
  const { out, k } = swapQ(data?.questions); if (!k) continue;
  backup.direct.push({ id, questions: data!.questions }); save();
  const u = await sb.from("exams").update({ questions: out }).eq("id", id);
  stat[`de:thay-thang${u.error ? "-loi" : ""}`] = (stat[`de:thay-thang${u.error ? "-loi" : ""}`] ?? 0) + 1;
}
const { data: reborn } = examIds.length ? await sb.from("question_bank").update({ archived: true, note: `${runStart.slice(0, 10)} sua-chu: trigger sync sinh lại câu đã dọn → lưu trữ` })
  .in("source_exam_id", examIds).gte("created_at", runStart).select("id") : { data: [] };
// kiểm lại: không còn src cũ ở câu Hiện / đề
let left = 0;
{ const { data } = await sb.from("question_bank").select("id, archived, question").in("id", bankIds); for (const r of data ?? []) if (!r.archived && swapQ(r.question).k) left++; }
for (const id of examIds) { const { data } = await sb.from("exams").select("questions").eq("id", id).single(); if (swapQ(data?.questions).k) left++; }
console.log(stat, `\nlưu trữ ${reborn?.length ?? 0} câu trigger sinh lại: ${(reborn ?? []).map((r) => r.id).join(", ")}\ncòn src cũ: ${left}\nSao lưu: ${bkFile}`);
