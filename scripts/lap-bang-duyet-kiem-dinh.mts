// Lập bảng Excel để thầy duyệt kết quả kiểm định ngân hàng (scripts/kiem-dinh-ngan-hang.mts).
// CHỈ ĐỌC: không gọi API AI, không ghi DB. Đọc question_bank/exams để lấy đề chứa câu, kiểm link ảnh bằng HEAD.
//   npx tsx scripts/lap-bang-duyet-kiem-dinh.mts   → scripts/data/kiem-dinh/bang-duyet-kiem-dinh.xlsx
import fs from "node:fs";
import { createClient } from "@supabase/supabase-js";
import ExcelJS from "exceljs";
import { plain, dbAnswer } from "./lib/giai-lai-chung.mts";

const L = fs.readFileSync(".env.local", "utf8").split("\n");
const env = (k: string) => L.find((l) => l.startsWith(k + "="))?.slice(k.length + 1).trim() ?? "";
const DIR = "scripts/data/kiem-dinh/";
const OUT = DIR + "bang-duyet-kiem-dinh.xlsx";
const SITE = "https://thachlab.id.vn";

const bank = new Map<number, any>((JSON.parse(fs.readFileSync(DIR + "bank.json", "utf8")) as any[]).map((c) => [c.id, c]));
const kq: any[] = JSON.parse(fs.readFileSync(DIR + "ket-qua.json", "utf8"));
const dapAnGoc = (q: any) => { const d = dbAnswer(q); return Array.isArray(d) ? d.map((x: boolean) => (x ? "Đ" : "S")).join("") : String(d); };
const ngan = (s: string, n: number) => (s.length > n ? s.slice(0, n - 1) + "…" : s);

const sai = kq.filter((k) => k.ket_qua?.dap_an_goc_dung === false)
  .sort((a, b) => a.ket_qua.diem - b.ket_qua.diem || (a.tang1?.ket_qua?.dap_an_goc_dung === false ? -1 : 1) - (b.tang1?.ket_qua?.dap_an_goc_dung === false ? -1 : 1) || a.id - b.id);
const loiAnh = kq.filter((k) => k.loi_he_thong).sort((a, b) => a.id - b.id);

// Đề chứa câu (chỉ đọc)
const sb = createClient(env("NEXT_PUBLIC_SUPABASE_URL"), env("SUPABASE_SERVICE_ROLE_KEY"), { auth: { persistSession: false } });
const ids = [...sai, ...loiAnh].map((k) => k.id);
const nguon = new Map<number, { exam: number | null; idx: number | null }>();
for (let i = 0; i < ids.length; i += 200) {
  const { data, error } = await sb.from("question_bank").select("id,source_exam_id,source_index").in("id", ids.slice(i, i + 200));
  if (error) throw new Error(error.message);
  for (const r of data!) nguon.set(r.id, { exam: r.source_exam_id, idx: r.source_index });
}
const examIds = [...new Set([...nguon.values()].map((n) => n.exam).filter((x): x is number => !!x))];
const tenDe = new Map<number, { title: string; published: boolean }>();
for (let i = 0; i < examIds.length; i += 200) {
  const { data, error } = await sb.from("exams").select("id,title,published").in("id", examIds.slice(i, i + 200));
  if (error) throw new Error(error.message);
  for (const r of data!) tenDe.set(r.id, { title: r.title, published: r.published });
}
const linkCau = (id: number) => {
  const n = nguon.get(id);
  return n?.exam ? `${SITE}/quan-tri/sua-de?exam=${n.exam}${n.idx != null ? `&q=${n.idx}` : ""}` : `${SITE}/quan-tri/ngan-hang-cau-hoi`;
};
const deChua = (id: number) => {
  const n = nguon.get(id), d = n?.exam ? tenDe.get(n.exam) : undefined;
  if (!n?.exam) return "(chỉ có trong ngân hàng)";
  return `#${n.exam} · ${d?.title ?? "(đề đã xoá)"}${d && !d.published ? " · ẩn" : ""}${n.idx != null ? ` · câu ${n.idx + 1}` : ""}`;
};

// Link ảnh trong câu + kiểm từng link
const anhCua = (q: any) => [...JSON.stringify([q.question, q.options, q.statements]).matchAll(/src=\\?"([^"\\]+)\\?"/g)].map((m) => m[1]);
const ketQuaLink = new Map<string, string>();
for (const k of loiAnh) for (const u of anhCua(bank.get(k.id)?.q ?? {})) {
  if (ketQuaLink.has(u)) continue;
  if (u.startsWith("data:")) { ketQuaLink.set(u, "ảnh nhúng base64"); continue; }
  try {
    const r = await fetch(u, { method: "HEAD", signal: AbortSignal.timeout(15000) });
    ketQuaLink.set(u, r.ok ? `mở được (${r.status}) – học sinh xem bình thường; API Anthropic không tải được ảnh từ host này` : `HỎNG ${r.status}`);
  } catch (e: any) { ketQuaLink.set(u, `HỎNG (${e.name})`); }
}

const wb = new ExcelJS.Workbook();
wb.creator = "Ngô Diệu Thạch";
wb.title = "Bảng duyệt kiểm định ngân hàng Vật lí";
const dauBang = (ws: ExcelJS.Worksheet) => {
  const h = ws.getRow(1);
  h.font = { bold: true, color: { argb: "FFFFFFFF" } };
  h.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF1F4E79" } };
  h.alignment = { vertical: "middle", wrapText: true };
  h.height = 30;
  ws.views = [{ state: "frozen", ySplit: 1, xSplit: 2 }];
  ws.autoFilter = { from: { row: 1, column: 1 }, to: { row: 1, column: ws.columnCount } };
};

// Sheet 1: 231 câu nghi sai đáp án
const s1 = wb.addWorksheet("Nghi sai đáp án");
s1.columns = [
  { header: "STT", key: "stt", width: 5 },
  { header: "Mã câu", key: "id", width: 8 },
  { header: "Quyết định\n(Đồng ý / Không / Xem lại)", key: "qd", width: 16 },
  { header: "Ghi chú thầy", key: "gc", width: 22 },
  { header: "Điểm Opus", key: "diem", width: 7 },
  { header: "Đáp án gốc", key: "goc", width: 10 },
  { header: "Opus đề xuất", key: "opus", width: 22 },
  { header: "Haiku cũng báo sai?", key: "haiku", width: 9 },
  { header: "Lý do (Opus)", key: "lydo", width: 60 },
  { header: "Đề xuất sửa", key: "sua", width: 50 },
  { header: "Nội dung câu (trích)", key: "de", width: 55 },
  { header: "Lớp", key: "lop", width: 5 },
  { header: "Chủ đề", key: "cd", width: 24 },
  { header: "Dạng", key: "dang", width: 12 },
  { header: "Đề/bài chứa câu", key: "dechua", width: 40 },
  { header: "Link xem câu", key: "link", width: 18 },
];
sai.forEach((k, i) => {
  const c = bank.get(k.id), r = k.ket_qua;
  const row = s1.addRow({
    stt: i + 1, id: k.id, qd: "", gc: "", diem: r.diem,
    goc: c ? dapAnGoc(c.q) : "?", opus: ngan(r.dap_an_tu_giai, 120),
    haiku: k.tang1?.ket_qua?.dap_an_goc_dung === false ? "có" : "không",
    lydo: ngan((r.van_de ?? []).slice(0, 3).map((v: string) => "• " + v).join("\n"), 900),
    sua: r.can_sua ? ngan(r.de_xuat_sua ?? "", 900) : "",
    de: ngan(plain(c?.q.question ?? ""), 500),
    lop: c?.lop, cd: c?.chu_de, dang: { multiple_choice: "Trắc nghiệm", true_false: "Đúng–Sai", short_answer: "Trả lời ngắn" }[c?.dang as string] ?? c?.dang,
    dechua: deChua(k.id),
    link: { text: "Mở câu", hyperlink: linkCau(k.id) },
  });
  row.alignment = { vertical: "top", wrapText: true };
  row.getCell("link").font = { color: { argb: "FF0563C1" }, underline: true };
  row.getCell("qd").dataValidation = { type: "list", allowBlank: true, formulae: ['"Đồng ý,Không,Xem lại"'] };
  row.getCell("qd").fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFFFF2CC" } };
});
dauBang(s1);

// Sheet 2: 60 câu lỗi ảnh
const s2 = wb.addWorksheet("Lỗi ảnh");
s2.columns = [
  { header: "STT", key: "stt", width: 5 },
  { header: "Mã câu", key: "id", width: 8 },
  { header: "Link ảnh", key: "anh", width: 70 },
  { header: "Kiểm link (12/12)", key: "kt", width: 26 },
  { header: "Đề/bài chứa câu", key: "dechua", width: 40 },
  { header: "Link xem câu", key: "link", width: 14 },
  { header: "Ghi chú thầy", key: "gc", width: 22 },
];
let n = 0;
for (const k of loiAnh) {
  const us = anhCua(bank.get(k.id)?.q ?? {});
  for (const u of us.length ? us : ["(không tìm thấy src)"]) {
    const row = s2.addRow({
      stt: ++n, id: k.id,
      anh: u.startsWith("http") ? { text: u, hyperlink: u } : ngan(u, 60),
      kt: ketQuaLink.get(u) ?? "", dechua: deChua(k.id),
      link: { text: "Mở câu", hyperlink: linkCau(k.id) }, gc: "",
    });
    row.alignment = { vertical: "top", wrapText: true };
    if (String(row.getCell("kt").value).startsWith("HỎNG")) row.getCell("kt").font = { color: { argb: "FFC00000" }, bold: true };
  }
}
dauBang(s2);

await wb.xlsx.writeFile(OUT);
const hong = [...ketQuaLink.values()].filter((v) => v.startsWith("HỎNG")).length;
console.log(`Ghi ${OUT} · ${sai.length} câu nghi sai · ${loiAnh.length} câu lỗi ảnh (${n} link, ${hong} link hỏng / ${ketQuaLink.size})`);
