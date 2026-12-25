from pathlib import Path
import re,base64
root=Path(__file__).parent
p=root/"original.html"
s=p.read_text(encoding="utf-8")
css=(root/"observatorio.css").read_text(encoding="utf-8")+"\n"+(root/"experiencias.css").read_text(encoding="utf-8")+"\n"+(root/"inmersivo.css").read_text(encoding="utf-8")+"\n"+(root/"astral.css").read_text(encoding="utf-8")+"\n"+(root/"travesia.css").read_text(encoding="utf-8")+"\n"+(root/"umbral.css").read_text(encoding="utf-8")+"\n"+(root/"mejoras.css").read_text(encoding="utf-8")
js=(root/"observatorio.js").read_text(encoding="utf-8")+"\n"+(root/"experiencias.js").read_text(encoding="utf-8")+"\n"+(root/"inmersivo.js").read_text(encoding="utf-8")+"\n"+(root/"astral.js").read_text(encoding="utf-8")+"\n"+(root/"travesia.js").read_text(encoding="utf-8")+"\n"+(root/"umbral.js").read_text(encoding="utf-8")+"\n"+(root/"tarot-textos.js").read_text(encoding="utf-8")+"\n"+(root/"mejoras.js").read_text(encoding="utf-8")
css=css.replace("__ASTRAL_NEBULA__","data:image/webp;base64,"+base64.b64encode((root/"nebulosa.webp").read_bytes()).decode("ascii")).replace("__ASTRAL_FRONT__","data:image/webp;base64,"+base64.b64encode((root/"nubes-frente.webp").read_bytes()).decode("ascii"))
css=css.replace("__FLIGHT_CLOUD_0__","data:image/webp;base64,"+base64.b64encode((root/"nube-vuelo-0.webp").read_bytes()).decode("ascii")).replace("__FLIGHT_CLOUD_1__","data:image/webp;base64,"+base64.b64encode((root/"nube-vuelo-1.webp").read_bytes()).decode("ascii"))
def once(old,new):
 global s
 assert s.count(old)==1,(old[:100],s.count(old))
 s=s.replace(old,new,1)
once('<!doctype html><html><head>', '<!doctype html><html lang="es"><head>')
once('</head><body>','<title>Velo Violeta | Astrología, tarot y mapas del cielo</title><meta name="description" content="Descubrí tu cielo de nacimiento, explorá el tarot y las conexiones entre dos cartas. Lecturas simbólicas e informes personalizados."><meta property="og:type" content="website"><meta property="og:title" content="Velo Violeta | Astrología y tarot"><meta property="og:description" content="Un viaje simbólico entre las estrellas: tarot, cartas natales y lecturas personalizadas."><meta name="twitter:card" content="summary"><meta name="theme-color" content="#18102d"><link rel="icon" type="image/svg+xml" href="brand.svg"></head><body>')
once('<title>Velo Violeta</title>','')
s=re.sub(r'<meta name="claude:[^"]+"[^>]*>','',s)
# Preserve embedded fonts, engine, corpus, and report sample.
idx=s.rfind("</style>")
assert idx>=0
s=s[:idx+8]+"\n<style>"+css+"</style>\n"+s[idx+8:]
once('var S = { lang: "es", theme: "auto",','var S = { lang: "es", theme: "dark",')
once('if (th === "light" || th === "dark") S.theme = th;', 'if (th === "light" || th === "dark" || th === "auto") S.theme = th;')
once('if (S.date) { var ks = Object.keys(S.answers).length;', 'try { S.depth = store("cp_depth")==="40"?40:20; S.answers=cleanAnswers(S.depth); var extras=JSON.parse(store("cp_extra")||"null"); if(extras&&typeof extras==="object") S.extra={name:String(extras.name||"").slice(0,40),question:String(extras.question||"").slice(0,280),focus:Object.keys(A().names.focos).includes(extras.focus)?extras.focus:""}; } catch(e) {}\n  if (S.date) { var ks = Object.keys(S.answers).length;')
once('var eco = Cielo.echo(S.answers, q, a.test, 1);','var eco = Cielo.echo(S.answers, q, a.test, 1);')
once('var sun = nat.sun.sign, moon = nat.moonAlt ? nat.moonAlt.from : nat.moon.sign;', 'var sun = nat.sun.sign, moon = nat.moon.sign;')
# Chart is local artwork; no network, fake location, or payment controls are needed.
js=js.replace('store("cp_extra",JSON.stringify(S.extra));}},true);','store("cp_extra",JSON.stringify({name:"",question:"",focus:""}));}},true);')
js=js.replace('b.title=b.getAttribute("aria-label")||"";','b.title=b.getAttribute("aria-label")||"";')
# Pause preference should not override OS accessibility preferences.
js=js.replace('b.setAttribute("aria-pressed",String(reduceMotion()));','b.setAttribute("aria-pressed",String(reduceMotion()));b.disabled=motionMedia.matches;')
once('(function init() {',js+'\n(function init() {')
# Informes premium: el enlace consulta la disponibilidad del catálogo antes de mostrarse.
once("</body>", '<script src="premium-link.js"></script></body>')
out=root.parent/"public"/"index.html"
out.write_bytes(s.replace("\n","\r\n").encode("utf-8"))
qa=root.parent/".qa"
qa.mkdir(exist_ok=True)
for i,code in enumerate(re.findall(r'<script[^>]*>(.*?)</script>',s,re.S)):
 (qa/f"syntax-{i}.js").write_text(code,encoding="utf-8")
print("Built",len(s.encode("utf-8")),"bytes")
