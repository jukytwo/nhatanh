# -*- coding: utf-8 -*-
"""Bộ thử Luyện thi Starters. python thu.py <phần,phần|tat> [thư mục ảnh]
Phần: gan, kiem, luyen, thi, dodang, gop, cu, tieng, cau (sinh cau_moi_a.json), anh. Tự mở máy chủ tĩnh cổng 8871 trên web/, mỗi lần một trình duyệt, xong thì tắt."""
import sys, os, json, threading, functools, http.server, subprocess, re, hashlib
from playwright.sync_api import sync_playwright
D = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, D); W = os.path.join(D, 'web'); U = 'http://127.0.0.1:8871/index.html'
GIA = """(() => { window.__doc = []; window.__loi = [];
  const xong = (o, f) => setTimeout(() => { try { f && f(); } catch (e) { __loi.push(String(e)); } }, 4);
  HTMLMediaElement.prototype.play = function () { const s = this.src || ''; if (s.startsWith('data:')) return Promise.resolve(); __doc.push('tep:' + s.split('/').pop().slice(0, 16)); const a = this; setTimeout(() => { a.onended ? a.onended() : a.dispatchEvent(new Event('ended')); }, 4); return Promise.resolve(); };
  if (window.speechSynthesis) { speechSynthesis.speak = u => { __doc.push('may:' + u.lang.slice(0, 2) + ':' + u.pitch.toFixed(2) + ':' + u.text); xong(0, () => u.onstart && u.onstart()); setTimeout(() => u.onend && u.onend(), 6); }; speechSynthesis.cancel = () => {}; }
})();"""
class Im(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
    def copyfile(self, a, b):
        try: super().copyfile(a, b)
        except (BrokenPipeError, ConnectionResetError): pass
def may_chu():
    s = http.server.ThreadingHTTPServer(('127.0.0.1', 8871), functools.partial(Im, directory=W)); threading.Thread(target=s.serve_forever, daemon=True).start(); return s
SAI = []; DEM = [0]
def kt(dk, ten):
    DEM[0] += 1
    if not dk: SAI.append(ten); print('  HỎNG:', ten)
    return dk
class Trang:
    """Một trình duyệt, một trang; đóng ngay khi xong"""
    def __init__(s, w=390, h=844, gia=True, st=None): s.w, s.h, s.gia, s.st = w, h, gia, st
    def __enter__(s):
        s.pw = sync_playwright().start(); s.b = s.pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'])
        s.c = s.b.new_context(viewport={'width': s.w, 'height': s.h}, has_touch=s.w < 1000, device_scale_factor=1, permissions=['microphone'], service_workers='block'); s.g = g = s.c.new_page(); s.loi = []
        s.c.route('**/*', lambda r: r.continue_() if r.request.url.startswith(('http://127.0.0.1', 'data:', 'blob:')) else r.abort())
        g.on('pageerror', lambda e: s.loi.append(str(e))); g.on('console', lambda m: s.loi.append(m.text + ' ' + m.location.get('url', '')[-60:]) if m.type == 'error' and 'ERR_FAILED' not in m.text and 'favicon' not in str(m.location) else None)
        if s.gia: g.add_init_script(GIA)
        g.goto(U); g.wait_for_function('VOX.ready'); g.evaluate('ST.nhanh = 0.002; gestured = true')
        if s.st is not None: g.evaluate('x => { prof().st = x; save(); }', s.st)
        return s
    def __exit__(s, *a):
        s.b.close(); s.pw.stop(); kt(not s.loi, f'lỗi JS ở {s.w}: {s.loi[:3]}')
    def di(s, h, cho='.st-san, .st-dau'):
        s.g.evaluate('h => go(h)', h); s.g.wait_for_selector(cho); s.g.wait_for_timeout(60)
    def tran(s, ten):
        r = s.g.evaluate("""() => { const W = document.documentElement.clientWidth, o = []; if (document.documentElement.scrollWidth > W) o.push('trang ' + document.documentElement.scrollWidth); document.querySelectorAll('#app *, .overlay *').forEach(e => { if (e.closest('svg') && e.tagName !== 'svg') return; const r = e.getBoundingClientRect(); if (r.width && (r.right > W + 1.5 || r.left < -1.5) && !e.closest('.st-cuon')) o.push(e.className || e.tagName); }); document.querySelectorAll('.st-san button, .st-dau button, .result button').forEach(e => { const r = e.getBoundingClientRect(); if (r.width && !e.disabled && !(e.classList.contains('st-b-lo') && !document.querySelector('.st-gio')) && (r.height < 47.5 || r.width < 47.5)) o.push('nhỏ ' + e.className + ' ' + r.width.toFixed(0) + 'x' + r.height.toFixed(0)); if (e.scrollWidth > e.clientWidth + 2) o.push('chữ tràn nút ' + e.className + ' ' + e.textContent.trim().slice(0, 20)); }); return [...new Set(o)].slice(0, 5); }""")
        kt(not r, f'{ten} ở {s.w}: {r}')
    def cham_svg(s, sel):
        """chạm đúng giữa vùng chạm của một hình trong tranh, chỗ đó phải thật sự thuộc hình ấy"""
        g = s.g; g.eval_on_selector(sel, "e => e.scrollIntoView({block:'center'})"); r = g.eval_on_selector(sel, "e => { const v = e.querySelector('.st-vung') || e, b = v.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2, t = document.elementFromPoint(x, y); return { x, y, w: b.width, h: b.height, ok: !!t && e.contains(t) }; }")
        kt(r['ok'], f'{sel} bị che ở {s.w}'); kt(min(r['w'], r['h']) >= 47, f'{sel} vùng chạm nhỏ {r["w"]:.0f}x{r["h"]:.0f} ở {s.w}'); g.mouse.click(r['x'], r['y'])

# ---------- Trả lời từng bài nghe ----------
def nghe_tra(T, id, i, dung, k=1):
    g = T.g; d = g.evaluate('([id, i]) => ST.NG[id].dap(i)', [id, i])
    if id == 'nghe1':
        p = d['p'] if dung else (d['p'] + 1) % 7
        if p == 0: p = 4
        g.click(f'.st-ten[data-t="{d["t"]}"]'); T.cham_svg(f'.st-ng[data-i="{p}"]')
    elif id == 'nghe2':
        tra = (str(d) if dung else ('19' if str(d).isdigit() else 'Tom')).upper()
        if g.is_visible('.st-phim.so[data-c="1"]') != tra.isdigit(): g.click('.st-phim.doi')
        for ch in tra: g.click(f'.st-phim[data-c="{ch}"]')
        if g.query_selector('.st-gui'): g.click('.st-gui')
    elif id == 'nghe3': g.click(f'.st-abc[data-j="{d if dung else (d + k) % 3}"]')
    else: g.click(f'.st-but [data-m="{d["m"] if dung else ("brown" if d["m"] != "brown" else "red")}"]'); T.cham_svg(f'.st-bong[data-i="{d["b"]}"]')
def nghe_luyen(T, id, dung, lai=False):
    g = T.g; n = g.evaluate("[...document.querySelectorAll('.st-cham.ok, .st-cham.no')].length")
    if not lai: g.click('.st-tiep')
    for i in range(5):
        g.wait_for_selector(f'.st-cham.on[data-i="{i}"]')
        if not dung:
            nghe_tra(T, id, i, False); g.wait_for_selector('.st-bao.no'); kt(not g.query_selector('.st-tiep'), f'{id} câu {i + 1}: sai mà vẫn cho qua')
            if i == 0: g.wait_for_timeout(700); nghe_tra(T, id, i, False, 2); g.wait_for_timeout(60); kt(bool(g.query_selector('.sang')) or id == 'nghe2', f'{id}: sai hai lần chưa chỉ đáp án')
            g.wait_for_timeout(520)
        nghe_tra(T, id, i, True); g.wait_for_selector('.st-tiep'); kt(bool(g.query_selector('.st-bao.ok')), f'{id} câu {i + 1}: đúng mà không báo đúng'); g.click('.st-tiep')
def nghe_thi(T, id, dung, giua=None):
    """nghe đủ hai lần rồi làm; giua: gọi sau lần nghe thứ nhất"""
    g = T.g; g.evaluate('__doc = []')
    for k in (1, 2):
        g.wait_for_selector(f'.st-nghe:not([disabled]):has-text("lần {k}")'); g.click('.st-nghe'); g.wait_for_selector('.st-xong' if k == 2 else '.st-nghe:not([disabled]):has-text("lần 2")', timeout=60000)
        if k == 1 and giua: giua()
    kt(not g.query_selector('.st-nghe'), f'{id}: thi mà nghe được hơn hai lần')
    if not giua:   # đếm thật: mỗi câu của bài vang lên đúng hai lần (tệp thu hay giọng máy)
        lech = g.evaluate("""id => { const m = {}, dung = (k, n) => m[k] = (m[k] || 0) + n; __doc.forEach(x => dung(x.startsWith('tep:') ? x.slice(4) : x.split(':').slice(3).join(':'), 1));
          const c = {}; ST.NG[id].doan.flat().forEach(x => ST.tach(x.t).forEach(t => { const k = x.v === 'b' ? ST.key(t) : vkey('en', t), z = VOX.has[k] ? k : t; c[z] = (c[z] || 0) + 2; })); return Object.keys(c).filter(k => m[k] !== c[k]).map(k => k + ' ' + m[k] + '/' + c[k]).slice(0, 4); }""", id); kt(not lech, f'{id}: số lần nghe lệch {lech}')
    for i in range(5):
        if id in ('nghe2', 'nghe3'): g.click(f'.st-cham[data-i="{i}"]')
        if id == 'nghe2':
            while g.evaluate("(document.querySelector('.st-o span') || {}).textContent"): g.click('.st-phim.xoa')
        nghe_tra(T, id, i, dung)
    kt(not g.query_selector('.st-bao.ok, .sang'), f'{id}: thi mà lộ đúng sai'); T.tran('thi ' + id); g.click('.st-xong')
    if g.query_selector(f'.st-san[data-phan={id}] .st-xong'): kt(not dung, id + ': làm đủ mà vẫn bị hỏi'); g.click('.st-xong')
try: import thu_b_dieu as B   # cách trả lời Đọc viết, Nói
except ImportError: B = None
def ds(T, ky): return T.g.evaluate('k => ST.ds(k).map(x => [x.id, x.cau, x.tuCham])', ky)

# ---------- Các phần thử ----------
def gan():
    f = os.path.join(W, 'index.html'); goc = open('/home/claude/nhatanh/index.html', 'rb').read(); open(f, 'wb').write(goc)
    ma = lambda: hashlib.md5(open(f, 'rb').read()).hexdigest(); r = []
    for _ in range(2): print(' ', subprocess.run([sys.executable, os.path.join(D, 'gan.py'), f], capture_output=True, text=True, check=True).stdout.strip()); r.append(ma())
    kt(r[0] == r[1], 'gắn lại ra tệp khác'); s = open(f, encoding='utf-8', newline='').read()
    s = re.sub(r'/\*ST-(CSS|JS)\*/.*?/\*ST-\1-HET\*/\n', '', s, flags=re.S); kt(s.encode() == goc, 'gỡ khối ST ra không còn đúng app gốc')
def kiem():
    with Trang() as T:
        r = T.g.evaluate("""() => { const o = [], ok = (d, t) => { if (!d) o.push(t); }, N = ST.NG, lo = (id, i) => N[id].doan[i + 1].map(x => x.t).join(' '), T1 = ST.N1.nguoi;
          const dem = Object.fromEntries(['nghe', 'doc', 'noi'].map(k => [k, ST.ds(k).map(x => x.cau)]));
          for (const id in N) for (let i = 0; i < 5; i++) { ok(N[id].dung(i, N[id].dap(i)), id + ' đáp án ' + i + ' không tự đúng'); ok(N[id].giai(i) && N[id].goi(i), id + ' thiếu giải thích ' + i); }
          /* 1: tên, màu trong lời phải là của đúng người đó; mỗi câu nhắc đúng một tên */
          ok(new Set(T1.map(p => p.ten)).size === 7, 'tên trùng'); ok(!T1.some(p => p.ten === ST.N1.du), 'tên thừa lại có người');
          for (let i = 0; i < 5; i++) { const d = N.nghe1.dap(i), p = T1[d.p], s = lo('nghe1', i), k = T1.map(x => x.ten).concat(ST.N1.du).filter(t => t && new RegExp('\\\\b' + t + '\\\\b').test(s)); ok(k.length === 1 && k[0] === p.ten, 'nghe1 câu ' + i + ' nhắc tên ' + k); const mau = Object.keys(ST.M).filter(m => new RegExp('\\\\b' + m + '\\\\b').test(s)); ok(mau.every(m => [p.ao, p.quan, p.vay, p.mu, p.vat].includes(m)), 'nghe1 màu lạ ' + i + mau); ok(!/\\b(he|his)\\b/i.test(s) || p.g === 'he', 'nghe1 sai he/she ' + i); ok(!/\\b(she|her)\\b/i.test(s) || p.g === 'she', 'nghe1 sai he/she ' + i); }
          const mo = T1.filter(p => p.mu).map(p => p.mu); ok(new Set(mo).size === mo.length, 'hai mũ cùng màu');
          /* 2: từ được đánh vần đúng, số trong lời là số trong dữ liệu */
          const S = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' ');
          for (let i = 0; i < 5; i++) { const d = N.nghe2.dap(i), s = lo('nghe2', i); if (/^\\d+$/.test(d)) ok(new RegExp('\\\\b' + S[+d] + '\\\\b', 'i').test(s), 'nghe2 thiếu số ' + d); else ok(s.includes(d.toUpperCase().split('').join(', ') + '.'), 'nghe2 đánh vần ' + d); }
          /* 3: ba tranh khác nhau, chỉ một tranh hợp lời */
          N.nghe3.Q3.forEach((q, i) => { ok(new Set(q.o.map(x => ST.veN3(x))).size === 3, 'nghe3 tranh trùng ' + i); });
          /* 4: chỗ của bóng kiểm bằng hình học, màu bằng lời */
          const B = ST.N4.bong, O = ST.N4.DO, r = ST.N4.r, tren = (b, d) => b.x > d.x && b.x < d.x + d.w && Math.abs(b.y + r - d.y) <= 2, duoi = (b, d) => b.x > d.x && b.x < d.x + d.w && b.y - r > d.y + d.h * .4 && b.y + r <= d.y + d.h + 3, hinh = { 'on the table': b => tren(b, O.ban), 'on the bed': b => tren(b, O.giuong), 'on the bookcase': b => tren(b, O.ke), 'under the chair': b => duoi(b, O.ghe), 'in the box': b => b.x > O.hop.x && b.x < O.hop.x + O.hop.w && b.y < O.hop.y + r && b.y > O.hop.y - r, 'next to the cat': b => Math.abs(b.x - O.meo.x) < 60 && Math.abs(b.y + r - O.meo.y - O.meo.c / 2) < 6, "in the boy's hands": b => b.x === O.be.x && b.y > O.be.y - O.be.c * .6 && b.y < O.be.y - O.be.c * .3 };
          ok(B.length === 7, 'không đủ 7 bóng'); B.forEach(b => ok(hinh[b.cho](b), 'bóng sai chỗ: ' + b.cho)); ok(new Set(B.filter(b => b.mau).map(b => b.mau)).size === 6, 'màu trùng');
          for (let i = 0; i < 5; i++) { const s = lo('nghe4', i), b = B[i + 1], k = Object.keys(ST.M).filter(m => new RegExp('\\\\b' + m + '\\\\b', 'i').test(s)); ok(k.includes(b.mau) && k.every(m => m === b.mau || m === b.nham), 'nghe4 màu ' + i + k); }
          B.forEach((a, i) => B.forEach((b, j) => { if (j > i) ok(Math.hypot(a.x - b.x, a.y - b.y) > 54, 'hai bóng gần nhau ' + i + j); }));
          /* gộp mẫu câu */
          return { o, dem, loi: ST.cau.filter(x => x.v !== 'vi').map(x => x.t).join(' ') + ' ' + ST.NG.nghe1.doan.length }; }""")
        for x in r['o']: kt(False, x)
        kt(True, ''); print('  số câu:', r['dem']); kt(sum(r['dem']['nghe']) == 20, 'Nghe không đủ 20 câu')
        if B: kt(sum(r['dem']['doc']) == 25, 'Đọc viết không đủ 25 câu'); kt(len(r['dem']['noi']) == 4, 'Nói không đủ 4 phần')
        tv = set(open(os.path.join(D, 'tu_starters.txt'), encoding='utf-8').read().split()); la = sorted({w for w in re.findall(r"[a-z]+(?:'[a-z]+)?", r['loi'].lower())} - tv); kt(not la, f'từ ngoài danh sách Starters: {la}')
def luyen():
    for w, h in ((390, 844), (360, 740), (820, 1180), (1180, 820)):
        for id, dg in [(f'nghe{k}', d) for k in (1, 2, 3, 4) for d in ((True, False) if w == 390 else (k % 2 == 0,))]:
            with Trang(w, h) as T:
                T.di('st/p/' + id); T.tran('luyện ' + id); nghe_luyen(T, id, dg); T.g.wait_for_selector('.overlay .result'); T.g.wait_for_timeout(450); T.tran('kết quả ' + id)
                r = T.g.evaluate("id => ({ l: prof().st.l[id], g: prof().log[0], sao: prof().stars })", id); kt(r['l']['c'] == (5 if dg else 0), f'{id} điểm {r["l"]}'); kt(r['g']['s'] == 'st' and r['g']['n'] == 5 and r['g']['st'] == (3 if dg else 0), f'{id} nhật ký {r["g"]}')
                kt('undefined' not in T.g.inner_text('.result'), id + ' chữ undefined')
                if not dg:
                    T.g.click('text=Làm lại 5 câu sai'); nghe_luyen(T, id, True, True); T.g.wait_for_selector('.overlay .result'); kt(T.g.evaluate("prof().log.length") == 1, id + ': làm lại mà ghi nhật ký lần nữa')
                T.g.click('.result .btn.white'); T.g.wait_for_selector('.st-dau')
        if B:
            with Trang(w, h) as T: L = ds(T, 'doc') + ds(T, 'noi')
            for id, n, tc in L:
                for dg in ((True, False) if w == 390 else (True,)):
                    with Trang(w, h) as T:
                        T.di('st/p/' + id); T.tran('luyện ' + id); B.luyen(T, id, dg); T.g.wait_for_selector('.overlay .result', timeout=15000); T.g.wait_for_timeout(450); T.tran('kết quả ' + id); l = T.g.evaluate("id => prof().st.l[id]", id)
                        kt(l['c'] == (n if dg else 0), f'{id} luyện {"đúng" if dg else "sai"} hết: {l}'); kt('undefined' not in T.g.inner_text('.result'), id + ' chữ undefined')
        print('  xong cỡ', w)
def thi_het(T, dung, thoat=False):
    g = T.g; T.di('st/thi'); g.click('.st-bd')
    for id in ('nghe1', 'nghe2', 'nghe3', 'nghe4'):
        g.wait_for_selector(f'.st-san[data-phan={id}]')
        def giua():
            nghe_tra(T, id, 0, dung) if id in ('nghe1', 'nghe4') else None
            g.evaluate("go('home')"); g.wait_for_timeout(120); kt(not g.evaluate('ST.C'), 'rời màn mà bài vẫn mở'); g.reload(); g.wait_for_function('VOX.ready'); g.evaluate('ST.nhanh = .002; gestured = true'); T.di('st'); kt('Làm tiếp' in g.inner_text('.st-thi'), 'không mời làm tiếp'); g.click('.st-thi'); g.wait_for_selector(f'.st-san[data-phan={id}]')
            if id == 'nghe1': kt(g.evaluate("Object.keys(stD().thi.cu.nghe1.tl).length") == 1, 'mất câu đã làm')
        nghe_thi(T, id, dung, giua if thoat else None)
    if B:
        g.wait_for_selector('text=Làm Đọc và viết'); kt('/20' not in g.inner_text('#app'), 'lộ điểm Nghe lúc nghỉ'); T.tran('nghỉ'); g.click('text=Làm Đọc và viết')
        for id, n, _ in ds(T, 'doc'):
            g.wait_for_selector(f'.st-san[data-phan={id}]')
            if thoat: B.thi_nua(T, id, dung); g.evaluate("go('home')"); g.wait_for_timeout(120); g.reload(); g.wait_for_function('VOX.ready'); g.evaluate('gestured = true'); T.di('st/thi'); g.wait_for_selector(f'.st-san[data-phan={id}]')
            T.tran('thi ' + id); B.thi(T, id, dung)
    g.wait_for_selector('.st-diem')
def thi():
    for w, h, dg in ((390, 844, True), (390, 844, False), (360, 740, True), (820, 1180, False), (1180, 820, True)):
        with Trang(w, h) as T:
            thi_het(T, dg); g = T.g; r = g.evaluate("(() => { const s = prof().st; return { cao: s.cao, thi: s.thi || null, d: ['nghe', 'doc'].map(k => { const x = stDiem(s.gan, k); return [x.c, x.n]; }), log: prof().log.map(l => [l.id, l.c, l.n]), kh: document.querySelectorAll('.st-diem .st-kh .on').length, a: s.gan.a }; })()")
            kt(r['thi'] is None, 'thi xong còn bài dở'); kt(r['d'][0] == [20 if dg else 0, 20], f'điểm Nghe {r["d"]}')
            if B: kt(r['d'][1] == [25 if dg else 0, 25], f'điểm Đọc viết {r["d"]}'); kt(r['kh'] == (10 if dg else 2), f'số khiên {r["kh"]}'); kt(len(r['log']) == 2, f'nhật ký thi {r["log"]}')
            kt(all(x and x[2] and x[3] for a in r['a'].values() for x in a), 'thiếu đáp án hay giải thích: ' + str([k for k, a in r['a'].items() if not all(x and x[2] and x[3] for x in a)]))
            for e in g.query_selector_all('.st-xem summary'): e.click()
            T.tran('kết quả thi'); t = g.inner_text('#app'); kt('undefined' not in t and 'null' not in t, 'chữ undefined ở kết quả'); print('  thi', w, 'đúng hết' if dg else 'sai hết', r['d'], 'khiên', r['kh'])
def dodang():
    with Trang() as T: thi_het(T, True, True); r = T.g.evaluate("['nghe', 'doc'].map(k => stDiem(prof().st.gan, k).c)"); print('  thoát giữa chừng mỗi bài rồi làm tiếp:', r); kt(r == ([20, 25] if B else [20, 0]), f'làm tiếp ra {r}')
    with Trang() as T:   # đóng giữa lúc đang nghe: vào lại nghe tiếp đúng đoạn, không được nghe lại từ đầu
        g = T.g; T.di('st/thi'); g.click('.st-bd'); g.wait_for_selector('.st-san'); g.evaluate('ST.nhanh = 1; __doc = []'); g.click('.st-nghe'); g.wait_for_selector('.st-nghe:has-text("Nghe câu tiếp")'); g.click('.st-nghe'); g.wait_for_timeout(250); g.evaluate("go('home')"); g.wait_for_timeout(100); d = g.evaluate('prof().st.thi.cu.nghe1'); g.evaluate("go('st/thi')"); g.wait_for_selector('.st-nghe'); kt('Nghe tiếp lần 1' in g.inner_text('.st-nghe') and d['l'] == 0 and d['d'] >= 1, f'nghe dở {d}')
        g.evaluate("go('st')"); g.wait_for_selector('.st-bo'); g.click('.st-bo'); g.click('.st-bo'); g.wait_for_timeout(80); kt(g.evaluate('!prof().st.thi && prof().st.bo > 0'), 'bỏ lượt thi không được')
def gop():
    with Trang() as T:
        r = T.g.evaluate("""() => { const o = [], ok = (d, t) => { if (!d) o.push(t); }, J = x => JSON.parse(JSON.stringify(x)), h = (st, t, x) => ({ v: 1, t, cur: 'b1', set: {}, profiles: [Object.assign({ id: 'b1', name: 'Nhật Anh', stars: 3, done: {}, log: [], created: 1, st }, x)] });
          const a = { l: { nghe1: { c: 5, g: 5, k: 2, t: 100 } }, cao: { nghe: 18 }, thi: { id: 50, b: 'nghe', i: 2, a: { nghe1: [[1, 'a', 'a', 'x']] }, cu: {}, tg: { nghe: 60, doc: 0 }, t: 90 } }, b = { l: { nghe1: { c: 3, g: 3, k: 5, t: 200 }, doc3: { c: 1, g: 1, k: 1, t: 10 } }, cao: { nghe: 12, doc: 20 }, gan: { id: 40, t: 45, a: {}, tg: {} } };
          for (const [x, y, tx, ty] of [[a, b, 1000, 2000], [a, b, 2000, 1000], [b, a, 1000, 2000], [b, a, 2000, 1000]]) { const A = h(J(x), tx), B = h(J(y), ty); vaGop(A, B); const s = A.profiles[0].st; ok(s.l.nghe1.c === 5 && s.l.nghe1.g === 3 && s.l.nghe1.k === 5 && s.l.doc3.c === 1, 'gộp luyện'); ok(s.cao.nghe === 18 && s.cao.doc === 20, 'gộp điểm cao'); ok(s.thi && s.thi.id === 50 && s.gan.id === 40, 'gộp bài dở'); const m = JSON.stringify(A); vaGop(A, J(A)); ok(JSON.stringify(A) === m, 'gộp lần hai đổi dữ liệu'); }
          const A = h(J(a), 1), B = h({ l: {}, cao: {}, gan: { id: 50, t: 99, a: {}, tg: {} } }, 2); vaGop(A, B); ok(!A.profiles[0].st.thi, 'bài đã nộp ở máy kia sống lại');
          const C = h(J(a), 1), D = h({ l: {}, cao: {}, bo: 50 }, 2); vaGop(C, D); ok(!C.profiles[0].st.thi, 'bài đã bỏ sống lại');
          const E = h(J(a), 1), F = h(undefined, 2, { xoaLuc: 500 }); vaGop(E, F); ok(!E.profiles[0].st, 'xoá tiến độ rồi mà phần Starters quay lại');
          const G = h(undefined, 1), H = h(J(a), 2); vaGop(G, H); ok(G.profiles[0].st && G.profiles[0].st.l.nghe1.c === 5, 'máy mới không nhận'); const I = h(undefined, 1), K = h(undefined, 2); vaGop(I, K); ok(!('st' in I.profiles[0]), 'tự sinh st');
          return o; }"""); [kt(False, x) for x in r]; kt(True, '')
def cu():
    """app cũ: đi qua các màn chính, thẻ mới ở đúng chỗ, không vào ba chặng Hôm nay"""
    for w, h in ((390, 844), (360, 740), (820, 1180), (1180, 820)):
        with Trang(w, h) as T:
            g = T.g
            for r in ('home', 'tatca', 's/eng', 's/tv', 's/toan', 'l/eng/e1-01', 'luyen', 'truyen', 'ghepam', 'ontu', 'nhinnhanh', 'stickers', 'parent', 'today', 'viet', 'noi', 'vung'):
                g.evaluate('h => go(h)', r); g.wait_for_timeout(130); kt(len(g.inner_text('#app')) > 30, 'màn trống ' + r); n = g.locator('.st-the').count(); kt(n == (1 if r in ('tatca', 's/eng') else 0), f'thẻ Starters ở {r}: {n}'); kt(g.evaluate('document.documentElement.scrollWidth <= innerWidth'), f'tràn ở {r} {w}')
            kt(g.evaluate("hnDuong(prof()).every(b => !/^st/.test(b.to))"), 'chen vào Hôm nay')
            g.evaluate("prof().log.unshift({ id: 'st-nghe1', s: 'st', m: 'st-luyen', st: 3, c: 5, n: 5, t: Date.now() }); save()"); kt(g.evaluate("hnDuong(prof()).every(b => !b.ok)"), 'luyện Starters lại tính là xong chặng'); b = g.evaluate("(() => { const d = document.createElement('div'); d.innerHTML = parentBao(); return d.textContent; })()"); kt('Luyện thi Starters' in b, 'báo cáo tuần thiếu Starters')
            g.evaluate("go('s/eng')"); g.wait_for_timeout(120); g.click('.st-the'); g.wait_for_selector('.st-dau'); T.tran('màn đầu'); kt('không phải đề của Cambridge' in g.inner_text('#app'), 'thiếu ghi chú'); g.click('header.top [data-act=back]'); g.wait_for_timeout(80); kt(g.evaluate("location.hash") == '#/s/eng', 'nút quay lại')
def tieng():
    """tiếng thật (không giả): tệp thu, ngắt giữa chừng, hai giọng khác nhau"""
    with Trang(gia=False) as T:
        r = T.g.evaluate("""async () => { const o = [], t0 = performance.now(), a = await ST.noi([{ v: 'vi', t: 'Bé nghe lại rồi chọn tiếp nhé.' }]), t1 = performance.now(); o.push(['tệp thu đọc hết', a === true && t1 - t0 > 600, Math.round(t1 - t0)]);
          const p = ST.noi([{ v: 'vi', t: 'Bé nghe lại rồi chọn tiếp nhé.' }, { v: 'k', t: 'apple' }]); setTimeout(() => ST.dung(), 300); const t2 = performance.now(), b = await p; o.push(['ngắt thì dừng ngay', b === false && performance.now() - t2 < 700, Math.round(performance.now() - t2)]);
          const q = ST.noi([{ v: 'vi', t: 'Bé nghe lại rồi chọn tiếp nhé.' }]); setTimeout(() => sayVi('Đúng rồi!'), 200); o.push(['câu khác chen vào', (await q) === false, 0]); o.push(['mã giọng bé khác mã Achernar', ST.key('Yes, it is.') !== vkey('en', 'Yes, it is.'), 0]); const g = ST.giongB(); o.push(['giọng máy của bé khác', g.p > 1.2 || g.v !== Speech.pick('en'), g.p]); return o; }""")
        for x in r: print('  ', x); kt(x[1], x[0])
def cau():
    with Trang() as T:
        T.di('st')
        L = T.g.evaluate("""() => { const m = new Map(); ST.cau.forEach(x => ST.tach(x.t).forEach(t => { t = vnorm(t); const b = x.v === 'b', l = x.v === 'vi' ? 'vi' : 'en', k = b ? ST.key(t) : vkey(l, t); if (!VOX.has[k] && !m.has(k)) m.set(k, { k, lang: l, giong: b ? 'Puck' : l === 'vi' ? 'Thùy Dung' : 'Achernar', t }); })); return [...m.values()]; }""")
    json.dump(L, open(os.path.join(D, 'cau_moi_a.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0); n = {}; [n.__setitem__(x['giong'], n.get(x['giong'], 0) + 1) for x in L]; print('  cau_moi_a.json:', len(L), n)
def anh():
    d = sys.argv[2] if len(sys.argv) > 2 else os.path.join(D, 'tam')
    os.makedirs(d, exist_ok=True)
    for w, h in ((390, 844), (820, 1180), (1180, 820)):
        with Trang(w, h) as T:
            for r, t in (('st', 'dau'), ('st/p/nghe1', 'nghe1'), ('st/p/nghe2', 'nghe2'), ('st/p/nghe3', 'nghe3'), ('st/p/nghe4', 'nghe4'), ('st/thi', 'sanh')):
                T.di(r)
                if 'nghe' in t: T.g.click('.st-tiep'); T.g.wait_for_timeout(80); nghe_tra(T, t, 0, False); T.g.wait_for_timeout(550); nghe_tra(T, t, 0, True) if t != 'nghe2' else None; T.g.wait_for_timeout(250)
                T.g.evaluate('scrollTo(0,0)'); T.g.screenshot(path=f'{d}/{t}_{w}.png', full_page=t == 'dau')
if __name__ == '__main__':
    P = (sys.argv[1] if len(sys.argv) > 1 else 'tat'); P = ['gan', 'kiem', 'gop', 'cu', 'tieng', 'luyen', 'thi', 'dodang', 'cau'] if P == 'tat' else P.split(',')
    s = may_chu()
    try:
        for x in P: print('==', x); globals()[x]()
    finally: s.shutdown(); s.server_close()
    print(f'{DEM[0]} phép kiểm, {len(SAI)} hỏng'); sys.exit(1 if SAI else 0)
