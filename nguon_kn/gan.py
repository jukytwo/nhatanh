# -*- coding: utf-8 -*-
"""Gắn phần "KN" (Nhìn nhanh, bù mục tiêu Maths, hình to trên máy tính bảng) vào app Bingo. Chạy: python gan.py <index.html> [tệp ra]
Chèn hai khối có dấu mốc KN (CSS và JS), không sửa dòng nào của app. Chạy lại nhiều lần vẫn cùng kết quả. Gắn SAU khối VA."""
import re, sys, os
D = os.path.dirname(os.path.abspath(__file__)); rd = lambda f: open(os.path.join(D, f), encoding='utf-8').read().rstrip('\n') + '\n'
f = sys.argv[1]; out = sys.argv[2] if len(sys.argv) > 2 else f; s = open(f, encoding='utf-8', newline='').read()
s = re.sub(r'/\*KN-CSS\*/.*?/\*KN-CSS-HET\*/\n', '', s, flags=re.S); s = re.sub(r'/\*KN-JS\*/.*?/\*KN-JS-HET\*/\n', '', s, flags=re.S)
assert '/*VA-JS-HET*/' in s and '/*VA-CSS-HET*/' in s, 'chưa có khối VA'
js = '/*KN-JS*/\n' + ''.join(rd(x) for x in ['kn_hinh.js', 'kn_gen.js', 'kn_nhin.js']) + '/*KN-JS-HET*/\n'
css = '/*KN-CSS*/\n' + rd('kn.css') + '/*KN-CSS-HET*/\n'
m = '/* ===================== Khởi động ====================='; assert s.count(m) == 1, 'không thấy mốc Khởi động'; i = s.index(m); s = s[:i] + js + s[i:]
j = s.index('</style>', s.index('/*VA-CSS-HET*/')); s = s[:j] + css + s[j:]
open(out, 'w', encoding='utf-8', newline='').write(s); print('đã gắn KN', len(s))
