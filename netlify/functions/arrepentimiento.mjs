import {getStore} from "@netlify/blobs";
import {randomUUID} from "node:crypto";
import {live,sellerInfo} from "../../catalog.mjs";
export const config={path:"/api/arrepentimiento",rateLimit:{windowLimit:8,windowSize:60,aggregateBy:["ip","domain"]}};
const headers={"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store","Content-Security-Policy":"default-src 'none'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'","X-Content-Type-Options":"nosniff"};
const esc=s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;");
const response=(s,status=200)=>new Response('<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Cielo Propio · Solicitud de arrepentimiento</title><main><h1>Botón de arrepentimiento</h1>'+s+'<p><a href="/">Volver al inicio</a></p></main></html>',{status,headers});
export async function request(req,ctx,env,get){
 const origin=new URL(req.url).origin;
 if(!live(req,ctx,env))return response("No hay ventas habilitadas.",404);
 if(req.method==="GET")return response('<p>Podés enviar una solicitud sin crear una cuenta. Conservá el número de recepción. El vendedor evaluará la solicitud y te responderá en el correo indicado.</p><form method="post"><p><label>Correo de contacto <input required type="email" name="email" maxlength="200"></label></p><p><label>Referencia del pago u orden (si la tenés) <input name="reference" maxlength="100"></label></p><p><label>Detalles opcionales <textarea name="message" maxlength="500"></textarea></label></p><button>Enviar solicitud</button></form>');
 if(req.method!=="POST"||req.headers.get("origin")!==origin||req.headers.get("content-type")!=="application/x-www-form-urlencoded")return response("Solicitud inválida.",403);
 try{const raw=await req.text();if(raw.length>3000)return response("Solicitud demasiado extensa.",400);const f=new URLSearchParams(raw),email=f.get("email")||"",reference=f.get("reference")||"",message=f.get("message")||"";
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||email.length>200||reference.length>100||message.length>500)return response("Verificá el correo y los datos.",400);
  const id=randomUUID();const db=get({name:"cielo-live-solicitudes",consistency:"strong"});
  const r=await db.setJSON(id,{id,email,reference,message,received:new Date().toISOString(),status:"pending"},{onlyIfNew:true});if(!r.modified)throw Error();
  return response('<p>Solicitud recibida. Número de recepción: <strong>'+esc(id)+'</strong>.</p><p>Conservalo para hacer el seguimiento. Soporte: '+esc(sellerInfo(env)?.contact||env.get("CIELO_LIVE_CONTACT_EMAIL"))+'.</p>');
 }catch{return response("No fue posible guardar la solicitud. Reintentá o contactá al soporte.",503);}
}
export default (req,ctx)=>request(req,ctx,globalThis.Netlify?.env,getStore);
