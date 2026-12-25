/* v6 — El umbral. Se atraviesa el portal y el instrumento responde a tu fecha.
   Capa aditiva sobre v5: para volver atrás, quitar umbral.css y umbral.js de build.py. */
(()=>{
const clamp=v=>Math.max(0,Math.min(1,v));
const smooth=(a,b,v)=>{const t=clamp((v-a)/(b-a));return t*t*(3-2*t)};
const ELEMENTS={es:["fuego","tierra","aire","agua"],en:["fire","earth","air","water"]};
let progress=0,over=0,queued=false,aim={x:0,y:0},wheelTurn=0,on=false;

/* ── 1. Atravesar el portal ─────────────────────────────── */
/* Los trazos del SVG se reparten en planos: cuanto más "cerca", antes pasa de largo. */
function tagDepth(svg){
 let depth=0;
 for(const el of svg.children){
  if(el.tagName==="defs")continue;
  const r=el.getAttribute("r");
  if(el.tagName==="circle"&&r==="319")depth=1;
  else if(el.tagName==="circle"&&r==="302")depth=2;
  else if(el.tagName==="circle"&&r==="265")depth=3;
  else if(el.tagName==="circle"&&r==="222")depth=4;
  el.dataset.depth=depth;
 }
}
function parts(){
 const hero=document.querySelector(".astral-hero"),stage=document.getElementById("observatory"),travel=document.querySelector(".umbral-travel");
 return hero&&stage&&travel?{hero,stage,travel}:null;
}
function measure(){
 const x=parts();if(!x)return;
 const {hero}=x,portal=hero.querySelector(".astral-portal"),chrome=document.getElementById("chrome");
 document.documentElement.style.setProperty("--chrome-h",chrome.offsetHeight+"px");
 /* En pantallas bajas el hero no entra entero: primero se recorre, después se atraviesa. */
 over=on?Math.max(0,hero.offsetHeight-innerHeight):0;
 hero.style.top=on?-over+"px":"";
 hero.style.setProperty("--over",over+"px");
 portal.style.translate="none";
 const p=portal.getBoundingClientRect(),h=hero.getBoundingClientRect();
 aim={x:h.left+h.width/2-(p.left+p.width/2),y:h.top+over+innerHeight/2-(p.top+p.height*362/840)};
 paint();
}
function paint(){
 queued=false;
 const x=parts();if(!x)return;
 const {hero,stage,travel}=x;
 progress=on?clamp((scrollY-over)/Math.max(1,travel.offsetHeight)):0;
 const p=progress,go=smooth(0,.62,p);
 hero.style.setProperty("--p",p.toFixed(4));
 hero.style.setProperty("--fly",(p*p).toFixed(4));
 hero.style.setProperty("--copy",(1-smooth(.02,.3,p)).toFixed(3));
 hero.style.setProperty("--shell",(1-smooth(.48,.8,p)).toFixed(3));
 hero.style.setProperty("--flash",(smooth(.28,.52,p)*(1-smooth(.56,.8,p))).toFixed(3));
 hero.classList.toggle("crossing",p>.01);
 hero.classList.toggle("crossed",p>.3);
 hero.querySelector(".astral-portal").style.translate=on?(aim.x*go).toFixed(1)+"px "+(aim.y*go).toFixed(1)+"px":"none";
 stage.style.setProperty("--arrive",on?smooth(.68,.97,p).toFixed(3):"1");
 stage.classList.toggle("arriving",on&&p<.8);
}
function queue(){if(!queued){queued=true;requestAnimationFrame(paint)}}
function setMode(){
 const x=parts();if(!x)return;
 const next=!reduceMotion();
 if(next===on)return;
 const past=x.stage.getBoundingClientRect().top,keep=scrollY>40;
 on=next;document.body.classList.toggle("umbral-on",on);
 if(keep)scrollBy({top:x.stage.getBoundingClientRect().top-past,behavior:"instant"});
 measure();
}
function mountThreshold(){
 const hero=document.querySelector(".astral-hero"),stage=document.getElementById("observatory");
 if(!hero||!stage)return;
 const wrap=document.createElement("div");wrap.className="umbral";
 hero.before(wrap);wrap.append(hero);
 wrap.insertAdjacentHTML("beforeend",'<div class="umbral-travel" aria-hidden="true"></div>');
 hero.insertAdjacentHTML("beforeend",'<div class="umbral-core" aria-hidden="true"></div>');
 tagDepth(hero.querySelector(".portal-svg"));
 on=!reduceMotion();document.body.classList.toggle("umbral-on",on);
 /* Quien navega con teclado nunca debe enfocar un formulario todavía invisible. */
 stage.addEventListener("focusin",ev=>{if(on&&progress<.8&&ev.target.matches(":focus-visible"))stage.scrollIntoView({behavior:"instant"})});
 measure();
}
jumpObservatory=function(){
 const stage=document.getElementById("observatory");if(!stage)return;
 stage.scrollIntoView({behavior:reduceMotion()?"instant":"smooth",block:"start"});
 stage.querySelector("h2")?.focus({preventScroll:true});
};
journeyVisibility=function(){
 const hero=document.querySelector(".astral-hero");
 if(!hero){flightHeroFull=false;return}
 const r=hero.getBoundingClientRect(),travel=document.querySelector(".umbral-travel");
 const inside=on&&travel&&scrollY>over+travel.offsetHeight*.6;
 flightHeroFull=!inside&&r.top<=85&&r.bottom>=innerHeight*.92;
};

/* ── 2. La rueda gira hasta tu signo ────────────────────── */
function turnWheel(){
 const stage=document.getElementById("observatory"),atlas=stage?.querySelector(".atlas");
 if(!atlas)return;
 const r=readDate(),es=S.lang==="es";
 let target=0,index=-1;
 if(r.ok){
  index=Math.floor(Cielo.norm(skyFor(r.v,false).sun.lon)/30);
  const [x,y]=polar(index*30+15,100);
  target=-Math.atan2(x-210,210-y)*180/Math.PI;
 }
 wheelTurn+=((target-wheelTurn)%360+540)%360-180;
 atlas.style.setProperty("--turn",wheelTurn.toFixed(2)+"deg");
 atlas.classList.toggle("aligned",index>=0);
 stage.dataset.element=index>=0?["fire","earth","air","water"][index%4]:"";
 let line=stage.querySelector(".sun-line");
 if(!line){line=document.createElement("p");line.className="sun-line";line.setAttribute("aria-live","polite");atlas.after(line)}
 const text=index<0?"":(es?"Tu Sol está en "+Object.values(A().names.signs)[index]+", un signo de "+ELEMENTS.es[index%4]+".":"Your Sun is in "+Object.values(A().names.signs)[index]+", "+(index%4===0||index%4===1?"a "+ELEMENTS.en[index%4]:"an "+ELEMENTS.en[index%4])+" sign.");
 if(line.textContent!==text)line.textContent=text;
}
const instrumentV5=updateInstrument;
updateInstrument=function(first){instrumentV5(first);turnWheel()};

/* ── 3. Los doce signos en rueda ────────────────────────── */
function mountZodiac(){
 const grid=document.querySelector(".signgrid");if(!grid)return;
 const buttons=[...grid.querySelectorAll("button[data-key]")];
 grid.classList.add("zodiac-wheel");
 buttons.forEach((b,i)=>{const a=i*Math.PI/6;b.style.left=(50+41*Math.sin(a)).toFixed(2)+"%";b.style.top=(50-41*Math.cos(a)).toFixed(2)+"%"});
 grid.insertAdjacentHTML("afterbegin",'<div class="zodiac-ring" aria-hidden="true"></div><div class="zodiac-hand" aria-hidden="true"></div><div class="zodiac-heart" aria-hidden="true"><svg viewBox="0 0 24 24"><path/></svg><strong></strong></div>');
 const hand=grid.querySelector(".zodiac-hand"),heart=grid.querySelector(".zodiac-heart");
 let angle=0;
 function show(){
  const i=buttons.findIndex(b=>b.getAttribute("aria-pressed")==="true");if(i<0)return;
  angle+=((i*30-angle)%360+540)%360-180;
  hand.style.rotate=angle+"deg";
  heart.querySelector("path").setAttribute("d",SIGN_PATHS[i]);
  heart.querySelector("strong").textContent=buttons[i].textContent;
 }
 buttons.forEach(b=>b.addEventListener("click",show));
 show();
}

const homeV5=renderHome;
renderHome=function(){
 wheelTurn=0;homeV5();
 mountZodiac();mountThreshold();turnWheel();
};
ROUTES.inicio=renderHome;
const routeV5=route;
route=function(keepScroll){
 routeV5(keepScroll);
 if(!document.querySelector(".umbral")){document.body.classList.remove("umbral-on");on=false}
 else queue();
};
addEventListener("scroll",queue,{passive:true});
addEventListener("resize",measure,{passive:true});
addEventListener("cp-motion",setMode);
motionMedia.addEventListener("change",setMode);
document.fonts?.ready.then(measure);
})();
