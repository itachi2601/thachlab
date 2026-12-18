// Hình riêng bản tóm tắt ruột tập VL12 Bài 21 · An toàn phóng xạ (tt-bai18.mjs). Hình cũ của bài ở hinh-ch4.mjs (file chung, không sửa).
import { ve } from './hinh.mjs';
const { t, wrap, INK, RED, GREY, SW } = ve;
const T = (x, y, s, o = {}) => t(x, y, s, { size: 20, ...o });
const luoi = (x, y, s, c) => {   // ô vuông chia lưới c×c
  const w = s / c; let g = `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="#fff" stroke="${INK}" stroke-width="${SW}"/>`;
  for (let i = 1; i < c; i++) g += `<line x1="${x + i * w}" y1="${y}" x2="${x + i * w}" y2="${y + s}" stroke="${GREY}" stroke-width="1.6"/><line x1="${x}" y1="${y + i * w}" x2="${x + s}" y2="${y + i * w}" stroke="${GREY}" stroke-width="1.6"/>`;
  return g;
};

export const hinhTT = {
  // Mục ba nguyên tắc (lý thuyết viết đủ): cùng chùm tia trải trên 1, 4, 9 ô khi xa r, 2r, 3r → suất liều 1, 1/4, 1/9
  binhPhuong: (cap = 'Xa r, 2r, 3r: cùng chùm tia trải trên 1, 4, 9 ô nên suất liều còn 1, 1/4, 1/9.') => {
    let b = `<circle cx="16" cy="70" r="9" fill="${RED}"/>`;
    [[56, 14, 'r'], [96, 28, '2r'], [136, 42, '3r']].forEach(([x, h, l]) => { b += `<line x1="${x}" y1="${70 - h / 2}" x2="${x}" y2="${70 + h / 2}" stroke="${INK}" stroke-width="5"/>` + T(x, 112, l, { a: 'middle', size: 18 }); });
    b += `<path d="M16 70 L136 49 M16 70 L136 91" stroke="${GREY}" stroke-width="2" stroke-dasharray="4 4" fill="none"/>`;
    b += luoi(186, 100 - 14, 14, 1) + luoi(220, 100 - 28, 28, 2) + luoi(262, 100 - 42, 42, 3);
    b += T(193, 124, '1 ô', { a: 'middle', size: 18 }) + T(234, 124, '4 ô', { a: 'middle', size: 18 }) + T(283, 124, '9 ô', { a: 'middle', size: 18 });
    return wrap('0 0 314 132', b, cap, 'Diện tích chùm tia trải ra tăng theo bình phương khoảng cách');
  },
};
