import {randomUUID,createHmac,timingSafeEqual} from "node:crypto";
import {isDeepStrictEqual} from "node:util";

export const route={path:"/api/paypal",rateLimit:{windowLimit:25,windowSize:60,aggregateBy:["ip","domain"]}};
export const production=c=>c?.deploy?.context==="production" && c.deploy.published===true;
export const preview=c=>["dev","branch-deploy","deploy-preview"].includes(c?.deploy?.context)&&c.deploy.published===false;
export const blocked=()=>new Response("Operación no disponible.",{status:404,headers:{"Cache-Control":"no-store"}});
const uuid=/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/, orderId=/^[A-Z0-9]{10,32}$/;
export function settings(req,ctx,env,template=false){
 const live=production(ctx);
 if(!live&&!preview(ctx))return;
 const mode=live?"LIVE":"SANDBOX", get=k=>env?.get("PAYPAL_"+mode+"_"+k);
 const origin=new URL(req.url).origin;
 if(get("ENABLED")!=="si"||get("ORIGIN")!==origin||!origin.startsWith("https://"))return;
 const currency=get("CURRENCY"),merchant=get("MERCHANT_ID"),rate=get("ARS_POR_UNIDAD");
 if(!/^(AUD|CAD|CHF|CZK|DKK|EUR|GBP|HKD|ILS|MXN|NOK|NZD|PHP|PLN|SEK|SGD|THB|USD)$/.test(currency)||!/^[A-Z0-9]{13}$/.test(merchant||""))return;
 if(template&&(!/^[1-9]\d{0,7}(\.\d{1,4})?$/.test(rate)))return;
 const client=get("CLIENT_ID"),secret=get("SECRET");
 if(!client||!secret)return;
 return {live,origin,merchant,currency,client,secret,rate,get,api:live?"https://api-m.paypal.com":"https://api-m.sandbox.paypal.com",
  web:live?"https://www.paypal.com":"https://www.sandbox.paypal.com",name:live?"paypal-live":"paypal-sandbox"};
}
export function convert(ars,rate){
 if(!Number.isSafeInteger(ars)||ars<=0)throw Error();
 const [whole,frac=""]=rate.split("."), divisor=BigInt(whole+frac.padEnd(4,"0"));
 const cents=(BigInt(ars)*1000000n+divisor/2n)/divisor;
 if(cents<=0n||cents>99999999999n)throw Error();
 return String(cents/100n)+"."+String(cents%100n).padStart(2,"0");
}
export async function reserve(db,c,quote,id=randomUUID()){
 if(!Number.isFinite(quote.expires)||quote.expires<=Date.now()||!uuid.test(id)||! /^(0|[1-9]\d{0,8})\.\d{2}$/.test(quote.value)||!(Number(quote.value)>0))throw Error();
 const row={...quote,id,merchant:c.merchant,currency:c.currency,origin:c.origin,live:c.live,phase:"new"};
 const r=await db.setJSON(id,row,{onlyIfNew:true});
 if(!r.modified){
  const old=(await db.getWithMetadata(id,{type:"json"}))?.data;
  if(!old||old.phase!=="new"||old.expires<=Date.now()||
    Object.keys(row).some(k=>k!=="expires"&&!isDeepStrictEqual(old[k],row[k])))throw Error();
 }
 return {id:"pp-"+id,url:c.origin+route.path+"?q="+id};
}
const escape=s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;");
const headers={"Cache-Control":"private, no-store","Referrer-Policy":"no-referrer","X-Content-Type-Options":"nosniff"};
function page(c,text,extra={},form=false){
 const policy="default-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'self' "+c.web;
 return new Response('<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PayPal</title><h1>PayPal'+(c.live?"":" Sandbox")+'</h1>'+(c.live?"":"<p>Prueba sin dinero real ni archivos comerciales.</p>")+text+"</html>",
 {headers:{...headers,"Content-Type":"text/html; charset=utf-8","Content-Security-Policy":policy,...(form?{"Referrer-Policy":"same-origin"}:{}),...extra}});
}
function cookie(c,q){
 return createHmac("sha256",c.secret).update([c.origin,c.merchant,q.id,q.order,q.expires].join("|")).digest("hex");
}
const session=q=>"__Host-pp-"+q.id;
function authorized(req,c,q){
 const v=req.headers.get("cookie")?.split(/;\s*/).find(x=>x.startsWith(session(q)+"="))?.split("=")[1];
 return /^[0-9a-f]{64}$/.test(v||"")&&timingSafeEqual(Buffer.from(v),Buffer.from(cookie(c,q)));
}
async function api(c,send){
 const auth=await send(c.api+"/v1/oauth2/token",{method:"POST",redirect:"error",headers:{Authorization:"Basic "+Buffer.from(c.client+":"+c.secret).toString("base64")},body:new URLSearchParams({grant_type:"client_credentials"})});
 if(!auth.ok)throw Error();
 const token=(await auth.json()).access_token;
 if(!token)throw Error();
 return async(path,body,key)=>{
  const r=await send(c.api+path,{method:body?"POST":"GET",redirect:"error",headers:{Authorization:"Bearer "+token,"Content-Type":"application/json",Prefer:"return=representation",...(key?{"PayPal-Request-Id":key}:{})},body:body?JSON.stringify(body):undefined});
  if(!r.ok)throw Error();
  return r.json();
 };
}
const same=(a,q)=>a?.value===q.value&&a.currency_code===q.currency;
function validated(data,q){
 const u=data.purchase_units?.[0];
 if(data.id!==q.order||data.intent!=="CAPTURE"||data.purchase_units?.length!==1||u?.reference_id!==q.id||
    u.payee?.merchant_id!==q.merchant||!same(u.amount,q))throw Error();
 return u;
}
export async function serve(req,c,db,ops,send=fetch){
 try{
  const url=new URL(req.url),p=url.searchParams,id=p.get("q"),step=p.get("step");
  if(!c||p.getAll("q").length!==1||p.getAll("step").length>1||p.getAll("token").length>1||url.origin!==c.origin||url.pathname!==route.path||!uuid.test(id)||!["GET","POST"].includes(req.method))return blocked();
  const post=req.method==="POST";
  if(post&&(req.headers.get("origin")!==c.origin||req.headers.get("content-type")!=="application/x-www-form-urlencoded"))return blocked();
  const key=route.path+"?q="+id;
  let row=await db.getWithMetadata(id,{type:"json"}),q=row?.data;
  if(!q||q.id!==id||q.live!==c.live||q.origin!==c.origin||q.merchant!==c.merchant||q.currency!==c.currency)return blocked();
  const write=async patch=>{
   const next={...q,...patch};
   const r=await db.setJSON(id,next,{onlyIfMatch:row.etag});
   if(!r.modified)throw Error();
   row=await db.getWithMetadata(id,{type:"json"});
   q=row.data;
   if(q.phase!==next.phase)throw Error();
  };
  if(step==="cancel"&&q.phase==="created"&&!post&&authorized(req,c,q)){
   return page(c,'Volviste sin confirmar. <a href="'+key+'">Revisar pago</a>');
  }
  if(q.order&&!authorized(req,c,q))return blocked();
  if(step==="download"){
   if(post||!c.live||!ops.download||q.phase!=="done"||q.until<=Date.now()||p.size!==2)return blocked();
   const call=await api(c,send),data=await call("/v2/checkout/orders/"+q.order);
   const u=validated(data,q),caps=u.payments?.captures;
   if(data.status!=="COMPLETED"||caps?.length!==1||caps[0].id!==q.capture||caps[0].status!=="COMPLETED"||
      !same(caps[0].amount,q)||u.payments.refunds?.length)return blocked();
   const cap=await call("/v2/payments/captures/"+q.capture);
   if(cap.id!==q.capture||cap.status!=="COMPLETED"||!same(cap.amount,q)||(cap.supplementary_data?.related_ids?.order_id??q.order)!==q.order)return blocked();
   return await ops.download(q);
  }
  if(q.expires<=Date.now()&&!["capturing","captured","done"].includes(q.phase))return blocked();
  if(step==="return"&&(!q.order||p.get("token")!==q.order))return blocked();
  if(step&&step!=="return")return blocked();
  if(!post){
   const text=escape(q.label||q.sku)+" · "+(q.ars?escape(q.ars)+" ARS · "+escape(q.rate)+" ARS por "+q.currency+" · ":"")+q.value+" "+q.currency;
   return page(c,'<p>'+text+'</p><form method="post" action="'+key+(q.order?"&amp;step=return&amp;token="+q.order:"")+'"><button>'+(q.order?"Verificar y confirmar":"Continuar a PayPal")+'</button></form>',{},true);
  }
  const orders="/v2/checkout/orders";
  if(q.phase==="new"){
   if(step||!await ops.valid(q))return blocked();
   const call=await api(c,send),back=c.origin+key+"&step=";
   const data=await call(orders,{intent:"CAPTURE",purchase_units:[{reference_id:id,description:q.label||q.sku,amount:{currency_code:q.currency,value:q.value}}],
    payment_source:{paypal:{experience_context:{shipping_preference:"NO_SHIPPING",return_url:back+"return",cancel_url:back+"cancel"}}}},id);
   const link=new URL(data.links?.find(l=>["payer-action","approve"].includes(l.rel))?.href);
   if(!orderId.test(data.id)||link.origin!==c.web||link.username||link.password||link.searchParams.get("token")!==data.id)return blocked();
   await write({order:data.id,phase:"created"});
   return new Response(null,{status:303,headers:{...headers,Location:link.href,"Set-Cookie":session(q)+"="+cookie(c,q)+"; Secure; HttpOnly; SameSite=Lax; Path=/; Max-Age="+(c.live?2592000:86400)}});
  }
  if(step!=="return")return blocked();
  if(q.phase==="created"||q.phase==="capturing"){
   const call=await api(c,send),path=orders+"/"+q.order;
   let data=await call(path);
   validated(data,q);
   if(data.status==="APPROVED"){
    if(q.expires<=Date.now()||!await ops.valid(q))return blocked();
    if(q.phase==="created")await write({phase:"capturing"});
    await call(path+"/capture",{},"c-"+id);
    data=await call(path);
   }
   const u=validated(data,q),caps=u.payments?.captures,cap=caps?.[0];
   if(q.phase!=="capturing"||data.status!=="COMPLETED"||caps?.length!==1||!orderId.test(cap?.id)||
      cap.status!=="COMPLETED"||!same(cap.amount,q)||u.payments?.refunds?.length)return blocked();
   await write({phase:"captured",capture:cap.id});
  }
  if(q.phase==="captured"){
   if(!await ops.apply(q))return page(c,"Cobro recibido. Requiere revisión del negocio. No vuelvas a pagar.");
   await write({phase:"done",until:Date.now()+(ops.retentionMs||900000)});
  }
  if(q.phase!=="done")return blocked();
  return page(c,"Pago confirmado. "+(ops.download&&c.live&&q.until>Date.now()?'<a href="'+key+'&amp;step=download">'+escape(ops.downloadLabel||"Descargar archivo") +'</a>':"")+
    (q.back?'<a href="'+escape(q.back)+'">Volver al negocio</a>':""));
 }catch{return new Response("No se pudo verificar la operación. Reintentá desde esta página antes de volver a pagar.",{status:503,headers});}
}
