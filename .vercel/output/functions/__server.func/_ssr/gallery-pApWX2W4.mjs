import { s as require_jsx_runtime } from "../_libs/dnd-kit__react+react+react-dom.mjs";
import { s as PageView, u as Route$16 } from "./router-BMtA72rb.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/gallery-pApWX2W4.js
var import_jsx_runtime = require_jsx_runtime();
function GalleryPage() {
	const { catalog, page } = Route$16.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageView, {
		document: page,
		catalog
	});
}
//#endregion
export { GalleryPage as component };
