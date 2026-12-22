const fallback=[{id:"personal",name:"Atlas Astral Personal",usd:"2.99",methods:{}},{id:"dos",name:"Atlas de Dos Cielos",usd:"4.99",methods:{}}];
const desc={personal:"Tu carta natal completa e interpretación ilustrada, en un informe descargable.",dos:"Dos cartas natales y una lectura simbólica conjunta de sus vínculos."};
const el=id=>document.getElementById(id);
let list=fallback,selected=null,attempt=null,busy=false;
function render(){
 el("cards").replaceChildren();
 for(const p of list){
  const card=document.createElement("article");
  const icon=document.createElement("span");icon.className="orbit";icon.textContent=p.id==="personal"?"☉":"☾ ✧ ☽";
  const title=document.createElement("h3");title.textContent=p.name;
  const body=document.createElement("p");body.textContent=desc[p.id];
  const price=document.createElement("p");price.className="price";price.textContent="US$ "+p.usd;
  const b=document.createElement("button");b.textContent="Ver opciones de pago";b.onclick=()=>choose(p);
  card.append(icon,title,body,price,b);el("cards").append(card);
 }
}
function choose(p){
 if(busy)return;selected=p;
 el("pay").hidden=false;el("selected").textContent=p.name;
 el("methods").replaceChildren();el("status").textContent="";
 let n=0;
 for(const [type,m] of Object.entries(p.methods||{})){
  if(!m)continue;n++;
  const b=document.createElement("button");b.textContent=(type==="mp"?"Mercado Pago":"PayPal")+" · "+m.currency+" "+m.value;
  b.onclick=()=>begin(type,m);el("methods").append(b);
 }
 if(!n)el("status").textContent="La pasarela de prueba todavía no está configurada. No hay cobros habilitados.";
 el("pay").scrollIntoView({block:"nearest"});
}
async function begin(method,m){
 if(busy)return;busy=true;for(const b of el("methods").children)b.disabled=true;
 el("status").textContent="Preparando orden de prueba…";
 attempt=attempt||crypto.randomUUID();
 try{
  const r=await fetch("/api/checkout",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:attempt,sku:selected.id,method,...m})});
  const j=await r.json();if(!r.ok)throw Error(j.error||"No se pudo crear orden");
  const u=new URL(j.url,location.origin);
  if(!([location.origin,"https://www.mercadopago.com.ar","https://www.mercadopago.com"].includes(u.origin)))throw Error("Destino no válido");
  location.assign(u.href);
 }catch(e){el("status").textContent="No se pudo confirmar la salida al pago. Revisá el estado antes de volver a intentar."; }
}
el("other").onclick=()=>{if(!busy){el("pay").hidden=true;el("cards").scrollIntoView({block:"nearest"});}};
async function init(){
 render();
 if(location.protocol==="file:")return;
 try{const r=await fetch("/api/checkout",{cache:"no-store"});if(r.ok){const data=await r.json();list=data.products;render();}}catch{}
 const ref=new URLSearchParams(location.search).get("mp");
 if(ref){
  el("pay").hidden=false;el("selected").textContent="Estado de la operación Mercado Pago";
  const refresh=document.createElement("button");refresh.textContent="Verificar estado";el("methods").append(refresh);
  refresh.onclick=async()=>{el("status").textContent="Consultando al proveedor…";try{const r=await fetch("/api/checkout?mp="+encodeURIComponent(ref));const j=await r.json();el("status").textContent=j.estado==="sandbox_confirmed"?"Pago de prueba verificado. No se efectuó un cobro real ni se habilitó una descarga.":j.estado?"Estado: "+j.estado+". No vuelvas a pagar mientras se verifica.":"No se pudo verificar la sesión."; }catch{el("status").textContent="No pudimos verificar. Reintentá."}};
  refresh.click();
 }
}
init();