/* Experiencias simbólicas, enteramente locales. No se presenta como IA ni adivinación. */
const EXP={
es:{
 title:"El observatorio interactivo",lead:"Elige una experiencia para jugar, reflexionar o explorar una lectura simbólica.",
 tarot:"Tarot en tiempo real",tarotSub:"Elige tres cartas y conversa con una guía automática que combina sus significados.",pair:"Dos cielos",pairSub:"Compara el Sol y la Luna de dos fechas y descubre preguntas para compartir.",games:"Juegos del cielo",gamesSub:"Pon a prueba tus conocimientos del zodiaco y tu memoria visual.",open:"Abrir",back:"Volver a experiencias",home:"Inicio",nav:"Experiencias",label:"Guía de cartas por reglas",intro:"Escribe qué te gustaría explorar y elige tres cartas. El orden de las cartas es aleatorio; la guía combina textos y reglas, no una IA ni una predicción.",q:"Tu pregunta (opcional)",ph:"¿Qué me gustaría comprender hoy?",shuffle:"Barajar otra vez",flip:"Revelar carta",positions:["Situación","Otra perspectiva","Un paso posible"],chatTitle:"Conversar con las cartas",chatPh:"Escribe una pregunta sobre esta tirada",send:"Enviar",revealHint:"Revela las tres cartas para continuar la lectura.",introChat:"Soy una guía automática de esta tirada. Podemos explorar relaciones, trabajo, decisiones o cómo te sientes. No conozco tu vida ni predigo el futuro.",empty:"Escribe una pregunta para continuar.",
 noAdvice:"Las cartas no pueden aconsejarte sobre salud, dinero, asuntos legales o decisiones de riesgo. Busca orientación fiable de un profesional. Si quieres, podemos usar la tirada solo para reflexionar sobre tus valores y preguntas.",common:"La lectura es una propuesta simbólica, no una prueba de compatibilidad ni una predicción.",
 a:"Persona A",b:"Persona B",name:"Nombre (opcional)",date:"Fecha de nacimiento",compare:"Comparar los dos cielos",dateErr:"Revisa las dos fechas. Deben estar entre 1900 y hoy.",same:"Sus signos solares comparten un elemento simbólico.",support:"Los elementos de sus signos solares se suelen asociar como complementarios en la tradición astrológica.",different:"Sus signos solares se asocian con elementos diferentes.",pairTitle:"Una lectura para compartir",pairNote:"Sin hora de nacimiento, las posiciones de la Luna son estimaciones al mediodía UTC. No indican si una relación tendrá éxito.",pairGoals:["¿Qué hace que cada uno se sienta escuchado?","¿En qué cosas prefieren acordar un ritmo común y en qué otras necesitan autonomía?","Elijan una conversación breve para entender mejor las preferencias del otro."],
 trivia:"Reto zodiacal",memory:"Memoria estelar",triviaSub:"Adivina el signo a partir de su elemento o símbolo.",memorySub:"Memoriza una secuencia de estrellas y repítela.",start:"Empezar",next:"Siguiente",correct:"¡Correcto!",wrong:"La respuesta era",score:"Aciertos",again:"Jugar otra vez",elementQuestion:"¿A qué elemento pertenece",glyphQuestion:"¿Qué signo representa este símbolo?",memoryShow:"Observa el orden de las estrellas numeradas.",hide:"Ya lo memoricé",tap:"Pulsa las estrellas en el mismo orden.",pattern:"Mostrar patrón",win:"¡Secuencia completa!",lose:"Esa no era la siguiente estrella. Vuelve a intentarlo.",level:"Nivel",newRound:"Nueva secuencia",star:"Estrella",symbolic:"Experiencias recreativas. Los diagramas son ilustraciones y las interpretaciones son simbólicas."
},
en:{
 title:"The interactive observatory",lead:"Choose an experience to play, reflect or explore a symbolic reading.",
 tarot:"Live tarot",tarotSub:"Choose three cards and talk with an automatic guide that combines their meanings.",pair:"Two skies",pairSub:"Compare the Sun and Moon from two dates and explore questions to share.",games:"Sky games",gamesSub:"Test your zodiac knowledge and visual memory.",open:"Open",back:"Back to experiences",home:"Home",nav:"Experiences",label:"Rule-based card guide",intro:"Write what you would like to explore and choose three cards. The card order is random; the guide combines texts and rules, not AI or a prediction.",q:"Your question (optional)",ph:"What would I like to understand today?",shuffle:"Shuffle again",flip:"Reveal card",positions:["Situation","Another perspective","A possible step"],chatTitle:"Talk with the cards",chatPh:"Ask about this spread",send:"Send",revealHint:"Reveal all three cards to continue your reading.",introChat:"I am an automatic guide for this spread. We can explore relationships, work, choices or how you feel. I do not know your life or predict the future.",empty:"Write a question to continue.",
 noAdvice:"Cards cannot advise on health, money, legal matters or risky decisions. Seek reliable professional guidance. We can use the spread only to reflect on values and questions.",common:"This reading is symbolic, not a compatibility assessment or prediction.",
 a:"Person A",b:"Person B",name:"Name (optional)",date:"Birth date",compare:"Compare the two skies",dateErr:"Check both dates. They must be between 1900 and today.",same:"Your Sun signs share a symbolic element.",support:"Your Sun sign elements are traditionally associated as complementary.",different:"Your Sun signs are associated with different elements.",pairTitle:"A reading to share",pairNote:"Without birth times, Moon positions are estimates at noon UTC. They do not indicate whether a relationship will succeed.",pairGoals:["What makes each of you feel heard?","Where would you like to agree on a shared rhythm, and where do you need independence?","Choose a short conversation to understand each other's preferences."],
 trivia:"Zodiac challenge",memory:"Stellar memory",triviaSub:"Guess a sign's element or identify its symbol.",memorySub:"Memorize a sequence of stars and repeat it.",start:"Start",next:"Next",correct:"Correct!",wrong:"The answer was",score:"Correct answers",again:"Play again",elementQuestion:"What element is associated with",glyphQuestion:"Which sign does this symbol represent?",memoryShow:"Study the order of the numbered stars.",hide:"I've memorized it",tap:"Tap the stars in the same order.",pattern:"Show pattern",win:"Sequence complete!",lose:"That wasn't the next star. Try again.",level:"Level",newRound:"New sequence",star:"Star",symbolic:"Recreational experiences. The diagrams are illustrations and interpretations are symbolic."
}};
function xp(){return EXP[S.lang]}
const ARCANA=[
 [["El Loco","inicios","mirar lo desconocido con curiosidad","prueba algo pequeño sin comprometerte de más"],["The Fool","beginnings","approach the unknown with curiosity","try something small without overcommitting"]],
 [["El Mago","recursos","reconocer las herramientas que ya tienes","elige una herramienta y dedica diez minutos a utilizarla"],["The Magician","resources","recognize the tools you already have","choose one tool and spend ten minutes using it"]],
 [["La Sacerdotisa","escucha","reservar espacio para preguntas sin respuesta","escribe lo que sabes y lo que aún no sabes"],["The High Priestess","listening","leave room for unanswered questions","write down what you know and what you do not"]],
 [["La Emperatriz","creatividad","cuidar lo que quieres que crezca","reserva un rato para crear o descansar"],["The Empress","creativity","nurture what you want to grow","make time to create or rest"]],
 [["El Emperador","estructura","observar qué límites te ayudan","organiza una tarea en dos pasos claros"],["The Emperor","structure","notice which boundaries help you","organize one task into two clear steps"]],
 [["El Hierofante","tradición","distinguir las ideas heredadas de las elegidas","identifica una costumbre que quieras conservar"],["The Hierophant","tradition","distinguish inherited from chosen ideas","identify one tradition you wish to keep"]],
 [["Los Enamorados","elección","preguntarte qué valores deben guiar una decisión","escribe dos opciones y qué valor expresa cada una"],["The Lovers","choice","ask which values should guide a decision","write two options and the value each expresses"]],
 [["El Carro","dirección","definir un destino sin apresurarte","elige el siguiente paso verificable"],["The Chariot","direction","define a direction without rushing","choose the next verifiable step"]],
 [["La Fuerza","paciencia","responder con firmeza amable","haz una pausa antes de una conversación difícil"],["Strength","patience","respond with gentle firmness","pause before a difficult conversation"]],
 [["El Ermitaño","quietud","darte permiso de pensar sin ruido","busca diez minutos de silencio"],["The Hermit","quiet","make room to think without noise","find ten minutes of quiet"]],
 [["La Rueda","cambio","aceptar que algunas cosas no dependen de ti","separa lo que puedes hacer de lo que no controlas"],["Wheel of Fortune","change","accept that some things are outside your control","separate what you can do from what you cannot control"]],
 [["La Justicia","equilibrio","contrastar lo que sientes con los hechos","escribe una razón a favor y otra en contra"],["Justice","balance","compare how you feel with the available facts","write one reason for and one against"]],
 [["El Colgado","perspectiva","mirar la situación desde otro ángulo","describe cómo podría verla otra persona"],["The Hanged Man","perspective","look at the situation from another angle","describe how another person might see it"]],
 [["La Muerte","transformación","considerar qué hábito ya no te sirve","elige algo pequeño que quieras dejar atrás"],["Death","transformation","consider what habit no longer serves you","choose something small to leave behind"]],
 [["La Templanza","moderación","combinar descanso y actividad sin extremos","ajusta una rutina para que sea más sostenible"],["Temperance","moderation","combine rest and activity without extremes","adjust a routine to be more sustainable"]],
 [["El Diablo","apegos","examinar qué compromisos se sienten rígidos","pregúntate qué límite te daría libertad"],["The Devil","attachments","examine what commitments feel inflexible","ask what boundary would give you freedom"]],
 [["La Torre","revisión","imaginar una alternativa cuando un plan cambia","prepara una opción reversible"],["The Tower","reassessment","imagine an alternative when plans change","prepare a reversible option"]],
 [["La Estrella","esperanza","recordar una posibilidad que te entusiasma","anota una pequeña señal de progreso"],["The Star","hope","remember a possibility that feels exciting","record a small sign of progress"]],
 [["La Luna","incertidumbre","dar espacio a la duda sin convertirla en certeza","anota qué información te falta"],["The Moon","uncertainty","make room for doubt without turning it into certainty","write down what information is missing"]],
 [["El Sol","claridad","reconocer algo que disfrutas sin complicarlo","elige una actividad que te haga bien"],["The Sun","clarity","recognize something you enjoy without overcomplicating it","choose an activity that feels good"]],
 [["El Juicio","balance","revisar qué aprendiste sin castigarte","escribe una lección de una situación reciente"],["Judgement","reflection","review what you learned without punishing yourself","write a lesson from a recent situation"]],
 [["El Mundo","integración","reconocer aquello que ya has completado","celebra un pequeño logro concreto"],["The World","integration","recognize what you have already completed","celebrate one specific small achievement"]]
];
const xIcons=[
 "M12 3L14 10L21 12L14 14L12 21L10 14L3 12L10 10Z",
 "M2 10H22M4 6H20M6 14H18M9 18H15",
 "M15 3a9 9 0 1 0 6 14a8 8 0 0 1-6-14Z",
 "M12 21V10M12 14C4 13 3 6 4 3C10 5 12 7 12 14M12 13C20 12 21 7 20 3C14 5 12 7 12 13",
 "M3 9L7 16L12 5L17 16L21 9V19H3Z",
 "M3 9H21M5 9V20M19 9V20M2 20H22M1 9L12 3L23 9",
 "M12 20L3 11C-2 4 8 0 12 8C16 0 26 4 21 11Z",
 "M3 20L12 3L21 20M7 14H17",
 "M2 12C2 2 22 2 22 12S2 22 2 12ZM12 4V20",
 "M12 3V21M7 7L12 3L17 7M6 20H18",
 "M12 3a9 9 0 1 1 0 18a9 9 0 1 1 0-18M12 3V21M3 12H21",
 "M12 3V20M4 20H20M3 8H21M5 8L2 14H8ZM19 8L16 14H22Z",
 "M4 3H20M12 3V8L7 14L12 19L17 14L12 8",
 "M3 20L12 4L21 20M6 15H18",
 "M3 12Q7 2 12 12T21 12Q17 22 12 12T3 12",
 "M5 4L12 10L19 4M5 20L12 14L19 20M12 10V14",
 "M5 21V4H19V21M9 9L15 13L11 18",
 "M12 2L15 9L22 9L17 14L19 21L12 17L5 21L7 14L2 9L9 9Z",
 "M15 3a9 9 0 1 0 6 14a8 8 0 0 1-6-14ZM2 21H22",
 "M12 6a6 6 0 1 1 0 12a6 6 0 1 1 0-12M12 1V4M12 20V23M1 12H4M20 12H23M4 4L6 6M18 18L20 20M4 20L6 18M18 6L20 4",
 "M4 6L12 2L20 6V18L12 22L4 18ZM8 12L11 15L17 9",
 "M12 2a10 10 0 1 1 0 20a10 10 0 1 1 0-20M2 12H22M12 2Q3 12 12 22Q21 12 12 2"
];
function svgMark(i){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width=".95" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+xIcons[i]+'"/></svg>'}
function randomArray(n){const a=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function xShell(title,lead,body){
 const X=xp();
 document.getElementById("view").innerHTML='<div class="band experience"><div class="wrap"><a class="xback" href="#experiencias">'+esc(X.back)+'</a><h1 class="display x-title" id="h1" tabindex="-1">'+esc(title)+'</h1><p class="lead">'+esc(lead)+'</p>'+body+'<p class="xdisclaimer">'+esc(X.symbolic)+'</p></div></div>';
}
function experienceCards(){
 const X=xp(),links=[["tarot",X.tarot,X.tarotSub,17],["pareja",X.pair,X.pairSub,6],["juegos",X.games,X.gamesSub,10]];
 return '<div class="xgrid">'+links.map(([id,title,body,icon])=>'<a class="xcard" href="#'+id+'"><span class="xicon">'+svgMark(icon)+'</span><h3>'+esc(title)+'</h3><p>'+esc(body)+'</p><span class="xlink">'+esc(X.open)+' ↗</span></a>').join("")+'</div>';
}
function renderExperiences(){const X=xp();xShell(X.title,X.lead,experienceCards());const a=document.querySelector(".xback");a.href="#inicio";a.textContent=X.home;}
let TAROT={deck:[],open:[false,false,false],question:"",messages:[]};
function arc(i){return ARCANA[i][S.lang==="es"?0:1]}
function shuffleTarot(){TAROT={deck:randomArray(22).slice(0,3),open:[false,false,false],question:"",messages:[]}}
function tarotResponse(query){
 const X=xp(),es=S.lang==="es",q=query.toLowerCase(),[a,b,c]=TAROT.deck.map(arc);
 if(/salud|medic|diagnos|enferm|me voy a morir|quiero morir|suicid|muerte real|matar|dinero|invert|apuest|deuda|abog|legal|health|medicine|illness|diagnos|suicid|kill|money|invest|bet|loan|lawyer|legal/i.test(q))return X.noAdvice;
 let mentioned=[a,b,c].find(card=>q.includes(card[0].toLowerCase()));
 if(mentioned){return es?mentioned[0]+" se asocia simbólicamente con "+mentioned[1]+". En esta tirada invita a "+mentioned[2]+". Si quieres explorar ese significado, "+mentioned[3]+".":"In this reading, "+mentioned[0]+" is symbolically associated with "+mentioned[1]+". Its invitation is to "+mentioned[2]+". To explore that idea, "+mentioned[3]+"."}
 let focus=es?"la situación que estás explorando":"the situation you are exploring";
 if(/amor|pareja|relaci|víncul|vincul|love|partner|relationship|dating/i.test(q))focus=es?"tus vínculos y las necesidades que puedes comunicar":"your relationships and the needs you can communicate";
 else if(/trabaj|carrera|vocaci|empleo|work|career|job/i.test(q))focus=es?"tu forma de organizar el trabajo y lo que valoras":"how you organize work and what you value";
 else if(/decisi|elegir|cambio|choice|decid|decision|change/i.test(q))focus=es?"las opciones que puedes evaluar antes de elegir":"the options you can evaluate before choosing";
 return es?"Si miramos "+focus+", "+a[0]+" propone "+a[2]+". "+b[0]+" añade otra perspectiva: "+b[2]+". Como invitación concreta, "+c[0]+" sugiere: "+c[3]+". ¿Qué parte de esto te resulta útil hoy?":"Looking at "+focus+", "+a[0]+" invites you to "+a[2]+". "+b[0]+" offers another perspective: "+b[2]+". As a practical invitation, "+c[0]+" suggests you "+c[3]+". Which part feels useful today?";
}
function renderTarot(){
 if(!TAROT.deck.length)shuffleTarot();const X=xp(),complete=TAROT.open.every(Boolean);
 xShell(X.tarot,X.intro,'<div class="tarot-layout"><section><label class="xfield">'+esc(X.q)+'<input id="tarot-question" type="text" maxlength="200" value="'+esc(TAROT.question)+'" placeholder="'+esc(X.ph)+'"></label><div class="deck">'+TAROT.deck.map((id,i)=>'<div class="deck-slot"><span>'+esc(X.positions[i])+'</span><button class="tarot-card'+(TAROT.open[i]?' revealed':'')+'" data-card="'+i+'" type="button" aria-label="'+esc(TAROT.open[i]?arc(id)[0]:X.flip+' '+(i+1))+'" '+(TAROT.open[i]?"disabled":"")+'><div class="card-back">'+svgMark(10)+'<span>CP</span></div><div class="card-face"><small>'+String(id).padStart(2,"0")+'</small>'+svgMark(id)+'<strong>'+esc(arc(id)[0])+'</strong><em>'+esc(arc(id)[1])+'</em></div></button></div>').join("")+'</div><button class="btn ghost" id="shuffle">'+esc(X.shuffle)+'</button></section><section class="guide-panel"><h2>'+esc(X.chatTitle)+'</h2><p class="xstatus">'+esc(X.label)+'</p><div id="tarot-chat" class="chatlog" aria-live="polite"><p class="chat-guide">'+esc(X.introChat)+'</p>'+(!complete?'<p class="chat-guide">'+esc(X.revealHint)+'</p>':'<p class="chat-guide">'+esc(tarotResponse(TAROT.question))+'</p>')+TAROT.messages.map(m=>'<p class="'+(m.user?"chat-user":"chat-guide")+'">'+esc(m.text)+'</p>').join("")+'</div><form id="tarot-chat-form"><label class="sr" for="tarot-follow">'+esc(X.chatPh)+'</label><input id="tarot-follow" type="text" maxlength="200" placeholder="'+esc(X.chatPh)+'" '+(!complete?"disabled":"")+'><button class="btn" '+(!complete?"disabled":"")+'>'+esc(X.send)+'</button></form></section></div>');
 document.getElementById("tarot-question").addEventListener("input",e=>TAROT.question=e.target.value.slice(0,200));
 document.querySelectorAll("[data-card]").forEach(btn=>btn.onclick=()=>{const idx=+btn.dataset.card;TAROT.open[idx]=true;btn.classList.add("revealed");btn.disabled=true;btn.setAttribute("aria-label",arc(TAROT.deck[idx])[0]);if(TAROT.open.every(Boolean)){setTimeout(()=>{if(document.querySelector("#tarot-chat-form")){renderTarot();if(innerWidth<820)document.querySelector(".guide-panel").scrollIntoView({behavior:reduceMotion()?"instant":"smooth"})}},reduceMotion()?0:430)}});
 document.getElementById("shuffle").onclick=()=>{shuffleTarot();renderTarot()};
 document.getElementById("tarot-chat-form").onsubmit=e=>{e.preventDefault();if(!TAROT.open.every(Boolean))return;const v=document.getElementById("tarot-follow").value.trim();if(!v)return;TAROT.messages.push({user:true,text:v},{user:false,text:tarotResponse(v)});if(TAROT.messages.length>12)TAROT.messages.splice(0,2);renderTarot();const c=document.getElementById("tarot-chat");c.scrollTop=c.scrollHeight;document.getElementById("tarot-follow").focus({preventScroll:true})};
}
const ELEMENT_NAMES={es:["Fuego","Tierra","Aire","Agua"],en:["Fire","Earth","Air","Water"]};
let PAIR={aName:"",bName:"",aDate:"",bDate:"",shown:false};
function parseDateISO(val){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(val))return null;
 const d=val.split("-").map(Number);if(!Cielo.validDate(d[0],d[1],d[2])||new Date(d[0],d[1]-1,d[2])>new Date())return null;return d;
}
function signIndex(key){return Object.keys(A().names.signs).indexOf(key)}
function personBox(name,nat){
 const X=xp(),i=signIndex(nat.sun.sign);
 return '<article class="person-result"><div class="sign-orbit"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+SIGN_PATHS[Math.max(0,i)]+'"/></svg></div><h3>'+esc(name)+'</h3><p>'+esc(p().sun+': '+signName(nat.sun.sign)+' · '+dm(nat.sun.lon))+'</p><p>'+esc(p().moon+': '+signName(nat.moon.sign)+' · '+dm(nat.moon.lon))+'</p><div class="rd-read">'+blocksHtml([textBlock(A().sol[nat.sun.sign])])+'</div></article>';
}
function renderPair(){
 const X=xp(),es=S.lang==="es",today=new Date().toISOString().slice(0,10),d1=parseDateISO(PAIR.aDate),d2=parseDateISO(PAIR.bDate);
 let reading="";
 if(PAIR.shown&&d1&&d2){
  const a=skyFor(d1,false),b=skyFor(d2,false),ea=signIndex(a.sun.sign)%4,eb=signIndex(b.sun.sign)%4;
  const same=ea===eb,match=ea%2===eb%2;
  reading='<section id="pair-reading" class="pair-report"><h2 class="sec">'+esc(X.pairTitle)+'</h2><div class="person-grid">'+personBox(PAIR.aName||X.a,a)+personBox(PAIR.bName||X.b,b)+'</div><div class="shared-reading"><p class="xstatus">'+esc(ELEMENT_NAMES[S.lang][ea]+" × "+ELEMENT_NAMES[S.lang][eb])+'</p><h3>'+esc(same?X.same:match?X.support:X.different)+'</h3><p>'+esc(X.common)+'</p><ol>'+X.pairGoals.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ol><small>'+esc(X.pairNote)+'</small><div class="cta"><button class="btn" type="button" id="joint-tarot">'+esc(es?"Explorar una tirada conjunta":"Explore a joint spread")+'</button></div></div></section>';
 }
 function inputs(id,label){return '<fieldset class="pair-person"><legend>'+esc(label)+'</legend><label class="xfield">'+esc(X.name)+'<input id="'+id+'Name" type="text" maxlength="40" autocomplete="off" value="'+esc(PAIR[id+"Name"])+'"></label><label class="xfield">'+esc(X.date)+'<input id="'+id+'Date" type="date" min="1900-01-01" max="'+today+'" value="'+esc(PAIR[id+"Date"])+'" required></label></fieldset>'}
 xShell(X.pair,X.pairSub,'<form id="pair-form" novalidate><div class="person-grid">'+inputs("a",X.a)+inputs("b",X.b)+'</div><p class="err" id="pair-err" role="alert"></p><button class="btn" type="submit">'+esc(X.compare)+'</button><button class="link reset-pair" type="button" id="pair-reset">'+esc(es?"Borrar los datos":"Clear details")+'</button></form>'+reading);
 for(const id of ["a","b"])for(const field of ["Name","Date"])document.getElementById(id+field).oninput=e=>{PAIR[id+field]=e.target.value;PAIR.shown=false;const r=document.getElementById("pair-reading");if(r)r.hidden=true;document.getElementById("pair-err").textContent=""};
 document.getElementById("pair-form").onsubmit=e=>{e.preventDefault();if(!parseDateISO(PAIR.aDate)||!parseDateISO(PAIR.bDate)){document.getElementById("pair-err").textContent=X.dateErr;return}PAIR.shown=true;renderPair();document.getElementById("pair-reading").scrollIntoView({behavior:reduceMotion()?"instant":"smooth"})};
 if(reading){document.getElementById("joint-tarot").onclick=()=>{shuffleTarot();TAROT.question=es?"¿Qué podemos explorar juntos en nuestros vínculos, desde "+signName(skyFor(d1,false).sun.sign)+" y "+signName(skyFor(d2,false).sun.sign)+"?":"What can we explore together about our relationship, with "+signName(skyFor(d1,false).sun.sign)+" and "+signName(skyFor(d2,false).sun.sign)+"?";go("tarot")};}
 document.getElementById("pair-reset").onclick=()=>{PAIR={aName:"",bName:"",aDate:"",bDate:"",shown:false};renderPair()};
}
let TRIVIA={questions:[],index:0,answer:null,score:0};
function makeTrivia(){
 TRIVIA={questions:randomArray(12).slice(0,8).map((i,j)=>({sign:i,type:j%2,options:j%2?randomArray(12).filter(x=>x!==i).slice(0,3).concat(i).sort(()=>Math.random()-.5):randomArray(4)})),index:0,answer:null,score:0}
}
function renderGames(){
 const X=xp();xShell(X.games,X.gamesSub,'<div class="xgrid games-grid"><a class="xcard" href="#reto"><span class="xicon">'+svgMark(10)+'</span><h3>'+esc(X.trivia)+'</h3><p>'+esc(X.triviaSub)+'</p><span class="xlink">'+esc(X.start)+' ↗</span></a><a class="xcard" href="#memoria"><span class="xicon">'+svgMark(17)+'</span><h3>'+esc(X.memory)+'</h3><p>'+esc(X.memorySub)+'</p><span class="xlink">'+esc(X.start)+' ↗</span></a></div>');
}
function renderTrivia(){
 if(!TRIVIA.questions.length)makeTrivia();
 const X=xp(),names=Object.values(A().names.signs),q=TRIVIA.questions[TRIVIA.index];
 if(!q){
  xShell(X.trivia,X.triviaSub,'<div class="game-card"><h2>'+esc(X.score)+'</h2><p class="game-number">'+TRIVIA.score+' / 8</p><button class="btn" id="trivia-reset">'+esc(X.again)+'</button></div>');document.getElementById("trivia-reset").onclick=()=>{makeTrivia();renderTrivia()};return;
 }
 const correct=q.type?q.sign:q.sign%4,selected=TRIVIA.answer;
 const question=q.type?X.glyphQuestion:X.elementQuestion+" "+names[q.sign]+"?";
 xShell(X.trivia,X.triviaSub,'<div class="game-card"><p class="xstatus">'+(TRIVIA.index+1)+' / 8 · '+esc(X.score)+' '+TRIVIA.score+'</p><h2>'+esc(question)+'</h2>'+(q.type?'<div class="trivia-glyph"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+SIGN_PATHS[q.sign]+'"/></svg></div>':'')+'<div class="answer-grid">'+q.options.map(i=>'<button type="button" class="answer'+(selected!==null&&i===correct?" correct":"")+(selected===i&&i!==correct?" wrong":"")+'" data-q-answer="'+i+'" '+(selected!==null?"disabled":"")+'>'+esc(q.type?names[i]:ELEMENT_NAMES[S.lang][i])+'</button>').join("")+'</div><p id="trivia-feedback" aria-live="polite">'+(selected===null?"":esc(selected===correct?X.correct:X.wrong+" "+(q.type?names[correct]:ELEMENT_NAMES[S.lang][correct])))+'</p><button class="btn" id="trivia-next" '+(selected===null?"disabled":"")+'>'+esc(X.next)+'</button></div>');
 document.querySelectorAll("[data-q-answer]").forEach(btn=>btn.onclick=()=>{TRIVIA.answer=+btn.dataset.qAnswer;if(TRIVIA.answer===correct)TRIVIA.score++;renderTrivia()});
 document.getElementById("trivia-next").onclick=()=>{TRIVIA.index++;TRIVIA.answer=null;renderTrivia()};
}
let MEM={level:1,pattern:[],entered:[],phase:"show"};
function memoryNew(level){MEM={level,pattern:randomArray(16).slice(0,Math.min(level+2,8)),entered:[],phase:"show"}}
function renderMemory(){
 if(!MEM.pattern.length)memoryNew(1);
 const X=xp(),positions=Array.from({length:16},(_,i)=>[i%4*25+12.5,Math.floor(i/4)*25+12.5]);
 const note=MEM.phase==="show"?X.memoryShow:MEM.phase==="play"?X.tap:MEM.phase==="won"?X.win:X.lose;
 const show=MEM.phase==="show",points=MEM.pattern.map(i=>positions[i].join(",")).join(" ");
 xShell(X.memory,X.memorySub,'<div class="game-card memory-card"><p class="xstatus">'+esc(X.level)+' '+MEM.level+' · '+MEM.pattern.length+' '+(S.lang==="es"?"estrellas":"stars")+'</p><h2 class="memory-note" aria-live="polite">'+esc(note)+'</h2><div class="memory-board"><svg class="memory-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="'+(show?points:MEM.entered.map(i=>positions[i].join(",")).join(" "))+'" fill="none" stroke="#e7c080" stroke-opacity=".65" stroke-width=".35"/></svg>'+positions.map((_,i)=>{const order=MEM.pattern.indexOf(i),chosen=MEM.entered.indexOf(i);return '<button type="button" class="mem-star'+((show&&order>=0||chosen>=0)?" lit":"")+'" data-star="'+i+'" aria-label="'+esc(X.star+' '+(i+1)+(show&&order>=0?' · '+(order+1):""))+'" '+(MEM.phase!=="play"||chosen>=0?"disabled":"")+'><span>'+((show&&order>=0)?order+1:chosen>=0?chosen+1:"✧")+'</span></button>'}).join("")+'</div><div class="memory-controls"><button class="btn" id="mem-main">'+esc(show?X.hide:MEM.phase==="won"?X.next:MEM.phase==="lost"?X.pattern:X.pattern)+'</button><button class="link" id="mem-reset">'+esc(X.newRound)+'</button></div></div>');
 document.getElementById("mem-main").onclick=()=>{if(MEM.phase==="show"){MEM.phase="play";MEM.entered=[]}else if(MEM.phase==="won")memoryNew(MEM.level+1);else{MEM.phase="show";MEM.entered=[]}renderMemory()};
 document.getElementById("mem-reset").onclick=()=>{memoryNew(1);renderMemory()};
 document.querySelectorAll("[data-star]").forEach(b=>b.onclick=()=>{const id=+b.dataset.star;if(id!==MEM.pattern[MEM.entered.length])MEM.phase="lost";else{MEM.entered.push(id);if(MEM.entered.length===MEM.pattern.length)MEM.phase="won"}renderMemory()});
}
const beforeExpHome=renderHome;
renderHome=function(){beforeExpHome();const X=xp(),sect=document.createElement("section");sect.className="band experience-hub";sect.innerHTML='<div class="wrap"><h2 class="sec">'+esc(X.title)+'</h2><p class="signlead">'+esc(X.lead)+'</p>'+experienceCards()+'</div>';document.getElementById("sign-explorer").insertAdjacentElement("afterend",sect);document.querySelector(".hero .cta-row").insertAdjacentHTML("beforeend",'<a class="link signs-jump" href="#experiencias">'+esc(X.nav)+'</a>')};
ROUTES.inicio=renderHome;ROUTES.experiencias=renderExperiences;ROUTES.tarot=renderTarot;ROUTES.pareja=renderPair;ROUTES.juegos=renderGames;ROUTES.reto=renderTrivia;ROUTES.memoria=renderMemory;
