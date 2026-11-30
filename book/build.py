#!/usr/bin/env python3
"""Dựng HTML in sách từ nội dung web thachlab (book/cache/<lesson>.json, tải bằng book/lay-noi-dung.mts).
Cuốn nào: biến môi trường BOOK_SACH=<mã hồ sơ trong book/sach/> (mặc định l10-ch2-dong-hoc), hoặc build.use(mã).

  python3 build.py lesson 49          → src/lesson-49.html
  python3 build.py all                → mọi bài của cuốn
  python3 build.py web                → public/sach-data/dap-an-<id>.json
Xem make.py để dựng PDF trọn cuốn.
"""
import os, hashlib, html as htmllib, json, re, subprocess, sys
from pathlib import Path
from bs4 import BeautifulSoup, Comment, NavigableString, Tag
from PIL import Image

import bw, sach

ROOT = Path(__file__).resolve().parent
REPO = ROOT.parent
SRC = ROOT / 'src'
IMG = ROOT / 'assets' / 'img'
BASE_URL = 'https://thachlab.id.vn'

CUR = {'lid': 0}
BAN = {'n': 0}   # số bản sách đang dựng (sổ khoá); >0 thì QR đáp án mang &b=<bản> — make.py đặt trước khi render

SACH = {}        # hồ sơ cuốn đang dựng (book/sach/<mã>.json) — đổi bằng use(mã)
CHAPTER = {}     # {'num', 'title', 'sub', 'lessons'} rút từ hồ sơ; front.py giữ tham chiếu nên chỉ cập nhật tại chỗ
DANG_CHUNG = {}  # {lid: [chỉ số Dạng được giảng trên lớp]}; mặc định [1, 2]
CONG_CU = {}     # {lid: {Dạng: '<figure>…svg…</figure>'}} — hình dưới đề dựng một lần mỗi bài
TIET = {}        # {lid: ['muc:II', 'bai-tap-mau', ...]}; mặc định tiết 1 hết mục II, tiết 2 hết Bài tập mẫu


def use(ma):
    """Chọn cuốn sách: nạp hồ sơ book/sach/<mã>.json vào các biến cấu hình của module."""
    h = sach.ho_so(ma)
    SACH.clear(); SACH.update(h)
    CHAPTER.clear(); CHAPTER.update({'num': h['chuong'], 'title': h['ten'], 'sub': h.get('phu_de', ''), 'lessons': h['lessons']})
    DANG_CHUNG.clear(); DANG_CHUNG.update(h['dang_chung'])
    TIET.clear(); TIET.update(h['tiet'])
    return h


def lesson_url(lid): return f'{BASE_URL}/lop-hoc/bai?id={lid}'
def answers_url(lid): return f'{BASE_URL}/sach/dap-an/?bai={lid}' + (f'&b={BAN["n"]}' if BAN['n'] else '')


def dang_chung(lid, n):
    want = DANG_CHUNG.get(lid) or [1, 2]
    return [k for k in want if 1 <= k <= n]


def tiet_marks(lid, has_bt):
    anchors = TIET.get(lid) or (['muc:II', 'bai-tap-mau'] if has_bt else ['muc:II', 'muc:V'])
    return {a: i + 1 for i, a in enumerate(anchors)}


def tiet_mark(n):
    return f'<div class="tiet"><span class="tiet-l">hết tiết {n}</span></div>'


def timer():
    """Biểu tượng cố định ở góc mọi khung có ô điền: em tự điền 1 phút trước khi thầy chữa."""
    return f'<span class="t1">{bw.ICONS["clock"]}1′</span>'


# ------------------------------------------------------------------ đọc dữ liệu
def load_lesson(lid):
    """Nội dung bài = bản web thật trong book/cache/<lid>.json (do book/lay-noi-dung.mts tải từ DB)."""
    c = sach.doc_cache(lid)
    title = c['title']
    m = re.match(r'Bài\s+(\d+)\.\s*(.*)', title)
    bt = {'dang_bai': c['dang_bai']} if c.get('dang_bai') else None
    return {'id': lid, 'num': int(m.group(1)) if m else 0, 'name': m.group(2) if m else title,
            'title': title, 'theory': c['theory'], 'bt': bt}


# ------------------------------------------------------------------ tiện ích
def soup_of(html):
    return BeautifulSoup(html, 'html.parser')


def frag(html):
    return BeautifulSoup(html, 'html.parser')


def plain(el):
    return re.sub(r'\s+', ' ', el.get_text(' ', strip=True) if hasattr(el, 'get_text') else str(el))


def dl(n):
    return f'<div class="dl" style="--n:{n}">' + '<i></i>' * n + '</div>'


def protect_svgs(html):
    store = []
    def rep(m):
        store.append(m.group(0)); return f'<!--SVG{len(store)-1}-->'
    return re.sub(r'<svg\b.*?</svg>', rep, html, flags=re.S), store


def restore_svgs(html, store):
    return re.sub(r'<!--SVG(\d+)-->', lambda m: store[int(m.group(1))], html)


# ------------------------------------------------------------------ điền khuyết
REL = re.compile(r'(=|\\leq?\b|\\geq?\b|\\neq|\\approx|\\lt|\\gt|<|>)')


def tex_visible(tex):
    """Chuỗi ký tự HS phải viết tay cho một biểu thức TeX: \\sin→sin, \\alpha→α (1 ký tự), \\text{x}→x, bỏ _ ^ { } khoảng."""
    t = re.sub(r'\\(?:text|mathrm|mathbf|operatorname)\s*\{([^{}]*)\}', r' \1', tex)
    t = re.sub(r'\\(?:sin|cos|tan|cot|log|ln|max|min|lim)\b', 'sin', t)
    t = re.sub(r'\\(?:left|right|big|Big|quad|qquad|displaystyle|vec|overrightarrow|bar|hat)\b|\\[,;:! ]', '', t)
    t = re.sub(r'\\(?:[dt]?frac)', '', t)        # phân số: tử + mẫu xếp chồng, ước theo độ dài dài hơn ~ gộp cả hai
    t = re.sub(r'\\[A-Za-z]+', 'x', t)            # α, β, Δ, ·, ≤ … = 1 ký tự
    return re.sub(r'[\s{}_^\\]', '', t)


def fb_width(tex):
    """Ô điền khuyết rộng theo độ dài đáp án (~3,2 mm/ký tự viết tay + 6 mm), 14–110 mm. Trước 12/11/2026 ước theo
    len(tex)*1,5 nên 'P_x = mg\\sin\\alpha' chỉ được 15 mm, HS không viết vừa (tr.77–78, 93 sách L10 Ch.3)."""
    return max(14, min(110, round(len(tex_visible(tex)) * 3.2 + 6)))


def blank_math(html, keys, mode):
    """Thay công thức trọng tâm bằng ô trống đánh số; đáp án gom về cuối bài.
    mode 'key': mọi biểu thức có dấu quan hệ trong khung GHI NHỚ; 'body': công thức hiển thị + biểu thức dài có dấu '='."""
    def disp(m):
        n = keys.fadd(m.group(1).strip(), True)
        return f'<div class="fb-disp"><i class="fbn">{n}</i></div>'
    def inline(m):
        tex = m.group(1)
        if not REL.search(tex): return m.group(0)
        if mode == 'body' and (len(tex) < 8 or '=' not in tex): return m.group(0)
        if mode == 'key' and len(tex) < 3: return m.group(0)
        n = keys.fadd(tex.strip(), False)
        return f'<span class="fb" style="min-width:{fb_width(tex)}mm"><i class="fbn">{n}</i></span>'
    html = re.sub(r'\$\$(.*?)\$\$', disp, html, flags=re.S)
    html = re.sub(r'(?<!\$)\$([^$\n]+?)\$(?!\$)', inline, html)
    return html


def blank_table(html):
    """Bảng phân tích đề: giữ cột 'Câu trong đề', các cột còn lại để học sinh tự điền."""
    soup = soup_of(html)
    for tb in soup.find_all('table'):
        if 'data' not in tb.get('class', []) and 'tl-table--data' not in tb.get('class', []): continue
        for tr in tb.find_all('tr'):
            tds = tr.find_all('td')
            for td in tds[1:]:
                td.clear(); td.append(frag('<div class="fill"></div>'))
        for th in tb.find_all('th')[1:]:
            th.append(frag(' <small class="te">(em điền)</small>'))
    return str(soup)


# ------------------------------------------------------------------ chuyển lý thuyết
class Keys:
    """Gom đáp án để in ở cuối bài."""
    def __init__(self):
        self.items = []; self.where = ''; self.counter = 0; self.formulas = []
        self.challenges = []   # thử thách phân tầng (dời xuống Luyện thêm)
    def fadd(self, tex, display):
        self.formulas.append({'tex': tex, 'display': display}); return len(self.formulas)

    def add(self, **kw):
        self.counter += 1
        kw['n'] = self.counter; kw['where'] = self.where
        self.items.append(kw); return self.counter


HINT_RE = re.compile(r'\s*[\(（][^)）]*(bấm|nghĩ|tự trả lời|tự tính|nói bằng lời)[^)）]*[\)）]\s*')
SELFQ_RE = re.compile(r'(rồi bấm|rồi mới bấm|nghĩ rồi|nghĩ trước|tự trả lời|tự tính|bấm xem gợi ý|gợi ý:)', re.I)


def clean_summary(s):
    s = re.sub(r'<small>.*?</small>', '', s, flags=re.S)
    s = HINT_RE.sub('', s)
    return s.strip()


def conv_details(det, keys, ctx=''):
    summ = det.find('summary')
    s_html = summ.decode_contents() if summ else ''
    s_plain = plain(summ) if summ else ''
    summ.extract() if summ else None
    body = det.decode_contents()
    if 'Thử thách' not in s_plain and (det.find('div', class_='tl-box') or det.find('details')):
        # khung/câu hỏi lồng bên trong: chuyển NGAY (đúng thứ tự đọc) để số câu tăng dần theo trang, không dồn về cuối bài
        body = final_pass(body, keys)
    low = s_plain
    if 'Thử thách' in low:
        # v6: thử thách phân tầng dời xuống mục "Luyện thêm" cuối bài (chỉ in đề, em làm vào vở)
        for li in det.find_all('li'):
            li_html = li.decode_contents()
            # đáp số ngắn "<em>(…)</em>" hoặc lời giải nhiều dòng "<br><em>Gọi …</em>" (⭐⭐⭐) — cả hai KHÔNG in cạnh đề
            mm = re.search(r'^(.*?)(?:<br\s*/?>\s*)?(<em>\s*(?:\(|Đáp)[\s\S]*)$', li_html, re.S) \
                or re.search(r'^(.*?)<br\s*/?>\s*(<em>[\s\S]*)$', li_html, re.S)
            if mm:
                qtxt, ans = mm.group(1).strip(), re.sub(r'</?em>', '', mm.group(2)).strip()
                ans = ans[1:-1] if ans.startswith('(') and ans.endswith(')') else ans
            else:
                qtxt, ans = li_html, ''
            sm = re.match(r'\s*(?:<strong>)?\s*((?:★|⭐)+)\s*(?:</strong>)?\s*', qtxt)
            stars = sm.group(1).replace('⭐', '★') if sm else ''
            qtxt = qtxt[sm.end():] if sm else qtxt
            short = short_answer(ans) if re.search(r'<br', ans) else ans
            # bảng đáp án cuối sách in 'dapSo' (một dòng); trang web /sach/dap-an in 'body' (lời giải đủ)
            keys.add(kind='thuthach', title='Thử thách', body=ans, dapSo=short, tag='Thử thách')
            keys.challenges.append({'n': keys.counter, 'stars': stars, 'q': qtxt})
        return ''
    if low.startswith('Xem bước'):
        n = keys.add(kind='fill', body=body, tag='Điền bước còn thiếu')
        return (f'<div class="selfq"><div class="sq-h"><span class="sq-n">{n}</span> Em điền các bước còn thiếu</div>'
                f'{dl(3)}<div class="sq-k">Đáp án số {n}: quét mã QR cuối bài</div></div>')
    if re.search(r'Bấm xem nhận xét|Xem nhận xét', s_plain):
        # nhận xét mẫu = đáp án của câu hỏi ngay trên → không in; em tự viết, đối chiếu trên web (QR)
        n = keys.add(kind='selfq', q='Nhận xét', body=body, tag='Nhận xét')
        return (f'<div class="selfq"><div class="sq-h"><span class="sq-n">{n}</span><span>Nhận xét của em</span></div>'
                f'{dl(2)}<div class="sq-k">Nhận xét mẫu: số {n}, quét mã QR cuối bài</div></div>')
    is_self = ctx == 'trabai' or bool(SELFQ_RE.search(s_html)) or ('?' in s_plain and not re.search(r'Bấm xem:|Xem thêm|bốn nơi', s_plain)) \
        or s_plain.startswith('🧮 Tự tính trước')
    if is_self and 'lời giải' not in low.lower():
        title = web_words(clean_summary(s_html))
        tag = 'Trả bài' if ctx == 'trabai' else 'Tự hỏi'
        n = keys.add(kind='selfq', q=title, body=body, tag=tag)
        lines = 2
        return (f'<div class="selfq"><div class="sq-h"><span class="sq-n">{n}</span><span>{title}</span></div>'
                f'{dl(lines)}</div>')
    # còn lại: hiện thẳng (lời giải mẫu, mở rộng, đời sống)
    title = clean_summary(s_html)
    title = web_words(title)
    if 'lời giải' in low.lower():
        return ('<div class="gnote"><div class="gn-l">Lời giải — ghi cùng thầy cô, hoặc xem trên web (quét mã QR đầu bài)' + timer() + '</div>'
                + dl(4) + '</div>')
    is_sol = False
    cls = 'reveal sol-inline' if is_sol else 'reveal'
    return f'<div class="{cls}"><div class="rv-h">{title or "Lời giải mẫu"}</div><div class="rv-b">{body}</div></div>'


def web_words(t):
    """Chữ chỉ đúng trên web (nút bấm) → chữ cho giấy: 'Bấm xem ví dụ: X' → 'Ví dụ: X', 'Bấm xem: X' → 'X'."""
    t = re.sub(r'(Bấm xem|Xem thêm)\s*:\s*', '', t)
    t = re.sub(r'(?:Bấm xem|Xem thêm)\s+(\w)', lambda m: m.group(1).upper(), t)
    return re.sub(r'\s+', ' ', t).strip()


def short_answer(sol):
    """Đáp số một dòng rút từ lời giải nhiều dòng (thử thách ⭐⭐⭐) cho bảng cuối sách — lời giải đủ chỉ lên web.
    Mỗi dòng: 'X: … : kết luận' → 'X: kết luận'; còn lại lấy các kết quả 'đại lượng = số [đơn vị]' (chữ đứng trước
    như 'khối', 'ván' giữ làm tiền tố). Không rút được gì → nhắc xem web."""
    NUM = r'-?[\d{},.]+(?:\\?\s*\\text\{[^}]*\}(?:\^\{?\d\}?)?)?'
    parts = []
    for line in re.split(r'<br\s*/?>', sol):
        line = re.sub(r'</?(?:em|strong)>', '', line).strip()
        m = re.match(r'^(\$[^$]+\$)\s*:.*:\s*([^:$]{1,30}?)\.?\s*$', line)
        if m: parts.append(f'{m.group(1)}: {m.group(2)}'); continue
        for mm in re.finditer(r'(?:(\w+)\s+)?\$([^$]+)\$(\s*(?:N|kg|m/s²|m/s|m|s|J|W|Pa|N·m)\b)?', line):
            segs = mm.group(2).split('=')
            if len(segs) < 2: continue
            lhs, rhs = segs[0].strip(), segs[-1].strip()
            if not lhs or re.match(r'[\d(.-]', lhs) or not re.fullmatch(NUM, rhs.replace(' ', '')): continue
            pre = mm.group(1) if mm.group(1) and mm.group(1).islower() and mm.group(1) not in ('nên', 'thì', 'là', 'và', 'có', 'được') else ''
            parts.append(f'{pre + " " if pre else ""}${lhs} = {rhs}${(mm.group(3) or "")}')
    return '; '.join(parts) if parts else 'lời giải trên web (quét mã QR)'


def conv_quiz(box, keys):
    label = box.find('p', class_='tl-label')
    quiz = box.find('div', class_='tl-quiz')
    qnodes = []
    after = list(label.next_siblings) if label else list(box.children)
    for el in after:
        if el is quiz: break
        if isinstance(el, Tag): qnodes.append(el)
    # đoạn nhắc/gợi ý đứng TRƯỚC đề ('⚠ …', 'Gợi ý: …') đọc trước là lộ hướng giải → dời xuống sau các phương án
    k0 = next((i for i, e in enumerate(qnodes) if e.find('strong', string=re.compile(r'^\s*Câu\s*[A-Z]?\d+'))), 0)
    HINT = re.compile(r'^\W{0,3}\s*(?:⚠|💡|Gợi ý|Nhắc|Mẹo|Lưu ý|Chú ý)')
    def is_hint(e):   # ⚠ đã thành biểu tượng <span class="ico"> (bw.to_print) trước khi tới đây
        first = next((c for c in e.children if not (isinstance(c, NavigableString) and not c.strip())), None)
        return e.name == 'p' and (HINT.match(plain(e)) or (isinstance(first, Tag) and 'ico-warn' in (first.get('class') or [])))
    hints = [e for e in qnodes[:k0] if is_hint(e)]
    hid = {id(e) for e in hints}
    qhtml = ''.join(str(e) for e in qnodes if id(e) not in hid)
    label_plain = plain(label) if label else ''
    m = re.search(r'<strong>\s*Câu\s*[A-Z]?\d+\.?\s*</strong>\s*', qhtml)
    if m: qhtml = qhtml.replace(m.group(0), '', 1)
    # số câu in = số trong bảng đáp án (bộ đếm chung của bài), không dùng số 'Câu N' của web — web đánh lại từ 1
    # theo từng mục nên một bài có nhiều 'CÂU 1' mà bảng đáp án lại ghi số khác (thầy báo 12/11/2026)
    tag = 'DỰ ĐOÁN' if 'Dự đoán' in label_plain and not m else 'CÂU'
    sub = re.sub(r'^[^\wÀ-ỹ]*', '', label_plain)
    opts, correct = [], []
    for lab in quiz.find_all('label', class_='tl-opt'):
        t = lab.decode_contents()
        mm = re.match(r'\s*([A-D])\.\s*(.*)', t, re.S)
        if not mm: continue
        opts.append((mm.group(1), mm.group(2).strip()))
        if 'tl-ok' in lab.get('class', []): correct.append(mm.group(1))
    fb_ok = quiz.find(class_='tl-fb--ok'); fb_no = quiz.find(class_='tl-fb--no')
    n = keys.counter + 1
    tag = f'{tag} {n}'
    keys.add(kind='quiz', tag=tag, sub=sub, letter=''.join(correct),
             ok=fb_ok.decode_contents() if fb_ok else '', no=fb_no.decode_contents() if fb_no else '')
    why = f'<div class="q-why">Vì sao em chọn vậy?</div>{dl(1)}' if tag.startswith('DỰ ĐOÁN') else ''
    hint = ''.join('<div class="q-hint"><b>Đối chiếu sau khi chọn:</b> ' + re.sub(r'^\s*(?:⚠|<span class="ico[^"]*">.*?</span>)\s*', '', e.decode_contents(), flags=re.S) + '</div>' for e in hints)
    long_opts = any(len(re.sub(r'<[^>]+>|\$[^$]*\$', 'x', o[1])) > 34 for o in opts)
    lis = ''.join(f'<li><span class="ob">{l}</span><span class="ot">{t}</span></li>' for l, t in opts)
    ol = f'<ol class="opts {"long" if long_opts else "short"}">{lis}</ol>'
    return (f'<div class="quiz"><div class="q-h"><span class="q-tag">{tag}</span><span class="q-sub">{sub}</span></div>'
            f'<div class="q-t">{qhtml}</div>{ol}{hint}'
            f'{why}<div class="q-f"><span>Em chọn: <span class="blank"></span></span>'
            f'<span class="q-k">đáp án: bảng cuối sách</span></div></div>')


def conv_think(box, keys):
    """tl-box--think không phải quiz: Trả bài, Điền bước, Đọc bảng…"""
    label = box.find('p', class_='tl-label')
    if label is None:   # nhãn nằm ngay trong đoạn đầu: <p><strong>Điền bước…</strong> — …</p>
        p0 = box.find('p'); st = p0.find('strong') if p0 else None
        lab_html = st.decode_contents() if st else 'Em thử'
        if st:
            st.extract()
            txt = re.sub(r'^\s*[—-]\s*', '', p0.decode_contents())
            p0.clear(); p0.append(frag(txt))
        lab_plain = re.sub(r'<[^>]+>', '', lab_html)
    else:
        lab_html = label.decode_contents(); lab_plain = plain(label)
        label.extract()
    ctx = 'trabai' if 'Trả bài' in lab_plain else ''
    tail = ''
    if not ctx:
        # 'Nhận xét:'/'Gợi ý:'/'Kết luận:' in sẵn ngay dưới câu hỏi đọc số liệu = lộ đáp án → đưa lên web, chừa dòng viết
        for p in box.find_all('p'):
            st = p.find('strong')
            if st and p.contents and p.contents[0] is st and re.match(r'^\s*(Nhận xét|Gợi ý|Kết luận|Trả lời)\s*:?\s*$', plain(st)):
                q = ' '.join(plain(x) for x in box.find_all('p') if x is not p and plain(x))[:160]
                n = keys.add(kind='selfq', q=q or plain(st), body=str(p), tag=plain(st).rstrip(': '))
                p.extract()
                tail += (f'<div class="sq-w"><span class="sq-n">{n}</span><span>Em ghi nhận xét:</span></div>{dl(2)}'
                         f'<div class="sq-k">{plain(st).rstrip(": ")} mẫu: số {n}, quét mã QR cuối bài</div>')
    for det in box.find_all('details'):
        det.replace_with(frag(conv_details(det, keys, ctx)))
    cls = 'think trabai' if ctx else 'think'
    lab_html = HINT_RE.sub('', lab_html)
    inner = box.decode_contents()
    extra = ''
    if 'Điền bước' in lab_plain:
        inner = re.sub(r'\?', '<span class="blank wide"></span>', inner) if False else inner
    return f'<div class="{cls}"><div class="th-h">{lab_html}</div>{inner}{tail}</div>'


def conv_exp(box, keys=None):
    label = box.find('p', class_='tl-label')
    lab_html = label.decode_contents(); label.extract()
    steps_html = ''
    ol = box.find('ol', class_='tl-steps')
    if ol:
        rows = []
        for li in ol.find_all('li', recursive=False):
            st = li.find('strong')
            if st and re.match(r'^[^:]{1,14}:$', plain(st)):
                head = plain(st).rstrip(':'); st.extract()
                rows.append(f'<div class="step"><div class="st-l">{head}</div><div class="st-b">{li.decode_contents().strip()}</div></div>')
            else:
                rows.append(f'<div class="step"><div class="st-l">·</div><div class="st-b">{li.decode_contents()}</div></div>')
        steps_html = ''.join(rows); ol.extract()
    rest = box.decode_contents()
    if keys is not None and (box.find('div', class_='tl-box') or box.find('details')): rest = final_pass(rest, keys)
    sim = '<span class="simtag">▶ có mô phỏng trên web</span>' if box.get('data-exp') else ''
    return (f'<div class="exp"><div class="exp-h"><span>{lab_html}</span>{sim}</div>{steps_html}{rest}'
            f'<div class="exp-w"><span>Số liệu / điều em quan sát:</span>{timer()}{dl(2)}</div></div>')


def conv_box(box, keys=None):
    cls = box.get('class', [])
    label = box.find('p', class_='tl-label')
    lab_html = label.decode_contents() if label else ''
    if label: label.extract()
    inner = box.decode_contents()
    if keys is not None and (box.find('div', class_='tl-box') or box.find('details')): inner = final_pass(inner, keys)
    if 'tl-box--rule' in cls and 'Đề bài' not in lab_html:
        return f'<div class="takeaway"><div class="tk-h">{lab_html}</div>{inner}</div>'
    return f'<div class="problem"><div class="pb-h">{lab_html}</div>{inner}</div>'


def web_note():
    return (f'<div class="fig-web"><span class="qr mini" data-url="{lesson_url(CUR["lid"])}"></span>'
            '<span><b>Trên lớp:</b> chiếu mô phỏng này trên web. Quét mã để tự chạy lại ở nhà.</span></div>')


def gnote(label, n):
    return f'<div class="gnote"><div class="gn-l">{label}</div>{dl(n)}</div>'


def conv_figure(fig, keep=False):
    cap = fig.find('figcaption')
    for b in fig.find_all('button'): b.extract()
    simtag = ''
    if fig.get('data-exp') or fig.get('data-bt'):
        simtag = '<span class="simtag fig-sim">▶ mô phỏng trên web</span>'
    if cap:
        c = cap.decode_contents()
        c = re.sub(r'\s*Bấm Chạy mô phỏng\.?', '', c)
        c = re.sub(r'\s*[\(（]chạy nhanh[^)）]*[\)）]', '', c)
        c = re.sub(r'\bMô phỏng:', 'Mô phỏng (xem chuyển động trên web):', c)
        cap.clear(); cap.append(frag(c))
    if simtag and not keep and not keep_sim_fig(plain(cap) if cap else ''):
        return sim_line(cap.decode_contents() if cap else '')
    web = web_note() if simtag else ''
    return f'<figure class="fig">{simtag}{fig.decode_contents()}{web}</figure>'


# Hình mô phỏng (data-exp/data-bt) in ra chỉ là một khung tĩnh to, không chạy được — thầy chốt 11/11/2026: bỏ hình,
# giữ chú thích thành MỘT dòng "▶ Hình N (mô phỏng trên web): …" để số hình và kết luận không mất. Trừ đồ thị/số liệu đo.
KEEP_SIM_RE = re.compile(r'đồ thị|điểm đo|số liệu|tỉ lệ xích|độ lệch|bảng', re.I)
def keep_sim_fig(cap_txt): return bool(KEEP_SIM_RE.search(cap_txt))
REF_RE = re.compile(r'hình (?:dưới|bên|sau)|dưới đây|như hình|(?:quan sát|nhìn|xem) hình|\(hình', re.I)


def fig_needed(fig, prev, reftxt):
    """Hình mô phỏng vẫn in khi bài cần nhìn hình (thầy báo 12/11/2026, tr.36, 49–54, 62–67… sách L10 Ch.3):
    số hình được nhắc trong chữ ngoài chú thích của chính nó ('Hình 4', '(Hình 2c)'); đoạn ngay trước chỉ vào hình
    ('hình dưới', 'dưới đây'); hoặc hình bố trí đi liền sau khung thí nghiệm."""
    if fig.find('img'): return True   # ảnh chụp/hình OpenStax: tĩnh, in được; chú thích 'Nhãn trong hình' đi kèm
    cap = fig.find('figcaption'); ct = plain(cap) if cap else ''
    m = re.match(r'\s*Hình\s*(\d+)', ct)
    if m and re.search(rf'[Hh]ình\s*{m.group(1)}(?!\d)', reftxt): return True
    if re.match(r'\s*(?:Hình\s*\d+\.?\s*)?Bố trí', ct): return True
    if prev is None: return False
    if 'tl-box--exp' in (prev.get('class') or []): return True
    # hình đi liền sau một đề bài ('Tìm…', 'Tính…', '…bao nhiêu?') là hình của đề
    if 'tl-box' in (prev.get('class') or []) and re.search(r'\b(?:Tìm|Tính)\b|bao nhiêu', plain(prev)): return True
    return bool(REF_RE.search(plain(prev)))
def sim_line(cap_html):
    c = re.sub(r'^\s*(?:<[^>]+>\s*)*', '', cap_html)
    m = re.match(r'(Hình\s*\d+)\.?\s*', re.sub(r'<[^>]+>', '', cap_html).strip())
    head = m.group(1) if m else 'Mô phỏng'
    body = re.sub(r'^(?:\s*<[^>]+>)*\s*Hình\s*\d+\.?\s*', '', cap_html) if m else cap_html
    body = re.sub(r'\s*Mô phỏng(?: \(xem chuyển động trên web\))?:\s*', '', body)
    body = re.sub(r'\s*[\(（]\s*bấm[^)）]*[\)）]', '', body, flags=re.I)
    body = re.sub(r'\s*Hình (?:không|chỉ)[^.]*\.', '', body).strip()   # câu nói về chính hình — bỏ khi không in hình
    if not m: return f'<p class="simline"><b>▶ Mô phỏng trên web:</b> {body}</p>'
    return f'<p class="simline"><b>▶ {head}</b> <span class="sl-k">mô phỏng trên web</span> {body}</p>'


def photos_after(el, anh, out):
    """Ảnh thực tế (hồ sơ sách: anh_that[lid] = [{sau, tep, chu, nguon}]) chèn ngay sau phần tử đầu tiên có chữ chứa 'sau'.
    Ảnh nằm ở book/assets/anh-that/ (xám, ≤1200px); bố cục ảnh trái – chú thích phải để không ăn cả bề ngang trang."""
    txt = re.sub(r'\s+', ' ', el.get_text(' ')) if hasattr(el, 'get_text') else ''
    con = []
    for a in anh:
        if a['sau'] in txt:
            nguon = f'<span class="ph-src">{a["nguon"]}</span>' if a.get('nguon') else ''
            # nổi trái, đặt TRƯỚC đoạn neo để chính đoạn mở bài chảy bên phải ảnh (không chừa trống cạnh ảnh)
            out.insert(max(len(out) - 1, 0), f'<figure class="fig photo"><img src="../assets/anh-that/{a["tep"]}" alt="">'
                       f'<figcaption>{a["chu"]}{nguon}</figcaption></figure>')
        else: con.append(a)
    return con


def conv_h3(h):
    t = h.decode_contents()
    m = re.match(r'\s*([IVX]+)\.\s*(.*)', t, re.S)
    if m:
        return f'<h3 data-neo="muc:{m.group(1)}"><span class="rn">{m.group(1)}</span><span class="ht">{m.group(2)}</span></h3>', m.group(1)
    return f'<h3><span class="ht">{t}</span></h3>', ''


def conv_h4(h):
    t = h.decode_contents()
    m = re.match(r'\s*Bẫy\s*(\d+)\s*:\s*(.*)', t, re.S)
    if m:
        return f'<h4 class="trap"><span class="trap-l">BẪY {m.group(1)}</span><span>{m.group(2)}</span></h4>'
    m = re.match(r'\s*(\d+)\.\s*(.*)', t, re.S)
    if m:
        return f'<h4><span class="n">{m.group(1)}</span><span>{m.group(2)}</span></h4>'
    return f'<h4><span>{t}</span></h4>'


def final_pass(body, keys):
    """Khối còn sót dạng gốc (lồng trong khung khác): chuyển nốt, lặp tới khi hết."""
    soup = soup_of(body)
    for _ in range(80):
        el = soup.find('div', class_='tl-box')
        det = None if el else soup.find('details')
        if el is not None:
            cls = el.get('class', [])
            if 'tl-box--exp' in cls: new = conv_exp(el, keys)
            elif 'tl-box--think' in cls: new = conv_quiz(el, keys) if el.find('div', class_='tl-quiz') else conv_think(el, keys)
            else: new = conv_box(el, keys)
            el.replace_with(frag(new))
        elif det is not None:
            det.replace_with(frag(conv_details(det, keys)))
        else:
            break
    for w in soup.find_all('div', class_='table-scroll'): w.unwrap()
    for tb in soup.find_all('table'):
        if 'tl-table' in tb.get('class', []):
            tb['class'] = ['tbl', 'data'] if 'tl-table--data' in tb.get('class', []) else ['tbl']
    return str(soup)


def sim_one_frame(html):
    """Mô phỏng CSS (.tl-sim: hàng nút radio + mỗi lựa chọn một SVG) in ra thành N hình chồng nhau tràn 2 trang
    → giữ đúng hình của lựa chọn đang `checked`, bỏ hàng nút, thêm nhãn 'mô phỏng trên web'."""
    out, pos = [], 0
    for m in re.finditer(r'<div class="tl-box[^"]*\btl-sim\b[^"]*"[^>]*>', html):
        if m.start() < pos: continue
        depth, j = 0, m.start()
        for t in re.finditer(r'<(/?)div\b[^>]*>', html[m.start():]):
            depth += -1 if t.group(1) else 1
            if depth == 0: j = m.start() + t.end(); break
        seg = soup_of(html[m.start():j])
        box = seg.find('div')
        chk = box.find('input', checked=True)
        keep = (chk.get('class') or [None])[0] if chk else None
        svgs = box.find_all('svg', recursive=False) or box.find_all('svg')
        for k, s in enumerate(svgs):
            if (keep and keep not in (s.get('class') or [])) or (not keep and k > 0): s.decompose()
        for r in box.find_all('div', class_='tl-sim__row'): r.decompose()
        for x in box.find_all(['input', 'label']): x.decompose()
        box['class'] = [c for c in box['class'] if not c.startswith('tl-sim')]
        lab = box.find('p', class_='tl-label')
        if lab: lab.append(BeautifulSoup('<span class="simtag">▶ có mô phỏng trên web</span>', 'html.parser'))
        out += [html[pos:m.start()], str(seg)]; pos = j
    return ''.join(out) + html[pos:]


def web_only_text(html):
    """Chữ chỉ có nghĩa trên web: nút bấm, mục mở-ra, số chú thích hình H1/H2 (giấy không có liên kết), chú giải
    màu 'Cam/Xanh' (bản in đen–trắng: cam → nét đứt đậm, xanh → nét xám; xem bw.STROKE)."""
    html = re.sub(r'(?:<br\s*/?>\s*)?Sai câu nào thì (?:mở|xem)\s*(?:<strong>)?\s*Nhắc nhanh\s*(?:</strong>)?\s*(?:ngay )?(?:dưới|bên dưới)\.?', '', html)
    html = html.replace('(mục Bấm xem)', '(mục mở rộng)')
    html = re.sub(r'<sup class="tl-fn"><a href="#tl-fn-h\d+">[^<]*</a></sup>', '', html)
    # chú thích số: 'km/s<sup>1</sup>' bị đọc thành 'km/s¹'/'s²' → in [1] cùng dòng
    html = re.sub(r'<sup class="tl-fn"><a href="#tl-fn-(\d+)">[^<]*</a></sup>', r'<span class="fnref">[\1]</span>', html)
    def fns(m):
        out = []
        for li in re.finditer(r'<li id="tl-fn-(h?)(\d+)">(.*?)</li>', m.group(1), re.S):
            lab = '' if li.group(1) else f'<b>[{li.group(2)}]</b> '
            out.append(f'<p class="fns">{lab}{li.group(3).strip()}</p>')
        return ''.join(out)
    html = re.sub(r'<ol class="tl-fns">(.*?)</ol>', fns, html, flags=re.S)
    html = re.sub(r'●\s*Cam\s*:', '- - Nét đứt:', html)
    html = re.sub(r'●\s*Xanh\s*:', '— Nét xám:', html)
    return html


def tex_key(t):
    return re.sub(r'\\[dt]frac', r'\\frac', re.sub(r'\s+|\\[,;: !]', '', t))


NO_REPEAT_SKIP = {'rv-b', 'q-t', 'opts', 'think', 'selfq', 'problem', 'quiz', 'gnote'}


def no_repeat_blanks(body, keys):
    """Công thức đã đục thành ô điền mà in lại nguyên văn ở chỗ khác (thẻ công thức .tl-fx ngay dưới khung GHI NHỚ,
    đoạn văn mục II) là lộ đáp án (tr.10, 38, 39, 61, 105, 131 sách L10 Ch.3) → chỗ in lại thành ô cùng số.
    Không đụng lời giải mẫu, câu hỏi, phương án (ở đó công thức là dữ kiện)."""
    if not keys.formulas: return body
    table = {}
    for i, f in enumerate(keys.formulas, 1): table.setdefault(tex_key(f['tex']), (i, f['tex']))
    soup = soup_of(body)
    for t in list(soup.find_all(string=re.compile(r'\$'))):
        if isinstance(t, Comment): continue
        if any(NO_REPEAT_SKIP & set(p.get('class') or []) for p in t.parents if isinstance(p, Tag)): continue
        txt, marks = str(t), []
        def mark(html):
            marks.append(html); return f'\x00{len(marks) - 1}\x00'
        def disp(m):
            hit = table.get(tex_key(m.group(1)))
            return mark(f'<span class="fb-disp"><i class="fbn">{hit[0]}</i></span>') if hit else m.group(0)
        def inl(m):
            hit = table.get(tex_key(m.group(1)))
            return mark(f'<span class="fb" style="min-width:{fb_width(hit[1])}mm"><i class="fbn">{hit[0]}</i></span>') if hit else m.group(0)
        new = re.sub(r'\$\$(.+?)\$\$', disp, txt, flags=re.S)
        new = re.sub(r'(?<!\$)\$([^$\n]+?)\$(?!\$)', inl, new)
        if not marks: continue
        new = re.sub(r'\x00(\d+)\x00', lambda m: marks[int(m.group(1))], htmllib.escape(new, quote=False))
        t.replace_with(frag(new))
    return str(soup)


def keep_heads(body):
    """Tiêu đề mục (h3/h4) không được đứng trơ cuối trang: gói tiêu đề + khối ngay sau (và đoạn tl-claim/lead nếu có)
    vào div.keepw {break-inside:avoid}. Khối sau quá dài (> ~700 ký tự hoặc có hình) thì chỉ gói phần dẫn ngắn."""
    soup = soup_of(body)
    for h in list(soup.find_all(['h3', 'h4'], recursive=False)):
        grp = [h]; nx = h.find_next_sibling()
        while nx is not None and len(grp) < 3:
            if nx.name in ('h3', 'h4') or 'tiet' in ' '.join(nx.get('class') or []): break
            small = len(nx.get_text()) < 700 and not nx.find('figure') and nx.name != 'figure' and '<!--SVG' not in str(nx)
            if not small: break
            grp.append(nx)
            if not (nx.name == 'p' and set(nx.get('class') or []) & {'tl-claim', 'lead-p'}): break
            nx = nx.find_next_sibling()
        if len(grp) < 2: continue
        w = soup.new_tag('div'); w['class'] = ['keepw']
        h.insert_before(w)
        for g in grp: w.append(g.extract())
    return str(soup)


def convert_theory(raw, lid, keys, marks=None):
    marks = marks or {}
    html = raw
    # bước chuỗi
    html = re.sub(r'<p><strong>🔑\s*(.*?)</strong></p>',
                  r'<div class="key"><span class="key-l">GHI NHỚ</span><p>\1</p></div>', html, flags=re.S)
    html = re.sub(r'<p class="tl-conf">.*?</p>',
                  '<p class="conf">Em chắc bao nhiêu? <span class="cb"></span> Chắc &nbsp; <span class="cb"></span> Không chắc</p>',
                  html, flags=re.S)
    html = re.sub(r'<!--.*?-->', '', html, flags=re.S)
    html = web_only_text(html)
    # video chỉ chiếu trên lớp: iframe không in được → một dòng nhắc + giữ câu "Nhìn vào" để HS ghi
    html = re.sub(r'<div class="tl-box tl-box--video">\s*<p class="tl-label">[^<]*?:\s*([^<]*)</p>.*?</div>\s*(<p><strong>Nhìn vào:.*?</p>)\s*</div>',
                  r'<p class="vidnote"><b>▶ Video thầy chiếu trên lớp:</b> \1.</p>\2', html, flags=re.S)
    # hộp video kiểu mới (clip dựng lại, thẻ <video>, tên ở .tl-video-ten, gợi ý ở .tl-video-goi-y)
    html = re.sub(r'<div class="tl-box tl-box--video[^"]*"[^>]*>\s*<p class="tl-label">[^<]*</p>\s*'
                  r'<p class="tl-video-ten">(.*?)</p>\s*<div class="tl-video[^"]*">.*?</div>\s*'
                  r'<p class="tl-video-goi-y">(.*?)</p>\s*</div>',
                  r'<p class="vidnote"><b>▶ Video thầy chiếu trên lớp:</b> \1.</p><p>\2</p>', html, flags=re.S)
    html = re.sub(r'<video[^>]*>.*?</video>', '', html, flags=re.S)
    html = sim_one_frame(html)
    # thuật ngữ bấm-xem-nghĩa (.tl-term: checkbox + label + .tl-def) → "thuật ngữ (nghĩa)" in liền
    html = re.sub(r'<span class="tl-term">\s*<input[^>]*>\s*<label[^>]*>(.*?)</label>\s*<span class="tl-def">(.*?)\.?\s*</span>\s*</span>',
                  lambda m: f'<b>{m.group(1)}</b> ({m.group(2)[:1].lower()}{m.group(2)[1:]})', html, flags=re.S)
    # iframe còn lại (mô phỏng PhET trong details…) cũng không in được → dòng nhắc theo title
    html = re.sub(r'<iframe[^>]*?title="(?:Mô phỏng PhET:\s*)?([^"]*)"[^>]*>\s*</iframe>',
                  r'<p class="vidnote"><b>▶ Mô phỏng thầy chiếu trên lớp:</b> \1.</p>', html, flags=re.S)
    html = re.sub(r'<iframe[^>]*>\s*</iframe>', '<p class="vidnote"><b>▶ Mô phỏng thầy chiếu trên lớp.</b></p>', html, flags=re.S)
    html = bw.to_print(html)
    html = re.sub(r'<span class="ico">(?=<svg[^>]*><path d="M12 3l10 18H2L12 3z")', '<span class="ico ico-warn">', html)   # ⚠: nhận gợi ý quiz sau protect_svgs
    html, store = protect_svgs(html)
    soup = soup_of(html)
    # mục tiêu
    obj = None
    for box in soup.find_all('div', class_='tl-box', recursive=False):
        lab = box.find('p', class_='tl-label')
        if lab and 'Mục tiêu' in plain(lab):
            lis = [li.decode_contents() for li in box.find_all('li')]
            tail = box.find_all('p')[-1]
            obj = {'lis': lis, 'tail': tail.decode_contents() if tail is not lab else ''}
            box.extract(); break
    # Câu N lẻ (không nằm trong khung tl-box): gói lại để vào khung "Tự kiểm tra ngay", đáp án đi theo QR
    for q in soup.find_all('div', class_='tl-quiz'):
        if q.find_parent('div', class_='tl-box'): continue
        grp, cur = [], q.find_previous_sibling()
        while cur is not None and cur.name == 'p' and len(grp) < 3:
            grp.insert(0, cur)
            if cur.find('strong', string=re.compile(r'^\s*Câu\s*\d+')): break
            cur = cur.find_previous_sibling()
        if not grp or not grp[0].find('strong', string=re.compile(r'^\s*Câu\s*\d+')): continue
        box = soup.new_tag('div'); box['class'] = ['tl-box', 'tl-box--think']
        lab = soup.new_tag('p'); lab['class'] = ['tl-label']; lab.string = 'Tự kiểm tra ngay'
        grp[0].insert_before(box); box.append(lab)
        for g in grp: box.append(g.extract())
        box.append(q.extract())
    out = []
    roman = ''
    anh = list(SACH.get('anh_that', {}).get(str(lid), []))
    reftxt = re.sub(r'<[^>]+>', ' ', re.sub(r'<figcaption.*?</figcaption>', '', str(soup), flags=re.S))
    prev = None
    for el in list(soup.children):
        if isinstance(el, NavigableString):
            if str(el).strip(): out.append(str(el))
            continue
        cls = el.get('class', []) if hasattr(el, 'get') else []
        name = el.name
        if name == 'h3':
            if roman and f'muc:{roman}' in marks: out.append(tiet_mark(marks[f'muc:{roman}']))
            h, roman = conv_h3(el); keys.where = roman; out.append(h)
        elif name == 'h4':
            out.append(conv_h4(el))
            m = re.match(r'\s*(\d+)\.', el.get_text())
            keys.where = f'{roman}.{m.group(1)}' if m and roman else roman
        elif name == 'figure':
            out.append(conv_figure(el, fig_needed(el, prev, reftxt)))
        elif name == 'div' and 'table-scroll' in cls:
            tb = el.find('table')
            is_data = 'tl-table--data' in tb.get('class', [])
            tb['class'] = ('tbl data' if is_data else 'tbl').split()
            out.append(blank_table(str(tb)) if is_data else str(tb))
        elif name == 'div' and 'key' in cls:
            k = blank_math(str(el), keys, 'key')
            if 'class="fbn"' in k:   # khung GHI NHỚ có ô điền → ⏱ 1′
                k = k.replace('<span class="key-l">GHI NHỚ</span>', '<span class="key-l">GHI NHỚ</span>' + timer(), 1)
            out.append(k)
        elif name in ('p', 'ul', 'ol') and roman == 'II':
            out.append(blank_math(str(el), keys, 'body'))
        elif name == 'div' and 'tl-box' in cls:
            if 'tl-box--exp' in cls: out.append(conv_exp(el, keys))
            elif 'tl-box--think' in cls:
                out.append(conv_quiz(el, keys) if el.find('div', class_='tl-quiz') else conv_think(el, keys))
            else: out.append(conv_box(el, keys))
        elif name == 'details':
            out.append(conv_details(el, keys))
        elif name == 'table':
            el['class'] = ['tbl']; out.append(str(el))
        elif name == 'div' and (el.find('div', class_='tl-box') or el.find('details')):
            out.append(final_pass(str(el), keys))   # khung Bẫy (.tl-trap)… chứa câu hỏi: chuyển tại chỗ để giữ thứ tự số
        else:
            out.append(str(el))
        if anh: anh = photos_after(el, anh, out)
        if isinstance(el, Tag) and name != 'figure': prev = el
    if roman and f'muc:{roman}' in marks: out.append(tiet_mark(marks[f'muc:{roman}']))
    for a in anh: print(f'! ảnh thực tế bài {lid}: không thấy chỗ neo "{a["sau"]}"')
    body = final_pass('\n'.join(out), keys)
    body = re.sub(r'(</h3>\s*)<p>', r'\1<p class="lead-p">', body, count=1)
    body = keep_heads(no_repeat_blanks(body, keys))
    body = restore_svgs(body, store)
    return body, obj


# ------------------------------------------------------------------ bài tập mẫu
LEVEL = {'Dễ': ('★', 'DỄ'), 'Trung bình': ('★★', 'TRUNG BÌNH'), 'Khó': ('★★★', 'KHÓ')}


def table_fix(html):
    html = re.sub(r'<div class="table-scroll">(.*?)</div>', r'\1', html, flags=re.S)
    html = html.replace('tl-table tl-table--data', 'tbl data').replace('class="tl-table"', 'class="tbl"')
    return html


def clean_fig_caption_bt(html):
    html = table_fix(html)
    def fig(m):
        inner = m.group(2)
        if '<button' not in inner:
            return m.group(0)
        inner = re.sub(r'<button[^>]*>.*?</button>', '', inner, flags=re.S)
        inner = re.sub(r'\s*Bấm Chạy mô phỏng\.?', '', inner)
        inner = re.sub(r'\s*[\(（]chạy nhanh[^)）]*[\)）]', '', inner)
        inner = re.sub(r'\bMô phỏng:', 'Mô phỏng (xem chuyển động trên web):', inner)
        cap = re.search(r'<figcaption[^>]*>(.*?)</figcaption>', inner, flags=re.S)
        cap_html = cap.group(1) if cap else ''
        if not keep_sim_fig(re.sub(r'<[^>]+>', '', cap_html)) and not GRAPH_RE.search(re.sub(r'<[^>]+>', '', html.replace(m.group(0), ''))):
            return sim_line(cap_html)
        return (f'<figure class="fig"{m.group(1)}><span class="simtag fig-sim">▶ mô phỏng trên web</span>{inner}</figure>')
    return re.sub(r'<figure class="fig"([^>]*)>(.*?)</figure>', fig, html, flags=re.S)


def sol_clean(html):
    html = table_fix(html)
    html = html.replace('class="tl-box"', 'class="recall"')
    html = html.replace('class="tl-label"', 'class="rc-h"')
    return html


def dang_parts(x, k):
    parts = [p.strip() for p in x['label'].split('·')]
    num = parts[0].upper() if parts else f'DẠNG {k}'
    lvl = parts[1] if len(parts) > 1 else ''
    stars, lvl_name = LEVEL.get(lvl, ('', lvl.upper()))
    title = ' · '.join(parts[2:]) if len(parts) > 2 else x.get('topic', '')
    return num, stars, lvl_name, title


def dang_answer(x):
    """Đáp số (khối 'Đáp số' cuối lời giải) — in ở bảng đáp án thuần cuối sách."""
    m = re.search(r'<div class="bt-final">(.*?)</div>', x.get('solution_html', ''), re.S)
    if not m: return ''
    return re.sub(r'<p>\s*<strong>Đáp số</strong>\s*</p>', '', m.group(1)).strip()


def similar_to(x, bt, main):
    """Dạng luyện thêm 'tương tự Dạng n' = Dạng chung có cùng chủ đề (YCCĐ); không có thì để trống."""
    for k in main:
        if bt['dang_bai'][k - 1].get('topic') == x.get('topic'): return k
    return 0


GRAPH_RE = re.compile(r'đồ thị|hình (?:vẽ|bên|dưới|trên|sau)|như hình|[Hh]ình\s*\d|\(hình', re.I)


def sol_height(sol_html):
    """Chiều cao ô 'Lời giải — ghi cùng thầy cô' theo lời giải mẫu: mỗi bước = 1 dòng tiêu đề + 1 dòng mỗi công thức
    hiển thị ($$…$$), cộng dòng đáp số; ~6,5 mm/dòng viết tay. Trước 12/11/2026 cố định 84 mm cho mọi Dạng."""
    t = sol_html or ''
    steps = re.findall(r'<div class="bt-step">(.*?)(?=<div class="bt-step">|<div class="bt-final">|$)', t, re.S)
    if not steps: return 84
    n = sum(1 + max(1, len(re.findall(r'\$\$.+?\$\$', st, re.S))) for st in steps) + 1
    return max(40, min(120, round(n * 6.5 + 10)))


def cong_cu_figs(lid, bt):
    """'Hình dưới đề' của Dạng (cong_cu, lớp 0 = chỉ dữ kiện đề) dựng sẵn thành SVG bằng book/hinh-de.tsx.
    cache không có cong_cu → lấy ở scripts/data/bai-tap-mau/<lid>.json, chỉ khi đề trùng khớp bản đã đăng.
    Trả {chỉ số Dạng: svg}. Đề nói '(hình dưới)' mà sách không có hình thì HS không làm được (bài 17, 5 Dạng)."""
    src = REPO / f'scripts/data/bai-tap-mau/{lid}.json'
    if not bt or not src.exists(): return {}
    try: repo = json.loads(src.read_text()).get('dang_bai') or []
    except Exception: return {}
    want = {}
    for k, x in enumerate(bt['dang_bai'], 1):
        if k > len(repo) or not repo[k - 1].get('cong_cu'): continue
        if repo[k - 1].get('problem_html') != x.get('problem_html'): continue
        txt = re.sub(r'<[^>]+>', '', re.sub(r'<figure.*?</figure>', '', x['problem_html'], flags=re.S))
        if '<figure' in x['problem_html'] or '<svg' in x['problem_html'] or not GRAPH_RE.search(txt): continue
        want[str(k)] = repo[k - 1]['cong_cu']
    if not want: return {}
    tsx = next((p for p in (REPO / 'node_modules/.bin/tsx', Path('/Users/MAC/Projects/thachlab/node_modules/.bin/tsx')) if p.exists()), None)
    if not tsx: print(f'! bài {lid}: không có tsx, bỏ hình dưới đề'); return {}
    tmp = SRC / f'.cong-cu-{lid}.json'
    tmp.write_text(json.dumps(want, ensure_ascii=False))
    try:
        r = subprocess.run([str(tsx), str(ROOT / 'hinh-de.tsx'), str(tmp)], cwd=REPO, capture_output=True, text=True, timeout=180)
        data = json.loads(r.stdout) if not r.returncode else None
    except (subprocess.TimeoutExpired, ValueError) as e:
        data = None; r = None; print(f'! bài {lid}: dựng hình dưới đề lỗi', e)
    finally:
        tmp.unlink(missing_ok=True)
    if not isinstance(data, dict):
        if r is not None: print(f'! bài {lid}: dựng hình dưới đề lỗi', r.stderr[-300:])
        return {}
    out = {}
    for k, svg in data.items():
        if not svg: continue
        vb = re.search(r'viewBox="([^"]+)"', svg); fs = [f for f in map(float, re.findall(r'font-size="([\d.]+)"', svg)) if f > 0]
        w = 70
        try:
            if vb and fs:   # chữ hình ≈ 9 pt như svg_mm
                w = round(min(max(float(re.split(r'[\s,]+', vb.group(1).strip())[2]) * 3.17 / min(fs), 45), 110), 1)
        except (IndexError, ValueError): pass
        svg = re.sub(r'<svg\b', f'<svg data-w="{w}"', svg, count=1)
        if re.search(r'<svg\b[^>]*\bstyle="', svg): svg = re.sub(r'(<svg\b[^>]*\bstyle=")', rf'\1width:{w}mm;', svg, count=1)
        else: svg = svg.replace('<svg data-w', f'<svg style="width:{w}mm" data-w', 1)
        svg = svg.replace('var(--cc-halo)', '#fff')
        fl = f' fl" style="width:{w + 5}mm' if w <= 100 else ''
        out[int(k)] = f'<figure class="fig fig-cc{fl}">{svg}</figure>'
    return out


def de_dau(prob):
    """Nhãn "Đề bài" dính với đoạn đầu của đề (keepw) — không để nhãn mồ côi ở đáy trang (12/11/2026)."""
    m = re.match(r'\s*(<(p|div|ol|ul)\b[^>]*>.*?</\2>)', prob, re.S)
    lab = '<div class="de-l">Đề bài</div>'
    if not m or '<figure' in m.group(1) or len(m.group(1)) > 1500: return lab + prob
    return f'<div class="keepw">{lab}{m.group(1)}</div>' + prob[m.end():]


def render_bt(bt, lid, keys, marks=None):
    """Bài tập mẫu v6: chỉ Dạng CHUNG NHẤT (dang-chung.json) giữ đủ đề + hình + bảng phân tích + ô lời giải
    ghi cùng thầy cô; các Dạng còn lại + thử thách phân tầng gộp thành 'Luyện thêm' (chỉ in đề)."""
    marks = marks or {}
    main = dang_chung(lid, len(bt['dang_bai']))
    out = []
    if lid not in CONG_CU: CONG_CU[lid] = cong_cu_figs(lid, bt)
    ccf = CONG_CU[lid]
    for k in main:
        x = bt['dang_bai'][k - 1]
        num, stars, lvl_name, title = dang_parts(x, k)
        prob = clean_fig_caption_bt(x['problem_html']) + ccf.get(k, '')
        ana = re.sub(r'<figure class="fig".*?</figure>|<p class="simline">.*?</p>', '', clean_fig_caption_bt(x['analysis_html']), flags=re.S)
        ana = blank_table(ana)
        ana = re.sub(r'<p>Mỗi câu của đề:.*?</p>', '<p>Mỗi câu của đề cho dữ liệu gì, gọi kiến thức nào? Điền vào hai cột bên phải. Hàng có ⚠ là <b>điều kiện áp dụng</b>.</p>', ana, flags=re.S)
        out.append(f'''<article class="dang" data-neo="dang:{k}">
<div class="dang-top"><header class="dang-h"><span class="dang-n">{num}</span><span class="lvl">{stars} {lvl_name}</span><h3>{title}</h3></header>
<div class="de">{de_dau(prob)}</div></div>
<div class="pt"><div class="pt-l">Phân tích đề — em tự điền</div>{timer()}{ana}</div>
<div class="solbox" style="height:{sol_height(x.get('solution_html'))}mm"><div class="sol-l">Lời giải — ghi cùng thầy cô</div>{timer()}</div>
</article>''')
        if f'dang:{k}' in marks: out.append(tiet_mark(marks[f'dang:{k}']))
    if 'bai-tap-mau' in marks: out.append(tiet_mark(marks['bai-tap-mau']))
    return bw.to_print('\n'.join(out)), main


def render_luyen_them(bt, lid, keys, main):
    """Luyện thêm — bài tương tự: các Dạng không giảng trên lớp + thử thách phân tầng. Chỉ đề, không bảng
    phân tích, không mô phỏng, không ô lời giải (làm vào vở). Đáp số ở bảng cuối sách; lời giải đầy đủ trên web."""
    items = []
    if bt:
        for k, x in enumerate(bt['dang_bai'], 1):
            if k in main: continue
            num, stars, lvl_name, title = dang_parts(x, k)
            prob = clean_fig_caption_bt(x['problem_html']) + (CONG_CU[lid] if lid in CONG_CU else CONG_CU.setdefault(lid, cong_cu_figs(lid, bt))).get(k, '')
            prob = re.sub(r'<p class="simline">.*?</p>', '', prob, flags=re.S)
            txt = re.sub(r'<figure.*?</figure>', '', prob, flags=re.S)
            if GRAPH_RE.search(re.sub(r'<[^>]+>', '', txt)):
                # đề đọc đồ thị: giữ hình (thu nhỏ) vì không có hình thì không làm được
                prob = re.sub(r'<span class="simtag fig-sim">.*?</span>', '', prob, flags=re.S).replace('<figure class="fig"', '<figure class="fig fig-sm"')
            else:
                prob = txt
            sim = similar_to(x, bt, main)
            rel = f'<span class="lt-rel">tương tự Dạng {sim}</span>' if sim else '<span class="lt-rel">dạng riêng · lời giải trên web</span>'
            items.append(f'<div class="lt" data-neo="dang:{k}"><div class="lt-h"><span class="dang-n">{num}</span><span class="lvl">{stars} {lvl_name}</span>{rel}<span class="lt-k">đáp số: bảng cuối sách</span></div>'
                         f'<div class="lt-t">{title}</div>{prob}</div>')
    for c in keys.challenges:
        items.append(f'<div class="lt lt-ch"><div class="lt-h"><span class="dang-n">THỬ THÁCH</span><span class="lvl">{c["stars"]}</span>'
                     f'<span class="lt-k">đáp số: bảng cuối sách, số <b>{c["n"]}</b></span></div><p>{c["q"]}</p></div>')
    if not items: return ''
    return bw.to_print(f'<section class="ltsec" data-neo="luyen-them"><div class="sec-band"><span class="sb-k">LUYỆN THÊM — BÀI TƯƠNG TỰ</span>'
                       f'<span class="sb-t">Làm vào vở · chọn mức ★ vừa sức · đáp số ở bảng cuối sách · lời giải đầy đủ: quét mã QR</span></div>'
                       + ''.join(items) + '</section>')


# ------------------------------------------------------------------ tự luận
def fetch_img(url):
    IMG.mkdir(parents=True, exist_ok=True)
    h = hashlib.md5(url.encode()).hexdigest()[:16]
    dst = IMG / f'{h}.jpg'
    if not dst.exists():
        raw = IMG / f'{h}.src'
        if url.startswith('/'):   # ảnh của chính website (public/…): lấy file trong repo, không tải mạng
            loc = REPO / 'public' / url.lstrip('/')
            if not loc.exists(): print('  ! thiếu ảnh', url); return None
            raw.write_bytes(loc.read_bytes())
        else:
            subprocess.run(['curl', '-sS', '-L', '-m', '40', '-o', str(raw), url], capture_output=True, text=True)
        try:
            im = Image.open(raw).convert('L')
            if im.width > 1000:
                im = im.resize((1000, round(im.height * 1000 / im.width)), Image.LANCZOS)
            im.save(dst, 'JPEG', quality=78, optimize=True)
        except Exception as e:
            print('  ! ảnh lỗi', url, e); return None
        finally:
            raw.unlink(missing_ok=True)
    return f'../assets/img/{h}.jpg'


SVG_SKIP = ('qr', 'cv-art', 'co-art', 'lopen', 'ico', 't1')


def svg_mm(svg):
    """Bề rộng in (mm) của một SVG sao cho chữ trong hình ≈ 9pt (nhỏ nhất ≥ 7,6pt): chữ hình không được to gấp đôi chữ thân."""
    vb = re.search(r'viewBox="([^"]+)"', svg[:400], re.I)
    if not vb: return None
    w = float(vb.group(1).split()[2])
    if w < 100: return None
    fs = [float(x) for x in re.findall(r'font-size(?:="|:\s*)([\d.]+)', svg)] or [14.0]
    fs.sort(); med = fs[len(fs) // 2]
    s = max(3.17 / med, 2.68 / fs[0])
    return round(min(max(w * s, 48), 120), 1)


def fit_figs(html):
    """Hình SVG in theo cỡ chữ của hình (svg_mm). Hình ≤100 mm nổi phải để chữ chạy bên trái; đoạn ngắn ngay trước hình
    ('Quan sát Hình N dưới đây') kéo xuống cạnh hình. Hình trong khung Thí nghiệm cũng nổi phải trong khung."""
    def fig(m):
        blk = m.group(0)
        if 'photo' in m.group(1): return blk
        sv = re.search(r'<svg\b.*?</svg>', blk, re.S)
        w = svg_mm(sv.group(0)) if sv else None
        if not w: return blk
        sv2 = re.sub(r'(<svg\b[^>]*?)\s+style="[^"]*"', r'\1', sv.group(0), count=1)
        blk = blk.replace(sv.group(0), re.sub(r'<svg\b', f'<svg style="width:{w}mm"', sv2, count=1), 1)
        if w <= 100:
            blk = blk.replace(f'class="{m.group(1)}"', f'class="{m.group(1)} fl"', 1)
            blk = blk.replace('<figure', f'<figure style="width:{w + 5}mm"', 1)
        return blk
    html = re.sub(r'<figure class="(fig[^"]*)"[^>]*>.*?</figure>', fig, html, flags=re.S)
    # đoạn dẫn ngắn ngay trước hình nổi → đặt sau hình để nằm cạnh hình
    html = re.sub(r'(<p>(?:(?!</p>).){0,160}?)dưới đây(.{0,60}?</p>)\s*(<figure class="fig[^"]* fl"[^>]*>.*?</figure>)',
                  lambda m: m.group(3) + m.group(1) + 'bên cạnh' + m.group(2), html, flags=re.S)
    # SVG trần trong khung thí nghiệm / đề bài
    def bare(m):
        sv = m.group(0)
        if 'style="width' in sv[:80]: return sv
        pre = html_ref[max(0, m.start() - 160):m.start()]
        if any(f'class="{k}' in pre[-60:] for k in SVG_SKIP): return sv
        w = svg_mm(sv)
        if not w: return sv
        sv = re.sub(r'(<svg\b[^>]*?)\s+style="[^"]*"', r'\1', sv, count=1)
        if w <= 100 and re.search(r'<svg\b[^>]*\bclass="', sv): return re.sub(r'(<svg\b[^>]*?)\bclass="', f'\\1style="width:{w}mm" class="svfl ', sv, count=1)
        return re.sub(r'<svg\b', f'<svg class="svfl" style="width:{w}mm"' if w <= 100 else f'<svg style="width:{w}mm"', sv, count=1)
    html_ref = html
    return re.sub(r'<svg\b.*?</svg>', bare, html, flags=re.S)


def local_imgs(html):
    """Mọi <img> trong trang in phải là file cục bộ đen–trắng, không lazy: ảnh đường dẫn web ('/assets/…') mở bằng file://
    không tải được, và `loading="lazy"` làm img.decode() trong book.js treo vĩnh viễn (Paged.js không bao giờ chạy)."""
    def rep(m):
        tag = re.sub(r'\s(?:loading|decoding|srcset|sizes|width|height|style)="[^"]*"', '', m.group(0))
        src = re.search(r'\ssrc="([^"]*)"', tag)
        if src and (src.group(1).startswith('/') or src.group(1).startswith('http')):
            loc = fetch_img(src.group(1))
            if not loc: return ''
            tag = tag.replace(src.group(0), f' src="{loc}"')
        return tag
    return re.sub(r'<img\b[^>]*>', rep, html)


def strip_attrs(el):
    for t in el.find_all(True):
        if t.name == 'img':
            src = t.get('src', '')
            local = fetch_img(src) if src.startswith('http') else src
            t.attrs = {'src': local or '', 'class': ['pimg']}
        elif t.name in ('td', 'th'):
            t.attrs = {k: v for k, v in t.attrs.items() if k in ('colspan', 'rowspan')}
        else:
            t.attrs = {}


def prob_html(raw):
    raw = re.sub(r'</?strong>', '', raw)
    segs = [x for x in re.split(r'\s*<br\s*/?>\s*', raw) if re.sub(r'<[^>]+>|\s', '', x) or '<img' in x]
    # bỏ "Bài n." đầu đề (đã có huy hiệu); giữ nguồn trích dẫn
    if segs:
        segs[0] = re.sub(r'(?:(<img[^>]*>)\s*)?Bài\s*\d+\s*[.:]*\s*', lambda m: (m.group(1) or ''), segs[0], count=1)
        segs[0] = re.sub(r'<em>\s*(\(Trích[^<]*\))\s*</em>', r'<span class="src">\1</span> ', segs[0])
        segs[0] = re.sub(r'^\s*:\s*', '', segs[0])
    rest = segs[1:]
    if len(rest) >= 2:
        out, label = [], 0
        for sgm in rest:
            plain_t = re.sub(r'<[^>]+>', '', sgm).strip()
            if plain_t.endswith(':') and label == 0:
                out.append(sgm); continue
            out.append(f'<span class="sub-l">{chr(97+label)})</span> {sgm}'); label += 1
        rest = out
    return ''.join(f'<p>{x}</p>' for x in ([segs[0]] if segs else []) + rest)


def render_tuluan(tl, lid, keys):
    if not tl or not tl.get('body_html'):
        return ''
    html = tl['body_html']
    html = bw.to_print(html)
    html = re.sub(r'<span class="ico">(?=<svg[^>]*><path d="M12 3l10 18H2L12 3z")', '<span class="ico ico-warn">', html)   # ⚠: nhận gợi ý quiz sau protect_svgs
    html, store = protect_svgs(html)
    soup = soup_of(html)
    items, cur = [], None
    for el in soup.children:
        if not isinstance(el, Tag): continue
        if el.name == 'h4':
            cur = {'title': plain(el), 'prob': '', 'sol': ''}; items.append(cur)
        elif el.name == 'div' and el.find('table') and cur is not None:
            ths = el.find_all('th')
            block = ''
            for th in ths:
                strip_attrs(th)
                block += th.decode_contents()
            tds = el.find_all('td')
            cur['prob'] = block
        elif el.name == 'details' and cur is not None:
            s = el.find('summary')
            if s: s.extract()
            strip_attrs(el)
            cur['sol'] = el.decode_contents()
    picked, cnt = [], {}
    for it in items:
        mm = re.match(r'Bài\s*\d+\s*·\s*(.*)', it['title']); lv = mm.group(1) if mm else ''
        cnt[lv] = cnt.get(lv, 0) + 1
        if cnt[lv] <= 2: picked.append(it)
    skipped = len(items) - len(picked)
    items = picked
    out = []
    for it in items:
        m = re.match(r'Bài\s*(\d+)\s*·\s*(.*)', it['title'])
        num, lvl = (m.group(1), m.group(2)) if m else ('', '')
        stars, lvl_name = LEVEL.get(lvl, ('', lvl.upper()))
        prob = prob_html(it['prob'])
        sol_plain = re.sub(r'<[^>]+>|\$[^$]*\$', 'x', it['sol'])
        n_lines = max(3, min(6, round(len(sol_plain) / 110) + 2))
        kn = keys.add(kind='tuluan', tag=f'Bài {num}', body=it['sol'], where='Tự luyện')
        out.append(f'''<div class="tl-prob">
<div class="tp-h"><span class="tp-n">BÀI {num}</span><span class="lvl">{stars} {lvl_name}</span><span class="tp-k">đáp án số {kn} · cuối bài</span></div>
<div class="tp-t">{prob}</div>
<div class="tp-w">{dl(n_lines)}</div></div>''')
    if skipped:
        out.append(f'<p class="more-web">Còn {skipped} bài tự luyện khác (đủ ba mức) trên web — quét mã QR đầu bài.</p>')
    return restore_svgs('\n'.join(out), store)


# ------------------------------------------------------------------ đáp án
def render_keys(keys, lid):
    if not keys.items and not keys.formulas: return ''
    rows = []
    for k in keys.items:
        n = k['n']; where = f'mục {k["where"]}' if k.get('where') else ''
        if k['kind'] == 'quiz':
            no = f'<p class="k-no"><b>Nếu em chọn sai:</b> {k["no"]}</p>' if k['no'] else ''
            ok = k['ok']
            rows.append(f'<div class="k"><div class="k-h"><span class="k-n">{n}</span><span class="k-t">{k["tag"].capitalize()} <small>{where}</small></span><span class="k-a">{k["letter"]}</span></div><div class="k-b">{ok}{no}</div></div>')
        elif k['kind'] == 'bt':
            rows.append(f'<div class="k k-sol"><div class="k-h"><span class="k-n">{n}</span><span class="k-t">{k["tag"]} <small>{k["title"]}</small></span></div><div class="k-b">{k["body"]}</div></div>')
        elif k['kind'] == 'thuthach':
            rows.append(f'<div class="k"><div class="k-h"><span class="k-n">{n}</span><span class="k-t">Thử thách <small>{where}</small></span></div><div class="k-b"><p>{k["body"]}</p></div></div>')
        else:
            q = f'<p class="k-q">{k["q"]}</p>' if k.get('q') else ''
            rows.append(f'<div class="k"><div class="k-h"><span class="k-n">{n}</span><span class="k-t">{k["tag"]} <small>{where}</small></span></div><div class="k-b">{q}{k["body"]}</div></div>')
    fm = ''
    if keys.formulas:
        cells = ''.join(f'<div class="fm"><i class="fbn">{i}</i><span>{"$$" + f["tex"] + "$$" if f["display"] else "$" + f["tex"] + "$"}</span></div>'
                        for i, f in enumerate(keys.formulas, 1))
        fm = f'<div class="fm-box"><div class="fm-h">Công thức điền khuyết <small>(ô vuông nhỏ có số trong bài)</small></div><div class="fm-g">{cells}</div></div>'
    return ('<section class="keys"><header class="keys-h"><span class="keys-tag">ĐÁP ÁN &amp; GỢI Ý</span>'
            '<span class="keys-tip">Đáp án các câu hỏi và ô điền trong bài. Làm xong rồi mới mở. Luyện tập và lời giải bài tập: trên web.</span></header>'
            f'{fm}<div class="keys-c">{"".join(rows)}</div></section>')


# ------------------------------------------------------------------ trang bài
def head_html(title, start=1, extra=''):
    return f'''<!doctype html><html lang="vi"><head><meta charset="utf-8"><title>{title}</title>
<link rel="stylesheet" href="../node_modules/katex/dist/katex.min.css">
<link rel="stylesheet" href="../node_modules/@fontsource/be-vietnam-pro/400.css">
<link rel="stylesheet" href="../node_modules/@fontsource/be-vietnam-pro/400-italic.css">
<link rel="stylesheet" href="../node_modules/@fontsource/be-vietnam-pro/500.css">
<link rel="stylesheet" href="../node_modules/@fontsource/be-vietnam-pro/700.css">
<link rel="stylesheet" href="../node_modules/@fontsource/be-vietnam-pro/800.css">
<link rel="stylesheet" href="../node_modules/@fontsource/bricolage-grotesque/700.css">
<link rel="stylesheet" href="../node_modules/@fontsource/bricolage-grotesque/800.css">
<link rel="stylesheet" href="../node_modules/@fontsource/caveat/600.css">
<link rel="stylesheet" href="book.css">
<style>body{{counter-reset:page {start - 1}}}{extra}</style>
<script src="../node_modules/katex/dist/katex.min.js"></script>
<script src="../node_modules/katex/dist/contrib/auto-render.min.js"></script>
<script src="../node_modules/qrcode-generator/dist/qrcode.js"></script>
<script>window.PagedConfig={{auto:false}}</script>
<script src="../node_modules/pagedjs/dist/paged.polyfill.js"></script>
<script src="book.js" defer></script>
</head><body data-start="{start}">'''


def build_lesson(lid, start=1, filler=False):
    L = load_lesson(lid)
    keys = Keys(); CUR['lid'] = lid
    marks = tiet_marks(lid, bool(L['bt']))
    theory, obj = convert_theory(L['theory'], lid, keys, marks)
    bt_html = tl_html = ''
    main = []
    if L['bt']:
        bt_html, main = render_bt(L['bt'], lid, keys, marks)
        tl_html = ''
    lt_html = render_luyen_them(L['bt'], lid, keys, main)
    keys_html = render_keys(keys, lid)
    chap = f'CHƯƠNG {CHAPTER["num"]} · {CHAPTER["title"].upper()}'
    idx = CHAPTER['lessons'].index(lid)
    minimap = ''.join('■' if i == idx else '□' for i in range(len(CHAPTER['lessons'])))
    obj_html = ''
    if obj:
        lis = ''.join(f'<li>{x}</li>' for x in obj['lis'])
        obj_html = f'<div class="objectives"><div class="ob-h">{bw.ICONS["target"]} Mục tiêu bài học</div><ul>{lis}</ul><p class="ob-t">{obj["tail"]}</p></div>'
        obj_html = bw.to_print(obj_html)
    nn = f'{L["num"]:02d}'
    hero = f'''<header class="lopen">
  <div class="lo-top"><span>{chap}</span><span>BÀI {L["num"]}</span></div>
  <div class="lo-num">{nn}</div>
  <h1 class="lo-title">{L["name"]}</h1>
  <div class="lo-qr"><span class="qr" data-url="{lesson_url(lid)}"></span><span class="qr-t">Quét mã<br>để xem mô phỏng<br>& làm bài trực tuyến</span></div>
</header>'''
    html = head_html(L['title'], start)
    html += f'''<section class="lesson" data-chap="{chap}" data-lesson="Bài {L['num']}. {L['name']}" data-map="{minimap}">
{hero}
{obj_html}
<div class="theory">{theory}</div>
</section>'''
    if bt_html:
        html += f'<section class="btsec" data-neo="bai-tap-mau"><div class="sec-band"><span class="sb-k">BÀI TẬP MẪU</span><span class="sb-t">Đọc đề · tách dữ liệu · chọn công thức · ghi lời giải cùng thầy cô</span></div>{bt_html}</section>'
    html += lt_html
    web = (f'<div class="websec"><div class="ws-i"><span class="qr" data-url="{lesson_url(lid)}"></span><div><div class="ws-h">Ở nhà: luyện tập &amp; giải đề</div>'
           '<p>Trắc nghiệm, tự luận ba mức, lời giải chi tiết, theo dõi tiến độ.</p></div></div>'
           f'<div class="ws-i"><span class="qr" data-url="{answers_url(lid)}"></span><div><div class="ws-h">Đáp án &amp; gợi ý</div>'
           '<p>Phân tích từng câu, ô điền, lời giải mọi Dạng. Làm xong rồi hãy quét.</p></div></div></div>')
    html += web
    if tl_html:
        html += f'<section class="tlsec"><div class="sec-band"><span class="sb-k">TỰ LUYỆN</span><span class="sb-t">Từ dễ đến khó · viết bài làm vào chỗ chấm</span></div>{tl_html}</section>'
    if filler:
        import front
        html += front.filler()
    html += '</body></html>'
    out = SRC / f'lesson-{lid}.html'
    out.write_text(fit_figs(local_imgs(html)))
    return out, keys


def answers_data(lid):
    """Đáp án & gợi ý của một bài (cùng số thứ tự với sách) — không ghi file."""
    bw.WEB = True
    try:
        L = load_lesson(lid); keys = Keys(); CUR['lid'] = lid
        convert_theory(L['theory'], lid, keys)
        items = []
        for k in keys.items:
            if k['kind'] not in ('quiz', 'selfq', 'fill', 'thuthach'): continue
            items.append({'n': k['n'], 'kind': k['kind'], 'tag': (k.get('tag') or '').capitalize() if k['kind'] == 'quiz' else k.get('tag', ''),
                          'where': k.get('where', ''), 'letter': k.get('letter', ''), 'q': k.get('q', ''),
                          'ok': k.get('ok', ''), 'no': k.get('no', ''), 'body': k.get('body', ''),
                          **({'dapSo': k['dapSo']} if k.get('dapSo') else {})})
        worked = []
        bt = L['bt'] or {'dang_bai': []}
        main = dang_chung(lid, len(bt['dang_bai']))
        for i, x in enumerate(bt['dang_bai'], 1):
            parts = [p.strip() for p in x['label'].split('·')]
            worked.append({'n': i, 'label': ' · '.join(parts[:2]), 'title': ' · '.join(parts[2:]) or x.get('topic', ''),
                           'solution': x['solution_html'], 'answer': bw.to_print(dang_answer(x)),
                           'inClass': i in main, 'similarTo': 0 if i in main else similar_to(x, bt, main)})
    finally:
        bw.WEB = False
    return {'lessonId': lid, 'title': L['title'], 'num': L['num'], 'name': L['name'],
            'chapter': f'CHƯƠNG {CHAPTER["num"]} · {CHAPTER["title"].upper()}',
            'formulas': [{'n': i, 'tex': f['tex'], 'display': f['display']} for i, f in enumerate(keys.formulas, 1)],
            'items': items, 'worked': worked}


def export_web(lid):
    """Ghi đáp án cho trang /sach/dap-an/?bai=<id>&b=<bản>: public/sach-data/dap-an-<id>-b<bản>.json (giữ file
    bản cũ cho sách đã phát) + dap-an-<id>.json = bản mới nhất (QR sách in trước khi có số bản, không có &b)."""
    data = answers_data(lid)
    d = REPO / 'public' / 'sach-data'
    d.mkdir(parents=True, exist_ok=True)
    if BAN['n']:
        data = {**data, 'ban': BAN['n'], 'sach': SACH['ma']}
        (d / f'dap-an-{lid}-b{BAN["n"]}.json').write_text(json.dumps(data, ensure_ascii=False))
    out = d / f'dap-an-{lid}.json'
    out.write_text(json.dumps(data, ensure_ascii=False))
    return out, data


use(os.environ.get('BOOK_SACH', 'l10-ch2-dong-hoc'))

if __name__ == '__main__':
    cmd = sys.argv[1]
    if cmd == 'lesson':
        p, k = build_lesson(int(sys.argv[2]), int(sys.argv[3]) if len(sys.argv) > 3 else 1)
        print(p, len(k.items), 'đáp án')
    elif cmd == 'web':
        BAN['n'] = sach.doc_khoa(SACH['ma']).get('ban', 0)
        for lid in CHAPTER['lessons']:
            print(export_web(lid)[0])
    elif cmd == 'all':
        for lid in CHAPTER['lessons']:
            p, k = build_lesson(lid); print(p, len(k.items))
