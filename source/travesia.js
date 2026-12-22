/* v5 — Atmósfera transversal. Scroll natural, cielo persistente y nubes de travesía. */
const astralAmbient=document.createElement("div");
astralAmbient.id="journey-ambient";astralAmbient.setAttribute("aria-hidden","true");
astralAmbient.innerHTML='<div class="journey-nebula"></div><canvas id="journey-stars" aria-hidden="true"></canvas><div class="journey-edge"></div>';
document.body.prepend(astralAmbient);
const flightClouds=document.createElement("div");
flightClouds.id="flight-clouds";flightClouds.setAttribute("aria-hidden","true");
flightClouds.innerHTML='<div class="flight-cloud flight-far"></div><div class="flight-cloud flight-mid"></div><div class="flight-cloud flight-near"></div>';
document.body.append(flightClouds);
const ambientCanvas=document.getElementById("journey-stars");
const ambientCTX=ambientCanvas.getContext("2d");
const nebula=astralAmbient.querySelector(".journey-nebula"),cloudLayers=Array.from(flightClouds.children);
const flightFine=matchMedia("(hover:hover) and (pointer:fine)");
let flightRAF=0,frameLast=0,frameClock=0,flightW=1,flightH=1,flightStars=[],flightHeroFull=false;
let mx=0,my=0,toX=0,toY=0,flightScroll=window.scrollY,lastScrollY=window.scrollY,lastScrollTime=performance.now();
let cloudPower=0,cloudTarget=0,cloudImpulse=0,cloudDirection=1,cloudPhase=0,scrollSuppress=0;
function journeyActive(){return !reduceMotion()&&!document.hidden}
function journeyVisibility(){
 const hero=document.querySelector(".astral-hero");
 if(!hero){flightHeroFull=false;return;}
 const r=hero.getBoundingClientRect();
 flightHeroFull=r.top<=85&&r.bottom>=innerHeight*.92;
}
function flightRNG(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
function journeyResize(){
 flightW=Math.max(1,innerWidth);flightH=Math.max(1,innerHeight);const d=Math.min(devicePixelRatio||1,flightW<760?1.25:1.5);
 ambientCanvas.width=Math.round(flightW*d);ambientCanvas.height=Math.round(flightH*d);ambientCTX.setTransform(d,0,0,d,0,0);
 const random=flightRNG(561022);const count=Math.min(280,Math.max(105,Math.floor(flightW*flightH/4200)));
 flightStars=Array.from({length:count},(_,j)=>({x:random(),y:random(),z:(j%3+1)/3,r:.36+random()*.9,phase:random()*6.28,tint:random()>.72?"242,209,169":"179,204,251"}));
 journeyVisibility();journeyPaint();
}
function journeyPaint(){
 const c=ambientCTX,w=flightW,h=flightH;
 // The portal already has its own local star field; avoid drawing two at the same time.
 ambientCanvas.style.visibility=flightHeroFull?"hidden":"visible";
 if(!flightHeroFull){
  c.clearRect(0,0,w,h);
  const mod=(x,n)=>((x%n)+n)%n;
  for(const s of flightStars){
    const x=mod(s.x*w+frameClock*(.55+1.4*s.z)-mx*(5+22*s.z),w);
    const y=mod(s.y*h-flightScroll*.018*(.25+s.z)-my*(4+18*s.z),h);
    const a=.24+.39*s.z+.09*Math.sin(frameClock*.65+s.phase);
    c.fillStyle="rgba("+s.tint+","+a+")";c.beginPath();c.arc(x,y,s.r*(.75+.38*s.z),0,6.283);c.fill();
  }
  // Decorative constellations remain behind all page content.
  const clusters=[[[.025,.25],[.07,.18],[.11,.30],[.13,.16]],[[.84,.12],[.9,.19],[.95,.105],[.982,.24]],[[.90,.76],[.95,.69],[.97,.84],[.88,.89]]];
  clusters.forEach((chain,i)=>{
   const pts=chain.map(([x,y])=>[x*w-mx*(12+i*9),y*h-my*(8+i*6)]);
   c.beginPath();pts.forEach(([x,y],j)=>j?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle="#c8b4eb28";c.lineWidth=.75;c.stroke();
   pts.forEach(([x,y],j)=>{c.fillStyle=j===0?"#f2cf9e9c":"#bfcaef99";c.beginPath();c.arc(x,y,j===0?1.8:1.05,0,6.28);c.fill()});
  });
 }
 nebula.style.transform='translate3d('+(-mx*15)+'px,'+(-my*11+Math.sin(frameClock*.12)*8)+'px,0) scale(1.07)';
 astralAmbient.dataset.active=journeyActive()?"yes":"no";
 astralAmbient.dataset.portal=flightHeroFull?"yes":"no";
 ambientCanvas.dataset.x=mx.toFixed(3);
 ambientCanvas.dataset.frame=frameClock.toFixed(3);
 flightClouds.style.opacity=String(Math.min(.96,cloudPower*.96));
 flightClouds.dataset.power=cloudPower.toFixed(3);
 flightClouds.dataset.direction=cloudDirection>0?"down":"up";
 flightClouds.classList.toggle("cloud-active",cloudPower>.018);
 if(cloudPower<.001)return;
 const spans=[1.86,1.72,1.98];
 const starts=[.13,.78,.46],left=[-.25,.38,-.34],speed=[.70,1.0,1.27];
 for(let i=0;i<cloudLayers.length;i++){
  const cycle=spans[i]*h,phase=((starts[i]*cycle-flightPhaseOffset(i,cloudPhase,speed[i]))%cycle+cycle)%cycle;
  const y=phase-h*.52;
  const x=left[i]*w+Math.sin(cloudPhase*.0016+i)*w*.045;
  cloudLayers[i].style.transform='translate3d('+Math.round(x)+'px,'+Math.round(y)+'px,0) rotate('+(i===1?-11:7)+'deg)';
 }
}
function flightPhaseOffset(i,phase,speed){return phase*speed}
function flightTick(now){
 if(!journeyActive()){flightRAF=0;flightRefresh();return}
 const moving=Math.abs(toX-mx)+Math.abs(toY-my)>.02||cloudPower>.03||cloudTarget>.03;
 if(frameLast&&now-frameLast<(moving?17:32)){flightRAF=requestAnimationFrame(flightTick);return}
 const dt=frameLast?Math.min(.15,(now-frameLast)/1000):.016;
 frameLast=now;frameClock+=dt;
 const blend=1-Math.exp(-dt*6);mx+=(toX-mx)*blend;my+=(toY-my)*blend;
 if(now-cloudImpulse>205)cloudTarget*=Math.exp(-dt*3.05);
 const eased=1-Math.exp(-dt*(cloudTarget>cloudPower?13:3.7));
 cloudPower+=(cloudTarget-cloudPower)*eased;
 if(cloudPower<.008&&cloudTarget<.008){cloudPower=cloudTarget=0}
 if(cloudPower>.001)cloudPhase+=cloudDirection*dt*(130+cloudPower*830);
 flightScroll=window.scrollY;journeyPaint();flightRAF=requestAnimationFrame(flightTick);
}
function flightRefresh(){
 cancelAnimationFrame(flightRAF);flightRAF=0;frameLast=0;
 if(!journeyActive()){cloudPower=cloudTarget=0;cloudPhase=0;mx=my=toX=toY=0;}
 journeyPaint();if(journeyActive())flightRAF=requestAnimationFrame(flightTick)
}
function flightResetNavigation(){
 scrollSuppress=performance.now()+240;lastScrollTime=performance.now();lastScrollY=window.scrollY;
 cloudPower=cloudTarget=0;cloudPhase=0;
 journeyVisibility();journeyPaint();
}
window.addEventListener("pointermove",ev=>{
 if(!journeyActive()||!flightFine.matches||ev.pointerType==="touch")return;
 toX=Math.max(-1,Math.min(1,ev.clientX/Math.max(1,flightW)*2-1));toY=Math.max(-1,Math.min(1,ev.clientY/Math.max(1,flightH)*2-1))
},{passive:true});
document.addEventListener("pointerleave",()=>{toX=toY=0},{passive:true});
window.addEventListener("blur",()=>{toX=toY=0});
window.addEventListener("scroll",()=>{
 const y=window.scrollY,now=performance.now(),delta=y-lastScrollY,dt=Math.max(16,Math.min(72,now-lastScrollTime));
 lastScrollY=y;lastScrollTime=now;flightScroll=y;journeyVisibility();
 if(!journeyActive()||now<scrollSuppress||Math.abs(delta)<2)return;
 const speed=Math.abs(delta)*1000/dt;
 // Wait until the page actually moves rapidly. Never intercept or replace browser scrolling.
 if(speed>760&&Math.abs(delta)>11){
  if(cloudPower<.03&&cloudTarget<.03)cloudPhase=0;
  cloudDirection=delta>0?1:-1;cloudImpulse=now;
  const target=Math.min(1,Math.max(0,(speed-760)/1700));
  cloudTarget=Math.max(target,cloudTarget*.82);cloudPower=Math.max(cloudPower,cloudTarget*.35);
  flightClouds.style.opacity=String(cloudPower*.96);flightClouds.classList.add("cloud-active");flightClouds.dataset.power=cloudPower.toFixed(3);flightClouds.dataset.direction=cloudDirection>0?"down":"up";
 }
},{passive:true});
window.addEventListener("resize",journeyResize,{passive:true});
document.addEventListener("visibilitychange",flightRefresh);
window.addEventListener("cp-motion",flightRefresh);
motionMedia.addEventListener("change",flightRefresh);
const journeyOldRoute=route;
route=function(keepScroll){journeyOldRoute(keepScroll);flightResetNavigation();flightRefresh()};
journeyResize();flightRefresh();
