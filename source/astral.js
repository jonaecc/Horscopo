/* v4 — El viaje astral. Ilustraciones vectoriales originales y atmósfera por capas. */
function polarPortal(a,r,cx=400,cy=362){const t=(a-90)*Math.PI/180;return [cx+Math.cos(t)*r,cy+Math.sin(t)*r]}
function createPortal(){
 const tick=(i)=>{let a=i*3,b=i%10===0?267:i%5===0?278:284;const p=polarPortal(a,b),q=polarPortal(a,296);return '<path d="M'+p.join(" ")+"L"+q.join(" ")+'" stroke="'+(i%10===0?"#f4d49d":"#b98c62")+'" stroke-opacity="'+(i%5===0?".9":".46")+'" stroke-width="'+(i%10===0?"1.9":"1")+'"/>'};
 const ticks=Array.from({length:120},(_,i)=>tick(i)).join("");
 const zodiac=SIGN_PATHS.map((d,i)=>{const [x,y]=polarPortal(i*30+15,251),a=polarPortal(i*30+15,273),b=polarPortal(i*30+15,226);return '<g><path d="M'+a.join(" ")+'L'+b.join(" ")+'" stroke="#c89e6d" stroke-opacity=".22"/><g transform="translate('+(x-11)+' '+(y-11)+') scale(.9)"><path d="'+d+'" stroke="#ffebca" stroke-width="1.45" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g>'}).join("");
 const studs=Array.from({length:48},(_,i)=>{const [x,y]=polarPortal(i*7.5,310);return '<circle cx="'+x+'" cy="'+y+'" r="'+(i%4===0?2.6:1.0)+'" fill="'+(i%4===0?"#ffe3aa":"#9d734b")+'"/>'}).join("");
 const rays=Array.from({length:32},(_,i)=>{const p=polarPortal(i*11.25,329),q=polarPortal(i*11.25,i%4===0?368:338);return '<path d="M'+p.join(" ")+'L'+q.join(" ")+'" stroke="#fbd4a2" stroke-opacity="'+(i%4===0?".48":".18")+'" stroke-width=".95"/>'}).join("");
 const shapes=shapes2.map((pts,i)=>{let [x,y]=polarPortal(i*30+8,183);const s=pts.map(([a,b])=>[x+a*.92,y+b*.92]);return '<polyline points="'+s.map(x=>x.join(",")).join(" ")+'" stroke="#d6e2fa" stroke-opacity=".5" stroke-width=".8" fill="none"/>'+s.map(([a,b],j)=>'<circle cx="'+a+'" cy="'+b+'" r="'+(j===0?2.1:1.15)+'" fill="#e9ddc6"/>').join("")}).join("");
 return '<svg viewBox="0 0 800 840" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="portal-svg"><defs>'+
 '<radialGradient id="astral-halo"><stop offset="0" stop-color="#b6c5fb" stop-opacity=".42"/><stop offset=".44" stop-color="#8972da" stop-opacity=".14"/><stop offset=".73" stop-color="#bc8c77" stop-opacity=".13"/><stop offset="1" stop-color="#a67ce4" stop-opacity="0"/></radialGradient>'+
 '<radialGradient id="astral-lens"><stop offset="0" stop-color="#f4e6ff" stop-opacity=".86"/><stop offset=".071" stop-color="#e1cbfb" stop-opacity=".47"/><stop offset=".22" stop-color="#9fa0e9" stop-opacity=".33"/><stop offset=".53" stop-color="#2a416d" stop-opacity=".47"/><stop offset=".9" stop-color="#130e28" stop-opacity=".94"/><stop offset="1" stop-color="#835d9a" stop-opacity=".83"/></radialGradient>'+
 '<linearGradient id="astral-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5e392f"/><stop offset=".19" stop-color="#f3d5a0"/><stop offset=".35" stop-color="#8e5d43"/><stop offset=".54" stop-color="#f8d6a3"/><stop offset=".73" stop-color="#ab7456"/><stop offset=".9" stop-color="#ebc18f"/><stop offset="1" stop-color="#64433f"/></linearGradient>'+
 '<linearGradient id="astral-path" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f9d3a2" stop-opacity=".72"/><stop offset=".38" stop-color="#998de2" stop-opacity=".28"/><stop offset="1" stop-color="#b07cdf" stop-opacity="0"/></linearGradient>'+
 '<radialGradient id="astral-sphere" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#fcf0d1"/><stop offset=".42" stop-color="#debb84"/><stop offset=".67" stop-color="#665c9a"/><stop offset="1" stop-color="#151733"/></radialGradient>'+
 '<radialGradient id="star-radiance"><stop offset="0" stop-color="#fff8e7"/><stop offset=".12" stop-color="#fff1d4" stop-opacity=".9"/><stop offset=".4" stop-color="#cdbafb" stop-opacity=".4"/><stop offset="1" stop-color="#b79de8" stop-opacity="0"/></radialGradient>'+
 '<filter id="astral-light" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>'+
 '<clipPath id="lens-clip"><circle cx="400" cy="362" r="219"/></clipPath></defs>'+
 '<ellipse cx="400" cy="362" rx="395" ry="350" fill="url(#astral-halo)"/>'+
 '<g opacity=".7"><ellipse cx="400" cy="362" rx="390" ry="176" transform="rotate(-31 400 362)" stroke="#bcb2ef" stroke-width="1" fill="none"/><ellipse cx="400" cy="362" rx="389" ry="162" transform="rotate(28 400 362)" stroke="#d4a66b" stroke-opacity=".48" fill="none"/><circle cx="72" cy="233" r="4" fill="#eed5ae"/><circle cx="736" cy="189" r="2" fill="#dbdfff"/></g>'+
 '<path d="M380 646C370 703 222 734 117 840H660C544 750 429 704 420 646Z" fill="url(#astral-path)"/><path d="M400 649C395 712 353 762 270 840M404 649C423 711 470 762 546 840" stroke="#ddc8f7" stroke-opacity=".35" fill="none" stroke-width="1.4"/>'+
 '<circle cx="400" cy="362" r="319" stroke="#bc8b6d" stroke-opacity=".48" stroke-width="1.6" fill="#09091a55"/><g class="portal-studs">'+studs+rays+'</g>'+
 '<circle cx="400" cy="362" r="302" fill="#17112c" stroke="url(#astral-gold)" stroke-width="14"/><circle cx="400" cy="362" r="302" stroke="#f8dba7" stroke-width=".9" fill="none"/>'+
 '<circle cx="400" cy="362" r="296" stroke="#1d1330" stroke-width="1.5" fill="none"/><g class="portal-dial">'+ticks+'</g>'+
 '<circle cx="400" cy="362" r="265" stroke="url(#astral-gold)" stroke-width="3" fill="none"/><circle cx="400" cy="362" r="235" stroke="#e9bc86" stroke-opacity=".65" stroke-width=".9" fill="none"/>'+zodiac+
 '<circle cx="400" cy="362" r="222" stroke="#eac697" stroke-width="4" fill="url(#astral-lens)" filter="url(#astral-light)"/>'+
 '<g clip-path="url(#lens-clip)"><circle cx="400" cy="362" r="199" fill="none" stroke="#d4c1f2" stroke-opacity=".32" stroke-dasharray="1 8" stroke-width="2"/><g class="portal-constellations">'+shapes+'</g>'+
 '<g opacity=".49" fill="none"><ellipse cx="400" cy="362" rx="174" ry="66" transform="rotate(-15 400 362)" stroke="#976fd8"/><ellipse cx="400" cy="362" rx="176" ry="69" transform="rotate(57 400 362)" stroke="#e3b88d"/><ellipse cx="400" cy="362" rx="176" ry="69" transform="rotate(117 400 362)" stroke="#93c6ef"/></g>'+
 '<circle cx="400" cy="362" r="108" fill="url(#star-radiance)"/><circle cx="400" cy="362" r="81" fill="url(#astral-sphere)" stroke="#ffe0ac" stroke-width=".85"/>'+
 '<path d="M407 282a81 81 0 0 1 61 128c-16 27-42 37-66 36c36-25 50-52 44-87c-6-29-20-52-49-76z" fill="#18162e" opacity=".87"/>'+
 '<ellipse cx="400" cy="362" rx="123" ry="40" transform="rotate(-21 400 362)" fill="none" stroke="#f9dca9" stroke-width="1.9" stroke-opacity=".79"/><ellipse cx="400" cy="362" rx="128" ry="46" transform="rotate(-21 400 362)" fill="none" stroke="#eaa9d8" stroke-width=".75" stroke-opacity=".47"/>'+
 '<circle cx="337" cy="402" r="4" fill="#ffebcf"/><circle cx="511" cy="328" r="3" fill="#e8daff"/></g>'+
 '<g filter="url(#astral-light)"><circle cx="400" cy="43" r="5.5" fill="#ffe0ab"/><circle cx="400" cy="681" r="3" fill="#ffdba5"/><circle cx="81" cy="362" r="3.5" fill="#f4c9a4"/><circle cx="719" cy="362" r="3.5" fill="#f4c9a4"/></g>'+
 '<g stroke="url(#astral-gold)" fill="none" stroke-width="1.5"><path d="M400 7l13 25-13 13-13-13zM400 678l12 13-12 22-12-22zM50 362l26-12 12 12-12 12zM750 362l-26 12-12-12 12-12z"/></g></svg>'
}
const JOURNEY={
 es:{kicker:"Un viaje entre las estrellas",title:"El universo comienza dentro de ti.",lead:"Atravesá un portal de luz. Descubrí el simbolismo de tu cielo de nacimiento, las cartas del tarot y las constelaciones que te acompañan en este viaje imaginario.",enter:"Iniciar mi viaje",explore:"Explorar el observatorio",small:"Un recorrido simbólico, sin registro ni datos de pago.",station:"Primera estación · El observatorio",birth:"Tu cielo de nacimiento",desc:"Ingresá tu fecha y mirá cómo cambian el Sol y la Luna. Luego, conocé tu perfil a través de tus respuestas.",label:"Portal astral · ilustración imaginaria",cards:"Continuá tu viaje",cardsDesc:"Tres caminos, cada uno con una experiencia diferente."},
 en:{kicker:"A journey among the stars",title:"The universe begins within you.",lead:"Cross a portal of light. Discover the symbolism of your birth sky, tarot cards and the constellations that accompany this imaginative journey.",enter:"Begin my journey",explore:"Explore the observatory",small:"A symbolic journey, no sign-up or payment information.",station:"First stop · The observatory",birth:"The sky of your birth",desc:"Enter your date and watch the Sun and Moon positions change. Then discover your profile through your answers.",label:"Astral portal · imaginative illustration",cards:"Continue your journey",cardsDesc:"Three paths, each with a different experience."}
};
const homeBeforeAstral=renderHome;
function jumpObservatory(){
 const stage=document.getElementById("observatory"),hero=document.querySelector(".astral-hero");
 if(!stage)return;
 const jump=()=>{stage.scrollIntoView({behavior:reduceMotion()?"instant":"smooth",block:"start"});stage.querySelector("h2")?.focus({preventScroll:true})};
 if(hero&&!reduceMotion()){hero.classList.add("entering");setTimeout(()=>{hero.classList.remove("entering");if(stage.isConnected)jump()},500)}else jump();
}
renderHome=function(){
 homeBeforeAstral();
 const old=document.querySelector(".hero");stopSky();old.querySelector("#starfield")?.remove();old.classList.remove("hero");old.classList.add("observatory-stage");old.id="observatory";
 const J=JOURNEY[S.lang],es=S.lang==="es";
 const title=old.querySelector("#h1");const h=document.createElement("h2");h.textContent=J.birth;h.className="station-title";h.tabIndex=-1;title.replaceWith(h);
 const k=old.querySelector(".hero-kicker");k.textContent=J.station;k.className="station-kicker";
 old.querySelector(".lead").textContent=J.desc;
 const card=old.querySelector(".inst");card.classList.add("observatory-glass");
 const hero=document.createElement("section");hero.className="band hero astral-hero";hero.setAttribute("aria-labelledby","h1");
 hero.innerHTML='<div class="astral-far" aria-hidden="true"></div><div class="astral-mist" aria-hidden="true"></div><div class="astral-portal" aria-hidden="true">'+createPortal()+'</div><div class="astral-foreground" aria-hidden="true"></div><div class="astral-scrim" aria-hidden="true"></div><div class="wrap astral-wrap"><div class="astral-copy"><p class="astral-kicker"><span></span>'+esc(J.kicker)+'</p><h1 id="h1" tabindex="-1">'+esc(J.title)+'</h1><p class="astral-lead">'+esc(J.lead)+'</p><div class="astral-actions"><button id="begin-astral" class="btn astral-cta" type="button">'+esc(J.enter)+' <span aria-hidden="true">✧</span></button><a class="astral-secondary" href="#experiencias">'+esc(J.explore)+'</a></div><p class="astral-fine">'+esc(J.small)+'</p></div><p class="portal-caption">'+esc(J.label)+'</p></div><button id="astral-down" class="astral-down" type="button" aria-label="'+esc(J.enter)+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3v16m-6-6 6 6 6-6"/></svg></button>';
 old.insertAdjacentElement("beforebegin",hero);
 document.getElementById("begin-astral").onclick=jumpObservatory;document.getElementById("astral-down").onclick=jumpObservatory;
 const hub=document.querySelector(".experience-hub");if(hub){hub.querySelector("h2").textContent=J.cards;hub.querySelector(".signlead").textContent=J.cardsDesc;}
 mountSky();
};
ROUTES.inicio=renderHome;
