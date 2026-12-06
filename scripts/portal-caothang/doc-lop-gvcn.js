// Đọc số liệu lớp chủ nhiệm trên portal Cao Thắng (CTTC ERP) → JSON gọn, KHÔNG có họ tên/ngày sinh.
//
// Portal không có API: trang PHP trả HTML, phiên đăng nhập là cookie PHPSESSID. Script này chạy NGAY
// TRONG TAB PORTAL ĐÃ ĐĂNG NHẬP (cùng origin nên fetch tự kèm cookie) — không lưu mật khẩu/cookie ở đâu cả.
// Chỉ gọi GET các trang tra cứu, không gửi form, không đổi gì trên portal.
//
// Cách chạy:
//   - Phiên Claude: dán cả file vào javascript_tool của tab portal, rồi gọi `await docLopGvcn("30012613")`
//     → trả chuỗi JSON; lưu thành file rồi `node scripts/portal-caothang/nap-portal-gvcn.mjs <file>`.
//   - Tay: mở portal, F12 → Console, dán cả file, gõ `await taiLopGvcn("30012613")` → trình duyệt tải
//     file portal-<lop>-<ngày>.json về Downloads.
// Mã lớp portal (?lop=) xem ở ô "Lớp chủ nhiệm" trang dashboard_gvcn.php: CĐ CK 26C = 30012613.

async function docLopGvcn(lop, opts = {}) {
  const base = "/giang_vien/";
  const parse = (html) => new DOMParser().parseFromString(html, "text/html");
  const get = async (path) => {
    const res = await fetch(base + path, { credentials: "include" });
    if (!res.ok) throw new Error(`${path} → HTTP ${res.status}`);
    const html = await res.text();
    if (/gv-dang-nhap/.test(res.url) || /Bạn chưa đăng nhập/.test(html)) throw new Error("Phiên portal đã hết, đăng nhập lại.");
    return parse(html);
  };
  const norm = (s) => s.replace(/\s+/g, " ").trim().toUpperCase();
  // Bảng đầu tiên của trang → { hdr: [tên cột chuẩn hoá], rows: [[ô...]] }, cột "MÃ SV" là khoá.
  const table = (doc) => {
    const t = doc.querySelector("table");
    if (!t) return { hdr: [], rows: [], iSv: -1 };
    const hdr = [...t.querySelectorAll("th")].map((th) => norm(th.textContent));
    const rows = [...t.querySelectorAll("tbody tr")]
      .map((tr) => [...tr.cells].map((c) => c.textContent.replace(/\s+/g, " ").trim()))
      .filter((r) => r.length > 1);
    return { hdr, rows, iSv: hdr.indexOf("MÃ SV") };
  };
  const isMssv = (s) => /^\d{10}$/.test(s);
  const sv = {};
  const one = (mssv) => (sv[mssv] ??= {});
  const num = (s) => (s === "" || isNaN(Number(s.replace(",", "."))) ? null : Number(s.replace(",", ".")));

  // Năm học chứa ngày hôm nay: tháng 8 → tháng 7 năm sau (rèn luyện chấm theo tháng).
  const now = new Date();
  const y0 = now.getMonth() + 1 >= 8 ? now.getFullYear() : now.getFullYear() - 1;
  const tu = opts.tuThang ?? `08/${y0}`;
  const den = opts.denThang ?? `07/${y0 + 1}`;

  // 1) Tổng quan: tên lớp + các ô số.
  const dash = await get(`dashboard_gvcn.php?lop=${lop}`);
  const opt = dash.querySelector(`select[name=lop] option[value="${lop}"]`);
  const lopName = opt ? opt.textContent.trim() : "";

  // 2) Rèn luyện theo tháng: cột "8/2026" → "2026-08".
  {
    const t = table(await get(`ds_ren_luyen.php?lop=${lop}&tu_thang=${encodeURIComponent(tu)}&den_thang=${encodeURIComponent(den)}`));
    const months = t.hdr.map((h) => {
      const m = h.match(/^(\d{1,2})\/(\d{4})$/);
      return m ? `${m[2]}-${m[1].padStart(2, "0")}` : null;
    });
    for (const r of t.rows) {
      if (!isMssv(r[t.iSv])) continue;
      const rl = {};
      months.forEach((k, i) => k && r[i] && (rl[k] = r[i]));
      one(r[t.iSv]).rl = rl;
    }
  }
  // 3) Nợ học phần (số môn).
  {
    const t = table(await get(`no_hoc_phan_full.php?lop=${lop}`));
    const i = t.hdr.indexOf("SỐ MÔN NỢ");
    for (const r of t.rows) if (isMssv(r[t.iSv])) one(r[t.iSv]).no_mon = num(r[i]) ?? 1;
  }
  // 4) Nợ chứng nhận: 0508 tiếng Anh, 0464 tin học.
  for (const [loai, key] of [["0508", "no_cc_ta"], ["0464", "no_cc_th"]]) {
    const t = table(await get(`no_hoc_phan.php?lop=${lop}&loai=${loai}`));
    for (const r of t.rows) if (isMssv(r[t.iSv])) one(r[t.iSv])[key] = 1;
  }
  // 5) Nợ BHYT.
  {
    const t = table(await get(`no_bhyt.php?lop=${lop}`));
    const iHan = t.hdr.indexOf("HẠN NỘP");
    const iTt = t.hdr.indexOf("THÔNG TIN NỢ BHYT");
    for (const r of t.rows) if (isMssv(r[t.iSv])) one(r[t.iSv]).bhyt = [r[iHan], r[iTt]].filter(Boolean).join(" · ") || "nợ";
  }
  // 6) Học phí theo học kì (chỉ giữ ô có chữ) — trang này liệt kê đủ lớp, kể cả SV ngừng học.
  {
    const t = table(await get(`kpdt.php?lop=${lop}`));
    for (const r of t.rows) {
      if (!isMssv(r[t.iSv])) continue;
      const hp = {};
      t.hdr.forEach((h, i) => /^HK\d$/.test(h) && r[i] && (hp[h] = r[i]));
      const iGc = t.hdr.indexOf("GHI CHÚ");
      const s = one(r[t.iSv]);
      s.hoc_phi = hp;
      if (iGc >= 0 && r[iGc]) s.ghi_chu = r[iGc];
    }
  }
  // 7) Điểm tổng kết HK1..NĂM 3 (thang 4 hoặc 10 — giữ nguyên số portal).
  {
    const t = table(await get(`ds_diem_tk.php?lop=${lop}`));
    for (const r of t.rows) {
      if (!isMssv(r[t.iSv])) continue;
      const d = {};
      t.hdr.forEach((h, i) => /^(HK\d|NĂM \d)$/.test(h) && num(r[i] ?? "") !== null && (d[h.replace("NĂM ", "NAM")] = num(r[i])));
      one(r[t.iSv]).diem = d;
    }
  }
  // 8) Biên bản SHCN đã nộp (ngày, sĩ số, có mặt, link file).
  const bbShcn = [];
  {
    const doc = await get(`ds_bb_shcn.php?lop=${lop}`);
    const t = table(doc);
    const trs = [...(doc.querySelector("table")?.querySelectorAll("tbody tr") ?? [])];
    const iNgay = t.hdr.indexOf("NGÀY TẠO");
    const iSs = t.hdr.indexOf("SĨ SỐ");
    const iCm = t.hdr.indexOf("CÓ MẶT");
    t.rows.forEach((r, k) => {
      const m = (r[iNgay] ?? "").match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
      if (!m) return;
      const file = [...(trs[k]?.querySelectorAll("a") ?? [])].map((a) => a.getAttribute("href")).find((h) => /uploads\//.test(h ?? ""));
      bbShcn.push({ ngay: `${m[3]}-${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}`, si_so: num(r[iSs]), co_mat: num(r[iCm]), file: file ?? null });
    });
  }

  const out = {
    v: 1,
    nguon: "portal.caothang.edu.vn",
    lop,
    lop_ten: lopName,
    luc: new Date().toISOString(),
    ren_luyen_tu_den: [tu, den],
    so_sv: Object.keys(sv).length,
    bb_shcn: bbShcn,
    sv,
  };
  return JSON.stringify(out);
}

async function taiLopGvcn(lop, opts) {
  const json = await docLopGvcn(lop, opts);
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([json], { type: "application/json" }));
  a.download = `portal-${lop}-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  return `Đã tải ${a.download}`;
}
