import sys,base64,json,time
from playwright.sync_api import sync_playwright
import http.server,threading,functools
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory='/home/claude/tiroirs/moteur'));threading.Thread(target=srv.serve_forever,daemon=True).start()
W,H=map(int,sys.argv[1].split('x'));pre=sys.argv[2];vues=json.load(open(sys.argv[3]))
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_page(viewport={'width':W,'height':H});g.on('console',lambda m:print('LOG',m.text[:1500]) if m.type in('error','warning') and 'GPU stall' not in m.text and 'KHR' not in m.text else None);g.on('pageerror',lambda e:print('ERR',str(e)[:900]))
    t=time.time();g.goto(f'http://127.0.0.1:{srv.server_port}/banc.html');g.wait_for_function('window.pretmod',timeout=60000);print('pret',round(time.time()-t,1),flush=True)
    for i,o in enumerate(vues):
        d=g.evaluate('o=>img(o)',o);open(f'{pre}_{i}.jpg','wb').write(base64.b64decode(d.split(',')[1]));print(i,round(time.time()-t,1),end=' ',flush=True)
    b.close()
