# -*- coding: utf-8 -*-
"""Gắn "Đường đi hôm nay" (HN) và "Cầu nối làm bằng tay" (CN) vào app Bingo. Chạy: python gan.py <index.html> [tệp ra]
Chèn hai khối có dấu mốc HN (CSS và JS), không sửa dòng nào của app. Chạy lại nhiều lần vẫn cùng kết quả. Gắn SAU nguon_va, nguon_kn, nguon_ot."""
import re, sys, os
D = os.path.dirname(os.path.abspath(__file__)); rd = lambda f: open(os.path.join(D, f), encoding='utf-8').read().rstrip('\n') + '\n'
f = sys.argv[1]; out = sys.argv[2] if len(sys.argv) > 2 else f; s = open(f, encoding='utf-8', newline='').read()
s = re.sub(r'/\*HN-CSS\*/.*?/\*HN-CSS-HET\*/\n', '', s, flags=re.S); s = re.sub(r'/\*HN-JS\*/.*?/\*HN-JS-HET\*/\n', '', s, flags=re.S)
assert '/*VA-JS*/' in s, 'Trang chưa có nguon_va'
js = '/*HN-JS*/\n' + rd('cn.js') + rd('hn.js') + '/*HN-JS-HET*/\n'; css = '/*HN-CSS*/\n' + rd('hn.css') + '/*HN-CSS-HET*/\n'
m = '/* ===================== Khởi động ====================='; assert s.count(m) == 1, 'không thấy mốc Khởi động'; i = s.index(m); s = s[:i] + js + s[i:]
j = s.index('</style>', s.index('/* ===== Tập viết và Tập nói ===== */')); s = s[:j] + css + s[j:]
open(out, 'w', encoding='utf-8', newline='').write(s); print('đã gắn HN', len(s))
