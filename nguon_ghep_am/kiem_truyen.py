# -*- coding: utf-8 -*-
"""Kiểm tra ràng buộc ghép âm cho phần Ghép âm (gv_data.js).
Mỗi từ trong từng truyện (tựa, 5 đến 6 trang, phương án của câu hỏi), mỗi từ luyện và mỗi từ trong chuỗi đổi chữ phải:
 1. tách được thành các âm đã học tới chặng đó, hoặc là từ mắt đã giới thiệu;
 2. đọc theo đúng các âm ấy thì ra đúng phát âm trong từ điển CMU (chặn các từ như put, ball, was, car khi chưa học ar).
Từ điển: phat_am.json (đã trích sẵn). Có gói cmudict thì tự bổ sung:  PYTHONPATH=<thư mục gói> python3 kiem_truyen.py
"""
import json,re,subprocess,os,sys
D=os.path.dirname(os.path.abspath(__file__)); N='/home/claude/nhatanh/nguon_truyen/'
src="globalThis.esc=x=>x;const fs=require('fs');const R=f=>fs.readFileSync(f,'utf8');eval(R('%sart.js')+R('%s/gv_art.js')+R('%s/gv_data.js')+';globalThis.O={GV_AM,GV_W,GV_MAT,GV_CH,keys:Object.keys(TA.A),bgs:Object.keys(TA.B)}');console.log(JSON.stringify(O))"%(N,D,D)
O=json.loads(subprocess.check_output(['node','-e',src]))
AM,W,MAT,CH=O['GV_AM'],O['GV_W'],O['GV_MAT'],O['GV_CH']
P={'s':[['S'],['Z']],'a':[['AE']],'t':[['T']],'p':[['P']],'i':[['IH']],'n':[['N']],'m':[['M']],'d':[['D']],'g':[['G']],'o':[['AA'],['AO']],'c':[['K']],'k':[['K']],'e':[['EH']],'u':[['AH']],'r':[['R']],'h':[['HH']],'b':[['B']],'f':[['F']],'l':[['L']],'j':[['JH']],'v':[['V']],'w':[['W']],'x':[['K','S']],'y':[['Y']],'z':[['Z']],'qu':[['K','W']],'ck':[['K']],'ff':[['F']],'ll':[['L']],'ss':[['S']],'sh':[['SH']],'ch':[['CH']],'th':[['TH'],['DH']],'ng':[['NG']],'ai':[['EY']],'ee':[['IY']],'oa':[['OW']],'oo':[['UW'],['UH']],'ar':[['AA','R']],'or':[['AO','R']],'igh':[['AY']],'ow':[['AW']]}
assert set(P)==set(AM),set(P)^set(AM)
pf=D+'/phat_am.json'; DIC=json.load(open(pf)) if os.path.exists(pf) else {}
try:
    import cmudict; CM=cmudict.dict()
except ImportError: CM={}
def pron(w):
    if w not in DIC and CM.get(w): DIC[w]=[' '.join(re.sub(r'\d','',x) for x in p) for p in CM[w]]
    return DIC.get(w)
ALL=sorted(AM,key=lambda g:-len(g))
def seg(w):  # tách chữ dài trước, theo toàn bộ các âm của chương trình
    out=[];i=0
    while i<len(w):
        g=next((g for g in ALL if w.startswith(g,i)),None)
        if not g: return None
        out.append(g); i+=len(g)
    return out
def ghep(w,known):
    """trả về (được không, lí do hoặc cách tách)"""
    sg=seg(w)
    if not sg: return False,'có chữ lạ'
    la=[g for g in sg if g not in known]
    if la: return False,'âm chưa học: '+','.join(la)
    ps=pron(w)
    if not ps: return False,'không có trong từ điển phát âm'
    var=[[]]
    for k,g in enumerate(sg):
        ops=P[g]
        if g=='s' and k<len(sg)-1: ops=[['S']]   # s chỉ đọc rung như z ở cuối từ
        var=[v+o for v in var for o in ops]
    if any(' '.join(v) in ps for v in var): return True,'-'.join(sg)
    return False,'%s không khớp phát âm %s'%('-'.join(sg),ps)
toks=lambda t:re.findall(r"[A-Za-z']+",t)
loi=[]; known=set(); mat=set(); tong=0; dung=set(); bang=[]
for i,c in enumerate(CH,1):
    known|=set(c['am']); mat|=set(x.lower() for x in c['mat'])
    for m in c['mat']:
        if m not in MAT: loi.append(f'chặng {i}: từ mắt {m} thiếu nghĩa')
    for w in c['tu']+[x for d in c['doi'] for x in d]:
        ok,y=ghep(w,known)
        if not ok: loi.append(f'chặng {i} từ luyện {w}: {y}')
        if w not in W: loi.append(f'chặng {i} từ {w} thiếu nghĩa')
    for w in c['tu']:
        if len(W.get(w,[]))<2: loi.append(f'{w} thiếu hình')
        if not set(seg(w))&set(c['am']): loi.append(f'chặng {i}: {w} không có âm mới')
    for d in c['doi']:
        for a,b in zip(d,d[1:]):
            x,y=seg(a),seg(b)
            if len(x)!=len(y) or sum(p!=q for p,q in zip(x,y))!=1: loi.append(f'{a} sang {b} không phải đổi đúng một âm')
    s=c['st']; n=0
    if not 5<=len(s['p'])<=6: loi.append(f'truyện {i} có {len(s["p"])} trang')
    if len(s['q'])!=2: loi.append(f'truyện {i} thiếu câu hỏi')
    for noi,t in [('tựa',s['en'])]+[(f'trang {k+1}',p['en']) for k,p in enumerate(s['p'])]+[('phương án',o[1]) for q in s['q'] for o in q['o']]:
        for w in toks(t):
            n+=1; l=w.lower()
            if l in mat: dung.add(l); continue
            ok,y=ghep(l,known)
            if not ok: loi.append(f'truyện {i} {noi} "{w}": {y}')
    for p in s['p']:
        if p['bg'] not in O['bgs']: loi.append(f'truyện {i} thiếu nền {p["bg"]}')
        for x in p['it']:
            if x['k'] not in O['keys'] and x['k'] not in('splash','line','plus','tear'): loi.append(f'truyện {i} thiếu hình {x["k"]}')
    hinh=lambda k: k in W and len(W[k])>1 or k in O['keys']
    for q in s['q']:
        for o in q['o']:
            if not hinh(o[0]): loi.append(f'truyện {i} thiếu hình phương án {o[0]}')
    truyen=set(w.lower() for p in s['p'] for w in toks(p['en']))
    for m in c['mat']:
        if m.lower() not in truyen: loi.append(f'chặng {i}: từ mắt {m} không dùng trong truyện')
    if sum(1 for w in truyen-mat if set(seg(w))&set(c['am']))<3: loi.append(f'truyện {i} ít từ có âm mới')
    tong+=n; bang.append((i,'-'.join(c['am']),s['en'],n,len(truyen)))
for v in W.values():
    if len(v)>1 and v[1] not in O['keys']: loi.append('thiếu hình '+v[1])
for g,a in AM.items():
    if a['k'][1] not in O['keys']: loi.append('thiếu hình mẫu '+a['k'][1])
json.dump(dict(sorted(DIC.items())),open(pf,'w'),indent=0)
for b in bang: print(*b,sep=' | ')
print('đã kiểm',tong,'lượt từ trong 14 truyện; từ mắt chưa dùng:',sorted(mat-dung))
print('LỖI:' if loi else 'KHÔNG CÓ LỖI',len(loi)); print('\n'.join(loi)); sys.exit(bool(loi))
