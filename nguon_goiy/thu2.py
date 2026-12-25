# -*- coding: utf-8 -*-
"""Kiểm nội dung gợi ý: python thu2.py <index.html>. Số chấm, số đếm đúng với phép tính; sai hai lần thì ô sáng phải là đáp án đúng, ở mọi dạng câu."""
import sys, os
from playwright.sync_api import sync_playwright
JS = '''async()=>{const L=[];let n=0;const el=document.createElement('div');
for(const [s,LS_] of [['toan',TOAN_L],['maths',MC_L]])for(const it of LS_)for(const g of lessonGens(it))for(let i=0;i<30;i++){const q=GY.them(G[g.k](g,{L:s=='maths'?'en':'vi',i,lesson:it}),{subj:s,L:s=='maths'?'en':'vi'});n++;
 el.innerHTML=q.help||'';const k=String(q.key),r=el.querySelectorAll('.gytf .cb').length,c2=el.querySelectorAll('.gytf .c2').length,x=el.querySelectorAll('.gytf .cb.gyx').length,so=[...el.querySelectorAll('.gytf em')].map(e=>+e.textContent),cuoi=/^t\\d/.test(k)?Math.min(...so):so[so.length-1];let m;
 const loi=t=>L.length<20&&L.push(s+' '+g.k+' '+k+': '+t);
 if(!el.querySelector('.gyl'))loi('thiếu dòng nhắc'); if(/NaN|undefined|null/.test(el.innerHTML))loi('chữ hỏng');
 if(!r){ if(g.k=='chucdv'&&/^cd\\d/.test(k)){const e=[...el.querySelectorAll('.gyc em')];if(+e[e.length-1].textContent!=+q.a)loi('que lệch')}continue}
 if(cuoi!=+q.a)loi('số cuối '+cuoi+' khác đáp án '+q.a);
 if((m=k.match(/^t(\\d+)-(\\d+)$/))&&(r!=+m[1]||x!=+m[2]))loi('chấm trừ lệch');
 if((m=k.match(/^c(\\d+)\\+(\\d+)$/))&&(r!=+m[1]+ +m[2]||c2!=Math.min(+m[1],+m[2])))loi('chấm cộng lệch');
}
return {n,L}}'''
SANG = '''async([s,i,m])=>{const f=GY.them;let Q;GY.them=(q,c)=>{Q=f(q,c);return Q};startPlay(s,LISTS[s][i],m);GY.them=f;const cho=t=>new Promise(r=>setTimeout(r,t));let k=0;while(document.querySelector('#app.qwait')&&k++<4000){__toi(500);await cho(40)}
 const o=()=>[...document.querySelectorAll('[data-act=ans]')];if(Q.opts.length<3)return null;
 const sai=o().filter(b=>String(Q.opts[+b.dataset.i].v)!==String(Q.a));for(const b of sai.slice(0,2)){__toi(9000);b.click();await cho(30)}
 const h=o().filter(b=>b.classList.contains('hintme'));return {k:Q.key,dung:h.length===1&&String(Q.opts[+h[0].dataset.i].v)===String(Q.a)}}'''
xau = 0
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--no-sandbox']); g = b.new_page(viewport={'width': 390, 'height': 844}); E = []; g.on('pageerror', lambda e: E.append(str(e)))
    g.add_init_script('{const s=window.setTimeout;window.setTimeout=(f,t,...a)=>s(f,(t||0)/25,...a)}'); g.goto('file://' + os.path.abspath(sys.argv[1])); g.wait_for_timeout(900)
    r = g.evaluate(JS); print('câu kiểm nội dung:', r['n'], 'lỗi:', r['L']); xau += len(r['L'])
    g.evaluate('()=>{Speech.say=()=>Promise.resolve();const d=Date.now;let c=0;Date.now=()=>d()+c;window.__toi=x=>{c+=x}}')
    r = g.evaluate('''async()=>{const cho=t=>new Promise(r=>setTimeout(r,t));const L=[];for(const [i,m] of [[0,'g-dem']])for(let z=0;z<6;z++){startPlay('toan',TOAN_L[i],m);let k=0;while(document.querySelector('#app.qwait')&&k++<4000){__toi(500);await cho(40)}
 const c=()=>[...document.querySelectorAll('.qvis [data-cnt]')];if(c().length<2)continue;c()[0].click();const n=c().length;const o=[...document.querySelectorAll('[data-act=ans]')].find(b=>+b.textContent!==n);__toi(9000);o.click();await cho(30);c().slice(1).forEach(x=>x.click());const so=c().map(x=>+x.dataset.n);L.push(so.every((v,j)=>v===j+1))}return L}''')
    print('chạm đếm tiếp sau khi sai:', r); xau += (not r) or r.count(False)
    ds = g.evaluate("()=>{const R=[];for(const [s,L] of [['toan',TOAN_L],['maths',MC_L]])L.forEach((it,i)=>lessonGens(it).forEach(g=>{for(let k=0;k<(g.k=='vitri'?12:1);k++)R.push([s,i,'g-'+g.k])}));return R}"); n = 0
    for x in ds:
        r = g.evaluate(SANG, x)
        if r is None: continue
        n += 1
        if not r['dung']: xau += 1; print('sáng nhầm ô', x, r)
    print('lượt sai hai lần:', n, '| lỗi JS:', E); b.close()
print('LỖI', xau + len(E)); sys.exit(1 if xau or E else 0)
