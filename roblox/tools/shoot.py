import sys, base64, asyncio, subprocess, time
from playwright.sync_api import sync_playwright
names = sys.argv[1].split(',')
views = (sys.argv[2] if len(sys.argv) > 2 else 'front').split(',')
srv = subprocess.Popen(['python3','-m','http.server','8899'], cwd='/home/claude/roblox44/tools', stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(0.8)
try:
  with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
    pg = b.new_page(viewport={'width':600,'height':700})
    pg.on('console', lambda m: print('console:', m.text))
    pg.goto('http://localhost:8899/preview/index.html')
    pg.wait_for_function('window.ready')
    for n in names:
      for v in views:
        url = pg.evaluate(f'render("{n}","{v}")')
        open(f'/tmp/pv_{n}_{v}.jpg','wb').write(base64.b64decode(url.split(',')[1]))
        print('ok', n, v)
    b.close()
finally:
  srv.kill()
