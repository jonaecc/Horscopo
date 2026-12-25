/* v7 — Mejoras de las funciones. Capa aditiva: cada bloque envuelve la función anterior. */
const MEJ={
es:{
 crisisTitle:"Dejemos las cartas por ahora",
 crisisBody:"Lo que escribiste suena a que estás pasando por algo muy difícil. Las cartas no pueden ayudarte con esto, pero una persona sí.",
 crisisNow:"Si estás en peligro ahora, llama al 911 o a la emergencia de tu país. Si puedes, pídele a alguien de confianza que se quede contigo.",
 crisisLines:[["08009990091","0800 999 0091","Salud mental, Hospital Bonaparte. Gratis, las 24 horas, en toda Argentina."],["135","135","Centro de Asistencia al Suicida, desde CABA y Gran Buenos Aires, de 8 a 24."],["08003451435","0800 345 1435","El mismo centro, desde todo el país, de 8 a 24."],["988","988","Estados Unidos y Canadá."]],
 crisisOther:"En otros países:",crisisBack:"Volver",
 ask:"Seguir con la tirada",deep:"Profundizar en ",today:"¿Qué puedo hacer hoy?",relate:"¿Cómo se relacionan?",other:"Escribir otra pregunta",
 shareSpread:"Compartir la tirada",shareSky:"Compartir mi cielo",sharePair:"Compartir los dos cielos",shareSign:"Compartir este signo",
 copied:"Enlace copiado.",saved:"Imagen guardada en tus descargas.",shareFail:"No se pudo crear la imagen. Puedes hacer una captura de pantalla.",
 timeAdd:"Agregar hora de nacimiento (opcional)",time:"Hora",zone:"Zona horaria del lugar de nacimiento",timeNote:"Luna calculada para tu hora de nacimiento.",timeHelp:"Con la hora, la Luna deja de estimarse al mediodía.",
 keep:"Recordar mi progreso en este dispositivo",keepNote:"Se guardan la fecha, la hora y las respuestas. Tu nombre y tu pregunta no.",kept:"Elegiste recordar tu fecha y respuestas también en este dispositivo.",
 tap:"Toca una opción para pasar a la siguiente.",
 best:"Mejor nivel: ",daily:"Reto de hoy",dailySub:"Las mismas 8 preguntas para todos, una serie nueva cada día.",dailyBest:"Tu marca de hoy: ",
 pairRows:["Sol y Sol","Luna y Luna","Sol de {a}, Luna de {b}","Luna de {a}, Sol de {b}"],
 rel:["Mismo elemento","Elementos afines","Elementos distintos"],
 sunSun:["Suelen querer cosas parecidas por caminos parecidos. Conviene que no den por hecho que el otro piensa igual.","Sus maneras de avanzar se suelen leer como complementarias: una puede dar impulso a la otra.","Parten de lugares distintos. Preguntar antes de interpretar les ahorra malentendidos."],
 moonMoon:["En lo emocional se asocian con un ritmo parecido: lo que calma a uno puede calmar al otro.","Sus formas de sentir se suelen acompañar bien, aunque no se expresen igual.","Pueden necesitar cosas diferentes para sentirse a salvo. Vale la pena decirlo con palabras."],
 sunMoon:["La forma de ser de una persona resuena con lo que la otra necesita.","Lo que una persona muestra puede dar sostén a lo que la otra siente.","Lo que una persona hace con naturalidad puede no ser lo que la otra espera al sentirse vulnerable."],
 combo:{"0-0":"¿Cómo se turnan para que la energía de uno no tape la del otro?","0-1":"¿Cuándo conviene lanzarse y cuándo planificar primero?","0-2":"¿Qué idea de los dos merece pasar a la acción este mes?","0-3":"¿Cómo se dicen que algo dolió sin apagar el entusiasmo?","1-1":"¿Qué rutina compartida les hace bien y cuál ya se volvió automática?","1-2":"¿Cuánto necesitan conversar y cuánto ver las cosas hechas?","1-3":"¿Qué gesto concreto hace que cada uno se sienta cuidado?","2-2":"¿De qué quisieran hablar que siempre quede para después?","2-3":"Cuando uno explica y el otro siente, ¿cómo se encuentran?","3-3":"¿Cómo se acompañan sin cargar con el ánimo del otro?"},
 moonQ:["¿Qué hacen los dos cuando necesitan calma?","¿Qué aprendieron el uno del otro sobre pedir apoyo?","Cuando alguien está mal, ¿prefiere compañía, soluciones o espacio?"],
 moonShift:"La Luna de {n} cambió de signo ese día. Con la hora de nacimiento la lectura es más precisa."
},
en:{
 crisisTitle:"Let us put the cards aside for now",
 crisisBody:"What you wrote sounds like you are going through something very hard. Cards cannot help with this, but a person can.",
 crisisNow:"If you are in danger right now, call 911 or your local emergency number. If you can, ask someone you trust to stay with you.",
 crisisLines:[["988","988","United States and Canada."],["08009990091","0800 999 0091","Argentina: mental health line, free, 24 hours."],["135","135","Argentina: suicide assistance centre, Buenos Aires area, 8 am to midnight."],["08003451435","0800 345 1435","Argentina: the same centre, nationwide, 8 am to midnight."]],
 crisisOther:"In other countries:",crisisBack:"Go back",
 ask:"Continue the reading",deep:"Go deeper into ",today:"What can I do today?",relate:"How do they connect?",other:"Write another question",
 shareSpread:"Share the spread",shareSky:"Share my sky",sharePair:"Share both skies",shareSign:"Share this sign",
 copied:"Link copied.",saved:"Image saved to your downloads.",shareFail:"The image could not be created. You can take a screenshot instead.",
 timeAdd:"Add birth time (optional)",time:"Time",zone:"Time zone of the birth place",timeNote:"Moon calculated for your birth time.",timeHelp:"With a time, the Moon is no longer estimated at noon.",
 keep:"Remember my progress on this device",keepNote:"Your date, time and answers are saved. Your name and question are not.",kept:"You chose to also remember your date and answers on this device.",
 tap:"Tap an option to move to the next one.",
 best:"Best level: ",daily:"Today's challenge",dailySub:"The same 8 questions for everyone, a new set every day.",dailyBest:"Your score today: ",
 pairRows:["Sun and Sun","Moon and Moon","{a}'s Sun, {b}'s Moon","{a}'s Moon, {b}'s Sun"],
 rel:["Same element","Kindred elements","Different elements"],
 sunSun:["You may want similar things by similar routes. Try not to assume the other thinks alike.","Your ways of moving forward are read as complementary: one can give the other momentum.","You start from different places. Asking before interpreting avoids misunderstandings."],
 moonMoon:["Emotionally you are linked to a similar rhythm: what calms one may calm the other.","Your ways of feeling tend to sit well together, though they show differently.","You may need different things to feel safe. It is worth saying so out loud."],
 sunMoon:["One person's way of being echoes what the other needs.","What one person shows can support what the other feels.","What comes naturally to one may not be what the other expects when feeling vulnerable."],
 combo:{"0-0":"How do you take turns so one person's energy does not cover the other's?","0-1":"When is it better to leap and when to plan first?","0-2":"Which shared idea deserves action this month?","0-3":"How do you say something hurt without dimming the enthusiasm?","1-1":"Which shared routine does you good, and which has become automatic?","1-2":"How much do you need to talk, and how much to see things done?","1-3":"Which concrete gesture makes each of you feel cared for?","2-2":"What would you like to talk about that always waits for later?","2-3":"When one explains and the other feels, where do you meet?","3-3":"How do you support each other without carrying the other's mood?"},
 moonQ:["What do you both do when you need calm?","What have you learned from each other about asking for support?","When someone is low, do they prefer company, solutions or space?"],
 moonShift:"{n}'s Moon changed sign that day. With a birth time the reading is more precise."
}};
const mej=()=>MEJ[S.lang];
const plain=t=>String(t||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[’´`]/g,"'").replace(/\s+/g," ");

/* ── Seguridad: se revisa antes que cualquier lectura ─────────────── */
const CRISIS=[
 /suicid/,/\b(quiero|quisiera|deseo|pienso en) (morir(me)?|matarme)\b/,/\bme (quiero|voy a) (morir|matar)\b(?! de (risa|amor|hambre|sueno|ganas|verguenza|calor|frio|aburrimiento))/,
 /\b(no quiero|no quisiera|no puedo|ya no quiero) (seguir )?(vivir|viviendo)\b/,/\bno quiero seguir (viv[oa]|aca|aqui)\b/,/\b(quitarme la vida|matarme|hacerme dano|lastimarme|autolesion\w*|ahorcarme)\b/,
 /\b(acabar|terminar) con (mi vida|todo)\b/,/\bcortarme (las venas|los brazos|las munecas)\b/,/\bojala (estuviera muert[oa]|no despertar)\b/,/\bmejor sin mi\b/,/\bno vale la pena (vivir|seguir)\b/,/\bquiero desaparecer\b/,/\bno aguanto mas\b/,
 /\bkill(ing)? myself\b/,/\b(want|wanted|wish) to die\b/,/\b(don't|dont|do not) want to (live|be alive)\b/,/\bend(ing)? (my life|it all)\b/,/\btake my (own )?life\b/,/\b(hurt|harm|cut)(ing)? myself\b/,/\bself.?harm/,/\bbetter off without me\b/,/\bwish i (was|were) dead\b/,/\bno reason to live\b/,/\bcan'?t go on\b/
];
const isCrisis=t=>{const s=plain(t);return CRISIS.some(r=>r.test(s))};
function crisisHtml(back){
 const M=mej();
 return '<section class="crisis" role="alert" tabindex="-1"><h2>'+esc(M.crisisTitle)+'</h2><p>'+esc(M.crisisBody)+'</p><p><strong>'+esc(M.crisisNow)+'</strong></p><ul>'+M.crisisLines.map(([tel,label,text])=>'<li><a href="tel:'+tel+'">'+label+'</a><span>'+esc(text)+'</span></li>').join("")+'</ul><p>'+esc(M.crisisOther)+' <a href="https://findahelpline.com" target="_blank" rel="noopener">findahelpline.com</a></p>'+(back?'<button type="button" class="link" data-crisis-back>'+esc(M.crisisBack)+'</button>':'')+'</section>';
}
const SENSITIVE=/\b(salud|medic\w*|diagnos\w*|enfermedad\w*|enfermo|enferma|dinero|invertir|inversion\w*|apuesta\w*|apostar|deuda\w*|abogad\w*|legal\w*|health|medicine|illness|money|invest(ing|ment)?|bet|betting|loan|lawyer)\b/;

/* ── Tarot ────────────────────────────────────────────────────────── */
function tarotFocus(q){
 const s=plain(q),es=S.lang==="es";
 if(/amor|pareja|relaci|vincul|love|partner|relationship|dating/.test(s))return es?"tus vínculos y las necesidades que puedes comunicar":"your relationships and the needs you can communicate";
 if(/trabaj|carrera|vocaci|empleo|estudi|work|career|job|study/.test(s))return es?"tu forma de organizar el trabajo y lo que valoras":"how you organize work and what you value";
 if(/decisi|decidir|elegir|cambio|choice|decid|decision|change/.test(s))return es?"las opciones que puedes evaluar antes de elegir":"the options you can evaluate before choosing";
 if(/famil|amig|family|friend/.test(s))return es?"las personas cercanas y lo que quieres cuidar con ellas":"the people close to you and what you want to care for";
 return "";
}
tarotResponse=function(query){
 if(SENSITIVE.test(plain(query)))return xp().noAdvice;
 const es=S.lang==="es",T=TAROT_POS[S.lang],[a,b,c]=TAROT.deck,pos=xp().positions,f=tarotFocus(query);
 const named=TAROT.deck.find(i=>plain(query).includes(plain(arc(i)[0])));
 if(named!==undefined)return tarotDeep(named);
 return (f?(es?"Pensando en ":"Thinking about ")+f+". ":"")+pos[0]+", "+arc(a)[0]+": "+T[a][0]+" "+pos[1]+", "+arc(b)[0]+": "+T[b][1]+" "+pos[2]+", "+arc(c)[0]+": "+T[c][2];
};
function tarotDeep(id){
 const i=TAROT.deck.indexOf(id),card=arc(id),T=TAROT_POS[S.lang][id];
 return card[0]+" ("+card[1]+"). "+T[Math.max(0,i)]+" "+T[3];
}
function tarotChips(){
 const M=mej(),used=TAROT.used||(TAROT.used=[]);
 return [...TAROT.deck.map((id,i)=>["deep"+i,M.deep+arc(id)[0]]),["today",M.today],["relate",M.relate]].filter(([k])=>!used.includes(k));
}
function tarotAnswer(key){
 const es=S.lang==="es",[a,b,c]=TAROT.deck;
 if(key.startsWith("deep"))return tarotDeep(TAROT.deck[+key.slice(4)]);
 if(key==="today")return (es?"Para hoy, ":"For today, ")+arc(c)[0]+": "+TAROT_POS[S.lang][c][2]+(es?" Si te queda resto, ":" If you have energy left, ")+arc(a)[3]+".";
 return es?arc(a)[0]+" pone sobre la mesa el tema de "+arc(a)[1]+"; "+arc(b)[0]+" le suma "+arc(b)[1]+"; "+arc(c)[0]+" propone llevarlo hacia "+arc(c)[1]+". ¿Dónde reconoces esos tres temas en lo que te pasa?":arc(a)[0]+" brings up "+arc(a)[1]+"; "+arc(b)[0]+" adds "+arc(b)[1]+"; "+arc(c)[0]+" suggests taking it towards "+arc(c)[1]+". Where do you recognise those three themes in your situation?";
}
function showCrisis(){
 const layout=document.querySelector(".tarot-layout");if(!layout)return;
 TAROT.question="";TAROT.messages=[];
 layout.insertAdjacentHTML("beforebegin",crisisHtml(true));layout.hidden=true;
 const box=document.querySelector(".crisis");box.focus();
 box.querySelector("[data-crisis-back]").onclick=()=>{shuffleTarot();renderTarot()};
}
renderTarot=function(){
 if(!TAROT.deck.length)shuffleTarot();
 const X=xp(),M=mej(),complete=TAROT.open.every(Boolean);
 const cards=TAROT.deck.map((id,i)=>'<div class="deck-slot"><span>'+esc(X.positions[i])+'</span><button class="tarot-card'+(TAROT.open[i]?' revealed':'')+'" data-card="'+i+'" type="button" aria-label="'+esc(TAROT.open[i]?arc(id)[0]:X.flip+' '+(i+1))+'" '+(TAROT.open[i]?"disabled":"")+'><div class="card-back">'+svgMark(10)+'<span>CP</span></div><div class="card-face"><small>'+String(id).padStart(2,"0")+'</small>'+svgMark(id)+'<strong>'+esc(arc(id)[0])+'</strong><em>'+esc(arc(id)[1])+'</em></div></button></div>').join("");
 const log='<p class="chat-guide">'+esc(complete?tarotResponse(TAROT.question):X.revealHint)+'</p>'+TAROT.messages.map(m=>'<p class="'+(m.user?"chat-user":"chat-guide")+'">'+esc(m.text)+'</p>').join("");
 const chips=complete?'<div class="tarot-chips" role="group" aria-label="'+esc(M.ask)+'">'+tarotChips().map(([k,t])=>'<button type="button" data-chip="'+k+'">'+esc(t)+'</button>').join("")+'</div>':'';
 xShell(X.tarot,X.intro,'<div class="tarot-layout"><section><label class="xfield">'+esc(X.q)+'<input id="tarot-question" type="text" maxlength="200" value="'+esc(TAROT.question)+'" placeholder="'+esc(X.ph)+'"></label><div class="deck">'+cards+'</div><button class="btn ghost" id="shuffle">'+esc(X.shuffle)+'</button>'+(complete?' <button type="button" class="link share-btn" id="share-tarot">'+esc(M.shareSpread)+'</button><p class="share-status" role="status"></p>':'')+'</section><section class="guide-panel"><h2>'+esc(M.ask)+'</h2><p class="xstatus">'+esc(X.label)+'</p><div id="tarot-chat" class="chatlog" aria-live="polite">'+log+'</div>'+chips+'<details class="tarot-free"><summary>'+esc(M.other)+'</summary><form id="tarot-chat-form"><label class="sr" for="tarot-follow">'+esc(X.chatPh)+'</label><input id="tarot-follow" type="text" maxlength="200" placeholder="'+esc(X.chatPh)+'" '+(complete?"":"disabled")+'><button class="btn" '+(complete?"":"disabled")+'>'+esc(X.send)+'</button></form></details></section></div>');
 const question=document.getElementById("tarot-question");
 question.oninput=e=>TAROT.question=e.target.value.slice(0,200);
 question.onchange=()=>{if(isCrisis(TAROT.question))showCrisis();else if(TAROT.open.every(Boolean))renderTarot()};
 document.querySelectorAll("[data-card]").forEach(btn=>btn.onclick=()=>{
  if(isCrisis(TAROT.question)){showCrisis();return}
  const idx=+btn.dataset.card;TAROT.open[idx]=true;btn.classList.add("revealed");btn.disabled=true;btn.setAttribute("aria-label",arc(TAROT.deck[idx])[0]);
  if(TAROT.open.every(Boolean))setTimeout(()=>{if(document.querySelector("#tarot-chat-form")&&!document.querySelector(".crisis")){renderTarot();if(innerWidth<820)document.querySelector(".guide-panel").scrollIntoView({behavior:reduceMotion()?"instant":"smooth"})}},reduceMotion()?0:430);
 });
 document.getElementById("shuffle").onclick=()=>{shuffleTarot();renderTarot()};
 const say=(user,text)=>{TAROT.messages.push({user:true,text:user},{user:false,text});if(TAROT.messages.length>12)TAROT.messages.splice(0,2);renderTarot();const c=document.getElementById("tarot-chat");c.scrollTop=c.scrollHeight};
 document.querySelectorAll("[data-chip]").forEach(b=>b.onclick=()=>{const key=b.dataset.chip;(TAROT.used||(TAROT.used=[])).push(key);say(b.textContent,tarotAnswer(key));(document.querySelector("[data-chip]")||document.getElementById("tarot-chat")).focus?.({preventScroll:true})});
 document.getElementById("tarot-chat-form").onsubmit=e=>{
  e.preventDefault();if(!TAROT.open.every(Boolean))return;
  const v=document.getElementById("tarot-follow").value.trim();if(!v)return;
  if(isCrisis(v)){showCrisis();return}
  say(v,tarotResponse(v));document.querySelector(".tarot-free").open=true;document.getElementById("tarot-follow").focus({preventScroll:true});
 };
 const share=document.getElementById("share-tarot");
 if(share)share.onclick=()=>shareImage("tarot",drawSpread,share.nextElementSibling);
 if(isCrisis(TAROT.question))showCrisis();
};
ROUTES.tarot=renderTarot;

/* ── Hora de nacimiento: Sol y Luna exactos ──────────────────────── */
const BIRTH=(()=>{try{const v=JSON.parse(store("cp_time")||"null");if(v&&/^\d\d:\d\d$/.test(v.time))return {time:v.time,tz:String(v.tz)}}catch(e){}return {time:"",tz:""}})();
const deviceZone=()=>Intl.DateTimeFormat().resolvedOptions().timeZone||"UTC";
function zoneOffset(ts,tz){
 const v={};new Intl.DateTimeFormat("en-US",{timeZone:tz,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric"}).formatToParts(ts).forEach(x=>v[x.type]=+x.value);
 return Date.UTC(v.year,v.month-1,v.day,v.hour%24,v.minute,v.second)-ts;
}
function natalAt(date,time,tz){
 const [y,m,d]=date,[h,min]=time.split(":").map(Number),local=Date.UTC(y,m-1,d,h,min);
 let utc=local-zoneOffset(local,tz);utc=local-zoneOffset(utc,tz);
 const u=new Date(utc),j=Cielo.jd(u.getUTCFullYear(),u.getUTCMonth()+1,u.getUTCDate(),u.getUTCHours(),u.getUTCMinutes());
 const sun=Cielo.sunLon(j,null),moon=Cielo.moonLon(j,MC);
 return {sun:{lon:sun,sign:Cielo.signOf(sun)},moon:{lon:moon,sign:Cielo.signOf(moon)},moonAlt:null,sunCusp:false};
}
/* Ejecuta una función usando la hora propia cuando se trata de la fecha propia. */
function withBirth(fn){
 if(!BIRTH.time||!S.date)return fn();
 const base=Cielo.natalNoTime,own=String(S.date);
 Cielo.natalNoTime=(d,mc,sc)=>String(d)===own?natalAt(d,BIRTH.time,BIRTH.tz||deviceZone()):base(d,mc,sc);
 try{return fn()}finally{Cielo.natalNoTime=base}
}
function zoneOptions(selected){
 let zones;try{zones=Intl.supportedValuesOf("timeZone")}catch(e){zones=[deviceZone()]}
 if(!zones.includes(selected))zones=[selected,...zones];
 return zones.map(z=>'<option'+(z===selected?" selected":"")+' value="'+esc(z)+'">'+esc(z.replace(/_/g," "))+'</option>').join("");
}
function timeFields(prefix,time,tz){
 const M=mej();
 return '<details class="birth-time"'+(time?" open":"")+'><summary>'+esc(M.timeAdd)+'</summary><label class="xfield">'+esc(M.time)+'<input type="time" id="'+prefix+'time" value="'+esc(time)+'"></label><label class="xfield">'+esc(M.zone)+'<select id="'+prefix+'zone">'+zoneOptions(tz||deviceZone())+'</select></label><p>'+esc(M.timeHelp)+'</p></details>';
}
const instrumentV6=updateInstrument;
updateInstrument=function(first){
 const r=readDate();
 if(!r.ok||!BIRTH.time){instrumentV6(first);skyShare(r.ok);return}
 const base=Cielo.natalNoTime,real=natalAt(r.v,BIRTH.time,BIRTH.tz||deviceZone());
 Cielo.natalNoTime=()=>real;
 try{instrumentV6(first)}finally{Cielo.natalNoTime=base}
 document.getElementById("instNote").textContent=mej().timeNote;
 skyShare(true);
};
function skyShare(show){
 const inst=document.querySelector("#observatory .inst");if(!inst)return;
 let box=inst.querySelector(".sky-share");
 if(!box){box=document.createElement("div");box.className="sky-share";box.innerHTML='<button type="button" class="link share-btn">'+esc(mej().shareSky)+'</button><p class="share-status" role="status"></p>';inst.append(box);box.firstChild.onclick=()=>shareImage("cielo",drawSky,box.lastChild)}
 box.hidden=!show;
}
const reportV6=renderReport;
renderReport=function(){
 withBirth(reportV6);
 const view=document.getElementById("view"),banner=view.querySelector(".report-banner");if(!banner)return;
 if(BIRTH.time)view.querySelectorAll(".nt").forEach(n=>{if(n.textContent===A().ui.moon_note_approx)n.textContent=mej().timeNote});
 if(isCrisis(S.extra.question))banner.insertAdjacentHTML("beforebegin",crisisHtml(false));
 view.querySelector(".report-actions").insertAdjacentHTML("afterend",keepHtml());bindKeep();
};
ROUTES.informe=renderReport;
const extrasV6=renderExtras;
renderExtras=function(){
 extrasV6();const q=document.getElementById("xq");
 q.addEventListener("change",()=>{document.querySelector("#view .crisis")?.remove();if(isCrisis(q.value))q.closest(".field").insertAdjacentHTML("afterend",crisisHtml(false))});
};

/* ── Guardar el progreso (solo si la persona lo pide) ─────────────── */
const KEPT=["cp_date","cp_ans","cp_depth","cp_time"];
let keeping=false;
try{
 const saved=JSON.parse(localStorage.getItem("cp_saved")||"null");
 if(saved){keeping=true;if(!store("cp_date"))KEPT.forEach(k=>{if(saved[k]!=null)sessionStorage.setItem(k,saved[k])});
  const t=JSON.parse(store("cp_time")||"null");if(t){BIRTH.time=t.time;BIRTH.tz=t.tz}}
}catch(e){}
function persist(){
 try{
  if(!keeping){localStorage.removeItem("cp_saved");return}
  localStorage.setItem("cp_saved",JSON.stringify(Object.fromEntries(KEPT.map(k=>[k,sessionStorage.getItem(k)]))));
 }catch(e){}
}
const storeV6=store;
store=function(k,v){const out=storeV6(k,v);if(v!==undefined&&keeping)persist();return out};
function keepHtml(){const M=mej();return '<div class="keep"><label><input type="checkbox" data-keep'+(keeping?" checked":"")+'> <span>'+esc(M.keep)+'</span></label><small>'+esc(M.keepNote)+'</small></div>'}
function bindKeep(){document.querySelectorAll("[data-keep]").forEach(c=>c.onchange=()=>{keeping=c.checked;persist();renderFoot()})}
const footV6=renderFoot;
renderFoot=function(){
 footV6();const foot=document.getElementById("foot"),clear=document.getElementById("clear-data");
 if(keeping)clear.insertAdjacentHTML("beforebegin",'<p>'+esc(mej().kept)+'</p>');
 const erase=clear.onclick;
 clear.onclick=()=>{const ask=window.confirm;let yes=false;window.confirm=m=>(yes=ask.call(window,m));
  try{erase()}finally{window.confirm=ask}
  if(yes){keeping=false;BIRTH.time=BIRTH.tz="";try{localStorage.removeItem("cp_saved");sessionStorage.removeItem("cp_time")}catch(e){}route(true)}};
};

/* ── Test: avanzar al tocar ───────────────────────────────────────── */
let advance=0;
const testV6=renderTest;
renderTest=function(){
 clearTimeout(advance);testV6();
 const view=document.getElementById("view"),next=document.getElementById("tnext");if(!next)return;
 const index=S.qi;
 /* Solo toques y clics reales: con teclado se sigue usando "Siguiente". */
 view.querySelectorAll(".scale label").forEach(label=>label.addEventListener("click",ev=>{
  if(!ev.detail)return;clearTimeout(advance);
  advance=setTimeout(()=>{if(S.qi===index&&next.isConnected)next.click()},reduceMotion()?60:260);
 }));
 view.querySelector(".tnav").insertAdjacentHTML("afterend",'<p class="tap-hint">'+esc(mej().tap)+'</p>'+keepHtml());bindKeep();
};
ROUTES.test=renderTest;

/* ── Dos cielos ───────────────────────────────────────────────────── */
const relation=(x,y)=>x===y?0:x%2===y%2?1:2;
const PTIME={a:{time:"",tz:""},b:{time:"",tz:""}};
function pairSky(id){
 const date=parseDateISO(PAIR[id+"Date"]);if(!date)return null;
 return PTIME[id].time?natalAt(date,PTIME[id].time,PTIME[id].tz||deviceZone()):skyFor(date,false);
}
const pairV6=renderPair;
renderPair=function(){
 const base=Cielo.natalNoTime;
 /* La hora de cada persona se aplica a su propia fecha, incluso si las dos nacieron el mismo día. */
 const queue=["a","b"].map(id=>({id,date:String(parseDateISO(PAIR[id+"Date"])||"")}));let turn=0;
 Cielo.natalNoTime=(d,mc,sc)=>{const who=queue[turn%2];if(who.date===String(d)){turn++;if(PTIME[who.id].time)return natalAt(d,PTIME[who.id].time,PTIME[who.id].tz||deviceZone())}return base(d,mc,sc)};
 try{pairV6()}finally{Cielo.natalNoTime=base}
 const form=document.getElementById("pair-form");
 form.querySelectorAll(".pair-person").forEach((box,i)=>{
  const id=i?"b":"a";box.insertAdjacentHTML("beforeend",timeFields("p"+id,PTIME[id].time,PTIME[id].tz));
  const time=document.getElementById("p"+id+"time"),zone=document.getElementById("p"+id+"zone");
  time.oninput=zone.onchange=()=>{PTIME[id]={time:time.value,tz:zone.value};PAIR.shown=false;const r=document.getElementById("pair-reading");if(r)r.hidden=true};
 });
 document.getElementById("pair-reset").addEventListener("click",()=>{PTIME.a={time:"",tz:""};PTIME.b={time:"",tz:""};renderPair()});
 const reading=document.querySelector(".shared-reading");if(!reading)return;
 const M=mej(),a=pairSky("a"),b=pairSky("b"),el=s=>signIndex(s.sign)%4,names=[PAIR.aName||xp().a,PAIR.bName||xp().b];
 const rows=[[a.sun,b.sun,M.sunSun,"☉ ☉"],[a.moon,b.moon,M.moonMoon,"☾ ☾"],[a.sun,b.moon,M.sunMoon,"☉ ☾"],[a.moon,b.sun,M.sunMoon,"☾ ☉"]];
 const html=rows.map(([x,y,texts],i)=>{const rel=relation(el(x),el(y));return '<div class="pair-row"><div><strong>'+esc(M.pairRows[i].replace("{a}",names[0]).replace("{b}",names[1]))+'</strong><span>'+esc(signName(x.sign)+" · "+signName(y.sign))+'</span></div><p><em>'+esc(M.rel[rel])+'.</em> '+esc(texts[rel])+'</p></div>'}).join("");
 const combo=[el(a.sun),el(b.sun)].sort().join("-");
 const questions=[M.combo[combo],M.moonQ[relation(el(a.moon),el(b.moon))],xp().pairGoals[relation(el(a.sun),el(b.moon))===2?0:1]];
 reading.querySelector("ol").innerHTML=questions.map(q=>'<li>'+esc(q)+'</li>').join("");
 reading.querySelector("ol").insertAdjacentHTML("beforebegin",'<div class="pair-rows">'+html+'</div>'+[a,b].map((s,i)=>s.moonAlt?'<p class="pair-shift">'+esc(M.moonShift.replace("{n}",names[i]))+'</p>':'').join(""));
 const cta=reading.querySelector(".cta");
 cta.insertAdjacentHTML("beforeend",' <button type="button" class="link share-btn" id="share-pair">'+esc(M.sharePair)+'</button><p class="share-status" role="status"></p>');
 const share=document.getElementById("share-pair");
 share.onclick=()=>shareImage("dos-cielos",ctx=>drawPair(ctx,a,b,names),share.nextElementSibling);
};
ROUTES.pareja=renderPair;

/* ── Juegos ───────────────────────────────────────────────────────── */
const today=()=>{const d=new Date();return d.getFullYear()+"-"+pad2(d.getMonth()+1)+"-"+pad2(d.getDate())};
function makeDaily(){
 const day=today();let seed=Number(day.replace(/-/g,""));
 const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 const mix=list=>{for(let i=list.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[list[i],list[j]]=[list[j],list[i]]}return list};
 const all=()=>Array.from({length:12},(_,i)=>i);
 TRIVIA={questions:mix(all()).slice(0,8).map((sign,j)=>({sign,type:j%2,options:mix(j%2?[sign,...mix(all().filter(x=>x!==sign)).slice(0,3)]:[0,1,2,3])})),index:0,answer:null,score:0,daily:day};
}
const dailyBest=()=>{const [d,s]=String(pstore("cp_daily")||"").split("|");return d===today()?Number(s):null};
const triviaV6=renderTrivia;
renderTrivia=function(){
 triviaV6();
 if(TRIVIA.daily&&TRIVIA.index>=TRIVIA.questions.length){
  if(TRIVIA.score>(dailyBest()??-1))pstore("cp_daily",TRIVIA.daily+"|"+TRIVIA.score);
  const again=document.getElementById("trivia-reset");again.onclick=()=>{makeDaily();renderTrivia()};
  again.insertAdjacentHTML("beforebegin",'<p>'+esc(mej().dailyBest)+dailyBest()+' / 8</p>');
 }
};
ROUTES.reto=renderTrivia;
const gamesV6=renderGames;
renderGames=function(){
 gamesV6();const M=mej(),score=dailyBest(),grid=document.querySelector(".games-grid");
 grid.insertAdjacentHTML("afterend",'<div class="game-card daily-card"><h2>'+esc(M.daily)+'</h2><p>'+esc(M.dailySub)+(score===null?"":" "+esc(M.dailyBest)+score+" / 8.")+'</p><button type="button" class="btn" id="daily">'+esc(xp().start)+'</button></div>');
 document.getElementById("daily").onclick=()=>{makeDaily();go("reto")};
 /* El reto libre empieza de cero si venías del diario. */
 grid.querySelector('a[href="#reto"]').addEventListener("click",()=>{if(TRIVIA.daily)makeTrivia()});
};
ROUTES.juegos=renderGames;
const memoryV6=renderMemory;
renderMemory=function(){
 memoryV6();
 let best=Number(pstore("cp_best"))||0;
 if(MEM.phase==="won"&&MEM.level>best){best=MEM.level;pstore("cp_best",String(best))}
 if(best)document.querySelector(".memory-card .xstatus").insertAdjacentHTML("beforeend",' <span class="best">'+esc(mej().best)+best+'</span>');
};
ROUTES.memoria=renderMemory;

/* ── Observatorio y signos ────────────────────────────────────────── */
const homeV6=renderHome;
renderHome=function(){
 homeV6();
 const form=document.getElementById("dform");
 form.querySelector(".cta-row").insertAdjacentHTML("beforebegin",timeFields("birth",BIRTH.time,BIRTH.tz));
 const time=document.getElementById("birthtime"),zone=document.getElementById("birthzone");
 time.oninput=zone.onchange=()=>{BIRTH.time=time.value;BIRTH.tz=time.value?zone.value:"";store("cp_time",JSON.stringify(BIRTH));updateInstrument()};
 updateInstrument(true);
 const reading=document.getElementById("sign-reading");
 if(reading){
  const box=document.createElement("div");box.className="sign-share";box.innerHTML='<button type="button" class="link share-btn">'+esc(mej().shareSign)+'</button><p class="share-status" role="status"></p>';
  reading.after(box);
  box.firstChild.onclick=async()=>{
   const url=new URL(location.href);url.searchParams.set("sign",selectedSign);url.hash="";
   try{if(navigator.share)await navigator.share({title:"Velo Violeta",url:url.href});else{await navigator.clipboard.writeText(url.href);box.lastChild.textContent=mej().copied}}
   catch(e){if(e.name!=="AbortError")box.lastChild.textContent=url.href}
  };
 }
};
ROUTES.inicio=renderHome;

/* ── Imágenes para historias (1080 × 1920) ────────────────────────── */
function paintBack(c){
 const g=c.createLinearGradient(0,0,0,1920);g.addColorStop(0,"#0d091e");g.addColorStop(.5,"#2b1a4d");g.addColorStop(1,"#080615");c.fillStyle=g;c.fillRect(0,0,1080,1920);
 let seed=77;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 for(let i=0;i<260;i++){c.fillStyle="rgba(232,226,255,"+(.12+rnd()*.55)+")";c.beginPath();c.arc(rnd()*1080,rnd()*1920,.6+rnd()*1.9,0,7);c.fill()}
 text(c,"Velo Violeta",540,150,54,"#f0c99b");
}
function text(c,value,x,y,size,color,max=940,line=size*1.25){
 c.fillStyle=color;c.textAlign="center";c.font="400 "+size+"px Literata, Georgia, serif";
 const lines=[];let current="";
 for(const word of String(value).split(" ")){const test=current?current+" "+word:word;if(c.measureText(test).width>max&&current){lines.push(current);current=word}else current=test}
 lines.push(current);lines.forEach((l,i)=>c.fillText(l,x,y+i*line,max));return y+lines.length*line;
}
function glyph(c,d,x,y,size,color,width=1.4){
 c.save();c.translate(x-size/2,y-size/2);c.scale(size/24,size/24);c.strokeStyle=color;c.lineWidth=width;c.lineCap=c.lineJoin="round";c.stroke(new Path2D(d));c.restore();
}
function ring(c,x,y,r,color,width){c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.arc(x,y,r,0,7);c.stroke()}
function drawSky(c){
 const r=readDate(),sky=BIRTH.time?natalAt(r.v,BIRTH.time,BIRTH.tz||deviceZone()):skyFor(r.v,false),sun=signIndex(sky.sun.sign);
 const cx=540,cy=800,turn=-(sun*30+15);
 const at=(deg,rad)=>[cx+Math.sin(deg*Math.PI/180)*rad,cy-Math.cos(deg*Math.PI/180)*rad];
 ring(c,cx,cy,430,"#d9ac78",14);ring(c,cx,cy,350,"#d9ac7866",2);ring(c,cx,cy,250,"#d9ac7840",2);
 for(let i=0;i<12;i++){
  const [x1,y1]=at(i*30+turn,350),[x2,y2]=at(i*30+turn,422);c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.strokeStyle="#d9ac7866";c.lineWidth=2;c.stroke();
  const [x,y]=at(i*30+15+turn,386);glyph(c,SIGN_PATHS[i],x,y,50,i===sun?"#ffd58b":"#cdc3e0");
 }
 for(const [lon,rad,color] of [[sky.sun.lon,250,"#f0c99b"],[sky.moon.lon,175,"#e4ecff"]]){const [x,y]=at(lon+turn,rad);c.shadowColor=color;c.shadowBlur=40;c.fillStyle=color;c.beginPath();c.arc(x,y,24,0,7);c.fill();c.shadowBlur=0}
 glyph(c,SIGN_PATHS[sun],cx,cy,130,"#fff1df",1);
 text(c,(S.lang==="es"?"Sol en ":"Sun in ")+signName(sky.sun.sign),540,1420,84,"#fff1df");
 text(c,(S.lang==="es"?"Luna en ":"Moon in ")+signName(sky.moon.sign),540,1530,60,"#d5c6f2");
 if(sky.moonAlt)text(c,fmt(p().moonChange,{a:signName(sky.moonAlt.from),b:signName(sky.moonAlt.to)}),540,1630,32,"#bcaecb");
}
function drawSpread(c){
 const positions=xp().positions;
 TAROT.deck.forEach((id,i)=>{
  const y=250+i*520;
  c.fillStyle="#f3e3bd";c.strokeStyle="#b98c62";c.lineWidth=8;c.beginPath();c.roundRect(110,y,300,450,22);c.fill();c.stroke();
  c.lineWidth=2;c.strokeRect(132,y+22,256,406);
  glyph(c,xIcons[id],260,y+225,170,"#3a2948",.9);
  text(c,positions[i],725,y+150,38,"#d5c6f2",540);
  const after=text(c,arc(id)[0],725,y+235,66,"#fff1df",540);
  text(c,arc(id)[1],725,after+20,42,"#f0c99b",540);
 });
}
function drawPair(c,a,b,names){
 const el=s=>signIndex(s.sign)%4;
 [[a,names[0],300],[b,names[1],780]].forEach(([sky,name,x])=>{
  ring(c,x,640,230,"#d9ac78",8);ring(c,x,640,198,"#d9ac7855",2);
  glyph(c,SIGN_PATHS[signIndex(sky.sun.sign)],x,640,180,"#fff1df",1);
  text(c,name,x,970,54,"#f0c99b",420);
  text(c,p().sun+": "+signName(sky.sun.sign),x,1060,40,"#fff1df",420);
  text(c,p().moon+": "+signName(sky.moon.sign),x,1125,40,"#d5c6f2",420);
 });
 const after=text(c,ELEMENT_NAMES[S.lang][el(a.sun)]+(S.lang==="es"?" y ":" and ")+ELEMENT_NAMES[S.lang][el(b.sun)],540,1360,82,"#fff1df");
 text(c,mej().combo[[el(a.sun),el(b.sun)].sort().join("-")],540,after+70,44,"#d5c6f2",860,64);
}
async function shareImage(name,draw,status){
 try{
  await document.fonts.load("400 60px Literata").catch(()=>{});
  const canvas=document.createElement("canvas");canvas.width=1080;canvas.height=1920;const c=canvas.getContext("2d");
  paintBack(c);draw(c);
  text(c,S.lang==="es"?"Lectura simbólica, para reflexionar y compartir":"A symbolic reading, to reflect on and share",540,1840,30,"#bcaecb");
  const blob=await new Promise((ok,no)=>canvas.toBlob(b=>b?ok(b):no(Error("canvas")),"image/png"));
  const file=new File([blob],"velo-violeta-"+name+".png",{type:"image/png"});
  if(navigator.canShare?.({files:[file]})){await navigator.share({files:[file]});return}
  const url=URL.createObjectURL(blob),link=document.createElement("a");link.href=url;link.download=file.name;link.click();setTimeout(()=>URL.revokeObjectURL(url),4000);
  if(status)status.textContent=mej().saved;
 }catch(e){if(e.name!=="AbortError"&&status)status.textContent=mej().shareFail}
}
