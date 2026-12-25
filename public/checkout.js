const fallback=[{id:"personal",name:"Atlas Astral Personal",usd:"2.99",ars:"5000.00",methods:{}},{id:"dos",name:"Atlas de Dos Cielos",usd:"4.99",ars:"8300.00",methods:{}}];
const desc={personal:"Carta natal ilustrada, posiciones de diez astros, lectura personal, aspectos y casas por signo entero (si conocés tu hora). PDF de tres páginas.",dos:"Dos cartas natalicias ilustradas, lecturas individuales y comparación de sus aspectos personales. PDF de cinco páginas."};
const cities=[["Buenos Aires, Argentina",-34.6037,-58.3816],["Córdoba, Argentina",-31.4201,-64.1888],["Rosario, Argentina",-32.9442,-60.6505],["Mendoza, Argentina",-32.8895,-68.8458],["Montevideo, Uruguay",-34.9011,-56.1645],["Santiago, Chile",-33.4489,-70.6693],["Ciudad de México, México",19.4326,-99.1332],["Guadalajara, México",20.6597,-103.3496],["Bogotá, Colombia",4.711,-74.0721],["Medellín, Colombia",6.2442,-75.5812],["Lima, Perú",-12.0464,-77.0428],["Quito, Ecuador",-.1807,-78.4678],["Caracas, Venezuela",10.4806,-66.9036],["La Paz, Bolivia",-16.4897,-68.1193],["Asunción, Paraguay",-25.2637,-57.5759],["San José, Costa Rica",9.9281,-84.0907],["Ciudad de Panamá",8.9824,-79.5199],["Guatemala, Guatemala",14.6349,-90.5069],["Santo Domingo, Rep. Dominicana",18.4861,-69.9312],["Madrid, España",40.4168,-3.7038],["Barcelona, España",41.3874,2.1686],["Miami, EE.UU.",25.7617,-80.1918],["Nueva York, EE.UU.",40.7128,-74.006]];
const el=id=>document.getElementById(id);
let list=fallback,selected=null,attempt=null,busy=false,live=false,sandbox=false,privateMode=false,key="";
const tryStore=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const stored=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
const fmtArs=v=>Number(v).toLocaleString("es-AR",{maximumFractionDigits:2});
function render(){
 el("cards").replaceChildren();
 for(const p of list){
  const card=document.createElement("article");
  const icon=document.createElement("span");icon.className="orbit";icon.textContent=p.id==="personal"?"✦":"✦ ✧ ✦";
  const title=document.createElement("h3");title.textContent=p.name;
  const body=document.createElement("p");body.textContent=desc[p.id];
  const price=document.createElement("p");price.className="price";
  const prices=[];if(p.methods?.paypal)prices.push("US$ "+p.methods.paypal.value);if(p.methods?.mp)prices.push("$ "+fmtArs(p.methods.mp.value)+" ARS");
  price.textContent=prices.length?prices.join(" / "):"US$ "+p.usd+" / $ "+fmtArs(p.ars)+" ARS";
  const b=document.createElement("button");b.textContent="Ver opciones de pago";b.onclick=()=>choose(p);
  card.append(icon,title,body,price,b);el("cards").append(card);
 }
}
function field(p,i){
 const fs=document.createElement("fieldset");
 fs.innerHTML='<legend>Persona '+(i+1)+'</legend><div class="formgrid"><label>Nombre o apodo (opcional)<input name="name" maxlength="45" placeholder="Tu nombre"></label><label>Fecha de nacimiento<input name="date" type="date" min="1900-01-01" required></label><label>Hora local<input name="time" type="time" required></label><label class="check"><input name="unknown" type="checkbox"> No conozco la hora</label><label>Localidad de nacimiento<select name="citypick" required></select></label><label data-city hidden>Ciudad o localidad<input name="city" maxlength="80"></label><label data-coord hidden>Latitud<input name="lat" type="number" min="-89" max="89" step="any" required></label><label data-coord hidden>Longitud<input name="lon" type="number" min="-180" max="180" step="any" required></label></div>';
 const get=k=>fs.querySelector('[name='+k+']');
 get("date").max=new Date().toISOString().slice(0,10);
 const select=get("citypick");select.append(new Option("Seleccioná una ciudad",""));cities.forEach((c,n)=>select.append(new Option(c[0],String(n))));select.append(new Option("Otra localidad (coordenadas manuales)","other"));
 const chooseCity=()=>{const val=select.value,custom=val==="other";fs.querySelector("[data-city]").hidden=!custom;fs.querySelectorAll("[data-coord]").forEach(e=>e.hidden=!custom);get("city").required=custom;get("lat").readOnly=!custom;get("lon").readOnly=!custom;if(custom){get("lat").value="";get("lon").value="";}else if(val!==""){const c=cities[Number(val)];get("city").value=c[0];get("lat").value=c[1];get("lon").value=c[2];}else {get("lat").value="";get("lon").value="";}};
 select.onchange=chooseCity;get("unknown").onchange=()=>{get("time").disabled=get("unknown").checked;get("time").required=!get("unknown").checked;};
 p.append(fs);
}
function choose(p){
 if(busy)return;selected=p;attempt=null;el("pay").hidden=false;el("selected").textContent=p.name;
 el("methods").replaceChildren();el("status").textContent="";el("births").replaceChildren();
 const active=Object.values(p.methods||{}).some(Boolean);el("birthform").hidden=!(live&&active);el("payer-field").hidden=!p.methods?.mp?.requiresEmail;el("consent").checked=false;
 if(live&&active)for(let i=0;i<(p.id==="dos"?2:1);i++)field(el("births"),i);
 let n=0;for(const [type,m] of Object.entries(p.methods||{})){if(!m)continue;n++;const b=document.createElement("button");b.textContent=(type==="mp"?"Mercado Pago":"PayPal")+" · "+m.currency+" "+m.value;b.onclick=()=>begin(type,m);el("methods").append(b);}
 if(!n)el("status").textContent="La pasarela todavía no está configurada. No hay cobros habilitados.";
 el("pay").scrollIntoView({block:"nearest"});
}
function birthData(){return Array.from(el("births").querySelectorAll("fieldset")).map(f=>{const get=k=>f.querySelector('[name='+k+']');return {name:get("name").value,city:get("city").value,date:get("date").value,time:get("unknown").checked?null:get("time").value,lat:Number(get("lat").value),lon:Number(get("lon").value)}})}
async function begin(method,m){
 if(busy||!selected)return;
 if(live&&!el("birthform").reportValidity())return;
 if(method==="mp"&&m.requiresEmail){el("payer-email").required=true;if(!el("payer-email").reportValidity())return;}
 busy=true;for(const b of el("methods").children)b.disabled=true;
 el("status").textContent=live?"Preparando tu informe y orden de pago.":"Preparando orden de prueba.";
 attempt=attempt||crypto.randomUUID();
 try{
  const payload={id:attempt,sku:selected.id,method,...m,...(method==="mp"&&m.requiresEmail?{email:el("payer-email").value}:{}),...(live?{births:birthData(),consent:el("consent").checked}:{})};
  const r=await fetch("/api/checkout",{method:"POST",headers:{"Content-Type":"application/json",...(key?{"X-Cielo-Test":key}:{})},body:JSON.stringify(payload)});
  const j=await r.json();if(!r.ok){el("status").textContent=j.error||"No se pudo crear orden";if(r.status===400){busy=false;attempt=null;for(const b of el("methods").children)b.disabled=false;}return;}
  const u=new URL(j.url,location.origin);
  if(!(method==="paypal"?u.origin===location.origin&&u.pathname==="/api/paypal":["https://www.mercadopago.com.ar","https://www.mercadopago.com"].includes(u.origin)))throw Error("Destino no válido");
  tryStore("cp_last_order",{id:attempt,method,url:method==="paypal"?u.pathname+u.search:null,at:Date.now()});
  location.assign(u.href);
 }catch(e){el("status").textContent="No se pudo confirmar la salida al pago. Revisá el estado antes de volver a intentar.";}
}
el("other").onclick=()=>{if(!busy){el("pay").hidden=true;el("cards").scrollIntoView({block:"nearest"});}};
function link(parent,url,text){const a=document.createElement("a");a.href=url;a.textContent=text;a.className="back";parent.append(a);return a}
async function mpState(ref,container){
 container.replaceChildren();const status=document.createElement("p");status.textContent="Consultando al proveedor…";container.append(status);
 const refresh=document.createElement("button");refresh.textContent="Verificar estado";refresh.onclick=()=>mpState(ref,container);container.append(refresh);
 try{const r=await fetch("/api/checkout?mp="+encodeURIComponent(ref),{cache:"no-store"});const j=await r.json();
  if(j.estado==="live_confirmed"){status.textContent="Pago real verificado. Tu informe ya está disponible.";if(typeof j.download==="string"&&j.download.startsWith("/api/checkout?mp=")){container.append(document.createTextNode(" "));link(container,j.download,"Descargar informe PDF");}}
  else if(j.estado==="sandbox_confirmed")status.textContent="Pago de prueba verificado. No se efectuó un cobro real ni se habilitó una descarga.";
  else status.textContent=j.estado?"Estado: "+j.estado+". No vuelvas a pagar mientras se verifica.":"No se pudo verificar la sesión.";
 }catch{status.textContent="No pudimos verificar. Reintentá.";}
}
async function load(){
 try{const r=await fetch("/api/checkout",{cache:"no-store",headers:key?{"X-Cielo-Test":key}:{}});if(!r.ok)return;const data=await r.json();list=data.products;live=!!data.live;sandbox=!!data.sandbox;privateMode=!!data.private;el("private").hidden=!privateMode;
  el("notice").textContent=privateMode?"Prueba interna: acceso restringido. No está abierta a clientes.":live?"Compra digital real. El precio se confirma antes de pagar. Tu PDF se habilita cuando el proveedor confirma el pago.":sandbox?"Modo de pruebas. No se cobra dinero real ni se entregan informes comerciales.":"Los informes todavía no están a la venta.";
  if(typeof data.contact==="string"&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.contact)){el("support").replaceChildren(document.createTextNode("Soporte y solicitudes de privacidad: "));link(el("support"),"mailto:"+data.contact,data.contact);}
  if(data.seller){
   const info=document.createElement("p");info.textContent="Vendedor: "+data.seller.name+" · CUIT "+data.seller.cuit+" · Domicilio: "+data.seller.address;el("support").append(info);
   link(el("support"),"/api/arrepentimiento","Botón de arrepentimiento");
  }
  render();
 }catch{}
}
el("unlock").onclick=async()=>{key=el("testcode").value;await load();el("unlock-status").textContent=privateMode?"Código incorrecto o no habilitado.":"Prueba de cobro real habilitada.";};
async function init(){
 render();if(location.protocol==="file:")return;await load();
 const ref=new URLSearchParams(location.search).get("mp"),last=stored("cp_last_order");
 if(ref){el("recover").hidden=false;await mpState(ref,el("recovery"));}
 else if(last&&Date.now()-last.at<30*86400000){
  el("recover").hidden=false;
  if(last.method==="mp"&&/^[-0-9a-f]{36}$/i.test(last.id))await mpState(last.id,el("recovery"));
  else if(last.method==="paypal"&&typeof last.url==="string"&&last.url.startsWith("/api/paypal?q="))link(el("recovery"),last.url,"Revisar pago y recuperar informe");
 }
}
init();
