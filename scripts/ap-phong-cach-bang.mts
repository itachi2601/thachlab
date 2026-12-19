// Áp phần "trình bày như bảng của thầy" (AI-TUTOR 9.6, thầy chốt 19/12/2026) cần ghi vào nội dung bài tập mẫu ĐÃ ĐĂNG
// (đóng khung công thức lõi + gạch chân kết quả làm lúc hiển thị, không qua script này):
//   1. Viết đủ chữ: "VTCB" → "vị trí cân bằng" ở mọi chữ HS đọc trên web (đề, phân tích, lời giải, bước, nhận dạng,
//      tóm đề web). Giữ nguyên ở `trinh_chieu` (bản chiếu kí hiệu, như thầy viết bảng) và `cong_cu` (nhãn trong hình).
//   2. Thêm bước "Kiểm tra" cuối lời giải cho dạng còn thiếu, nội dung lấy từ scripts/data/bai-tap-mau/kiem-tra-bo-sung.json
//      ({lesson_id, label, html}); bước mới không có câu hỏi nên không bị giấu theo `fading`; `buoc` thêm {tieu_de}.
// Chỉ sửa đúng các trường trên của lesson_items.questions (kind=bai_tap_mau), khớp dạng theo `label`; ghi cả file nguồn
// scripts/data/bai-tap-mau/<id>.json cho khớp. Sao lưu mọi dòng đổi vào scripts/logs/ trước khi ghi.
//   npx tsx scripts/ap-phong-cach-bang.mts            # xem thử: đếm + vài mẫu
//   npx tsx scripts/ap-phong-cach-bang.mts --apply    # ghi DB + file nguồn
import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

const root = path.resolve(import.meta.dirname, "..");
const envTxt = fs.readFileSync(path.join(root, ".env.local"), "utf8");
const env = (k: string) => envTxt.match(new RegExp(`^${k}=(.*)$`, "m"))?.[1]?.trim().replace(/^["']|["']$/g, "");
const apply = process.argv.includes("--apply");

type Choice = { text?: string; vi_sao?: string };
type Buoc = { tieu_de?: string; hoi?: string; loi_hay_gap?: string; chon_buoc_ke?: Choice[]; [k: string]: unknown };
type Dang = {
  label?: string; problem_html?: string; analysis_html?: string; solution_html?: string; nhan_dang?: string;
  tom_de?: { cho?: string[]; tim?: string[] }; buoc?: Buoc[]; [k: string]: unknown;
};

// ---- 1. VTCB → vị trí cân bằng (viết hoa khi đứng đầu câu/ô)
const vietDu = (s: string | undefined) =>
  s
    ?.replace(/(^|<(?:p|td|th|li)\b[^>]*>\s*|[.!?]\s+|“)VTCB\b/g, "$1Vị trí cân bằng")
    .replace(/\bVTCB\b/g, "vị trí cân bằng")
    .replace(/vị trí cân bằng bằng bao nhiêu/g, "vị trí cân bằng là bao nhiêu");
function sachVietTat(q: Dang): Dang {
  const r: Dang = { ...q };
  for (const k of ["problem_html", "analysis_html", "solution_html", "nhan_dang"] as const) if (q[k]) r[k] = vietDu(q[k]);
  if (q.tom_de) r.tom_de = { ...q.tom_de, cho: q.tom_de.cho?.map((x) => vietDu(x)!), tim: q.tom_de.tim?.map((x) => vietDu(x)!) };
  if (q.buoc)
    r.buoc = q.buoc.map((b) => ({
      ...b,
      ...(b.tieu_de ? { tieu_de: vietDu(b.tieu_de) } : {}),
      ...(b.hoi ? { hoi: vietDu(b.hoi) } : {}),
      ...(b.loi_hay_gap ? { loi_hay_gap: vietDu(b.loi_hay_gap) } : {}),
      ...(b.chon_buoc_ke ? { chon_buoc_ke: b.chon_buoc_ke.map((c) => ({ ...c, ...(c.text ? { text: vietDu(c.text) } : {}), ...(c.vi_sao ? { vi_sao: vietDu(c.vi_sao) } : {}) })) } : {}),
    }));
  return r;
}

// ---- 2. Bước Kiểm tra
const STEP = '<div class="bt-step">', FINAL = '<div class="bt-final">';
const boSung = JSON.parse(fs.readFileSync(path.join(root, "scripts/data/bai-tap-mau/kiem-tra-bo-sung.json"), "utf8")) as {
  lesson_id: number; label: string; html?: string | null;
}[];
const can = new Map(boSung.filter((b) => b.html).map((b) => [`${b.lesson_id}|${b.label}`, b.html!]));
const daDung = new Set<string>();
const loi: string[] = [];
function themKiemTra(lid: number, q: Dang): Dang {
  const key = `${lid}|${q.label}`, html = can.get(key);
  if (!html) return q;
  daDung.add(key);
  const s = q.solution_html ?? "";
  if (s.includes("<span>Kiểm tra</span>")) return q; // đã có (chạy lại)
  const nBuoc = s.split(STEP).length - 1, f = s.indexOf(FINAL);
  if (f < 0 || nBuoc !== (q.buoc?.length ?? -1)) {
    loi.push(`${key}: lời giải ${nBuoc} bước, buoc ${q.buoc?.length}, bt-final ${f >= 0} — bỏ qua`);
    return q;
  }
  const buoc = `${STEP}<p class="bt-step-title"><span class="bt-step-n">${nBuoc + 1}</span><span>Kiểm tra</span></p>${html}</div>`;
  return { ...q, solution_html: s.slice(0, f) + buoc + s.slice(f), buoc: [...q.buoc!, { tieu_de: "Kiểm tra" }] };
}

const apDung = (lid: number, q: Dang) => themKiemTra(lid, sachVietTat(q));

// ---- DB
const sb = createClient(env("NEXT_PUBLIC_SUPABASE_URL")!, env("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const { data: rows, error } = await sb.from("lesson_items").select("id, lesson_id, questions").eq("kind", "bai_tap_mau");
if (error) throw error;
const doi: { id: number; lesson_id: number; cu: Dang[]; moi: Dang[] }[] = [];
let nVT = 0, nKT = 0;
for (const r of rows as { id: number; lesson_id: number; questions: Dang[] | null }[]) {
  if (!Array.isArray(r.questions)) continue;
  const moi = r.questions.map((q) => apDung(r.lesson_id, q));
  const nv = r.questions.filter((q, i) => JSON.stringify(sachVietTat(q)) !== JSON.stringify(q) && moi[i]).length;
  const nk = moi.filter((q, i) => q.solution_html !== sachVietTat(r.questions![i]).solution_html).length;
  if (JSON.stringify(moi) !== JSON.stringify(r.questions)) {
    doi.push({ id: r.id, lesson_id: r.lesson_id, cu: r.questions, moi });
    nVT += nv; nKT += nk;
    console.log(`  bài ${r.lesson_id} (item ${r.id}): ${nv} dạng sửa VTCB, ${nk} dạng thêm Kiểm tra`);
  }
}
for (const k of can.keys()) if (!daDung.has(k)) loi.push(`${k}: không thấy label trên DB`);
console.log(`\nTổng: ${doi.length} mục, ${nVT} dạng sửa VTCB, ${nKT} dạng thêm Kiểm tra (có sẵn ${can.size} bước soạn).`);
if (loi.length) console.log(`! ${loi.length} chỗ bỏ qua:\n  ${loi.join("\n  ")}`);
const vd = doi.flatMap((d) => d.moi.filter((q) => q.solution_html?.includes("<span>Kiểm tra</span>") && !d.cu.find((c) => c.label === q.label)?.solution_html?.includes("<span>Kiểm tra</span>")).map((q) => [d.lesson_id, q.label, q.solution_html!.slice(q.solution_html!.lastIndexOf(STEP), q.solution_html!.indexOf(FINAL))]))[0];
if (vd) console.log(`\nVí dụ bước thêm (bài ${vd[0]} · ${vd[1]}):\n${vd[2]}`);
if (!apply || !doi.length) {
  console.log(apply ? "Không có gì để ghi." : "\n[XEM-THU] chưa ghi — thêm --apply.");
  process.exit(0);
}

const log = path.join(root, `scripts/logs/phong-cach-bang-${Date.now()}.json`);
fs.mkdirSync(path.dirname(log), { recursive: true });
fs.writeFileSync(log, JSON.stringify(doi.map(({ id, lesson_id, cu }) => ({ id, lesson_id, questions: cu }))));
let ok = 0;
for (const d of doi) {
  const u = await sb.from("lesson_items").update({ questions: d.moi }).eq("id", d.id).eq("kind", "bai_tap_mau").select("questions");
  if (u.error) { console.log(`  ✗ item ${d.id}: ${u.error.message}`); continue; }
  if (JSON.stringify(u.data?.[0]?.questions) === JSON.stringify(d.moi)) ok++;
  else console.log(`  ✗ item ${d.id}: đọc lại không khớp`);
}
console.log(`Đã ghi DB ${ok}/${doi.length} mục (sao lưu: ${path.relative(root, log)}).`);

// File nguồn: áp cùng phép biến đổi cho khớp DB
let nf = 0;
for (const lid of new Set(doi.map((d) => d.lesson_id))) {
  const p = path.join(root, `scripts/data/bai-tap-mau/${lid}.json`);
  if (!fs.existsSync(p)) continue;
  const src = JSON.parse(fs.readFileSync(p, "utf8")) as { dang_bai?: Dang[] };
  if (!Array.isArray(src.dang_bai)) continue;
  const moi = src.dang_bai.map((q) => apDung(lid, q));
  if (JSON.stringify(moi) === JSON.stringify(src.dang_bai)) continue;
  src.dang_bai = moi;
  fs.writeFileSync(p, JSON.stringify(src, null, 1) + "\n");
  nf++;
}
console.log(`Đã cập nhật ${nf} file nguồn scripts/data/bai-tap-mau/<id>.json — commit ngay.`);
