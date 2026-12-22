import {randomUUID} from "node:crypto";
import {products,getProduct,json,sandbox,mpConfig,ppConfig,options} from "./catalog.mjs";
import {reserve,serve,blocked} from "./paypal-core.mjs";
import {start,state,webhook,uuid} from "./mp-core.mjs";
const store=(get,name)=>get({name:"cielo-sandbox-"+name,consistency:"strong"});
export async function checkout(req,ctx,env,get,send=fetch){
 try{
  const url=new URL(req.url);
  if(req.method==="GET"&&url.searchParams.has("mp")){
   const c=mpConfig(req,ctx,env);
   return c?await state(req,c,store(get,"mp"),send):json({error:"Prueba deshabilitada"},503);
  }
  if(req.method==="GET")return json({sandbox:true,products:Object.entries(products).map(([id,p])=>({id,...p,methods:options(req,ctx,env,id)}))});
  if(req.method!=="POST"||!sandbox(req,ctx,env)||req.headers.get("origin")!==url.origin||req.headers.get("content-type")!=="application/json")return json({error:"Prueba deshabilitada"},403);
  const raw=await req.text();if(raw.length>1500)return json({error:"Solicitud inválida"},400);
  const {id,sku,method,value,currency}=JSON.parse(raw);
  if(!uuid.test(id||"")||!getProduct(sku)||!["paypal","mp"].includes(method))return json({error:"Solicitud inválida"},400);
  const offer=options(req,ctx,env,sku)[method];
  if(!offer||offer.value!==value||offer.currency!==currency)return json({error:"Revisá el precio y la moneda"},409);
  if(method==="mp")return await start(req,mpConfig(req,ctx,env),store(get,"mp"),id,sku,value,send);
  const c=ppConfig(req,ctx,env);
  const result=await reserve(store(get,"pp"),c,{sku,value,expires:Date.now()+1800000,back:c.origin+"/checkout.html"},id);
  return json({url:result.url});
 }catch{return json({error:"No pudimos verificar la operación. Revisá antes de volver a pagar."},503);}
}
export async function paypal(req,ctx,env,get,send=fetch){
 const c=ppConfig(req,ctx,env);
 if(!c||c.currency!=="USD")return blocked();
 return serve(req,c,store(get,"pp"),{
  valid:async q=>options(req,ctx,env,q.sku).paypal?.value===q.value,
  apply:async q=>!!getProduct(q.sku)
 },send);
}
export async function notifyMP(req,ctx,env,get,send=fetch){
 try{const c=mpConfig(req,ctx,env);return c?await webhook(req,c,store(get,"mp"),send):json({},503);}
 catch{return json({},503);}
}
