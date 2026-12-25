import * as A from "astronomy-engine";
import tzlookup from "tz-lookup";
import {PDFDocument,StandardFonts,rgb,degrees} from "pdf-lib";

export const signs=["Aries","Tauro","Géminis","Cáncer","Leo","Virgo","Libra","Escorpio","Sagitario","Capricornio","Acuario","Piscis"];
const themes=["iniciativa y autonomía","constancia y seguridad","curiosidad y comunicación","cuidado y pertenencia","creatividad y reconocimiento","detalle y servicio","equilibrio y acuerdos","intensidad y transformación","exploración y sentido","estructura y responsabilidad","originalidad y comunidad","imaginación y sensibilidad"];
const signNotes=[
 "empezar sin esperar permiso; conviene dejar espacio para escuchar",
 "sostener lo que valorás; a veces aflojar una costumbre abre opciones",
 "hacer preguntas y conectar ideas; priorizar ayuda a no dispersarse",
 "crear un refugio y cuidar los vínculos; también merecés poner límites",
 "compartir lo que te entusiasma; el reconocimiento no tiene que definir tu valor",
 "observar detalles y mejorar procesos; no todo necesita perfección",
 "buscar acuerdos justos; decidir por vos también cuenta",
 "mirar lo que otros evitan; conviene distinguir intimidad de control",
 "aprender mediante experiencias; la libertad puede convivir con compromisos",
 "construir a largo plazo; descansar también forma parte del progreso",
 "pensar más allá de lo habitual; las ideas ganan fuerza al escuchar a otros",
 "imaginar y empatizar; el discernimiento permite cuidar tu energía"
];
const prompts=[
 "Reflexioná: ¿qué elección cotidiana se parece a lo que querés ser?",
 "Probá reconocer qué necesitás cuando estás bajo presión, antes de responder.",
 "Observá cómo expresás un desacuerdo y qué cambia si hacés una pregunta.",
 "Identificá una forma concreta de demostrar afecto sin descuidar tus valores.",
 "Pensá en un límite que puedas comunicar con claridad y sin impulso."
];
const readings=[
 "El Sol simboliza cómo orientás tu voluntad. En esta posición, la invitación es",
 "La Luna se interpreta como una metáfora del cuidado emocional. Podés explorar cómo",
 "Mercurio representa la forma de intercambiar ideas; esta ubicación propone",
 "Venus invita a pensar qué te atrae y qué elegís valorar. El símbolo sugiere",
 "Marte se asocia a la iniciativa y los límites; una posibilidad de reflexión es"
];
const bodies=[["Sol",A.Body.Sun,"identidad y voluntad"],["Luna",A.Body.Moon,"necesidades y descanso"],["Mercurio",A.Body.Mercury,"pensamiento y diálogo"],["Venus",A.Body.Venus,"afecto y valores"],["Marte",A.Body.Mars,"acción y límites"],["Júpiter",A.Body.Jupiter,"expansión y aprendizaje"],["Saturno",A.Body.Saturn,"compromiso y límites"],["Urano",A.Body.Uranus,"cambio y libertad"],["Neptuno",A.Body.Neptune,"imaginación y discernimiento"],["Plutón",A.Body.Pluto,"transformación y poder personal"]];
const wrap=n=>((n%360)+360)%360, rad=n=>n*Math.PI/180;
const sign=n=>signs[Math.floor(wrap(n)/30)];
const dateRE=/^\d{4}-\d{2}-\d{2}$/, timeRE=/^(?:[01]\d|2[0-3]):[0-5]\d$/;
const sanitized=(str,max)=>typeof str==="string"?str.trim().replace(/[\u0000-\u001f\u007f]/g,"").slice(0,max):"";
export function normalizePerson(p){
 if(!p||typeof p!=="object"||!dateRE.test(p.date||"")||!Number.isFinite(p.lat)||!Number.isFinite(p.lon)||Math.abs(p.lat)>89||Math.abs(p.lon)>180)throw Error("Fecha o coordenadas inválidas.");
 const d=new Date(p.date+"T12:00:00Z");if(!Number.isFinite(+d)||d.toISOString().slice(0,10)!==p.date||d.getUTCFullYear()<1900||p.date>new Date().toISOString().slice(0,10))throw Error("Fecha fuera de alcance (1900 a hoy).");
 if(p.time!==null&&!timeRE.test(p.time||""))throw Error("Hora inválida.");
 const city=sanitized(p.city,80);if(!city)throw Error("Indicá la ciudad o localidad.");
 const name=sanitized(p.name,45)||"Consultante";
 const lat=Number(p.lat.toFixed(5)),lon=Number(p.lon.toFixed(5)),zone=tzlookup(lat,lon);
 return {name,city,date:p.date,time:p.time,lat,lon,zone};
}
function localToUTC(p){
 const target=p.date+"T"+(p.time??"12:00"),naive=Date.parse(target+"Z");
 const fmt=new Intl.DateTimeFormat("en-CA",{timeZone:p.zone,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
 const local=t=>{const a=Object.fromEntries(fmt.formatToParts(new Date(t)).map(o=>[o.type,o.value]));return a.year+"-"+a.month+"-"+a.day+"T"+a.hour+":"+a.minute};
 const offsets=new Set();for(const delta of [-48,-24,0,24,48]){const t=naive+delta*3600000;offsets.add(Date.parse(local(t)+"Z")-t)}
 const matches=[...offsets].map(off=>naive-off).filter(t=>local(t)===target);
 if(matches.length!==1)throw Error("La hora coincide con un cambio de horario. Elegí una hora inequívoca o indicá que no la conocés.");
 return new Date(matches[0]);
}
export function chart(p){
 const data=normalizePerson(p),date=localToUTC(data),t=A.MakeTime(date);
 const planets=bodies.map(([name,body,topic])=>{const longitude=wrap(A.Ecliptic(A.GeoVector(body,t,true)).elon);return {name,topic,longitude,sign:sign(longitude)}});
 let ascendant=null;
 if(data.time!==null){
  const rot=A.CombineRotation(A.Rotation_ECT_EQD(t),A.Rotation_EQD_HOR(t,new A.Observer(data.lat,data.lon,0)));
  const hor=l=>A.RotateVector(rot,new A.Vector(Math.cos(rad(l)),Math.sin(rad(l)),0,t));
  const l=wrap(Math.atan2(-hor(0).z,hor(90).z)*180/Math.PI);
  const candidates=[l,wrap(l+180)];ascendant=candidates.find(x=>{const h=A.HorizonFromVector(hor(x),"");return h.lon>0&&h.lon<180});
  if(!Number.isFinite(ascendant))throw Error("No se pudo determinar el ascendente en esta ubicación.");
 }
 const first=ascendant===null?null:Math.floor(ascendant/30);
 for(const planet of planets)planet.house=first===null?null:((Math.floor(planet.longitude/30)-first+12)%12)+1;
 return {person:data,utc:date.toISOString(),planets,ascendant,ascSign:ascendant===null?null:sign(ascendant),houses:first===null?[]:Array.from({length:12},(_,i)=>signs[(first+i)%12])};
}
export function aspects(a,b=null){
 const found=[],types=[[0,"Conjunción",8],[60,"Sextil",5],[90,"Cuadratura",7],[120,"Trígono",7],[180,"Oposición",8]];
 for(let i=0;i<a.length;i++)for(let j=b?0:i+1;j<(b||a).length;j++){
  const x=a[i],y=(b||a)[j],d=Math.min(wrap(x.longitude-y.longitude),wrap(y.longitude-x.longitude));
  for(const [angle,type,orb] of types){const error=Math.abs(d-angle);if(error<=orb)found.push({a:x.name,b:y.name,type,orb:error});}
 }
 return found.sort((x,y)=>x.orb-y.orb);
}
export function prepareReport(sku,births){
 if(!["personal","dos"].includes(sku)||!Array.isArray(births)||births.length!==(sku==="dos"?2:1))throw Error("Datos incompletos.");
 return births.map(chart);
}

const C={bg:rgb(.024,.037,.10),panel:rgb(.055,.074,.17),gold:rgb(.95,.75,.40),txt:rgb(.90,.92,.98),muted:rgb(.65,.71,.87),line:rgb(.22,.29,.45)};
const allowed=s=>String(s).normalize("NFC").replace(/[^\x20-\x7e\xa0-\xff\u2013\u2014\u2019\u2022\u2026]/g,"?");
const pos=p=>p.sign+" "+(p.longitude%30).toFixed(1)+"°";
const meanings={"Conjunción":"unir enfoques y observar dónde se intensifican.","Sextil":"buscar oportunidades pequeñas para cooperar.","Cuadratura":"reconocer tensiones y negociar alternativas.","Trígono":"aprovechar la facilidad sin darla por sentada.","Oposición":"encontrar un punto medio entre necesidades distintas."};
const houseTopics=["identidad","recursos","comunicación","hogar","creatividad","rutinas","vínculos","transformación","aprendizaje","vocación","comunidad","introspección"];
export async function generatePdf(sku,charts){
 const doc=await PDFDocument.create(),font=await doc.embedFont(StandardFonts.Helvetica),bold=await doc.embedFont(StandardFonts.HelveticaBold);
 const width=595,height=842;
 doc.setTitle(sku==="dos"?"Atlas de Dos Cielos":"Atlas Astral Personal");doc.setAuthor("Cielo Propio");
 const line=(p,s,x,y,size=12,color=C.txt,f=font)=>p.drawText(allowed(s),{x,y,size,font:f,color});
 const para=(p,s,x,y,max=499,size=12,color=C.txt)=>{let row="";for(const word of allowed(s).split(/\s+/)){const next=row?row+" "+word:word;if(font.widthOfTextAtSize(next,size)>max&&row){line(p,row,x,y,size,color);y-=size+6;row=word;}else row=next;}if(row){line(p,row,x,y,size,color);y-=size+6;}return y;};
 const newPage=(title,kicker)=>{const p=doc.addPage([width,height]);p.drawRectangle({x:0,y:0,width,height,color:C.bg});p.drawRectangle({x:30,y:30,width:535,height:782,borderColor:C.line,borderWidth:.7});for(let i=0;i<55;i++){const x=35+((i*151+17)%525),y=38+((i*197+73)%764);p.drawCircle({x,y,size:i%7===0?1.15:.5,color:C.line});}line(p,"C I E L O   P R O P I O",49,785,10,C.gold,bold);line(p,title,49,746,23,C.txt,bold);line(p,kicker,49,722,11,C.muted);return p;};
 const section=(p,label,text,y)=>{line(p,label,49,y,15,C.gold,bold);return para(p,text,49,y-22)-15};
 const chartPage=(c)=>{const p=newPage("Tu cielo de nacimiento",c.person.name);let y=690;y=para(p,c.person.date+"  |  "+(c.person.time??"Hora desconocida")+"  |  "+c.person.city,49,y);y=para(p,c.person.zone+"  |  coordenadas "+c.person.lat+", "+c.person.lon,49,y,499,10,C.muted);
 const cx=297,cy=488,r=151;p.drawCircle({x:cx,y:cy,size:r,borderColor:C.gold,borderWidth:1});p.drawCircle({x:cx,y:cy,size:r-29,borderColor:C.line,borderWidth:.7});
 for(let i=0;i<12;i++){const l=rad(180-i*30),m=rad(180-(i*30+15));p.drawLine({start:{x:cx,y:cy},end:{x:cx+r*Math.cos(l),y:cy+r*Math.sin(l)},thickness:.55,color:C.line});line(p,signs[i].slice(0,3),cx+(r-18)*Math.cos(m)-10,cy+(r-18)*Math.sin(m)-3,8,C.muted,bold);}
 const labels=["So","Lu","Me","Ve","Ma","Ju","Sa","Ur","Ne","Pl"];c.planets.forEach((b,i)=>{const l=rad(180-b.longitude),rr=57+(i%4)*13;p.drawCircle({x:cx+rr*Math.cos(l),y:cy+rr*Math.sin(l),size:7,color:C.panel,borderColor:C.gold,borderWidth:.5});line(p,labels[i],cx+rr*Math.cos(l)-6,cy+rr*Math.sin(l)-2.5,7,C.gold,bold);});
 if(c.ascendant!==null){const t=rad(180-c.ascendant);p.drawLine({start:{x:cx+r*.75*Math.cos(t),y:cy+r*.75*Math.sin(t)},end:{x:cx+r*Math.cos(t),y:cy+r*Math.sin(t)},thickness:2,color:C.gold});}
 line(p,"Posiciones eclípticas tropicales",49,313,13,C.gold,bold);c.planets.forEach((b,i)=>{const x=i<5?49:307,yy=286-(i%5)*31;line(p,b.name,x,yy,11,C.txt,bold);line(p,pos(b)+(b.house?" · C"+b.house:""),x+85,yy,10,C.muted);});
 line(p,c.ascendant===null?"Ascendente: no calculado (hora desconocida)":"Ascendente: "+c.ascSign+" "+(c.ascendant%30).toFixed(1)+"°",49,120,13,C.gold,bold);
 para(p,c.ascendant===null?"Se usó el mediodía local para las posiciones. La Luna y otros puntos pueden variar; no se inventan casas.":"Casas por signo entero (Whole Sign). El Ascendente se calcula con el horizonte oriental y la hora local.",49,94,499,10,C.muted);};
 const interpretation=(c)=>{const p=newPage("Lectura personal",c.person.name+" · interpretaciones simbólicas");let y=682;
 for(const [i,b] of c.planets.slice(0,5).entries()){const idx=signs.indexOf(b.sign);y=section(p,b.name+" en "+b.sign,readings[i]+" "+signNotes[idx]+". "+prompts[i],y);}
 const a=aspects(c.planets).slice(0,2);for(const x of a){y=section(p,x.a+" / "+x.b+" · "+x.type,"La lectura simbólica invita a "+meanings[x.type]+" Orbe: "+x.orb.toFixed(1)+"°.",y);}
 if(y>75)para(p,"Las posiciones se calculan astronómicamente; los significados son convenciones de astrología, no predicciones ni diagnósticos.",49,y,499,10,C.muted);};
 const deeper=c=>{const p=newPage("Tu mapa en profundidad",c.person.name+" · casas y planetas lentos");let y=682;
 for(const b of c.planets.slice(5)){y=para(p,b.name+" en "+b.sign+": "+b.topic+" en relación con "+themes[signs.indexOf(b.sign)]+".",49,y,499,12);y-=7;}
 line(p,"Casas y ámbitos de reflexión",49,y-10,15,C.gold,bold);y-=35;
 if(c.houses.length){c.houses.forEach((s,i)=>{const col=i<6?49:307,yy=y-(i%6)*29;line(p,(i+1)+". "+s,col,yy,11,C.gold,bold);line(p,houseTopics[i],col+111,yy,10,C.muted);});y-=185;}else{y=para(p,"Sin hora de nacimiento no se calculan casas.",49,y);}
 if(y>180){const rest=aspects(c.planets).slice(2,4);for(const x of rest){y=para(p,x.a+" / "+x.b+" · "+x.type+": "+meanings[x.type]+" Orbe "+x.orb.toFixed(1)+"°.",49,y,499,11);y-=5;}}
 section(p,"Pregunta para tu diario","Elegí una situación cotidiana. ¿Qué parte depende de tus decisiones y qué parte de factores que no controlás? Usá la carta como metáfora, no como destino.",y-10);};
 if(sku==="personal"){chartPage(charts[0]);interpretation(charts[0]);deeper(charts[0]);}
 else {for(const c of charts){chartPage(c);interpretation(c);}const p=newPage("Dos cielos, un encuentro",charts.map(c=>c.person.name).join(" + "));let y=682;for(let i=0;i<2;i++){const c=charts[i];y=section(p,c.person.name+" · Sol y Luna","Sol: "+c.planets[0].sign+" ("+themes[signs.indexOf(c.planets[0].sign)]+"). Luna: "+c.planets[1].sign+" ("+themes[signs.indexOf(c.planets[1].sign)]+"). Busquen ejemplos concretos, no etiquetas fijas.",y);}for(const a of aspects(charts[0].planets,charts[1].planets).filter(a=>["Sol","Luna","Mercurio","Venus","Marte"].includes(a.a)&&["Sol","Luna","Mercurio","Venus","Marte"].includes(a.b)).slice(0,4)){y=section(p,a.a+" de A / "+a.b+" de B · "+a.type,"Orbe "+a.orb.toFixed(1)+"°. Este símbolo propone "+meanings[a.type]+" No mide compatibilidad real.",y);}if(y>90)para(p,"Conversen sobre límites, acuerdos y afecto. Ninguna configuración determina si una relación debe continuar.",49,y,499,10,C.muted);}
 const pages=doc.getPages();pages.forEach((p,i)=>{line(p,"ASTRONOMÍA: Astronomy Engine 2.1.19 | Lectura simbólica, no predicción.",49,48,8,C.muted);line(p,(i+1)+"/"+pages.length,519,48,8,C.gold);});
 return doc.save();
}
export async function pdfResponse(sku,charts){
 const bytes=await generatePdf(sku,charts);return new Response(bytes,{headers:{"Content-Type":"application/pdf","Content-Disposition":'attachment; filename="cielo-propio-'+sku+'.pdf"',"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}});
}
