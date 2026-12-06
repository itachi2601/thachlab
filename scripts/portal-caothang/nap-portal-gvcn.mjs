// Nạp JSON đọc từ portal Cao Thắng (doc-lop-gvcn.js) vào bảng homeroom_portal_snapshots.
//
//   node scripts/portal-caothang/nap-portal-gvcn.mjs portal-30012613-2026-12-06.json            # xem trước (không ghi)
//   node scripts/portal-caothang/nap-portal-gvcn.mjs portal-30012613-2026-12-06.json --ghi      # ghi thật
//   ... --course-id 3     # chỉ định khoá GVCN nếu tên lớp portal không khớp class_label
//
// Ghi bằng `supabase db query --linked` (CLI đã đăng nhập trên Mac) — không cần service role key.
// Chạy trong tab terminal (sandbox Bash chặn *.supabase.co). Chạy lại cùng file an toàn: trùng
// (course_id, captured_at) thì bỏ qua.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";

const argv = process.argv.slice(2);
const file = argv.find((a) => a.endsWith(".json"));
const ghi = argv.includes("--ghi");
const ci = argv.indexOf("--course-id");
const courseId = ci >= 0 ? Number(argv[ci + 1]) : null;
if (!file) {
  console.error("Thiếu file JSON. Ví dụ: node scripts/portal-caothang/nap-portal-gvcn.mjs portal-30012613-2026-12-06.json --ghi");
  process.exit(1);
}

const raw = fs.readFileSync(file, "utf8");
const j = JSON.parse(raw);
const fail = (m) => {
  console.error("JSON không hợp lệ: " + m);
  process.exit(1);
};
if (j.v !== 1 || j.nguon !== "portal.caothang.edu.vn") fail("không phải file của doc-lop-gvcn.js");
if (!/^\d{4,12}$/.test(String(j.lop))) fail("mã lớp portal sai");
if (!j.luc || isNaN(Date.parse(j.luc))) fail("thiếu thời điểm đọc");
if (!j.sv || typeof j.sv !== "object") fail("thiếu sv");
const codes = Object.keys(j.sv);
if (!codes.length || codes.some((c) => !/^\d{10}$/.test(c))) fail("MSSV phải đủ 10 chữ số");
if (raw.includes("$pj$") || String(j.lop_ten).includes("$lt$")) fail("chuỗi lạ trong dữ liệu");
if (courseId !== null && !Number.isInteger(courseId)) fail("--course-id phải là số");

// Tóm tắt phía máy (không in tên — file không có tên).
const sv = Object.values(j.sv);
const rlXau = sv.filter((s) => Object.values(s.rl ?? {}).some((x) => x === "C" || x === "D")).length;
console.log(`Lớp portal ${j.lop} · ${j.lop_ten} · đọc lúc ${new Date(j.luc).toLocaleString("vi-VN")}`);
console.log(
  `  ${codes.length} SV · rèn luyện C/D: ${rlXau} · nợ môn: ${sv.filter((s) => s.no_mon).length} · ` +
    `nợ CC TA: ${sv.filter((s) => s.no_cc_ta).length} · nợ CC TH: ${sv.filter((s) => s.no_cc_th).length} · ` +
    `nợ BHYT: ${sv.filter((s) => s.bhyt).length} · ghi chú: ${sv.filter((s) => s.ghi_chu).length} · biên bản SHCN: ${j.bb_shcn?.length ?? 0}`,
);

const courseSql = courseId !== null
  ? `select id from public.course_offerings where id = ${courseId}`
  : `select co.id from public.course_offerings co join public.subjects s on s.id = co.subject_id
     where s.code = 'gddd-ptnn' and co.class_label = $lt$${j.lop_ten}$lt$`;

const sql = `with j as (select $pj$${raw}$pj$::jsonb as d),
c as (${courseSql}),
${ghi
  ? `ins as (
  insert into public.homeroom_portal_snapshots (course_id, portal_lop, captured_at, data)
  select c.id, '${j.lop}', (select (d->>'luc')::timestamptz from j), (select d from j) from c
  where (select count(*) from c) = 1
  on conflict (course_id, captured_at) do nothing
  returning id),`
  : ""}
e as (
  select p.student_code from public.course_enrollments ce join public.profiles p on p.id = ce.student_id
  where ce.course_id = (select id from c limit 1)
)
select (select count(*) from c) as so_khoa_khop,
  (select id from c limit 1) as course_id,
  ${ghi ? "(select id from ins)" : "null::bigint"} as snapshot_id,
  (select count(*) from e) as sv_tren_web,
  (select count(*) from e where (select d->'sv' from j) ? e.student_code) as khop_mssv,
  (select string_agg(k, ' ') from jsonb_object_keys((select d->'sv' from j)) k
     where k not in (select student_code from e where student_code is not null)) as chi_co_tren_portal,
  (select string_agg(student_code, ' ') from e where not ((select d->'sv' from j) ? coalesce(student_code, ''))) as chi_co_tren_web;
`;

const tmp = path.join(os.tmpdir(), `nap-portal-${j.lop}-${Date.now()}.sql`);
fs.writeFileSync(tmp, sql);
console.log(ghi ? "\nGHI THẬT…" : "\nXEM TRƯỚC (thêm --ghi để ghi thật)…");
try {
  const out = execFileSync("supabase", ["db", "query", "--linked", "-f", tmp], { encoding: "utf8" });
  console.log(out.replace(/A new version of Supabase CLI[\s\S]*$/, "").trim());
} finally {
  fs.rmSync(tmp, { force: true });
}
console.log(
  ghi
    ? "\nsnapshot_id rỗng = đã có bản cùng thời điểm (bỏ qua) hoặc không khớp đúng 1 khoá → dùng --course-id."
    : "\nso_khoa_khop phải = 1. Kiểm cột chi_co_tren_portal / chi_co_tren_web rồi chạy lại với --ghi.",
);
