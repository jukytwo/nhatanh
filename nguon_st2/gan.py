# -*- coding: utf-8 -*-
"""Gắn "Luyện thi Starters, đề số 2" (ST2) vào app Bingo: python gan.py <index.html> [tệp ra]
Chèn hai khối có dấu mốc ST2 (CSS và JS), không sửa dòng nào của app. Gắn SAU nguon_st; chạy lại nhiều lần vẫn cùng kết quả."""
import re, sys, os
D = os.path.dirname(os.path.abspath(__file__)); rd = lambda t: open(os.path.join(D, t), encoding='utf-8').read().rstrip('\n') + '\n'
JS = ['st2_khung.js', 'st2_tranh.js', 'st2_nghe.js', 'st2_doc.js', 'st2_noi.js']; CSS = ['st2.css']
f = sys.argv[1]; out = sys.argv[2] if len(sys.argv) > 2 else f; s = open(f, encoding='utf-8', newline='').read()
s = re.sub(r'/\*ST2-(CSS|JS)\*/.*?/\*ST2-\1-HET\*/\n', '', s, flags=re.S)
js = '/*ST2-JS*/\n' + ''.join(rd(t) for t in JS) + '/*ST2-JS-HET*/\n'; css = '/*ST2-CSS*/\n' + ''.join(rd(t) for t in CSS) + '/*ST2-CSS-HET*/\n'
assert '</script' not in js and '</style' not in css
m = '/* ===================== Khởi động ====================='; assert s.count(m) == 1, 'không thấy mốc Khởi động'; i = s.index(m)
assert '/*ST-JS-HET*/' in s and i > s.index('/*ST-JS-HET*/'), 'phải gắn nguon_st trước'; s = s[:i] + js + s[i:]
j = s.index('</style>', s.index('/* ===== Tập viết và Tập nói ===== */')); assert j > s.index('/*ST-CSS-HET*/'); s = s[:j] + css + s[j:]
open(out, 'w', encoding='utf-8', newline='').write(s); print('đã gắn ST2', len(s), '| khối JS', len(js), '| CSS', len(css))
