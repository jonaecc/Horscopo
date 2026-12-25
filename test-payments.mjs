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

// Live flows are tested with an injected provider; these tests never send real requests.
import {PDFDocument} from "pdf-lib";
import {prepareReport,generatePdf} from "./report-core.mjs";
const liveCtx={deploy:{context:"production",published:true}};
const liveVals={CIELO_LIVE_ENABLED:"si",CIELO_LIVE_PUBLIC:"no",CIELO_LIVE_ORIGIN:origin,CIELO_LIVE_SESSION_SECRET:"fixture-live-0123456789-0123456789",CIELO_LIVE_TEST_TOKEN:"fixture-private-0123456789-0123456789",CIELO_LIVE_CONTACT_EMAIL:"test@example.invalid",CIELO_LIVE_SELLER_NAME:"Fixture",CIELO_LIVE_SELLER_ADDRESS:"Fixture address",CIELO_LIVE_SELLER_CUIT:"00000000000",PAYPAL_LIVE_ENABLED:"si",PAYPAL_LIVE_ORIGIN:origin,PAYPAL_LIVE_CLIENT_ID:"fixture",PAYPAL_LIVE_SECRET:"fixture-only-live",PAYPAL_LIVE_MERCHANT_ID:"TESTSTORE0001",PAYPAL_LIVE_CURRENCY:"USD",PAYPAL_LIVE_PRECIO_PERSONAL:"2.99",PAYPAL_LIVE_PRECIO_DOS:"4.99",MP_LIVE_ENABLED:"si",MP_LIVE_ACCESS_TOKEN:"fixture-live",MP_LIVE_WEBHOOK_SECRET:"fixture-live-signature",MP_LIVE_SELLER_ID:"789",MP_LIVE_PRECIO_PERSONAL:"5000",MP_LIVE_PRECIO_DOS:"8300"};
const liveEnv={get:k=>liveVals[k]},testHeader={"X-Cielo-Test":liveVals.CIELO_LIVE_TEST_TOKEN};
const pb={name:"Prueba",city:"Buenos Aires",date:"1990-01-01",time:"12:00",lat:-34.6037,lon:-58.3816},pb2={name:"Otro",city:"Mexico",date:"1996-10-10",time:null,lat:19.4326,lon:-99.1332};
test("Carta astronómica real, huso histórico, desconocimiento de hora y PDF",async()=>{
 const [c]=prepareReport("personal",[pb]);
 a.equal(c.utc,"1990-01-01T14:00:00.000Z");a.equal(c.planets.length,10);a.equal(c.planets[0].sign,"Capricornio");a.ok(c.ascendant>=0&&c.ascendant<360);a.equal(c.houses.length,12);
 const d=prepareReport("dos",[pb,pb2]);a.equal(d[1].ascendant,null);a.equal(d[1].houses.length,0);
 for(const [id,data,num] of [["personal",[c],3],["dos",d,5]]){const pdf=await generatePdf(id,data);a.ok(pdf.length>8000);a.equal((await PDFDocument.load(pdf)).getPageCount(),num);}
 a.throws(()=>prepareReport("personal",[{...pb,date:"2020-02-31"}]));a.throws(()=>prepareReport("personal",[{...pb,lat:100}]));
});
test("Live catalog is private by default and cannot be used on preview",async()=>{
 const get=dbFactory(),send=()=>a.fail("network");
 const getPage=async (c,e,h)=>await (await checkout(req("/api/checkout",null,h),c,e,get,send)).json();
 for(const [c,e,h] of [[liveCtx,liveEnv,{}],[ctx,liveEnv,testHeader],[liveCtx,{get:k=>k==="CIELO_LIVE_ORIGIN"?"https://other.invalid":liveEnv.get(k)},testHeader]])a.equal((await getPage(c,e,h)).products[0].methods.paypal,null);
 a.equal((await getPage(liveCtx,liveEnv,testHeader)).products[1].methods.mp.value,"8300.00");
 const b={...purchase(),consent:true,births:[pb]};a.equal((await checkout(req("/api/checkout",b),liveCtx,liveEnv,get,send)).status,403);
 a.equal((await checkout(req("/api/checkout",{...b,births:[]},testHeader),liveCtx,liveEnv,get,send)).status,400);
});
test("Live PayPal: verified capture grants report once, private trial prevents second order",async()=>{
 const get=dbFactory(),b={...purchase(),consent:true,births:[pb]};
 const res=await checkout(req("/api/checkout",b,testHeader),liveCtx,liveEnv,get,()=>a.fail("network"));
 a.equal(res.status,200);const url=(await res.json()).url;
 a.equal((await checkout(req("/api/checkout",{...b,id:randomUUID()},testHeader),liveCtx,liveEnv,get,()=>a.fail("network"))).status,409);
 const c=ppConfig(req("/api/checkout"),liveCtx,liveEnv);a.equal(c.live,true);a.equal(c.api,"https://api-m.paypal.com");
 const result=await exercise(url,c,(r,send)=>paypal(r,liveCtx,liveEnv,get,send),async paid=>{const q=await get({name:"cielo-live-pp"}).get(b.id);a.equal(q.phase==="done",paid);if(paid)a.ok(q.until>Date.now()+29*86400000)});
 a.equal(result.status,200);a.equal(result.headers.get("content-type"),"application/pdf");a.equal((await PDFDocument.load(await result.arrayBuffer())).getPageCount(),3);
});
test("Live MP: real seller, amount & live_mode, signed payment, refund blocks PDF",async()=>{
 const get=dbFactory(),b={...purchase("dos","mp","8300.00","ARS"),consent:true,births:[pb,pb2]};
 let paid=false,refund=false,wrongSeller=false,testPayment=false,n=0;
 const p=()=>({id:123,collector_id:wrongSeller?555:789,currency_id:"ARS",external_reference:b.id,transaction_amount:8300,live_mode:!testPayment,status:paid?"approved":"pending",transaction_amount_refunded:refund?8300:0});
 const send=async(u,o)=>{
  a.ok(u.startsWith("https://api.mercadopago.com/"));
  if(u.endsWith("/users/me"))return Response.json({id:789,tags:[]});
  if(u.endsWith("/checkout/preferences")){n++;const v=JSON.parse(o.body);a.equal(v.items[0].unit_price,8300);a.equal(v.items[0].title,"Velo Violeta | Atlas de Dos Cielos");return Response.json({id:"pref",collector_id:789,init_point:"https://www.mercadopago.com.ar/checkout/test"});}
  if(u.includes("/payments/search?"))return Response.json({results:[p()]});
  if(u.endsWith("/payments/123"))return Response.json(p());a.fail(u);
 };
 const res=await checkout(req("/api/checkout",b,testHeader),liveCtx,liveEnv,get,send);a.equal(res.status,200);
 const cookie=res.headers.get("set-cookie").split(";")[0],state=async(d=false,auth=cookie)=>checkout(req("/api/checkout?mp="+b.id+(d?"&download=1":""),null,{cookie:auth}),liveCtx,liveEnv,get,send);
 a.equal((await state(true)).status,403);a.equal((await state(true,"")).status,403);
 a.equal((await checkout(req("/api/checkout",{...b,id:randomUUID()},testHeader),liveCtx,liveEnv,get,send)).status,409);a.equal(n,1);
 const stamp="1234",rid="abc",sig=createHmac("sha256",liveVals.MP_LIVE_WEBHOOK_SECRET).update("id:123;request-id:"+rid+";ts:"+stamp+";").digest("hex");
 const hook=()=>notifyMP(req("/api/mp/webhook?type=payment&data.id=123",{},{ "x-request-id":rid,"x-signature":"ts="+stamp+",v1="+sig}),liveCtx,liveEnv,get,send);
 paid=true;wrongSeller=true;a.equal((await state(true)).status,403);wrongSeller=false;testPayment=true;a.equal((await state(true)).status,403);testPayment=false;
 a.equal((await hook()).status,200);a.equal((await (await state()).json()).estado,"live_confirmed");
 const pdf=await state(true);a.equal(pdf.status,200);a.equal((await PDFDocument.load(await pdf.arrayBuffer())).getPageCount(),5);
 refund=true;a.equal((await state(true)).status,403);
});

import {request as refundRequest} from "./netlify/functions/arrepentimiento.mjs";
import {prune} from "./netlify/functions/limpiar-informes.mjs";
test("Public sales require seller identity; private-test config cannot accidentally open them",async()=>{
 const get=dbFactory(),envOpen={get:k=>k==="CIELO_LIVE_PUBLIC"?"si":liveVals[k]},envMissing={get:k=>k==="CIELO_LIVE_PUBLIC"?"si":k==="CIELO_LIVE_SELLER_CUIT"?undefined:liveVals[k]};
 const page=async e=>await (await checkout(req("/api/checkout"),liveCtx,e,get,()=>a.fail("network"))).json();
 a.equal((await page(envOpen)).products[0].methods.paypal.value,"2.99");
 a.equal((await page(envMissing)).products[0].methods.paypal,null);
});
test("Consumer withdrawal request returns a receipt and is saved; cross-origin rejected",async()=>{
 const get=dbFactory(),make=originValue=>new Request(origin+"/api/arrepentimiento",{method:"POST",headers:{origin:originValue,"content-type":"application/x-www-form-urlencoded"},body:new URLSearchParams({email:"buyer@example.invalid",reference:"ABCD",message:"Solicito revisión"})});
 a.equal((await refundRequest(make("https://evil.invalid"),liveCtx,liveEnv,get)).status,403);
 const r=await refundRequest(make(origin),liveCtx,liveEnv,get);a.equal(r.status,200);const text=await r.text(),id=text.match(/<strong>([0-9a-f-]{36})<\/strong>/)[1];
 a.equal((await get({name:"cielo-live-solicitudes"}).get(id)).status,"pending");
});
test("Expired chart data are removed without erasing payment records",async()=>{
 const db=memory(),mp=memory(),now=Date.now(),id=randomUUID(),other=randomUUID();
 await db.setJSON(id,{id,phase:"done",until:now-1,charts:[1],capture:"ABC"},{onlyIfNew:true});
 await db.setJSON(other,{id:other,phase:"done",until:now+100,charts:[2],capture:"DEF"},{onlyIfNew:true});
 for(const x of [db,mp])x.list=async function*(){yield {blobs:[...this.rows.keys()].map(key=>({key}))}};
 a.equal(await prune(({name})=>name==="cielo-live-pp"?db:mp,now),1);
 a.equal((await db.getWithMetadata(id)).data.capture,"ABC");a.equal((await db.getWithMetadata(id)).data.charts,undefined);a.deepEqual((await db.getWithMetadata(other)).data.charts,[2]);
});

// Orders API (Checkout Pro) uses the app-specific Order resource, not a preference.
test("Checkout Pro Orders: official request, payment verification, webhook and PDF",async()=>{
 const get=dbFactory(),appid="1234567890123456",order="ORD01J49MMW3SSBK5PSV3DFR32959",payment="PAY01J67CQQH5904WDBVZEM4JMEP3";
 const envOrders={get:k=>k==="MP_LIVE_API"?"orders":k==="MP_LIVE_APPLICATION_ID"?appid:liveVals[k]};
 const b={...purchase("personal","mp","5000.00","ARS"),consent:true,births:[pb],email:"buyer@example.invalid"};let status="created",detail="created",amount="5000.00",seller="789",application=appid,refund=false,chargeback=false,dup=false,created=0;
 const o=()=>({id:order,type:"online",processing_mode:"manual",external_reference:b.id,user_id:seller,integration_data:{application_id:application},currency:"ARS",country_code:"ARG",status,status_detail:detail,total_amount:amount,total_paid_amount:status==="processed"?"5000.00":"0.00",checkout_url:"https://www.mercadopago.com.ar/checkout/v1/redirect?order_id="+order,transactions:{payments:status==="processed"?[{id:payment,amount:"5000.00",paid_amount:"5000.00",status:"processed",status_detail:"accredited"},...(dup?[{id:"PAY01J67CQQH5904WDBVZEM4JMEP4",amount:"5000.00",paid_amount:"5000.00",status:"processed",status_detail:"accredited"}]:[])]:[],refunds:refund?[{amount:"1.00",status:"processed"}]:[],chargebacks:chargeback?[{status:"in_process"}]:[]}});
 const send=async(u,m)=>{
  a.ok(u.startsWith("https://api.mercadopago.com/"));
  if(u.endsWith("/users/me"))return Response.json({id:789,tags:[]});
  if(u.endsWith("/v1/orders")){created++;a.equal(m.headers["X-Idempotency-Key"],b.id);const x=JSON.parse(m.body);a.equal(x.type,"online");a.equal(x.processing_mode,"manual");a.equal(x.capture_mode,"automatic_async");a.equal(x.total_amount,"5000.00");a.equal(x.payer.email,b.email);a.equal(x.external_reference,b.id);a.equal(x.config.online.success_url,origin+"/checkout.html?mp="+b.id);a.equal(x.items[0].title,"Velo Violeta | Atlas Astral Personal");return Response.json(o());}
  if(u.endsWith("/v1/orders/"+order))return Response.json(o());a.fail(u);
 };
 const data=await (await checkout(req("/api/checkout",null,testHeader),liveCtx,envOrders,get,send)).json();a.equal(data.products[0].methods.mp.requiresEmail,true);
 a.equal((await checkout(req("/api/checkout",{...b,email:"bad"},testHeader),liveCtx,envOrders,get,send)).status,400);a.equal(created,0);
 const res=await checkout(req("/api/checkout",b,testHeader),liveCtx,envOrders,get,send);a.equal(res.status,200);a.ok((await res.json()).url.includes(order));a.equal(created,1);
 a.equal((await checkout(req("/api/checkout",b,testHeader),liveCtx,envOrders,get,send)).status,409);a.equal(created,1);
 const cookie=res.headers.get("set-cookie").split(";")[0],state=async(d=false,auth=cookie)=>checkout(req("/api/checkout?mp="+b.id+(d?"&download=1":""),null,{cookie:auth}),liveCtx,envOrders,get,send);
 a.equal((await state(true)).status,403);a.equal((await state(true,"")).status,403);
 status="processed";detail="accredited";for(const bad of ["price","seller","app","dup","refund","chargeback"]){
  amount=bad==="price"?"0.01":"5000.00";seller=bad==="seller"?"666":"789";application=bad==="app"?"999":appid;dup=bad==="dup";refund=bad==="refund";chargeback=bad==="chargeback";a.equal((await state(true)).status,403);
 }
 amount="5000.00";seller="789";application=appid;dup=false;refund=false;chargeback=false;
 const ts=String(Date.now()),rid="request-123",sig=createHmac("sha256",liveVals.MP_LIVE_WEBHOOK_SECRET).update("id:"+order+";request-id:"+rid+";ts:"+ts+";").digest("hex");
 const hook=s=>notifyMP(req("/api/mp/webhook?type=order&data.id="+order,{},{ "x-request-id":rid,"x-signature":"ts="+ts+",v1="+s}),liveCtx,envOrders,get,send);
 a.equal((await hook("bad")).status,401);a.equal((await hook(sig)).status,200);a.equal((await hook(sig)).status,200);
 a.equal((await (await state()).json()).estado,"live_confirmed");const pdf=await state(true);a.equal(pdf.status,200);a.equal((await PDFDocument.load(await pdf.arrayBuffer())).getPageCount(),3);
 refund=true;a.equal((await state(true)).status,403);
});
