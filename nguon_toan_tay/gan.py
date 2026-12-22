# -*- coding: utf-8 -*-
"""Gắn "Toán bằng tay" vào app Bingo. Chạy: python3 gan.py <index.html hoặc app.html> [tệp ra]
Chỉ chèn hai khối có dấu mốc BANGTAY (CSS và JS), không sửa dòng nào của app. Chạy lại nhiều lần vẫn cùng kết quả. Cần khối TRUYEN đã có sẵn (dùng lại hình vẽ TA)."""
import re, sys, os
D = os.path.dirname(os.path.abspath(__file__)); rd = lambda f: open(os.path.join(D, f), encoding='utf-8').read().rstrip('\n') + '\n'
f = sys.argv[1]; out = sys.argv[2] if len(sys.argv) > 2 else f; s = open(f, encoding='utf-8').read()
s = re.sub(r'/\*BANGTAY-CSS\*/.*?/\*BANGTAY-CSS-HET\*/\n', '', s, flags=re.S); s = re.sub(r'/\*BANGTAY-JS\*/.*?/\*BANGTAY-JS-HET\*/\n', '', s, flags=re.S)
assert 'const TA = ' in s, 'Trang chưa có phần Truyện tranh (hình vẽ TA). Hãy chạy nguon_truyen/patch.py trước.'
js = '/*BANGTAY-JS*/\n' + ''.join(rd(x) for x in ['cau.js', 'loi.js', 'viec1.js', 'viec2.js', 'gan_bai.js']) + '/*BANGTAY-JS-HET*/\n'
css = '/*BANGTAY-CSS*/\n' + rd('bt.css') + '/*BANGTAY-CSS-HET*/\n'
m = '/* ===================== Góc bố mẹ ====================='; assert s.count(m) == 1; i = s.index(m); s = s[:i] + js + s[i:]
j = s.index('</style>', s.index('/* ===== Tập viết và Tập nói ===== */')); s = s[:j] + css + s[j:]
open(out, 'w', encoding='utf-8').write(s); print('đã gắn', len(s))
