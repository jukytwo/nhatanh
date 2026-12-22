# -*- coding: utf-8 -*-
"""Bộ thử phần Bé tự đọc: python3 thu.py [--w 390] [--h 780] [--truyen 1-20] [--anh] [--noi]
Tự đọc hết các truyện bằng chuột thật: chạm từng tiếng, chọn sai rồi chọn đúng, xếp tranh sai rồi đúng, kể, nhận sao; bắt lỗi JS, tràn ngang, nút bị che, nút nhỏ, hình thiếu.
--noi: giả một máy nhận giọng (đúng hết, đúng một phần, không nghe được, bị chặn)."""
import sys, os, threading, http.server, functools, argparse, time, subprocess
from playwright.sync_api import sync_playwright
D = os.path.dirname(os.path.abspath(__file__)); a = argparse.ArgumentParser(); a.add_argument('--w', type=int, default=390); a.add_argument('--h', type=int, default=780); a.add_argument('--truyen', default='1-20'); a.add_argument('--anh', action='store_true'); a.add_argument('--noi', action='store_true'); a.add_argument('--trang', default='index.html'); A = a.parse_args()
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s, *x): pass
    def translate_path(s, p): return '/home/claude/nhatanh' + p.split('?')[0] if p.startswith('/vox/') else super().translate_path(p)
for CONG in (8117, 18117, 28117):   # chạy song song thì mỗi bộ một cổng
    try: srv = http.server.ThreadingHTTPServer(('127.0.0.1', CONG), functools.partial(H, directory=D + '/thu')); break
    except OSError: pass
threading.Thread(target=srv.serve_forever, daemon=True).start()
err, dem = [], dict(trang=0, tieng=0, chon=0); T0 = time.time()
GIA = """window.SpeechRecognition=function(){this.start=()=>{const m=window.__noi;setTimeout(()=>{ if(m.err){this.onerror&&this.onerror({error:m.err});this.onend&&this.onend();return} if(m.t) this.onresult&&this.onresult({results:[[{transcript:m.t}]]}); this.onend&&this.onend();},120)};this.stop=()=>{this.onend&&this.onend()};this.abort=()=>{}};"""
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--disable-background-networking', '--disable-component-update', '--disable-sync', '--no-first-run', '--mute-audio']); c = b.new_context(viewport={'width': A.w, 'height': A.h}, device_scale_factor=1.5 if A.anh else 1, reduced_motion='reduce'); c.set_default_timeout(6000); pg = c.new_page()
    pg.on('pageerror', lambda e: err.append('JS ' + (e.stack or str(e))[:400])); pg.on('console', lambda m: err.append('CON ' + m.text[:200]) if m.type == 'error' and 'Failed to load' not in m.text else None)
    pg.add_init_script(GIA if A.noi else 'window.SpeechRecognition=undefined;window.webkitSpeechRecognition=undefined;')
    pg.goto('http://127.0.0.1:%d/' % CONG + A.trang + '#/s/tv'); pg.wait_for_timeout(900)
    pg.evaluate("""()=>{window.__say=[];Speech.say=(q,o)=>{Speech.token++;q=(typeof q==='string'?[{t:q}]:q);q.forEach(x=>{__say.push(x.t);if(o&&o.onPart&&x.i!=null)o.onPart(x.i)});if(o&&o.onPart)o.onPart(-1);return Promise.resolve()}}""")
    pg.evaluate("location.hash='#/home'"); pg.wait_for_timeout(150); pg.evaluate("location.hash='#/s/tv'"); pg.wait_for_timeout(250)
    def anh(n):
        if A.anh: pg.wait_for_timeout(480); pg.screenshot(path=f'{D}/thu/{n}.png')
    def soat(n):
        r = pg.evaluate("""()=>{const o=[],de=document.documentElement;if(de.scrollWidth>innerWidth)o.push('tràn ngang '+(de.scrollWidth-innerWidth));
          document.querySelectorAll('.wrap button,.wrap input').forEach(e=>{const r=e.getBoundingClientRect();if(!r.width)return;if(r.height<43.5||r.width<43.5&&!e.matches('.tdvw'))o.push('nút nhỏ '+Math.round(r.width)+'x'+Math.round(r.height)+' '+e.textContent.slice(0,12));if(r.left<-1||r.right>innerWidth+1)o.push('nút lòi '+e.textContent.slice(0,12))});
          document.querySelectorAll('.tropt>span,.tdvtach small,.tdvtach b,.tdvnav .btn,.tdvc b').forEach(e=>{if(e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!=='inline')o.push('chữ tràn '+e.textContent.slice(0,14))});
          document.querySelectorAll('.wrap svg').forEach(s=>{if(/undefined|NaN/.test(s.outerHTML))o.push('svg lỗi')});return o}""")
        err.extend(f'{n}: {x}' for x in r)
    def bam(sel, n=''):
        e = pg.query_selector(sel)
        if not e: err.append(f'{n} không thấy {sel}'); return False
        e.evaluate("e=>e.scrollIntoView({block:'nearest'})"); q = e.bounding_box(); x, y = q['x'] + q['width'] / 2, q['y'] + q['height'] / 2
        if not pg.evaluate("([x,y,s])=>{const t=document.elementFromPoint(x,y);return !!(t&&t.closest(s))}", [x, y, sel]): err.append(f'{n} nút bị che {sel}')
        pg.mouse.click(x, y); pg.wait_for_timeout(25); return True
    soat('danh sách TV'); anh('tv')
    bam('.tdvcard', 'thẻ TV'); pg.wait_for_timeout(300); soat('kệ'); anh('ke')
    lk = pg.evaluate("[...document.querySelectorAll('.tdvc.lk')].map(e=>e.dataset.to)"); print('tuần', pg.evaluate('curWeek()'), 'đang khoá', lk)
    if lk:
        pg.evaluate("h=>{location.hash='#/'+h}", lk[-1]); pg.wait_for_timeout(200); soat('trang khoá'); anh('khoa'); bam('[data-act="tdvall"]', 'khoá'); pg.fill('#tdvgi', '1'); bam('[data-act="tdvgok"]')
        if not pg.inner_text('#tdvgf'): err.append('cổng bố mẹ không báo sai')
        pg.fill('#tdvgi', str(pg.evaluate('tdvGQ[0]*tdvGQ[1]'))); bam('[data-act="tdvgok"]'); pg.wait_for_timeout(100)
        if not pg.query_selector('[data-act="tdvnext"]'): err.append('mở khoá xong không vào được truyện')
        bam('header [data-act="back"]'); pg.wait_for_timeout(200)
        if pg.query_selector('.tdvc.lk'): err.append('còn truyện khoá sau khi mở hết')
    n1, n2 = (A.truyen.split('-') + [A.truyen])[:2]; ST = pg.evaluate("TDV_ST.map(s=>({t:s.t,u:s.u,n:s.pages.length,p:s.pages.map(x=>x.t),a:s.q.map(q=>q.a)}))")
    for k in range(int(n1) - 1, int(n2)):
        s = ST[k]; N = f"{k+1}.{s['t']}"
        pg.evaluate("u=>{location.hash='#/l/tv/'+u}", s['u']); pg.wait_for_timeout(120); soat(N + ' bài học')
        if k == 0: anh('bai')
        bam('.tdvcard.les', N); pg.wait_for_timeout(120); soat(N + ' bìa'); anh(f'{k+1:02}_bia') if k % 6 == 0 else None
        for i in range(pg.locator('.tdvthu .tdvw').count()): pg.locator('.tdvthu .tdvw').nth(i).click()
        bam('[data-act="tdvnext"]', N); pg.wait_for_timeout(40)
        for i in range(s['n']):
            dem['trang'] += 1; W = pg.evaluate("[...document.querySelectorAll('#tdvtx .tdvw')].map(e=>e.textContent)")
            txt = pg.evaluate("document.querySelector('#tdvtx').textContent.replace(/\\s+/g,' ').trim()")
            if txt != s['p'][i]: err.append(f'{N} tr{i+1} chữ hiện khác lời: {txt}')
            for j, w in enumerate(W):
                pg.evaluate('__say.length=0'); pg.locator('#tdvtx .tdvw').nth(j).click(); sy = pg.evaluate('__say.slice()'); dem['tieng'] += 1
                if not sy or sy[-1] != w.lower(): err.append(f'{N} đánh vần {w} ra {sy}')
                if pg.locator('.tdvtach .o').count() < 2: err.append(f'{N} {w} thiếu ô')
                if j in (0, len(W) - 1) or len(w) > 5: soat(f'{N} tr{i+1} {w}')
            pg.locator('.tdvtach .o').nth(0).click()
            bx = pg.locator('#tdvbk svg').bounding_box(); pg.evaluate('scrollTo(0,0)'); bx = pg.locator('#tdvbk svg').bounding_box()
            for t in pg.evaluate("[...document.querySelectorAll('#tdvbk [data-ti]')].map(e=>{const r=e.getBoundingClientRect(),b=document.querySelector('#tdvbk svg').getBoundingClientRect();return [Math.max(b.left+4,Math.min(b.right-4,r.left+r.width/2)),Math.max(b.top+4,Math.min(b.bottom-4,r.top+r.height/2)),r.width,(r.left+r.width/2<b.left||r.left+r.width/2>b.right||r.top+r.height/2<b.top-8)]})"):
                pg.mouse.click(t[0], t[1])
                if t[3]: err.append(f'{N} tr{i+1} hình ra ngoài khung')
            if i == 0 or A.anh and k % 4 == 3: anh(f'{k+1:02}_{i+1}')
            bam('[data-act="tdvxong"]', N)
            if not pg.query_selector('#tdvnav [data-act="tdvnext"]'): err.append(f'{N} tr{i+1} bấm xong mà không qua được'); break
            pg.wait_for_timeout(20)
            if i == 1 and k % 5 == 0:   # thoát giữa chừng rồi đọc tiếp
                bam('[data-act="tdvnext"]', N); bam('header [data-act="back"]', N); pg.wait_for_timeout(120); pg.evaluate("k=>{location.hash='#/tdv/'+k}", k); pg.wait_for_timeout(120)
                if not bam('[data-act="tdvtiep"]', N): break
                if pg.evaluate('TDV.step') != 2: err.append(N + ' đọc tiếp sai trang')
                continue
            bam('[data-act="tdvnext"]', N)
        for q in range(2):
            pg.wait_for_timeout(60); soat(f'{N} hỏi {q+1}'); dem['chon'] += 1
            if k % 4 == 0 or A.anh: anh(f'{k+1:02}_q{q+1}')
            if q == 1: pg.click(f".tropt[data-o='{(s['a'][q]+1)%3}']")
            pg.click(f".tropt[data-o='{s['a'][q]}']")
            pg.wait_for_function(f"TDV&&TDV.step==={s['n']+q+1}", timeout=5000)
        soat(f'{N} xếp')
        if k == 6: anh('xep')
        if k % 3 == 0: pg.click(".tropt[data-o='2']")
        for o in range(3): pg.click(f".tropt[data-o='{o}']")
        pg.wait_for_function(f"TDV&&TDV.step==={s['n']+3}", timeout=5000); pg.wait_for_timeout(50); soat(f'{N} kể')
        if k == 8: anh('kecho')
        bam('[data-act="tdvhet"]', N); pg.wait_for_timeout(80); st = pg.evaluate("u=>prof().done[u].b.tdv", s['u'])
        kq = pg.inner_text('.overlay .result p') if pg.query_selector('.overlay .result') else ''
        want = s['n'] + 3 - 1 - (k % 3 == 0)
        if f'{want}/{s["n"]+3}' not in kq or not st: err.append(f'{N} kết quả lạ {st} {kq}')
        if k == 0: anh('ketqua')
        bam('.overlay [data-act="back"]', N); pg.wait_for_timeout(120)
        if pg.evaluate('location.hash') != '#/tdv': err.append(N + ' về sai chỗ ' + pg.evaluate('location.hash'))
    soat('kệ sau'); anh('ke2')
    if A.noi:
        def vao(k): pg.evaluate("location.hash='#/tdv'"); pg.wait_for_timeout(100); pg.evaluate("k=>{location.hash='#/tdv/'+k}", k); pg.wait_for_timeout(120); pg.click('[data-act="tdvnext"]'); pg.wait_for_timeout(60)
        for m, ky in [({'t': 'một ngày mùa xuân bi ngồi gấp cái thuyền giấy'}, 10), ({'t': '1 ngày mùa xuân bin gấp thuyền'}, 6), ({'t': ''}, 0), ({'err': 'not-allowed'}, 0)]:
            pg.evaluate('m=>{window.__noi=m;NOI.bad=false}', m); vao(19); anh('mic0') if ky == 10 else None; bam('#tdvmic'); pg.wait_for_timeout(300); g = pg.locator('.tdvw.dg').count(); print('nghe', m, 'tiếng sáng', g, '|', pg.inner_text('#tdvst')); anh(f'mic{ky}')
            if g != ky: err.append(f'nhận giọng {m} ra {g}')
            if ky == 0: bam('[data-act="tdvxong"]'); bam('[data-act="tdvxong"]') if pg.query_selector('[data-act="tdvxong"]') else None
            if not pg.query_selector('#tdvnav [data-act="tdvnext"]'): err.append(f'nhận giọng {m} xong không đi tiếp được')
    for h in ['truyen', 'truyen/0', 'bangtay', 's/eng', 's/toan', 'l/tv/tv1-31', 'home', 'parent']:
        pg.evaluate("h=>{location.hash='#/'+h}", h); pg.wait_for_timeout(150)
        if len(pg.inner_text('#app')) < 40: err.append('trang ' + h + ' trống')
        if pg.evaluate("document.documentElement.scrollWidth>innerWidth"): err.append('trang ' + h + ' tràn ngang')
    b.close()
srv.shutdown(); u = []; [u.append(e) for e in err if e not in u]
print(f'{A.w}px', dem, f'{time.time()-T0:.0f}s', 'LỖI %d' % len(u) if u else 'không lỗi'); print('\n'.join(u[:30]))
