# -*- coding: utf-8 -*-
"""Chơi thử tự động. python3 thu_choi.py <trang đã gắn, nằm trong thư mục có vox/> [rộng=390] [chặng=1-14] [kl=0-11] [anh=thư mục ảnh]
Bắt lỗi JS, tràn ngang, nút nhỏ hơn 44 px, phương án sai, âm rời lọt vào giọng máy."""
import sys,os,json,time,threading,functools,http.server
from playwright.sync_api import sync_playwright
A=dict(x.split('=') for x in sys.argv[2:]); PAGE=os.path.abspath(sys.argv[1]); W=int(A.get('rong',390)); H=int(A.get('cao',844 if W<700 else 1180)); PORT=8112
rng=lambda s:range(int(s.split('-')[0]),int(s.split('-')[-1])+1) if s else []
CH=rng(A.get('chang','1-14')); KLs=rng(A.get('kl','0-11')); SHOT=A.get('anh')
if SHOT: os.makedirs(SHOT,exist_ok=True)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',PORT),functools.partial(Q,directory=os.path.dirname(PAGE))); threading.Thread(target=srv.serve_forever,daemon=True).start()
INIT="""(()=>{const st=window.setTimeout.bind(window);window.setTimeout=(f,t,...a)=>st(f,(t||0)/12,...a);
 window.SpeechRecognition=class{start(){this._r=1;st(()=>{ if(window.__sr==='fail'){this.onerror&&this.onerror({error:'network'});} else if(window.__sr){const r=[window.__sr.map(t=>({transcript:t}))];this.onresult&&this.onresult({results:r});} this.onend&&this.onend();},30)}stop(){}abort(){}};})()"""
STUB="""()=>{window.__said=[];window.__am=[];Speech.say=async(p,o)=>{if(typeof p==='string')p=[{t:p,lang:'vi'}];const my=++Speech.token;p.filter(x=>x&&x.t).forEach(x=>{(String(x.t).match(/.*?[.!?…]+(?=\\s|$)|.+$/gs)||[]).forEach(c=>window.__said.push((x.lang||'vi')+'|'+c.trim()))});if(o&&o.onPart){o.onPart(0)}await new Promise(r=>setTimeout(r,30));if(my===Speech.token&&o&&o.onPart)o.onPart(-1)};
 HTMLMediaElement.prototype.play=function(){window.__played=(window.__played||0)+1;const s=this;setTimeout(()=>s.onended&&s.onended(),20);return Promise.resolve()}; gestured=true}"""
LAY="""()=>{const o=[],w=innerWidth;if(document.documentElement.scrollWidth>w+1)o.push('tràn ngang '+document.documentElement.scrollWidth);const root=document.querySelector('.overlay')||document.getElementById('app');
 root.querySelectorAll('button').forEach(b=>{const r=b.getBoundingClientRect();if(!r.width||getComputedStyle(b).visibility==='hidden')return;if(b.closest('.bstrip,.tkbr,details,.ptext'))return;if(r.right>w+1||r.left<-1)o.push('nút ra ngoài: '+b.className+' '+Math.round(r.left)+'-'+Math.round(r.right));if((r.width<44&&!b.matches('.gv-w,.kl-th'))||r.height<43.5)o.push('nút nhỏ '+b.className+' '+Math.round(r.width)+'x'+Math.round(r.height));});
 root.querySelectorAll('.gv-play *,.kl-play *').forEach(e=>{if(e.closest('svg')&&e.tagName!=='svg')return;const r=e.getBoundingClientRect();if(r.width&&r.right>w+2&&!e.closest('.gv-th'))o.push('ra ngoài '+(e.className.baseVal||e.className||e.tagName)+' '+Math.round(r.right))});
 root.querySelectorAll('.gv-wd,.gv-ams,.gv-row,.gv-opts,.gv-slots,.kl-ws,.kl-w,.btn,.gv-read,.gv-tr,.gv-dec').forEach(e=>{if(e.scrollWidth>e.clientWidth+2&&e.clientWidth)o.push('chữ tràn trong '+e.className+' '+e.textContent.slice(0,20))});return [...new Set(o)].slice(0,6)}"""
loi=[];dem={}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream','--autoplay-policy=no-user-gesture-required'])
    cx=b.new_context(viewport={'width':W,'height':H},device_scale_factor=1.5 if SHOT else 1,has_touch=W<900,reduced_motion='reduce'); pg=cx.new_page(); pg.set_default_timeout(9000)
    pg.on('pageerror',lambda e:loi.append('JS: '+str(e)[:300])); pg.add_init_script(INIT)
    base=f'http://127.0.0.1:{PORT}/{os.path.basename(PAGE)}'; pg.goto(base+'#/home'); pg.wait_for_function('()=>VOX.ready'); pg.evaluate(STUB); ev=pg.evaluate
    def lay(ten,shot=None):
        for x in ev(LAY): loi.append(f'{ten}: {x}')
        dem['màn hình']=dem.get('màn hình',0)+1
        if SHOT and shot: pg.wait_for_timeout(260); pg.screenshot(path=f'{SHOT}/{shot}.png',full_page=W<700)
    def go(h): ev('h=>go(h)',h); pg.wait_for_timeout(40)
    def over(ten,shot=None):
        pg.wait_for_selector('.overlay .result'); lay(ten+' kết quả',shot); t=pg.inner_text('.overlay .result')
        return t
    lay('trang chủ','home'); go('s/eng'); lay('English','eng'); go('ghepam'); lay('bản đồ','map')
    # phép thử sinh câu: nhiều lần, có trọng tài riêng
    bad=ev("""()=>{const o=[];const U=a=>new Set(a).size===a.length;GV_CH.forEach((c,i)=>{const kn=new Set(gvKnown(i));for(let n=0;n<150;n++){
      gvItAm(c).forEach(x=>{const s=gvSeg(x.w);if(x.o.length!==3||!U(x.o)||!x.o.includes(x.g))o.push(i+1+' am '+x.w+' '+x.o);x.o.forEach(d=>{if(!kn.has(d))o.push('chưa học '+d);if(d===x.g)return;if((x.at==='d'&&x.w.startsWith(d))||(x.at==='c'&&x.w.endsWith(d))||(x.at==='g'&&x.w.includes(d)))o.push('hai đáp án '+x.w+' '+x.o)});if(!x.w.includes(x.g))o.push('sai âm '+x.w+x.g)});
      gvItXep(c).forEach(x=>{if(x.sg.join('')!==x.w||x.sg.some(g=>!kn.has(g))||!U(x.o.filter(g=>!x.sg.includes(g))))o.push('xep '+x.w)});
      gvItChon(c).forEach(x=>{if(x.o.length!==3||!U(x.o)||!x.o.includes(x.w))o.push(i+1+' chon '+x.w+' '+x.o);x.o.forEach(w=>{if(gvSeg(w).some(g=>!kn.has(g)))o.push('chon chưa học '+w)});if(x.ty==='B'&&!U(x.o.map(w=>GV_W[w][1])))o.push('trùng hình '+x.o)});
      gvItDoi(c).forEach(x=>{if(!U(x.o)||x.o.length!==3||!x.o.includes(x.g)||x.o.some(d=>!d||!kn.has(d)))o.push('doi '+x.w+' '+x.o);const m=x.b.slice();m[x.at]=x.g;if(m.join('')!==x.w)o.push('doi sai '+x.w)});
    }});return [...new Set(o)].slice(0,30)}"""); loi+=bad
    for i in CH:
        print("chặng",i,time.strftime("%X"),flush=True)
        go(f'ghepam/{i}'); lay(f'chặng {i}',f'c{i:02d}_menu' if i in(1,8,14) else None)
        ev('()=>document.querySelectorAll(".gv-ab").forEach(e=>e.click())')
        for st in ['am','truot','xep','chon','doi']:
            go(f'ghepam/{i}/{st}'); ten=f'chặng {i} {st}'; n=0; sai=0
            while not pg.query_selector('.overlay'):
                n+=1
                if n>40: loi.append(ten+': không kết thúc'); break
                lay(f'{ten} lượt {n}',f'c{i:02d}_{st}{n}' if n<4 and i in(1,2,5,9,12,14) else None)
                q=ev('()=>({k:GV.k,n:GV.n,x:GV.x&&{w:GV.x.w,g:GV.x.g,sg:GV.x.sg,ty:GV.x.ty},run:GV.run})'); x=q['x']
                if st=='am' and q['k']<0:
                    for e in pg.query_selector_all('.gv-ic'): e.click()
                    pg.click('[data-act=gvnext]'); pg.wait_for_function('r=>GV&&GV.run>r',arg=q['run']); continue
                try:
                    if n%3==2 and st!='truot':  # thử một lần sai
                        if st in('am','doi'): pg.locator(f'.gv-o:not([data-g="{x["g"]}"])').first.click()
                        elif st=='xep': pg.locator(f'.gv-o:not([data-g="{x["sg"][0]}"])').first.click()
                        else: pg.locator(f'[data-act=gvpick]:not([data-w="{x["w"]}"])').first.click()
                        sai+=1; assert ev('()=>GV.miss')==1; lay(f'{ten} sai')
                    if st=='am': pg.click(f'.gv-o[data-g="{x["g"]}"]')
                    elif st=='doi': pg.click(f'.gv-o[data-g="{x["g"]}"]')
                    elif st=='xep':
                        for g in x['sg']: pg.locator(f'.gv-o:not(.used)[data-g="{g}"]').first.click()
                    elif st=='chon':
                        if x['ty']=='B' and n==2: pass
                        pg.click(f'[data-act=gvpick][data-w="{x["w"]}"]')
                    elif n%2:  # trượt ngón tay thật
                        r=pg.locator('#gvsl').bounding_box(); y=r['y']+r['height']*.7; pg.mouse.move(r['x']+6,y); pg.mouse.down()
                        for k in range(1,29): pg.mouse.move(r['x']+r['width']*k/28-2,y)
                        pg.mouse.up()
                    else:
                        m=0
                        while ev('()=>!GV.lock') and m<9: pg.click('.gv-one'); m+=1
                    if st=='truot':
                        pg.wait_for_selector('#gvrev.in'); lay(ten+' ghép xong',f'c{i:02d}_truotx{n}' if n==1 and i in(1,3,12) else None); pg.click('[data-act=gvnext]')
                    pg.wait_for_function('r=>!GV||GV.run>r',arg=q['run'])
                except Exception as e: loi.append(f'{ten} lượt {n} {x}: {str(e)[:200]}'); break
            if pg.query_selector('.overlay'):
                t=over(ten,f'c{i:02d}_{st}_kq' if i==1 else None)
                if st!='truot' and f'{q["n"]-sai}/{q["n"]}' not in t: loi.append(f'{ten}: điểm lạ (sai {sai}) {t[:90]!r}')
        go(f'ghepam/{i}/truyen'); lay(f'truyện {i} bìa',f't{i:02d}_0'); pg.click('.trcov [data-act=gvpg]'); lay(f'truyện {i} từ mắt',f't{i:02d}_m' if i in(1,11) else None)
        for e in pg.query_selector_all('.gv-mt'): e.click()
        pg.click('.gv-go'); np=ev('()=>GV.c.st.p.length')
        for k in range(1,np+1):
            pg.wait_for_function('k=>GV.pg===k',arg=k); lay(f'truyện {i} trang {k}',f't{i:02d}_{k}')
            pg.click('.gv-w >> nth=0'); bd=ev('()=>{const o=[];document.querySelectorAll(".gv-w").forEach(e=>{e.click();const t=document.querySelector("#gvdec").textContent.toLowerCase();if(t!==e.dataset.w)o.push(e.dataset.w+" "+t)});return o}'); loi+=bd
            lay(f'truyện {i} trang {k} ghép'); pg.click('[data-act=gvread]'); pg.click('[data-act=gvvi]'); lay(f'truyện {i} trang {k} Việt')
            if k==2: pg.click('[data-act=gvpg][data-d="-1"]'); pg.wait_for_function('()=>GV.pg===1'); pg.click('.go[data-act=gvpg]'); pg.wait_for_function('()=>GV.pg===2')
            pg.click('.gv-nav3 .go')
        for k in (1,2):
            pg.wait_for_function('k=>GV.pg===k',arg=np+k); lay(f'truyện {i} câu {k}',f't{i:02d}_q{k}')
            if k==1: pg.click('[data-act=gvqa][data-o="1"]')
            pg.click('[data-act=gvqa][data-o="0"]')
        t=over(f'truyện {i}',f't{i:02d}_kq' if i==1 else None)
        if '1/2' not in t: loi.append(f'truyện {i} điểm lạ')
        if ev('i=>gvDone(GV_CH[i])',i-1)!=6: loi.append(f'chặng {i} chưa ghi đủ sao '+json.dumps(ev('i=>prof().done[GV_CH[i].id]',i-1)))
        pg.click('.overlay [data-act=go]'); pg.wait_for_function('()=>!document.querySelector(".overlay")')
    ev('()=>back()'); go('ghepam'); lay('bản đồ sau khi chơi','map2')
    # ----- Kể lại -----
    for k in KLs:
        go(f'truyen/{k}'); lay(f'bìa truyện {k}',f'k{k:02d}_bia' if k==0 else None); pg.click('.kl-btn'); pg.wait_for_selector('.kl-play'); lay(f'kể {k} bìa',f'k{k:02d}_chon' if k==0 else None)
        mode=['rec','nghe','bm'][k%3]; pg.click(f'[data-m={mode}]')
        for i in range(6):
            pg.wait_for_function('i=>KL.step===i',arg=i); lay(f'kể {k} tranh {i}',f'k{k:02d}_{i}a' if k<3 and i<2 else None)
            for l in range(3 if i%2==0 else 1): pg.click('#klhb'); lay(f'kể {k} tranh {i} gợi ý {l+1}',f'k{k:02d}_{i}g{l}' if k==1 and i==2 else None)
            if mode=='rec':
                pg.click('.mic'); pg.wait_for_selector('.mic.on'); lay(f'kể {k} đang ghi',f'k{k:02d}_ghi' if k==0 and i==0 else None); pg.wait_for_timeout(2300 if i<3 else 1700); pg.click('.mic')
                try: pg.wait_for_function('i=>KL.told[i]&&KLDB.get(KL.s.u,i)',arg=i); pg.click('[data-act=klplay]'); pg.click('.kl-w >> nth=0'); assert ev('i=>KL.lit[i].size',i)==1
                except Exception as e: loi.append(f'kể {k} tranh {i} ghi âm: {str(e)[:120]} {pg.inner_text("#fb")}')
            elif mode=='nghe':
                w=ev('i=>KL.d[i].w',i); s=ev('i=>KL.s.pages[i].en',i); ev('x=>{window.__sr=x}',[s] if i!=3 else ['potato'] if i==3 else None); pg.click('.mic'); pg.wait_for_function('i=>KL.told[i]',arg=i)
                n=ev('i=>KL.lit[i].size',i); 
                if n!=(0 if i==3 else len(w)): loi.append(f'kể {k} tranh {i}: nhận {n}/{len(w)} từ')
            else: pg.click('[data-act=kltold]'); pg.click('.kl-w >> nth=0') 
            lay(f'kể {k} tranh {i} xong',f'k{k:02d}_{i}x' if k<3 and i==1 else None); pg.click('#klgo')
        pg.wait_for_selector('#klall'); lay(f'kể {k} cuối',f'k{k:02d}_cuoi' if k<2 else None); pg.click('#klall'); pg.wait_for_timeout(300)
        if mode=='rec':
            if ev('async()=>(await KLDB.all(KL.s.u)).filter(b=>b&&b.size>500).length')!=6: loi.append(f'kể {k}: thiếu bản ghi')
            if ev('()=>JSON.stringify(S).length')>60000: loi.append('tiến độ phình to')
        pg.click('[data-act=klfin]'); t=over(f'kể {k}',f'k{k:02d}_kq' if k==0 else None)
        if '6/6' not in t: loi.append(f'kể {k} kết quả lạ')
        if ev('k=>bestStars(TR_ST[k].u,"kelai")',k)!=3: loi.append(f'kể {k} thiếu sao')
        if mode=='rec' and k==0: # xoá bản ghi, và mở lại trang vẫn còn bản ghi trước khi xoá
            pg.reload(); pg.wait_for_function('()=>VOX.ready'); ev(STUB); go('home'); go(f'kelai/{k}'); pg.wait_for_selector('.kl-old'); lay('kể có bản cũ','k00_cu'); pg.click('[data-act=kldel]'); pg.click('[data-act=kldel]'); pg.wait_for_function('async()=>(await KLDB.all(KL.s.u)).every(x=>!x)')
    if KLs: # máy không có micro, không nhận giọng: vẫn chơi được
        ev('()=>{window.__sr="fail";NOI.bad=false}'); go('home'); go('kelai/1'); pg.click('[data-m=nghe]'); pg.wait_for_function('()=>KL.step===0'); pg.click('.mic'); pg.wait_for_function('()=>KL.mode==="rec"')
        ev('()=>{navigator.mediaDevices.getUserMedia=()=>Promise.reject(new Error("x"))}'); pg.click('.mic'); pg.wait_for_function('()=>KL.mode==="bm"'); pg.click('[data-act=kltold]'); lay('kể khi hỏng micro','k_hong')
        go('home'); go('kelai/1'); 
        if pg.query_selector('[data-m=rec]') or not pg.query_selector('[data-m=bm]'): loi.append('chế độ dự phòng sai')
        # đọc trọn một truyện cũ để thấy nút Kể lại ở màn cuối
        ev('()=>{TR=null;finishSession({it:IDX["e1-01"],subj:"eng",mode:"truyen"},8,9)}'); lay('cuối truyện cũ','truyen_cuoi')
        if not pg.query_selector('.overlay .kl-btn'): loi.append('màn cuối truyện thiếu nút Kể lại')
    go('parent'); ev('()=>{parentOK=true;render()}'); lay('góc bố mẹ')
    said=ev('()=>[...new Set(__said)]')
    sai=[x for x in said if '/' in x]; 
    if sai: loi.append('âm rời lọt vào giọng máy: '+str(sai[:5]))
    json.dump(sorted(said),open('/tmp/gv_said_%d.json'%W,'w'),ensure_ascii=False,indent=0)
    b.close()
srv.shutdown()
u=list(dict.fromkeys(loi)); print('rộng',W,'·',dem,'·','KHÔNG CÓ LỖI' if not u else f'LỖI {len(u)}'); print('\n'.join(u[:40])); sys.exit(bool(u))
