# -*- coding: utf-8 -*-
"""Gắn phần HINHTU vào app Bingo: python gan.py <index.html> [tệp ra]. Gắn sau nguon_goiy (hoặc nguon_st), chạy lại nhiều lần vẫn cùng kết quả."""
import re, sys, os
D = os.path.dirname(os.path.abspath(__file__)); f = sys.argv[1]; out = sys.argv[2] if len(sys.argv) > 2 else f
rd = lambda t: open(os.path.join(D, t), encoding='utf-8').read().rstrip('\n') + '\n'
s = open(f, encoding='utf-8', newline='').read()
s = re.sub(r'/\*HINHTU-JS\*/.*?/\*HINHTU-JS-HET\*/\n', '', s, flags=re.S); s = re.sub(r'/\*HINHTU-CSS\*/.*?/\*HINHTU-CSS-HET\*/\n', '', s, flags=re.S)
js, css = rd('hinh.js') + rd('ht.js'), rd('ht.css'); assert '</script' not in js and '</style' not in css
m = '/* ===================== Khởi động ====================='; assert s.count(m) == 1, 'không thấy mốc Khởi động'; i = s.index(m)
assert i > s.index('/*OT-JS*/'), 'phải nằm sau OT'
s = s[:i] + '/*HINHTU-JS*/\n' + js + '/*HINHTU-JS-HET*/\n' + s[i:]
j = s.index('</style>', s.index('/* ===== Tập viết và Tập nói ===== */')); s = s[:j] + '/*HINHTU-CSS*/\n' + css + '/*HINHTU-CSS-HET*/\n' + s[j:]
open(out, 'w', encoding='utf-8', newline='').write(s); print('đã gắn HINHTU', len(s))
