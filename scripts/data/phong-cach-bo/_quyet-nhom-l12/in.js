// In gọn câu trong lô quyết nhóm: node in.js <kc-01.json|ht-01.json> <từ> <đến>   (bỏ class HTML, giữ <img src>, $…$)
const fs = require("fs"), path = require("path");
const [f, a = 0, b = 10] = process.argv.slice(2);
const L = JSON.parse(fs.readFileSync(path.resolve(__dirname, path.basename(f)), "utf8"));
const t = (s) => String(s ?? "").replace(/<img[^>]*src="([^"]+)"[^>]*>/g, " [ẢNH $1] ").replace(/<svg[\s\S]*?<\/svg>/g, " [SVG] ").replace(/<\/p>|<br\s*\/?>/g, "\n").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/\n{2,}/g, "\n").trim();
const q = (c) => { if (!c) return "(không có)"; let s = `ĐỀ: ${t(c.question)}\n`;
  if (c.options) s += c.options.map((o, i) => `  ${"ABCD"[i]}${i === c.answer ? "*" : ""}. ${t(o)}`).join("\n") + "\n";
  if (c.statements) s += c.statements.map((o, i) => `  ${"abcd"[i]}) [${o.answer ? "Đ" : "S"}] ${t(o.text)}`).join("\n") + "\n";
  if (c.type === "short_answer") s += `  ĐÁP SỐ: ${c.answer}\n`;
  s += `LỜI GIẢI: ${t(c.explanation)}\n`; if (c.distractorNotes) s += `GHI CHÚ NHIỄU: ${t(JSON.stringify(c.distractorNotes))}\n`; return s; };
L.slice(+a, +b).forEach((x, i) => console.log(`\n==== [${+a + i}] #${x.id} · ${x.dot} · ${x.chu_de}\nRÀ: ${x.ghi_chu}\n--- CŨ (${x.cu?.type}):\n${q(x.cu)}${x.moi ? `--- MỚI:\n${q(x.moi)}` : ""}`));
console.error(`(${L.length} câu trong lô)`);
