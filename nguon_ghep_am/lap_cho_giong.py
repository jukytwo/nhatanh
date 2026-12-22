# -*- coding: utf-8 -*-
"""Lập danh sách cần thu giọng cho Ghép âm và Kể lại truyện.
cau_cho_giong.json: từ và câu (k là tên tệp trong vox/, lang, t), xếp theo thứ tự ưu tiên. Bỏ câu đã có trong vox/index.json và câu đã nằm trong nguon_truyen/cau_cho_giong.json.
am_cho_thu.json: âm rời, thu riêng, KHÔNG đưa vào máy đọc tự động theo cột t."""
import json,re,subprocess,os,glob
D=os.path.dirname(os.path.abspath(__file__)); B='/home/claude/nhatanh/'; N=B+'nguon_truyen/'
src="""globalThis.esc=x=>x;const fs=require('fs');const R=f=>fs.readFileSync(f,'utf8');const g=R('%s/gv_core.js'),k=R('%s/kl_core.js');
eval([R('%sart.js'),R('%sstories.js'),R('%s/gv_art.js'),R('%s/gv_data.js'),R('%s/kl_data.js'),g.match(/const GVV = \\{[\\s\\S]*?\\n\\};/)[0],k.match(/const KLV = \\{[\\s\\S]*?\\n\\};/)[0]].join('\\n')+';globalThis.O={GV_AM,GV_W,GV_CH,KL_D,GVV,KLV}');console.log(JSON.stringify(O))"""%(D,D,N,N,D,D,D)
O=json.loads(subprocess.check_output(['node','-e',src]))
def fnv(b,h):
    for c in b: h^=c; h=(h*16777619)&0xffffffff
    return '%08x'%h
def key(l,t):
    b=(l+'|'+' '.join(t.split())).encode(); return fnv(b,0x811c9dc5)+fnv(b,0x9747b28c)
has=set(json.load(open(B+'vox/index.json'))['k']); old=set(x['k'] for x in json.load(open(N+'cau_cho_giong.json')))
ch=lambda t:[c.strip() for c in re.findall(r'.*?[.!?…]+(?=\s|$)|.+$',t,re.S) if c.strip()]
L=[];seen=set();dem=[]
def nhom(ten,ds):
    n0=len(L); tot=0
    for l,t in ds:
        for c in ch(t):
            q=key(l,c)
            if q in seen: continue
            seen.add(q); tot+=1
            if q not in has and q not in old: L.append({'k':q,'lang':l,'t':c})
    dem.append((ten,tot,len(L)-n0))
CH=O['GV_CH']; strip=lambda t:re.sub(r'[.!?]$','',t)
nhom('Từ luyện ghép, theo chặng',[('en',w) for c in CH for w in c['tu']+[x for d in c['doi'] for x in d]])
nhom('Từ mẫu của từng âm',[('en',O['GV_AM'][g]['k'][0]) for c in CH for g in c['am']])
nhom('Từ mắt',[('en',m) for c in CH for m in c['mat']])
nhom('Câu trong truyện ghép âm',[('en',t) for c in CH for t in [strip(c['st']['en'])+'.']+[p['en'] for p in c['st']['p']]])
nhom('Lời dẫn tiếng Việt',[('vi',O['GVV'][k]) for k in O['GVV']]+[('vi',O['KLV'][k]) for k in ('bia','ke','nho','chon','them','hong','het')])
ten=re.compile(r'^(sam|dan|tom|ben|nan|pat)$')
def tu(c):
    en=' '.join(p['en'] for p in c['st']['p'])
    for w in re.findall(r"[A-Za-z']+",en):
        w=w.lower()
        yield 'I' if w=='i' else w.capitalize() if ten.match(w) and re.search(r'\b'+w.capitalize()+r'\b',en) else w
nhom('Từ còn lại trong truyện (bé chạm để nghe)',[('en',w) for c in CH for w in tu(c)])
nhom('Kể lại truyện: câu hỏi, từ khoá, đầu câu',[('en',t) for t in ['What can you see?','Great!','Well done!','Yes!']]+[('en',w) for d in O['KL_D'].values() for x in d for w in x['w']]+[('en',x['s']) for d in O['KL_D'].values() for x in d])
nhom('Câu hỏi hiểu và phương án',[z for c in CH for q in c['st']['q'] for z in [('en',q['en']),('vi',q['vi']),('en',strip(q['o'][0][1])+'.'),('en',strip(q['o'][1][1])+'?'),('en',strip(q['o'][2][1])+'?')]])
nhom('Nghĩa tiếng Việt của trang truyện',[('vi',p['vi']) for c in CH for p in c['st']['p']])
json.dump(L,open(D+'/cau_cho_giong.json','w'),ensure_ascii=False,indent=0)
am={}
for i,c in enumerate(CH,1):
    for g in c['am']:
        a=O['GV_AM'][g]; q=key('en',a['ipa'])
        if q in has: continue
        if q in am: am[q]['chu'].append(g); continue
        am[q]={'k':q,'lang':'en','t':a['ipa'],'chu':[g],'chang':i,'tu_mau':a['k'][0],'cach_doc':a['tip']}
json.dump({'luu_y':'Đây là âm rời, không phải chữ để đọc. Đừng cho máy đọc thẳng cột t. Người thu nói đúng âm theo cach_doc, hoặc cắt âm từ tiếng của tu_mau, nghe kiểm bằng tai rồi lưu vox/<k>.m4a (dài 0,3 đến 0,8 giây) và thêm k vào vox/index.json. App tự dùng khi có tệp.','am':list(am.values())},open(D+'/am_cho_thu.json','w'),ensure_ascii=False,indent=1)
for x in dem: print('%-48s tổng %4d, thiếu %4d'%x)
print('cần thu',len(L),'mẩu: en',sum(x['lang']=='en' for x in L),'vi',sum(x['lang']=='vi' for x in L),'· âm rời',len(am))
# đối chiếu với những gì app thật sự đã đọc khi chơi thử
co=has|old|seen; thieu=set()
for f in glob.glob('/tmp/gv_said_*.json'):
    for x in json.load(open(f)):
        l,t=x.split('|',1)
        if key(l,t) not in co: thieu.add(x)
print('app đã đọc mà chưa nằm trong danh sách:',len(thieu),sorted(thieu)[:14])
