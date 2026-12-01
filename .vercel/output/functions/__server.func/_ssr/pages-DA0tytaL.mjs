import { B as unknown, D as _enum, F as object } from "../_libs/@better-auth/core+[...].mjs";
import { r as createServerFn } from "./ssr.mjs";
import { s as createSsrRpc } from "./site-It_Qp0bs.mjs";
import { n as publicChrome } from "./chrome-WkiWvDW3.mjs";
import { t as authMiddleware } from "./middleware-46gKBSGH.mjs";
import { l as mergePageStore, r as PAGE_KEYS, u as publicPages } from "./merge-g7CTvFum.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/pages-DA0tytaL.js
var PRIVATE_KEYS = /* @__PURE__ */ new Set([
	"draft",
	"drafts",
	"canvaUrl",
	"canva_url",
	"driveUrl",
	"drive_url"
]);
function isPrivateUrl(value) {
	return /canva\.com\/design/i.test(value) || /drive\.google\.com/i.test(value) || /docs\.google\.com\/.*\/edit/i.test(value);
}
function isUnpublished(value) {
	if (value.published === false) return true;
	if (value.visibility === "private") return true;
	if (value.status === "draft" || value.status === "unpublished") return true;
	return false;
}
function serializePublic(value) {
	if (typeof value === "string") return isPrivateUrl(value) ? "" : value;
	if (Array.isArray(value)) return value.filter((item) => !(item && typeof item === "object" && !Array.isArray(item) && isUnpublished(item))).map((item) => serializePublic(item));
	if (!value || typeof value !== "object") return value;
	const output = {};
	for (const [key, item] of Object.entries(value)) {
		if (PRIVATE_KEYS.has(key)) continue;
		const next = serializePublic(item);
		if (typeof next === "string" && isPrivateUrl(next)) continue;
		output[key] = next;
	}
	return output;
}
function parseJson(value) {
	if (typeof value !== "string") return value;
	try {
		return JSON.parse(value);
	} catch {
		return null;
	}
}
async function loadPageStore() {
	const { getSql } = await import("./db-CxHqLh1S.mjs").then((n) => n.t).then((n) => n.t);
	const sql = await getSql();
	const saved = await sql.query(`select value from site_settings where key = 'page_documents' limit 1`);
	if (saved[0]) return mergePageStore(parseJson(saved[0].value));
	const legacy = await sql.query(`select value from site_settings where key = 'layout' limit 1`);
	return mergePageStore(parseJson(legacy[0]?.value ?? null));
}
var getPageEditorState = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("a17f96b6abe6cbecdb7de10cb58d735740f90d7bbade57ce4b1ddb644ba07323"));
var pageKeySchema = _enum(PAGE_KEYS);
var savePageDraft = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(object({
	pageKey: pageKeySchema,
	document: unknown()
})).handler(createSsrRpc("14eb51610361b633e97d0712cd492572f9f0492e5ca210f651f80c734c356121"));
var publishPage = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(object({
	pageKey: pageKeySchema,
	document: unknown().optional()
})).handler(createSsrRpc("15b9c89cf88a2bdccf5b5e057d94d26b588ad2ddadf25b4ce6bdb96548d03516"));
var restorePage = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(object({ pageKey: pageKeySchema })).handler(createSsrRpc("0c3397b5e305ecc8309c023748cd4b96990ae6f3652ae0b0f2d2a868bdb011f3"));
async function readPublicSite() {
	try {
		const store = await loadPageStore();
		return serializePublic({
			pages: publicPages(store),
			chrome: publicChrome(store)
		});
	} catch {
		const store = mergePageStore(null);
		return {
			pages: publicPages(store),
			chrome: publicChrome(store)
		};
	}
}
//#endregion
export { getPageEditorState, publishPage, readPublicSite, restorePage, savePageDraft };
