// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs) cho VL11 Bài 5 · Động năng. Thế năng. Sự chuyển hoá năng lượng
// trong dao động điều hoà (lesson 24).
// Nội dung theo content/lesson-samples/l11-co-nang-dao-dong/theory.src.html (bản khớp SGK KNTT 17/12) + scripts/data/bai-tap-mau/24.json (5 dạng).
// Kí hiệu W_t, W_d (\mathrm{d}, không để "đ" trong KaTeX — rơi phông) như ruột tập VL10 Ch.4; hình đồ thị dùng bản d5tt/t5att cùng kí hiệu.
// PhET: pendulum-lab (URL trong theory.src.html) + QR video thí nghiệm đo k của bài.
// Đáp số tự làm / tổng hợp / thử thách tính bằng Python 18/12/2026.
// Dùng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l11-bai5.mjs → out/ruot-tap-vl11-bai5-tomtat.pdf
import { hinhL11b5 as H } from './hinh-l11-bai5.mjs';

export const traTT = 'thế năng 1·1 · động năng 1·2 · đổi chỗ 2·1 · cơ năng 2·2 · năm chỗ 2·3 · chu kì 3·1 · bẫy 3·2 · bài mẫu 3·3 · dạng 1 7·1 · dạng 2 7·2 · dạng 3 8·1 · dạng 4 8·2 · dạng 5 9·1';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, vd, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const Wt = m('W_\\mathrm{t}'), Wd = m('W_\\mathrm{d}'), W = m('W');
  const u = (s) => nw(m(s));
  // Kiểm tra nhanh: chép tl-quiz của theory.src.html (7 câu, bỏ ô "chắc/không chắc"), không in đáp án
  const ktn = ktnTu({
    1: { de: 'Thế năng (mốc tại VTCB) đạt cực đại khi vật ở đâu?', ops: ['Ở VTCB.', `Ở biên, ${m('x=\\pm A')}.`, `Ở ${m('x=\\pm A/2')}.`, `Ở chỗ ${m('W_\\mathrm{d}=W_\\mathrm{t}')}.`] },
    2: { de: 'Chu kì biến thiên của thế năng và động năng là bao nhiêu?', ops: [m('T'), m('T/2'), m('T/4'), m('2T')] },
    3: { de: `Giữ ${m('k')} và ${m('A')}, chỉ đổi vật nặng (đổi ${m('m')}). Cơ năng ${W} của con lắc lò xo, bỏ ma sát, thì`, ops: ['không đổi.', `tăng nếu ${m('m')} tăng.`, `giảm nếu ${m('m')} tăng.`, 'bằng không cho đến khi thả tay.'] },
    4: { de: 'Mỗi chu kì, động năng bằng thế năng bao nhiêu lần?', ops: ['1 lần.', '2 lần.', '8 lần.', '4 lần.'] },
    5: { de: `Lò xo nằm ngang có ${u('k=100\\ \\mathrm{N/m}')}, vật ${u('m=250\\ \\mathrm g')}, kéo lệch ${nw('5 cm')} rồi thả, bỏ ma sát. Chu kì dao động là`, ops: [m('0{,}05\\ \\mathrm s'), m('\\approx9{,}9\\ \\mathrm s'), m('\\approx126\\ \\mathrm s'), m('\\approx0{,}314\\ \\mathrm s')] },
    6: { de: 'Động năng bằng thế năng khi li độ bằng bao nhiêu?', ops: [m('x=\\pm A/2'), m('x=0'), m('x=\\pm A/\\sqrt2'), m('x=\\pm A')] },
    7: { de: `Cùng ${m('k')}, cùng ${m('m')}, biên độ từ ${nw('8,0 cm')} giảm còn ${nw('6,0 cm')}. Tốc độ cực đại mới bằng tốc độ cực đại cũ nhân với`, ops: [m('(6/8)^2'), m('1'), m('8/6'), m('6/8')] },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, thế năng, động năng -->
<section class="page">
${head('BÀI 5 · ĐỘNG NĂNG · THẾ NĂNG · SỰ CHUYỂN HOÁ NĂNG LƯỢNG TRONG DAO ĐỘNG ĐIỀU HOÀ', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Giải thích vì sao xích đu dừng ở trên cao rồi vẫn lao xuống nhanh</div>
<div style="margin:.3mm 0"><span class="ck"></span>Viết thế năng ${Wt}, động năng ${Wd}, cơ năng ${W}; chỉ đúng chỗ cực đại, cực tiểu</div>
<div style="margin:.3mm 0"><span class="ck"></span>Nêu chu kì biến thiên của ${Wt}, ${Wd}; tìm li độ, tốc độ khi ${m('W_\\mathrm{d}=nW_\\mathrm{t}')}</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 38mm"><div>
<p style="margin:0 0 1mm">Xích đu lên chỗ cao nhất thì dừng một lát rồi lao xuống. Năng lượng lúc đu dừng ở trên cao đã đi đâu?</p>
<div class="opt"><span class="b">A</span><span>Mất hẳn, vì vận tốc bằng không</span></div>
<div class="opt"><span class="b">B</span><span>Hoá nhiệt ngay, nên đu không tự quay xuống được</span></div>
<div class="opt"><span class="b">C</span><span>Thành thế năng; khi đu xuống thì trả lại thành động năng</span></div>
<div class="opt"><span class="b">D</span><span>Thành điện năng trong trụ của xích đu</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.xichDu()}</div>
<h3><i>3</i>Thế năng: mốc ở vị trí cân bằng</h3>${tag('1·1')}
<div class="tt-ly"><ul style="margin-top:0">
<li>Li độ ${m('x=A\\cos(\\omega t+\\varphi)')} tính từ vị trí cân bằng (VTCB). <b>Mốc thế năng đặt tại VTCB</b>: ở đó ${m('x=0')} và ${m('W_\\mathrm{t}=0')}.</li>
<li>${Wt} chỉ phụ thuộc li độ, không phụ thuộc vận tốc. Lớn nhất tại biên ${m('x=\\pm A')}, bằng 0 tại VTCB.</li>
</ul></div>
<div class="fx"><div class="ten">Thế năng</div>
<div class="fxl">${m('W_\\mathrm{t}=\\dfrac12kx^2=\\dfrac12m\\omega^2x^2')}</div>
<ul class="dn"><li><span class="ky">${m('k')}</span><span>độ cứng lò xo (N/m)</span></li><li><span class="ky">${m('x')}</span><span>li độ (m)</span></li><li><span class="ky">${m('\\omega')}</span><span>tần số góc (rad/s)</span></li></ul></div>
<h3><i>4</i>Động năng: lớn ở giữa</h3>${tag('1·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li>${m('W_\\mathrm{d}=\\tfrac12mv^2')}: vật càng nhanh, ${Wd} càng lớn. Thay ${m('v^2=\\omega^2(A^2-x^2)')} được ${Wd} theo li độ.</li>
<li>${Wd} lớn nhất tại VTCB: ${m('W_{\\mathrm{d}\\max}=\\tfrac12mv_{\\max}^2')} với ${m('v_{\\max}=\\omega A')}.</li>
<li>${Wd} bằng 0 tại hai biên, vì ở đó vật đổi chiều, ${m('v=0')}.</li>
</ul></div>${H.conLacTrang1('Vật đi qua lại giữa −A và +A.')}</div>
<div class="fx"><div class="ten">Động năng theo li độ</div>
<div class="fxl">${m('W_\\mathrm{d}=\\dfrac12m\\omega^2(A^2-x^2)=\\dfrac12k(A^2-x^2)')}</div></div>
<div class="vd"><b>Ví dụ:</b> ${u('k=100\\ \\mathrm{N/m}')}, ${u('A=4\\ \\mathrm{cm}')}, tại ${u('x=2\\ \\mathrm{cm}')}: ${m('W_\\mathrm{d}=\\tfrac12\\cdot100\\cdot(0{,}04^2-0{,}02^2)=0{,}06\\ \\mathrm J')}.</div>
${ktn([1])}
${foot(1)}</section>

<!-- TRANG 2: đổi chỗ, cơ năng, năm chỗ -->
<section class="page">
${head('HAI NĂNG LƯỢNG ĐỔI CHỖ · CƠ NĂNG')}
<h3><i>1</i>Hai năng lượng đổi chỗ cho nhau</h3>${tag('2·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 40mm"><div><ul style="margin-top:0">
<li><b>Theo li độ:</b> từ VTCB ra biên ${Wt} tăng, ${Wd} giảm. Đồ thị ${m('W_\\mathrm{t}(x)')} là parabol đáy ở VTCB; ${m('W_\\mathrm{d}(x)')} là parabol đỉnh ở VTCB.</li>
<li>Hai đường cắt nhau khi ${m('W_\\mathrm{t}=W_\\mathrm{d}')}, tức ${m('x^2=A^2-x^2')}: ${m('x=\\pm\\dfrac{A}{\\sqrt2}')}.</li>
</ul></div>${H.haiParabol('Nét liền và nét đứt là hai năng lượng; đường ngang là W.')}</div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 40mm"><div><ul style="margin-top:0">
<li><b>Theo thời gian:</b> ${Wt}, ${Wd} biến thiên tuần hoàn với tần số góc ${m('2\\omega')}, tần số ${m('2f')}, chu kì ${m('T/2')}.</li>
<li>Hai năng lượng <b>ngược pha</b>: cái này cực đại thì cái kia cực tiểu.</li>
<li>Vì sao: ${m('\\cos^2\\alpha=\\tfrac{1+\\cos2\\alpha}{2}')}, ${m('\\sin^2\\alpha=\\tfrac{1-\\cos2\\alpha}{2}')}: góc gấp đôi nên chu kì còn một nửa.</li>
</ul></div>${H.theoT('Thả từ biên lúc t = 0. Nét liền: W<sub>t</sub>; nét đứt: W<sub>d</sub>.')}</div>
${ktn([2])}
<h3><i>2</i>Cơ năng: tổng không đổi</h3>${tag('2·2')}
<div class="fx"><div class="ten">Cơ năng (bỏ qua ma sát)</div>
<div class="fxl">${m('\\begin{aligned}W&=W_\\mathrm{t}+W_\\mathrm{d}=\\dfrac12kA^2\\\\&=\\dfrac12m\\omega^2A^2=W_{\\mathrm{t}\\max}=W_{\\mathrm{d}\\max}\\end{aligned}')}</div></div>
<div class="tt-ly"><ul style="margin-top:0">
<li>${W} tỉ lệ với bình phương biên độ; đồ thị ${m('W(t)')} là đường nằm ngang.</li>
<li>Con lắc lò xo: ${m('\\omega^2=k/m')} nên ${m('m\\omega^2=k')}; giữ ${m('k')}, ${m('A')} thì ${W} không phụ thuộc ${m('m')}.</li>
<li>Ví dụ: ${u('k=100\\ \\mathrm{N/m}')}, ${u('A=4\\ \\mathrm{cm}')}: ${m('W=\\tfrac12\\cdot100\\cdot0{,}04^2=0{,}08\\ \\mathrm J')}; tại ${u('x=2\\ \\mathrm{cm}')}: ${m('W_\\mathrm{t}=0{,}02\\ \\mathrm J')}, ${m('W_\\mathrm{d}=0{,}06\\ \\mathrm J')}.</li>
</ul></div>
${ktn([3])}
<h3><i>3</i>Năm chỗ trên một chu kì</h3>${tag('2·3')}
<table class="gon"><tr><th style="width:34mm">Chỗ</th><th>Li độ</th><th>Tốc độ</th><th style="width:26mm">Số lần / chu kì</th></tr>
<tr><td>${Wd} cực đại</td><td>${m('x=0')}</td><td>${m('v_{\\max}')}</td><td>2</td></tr>
<tr><td>${m('W_\\mathrm{d}=3W_\\mathrm{t}')}</td><td>${m('x=\\pm A/2')}</td><td>${m('v_{\\max}\\sqrt3/2')}</td><td>4</td></tr>
<tr><td>${m('W_\\mathrm{d}=W_\\mathrm{t}')}</td><td>${m('x=\\pm A/\\sqrt2')}</td><td>${m('v_{\\max}/\\sqrt2')}</td><td>4</td></tr>
<tr><td>${m('W_\\mathrm{d}=W_\\mathrm{t}/3')}</td><td>${m('x=\\pm A\\sqrt3/2')}</td><td>${m('v_{\\max}/2')}</td><td>4</td></tr>
<tr><td>${Wt} cực đại</td><td>${m('x=\\pm A')}</td><td>${m('0')}</td><td>2</td></tr></table>
<div class="fx"><div class="ten">Động năng gấp n lần thế năng</div>
<div class="fxl">${m('W_\\mathrm{d}=nW_\\mathrm{t}\\Rightarrow W=(n+1)W_\\mathrm{t}\\Rightarrow x=\\pm\\dfrac{A}{\\sqrt{n+1}}')}</div></div>
<div class="tt-ly"><ul style="margin-top:0">
<li>Mỗi li độ ${m('\\pm x')} (khác biên) vật đi qua 2 lần mỗi chu kì (đi ra, quay về); ở biên vật chỉ chạm một lần rồi quay lại.</li>
</ul></div>
${ktn([4])}
${foot(2)}</section>

<!-- TRANG 3: con lắc lò xo, thí nghiệm, con lắc đơn, bẫy, bài toán mẫu -->
<section class="page">
${head('CHU KÌ CON LẮC · BẪY · BÀI TOÁN MẪU')}
<h3><i>1</i>Con lắc lò xo nằm ngang; con lắc đơn</h3>${tag('3·1')}
<div class="fx"><div class="ten">Con lắc lò xo (lò xo nhẹ, bỏ ma sát)</div>
<div class="fxl">${m('\\omega=\\sqrt{\\dfrac km}\\qquad T=2\\pi\\sqrt{\\dfrac mk}\\qquad f=\\dfrac1{2\\pi}\\sqrt{\\dfrac km}')}</div></div>
<div class="tt-ly"><ul style="margin-top:0">
<li>${m('\\omega')}, ${m('T')}, ${m('f')} chỉ phụ thuộc ${m('m')} và ${m('k')}; không phụ thuộc biên độ hay cách kích thích.</li>
<li><b>Ví dụ:</b> ${u('k=40\\ \\mathrm{N/m}')}, ${u('m=200\\ \\mathrm g')}: ${m('\\omega\\approx14{,}1\\ \\mathrm{rad/s}')}, ${m('T\\approx0{,}444\\ \\mathrm s')}; kéo 4 cm hay 8 cm thì ${m('T')} vẫn vậy.</li>
<li><b>Thí nghiệm:</b> treo quả ${u('m=200\\ \\mathrm g')}, độ dãn ${u('\\Delta\\ell=4{,}9\\ \\mathrm{cm}')}, ${u('g=9{,}8\\ \\mathrm{m/s^2}')}: ${m('k=mg/\\Delta\\ell=40\\ \\mathrm{N/m}')}. Đặt nằm ngang, kéo ${u('A=8{,}0\\ \\mathrm{cm}')} rồi thả; tính ${Wt}, ${Wd} tại năm vạch:</li>
</ul></div>
<table class="gon"><tr><th>Vạch ${m('x')}</th><th>${m('0')}</th><th>${m('4{,}0')} cm</th><th>${m('A/\\sqrt2\\approx5{,}66')} cm</th><th>${m('A\\sqrt3/2\\approx6{,}93')} cm</th><th>${m('8{,}0')} cm</th></tr>
<tr><td>${Wt} (J)</td><td>0</td><td>0,032</td><td>0,064</td><td>0,096</td><td>0,128</td></tr>
<tr><td>${Wd} (J)</td><td>0,128</td><td>0,096</td><td>0,064</td><td>0,032</td><td>0</td></tr></table>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Rút ra:</b> bỏ ma sát thì ${m('W=0{,}128\\ \\mathrm J')} tại cả năm vạch; ${Wt}, ${Wd} chỉ đổi chỗ (bảng tính minh hoạ; kiểm thật phải đo ${m('v')} bằng cổng quang).</li>
<li><b>Con lắc đơn</b> (góc nhỏ): ${m('T=2\\pi\\sqrt{l/g}')}; cơ năng tỉ lệ với ${m('m')}, khác con lắc lò xo.</li>
</ul></div>
${ktn([5])}
<h3><i>2</i>Ba cái bẫy hay sập</h3>${tag('3·2')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“${W} lên xuống theo thời gian, ${W} phụ thuộc ${m('m')}.”</b> ${Wt}, ${Wd} đổi chỗ, còn ${W} nằm ngang. Thấy ${m('m')} trong ${m('\\tfrac12m\\omega^2A^2')} thì nhớ ${m('\\omega^2=k/m')}.</span></div>
<div class="trap"><span><b>“${Wt}, ${Wd} cùng chu kì với li độ.”</b> ${Wt} lên đỉnh ở cả hai biên: chu kì năng lượng là ${m('T/2')}.</span></div>
<div class="trap"><span><b>“${m('W_\\mathrm{d}=W_\\mathrm{t}')} khi ${m('x=\\pm A/2')}.”</b> ${Wt} tỉ lệ ${m('x^2')}: tại ${m('x=\\pm A/2')} thì ${m('W_\\mathrm{t}=W/4')}, ${m('W_\\mathrm{d}=3W_\\mathrm{t}')}.</span></div></div>
${ktn([6])}
<h3><i>3</i>Bài toán mẫu</h3>${tag('3·3')}
<div class="tt-ly"><div>
<p style="margin-top:0">Con lắc lò xo nằm ngang, ${u('k=40\\ \\mathrm{N/m}')}, ${u('m=200\\ \\mathrm g')}. Kéo vật lệch khỏi VTCB ${nw('8,0 cm')} rồi thả nhẹ, bỏ qua ma sát. Tính ${W}; ${Wt}, ${Wd} khi ${u('x=4{,}0\\ \\mathrm{cm}')}; li độ khi động năng bằng thế năng.</p>
<ul>
<li>Thả nhẹ nên ${u('A=0{,}080\\ \\mathrm m')}: ${m('W=\\tfrac12\\cdot40\\cdot0{,}080^2=0{,}128\\ \\mathrm J')}.</li>
<li>${m('W_\\mathrm{t}=\\tfrac12\\cdot40\\cdot0{,}040^2=0{,}032\\ \\mathrm J')}; ${m('W_\\mathrm{d}=W-W_\\mathrm{t}=0{,}096\\ \\mathrm J')}.</li>
<li>${m('W_\\mathrm{d}=W_\\mathrm{t}\\Rightarrow x=\\pm A/\\sqrt2\\approx\\pm5{,}66\\ \\mathrm{cm}')}, không phải ${m('A/2')}.</li>
</ul></div></div>
${ktn([7])}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot(`<b>1.</b> Mốc thế năng đặt ở đâu? Viết ${Wt}, ${Wd} theo li độ; mỗi đại lượng lớn nhất, bằng 0 ở đâu?`, 5)}
${cot(`<b>2.</b> ${Wt} và ${Wd} biến thiên với chu kì nào? Có cùng pha không?`, 3)}
${cot(`<b>3.</b> ${W} bằng gì? Cơ năng con lắc lò xo có phụ thuộc ${m('m')} không?`, 3)}
${cot(`<b>4.</b> Khi ${m('W_\\mathrm{d}=W_\\mathrm{t}')} và khi ${m('W_\\mathrm{d}=3W_\\mathrm{t}')} thì ${m('x')}, ${m('v')} bằng bao nhiêu?`, 4)}
${cot(`<b>5.</b> ${m('\\omega')}, ${m('T')}, ${m('f')} của con lắc lò xo? Có phụ thuộc ${m('A')} không?`, 3)}
${foot(4)}</section>
<section class="page trong">
${head('GHI CHÚ SAU BUỔI HỌC (TIẾP)')}
<div class="ghi-tu-do gian" data-gian="40">${lines(24)}</div>
${foot(5)}</section>

<!-- TRANG 6: BTVN, thử thách, PhET + video thí nghiệm -->
<section class="page">
${head('BÀI TẬP VỀ NHÀ · THỬ THÁCH')}
${K.btvn()}
<h3><i>2</i>Thử thách phân tầng</h3>
${thuThach([
    ['★', `Con lắc lò xo ${u('k=40\\ \\mathrm{N/m}')}, biên độ ${nw('8,0 cm')}. ${Wt} cực đại ở đâu, bằng bao nhiêu? Lúc đó tốc độ của vật bằng bao nhiêu?`, 2],
    ['★★', `Cùng con lắc, ${m('W_\\mathrm{d}=3W_\\mathrm{t}')} thì ${m('|x|')} bằng bao nhiêu? Mỗi chu kì có mấy lần như vậy?`, 2],
    ['★★★', `Cùng lò xo, cùng biên độ ${nw('8,0 cm')}, thay vật ${nw('200 g')} bằng vật ${nw('800 g')}. ${m('T')}, ${m('v_{\\max}')}, ${W} đổi thế nào? Vì sao ${m('W=\\tfrac12m\\omega^2A^2')} có ${m('m')} mà ${W} không đổi?`, 4],
  ])}
<h3><i>3</i>Mô phỏng và video thí nghiệm</h3>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm">${phet([['pendulum-lab', 'PhET: Con lắc', '<div class="nd2">Màn hình Năng lượng: kéo quả lắc lệch rồi thả. Ở đâu động năng lớn nhất? Tổng có đổi?</div>' + wl('Dự đoán:', 1) + wl('Thấy:', 2)],
    ['https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l11-conangdddh-01-20261127.mp4', 'Video: đo k, tính năng lượng', '<div class="nd2">Đoạn 8 → 4 cm và 4 → 0 cm: đoạn nào vật đi lâu hơn?</div>' + wl('Dự đoán:', 1) + wl('Thấy:', 2)]])}</div>
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Cơ năng, thế năng, động năng và tốc độ tại một li độ ★</h3>${tag('7·1')}
${vd('Phần II', `Một con lắc lò xo nằm ngang gồm lò xo nhẹ có độ cứng ${u('k=50\\ \\mathrm{N/m}')} và vật nhỏ khối lượng ${u('m=500\\ \\mathrm g')}. Kéo vật khỏi vị trí cân bằng ${nw('10 cm')} rồi thả nhẹ. Bỏ qua ma sát, mốc thế năng tại vị trí cân bằng.`
  + p2([`Cơ năng của con lắc bằng ${nw('0,25 J')}.`,
        `Khi vật ở li độ ${u('x=6{,}0\\ \\mathrm{cm}')}, thế năng của con lắc bằng ${nw('0,18 J')}.`,
        `Khi vật ở li độ ${u('x=6{,}0\\ \\mathrm{cm}')}, động năng của vật bằng ${nw('0,16 J')}.`,
        `Tốc độ của vật ở li độ ${u('x=6{,}0\\ \\mathrm{cm}')} bằng ${nw('0,80 m/s')}.`]), 3)}
${tl('Phần III', `Con lắc lò xo nằm ngang, ${u('k=100\\ \\mathrm{N/m}')}, vật ${u('m=1{,}0\\ \\mathrm{kg}')}, kéo vật lệch ${nw('4,0 cm')} rồi thả nhẹ, bỏ qua ma sát. Tốc độ của vật khi qua li độ ${u('x=-2{,}0\\ \\mathrm{cm}')} bằng bao nhiêu cm/s? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(2) + p3())}
<h3><i>2</i>Dạng 2 · Động năng bằng n lần thế năng ★★</h3>${tag('7·2')}
${vd('Phần I', `Một con lắc lò xo nằm ngang gồm vật nhỏ khối lượng ${u('m=250\\ \\mathrm g')} gắn với lò xo nhẹ có độ cứng ${u('k=25\\ \\mathrm{N/m}')}, dao động điều hoà với biên độ ${u('A=12\\ \\mathrm{cm}')}, bỏ qua ma sát. Khi động năng của vật gấp 8 lần thế năng, vật cách vị trí cân bằng một đoạn`
  + p1([nw('1,5 cm.'), nw('4,0 cm.'), nw('4,2 cm.'), nw('11,3 cm.')]), 2)}
${tl('Phần I', `Con lắc lò xo nằm ngang, ${u('k=100\\ \\mathrm{N/m}')}, ${u('m=400\\ \\mathrm g')}, biên độ ${nw('10 cm')}, bỏ qua ma sát. Khi động năng bằng 3 lần thế năng, vật cách vị trí cân bằng một đoạn`
  + p1([nw('2,5 cm.'), nw('5,0 cm.'), nw('5,8 cm.'), nw('8,7 cm.')]), lines(1) + chon())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Biết li độ và tốc độ cùng lúc: tìm cơ năng, biên độ ★★</h3>${tag('8·1')}
${vd('Phần III', `Một con lắc lò xo nằm ngang gồm vật nhỏ khối lượng ${u('m=250\\ \\mathrm g')} và lò xo nhẹ có độ cứng ${u('k=25\\ \\mathrm{N/m}')}, dao động điều hoà, bỏ qua ma sát. Khi vật có li độ ${u('x=3{,}0\\ \\mathrm{cm}')} thì tốc độ của nó là ${nw('40 cm/s')}. Biên độ dao động bằng bao nhiêu cm?`, 3)}
${tl('Phần III', `Con lắc lò xo nằm ngang, ${u('m=400\\ \\mathrm g')}, ${u('k=40\\ \\mathrm{N/m}')}, bỏ qua ma sát. Khi vật ở li độ ${u('x=-6{,}0\\ \\mathrm{cm}')} thì tốc độ của vật là ${nw('80 cm/s')}. Tốc độ cực đại của vật bằng bao nhiêu cm/s?`, lines(3) + p3())}
<h3><i>4</i>Dạng 4 · Chu kì của năng lượng; động năng theo thời gian ★★★</h3>${tag('8·2')}
${vd('Phần II', `Một con lắc lò xo nằm ngang gồm vật nhỏ khối lượng ${u('m=100\\ \\mathrm g')} và lò xo nhẹ có độ cứng ${u('k=40\\ \\mathrm{N/m}')}. Kéo vật tới li độ ${u('A=5{,}0\\ \\mathrm{cm}')} rồi thả nhẹ lúc ${m('t=0')}. Bỏ qua ma sát; lấy ${u('\\pi=3{,}14')}.`
  + p2([`Chu kì dao động của vật bằng ${nw('0,314 s')}.`,
        `Thế năng của con lắc biến thiên tuần hoàn với chu kì ${nw('0,628 s')}.`,
        `Khoảng thời gian ngắn nhất giữa hai lần liên tiếp động năng bằng thế năng là ${nw('0,0785 s')}.`,
        `Tại thời điểm ${m('t=T/6')}, động năng của vật bằng ${nw('0,0125 J')}.`]), 3)}
${tl('Phần III', `Con lắc lò xo nằm ngang, ${u('m=400\\ \\mathrm g')}, ${u('k=100\\ \\mathrm{N/m}')}, dao động điều hoà, bỏ qua ma sát; lấy ${u('\\pi=3{,}14')}. Thế năng của con lắc biến thiên tuần hoàn với chu kì bằng bao nhiêu giây? <i>(Kết quả làm tròn đến chữ số hàng phần trăm.)</i>`, lines(2) + p3())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · Đọc đồ thị động năng theo li độ ★★★</h3>${tag('9·1')}
<div class="fig-side" style="grid-template-columns:1fr 42mm">${vd('Phần II', `Một con lắc lò xo nằm ngang gồm vật nhỏ khối lượng ${u('m=500\\ \\mathrm g')} dao động điều hoà, bỏ qua ma sát. Đồ thị bên biểu diễn động năng ${Wd} (J) của vật theo li độ ${m('x')} (cm).`
  + p2([`Cơ năng của con lắc bằng ${nw('0,040 J')}.`,
        `Độ cứng của lò xo bằng ${nw('25 N/m')}.`,
        `Tốc độ cực đại của vật bằng ${nw('0,40 m/s')}.`,
        `Động năng bằng ${nw('0,030 J')} khi vật ở li độ ${m('x=\\pm3{,}0\\ \\mathrm{cm}')}.`]), 3)}${H.d5tt('')}</div>
${tl('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>Con lắc lò xo nằm ngang, vật ${u('m=200\\ \\mathrm g')}, bỏ qua ma sát. Đồ thị bên biểu diễn động năng ${Wd} (J) theo li độ ${m('x')} (cm). Tốc độ cực đại của vật bằng bao nhiêu m/s? <i>(Kết quả làm tròn đến chữ số hàng phần trăm.)</i></div>${H.t5att('')}</div>`, lines(2) + p3())}
<h3><i>6</i>Bài tổng hợp: con lắc lò xo thả từ biên</h3>${tag('9·2')}
${tl('Phần II · gộp dạng 1–4', `Một con lắc lò xo nằm ngang gồm lò xo nhẹ có độ cứng ${u('k=40\\ \\mathrm{N/m}')} và vật nhỏ ${u('m=100\\ \\mathrm g')}. Kéo vật lệch khỏi vị trí cân bằng ${nw('6,0 cm')} rồi thả nhẹ; bỏ qua ma sát, mốc thế năng tại vị trí cân bằng.`
  + p2([`Cơ năng của con lắc bằng ${nw('0,072 J')}.`,
        `Khi vật qua li độ ${u('x=3{,}0\\ \\mathrm{cm}')}, động năng bằng thế năng.`,
        `Tốc độ của vật khi qua li độ ${u('x=3{,}0\\ \\mathrm{cm}')} xấp xỉ ${nw('1,04 m/s')}.`,
        'Động năng của vật biến thiên tuần hoàn với tần số bằng tần số dao động của vật.']), lines(3))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: 34,6 &nbsp;|&nbsp; D2: B &nbsp;|&nbsp; D3: 100 &nbsp;|&nbsp; D4: 0,20 &nbsp;|&nbsp; D5: 0,95 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Sai · c) Đúng · d) Sai</div>
${foot(9)}</section>`;
};
