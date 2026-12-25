import {createHash} from "node:crypto";
import {products,getProduct,json,sandbox,live,liveAccess,publicSales,sellerInfo,mpConfig,ppConfig,options} from "./catalog.mjs";
import {reserve,serve,blocked} from "./paypal-core.mjs";
import {start,state,webhook,uuid} from "./mp-core.mjs";
import {prepareReport,generatePdf,pdfResponse} from "./report-core.mjs";
import {orderStart,orderState,orderWebhook,emailValid} from "./mp-orders.mjs";
const store=(get,name,isLive=false)=>get({name:"cielo-"+(isLive?"live":"sandbox")+"-"+name,consistency:"strong"});
const emptyMethods={paypal:null,mp:null};
export async function checkout(req,ctx,env,get,send=fetch){
 try{
  const url=new URL(req.url),isLive=live(req,ctx,env),isSandbox=sandbox(req,ctx,env),access=isLive&&liveAccess(req,ctx,env);
  if(req.method==="GET"&&url.searchParams.has("mp")){
   const c=mpConfig(req,ctx,env);
   return c?await (c.orderApi?orderState:state)(req,c,store(get,"mp",isLive),send):json({error:"Pasarela no disponible"},503);
  }
  if(req.method==="GET")return json({sandbox:isSandbox,live:isLive,private:isLive&&!access,seller:isLive?sellerInfo(env):null,contact:isLive?env.get("CIELO_LIVE_CONTACT_EMAIL"):null,products:Object.entries(products).map(([id,p])=>({id,...p,methods:isSandbox||access?options(req,ctx,env,id):emptyMethods}))});
  if(req.method!=="POST"||(!isSandbox&&!access)||req.headers.get("origin")!==url.origin||req.headers.get("content-type")!=="application/json")return json({error:"Pasarela no disponible"},403);
  const raw=await req.text();if(raw.length>5000)return json({error:"Solicitud invÃ¡lida"},400);
  let b;try{b=JSON.parse(raw)}catch{return json({error:"Solicitud invÃ¡lida"},400)}
  const {id,sku,method,value,currency,births,consent,email}=b||{};
  if(!uuid.test(id||"")||!getProduct(sku)||!["paypal","mp"].includes(method))return json({error:"Solicitud invÃ¡lida"},400);
  const offer=options(req,ctx,env,sku)[method];
  if(!offer||offer.value!==value||offer.currency!==currency)return json({error:"RevisÃ¡ el precio y la moneda"},409);
  const mp=method==="mp"?mpConfig(req,ctx,env):null;
  if(mp?.orderApi&&!emailValid(email))return json({error:"Ingresá un correo válido para Mercado Pago."},400);
  let charts;
  if(isLive){
   if(consent!==true)return json({error:"ConfirmÃ¡ la polÃ­tica de datos y la compra digital."},400);
   try{charts=prepareReport(sku,births);await generatePdf(sku,charts)}catch(e){return json({error:e instanceof Error?e.message:"RevisÃ¡ los datos de nacimiento."},400)}
   if(!publicSales(req,ctx,env)){
    const key=method+"/"+createHash("sha256").update(env.get("CIELO_LIVE_TEST_TOKEN")).digest("hex");
    const lock=await store(get,"private-test",true).setJSON(key,{id},{onlyIfNew:true});
    if(!lock.modified&&((await store(get,"private-test",true).get(key,{type:"json"}))?.id!==id))return json({error:"Esta prueba privada ya tiene una orden. RevisÃ¡ su estado."},409);
   }
  }
  if(method==="mp")return await (mp.orderApi?orderStart:start)(req,mp,store(get,"mp",isLive),id,sku,value,send,charts,email);
  const c=ppConfig(req,ctx,env);
  const result=await reserve(store(get,"pp",isLive),c,{sku,label:"Velo Violeta | "+getProduct(sku).name,value,expires:Date.now()+1800000,back:c.origin+"/checkout.html",...(charts?{charts}:{})},id);
  return json({url:result.url});
 }catch{return json({error:"No pudimos verificar la operaciÃ³n. RevisÃ¡ antes de volver a pagar."},503);}
}
export async function paypal(req,ctx,env,get,send=fetch){
 const c=ppConfig(req,ctx,env);
 if(!c||c.currency!=="USD")return blocked();
 return serve(req,c,store(get,"pp",c.live),{
  valid:async q=>options(req,ctx,env,q.sku).paypal?.value===q.value&&(!c.live||Array.isArray(q.charts)),
  apply:async q=>!!getProduct(q.sku)&&(!c.live||Array.isArray(q.charts)),
  ...(c.live?{download:q=>pdfResponse(q.sku,q.charts),downloadLabel:"Descargar informe PDF",retentionMs:30*86400000}:{})
 },send);
}
export async function notifyMP(req,ctx,env,get,send=fetch){
 try{const c=mpConfig(req,ctx,env);return c?await (c.orderApi?orderWebhook:webhook)(req,c,store(get,"mp",c.live),send):json({},503);}
 catch{return json({},503);}
}
