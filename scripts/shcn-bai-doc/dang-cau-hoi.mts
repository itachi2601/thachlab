// Nạp câu tự kiểm tra bài đọc SHCN (content/shcn-3-nam/hkN/bNN.cau-hoi.json) vào homeroom_reading_questions.
// Đáp án CHỈ nằm ở DB (bảng revoke all, đọc qua RPC shcn_bai_doc_*); trang web không đọc file JSON.
//
//   npx tsx scripts/shcn-bai-doc/dang-cau-hoi.mts                 # kiểm mọi file, in câu + đáp án (không ghi)
//   npx tsx scripts/shcn-bai-doc/dang-cau-hoi.mts hk1/b02 --apply # ghi một bài (bỏ key = ghi mọi bài)
//
// Cần migration 20261210150000_shcn_bai_doc_tu_kiem_tra. Chạy trên Mac trong tab terminal (sandbox chặn *.supabase.co).
// Ghi lại = thay câu hỏi; kết quả cũ của SV giữ nguyên theo id câu (đổi nội dung câu thì đổi id).
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { createClient } from "@supabase/supabase-js";
import matter from "gray-matter";
import { loaiDoan } from "../../lib/shcn/bai-doc-server";

const argv = process.argv.slice(2);
const APPLY = argv.includes("--apply");
const only = argv.find((a) => /^hk\d\/b\d\d$/.test(a));
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const src = path.join(root, "content", "shcn-3-nam");

function readEnv(name: string): string | undefined {
  if (process.env[name]) return process.env[name];
  const common = path.resolve(root, execFileSync("git", ["rev-parse", "--git-common-dir"], { cwd: root }).toString().trim());
  for (const dir of [root, path.dirname(common)]) {
    const p = path.join(dir, ".env.local");
    if (!fs.existsSync(p)) continue;
    const m = new RegExp(`^${name}=(.*)$`, "m").exec(fs.readFileSync(p, "utf8"));
    if (m) return m[1].trim().replace(/^["']|["']$/g, "");
  }
}

type Cau = { id: string; nhom: string; doan: string; hoi: string; lua_chon: string[]; dap_an: number; giai_thich: string };
const files: { key: string; cau: Cau[] }[] = [];
let loiTong = 0;
for (const hk of fs.readdirSync(src).filter((d) => /^hk\d$/.test(d)).sort()) {
  for (const f of fs.readdirSync(path.join(src, hk)).filter((x) => /^b\d\d\.cau-hoi\.json$/.test(x)).sort()) {
    const key = `${hk}/${f.slice(0, 3)}`;
    if (only && key !== only) continue;
    const cau: Cau[] = JSON.parse(fs.readFileSync(path.join(src, hk, f), "utf8")).cau_hoi ?? [];
    // Đoạn có trong bài (theo tiêu đề "## …", cùng quy tắc với trang web).
    const md = matter(fs.readFileSync(path.join(src, hk, `${f.slice(0, 3)}.sv.md`), "utf8")).content;
    const doanCo = new Set([...md.matchAll(/^## +(.+)$/gm)].map((m, i) => loaiDoan(m[1], i)));
    const loi: string[] = [];
    const ids = new Set<string>();
    for (const [i, q] of cau.entries()) {
      const n = `câu ${i + 1} (${q.id})`;
      if (!q.id || ids.has(q.id)) loi.push(`${n}: id trống/trùng`);
      ids.add(q.id);
      if (!["nhanh", "cuoi"].includes(q.nhom)) loi.push(`${n}: nhom phải là nhanh|cuoi`);
      // Câu "nhanh" hiện dưới thẻ chính; trỏ vào "Đọc thêm"/"Cần giúp" thì không bao giờ hiện.
      if (q.nhom === "nhanh" && !["chuyen", "nho", "lam", "viec", "khac"].includes(q.doan)) loi.push(`${n}: câu nhanh phải gắn thẻ chính`);
      if (!doanCo.has(q.doan as never)) loi.push(`${n}: doan "${q.doan}" không có trong bài (${[...doanCo].join(", ")})`);
      if (q.lua_chon?.length !== 4 || q.lua_chon.some((x) => !x?.trim())) loi.push(`${n}: cần đủ 4 phương án`);
      if (q.lua_chon?.some((x) => /^\s*[A-Da-d][.)]\s/.test(x))) loi.push(`${n}: phương án còn nhãn nhúng (E2)`);
      if (!(Number.isInteger(q.dap_an) && q.dap_an >= 0 && q.dap_an <= 3)) loi.push(`${n}: dap_an 0..3`);
      if (!q.hoi?.trim() || !q.giai_thich?.trim()) loi.push(`${n}: thiếu hoi/giai_thich`);
    }
    if (!cau.some((q) => q.nhom === "cuoi")) loi.push("không có câu nhóm cuoi");
    console.log(`\n${key} · ${cau.length} câu`);
    for (const q of cau) console.log(`  [${q.nhom}/${q.doan}] ${q.hoi} → ${"ABCD"[q.dap_an]}. ${q.lua_chon[q.dap_an]}`);
    for (const l of loi) console.error(`  ✗ ${l}`);
    loiTong += loi.length;
    files.push({ key, cau });
  }
}
if (!files.length) {
  console.error("Không có file *.cau-hoi.json nào khớp.");
  process.exit(1);
}
if (loiTong) process.exit(1);
if (!APPLY) {
  console.log("\n(xem thử — thêm --apply để ghi)");
  process.exit(0);
}

const url = readEnv("NEXT_PUBLIC_SUPABASE_URL");
const key = readEnv("SUPABASE_SERVICE_ROLE_KEY");
if (!url || !key) {
  console.error("✗ thiếu NEXT_PUBLIC_SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY trong .env.local");
  process.exit(1);
}
const sb = createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } });
for (const f of files) {
  const { error } = await sb
    .from("homeroom_reading_questions")
    .upsert({ lesson_key: f.key, questions: f.cau, updated_at: new Date().toISOString() });
  if (error) {
    console.error(`✗ ${f.key}: ${error.message}`);
    process.exit(1);
  }
  const { data } = await sb.from("homeroom_reading_questions").select("questions").eq("lesson_key", f.key).single();
  console.log(`✓ ${f.key}: đã ghi ${(data?.questions as unknown[])?.length ?? "?"} câu`);
}
