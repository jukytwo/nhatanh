# -*- coding: utf-8 -*-
"""Kiểm số liệu sinh ngẫu nhiên và lời gợi ý khi làm sai. python3 kiem.py (cần chạy chay.sh trước để có thu/index.html)"""
import os, functools, threading, http.server, json
from playwright.sync_api import sync_playwright
D = os.path.dirname(os.path.abspath(__file__))
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s, *x): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 8111), functools.partial(H, directory=D + '/thu')); threading.Thread(target=srv.serve_forever, daemon=True).start()
JS = r"""async()=>{const E={},bad=(m)=>{E[m]=(E[m]||0)+1}; let n=0,w=0; const R9=(x,a,b)=>x>=a&&x<=b, isq=t=>t%10;
 const C={gio:d=>R9(d.n,0,5)&&d.tot>=d.n, khung:(d,s,id)=>s.bu?d.a+d.b===d.to&&d.to<=10&&d.b>=1:R9(d.n,6,10), noi:d=>R9(d.n,2,6)&&R9(d.k,1,6),
  dau:d=>{const hi=d.two?99:10; if(!R9(d.a,1,hi)||!R9(d.b,1,hi)) return false; const f=(a,b,s)=>s==='>'?a>b:s==='<'?a<b:a===b; if(!f(d.a,d.b,d.sg)) return false; return !d.hole||d.opts.filter(v=>f(d.a,v,d.sg)).length===1&&new Set(d.opts).size===3},
  dia:d=>R9(d.n,4,10)&&(!d.a||R9(d.a,1,d.n-1))&&d.n-1>=d.ways, gop:d=>d.a+d.b===d.n&&d.a>0&&d.b>0&&d.n<=10, cat:d=>d.a-d.b===d.n&&d.n>=1&&d.a<=10,
  tau:(d,s)=>d.l.every(v=>R9(v,0,s.hi>10?99:10))&&d.l.every((v,i)=>!i||(d.lui?v<d.l[i-1]:v>d.l[i-1])), tuan:d=>d.qm?(d.l[0]+1)%7===d.i&&(d.i+1)%7===d.l[2]&&!d.l.includes(d.x[0]):d.h.length>0,
  viec:d=>{const k=v=>{const x=BTV[v];return x.h+(x.b==='chiều'||x.b==='tối'?12:0)};return d.l.every((v,i)=>!i||k(v)>k(d.l[i-1]))}, mau:d=>{const m=d.nx; return m<d.ts.length&&d.h.every(i=>d.l.slice(0,d.h[0]).includes(d.l[i]))},
  bang:d=>d.l.every((v,i)=>R9(v,1,100)&&(i%5===0||v===d.l[i-1]+1)&&(i<5||v===d.l[i-5]+10)), lich:d=>{const t=new Date(d.y,d.m-1,d.t).getDay();return (t+6)%7===d.thu&&R9(d.t,3,d.n-3)},
  bo:d=>d.t*10+d.u===d.n&&d.u<=9&&d.n<=99&&d.u>0, cot:(d,s)=>{const add=d.op==='+';return d.t1*10+d.u1===d.a&&d.t2*10+d.u2===d.b&&(add?d.a+d.b:d.a-d.b)===d.n&&d.n<=99&&d.n>=10&&(add?d.u1+d.u2<=9:d.u1>=d.u2)&&(s.one?d.b<10:s.one===0?d.b>=10:true)},
  ech:d=>R9(d.a,0,10)&&R9(d.n,0,10)&&(d.op==='-'?d.a-d.b:d.a+d.b)===d.n, hinh:d=>d.g.p.every(p=>p[0]!=='square'&&p[0]!=='circle'||p[3]===p[4])&&d.g.p.every(p=>p[0]!=='rect'||Math.abs(p[3]-p[4])>10), loai:d=>d.ks.every(k=>d.l.some(x=>x.k===k)), vitri:d=>d.st.length>=2, xepkhoi:d=>d.st.length>=1&&new Set(d.st.map(x=>x[1])).size===d.st.length,
  dai:(d,s)=>d.l.every((x,i)=>!i||x.w-d.l[i-1].w>=s.g), do:d=>d.n*BTM[d.m].u<=340, thuoc:(d,s)=>R9(d.a,1,10)&&(!s.hai||d.b!==d.a), dongho:d=>R9(d.h,1,12)&&d.from!==d.h, cho:d=>(d.con?d.a-d.b:d.a+d.b)===d.n&&d.n>0&&d.n<=(d.two?99:10)&&(!d.two||(d.con?d.a%10>d.b%10:d.a%10+d.b%10<=9))};
 for(const id in BTL) for(const [i,[k,s]] of BTL[id].entries()){ if(!C[k]) bad('chưa có phép kiểm '+k); for(let r=0;r<400;r++){n++; const d=BTX[k].gen(s||{}); if(!C[k](d,s||{},id)) bad(id+' '+i+' '+k+' số liệu sai '+JSON.stringify(d).slice(0,160)); const y=BTX[k].why(d); if(y.o.filter(o=>o.ok).length!==1||new Set(y.o.map(o=>o.t)).size!==y.o.length||y.o.some(o=>!o.t)||!y.q) bad(id+' '+k+' câu hỏi cuối lỗi '+JSON.stringify(y).slice(0,200)); }}
 const said=[]; Speech.say=async q=>{(Array.isArray(q)?q:[{t:q}]).forEach(x=>said.push(String(x.t)))}; gestured=true;
 for(const id in BTL) for(let i=0;i<3;i++) for(let r=0;r<4;r++){ BTR=null; app.innerHTML=''; runBT(IDX[id]); const R=BTR; clearTimeout(R.tm); R.i=i; R.round(); clearTimeout(R.tm); const T=R.T,k=R.k; if(T.custom||T.lock) continue;
  for(const it of T.items.slice()) for(const z of T.zones.slice()){ if(it.lock||z.off||z===it.z||!z.can) continue; const v=z.can(it); if(v===true||v==='') continue; w++; if(!BTT[v]) {bad(k+' thiếu câu gợi ý '+v);continue} const z0=it.z,m=R.miss,x=it.x; it.x=-999; T.drop(it,z); if(it.z!==z0||R.miss!==m+1||Math.abs(it.x-x)>.5) bad(k+' thả sai mà vật không về chỗ'); if(!$('#btfb').textContent) bad(k+' không hiện gợi ý');}
  if(R.fdone){const m=R.miss; R.fdone(); if(R.miss!==m+1&&!(k==='gio'&&R.d.n===0)) bad(k+' bấm Xong khi chưa làm mà không gợi ý')}}
 for(const s of said) if(/undefined|null|NaN|\[object/.test(s)) bad('đọc '+s); if(!Object.keys(BTX).every(k=>BTN[BTX[k].nha||k])) bad('thiếu gợi ý bố mẹ'); BTR=null; return {n,w,kieu:Object.keys(BTX).length,E}}"""
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--disable-background-networking', '--disable-sync']); pg = b.new_page(viewport={'width': 390, 'height': 780}); er = []
    pg.on('pageerror', lambda e: er.append((e.stack or str(e))[:300])); pg.goto('http://127.0.0.1:8111/index.html#/bangtay'); pg.wait_for_timeout(500); r = pg.evaluate(JS); b.close()
srv.shutdown(); print('đã sinh', r['n'], 'đề;', r['w'], 'lần thả sai;', r['kieu'], 'kiểu chơi; lỗi', len(r['E']), er[:3]); [print(' ', v, k) for k, v in list(r['E'].items())[:15]]
