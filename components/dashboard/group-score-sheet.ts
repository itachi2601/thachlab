import { formatScore, type TeacherGroupBoard } from "@/services/nhom-thuyet-trinh";
import { MIN_REQUIREMENTS, RUBRIC_DESCRIPTORS, RUBRIC_LEVELS, levelOf, levelRange } from "@/services/nhom-thuyet-trinh-rubric";

const esc = (s: string) => s.replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[ch]!);

function dateVi(d: string | null) {
  if (!d) return "……/……/………";
  const [y, m, day] = d.split("-");
  return `${day}/${m}/${y}`;
}

/**
 * Phiếu chấm in (A4 ngang): mỗi buổi trình bày của mỗi nhóm một trang; nhóm chưa có buổi nào vẫn có 1 trang trống.
 * Ô mức đã chấm (nếu có điểm) được đánh dấu ■ và ghi điểm; chưa chấm thì để ô trống cho giảng viên chấm tay.
 */
export function buildScoreSheetsHtml(board: TeacherGroupBoard, courseLabel: string): string {
  const rubric = board.settings.rubric;
  const lessonTitle = (id: number | null) => board.lessons.find((l) => l.id === id)?.title ?? "";
  const pages: string[] = [];
  for (const g of board.groups) {
    const members = g.members.map((m) => esc(m.name) + (m.isLeader ? " (trưởng nhóm)" : "")).join(", ") || "……………………………";
    const sessions = g.presentations.length ? g.presentations : [null];
    for (const p of sessions) {
      const topic = p ? p.topic || lessonTitle(p.lessonId) : "";
      const rows = rubric.map((c) => {
        const desc = RUBRIC_DESCRIPTORS[c.key];
        const score = p?.scores?.[c.key];
        const lv = levelOf(typeof score === "number" ? score : null);
        const cells = RUBRIC_LEVELS.map((l) =>
          `<td class="lv${lv?.id === l.id ? " on" : ""}"><span class="box">${lv?.id === l.id ? "■" : "☐"}</span> ${desc ? esc(desc[l.id]) : ""}</td>`).join("");
        return `<tr><th>${esc(c.label)}<small>${c.weight}%</small></th>${cells}<td class="sc">${typeof score === "number" ? formatScore(score) : ""}</td></tr>`;
      }).join("");
      pages.push(`<section class="page">
<header><h1>Phiếu chấm thuyết trình nhóm</h1><p>${esc(courseLabel)}</p></header>
<div class="info">
<p><b>${esc(g.name)}</b> · Thành viên: ${members}</p>
<p>Bài / đề tài: ${topic ? esc(topic) : "……………………………………………………"} · Ngày trình bày: ${dateVi(p?.presentsOn ?? null)}</p>
</div>
<table><thead><tr><th class="crit">Tiêu chí</th>${RUBRIC_LEVELS.map((l) => `<th>${l.label} (${levelRange(l)})</th>`).join("")}<th class="sc">Điểm (0–10)</th></tr></thead>
<tbody>${rows}</tbody>
<tfoot><tr><td colspan="${RUBRIC_LEVELS.length + 1}" class="right">Tổng (thang 10) = Σ điểm × tỉ lệ</td><td class="sc">${p?.total != null ? formatScore(p.total) : ""}</td></tr></tfoot></table>
<div class="foot">
<div><b>Yêu cầu tối thiểu</b><ul>${MIN_REQUIREMENTS.map((r) => `<li>☐ ${esc(r)}</li>`).join("")}</ul></div>
<div class="cmt"><b>Nhận xét</b><p>${p?.comment ? esc(p.comment) : ""}</p></div>
<div class="sign"><b>Giảng viên chấm</b><p>(ký, ghi rõ họ tên)</p></div>
</div>
</section>`);
    }
  }
  return `<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><title>Phiếu chấm thuyết trình · ${esc(courseLabel)}</title>
<style>
@page{size:A4 landscape;margin:10mm}
*{box-sizing:border-box}body{font-family:"Times New Roman",serif;color:#000;margin:0;font-size:11.5pt}
.page{page-break-after:always;padding:2mm}.page:last-child{page-break-after:auto}
header{display:flex;justify-content:space-between;align-items:baseline;border-bottom:1.5px solid #000;margin-bottom:4px}
h1{font-size:16pt;margin:0}header p{margin:0}.info p{margin:3px 0}
table{width:100%;border-collapse:collapse;margin-top:6px;table-layout:fixed}
th,td{border:1px solid #000;padding:4px 5px;vertical-align:top;text-align:left}
thead th{background:#eee;text-align:center}th.crit{width:15%}th small{display:block;font-weight:normal}
td.lv{font-size:10.5pt;line-height:1.3}td.lv.on{background:#e6e6e6}.box{font-size:12pt}
.sc{width:9%;text-align:center;font-size:13pt;font-weight:bold}.right{text-align:right}
.foot{display:grid;grid-template-columns:1.2fr 1.6fr 0.8fr;gap:8px;margin-top:8px}
.foot ul{margin:4px 0 0;padding:0;list-style:none}.cmt p{min-height:22mm;border-bottom:1px dotted #000;margin:4px 0}
.sign{text-align:center}.sign p{font-style:italic;margin:2px 0}
@media screen{body{background:#ccc}.page{background:#fff;width:277mm;margin:8mm auto;padding:8mm}}
</style></head><body>${pages.join("\n") || "<p>Lớp chưa có nhóm.</p>"}
<script>window.onload=function(){window.print()}</script></body></html>`;
}
