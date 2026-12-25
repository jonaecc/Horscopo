/* Velo Violeta v2: observatorio, continuidad y lectura ampliada. */
const UI2={
 es:{
  kicker:"Un observatorio para conocerte",hero:"Tu historia empieza bajo un cielo único.",lead:"Descubre tu Sol y tu Luna en una carta celeste interactiva. Después, explora lo que revelan 20 respuestas sobre tu forma de ser.",
  motion:"Pausar movimiento",play:"Activar movimiento",chart:"Rueda del zodiaco tropical. Posiciones aproximadas del Sol y la Luna; las estrellas son una ilustración.",
  resume:"Continuar mi lectura",print:"Guardar o imprimir informe",clear:"Borrar mi fecha y respuestas",cleared:"¿Borrar la fecha y las respuestas de esta sesión?",next:"Continuar",
  ext:"Explora tu lectura en profundidad",sub:"Responde las 20 afirmaciones restantes y obtén un informe actualizado con 40 respuestas, más un plan de reflexión según tu foco.",
  start:"Ampliar mi lectura",example:"Ver ejemplo de carta natal avanzada",advanced:"La carta con Ascendente, casas y planetas adicionales aún no está disponible. El ejemplo muestra un caso ficticio; no se cobra nada.",
  full:"Tu lectura ampliada",free:"Tu lectura inicial",focus:"Tu foco para reflexionar",plan:"Tres ideas para llevar contigo",answers:"Respuestas que sustentan tu perfil",
  generic:["Busca un momento tranquilo para escribir qué necesitas esta semana.","Identifica una acción pequeña que puedas elegir tú.","Revisa cómo te sentiste al final de la semana, sin juzgarte."],
  plans:{amor:["Anota qué formas de afecto te resultan naturales y cuáles te cuesta pedir.","Piensa en una conversación que puedas tener con respeto sobre una necesidad concreta.","Reserva un momento para escucharte y observar qué cambia."],trabajo:["Anota dos tareas que te dan energía y dos que te agotan.","Elige un pequeño experimento para organizar mejor tu próxima jornada.","Revisa al final de la semana qué hábitos te ayudaron."],vinculos:["Recuerda una interacción reciente en la que te sentiste comprendido.","Propón una conversación o encuentro en un contexto cómodo.","Reflexiona acerca de los límites que te gustaría comunicar."],rumbo:["Escribe tres valores que quieras conservar en tus próximos pasos.","Elige una acción breve y reversible alineada con uno de esos valores.","Después de una semana, revisa qué aprendiste de esa acción."]},
  fullNote:"Esta lectura ampliada usa las 40 respuestas de esta sesión. Los resultados son descriptivos, no una evaluación clínica.",
  scoreNote:"Tus preferencias se estiman por tus respuestas. Los porcentajes no son probabilidades ni mediciones clínicas.",
  freeOffer:"La lectura ampliada está disponible en esta versión sin cobro. No solicitamos datos de pago.",
  dateErr:"Introduce una fecha válida de nacimiento entre 1900 y hoy.",disclaimer:"La astrología se presenta como una tradición simbólica y entretenimiento, no como ciencia predictiva. Este test orientativo no es una evaluación psicológica validada.",
  dobPrivacy:"La fecha y las respuestas se guardan durante esta sesión en tu navegador; no se envían a un servidor.",
  consult:"Tu fecha y 20 respuestas · sin registro",sampleTitle:"Asómate a una lectura",sampleNote:"Ejemplo de formato con una persona ficticia.",sampleLink:"Ver el ejemplo avanzado"
 },
 en:{
  kicker:"A personal observatory",hero:"Your story begins beneath a unique sky.",lead:"Discover your Sun and Moon in an interactive sky chart. Then explore what 20 answers reveal about your personal preferences.",
  motion:"Pause motion",play:"Enable motion",chart:"Tropical zodiac wheel. Approximate Sun and Moon positions; stars are illustrative.",
  resume:"Continue my reading",print:"Save or print report",clear:"Clear my date and answers",cleared:"Clear the birth date and answers from this session?",next:"Continue",
  ext:"Explore your reading in depth",sub:"Answer the remaining 20 statements to receive an updated 40-answer reading and a reflection plan based on your focus.",
  start:"Expand my reading",example:"View advanced birth chart example",advanced:"A chart with rising sign, houses and additional planets is not available yet. The example is fictional; no payment is taken.",
  full:"Your extended reading",free:"Your initial reading",focus:"Your reflection focus",plan:"Three ideas to take with you",answers:"Answers behind your profile",
  generic:["Take a quiet moment to write down what you need this week.","Identify one small action you can choose yourself.","Reflect at the end of the week without judging yourself."],
  plans:{amor:["Note which forms of affection feel natural and which you find difficult to ask for.","Think of a respectful conversation about one specific need.","Set aside time to listen to yourself and notice what changes."],trabajo:["Write two tasks that energize you and two that drain you.","Choose one small experiment to organize your next workday.","Review which habits helped at the end of the week."],vinculos:["Recall a recent interaction where you felt understood.","Suggest a conversation or get-together in a comfortable setting.","Reflect on boundaries you would like to communicate."],rumbo:["Write three values you want to keep in your next steps.","Choose a short reversible action aligned with one of those values.","After a week, review what you learned from the action."]},
  fullNote:"This extended reading uses all 40 answers in this session. The results are descriptive and not a clinical assessment.",
  scoreNote:"Preferences are estimated from your answers. Percentages are not probabilities or clinical measurements.",
  freeOffer:"The extended reading is free in this version. We do not request payment information.",
  dateErr:"Enter a valid birth date between 1900 and today.",disclaimer:"Astrology is presented as symbolic tradition and entertainment, not a predictive science. This informal quiz is not a validated psychological assessment.",
  dobPrivacy:"Your birth date and answers stay in this browser session and are not sent to a server.",
  consult:"Your date and 20 answers · no sign-up",sampleTitle:"A glimpse of a reading",sampleNote:"A sample format featuring a fictional person.",sampleLink:"View the advanced example"
 }
};
function u2(){return UI2[S.lang]}
function reportComplete(){return buildOrderFor(40).every(k=>Number.isInteger(S.answers[k])&&S.answers[k]>=1&&S.answers[k]<=5)}
function freeComplete(){return buildOrderFor(20).every(k=>Number.isInteger(S.answers[k])&&S.answers[k]>=1&&S.answers[k]<=5)}
function buildOrderFor(depth){
 const t=A().test, pre={energia:"item_ener_",percepcion:"item_perc_",decision:"item_deci_",ritmo:"item_ritm_"}, out=[];
 for(let i=1;i<=(depth===40?10:5);i++) Cielo.AXES.forEach(ax=>{const k=pre[ax]+pad2(i);if(t[k])out.push(k)});
 return out;
}
S.depth=20;
for(const lang of ["es","en"]){
 const L=P[lang],N=UI2[lang],es=lang==="es";
 L.heroTitle=N.hero;L.heroLead=N.lead;L.cta=es?"Descubrir mi cielo":"Discover my sky";
 L.ctaNote=N.consult;L.errDate=N.dateErr;L.sampleTitle=N.sampleTitle;L.sampleNote=N.sampleNote;L.sampleLink=N.sampleLink;
 if(es){DATA.app_es.ui.moon_ambiguous="La Luna pasó de {a} a {b} ese día; mostramos la estimación del mediodía UTC. Sin hora, el signo puede ser cualquiera de los dos."}else{DATA.app_en.ui.moon_ambiguous="That day the Moon moved from {a} to {b}; the reading uses the noon UTC estimate. Without birth time, either sign is possible."}
 L.moonNote=es?"Posición de la Luna estimada al mediodía UTC.":"Moon position estimated at noon UTC.";
 L.cusp=es?"Estás cerca de un cambio de signo; sin hora no se puede confirmar.":"Near a sign transition; time of birth is needed to confirm.";
 L.points=[es?"Sol y Luna: aproximaciones astronómicas para el día indicado.":"Sun and Moon: astronomical approximations for the selected day.",N.disclaimer,N.dobPrivacy];
 L.faq[0][1]=N.dobPrivacy;L.faq[2][1]=N.freeOffer+" "+N.advanced;
 L.steps[2][1]=es?"Tu lectura inicial reúne tus posiciones y preferencias; puedes ampliarla con 20 respuestas adicionales.":"Your initial reading brings your sky and preferences together. Expand it with 20 additional answers.";
 L.cmpTitle=es?"Dos niveles para explorar":"Two levels to explore";
 L.cmpFull=es?"Ampliada":"Extended";L.cmpFree=es?"Inicial":"Initial";
 L.cmpRows=es?[["Sol y Luna","Incluido","Incluido"],["Afirmaciones","20","40"],["Preferencias en cuatro ejes","Incluidas","Recalculadas"],["Lectura del tipo y fortalezas","Incluida","Ampliada con respuestas"],["Plan según tu foco","—","Incluido"],["Ascendente, casas y otros planetas","—","Ejemplo separado"]]:[["Sun and Moon","Included","Included"],["Statements","20","40"],["Four preference axes","Included","Recalculated"],["Type and strengths","Included","With more answers"],["Focus reflection plan","—","Included"],["Rising sign, houses and other planets","—","Separate example"]];
 L.footDemo=N.freeOffer;L.eTitle=es?"Ejemplo de carta avanzada":"Advanced chart example";L.eBanner=es?"Ejemplo ficticio de Lucía, nacida el 15 de mayo de 1990 en Buenos Aires. No corresponde a tu propia carta.":"Fictional example for Lucia, born May 15, 1990 in Buenos Aires. This is not your own birth chart.";
}
const SIGN_PATHS=[
 "M12 21V10C12 5 9 2 6 3C2 4 3 10 6 10M12 10C12 5 15 2 18 3C22 4 21 10 18 10",
 "M4 3Q5 8 12 8Q19 8 20 3M18 14a6 6 0 1 1-12 0a6 6 0 1 1 12 0",
 "M4 3Q12 7 20 3M4 21Q12 17 20 21M8 5V19M16 5V19",
 "M4 8C5 2 16 2 20 8M8 8a3.5 3.5 0 1 1-7 0a3.5 3.5 0 1 1 7 0M20 16C19 22 8 22 4 16M23 16a3.5 3.5 0 1 1-7 0a3.5 3.5 0 1 1 7 0",
 "M9 12a4 4 0 1 1-8 0a4 4 0 1 1 8 0C4 2 14 0 16 7C18 12 12 16 12 19C12 22 16 23 20 19",
 "M2 6L5 9V20M5 10Q11 2 12 10V20M12 10Q18 2 19 10V17Q19 23 13 22Q9 20 16 15L20 12",
 "M2 20H22M2 14H7a5 5 0 1 1 10 0H22",
 "M2 6L5 9V20M5 10Q11 2 12 10V20M12 10Q18 2 19 10V18Q20 21 22 18M19 17L22 17L22 21",
 "M3 21L21 3M11 3H21V13M6 10L14 18",
 "M2 4Q10 3 9 13L7 18Q6 23 13 21Q21 18 21 12a4 4 0 0 0-8 0Q15 19 21 20",
 "M2 8L7 4L11 8L16 4L22 8M2 17L7 13L11 17L16 13L22 17",
 "M3 3Q16 12 3 21M21 3Q8 12 21 21M3 12H21"
];
function polar(deg,r){const a=(deg-90)*Math.PI/180;return [210+r*Math.cos(a),210+r*Math.sin(a)]}
const shapes2=[
 [[-10,9],[-3,-4],[15,-7]], [[-13,5],[-4,-4],[4,8],[16,-7]], [[-12,-12],[-3,-4],[-6,11],[8,12],[11,-9],[15,-17]],
 [[-13,-9],[-4,0],[11,12],[4,1],[8,-12]], [[-16,8],[-7,-8],[5,-15],[14,-4],[5,4],[17,16]], [[-15,-6],[-4,-12],[5,1],[-3,11],[14,15]],
 [[-13,8],[-6,-9],[8,-9],[14,8],[-13,8]], [[-14,-14],[-7,2],[5,11],[15,2],[12,-8]], [[-15,-5],[-7,-12],[5,-4],[12,10],[-5,14],[-3,2]],
 [[-15,-8],[-4,-12],[14,-6],[10,10],[-15,-8]], [[-16,-5],[-8,4],[0,-4],[8,6],[16,0]], [[-15,-9],[-6,4],[2,-3],[12,11],[15,-10]]
];
function atlasMarkup(){
 let rays="",labels="",stars="";
 for(let i=0;i<12;i++){
  const a=polar(i*30,142),b=polar(i*30,186),g=polar(i*30+15,169),c=polar(i*30+15,115);
  rays+='<line class="grid" x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'"/>';
  labels+='<g class="glyph" data-sign="'+i+'" transform="translate('+(g[0]-9)+' '+(g[1]-9)+') scale(.75)"><path d="'+SIGN_PATHS[i]+'"/></g>';
  const pts=shapes2[i].map(([x,y])=>[c[0]+x,c[1]+y]);
  stars+='<g><polyline class="constellation" points="'+pts.map(p=>p.join(",")).join(" ")+'"/>'+pts.map(([x,y],j)=>'<circle class="star-dot" cx="'+x+'" cy="'+y+'" r="'+(j===0?1.8:1.05)+'"/>').join("")+'</g>';
 }
 return '<div class="atlas" aria-hidden="true"><svg viewBox="0 0 420 420"><defs><radialGradient id="orbGlow"><stop offset="0" stop-color="#f1d9a3" stop-opacity=".23"/><stop offset="1" stop-color="#a6bdec" stop-opacity="0"/></radialGradient></defs><circle cx="210" cy="210" r="100" fill="url(#orbGlow)"/><circle cx="210" cy="210" r="192" class="outer dashed"/><circle cx="210" cy="210" r="186" class="outer"/><circle cx="210" cy="210" r="142" class="outer"/><circle cx="210" cy="210" r="83" class="inner"/><circle cx="210" cy="210" r="58" class="inner dashed"/>'+rays+labels+stars+'<g fill="none" stroke="#f1d5a1"><path d="M210 194l3.8 12.2L226 210l-12.2 3.8L210 226l-3.8-12.2L194 210l12.2-3.8Z"/><circle cx="210" cy="210" r="26" stroke-opacity=".35"/></g><g class="orbit-marker" data-orbit="sun"><circle r="14" fill="#e7c080" opacity=".13"/><circle r="7" fill="#e7c080"/><circle r="10" fill="none" stroke="#e7c080"/></g><g class="orbit-marker" data-orbit="moon"><circle r="12" fill="#dde8fb" opacity=".13"/><circle r="7" fill="#dde8fb"/><path d="M3 -6a7 7 0 0 0 0 12a7 7 0 0 1 0 -12" fill="#556286"/></g></svg></div>';
}
function plotAtlas(root,sky){
 if(!root||!sky)return;
 for(const [key,r] of [["sun",83],["moon",58]]){
  const mark=root.querySelector('[data-orbit="'+key+'"]'), pos=polar(sky[key].lon,r);
  if(mark)mark.style.transform="translate("+pos[0]+"px,"+pos[1]+"px)";
 }
 root.querySelectorAll("[data-sign]").forEach(e=>e.classList.toggle("sign-active",+e.dataset.sign===Math.floor(Cielo.norm(sky.sun.lon)/30)));
}
let skyRAF=0, motionPaused=false, skyObserver=null, skyCleanup=null; const motionMedia=matchMedia("(prefers-reduced-motion: reduce)");
function reduceMotion(){return motionPaused||motionMedia.matches;}
function stopSky(){
 cancelAnimationFrame(skyRAF);skyRAF=0;
 if(skyObserver){skyObserver.disconnect();skyObserver=null}
 if(skyCleanup){skyCleanup();skyCleanup=null}
}
function mountSky(){
 stopSky();const hero=document.querySelector(".hero");if(!hero)return;
 const canvas=document.createElement("canvas");canvas.id="starfield";canvas.setAttribute("aria-hidden","true");hero.prepend(canvas);
 const c=canvas.getContext("2d");if(!c)return;
 let width=1,height=1,last=0,t=0;let seed=358;
 const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 const stars=Array.from({length:128},()=>({x:rand(),y:rand(),z:.3+rand()*.7,p:rand()*6.28}));
 const lines=[[.45,.10],[.50,.16],[.57,.09],[.64,.13],[.70,.075],[.74,.15]];
 function paint(){
  c.clearRect(0,0,width,height);
  for(const s of stars){const x=((s.x*width+t*1.5*s.z)%width+width)%width,y=s.y*height; c.beginPath();c.arc(x,y,.4+1.0*s.z,0,6.283);c.fillStyle='rgba(231,237,253,'+(.16+s.z*.40+Math.sin(s.p+t*.8)*.09)+')';c.fill();}
  c.beginPath();lines.forEach(([x,y],i)=>{if(i)c.lineTo(x*width,y*height);else c.moveTo(x*width,y*height)});c.strokeStyle="#c8d7f02b";c.lineWidth=.7;c.stroke();
  for(const [x,y] of lines){c.beginPath();c.arc(x*width,y*height,1.45,0,6.283);c.fillStyle="#e5d4a9aa";c.fill();}
 }
 function resize(){const rect=hero.getBoundingClientRect(), d=Math.min(devicePixelRatio||1,1.75);width=Math.max(1,Math.round(rect.width));height=Math.max(1,Math.round(rect.height));canvas.width=Math.round(width*d);canvas.height=Math.round(height*d);c.setTransform(d,0,0,d,0,0);paint()}
 function loop(now){if(!canvas.isConnected||reduceMotion()||document.hidden){skyRAF=0;motionLabel();return}if(now-last>32){t+=last?Math.min(.06,(now-last)/1000):0;last=now;paint()}skyRAF=requestAnimationFrame(loop)}
 function refresh(){motionLabel();cancelAnimationFrame(skyRAF);skyRAF=0;paint();last=0;if(!reduceMotion()&&!document.hidden)skyRAF=requestAnimationFrame(loop)}
 skyCleanup=()=>{document.removeEventListener("visibilitychange",refresh);window.removeEventListener("cp-motion",refresh);motionMedia.removeEventListener("change",refresh)};
 skyObserver=new ResizeObserver(resize);skyObserver.observe(hero); document.addEventListener("visibilitychange",refresh);window.addEventListener("cp-motion",refresh);motionMedia.addEventListener("change",refresh);resize();refresh();
}
function motionLabel(){const b=document.getElementById("motionbtn");if(!b)return;b.title=b.getAttribute("aria-label")||"";b.setAttribute("aria-label",reduceMotion()?u2().play:u2().motion);b.title=reduceMotion()?u2().play:u2().motion;b.setAttribute("aria-pressed",String(reduceMotion()));b.disabled=motionMedia.matches;b.innerHTML=reduceMotion()?'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5v14l11-7z"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path stroke="currentColor" stroke-width="2.4" stroke-linecap="round" d="M9 5v14M15 5v14"/></svg>';}
motionPaused=pstore("cp_motion")==="paused";
const motionButton=document.createElement("button");motionButton.type="button";motionButton.className="iconbtn";motionButton.id="motionbtn";document.querySelector(".tools").append(motionButton);
motionMedia.addEventListener("change",motionLabel);
motionButton.addEventListener("click",()=>{motionPaused=!motionPaused;pstore("cp_motion",motionPaused?"paused":"playing");motionLabel();window.dispatchEvent(new Event("cp-motion"))});
let selectedSign=null,signLandingSeen=false;
function installSignExplorer(){
 const es=S.lang==="es",names=A().names.signs,keys=Object.keys(names);
 const requested=new URL(location.href).searchParams.get("sign");
 if(!selectedSign||!keys.includes(selectedSign)){selectedSign=keys.includes(requested)?requested:"aries"}
 const sect=document.createElement("section");sect.className="band signband";sect.id="sign-explorer";
 sect.innerHTML='<div class="wrap"><div class="signlayout"><div><h2 class="sec">'+(es?"Los doce signos del zodiaco":"The twelve zodiac signs")+'</h2><p class="signlead">'+(es?"Elige un signo para explorar su simbolismo. No necesitas ingresar tus datos.":"Select a sign to explore its symbolism, without entering your details.")+'</p><div class="signgrid" role="group" aria-label="'+(es?"Elegir signo":"Choose sign")+'">'+keys.map((k,i)=>'<button type="button" data-key="'+k+'" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+SIGN_PATHS[i]+'"/></svg><span>'+esc(names[k])+'</span></button>').join("")+'</div></div><article id="sign-reading" aria-live="polite"></article></div></div>';
 document.querySelector(".hero").insertAdjacentElement("afterend",sect);
 function display(k,replaceURL){
  selectedSign=k;const i=keys.indexOf(k),z=A().sol[k];if(!z)return;
  sect.querySelectorAll("button[data-key]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.key===k)));
  document.getElementById("sign-reading").innerHTML='<div class="sign-orbit"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+SIGN_PATHS[i]+'"/></svg></div><h3>'+esc(names[k])+'</h3><div class="rd-read">'+blocksHtml([textBlock(z)])+'</div>';
  if(replaceURL){const u=new URL(location.href);u.searchParams.set("sign",k);try{history.replaceState(null,"",u)}catch(e){}}
 }
 sect.querySelectorAll("button[data-key]").forEach(b=>b.addEventListener("click",()=>display(b.dataset.key,true)));
 display(selectedSign,false);
 document.querySelector(".hero .cta-row").insertAdjacentHTML("beforeend",'<button class="link signs-jump" type="button">'+(es?"Explorar los signos":"Explore the signs")+'</button>');
 document.querySelector(".signs-jump").onclick=()=>sect.scrollIntoView({behavior:reduceMotion()?"instant":"smooth"});
 if(requested&&keys.includes(requested)&&!signLandingSeen){signLandingSeen=true;setTimeout(()=>{if(sect.isConnected)sect.scrollIntoView({behavior:"instant"})},100)}
}
const oldHome=renderHome,oldUpdate=updateInstrument,oldRead=readDate,oldLang=applyLang,oldFoot=renderFoot,oldRoute=route,oldBuild=buildFree,oldExample=renderExample;
readDate=function(){const r=oldRead();if(r.ok){const [y,m,d]=r.v;const now=new Date();if(new Date(y,m-1,d)>now)return {ok:false};}return r;};
updateInstrument=function(first){oldUpdate(first);const r=readDate();plotAtlas(document.querySelector(".inst"),r.ok?skyFor(r.v,false):skyFor(null,true));};
renderHome=function(){
 oldHome();const h=document.querySelector(".hero-grid>div:first-child");h.insertAdjacentHTML("afterbegin",'<p class="hero-kicker">'+esc(u2().kicker)+'</p>');
 const head=document.querySelector(".inst-head");head.insertAdjacentHTML("afterend",atlasMarkup()+'<p class="atlas-caption">'+esc(u2().chart)+'</p>');
 if(S.date&&Object.keys(S.answers).length){document.querySelector(".cta-row").insertAdjacentHTML("beforeend",'<button type="button" class="link" id="resume">'+esc(u2().resume)+'</button>');document.getElementById("resume").onclick=()=>{S.order=buildOrder();S.qi=S.order.findIndex(k=>S.answers[k]==null);if(S.qi<0){S.stage="extras";go("informe")}else{S.stage="items";go("test")}}}
 document.getElementById("dform").addEventListener("submit",()=>{if(readDate().ok){S.depth=20;S.order=[];store("cp_depth","20");store("cp_ans","{}");store("cp_extra",JSON.stringify(S.extra));}},true);
 updateInstrument(true);mountSky();installSignExplorer();
};
buildOrder=function(){return buildOrderFor(S.depth)};
applyLang=function(){oldLang();motionLabel()};
renderFoot=function(){oldFoot();const f=document.getElementById("foot");f.innerHTML='<p>'+esc(u2().disclaimer)+'</p><p>'+esc(u2().dobPrivacy)+'</p><p>'+esc(u2().freeOffer)+'</p><button class="link privacy-clear" id="clear-data" type="button">'+esc(u2().clear)+'</button>';document.getElementById("clear-data").onclick=()=>{if(confirm(u2().cleared)){["cp_date","cp_ans","cp_extra","cp_depth"].forEach(k=>{try{sessionStorage.removeItem(k)}catch{}});S.date=null;S.answers={};S.extra={name:"",question:"",focus:""};S.depth=20;S.order=[];S.qi=0;S.stage="items";go("inicio");}}};
route=function(keepScroll){stopSky();oldRoute(keepScroll)};
renderTest=function(){
 const L=p(),N=u2(),el=document.getElementById("view");
 if(!S.date){go("inicio");return}
 if(!S.order.length)S.order=buildOrder();
 if(S.stage==="extras"||S.qi>=S.order.length){renderExtras();return}
 const id=S.order[S.qi],it=A().test[id],total=S.order.length,cur=S.answers[id];
 let ticks="";for(let i=0;i<=total;i++){let x=(300*i/total).toFixed(2);ticks+='<line x1="'+x+'" y1="'+(i%5===0?3:8)+'" x2="'+x+'" y2="22"/>'}
 el.innerHTML='<div class="band br tview"><div class="wrap narrow"><div class="prog" role="progressbar" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+S.qi+'" aria-label="'+esc(fmt(L.testStmt,{n:S.qi+1,t:total}))+'"><svg viewBox="0 0 300 22" preserveAspectRatio="none" aria-hidden="true">'+ticks+'<line class="f" x1="0" y1="22" x2="'+(S.qi/total*300)+'" y2="22"/></svg><span class="c num">'+(S.qi+1)+' / '+total+'</span></div><h1 class="stmt" id="h1" tabindex="-1">'+esc(it.texto)+'</h1><p class="ask">'+esc(L.ask)+'</p><fieldset class="scale"><legend class="sr">'+esc(it.texto)+'</legend><div class="ticks">'+[1,2,3,4,5].map(v=>'<label><input type="radio" name="ans" value="'+v+'"'+(cur===v?" checked":"")+' aria-label="'+v+' - '+esc(L.scale[v-1])+'"><span class="tk" style="--h:'+Math.abs(v-3)+'"><b>'+v+'</b></span></label>').join("")+'</div><div class="ends"><span>'+esc(L.scale[0])+'</span><span>'+esc(L.scale[4])+'</span></div></fieldset><div class="tnav"><button class="link" type="button" id="tback">'+esc(S.qi?L.back:L.exit)+'</button><button class="btn" id="tnext" type="button"'+(cur==null?" disabled":"")+'>'+esc(N.next)+'</button></div></div></div>';
 const next=document.getElementById("tnext");
 el.querySelectorAll('input[name="ans"]').forEach(inp=>inp.addEventListener("change",()=>{S.answers[id]=Number(inp.value);store("cp_ans",JSON.stringify(S.answers));next.disabled=false}));
 next.onclick=()=>{if(!Number.isInteger(S.answers[id]))return;S.qi++;if(S.qi>=total)S.stage="extras";renderTest();focusH1()};
 document.getElementById("tback").onclick=()=>{if(S.qi>0){S.qi--;renderTest();focusH1()}else go("inicio")};
};
const oldExtras=renderExtras;
renderExtras=function(){oldExtras();const form=document.getElementById("xform"),skip=document.getElementById("xskip");
 const save=()=>store("cp_extra",JSON.stringify(S.extra));
 form.addEventListener("submit",save);skip.addEventListener("click",save);
};
function cleanAnswers(depth){
 let result={};
 for(const k of buildOrderFor(depth)){const v=S.answers[k];if(Number.isInteger(v)&&v>=1&&v<=5)result[k]=v;}return result;
}
renderReport=function(){
 if(!S.date||!freeComplete()){go("inicio");return;}
 const N=u2(),L=p(),isFull=reportComplete(),a=A(),allAnswers=S.answers;
 S.answers=cleanAnswers(isFull?40:20);
 const rep=oldBuild(),intro=rep.sections[0],raw=Cielo.score(S.answers,a.test,a.names.axes),kind=a.names.types[raw.code];
 if(isFull){
  const focus=S.extra.focus, label=a.names.focos[focus]||N.focus;
  const details=Cielo.echo(S.answers,raw,a.test,3);
  const list=details.map(e=>fmt(a.ui.echo_line,{ans:a.ui["agree_"+e.answer],item:a.test[e.id].texto}));
  const axes=Cielo.AXES.map(ax=>a.names.axes[ax].label+": "+a.names.poles[raw.axes[ax].pole]+" "+raw.axes[ax].pct+"%");
  rep.sections.push({id:"focus2",title:N.focus,blocks:[{type:"para",text:focus?label:N.fullNote},{type:"list",items:N.plans[focus]||N.generic,ordered:true},{type:"note",text:N.scoreNote}]});
  if(list.length)rep.sections.push({id:"evidence2",title:N.answers,blocks:[{type:"list",items:list},{type:"list",items:axes}]});
 }
 S.answers=allAnswers;
 const sky=skyFor(S.date,false),el=document.getElementById("view");
 el.innerHTML='<div class="band br rview"><div class="wrap narrow"><header class="report-banner"><div><h1 id="h1" tabindex="-1">'+esc(isFull?N.full:N.free)+'</h1><p>'+esc(kind.name)+'</p><p>'+esc(L.sun+' '+signName(sky.sun.sign)+' · '+L.moon+' '+signName(sky.moon.sign))+'</p><p class="hint">'+esc(isFull?N.fullNote:N.scoreNote)+'</p></div>'+atlasMarkup()+'</header><div class="report-actions"><button type="button" class="link" id="cp-print">'+esc(N.print)+'</button><a href="#inicio">'+esc(L.restart)+'</a></div><div class="rd-read">'+blocksHtml(intro.blocks)+'</div>'+sectionsHtml(rep.sections)+(!isFull?'<section class="lockl"><h2 class="sec">'+esc(N.ext)+'</h2><p>'+esc(N.sub)+'</p><div class="cta"><a class="btn" href="#completar">'+esc(N.start)+'</a><p>'+esc(N.freeOffer)+'</p></div></section>':'')+'<section class="rsec"><h2>'+esc(N.example)+'</h2><p class="notice">'+esc(N.advanced)+'</p><a href="#ejemplo">'+esc(N.example)+'</a></section>'+footHtml(rep.sections)+'<div class="rfoot"><p>'+esc(N.disclaimer)+'</p></div></div></div>';
 plotAtlas(el.querySelector(".report-banner"),sky);
 document.getElementById("cp-print").onclick=()=>window.print();
};
renderComplete=function(){
 if(!S.date||!freeComplete()){go("inicio");return}
 if(reportComplete()){go("informe");return}
 const N=u2(),L=p(),el=document.getElementById("view");
 el.innerHTML='<div class="band br rview"><div class="wrap narrow"><h1 id="h1" tabindex="-1">'+esc(N.ext)+'</h1><p class="rsub">'+esc(N.sub)+'</p><p class="notice">'+esc(N.freeOffer)+'</p><p>'+esc(N.advanced)+'</p><div class="cta"><button class="btn" id="extend" type="button">'+esc(N.start)+'</button></div><p><a href="#informe">'+esc(L.cBack)+'</a></p></div></div></div>';
 document.getElementById("extend").onclick=()=>{S.depth=40;store("cp_depth","40");S.order=buildOrder();S.qi=S.order.findIndex(k=>S.answers[k]==null);S.stage="items";go("test")};
};
renderExample=function(){oldExample();const el=document.getElementById("view"),a=document.createElement("p");a.className="notice";a.textContent=u2().advanced;el.querySelector(".demo").insertAdjacentElement("afterend",a);};
ROUTES={inicio:renderHome,test:renderTest,informe:renderReport,completar:renderComplete,ejemplo:renderExample};
