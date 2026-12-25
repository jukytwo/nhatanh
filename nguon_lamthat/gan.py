# -*- coding: utf-8 -*-
"""Gắn phần LAMTHAT vào app Bingo: python gan.py <index.html> [tệp ra]. Gắn sau nguon_goiy (chưa có nguon_goiy vẫn gắn được), chạy lại nhiều lần vẫn cùng kết quả."""
import re, sys, os
D = os.path.dirname(os.path.abspath(__file__)); f = sys.argv[1]; out = sys.argv[2] if len(sys.argv) > 2 else f
rd = lambda t: open(os.path.join(D, t), encoding='utf-8').read().rstrip('\n') + '\n'
s = open(f, encoding='utf-8', newline='').read()
s = re.sub(r'/\*LAMTHAT-JS\*/.*?/\*LAMTHAT-JS-HET\*/\n', '', s, flags=re.S); s = re.sub(r'/\*LAMTHAT-CSS\*/.*?/\*LAMTHAT-CSS-HET\*/\n', '', s, flags=re.S)
js, css = rd('lamthat_dl.js') + rd('lamthat.js'), rd('lamthat.css'); assert '</script' not in js and '</style' not in css
m = '/* ===================== Khởi động ====================='; assert s.count(m) == 1, 'không thấy mốc Khởi động'; i = s.index(m)
assert i > s.index('/*TRU0-JS-HET*/'), 'phải nằm sau TRU0'
s = s[:i] + '/*LAMTHAT-JS*/\n' + js + '/*LAMTHAT-JS-HET*/\n' + s[i:]
j = s.index('</style>', s.index('/* ===== Tập viết và Tập nói ===== */')); s = s[:j] + '/*LAMTHAT-CSS*/\n' + css + '/*LAMTHAT-CSS-HET*/\n' + s[j:]
open(out, 'w', encoding='utf-8', newline='').write(s); print('đã gắn LAMTHAT', len(s), '' if '/*GOIY-JS*/' in s else '| trang chưa có GOIY')
