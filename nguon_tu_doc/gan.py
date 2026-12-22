# -*- coding: utf-8 -*-
"""Gắn phần Bé tự đọc (Tiếng Việt) vào app Bingo. python3 gan.py <index.html hoặc app.html> [tệp ra]
Chỉ chèn hai khối có dấu mốc TUDOC (CSS và JS) ngay trước Góc bố mẹ, không sửa dòng nào khác. Chạy lại nhiều lần vẫn cùng kết quả.
Cần khối TRUYEN có sẵn (hình vẽ TA). Khối BANGTAY, GHEPAM có hay chưa đều được, gắn trước hay sau đều được."""
import re, sys, os
D = os.path.dirname(os.path.abspath(__file__)); rd = lambda f: open(os.path.join(D, f), encoding='utf-8').read().rstrip('\n') + '\n'
f = sys.argv[1]; out = sys.argv[2] if len(sys.argv) > 2 else f; s = open(f, encoding='utf-8').read()
s = re.sub(r'/\*TUDOC-CSS\*/.*?/\*TUDOC-CSS-HET\*/\n', '', s, flags=re.S); s = re.sub(r'/\*TUDOC-JS\*/.*?/\*TUDOC-JS-HET\*/\n', '', s, flags=re.S)
assert 'const TA = ' in s, 'Trang chưa có phần Truyện tranh. Hãy chạy nguon_truyen/patch.py trước.'
js = '/*TUDOC-JS*/\n/* ===================== Bé tự đọc (Tiếng Việt) ===================== */\n' + ''.join(rd(x) for x in ['art_tv.js', 'truyen_tv.js', 'tach.js', 'tdv_core.js']) + '/*TUDOC-JS-HET*/\n'
css = '/*TUDOC-CSS*/\n' + rd('tdv.css') + '/*TUDOC-CSS-HET*/\n'
m = '/* ===================== Góc bố mẹ ====================='; assert s.count(m) == 1; i = s.index(m); s = s[:i] + js + s[i:]
j = s.index('</style>', s.index('/* ===== Tập viết và Tập nói ===== */')); s = s[:j] + css + s[j:]
open(out, 'w', encoding='utf-8').write(s); print('đã gắn', len(s))
