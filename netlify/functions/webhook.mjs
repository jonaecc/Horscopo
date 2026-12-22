import {getStore} from "@netlify/blobs";
import {notifyMP} from "../../checkout-core.mjs";
export const config={path:"/api/mp/webhook"};
export default (req,ctx)=>notifyMP(req,ctx,globalThis.Netlify?.env,getStore);
