import {timingSafeEqual} from "node:crypto";
import {preview,production,settings} from "./paypal-core.mjs";
export const products=Object.freeze({personal:{name:"Atlas Astral Personal",usd:"2.99",ars:"5000.00"},dos:{name:"Atlas de Dos Cielos",usd:"4.99",ars:"8300.00"}});
export const getProduct=id=>Object.hasOwn(products,id)?products[id]:null;
export const json=(data,status=200,headers={})=>Response.json(data,{status,headers:{"Cache-Control":"no-store","Referrer-Policy":"no-referrer","X-Content-Type-Options":"nosniff",...headers}});
export function sandbox(req,ctx,env){
 if(!preview(ctx)||env?.get("CIELO_SANDBOX_ENABLED")!=="si")return false;
 const origin=new URL(req.url).origin;
 return origin.startsWith("https://")&&env.get("CIELO_SANDBOX_ORIGIN")===origin;
}
export function live(req,ctx,env){
 if(!production(ctx)||env?.get("CIELO_LIVE_ENABLED")!=="si")return false;
 const origin=new URL(req.url).origin;
 return origin.startsWith("https://")&&env.get("CIELO_LIVE_ORIGIN")===origin&&env.get("CIELO_LIVE_SESSION_SECRET")?.length>=32&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(env.get("CIELO_LIVE_CONTACT_EMAIL")||"");
}
export function sellerInfo(env){
 const name=env?.get("CIELO_LIVE_SELLER_NAME"),address=env?.get("CIELO_LIVE_SELLER_ADDRESS"),cuit=env?.get("CIELO_LIVE_SELLER_CUIT"),contact=env?.get("CIELO_LIVE_CONTACT_EMAIL");
 return name?.trim()&&address?.trim()&&/^\d{11}$/.test(cuit||"")&&contact?{name,address,cuit,contact}:null;
}
export function publicSales(req,ctx,env){return live(req,ctx,env)&&env.get("CIELO_LIVE_PUBLIC")==="si"&&!!sellerInfo(env);}
export function liveAccess(req,ctx,env){
 if(!live(req,ctx,env))return false;
 if(publicSales(req,ctx,env))return true;
 const code=env.get("CIELO_LIVE_TEST_TOKEN"),v=req.headers.get("x-cielo-test");
 return !!code&&code.length>=32&&!!v&&Buffer.byteLength(v)===Buffer.byteLength(code)&&timingSafeEqual(Buffer.from(v),Buffer.from(code));
}
export function ppConfig(req,ctx,env){
 return sandbox(req,ctx,env)||live(req,ctx,env)?settings(req,ctx,env):undefined;
}
export function mpConfig(req,ctx,env){
 const isLive=live(req,ctx,env);if(!isLive&&!sandbox(req,ctx,env))return;
 const mode=isLive?"LIVE":"SANDBOX",get=k=>env.get("MP_"+mode+"_"+k);
 if(get("ENABLED")!=="si")return;
 const token=get("ACCESS_TOKEN"),secret=get("WEBHOOK_SECRET"),session=env.get("CIELO_"+mode+"_SESSION_SECRET"),seller=get("SELLER_ID"),orderApi=get("API")==="orders",application=get("APPLICATION_ID");
 if(!token||!secret||!session||session.length<32||(isLive&&!/^\d{1,24}$/.test(seller||""))||(orderApi&&!/^\d{1,24}$/.test(application||"")))return;
 return {origin:new URL(req.url).origin,token,secret,session,live:isLive,seller,orderApi,application,price:id=>{
  const value=get("PRECIO_"+id.toUpperCase());
  return /^\d{1,8}(\.\d{1,2})?$/.test(value||"")&&Number(value)>0?Number(value).toFixed(2):null;
 }};
}
export function options(req,ctx,env,id){
 if(!getProduct(id))return {};
 const pp=ppConfig(req,ctx,env),mp=mpConfig(req,ctx,env);
 const p=pp?.get("PRECIO_"+id.toUpperCase()),m=mp?.price(id);
 return {paypal:pp?.currency==="USD"&&/^(0|[1-9]\d{0,8})\.\d{2}$/.test(p||"")&&Number(p)>0?{value:p,currency:"USD"}:null,mp:m?{value:m,currency:"ARS",...(mp.orderApi?{requiresEmail:true}:{})}:null};
}
