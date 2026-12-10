// Tính lại điểm thực hành CTTC ĐÃ CHẤM theo quy chế đào tạo (Điều 4.2b: Kỹ thuật 6 + Thành phần 4, ngưỡng 3,
// lỗi loại trực tiếp = 0, làm tròn 1 chữ số) từ MỨC E/G/P/F đã lưu — không chấm lại, chỉ đổi cách quy điểm.
// Thầy chốt 10/12/2026: tính lại, lập bảng cũ ↔ mới cho thầy xem trước, thầy duyệt mới ghi.
//   npx tsx scripts/tinh-lai-diem-thuc-hanh-quy-che.mts            # DRY-RUN: ghi scripts/logs/tinh-lai-diem-quy-che-<giờ>.html + .csv
//   npx tsx scripts/tinh-lai-diem-thuc-hanh-quy-che.mts --apply    # sao lưu JSON rồi ghi DB (không gửi thông báo)
// Phạm vi: cnc_grades (bảng điểm SV), rubric_exam_attempts role=teacher (bảng tổng kết), practicum_scores (ca thực hành).
// Bài tự chấm của SV (role=self) để nguyên. CHẠY TRÊN MAC (service role trong .env.local). Ghi ít dòng (<200), chạy giờ nào cũng được.
import { createClient } from "@supabase/supabase-js";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { RUBRIC_BY_MACHINE, buildCncGradeRow, gradeRubricExam, parseCncGradeDetail, rubricGradeShort, isRubricComplete } from "../services/cnc-rubric";
import { classify, computeTotal, type PracticumRubric } from "../services/practicum";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const apply = process.argv.includes("--apply");
function envLocal(key: string): string | undefined {
  const line = fs.readFileSync(path.join(root, ".env.local"), "utf8").split("\n").find((l) => l.startsWith(`${key}=`));
  return line ? line.slice(key.length + 1).trim() : undefined;
}
const url = envLocal("NEXT_PUBLIC_SUPABASE_URL");
const key = envLocal("SUPABASE_SERVICE_ROLE_KEY");
if (!url || !key) throw new Error("thiếu khoá Supabase trong .env.local");
const sb = createClient(url, key);

async function all<T>(table: string, select: string, filter?: (q: any) => any): Promise<T[]> {
  let q = sb.from(table).select(select);
  if (filter) q = filter(q);
  const { data, error } = await q;
  if (error) throw new Error(`${table}: ${error.message}`);
  return (data ?? []) as T[];
}

type Diff = { bang: string; khoa: string; sv: string; phan: string; cu: number | null; moi: number | null; xlCu: string; xlMoi: string; patch: Record<string, unknown>; match: Record<string, unknown> };
const diffs: Diff[] = [];

const names = new Map<string, string>();
async function loadNames(ids: string[]) {
  const need = [...new Set(ids)].filter((id) => !names.has(id));
  for (let i = 0; i < need.length; i += 200) {
    const rows = await all<{ id: string; full_name: string | null }>("profiles", "id, full_name", (q) => q.in("id", need.slice(i, i + 200)));
    rows.forEach((r) => names.set(r.id, r.full_name ?? r.id));
  }
}

// 1) cnc_grades
const grades = await all<any>("cnc_grades", "course_id, student_id, module, ky_thuat, thanh_phan, total, grade, detail");
for (const g of grades) {
  const rubric = RUBRIC_BY_MACHINE[g.module as "tien" | "phay"];
  if (!rubric) continue;
  const { levels, violated } = parseCncGradeDetail(rubric, g.detail);
  const row = buildCncGradeRow(rubric, levels, violated);
  diffs.push({ bang: "cnc_grades", khoa: `lớp ${g.course_id}`, sv: g.student_id, phan: g.module, cu: g.total === null ? null : Number(g.total), moi: row.total,
    xlCu: g.grade ?? "", xlMoi: row.grade,
    patch: { ky_thuat: row.ky_thuat, thanh_phan: row.thanh_phan, total: row.total, grade: row.grade, detail: row.detail, updated_at: new Date().toISOString() },
    match: { course_id: g.course_id, student_id: g.student_id, module: g.module } });
}

// 2) rubric_exam_attempts (giảng viên chấm)
const attempts = await all<any>("rubric_exam_attempts", "id, course_id, student_id, machine, role, item_levels, zero_tolerance_confirmed, ky_thuat_score, thanh_phan_score, total_score, xep_loai", (q) => q.eq("role", "teacher"));
for (const a of attempts) {
  const rubric = RUBRIC_BY_MACHINE[a.machine as "tien" | "phay"];
  if (!rubric) continue;
  // zero_tolerance_confirmed có hai nghĩa theo thời kỳ (bản 8/2026 lưu false = KHÔNG vi phạm; màn chấm 28/11 lưu
  // true = không vi phạm). Ý giảng viên chắc chắn nằm ở xep_loai đã lưu → vi phạm khi xep_loai ghi "loại trực tiếp".
  const viPham = /loại trực tiếp/i.test(a.xep_loai ?? "");
  const confirmed = Object.fromEntries(rubric.zeroTolerance.map((_, i) => [i, !viPham]));
  const r = gradeRubricExam(rubric, a.item_levels ?? {}, confirmed);
  const kt = Math.round((r.groupScores[rubric.gateGroupId] ?? 0) * 100) / 100;
  const tp = r.gatePassed ? Math.round((r.groupScores[rubric.gatedGroupId] ?? 0) * 100) / 100 : 0;
  diffs.push({ bang: "rubric_exam_attempts", khoa: `lớp ${a.course_id}`, sv: a.student_id, phan: a.machine, cu: Number(a.total_score), moi: r.totalScore,
    xlCu: a.xep_loai ?? "", xlMoi: rubricGradeShort(r, isRubricComplete(rubric, a.item_levels ?? {})),
    patch: { ky_thuat_score: kt, thanh_phan_score: tp, total_score: r.totalScore, xep_loai: r.xepLoai, zero_tolerance_confirmed: confirmed, updated_at: new Date().toISOString() },
    match: { id: a.id } });
}

// 3) practicum_scores (ca thực hành tiện/phay truyền thống…)
const rubrics = new Map((await all<PracticumRubric>("practicum_rubrics", "id, course_id, title, criteria, zero_tolerance, sort_order")).map((r) => [r.id, r]));
const pscores = await all<any>("practicum_scores", "rubric_id, student_id, levels, violations, total, grade");
for (const s of pscores) {
  const rubric = rubrics.get(s.rubric_id);
  if (!rubric) continue;
  const total = computeTotal({ criteria: Array.isArray(rubric.criteria) ? rubric.criteria : [] }, s.levels ?? {}, Array.isArray(s.violations) ? s.violations : []);
  diffs.push({ bang: "practicum_scores", khoa: rubric.title, sv: s.student_id, phan: `bài ${rubric.id}`, cu: s.total === null ? null : Number(s.total), moi: total,
    xlCu: s.grade ?? "", xlMoi: total === null ? "" : classify(total),
    patch: { total, grade: total === null ? "" : classify(total), updated_at: new Date().toISOString() },
    match: { rubric_id: s.rubric_id, student_id: s.student_id } });
}

await loadNames(diffs.map((d) => d.sv));
const changed = diffs.filter((d) => d.cu !== d.moi || d.xlCu !== d.xlMoi);
const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
fs.mkdirSync(path.join(root, "scripts/logs"), { recursive: true });
const base = path.join(root, `scripts/logs/tinh-lai-diem-quy-che-${stamp}`);
const fmt = (x: number | null) => (x === null ? "—" : String(x).replace(".", ","));
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
const sorted = [...diffs].sort((a, b) => a.bang.localeCompare(b.bang) || a.phan.localeCompare(b.phan) || (names.get(a.sv) ?? "").localeCompare(names.get(b.sv) ?? "", "vi"));
fs.writeFileSync(`${base}.csv`, "﻿bảng,lớp/bài,sinh viên,phần,điểm cũ,điểm mới,chênh,xếp loại cũ,xếp loại mới\n" + sorted.map((d) =>
  [d.bang, d.khoa, names.get(d.sv) ?? d.sv, d.phan, fmt(d.cu), fmt(d.moi), d.cu === null || d.moi === null ? "" : fmt(Math.round((d.moi - d.cu) * 100) / 100), d.xlCu, d.xlMoi]
    .map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n"));
fs.writeFileSync(`${base}.html`, `<!DOCTYPE html><html lang="vi"><meta charset="utf-8"><title>Tính lại điểm thực hành theo quy chế</title>
<style>body{font-family:system-ui;margin:16px;color:#111}table{border-collapse:collapse;width:100%}td,th{border:1px solid #ccc;padding:4px 6px;font-size:14px}th{background:#eee}.up{color:#065f46}.down{color:#b91c1c;font-weight:600}</style>
<h1>Tính lại điểm thực hành theo quy chế đào tạo</h1>
<p>Kỹ thuật 6 + Thành phần 4 (Điều 4.2b), Kỹ thuật &lt; 3 thì bỏ Thành phần, lỗi loại trực tiếp = 0, làm tròn 1 chữ số, xếp loại Điều 8.4. Mức E/G/P/F giữ nguyên như đã chấm.</p>
<p>${diffs.length} dòng · ${changed.length} dòng đổi điểm hoặc xếp loại.</p>
<table><tr><th>Bảng</th><th>Lớp/bài</th><th>Sinh viên</th><th>Phần</th><th>Cũ</th><th>Mới</th><th>Xếp loại cũ</th><th>Xếp loại mới</th></tr>
${sorted.map((d) => `<tr><td>${d.bang}</td><td>${esc(d.khoa)}</td><td>${esc(names.get(d.sv) ?? d.sv)}</td><td>${d.phan}</td><td>${fmt(d.cu)}</td><td class="${d.cu !== null && d.moi !== null ? (d.moi > d.cu ? "up" : d.moi < d.cu ? "down" : "") : ""}">${fmt(d.moi)}</td><td>${esc(d.xlCu)}</td><td>${esc(d.xlMoi)}</td></tr>`).join("\n")}
</table></html>`);
const byTable = (t: string) => { const rows = diffs.filter((d) => d.bang === t); const ch = rows.filter((d) => changed.includes(d)); return `${t}: ${rows.length} dòng, đổi ${ch.length} (tăng ${ch.filter((d) => (d.moi ?? 0) > (d.cu ?? 0)).length}, giảm ${ch.filter((d) => (d.moi ?? 0) < (d.cu ?? 0)).length})`; };
console.log(["cnc_grades", "rubric_exam_attempts", "practicum_scores"].map(byTable).join("\n"));
console.log(`Bảng so sánh: ${base}.html\n           ${base}.csv`);

if (!apply) { console.log("DRY-RUN — chưa ghi gì. Thầy duyệt bảng rồi chạy lại với --apply."); process.exit(0); }
fs.writeFileSync(`${base}.sao-luu.json`, JSON.stringify({ grades, attempts, pscores }, null, 1));
console.log(`Sao lưu trước khi ghi: ${base}.sao-luu.json`);
let ok = 0;
for (const d of changed) {
  let q = sb.from(d.bang).update(d.patch);
  for (const [k, v] of Object.entries(d.match)) q = q.eq(k, v as never);
  const { error } = await q;
  if (error) console.error(`Lỗi ${d.bang} ${names.get(d.sv)}: ${error.message}`); else ok++;
}
console.log(`Đã ghi ${ok}/${changed.length} dòng.`);
