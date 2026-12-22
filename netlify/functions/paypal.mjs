import {getStore} from "@netlify/blobs";
import {paypal} from "../../checkout-core.mjs";
export const config={path:"/api/paypal",rateLimit:{windowLimit:25,windowSize:60,aggregateBy:["ip","domain"]}};
export default (req,ctx)=>paypal(req,ctx,globalThis.Netlify?.env,getStore);
