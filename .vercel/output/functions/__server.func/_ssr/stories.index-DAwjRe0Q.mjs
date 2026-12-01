import { s as require_jsx_runtime } from "../_libs/dnd-kit__react+react+react-dom.mjs";
import { i as Route$3, s as PageView } from "./router-BMtA72rb.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/stories.index-DAwjRe0Q.js
var import_jsx_runtime = require_jsx_runtime();
function StoriesPage() {
	const { catalog, page } = Route$3.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageView, {
		document: page,
		catalog
	});
}
//#endregion
export { StoriesPage as component };
