# -*- coding: utf-8 -*-
"""Bộ thử: python3 thu.py [--w 390] [--rep 1] [--anh] [--bai t1-01,...]  Tự chơi hết mọi bài bằng chuột thật (kéo, hoặc chạm chọn rồi chạm chỗ), bắt lỗi JS, tràn ngang, kiểm kết quả."""
import sys, os, json, threading, http.server, functools, argparse, time
from playwright.sync_api import sync_playwright
D = os.path.dirname(os.path.abspath(__file__))
a = argparse.ArgumentParser(); a.add_argument('--w', type=int, default=390); a.add_argument('--h', type=int, default=780); a.add_argument('--rep', type=int, default=1); a.add_argument('--anh', action='store_true'); a.add_argument('--bai', default=''); a.add_argument('--tap', action='store_true'); a.add_argument('--sai', action='store_true'); A = a.parse_args()
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s, *x): pass
    def translate_path(s, p):
        if p.startswith('/vox/'): return '/home/claude/nhatanh' + p.split('?')[0]
        return super().translate_path(p)
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 8111), functools.partial(H, directory=D + '/thu')); threading.Thread(target=srv.serve_forever, daemon=True).start()
GET = """()=>{const R=BTR; if(!R) return {end:!!document.querySelector('.overlay .result')};
 const T=R.T; if(T&&T.lock&&!R.opts&&!document.querySelector('#btnext')) return {wait:1};
 const n=R.next(); if(!n) return {wait:1,none:1};
 if(n.btn){const e=document.querySelector(n.btn); if(!e||e.disabled) return {wait:1,nobtn:n.btn}; e.scrollIntoView({block:'nearest'}); const r=e.getBoundingClientRect(); const x=r.left+r.width/2,y=r.top+r.height/2; const t=document.elementFromPoint(x,y); return {click:[x,y],btn:n.btn,hit:!!(t&&t.closest(n.btn))}}
 const S=p=>T.scr(p); if(n.xy) return {kim:n.kim,drag:[S(n.xy[0]),S(n.xy[1])]};
 return {drag:[S([n.it.x,n.it.y]),S(n.to||[n.z.x+n.z.w/2,n.z.y+n.z.h/2])]} }"""
err = []; log = {'vong': 0, 'keo': 0}
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--disable-background-networking', '--disable-component-update', '--disable-sync', '--no-first-run']); c = b.new_context(viewport={'width': A.w, 'height': A.h}, device_scale_factor=1.5, has_touch=False); pg = c.new_page()
    pg.on('pageerror', lambda e: err.append('JS ' + (e.stack or str(e))[:420])); pg.on('console', lambda m: err.append('CON ' + m.text[:200]) if m.type == 'error' and 'Failed to load' not in m.text else None)
    pg.goto('http://127.0.0.1:8111/index.html#/bangtay'); pg.wait_for_timeout(700)
    pg.evaluate("""()=>{window.__say={}; Speech.say=(q,o)=>{(typeof q==='string'?[{t:q,lang:'vi'}]:q).forEach(x=>{__say[(x.lang||'vi')+'|'+x.t]=1}); return Promise.resolve()}}""")
    ids = A.bai.split(',') if A.bai else pg.evaluate("Object.keys(BTL)"); print(len(ids), 'bài')
    ov = pg.evaluate("document.documentElement.scrollWidth-innerWidth"); 
    if ov > 0: err.append(f'hub tràn {ov}')
    if A.anh: pg.screenshot(path=D + '/thu/hub.png')
    for rep in range(A.rep):
        for id in ids:
            pg.evaluate("id=>{location.hash='#/l/toan/'+id}", id); pg.wait_for_timeout(120)
            if not pg.query_selector('.btent'): err.append(id + ' thiếu nút vào')
            pg.click('.btent'); pg.wait_for_timeout(150); last = None; stuck = 0; shot = -1; t0 = time.time(); sai = 0
            while time.time() - t0 < 90:
                st = pg.evaluate("()=>BTR?[BTR.i,BTR.w?3:BTR.i,BTR.k]:null"); g = pg.evaluate(GET)
                if g.get('end'): break
                if st and st[1] != shot:
                    shot = st[1]; pg.wait_for_timeout(330); g = pg.evaluate(GET); log['vong'] += 1
                    ov = pg.evaluate("document.documentElement.scrollWidth-innerWidth")
                    if ov > 0: err.append(f'{id} vòng {shot} tràn ngang {ov}')
                    out = pg.evaluate("()=>{const T=BTR&&BTR.T; if(!T) return 0; return T.items.filter(i=>{const s=i.sc||1; return i.x-i.w*s/2<-2||i.x+i.w*s/2>362||i.y-i.h*s/2<-2||i.y+i.h*s/2>T.H+2||!isFinite(i.x)}).length}")
                    if out: err.append(f'{id} vòng {shot} {st[2]}: {out} vật ra ngoài sân')
                    if A.anh and shot < 3 or A.anh and shot == 3: pg.screenshot(path=f'{D}/thu/{id}_{shot}.png')
                    if A.sai and shot < 3 and g.get('drag'):   # thử thả sai chỗ: vật phải về, không lỗi
                        n0 = pg.evaluate("BTR.T.items.map(i=>i.z.id).join()"); x, y = g['drag'][0]; pg.mouse.move(x, y); pg.mouse.down(); pg.mouse.move(x + 30, y + 5, steps=3); bx = pg.evaluate("()=>BTR.T.scr([4,2])"); pg.mouse.move(bx[0], bx[1], steps=3); pg.mouse.up(); pg.wait_for_timeout(60); sai += 1
                        g = pg.evaluate(GET)
                if g.get('wait'):
                    stuck += 1; pg.wait_for_timeout(110)
                    if stuck > 60: err.append(f'{id} kẹt {st} {g}'); break
                    continue
                stuck = 0
                if g.get('click'):
                    if not g['hit']: err.append(f"{id} {st} nút bị che {g['btn']}")
                    if A.anh and g['btn'] == '#btnext' and shot < 3: pg.wait_for_timeout(300); pg.screenshot(path=f'{D}/thu/{id}_{shot}x.png')
                    if g['btn'] == '#btnext' and shot < 3:
                        q = pg.evaluate("BTR.q.join(' ')"); log.setdefault('q', {}).setdefault(st[2], q)
                        m = pg.evaluate("BTR.miss"); 
                        if m > (1 if A.sai else 0): err.append(f'{id} {st} làm đúng mà bị báo sai {m}')
                    pg.mouse.click(*g['click']); pg.wait_for_timeout(60); continue
                (x, y), (x2, y2) = g['drag']; log['keo'] += 1; k0 = pg.evaluate("JSON.stringify(BTR.d)+BTR.T.items.map(i=>i.z.id+i.ord).join()")
                if A.tap and g.get('kim') is None: pg.mouse.click(x, y); pg.wait_for_timeout(30); pg.mouse.click(x2, y2)
                else:
                    pg.mouse.move(x, y); pg.mouse.down(); pg.mouse.move((x + x2) / 2, (y + y2) / 2, steps=3); pg.mouse.move(x2, y2, steps=3); pg.mouse.up()
                pg.wait_for_timeout(200 if A.tap else 25)
                if last == g['drag']: err.append(f'{id} {st} kéo không ăn {g}') if len(err) < 40 else None; 
                last = g['drag'] if pg.evaluate("BTR&&BTR.T?JSON.stringify(BTR.d)+BTR.T.items.map(i=>i.z.id+i.ord).join():''") == k0 and g.get('kim') is None else None
                if err and 'không ăn' in err[-1]: break
            else: err.append(id + ' quá giờ')
            if pg.query_selector('.overlay'):
                if A.anh and id == ids[0]: pg.wait_for_timeout(700); pg.screenshot(path=f'{D}/thu/ketqua.png')
                if pg.evaluate("id=>bestStars(id,'bt')", id) != 3 and not A.sai: err.append(id + ' chơi đúng hết mà không đủ 3 sao')
    json.dump(pg.evaluate("Object.keys(__say)"), open(D + '/thu/da_noi.json', 'w'), ensure_ascii=False, indent=0)
    b.close()
srv.shutdown(); print('vòng', log['vong'], 'lần kéo', log['keo'], 'lỗi', len(err)); [print(' ', e) for e in err[:25]]
if A.rep == 1 and not A.bai: [print(k, ':', v[:150]) for k, v in log.get('q', {}).items()]
