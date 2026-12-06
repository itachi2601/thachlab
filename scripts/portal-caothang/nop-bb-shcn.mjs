#!/usr/bin/env node
// Nộp biên bản sinh hoạt chủ nhiệm (SHCN) hằng tuần lên portal Cao Thắng (CTTC ERP) bằng Playwright.
//
// Vì sao cần script: trình duyệt trong app Claude không cho gắn file vào ô <input type=file>
// (fetch/iframe/popup tới localhost đều bị chặn, 6/12/2026). Playwright mở Chrome thật với HỒ SƠ RIÊNG
// lưu bền (ngoài repo) nên `setInputFiles` gắn được file PDF.
//
// Đăng nhập: script KHÔNG BAO GIỜ nhập hay lưu mật khẩu. Lần đầu (hoặc khi phiên PHPSESSID hết hạn,
// nhận biết bằng việc bị chuyển về gv-dang-nhap.html) script mở trang đăng nhập và CHỜ giáo viên tự
// đăng nhập trong cửa sổ Chrome; cookie nằm trong hồ sơ ~/.config/thachlab/portal-chrome để lần sau dùng lại.
//
// Cách chạy (trên Mac, trong tab terminal):
//   node scripts/portal-caothang/nop-bb-shcn.mjs --tuan 16 --dry-run   # chỉ điền form, không bấm Lưu
//   node scripts/portal-caothang/nop-bb-shcn.mjs --tuan 16             # hỏi y/N rồi mới bấm Lưu
//   node scripts/portal-caothang/nop-bb-shcn.mjs --xem-ds              # in danh sách biên bản đã nộp
// Tham số ghi đè: --lop "CĐ CK 26C" --si-so 82 --co-mat 76 --file <pdf> --de-nghi "<ghi chú>"
//   --gdnn 0|1 --chu-de "<chủ đề>" --yes (bỏ hỏi) --giu-mo (dry-run: giữ cửa sổ tới khi Enter)
//   --bo-kiem-trung (chỉ dùng kèm --dry-run, để thử điền form cho tuần đã nộp)
//   --kiem-file (tuần đã nộp: tải file trên portal về so SHA-256 với file gốc, không điền form)
// Mã thoát: 0 xong · 1 lỗi · 2 đã có biên bản tuần này (chặn trùng) · 3 giáo viên không đồng ý.
//
// Cần: devDependency `playwright-core` (dùng Chrome đã cài trên máy, không tải trình duyệt riêng).

import { chromium } from "playwright-core";
import { createHash } from "node:crypto";
import { chmodSync, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { basename, join } from "node:path";
import readline from "node:readline/promises";

const PORTAL = "https://portal.caothang.edu.vn/giang_vien/";
const URL_DS = PORTAL + "ds_bb_shcn.php";
const URL_FORM = PORTAL + "th_bb_shcn.php";
const HO_SO = join(homedir(), ".config/thachlab/portal-chrome");
// PHPSESSID là cookie phiên (không có hạn) nên Chrome bỏ đi khi đóng, dù hồ sơ lưu bền → script tự cất
// cookie của portal vào file riêng trong hồ sơ (quyền 600) và nạp lại lần sau. Không chứa mật khẩu.
const FILE_PHIEN = join(HO_SO, "phien-portal.json");
const THU_MUC = join(homedir(), "Documents/CTTC/10-Công tác chủ nhiệm");
const MA_LOP = { "CĐ CK 26C": "30012613", "CĐ CK 23C": "30012313" };

// ---------- tham số ----------
const argv = process.argv.slice(2);
const co = (k) => argv.includes(k);
const lay = (k) => {
  const i = argv.indexOf(k);
  return i >= 0 && i + 1 < argv.length ? argv[i + 1] : undefined;
};
const dryRun = co("--dry-run");
const xemDs = co("--xem-ds");
const boHoi = co("--yes");
const giuMo = co("--giu-mo");
const boKiemTrung = co("--bo-kiem-trung");
const kiemFile = co("--kiem-file"); // chỉ so file PDF đã nộp tuần này với file gốc, không điền form
if (boKiemTrung && !dryRun) thoat(1, "--bo-kiem-trung chỉ dùng kèm --dry-run.");

function thoat(ma, thongBao) {
  if (thongBao) (ma === 0 ? console.log : console.error)(thongBao);
  process.exit(ma);
}
const chuan = (s) => (s ?? "").normalize("NFC").replace(/\s+/g, " ").trim();
const boDau = (s) => chuan(s).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[đĐ]/g, "d").toLowerCase();
const sha256 = (buf) => createHash("sha256").update(buf).digest("hex");
const kb = (n) => `${(n / 1024).toFixed(0)} KB`;

// ---------- dữ liệu tuần ----------
let du = null;
if (!xemDs) {
  const tuanRaw = lay("--tuan");
  const NN = tuanRaw ? String(tuanRaw).padStart(2, "0") : null;
  let json = {};
  if (NN) {
    const f = join(THU_MUC, "ND-SHCN", `tuan-${NN}.json`);
    if (!existsSync(f)) thoat(1, `Không thấy ${f}`);
    json = JSON.parse(readFileSync(f, "utf8"));
  } else if (!lay("--file")) thoat(1, "Thiếu --tuan NN (hoặc --file + --si-so + --co-mat).");
  const lop = chuan(lay("--lop") ?? json.lop ?? "CĐ CK 26C");
  const maLop = MA_LOP[lop] ?? (/^\d+$/.test(lop) ? lop : null);
  if (!maLop) thoat(1, `Chưa biết mã portal của lớp "${lop}" (có: ${Object.keys(MA_LOP).join(", ")}).`);
  const siSo = Number(lay("--si-so") ?? json.siSo);
  const coMat = Number(lay("--co-mat") ?? json.coMat);
  if (!Number.isInteger(siSo) || siSo <= 0) thoat(1, `Sĩ số không hợp lệ: ${siSo}`);
  if (!Number.isInteger(coMat) || coMat < 0) thoat(1, `Có mặt không hợp lệ: ${coMat}`);
  const gdnnArg = lay("--gdnn");
  const gdnn = gdnnArg != null ? (gdnnArg === "1" ? 1 : 0) : json.coGDDD ? 1 : 0;
  const chuDe = chuan(lay("--chu-de") ?? json.chuDe ?? "");
  if (gdnn === 1 && !chuDe) thoat(1, "Có GDĐĐ&PTNN (gdnn=1) nhưng thiếu chủ đề (--chu-de).");
  const tenLopFile = lop.replace(/\s+/g, "-");
  const file = lay("--file") ?? join(THU_MUC, "bien-ban/pdf", `BBSHCN_${tenLopFile}_Tuan${NN}.pdf`);
  if (!existsSync(file)) thoat(1, `Không thấy file biên bản: ${file}`);
  const buf = readFileSync(file);
  if (buf.subarray(0, 5).toString() !== "%PDF-") thoat(1, `File không phải PDF: ${file}`);
  du = {
    tuan: NN,
    lop,
    maLop,
    siSo,
    coMat,
    gdnn,
    chuDe: gdnn ? chuDe : "",
    deNghi: lay("--de-nghi") ?? "",
    file,
    co: statSync(file).size,
    bam: sha256(buf),
  };
  if (coMat > siSo) console.warn(`⚠ Có mặt (${coMat}) lớn hơn sĩ số (${siSo}) — kiểm lại, có thể đảo hai ô.`);
}

// ---------- trình duyệt ----------
mkdirSync(HO_SO, { recursive: true });
let ctx;
try {
  ctx = await chromium.launchPersistentContext(HO_SO, {
    channel: "chrome",
    headless: false,
    viewport: { width: 1280, height: 900 },
    acceptDownloads: true,
  });
} catch (e) {
  thoat(1, `Không mở được Chrome (${e.message.split("\n")[0]}). Hồ sơ ${HO_SO} có thể đang mở ở cửa sổ khác — đóng rồi chạy lại.`);
}
try {
  if (existsSync(FILE_PHIEN)) await ctx.addCookies(JSON.parse(readFileSync(FILE_PHIEN, "utf8")));
} catch {}
const luuPhien = async () => {
  try {
    const ck = (await ctx.cookies("https://portal.caothang.edu.vn")).map((c) => ({ ...c, expires: c.expires > 0 ? c.expires : -1 }));
    if (ck.length) {
      writeFileSync(FILE_PHIEN, JSON.stringify(ck), { mode: 0o600 });
      chmodSync(FILE_PHIEN, 0o600);
    }
  } catch {}
};
const page = ctx.pages()[0] ?? (await ctx.newPage());
const dong = async (ma, thongBao) => {
  await luuPhien();
  await ctx.close().catch(() => {});
  thoat(ma, thongBao);
};
process.on("SIGINT", () => dong(1, "\nĐã dừng."));

const laTrangDangNhap = () => /gv-dang-nhap/i.test(page.url());

// Mở một trang portal; bị chuyển về trang đăng nhập thì chờ giáo viên tự đăng nhập rồi mở lại.
async function moTrang(url) {
  await page.goto(url, { waitUntil: "domcontentloaded" });
  if (!laTrangDangNhap()) return;
  console.log("→ Phiên portal chưa có hoặc đã hết. Vui lòng đăng nhập trong cửa sổ Chrome vừa mở (script chờ tối đa 10 phút)…");
  await page.bringToFront();
  await page.waitForURL((u) => !/gv-dang-nhap/i.test(u.toString()), { timeout: 10 * 60_000 }).catch(() => {});
  if (laTrangDangNhap()) await dong(1, "Hết thời gian chờ đăng nhập.");
  await page.waitForLoadState("domcontentloaded");
  await luuPhien();
  console.log("✓ Đã đăng nhập (phiên lưu trong hồ sơ Chrome riêng).");
  await page.goto(url, { waitUntil: "domcontentloaded" });
  if (laTrangDangNhap()) await dong(1, "Vẫn bị chuyển về trang đăng nhập.");
}

// Bảng biên bản đã nộp → [{ o: [ô...], lienKet: [href...] }] + tiêu đề cột.
async function docDanhSach() {
  await moTrang(URL_DS);
  return page.evaluate(() => {
    const t = [...document.querySelectorAll("table")].sort((a, b) => b.rows.length - a.rows.length)[0];
    if (!t) return { tieuDe: [], dong: [] };
    const tieuDe = [...t.querySelectorAll("thead th, tr:first-child th")].map((th) => th.textContent.replace(/\s+/g, " ").trim());
    const dong = [...t.querySelectorAll("tbody tr")]
      .filter((tr) => tr.cells.length > 1)
      .map((tr) => ({
        o: [...tr.cells].map((c) => c.textContent.replace(/\s+/g, " ").trim()),
        lienKet: [...tr.querySelectorAll("a[href]")].map((a) => a.href),
      }));
    return { tieuDe, dong };
  });
}

// Ngày dd/mm/yyyy đầu tiên trong dòng → Date (00:00 giờ máy).
function ngayCuaDong(d) {
  for (const o of d.o) {
    const m = o.match(/(\d{1,2})[/-](\d{1,2})[/-](\d{4})/);
    if (m) return new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]));
  }
  return null;
}
const dongCuaLop = (d, lop) => d.o.some((o) => boDau(o).includes(boDau(lop)));
function dauTuan(ngay = new Date()) {
  const d = new Date(ngay.getFullYear(), ngay.getMonth(), ngay.getDate());
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); // thứ Hai
  return d;
}
const dd = (d) => d.toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" });

// ---------- --xem-ds ----------
if (xemDs) {
  const ds = await docDanhSach();
  console.log("Cột:", ds.tieuDe.join(" | "));
  for (const d of ds.dong) console.log("-", d.o.join(" | "), d.lienKet.length ? `[${d.lienKet.map((h) => h.replace(PORTAL, "")).join(" ")}]` : "");
  await dong(0, `${ds.dong.length} dòng.`);
}

// ---------- 1) chặn trùng ----------
const ds = await docDanhSach();
const tuNgay = dauTuan();
const trung = ds.dong.filter((d) => dongCuaLop(d, du.lop) && (ngayCuaDong(d)?.getTime() ?? 0) >= tuNgay.getTime());
if (trung.length) {
  const moTa = trung.map((d) => "  " + d.o.join(" | ")).join("\n");
  if (kiemFile) {
    const ok = await soFileTrenPortal(trung[0]);
    await dong(ok ? 0 : 1, ok === null ? "Không tải được file từ portal." : ok ? "✓ Biên bản tuần này trên portal khớp file gốc." : "File trên portal khác file gốc.");
  }
  if (!boKiemTrung) await dong(2, `✗ Lớp ${du.lop} đã có biên bản nộp từ ${dd(tuNgay)} (tuần này):\n${moTa}\nKhông nộp lại.`);
  console.warn(`⚠ Đã có biên bản tuần này (bỏ qua vì --bo-kiem-trung, chỉ dry-run):\n${moTa}`);
}

// ---------- 2) điền form ----------
await moTrang(URL_FORM);
await page.waitForSelector("form #save, form [name=si_so]", { timeout: 20_000 });

// Gán giá trị cho select/input/radio theo name, bắn input + change (kể cả qua jQuery nếu trang dùng).
async function dat(name, value) {
  const kq = await page.evaluate(
    ({ name, value }) => {
      const els = [...document.getElementsByName(name)];
      if (!els.length) return `thiếu ô ${name}`;
      const el0 = els[0];
      if (el0.type === "radio" || el0.type === "checkbox") {
        const r = els.find((e) => e.value === String(value));
        if (!r) return `ô ${name} không có lựa chọn ${value}`;
        r.checked = true;
        r.dispatchEvent(new Event("click", { bubbles: true }));
        r.dispatchEvent(new Event("change", { bubbles: true }));
        return null;
      }
      if (el0.tagName === "SELECT" && ![...el0.options].some((o) => o.value === String(value)))
        return `ô ${name} không có lựa chọn ${value}`;
      el0.value = String(value);
      el0.dispatchEvent(new Event("input", { bubbles: true }));
      el0.dispatchEvent(new Event("change", { bubbles: true }));
      if (window.jQuery) window.jQuery(el0).trigger("change");
      return null;
    },
    { name, value },
  );
  if (kq) await dong(1, `Không điền được form: ${kq}`);
}

await dat("ma_lop", du.maLop);
await dat("si_so", du.siSo);
await dat("hien_dien", du.coMat);
await dat("gdnn", du.gdnn);
if (du.gdnn) await dat("chu_de_gdnn", du.chuDe);
await dat("de_nghi", du.deNghi);
await page.setInputFiles("input[type=file][name=file_shcn]", du.file);

// Đọc lại đúng thứ trình duyệt sẽ gửi.
const guiDi = await page.evaluate(() => {
  const f = document.querySelector("input[name=file_shcn]")?.form;
  if (!f) return null;
  const o = {};
  for (const [k, v] of new FormData(f)) o[k] = v instanceof File ? { ten: v.name, co: v.size } : v;
  return o;
});
if (!guiDi) await dong(1, "Không tìm thấy form chứa ô file_shcn.");
const sai = [];
if (guiDi.ma_lop !== du.maLop) sai.push(`ma_lop=${guiDi.ma_lop}`);
if (Number(guiDi.si_so) !== du.siSo) sai.push(`si_so=${guiDi.si_so}`);
if (Number(guiDi.hien_dien) !== du.coMat) sai.push(`hien_dien=${guiDi.hien_dien}`);
if (String(guiDi.gdnn) !== String(du.gdnn)) sai.push(`gdnn=${guiDi.gdnn}`);
if (guiDi.file_shcn?.co !== du.co) sai.push(`file_shcn=${JSON.stringify(guiDi.file_shcn)}`);
if (!guiDi.f_sm) sai.push("thiếu token f_sm");
if (sai.length) await dong(1, `Form không khớp dữ liệu: ${sai.join(", ")}`);

const tomTat =
  `${du.lop} (${du.maLop}) · sĩ số ${du.siSo} · có mặt ${du.coMat} · GDĐĐ&PTNN ${du.gdnn ? "Có: " + du.chuDe : "Không"}` +
  ` · ${basename(du.file)} (${kb(du.co)})${du.deNghi ? ` · đề nghị: ${du.deNghi}` : ""}`;
console.log("Form đã điền: " + tomTat);

if (dryRun) {
  if (giuMo) {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    await rl.question("Dry-run: KHÔNG bấm Lưu. Enter để đóng cửa sổ… ");
    rl.close();
  }
  await dong(0, "✓ Dry-run xong (chưa nộp).");
}

// ---------- 3) xác nhận rồi lưu ----------
if (!boHoi) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const tl = (await rl.question("Nộp biên bản này lên portal? Nộp rồi không rút lại được. [y/N] ")).trim().toLowerCase();
  rl.close();
  if (tl !== "y" && tl !== "yes" && tl !== "c" && tl !== "co") await dong(3, "Không nộp.");
}
await Promise.all([page.waitForLoadState("domcontentloaded"), page.click("#save")]);
await page
  .waitForFunction(() => /Thành công|cn_bb_shcn\.php/.test(document.body.innerText + location.href), null, { timeout: 30_000 })
  .catch(() => {});
const noiDung = await page.evaluate(() => document.body.innerText);
if (!/Thành công/.test(noiDung) && !/cn_bb_shcn\.php/.test(page.url()))
  await dong(1, `Không thấy báo "Thành công" sau khi lưu (trang: ${page.url()}). Kiểm tay ở ${URL_DS} trước khi thử lại.`);
console.log(`✓ Portal báo lưu thành công (${page.url()}).`);

// ---------- 4) kiểm lại ----------
const sau = await docDanhSach();
const moi = sau.dong.filter((d) => dongCuaLop(d, du.lop) && (ngayCuaDong(d)?.getTime() ?? 0) >= tuNgay.getTime());
// Cột "Sĩ Số"/"Có Mặt" theo tiêu đề (portal 6/12/2026: # | Ngày Tạo | Lớp | Sĩ Số | Có Mặt | BB SHCN | Ghi chú).
const cot = (ten) => sau.tieuDe.findIndex((h) => boDau(h) === boDau(ten));
const [iSiSo, iCoMat] = [cot("Sĩ Số"), cot("Có Mặt")];
const khop = moi.find((d) =>
  iSiSo >= 0 && iCoMat >= 0
    ? d.o[iSiSo] === String(du.siSo) && d.o[iCoMat] === String(du.coMat)
    : d.o.includes(String(du.siSo)) && d.o.includes(String(du.coMat)),
);
if (!khop) await dong(1, `Đã lưu nhưng chưa thấy dòng khớp sĩ số ${du.siSo}/có mặt ${du.coMat} trong ${URL_DS}. Kiểm tay.`);
console.log("✓ Dòng mới: " + khop.o.join(" | "));

// Tải lại file đã upload (link PDF trong dòng, hoặc trên trang chi tiết) → true/false khớp SHA-256, null nếu không tải được.
async function soFileTrenPortal(dongDs) {
  const lienKet = dongDs.lienKet.filter((h) => !/javascript:/i.test(h));
  for (const h of lienKet) {
    const r = await ctx.request.get(h).catch(() => null);
    if (!r?.ok()) continue;
    const b = await r.body();
    if (b.subarray(0, 5).toString() === "%PDF-") {
      const ok = sha256(b) === du.bam;
      console.log(`${ok ? "✓" : "✗"} File trên portal ${ok ? "trùng khớp" : "KHÁC"} file gốc (SHA-256, ${kb(b.length)}): ${h}`);
      return ok;
    }
    // Link tới trang chi tiết → tìm link PDF trong đó.
    const html = b.toString("utf8");
    const pdf = [...html.matchAll(/href=["']([^"']+\.pdf[^"']*)["']/gi)].map((m) => new URL(m[1], h).href);
    lienKet.push(...pdf.filter((x) => !lienKet.includes(x)));
  }
  return null;
}
const soKhop = await soFileTrenPortal(khop);
if (soKhop === null) await dong(1, "Đã nộp nhưng không tải được file từ portal để so SHA-256. Mở link PDF ở danh sách để kiểm tay.");
await dong(soKhop ? 0 : 1, soKhop ? "✓ Xong: đã nộp và kiểm." : "File trên portal khác file gốc — kiểm tay.");
