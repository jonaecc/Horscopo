import {getStore} from "@netlify/blobs";
import {checkout} from "../../checkout-core.mjs";
export const config={path:"/api/checkout",rateLimit:{windowLimit:30,windowSize:60,aggregateBy:["ip","domain"]}};
export default (req,ctx)=>checkout(req,ctx,globalThis.Netlify?.env,getStore);
