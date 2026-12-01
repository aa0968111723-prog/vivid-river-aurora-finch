import { o as __toESM, r as __exportAll } from "../_runtime.mjs";
import { c as require_react, s as require_jsx_runtime } from "../_libs/dnd-kit__react+react+react-dom.mjs";
import { m as useBlocker } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Puck } from "../_libs/@puckeditor/core.mjs";
import { o as publicCatalog } from "./real-media-C_3qUfT_.mjs";
import { r as resolvePage } from "./chrome-WkiWvDW3.mjs";
import { _ as getSiteMeta, o as BlockView, v as loadPublicCatalog } from "./router-BMtA72rb.mjs";
import { i as PAGE_LABELS, n as BLOCK_TYPES, o as defaultPropsFor, r as PAGE_KEYS, t as BLOCK_LABELS } from "./merge-g7CTvFum.mjs";
import { n as puckToDocument, t as documentToPuck } from "./puck-data-eFgf3oVh.mjs";
import { getPageEditorState, publishPage, restorePage, savePageDraft } from "./pages-DA0tytaL.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/layout-BRq-MQiZ.js
var layout_BRq_MQiZ_exports = /* @__PURE__ */ __exportAll({ component: () => LayoutAdmin });
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var choice = (label, options) => ({
	type: "select",
	label,
	options: options.map((value) => ({
		label: value,
		value
	}))
});
var yesNo = (label) => ({
	type: "radio",
	label,
	options: [{
		label: "是",
		value: true
	}, {
		label: "否",
		value: false
	}]
});
var chromeFields = {
	sectionName: {
		type: "text",
		label: "區塊名稱"
	},
	title: {
		type: "text",
		label: "標題",
		contentEditable: true
	},
	subtitle: {
		type: "text",
		label: "副標題",
		contentEditable: true
	},
	body: {
		type: "textarea",
		label: "內文",
		contentEditable: true
	},
	backgroundColor: {
		type: "text",
		label: "背景顏色"
	},
	backgroundImage: {
		type: "text",
		label: "背景圖片"
	},
	backgroundMask: {
		type: "number",
		label: "背景遮罩",
		min: 0,
		max: .85,
		step: .05
	},
	textColor: {
		type: "text",
		label: "文字顏色"
	},
	align: choice("對齊", [
		"start",
		"center",
		"end"
	]),
	paddingY: choice("上下留白", [
		"none",
		"sm",
		"md",
		"lg"
	]),
	maxWidth: choice("內容寬度", [
		"narrow",
		"default",
		"wide"
	]),
	columns: {
		type: "number",
		label: "欄數",
		min: 1,
		max: 3,
		step: 1
	},
	imageRatio: choice("圖片比例", [
		"auto",
		"square",
		"4/3",
		"16/9",
		"3/4"
	]),
	imageCrop: choice("裁切", ["cover", "contain"]),
	imageSrc: {
		type: "text",
		label: "圖片"
	},
	imageAlt: {
		type: "text",
		label: "圖片替代文字"
	},
	buttons: {
		type: "array",
		label: "按鈕",
		max: 8,
		arrayFields: {
			label: {
				type: "text",
				label: "文字"
			},
			href: {
				type: "text",
				label: "連結"
			},
			style: choice("樣式", [
				"primary",
				"outline",
				"coral",
				"ghost"
			]),
			target: choice("開啟", ["self", "blank"])
		},
		getItemSummary: (item) => item.label || "按鈕"
	},
	showDesktop: yesNo("桌面顯示"),
	showTablet: yesNo("平板顯示"),
	showMobile: yesNo("手機顯示"),
	animate: yesNo("進場動畫"),
	anchor: {
		type: "text",
		label: "錨點"
	},
	source: choice("資料來源", [
		"none",
		"upcoming",
		"ended",
		"all",
		"featured",
		"featuredIg",
		"manual",
		"stories",
		"faq",
		"photos",
		"posters",
		"currentEvent",
		"related"
	]),
	manualIds: {
		type: "array",
		label: "手動選取 id",
		arrayFields: { id: {
			type: "text",
			label: "id"
		} },
		getItemSummary: (item) => item.id || "id"
	},
	hidden: yesNo("隱藏"),
	showFilters: yesNo("顯示篩選"),
	items: {
		type: "array",
		label: "卡片",
		arrayFields: {
			title: {
				type: "text",
				label: "標題"
			},
			body: {
				type: "textarea",
				label: "內文"
			}
		},
		getItemSummary: (item) => item.title || "卡片"
	}
};
var turtleFields = {
	introMode: choice("開場", [
		"on",
		"skip",
		"off"
	]),
	showTurtle: yesNo("顯示龜龜"),
	lines: {
		type: "array",
		label: "六句對話",
		max: 6,
		arrayFields: {
			text: {
				type: "text",
				label: "句子",
				contentEditable: true
			},
			sub: {
				type: "text",
				label: "補充"
			}
		},
		getItemSummary: (item, index) => item.text || `第 ${(index ?? 0) + 1} 句`
	},
	dwell: {
		type: "array",
		label: "每句停留毫秒",
		max: 6,
		arrayFields: { ms: {
			type: "number",
			label: "毫秒",
			min: 400,
			max: 8e3
		} },
		getItemSummary: (item) => `${item.ms ?? 0} ms`
	},
	advance: choice("播放", ["click", "auto"]),
	position: choice("出現位置", [
		"left",
		"center",
		"right",
		"bottom"
	]),
	size: choice("大小", [
		"sm",
		"md",
		"lg"
	]),
	backdropOpacity: {
		type: "number",
		label: "背景透明度",
		min: 0,
		max: .8,
		step: .05
	},
	particleStrength: {
		type: "number",
		label: "粒子強度",
		min: 0,
		max: 1,
		step: .05
	},
	ambientAudio: yesNo("環境音"),
	firstVisitOnly: yesNo("只在第一次造訪播放"),
	disable3dOnMobile: yesNo("手機停用完整 3D"),
	showReplayInHeader: yesNo("頁首再次看看龜龜")
};
function defaultsFor(type) {
	const props = defaultPropsFor(type);
	return {
		...props,
		dwell: props.dwellMs.map((ms) => ({ ms })),
		manualIds: props.ids.map((id) => ({ id }))
	};
}
function Preview(type, props) {
	const data = {
		root: { props: {} },
		content: [{
			type,
			props: {
				...props,
				id: props.id ?? type
			}
		}]
	};
	const document = puckToDocument(data, "home");
	const incoming = props.puck?.metadata?.catalog;
	if (!incoming) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {});
	const catalog = publicCatalog(incoming, {
		currentEvent: incoming.currentEvent,
		related: incoming.related,
		announcement: incoming.announcement
	});
	const [block] = resolvePage(document, catalog, Date.now(), { includeHidden: true });
	if (!block) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BlockView, {
		block,
		catalog,
		editing: Boolean(props.puck?.isEditing)
	});
}
var slot = (label) => ({
	type: "slot",
	label
});
function leaf(type, extra = {}) {
	return {
		label: BLOCK_LABELS[type],
		fields: {
			...chromeFields,
			...extra
		},
		defaultProps: defaultsFor(type),
		render: (props) => Preview(type, props)
	};
}
var zenEditorConfig = {
	categories: {
		visual: {
			title: "視覺",
			components: [
				"hero",
				"heading",
				"image",
				"imageText",
				"buttons",
				"announcement"
			]
		},
		content: {
			title: "內容",
			components: [
				"eventList",
				"featuredEvents",
				"eventTimeline",
				"firstTimeFlow",
				"mood",
				"stories",
				"faq",
				"instagram",
				"photoWall",
				"posterWall",
				"joinCta",
				"contact"
			]
		},
		layout: {
			title: "版面",
			components: [
				"divider",
				"spacer",
				"columns"
			]
		},
		turtle: {
			title: "龜龜",
			components: ["turtle"]
		}
	},
	components: Object.fromEntries(BLOCK_TYPES.map((type) => {
		if (type === "columns") return [type, {
			label: BLOCK_LABELS.columns,
			fields: {
				...chromeFields,
				columnCount: choice("欄數", ["2", "3"]),
				col1: slot("第一欄"),
				col2: slot("第二欄"),
				col3: slot("第三欄")
			},
			defaultProps: {
				...defaultsFor("columns"),
				columnCount: "2"
			},
			render: (props) => {
				const count = String(props.columnCount) === "3" ? 3 : 2;
				const Col1 = props.col1;
				const Col2 = props.col2;
				const Col3 = props.col3;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: count === 3 ? "grid gap-3 md:grid-cols-3" : "grid gap-3 md:grid-cols-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "min-h-16 rounded-xl border border-dashed border-line p-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Col1, { minEmptyHeight: 64 })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "min-h-16 rounded-xl border border-dashed border-line p-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Col2, { minEmptyHeight: 64 })
						}),
						count === 3 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "min-h-16 rounded-xl border border-dashed border-line p-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Col3, { minEmptyHeight: 64 })
						}) : null
					]
				});
			}
		}];
		if (type === "turtle") return [type, leaf(type, turtleFields)];
		return [type, leaf(type)];
	}))
};
var EditorActions = (0, import_react.createContext)(null);
function HeaderActions() {
	const api = (0, import_react.useContext)(EditorActions);
	if (!api) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {});
	const canWrite = api.role === "editor" || api.role === "admin";
	const canPublish = api.role === "admin";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-wrap items-center gap-2",
		children: [
			canWrite ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "min-h-11 rounded-full bg-leaf px-3 text-sm text-leaf-fg",
				onClick: api.save,
				children: "儲存草稿"
			}) : null,
			canPublish ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "min-h-11 rounded-full bg-ink px-3 text-sm text-raised",
				onClick: api.publish,
				children: "發布"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "min-h-11 rounded-full border border-line px-3 text-sm",
				onClick: () => {
					if (window.confirm("還原成預設版型？這會取代目前的草稿和已發布內容。")) api.restore();
				},
				children: "還原預設"
			})] }) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-xs text-mist",
				children: api.dirty ? "有尚未儲存的修改" : api.message
			})
		]
	});
}
function PageEditor({ role, initial, catalog }) {
	const [pageKey, setPageKey] = (0, import_react.useState)("home");
	const [store, setStore] = (0, import_react.useState)(initial);
	const [data, setData] = (0, import_react.useState)(() => documentToPuck(initial.pages.home.draft));
	const [saved, setSaved] = (0, import_react.useState)(() => JSON.stringify(documentToPuck(initial.pages.home.draft)));
	const [message, setMessage] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const dirty = JSON.stringify(data) !== saved;
	const record = store.pages[pageKey];
	const unpublished = JSON.stringify(record.draft) !== JSON.stringify(record.published);
	const blocker = useBlocker({
		shouldBlockFn: () => dirty,
		enableBeforeUnload: () => dirty,
		withResolver: true
	});
	(0, import_react.useEffect)(() => {
		if (blocker.status !== "blocked") return;
		if (window.confirm("有尚未儲存的修改，確定要離開？")) blocker.proceed();
		else blocker.reset();
	}, [blocker]);
	const api = (0, import_react.useMemo)(() => ({
		role,
		dirty,
		message,
		save: () => {
			setError("");
			savePageDraft({ data: {
				pageKey,
				document: data
			} }).then((result) => {
				setStore(result.store);
				setSaved(JSON.stringify(data));
				setMessage("草稿已儲存");
			}).catch(() => setError("沒有存成。請確認你是 editor 或 admin。"));
		},
		publish: () => {
			setError("");
			publishPage({ data: {
				pageKey,
				document: data
			} }).then((result) => {
				setStore(result.store);
				setSaved(JSON.stringify(data));
				setMessage("已發布。重新整理前台會看到這版。");
			}).catch(() => setError("沒有發布。只有 admin 可以發布。"));
		},
		restore: () => {
			setError("");
			restorePage({ data: { pageKey } }).then((result) => {
				const next = documentToPuck(result.store.pages[pageKey].draft);
				setStore(result.store);
				setData(next);
				setSaved(JSON.stringify(next));
				setMessage("已還原成預設版型並發布");
			}).catch(() => setError("沒有還原。只有 admin 可以還原。"));
		}
	}), [
		data,
		dirty,
		message,
		pageKey,
		role
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditorActions.Provider, {
		value: api,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex h-full min-h-0 flex-col bg-canvas",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-3 border-b border-line bg-raised px-3 py-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "text-sm",
						children: ["頁面", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							className: "ml-2 h-11 rounded-md border border-line bg-paper px-2",
							value: pageKey,
							"aria-label": "選擇頁面",
							onChange: (event) => {
								const nextKey = event.target.value;
								if (dirty && !window.confirm("這一頁有尚未儲存的修改，確定切換？")) return;
								setPageKey(nextKey);
								const next = documentToPuck(store.pages[nextKey].draft);
								setData(next);
								setSaved(JSON.stringify(next));
								setMessage("");
								setError("");
							},
							children: PAGE_KEYS.map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: key,
								children: PAGE_LABELS[key]
							}, key))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-mist",
						children: [
							role === "viewer" ? "你是 viewer，只能預覽。" : null,
							role === "editor" ? "你是 editor，可以改草稿，不能發布或還原。" : null,
							unpublished ? "有尚未發布的修改。" : "草稿和正式版一致。",
							record.draftUpdatedAt ? ` 草稿 ${record.draftUpdatedAt} ${record.draftUpdatedBy ?? ""}` : "",
							record.publishedAt ? ` 發布 ${record.publishedAt} ${record.publishedBy ?? ""}` : ""
						]
					}),
					error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-coral",
						children: error
					}) : null
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "zen-editor min-h-0 flex-1",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Puck, {
					config: zenEditorConfig,
					data,
					onChange: (next) => {
						setData((current) => JSON.stringify(current) === JSON.stringify(next) ? current : next);
					},
					permissions: role === "viewer" ? {
						drag: false,
						duplicate: false,
						delete: false,
						edit: false,
						insert: false
					} : {
						drag: true,
						duplicate: true,
						delete: true,
						edit: true,
						insert: true
					},
					iframe: {
						enabled: true,
						syncHostStyles: true,
						waitForStyles: true
					},
					viewports: [{
						width: 1280,
						height: "auto",
						label: "桌面",
						icon: "Monitor"
					}, {
						width: 390,
						height: "auto",
						label: "手機 390",
						icon: "Smartphone"
					}],
					dnd: { behavior: "static" },
					metadata: { catalog },
					overrides: { headerActions: HeaderActions },
					onAction: (action, _state, previous) => {
						if (action.type !== "remove") return;
						if (window.confirm("要刪除這個區塊嗎？")) return;
						setData(previous.data);
					}
				})
			})]
		})
	});
}
function LayoutAdmin() {
	const [role, setRole] = (0, import_react.useState)("viewer");
	const [store, setStore] = (0, import_react.useState)(null);
	const [catalog, setCatalog] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		Promise.all([
			getPageEditorState(),
			loadPublicCatalog(),
			getSiteMeta()
		]).then(([editor, lists, meta]) => {
			setRole(editor.role);
			setStore(editor.store);
			setCatalog({
				events: lists.events,
				stories: lists.stories,
				faq: lists.faq,
				instagram: lists.instagram,
				photos: lists.photos,
				posters: lists.posters,
				announcement: meta.announcement
			});
		}).catch(() => setError("讀不到排版。請重新登入後台。"));
	}, []);
	if (error) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "p-6 text-sm text-coral",
		children: error
	});
	if (!store || !catalog) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "p-6 text-sm text-mist",
		children: "讀取頁面編輯器…"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageEditor, {
		role,
		initial: store,
		catalog
	});
}
//#endregion
export { LayoutAdmin as component, layout_BRq_MQiZ_exports as t };
