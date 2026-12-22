# -*- coding: utf-8 -*-
"""Kiểm dữ liệu Kể lại truyện: đủ 12 truyện, 6 tranh; từ khoá và đầu câu đều có thật trong lời của trang."""
import json,subprocess,os,re,sys
D=os.path.dirname(os.path.abspath(__file__)); N='/home/claude/nhatanh/nguon_truyen/'
src="globalThis.esc=x=>x;const fs=require('fs');const R=f=>fs.readFileSync(f,'utf8');eval(R('%sart.js')+R('%sstories.js')+R('%s/kl_data.js')+';globalThis.O={KL_D,S:TR_ST.map(s=>({u:s.u,p:s.pages.map(p=>p.en)}))}');console.log(JSON.stringify(O))"%(N,N,D)
O=json.loads(subprocess.check_output(['node','-e',src])); loi=[]
nm=lambda t:re.sub(r"[^a-z' ]",'',t.lower())
for s in O['S']:
    d=O['KL_D'].get(s['u']) or []
    if len(d)!=6 or len(s['p'])!=6: loi.append(s['u']+' thiếu tranh'); continue
    for i,(p,x) in enumerate(zip(s['p'],d),1):
        for w in x['w']:
            if not re.search(r'(^| )'+re.escape(nm(w))+r'( |$)',nm(p)): loi.append(f"{s['u']} tranh {i}: từ {w} không có trong '{p}'")
        if x['s'] not in p: loi.append(f"{s['u']} tranh {i}: đầu câu '{x['s']}' không có trong '{p}'")
        elif p.index(x['s'])+len(x['s'])>=len(p)-1: loi.append(f"{s['u']} tranh {i}: đầu câu là cả câu")
print('KHÔNG CÓ LỖI' if not loi else '\n'.join(loi),'·',len(O['S']),'truyện'); sys.exit(bool(loi))
