import test from "node:test";
import a from "node:assert/strict";
import {randomUUID,createHmac} from "node:crypto";
import {checkout,paypal,notifyMP} from "./checkout-core.mjs";
import {exercise,fakeConfig,memory} from "./paypal-mock.mjs";
import {ppConfig,mpConfig} from "./catalog.mjs";
const origin="https://cielo.invalid",ctx={deploy:{context:"deploy-preview",published:false}};
const vals={CIELO_SANDBOX_ENABLED:"si",CIELO_SANDBOX_ORIGIN:origin,CIELO_SANDBOX_SESSION_SECRET:"fixture-only-0123456789-0123456789-000",MP_SANDBOX_ENABLED:"si",MP_SANDBOX_ACCESS_TOKEN:"fixture",MP_SANDBOX_WEBHOOK_SECRET:"fixture-secret",MP_SANDBOX_PRECIO_PERSONAL:"3000",MP_SANDBOX_PRECIO_DOS:"5000",PAYPAL_SANDBOX_ENABLED:"si",PAYPAL_SANDBOX_ORIGIN:origin,PAYPAL_SANDBOX_CLIENT_ID:"fixture",PAYPAL_SANDBOX_SECRET:"fixture-only",PAYPAL_SANDBOX_MERCHANT_ID:"TESTSTORE0001",PAYPAL_SANDBOX_CURRENCY:"USD",PAYPAL_SANDBOX_PRECIO_PERSONAL:"2.99",PAYPAL_SANDBOX_PRECIO_DOS:"4.99"};
const env={get:k=>vals[k]};
function dbFactory(){const map=new Map();return ({name})=>{if(!map.has(name)){const m=memory();m.get=async id=>(await m.getWithMetadata(id))?.data;map.set(name,m)}return map.get(name)}}
const req=(path,body,headers={})=>new Request(origin+path,{method:body?"POST":"GET",headers:{origin,"content-type":"application/json",...headers},body:body?JSON.stringify(body):undefined});
const purchase=(sku="personal",method="paypal",value="2.99",currency="USD")=>({id:randomUUID(),sku,method,value,currency});
test("disabled by default and on production; no provider traffic",async()=>{
 const get=dbFactory(),send=()=>a.fail("network");
 for(const [c,e] of [[ctx,{get:()=>undefined}],[{deploy:{context:"production",published:true}},env]]){
  const data=await (await checkout(req("/api/checkout"),c,e,get,send)).json();
  a.equal(data.products[0].methods.paypal,null);a.equal(data.products[0].methods.mp,null);
  a.equal((await checkout(req("/api/checkout",purchase()),c,e,get,send)).status,403);
  a.equal((await paypal(req("/api/paypal"),c,e,get,send)).status,404);
  a.equal((await notifyMP(req("/api/mp/webhook",{}),c,e,get,send)).status,503);
 }
});
test("catalog server pricing and no tampering or cross-origin",async()=>{
 const get=dbFactory(),send=()=>a.fail("network");
 const data=await (await checkout(req("/api/checkout"),ctx,env,get,send)).json();
 a.deepEqual(data.products.map(p=>p.methods.paypal.value),["2.99","4.99"]);
 a.deepEqual(data.products.map(p=>p.methods.mp.value),["3000.00","5000.00"]);
 for(const b of [purchase("personal","paypal","0.01"),purchase("dos","paypal","2.99"),purchase("personal","paypal","2.99","EUR")])
  a.equal((await checkout(req("/api/checkout",b),ctx,env,get,send)).status,409);
 a.equal((await checkout(req("/api/checkout",purchase(),{origin:"https://evil.invalid"}),ctx,env,get,send)).status,403);
});
test("PayPal original core checks merchant, price, currency, reference, session, idempotence",async()=>{
 const get=dbFactory(),b=purchase();
 const quote=await checkout(req("/api/checkout",b),ctx,env,get,()=>a.fail("network"));
 a.equal(quote.status,200);
 const url=(await quote.json()).url,c=ppConfig(req("/api/checkout"),ctx,env);
 const result=await exercise(url,c,(r,send)=>paypal(r,ctx,env,get,send),async paid=>{const q=await get({name:"cielo-sandbox-pp"}).get(b.id);a.equal(q.phase==="done",paid)});
 a.equal(result.status,404);
});
test("MP checkout, signed notification, verified status, no duplicate preference, no live merchant",async()=>{
 const get=dbFactory(),b=purchase("personal","mp","3000.00","ARS");
 let n=0,paid=false,bad=false,liveMerchant=false;
 const p=()=>({id:123,collector_id:789,currency_id:"ARS",external_reference:b.id,transaction_amount:bad?1:3000,status:paid?"approved":"pending",transaction_amount_refunded:0});
 const send=async(u,o)=>{
  a.ok(u.startsWith("https://api.mercadopago.com/"));
  if(u.endsWith("/users/me"))return Response.json({id:789,tags:liveMerchant?[]:["test_user"]});
  if(u.endsWith("/checkout/preferences")){n++;const v=JSON.parse(o.body);a.equal(v.external_reference,b.id);a.equal(v.items[0].unit_price,3000);return Response.json({id:"pref",collector_id:789,init_point:"https://www.mercadopago.com.ar/checkout/test"});}
  if(u.includes("/payments/search?"))return Response.json({results:[p()]});
  if(u.endsWith("/payments/123"))return Response.json(p());
  a.fail(u);
 };
 const created=await checkout(req("/api/checkout",b),ctx,env,get,send);
 a.equal(created.status,200);
 const cookie=created.headers.get("set-cookie").split(";")[0];
 a.equal((await checkout(req("/api/checkout",b),ctx,env,get,send)).status,409);a.equal(n,1);
 const state=async(cookieValue=cookie)=>checkout(req("/api/checkout?mp="+b.id,null,{cookie:cookieValue}),ctx,env,get,send);
 a.equal((await state("")).status,403);
 a.equal((await (await state()).json()).estado,"pending");
 const stamp="1234",rid="abc",sig=createHmac("sha256",vals.MP_SANDBOX_WEBHOOK_SECRET).update("id:123;request-id:"+rid+";ts:"+stamp+";").digest("hex");
 const hook=(s)=>notifyMP(req("/api/mp/webhook?type=payment&data.id=123",{},{ "x-request-id":rid,"x-signature":"ts="+stamp+",v1="+s}),ctx,env,get,send);
 a.equal((await hook("bad")).status,401);
 paid=true;bad=true;
 a.equal((await hook(sig)).status,200);
 a.equal((await (await state()).json()).estado,"pending");
 a.equal(await get({name:"cielo-sandbox-mp"}).get("confirmed/"+b.id),undefined);
 bad=false;for(let i=0;i<2;i++)a.equal((await hook(sig)).status,200);
 a.equal((await (await state()).json()).estado,"sandbox_confirmed");
 a.equal((await get({name:"cielo-sandbox-mp"}).get("confirmed/"+b.id)).payment,"123");
 liveMerchant=true;const other=purchase("personal","mp","3000.00","ARS");
 a.equal((await checkout(req("/api/checkout",other),ctx,env,get,send)).status,503);
});
