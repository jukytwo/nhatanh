# -*- coding: utf-8 -*-
"""Bộ thử đề số 2. python thu.py <phần,phần|tat> [thư mục web] [thư mục ảnh]
Phần: gan, kiem, gop, cu, luyen, thi, dodang, de1, cau, anh. Dùng lại cách bấm của ../nguon_st/thu.py (chỉ đọc). Mỗi lúc một trình duyệt.
gan chép ../index.html vào thư mục web, gắn nguon_goiy rồi gắn gói này; index_cu.html là bản chỉ có nguon_goiy, dùng để thử giữ tiến độ cũ."""
import sys, os, json, re, hashlib, subprocess, threading, functools, http.server
sys.dont_write_bytecode = True; D = os.path.dirname(os.path.abspath(__file__)); GOC = os.path.dirname(D); sys.path.insert(0, os.path.join(GOC, 'nguon_st'))
import importlib.util as iu
_s = iu.spec_from_file_location('thu_de1', os.path.join(GOC, 'nguon_st', 'thu.py')); T1 = iu.module_from_spec(_s); _s.loader.exec_module(T1); B = T1.B; kt = T1.kt
W = sys.argv[2] if len(sys.argv) > 2 else '/home/claude/gy_st2'; CO = ((390, 844), (820, 1180), (1366, 768)); GON = os.environ.get('CO')
if GON: CO = tuple(c for c in CO if str(c[0]) in GON.split(','))
PY = [sys.executable, '-B']
def may_chu():
    s = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(T1.Im, directory=W)); threading.Thread(target=s.serve_forever, daemon=True).start(); T1.U = f'http://127.0.0.1:{s.server_port}/index.html'; return s
def Trang(w=390, h=844, st2=None, st=None, de=2):
    """trang có sẵn bộ đáp án của đề đang thử (chỉ đổi trong trang thử)"""
    class X(T1.Trang):
        def __enter__(s):
            super().__enter__(); s.g.set_default_timeout(60000); s.nap()
            if st2 is not None: s.g.evaluate('x => { prof().st2 = x; save(); }', st2)
            return s
        def nap(s):
            if de == 2: s.g.evaluate("() => { STB.Q = ST2.Q; for (const k in ST2.NG) if (k !== 'nghe1') ST.NG[k] = ST2.NG[k]; }")
        def tran(s, ten):
            """như đề 1, riêng chỗ trống trong bài đọc (cao 34) thì đo vùng chạm thật, đã nới bằng ::after"""
            lo = s.g.evaluate("""() => document.querySelector('.st-gio') ? [...document.querySelectorAll('button.st-b-lo')].map(e => { e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(), x = r.left + r.width / 2; let n = 0; for (let y = Math.floor(r.top) - 20; y < r.bottom + 20; y++) { const t = document.elementFromPoint(x, y); if (t && (t === e || e.contains(t))) n++; } return n; }) : []""")
            if lo: kt(min(lo) >= 44, f'{ten} ở {s.w}: vùng chạm chỗ trống cao {lo}'); s.lo = lo
            s.g.evaluate("() => document.querySelectorAll('button.st-b-lo').forEach(e => { e.dataset.cu = 1; e.classList.remove('st-b-lo'); e.classList.add('tam-lo'); e.style.cssText = 'display:inline-block;min-height:48px;min-width:92px'; })"); super().tran(ten); s.g.evaluate("() => document.querySelectorAll('.tam-lo').forEach(e => { e.classList.add('st-b-lo'); e.classList.remove('tam-lo'); e.removeAttribute('style'); })")
        def lai(s):
            s.g.reload(); s.g.wait_for_function('VOX.ready'); s.g.evaluate('ST.nhanh = .002; gestured = true'); s.nap()
    return X(w, h, True, st)
_tra = B._tra
def tra(T, id, i, dung):
    if id == 'doc4' and not dung and T.g.evaluate('!!(ST.C && ST.C.de === 2)'): return T.g.click(f'.st-b-w[data-w="{"lamp" if i % 2 else "guitar"}"]')
    return _tra(T, id, i, dung)
B._tra = tra
def noi1(T, dung):
    g = T.g
    for i in range(g.evaluate('ST2.Q.noi1.length')):
        q = g.evaluate('i => { const q = ST2.Q.noi1[i]; return { k: q.k, v: q.v, cho: q.cho }; }', i)
        def lam(ok):
            g.wait_for_timeout(30)
            if q['k'] == 'cham': B._svg(T, f'.st-b-vat[data-vat="{q["v"] if ok else "frog"}"]')
            else:
                v = q['v'] if ok else 'book'
                if 'chon' not in (g.get_attribute(f'.st-b-xt[data-the="{v}"]', 'class') or ''): g.click(f'.st-b-xt[data-the="{v}"]')
                B._svg(T, f'.st-b-cho[data-cho="{q["cho"]}"]')
        if not dung: lam(False); g.wait_for_timeout(950)
        if not g.query_selector(B.NUT): lam(True)
        g.wait_for_selector(B.NUT); g.click(B.NUT)
def luyen_mot(T, id, dung, lai=False):
    if id.startswith('nghe'): T1.nghe_luyen(T, id, dung, lai)
    elif id == 'noi1': noi1(T, dung)
    else: B.luyen(T, id, dung)
    T.g.wait_for_selector('.overlay .result', timeout=30000)
def ds(T, ky=None): return T.g.evaluate('k => ST2.ds(k).map(x => [x.id, x.cau, x.tuCham])', ky)
IDS = [f'nghe{i}' for i in range(1, 5)] + [f'doc{i}' for i in range(1, 6)] + [f'noi{i}' for i in range(1, 5)]

def gan():
    f, cu = os.path.join(W, 'index.html'), os.path.join(W, 'index_cu.html'); os.makedirs(W, exist_ok=True); goc = open(os.path.join(GOC, 'index.html'), 'rb').read(); open(cu, 'wb').write(goc)
    chay = lambda goi, *a: subprocess.run(PY + [os.path.join(GOC, goi, 'gan.py'), *a], capture_output=True, text=True); doc = lambda t: open(t, encoding='utf-8', newline='').read()
    r = chay('nguon_goiy', cu); kt(r.returncode == 0, 'gắn GOIY lỗi: ' + r.stderr[-200:]); ma = []
    r = chay('nguon_st2', cu, f); print(' ', r.stdout.strip(), r.stderr[-300:]); ma.append(doc(f))
    for _ in range(2): chay('nguon_st2', f); ma.append(doc(f))
    kt(ma[0] == ma[1] == ma[2], 'gắn lại ra tệp khác'); kt(re.sub(r'/\*ST2-(CSS|JS)\*/.*?/\*ST2-\1-HET\*/\n', '', ma[0], flags=re.S) == doc(cu), 'gỡ khối ST2 ra không còn đúng app cũ')
    t = os.path.join(W, 'tam_st_gan_lai.html'); chay('nguon_st', f, t); r = chay('nguon_st2', t); s = doc(t); kt(r.returncode == 0 and s.index('/*ST2-JS*/') > s.index('/*ST-JS-HET*/'), 'gắn lại nguon_st rồi gắn gói này thì hỏng thứ tự')
    k = re.sub(r'/\*ST-(CSS|JS)\*/.*?/\*ST-\1-HET\*/\n', '', doc(cu), flags=re.S); open(t, 'w', encoding='utf-8', newline='').write(k); r = chay('nguon_st2', t); kt(r.returncode != 0 and doc(t) == k, 'thiếu nguon_st mà vẫn gắn')

THEM = {'done', 'eat', 'people', 'teddy'}   # có trong vốn từ Starters hoặc đề 1 đã dùng, chỉ thiếu trong tệp soát phần Nghe
def kiem():
    with Trang() as T:
        r = T.g.evaluate(r"""() => { const o = [], ok = (d, t) => { if (!d) o.push(t); }, N = ST2.NG, D = ST2.D, lo = (id, i) => N[id].doan[i + 1].map(x => x.t).join(' '), P = D.n1.nguoi, co = (s, t) => new RegExp('\\b(' + t + ')\\b', 'i').test(s);
          const dem = Object.fromEntries(['nghe', 'doc', 'noi'].map(k => [k, ST2.ds(k).map(x => x.cau)])), dem1 = Object.fromEntries(['nghe', 'doc', 'noi'].map(k => [k, ST.ds(k).map(x => x.cau)])); ok(JSON.stringify(dem) === JSON.stringify(dem1), 'số câu khác đề 1');
          ok(ST2.ds().every(x => ST.P[x.id] && ST.P[x.id].ten === x.ten && ST.P[x.id].tuCham === x.tuCham), 'tên phần hay cách chấm khác đề 1');
          for (const id in N) for (let i = 0; i < 5; i++) { ok(N[id].dung(i, N[id].dap(i)), id + ' đáp án ' + i + ' không tự đúng'); ok(N[id].giai(i) && N[id].goi(i), id + ' thiếu giải thích ' + i); }
          for (let i = 0; i < 5; i++) { const d = N.nghe1.dap(i), p = P[d.p], s = lo('nghe1', i), k = D.n1.ten.filter(t => co(s, t)); ok(k.length === 1 && k[0] === p.ten, 'nghe1 câu ' + i + ' nhắc tên ' + k); const mau = Object.keys(ST.M).filter(m => co(s, m)), khac = i === 3 ? ['yellow'] : []; ok(mau.every(m => p.mau.includes(m) || khac.includes(m)), 'nghe1 màu lạ ' + i + mau); ok(!co(s, 'he|his') || p.g === 'he', 'nghe1 sai he/she ' + i); ok(!co(s, 'she|her') || p.g === 'she', 'nghe1 sai he/she ' + i); for (let j = 0; j < 7; j++) if (j !== d.p) ok(!N.nghe1.dung(i, { t: p.ten, p: j }), 'nghe1 hai đáp án ' + i); }
          ok(new Set(P.map(p => p.ten)).size === 7 && !P.some(p => p.ten === D.n1.du), 'tên nghe1');
          const S = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' ');
          for (let i = 0; i < 5; i++) { const d = N.nghe2.dap(i), s = lo('nghe2', i); if (/^\d+$/.test(d)) ok(co(s, S[+d]), 'nghe2 thiếu số ' + d); else ok(s.includes(d.toUpperCase().split('').join(', ') + '.'), 'nghe2 đánh vần ' + d); }
          N.nghe3.Q3.forEach((q, i) => ok(new Set(q.o.map(x => D.veN3(x).replace(/st2c\d+/g, ''))).size === 3, 'nghe3 tranh trùng ' + i));
          const C = D.n4.bong; ok(C.length === 7 && new Set(C.filter(b => b.mau).map(b => b.mau)).size === 6, 'nghe4 màu trùng'); C.forEach((a, i) => C.forEach((b, j) => { if (j > i) ok(Math.hypot(a.x - b.x, a.y - b.y) > 54, 'hai chim gần nhau ' + i + j); }));
          for (let i = 0; i < 5; i++) { const s = lo('nghe4', i), b = C[i + 1], k = Object.keys(ST.M).filter(m => co(s, m)); ok(k.includes(b.mau) && k.every(m => m === b.mau || m === b.nham), 'nghe4 màu ' + i + k); }
          const Q = ST2.Q, sx = w => w.split('').sort().join(''); Q.doc3.concat([{ w: Q.vd3[0], x: Q.vd3[1] }]).forEach(q => ok(sx(q.w) === sx(q.x) && q.w !== q.x, 'doc3 chữ cái ' + q.w)); ok(new Set(Q.hop4).size === 8 && Q.doc4.every(q => Q.hop4.includes(q.w)), 'doc4 hộp từ');
          /* câu sau không được để lộ đáp án câu trước, vì khi thi bé bấm quay lại được */
          Q.doc5.forEach((q, i) => { const khac = Q.doc5.filter((_, j) => j !== i).map(x => x.q + ' ' + x.t).concat(Q.vd5.map(x => x.q + ' ' + x.t + x.w)).join(' '); ok(!co(khac, q.w + 's?'), 'doc5 lộ đáp án ' + q.w); });
          N.nghe1.doan.concat(N.nghe2.doan, N.nghe3.doan, N.nghe4.doan).flat().forEach(x => ok(!/undefined|null/.test(x.t), 'lời hỏng ' + x.t));
          return { o, dem, en: ST2.cau.filter(x => x.v !== 'vi').map(x => x.t).concat(Q.doc3.map(q => q.w), Q.hop4, Q.bai4.flat().filter(x => typeof x === 'string'), Q.vd1.map(q => q.t), Q.vd2.map(q => q.t), Q.vd5.map(q => q.q + ' ' + q.t + q.w)).join(' ') }; }""")
        for x in r['o']: kt(False, x)
        kt(True, ''); print('  số câu:', r['dem']); tv = set(open(os.path.join(GOC, 'nguon_st', 'tu_starters.txt'), encoding='utf-8').read().split())
        w = {x for x in re.findall(r"[a-z]+(?:'[a-z]+)?", r['en'].lower()) if len(x) > 1}; la = sorted(w - tv); print('  từ không có nguyên dạng trong tu_starters.txt:', la); goc = lambda x: any(y in tv for y in (re.sub(r"'s$", '', x), re.sub(r's$', '', x), re.sub(r'ing$', '', x), re.sub(r'(.)\1ing$', r'\1', x), re.sub(r'ing$', 'e', x)))
        kt(not [x for x in la if not goc(x) and x not in THEM], f'từ lạ: {la}')
def gop():
    with Trang() as T:
        r = T.g.evaluate("""() => { const o = [], ok = (d, t) => { if (!d) o.push(t); }, J = x => JSON.parse(JSON.stringify(x)), h = (st, st2, t, x) => { const p = Object.assign({ id: 'b1', name: 'Bé', stars: 3, done: {}, log: [], created: 1 }, x); if (st) p.st = st; if (st2) p.st2 = st2; return { v: 1, t, cur: 'b1', set: {}, profiles: [p] }; };
          const mot = { l: { nghe1: { c: 5, g: 5, k: 2, t: 100 } }, cao: { nghe: 18 } }, a = { l: { nghe1: { c: 2, g: 2, k: 1, t: 100 } }, cao: { nghe: 9 }, thi: { id: 50, b: 'nghe', i: 2, a: {}, cu: {}, tg: { nghe: 60, doc: 0 }, t: 90 } }, b = { l: { nghe1: { c: 4, g: 1, k: 3, t: 200 }, doc3: { c: 1, g: 1, k: 1, t: 10 } }, cao: { doc: 20 }, gan: { id: 40, t: 45, a: {}, tg: {} } };
          for (const [x, y] of [[1, 2], [2, 1]]) { const A = h(J(mot), J(a), x), B2 = h(J(mot), J(b), y); vaGop(A, B2); const p = A.profiles[0], s = p.st2; ok(s.l.nghe1.c === 4 && s.l.nghe1.g === 1 && s.l.nghe1.k === 3 && s.l.doc3.c === 1 && s.cao.nghe === 9 && s.cao.doc === 20 && s.thi.id === 50 && s.gan.id === 40, 'gộp đề 2'); ok(p.st.l.nghe1.c === 5 && p.st.cao.nghe === 18 && !p.st.l.doc3, 'đề 1 bị lẫn'); const m = JSON.stringify(A); vaGop(A, J(A)); ok(JSON.stringify(A) === m, 'gộp lần hai đổi dữ liệu'); }
          const A = h(J(mot), null, 1), C = h(null, J(b), 2); vaGop(A, C); ok(A.profiles[0].st.l.nghe1.c === 5 && A.profiles[0].st2.l.nghe1.c === 4, 'mỗi máy một đề'); const E = h(J(mot), J(a), 1), F = h(null, null, 2, { xoaLuc: 500 }); vaGop(E, F); ok(!E.profiles[0].st && !E.profiles[0].st2, 'xoá tiến độ mà còn'); const I = h(null, null, 1), K = h(null, null, 2); vaGop(I, K); ok(!('st2' in I.profiles[0]), 'tự sinh st2'); return o; }"""); [kt(False, x) for x in r]; kt(True, '')
        T.g.evaluate("() => { prof().st2 = { l: { doc1: { c: 3 } } }; prof().st = { l: { doc1: { c: 2 } } }; save(); go('parent'); }"); T.g.wait_for_timeout(300)
        r = T.g.evaluate("""() => { const p = prof(), el = document.createElement('button'); el.dataset.id = p.id; const c = window.confirm; window.confirm = () => true; for (let i = 0; i < 3 && prof().st2; i++) ACT.preset(el); window.confirm = c; return [!!prof().st, !!prof().st2]; }"""); kt(r == [False, False], f'nút xoá tiến độ của bố mẹ: {r}')
def cu():
    """tiến độ đề 1 có từ bản cũ (chưa có gói này) phải còn nguyên, và không đổi khi làm đề 2"""
    for w, h in CO:
        with Trang(w, h, de=1) as T:
            g = T.g; moi = T1.U; g.goto(moi.replace('index.html', 'index_cu.html')); g.wait_for_function('VOX.ready'); g.evaluate('ST.nhanh = .002; gestured = true'); kt(g.evaluate("typeof ST2 === 'undefined'"), 'bản cũ lại có đề 2')
            for id in ('nghe3', 'doc1'): T.di('st/p/' + id); (T1.nghe_luyen if id == 'nghe3' else B.luyen)(T, id, True); g.wait_for_selector('.overlay .result')
            g.evaluate("go('st/thi')"); g.wait_for_selector('.st-bd'); g.click('.st-bd'); g.wait_for_selector('.st-san'); T1.nghe_thi(T, 'nghe1', True); g.wait_for_selector('.st-san[data-phan=nghe2]'); g.evaluate("go('home')"); g.wait_for_timeout(300)
            lay = "() => JSON.stringify([prof().st.l, prof().st.thi.a, prof().st.thi.i, prof().st.cao, prof().stars])"; a = g.evaluate(lay); sao = g.evaluate('prof().stars')
            g.goto(moi); g.wait_for_function('VOX.ready'); g.evaluate('ST.nhanh = .002; gestured = true'); kt(g.evaluate(lay) == a, 'lên bản mới thì tiến độ đề 1 đổi'); T.di('st'); t = g.inner_text('.st2-chon'); kt('Đang thi dở' in t and 'Chưa luyện' in t and 'Làm tiếp' in g.inner_text('.st-thi'), 'màn đầu không thấy bài dở đề 1: ' + t); T.tran('màn đầu đề 1')
            g.click('.st2-d:nth-child(2)'); g.wait_for_function("location.hash === '#/st2'"); g.wait_for_selector('.st2-d.on:nth-child(2)'); T.tran('màn đầu đề 2'); kt('Đề số 2' in g.inner_text('.top') and 'Thi thử' in g.inner_text('.st-thi'), 'màn đầu đề 2'); kt(g.evaluate("[...document.querySelectorAll('.st-p i')].length") == 0, 'đề 2 chưa làm mà có điểm')
            T.nap = lambda: None; g.evaluate("() => { STB.Q = ST2.Q; }"); T.di('st2/p/doc1'); B.luyen(T, 'doc1', False); g.wait_for_selector('.overlay .result'); r = g.evaluate("[prof().st2.l.doc1.c, prof().st.l.doc1.c]"); kt(r == [0, 5], f'điểm hai đề lẫn nhau: {r}'); kt(g.evaluate(lay) == a, 'làm đề 2 mà tiến độ đề 1 đổi')
            g.evaluate("go('st')"); g.wait_for_selector('.st2-d.on:nth-child(1)'); g.click('.st-thi'); g.wait_for_selector('.st-san[data-phan=nghe2]'); kt('How old is Sue' in g.inner_text('.st-san'), 'làm tiếp đề 1 không ra đề 1'); g.evaluate("go('s/eng')"); g.wait_for_selector('.st-the'); kt('Bài thi đang làm dở' in g.inner_text('.st-the'), 'thẻ ở trang English'); g.evaluate("go('parent')"); g.wait_for_timeout(200); kt('đề số 2' in g.evaluate("(() => { const d = document.createElement('div'); d.innerHTML = parentBao(); return d.textContent; })()"), 'báo cáo tuần thiếu đề 2')
            g.evaluate("go('st2')"); g.wait_for_selector('.st-dau'); g.click('header.top [data-act=back]'); g.wait_for_timeout(100); kt(g.evaluate('location.hash') == '#/s/eng', 'nút quay lại từ đề 2'); g.evaluate("go('st2/p/nghe1')"); g.wait_for_selector('.st-san'); g.click('header.top [data-act=back]'); g.wait_for_timeout(100); kt(g.evaluate('location.hash') == '#/st2', 'nút quay lại từ phần của đề 2'); print('  xong cỡ', w)
def luyen():
    for w, h in CO:
        for id in IDS:
            for dg in ((True, False) if w == 390 else (id in ('nghe1', 'nghe3', 'doc1', 'doc3', 'doc5', 'noi2', 'noi4'),)):
                with Trang(w, h) as T:
                    g = T.g; T.di('st2/p/' + id); T.tran('luyện ' + id)
                    if id.startswith('nghe') and w == 390: x = g.evaluate("() => { scrollTo(0, 0); const a = document.querySelector('.st-bao'), r = document.createRange(); r.selectNodeContents(a); return document.querySelector('.st-nut .btn').getBoundingClientRect().top - r.getBoundingClientRect().bottom; }"); print('   ', id, 'dòng câu mẫu cách nút', round(x)); kt(x >= 0, f'{id}: dòng câu mẫu bị nút che {x:.0f}')
                    luyen_mot(T, id, dg); g.wait_for_timeout(450); T.tran('kết quả ' + id); n = g.evaluate('id => ST2.P[id].cau', id); r = g.evaluate("id => ({ l: prof().st2.l[id], g: prof().log[0], st: prof().st })", id)
                    kt(r['l']['c'] == (n if dg else 0), f'{id} điểm {r["l"]}'); kt(r['g']['s'] == 'st2' and r['g']['id'] == 'st2-' + id and r['g']['n'] == n, f'{id} nhật ký {r["g"]}'); kt(not r['st'], id + ': luyện đề 2 mà ghi vào đề 1'); t = g.inner_text('.result'); kt('undefined' not in t and 'null' not in t, id + ' chữ hỏng')
                    if not dg and id not in ('noi2', 'noi3', 'noi4'):
                        g.click(f'text=Làm lại {n} câu sai'); g.wait_for_selector('.st-san'); kt('Làm lại câu sai' in g.inner_text('.top'), id + ' làm lại')
                        if id.startswith('nghe'): T1.nghe_luyen(T, id, True, True); g.wait_for_selector('.overlay .result'); kt(g.evaluate('prof().log.length') == 1, id + ': làm lại mà ghi nhật ký lần nữa')
                        else: g.evaluate("go('st2')"); g.wait_for_selector('.st-dau'); continue
                    g.click('.result .btn.white'); g.wait_for_selector('.st2-d.on:nth-child(2)')
        print('  xong cỡ', w)
def thi_het(T, dung, thoat=False):
    g = T.g; T.di('st2'); g.click('.st-thi'); g.wait_for_selector('.st-bd'); T.tran('sảnh'); kt('Đề số 2' in g.inner_text('.top'), 'sảnh thiếu tên đề'); g.click('.st-bd')
    def ra(id): g.evaluate("go('home')"); g.wait_for_timeout(150); kt(not g.evaluate('ST.C'), 'rời màn mà bài vẫn mở'); T.lai(); T.di('st2'); kt('Làm tiếp' in g.inner_text('.st-thi'), 'không mời làm tiếp'); g.click('.st-thi'); g.wait_for_selector(f'.st-san[data-phan={id}]')
    for id in IDS[:4]:
        g.wait_for_selector(f'.st-san[data-phan={id}]')
        def giua():
            if id in ('nghe1', 'nghe4'): T1.nghe_tra(T, id, 0, dung)
            ra(id)
            if id == 'nghe1': kt(g.evaluate("Object.keys(st2D().thi.cu.nghe1.tl).length") == 1, 'mất câu đã làm')
        T1.nghe_thi(T, id, dung, giua if thoat else None)
    g.wait_for_selector('text=Làm Đọc và viết'); kt('/20' not in g.inner_text('#app') and g.evaluate("location.hash") == '#/st2/thi', 'màn nghỉ'); T.tran('nghỉ')
    if thoat: g.click('text=Để lúc khác'); g.wait_for_function("location.hash === '#/st2'"); g.click('.st-thi'); g.wait_for_selector('text=Làm Đọc và viết')
    g.click('text=Làm Đọc và viết')
    for id in IDS[4:9]:
        g.wait_for_selector(f'.st-san[data-phan={id}]')
        if thoat: B.thi_nua(T, id, dung); ra(id)
        T.tran('thi ' + id); B.thi(T, id, dung)
    g.wait_for_selector('.st-diem')
def thi():
    for w, h, dg in [(390, 844, True), (390, 844, False), (820, 1180, True), (1366, 768, True)]:
        if (w, h) not in CO: continue
        with Trang(w, h) as T:
            thi_het(T, dg); g = T.g; r = g.evaluate("(() => { const s = prof().st2; return { thi: s.thi || null, cao: s.cao, st: prof().st || null, d: ['nghe', 'doc'].map(k => { const x = stDiem(s.gan, k); return [x.c, x.n]; }), log: prof().log.map(l => [l.id, l.c, l.n]), kh: document.querySelectorAll('.st-diem .st-kh .on').length, a: s.gan.a }; })()")
            kt(r['thi'] is None and not r['st'], 'thi xong còn bài dở, hoặc ghi vào đề 1'); kt(r['d'] == ([[20, 20], [25, 25]] if dg else [[0, 20], [0, 25]]), f'điểm {r["d"]}'); kt(r['kh'] == (10 if dg else 2), f'khiên {r["kh"]}'); kt([x[0] for x in r['log']] == ['st2-thi-doc', 'st2-thi-nghe'], f'nhật ký {r["log"]}'); kt(all(x and x[2] and x[3] for a in r['a'].values() for x in a), 'thiếu đáp án hay giải thích')
            for e in g.query_selector_all('.st-xem summary'): e.click()
            T.tran('kết quả thi'); t = g.inner_text('#app'); kt('undefined' not in t and 'null' not in t, 'chữ hỏng ở kết quả'); print('  thi', w, 'đúng hết' if dg else 'sai hết', r['d'], 'khiên', r['kh'])
def dodang():
    with Trang() as T:
        thi_het(T, True, True); g = T.g; r = g.evaluate("['nghe', 'doc'].map(k => stDiem(prof().st2.gan, k).c)"); print('  thoát, tải lại giữa mỗi bài rồi làm tiếp:', r, '| vùng chạm chỗ trống Đọc viết 4 cao:', getattr(T, 'lo', None)); kt(r == [20, 25], f'làm tiếp ra {r}')
        T.di('st2/thi'); g.click('.st-bd'); g.wait_for_selector('.st-san'); g.evaluate("go('st2')"); g.wait_for_selector('.st-bo'); kt('đang' in g.evaluate("(() => { const d = document.createElement('div'); d.innerHTML = stThe(); return d.textContent; })()"), 'thẻ không báo bài dở đề 2'); g.click('.st-bo'); g.click('.st-bo'); g.wait_for_timeout(100); kt(g.evaluate('!prof().st2.thi && prof().st2.bo > 0'), 'bỏ lượt thi không được')
        # hai đề cùng thi dở: mỗi đề giữ chỗ riêng
        T.di('st2/thi'); g.click('.st-bd'); g.wait_for_selector('.st-san'); T.di('st/thi'); g.click('.st-bd'); g.wait_for_selector('.st-san'); kt(g.evaluate("prof().st.thi.id !== prof().st2.thi.id && ST.C.de !== 2 && ST.NG.nghe1.doan[1][0].t.includes('riding a bike')"), 'đang mở đề 1 mà bài nghe là của đề 2')
def de1():
    """đề 1 trong bản đã gắn: chạy đúng bộ thử của nó"""
    T1.kiem(); T1.gop()
    for w, h in CO:
        for id in IDS:
            with Trang(w, h, de=1) as T:
                T.di('st/p/' + id); T.tran('đề 1 luyện ' + id); (T1.nghe_luyen(T, id, True) if id.startswith('nghe') else B.luyen(T, id, True)); T.g.wait_for_selector('.overlay .result'); r = T.g.evaluate("id => [prof().st.l[id].c, ST.P[id].cau, !!prof().st2]", id); kt(r[0] == r[1] and not r[2], f'đề 1 {id}: {r}')
        with Trang(w, h, de=1) as T:
            T1.thi_het(T, True); r = T.g.evaluate("['nghe', 'doc'].map(k => stDiem(prof().st.gan, k).c).concat(!!prof().st2)"); kt(r == [20, 25, False], f'đề 1 thi {r}'); print('  đề 1, cỡ', w, 'thi', r[:2])
    for w, h in CO[:1]:
        with Trang(w, h, de=1) as T:
            for r in ('home', 'tatca', 's/eng', 's/toan', 'luyen', 'truyen', 'ontu', 'parent', 'today', 'viet', 'noi'): T.g.evaluate('h => go(h)', r); T.g.wait_for_timeout(150); kt(len(T.g.inner_text('#app')) > 30, 'màn trống ' + r); kt(T.g.locator('.st-the').count() == (1 if r in ('tatca', 's/eng') else 0), 'thẻ Starters ở ' + r)
            T.g.evaluate("prof().log.unshift({ id: 'st2-nghe1', s: 'st2', m: 'st-luyen', st: 3, c: 5, n: 5, t: Date.now() }); save()"); kt(T.g.evaluate('hnDuong(prof()).every(b => !b.ok)'), 'luyện đề 2 lại tính là xong chặng Hôm nay')
def cau():
    with Trang() as T:
        L = T.g.evaluate("() => { const m = new Map(), vi = new Set(); ST2.cau.forEach(x => ST.tach(x.t).forEach(t => { t = vnorm(t); const b = x.v === 'b', l = x.v === 'vi' ? 'vi' : 'en', k = b ? ST.key(t) : vkey(l, t); if (VOX.has[k]) return; if (l === 'vi') return vi.add(t); if (!m.has(k)) m.set(k, { k, t, lang: l, giong: b ? 'Puck' : 'Achernar' }); })); return { en: [...m.values()], vi: [...vi], tong: ST2.cau.filter(x => x.v !== 'vi').length }; }")
    json.dump(L['en'], open(os.path.join(D, 'cau_moi.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0); n = {}; [n.__setitem__(x['giong'], n.get(x['giong'], 0) + 1) for x in L['en']]; print('  cau_moi.json:', len(L['en']), n, '| câu tiếng Anh của đề:', L['tong'], '| câu tiếng Việt chưa có tiếng thu (không liệt kê):', len(L['vi']))
def anh():
    d = sys.argv[3] if len(sys.argv) > 3 else os.path.join(W, 'anh'); os.makedirs(d, exist_ok=True)
    for w, h in CO:
        def chup(T, t, full=True): T.g.wait_for_timeout(420); T.g.evaluate('scrollTo(0,0)'); T.g.screenshot(path=f'{d}/{w}_{t}.png', full_page=full)
        with Trang(w, h) as T:
            T.di('st'); chup(T, '00_de1'); T.di('st2'); chup(T, '01_de2'); T.di('st2/thi'); chup(T, '02_sanh')
            for id in IDS:
                g = T.g; T.di('st2/p/' + id); g.wait_for_timeout(500); chup(T, id + '_0')
                if id.startswith('nghe'):
                    g.click('.st-tiep')
                    for i in range(5):
                        g.wait_for_selector(f'.st-cham.on[data-i="{i}"]')
                        if id in ('nghe2', 'nghe3') : chup(T, f'{id}_{i + 1}')
                        if i == 0: T1.nghe_tra(T, id, 0, False); chup(T, id + '_sai')
                        T1.nghe_tra(T, id, i, True); g.wait_for_selector('.st-tiep'); 
                        if i == 4: chup(T, id + '_xong')
                        g.click('.st-tiep')
                elif id.startswith('doc'):
                    g.click('.st-b-chan button:has-text("Bắt đầu")')
                    for i in range(5):
                        chup(T, f'{id}_{i + 1}')
                        if i == 1: B._tra(T, id, i, False); chup(T, id + '_sai'); g.wait_for_timeout(400)
                        B._tra(T, id, i, True); g.wait_for_selector(f'{B.NUT}:has-text("Câu tiếp"), {B.NUT}:has-text("Xong")')
                        if i == 0: chup(T, id + '_dung')
                        B._bam(T, 'Xong' if i == 4 else 'Câu tiếp')
                elif id == 'noi1':
                    for i in range(6):
                        chup(T, f'{id}_{i + 1}'); q = g.evaluate('i => { const q = ST2.Q.noi1[i]; return [q.k, q.v, q.cho]; }', i)
                        if q[0] == 'cham': B._svg(T, f'.st-b-vat[data-vat="{q[1]}"]')
                        else: g.click(f'.st-b-xt[data-the="{q[1]}"]'); B._svg(T, f'.st-b-cho[data-cho="{q[2]}"]')
                        g.wait_for_selector(B.NUT)
                        if i == 5: chup(T, id + '_xong')
                        g.click(B.NUT)
                else:
                    for i in range(g.evaluate('id => ST2.P[id].cau', id)):
                        chup(T, f'{id}_{i + 1}')
                        if i == 0: g.click('text=Nghe câu mẫu'); chup(T, id + '_mau')
                        g.click(f'{B.NUT}:has-text("Bé nói được")')
                g.wait_for_selector('.overlay .result')
                if id in ('nghe1', 'doc2', 'noi3'): g.wait_for_timeout(500); chup(T, id + '_kq', False)
        with Trang(w, h) as T:   # thi: chụp giữa bài, làm sai vài câu để màn kết quả có đủ loại
            g = T.g; T.di('st2/thi'); g.click('.st-bd')
            for id in IDS[:4]:
                g.wait_for_selector(f'.st-san[data-phan={id}]')
                for k in (1, 2): g.wait_for_selector(f'.st-nghe:not([disabled]):has-text("lần {k}")'); g.click('.st-nghe'); g.wait_for_selector('.st-xong' if k == 2 else '.st-nghe:not([disabled]):has-text("lần 2")')
                for i in range(5):
                    if id in ('nghe2', 'nghe3'): g.click(f'.st-cham[data-i="{i}"]')
                    T1.nghe_tra(T, id, i, i != 2)
                chup(T, 'thi_' + id); g.click('.st-xong')
                if g.query_selector(f'.st-san[data-phan={id}] .st-xong'): g.click('.st-xong')
            g.wait_for_selector('text=Làm Đọc và viết'); chup(T, 'thi_nghi'); g.click('text=Làm Đọc và viết')
            for id in IDS[4:9]: g.wait_for_selector(f'.st-san[data-phan={id}]'); g.wait_for_selector(B.NUT); B._bam(T, 'Bắt đầu'); B._tra(T, id, 0, True); chup(T, 'thi_' + id); B.thi(T, id, True)
            g.wait_for_selector('.st-diem'); [e.click() for e in g.query_selector_all('.st-xem summary')]; chup(T, 'thi_kq'); T.di('st2'); chup(T, '03_de2_sau')
        print('  ảnh cỡ', w, 'ở', d)
if __name__ == '__main__':
    IDS = os.environ['IDS'].split(',') if os.environ.get('IDS') else IDS
    P = sys.argv[1] if len(sys.argv) > 1 else 'tat'; P = ['gan', 'kiem', 'gop', 'cu', 'luyen', 'thi', 'dodang', 'de1', 'cau'] if P == 'tat' else P.split(','); s = may_chu()
    try:
        for x in P: print('==', x, flush=True); globals()[x]()
    finally: s.shutdown(); s.server_close()
    print(f'{T1.DEM[0]} phép kiểm, {len(T1.SAI)} hỏng'); sys.exit(1 if T1.SAI else 0)
