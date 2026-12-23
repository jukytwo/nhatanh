# -*- coding: utf-8 -*-
"""Gắn bản vá "VA" vào app Bingo. Chạy: python gan.py <index.html hoặc app.html> [tệp ra]
Chèn hai khối có dấu mốc VA (CSS và JS), không sửa dòng nào của app. Chạy lại nhiều lần vẫn cùng kết quả. Gắn SAU các phần truyen, toan_tay, tu_doc, ghep_am."""
import re, sys, os
D = os.path.dirname(os.path.abspath(__file__)); rd = lambda f: open(os.path.join(D, f), encoding='utf-8').read().rstrip('\n') + '\n'
f = sys.argv[1]; out = sys.argv[2] if len(sys.argv) > 2 else f; s = open(f, encoding='utf-8', newline='').read()
s = re.sub(r'/\*VA-CSS\*/.*?/\*VA-CSS-HET\*/\n', '', s, flags=re.S); s = re.sub(r'/\*VA-JS\*/.*?/\*VA-JS-HET\*/\n', '', s, flags=re.S)
js = '/*VA-JS*/\n' + ''.join(rd(x) for x in ['va_chan.js', 'va_core.js', 'va_ghep.js']) + '/*VA-JS-HET*/\n'
css = '/*VA-CSS*/\n' + rd('va.css') + '/*VA-CSS-HET*/\n'
m = '/* ===================== Khởi động ====================='; assert s.count(m) == 1, 'không thấy mốc Khởi động'; i = s.index(m); s = s[:i] + js + s[i:]
j = s.index('</style>', s.index('/* ===== Tập viết và Tập nói ===== */')); s = s[:j] + css + s[j:]
open(out, 'w', encoding='utf-8', newline='').write(s); print('đã gắn VA', len(s))
