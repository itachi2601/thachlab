// Bố cục TÓM TẮT cho ruột tập VL12 Bài 15 web · Một số ứng dụng của cảm ứng điện từ (lesson 126) — theo mẫu bai14-tomtat.mjs (bài 17 VL12)
// và tt-l12-c3-bai12/13.mjs, brief BRIEF-tom-tat.md. Số bài in ở tiêu đề theo SGK KNTT (Bài 18, docs/ra-soat-sgk-2026-12-17/L12-B.md);
// khoiTao bai: TOM_TAT ? 18 : 15. Thêm "không cần hộp cộng hưởng" (SGK hỏi, rà soát ghi thiếu nhẹ); số liệu con lắc tấm nhôm ghi "minh hoạ".
// Nguồn: content/lesson-samples/l12-ung-dung-cam-ung-dien-tu/theory.src.html + scripts/data/bai-tap-mau/126.json (4 dạng). Hình: hinh-l12-c3-bai15.mjs (dùng lại).
// Kiểm tra nhanh: câu 1–6 chép tl-quiz của bài; không in đáp án. Bài không có PhET → QR mở hai clip thí nghiệm dựng lại của bài (lesson-clips).
// Đáp số tự làm / tổng hợp tính bằng Python 18/12/2026:
//   D1 0,33 (5000 · 0,40 µWb · 2 · 82 Hz = 0,328 V) · D2 70 (U2 = 15 · 18/30 = 9,0 V; 6,3/9,0 = 70 %) · D3 D (sạc không dây là cảm ứng giữa hai cuộn, không dùng dòng Foucault)
//   · D4 87,5 (Q = 2 · 4200 · 75 = 630 kJ; A = 2000 · 360 = 720 kJ) · tổng hợp Đ S Đ Đ (U2 = 10 · 10/20 = 5,0 V; 4,6/5,0 = 92 %).
//   Ví dụ (không in đáp án): D1 S Đ Đ Đ (Δt = 1/220 s ≈ 4,5 ms; |e| = 6000 · 0,30·10⁻⁶ · 220 = 0,396 V) · D2 B (U2 = 8,0 V; 7,2/8,0 = 90 %)
//   · D3 S Đ Đ S · D4 236 (Q = 1,2 · 4200 · 75 = 378 kJ; Pích = 1600 W; t = 236,25 s).
//   Bài toán mẫu (theo web): U2 = 9,0 V, lệch 6,7 %; d = 2 cm: 65,6 %; t = 3600/8 = 450 s. Thử thách (theo web): 6 V · phanh điện từ · lá thép.
import { hinhL12c3b15 as H } from './hinh-l12-c3-bai15.mjs';

export const traTT = 'ghi ta 1·1 · loa 1·2 · sạc không dây 2·1 · khe hở 2·2 · Foucault 2·3 · con lắc 3·1 · bếp từ 3·2 · bẫy 3·3 · bài mẫu 3·4 · dạng 1–2 → 7·1 · dạng 3–4 → 8·1';

export const tomTat = (K, T) => {
  const { m, head, foot, tag, off } = K;
  const { tl, p1, p2, p3, chon, vd, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const P = (n) => n + off;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const u = (s, d) => nw(m(`${s}\\ \\mathrm{${d}}`));
  const muWb = (s) => nw(m(`${s}\\ \\mu\\mathrm{Wb}`));
  const dC = (s) => nw(`${s}&nbsp;°C`);
  const cN = nw(m('c=4\\,200\\ \\mathrm{J/(kg\\cdot K)}'));
  const DN = nw(m('D=1\\,000\\ \\mathrm{kg/m^3}'));
  const fsd = (w, txt, fig) => `<div class="fig-side" style="grid-template-columns:1fr ${w}mm"><div>${txt}</div>${fig}</div>`;
  const gi = (n, html) => html.replace('class="mau gian"', `class="mau gian" data-gian="${n}"`);
  const gT = (html) => html.replace('class="tl gian"', 'class="tl gian" data-gian="16"');
  const CLIP = 'https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/';
  const KTN = {
    1: { de: 'Dây thép của đàn ghi ta điện dao động trên cuộn dây cảm ứng. Trong cuộn dây có gì?', ops: ['Không có dòng điện, vì cuộn dây đứng yên.', 'Dòng điện chỉ có khi dây chạm vào cuộn dây.', 'Dòng điện không đổi, vì dây luôn bị nam châm hút.', 'Dòng điện cảm ứng cùng tần số với dao động của dây.'], doc: true },
    2: { de: `${m('N_1=200')} vòng, ${m('N_2=150')} vòng, ${u('U_1=12', 'V')}; coi hai cuộn ghép lí tưởng thì điện áp thứ cấp là`, ops: [u('16', 'V'), u('9{,}0', 'V'), u('12', 'V'), u('3', 'V')] },
    3: { de: 'Tấm nhôm liền khối dao động giữa hai cực nam châm tắt rất nhanh; thay bằng tấm có rãnh xẻ thì lâu hơn. Vì sao?', ops: ['Rãnh cắt đường dòng xoáy, điện trở tăng nên lực hãm yếu.', 'Tấm có rãnh nhẹ hơn nên lực hãm tác dụng lên nó yếu.', 'Rãnh làm phần lớn tấm nhôm ra khỏi vùng từ trường.', 'Rãnh làm tấm dẫn điện tốt hơn nên dòng xoáy mạnh hơn.'], doc: true },
    4: { de: 'Về thí nghiệm đo hiệu suất bếp từ ở trên, phát biểu nào <b>sai</b>?', ops: ['Cùng 120&nbsp;s, nước trên bếp từ nóng hơn trên bếp điện trở.', 'Kết quả ủng hộ giả thuyết: nhiệt sinh ngay trong đáy nồi.', 'Từ trường không đổi cũng sinh được dòng xoáy trong đáy nồi.', 'Phép đo không tách được nhiệt nồi giữ và nhiệt mất ra ngoài.'], doc: true },
    5: { de: 'Trường hợp nào sau đây xuất hiện dòng điện Foucault trong một tấm kim loại?', ops: ['Tấm nhôm đặt yên giữa hai cực nam châm đứng yên.', 'Tấm nhôm có hai đầu nối với hai cực viên pin.', 'Tấm nhôm đặt trong lò nướng đang nóng đỏ.', 'Tấm nhôm rơi qua khe giữa hai cực nam châm.'], doc: true },
    6: { de: `Máy biến áp của bộ sạc: sơ cấp 600 vòng nối ${u('220', 'V')}, thứ cấp 150 vòng. Coi gần đúng lí tưởng, ${m('U_2')} là`, ops: [u('55', 'V'), u('880', 'V'), u('165', 'V'), u('220', 'V')] },
  };
  const ktn = ktnTu(KTN);

  return `
<!-- TRANG 1: mục tiêu, dự đoán, đàn ghi ta điện, thí nghiệm loa + dây rung -->
<section class="page">
${head('BÀI 18 · MỘT SỐ ỨNG DỤNG CỦA CẢM ỨNG ĐIỆN TỪ', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Chỉ ra cảm ứng điện từ trong <b>đàn ghi ta điện</b>, <b>sạc không dây</b>, <b>bếp từ</b>, <b>phanh điện từ</b></div>
<div style="margin:.3mm 0"><span class="ck"></span>Nêu <b>dòng điện Foucault</b> là gì, hai tác dụng của nó và cách giảm dòng có hại</div>
<div style="margin:.3mm 0"><span class="ck"></span>Tính điện áp sạc không dây bằng tỉ số vòng dây; tính nhiệt lượng, hiệu suất bếp từ</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 44mm"><div>
<p style="margin:0 0 1mm">Bếp từ không lửa, không mâm nóng đỏ, vậy mà nồi gang chỉ vài phút đã sôi. Trong bếp từ, cái gì nóng lên trước tiên?</p>
<div class="opt"><span class="b">A</span><span>Mặt kính, rồi dẫn nhiệt sang đáy nồi</span></div>
<div class="opt"><span class="b">B</span><span>Đáy nồi, do cọ xát với mặt kính</span></div>
<div class="opt"><span class="b">C</span><span>Đáy nồi, do dòng cảm ứng toả nhiệt</span></div>
<div class="opt"><span class="b">D</span><span>Cuộn dây, rồi chiếu hồng ngoại vào nồi</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.bepTu()}</div>
<h3><i>3</i>Đàn ghi ta điện: dao động thành dòng điện</h3>${tag('1·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li>Dây thép nằm ngay trên nam châm có quấn cuộn dây, gọi là <b>bộ cảm ứng</b>.</li>
<li>Dây bị nam châm từ hoá. Dây dao động làm từ thông qua cuộn dây biến thiên, nên trong cuộn có dòng điện cảm ứng cùng tần số với dao động của dây.</li>
</ul></div>${H.pickup()}</div>
<div class="tt-ly">
<div class="fx"><div class="ten">Suất điện động cảm ứng trong cuộn dây</div>
<div class="fxl">${m('e_c=-N\\dfrac{\\Delta\\Phi}{\\Delta t}')}</div>
<ul class="dn"><li><span class="ky">${m('e_c')}</span><span>suất điện động cảm ứng (V)</span></li><li><span class="ky">${m('N')}</span><span>số vòng dây</span></li><li><span class="ky">${m('\\Delta\\Phi')}</span><span>độ biến thiên từ thông qua <b>một</b> vòng dây (Wb)</span></li><li><span class="ky">${m('\\Delta t')}</span><span>khoảng thời gian (s)</span></li></ul></div>
<ul>
<li>Dấu “−” thể hiện định luật Lenz. Điều kiện áp dụng: từ thông qua mọi vòng dây như nhau.</li>
</ul><ul>
<li><b>Ví dụ:</b> ${nw(m('N=1\\,000'))} vòng, mỗi vòng đổi ${u('10^{-7}', 'Wb')} trong ${u('10^{-3}', 's')} thì ${u('|e_c|=0{,}1', 'V')}: rất nhỏ, phải qua máy tăng âm rồi mới ra loa.</li>
</ul><ul>
<li>Tiếng phát ra từ loa, nên đàn ghi ta điện không cần hộp cộng hưởng như đàn ghi ta thường.</li>
</ul></div>
<h3><i>4</i>Thí nghiệm: nam châm, cuộn dây và loa · dây thép rung</h3>${tag('1·2')}
<div class="tt-ly"><ul>
<li><b>Làm:</b> nối cuộn dây 500 vòng với loa nhỏ qua bộ khuếch đại. Đưa nam châm vào cuộn chậm, rồi nhanh; rút ra nhanh; cuối cùng giữ yên trong cuộn.</li>
<li><b>Thấy:</b> đưa vào chậm, loa kêu khẽ; nhanh thì kêu rõ; giữ yên, loa im. <b>Rút ra:</b> chỉ có dòng khi từ thông qua cuộn đổi; nam châm nằm yên thì ${m('e_c=0')}.</li>
<li><b>Dây thép rung</b> trên nam châm có cuộn dây nối điện kế: kim rung đúng nhịp dây, dây tắt thì kim đứng yên. Dao động cơ đã thành dòng cảm ứng cùng tần số.</li>
</ul></div>
${ktn([1])}
${foot(1)}</section>

<!-- TRANG 2: sạc không dây, thí nghiệm khe hở, dòng Foucault -->
<section class="page">
${head('SẠC KHÔNG DÂY · DÒNG ĐIỆN XOÁY')}
<h3><i>1</i>Sạc không dây: một máy biến áp không lõi</h3>${tag('2·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li>Đế sạc có <b>cuộn sơ cấp</b> nối dòng điện xoay chiều; sau lưng điện thoại là <b>cuộn thứ cấp</b> nối pin. Hai cuộn không chạm nhau.</li>
<li>Từ trường biến thiên của cuộn sơ cấp sinh suất điện động cảm ứng trong cuộn thứ cấp. Dòng một chiều không đổi không sạc được, vì từ thông qua cuộn thứ cấp không đổi.</li>
</ul></div>${H.sacKhongDay()}</div>
<div class="tt-ly">
<div class="fx"><div class="ten">Máy biến áp lí tưởng</div>
<div class="fxl">${m('\\dfrac{U_2}{U_1}=\\dfrac{N_2}{N_1}')}</div>
<ul class="dn"><li><span class="ky">${m('U_1,\\ U_2')}</span><span>điện áp hiệu dụng ở cuộn sơ cấp, thứ cấp (V)</span></li><li><span class="ky">${m('N_1,\\ N_2')}</span><span>số vòng dây của cuộn sơ cấp, thứ cấp</span></li></ul></div>
</div>
<div class="tt-ly"><ul>
<li>Điều kiện áp dụng: bỏ qua điện trở cuộn dây và hao phí; mọi đường sức của cuộn sơ cấp đều qua cuộn thứ cấp.</li>
<li>Không có lõi sắt chung nên nhiều <b>từ thông rò</b> (không qua cuộn thứ cấp), hiệu suất thấp hơn máy biến áp có lõi.</li>
</ul></div>
<h3><i>2</i>Thí nghiệm: điện áp thứ cấp theo khoảng cách</h3>${tag('2·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Làm:</b> quấn cuộn sơ cấp 200 vòng và cuộn thứ cấp 150 vòng trên hai ống nhựa cùng đường kính, đặt đồng trục. Nối cuộn sơ cấp với nguồn xoay chiều ${u('U_1=12', 'V')}, cuộn thứ cấp với vôn kế xoay chiều; chèn lần lượt 1, 2, 3, 4 tấm bìa dày 1&nbsp;cm vào giữa hai cuộn.</li>
</ul></div>${H.uTheoD()}</div>
<div class="tt-ly">
<table class="gon"><tr><th>${m('d')} (cm)</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th></tr>
<tr><td>${m('U_2')} đo (V)</td><td>8,4</td><td>7,1</td><td>5,9</td><td>4,8</td><td>3,9</td></tr></table>
<div class="hint">Số liệu minh hoạ, không phải số đo thật.</div>
<ul>
<li><b>Rút ra:</b> khe hở càng lớn, từ thông rò càng nhiều, ${m('U_2')} càng nhỏ; vì vậy sạc không dây phải đặt áp sát.</li>
<li>Lí tưởng ${nw(m('U_2=9{,}0\\ \\mathrm V'))}, đo áp sát chỉ ${nw(m('8{,}4\\pm0{,}1\\ \\mathrm V'))}: độ lệch có thật, do từ thông rò và điện trở cuộn dây.</li>
</ul></div>
${ktn([2])}
<h3><i>3</i>Dòng điện Foucault: dòng xoáy trong khối kim loại</h3>${tag('2·3')}
<div class="tt-ly"><ul>
<li><b>Dòng điện Foucault</b> (dòng xoáy) là dòng cảm ứng sinh ra trong lòng khối vật dẫn chuyển động trong từ trường, hoặc nằm trong từ trường biến thiên.</li>
<li>Dòng khép kín trong khối; cường độ lớn vì điện trở của khối nhỏ.</li>
</ul>
<div class="chot"><b>Hai tác dụng đi cùng nhau:</b> lực hãm điện từ (Lenz: chống lại chuyển động) và toả nhiệt Joule ${m('Q=I^2Rt')}.</div>
<ul>
<li><b>Có lợi:</b> bếp từ, nồi cơm cảm ứng (toả nhiệt); phanh điện từ của xe tải, tàu hoả; đĩa nhôm công tơ điện bị hãm (lực hãm).</li>
</ul><ul>
<li><b>Có hại:</b> làm nóng lõi máy biến áp, lõi động cơ, mất năng lượng. Cách giảm: ghép lõi từ các lá thép mỏng sơn cách điện.</li>
</ul></div>
${foot(2)}</section>

<!-- TRANG 3: thí nghiệm Foucault, bếp từ, bẫy, bài toán mẫu -->
<section class="page">
${head('THÍ NGHIỆM DÒNG ĐIỆN XOÁY · BẾP TỪ')}
<h3><i>1</i>Thí nghiệm: con lắc tấm nhôm · nam châm rơi trong ống đồng</h3>${tag('3·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 42mm"><div><ul style="margin-top:0">
<li><b>Làm:</b> treo tấm nhôm ${nw('100 × 60 × 3&nbsp;mm')} bằng hai dây dài 40&nbsp;cm cho dao động như con lắc; đếm số lần tấm qua vị trí thấp nhất tới khi tắt hẳn.</li>
</ul></div>${H.conLac()}</div>
<div class="tt-ly">
<table class="gon"><tr><th>Trường hợp</th><th>Số lần qua</th><th>Thời gian (s)</th></tr>
<tr><td>Không nam châm</td><td>42</td><td>27</td></tr>
<tr><td>Tấm liền khối, có nam châm</td><td>6</td><td>3,8</td></tr>
<tr><td>Tấm xẻ rãnh, có nam châm</td><td>21</td><td>13,3</td></tr></table>
<div class="hint">Số liệu minh hoạ, không phải số đo thật.</div></div>
<div class="tt-ly"><ul>
<li><b>Rút ra:</b> có nam châm, tấm liền khối tắt nhanh nhất; tấm xẻ rãnh dao động lâu hơn nhiều. Rãnh xẻ cắt các đường dòng Foucault, điện trở mạch dòng tăng, dòng nhỏ đi nên lực hãm yếu hẳn.</li>
</ul><ul>
<li><b>Ống đồng:</b> nam châm rơi qua ống nhựa mất khoảng 0,25&nbsp;s, qua ống đồng cùng cỡ khoảng 1,9&nbsp;s. Dòng Foucault trong thành ống đồng sinh lực từ chống lại chuyển động rơi. Đồng không hút nam châm: để yên sát nhau thì không có lực.</li>
</ul></div>
${ktn([3])}
<h3><i>2</i>Bếp từ: đun nóng không cần ngọn lửa</h3>${tag('3·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li>Cuộn dây dưới mặt kính cách điện được nuôi bằng dòng xoay chiều tần số cao (20–30&nbsp;kHz).</li>
<li>Từ thông qua đáy nồi biến thiên nhanh, sinh dòng Foucault trong đáy nồi; dòng này toả nhiệt Joule.</li>
<li>Nhiệt sinh ngay trong đáy nồi; mặt kính chỉ ấm do nồi truyền xuống.</li>
</ul></div>${H.bepCat()}</div>
<div class="tt-ly"><ul>
<li><b>Đo hiệu suất:</b> cùng nồi thép có nắp, 1,0&nbsp;kg nước, đun ${u('\\tau=120', 's')}; ${nw(m('c=4\\,180\\ \\mathrm{J/(kg\\cdot K)}'))}; ${m('H=\\dfrac{mc\\Delta t}{P\\tau}')}. Tự tính ô ${m('H')} của bếp từ rồi so với bếp điện trở.</li>
</ul>
<table class="gon"><tr><th>Bếp</th><th>${m('P')} đo (W)</th><th>Nước (°C)</th><th>Mặt bếp (°C)</th><th>${m('H')}</th></tr>
<tr><td>Bếp từ</td><td>1&nbsp;950</td><td>${nw('25,0 → 72,6')}</td><td>38</td><td>……</td></tr>
<tr><td>Bếp điện trở</td><td>1&nbsp;980</td><td>${nw('25,0 → 60,2')}</td><td>260</td><td>0,62</td></tr></table>
<div class="hint">Số liệu minh hoạ, không phải số đo thật.</div>
<ul>
<li><b>Rút ra:</b> bếp từ hiệu suất cao hơn, mặt bếp mát hơn hẳn: nhiệt sinh trong đáy nồi.</li>
</ul></div>
${ktn([4])}
<h3><i>3</i>Ba cái bẫy hay sập</h3>${tag('3·3')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Bếp từ truyền nhiệt từ mặt bếp sang nồi.”</b> Bếp từ không có mâm nóng. Dùng nồi đáy nhiễm từ (gang, thép); nồi nhôm có dòng xoáy nhưng toả nhiệt rất ít.</span></div>
<div class="trap"><span><b>“Cứ ở trong từ trường là có dòng Foucault.”</b> Điều kiện là từ thông qua khối <b>biến thiên</b>: tấm nhôm đứng yên cạnh nam châm đứng yên không có dòng.</span></div>
<div class="trap"><span><b>“Phanh điện từ dừng được xe ở mọi tốc độ.”</b> Dòng Foucault và lực hãm tỉ lệ với tốc độ, nên yếu dần khi xe chậm; dừng hẳn, giữ xe trên dốc là việc của phanh ma sát.</span></div></div>
${ktn([5])}
<h3><i>4</i>Bài toán mẫu: đế sạc không dây của điện thoại</h3>${tag('3·4')}
<div class="tt-ly"><p style="margin:0 0 1mm">Đế sạc: cuộn sơ cấp ${m('N_1=200')} vòng nối nguồn xoay chiều ${u('U_1=12', 'V')}; cuộn sau lưng điện thoại ${m('N_2=150')} vòng. Áp sát, vôn kế (±0,1&nbsp;V) chỉ ${u('8{,}4', 'V')}; kê bìa thì số đo như bảng ở mục Sạc không dây. <b>a)</b> Coi hai cuộn ghép lí tưởng, ${m('U_2')} bằng bao nhiêu? Số đo lệch mấy phần trăm? <b>b)</b> Ở ${u('d=2', 'cm')}, điện áp còn mấy phần trăm so với lí tưởng? <b>c)</b> Pin cần nhận ${u('3\\,600', 'J')}, công suất nạp ${u('8', 'W')}. Nạp đầy mất bao lâu?</p>
<ul>
<li><b>Lời giải:</b> a) ${nw(m('U_2=U_1\\dfrac{N_2}{N_1}=12\\cdot\\dfrac{150}{200}=9{,}0\\ \\mathrm V'))}; độ lệch ${nw(m('\\dfrac{9{,}0-8{,}4}{9{,}0}\\approx6{,}7\\ \\%'))}.</li>
<li>b) ${nw(m('\\dfrac{5{,}9}{9{,}0}\\approx65{,}6\\ \\%'))}: khe càng rộng, từ thông rò càng nhiều.</li>
<li>c) ${nw(m('t=\\dfrac{A}{P}=\\dfrac{3\\,600}{8}=450\\ \\mathrm s=7{,}5'))}&nbsp;phút.</li>
</ul></div>
${ktn([6])}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Dây đàn thép dao động thành dòng điện thế nào? Vì sao không cần hộp cộng hưởng?', 4)}
${cot('<b>2.</b> Sạc không dây theo nguyên lí nào? Vì sao phải đặt áp sát?', 4)}
${cot('<b>3.</b> Dòng Foucault là gì? Hai tác dụng của nó?', 3)}
${cot('<b>4.</b> Bếp từ làm nóng nồi ở đâu, nhờ đâu? Vì sao phải dùng nồi đáy nhiễm từ?', 4)}
${cot('<b>5.</b> Vì sao lõi máy biến áp ghép từ lá thép mỏng cách điện? Vì sao xe vẫn cần phanh ma sát?', 4)}
${foot(4)}</section>
<section class="page trong">
${head('GHI CHÚ SAU BUỔI HỌC (TIẾP)')}
<div class="ghi-tu-do gian" data-gian="40">${lines(24)}</div>
${foot(5)}</section>

<!-- TRANG 6: BTVN, thử thách, video thí nghiệm (bài không có PhET) -->
<section class="page">
${head('BÀI TẬP VỀ NHÀ · THỬ THÁCH')}
${K.btvn()}
<h3><i>2</i>Thử thách phân tầng</h3>
${thuThach([
    ['★', `Sơ cấp 100 vòng nối ${u('24', 'V')}, thứ cấp 25 vòng. Coi máy biến áp lí tưởng, ${m('U_2')} bằng bao nhiêu?`, 2],
    ['★★', 'Vì sao phanh điện từ hãm yếu hẳn khi xe chạy chậm?', 3],
    ['★★★', 'Vì sao lõi máy biến áp ghép từ nhiều lá thép mỏng sơn cách điện mà không đúc đặc? Ở tần số rất cao, lõi thường làm bằng vật liệu gì?', 4],
  ])}
<h3><i>3</i>Video thí nghiệm của bài</h3>
${phet([
    [CLIP + 'tn-l12-udcamung-02-20261126.mp4', 'Hai cuộn dây cạnh nhau: bật, giữ, ngắt K (50 giây)',
      '<div class="nd2">Cuộn 1 nối pin qua khoá K; cuộn 2 sát bên, nối điện kế. Kim điện kế ở cuộn 2 lúc bật, lúc giữ đóng, lúc ngắt K?</div>' + wl('Dự đoán:', 1) + wl('Thấy:', 1)],
    [CLIP + 'tn-l12-udcamung-03-20261126.mp4', 'Nam châm rơi trong ống nhựa và ống đồng (50 giây)',
      '<div class="nd2">Hai ống cùng dài, cùng đường kính trong. Thời gian rơi qua hai ống khác nhau thế nào?</div>' + wl('Dự đoán:', 1) + wl('Thấy:', 1)],
  ])}
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT (B3–B11, E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Đàn ghi ta điện: suất điện động cảm ứng trung bình ★</h3>${tag('7·1')}
${vd('Phần II', fsd(44, `Dây La của đàn ghi ta điện dao động với tần số ${u('110', 'Hz')} ngay trên bộ cảm ứng: nam châm quấn cuộn dây ${nw('6&nbsp;000')} vòng, nối máy tăng âm. Dây không chạm cuộn dây, cuộn dây đứng yên. Trong mỗi nửa chu kì dao động của dây, từ thông qua mỗi vòng biến thiên ${muWb('0{,}30')} ${nw('(' + m('1\\ \\mu\\mathrm{Wb}=10^{-6}\\ \\mathrm{Wb}') + ')')}.`, H.pickup('Cuộn dây đứng yên, dây thép rung.'))
  + p2(['Vì cuộn dây đứng yên nên trong cuộn dây không có dòng điện cảm ứng.',
        `Dòng điện cảm ứng trong cuộn dây có tần số ${u('110', 'Hz')}.`,
        `Thời gian nửa chu kì dao động của dây khoảng ${u('4{,}5', 'ms')}.`,
        `Độ lớn suất điện động cảm ứng trung bình trong nửa chu kì đó khoảng ${u('0{,}40', 'V')}.`]), 4)}
${tl('Phần III', `Dây Mi của đàn ghi ta điện dao động với tần số ${u('82', 'Hz')} trên bộ cảm ứng có cuộn dây ${nw('5&nbsp;000')} vòng đứng yên. Trong mỗi nửa chu kì, từ thông qua mỗi vòng biến thiên ${muWb('0{,}40')} ${nw('(' + m('1\\ \\mu\\mathrm{Wb}=10^{-6}\\ \\mathrm{Wb}') + ')')}. Độ lớn suất điện động cảm ứng trung bình trong nửa chu kì đó là bao nhiêu vôn? <i>(Kết quả làm tròn đến chữ số hàng phần trăm.)</i>`, lines(4) + p3())}
<h3><i>2</i>Dạng 2 · Sạc không dây: điện áp lí tưởng và số đo ★★</h3>${tag('7·2')}
${gi(8, vd('Phần I', `Đế sạc không dây có cuộn sơ cấp ${m('N_1=24')} vòng nối nguồn xoay chiều có điện áp hiệu dụng ${u('U_1=12', 'V')}; cuộn thứ cấp sau lưng điện thoại có ${m('N_2=16')} vòng; hai cuộn đồng trục, không có lõi sắt chung. Áp sát, vôn kế xoay chiều nối hai đầu cuộn thứ cấp chỉ ${u('7{,}2', 'V')}. Số đo này bằng bao nhiêu phần trăm điện áp thứ cấp khi coi hai cuộn ghép lí tưởng?`
  + p1([`${nw('60&nbsp;%')}`, `${nw('90&nbsp;%')}`, `${nw('67&nbsp;%')}`, `${nw('111&nbsp;%')}`]), 3))}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
${tl('Phần III', `Đế sạc không dây: cuộn sơ cấp ${m('N_1=30')} vòng nối điện áp xoay chiều hiệu dụng ${u('U_1=15', 'V')}, cuộn thứ cấp ${m('N_2=18')} vòng, không có lõi sắt chung. Kê một tấm bìa dày 1&nbsp;cm vào giữa hai cuộn, vôn kế xoay chiều nối cuộn thứ cấp chỉ ${u('6{,}3', 'V')}. Số đo này bằng bao nhiêu phần trăm điện áp thứ cấp khi coi hai cuộn ghép lí tưởng?`, lines(3) + p3())}
<h3><i>3</i>Dạng 3 · Dòng Foucault: điều kiện xuất hiện, lực hãm, toả nhiệt ★★</h3>${tag('8·1')}
${vd('Phần II', fsd(44, `Một tấm nhôm liền khối ${nw('100 × 60 × 3&nbsp;mm')} rơi theo phương thẳng đứng qua khe giữa hai cực của một nam châm mạnh; mặt tấm vuông góc với đường sức từ. Bỏ qua lực cản không khí.`, H.tamRoi('Tấm nhôm rơi qua khe hai cực.'))
  + p2(['Nếu tấm nhôm nằm yên giữa hai cực của nam châm đứng yên thì trong tấm vẫn có dòng điện Foucault.',
        'Khi rơi qua khe, tấm nhôm rơi chậm hơn so với khi rơi tự do không có nam châm.',
        'Phần cơ năng tấm nhôm mất đi khi rơi qua khe đã chuyển thành nhiệt năng.',
        'Thay bằng tấm nhôm cùng cỡ có xẻ vài rãnh song song thì tấm rơi qua khe chậm hơn tấm liền khối.']), 4)}
${tl('Phần I', 'Thiết bị nào sau đây <b>không</b> hoạt động dựa trên tác dụng của dòng điện Foucault?'
  + p1(['Bếp từ đun nóng nồi gang.', 'Phanh điện từ của xe tải nặng.', 'Đĩa nhôm của công tơ điện bị hãm khi quay giữa hai cực nam châm.', 'Đế sạc không dây sạc pin cho điện thoại.'], true), chon())}
<h3><i>4</i>Dạng 4 · Bếp từ: nhiệt lượng, hiệu suất, thời gian đun ★★★</h3>${tag('8·2')}
${vd('Phần III', fsd(44, `Bếp từ ghi ${u('2\\,000', 'W')} (công suất điện tiêu thụ), hiệu suất ${nw('80&nbsp;%')} (tỉ số giữa nhiệt lượng nước nhận được và điện năng bếp tiêu thụ). Dùng nồi gang đun ${nw('1,2&nbsp;lít')} nước từ ${dC('25')} đến sôi (${dC('100')}). Cho ${DN}, ${cN}. Thời gian đun sôi nước là bao nhiêu giây? <i>(Kết quả làm tròn đến hàng đơn vị.)</i>`, H.bepCat('Nồi gang đặt trên bếp từ.')), 5)}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
${tl('Phần III', `Bếp từ ghi ${u('2\\,000', 'W')} (công suất điện tiêu thụ) đun ${nw('2,0&nbsp;lít')} nước từ ${dC('25')} đến sôi (${dC('100')}) hết ${nw('6,0&nbsp;phút')}. Cho ${DN}, ${cN}. Hiệu suất của bếp là bao nhiêu phần trăm? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(4) + p3())}
<h3><i>5</i>Bài tổng hợp: đế sạc không dây</h3>${tag('9·1')}
${gT(tl('Phần II · gộp dạng 2, 3', `Đế sạc không dây có cuộn sơ cấp ${m('N_1=20')} vòng nối điện áp xoay chiều tần số cao, điện áp hiệu dụng ${u('U_1=10', 'V')}; cuộn thứ cấp sau lưng điện thoại có ${m('N_2=10')} vòng, không có lõi sắt chung.`
  + p2(['Đế sạc phải dùng dòng điện xoay chiều vì dòng một chiều không đổi không làm từ thông qua cuộn thứ cấp biến thiên.',
        `Coi hai cuộn ghép lí tưởng, điện áp hiệu dụng ở cuộn thứ cấp là ${u('20', 'V')}.`,
        `Áp sát, vôn kế xoay chiều nối cuộn thứ cấp chỉ ${u('4{,}6', 'V')}, tức bằng ${nw('92&nbsp;%')} giá trị lí tưởng.`,
        'Một đồng xu kim loại để quên trên đế sạc đang hoạt động có thể nóng lên do dòng điện Foucault.']), lines(5)))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${P(12)}):</b> D1: 0,33 &nbsp;|&nbsp; D2: 70 &nbsp;|&nbsp; D3: D &nbsp;|&nbsp; D4: 87,5 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Sai · c) Đúng · d) Đúng</div>
${foot(9)}</section>`;
};
