import a from "node:assert/strict";
export function memory(){
 const rows=new Map();
 return {rows,async getWithMetadata(id){return structuredClone(rows.get(id))},
 async setJSON(id,data,opts){
  const old=rows.get(id);
  if(opts.onlyIfNew?old:old?.etag!==opts.onlyIfMatch)return {modified:false};
  rows.set(id,{data:structuredClone(data),etag:String(rows.size+":"+data.phase)});
  return {modified:true};
 }};
}
export function fakeConfig(origin,live=false){
 const prefix=live?"PAYPAL_LIVE_":"PAYPAL_SANDBOX_";
 const values={ORIGIN:origin,ENABLED:"si",CLIENT_ID:"fixture",SECRET:"fixture-only",MERCHANT_ID:"TESTSTORE0001",CURRENCY:"USD",ARS_POR_UNIDAD:"1000.00"};
 const env={get:k=>k==="VENTAS"?"produccion":k.startsWith(prefix+"PRECIO_")?"2.00":k.startsWith(prefix)?values[k.slice(prefix.length)]:undefined};
 const ctx={deploy:{context:live?"production":"deploy-preview",published:live}};
 return {env,ctx};
}
export async function exercise(url,c,run,paid){
 let cookie="",unit,count=0,bad="",order="TESTORDER12345";
 const send=async (u,o)=>{
  a.ok(u.startsWith(c.api+"/"));
  if(u.endsWith("/token"))return Response.json({access_token:"mock"});
  if(u.endsWith("/orders")){
   unit=JSON.parse(o.body).purchase_units[0];
   unit.payee={merchant_id:c.merchant};
   return Response.json({id:order,links:[{rel:"payer-action",href:c.web+"/checkoutnow?token="+order}]});
  }
  const cap={id:"TESTCAPTURE123",status:"COMPLETED",amount:unit.amount};
  if(u.endsWith("/capture")){
   a.equal(o.headers["PayPal-Request-Id"],"c-"+unit.reference_id);
   count++;return Response.json({});
  }
  if(u.endsWith("/"+cap.id))return Response.json(cap);
  a.ok(u.endsWith("/"+order));
  const x=structuredClone(unit);
  if(bad==="merchant")x.payee.merchant_id="wrong";
  if(bad==="amount")x.amount.value="0.00";
  if(bad==="currency")x.amount.currency_code="EUR";
  if(bad==="reference")x.reference_id="wrong";
  if(count)x.payments={captures:[{...cap,status:bad==="pending"?"PENDING":"COMPLETED"}]};
  return Response.json({id:order,intent:"CAPTURE",status:count?"COMPLETED":"APPROVED",purchase_units:[x]});
 };
 const request=(suffix="",post=false,origin=c.origin)=>run(new Request(url+suffix,{method:post?"POST":"GET",headers:{cookie,origin,"content-type":"application/x-www-form-urlencoded"}}),send);
 const dl="&step=download",back="&step=return&token="+order;
 a.equal((await request(dl)).status,404);
 a.equal((await request()).headers.get("referrer-policy"),"same-origin");
 for(const origin of ["null","https://bad.invalid"])a.equal((await request("",true,origin)).status,404);
 const r=await request("",true);
 a.equal(r.status,303);
 a.equal(r.headers.get("referrer-policy"),"no-referrer");
 a.equal((await request(back,true)).status,404);
 cookie=r.headers.get("set-cookie").split(";")[0];
 a.equal((await request("&step=cancel")).status,200);
 a.equal((await request(back)).headers.get("referrer-policy"),"same-origin");
 a.equal((await request(back+"X",true)).status,404);
 a.equal((await request(back,true,"null")).status,404);
 for(bad of ["merchant","amount","currency","reference"])a.equal((await request(back,true)).status,503);
 a.equal(count,0);
 bad="pending";
 a.equal((await request(back,true)).status,404);
 a.equal((await request(dl)).status,404);
 await paid(false);
 bad="";
 for(let i=0;i<2;i++)a.match(await (await request(back,true)).text(),/Pago confirmado/);
 a.equal(count,1);
 await paid(true);
 a.equal((await request(dl+"&sku=other")).status,404);
 const res=await request(dl);
 cookie="";
 a.equal((await request(dl)).status,404);
 return res;
}
