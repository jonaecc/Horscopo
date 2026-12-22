import {preview,settings} from "./paypal-core.mjs";
export const products=Object.freeze({personal:{name:"Atlas Astral Personal",usd:"2.99"},dos:{name:"Atlas de Dos Cielos",usd:"4.99"}});
export const getProduct=id=>Object.hasOwn(products,id)?products[id]:null;
export const json=(data,status=200,headers={})=>Response.json(data,{status,headers:{"Cache-Control":"no-store","Referrer-Policy":"no-referrer","X-Content-Type-Options":"nosniff",...headers}});
export function sandbox(req,ctx,env){
 if(!preview(ctx)||env?.get("CIELO_SANDBOX_ENABLED")!=="si")return false;
 const origin=new URL(req.url).origin;
 return origin.startsWith("https://")&&env.get("CIELO_SANDBOX_ORIGIN")===origin;
}
export function ppConfig(req,ctx,env){
 return sandbox(req,ctx,env)?settings(req,ctx,env):undefined;
}
export function mpConfig(req,ctx,env){
 if(!sandbox(req,ctx,env)||env.get("MP_SANDBOX_ENABLED")!=="si")return;
 const token=env.get("MP_SANDBOX_ACCESS_TOKEN"),secret=env.get("MP_SANDBOX_WEBHOOK_SECRET"),session=env.get("CIELO_SANDBOX_SESSION_SECRET");
 if(!token||!secret||!session||session.length<32)return;
 return {origin:new URL(req.url).origin,token,secret,session,price:id=>{
  const value=env.get("MP_SANDBOX_PRECIO_"+id.toUpperCase());
  return /^\d{1,8}(\.\d{1,2})?$/.test(value||"")&&Number(value)>0?Number(value).toFixed(2):null;
 }};
}
export function options(req,ctx,env,id){
 if(!getProduct(id))return {};
 const pp=ppConfig(req,ctx,env),mp=mpConfig(req,ctx,env);
 const p=pp?.get("PRECIO_"+id.toUpperCase()),m=mp?.price(id);
 return {paypal:pp?.currency==="USD"&&/^(0|[1-9]\d{0,8})\.\d{2}$/.test(p||"")&&Number(p)>0?{value:p,currency:"USD"}:null,mp:m?{value:m,currency:"ARS"}:null};
}
