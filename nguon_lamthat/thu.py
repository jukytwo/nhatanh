# -*- coding: utf-8 -*-
"""Thử LAMTHAT: python thu.py <trang đã gắn> [trang trước khi gắn]. Kiểm dữ liệu, chơi trọn quiz và Làm thật ở ba cỡ màn, sao và lưu tiến độ, các môn khác không đổi.
BINGO_ANH=<thư mục> thì chụp. BINGO_CAU=1 thì ghi lại cau_moi.json (đối chiếu vox/index.json trong kho). Tiếng được giả cho nhanh."""
import sys, os, json
from playwright.sync_api import sync_playwright
D = os.path.dirname(os.path.abspath(__file__)); F = os.path.abspath(sys.argv[1]); CU = os.path.abspath(sys.argv[2]) if len(sys.argv) > 2 else None; A = os.environ.get('BINGO_ANH')
CO = [(390, 844), (820, 1180), (1366, 768)]; loi = []
def sai(*a): loi.append(a); print('  LỖI', *a)
NHANH = '{const s=window.setTimeout;window.setTimeout=(f,t,...a)=>s(f,(t||0)/25,...a);const d=Date.now;Date.now=()=>d()+(window.__c||0);window.__toi=x=>{window.__c=(window.__c||0)+x}}'
DULIEU = r'''()=>{const L=[],vt={},p=/→|←|⇒|->/;let sua=0,them=0,dai=0,viec=0;
 for(const s of ['pe','well'])for(const u of CAMS[s].units){const c=[0,0,0];if(u.quiz.length!==6)L.push(u.id+' số câu '+u.quiz.length);
  u.quiz.forEach((q,i)=>{const k=u.id+' câu '+(i+1);c[q.a]++;if(q.o.length!==3)L.push(k+' có '+q.o.length+' lựa chọn');for(const f of ['e','en','vi'])if(new Set(q.o.map(o=>o[f])).size!==3)L.push(k+' trùng '+f);
   if(!q.q.en||!q.q.vi||!q.why.en||!q.why.vi||q.o.some(o=>!o.e||!o.en||!o.vi))L.push(k+' thiếu chữ');const n=q.o.map(o=>o.en.length);if(n[q.a]===Math.max(...n)&&n.filter(x=>x===n[q.a]).length===1)dai++;
   q.o.forEach(o=>{const n=[...new Intl.Segmenter().segment(o.e)].length;if(n!==1)L.push(k+' hình '+o.e)});if(q.q.en.split(/\s+/).length>12||q.why.en.split(/\s+/).length>12)L.push(k+' câu tiếng Anh dài')});
  if(c.some(x=>x!==2))L.push(u.id+' đáp án lệch '+c);if(new Set(u.quiz.map(q=>q.q.en)).size!==6)L.push(u.id+' trùng câu hỏi');
  u.lam.forEach((v,i)=>{viec++;if(!v.en||!v.vi||!v.e||!(v.n||v.noi||v.tu))L.push(u.id+' việc '+(i+1)+' thiếu');(v.tu||[]).forEach(w=>{if(!u.words.some(x=>x.w===w))L.push(u.id+' từ lạ '+w)})});
  if(u.lam.length<2||u.lam.length>3)L.push(u.id+' số việc');if(p.test(JSON.stringify([u.quiz,u.lam])))L.push(u.id+' có mũi tên')}
 return {L,dai,viec,cau:CAMS.pe.units.concat(CAMS.well.units).reduce((a,u)=>a+u.quiz.length,0)}}'''
DO = '''()=>{const d=document.documentElement,b=[...document.querySelectorAll('#app button,.overlay button')].filter(x=>x.offsetParent).map(x=>[x.getBoundingClientRect(),x.className||x.dataset.act]);
 return {tran:Math.max(d.scrollWidth-innerWidth,...[...document.querySelectorAll('#app button,#app .qcard,#app .qtext,.ltnoi *')].map(x=>x.scrollWidth-x.clientWidth>1&&getComputedStyle(x).display!=='inline'?x.scrollWidth-x.clientWidth:0)),nho:b.filter(([r])=>Math.min(r.width,r.height)<43.5).map(([r,c])=>c+' '+Math.round(r.width)+'x'+Math.round(r.height)),cao:d.scrollHeight}}'''
CHO = "()=>new Promise(r=>{let n=0;const t=setInterval(()=>{if(!document.querySelector('#app.qwait,.ltnut.cho')||++n>600){clearInterval(t);r(1)}},15)})"
def kiem(g, ten, w):
    x = g.evaluate(DO)
    if x['tran'] > 0: sai(w, ten, 'tràn ngang', x['tran'])
    if x['nho']: sai(w, ten, 'nút nhỏ', x['nho'][:3])
    return x['cao']
def chup(g, t):
    if A: g.wait_for_timeout(120); g.screenshot(path=os.path.join(A, t + '.png'))
VAN = '''()=>{let h=7;Math.random=()=>{h=(Math.imul(h,1664525)+1013904223)>>>0;return h/4294967296};Speech.say=()=>Promise.resolve();const bam=s=>{let x=5381;for(let i=0;i<s.length;i++)x=(x*33^s.charCodeAt(i))>>>0;return s.length+':'+x},O={};
 for(const s in LISTS)if(s!=='pe'&&s!=='well'){O['ds|'+s]=JSON.stringify(LISTS[s],(k,v)=>k[0]==='_'?undefined:v);O['ds|'+s]=bam(O['ds|'+s]);
  LISTS[s].forEach(it=>{h=7;try{renderLesson(s,it);O[s+'|'+it.id]=bam(document.querySelector('#app').innerHTML)}catch(e){O[s+'|'+it.id]='lỗi '+e}
   const M=isCam(s)?['listen','match','quiz'].concat(it.robot?['robot']:[],SPECIAL[s]?[SPECIAL[s][0]]:[]):s==='eng'?['listen','match']:s==='tv'?['nghe']:['luyen'];
   M.forEach(m=>{h=7;try{startPlay(s,it,m);O[s+'|'+it.id+'|'+m]=bam(document.querySelector('#app').innerHTML)}catch(e){O[s+'|'+it.id+'|'+m]='lỗi '+e}})})}
 ['pe','well'].forEach(s=>LISTS[s].forEach(it=>['listen','match',SPECIAL[s][0]].forEach(m=>{h=7;startPlay(s,it,m);O[s+'|'+it.id+'|'+m]=bam(document.querySelector('#app').innerHTML)})));CUR=null;return O}'''
CAU = r'''has=>{const M=new Map(),them=(t,l)=>(String(t).match(/.*?[.!?…]+(?=\s|$)|.+$/gs)||[]).forEach(c=>{c=c.trim();if(c&&!has[vkey(l,c)])M.set(l+c,{t:c,lang:l})});
 for(const s of ['pe','well'])for(const u of CAMS[s].units){u.quiz.forEach(q=>{them(q.q.en,'en');them(q.q.vi,'vi');q.o.forEach(o=>them(o.en,'en'));them(q.why.en,'en');them(q.why.vi,'vi')});
  (u.lam||u.facts.concat(u.words.map(w=>({en:w.w,vi:w.vi})))).forEach(v=>{them(v.en,'en');them(v.vi,'vi');if(v.noi)them(v.noi[0],'en');(v.tu||[]).forEach(w=>them(v.mau[0].replace('_',w),'en'))})}return [...M.values()]}'''
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--no-sandbox'])
    def mo(f, w, h, nhanh=True):
        g = b.new_context(viewport={'width': w, 'height': h}).new_page(); g.E = []; g.on('pageerror', lambda e: g.E.append(str(e)[:200]))
        if nhanh: g.add_init_script(NHANH)
        g.goto('file://' + f); g.wait_for_timeout(1200); return g
    g = mo(F, 390, 844); x = g.evaluate(DULIEU); [sai('dữ liệu', l) for l in x['L']]; print('dữ liệu: câu', x['cau'], '| việc', x['viec'], '| đáp án đúng là câu dài nhất', x['dai'])
    if os.environ.get('BINGO_CAU'):   # chỉ ghi câu mới của gói này; câu cũ của hai môn chưa thu thì báo số
        assert CU, 'cần trang trước khi gắn'; co = {k: 1 for k in json.load(open(os.path.join(D, '..', 'vox', 'index.json')))['k']}; g2 = mo(CU, 390, 844)
        cu = g2.evaluate(CAU, co); g2.context.close(); da = {(y['lang'], y['t']) for y in cu}; c = [y for y in g.evaluate(CAU, co) if (y['lang'], y['t']) not in da]
        open(os.path.join(D, 'cau_moi.json'), 'w', encoding='utf-8').write('[\n' + ',\n'.join(json.dumps(y, ensure_ascii=False) for y in c) + '\n]\n')
        print('câu mới chưa có tiếng thu', len(c), '| en', sum(y['lang'] == 'en' for y in c), 'vi', sum(y['lang'] == 'vi' for y in c), '| câu cũ của hai môn cũng chưa thu', len(cu))
    if CU:
        moi = g.evaluate(VAN); g2 = mo(CU, 390, 844); cu = g2.evaluate(VAN); khac = [k for k in set(cu) | set(moi) if cu.get(k) != moi.get(k)]; hong = [k for k in moi if str(moi[k]).startswith('lỗi')]
        print('so môn khác: màn', len(cu), '| khác', len(khac), khac[:5], '| lỗi dựng', hong[:3]); [sai('môn khác đổi', k) for k in khac[:5]]; g2.context.close()
    if g.E: sai('JS', g.E[0])
    g.context.close()
    for w, h in CO:
        g = mo(F, w, h); g.evaluate('()=>{window.__noi=[];Speech.say=p=>{(Array.isArray(p)?p:[{t:p}]).forEach(x=>window.__noi.push(x.t));return Promise.resolve()}}'); dai = som = 0
        for s in ('pe', 'well'):
            for i in range(6):
                uid = g.evaluate('([s,i])=>CAMS[s].units[i].id', [s, i])
                g.evaluate('u=>{location.hash="#/l/"+u}', f'{s}/{uid}'); g.wait_for_timeout(60)
                for _ in range(4):
                    if g.locator('[data-act=snext]').count(): g.locator('[data-act=snext]').click()
                nut = g.locator(f'.act[data-to="p/{s}/{uid}/that"]')
                if nut.count() != 1 or not nut.is_visible(): sai(w, uid, 'không thấy nút Làm thật'); continue
                kiem(g, uid + ' bài', w)
                if i == 0: chup(g, f'{w}_{s}_bai')
                nut.click(); g.wait_for_selector('.ltcard'); bo = i == 5   # bài cuối bỏ qua một việc để thử tính sao
                for k in range(3):
                    if k == 0:
                        x = g.evaluate("()=>{const c=!!document.querySelector('.ltnut.cho');document.querySelector('[data-act=ltok]').click();return [c,document.querySelector('#fb').textContent]}")
                        if x[0]: som += 1
                        if x[0] and not x[1].startswith('Bé nghe'): sai(w, uid, 'bấm sớm vẫn được tính')
                        if not x[0]: g.wait_for_function("()=>document.querySelector('.prog .c')"); continue   # máy chậm, nút đã mở: việc này coi như xong
                    g.evaluate(CHO); g.wait_for_timeout(20); cao = kiem(g, f'{uid} việc {k + 1}', w); dai += cao > h
                    if cao > h: print('   cuộn', w, uid, k + 1, cao - h)
                    if i in (0, 2) or (i == 4 and k == 0): chup(g, f'{w}_{s}{i + 1}_viec{k + 1}')
                    for c in g.locator('.lttu button').all()[1:]: c.click()
                    day = []
                    for _ in range(25):
                        if not g.locator('[data-act=ltdem]:not(.du)').count(): break
                        g.evaluate('()=>__toi(400)'); g.locator('[data-act=ltdem]').click(); day.append(int(g.locator('#ltk').inner_text()))
                    v = g.evaluate('([s,i,k])=>{const v=CAMS[s].units[i].lam[k];return [v.n||0,!!v.chan]}', [s, i, k])
                    if day != list(range(1, v[0] + 1)) * (2 if v[1] else 1): sai(w, uid, 'thứ tự đếm', day)
                    e = g.locator('.ltdem')
                    if e.count() and not g.evaluate("()=>{const [a,b]=document.querySelector('.ltdem').innerText.match(/\\d+/g);return a===b}"): sai(w, uid, 'đếm không đủ')
                    if i == 0 and k == 0: chup(g, f'{w}_{s}{i + 1}_dem')
                    truoc = g.locator('.ltcard .qtext').inner_text()
                    g.locator('[data-act=ltbo]' if bo and k == 1 else '[data-act=ltok]').click()
                    g.wait_for_function("t=>document.querySelector('.overlay')||document.querySelector('.ltcard .qtext').innerText!==t", arg=truoc, timeout=5000)
                kq = g.evaluate("([u])=>({sao:document.querySelectorAll('.overlay .stars span:not(.off)').length,chu:document.querySelector('.overlay .result p').textContent,luu:prof().done[u]&&prof().done[u].b.that,log:prof().log[0]})", [uid]); kiem(g, uid + ' kết quả', w)
                can = 1 if bo else 3
                if kq['sao'] != can or kq['luu'] != can or kq['log']['m'] != 'that' or f'{2 if bo else 3}/3 việc' not in kq['chu']: sai(w, uid, 'sao, lưu', kq)
                if i in (0, 5): chup(g, f'{w}_{s}{i + 1}_kq')
                # quiz: trọn sáu câu, câu đầu cố tình sai rồi làm lại
                g.evaluate('u=>{location.hash="#/p/"+u+"/quiz"}', f'{s}/{uid}'); g.wait_for_timeout(60); hoi = set(); cho = []
                for k in range(8):
                    if g.locator('.overlay').count(): break
                    g.evaluate('()=>__toi(9000)'); g.evaluate(CHO); g.wait_for_timeout(10)
                    q = g.evaluate("([s,i])=>{const t=document.querySelector('.qtext').firstChild.textContent,q=CAMS[s].units[i].quiz.find(q=>q.q.en===t),o=[...document.querySelectorAll('[data-act=ans]')].map(x=>x.querySelector('.wl').textContent);return {t,n:o.length,d:q?o.indexOf(q.o[q.a].en):-1}}", [s, i])
                    if q['n'] != 3 or q['d'] < 0: sai(w, uid, 'câu', q); break
                    kiem(g, f'{uid} câu {k + 1}', w); hoi.add(q['t']); cho.append(q['d']); B = g.locator('[data-act=ans]')
                    if i in (0, 1) and k in (1, 4): chup(g, f'{w}_{s}{i + 1}_cau{k + 1}')
                    if k == 0:
                        B.nth((q['d'] + 1) % 3).click(); g.evaluate('()=>__toi(9000)')
                        if not g.locator('.opt.wrong').count(): sai(w, uid, 'không nhận câu sai')
                    B.nth(q['d']).click(); g.wait_for_function("t=>document.querySelector('.overlay')||!document.querySelector('.opt.right')", arg='', timeout=5000)
                kq = g.evaluate("([u])=>({chu:(document.querySelector('.overlay .result p')||{}).textContent,luu:prof().done[u]&&prof().done[u].b.quiz})", [uid])
                if len(hoi) != 6 or '5/6' not in (kq['chu'] or '') or kq['luu'] != 2: sai(w, uid, 'quiz', len(hoi), kq)
                if i == 0: chup(g, f'{w}_{s}_quiz_kq')
        # tải lại trang: còn sao, nút trong bài hiện sao, Góc bố mẹ mở được
        truoc = g.evaluate('()=>JSON.stringify([prof().stars,prof().done])'); g.wait_for_timeout(300); g.reload(); g.wait_for_timeout(1000)
        if g.evaluate('()=>JSON.stringify([prof().stars,prof().done])') != truoc: sai(w, 'tải lại mất tiến độ')
        t = g.evaluate("()=>{renderLesson('pe',CAMS.pe.units[0]);const a=document.querySelector('.act[data-to$=\"/that\"] small').textContent;parentOK=true;renderParent();return [a,bmGom(prof()).G]}")
        if '★★★' not in t[0]: sai(w, 'nút không hiện sao', t[0])
        if any(k.endswith('|that') for k in t[1]): sai(w, 'Tối nay 5 phút tính nhầm Làm thật')
        if g.E: sai(w, 'JS', g.E[:3])
        print(w, h, 'xong 12 bài, việc phải cuộn', dai, '/ 36 | số lần thử bấm sớm bị chặn', som); g.context.close()
    b.close()
print('LỖI', len(loi)); sys.exit(1 if loi else 0)
