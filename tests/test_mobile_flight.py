from pathlib import Path
import json,time,base64,subprocess,urllib.request,uuid
import websocket
repo=Path(__file__).resolve().parent.parent
root=repo/".qa"
root.mkdir(exist_ok=True)
profile=root/("chrome-prueba-"+uuid.uuid4().hex)
chrome=Path(r"C:\Program Files\Google\Chrome\Application\chrome.exe")
proc=subprocess.Popen([str(chrome),"--headless=new","--disable-gpu","--no-first-run","--no-default-browser-check","--disable-background-networking","--remote-debugging-port=0","--remote-allow-origins=*","--user-data-dir="+str(profile),"about:blank"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL,creationflags=subprocess.CREATE_NO_WINDOW)
def wait_for(fn,t=15):
 start=time.time()
 while time.time()-start<t:
  try:
   obj=fn()
   if obj:return obj
  except Exception: pass
  time.sleep(.1)
 raise RuntimeError("Timeout")
try:
 port=wait_for(lambda:(profile/"DevToolsActivePort").read_text().splitlines()[0])
 targets=json.load(urllib.request.urlopen("http://127.0.0.1:"+port+"/json/list"))
 ws=websocket.create_connection(next(x["webSocketDebuggerUrl"] for x in targets if x["type"]=="page"),timeout=30,suppress_origin=True)
 seq=0;errors=[]
 def call(method,params=None):
  global seq
  seq+=1;ident=seq
  ws.send(json.dumps({"id":ident,"method":method,"params":params or {}}))
  while True:
   a=json.loads(ws.recv())
   if a.get("method")=="Runtime.exceptionThrown": errors.append(a["params"]["exceptionDetails"])
   if a.get("id")==ident:
    if "error" in a:raise RuntimeError(a["error"])
    return a.get("result",{})
 def ev(expr):
  r=call("Runtime.evaluate",{"expression":expr,"returnByValue":True,"awaitPromise":True})
  if "exceptionDetails" in r:raise RuntimeError(r["exceptionDetails"])
  return r.get("result",{}).get("value")
 def click(sel):
  return ev(f"(()=>{{let x=document.querySelector({json.dumps(sel)});if(!x)throw Error('Missing '+{json.dumps(sel)});x.click();return true}})()")
 def shot(name):
  data=call("Page.captureScreenshot",{"format":"png","captureBeyondViewport":False})["data"]
  (root/(name+".png")).write_bytes(base64.b64decode(data))
 def viewport(w,h,mobile=False):
  call("Emulation.setDeviceMetricsOverride",{"width":w,"height":h,"deviceScaleFactor":1,"mobile":mobile})
 def check(cond,desc):
  if not cond: raise AssertionError(desc)
  print("OK",desc,flush=True)
 call("Runtime.enable");call("Page.enable")
 viewport(390,844,True)
 call("Emulation.setTouchEmulationEnabled",{"enabled":True,"maxTouchPoints":1})
 call("Page.navigate",{"url":(repo/"public"/"index.html").as_uri()})
 wait_for(lambda:ev("!!document.querySelector('.astral-hero')"))
 time.sleep(.6)
 call("Input.dispatchTouchEvent",{"type":"touchStart","touchPoints":[{"x":355,"y":739}]})
 for y in [685,590,470,330,195,80]:
  call("Input.dispatchTouchEvent",{"type":"touchMove","touchPoints":[{"x":355,"y":y}]})
  time.sleep(.025)
 call("Input.dispatchTouchEvent",{"type":"touchEnd","touchPoints":[]})
 wait_for(lambda:ev("scrollY>170&&cloudPower>.1"))
 check(ev("cloudDirection===1&&document.getElementById('flight-clouds').dataset.direction==='down'"),"deslizamiento táctil rápido activa nubes")
 shot("nubes-mobile-v5")
 check(ev("document.documentElement.scrollWidth<=innerWidth+1"),"nubes móviles sin desborde horizontal")
 check(ev("getComputedStyle(document.getElementById('flight-clouds')).pointerEvents==='none'"),"nubes no bloquean controles táctiles")
 call("Emulation.setEmulatedMedia",{"features":[{"name":"prefers-reduced-motion","value":"reduce"}]})
 wait_for(lambda:ev("!flightRAF&&cloudPower===0"))
 check(ev("getComputedStyle(document.getElementById('flight-clouds')).visibility==='hidden'"),"preferencia móvil detiene las nubes")
 check(not errors,"sin excepciones JavaScript en vuelo móvil")
 ws.close()
finally:
 proc.terminate()
 try:proc.wait(timeout=8)
 except subprocess.TimeoutExpired:proc.kill()
