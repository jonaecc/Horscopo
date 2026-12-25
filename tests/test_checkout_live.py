from pathlib import Path
import json,time,base64,subprocess,urllib.request,uuid
import websocket
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from threading import Thread
from urllib.parse import urlparse
import functools
orders=[]
class Fixture(SimpleHTTPRequestHandler):
 def __init__(self,*a,**k):super().__init__(*a,directory=str(repo/"public"),**k)
 def log_message(self,*a):pass
 def json(self,d,status=200):
  b=json.dumps(d).encode();self.send_response(status);self.send_header("Content-Type","application/json");self.end_headers();self.wfile.write(b)
 def do_GET(self):
  if urlparse(self.path).path=="/api/checkout":
   code=self.headers.get("X-Cielo-Test");unlocked=code=="fixture-code"
   self.json({"live":True,"private":not unlocked,"contact":"test@example.invalid","products":[{"id":"personal","name":"Atlas Astral Personal","usd":"2.99","ars":"5000.00","methods":{"paypal":{"value":"2.99","currency":"USD"} if unlocked else None,"mp":{"value":"5000.00","currency":"ARS","requiresEmail":True} if unlocked else None}},{"id":"dos","name":"Atlas de Dos Cielos","usd":"4.99","ars":"8300.00","methods":{"paypal":{"value":"4.99","currency":"USD"} if unlocked else None,"mp":{"value":"8300.00","currency":"ARS","requiresEmail":True} if unlocked else None}}]})
  else:super().do_GET()
 def do_POST(self):
  b=json.loads(self.rfile.read(int(self.headers["Content-Length"])))
  orders.append((b,self.headers.get("X-Cielo-Test")))
  self.json({"error":"Simulación: no se creó una orden real."},400)

repo=Path(__file__).resolve().parent.parent
root=repo/".qa"
root.mkdir(exist_ok=True)
server=ThreadingHTTPServer(("127.0.0.1",0),Fixture);Thread(target=server.serve_forever,daemon=True).start();url="http://127.0.0.1:"+str(server.server_port)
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
 call("Page.navigate",{"url":url+"/checkout.html"})
 wait_for(lambda:ev("!document.getElementById('private').hidden"))
 check(ev("document.getElementById('methods').children.length===0"),"prueba privada bloqueada para visitas")
 ev("document.getElementById('testcode').value='fixture-code'");click("#unlock")
 wait_for(lambda:ev("document.getElementById('private').hidden"))
 click("#cards article:nth-child(2) button")
 check(ev("document.querySelectorAll('#births fieldset').length===2"),"formulario de las dos cartas")
 check(ev("document.querySelectorAll('#methods button').length===2"),"dos medios mostrando precios live")
 check(ev("document.documentElement.scrollWidth<=innerWidth"),"formulario mobile sin desborde")
 click("#methods button")
 check(not orders,"impide pago sin datos requeridos")
 ev("""(()=>{document.querySelectorAll('#births fieldset').forEach((f,i)=>{f.querySelector('[name=date]').value='1990-01-01';f.querySelector('[name=time]').value='12:00';const s=f.querySelector('[name=citypick]');s.value=String(i);s.dispatchEvent(new Event('change'));});document.getElementById('consent').checked=true;return true})()""")
 shot("checkout-live-mobile")
 click("#methods button")
 wait_for(lambda:orders)
 b,k=orders[0]
 check(k=="fixture-code" and b["sku"]=="dos" and b["method"]=="paypal" and b["value"]=="4.99" and b["consent"] is True and len(b["births"])==2,"solicitud live contiene precio, consentimiento, dos cartas y autorización")
 wait_for(lambda:ev("!document.querySelectorAll('#methods button')[1].disabled"))
 before=len(orders);click("#methods button:nth-child(2)")
 check(len(orders)==before,"Mercado Pago Orders exige correo válido")
 ev("document.getElementById('payer-email').value='buyer@example.invalid'");click("#methods button:nth-child(2)")
 wait_for(lambda:len(orders)>before)
 b,k=orders[-1]
 check(b["method"]=="mp" and b["value"]=="8300.00" and b["email"]=="buyer@example.invalid","envía correo solo a la pasarela Orders")
 check(not errors,"sin errores JavaScript live")
finally:
 proc.terminate()
 proc.wait(timeout=10)
 server.shutdown()
