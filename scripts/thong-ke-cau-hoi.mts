// CHỈ ĐỌC DB. Thống kê câu hỏi từ bài làm thật của học sinh (phân tích câu hỏi cổ điển):
//   p  = độ khó thực (tỉ lệ điểm đạt được, chấm lại theo ĐÁP ÁN HIỆN TẠI của đề)
//   D  = độ phân biệt = p(nhóm 27% điểm cao) − p(nhóm 27% điểm thấp) trong cùng đề
//   phân bố phương án (trắc nghiệm), tỉ lệ chọn Đúng/Sai từng ý, đáp án sai hay gặp (trả lời ngắn)
// Ngưỡng D âm = −0,2: lớp ~50 HS thì nhóm 27% chỉ ~13 em, D dao động ±0,15 (11/12/2026: 16/18 câu D −0,08…−0,15 Opus giải mù khớp khoá).
// Mỗi học sinh chỉ lấy LƯỢT ĐẦU của mỗi đề (lượt sau đã thấy đáp án). Bỏ tài khoản thử, giáo viên.
// Gộp theo câu ngân hàng (khớp nội dung như so-dap-an-exams-ngan-hang.mts): một câu nằm ở nhiều đề thì cộng dồn.
//   npx tsx scripts/thong-ke-cau-hoi.mts [--gioi-han-de=N]
//   → scripts/data/thong-ke-cau-hoi/ket-qua.json + bao-cao.html
// Không ghi DB. Đổi mức độ trong ngân hàng là bước riêng, sau khi thầy xem báo cáo.
import { createClient } from "@supabase/supabase-js";
import fs from "node:fs";

const L = fs.readFileSync(".env.local", "utf8").split("\n");
const env = (k: string) => L.find((l) => l.startsWith(k + "="))!.slice(k.length + 1).trim();
const sb = createClient(env("NEXT_PUBLIC_SUPABASE_URL"), env("SUPABASE_SERVICE_ROLE_KEY"), {
  auth: { persistSession: false },
});
const arg = (k: string) => process.argv.find((a) => a.startsWith(`--${k}=`))?.split("=")[1];
const GIOI_HAN_DE = Number(arg("gioi-han-de") ?? 0);
const OUT = "scripts/data/thong-ke-cau-hoi";
fs.mkdirSync(OUT, { recursive: true });
const r2 = (x: number) => Math.round(x * 100) / 100;
const nghi = () => new Promise((r) => setTimeout(r, 150)); // nhẹ tay với DB giờ học

// Bộ nhớ đệm: đọc ngân hàng + bài nộp mất ~25 phút → lưu lại, lần chạy sau dùng luôn (--lam-moi để đọc lại).
const LAM_MOI = process.argv.includes("--lam-moi");
async function docHet<T>(bang: string, cot: string, loc?: (q: any) => any, buoc = 1000, thuTu = "id"): Promise<T[]> {
  const dem = `${OUT}/dem-${bang}.json`;
  if (!LAM_MOI && fs.existsSync(dem)) {
    const d = JSON.parse(fs.readFileSync(dem, "utf8")) as T[];
    console.log(`${bang}: ${d.length} (bộ nhớ đệm ${fs.statSync(dem).mtime.toLocaleString("vi-VN")})`);
    return d;
  }
  const out: T[] = [];
  for (let o = 0; ; o += buoc) {
    let q = sb.from(bang).select(cot);
    for (const c of thuTu.split(",")) q = q.order(c);
    q = q.range(o, o + buoc - 1);
    if (loc) q = loc(q);
    const { data, error } = await q;
    if (error) throw new Error(`${bang}: ${error.message}`);
    out.push(...(data as T[]));
    process.stdout.write(`\r${bang}: ${out.length}   `);
    if (data!.length < buoc) break;
    await nghi();
  }
  process.stdout.write("\n");
  fs.writeFileSync(dem, JSON.stringify(out));
  return out;
}

// ---------- 1. học sinh thật ----------
const hs = await docHet<{ id: string; role: string; is_test: boolean | null }>("profiles", "id,role,is_test");
const laHS = new Set(hs.filter((p) => p.role === "student" && !p.is_test).map((p) => p.id));
console.log(`học sinh thật: ${laHS.size}/${hs.length}`);

// ---------- 2. bài nộp: lượt đầu mỗi HS mỗi đề ----------
type KQ = { id: number; student_id: string; exam_id: number; created_at: string; detail: any };
const ketQua = await docHet<KQ>("exam_results", "id,student_id,exam_id,created_at,detail", undefined, 500);
const luotDau = new Map<string, KQ>();
for (const r of ketQua) {
  if (!laHS.has(r.student_id) || !Array.isArray(r.detail?.responses)) continue;
  const k = `${r.student_id}|${r.exam_id}`;
  const cu = luotDau.get(k);
  if (!cu || r.created_at < cu.created_at) luotDau.set(k, r);
}
const theoDe = new Map<number, KQ[]>();
for (const r of luotDau.values()) (theoDe.get(r.exam_id) ?? theoDe.set(r.exam_id, []).get(r.exam_id)!).push(r);
let deIds = [...theoDe.keys()].sort((a, b) => theoDe.get(b)!.length - theoDe.get(a)!.length);
if (GIOI_HAN_DE) deIds = deIds.slice(0, GIOI_HAN_DE);
console.log(`bài nộp ${ketQua.length} · lượt đầu của HS thật ${luotDau.size} · ${theoDe.size} đề (xét ${deIds.length})`);

// ---------- 3. đề ----------
type De = { id: number; title: string; published: boolean; questions: any[] };
const de = new Map<number, De>();
for (let i = 0; i < deIds.length; i += 50) {
  const { data, error } = await sb.from("exams").select("id,title,published,questions").in("id", deIds.slice(i, i + 50));
  if (error) throw new Error(error.message);
  for (const e of data as De[]) de.set(e.id, e);
  await nghi();
}

// ---------- 4. ngân hàng (khớp nội dung) ----------
const khoa = (q: any) => JSON.stringify([q.type, q.question, q.options ?? null, (q.statements ?? []).map((s: any) => s.text)]);
type NH = { id: number; archived: boolean; difficulty: string | null; difficulty_source: string | null; topic_name: string | null; grade: string | null; question: any };
const nh = await docHet<NH>("question_bank", "id,archived,difficulty,difficulty_source,topic_name,grade,question");
const nhTheoKhoa = new Map<string, NH>();
for (const r of nh) {
  const k = khoa(r.question);
  const cu = nhTheoKhoa.get(k);
  if (!cu || (cu.archived && !r.archived)) nhTheoKhoa.set(k, r); // ưu tiên dòng còn dùng
}

// ---------- 4b. kết quả chấm lúc HS nộp ----------
// Câu bị sửa SAU khi HS làm (đổi thứ tự/nội dung phương án, đổi khoá) thì responses cũ không còn khớp câu hiện tại:
// so chấm lại với is_correct lúc nộp; khớp < 90% thì bỏ lần xuất hiện đó khỏi thống kê.
const daCham = await docHet<{ exam_result_id: number; question_index: number; is_correct: boolean | null }>(
  "exam_question_results", "exam_result_id,question_index,is_correct", undefined, 1000, "exam_result_id,question_index");
const chamLuc = new Map<string, boolean | null>(daCham.map((r) => [`${r.exam_result_id}|${r.question_index}`, r.is_correct]));
const daSuaSau: { de: number; stt: number; khop: number; n: number }[] = [];

// ---------- 5. chấm lại theo đáp án hiện tại ----------
const chuanSo = (v: string) => v.trim().replace(/\./g, ",").replace(/\s+/g, "");
function diem(q: any, r: any): number | null {
  switch (q.type) {
    case "multiple_choice":
      return r === q.answer ? 1 : 0;
    case "true_false": {
      const p = Array.isArray(r) ? r : [];
      return q.statements.filter((s: any, i: number) => p[i] === s.answer).length / 4;
    }
    case "short_answer":
      return typeof r === "string" && r.trim() && chuanSo(r) === chuanSo(String(q.answer)) ? 1 : 0;
    default:
      return null; // tự luận, dịch: bỏ
  }
}

type Gop = {
  khoa: string; q: any; nh: NH | null; occ: { de: number; stt: number; title: string; n: number }[];
  n: number; tong: number; nCao: number; tongCao: number; nThap: number; tongThap: number;
  chon: number[]; chonCao: number[]; chonThap: number[]; // trắc nghiệm: 0..3, 4 = bỏ trống
  y: { n: number; dung: number; caoN: number; caoDung: number; thapN: number; thapDung: number; chonDung: number }[]; // đúng/sai
  traLoi: Map<string, number>; // trả lời ngắn
};
const gop = new Map<string, Gop>();
let boLech = 0;
for (const id of deIds) {
  const e = de.get(id);
  if (!e || !Array.isArray(e.questions)) continue;
  const bai = theoDe.get(id)!.filter((r) => r.detail.responses.length === e.questions.length);
  boLech += theoDe.get(id)!.length - bai.length;
  if (!bai.length) continue;
  // điểm tổng (theo tỉ lệ) để chia nhóm cao/thấp
  const tong = bai.map((r) => {
    let d = 0, m = 0;
    e.questions.forEach((q, i) => { const s = diem(q, r.detail.responses[i]); if (s != null) { d += s; m += 1; } });
    return m ? d / m : 0;
  });
  const thuTu = bai.map((_, i) => i).sort((a, b) => tong[b] - tong[a]);
  const k27 = bai.length >= 20 ? Math.round(bai.length * 0.27) : 0;
  const nhom = new Map<number, "cao" | "thap">();
  thuTu.slice(0, k27).forEach((i) => nhom.set(i, "cao"));
  thuTu.slice(bai.length - k27).forEach((i) => nhom.set(i, "thap"));

  e.questions.forEach((q, stt) => {
    if (!["multiple_choice", "true_false", "short_answer"].includes(q.type)) return;
    let soSanh = 0, khop = 0;
    for (const r of bai) {
      const c = chamLuc.get(`${r.id}|${stt}`);
      if (c == null) continue;
      soSanh++;
      if ((diem(q, r.detail.responses[stt]) === 1) === c) khop++;
    }
    if (soSanh >= 10 && khop / soSanh < 0.9) { daSuaSau.push({ de: id, stt: stt + 1, khop: r2(khop / soSanh), n: soSanh }); return; }
    const k = khoa(q);
    let g = gop.get(k);
    if (!g) {
      g = { khoa: k, q, nh: nhTheoKhoa.get(k) ?? null, occ: [], n: 0, tong: 0, nCao: 0, tongCao: 0, nThap: 0, tongThap: 0,
        chon: [0, 0, 0, 0, 0], chonCao: [0, 0, 0, 0, 0], chonThap: [0, 0, 0, 0, 0],
        y: [0, 1, 2, 3].map(() => ({ n: 0, dung: 0, caoN: 0, caoDung: 0, thapN: 0, thapDung: 0, chonDung: 0 })), traLoi: new Map() };
      gop.set(k, g);
    }
    g.occ.push({ de: id, stt: stt + 1, title: e.title, n: bai.length });
    bai.forEach((r, i) => {
      const resp = r.detail.responses[stt];
      const s = diem(q, resp)!;
      const nm = nhom.get(i);
      g!.n++; g!.tong += s;
      if (nm === "cao") { g!.nCao++; g!.tongCao += s; }
      if (nm === "thap") { g!.nThap++; g!.tongThap += s; }
      if (q.type === "multiple_choice") {
        const c = typeof resp === "number" && resp >= 0 && resp <= 3 ? resp : 4;
        g!.chon[c]++; if (nm === "cao") g!.chonCao[c]++; if (nm === "thap") g!.chonThap[c]++;
      } else if (q.type === "true_false") {
        const p = Array.isArray(resp) ? resp : [];
        q.statements.forEach((st: any, j: number) => {
          if (j > 3) return;
          const y = g!.y[j], ok = p[j] === st.answer ? 1 : 0;
          y.n++; y.dung += ok; if (p[j] === true) y.chonDung++;
          if (nm === "cao") { y.caoN++; y.caoDung += ok; }
          if (nm === "thap") { y.thapN++; y.thapDung += ok; }
        });
      } else {
        const t = typeof resp === "string" ? resp.trim() : "";
        g!.traLoi.set(t || "(trống)", (g!.traLoi.get(t || "(trống)") ?? 0) + 1);
      }
    });
  });
}
console.log(`câu có dữ liệu: ${gop.size} · bỏ ${boLech} bài nộp vì đề đã thêm/bớt câu sau khi nộp`);

// ---------- 6. chỉ số + cờ ----------
const MUC = { de: "Dễ", "trung-binh": "Trung bình", kho: "Khó", "": "Chưa phân loại" } as Record<string, string>;
const mucTheoP = (p: number) => (p >= 0.75 ? "de" : p >= 0.4 ? "trung-binh" : "kho");
const CHU = ["A", "B", "C", "D", "Trống"];

const dong = [...gop.values()].map((g) => {
  const p = g.n ? g.tong / g.n : 0;
  const D = g.nCao >= 5 && g.nThap >= 5 ? g.tongCao / g.nCao - g.tongThap / g.nThap : null;
  const co: string[] = [];
  const lyDo: string[] = [];
  const q = g.q;
  if (q.type === "multiple_choice" && g.n >= 20) {
    const key = q.answer as number;
    const nhieuCao = [0, 1, 2, 3].filter((i) => i !== key && g.chonCao[i] > g.chonCao[key] && g.chonCao[i] >= 3);
    if (D != null && D <= -0.2 && p < 0.9) { co.push("nghi_sai_dap_an"); lyDo.push(`D = ${r2(D)} < 0: nhóm điểm cao làm câu này kém nhóm điểm thấp`); }
    if (nhieuCao.length) { if (!co.includes("nghi_sai_dap_an")) co.push("nghi_sai_dap_an"); lyDo.push(`nhóm điểm cao chọn ${nhieuCao.map((i) => CHU[i]).join(", ")} nhiều hơn đáp án ${CHU[key]}`); }
    if (p < 0.2) { if (!co.includes("nghi_sai_dap_an")) co.push("nghi_sai_dap_an"); lyDo.push(`p = ${r2(p)} thấp hơn mức đoán mò 0,25`); }
    // HS khá vẫn làm đúng (D ≥ 0,2) → khoá đúng, đa số vướng một hiểu lầm: chuyển sang nhóm "hiểu lầm phổ biến".
    // (Đối chiếu tay 11/12/2026: #1551344 sai số dụng cụ hiện số, #1551447 gia tốc hướng tâm — khoá đúng.)
    if (co.includes("nghi_sai_dap_an") && D != null && D >= 0.2) {
      co.splice(co.indexOf("nghi_sai_dap_an"), 1, "hieu_lam_pho_bien");
      const top = [0, 1, 2, 3].filter((i) => i !== key).sort((a, b) => g.chon[b] - g.chon[a])[0];
      lyDo.push(`HS khá vẫn chọn đúng (D = ${r2(D)}) → khoá có lẽ đúng; ${Math.round((100 * g.chon[top]) / g.n)}% chọn ${CHU[top]} — nên thêm "Vì sao ${CHU[top]} sai"`);
    }
    if (g.n >= 30 && p < 0.85) { // câu dễ (p ≥ 0,85) thì nhiễu ít người chọn là bình thường
      const vo = [0, 1, 2, 3].filter((i) => i !== key && g.chon[i] / g.n < 0.03);
      if (vo.length) { co.push("nhieu_vo_dung"); lyDo.push(`phương án ${vo.map((i) => CHU[i]).join(", ")} gần như không ai chọn (<3%)`); }
    }
  }
  if (q.type === "true_false") {
    g.y.forEach((y, j) => {
      if (y.n < 20) return;
      const py = y.dung / y.n;
      const Dy = y.caoN >= 5 && y.thapN >= 5 ? y.caoDung / y.caoN - y.thapDung / y.thapN : null;
      if (py < 0.35 && Dy != null && Dy <= 0) {
        if (!co.includes("nghi_sai_dap_an")) co.push("nghi_sai_dap_an");
        lyDo.push(`ý ${"abcd"[j]}): chỉ ${Math.round(py * 100)}% đúng, nhóm điểm cao không hơn nhóm thấp (D = ${r2(Dy)})`);
      }
    });
  }
  if (q.type === "short_answer" && g.n >= 20 && p < 0.15) {
    const top = [...g.traLoi.entries()].filter(([t]) => t !== "(trống)").sort((a, b) => b[1] - a[1])[0];
    if (top && top[1] >= Math.max(5, g.n * 0.2)) {
      co.push("nghi_sai_dap_an");
      lyDo.push(`đáp án "${q.answer}" chỉ ${Math.round(p * 100)}% đúng; ${top[1]} HS cùng ghi "${top[0]}"`);
    }
  }
  if (g.n >= 30 && D != null && D >= 0 && D < 0.1 && p > 0.2 && p < 0.9 && !co.includes("nghi_sai_dap_an")) {
    co.push("phan_biet_kem");
    lyDo.push(`D = ${r2(D)}: học sinh giỏi và yếu làm như nhau`);
  }
  const muc = g.nh?.difficulty ?? "";
  const goiY = mucTheoP(p);
  if (g.n >= 30 && muc !== goiY) {
    co.push(muc ? "lech_muc_do" : "chua_co_muc_do");
    lyDo.push(`${MUC[muc]} → ${MUC[goiY]} (p = ${r2(p)})`);
  }
  return {
    bank_id: g.nh?.id ?? null, archived: g.nh?.archived ?? null, grade: g.nh?.grade ?? null, chu_de: g.nh?.topic_name ?? null,
    loai: q.type, n: g.n, p: r2(p), D: D == null ? null : r2(D),
    muc_do: muc, muc_do_nguon: g.nh?.difficulty_source ?? null, muc_do_goi_y: g.n >= 30 ? goiY : null,
    chon: q.type === "multiple_choice" ? g.chon : undefined,
    chon_cao: q.type === "multiple_choice" ? g.chonCao : undefined,
    chon_thap: q.type === "multiple_choice" ? g.chonThap : undefined,
    y: q.type === "true_false" ? g.y.map((y) => ({ n: y.n, p: y.n ? r2(y.dung / y.n) : null, D: y.caoN >= 5 && y.thapN >= 5 ? r2(y.caoDung / y.caoN - y.thapDung / y.thapN) : null, chon_dung: y.chonDung })) : undefined,
    tra_loi: q.type === "short_answer" ? [...g.traLoi.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5) : undefined,
    occ: g.occ, co, ly_do: lyDo, q,
  };
});

// Câu nghi sai: lúc HS nộp, hệ thống chấm đúng bao nhiêu (exam_question_results.is_correct) + ghi chú ngân hàng.
// p lúc chấm cao mà p theo khoá hiện tại thấp = khoá bị ĐỔI sau khi HS làm (vd. đợt AI đổi đáp án 10/2026) → xem lại đợt đổi đó.
for (const d of dong as any[]) {
  if (!d.co.includes("nghi_sai_dap_an")) continue;
  let dung = 0, tong = 0;
  for (const o of d.occ) {
    const { data } = await sb.from("exam_question_results").select("is_correct").eq("exam_id", o.de).eq("question_index", o.stt - 1);
    for (const r of data ?? []) { tong++; if (r.is_correct) dung++; }
  }
  d.p_luc_cham = tong ? r2(dung / tong) : null;
  d.khoa_da_doi = d.p_luc_cham != null && Math.abs(d.p_luc_cham - d.p) >= 0.3;
  if (d.bank_id) {
    const { data } = await sb.from("question_bank").select("note,updated_at").eq("id", d.bank_id).single();
    d.ghi_chu = data?.note ?? null;
    d.sua_luc = data?.updated_at ?? null;
  }
  await nghi();
}
const dem = (c: string) => dong.filter((d) => d.co.includes(c)).length;
const tom = {
  sinh_luc: new Date().toISOString(),
  hoc_sinh: laHS.size, luot_dau: luotDau.size, de: deIds.length, cau: dong.length,
  cau_n20: dong.filter((d) => d.n >= 20).length, cau_n30: dong.filter((d) => d.n >= 30).length,
  khong_khop_ngan_hang: dong.filter((d) => d.bank_id == null).length,
  nghi_sai_dap_an: dem("nghi_sai_dap_an"), lech_muc_do: dem("lech_muc_do"), chua_co_muc_do: dem("chua_co_muc_do"),
  lech_muc_do_gv: dong.filter((d) => d.co.includes("lech_muc_do") && d.muc_do_nguon === "gv").length,
  hieu_lam_pho_bien: dem("hieu_lam_pho_bien"), phan_biet_kem: dem("phan_biet_kem"), nhieu_vo_dung: dem("nhieu_vo_dung"),
  khoa_da_doi: (dong as any[]).filter((d) => d.khoa_da_doi).length,
  lan_xuat_hien_da_sua_sau: daSuaSau.length,
};
console.log(tom);
fs.writeFileSync(`${OUT}/ket-qua.json`, JSON.stringify({ tom, dong, daSuaSau }, null, 1));

// ---------- 7. báo cáo HTML ----------
const esc = (s: unknown) => String(s ?? "").replace(/&(?!#?\w+;)/g, "&amp;");
const thanh = (x: number, n: number, dung: boolean) =>
  `<span class="bar"><i style="width:${n ? Math.round((100 * x) / n) : 0}%;background:${dung ? "#2e7d32" : "#9e9e9e"}"></i></span>`;
function the(d: (typeof dong)[number]) {
  const q = d.q;
  let than = `<div class="de">${esc(q.question)}</div>`;
  if (q.type === "multiple_choice") {
    than += `<table class="pa"><tr><th></th><th>Phương án</th><th>Tất cả</th><th>Nhóm cao</th><th>Nhóm thấp</th></tr>`;
    [0, 1, 2, 3, 4].forEach((i) => {
      const dung = i === q.answer;
      than += `<tr class="${dung ? "dung" : ""}"><td>${CHU[i]}${dung ? " ✓" : ""}</td><td>${i < 4 ? esc(q.options?.[i]) : ""}</td>
        <td>${thanh(d.chon![i], d.n, dung)} ${d.chon![i]}</td><td>${d.chon_cao![i]}</td><td>${d.chon_thap![i]}</td></tr>`;
    });
    than += `</table>`;
  } else if (q.type === "true_false") {
    than += `<table class="pa"><tr><th></th><th>Ý</th><th>Khoá</th><th>% đúng</th><th>D</th></tr>`;
    q.statements.forEach((s: any, j: number) => {
      const y = d.y![j];
      than += `<tr><td>${"abcd"[j]})</td><td>${esc(s.text)}</td><td>${s.answer ? "Đúng" : "Sai"}</td><td>${y?.p == null ? "" : Math.round(y.p * 100) + "%"}</td><td>${y?.D ?? ""}</td></tr>`;
    });
    than += `</table>`;
  } else {
    than += `<p>Đáp án: <b>${esc(q.answer)}</b> · HS ghi: ${d.tra_loi!.map(([t, c]) => `<code>${esc(t)}</code> ×${c}`).join(", ")}</p>`;
  }
  const x = d as any;
  if (x.p_luc_cham != null)
    than += `<p class="ly">Lúc học sinh nộp, hệ thống chấm đúng ${Math.round(x.p_luc_cham * 100)}%; theo khoá hiện tại ${Math.round(d.p * 100)}%${x.khoa_da_doi ? " → <b>khoá đã bị đổi sau khi học sinh làm</b>" : ""}.${x.ghi_chu ? ` Ghi chú ngân hàng: ${esc(x.ghi_chu)}` : ""}</p>`;
  const nguon = d.occ.map((o) => `đề ${o.de} câu ${o.stt}`).join(" · ");
  return `<details><summary><b>${d.bank_id ? "#" + d.bank_id : "(không thấy trong ngân hàng)"}</b> · ${esc(d.grade ?? "")} · n = ${d.n} · p = ${d.p} · D = ${d.D ?? "–"} · ${MUC[d.muc_do]}${d.muc_do_nguon === "gv" ? " (GV gắn)" : ""}<br><span class="ly">${d.ly_do.map(esc).join("; ")}</span></summary>
    ${than}<p class="nguon">${esc(d.chu_de ?? "")} · ${nguon}</p></details>`;
}
const muc = (tieuDe: string, giai: string, ds: typeof dong) =>
  `<h2>${tieuDe} — ${ds.length} câu</h2><p class="giai">${giai}</p>${ds.slice(0, 300).map(the).join("\n")}${ds.length > 300 ? `<p>… còn ${ds.length - 300} câu trong ket-qua.json</p>` : ""}`;
const nghiSai = dong.filter((d) => d.co.includes("nghi_sai_dap_an")).sort((a, b) => b.n - a.n);
const lechMuc = dong.filter((d) => d.co.includes("lech_muc_do")).sort((a, b) => b.n - a.n);
const hieuLam = dong.filter((d) => d.co.includes("hieu_lam_pho_bien")).sort((a, b) => a.p - b.p);
const pbKem = dong.filter((d) => d.co.includes("phan_biet_kem")).sort((a, b) => b.n - a.n);
const voDung = dong.filter((d) => d.co.includes("nhieu_vo_dung")).sort((a, b) => b.n - a.n);
// bảng chéo mức độ gắn × mức độ thực
const cheo: Record<string, Record<string, number>> = {};
for (const d of dong) if (d.n >= 30) { const a = MUC[d.muc_do], b = MUC[d.muc_do_goi_y!]; (cheo[a] ??= {})[b] = (cheo[a][b] ?? 0) + 1; }
const cot = ["Dễ", "Trung bình", "Khó"];
const bangCheo = `<table class="cheo"><tr><th>Đang gắn ↓ / Thực tế →</th>${cot.map((c) => `<th>${c}</th>`).join("")}</tr>${Object.keys(cheo).map((a) => `<tr><td>${a}</td>${cot.map((c) => `<td>${cheo[a][c] ?? 0}</td>`).join("")}</tr>`).join("")}</table>`;

const html = `<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><title>Thống kê câu hỏi từ bài làm thật</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css">
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js" onload="renderMathInElement(document.body,{delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}],throwOnError:false})"></script>
<style>body{font:15px/1.5 system-ui,sans-serif;max-width:980px;margin:24px auto;padding:0 16px;color:#222}
details{border:1px solid #ddd;border-radius:6px;margin:6px 0;padding:6px 10px}summary{cursor:pointer}
.ly{color:#b3261e;font-size:13px}.de{margin:8px 0}.pa{border-collapse:collapse;width:100%;font-size:14px}
.pa td,.pa th{border-bottom:1px solid #eee;padding:3px 6px;text-align:left;vertical-align:top}.dung{background:#e8f5e9}
.bar{display:inline-block;width:80px;height:8px;background:#eee;vertical-align:middle}.bar i{display:block;height:100%}
.nguon{color:#666;font-size:12px}.giai{color:#555}.cheo td,.cheo th{border:1px solid #ccc;padding:4px 10px}img{max-width:100%}</style></head><body>
<h1>Thống kê câu hỏi từ bài làm thật</h1>
<p>Sinh ${new Date().toLocaleString("vi-VN")} · ${tom.hoc_sinh} học sinh thật · ${tom.luot_dau} lượt làm đầu tiên · ${tom.de} đề · ${tom.cau} câu có dữ liệu
(${tom.cau_n20} câu ≥20 lượt, ${tom.cau_n30} câu ≥30 lượt). Chấm lại theo đáp án hiện tại; mỗi HS chỉ tính lượt đầu. Bỏ ${tom.lan_xuat_hien_da_sua_sau} lần xuất hiện câu đã bị sửa sau khi học sinh làm (chấm lại khớp &lt; 90% với lúc nộp — phương án đổi thứ tự hoặc đổi khoá), vì bài làm cũ không còn khớp câu hiện tại.</p>
<p><b>p</b> = tỉ lệ làm đúng. <b>D</b> = p nhóm 27% điểm cao − p nhóm 27% điểm thấp trong cùng đề (≥0,3 tốt; 0,1–0,3 tạm; &lt;0,1 kém; âm = bất thường).
Mức độ thực: p ≥ 0,75 Dễ · 0,4–0,75 Trung bình · &lt; 0,4 Khó.</p>
<h2>Mức độ đang gắn so với thực tế (câu ≥30 lượt)</h2>${bangCheo}
${muc("1. Nghi sai đáp án hoặc đề có vấn đề", "Ưu tiên xem trước. Học sinh khá chọn phương án khác đáp án hoặc làm kém học sinh yếu, hoặc tỉ lệ đúng thấp hơn đoán mò. Thường do khoá sai, đề thiếu dữ kiện/hình, hoặc đáp án trả lời ngắn viết khác dạng HS hay ghi.", nghiSai)}
${muc("1b. Hiểu lầm phổ biến (khoá có lẽ đúng)", "Đa số chọn cùng một phương án sai nhưng học sinh khá vẫn làm đúng: đây là hiểu lầm cần dạy lại — thêm ghi chú “Vì sao phương án này sai”, nhắc trong bài lý thuyết.", hieuLam)}
${muc("2. Lệch mức độ", `Mức độ gắn khác mức đo được (≥30 lượt). ${tom.lech_muc_do_gv} câu do giáo viên gắn tay — không đổi tự động.`, lechMuc)}
${muc("3. Phân biệt kém", "Học sinh giỏi và yếu làm như nhau — câu ít giá trị để đánh giá; nên sửa nhiễu hoặc bỏ khỏi đề đánh giá.", pbKem)}
${muc("4. Phương án nhiễu không ai chọn", "Phương án dưới 3% lượt chọn — nhiễu quá lộ, câu thực chất còn 2–3 lựa chọn. Thay bằng hiểu lầm hay gặp.", voDung)}
</body></html>`;
fs.writeFileSync(`${OUT}/bao-cao.html`, html);
console.log(`→ ${OUT}/ket-qua.json, ${OUT}/bao-cao.html`);
