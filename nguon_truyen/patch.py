# -*- coding: utf-8 -*-
"""Gắn mục Truyện tranh vào app Bingo. Chạy: python3 patch.py <index.html hoặc app.html>. Chạy lại nhiều lần vẫn được (thay khối cũ)."""
import re,sys,os
D=os.path.dirname(os.path.abspath(__file__)); rd=lambda f:open(os.path.join(D,f),encoding='utf-8').read()
f=sys.argv[1]; s=open(f,encoding='utf-8').read()
s=re.sub(r'/\*TRUYEN-CSS\*/.*?/\*TRUYEN-CSS-HET\*/\n','',s,flags=re.S); s=re.sub(r'/\*TRUYEN-JS\*/.*?/\*TRUYEN-JS-HET\*/\n','',s,flags=re.S)
js='/*TRUYEN-JS*/\n/* ===================== Truyện tranh tiếng Anh ===================== */\n'+'\n'.join(rd(x) for x in ['art.js','stories.js','art2.js','engine.js'])+'/*TRUYEN-JS-HET*/\n'
css='/*TRUYEN-CSS*/\n'+rd('t.css')+'/*TRUYEN-CSS-HET*/\n'
def one(a,b):
    global s
    if b in s: return
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
i=s.index('/* ===================== Góc bố mẹ ====================='); s=s[:i]+js+s[i:]
j=s.index('</style>',s.index('/* ===== Tập viết và Tập nói ===== */')); s=s[:j]+css+s[j:]
one("      case 'viet': return r[1] != null","      case 'truyen': return r[1] != null ? runTruyen(+r[1]) : renderTruyen();\n      case 'viet': return r[1] != null")
one("  if (parts[0] === 'viet' || parts[0] === 'noi')","  if (parts[0] === 'truyen' && parts[1] != null) return go('truyen');\n  if (parts[0] === 'viet' || parts[0] === 'noi')")
one("    </section></div><div class=\"hr\">\n    <h2 class=\"hsec\">Chọn môn","    </section>${trCard()}</div><div class=\"hr\">\n    <h2 class=\"hsec\">Chọn môn")
one("${actBtn('eng', u.id, 'match', '🧩', 'Match the picture', 'Nối hình với chữ')}</div></section>`;\n  h += `<section class=\"sec\"><h2><span class=\"emo\">🎯</span>Bé sẽ</h2><ul class=\"goals\">${(u.goals","${actBtn('eng', u.id, 'match', '🧩', 'Match the picture', 'Nối hình với chữ')}${actBtn('eng', u.id, 'truyen', '📚', 'Story time', TR_ST[u._i].en, true).replace(/data-to=\"[^\"]*\"/, `data-to=\"truyen/${u._i}\"`)}</div></section>`;\n  h += `<section class=\"sec\"><h2><span class=\"emo\">🎯</span>Bé sẽ</h2><ul class=\"goals\">${(u.goals")
one("if (ch && !CUR) render();","if (ch && !CUR && !TR) render();")
open(f,'w',encoding='utf-8').write(s); print('xong',len(s))
