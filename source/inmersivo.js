/* v3 / motor de profundidad visual, original y sin dependencias externas. */
mountSky=function(){
 stopSky();const hero=document.querySelector(".hero");if(!hero)return;
 const canvas=document.createElement("canvas");canvas.id="starfield";canvas.setAttribute("aria-hidden","true");hero.prepend(canvas);
 const ctx=canvas.getContext("2d",{alpha:true});if(!ctx)return;
 const dust=document.createElement("canvas"),dc=dust.getContext("2d");
 const pointerFine=matchMedia("(hover:hover) and (pointer:fine)");
 let width=1,height=1,rect=null,clock=0,last=0,onscreen=true,pX=0,pY=0,tX=0,tY=0,stars=[],chains=[],dpr=1,localSeed=930721;
 const config=[
  {count:168,pan:5, radius:.52,opacity:.27,drift:.15},
  {count:112,pan:15,radius:.79,opacity:.42,drift:.38},
  {count:66,pan:30,radius:1.2,opacity:.68,drift:.75},
  {count:40,pan:51,radius:1.72,opacity:.92,drift:1.35}
 ];
 function rand(){localSeed=(Math.imul(localSeed,1664525)+1013904223)>>>0;return localSeed/4294967296}
 function resetAssets(){
  localSeed=930721;
  const factor=Math.max(.45,Math.min(1.40,width*height/1250000));
  stars=[];
  config.forEach((layer,i)=>{for(let j=0;j<Math.round(layer.count*factor);j++){const temp=rand(),light=rand();stars.push({layer:i,x:rand()*1.14-.07,y:rand()*1.14-.07,r:layer.radius*(.48+rand()*.8),a:layer.opacity*(.63+rand()*.5),phase:rand()*6.28,temp,cross:i>=2&&light>.88})}});
  chains=[
    {z:24,pts:[[.52,.11],[.56,.15],[.617,.086],[.67,.123],[.711,.063]]},
    {z:15,pts:[[.83,.09],[.88,.13],[.93,.082],[.955,.20],[.918,.24]]},
    {z:35,pts:[[.025,.78],[.08,.714],[.13,.776],[.19,.725],[.23,.84]]},
    {z:22,pts:[[.89,.79],[.92,.73],[.968,.77],[.978,.85]]}
  ];
  dust.width=Math.max(360,Math.min(1000,Math.round(width*.6)));dust.height=Math.max(260,Math.min(720,Math.round(height*.6)));
  const dw=dust.width,dh=dust.height;dc.clearRect(0,0,dw,dh);
  const nebula=[
   [.72,.32,.57,.40,["#443e9b","rgba(42,45,111,.36)"]],
   [.81,.59,.50,.48,["rgba(61,105,156,.55)","rgba(35,49,114,.30)"]],
   [.52,.33,.34,.31,["rgba(95,65,137,.34)","rgba(46,57,119,.12)"]],
   [.91,.14,.28,.25,["rgba(198,146,109,.23)","rgba(105,72,115,.13)"]]
  ];
  for(const [x,y,rx,ry,colors] of nebula){dc.save();dc.translate(x*dw,y*dh);dc.scale(rx*dw,ry*dh);const g=dc.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,colors[0]);g.addColorStop(.46,colors[1]);g.addColorStop(1,"rgba(24,28,77,0)");dc.fillStyle=g;dc.fillRect(-1,-1,2,2);dc.restore()}
  // Dust follows a broad, gently curved diagonal rather than a uniform noise overlay.
  localSeed=42317;
  for(let i=0;i<1600;i++){
   const x=rand(), y=.77-.62*x+Math.sin(x*5)*.09+(rand()+rand()-1)*.28, a=.022+rand()*.045;
   dc.fillStyle=(i%4===0?"rgba(235,199,164,":"rgba(158,186,244,")+a+")";
   dc.beginPath();dc.arc(x*dw,y*dh,.24+rand()*.8,0,Math.PI*2);dc.fill();
  }
 }
 function resize(){
  rect=hero.getBoundingClientRect();width=Math.max(1,Math.round(rect.width));height=Math.max(1,Math.round(rect.height));dpr=Math.min(devicePixelRatio||1,width<760?1.3:1.6);
  canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);resetAssets();paint()
 }
 function wrap(x,span,margin){return ((x+margin)%(span+2*margin)+span+2*margin)%(span+2*margin)-margin;}
 function paint(){
  ctx.clearRect(0,0,width,height);
  const nebX=-pX*18,nebY=-pY*12;
  ctx.save();ctx.globalAlpha=.37;ctx.drawImage(dust,-40+nebX,-30+nebY,width+80,height+60);ctx.restore();
  for(const st of stars){
   const layer=config[st.layer],x=wrap(st.x*width+clock*layer.drift-pX*layer.pan,width,48),y=wrap(st.y*height+Math.sin(clock*.21+st.phase)*layer.drift-pY*layer.pan,height,48);
   const fade=st.a*(.89+.11*Math.sin(clock*.78+st.phase)),color=st.temp>.78?"255,220,170":st.temp>.4?"225,235,255":"167,193,242";
   ctx.fillStyle="rgba("+color+","+fade+")";ctx.beginPath();ctx.arc(x,y,st.r,0,Math.PI*2);ctx.fill();
   if(st.cross&&st.r>1){ctx.strokeStyle="rgba("+color+","+(fade*.5)+")";ctx.lineWidth=.65;ctx.beginPath();ctx.moveTo(x-3.5,y);ctx.lineTo(x+3.5,y);ctx.moveTo(x,y-3.5);ctx.lineTo(x,y+3.5);ctx.stroke()}
  }
  chains.forEach(({z,pts},i)=>{
   const points=pts.map(([x,y])=>[x*width-pX*z,y*height-pY*z]);ctx.strokeStyle="rgba(205,216,246,"+(i===0?.31:.17)+")";ctx.lineWidth=.85;ctx.beginPath();points.forEach(([x,y],j)=>j?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();
   points.forEach(([x,y],j)=>{ctx.fillStyle=j===0?"#d9bd88":"#a6b7da";ctx.beginPath();ctx.arc(x,y,j===0?1.65:1.05,0,7);ctx.fill()});
  });
  hero.style.setProperty("--px",pX.toFixed(4));hero.style.setProperty("--py",pY.toFixed(4));hero.dataset.motion=reduceMotion()||!onscreen||document.hidden?"off":"on";canvas.dataset.panX=pX.toFixed(3);canvas.dataset.panY=pY.toFixed(3);canvas.dataset.farX=(-pX*config[0].pan).toFixed(2);canvas.dataset.nearX=(-pX*config[3].pan).toFixed(2);canvas.dataset.layers=String(config.length);
 }
 function resetPointer(){tX=0;tY=0;}
 function move(ev){
  if(reduceMotion()||!pointerFine.matches||ev.pointerType==="touch")return;
  rect=hero.getBoundingClientRect();
  if(ev.clientX<rect.left||ev.clientX>rect.right||ev.clientY<rect.top||ev.clientY>rect.bottom){resetPointer();return}
  tX=Math.max(-1,Math.min(1,((ev.clientX-rect.left)/rect.width-.5)*2));
  tY=Math.max(-1,Math.min(1,((ev.clientY-rect.top)/rect.height-.5)*2));
 }
 function tick(now){
  if(!canvas.isConnected||reduceMotion()||document.hidden||!onscreen){skyRAF=0;motionLabel();return}
  const moving=Math.abs(tX-pX)+Math.abs(tY-pY)>.025;
  if(last&&now-last<(moving?14:30)){skyRAF=requestAnimationFrame(tick);return}
  const dt=last?Math.min(.15,(now-last)/1000):.016;
  last=now;clock+=dt;const w=1-Math.exp(-dt*7.0);
  pX+=(tX-pX)*w;pY+=(tY-pY)*w;if(Math.abs(tX-pX)<.002)pX=tX;if(Math.abs(tY-pY)<.002)pY=tY;
  paint();skyRAF=requestAnimationFrame(tick);
 }
 function refresh(){
  motionLabel();cancelAnimationFrame(skyRAF);skyRAF=0;last=0;
  if(reduceMotion()){resetPointer();pX=pY=0}
  paint();if(onscreen&&!reduceMotion()&&!document.hidden)skyRAF=requestAnimationFrame(tick)
 }
 const intersection=new IntersectionObserver(([entry])=>{onscreen=entry.isIntersecting;refresh()},{threshold:0});
 intersection.observe(hero);
 skyObserver=new ResizeObserver(resize);skyObserver.observe(hero);
 // The mouse moves only the background; content, input hitboxes and zodiac positions stay fixed.
 hero.addEventListener("pointermove",move,{passive:true});hero.addEventListener("pointerleave",resetPointer,{passive:true});window.addEventListener("blur",resetPointer);
 document.addEventListener("visibilitychange",refresh);window.addEventListener("cp-motion",refresh);motionMedia.addEventListener("change",refresh);pointerFine.addEventListener("change",resetPointer);
 skyCleanup=()=>{intersection.disconnect();hero.removeEventListener("pointermove",move);hero.removeEventListener("pointerleave",resetPointer);window.removeEventListener("blur",resetPointer);document.removeEventListener("visibilitychange",refresh);window.removeEventListener("cp-motion",refresh);motionMedia.removeEventListener("change",refresh);pointerFine.removeEventListener("change",resetPointer)};
 resize();refresh();
};
const MARK_CIELO='<svg viewBox="0 0 38 38" fill="none" aria-hidden="true"><circle cx="19" cy="19" r="15" stroke="currentColor" stroke-width=".85" opacity=".6"/><ellipse cx="19" cy="19" rx="18" ry="8" transform="rotate(-31 19 19)" stroke="currentColor" stroke-width=".9"/><path d="M19 9l2.5 7.5L29 19l-7.5 2.5L19 29l-2.5-7.5L9 19l7.5-2.5z" fill="currentColor"/><circle cx="29" cy="9" r="1.6" fill="currentColor"/></svg>';
document.querySelector(".brand svg").outerHTML=MARK_CIELO;
const nav=document.createElement("nav");nav.className="mainnav";nav.setAttribute("aria-label","Navegación principal");document.querySelector(".tools").before(nav);
function navUpdate(){
 const es=S.lang==="es",hash=location.hash||"#inicio";
 nav.innerHTML='<a href="#inicio"'+(hash==="#inicio"?' class="active"':'')+'>'+(es?"Inicio":"Home")+'</a><button type="button" id="nav-signs">'+(es?"Signos":"Signs")+'</button><a href="#tarot"'+(hash==="#tarot"?' class="active"':'')+'>Tarot</a><a href="#pareja"'+(hash==="#pareja"?' class="active"':'')+'>'+(es?"Dos cielos":"Two skies")+'</a><a href="#juegos"'+(hash==="#juegos"?' class="active"':'')+'>'+(es?"Juegos":"Games")+'</a>';
 document.getElementById("nav-signs").onclick=()=>{if(document.getElementById("sign-explorer"))document.getElementById("sign-explorer").scrollIntoView({behavior:reduceMotion()?"instant":"smooth"});else{go("inicio");setTimeout(()=>document.getElementById("sign-explorer")?.scrollIntoView({behavior:reduceMotion()?"instant":"smooth"}),80)}};
}
function celestialArt(key){
 if(key==="tarot")return '<svg viewBox="0 0 240 120" fill="none" stroke="currentColor" stroke-width="1.25" aria-hidden="true"><g transform="rotate(-15 90 60)"><rect x="51" y="12" width="74" height="96" rx="6" fill="#27304d"/><rect x="56" y="17" width="64" height="86" rx="5"/><path d="M88 30l6 21 20 9-20 6-6 22-6-22-20-6 20-9z"/></g><g transform="rotate(15 159 60)"><rect x="124" y="12" width="70" height="96" rx="6" fill="#1e263e"/><ellipse cx="159" cy="60" rx="24" ry="34"/><path d="M159 32a22 22 0 1 0 12 40a20 20 0 0 1-12-40" fill="#e6c99a"/></g><rect x="87" y="8" width="66" height="103" rx="5" fill="#313b59"/><rect x="92" y="13" width="56" height="93" rx="3"/><path d="M120 25l6 18 19 4-19 7-6 22-8-22-16-7 16-4z"/><circle cx="120" cy="88" r="7"/><circle cx="120" cy="47" r="22" opacity=".45"/></svg>';
 if(key==="pareja")return '<svg viewBox="0 0 240 120" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><ellipse cx="120" cy="60" rx="101" ry="49" transform="rotate(-11 120 60)" opacity=".6"/><circle cx="91" cy="60" r="40" fill="#24324d"/><circle cx="149" cy="60" r="40" fill="#272f53"/><circle cx="91" cy="60" r="31" stroke-dasharray="2 4"/><circle cx="149" cy="60" r="31" stroke-dasharray="2 4"/><path d="M91 42l5 13 13 5-13 5-5 13-5-13-13-5 13-5z" fill="currentColor"/><path d="M149 43a17 17 0 1 0 10 31a16 16 0 0 1-10-31" fill="#cbdbfa"/><circle cx="120" cy="60" r="5" fill="#f1d4a5"/></svg>';
 return '<svg viewBox="0 0 240 120" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><ellipse cx="120" cy="60" rx="92" ry="47" stroke-opacity=".34"/><path d="M47 70 79 31 117 52 145 25 183 57 196 88 145 96 117 52 100 92 47 70" stroke-opacity=".7"/>'+[[47,70],[79,31],[117,52],[145,25],[183,57],[196,88],[145,96],[100,92]].map(([x,y],j)=>'<circle cx="'+x+'" cy="'+y+'" r="'+(j%3===0?"4":"2.8")+'" fill="currentColor"/>').join("")+'<path d="M117 38v28m-14-14h28" stroke-opacity=".55"/></svg>';
}
const expV2Cards=experienceCards;
experienceCards=function(){const d=document.createElement("div");d.innerHTML=expV2Cards();d.querySelectorAll(".xcard").forEach((a,i)=>a.insertAdjacentHTML("afterbegin",'<div class="xart">'+celestialArt(["tarot","pareja","juegos"][i])+'</div>'));return d.innerHTML};
const homeV2=renderHome,langV2=applyLang,routeV2=route;
renderHome=function(){homeV2();const hero=document.querySelector(".hero"),hub=document.querySelector(".experience-hub");if(hub&&hero)hero.insertAdjacentElement("afterend",hub);const inst=document.querySelector(".inst");inst.insertAdjacentHTML("afterbegin",'<p class="instrument-caption">'+(S.lang==="es"?"ATLAS CELESTE · SOL Y LUNA":"CELESTIAL ATLAS · SUN AND MOON")+'</p>')};
applyLang=function(){langV2();navUpdate()};
route=function(keepScroll){routeV2(keepScroll);navUpdate()};
ROUTES.inicio=renderHome;
