import { s as require_jsx_runtime } from "../_libs/dnd-kit__react+react+react-dom.mjs";
import { a as SITE } from "./site-It_Qp0bs.mjs";
import { o as publicCatalog } from "./real-media-C_3qUfT_.mjs";
import { p as Route$21, s as PageView } from "./router-BMtA72rb.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-C_0kZC1m.js
var import_jsx_runtime = require_jsx_runtime();
function Home() {
	const data = Route$21.useLoaderData();
	const jsonLd = {
		"@context": "https://schema.org",
		"@type": "Organization",
		name: SITE.name,
		alternateName: SITE.nameEn,
		description: SITE.description,
		sameAs: [SITE.instagramUrl, SITE.facebookUrl]
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
		type: "application/ld+json",
		dangerouslySetInnerHTML: { __html: JSON.stringify(jsonLd) }
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageView, {
		document: data.page,
		catalog: publicCatalog(data.catalog, { announcement: data.announcement })
	})] });
}
//#endregion
export { Home as component };
