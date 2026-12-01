import { s as require_jsx_runtime } from "../_libs/dnd-kit__react+react+react-dom.mjs";
import { o as publicCatalog } from "./real-media-C_3qUfT_.mjs";
import { d as Route$17, s as PageView } from "./router-BMtA72rb.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/first-time-spGMORVe.js
var import_jsx_runtime = require_jsx_runtime();
function FirstTime() {
	const { catalog, page, announcement } = Route$17.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageView, {
		document: page,
		catalog: publicCatalog(catalog, { announcement })
	});
}
//#endregion
export { FirstTime as component };
