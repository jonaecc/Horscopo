// Adaptado de vender.mjs y webhook.mjs de PlantillaMake-integracion.
import {createHmac,timingSafeEqual} from "node:crypto";
import {getProduct,json} from "./catalog.mjs";
import {pdfResponse} from "./report-core.mjs";
export const uuid=/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/;
const paymentId=/^\d{1,24}$/;
export const cookieName=id=>"__Host-cpmp-"+id;
export const mac=(c,id)=>createHmac("sha256",c.session).update(c.origin+"|"+id).digest("hex");
export const equal=(a,b)=>/^[a-f0-9]{64}$/i.test(a||"")&&timingSafeEqual(Buffer.from(a,"hex"),Buffer.from(b,"hex"));
export function authorized(req,c,id){
 const raw=req.headers.get("cookie")?.split(/;\s*/).find(x=>x.startsWith(cookieName(id)+"="))?.split("=")[1];
 return equal(raw,mac(c,id));
}
export function firmado(req,clave){
 const url=new URL(req.url),id=url.searchParams.get("data.id"),rid=req.headers.get("x-request-id");
 const parts=Object.fromEntries((req.headers.get("x-signature")||"").split(",").map(x=>x.trim().split("=")));
 if(!clave||!rid||!paymentId.test(id||"")||!/^\d+$/.test(parts.ts||""))return false;
 const digest=createHmac("sha256",clave).update("id:"+id+";request-id:"+rid+";ts:"+parts.ts+";").digest("hex");
 return equal(parts.v1,digest);
}
export async function api(c,send,path,body,id){
 const r=await send("https://api.mercadopago.com"+path,{method:body?"POST":"GET",redirect:"error",headers:{Authorization:"Bearer "+c.token,"Content-Type":"application/json",...(id?{"X-Idempotency-Key":id}:{})},body:body?JSON.stringify(body):undefined});
 if(!r.ok)throw Error("MP unavailable");
 return r.json();
}
function valid(p,row,id){
 return (!row.live||p.live_mode===true)&&p.external_reference===row.id&&String(p.collector_id)===row.seller&&p.currency_id==="ARS"&&Number(p.transaction_amount)===Number(row.value)&&String(p.id)===id;
}
export async function start(req,c,db,id,sku,value,send=fetch,charts){
 if(!uuid.test(id)||!getProduct(sku)||c.price(sku)!==value)return json({error:"Precio o producto inválido"},409);
 const account=await api(c,send,"/users/me");
 if(!account?.id||(c.live?(account.tags?.includes("test_user")||String(account.id)!==c.seller):!account.tags?.includes("test_user")))return json({error:"La cuenta vendedora no corresponde al entorno configurado"},503);
 const seller=String(account.id);
 if(c.live&&!Array.isArray(charts))return json({error:"Datos de informe inválidos"},400);
 const row={id,sku,value,seller,live:!!c.live,phase:"creating",created:Date.now(),...(charts?{charts}:{})};
 const result=await db.setJSON(id,row,{onlyIfNew:true});
 if(!result.modified)return json({error:"La orden ya existe. Revisá su estado; no repitas el pago."},409);
 const back=c.origin+"/checkout.html?mp="+id;
 const pref=await api(c,send,"/checkout/preferences",{items:[{id:sku,title:(c.live?"Velo Violeta | ":"PRUEBA - ")+getProduct(sku).name,quantity:1,currency_id:"ARS",unit_price:Number(value)}],external_reference:id,notification_url:c.origin+"/api/mp/webhook",back_urls:{success:back,pending:back,failure:back},auto_return:"approved",payment_methods:{excluded_payment_types:[{id:"ticket"},{id:"atm"}]}},id);
 const link=new URL(pref.init_point);
 if(!pref.id||String(pref.collector_id)!==seller||!["https://www.mercadopago.com.ar","https://www.mercadopago.com"].includes(link.origin)||link.username||link.password)throw Error("Invalid redirect");
 const r=await db.getWithMetadata(id,{type:"json"});
 if(!(await db.setJSON(id,{...row,phase:"created",preference:pref.id},{onlyIfMatch:r.etag})).modified)throw Error("Race");
 return json({url:link.href},200,{"Set-Cookie":cookieName(id)+"="+mac(c,id)+"; Secure; HttpOnly; SameSite=Lax; Path=/; Max-Age="+(c.live?2592000:86400)});
}
async function inspect(c,db,row,p,send){
 const id=String(p.id);
 if(!paymentId.test(id)||!valid(p,row,id))return "unverified";
 if(p.status!=="approved"||Number(p.transaction_amount_refunded||0)!==0)return Number(p.transaction_amount_refunded||0)>0?"refunded":p.status==="approved"?"unverified":p.status;
 const key="confirmed/"+row.id;
 await db.setJSON(key,{id:row.id,payment:id,sku:row.sku,value:row.value,mode:c.live?"live":"sandbox"},{onlyIfNew:true});
 const rec=await db.get(key,{type:"json"});
 return rec?.payment===id?(c.live?"live_confirmed":"sandbox_confirmed"):"review";
}
export async function state(req,c,db,send=fetch){
 const id=new URL(req.url).searchParams.get("mp");
 if(!uuid.test(id||"")||!authorized(req,c,id))return json({error:"Sesión de compra no válida"},403);
 const row=await db.get(id,{type:"json"});
 if(!row||row.phase!=="created")return json({estado:"pending"});
 const data=await api(c,send,"/v1/payments/search?sort=date_created&criteria=desc&external_reference="+id);
 const candidates=(data.results||[]).filter(p=>valid(p,row,String(p.id)));
 const paid=candidates.filter(p=>p.status==="approved"&&Number(p.transaction_amount_refunded||0)===0);
 if(paid.length>1)return json({estado:"review"});
 const estado=paid.length?await inspect(c,db,row,paid[0],send):candidates.length?await inspect(c,db,row,candidates[0],send):"pending";
 if(new URL(req.url).searchParams.get("download")==="1"){
  if(!c.live||estado!=="live_confirmed"||!Array.isArray(row.charts)||Date.now()>row.created+30*86400000)return json({error:"Descarga no disponible"},403);
  return pdfResponse(row.sku,row.charts);
 }
 return json({estado,...(estado==="live_confirmed"&&Date.now()<=row.created+30*86400000?{download:"/api/checkout?mp="+id+"&download=1"}:{})});
}
export async function webhook(req,c,db,send=fetch){
 if(req.method!=="POST")return json({},405);
 const url=new URL(req.url);
 if(url.searchParams.get("type")!=="payment")return new Response(null,{status:204});
 if(!firmado(req,c.secret))return json({},401);
 const payment=url.searchParams.get("data.id");
 const p=await api(c,send,"/v1/payments/"+payment);
 if(String(p.id)!==payment||!uuid.test(p.external_reference||""))return json({},400);
 const row=await db.get(p.external_reference,{type:"json"});
 if(row?.phase==="created"&&valid(p,row,payment))await inspect(c,db,row,p,send);
 return json({ok:true});
}
