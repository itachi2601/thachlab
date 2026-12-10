#!/usr/bin/env node
// Tự ghi SỔ LÊN LỚP (học phần lý thuyết) trên portal Cao Thắng từ lịch dạy của chính portal.
//
// Nguồn dữ liệu (đọc 10/12/2026):
//   - Lịch dạy: GET tkb_ds_tkb.php?ngay=dd/mm/yyyy&hien_thi=1 → JSON, re_tkb là bảng HTML tuần
//     (mỗi ô <a class='cell' data-id=tkbID>: <strong>môn viết tắt</strong> (phòng) <small>lớp</small>).
//   - Sổ đã ghi: GET so_len_lop.php?ma_ld=..&thang=mm/yyyy (bảng; ô Lớp có "HD/SS: 52/60").
//   - Ghi: POST th_so_ll_sm.php (form #fth_kh của th_so_ll.php): ten_lop, ten_mh, tu_tiet, den_tiet,
//     ngay_day (dd/mm/yyyy), phong, si_so, hien_dien, noi_dung → JSON {msg, seccuss}.
//     Portal chỉ bắt buộc "hiện diện" khi ngày dạy đã qua; ghi trong ngày thì được để trống.
//
// Đăng nhập: script KHÔNG nhập hay lưu mật khẩu. Dùng cookie phiên trong hồ sơ Chrome riêng
// (~/.config/thachlab/portal-chrome/phien-portal.json, quyền 600) — chung với nop-bb-shcn.mjs.
// Phiên hết hạn → chạy tay `--dang-nhap` (mở Chrome, giáo viên tự đăng nhập), chạy theo lịch thì
// báo thông báo macOS rồi thoát mã 4. Mỗi lần chạy theo lịch cũng giữ phiên sống.
//
// Số liệu điền:
//   - Sĩ số: cau-hinh.json `si_so["<lớp>|<môn>"]`, không có thì lấy SS của buổi gần nhất đã ghi trên portal.
//   - Hiện diện: cau-hinh.json `hien_dien["YYYY-MM-DD|<lớp>"]` hoặc --hien-dien "<lớp>=<số>";
//     buổi hôm nay không có số thì để trống (portal cho phép); buổi ngày đã qua không có số thì KHÔNG ghi.
//     Không bao giờ tự điền hiện diện = sĩ số.
//   - Nội dung: cau-hinh.json `noi_dung["<lớp>|<môn>"]` = danh sách nội dung theo thứ tự buổi
//     (buổi thứ n của học kỳ lấy mục n, đếm từ `bat_dau_hk`), hết danh sách/không có thì lặp nội dung buổi
//     gần nhất đã ghi (thông báo ghi rõ "lặp"); không có gì thì không ghi.
//
// Cách chạy (trên Mac):
//   node scripts/portal-caothang/ghi-so-len-lop.mjs --dry-run        # liệt kê buổi sẽ ghi, không ghi
//   node scripts/portal-caothang/ghi-so-len-lop.mjs                  # hỏi y/N rồi ghi
//   node scripts/portal-caothang/ghi-so-len-lop.mjs --yes --lich     # chạy theo lịch (launchd), có thông báo
//   node scripts/portal-caothang/ghi-so-len-lop.mjs --dang-nhap      # mở Chrome để giáo viên tự đăng nhập
//   node scripts/portal-caothang/ghi-so-len-lop.mjs --xem            # in lịch tuần + sổ đã ghi
// Tham số: --ngay dd/mm/yyyy (coi như hôm nay) · --lui N (bắt buổi sót N ngày trước, mặc định 7)
//   --truoc 45 (ghi khi buổi còn ≤45 phút) · --hien-dien "CĐ CK 25C=65" (lặp được)
// Mã thoát: 0 xong · 1 lỗi · 3 giáo viên không đồng ý · 4 phiên portal hết hạn.

import { chromium, request } from "playwright-core";
import { execFileSync } from "node:child_process";
import { appendFileSync, chmodSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import readline from "node:readline/promises";

const GOC = "https://portal.caothang.edu.vn";
const PORTAL = GOC + "/giang_vien/";
const HO_SO = join(homedir(), ".config/thachlab/portal-chrome");
const FILE_PHIEN = join(HO_SO, "phien-portal.json");
const MOC_BAO_PHIEN = join(HO_SO, "da-bao-het-phien.txt");
const THU_MUC = join(homedir(), "Documents/CTTC/1 - Giảng dạy/so-len-lop");
const FILE_CAU_HINH = join(THU_MUC, "cau-hinh.json");
const FILE_NHAT_KY = join(THU_MUC, "nhat-ky.jsonl");

// Giờ tiết (thầy chốt 18/10/2026, xem skill lich-tuan): 45 phút, nghỉ 5 phút, giữa tiết 3–4 và 9–10 nghỉ 10 phút.
const GIO_TIET = {
  1: ["06:30", "07:15"], 2: ["07:20", "08:05"], 3: ["08:10", "08:55"],
  4: ["09:05", "09:50"], 5: ["09:55", "10:40"], 6: ["10:45", "11:30"],
  7: ["12:30", "13:15"], 8: ["13:20", "14:05"], 9: ["14:10", "14:55"],
  10: ["15:05", "15:50"], 11: ["15:55", "16:40"], 12: ["16:45", "17:30"],
};

// ---------- tham số ----------
const argv = process.argv.slice(2);
const co = (k) => argv.includes(k);
const lay = (k) => {
  const i = argv.indexOf(k);
  return i >= 0 && i + 1 < argv.length ? argv[i + 1] : undefined;
};
const layNhieu = (k) => argv.flatMap((a, i) => (a === k && i + 1 < argv.length ? [argv[i + 1]] : []));
const dryRun = co("--dry-run");
const boHoi = co("--yes");
const theoLich = co("--lich");
const xem = co("--xem");
const dangNhap = co("--dang-nhap");
const lui = Number(lay("--lui") ?? 7);
const truoc = Number(lay("--truoc") ?? 45);

function thoat(ma, thongBao) {
  if (thongBao) (ma === 0 ? console.log : console.error)(thongBao);
  process.exit(ma);
}
const chuan = (s) => (s ?? "").normalize("NFC").replace(/\s+/g, " ").trim();
const boDau = (s) => chuan(s).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[đĐ]/g, "d").toLowerCase();
const giaiMa = (s) =>
  s
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
const p2 = (n) => String(n).padStart(2, "0");
const ddmmyyyy = (d) => `${p2(d.getDate())}/${p2(d.getMonth() + 1)}/${d.getFullYear()}`;
const isoNgay = (d) => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
const docNgay = (s) => {
  const m = String(s).match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  return m ? new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1])) : null;
};
const lucGio = (ngay, hhmm) => {
  const [h, m] = hhmm.split(":").map(Number);
  return new Date(ngay.getFullYear(), ngay.getMonth(), ngay.getDate(), h, m);
};

function baoMac(tieuDe, noiDung) {
  if (process.platform !== "darwin") return;
  try {
    const q = (s) => JSON.stringify(String(s).slice(0, 220));
    execFileSync("osascript", ["-e", `display notification ${q(noiDung)} with title ${q(tieuDe)}`]);
  } catch {}
}

// ---------- cấu hình ----------
mkdirSync(THU_MUC, { recursive: true });
if (!existsSync(FILE_CAU_HINH)) {
  writeFileSync(
    FILE_CAU_HINH,
    JSON.stringify(
      {
        _huong_dan:
          "si_so: '<lớp>|<môn>' → số (bỏ trống thì lấy SS buổi gần nhất trên portal). hien_dien: 'YYYY-MM-DD|<lớp>' → số. noi_dung: '<lớp>|<môn>' → [nội dung buổi 1, buổi 2, ...] tính từ bat_dau_hk. bo_qua: ['<lớp>|<môn>'] không tự ghi.",
        bat_dau_hk: "2026-08-01",
        si_so: {},
        hien_dien: {},
        noi_dung: {},
        bo_qua: [],
      },
      null,
      2,
    ) + "\n",
  );
}
let ch;
try {
  ch = JSON.parse(readFileSync(FILE_CAU_HINH, "utf8"));
} catch (e) {
  thoat(1, `Không đọc được ${FILE_CAU_HINH}: ${e.message}`);
}
const hienDienCli = Object.fromEntries(
  layNhieu("--hien-dien").map((s) => {
    const i = s.lastIndexOf("=");
    return [chuan(s.slice(0, i)), Number(s.slice(i + 1))];
  }),
);

const homNay = lay("--ngay") ? docNgay(lay("--ngay")) : new Date();
if (!homNay) thoat(1, "--ngay phải dạng dd/mm/yyyy.");
const bayGio = lay("--ngay") ? lucGio(homNay, "23:59") : new Date();
const dauHomNay = new Date(homNay.getFullYear(), homNay.getMonth(), homNay.getDate());

// ---------- đăng nhập (mở Chrome, giáo viên tự đăng nhập) ----------
async function moDangNhap() {
  mkdirSync(HO_SO, { recursive: true });
  let ctx;
  try {
    ctx = await chromium.launchPersistentContext(HO_SO, { channel: "chrome", headless: false, viewport: { width: 1280, height: 900 } });
  } catch (e) {
    thoat(1, `Không mở được Chrome (${e.message.split("\n")[0]}). Hồ sơ ${HO_SO} có thể đang mở ở cửa sổ khác — đóng rồi chạy lại.`);
  }
  const page = ctx.pages()[0] ?? (await ctx.newPage());
  await page.goto(GOC + "/gv-dang-nhap.html", { waitUntil: "domcontentloaded" });
  console.log("→ Vui lòng đăng nhập tài khoản giảng viên trong cửa sổ Chrome vừa mở (chờ tối đa 10 phút)…");
  await page.bringToFront();
  await page.waitForURL((u) => /\/giang_vien\//.test(u.toString()), { timeout: 600_000 }).catch(() => {});
  if (!/\/giang_vien\//.test(page.url())) {
    await ctx.close();
    thoat(1, "Hết thời gian chờ đăng nhập.");
  }
  await luuCookie(await ctx.cookies(GOC));
  await ctx.close();
  try {
    writeFileSync(MOC_BAO_PHIEN, "");
  } catch {}
  console.log("✓ Đã đăng nhập, phiên lưu trong hồ sơ Chrome riêng.");
}
async function luuCookie(ck) {
  const ds = ck.filter((c) => /caothang\.edu\.vn$/.test(c.domain)).map((c) => ({ ...c, expires: c.expires > 0 ? c.expires : -1 }));
  if (!ds.length) return;
  writeFileSync(FILE_PHIEN, JSON.stringify(ds), { mode: 0o600 });
  chmodSync(FILE_PHIEN, 0o600);
}

if (dangNhap) {
  await moDangNhap();
  if (!xem && !dryRun && !boHoi) process.exit(0);
}

// ---------- HTTP với cookie phiên ----------
if (!existsSync(FILE_PHIEN)) thoat(4, "Chưa có phiên portal. Chạy: node scripts/portal-caothang/ghi-so-len-lop.mjs --dang-nhap");
const cookies = JSON.parse(readFileSync(FILE_PHIEN, "utf8"));
const http = await request.newContext({ storageState: { cookies, origins: [] }, timeout: 30_000 });
const ketThuc = async (ma, thongBao) => {
  try {
    await luuCookie((await http.storageState()).cookies);
  } catch {}
  await http.dispose().catch(() => {});
  thoat(ma, thongBao);
};

async function layTrang(duong) {
  const res = await http.get(PORTAL + duong);
  if (/gv-dang-nhap/i.test(res.url())) await hetPhien();
  if (!res.ok()) await ketThuc(1, `Portal trả HTTP ${res.status()} cho ${duong}`);
  return res.text();
}
async function hetPhien() {
  const lenh = "node scripts/portal-caothang/ghi-so-len-lop.mjs --dang-nhap";
  if (theoLich) {
    // Báo tối đa 3 giờ một lần để khỏi dồn thông báo.
    let lanTruoc = 0;
    try {
      lanTruoc = Number(readFileSync(MOC_BAO_PHIEN, "utf8")) || 0;
    } catch {}
    if (Date.now() - lanTruoc > 3 * 3600_000) {
      baoMac("Sổ lên lớp: phiên Portal đã hết", "Mở Terminal ở thư mục thachlab, chạy: " + lenh);
      try {
        writeFileSync(MOC_BAO_PHIEN, String(Date.now()));
      } catch {}
    }
  }
  await http.dispose().catch(() => {});
  thoat(4, `Phiên portal đã hết. Đăng nhập lại: ${lenh}`);
}

// ---------- 1) lớp–học phần của giáo viên ----------
const htmlSo = await layTrang("so_len_lop.php");
const lopHocPhan = [...htmlSo.matchAll(/<option value="(\d+)"\s*(?:selected)?\s*>([^<]+)<\/option>/g)]
  .map(([, maLd, ten]) => {
    const t = chuan(giaiMa(ten));
    const i = t.indexOf("-");
    return { maLd, lop: chuan(t.slice(0, i)), mon: chuan(t.slice(i + 1)) };
  })
  .filter((x) => x.lop && x.mon);
if (!lopHocPhan.length) await ketThuc(1, "Không đọc được danh sách lớp – học phần trên trang Sổ lên lớp (portal đổi giao diện?).");

// Chạy theo lịch ngoài 6h–19h: chỉ mở một trang để giữ phiên sống, không đọc lịch/sổ.
if (theoLich && !lay("--ngay") && (bayGio.getHours() < 6 || bayGio.getHours() >= 19)) await ketThuc(0, "Ngoài giờ dạy: chỉ giữ phiên.");

// Viết tắt môn trong TKB ("CN CTM 1", "TACN", "CPPGC mới") → tên đủ: so chữ cái đầu mỗi từ.
const chuDau = (s) =>
  boDau(s)
    .split(/[\s\-]+/)
    .filter(Boolean)
    .map((w) => (/^\d+$/.test(w) ? w : w[0]))
    .join("");
function tenMonDu(lop, vietTat) {
  const cung = lopHocPhan.filter((x) => boDau(x.lop) === boDau(lop));
  if (cung.length === 1) return cung[0];
  // Từ trong viết tắt trùng nguyên từ của tên môn ("mới") → lấy chữ đầu; còn lại giữ nguyên.
  const vietTatGon = (mon) => {
    const tu = new Set(boDau(mon).split(/\s+/));
    return boDau(vietTat)
      .split(/\s+/)
      .map((w) => (tu.has(w) && !/^\d+$/.test(w) ? w[0] : w))
      .join("")
      .replace(/[^a-z0-9]/g, "");
  };
  return cung.find((x) => chuDau(x.mon) === vietTatGon(x.mon)) ?? cung.find((x) => boDau(x.mon).includes(boDau(vietTat))) ?? null;
}

// ---------- 2) lịch dạy các tuần cần xét ----------
async function docTuan(ngay) {
  const txt = await layTrang(`tkb_ds_tkb.php?ngay=${encodeURIComponent(ddmmyyyy(ngay))}&hien_thi=1`);
  let js;
  try {
    js = JSON.parse(txt);
  } catch {
    await ketThuc(1, "tkb_ds_tkb.php không trả JSON (portal đổi giao diện?).");
  }
  if (js.msg) await ketThuc(1, `Portal báo: ${js.msg}`);
  const bang = js.re_tkb ?? "";
  // Ngày của 7 cột từ tiêu đề "T2 <small>07/12</small>"; năm lấy từ str_ngay "07/12/2026->13/12/2026".
  const dau = docNgay(String(js.str_ngay).split("->")[0]);
  if (!dau) await ketThuc(1, "Không đọc được ngày đầu tuần trong lịch dạy.");
  const ngayCot = [...Array(7)].map((_, i) => new Date(dau.getFullYear(), dau.getMonth(), dau.getDate() + i));
  const o = new Map(); // key ngày|tkbID → buổi
  for (const [, tr] of bang.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)) {
    const tds = [...tr.matchAll(/<td([^>]*)>([\s\S]*?)<\/td>/g)].map((m) => m[2]);
    if (tds.length < 8) continue;
    const cot = tds.slice(-7);
    const tiet = Number(giaiMa(tds[tds.length - 8]).trim());
    if (!Number.isInteger(tiet)) continue;
    cot.forEach((html, i) => {
      const m = html.match(/data-id='(\d+)'[\s\S]*?<strong>([\s\S]*?)<\/strong>\s*\(([^)]*)\)[\s\S]*?<small>([\s\S]*?)<\/small>/);
      if (!m) return;
      const [, id, vt, phong, lop] = m;
      const k = `${isoNgay(ngayCot[i])}|${id}`;
      const b = o.get(k) ?? { tkbId: id, ngay: ngayCot[i], vietTat: chuan(giaiMa(vt)), phong: chuan(giaiMa(phong)), lop: chuan(giaiMa(lop)), tiet: [] };
      b.tiet.push(tiet);
      o.set(k, b);
    });
  }
  return [...o.values()].map((b) => ({ ...b, tuTiet: Math.min(...b.tiet), denTiet: Math.max(...b.tiet) }));
}
const tuanCanDoc = new Map();
for (let i = 0; i <= lui; i++) {
  const d = new Date(dauHomNay.getFullYear(), dauHomNay.getMonth(), dauHomNay.getDate() - i);
  const t2 = new Date(d.getFullYear(), d.getMonth(), d.getDate() - ((d.getDay() + 6) % 7));
  tuanCanDoc.set(isoNgay(t2), t2);
}
const buoi = [];
for (const t2 of tuanCanDoc.values()) buoi.push(...(await docTuan(t2)));
const tuNgay = new Date(dauHomNay.getFullYear(), dauHomNay.getMonth(), dauHomNay.getDate() - lui);
const buoiXet = buoi
  .filter((b) => b.ngay >= tuNgay && b.ngay <= dauHomNay)
  .sort((a, b) => a.ngay - b.ngay || a.tuTiet - b.tuTiet);

// ---------- 3) sổ đã ghi ----------
const soCache = new Map();
async function docSo(maLd, thang) {
  const k = `${maLd}|${thang}`;
  if (soCache.has(k)) return soCache.get(k);
  const html = await layTrang(`so_len_lop.php?ma_ld=${maLd}&thang=${encodeURIComponent(thang)}`);
  const than = html.slice(html.indexOf("<tbody>"), html.indexOf("</tbody>"));
  const dong = [...than.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)]
    .map(([, tr]) => [...tr.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map((m) => chuan(giaiMa(m[1]))))
    .filter((o) => o.length >= 6)
    .map((o) => {
      const t = o[1].match(/Tiết:\s*(\d+)\s*->\s*(\d+)/);
      const hs = o[2].match(/HD\/SS:\s*(\d+)\s*\/\s*(\d+)/);
      return {
        ngay: docNgay(o[1]),
        tuTiet: t ? Number(t[1]) : null,
        denTiet: t ? Number(t[2]) : null,
        lop: chuan(o[2].replace(/\(HD\/SS.*$/, "")),
        hd: hs ? Number(hs[1]) : null,
        ss: hs ? Number(hs[2]) : null,
        mon: o[3],
        phong: o[4],
        noiDung: o[5],
      };
    });
  soCache.set(k, dong);
  return dong;
}
const thangCua = (d) => `${p2(d.getMonth() + 1)}/${d.getFullYear()}`;
// Các buổi đã ghi của một lớp–học phần, từ đầu học kỳ tới hôm nay, mới nhất trước.
async function soCuaHocPhan(maLd) {
  const batDau = new Date(ch.bat_dau_hk ?? "2026-08-01");
  const ds = [];
  for (let d = new Date(batDau.getFullYear(), batDau.getMonth(), 1); d <= dauHomNay; d = new Date(d.getFullYear(), d.getMonth() + 1, 1))
    ds.push(...(await docSo(maLd, thangCua(d))));
  return ds.filter((x) => x.ngay && x.ngay >= batDau).sort((a, b) => b.ngay - a.ngay || (b.tuTiet ?? 0) - (a.tuTiet ?? 0));
}

if (xem) {
  console.log("Lớp – học phần:", lopHocPhan.map((x) => `${x.maLd}=${x.lop}/${x.mon}`).join(" · "));
  for (const b of buoi.sort((a, c) => a.ngay - c.ngay || a.tuTiet - c.tuTiet))
    console.log(`  ${ddmmyyyy(b.ngay)} T${b.tuTiet}–${b.denTiet} ${b.lop} · ${b.vietTat} → ${tenMonDu(b.lop, b.vietTat)?.mon ?? "?"} · ${b.phong}`);
  for (const x of lopHocPhan) {
    const so = await soCuaHocPhan(x.maLd);
    console.log(`Sổ ${x.lop} / ${x.mon}: ${so.length} buổi đã ghi` + (so[0] ? `, gần nhất ${ddmmyyyy(so[0].ngay)} HD/SS ${so[0].hd}/${so[0].ss} "${so[0].noiDung}"` : ""));
  }
  await ketThuc(0);
}

// ---------- 4) chọn buổi cần ghi + dựng dữ liệu ----------
const canGhi = [];
const boQua = [];
for (const b of buoiXet) {
  const hp = tenMonDu(b.lop, b.vietTat);
  const nhan = `${ddmmyyyy(b.ngay)} T${b.tuTiet}–${b.denTiet} ${b.lop} · ${hp?.mon ?? b.vietTat}`;
  if (!hp) {
    // Lớp không có học phần nào trong Sổ lên lớp (vd. tiết SHCN) → không thuộc sổ, bỏ qua im lặng.
    if (!lopHocPhan.some((x) => boDau(x.lop) === boDau(b.lop))) continue;
    boQua.push(`${nhan}: không khớp được môn "${b.vietTat}" với lớp – học phần trên portal`);
    continue;
  }
  const khoa = `${hp.lop}|${hp.mon}`;
  if ((ch.bo_qua ?? []).includes(khoa)) continue;
  const gio = GIO_TIET[b.denTiet];
  if (!gio) {
    boQua.push(`${nhan}: chưa có giờ của tiết ${b.denTiet} (tiết tối) — thêm vào GIO_TIET`);
    continue;
  }
  const hetGio = lucGio(b.ngay, gio[1]);
  if (bayGio < new Date(hetGio.getTime() - truoc * 60_000)) continue; // chưa tới lúc
  const so = await soCuaHocPhan(hp.maLd);
  const daGhi = so.some((x) => isoNgay(x.ngay) === isoNgay(b.ngay) && boDau(x.lop) === boDau(hp.lop) && (x.tuTiet == null || x.tuTiet <= b.denTiet) && (x.denTiet == null || x.denTiet >= b.tuTiet));
  if (daGhi) continue;
  const siSo = Number(ch.si_so?.[khoa] ?? so.find((x) => x.ss)?.ss);
  if (!Number.isInteger(siSo) || siSo <= 0) {
    boQua.push(`${nhan}: chưa biết sĩ số (thêm si_so["${khoa}"] vào cau-hinh.json)`);
    continue;
  }
  const hdRaw = hienDienCli[hp.lop] ?? ch.hien_dien?.[`${isoNgay(b.ngay)}|${hp.lop}`];
  const hienDien = hdRaw == null || hdRaw === "" ? null : Number(hdRaw);
  const quaNgay = b.ngay < dauHomNay;
  if (hienDien != null && (!Number.isInteger(hienDien) || hienDien < 0 || hienDien > siSo)) {
    boQua.push(`${nhan}: hiện diện ${hdRaw} không hợp lệ (sĩ số ${siSo})`);
    continue;
  }
  if (quaNgay && hienDien == null) {
    boQua.push(`${nhan}: buổi đã qua, portal bắt buộc hiện diện — thêm hien_dien["${isoNgay(b.ngay)}|${hp.lop}"] rồi chạy lại`);
    continue;
  }
  const keHoach = ch.noi_dung?.[khoa];
  let noiDung = null;
  let nguonNoiDung = "kế hoạch";
  if (Array.isArray(keHoach) && keHoach[so.length]) noiDung = chuan(keHoach[so.length]);
  // Không có kế hoạch: chỉ lặp nội dung buổi đã ghi gần nhất nếu buổi đó cách ≤8 ngày (tiếp nối chương
  // đang dạy); lâu hơn thì nội dung cũ dễ sai → không ghi, báo bổ sung.
  else if (so[0]?.noiDung && b.ngay - so[0].ngay <= 8 * 86_400_000) {
    noiDung = so[0].noiDung;
    nguonNoiDung = "lặp buổi trước";
  }
  if (!noiDung) {
    boQua.push(`${nhan}: chưa có nội dung (thêm noi_dung["${khoa}"] vào cau-hinh.json)`);
    continue;
  }
  canGhi.push({ b, hp, nhan, siSo, hienDien, noiDung, nguonNoiDung });
}

// Mỗi buổi thiếu số liệu chỉ báo một lần (lịch chạy 15 phút/lần).
function boQuaMoi() {
  const f = join(THU_MUC, "da-bao.json");
  let da = [];
  try {
    da = JSON.parse(readFileSync(f, "utf8"));
  } catch {}
  const moi = boQua.filter((s) => !da.includes(s));
  if (moi.length) writeFileSync(f, JSON.stringify([...da, ...moi].slice(-200)));
  return moi;
}

// ---------- 5) in, hỏi, ghi ----------
for (const x of canGhi)
  console.log(
    `• ${x.nhan} · phòng ${x.b.phong} · SS ${x.siSo} · HD ${x.hienDien ?? "(để trống)"} · "${x.noiDung}" [${x.nguonNoiDung}]`,
  );
for (const s of boQua) console.warn(`⚠ ${s}`);
if (!canGhi.length) {
  if (theoLich) {
    const moi = boQuaMoi();
    if (moi.length) baoMac("Sổ lên lớp: cần bổ sung", moi.join(" · "));
  }
  await ketThuc(0, "Không có buổi nào cần ghi lúc này.");
}
if (dryRun) await ketThuc(0, `(dry-run) ${canGhi.length} buổi sẽ được ghi.`);
if (!boHoi) {
  if (!process.stdin.isTTY) await ketThuc(3, "Không có --yes và không hỏi được (không phải terminal).");
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const tl = (await rl.question(`Ghi ${canGhi.length} buổi lên Sổ lên lớp? (y/N) `)).trim().toLowerCase();
  rl.close();
  if (tl !== "y") await ketThuc(3, "Không ghi.");
}

const daGhiXong = [];
const loi = [];
for (const x of canGhi) {
  const form = {
    ten_lop: x.hp.lop,
    ten_mh: x.hp.mon,
    tu_tiet: String(x.b.tuTiet),
    den_tiet: String(x.b.denTiet),
    ngay_day: ddmmyyyy(x.b.ngay),
    phong: x.b.phong,
    si_so: String(x.siSo),
    hien_dien: x.hienDien == null ? "" : String(x.hienDien),
    noi_dung: x.noiDung,
  };
  const res = await http.post(PORTAL + "th_so_ll_sm.php", {
    form,
    headers: { "X-Requested-With": "XMLHttpRequest", Referer: PORTAL + "so_len_lop.php" },
  });
  if (/gv-dang-nhap/i.test(res.url())) await hetPhien();
  let js = {};
  try {
    js = JSON.parse(await res.text());
  } catch {}
  // Kiểm lại bằng cách đọc sổ của tháng đó (bỏ cache).
  soCache.delete(`${x.hp.maLd}|${thangCua(x.b.ngay)}`);
  const sau = await docSo(x.hp.maLd, thangCua(x.b.ngay));
  const thay = sau.find((r) => isoNgay(r.ngay) === isoNgay(x.b.ngay) && r.tuTiet === x.b.tuTiet && boDau(r.lop) === boDau(x.hp.lop));
  const ghi = { luc: new Date().toISOString(), ...form, portal_msg: js.msg ?? null, thanh_cong: !!thay, nguon_noi_dung: x.nguonNoiDung };
  appendFileSync(FILE_NHAT_KY, JSON.stringify(ghi) + "\n");
  if (thay) {
    daGhiXong.push(x);
    console.log(`✓ Đã ghi ${x.nhan}` + (js.msg ? ` (portal: ${js.msg})` : ""));
  } else {
    loi.push(`${x.nhan}: ${js.msg ?? `HTTP ${res.status()}, không thấy dòng mới trong sổ`}`);
    console.error(`✗ ${x.nhan}: ${js.msg ?? "không thấy dòng mới trong sổ"}`);
  }
}

if (theoLich) {
  const phan = [];
  if (daGhiXong.length)
    phan.push("Đã ghi: " + daGhiXong.map((x) => `${x.hp.lop} T${x.b.tuTiet}–${x.b.denTiet}` + (x.nguonNoiDung === "lặp buổi trước" ? " (nội dung lặp buổi trước)" : "") + (x.hienDien == null ? " (chưa có hiện diện)" : "")).join("; "));
  if (loi.length) phan.push("Lỗi: " + loi.join("; "));
  const moi = boQuaMoi();
  if (moi.length) phan.push("Cần bổ sung: " + moi.join(" · "));
  baoMac(loi.length ? "Sổ lên lớp: có lỗi" : "Sổ lên lớp", phan.join(" · "));
}
await ketThuc(loi.length ? 1 : 0, `${daGhiXong.length}/${canGhi.length} buổi đã ghi. Nhật ký: ${FILE_NHAT_KY}`);
