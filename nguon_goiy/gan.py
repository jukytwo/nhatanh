# -*- coding: utf-8 -*-
"""Gắn phần GOIY vào app Bingo: python gan.py <index.html> [tệp ra]. Gắn sau nguon_st, chạy lại nhiều lần vẫn cùng kết quả."""
import re, sys, os
D = os.path.dirname(os.path.abspath(__file__)); f = sys.argv[1]; out = sys.argv[2] if len(sys.argv) > 2 else f
rd = lambda t: open(os.path.join(D, t), encoding='utf-8').read().rstrip('\n') + '\n'
s = open(f, encoding='utf-8', newline='').read()
s = re.sub(r'/\*GOIY-JS\*/.*?/\*GOIY-JS-HET\*/\n', '', s, flags=re.S); s = re.sub(r'/\*GOIY-CSS\*/.*?/\*GOIY-CSS-HET\*/\n', '', s, flags=re.S)
js, css = rd('goiy.js'), rd('goiy.css'); assert '</script' not in js and '</style' not in css
m = '/* ===================== Khởi động ====================='; assert s.count(m) == 1, 'không thấy mốc Khởi động'; i = s.index(m)
assert i > s.index('/*TRU0-JS-HET*/'), 'phải nằm sau TRU0'
s = s[:i] + '/*GOIY-JS*/\n' + js + '/*GOIY-JS-HET*/\n' + s[i:]
j = s.index('</style>', s.index('/* ===== Tập viết và Tập nói ===== */')); s = s[:j] + '/*GOIY-CSS*/\n' + css + '/*GOIY-CSS-HET*/\n' + s[j:]
open(out, 'w', encoding='utf-8', newline='').write(s); print('đã gắn GOIY', len(s))
