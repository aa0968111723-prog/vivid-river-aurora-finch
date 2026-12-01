import { s as require_jsx_runtime } from "../_libs/dnd-kit__react+react+react-dom.mjs";
import { l as Route$15, s as PageView } from "./router-BMtA72rb.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/join-CumKBOLd.js
var import_jsx_runtime = require_jsx_runtime();
function JoinPage() {
	const { catalog, page } = Route$15.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageView, {
		document: page,
		catalog
	});
}
//#endregion
export { JoinPage as component };
