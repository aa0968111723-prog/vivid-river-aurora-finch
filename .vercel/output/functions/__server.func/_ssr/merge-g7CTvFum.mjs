import { n as HOME_BLOCK_IDS, t as DEFAULT_LAYOUT } from "./site-layout-9cXmzXGs.mjs";
import { a as SITE } from "./site-It_Qp0bs.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/merge-g7CTvFum.js
var PAGE_KEYS = [
	"home",
	"events",
	"eventDetail",
	"firstTime",
	"about",
	"stories",
	"gallery",
	"join",
	"header",
	"footer"
];
var BLOCK_TYPES = [
	"hero",
	"heading",
	"image",
	"imageText",
	"buttons",
	"announcement",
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
	"contact",
	"divider",
	"spacer",
	"columns",
	"turtle"
];
var SOURCE_KINDS = [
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
];
var PAGE_LABELS = {
	home: "首頁",
	events: "活動列表",
	eventDetail: "活動詳情頁共用版型",
	firstTime: "第一次來",
	about: "認識我們",
	stories: "社員故事",
	gallery: "活動回顧",
	join: "加入我們",
	header: "頁首",
	footer: "頁尾"
};
var BLOCK_LABELS = {
	hero: "Hero 主視覺",
	heading: "標題與內文",
	image: "圖片",
	imageText: "圖片加文字",
	buttons: "按鈕群組",
	announcement: "公告",
	eventList: "活動列表",
	featuredEvents: "精選活動",
	eventTimeline: "活動時間軸",
	firstTimeFlow: "第一次參加流程",
	mood: "心情選擇器",
	stories: "社員故事",
	faq: "FAQ",
	instagram: "Instagram 貼文",
	photoWall: "照片牆",
	posterWall: "海報牆",
	joinCta: "加入行動區",
	contact: "聯絡資訊",
	divider: "分隔線",
	spacer: "留白",
	columns: "自訂雙欄或三欄容器",
	turtle: "龜龜互動區塊"
};
var LINES = DEFAULT_LAYOUT.intro.lines.map((line) => ({
	text: line.text,
	sub: line.sub
}));
var ACTIVITIES = [
	{
		title: "每週社課",
		body: "學期間常在週三晚上。約 19:00–21:30，18:50 報到。地點會變，以當週 IG 為準。"
	},
	{
		title: "茶會",
		body: "期初常有茶會，也會有像浮游禪光這樣的體驗。這一學期的日期還沒排上網站。"
	},
	{
		title: "演講",
		body: "大型演講曾在工學大樓 E310。已結束的場次回顧在活動頁，不開放報名。"
	},
	{
		title: "期末社大",
		body: "學期結束前後會辦。今年日期還沒公告，以 IG 為準。"
	},
	{
		title: "寒假禪訓營",
		body: "寒假的密集練習。時程還沒公告，先不要當成已開放報名。"
	},
	{
		title: "暑期挑戰營",
		body: "暑假的營隊。看到 IG 再決定，現在沒有報名連結。"
	},
	{
		title: "戶外小聚會",
		body: "有時在覺軒花園走走。沒有固定表，看到 IG 再決定要不要來。"
	}
];
function chromeDefaults() {
	return {
		sectionName: "",
		title: "",
		subtitle: "",
		body: "",
		backgroundColor: "",
		backgroundImage: "",
		backgroundMask: .35,
		textColor: "",
		align: "start",
		paddingY: "md",
		maxWidth: "default",
		columns: 1,
		imageRatio: "16/9",
		imageCrop: "cover",
		imageSrc: "",
		imageAlt: "",
		buttons: [],
		showDesktop: true,
		showTablet: true,
		showMobile: true,
		animate: false,
		anchor: "",
		source: "none",
		ids: [],
		hidden: false,
		showFilters: false,
		introMode: "on",
		showTurtle: true,
		lines: LINES.map((line) => ({ ...line })),
		dwellMs: [
			2200,
			1800,
			1800,
			2e3,
			2e3,
			2400
		],
		advance: "click",
		position: "center",
		size: "md",
		backdropOpacity: .28,
		particleStrength: .35,
		ambientAudio: false,
		firstVisitOnly: true,
		disable3dOnMobile: false,
		showReplayInHeader: true,
		columnCount: 2,
		items: []
	};
}
function block(id, type, props, slots) {
	return {
		id,
		type,
		props: {
			...chromeDefaults(),
			...props,
			buttons: props.buttons ?? [],
			items: props.items ?? [],
			lines: props.lines ?? chromeDefaults().lines,
			dwellMs: props.dwellMs ?? chromeDefaults().dwellMs,
			ids: props.ids ?? []
		},
		slots
	};
}
function buttons(items) {
	return items.map(([label, href, style]) => ({
		label,
		href,
		style: style ?? "primary",
		target: href.startsWith("http") ? "blank" : "self"
	}));
}
function defaultDocument(page) {
	return {
		version: 1,
		blocks: blocksFor(page)
	};
}
function blocksFor(page) {
	const layout = DEFAULT_LAYOUT;
	if (page === "home") return [
		block("home-turtle", "turtle", {
			sectionName: "龜龜開場",
			title: "龜龜",
			paddingY: "none",
			introMode: "on",
			showTurtle: true,
			lines: LINES.map((line) => ({ ...line })),
			advance: "click",
			firstVisitOnly: true,
			showReplayInHeader: true,
			particleStrength: .35,
			ambientAudio: false
		}),
		block("home-hero", "hero", {
			sectionName: "大幅 Hero",
			title: layout.hero.title,
			subtitle: layout.hero.subtitle,
			imageSrc: layout.hero.image,
			imageAlt: "",
			paddingY: "none",
			buttons: buttons([[
				layout.hero.ctaPrimary,
				layout.hero.ctaPrimaryHref,
				"primary"
			], [
				layout.hero.ctaSecondary,
				layout.hero.ctaSecondaryHref,
				"outline"
			]])
		}),
		block("home-announcement", "announcement", {
			sectionName: "首頁公告",
			title: "這一學期的場次還沒排上網站",
			subtitle: "看到 IG 再決定要不要來。",
			paddingY: "none",
			source: "none"
		}),
		block("home-events", "eventList", {
			sectionName: "最近活動",
			title: "想參加，選一場就好",
			subtitle: "最近有什麼活動？",
			source: "upcoming",
			paddingY: "none"
		}),
		block("home-mood", "mood", {
			sectionName: "心情選擇器",
			title: "最近的你，是哪一種狀態？",
			subtitle: "第一次認識禪學社",
			source: "all",
			paddingY: "none"
		}),
		block("home-first", "firstTimeFlow", {
			sectionName: "第一次來流程",
			title: layout.pages.firstTime.title,
			subtitle: "第一次來",
			body: layout.pages.firstTime.lead,
			items: layout.pages.firstTime.cards.map((card) => ({ ...card })),
			buttons: buttons([[
				"看看最近活動",
				"/events",
				"primary"
			], [
				"我想要加入",
				"/join",
				"outline"
			]])
		}),
		block("home-what", "heading", {
			sectionName: "社團平常做什麼",
			title: "不是課堂，比較像生活",
			subtitle: "我們平常都在做什麼？",
			body: "這些是社團平常會做的類型，不是本週課表。",
			items: ACTIVITIES.map((item) => ({ ...item })),
			columns: 2,
			backgroundColor: "#faf6ee"
		}),
		block("home-photos", "photoWall", {
			sectionName: "真實照片牆",
			title: "社團自己的照片",
			subtitle: "現場與文宣",
			body: "現場照來自社團雲端。文宣是 IG 上公開過的圖。不是生成圖，也不是這一週的課表。",
			source: "photos",
			imageRatio: "4/3"
		}),
		block("home-ig", "instagram", {
			sectionName: "Instagram 精選",
			title: "@tku_zc",
			subtitle: "Instagram",
			body: "點進貼文看完整圖。這裡的縮圖是 IG 給的預覽，有時會裁到字。",
			source: "featuredIg"
		}),
		block("home-stories", "stories", {
			sectionName: "社員故事",
			title: "社員怎麼開始的",
			subtitle: "社員故事",
			source: "stories",
			paddingY: "none"
		}),
		block("home-faq", "faq", {
			sectionName: "FAQ",
			title: "你可能想先問的",
			subtitle: "第一次來",
			source: "faq",
			paddingY: "none"
		}),
		block("home-join", "joinCta", {
			sectionName: "加入行動區",
			title: "想加入，先來一場就好",
			subtitle: "追 IG，或私訊「想參加」。",
			paddingY: "none",
			buttons: buttons([[
				"私訊「想參加」",
				"https://ig.me/m/tku_zc",
				"coral"
			], [
				"加入方式",
				"/join",
				"outline"
			]])
		})
	];
	if (page === "events") return [
		block("events-head", "heading", {
			sectionName: "活動列表標題",
			title: "最近想去哪一場？",
			subtitle: "活動",
			body: "一個人來可以。時間與教室以當週 IG 為準。可以放上網站的場次，都已結束、不開放報名。",
			paddingY: "lg"
		}),
		block("events-list", "eventList", {
			sectionName: "活動列表",
			title: "場次",
			source: "all",
			showFilters: true,
			paddingY: "none"
		}),
		block("events-timeline", "eventTimeline", {
			sectionName: "已結束時間軸",
			title: "已經結束的回顧",
			subtitle: "不開放報名",
			source: "ended"
		})
	];
	if (page === "eventDetail") return [
		block("detail-image", "image", {
			sectionName: "活動封面",
			source: "currentEvent",
			imageRatio: "16/9",
			imageCrop: "contain",
			paddingY: "none"
		}),
		block("detail-copy", "heading", {
			sectionName: "活動內文",
			subtitle: "活動",
			source: "currentEvent",
			paddingY: "md"
		}),
		block("detail-register", "buttons", {
			sectionName: "報名",
			source: "currentEvent",
			buttons: buttons([[
				"看其他活動",
				"/events",
				"outline"
			]])
		}),
		block("detail-faq", "faq", {
			sectionName: "活動問答",
			title: "這一場可能想問的",
			source: "currentEvent"
		}),
		block("detail-related", "eventList", {
			sectionName: "其他場次",
			title: "其他場次",
			source: "related",
			paddingY: "md"
		})
	];
	if (page === "firstTime") return [
		block("first-hero", "hero", {
			sectionName: "第一次來主視覺",
			subtitle: "第一次來",
			title: layout.pages.firstTime.title,
			body: layout.pages.firstTime.lead,
			imageSrc: "/images/garden-path.jpg",
			paddingY: "none",
			buttons: buttons([[
				"看看最近活動",
				"/events",
				"primary"
			], [
				"我想要加入",
				"/join",
				"outline"
			]])
		}),
		block("first-flow", "firstTimeFlow", {
			sectionName: "第一次參加流程",
			title: "先來坐坐看",
			body: layout.pages.firstTime.lead,
			items: layout.pages.firstTime.cards.map((card) => ({ ...card })),
			columns: 2
		}),
		block("first-mood", "mood", {
			sectionName: "心情選擇器",
			title: "最近的你，是哪一種狀態？",
			subtitle: "第一次認識禪學社",
			source: "all",
			paddingY: "none"
		}),
		block("first-faq", "faq", {
			sectionName: "FAQ",
			title: "你可能還想問",
			source: "faq"
		})
	];
	if (page === "about") return [
		block("about-hero", "hero", {
			sectionName: "認識我們主視覺",
			subtitle: "認識我們",
			title: layout.pages.about.title,
			imageSrc: "/images/tricolor-light.jpg",
			paddingY: "none"
		}),
		block("about-columns", "columns", {
			sectionName: "認識我們雙欄",
			title: "",
			paddingY: "md",
			columnCount: 2
		}, [[block("about-p1", "heading", {
			sectionName: "社團是什麼",
			title: "在淡水校園",
			body: layout.pages.about.p1,
			paddingY: "none"
		})], [block("about-p2", "heading", {
			sectionName: "不是讀經班",
			title: "時間與地點",
			body: layout.pages.about.p2,
			paddingY: "none"
		})]]),
		block("about-p3", "heading", {
			sectionName: "怎麼開始",
			title: "一個人來也可以",
			body: `${layout.pages.about.p3}\n\n${layout.pages.about.official}`
		}),
		block("about-turtle", "image", {
			sectionName: "龜龜",
			imageSrc: "/images/turtle.jpg",
			imageAlt: "龜龜，禪學社的帶路角色",
			imageRatio: "auto",
			align: "center"
		}),
		block("about-actions", "buttons", {
			sectionName: "認識我們按鈕",
			align: "center",
			buttons: buttons([[
				"看看活動",
				"/events",
				"primary"
			], [
				"加入我們",
				"/join",
				"outline"
			]])
		})
	];
	if (page === "stories") return [block("stories-head", "heading", {
		sectionName: "社員故事標題",
		subtitle: "社員故事",
		title: "社員故事",
		body: "真實社員故事籌備中。有本人同意、願意具名之後才會出現在這裡。"
	}), block("stories-list", "stories", {
		sectionName: "社員故事",
		title: "社員怎麼開始的",
		source: "stories"
	})];
	if (page === "gallery") return [
		block("gallery-head", "heading", {
			sectionName: "活動回顧標題",
			subtitle: "活動回顧",
			title: "活動回顧",
			body: "下面是社團自己的照片，和已經公開的文宣。不是生成圖，也不是這一週的課表。"
		}),
		block("gallery-photos", "photoWall", {
			sectionName: "真實照片牆",
			title: "現場",
			source: "photos",
			imageRatio: "4/3"
		}),
		block("gallery-posters", "posterWall", {
			sectionName: "海報牆",
			title: "文宣",
			body: "114 學年已公開的海報。日期寫在圖上，都已經結束。",
			source: "posters",
			imageRatio: "3/4"
		}),
		block("gallery-ended", "eventTimeline", {
			sectionName: "已結束活動",
			title: "這三場已經結束",
			source: "ended"
		})
	];
	if (page === "join") return [
		block("join-hero", "hero", {
			sectionName: "加入主視覺",
			title: layout.pages.join.title,
			subtitle: layout.pages.join.lead,
			imageSrc: "/images/photos/final-gathering.jpg",
			align: "center",
			paddingY: "none"
		}),
		block("join-steps", "firstTimeFlow", {
			sectionName: "加入流程",
			title: "先來一場就好",
			items: layout.pages.join.steps.map((step) => ({ ...step })),
			columns: 3
		}),
		block("join-actions", "joinCta", {
			sectionName: "加入行動區",
			title: layout.pages.join.title,
			subtitle: layout.pages.join.lead,
			buttons: buttons([[
				"追 @tku_zc",
				"https://www.instagram.com/tku_zc",
				"coral"
			], [
				"私訊「想參加」",
				"https://ig.me/m/tku_zc",
				"primary"
			]])
		}),
		block("join-events", "eventList", {
			sectionName: "最近可以先去的",
			title: "最近可以先去的",
			source: "upcoming"
		})
	];
	if (page === "header") return [block("header-nav", "buttons", {
		sectionName: "頁首導覽",
		paddingY: "none",
		buttons: buttons([
			[
				"活動",
				"/events",
				"ghost"
			],
			[
				"第一次來",
				"/first-time",
				"ghost"
			],
			[
				"認識我們",
				"/about",
				"ghost"
			],
			[
				"加入我們",
				"/join",
				"ghost"
			],
			[
				"Instagram",
				SITE.instagramUrl,
				"ghost"
			]
		])
	})];
	return [block("footer-note", "contact", {
		sectionName: "頁尾說明",
		title: "淡江大學禪學社",
		subtitle: SITE.campus,
		body: layout.pages.footer.note,
		paddingY: "none"
	}), block("footer-links", "buttons", {
		sectionName: "頁尾連結",
		paddingY: "none",
		buttons: buttons([
			[
				"近期活動",
				"/events",
				"ghost"
			],
			[
				"第一次來",
				"/first-time",
				"ghost"
			],
			[
				"加入我們",
				"/join",
				"ghost"
			],
			[
				"認識我們",
				"/about",
				"ghost"
			],
			[
				"Instagram @tku_zc",
				SITE.instagramUrl,
				"ghost"
			],
			[
				"Facebook",
				SITE.facebookUrl,
				"ghost"
			],
			[
				"社員後台",
				"/login",
				"ghost"
			]
		])
	})];
}
function defaultPageStore() {
	const pages = {};
	for (const key of PAGE_KEYS) {
		const published = defaultDocument(key);
		pages[key] = {
			draft: structuredClone(published),
			published,
			draftUpdatedAt: null,
			draftUpdatedBy: null,
			publishedAt: null,
			publishedBy: null
		};
	}
	return {
		version: 1,
		pages
	};
}
function defaultPropsFor(type) {
	const sample = defaultDocument("home").blocks.find((item) => item.type === type);
	if (sample) return structuredClone(sample.props);
	return chromeDefaults();
}
function markupViolation(value) {
	if (/<\s*\/?\s*script\b/i.test(value)) return "script";
	if (/<\s*\/?\s*iframe\b/i.test(value)) return "iframe";
	if (/\bon[a-z]+\s*=/i.test(value)) return "handler";
	if (/javascript\s*:/i.test(value)) return "javascript";
	if (/<\s*\/?\s*[a-z!]/i.test(value)) return "html";
	return null;
}
function findMarkup(value) {
	if (typeof value === "string") return markupViolation(value);
	if (Array.isArray(value)) {
		for (const item of value) {
			const found = findMarkup(item);
			if (found) return found;
		}
		return null;
	}
	if (value && typeof value === "object") for (const item of Object.values(value)) {
		const found = findMarkup(item);
		if (found) return found;
	}
	return null;
}
function safeUrl(value) {
	if (typeof value !== "string") return "";
	const trimmed = value.trim();
	if (!trimmed || markupViolation(trimmed)) return "";
	if (trimmed.startsWith("/") && !trimmed.startsWith("//") && !trimmed.includes("\\") && !trimmed.includes("..")) return trimmed.slice(0, 300);
	try {
		const url = new URL(trimmed);
		if (url.protocol === "http:" || url.protocol === "https:") return trimmed.slice(0, 500);
	} catch {
		return "";
	}
	return "";
}
function safeColor(value) {
	if (typeof value !== "string") return "";
	const trimmed = value.trim();
	return /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(trimmed) ? trimmed : "";
}
function safeAnchor(value) {
	if (typeof value !== "string") return "";
	const trimmed = value.trim();
	return /^[A-Za-z][A-Za-z0-9_-]{0,40}$/.test(trimmed) ? trimmed : "";
}
function clipText(value, max, fallback = "") {
	if (typeof value !== "string") return fallback;
	const trimmed = value.trim();
	if (!trimmed) return fallback;
	if (markupViolation(trimmed)) return fallback;
	return trimmed.slice(0, max);
}
var LEGACY_TO_TYPE = {
	hero: "hero",
	announcement: "announcement",
	upcoming: "eventList",
	mood: "mood",
	what: "heading",
	photos: "photoWall",
	ig: "instagram",
	stories: "stories",
	faq: "faq",
	join: "joinCta"
};
var LEGACY_SOURCE = {
	upcoming: "upcoming",
	mood: "all",
	photos: "photos",
	ig: "featuredIg",
	stories: "stories",
	faq: "faq"
};
function isRecord(value) {
	return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}
function asEnum(value, allowed, fallback) {
	return typeof value === "string" && allowed.includes(value) ? value : fallback;
}
function asBool(value, fallback) {
	if (typeof value === "boolean") return value;
	if (value === "true") return true;
	if (value === "false") return false;
	return fallback;
}
function asNumber(value, fallback, min, max) {
	const number = typeof value === "number" ? value : typeof value === "string" ? Number(value) : NaN;
	if (!Number.isFinite(number)) return fallback;
	return Math.min(max, Math.max(min, number));
}
function asButtons(value, fallback) {
	if (!Array.isArray(value)) return fallback.map((item) => ({ ...item }));
	const buttons = [];
	for (const row of value.slice(0, 8)) {
		if (!isRecord(row)) continue;
		const label = clipText(row.label, 40, "");
		const href = safeUrl(row.href);
		if (!label || !href) continue;
		buttons.push({
			label,
			href,
			style: asEnum(row.style, [
				"primary",
				"outline",
				"coral",
				"ghost"
			], "primary"),
			target: row.target === "blank" ? "blank" : "self"
		});
	}
	return buttons;
}
function asItems(value, fallback) {
	if (!Array.isArray(value)) return fallback.map((item) => ({ ...item }));
	return value.slice(0, 24).flatMap((row) => {
		if (!isRecord(row)) return [];
		return [{
			title: clipText(row.title, 80, ""),
			body: clipText(row.body, 500, "")
		}];
	});
}
function asLines(value, fallback) {
	const rows = Array.isArray(value) ? value : [];
	return fallback.map((line, index) => {
		const row = rows[index];
		if (!isRecord(row)) return { ...line };
		return {
			text: clipText(row.text, 80, line.text),
			sub: typeof row.sub === "string" ? clipText(row.sub, 80, "") : line.sub
		};
	});
}
function asIds(value) {
	if (!Array.isArray(value)) return [];
	const ids = [];
	for (const row of value.slice(0, 40)) {
		const raw = typeof row === "string" ? row : isRecord(row) ? row.id : "";
		if (typeof raw !== "string") continue;
		const id = raw.trim().slice(0, 80);
		if (id && !ids.includes(id) && !/[<>]/.test(id)) ids.push(id);
	}
	return ids;
}
function asDwell(value, fallback) {
	const rows = Array.isArray(value) ? value : [];
	return fallback.map((item, index) => {
		const row = rows[index];
		return asNumber(typeof row === "number" ? row : isRecord(row) ? row.ms : row, item, 400, 8e3);
	});
}
function mergeProps(fallback, raw) {
	const src = isRecord(raw) ? raw : {};
	return {
		sectionName: clipText(src.sectionName, 40, fallback.sectionName),
		title: typeof src.title === "string" ? clipText(src.title, 120, "") : fallback.title,
		subtitle: typeof src.subtitle === "string" ? clipText(src.subtitle, 160, "") : fallback.subtitle,
		body: typeof src.body === "string" ? clipText(src.body, 2e3, "") : fallback.body,
		backgroundColor: src.backgroundColor === void 0 ? fallback.backgroundColor : safeColor(src.backgroundColor),
		backgroundImage: src.backgroundImage === void 0 ? fallback.backgroundImage : safeUrl(src.backgroundImage),
		backgroundMask: asNumber(src.backgroundMask, fallback.backgroundMask, 0, .85),
		textColor: src.textColor === void 0 ? fallback.textColor : safeColor(src.textColor),
		align: asEnum(src.align, [
			"start",
			"center",
			"end"
		], fallback.align),
		paddingY: asEnum(src.paddingY, [
			"none",
			"sm",
			"md",
			"lg"
		], fallback.paddingY),
		maxWidth: asEnum(src.maxWidth, [
			"narrow",
			"default",
			"wide"
		], fallback.maxWidth),
		columns: asNumber(src.columns, fallback.columns, 1, 3),
		imageRatio: asEnum(src.imageRatio, [
			"auto",
			"square",
			"4/3",
			"16/9",
			"3/4"
		], fallback.imageRatio),
		imageCrop: src.imageCrop === "contain" ? "contain" : src.imageCrop === "cover" ? "cover" : fallback.imageCrop,
		imageSrc: src.imageSrc === void 0 ? fallback.imageSrc : safeUrl(src.imageSrc),
		imageAlt: typeof src.imageAlt === "string" ? clipText(src.imageAlt, 120, "") : fallback.imageAlt,
		buttons: asButtons(src.buttons, fallback.buttons),
		showDesktop: asBool(src.showDesktop, fallback.showDesktop),
		showTablet: asBool(src.showTablet, fallback.showTablet),
		showMobile: asBool(src.showMobile, fallback.showMobile),
		animate: asBool(src.animate, fallback.animate),
		anchor: src.anchor === void 0 ? fallback.anchor : safeAnchor(src.anchor),
		source: asEnum(src.source, SOURCE_KINDS, fallback.source),
		ids: src.ids === void 0 ? [...fallback.ids] : asIds(src.ids),
		hidden: asBool(src.hidden, fallback.hidden),
		showFilters: asBool(src.showFilters, fallback.showFilters),
		introMode: asEnum(src.introMode, [
			"on",
			"skip",
			"off"
		], fallback.introMode),
		showTurtle: asBool(src.showTurtle, fallback.showTurtle),
		lines: asLines(src.lines, fallback.lines),
		dwellMs: asDwell(src.dwellMs ?? src.dwell, fallback.dwellMs),
		advance: src.advance === "auto" ? "auto" : src.advance === "click" ? "click" : fallback.advance,
		position: asEnum(src.position, [
			"left",
			"center",
			"right",
			"bottom"
		], fallback.position),
		size: asEnum(src.size, [
			"sm",
			"md",
			"lg"
		], fallback.size),
		backdropOpacity: asNumber(src.backdropOpacity, fallback.backdropOpacity, 0, .8),
		particleStrength: asNumber(src.particleStrength, fallback.particleStrength, 0, 1),
		ambientAudio: asBool(src.ambientAudio, fallback.ambientAudio),
		firstVisitOnly: asBool(src.firstVisitOnly, fallback.firstVisitOnly),
		disable3dOnMobile: asBool(src.disable3dOnMobile, fallback.disable3dOnMobile),
		showReplayInHeader: asBool(src.showReplayInHeader, fallback.showReplayInHeader),
		columnCount: asNumber(src.columnCount, fallback.columnCount, 2, 3) === 3 ? 3 : 2,
		items: asItems(src.items, fallback.items)
	};
}
function mergeBlock(raw, index, depth) {
	if (!isRecord(raw) || depth > 3) return null;
	const type = asEnum(raw.type, BLOCK_TYPES, "heading");
	if (!BLOCK_TYPES.includes(type) || raw.type && !BLOCK_TYPES.includes(raw.type)) return null;
	const id = typeof raw.id === "string" && /^[A-Za-z0-9_-]{1,80}$/.test(raw.id) ? raw.id : `block-${index + 1}`;
	const props = mergeProps(defaultPropsFor(type), raw.props);
	if (typeof raw.props?.sectionName === "string") props.sectionName = clipText(raw.props.sectionName, 40, props.sectionName);
	let slots;
	if (type === "columns" && Array.isArray(raw.slots)) {
		slots = raw.slots.slice(0, 3).map((column, columnIndex) => {
			if (!Array.isArray(column)) return [];
			return column.slice(0, 20).map((child, childIndex) => mergeBlock(child, columnIndex * 20 + childIndex, depth + 1)).filter((child) => Boolean(child));
		});
		while (slots.length < props.columnCount) slots.push([]);
	}
	return {
		id,
		type,
		props,
		slots
	};
}
function mergePageDocument(raw, page) {
	if (!isRecord(raw) || !Array.isArray(raw.blocks)) return defaultDocument(page);
	return {
		version: 1,
		blocks: raw.blocks.slice(0, 80).map((block, index) => mergeBlock(block, index, 0)).filter((block) => Boolean(block))
	};
}
function isPageStore(raw) {
	return isRecord(raw) && raw.version === 1 && isRecord(raw.pages) && isRecord(raw.pages.home);
}
function isLegacyLayout(raw) {
	if (!isRecord(raw) || !Array.isArray(raw.blocks)) return false;
	return raw.blocks.some((block) => isRecord(block) && typeof block.id === "string" && HOME_BLOCK_IDS.includes(block.id));
}
function legacyBlock(row, hero, intro) {
	const type = LEGACY_TO_TYPE[row.id];
	const fallback = defaultPropsFor(type);
	const title = typeof row.title === "string" ? row.title : row.id === "hero" ? hero.title : fallback.title;
	const subtitle = typeof row.subtitle === "string" ? row.subtitle : row.id === "hero" ? hero.subtitle : fallback.subtitle;
	return {
		id: `legacy-${row.id}`,
		type,
		props: mergeProps(fallback, {
			title,
			subtitle,
			hidden: row.visible === false,
			source: LEGACY_SOURCE[row.id] ?? fallback.source,
			imageSrc: row.id === "hero" ? hero.image : fallback.imageSrc,
			buttons: row.id === "hero" ? [{
				label: hero.ctaPrimary,
				href: hero.ctaPrimaryHref,
				style: "primary",
				target: "self"
			}, {
				label: hero.ctaSecondary,
				href: hero.ctaSecondaryHref,
				style: "outline",
				target: "self"
			}] : fallback.buttons,
			introMode: intro.mode,
			showTurtle: intro.showTurtle,
			lines: intro.lines
		})
	};
}
function legacyStore(raw) {
	const base = defaultPageStore();
	const hero = {
		...base.pages.home.published.blocks.find((block) => block.type === "hero").props,
		...raw.hero
	};
	const intro = {
		mode: raw.intro?.mode === "skip" || raw.intro?.mode === "off" ? raw.intro.mode : "on",
		showTurtle: raw.intro?.showTurtle !== false,
		lines: chromeDefaults().lines.map((line, index) => ({
			text: raw.intro?.lines?.[index]?.text || line.text,
			sub: raw.intro?.lines?.[index]?.sub ?? line.sub
		}))
	};
	const saved = Array.isArray(raw.blocks) ? raw.blocks : [];
	const used = /* @__PURE__ */ new Set();
	const blocks = [legacyBlock({
		id: "hero",
		visible: true,
		title: "龜龜開場"
	}, hero, intro)];
	blocks[0] = {
		...blocks[0],
		id: "legacy-turtle",
		type: "turtle",
		props: mergeProps(defaultPropsFor("turtle"), {
			sectionName: "龜龜開場",
			introMode: intro.mode,
			showTurtle: intro.showTurtle,
			lines: intro.lines
		})
	};
	for (const row of saved) {
		if (!row || !HOME_BLOCK_IDS.includes(row.id) || used.has(row.id)) continue;
		used.add(row.id);
		if (row.id === "hero") {
			blocks.push(legacyBlock({
				id: "hero",
				visible: row.visible,
				title: hero.title,
				subtitle: hero.subtitle
			}, hero, intro));
			blocks[blocks.length - 1].props.sectionName = "大幅 Hero";
			continue;
		}
		const next = legacyBlock(row, hero, intro);
		blocks.push(next);
	}
	const home = {
		version: 1,
		blocks
	};
	const about = raw.pages?.about;
	const first = raw.pages?.firstTime;
	const join = raw.pages?.join;
	const footerNote = raw.pages?.footer?.note;
	const aboutDoc = defaultDocument("about");
	const firstDoc = defaultDocument("firstTime");
	const joinDoc = defaultDocument("join");
	const footerDoc = defaultDocument("footer");
	if (about?.title) {
		const heroBlock = aboutDoc.blocks.find((block) => block.type === "hero");
		if (heroBlock) heroBlock.props.title = clipText(about.title, 80, heroBlock.props.title);
	}
	const aboutCopy = aboutDoc.blocks.find((block) => block.id === "about-p3");
	if (aboutCopy && about) aboutCopy.props.body = [about.p3, about.official].filter(Boolean).join("\n\n");
	const firstFlow = firstDoc.blocks.find((block) => block.type === "firstTimeFlow");
	if (firstFlow && first?.cards) firstFlow.props.items = first.cards.map((card) => ({
		title: clipText(card.title, 40, ""),
		body: clipText(card.body, 160, "")
	}));
	const joinFlow = joinDoc.blocks.find((block) => block.type === "firstTimeFlow");
	if (joinFlow && join?.steps) joinFlow.props.items = join.steps.map((step) => ({
		title: clipText(step.title, 40, ""),
		body: clipText(step.body, 200, "")
	}));
	const contact = footerDoc.blocks.find((block) => block.type === "contact");
	if (contact && footerNote) contact.props.body = clipText(footerNote, 400, contact.props.body);
	const stamp = (document) => ({
		draft: structuredClone(document),
		published: document,
		draftUpdatedAt: null,
		draftUpdatedBy: null,
		publishedAt: null,
		publishedBy: null
	});
	return {
		version: 1,
		pages: {
			...base.pages,
			home: stamp(mergePageDocument(home, "home")),
			about: stamp(aboutDoc),
			firstTime: stamp(firstDoc),
			join: stamp(joinDoc),
			footer: stamp(footerDoc)
		}
	};
}
function mergeRecord(raw, key, fallback) {
	if (!isRecord(raw)) return fallback;
	return {
		draft: mergePageDocument(raw.draft, key),
		published: mergePageDocument(raw.published ?? raw.draft, key),
		draftUpdatedAt: typeof raw.draftUpdatedAt === "string" ? raw.draftUpdatedAt : null,
		draftUpdatedBy: typeof raw.draftUpdatedBy === "string" ? clipText(raw.draftUpdatedBy, 80, "") || null : null,
		publishedAt: typeof raw.publishedAt === "string" ? raw.publishedAt : null,
		publishedBy: typeof raw.publishedBy === "string" ? clipText(raw.publishedBy, 80, "") || null : null
	};
}
function mergePageStore(raw) {
	if (raw == null) return defaultPageStore();
	if (typeof raw === "string") try {
		return mergePageStore(JSON.parse(raw));
	} catch {
		return defaultPageStore();
	}
	if (isLegacyLayout(raw)) return legacyStore(raw);
	if (!isPageStore(raw)) return defaultPageStore();
	const base = defaultPageStore();
	const pages = { ...base.pages };
	for (const key of PAGE_KEYS) pages[key] = mergeRecord(raw.pages[key], key, base.pages[key]);
	return {
		version: 1,
		pages
	};
}
function publicPages(store) {
	const pages = {};
	for (const key of PAGE_KEYS) pages[key] = store.pages[key].published;
	return pages;
}
//#endregion
export { defaultDocument as a, mergePageDocument as c, PAGE_LABELS as i, mergePageStore as l, BLOCK_TYPES as n, defaultPropsFor as o, PAGE_KEYS as r, findMarkup as s, BLOCK_LABELS as t, publicPages as u };
