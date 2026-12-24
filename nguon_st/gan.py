# -*- coding: utf-8 -*-
"""Gắn "Luyện thi Starters" (ST) vào app Bingo: python gan.py <index.html> [tệp ra]
Chèn hai khối có dấu mốc ST (CSS và JS), không sửa dòng nào của app. Chạy lại nhiều lần vẫn cùng kết quả.
Gắn SAU nguon_va, nguon_ghep_am, nguon_ot, nguon_hn và nguon_tru0. Tệp của người B chưa có thì bỏ qua và báo tên."""
import re, sys, os
D = os.path.dirname(os.path.abspath(__file__)); co = lambda t: os.path.exists(os.path.join(D, t))
rd = lambda t: open(os.path.join(D, t), encoding='utf-8').read().rstrip('\n') + '\n'
JS = ['st_khung.js', 'st_tranh_nghe.js', 'st_tranh_doc.js', 'st_nghe.js', 'st_doc.js', 'st_noi.js']; CSS = ['st.css', 'st_b.css']
f = sys.argv[1]; out = sys.argv[2] if len(sys.argv) > 2 else f; s = open(f, encoding='utf-8', newline='').read()
s = re.sub(r'/\*ST-CSS\*/.*?/\*ST-CSS-HET\*/\n', '', s, flags=re.S); s = re.sub(r'/\*ST-JS\*/.*?/\*ST-JS-HET\*/\n', '', s, flags=re.S)
for m in ('/*VA-JS*/', '/*GHEPAM-JS*/', '/*OT-JS*/', '/*HN-JS*/', '/*TRU0-JS*/'): assert m in s, 'Trang chưa có ' + m
js = '/*ST-JS*/\n' + ''.join(rd(t) for t in JS if co(t)) + '/*ST-JS-HET*/\n'; css = '/*ST-CSS*/\n' + ''.join(rd(t) for t in CSS if co(t)) + '/*ST-CSS-HET*/\n'
assert '</script' not in js and '</style' not in css
m = '/* ===================== Khởi động ====================='; assert s.count(m) == 1, 'không thấy mốc Khởi động'; i = s.index(m)
assert i > s.index('/*TRU0-JS-HET*/'), 'khối ST phải nằm sau TRU0'; s = s[:i] + js + s[i:]
j = s.index('</style>', s.index('/* ===== Tập viết và Tập nói ===== */')); s = s[:j] + css + s[j:]
open(out, 'w', encoding='utf-8', newline='').write(s); thieu = [t for t in JS + CSS if not co(t)]
print('đã gắn ST', len(s), '| khối JS', len(js), '| CSS', len(css), ('| chưa có: ' + ', '.join(thieu)) if thieu else '')
