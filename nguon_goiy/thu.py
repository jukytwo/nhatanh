# -*- coding: utf-8 -*-
"""Thử GOIY: python thu.py <index.html>. Mọi dạng câu, chọn sai một lần, ở nhiều cỡ màn; bắt lỗi JS, tràn ngang, thiếu gợi ý, đáp án bị che, chữ quá nhỏ. BINGO_ANH=<thư mục> thì chụp."""
import sys, os, json
from playwright.sync_api import sync_playwright
F = os.path.abspath(sys.argv[1]); A = os.environ.get('BINGO_ANH')
CO = [(390, 844), (360, 640), (820, 1180), (1180, 820), (1366, 768)]
if len(sys.argv) > 2: CO = [CO[int(k)] for k in sys.argv[2].split(',')]
KE = '''()=>{const R=[],co={};for(const [s,L] of [['toan',TOAN_L],['maths',MC_L]])L.forEach((it,i)=>lessonGens(it).forEach(g=>{const k=s+g.k;if((co[k]=(co[k]||0)+1)<=2)R.push([s,i,'g-'+g.k])}));
 R.push(['eng',2,'listen'],['eng',9,'listen'],['tv',5,'nghe']);const h=TV.units.findIndex(u=>(u.hoi||[]).length);if(h>=0)R.push(['tv',h,'hoi']);
 for(const s in CAMS)R.push([s,0,'listen'],[s,0,'quiz']);R.push(['music',0,'sound'],['art',0,'paint']);return R}'''
CHO = '''()=>new Promise(r=>{const t=setInterval(()=>{if(!document.querySelector('#app.qwait')){clearInterval(t);r(1)}},15);setTimeout(()=>{clearInterval(t);r(0)},90000)})'''
xau = 0; dem = {}
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--no-sandbox'])
    for w, h in CO:
        g = b.new_page(viewport={'width': w, 'height': h}); E = []; g.on('pageerror', lambda e: E.append(str(e)[:160]))
        g.add_init_script('{const s=window.setTimeout;window.setTimeout=(f,t,...a)=>s(f,(t||0)/25,...a)}'); g.goto('file://' + F); g.wait_for_timeout(900)
        g.evaluate('()=>{Speech.say=()=>Promise.resolve();window.__D=Date.now;let c=0;Date.now=()=>window.__D()+c;window.__toi=x=>{c+=x}}')
        for s, i, m in g.evaluate(KE):
            for lan in range(3):
                g.evaluate('([s,i,m])=>{const f=GY.them;GY.them=(q,c)=>{const r=f(q,c);window.__Q=r;return r};startPlay(s,LISTS[s][i],m);GY.them=f;window.__toi(9000)}', [s, i, m])
                g.wait_for_timeout(25); g.evaluate('()=>window.__toi(9000)'); g.evaluate(CHO)
                truoc = g.evaluate("()=>{const o=document.querySelectorAll('[data-act=ans]');const r=[...o].map(x=>x.getBoundingClientRect());return {n:o.length,day:Math.max(...r.map(x=>x.bottom)),tran:document.documentElement.scrollWidth-innerWidth,nho:Math.min(...r.map(x=>Math.min(x.width,x.height))),dai:!!document.querySelector('.bstrip')&&getComputedStyle(document.querySelector('.bstrip')).display!='none'}}")
                kq = g.evaluate("()=>{const q=window.__Q,o=[...document.querySelectorAll('[data-act=ans]')];if(!q)return {l:'không có câu'};const TRUOC=o.map(x=>{const r=x.getBoundingClientRect();return[r.left,r.width]});o.find(b=>String(q.opts[+b.dataset.i].v)!==String(q.a)).click();const v=document.querySelector('.qvis'),d=document.documentElement;return {sai:!!document.querySelector('.opt.wrong'),nhac:!!document.querySelector('#fb .gyl'),nhay:TRUOC.some((r,j)=>{const x=o[j].getBoundingClientRect();return Math.abs(x.left-r[0])>12||x.width<r[1]*.94}),hinh:!!GY.hinh(q,'vi'),cao:v.offsetHeight,vtran:v.scrollWidth-v.clientWidth,tran:d.scrollWidth-innerWidth,day:Math.max(...o.map(x=>x.getBoundingClientRect().bottom)),k:q.key,t:q.t.vi}}")
                loi = []
                if truoc['tran'] > 0 or kq.get('tran', 0) > 0: loi.append('tràn ngang')
                if kq.get('vtran', 0) > 1: loi.append('hình gợi ý tràn %d' % kq['vtran'])
                if not kq.get('sai'): loi.append('không nhận chọn sai')
                if kq.get('nhay'): loi.append('đáp án nhảy chỗ')
                if not kq.get('nhac'): loi.append('thiếu gợi ý')
                if truoc['nho'] < 44: loi.append('nút nhỏ %d' % truoc['nho'])
                if truoc['dai']: loi.append('còn dải nhận diện')
                if E: loi.append('JS ' + E[0]); E.clear()
                dem.setdefault(w, [0, 0, 0]); dem[w][0] += 1; dem[w][1] += truoc['day'] > h; dem[w][2] += kq.get('day', 0) > h
                if loi: xau += 1; print(w, h, s, i, m, kq.get('k'), kq.get('t'), loi) if xau < 40 else None
                if A and lan == 0 and w in (390, 820): g.wait_for_timeout(100); g.screenshot(path=os.path.join(A, f'{w}_{s}_{m}_{i}.png'))
        g.close()
    b.close()
print('số câu, số câu phải cuộn mới thấy hết đáp án (trước khi sai, sau khi sai):', dem); print('LỖI', xau); sys.exit(1 if xau else 0)
