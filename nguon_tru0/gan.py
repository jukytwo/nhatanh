# -*- coding: utf-8 -*-
"""Gắn phần TRU0 vào app Bingo: python gan.py <index.html> [tệp ra]. Gắn sau nguon_hn, chạy lại nhiều lần vẫn cùng kết quả."""
import re, sys, os
D = os.path.dirname(os.path.abspath(__file__)); f = sys.argv[1]; out = sys.argv[2] if len(sys.argv) > 2 else f
s = open(f, encoding='utf-8', newline='').read(); s = re.sub(r'/\*TRU0-JS\*/.*?/\*TRU0-JS-HET\*/\n', '', s, flags=re.S)
m = '/* ===================== Khởi động ====================='; assert s.count(m) == 1, 'không thấy mốc Khởi động'; i = s.index(m)
s = s[:i] + '/*TRU0-JS*/\n' + open(os.path.join(D, 'tru0.js'), encoding='utf-8').read().rstrip('\n') + '\n/*TRU0-JS-HET*/\n' + s[i:]
open(out, 'w', encoding='utf-8', newline='').write(s); print('đã gắn TRU0', len(s))
