import { s as require_jsx_runtime } from "../_libs/dnd-kit__react+react+react-dom.mjs";
import { f as Route$20, s as PageView } from "./router-BMtA72rb.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/about-cgAKbUjt.js
var import_jsx_runtime = require_jsx_runtime();
function About() {
	const { page, catalog } = Route$20.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageView, {
		document: page,
		catalog
	});
}
//#endregion
export { About as component };
