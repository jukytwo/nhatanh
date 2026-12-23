# -*- coding: utf-8 -*-
"""Gắn phần dùng khi mất mạng (SW) vào app Bingo. Chạy: python gan.py <index.html> [tệp ra]
Chèn khối SW (CSS, JS) và chép sw.js đặt cạnh trang. Chạy lại nhiều lần vẫn cùng kết quả. Gắn SAU nguon_hn."""
import re, sys, os, shutil
D = os.path.dirname(os.path.abspath(__file__)); rd = lambda f: open(os.path.join(D, f), encoding='utf-8').read().rstrip('\n') + '\n'
f = sys.argv[1]; out = sys.argv[2] if len(sys.argv) > 2 else f; s = open(f, encoding='utf-8', newline='').read()
s = re.sub(r'/\*SW-CSS\*/.*?/\*SW-CSS-HET\*/\n', '', s, flags=re.S); s = re.sub(r'/\*SW-JS\*/.*?/\*SW-JS-HET\*/\n', '', s, flags=re.S)
js = '/*SW-JS*/\n' + rd('sw_core.js') + '/*SW-JS-HET*/\n'; css = '/*SW-CSS*/\n' + rd('sw.css') + '/*SW-CSS-HET*/\n'
m = '/* ===================== Khởi động ====================='; assert s.count(m) == 1, 'không thấy mốc Khởi động'; i = s.index(m); s = s[:i] + js + s[i:]
j = s.index('</style>', s.index('/* ===== Tập viết và Tập nói ===== */')); s = s[:j] + css + s[j:]
open(out, 'w', encoding='utf-8', newline='').write(s); shutil.copyfile(os.path.join(D, 'sw.js'), os.path.join(os.path.dirname(os.path.abspath(out)), 'sw.js')); print('đã gắn SW', len(s))
