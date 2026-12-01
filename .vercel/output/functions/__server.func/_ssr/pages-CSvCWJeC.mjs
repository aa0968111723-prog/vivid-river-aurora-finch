import { B as unknown, D as _enum, F as object } from "../_libs/@better-auth/core+[...].mjs";
import { r as createServerFn } from "./ssr.mjs";
import { t as authMiddleware } from "./middleware-46gKBSGH.mjs";
import { d as roleAllows, n as authorizeStaff } from "./admin-BhOhK6pd.mjs";
import { t as createServerRpc } from "./createServerRpc-CcvdN_gc.mjs";
import { a as defaultDocument, c as mergePageDocument, l as mergePageStore, r as PAGE_KEYS, s as findMarkup } from "./merge-g7CTvFum.mjs";
import { n as puckToDocument } from "./puck-data-eFgf3oVh.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/pages-CSvCWJeC.js
function clone(store) {
	return structuredClone(store);
}
function applyPageCommand(store, role, command) {
	const action = command.action === "write" ? "write" : command.action;
	if (!roleAllows(role, action)) return {
		ok: false,
		error: "沒有權限"
	};
	if (!PAGE_KEYS.includes(command.pageKey)) return {
		ok: false,
		error: "沒有這個頁面"
	};
	const next = clone(store);
	const record = next.pages[command.pageKey];
	const actor = command.actor.slice(0, 80) || "管理者";
	if (command.action === "restore") {
		const document = defaultDocument(command.pageKey);
		record.draft = document;
		record.published = structuredClone(document);
		record.draftUpdatedAt = command.now;
		record.draftUpdatedBy = actor;
		record.publishedAt = command.now;
		record.publishedBy = actor;
		return {
			ok: true,
			store: next
		};
	}
	if (command.action === "write") {
		if (findMarkup(command.document)) return {
			ok: false,
			error: "頁面資料含有不允許的內容"
		};
		record.draft = mergePageDocument(command.document, command.pageKey);
		record.draftUpdatedAt = command.now;
		record.draftUpdatedBy = actor;
		return {
			ok: true,
			store: next
		};
	}
	const source = command.document === void 0 ? record.draft : command.document;
	if (findMarkup(source)) return {
		ok: false,
		error: "頁面資料含有不允許的內容"
	};
	const document = mergePageDocument(source, command.pageKey);
	record.draft = document;
	record.published = structuredClone(document);
	record.draftUpdatedAt = command.now;
	record.draftUpdatedBy = actor;
	record.publishedAt = command.now;
	record.publishedBy = actor;
	return {
		ok: true,
		store: next
	};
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
async function writePageStore(store) {
	const { getSql } = await import("./db-CxHqLh1S.mjs").then((n) => n.t).then((n) => n.t);
	await (await getSql()).query(`insert into site_settings (key, value, updated_at) values ('page_documents', $1::jsonb, now())
     on conflict (key) do update set value = excluded.value, updated_at = now()`, [JSON.stringify(store)]);
}
function asDocument(raw, pageKey) {
	if (raw && typeof raw === "object" && "content" in raw && !("blocks" in raw)) return puckToDocument(raw, pageKey);
	return raw;
}
async function executePageCommand(userId, action, pageKey, document) {
	const staff = await authorizeStaff(userId, action);
	if (!roleAllows(staff.role, action)) throw new Error("沒有權限");
	const result = applyPageCommand(await loadPageStore(), staff.role, {
		action,
		pageKey,
		document: document === void 0 ? void 0 : asDocument(document, pageKey),
		actor: staff.displayName || "管理者",
		now: (/* @__PURE__ */ new Date()).toISOString()
	});
	if (!result.ok) throw new Error(result.error);
	await writePageStore(result.store);
	return {
		ok: true,
		store: result.store
	};
}
var getPageEditorState_createServerFn_handler = createServerRpc({
	id: "a17f96b6abe6cbecdb7de10cb58d735740f90d7bbade57ce4b1ddb644ba07323",
	name: "getPageEditorState",
	filename: "src/lib/server/pages.ts"
}, (opts) => getPageEditorState.__executeServer(opts));
var getPageEditorState = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getPageEditorState_createServerFn_handler, async ({ context }) => {
	const staff = await authorizeStaff(context.userId, "preview");
	const store = await loadPageStore();
	const { getSql } = await import("./db-CxHqLh1S.mjs").then((n) => n.t).then((n) => n.t);
	const sql = await getSql();
	const events = await sql.query(`select id, title from events where deleted_at is null and is_demo = false order by starts_at desc`);
	const stories = await sql.query(`select id, quote from stories where deleted_at is null and is_demo = false order by sort_order asc`);
	return {
		role: staff.role,
		store,
		picks: {
			events,
			stories
		}
	};
});
var pageKeySchema = _enum(PAGE_KEYS);
var savePageDraft_createServerFn_handler = createServerRpc({
	id: "14eb51610361b633e97d0712cd492572f9f0492e5ca210f651f80c734c356121",
	name: "savePageDraft",
	filename: "src/lib/server/pages.ts"
}, (opts) => savePageDraft.__executeServer(opts));
var savePageDraft = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(object({
	pageKey: pageKeySchema,
	document: unknown()
})).handler(savePageDraft_createServerFn_handler, async ({ context, data }) => executePageCommand(context.userId, "write", data.pageKey, data.document));
var publishPage_createServerFn_handler = createServerRpc({
	id: "15b9c89cf88a2bdccf5b5e057d94d26b588ad2ddadf25b4ce6bdb96548d03516",
	name: "publishPage",
	filename: "src/lib/server/pages.ts"
}, (opts) => publishPage.__executeServer(opts));
var publishPage = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(object({
	pageKey: pageKeySchema,
	document: unknown().optional()
})).handler(publishPage_createServerFn_handler, async ({ context, data }) => executePageCommand(context.userId, "publish", data.pageKey, data.document));
var restorePage_createServerFn_handler = createServerRpc({
	id: "0c3397b5e305ecc8309c023748cd4b96990ae6f3652ae0b0f2d2a868bdb011f3",
	name: "restorePage",
	filename: "src/lib/server/pages.ts"
}, (opts) => restorePage.__executeServer(opts));
var restorePage = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(object({ pageKey: pageKeySchema })).handler(restorePage_createServerFn_handler, async ({ context, data }) => executePageCommand(context.userId, "restore", data.pageKey));
//#endregion
export { getPageEditorState_createServerFn_handler, publishPage_createServerFn_handler, restorePage_createServerFn_handler, savePageDraft_createServerFn_handler };
