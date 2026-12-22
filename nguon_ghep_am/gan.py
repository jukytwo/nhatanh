# -*- coding: utf-8 -*-
"""Gắn phần Ghép âm và Kể lại truyện vào app Bingo.  python3 gan.py <index.html hoặc app.html>  Chạy lại nhiều lần vẫn ra cùng kết quả.
Cần có khối TRUYEN trong trang (nguon_truyen/patch.py) trước khi chạy."""
import re,sys,os
D=os.path.dirname(os.path.abspath(__file__)); rd=lambda f:open(os.path.join(D,f),encoding='utf-8').read().rstrip('\n')+'\n'
f=sys.argv[1]; s=open(f,encoding='utf-8').read()
s=re.sub(r'/\*GHEPAM-CSS\*/.*?/\*GHEPAM-CSS-HET\*/\n','',s,flags=re.S); s=re.sub(r'/\*GHEPAM-JS\*/.*?/\*GHEPAM-JS-HET\*/\n','',s,flags=re.S)
js='/*GHEPAM-JS*/\n/* ===================== Ghép âm và Kể lại truyện ===================== */\n'+''.join(rd(x) for x in ['gv_art.js','gv_data.js','gv_core.js','kl_data.js','kl_core.js'])+'/*GHEPAM-JS-HET*/\n'
css='/*GHEPAM-CSS*/\n'+rd('gv.css')+rd('kl.css')+'/*GHEPAM-CSS-HET*/\n'
for m in ('/*TRUYEN-JS-HET*/\n','/*TRUYEN-CSS-HET*/\n'): assert s.count(m)==1,'trang chưa có khối truyện tranh '+m
s=s.replace('/*TRUYEN-JS-HET*/\n','/*TRUYEN-JS-HET*/\n'+js).replace('/*TRUYEN-CSS-HET*/\n','/*TRUYEN-CSS-HET*/\n'+css)
open(f,'w',encoding='utf-8').write(s); print('xong',len(s))
