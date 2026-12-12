// Kiểm định ngân hàng câu Vật lí — lọc 2 tầng qua Message Batches (−50%). CHỈ ĐỌC DB, không ghi DB.
// Dựng lại theo BAN_GIAO.md (review_bank.py không còn trên máy), cùng khung với batch-giai-lai.mts.
//   npx tsx scripts/kiem-dinh-ngan-hang.mts xuat                  question_bank (vat-ly, chưa ẩn, 3 dạng) → bank.json
//   npx tsx scripts/kiem-dinh-ngan-hang.mts dem                   đếm câu chưa có kết quả + ước tính chi phí (không tốn tiền)
//   npx tsx scripts/kiem-dinh-ngan-hang.mts thu [--n=3]           gọi thường Haiku vài câu để bắt lỗi request sớm
//   npx tsx scripts/kiem-dinh-ngan-hang.mts tang1 [--gioi-han=N]  Haiku 5.5 Batch mọi câu chưa có kết quả (tự chờ; ngắt thì chạy lại đúng lệnh)
//   npx tsx scripts/kiem-dinh-ngan-hang.mts tang2                 Opus 5.5 Batch xem lại câu gắn cờ (sai đáp án / cần sửa / điểm < 8)
//   npx tsx scripts/kiem-dinh-ngan-hang.mts bao-cao               ket-qua.json → bao-cao.md (câu tệ nhất lên đầu)
// Kết quả chỉ là ĐỀ XUẤT; giáo viên duyệt trước khi sửa ngân hàng.
import Anthropic from "@anthropic-ai/sdk";
import { createClient } from "@supabase/supabase-js";
import crypto from "node:crypto";
import fs from "node:fs";
import { plain, prompt, dbAnswer, TYPES } from "./lib/giai-lai-chung.mts";

const L = fs.readFileSync(".env.local", "utf8").split("\n");
const env = (k: string) => L.find((l) => l.startsWith(k + "="))?.slice(k.length + 1).trim() ?? "";
const DIR = "scripts/data/kiem-dinh/";
const BANK = DIR + "bank.json", KQ = DIR + "ket-qua.json", BC = DIR + "bao-cao.md";
const stateFile = (t: string) => DIR + `batch-dang-chay-${t}.json`;
const arg = (k: string) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3);
const cmd = process.argv[2];
fs.mkdirSync(DIR, { recursive: true });

const MODELS = {
  haiku: { id: "claude-haiku-5-5", in: 0.1, out: 0.5, effort: "medium" as const },
  opus: { id: "claude-opus-5-5", in: 4, out: 20, effort: "high" as const },
};
type Tang = keyof typeof MODELS;

const SYSTEM = `Bạn là giáo viên Vật lí THPT Việt Nam, đang KIỂM ĐỊNH một câu trong ngân hàng đề (chương trình GDPT 2018, đề TN THPT).
Đề lấy từ Word nên có thể lỗi ký tự (vd "l kg" = 1 kg, mất ^, công thức vỡ). Hãy:
1. Tự giải câu hỏi từ đầu, KHÔNG nhìn đáp án gốc trước; kiểm lại phép tính hai lần.
2. So với đáp án gốc: dap_an_goc_dung = false chỉ khi chắc chắn đáp án gốc sai.
3. Chấm chất lượng câu (diem 0–10): đúng kiến thức, đề đủ dữ kiện, một đáp án đúng duy nhất, phương án nhiễu hợp lý, ký hiệu/đơn vị chuẩn, nhãn như đề thật (A. B. C. D.; đúng–sai a) b) c) d)).
4. van_de: liệt kê ngắn từng lỗi cụ thể (rỗng nếu không có).
5. can_sua = true nếu đề/phương án/đáp án cần sửa; khi đó de_xuat_sua ghi cụ thể sửa chỗ nào thành gì (đề viết HTML + LaTeX $...$ như gốc). Không bịa số liệu mới nếu không cần.
Đáp án theo dạng: trắc nghiệm "A"|"B"|"C"|"D"; trả lời ngắn = số dạng chuỗi, dấu phẩy thập phân; đúng–sai = chuỗi 4 ký tự Đ/S cho a,b,c,d (vd "ĐSSĐ").
Trả lời bằng tiếng Việt.`;

const SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["dap_an_tu_giai", "dap_an_goc_dung", "diem", "van_de", "can_sua", "de_xuat_sua", "loi_giai_tom_tat"],
  properties: {
    dap_an_tu_giai: { type: "string" },
    dap_an_goc_dung: { type: "boolean" },
    diem: { type: "integer" },
    van_de: { type: "array", items: { type: "string" } },
    can_sua: { type: "boolean" },
    de_xuat_sua: { type: "string" },
    loi_giai_tom_tat: { type: "string" },
  },
};

type Cau = { id: number; lop: string; chu_de: string; muc_do: string; dang: string; q: any; hash: string };
type KetQua = { id: number; hash: string; model: string; tang: number; chi_phi_usd: number; ket_qua?: any; loi_he_thong?: string; tang1?: any };

const hashQ = (q: any) => crypto.createHash("sha256").update(JSON.stringify([q.question, q.options, q.statements, q.answer])).digest("hex").slice(0, 16);
const docBank = (): Cau[] => JSON.parse(fs.readFileSync(BANK, "utf8"));
const docKq = (): Map<number, KetQua> => new Map(fs.existsSync(KQ) ? (JSON.parse(fs.readFileSync(KQ, "utf8")) as KetQua[]).map((k) => [k.id, k]) : []);
const ghiKq = (m: Map<number, KetQua>) => fs.writeFileSync(KQ, JSON.stringify([...m.values()].sort((a, b) => a.id - b.id), null, 1));

function dapAnGoc(q: any): string {
  const d = dbAnswer(q);
  return Array.isArray(d) ? d.map((x: boolean) => (x ? "Đ" : "S")).join("") : String(d);
}

// Hình: URL http(s) → khối image; data URI → base64; SVG inline giữ dạng chữ.
function noiDung(c: Cau): Anthropic.ContentBlockParam[] {
  const raw = JSON.stringify([c.q.question, c.q.options, c.q.statements]);
  const blocks: Anthropic.ContentBlockParam[] = [];
  for (const m of raw.matchAll(/src=\\?"(https?:[^"\\]+)\\?"/g)) blocks.push({ type: "image", source: { type: "url", url: m[1] } });
  for (const m of raw.matchAll(/src=\\?"data:(image\/(?:png|jpeg|gif|webp));base64,([^"\\]+)\\?"/g))
    blocks.push({ type: "image", source: { type: "base64", media_type: m[1] as any, data: m[2] } });
  const text = prompt(c.q).replace(/data:image\/[a-z]+;base64,[A-Za-z0-9+/=]+/g, "[ảnh đính kèm]");
  blocks.push({
    type: "text",
    text: `Lớp ${c.lop} · Chủ đề: ${c.chu_de} · Mức độ: ${c.muc_do}\n${text}\n\nĐáp án gốc: ${dapAnGoc(c.q)}\nLời giải gốc: ${plain(c.q.explanation ?? "").slice(0, 3000) || "(trống)"}`,
  });
  return blocks.slice(-12);
}

function params(c: Cau, t: Tang, extra = ""): Anthropic.MessageCreateParamsNonStreaming {
  const content = noiDung(c);
  if (extra) content.push({ type: "text", text: extra });
  return {
    model: MODELS[t].id,
    max_tokens: 16000,
    system: SYSTEM,
    output_config: { effort: MODELS[t].effort, format: { type: "json_schema", schema: SCHEMA } } as any,
    messages: [{ role: "user", content }],
  };
}

const chiPhi = (u: any, t: Tang, batch: boolean) =>
  ((u.input_tokens + (u.cache_read_input_tokens ?? 0) + (u.cache_creation_input_tokens ?? 0)) * MODELS[t].in + u.output_tokens * MODELS[t].out) / 1e6 * (batch ? 0.5 : 1);

function docJson(m: Anthropic.Message): any {
  if (m.stop_reason === "refusal") throw new Error("refusal");
  const t = m.content.filter((b) => b.type === "text").map((b: any) => b.text).join("");
  return JSON.parse(t);
}

const ganCo = (k: KetQua) => !!k.ket_qua && (k.ket_qua.dap_an_goc_dung === false || k.ket_qua.can_sua === true || k.ket_qua.diem < 8);

function canChay(bank: Cau[], kq: Map<number, KetQua>) {
  return bank.filter((c) => {
    const k = kq.get(c.id);
    return !k || k.hash !== c.hash || !!k.loi_he_thong;
  });
}

async function chayBatch(t: Tang, cau: Cau[], extra: (c: Cau) => string = () => "") {
  const anth = new Anthropic({ apiKey: env("ANTHROPIC_API_KEY") });
  const SF = stateFile(t);
  let st: { batch_ids: string[]; ids: number[] };
  if (fs.existsSync(SF)) {
    st = JSON.parse(fs.readFileSync(SF, "utf8"));
    console.log(`Tiếp batch đang chạy (${st.ids.length} câu): ${st.batch_ids.join(", ")}`);
  } else {
    st = { batch_ids: [], ids: cau.map((c) => c.id) };
    for (let i = 0; i < cau.length; i += 5000) {
      const lo = cau.slice(i, i + 5000);
      const b = await anth.messages.batches.create({ requests: lo.map((c) => ({ custom_id: `q${c.id}`, params: params(c, t, extra(c)) })) });
      st.batch_ids.push(b.id);
      fs.writeFileSync(SF, JSON.stringify(st));
      console.log(`Đã nộp ${lo.length} câu · ${b.id}`);
    }
  }
  for (const id of st.batch_ids) {
    for (;;) {
      const b = await anth.messages.batches.retrieve(id);
      console.log(new Date().toLocaleTimeString(), id, b.processing_status, JSON.stringify(b.request_counts));
      if (b.processing_status === "ended") break;
      await new Promise((r) => setTimeout(r, 60000));
    }
  }
  const bank = new Map(docBank().map((c) => [c.id, c]));
  const kq = docKq();
  let tong = 0, ok = 0, loi = 0;
  for (const id of st.batch_ids) {
    for await (const r of await anth.messages.batches.results(id)) {
      const qid = Number(r.custom_id.slice(1)), c = bank.get(qid)!;
      const cu = kq.get(qid);
      const base: KetQua = { id: qid, hash: c.hash, model: MODELS[t].id, tang: t === "haiku" ? 1 : 2, chi_phi_usd: 0 };
      if (t === "opus" && cu?.ket_qua) base.tang1 = { model: cu.model, ket_qua: cu.ket_qua, chi_phi_usd: cu.chi_phi_usd };
      if (r.result.type !== "succeeded") { loi++; kq.set(qid, { ...base, loi_he_thong: r.result.type }); continue; }
      const m = r.result.message; base.chi_phi_usd = chiPhi(m.usage, t, true) + (base.tang1?.chi_phi_usd ?? 0); tong += chiPhi(m.usage, t, true);
      try { base.ket_qua = docJson(m); ok++; } catch (e: any) { base.loi_he_thong = String(e.message).slice(0, 120); loi++; }
      kq.set(qid, base);
    }
  }
  ghiKq(kq);
  fs.renameSync(SF, SF.replace(".json", `-xong-${Date.now()}.json`));
  console.log(`Xong tầng ${t}: ${ok} câu có kết quả, ${loi} lỗi hệ thống · chi phí batch này $${tong.toFixed(2)}`);
  baoCao();
}

function baoCao() {
  const bank = new Map(docBank().map((c) => [c.id, c]));
  const kq = [...docKq().values()];
  const co = kq.filter((k) => k.ket_qua);
  const sai = co.filter((k) => k.ket_qua.dap_an_goc_dung === false);
  const sua = co.filter((k) => k.ket_qua.can_sua);
  const tong = kq.reduce((s, k) => s + (k.chi_phi_usd || 0), 0);
  const xep = [...co].sort((a, b) => Number(a.ket_qua.dap_an_goc_dung) - Number(b.ket_qua.dap_an_goc_dung) || a.ket_qua.diem - b.ket_qua.diem);
  let md = `# Báo cáo kiểm định ngân hàng Vật lí\n\nTạo lúc ${new Date().toLocaleString("vi-VN")}. Kết quả là ĐỀ XUẤT, giáo viên duyệt trước khi sửa.\n\n`;
  md += `- Câu có kết quả: ${co.length} (tầng 1: ${co.filter((k) => k.tang === 1).length}, tầng 2 Opus: ${co.filter((k) => k.tang === 2).length})\n`;
  md += `- Lỗi hệ thống (chạy lại sau): ${kq.filter((k) => k.loi_he_thong).length}\n- Đáp án gốc nghi sai: ${sai.length}\n- Cần sửa: ${sua.length}\n- Chi phí: $${tong.toFixed(2)}\n\n`;
  for (const k of xep.filter((k) => ganCo(k)).slice(0, 2000)) {
    const c = bank.get(k.id), r = k.ket_qua;
    md += `## ${k.id} · điểm ${r.diem} · ${r.dap_an_goc_dung ? "đáp án gốc đúng" : "**đáp án gốc nghi SAI**"} · ${k.model}\n`;
    md += `Lớp ${c?.lop} · ${c?.chu_de} · ${c?.dang}\n\n> ${plain(c?.q.question ?? "").slice(0, 400)}\n\n`;
    md += `- Gốc: ${c ? dapAnGoc(c.q) : "?"} · Tự giải: ${r.dap_an_tu_giai}\n`;
    for (const v of r.van_de ?? []) md += `- ${v}\n`;
    if (r.can_sua) md += `- Đề xuất sửa: ${r.de_xuat_sua}\n`;
    md += "\n";
  }
  fs.writeFileSync(BC, md);
  console.log(`Báo cáo: ${BC} · có kết quả ${co.length} · sai đáp án ${sai.length} · cần sửa ${sua.length} · tổng $${tong.toFixed(2)}`);
}

if (cmd === "xuat") {
  const sb = createClient(env("NEXT_PUBLIC_SUPABASE_URL"), env("SUPABASE_SERVICE_ROLE_KEY"), { auth: { persistSession: false } });
  const all: any[] = [];
  for (let o = 0; ; o += 1000) {
    const { data, error } = await sb.from("question_bank").select("id,grade,topic_name,difficulty,qtype,question")
      .eq("subject_code", "vat-ly").eq("archived", false).order("id").range(o, o + 999);
    if (error) throw new Error(error.message);
    all.push(...data!); if (data!.length < 1000) break;
    await new Promise((r) => setTimeout(r, 300));
  }
  const bank: Cau[] = all.filter((r) => TYPES.includes(r.question?.type)).map((r) => ({
    id: r.id, lop: r.grade ?? "", chu_de: r.topic_name ?? "", muc_do: r.difficulty ?? "", dang: r.question.type, q: r.question, hash: hashQ(r.question),
  }));
  fs.writeFileSync(BANK, JSON.stringify(bank));
  const ids = new Set(bank.map((c) => c.id));
  console.log(`Xuất ${bank.length}/${all.length} câu (${all.length - bank.length} khác dạng bỏ qua) → ${BANK} · id duy nhất: ${ids.size === bank.length}`);
} else if (cmd === "dem") {
  const bank = docBank(), kq = docKq(), can = canChay(bank, kq);
  const anh = can.filter((c) => /<img|<svg/i.test(JSON.stringify([c.q.question, c.q.options, c.q.statements]))).length;
  const theoDang = Object.entries(can.reduce((m: any, c) => ((m[c.dang] = (m[c.dang] ?? 0) + 1), m), {}));
  console.log(`Ngân hàng: ${bank.length} câu · đã có kết quả: ${bank.length - can.length} · cần chạy tầng 1: ${can.length} (có hình: ${anh})`);
  console.log("Theo dạng:", theoDang.map(([k, v]) => `${k} ${v}`).join(" · "));
  console.log(`Ước tính: tầng 1 Haiku batch ~$${(can.length * 0.001).toFixed(0)} · tầng 2 Opus batch ~$0,035/câu gắn cờ (20% → ~$${(can.length * 0.2 * 0.035).toFixed(0)}; 40% → ~$${(can.length * 0.4 * 0.035).toFixed(0)})`);
} else if (cmd === "thu") {
  const anth = new Anthropic({ apiKey: env("ANTHROPIC_API_KEY") });
  const n = Number(arg("n") ?? 3);
  const bank = docBank(), kq = docKq();
  const mau = canChay(bank, kq).slice(0, n);
  for (const c of mau) {
    const m = await anth.messages.create(params(c, "haiku"));
    const r = docJson(m), cp = chiPhi(m.usage, "haiku", false);
    kq.set(c.id, { id: c.id, hash: c.hash, model: MODELS.haiku.id, tang: 1, chi_phi_usd: cp, ket_qua: r });
    console.log(c.id, `gốc ${dapAnGoc(c.q)} · tự giải ${r.dap_an_tu_giai} · điểm ${r.diem} · cần sửa ${r.can_sua} · in ${m.usage.input_tokens} out ${m.usage.output_tokens} · $${cp.toFixed(4)}`);
  }
  ghiKq(kq);
} else if (cmd === "tang1") {
  let can = canChay(docBank(), docKq());
  const gh = arg("gioi-han"); if (gh) can = can.slice(0, Number(gh));
  if (!can.length && !fs.existsSync(stateFile("haiku"))) { console.log("Không còn câu nào cần chạy tầng 1."); process.exit(0); }
  await chayBatch("haiku", can);
} else if (cmd === "tang2") {
  const bank = new Map(docBank().map((c) => [c.id, c]));
  // --muc=A: chỉ câu nghi sai đáp án hoặc điểm ≤ 6 · --muc=B: thêm điểm 7 · mặc định: mọi câu gắn cờ
  const muc = arg("muc");
  const loc = (k: KetQua) =>
    muc === "A" ? k.ket_qua!.dap_an_goc_dung === false || k.ket_qua!.diem <= 6
    : muc === "B" ? k.ket_qua!.dap_an_goc_dung === false || k.ket_qua!.diem <= 7
    : ganCo(k);
  const kqAll = docKq();
  const co = [...kqAll.values()].filter((k) => k.tang === 1 && !!k.ket_qua && loc(k) && bank.get(k.id)?.hash === k.hash);
  if (!co.length && !fs.existsSync(stateFile("opus"))) { console.log("Không có câu gắn cờ cần xem lại."); process.exit(0); }
  console.log(`Tầng 2${muc ? ` mức ${muc}` : ""}: ${co.length} câu`);
  const t1 = new Map(co.map((k) => [k.id, k.ket_qua]));
  const extra = (c: Cau) => `\nMột người chấm trước đã nhận xét (có thể sai, hãy tự kiểm chứng độc lập): ${JSON.stringify(t1.get(c.id))}`;
  if (process.argv.includes("--chi-dem")) process.exit(0);
  const thuN = arg("thu");
  if (thuN) {
    const anth = new Anthropic({ apiKey: env("ANTHROPIC_API_KEY") });
    for (const k of co.slice(0, Number(thuN))) {
      const c = bank.get(k.id)!;
      const m = await anth.messages.create(params(c, "opus", extra(c)));
      const r = docJson(m), cp = chiPhi(m.usage, "opus", false);
      kqAll.set(c.id, { id: c.id, hash: c.hash, model: MODELS.opus.id, tang: 2, chi_phi_usd: cp + k.chi_phi_usd, ket_qua: r, tang1: { model: k.model, ket_qua: k.ket_qua, chi_phi_usd: k.chi_phi_usd } });
      console.log(c.id, `gốc ${dapAnGoc(c.q)} · Haiku ${k.ket_qua!.dap_an_tu_giai}/${k.ket_qua!.diem} · Opus ${r.dap_an_tu_giai}/${r.diem} gốc đúng ${r.dap_an_goc_dung} · in ${m.usage.input_tokens} out ${m.usage.output_tokens} · $${cp.toFixed(4)} (batch ~$${(cp / 2).toFixed(4)})`);
    }
    ghiKq(kqAll);
    process.exit(0);
  }
  await chayBatch("opus", co.map((k) => bank.get(k.id)!), extra);
} else if (cmd === "bao-cao") {
  baoCao();
} else {
  console.log("Lệnh: xuat | dem | thu [--n=3] | tang1 [--gioi-han=N] | tang2 [--muc=A|B] [--chi-dem] [--thu=N] | bao-cao");
}
