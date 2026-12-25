// Checkout Pro Orders, separate from the legacy Preferences flow.
import {createHmac,createHash,timingSafeEqual} from "node:crypto";
import {getProduct,json} from "./catalog.mjs";
import {uuid,api,authorized,cookieName,mac,equal} from "./mp-core.mjs";
import {pdfResponse} from "./report-core.mjs";
const orderId=/^ORD(?:TST)?[A-Z0-9]{20,40}$/;
const money=/^\d{1,10}(?:\.\d{1,2})?$/;
const cents=x=>money.test(String(x??""))?Math.round(Number(x)*100):NaN;
export const emailValid=x=>typeof x==="string"&&x.length<=200&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x);
const validId=(id,live)=>orderId.test(id||"")&&(live?!id.startsWith("ORDTST"):id.startsWith("ORDTST"));
function validOrder(o,row,id){
 return validId(id,row.live)&&o?.id===id&&o.type==="online"&&o.processing_mode==="manual"&&o.external_reference===row.id&&String(o.user_id)===row.seller&&String(o.integration_data?.application_id)===row.application&&o.country_code==="ARG"&&o.currency==="ARS"&&cents(o.total_amount)===cents(row.value);
}
function validRedirect(o){
 try{const u=new URL(o.checkout_url);return u.origin==="https://www.mercadopago.com.ar"&&!u.username&&!u.password&&u.pathname.startsWith("/checkout/")&&u.searchParams.get("order_id")===o.id?u.href:null}catch{return null}
}
const cookie=(c,id)=>cookieName(id)+"="+mac(c,id)+"; Secure; HttpOnly; SameSite=Lax; Path=/; Max-Age="+(c.live?2592000:86400);
export async function orderStart(req,c,db,id,sku,value,send=fetch,charts,email){
 if(!uuid.test(id)||!getProduct(sku)||c.price(sku)!==value||!emailValid(email))return json({error:"Precio, producto o correo inválido"},400);
 if(c.live&&!Array.isArray(charts))return json({error:"Datos de informe inválidos"},400);
 const account=await api(c,send,"/users/me");
 if(!account?.id||(c.live?(account.tags?.includes("test_user")||String(account.id)!==c.seller):!account.tags?.includes("test_user")))return json({error:"La cuenta vendedora no corresponde al entorno configurado"},503);
 const title=(c.live?"Velo Violeta | ":"PRUEBA - ")+getProduct(sku).name,back=c.origin+"/checkout.html?mp="+id;
 const body={type:"online",processing_mode:"manual",capture_mode:"automatic_async",total_amount:value,external_reference:id,description:title,payer:{email},items:[{external_code:sku,title,quantity:1,unit_price:value}],config:{online:{success_url:back,failure_url:back,pending_url:back,auto_return:"approved"},payment_method:{not_allowed_types:["ticket","atm"]}},expiration_time:"PT1H"};
 const digest=createHash("sha256").update(JSON.stringify(body)).digest("hex");
 const row={id,sku,value,seller:String(account.id),application:c.application,live:!!c.live,apiMode:"orders",phase:"creating",created:Date.now(),digest,...(charts?{charts}:{})};
 const lock=await db.setJSON(id,row,{onlyIfNew:true});
 if(!lock.modified)return json({error:"La orden ya existe. Revisá el estado antes de repetir el pago."},409);
 const o=await api(c,send,"/v1/orders",body,id),url=validRedirect(o);
 if(!url||!validOrder(o,row,o.id)||o.status!=="created")throw Error("Invalid order response");
 const r=await db.getWithMetadata(id,{type:"json"});
 if(!(await db.setJSON(id,{...row,phase:"created",order:o.id},{onlyIfMatch:r.etag})).modified)throw Error("Race");
 return json({url},200,{"Set-Cookie":cookie(c,id)});
}
async function inspect(c,db,row,o){
 if(!validOrder(o,row,row.order))return "unverified";
 const t=o.transactions,ps=t?.payments||[];
 if(o.status==="refunded"||o.status==="charged_back"||["refunded","partially_refunded"].includes(o.status_detail)||t?.refunds?.length||t?.chargebacks?.length||ps.some(p=>["refunded","charged_back"].includes(p.status)||["refunded","partially_refunded"].includes(p.status_detail)))return "refunded_or_disputed";
 if(o.status!=="processed"||o.status_detail!=="accredited")return ["created","processing","failed","expired","canceled","action_required"].includes(o.status)?o.status:"review";
 const paid=ps.filter(p=>p.status==="processed"&&p.status_detail==="accredited");
 if(!paid.length||paid.some(p=>!/^PAY[A-Z0-9]{20,40}$/.test(p.id||"")||!Number.isFinite(cents(p.paid_amount))||cents(p.amount)!==cents(p.paid_amount))||paid.reduce((sum,p)=>sum+cents(p.paid_amount),0)!==cents(row.value)||cents(o.total_paid_amount)!==cents(row.value))return "review";
 const key="confirmed/"+row.id;
 await db.setJSON(key,{id:row.id,order:o.id,sku:row.sku,value:row.value,payments:paid.map(p=>p.id),mode:c.live?"live":"sandbox"},{onlyIfNew:true});
 const rec=await db.get(key,{type:"json"});
 return rec?.order===o.id?(c.live?"live_confirmed":"sandbox_confirmed"):"review";
}
export async function orderState(req,c,db,send=fetch){
 const id=new URL(req.url).searchParams.get("mp");
 if(!uuid.test(id||"")||!authorized(req,c,id))return json({error:"Sesión de compra no válida"},403);
 const row=await db.get(id,{type:"json"});
 if(!row||row.apiMode!=="orders"||row.phase!=="created"||row.application!==c.application||row.live!==!!c.live||!validId(row.order,row.live))return json({estado:"pending"});
 const o=await api(c,send,"/v1/orders/"+row.order),estado=await inspect(c,db,row,o);
 if(new URL(req.url).searchParams.get("download")==="1"){
  if(!c.live||estado!=="live_confirmed"||!Array.isArray(row.charts)||Date.now()>row.created+30*86400000)return json({error:"Descarga no disponible"},403);
  return pdfResponse(row.sku,row.charts);
 }
 return json({estado,...(estado==="live_confirmed"&&Date.now()<=row.created+30*86400000?{download:"/api/checkout?mp="+id+"&download=1"}:{})});
}
export function orderSignature(req,secret){
 const u=new URL(req.url),id=u.searchParams.get("data.id"),rid=req.headers.get("x-request-id"),parts=Object.fromEntries((req.headers.get("x-signature")||"").split(",").map(x=>x.trim().split("=")));
 if(!secret||!orderId.test(id||"")||!rid||!/^[0-9]{10,13}$/.test(parts.ts||""))return false;
 const stamp=Number(parts.ts)*(parts.ts.length===10?1000:1);
 if(Math.abs(Date.now()-stamp)>10*60000)return false;
 // Mercado Pago's current official SDK preserves case in the manifest.
 return equal(parts.v1,createHmac("sha256",secret).update("id:"+id+";request-id:"+rid+";ts:"+parts.ts+";").digest("hex"));
}
export async function orderWebhook(req,c,db,send=fetch){
 if(req.method!=="POST")return json({},405);const u=new URL(req.url);
 if(u.searchParams.get("type")!=="order")return new Response(null,{status:204});
 if(!orderSignature(req,c.secret))return json({},401);
 const id=u.searchParams.get("data.id");
 if(!validId(id,c.live))return json({},403);
 const o=await api(c,send,"/v1/orders/"+id);
 if(o?.id!==id||!uuid.test(o.external_reference||""))return json({},400);
 const row=await db.get(o.external_reference,{type:"json"});
 if(row?.apiMode==="orders"&&row.application===c.application&&row.phase==="created"&&validOrder(o,row,id))await inspect(c,db,row,o);
 return json({ok:true});
}
