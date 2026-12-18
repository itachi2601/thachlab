// Hình riêng cho bản TÓM TẮT ruột tập VL12 Bài 20 · Hiện tượng phóng xạ (tt-bai17.mjs). Hình cũ của bài vẫn lấy từ hinh-ch4.mjs qua K.hinh.
// Cùng quy tắc hinh.mjs: chữ ≥ 18 đơn vị viewBox, nét ≥ 2,8, phân biệt bằng nét chứ không chỉ bằng màu (in đen–trắng).
import { ve } from './hinh.mjs';
const { t, wrap, INK, RED, GREY, SW } = ve;
const T = (x, y, s, o = {}) => t(x, y, s, { size: 20, ...o });

export const hinhTT = {
  // Mục Chu kì bán rã: đường phân rã mũ ghi đủ N₀/2, N₀/4, N₀/8 ở các mốc T, 2T, 3T (bản tóm tắt viết đủ, không để dấu ? cho HS điền)
  phanRaDu: (cap = 'Sau mỗi chu kì bán rã T, số hạt nhân còn lại giảm một nửa.') => {
    const X = (k) => 60 + k * 76, Y = (v) => 150 - 118 * v;
    let b = `<line x1="48" y1="150" x2="306" y2="150" stroke="${INK}" stroke-width="${SW}"/><line x1="48" y1="150" x2="48" y2="20" stroke="${INK}" stroke-width="${SW}"/>`;
    let d = '';
    for (let i = 0; i <= 31; i++) { const k = i / 10; d += `${i ? 'L' : 'M'}${X(k).toFixed(1)},${Y(2 ** -k).toFixed(1)}`; }
    b += `<path d="${d}" fill="none" stroke="${RED}" stroke-width="${SW}"/>`;
    const nhan = ['N₀', 'N₀/2', 'N₀/4', 'N₀/8'], moc = ['0', 'T', '2T', '3T'];
    [0, 1, 2, 3].forEach((k) => {
      const x = X(k), y = Y(2 ** -k);
      if (k) b += `<line x1="${x}" y1="${y}" x2="${x}" y2="150" stroke="${GREY}" stroke-width="2" stroke-dasharray="4 4"/>`;
      b += `<circle cx="${x}" cy="${y}" r="5" fill="${INK}"/>` + T(x, 174, moc[k], { a: 'middle' });
      b += k === 3 ? T(x - 4, y - 14, nhan[k], { size: 18, w: 700, a: 'middle' }) : k ? T(x + 8, y - 10, nhan[k], { size: 18, w: 700 }) : T(44, y + 7, nhan[0], { size: 18, a: 'end' });
    });
    b += T(306, 140, 't', { a: 'end' }) + T(56, 18, 'N', {});
    return wrap('0 0 312 182', b, cap, 'Đường phân rã mũ: N₀, N₀/2, N₀/4, N₀/8 ở các mốc 0, T, 2T, 3T');
  },
};
