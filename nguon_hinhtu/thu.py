# -*- coding: utf-8 -*-
"""Thử HINHTU: python thu.py <index đã gắn> [index chưa gắn]. Có tệp chưa gắn thì so đề, phương án, đáp án hai bên với cùng hạt ngẫu nhiên. BINGO_ANH=<thư mục> thì chụp."""
import sys, os, json
from playwright.sync_api import sync_playwright
F = os.path.abspath(sys.argv[1]); G = os.path.abspath(sys.argv[2]) if len(sys.argv) > 2 else ''; A = os.environ.get('BINGO_ANH', '')
CO = [(390, 844), (820, 1180), (1366, 768)]; xau = 0
def bao(ten, loi, so=''):
    global xau; xau += len(loi); print(('ĐẠT ' if not loi else 'LỖI ') + ten, so, loi[:8] if loi else '', flush=True)
DAU = '{const s=window.setTimeout;window.setTimeout=(f,t,...a)=>s(f,(t||0)/25,...a)}'
CHUNG = '''()=>{Speech.say=()=>Promise.resolve();const D=Date.now;let c=0;Date.now=()=>D()+c;window.__toi=x=>{c+=x};window.__ngu=t=>new Promise(r=>requestAnimationFrame(()=>setTimeout(r,(t||0)*25)));
 window.__bai=()=>Object.entries(LISTS).filter(([s])=>s!=='toan'&&s!=='maths').flatMap(([s,L])=>L.map((u,i)=>[s,i,u]));
 window.__tran=()=>document.documentElement.scrollWidth-innerWidth}'''
TRANG = '''async()=>{const X=[];let the=0,hinh=0,trang=0;for(const [s,i,u] of __bai()){go('l/'+s+'/'+u.id);await __ngu(12);trang++;document.querySelectorAll('.stephide').forEach(e=>e.classList.remove('stephide'));   /* bài Tiếng Việt chia bước: mở hết để đo */
 if(__tran()>0)X.push([u.id,'tràn ngang',__tran()]);
 const W=u.tu||u.words,C=[...document.querySelectorAll('.wgrid')].flatMap(g=>[...g.querySelectorAll('.wcard')]);for(const w of W){const c=C.find(x=>x.querySelector('b')&&x.querySelector('b').textContent===w.w);if(!c){X.push([u.id,w.w,'không thấy thẻ']);continue}the++;
 const k=HT.tim(w.e,w.w),e=c.querySelector('.emo'),g=e.querySelector('svg.ht');if(k){hinh++;if(!g||g.dataset.ht!==k)X.push([u.id,w.w,'thiếu hình']);else{const r=g.getBoundingClientRect();if(r.width<30||r.height<30)X.push([u.id,w.w,'hình nhỏ',r.width])}}else if(g||e.textContent!==w.e)X.push([u.id,w.w,'biểu tượng bị đổi'])}}return {X,the,hinh,trang}}'''
NGHE = '''async()=>{const X=[];let cau=0,hinh=0,sai=0,trancu=0;const cho=()=>new Promise(r=>{let n=0;const t=setInterval(()=>{if(!document.querySelector('#app.qwait')||++n>400){clearInterval(t);r()}},15)});
 for(const [s,i,u] of __bai()){let Q=null;const f=GY.them;GY.them=(q,c)=>Q=f(q,c);const D={};(u.tu||u.words).forEach(w=>D[w.w]=w);
  for(let l=0;l<2;l++){startPlay(s,LISTS[s][i],s==='tv'?'nghe':'listen');__toi(9000);await __ngu(1);await cho();__toi(9000);const B=[...document.querySelectorAll('[data-act=ans]')];if(!Q||!B.length){X.push([u.id,'không ra câu']);continue}cau++;if(__tran()>0){if(document.querySelector('#app svg.ht'))X.push([u.id,'tràn',__tran()]);else trancu++}   /* tràn ở trang không có hình nào của gói là lỗi có sẵn, chỉ đếm */
   const K=[];Q.opts.forEach((o,j)=>{const g=B[j].querySelector('svg.ht'),e=(o.h.match(/class="emo"[^>]*>([^<]+)</)||[])[1],k=HT.tim(e,o.v);if(k)hinh++;if(k?!g||g.dataset.ht!==k:!!g)X.push([u.id,o.v,'sai hình']);if(k)K.push(k)});if(new Set(K).size<K.length)X.push([u.id,'hai hình giống nhau',K]);
   const a=Q.opts.findIndex(o=>o.v===Q.a);if(l){B[(a+1)%B.length].click();if(!B[(a+1)%B.length].classList.contains('wrong'))X.push([u.id,'chọn sai không bị chấm sai']);else sai++;__toi(9000);await cho()}
   B[a].click();if(!B[a].classList.contains('right'))X.push([u.id,Q.a,'chọn đúng không được chấm đúng'])}
  GY.them=f}return {X,cau,hinh,sai,trancu}}'''
GHEP = '''async()=>{const X=[];let bai=0,hinh=0,cap=0;for(const [s,i,u] of __bai()){if(s==='tv')continue;bai++;startPlay(s,LISTS[s][i],'match');__toi(9000);await __ngu(6);if(__tran()>0)X.push([u.id,'tràn',__tran()]);
 for(const p of [...document.querySelectorAll('.match [data-side=p]')]){const w=p.dataset.w,k=HT.tim(u.words.find(x=>x.w===w).e,w),g=p.querySelector('svg.ht');if(k)hinh++;if(k?!g||g.dataset.ht!==k:!!g)X.push([u.id,w,'sai hình']);__toi(9000);p.click();__toi(9000);const c=[...document.querySelectorAll('.match [data-side=w]')].find(x=>x.dataset.w===w);c.click();if(!p.classList.contains('right'))X.push([u.id,w,'ghép đúng không nhận']);cap++}}return {X,bai,cap,hinh}}'''
TIENG = '''async()=>{const X=[];let n=0,hinh=0;for(const [s,i,u] of __bai()){if(s!=='tv'||!(typeof ghepTargets==='function'&&ghepTargets(u).length))continue;startPlay(s,u,'ghep');await __ngu(3);const e=document.querySelector('.qvis>.emo');n++;if(__tran()>0)X.push([u.id,'tràn']);if(!e)continue;const g=e.querySelector('svg.ht');if(g){hinh++;if(!u.tu.some(w=>HT.tim(w.e,w.w)===g.dataset.ht))X.push([u.id,g.dataset.ht])}else{const w=u.tu.find(w=>w.e===e.textContent);if(w&&HT.tim(w.e,w.w))X.push([u.id,w.w,'thiếu hình'])}}return {X,n,hinh}}'''
KHO = '''async()=>{const X=[];let n=0,hinh=0;const o=document.createElement('div');document.body.append(o);const xem=async(h,w,e,t)=>{o.innerHTML=h;await 0;await 0;n++;const g=o.querySelector('svg.ht'),k=HT.tim(e,w);if(k)hinh++;if(k?!g||g.dataset.ht!==k:!!g)X.push([t,w])};
 for(const k of ['e_tu','e_nghe','e_am'])for(let lv=1;lv<=3;lv++)for(let i=0;i<150;i++){const q=LGEN[k](lv);const K=[];for(const p of q.opts){const e=(p.h.match(/class="emo"[^>]*>([^<]+)</)||[])[1];if(!e)continue;await xem('<button class="opt">'+p.h+'</button>',p.v,e,k+lv);const t=HT.tim(e,p.v);if(t)K.push(t)}if(new Set(K).size<K.length)X.push([k,'hai hình giống nhau',K]);
  const w=k==='e_am'?q.fix.slice(2):q.fix,e=(q.help.vis.match(/class="emo"[^>]*>([^<]+)</)||[])[1];if(e)await xem(q.help.vis,w,e,k+lv+' gợi ý')}
 for(const x of otKho().values()){const h=otHinh(x),e=(h.match(/class="emo[^>]*>([^<]+)</)||[])[1];if(e)await xem('<button>'+h+'</button>',x.w,e,'ôn từ')}
 for(let i=0;i<400;i++){const x=pick([...otKho().values()].filter(y=>y.hinh)),K=otQHinh(x).o.map(y=>HT.tim(y.e,y.w)).filter(Boolean);if(new Set(K).size<K.length)X.push(['ôn từ','hai hình giống nhau',K])}o.remove();return {X,n,hinh}}'''
SO = '''()=>{let h=7;const r=Math.random;Math.random=()=>{h=(Math.imul(h,1664525)+1013904223)>>>0;return h/4294967296};const R=[],bo=q=>[q.key,q.a,q.fix,(q.opts||[]).map(o=>[String(o.v),String(o.h).replace(/ data-tu="[^"]*"/,'')])];const run=runQuiz;let C=null;runQuiz=c=>{C=c};
 for(const [s,i,u] of __bai()){for(const m of s==='tv'?['nghe']:s==='eng'?['listen']:['listen','quiz']){C=null;try{startPlay(s,LISTS[s][i],m)}catch(e){R.push(String(e))}if(C)for(let k=0;k<40;k++)R.push([u.id,m,bo(C.make(k%C.n))])}}runQuiz=run;
 for(const k of ['e_tu','e_nghe','e_am'])for(let l=1;l<4;l++)for(let i=0;i<100;i++)R.push(bo(LGEN[k](l)));
 for(const x of otKho().values()){const q=otQHinh(x);R.push([x.k,x.e,x.hinh,q.a,q.o.map(y=>y.k)])}Math.random=r;return JSON.stringify([R,JSON.stringify([ENG,TV,CAMS],(k,v)=>k==='u'?0:v),JSON.stringify(EN_EMO)])}'''
# trùng hình tĩnh: trong một bài, hai từ khác biểu tượng mà lại ra cùng một hình
TRUNG = '''()=>{const X=[];for(const [s,i,u] of __bai()){const M={};(u.tu||u.words).forEach(w=>{const k=HT.tim(w.e,w.w);if(k){if(M[k])X.push([u.id,M[k],w.w]);M[k]=w.w}})}const D=new Set();for(const [s,i,u] of __bai()){(u.tu||u.words).forEach(w=>D.add(HT.bo(w.e)+'|'+HT.chu(w.w)));(u.quiz||[]).forEach(q=>q.o.forEach(o=>D.add(HT.bo(o.e)+'|'+HT.chu(o.en))))}Object.keys(EN_EMO).forEach(w=>D.add(HT.bo(EN_EMO[w])+'|'+w));return {X,thua:[...HT.B.keys()].filter(k=>!D.has(k)),so:Object.keys(HTV).length,tu:[...D].filter(k=>HT.B.has(k)).length}}'''
def mo(b, f, w, h):
    g = b.new_page(viewport={'width': w, 'height': h}); g.set_default_timeout(300000); E = []; g.on('pageerror', lambda e: E.append(str(e)[:200]))
    g.route('**/*', lambda r: r.continue_() if r.request.url.startswith(('file:', 'data:', 'blob:')) else r.abort())
    g.add_init_script(DAU); g.goto('file://' + f, wait_until='domcontentloaded', timeout=180000); g.wait_for_timeout(1500); g.evaluate(CHUNG); return g, E
def anh(g, t):
    if A: g.wait_for_timeout(250); g.screenshot(path=os.path.join(A, t + '.png'))
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--no-sandbox'])
    if G:
        r = []
        for f in (F, G): g, E = mo(b, f, 390, 844); r.append(g.evaluate(SO)); g.close()
        n = len(json.loads(r[0])[0]); bao('cùng hạt ngẫu nhiên: đề, phương án, đáp án, dữ liệu trước và sau khi gắn', [] if r[0] == r[1] else ['khác nhau'], f'{n} câu')
    for w, h in CO:
        g, E = mo(b, F, w, h); t = f'{w}x{h}'
        if w == 390: k = g.evaluate(TRUNG); bao('trong một bài không có hai từ ra cùng hình', k['X'], f"{k['so']} hình, {k['tu']} cặp biểu tượng và từ"); bao('dòng nào trong HTB cũng có từ thật', k['thua'])
        for ten, ma in (('trang bài', TRANG), ('nghe chọn hình', NGHE), ('trò ghép', GHEP), ('ghép tiếng', TIENG), ('Luyện và Ôn từ', KHO)):
            k = g.evaluate(ma); X = k.pop('X'); bao(f'{t} {ten}', X, k)
        bao(f'{t} lỗi JS', E)
        if A:
            for s, u in (('sci', 0), ('sci', 2), ('sci', 4), ('pe', 1), ('eng', 5)): g.evaluate('([s,i])=>go("l/"+s+"/"+LISTS[s][i].id)', [s, u]); anh(g, f'{w}_bai_{s}{u}')
            g.evaluate('()=>go("l/tv/"+TV.units.find(u=>u.tu.some(w=>w.w==="con cóc")).id)'); anh(g, f'{w}_bai_tv')
            for s, u, m in (('sci', 2, 'listen'), ('pe', 1, 'match'), ('sci', 5, 'match')): g.evaluate('([s,i,m])=>startPlay(s,LISTS[s][i],m)', [s, u, m]); anh(g, f'{w}_{m}_{s}{u}')
        g.close()
    b.close()
print('LỖI', xau); sys.exit(1 if xau else 0)
