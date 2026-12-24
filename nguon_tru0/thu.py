import sys,os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); g=b.new_page(viewport={'width':390,'height':844}); er=[]
    g.on('pageerror',lambda e:er.append(str(e))); g.goto('file://'+os.path.abspath(sys.argv[1])); g.wait_for_timeout(1500)
    print(g.evaluate('''()=>{let n=0,z=0,xau=0,sai=0,mau=null;for(let k=0;k<20000;k++){const q=G[k%2?'tru':'congtru']({max:[5,10,20,100][k%4]},{i:k%10,L:'vi',lesson:{}});n++;const m=/^t(\\d+)-(\\d+)$/.exec(q.key);if(!m)continue;if(+m[1]-+m[2]!==q.a)sai++;const h=JSON.stringify(q.hint);if(m[2]==='0'){z++;mau=mau||h;if(!/giữ nguyên/.test(h)||!/nothing/.test(h))xau++}else if(/giữ nguyên/.test(h))xau++}return {n,z,xau,sai,mau}}'''),'lỗi JS',er); b.close()
