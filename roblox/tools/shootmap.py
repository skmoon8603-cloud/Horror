import sys, base64, subprocess, time, json
from playwright.sync_api import sync_playwright
shots = json.loads(sys.argv[1])
srv = subprocess.Popen(['python3','-m','http.server','8899'], cwd='/home/claude/roblox44/tools', stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(0.8)
try:
  with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
    pg = b.new_page(viewport={'width':800,'height':600})
    pg.on('console', lambda m: print('console:', m.text) if 'GPU stall' not in m.text else None)
    pg.goto('http://localhost:8899/preview/index.html'); pg.wait_for_function('window.ready')
    for i, s in enumerate(shots):
      url = pg.evaluate(f'renderMap({json.dumps(s["f"])}, {json.dumps(s["cam"])}, {json.dumps(s["look"])}, 800, 600, {json.dumps(s.get("top", False))})')
      open(f'/tmp/map_{i}.jpg','wb').write(base64.b64decode(url.split(',')[1]))
      print('ok', i)
    b.close()
finally:
  srv.kill()
