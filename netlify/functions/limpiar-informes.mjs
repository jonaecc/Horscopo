import {getStore} from "@netlify/blobs";
export const config={schedule:"0 4 * * *"};
const day=86400000;
export async function prune(get,now=Date.now()){
 let removed=0;
 for(const name of ["cielo-live-pp","cielo-live-mp"]){
  const db=get({name,consistency:"strong"});
  for await(const page of db.list({paginate:true}))for(const {key} of page.blobs){
   if(!/^[0-9a-f-]{36}$/.test(key))continue;
   const data=await db.getWithMetadata(key,{type:"json"}),q=data?.data;
   if(!q||!q.charts)continue;
   const expired=name.endsWith("-pp")?(q.phase==="done"?q.until<now:q.expires+2*day<now&&["new","created"].includes(q.phase)):(q.created+30*day<now);
   if(!expired)continue;
   const {charts,...rest}=q;
   if((await db.setJSON(key,{...rest,reportExpired:true},{onlyIfMatch:data.etag})).modified)removed++;
  }
 }
 return removed;
}
export default async()=>{await prune(getStore)};
