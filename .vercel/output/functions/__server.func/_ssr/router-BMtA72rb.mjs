import { o as __toESM } from "../_runtime.mjs";
import { t as __exportAll } from "./rolldown-runtime-D7D4PA-g.mjs";
import { a as createTurtleMachine, c as transitionTurtle, o as nextSpokenStep, s as tickTurtle } from "./state-machine-CHS1w_YU.mjs";
import { D as _enum, F as object, M as literal, P as number, R as string, z as union } from "../_libs/@better-auth/core+[...].mjs";
import { n as auth } from "./server-fsI_vhD9.mjs";
import { t as DEFAULT_LAYOUT } from "./site-layout-9cXmzXGs.mjs";
import { i as formatRemaining, r as formatEventRange } from "./format-CVgODqay.mjs";
import { c as require_react, s as require_jsx_runtime } from "../_libs/dnd-kit__react+react+react-dom.mjs";
import { _ as Outlet, b as createRootRoute, d as Scripts, f as HeadContent, g as createRouter, p as useRouterState, qt as notFound, v as lazyRouteComponent, w as useRouter, x as Link, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as Slot } from "../_libs/@puckeditor/core.mjs";
import { r as createServerFn } from "./ssr.mjs";
import { a as SITE, c as withUtm, n as CATEGORY_LABELS, o as STATUS_LABELS, r as MOODS, s as createSsrRpc, t as BOTTOM_NAV } from "./site-It_Qp0bs.mjs";
import { a as photoWallMedia, i as mediaRecord, n as REAL_POSTERS, t as REAL_PHOTOS } from "./real-media-C_3qUfT_.mjs";
import { r as resolvePage, t as chromeBlocks } from "./chrome-WkiWvDW3.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { a as Compass, i as Heart, n as Instagram, o as ChevronDown, r as House, s as CalendarDays, t as MapPin } from "../_libs/lucide-react.mjs";
import { a as Trigger2, i as Root2, n as Header, r as Item, t as Content2 } from "../_libs/@radix-ui/react-accordion+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/utils-C_uf36nf.js
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/button-BYDjDX5S.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-[color,background-color,transform,opacity] duration-150 ease-[var(--ease-out)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf/40 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 active:scale-[0.98]", {
	variants: {
		variant: {
			default: "bg-leaf text-leaf-fg hover:bg-leaf/90",
			coral: "bg-coral text-coral-fg hover:bg-coral/90",
			outline: "border border-line bg-raised text-ink hover:bg-paper",
			ghost: "text-ink hover:bg-paper",
			link: "text-leaf underline-offset-4 hover:underline rounded-none"
		},
		size: {
			default: "h-11 min-h-11 px-5",
			sm: "h-9 min-h-9 px-4 text-sm",
			lg: "h-12 min-h-12 px-6 text-base",
			icon: "size-11 p-0"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
function Button({ className, variant, size, asChild = false, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		...props
	});
}
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/public-f01bX6lC.js
var getPublishedEvents = createServerFn({ method: "GET" }).handler(createSsrRpc("b1830ed96b25e4dc1f3500cc5c10f77fdb3440fb841b765da1bc9782acde45ca"));
var getEventBySlug = createServerFn({ method: "GET" }).validator(object({ slug: string() })).handler(createSsrRpc("cfa355b8ce8cd73824103fbc4d4b52bd23b55e748e5a632616c3e2b41620ecbf"));
var getPublishedStories = createServerFn({ method: "GET" }).handler(createSsrRpc("5e63028a202e9ac1751a39a105e5000ba6469874cb6c043b2171d875e64e47f5"));
var getStoryBySlug = createServerFn({ method: "GET" }).validator(object({ slug: string() })).handler(createSsrRpc("8b6fa74621aa39f60b0a3e1941171b2dc592d27b25fcf901b8b63634f3dc7f76"));
createServerFn({ method: "GET" }).handler(createSsrRpc("5742f06ab8d570f46b4a7dcc1c08508ac37b869cd315b909edbae9b445a29310"));
createServerFn({ method: "GET" }).handler(createSsrRpc("c48d57697be0289b4f650635f11852665b7e992ba6d7ecf904b350b911387e64"));
var getPublicLayout = createServerFn({ method: "GET" }).handler(createSsrRpc("6c31319c78ddcc7af54438a6fc9e1b3288ab86071fcfd9f9cf2cf03efe7fae18"));
var getPublishedPage = createServerFn({ method: "GET" }).validator(object({ pageKey: _enum([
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
]) })).handler(createSsrRpc("e9377d1de4f91e01366257fe6d047b1e95cbcd290410816a837f59eb07b67e67"));
var getSiteMeta = createServerFn({ method: "GET" }).handler(createSsrRpc("52599bd47f880cfad5f961d7d9e3ff8a376ebbe5557314e4e279e6c7c4258ecd"));
createServerFn({ method: "GET" }).handler(createSsrRpc("8e516e6c233a5b7ed69769059de3433e6aaa7835b16e18357cec1779bd83c31e"));
createServerFn({ method: "GET" }).handler(createSsrRpc("76664d24f1e6b3b6de635e04c1fed5593ae3a6ba816770496744a8d555b93b24"));
createServerFn({ method: "GET" }).handler(createSsrRpc("d3c8486befc13c151552ed0fa6f09c6f306a0832e3e3f349c57ff3bb5ab092b6"));
var loadPublicCatalog = createServerFn({ method: "GET" }).handler(createSsrRpc("daf73999d69ca784434dd169344bd9e326719bea1ec0bcff4cc268c4cf88ec65"));
var trackSchema = object({
	eventName: string().max(80),
	path: string().max(300).optional(),
	referrer: string().max(500).optional(),
	utmSource: string().max(80).optional(),
	utmMedium: string().max(80).optional(),
	utmCampaign: string().max(80).optional(),
	landingPage: string().max(300).optional(),
	eventId: string().max(80).optional()
});
var trackAnalytics = createServerFn({ method: "POST" }).validator(trackSchema).handler(createSsrRpc("958f7d2aedd764c57b38c9237a712eeddab64c49ea53a954fba1ede4a0d240a5"));
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/skeleton-BvVO8sz6.js
function Skeleton({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: cn("animate-pulse rounded-md bg-line/70", className) });
}
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/router-BMtA72rb.js
var FALLBACK_MESSAGE = "出了一點狀況。重新整理看看。";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 bg-canvas px-6 text-center text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/images/turtle.jpg",
				alt: "",
				className: "size-24 rounded-full object-cover"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-xl font-semibold",
				children: "這一頁先坐一下"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-mist",
				children: errorMessage(error)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/",
				className: "mt-2 text-sm text-leaf",
				children: "回首頁"
			})
		]
	});
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
/** One live source. Turning the sound off stops that source; turning it on does not stack another. */
function nextAmbient(current, create) {
	if (current) {
		current.stop();
		return null;
	}
	return create();
}
function resolveTurtlePresentation(input) {
	if (input.reducedMotion || !input.webgl) return "static";
	if (input.lowPower || input.mobile && input.disable3dOnMobile) return "simple";
	return "full";
}
var TURTLE_SEEN_KEY = "tku-zen-seen";
function readTurtleSeen(storage) {
	return storage.getItem(TURTLE_SEEN_KEY) === "1";
}
function writeTurtleSeen(storage) {
	storage.setItem(TURTLE_SEEN_KEY, "1");
}
function clearTurtleSeen(storage) {
	storage.removeItem(TURTLE_SEEN_KEY);
}
var TurtleCanvas = (0, import_react.lazy)(() => import("./turtle-canvas-DlosqH-n.mjs").then((mod) => ({ default: mod.TurtleCanvas })));
function seen() {
	try {
		return readTurtleSeen(localStorage);
	} catch {
		return false;
	}
}
function markSeen() {
	try {
		writeTurtleSeen(localStorage);
	} catch {}
}
function replayZen() {
	try {
		clearTurtleSeen(localStorage);
	} catch {}
	delete document.documentElement.dataset.zenSkip;
	if (window.location.pathname === "/") {
		window.dispatchEvent(new Event("zen-replay"));
		return;
	}
	window.location.assign("/?zen=1");
}
function useZenChrome() {
	return false;
}
function lowPower() {
	const nav = navigator;
	return (navigator.hardwareConcurrency || 8) <= 4 || (nav.deviceMemory ?? 8) <= 4;
}
function hasWebGL() {
	try {
		const canvas = document.createElement("canvas");
		return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
	} catch {
		return false;
	}
}
function TurtleIntro({ props, editing = false }) {
	const labelId = (0, import_react.useId)();
	const sectionRef = (0, import_react.useRef)(null);
	const [presentation, setPresentation] = (0, import_react.useState)("static");
	const [mounted, setMounted] = (0, import_react.useState)(false);
	const [phase, setPhase] = (0, import_react.useState)("enter");
	const [line, setLine] = (0, import_react.useState)(0);
	const [paused, setPaused] = (0, import_react.useState)(false);
	const [look, setLook] = (0, import_react.useState)({
		x: 0,
		y: 0
	});
	const [tiltReady, setTiltReady] = (0, import_react.useState)(false);
	const [audioOn, setAudioOn] = (0, import_react.useState)(false);
	const [failed, setFailed] = (0, import_react.useState)(false);
	const [epoch, setEpoch] = (0, import_react.useState)(0);
	const machine = (0, import_react.useRef)(createTurtleMachine());
	const poseRef = (0, import_react.useRef)(machine.current.pose);
	const audioRef = (0, import_react.useRef)(null);
	const lineRef = (0, import_react.useRef)(0);
	const phaseRef = (0, import_react.useRef)("enter");
	const advanceRef = (0, import_react.useRef)(() => {});
	const replay = props.introMode === "on" && (editing || !props.firstVisitOnly || !seen());
	const active = props.introMode !== "off" && (props.introMode === "on" ? replay || editing : true);
	const showModel = props.showTurtle && active;
	(0, import_react.useEffect)(() => {
		const onReplay = () => {
			machine.current = createTurtleMachine();
			setPhase("enter");
			setLine(0);
			setEpoch((value) => value + 1);
		};
		window.addEventListener("zen-replay", onReplay);
		return () => window.removeEventListener("zen-replay", onReplay);
	}, []);
	(0, import_react.useLayoutEffect)(() => {
		const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const mobile = window.matchMedia("(max-width: 767px)").matches;
		const next = resolveTurtlePresentation({
			reducedMotion: reduced || props.introMode === "skip",
			webgl: hasWebGL(),
			lowPower: lowPower(),
			disable3dOnMobile: props.disable3dOnMobile,
			mobile
		});
		setPresentation(next);
		setMounted(true);
		if (props.introMode === "skip" || reduced || props.firstVisitOnly && seen() && !editing) {
			machine.current = transitionTurtle(createTurtleMachine(), "idle");
			setPhase("idle");
		}
	}, [
		editing,
		epoch,
		props.disable3dOnMobile,
		props.firstVisitOnly,
		props.introMode
	]);
	(0, import_react.useEffect)(() => {
		const node = sectionRef.current;
		if (!node) return;
		const observer = new IntersectionObserver(([entry]) => setPaused(!entry?.isIntersecting || document.hidden), { threshold: .05 });
		observer.observe(node);
		const onHide = () => setPaused(document.hidden || !node.getBoundingClientRect().height);
		document.addEventListener("visibilitychange", onHide);
		return () => {
			observer.disconnect();
			document.removeEventListener("visibilitychange", onHide);
		};
	}, []);
	function commit(nextPhase, nextLine = lineRef.current) {
		machine.current = transitionTurtle(machine.current, nextPhase, nextLine);
		phaseRef.current = nextPhase;
		lineRef.current = nextLine;
		setPhase(nextPhase);
		setLine(nextLine);
	}
	function advance() {
		const step = nextSpokenStep(phaseRef.current, lineRef.current, props.lines.length);
		if (step.kind === "meditate") {
			commit("meditate", step.line);
			window.setTimeout(() => {
				commit("wake", step.line);
				window.setTimeout(() => {
					commit("idle", step.line);
					markSeen();
				}, 1300);
			}, 2200);
			return;
		}
		commit(step.phase, step.line);
	}
	advanceRef.current = advance;
	(0, import_react.useEffect)(() => {
		if (!mounted || presentation === "static" || props.introMode === "off") return;
		let frame = 0;
		let last = performance.now();
		const loop = (now) => {
			const dt = Math.min(.05, (now - last) / 1e3);
			last = now;
			if (!paused) machine.current = tickTurtle(machine.current, dt);
			poseRef.current = machine.current.pose;
			if (machine.current.phase === "enter" && machine.current.elapsed >= 2) advanceRef.current();
			if (props.advance === "auto" && machine.current.phase === "talk") {
				const dwell = (props.dwellMs[lineRef.current] ?? 1800) / 1e3;
				if (machine.current.elapsed > dwell) advanceRef.current();
			}
			frame = window.requestAnimationFrame(loop);
		};
		frame = window.requestAnimationFrame(loop);
		return () => window.cancelAnimationFrame(frame);
	}, [
		mounted,
		paused,
		presentation,
		props.advance,
		props.dwellMs,
		props.introMode
	]);
	function interact() {
		const currentLine = lineRef.current;
		const resume = phaseRef.current === "enter" ? "talk" : "idle";
		machine.current = transitionTurtle(machine.current, "wake", currentLine);
		phaseRef.current = "wake";
		setPhase("wake");
		window.setTimeout(() => {
			machine.current = transitionTurtle(machine.current, resume, currentLine);
			phaseRef.current = resume;
			setPhase(resume);
			setLine(currentLine);
		}, 700);
	}
	async function enableTilt() {
		const orientation = DeviceOrientationEvent;
		try {
			if (orientation.requestPermission) {
				if (await orientation.requestPermission() !== "granted") return;
			}
			setTiltReady(true);
		} catch {
			setTiltReady(false);
		}
	}
	(0, import_react.useEffect)(() => {
		if (!tiltReady) return;
		const onTilt = (event) => {
			const x = Math.max(-.35, Math.min(.35, (event.gamma ?? 0) / 90));
			const y = Math.max(-.25, Math.min(.25, (event.beta ?? 0) / 180));
			setLook({
				x,
				y
			});
		};
		window.addEventListener("deviceorientation", onTilt);
		return () => window.removeEventListener("deviceorientation", onTilt);
	}, [tiltReady]);
	function toggleAudio() {
		if (!props.ambientAudio) return;
		try {
			const next = nextAmbient(audioRef.current, () => {
				const context = new AudioContext();
				const buffer = context.createBuffer(1, context.sampleRate, context.sampleRate);
				const data = buffer.getChannelData(0);
				for (let index = 0; index < data.length; index += 1) data[index] = (Math.random() * 2 - 1) * .015;
				const source = context.createBufferSource();
				source.buffer = buffer;
				source.loop = true;
				const filter = context.createBiquadFilter();
				filter.type = "lowpass";
				filter.frequency.value = 420;
				source.connect(filter).connect(context.destination);
				source.start();
				return { stop: () => {
					source.stop();
					context.close();
				} };
			});
			audioRef.current = next;
			setAudioOn(Boolean(next));
		} catch {
			audioRef.current = null;
			setAudioOn(false);
		}
	}
	(0, import_react.useEffect)(() => {
		return () => {
			audioRef.current?.stop();
			audioRef.current = null;
		};
	}, []);
	if (props.introMode === "off") return null;
	const text = props.lines[line] ?? props.lines[0];
	const staticOnly = !mounted || presentation === "static" || failed || !showModel;
	const size = props.size === "sm" ? "min-h-64" : props.size === "lg" ? "min-h-[28rem]" : "min-h-80";
	const place = props.position === "left" ? "justify-start" : props.position === "right" ? "justify-end" : props.position === "bottom" ? "items-end" : "justify-center";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		ref: sectionRef,
		id: "zen-intro",
		"aria-labelledby": labelId,
		"data-turtle-mode": staticOnly ? "static" : presentation,
		"data-turtle-phase": phase,
		className: `relative isolate overflow-hidden bg-[#f6f1e6] ${size}`,
		style: { "--zen-mask": String(props.backdropOpacity) },
		onPointerMove: (event) => {
			if (tiltReady) return;
			const bounds = event.currentTarget.getBoundingClientRect();
			setLook({
				x: Math.max(-.35, Math.min(.35, (event.clientX - bounds.left) / bounds.width - .5)),
				y: Math.max(-.25, Math.min(.25, (event.clientY - bounds.top) / bounds.height - .5))
			});
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,244,228,0.9),transparent_55%)]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `relative mx-auto flex h-full max-w-6xl flex-col gap-4 px-5 py-8 md:flex-row md:items-center ${place}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `relative w-full max-w-sm ${size}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/images/turtle.jpg",
					alt: "",
					className: "absolute inset-0 m-auto h-48 w-48 object-contain"
				}), showModel && mounted && !staticOnly ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
					fallback: null,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute inset-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TurtleCanvas, {
							phase,
							presentation,
							look,
							poseRef,
							particles: phase === "meditate" ? props.particleStrength : props.particleStrength * .15,
							paused,
							onInteract: interact,
							onUnavailable: () => setFailed(true)
						})
					})
				}) : null]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-md rounded-2xl bg-raised/90 p-5 shadow-soft",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						id: labelId,
						className: "font-display text-2xl font-semibold",
						children: text?.text
					}),
					text?.sub ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-mist",
						children: text.sub
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex flex-wrap gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "min-h-11 rounded-full bg-leaf px-4 text-sm text-leaf-fg",
								onClick: advance,
								children: "下一句"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "min-h-11 rounded-full border border-line px-4 text-sm",
								onClick: interact,
								"aria-label": "和龜龜打個招呼",
								children: "點一下龜龜"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "min-h-11 rounded-full px-4 text-sm text-mist",
								onClick: () => void enableTilt(),
								children: "允許裝置方向"
							}),
							props.ambientAudio ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "min-h-11 rounded-full px-4 text-sm text-mist",
								onClick: toggleAudio,
								"aria-pressed": audioOn,
								children: audioOn ? "關閉環境音" : "播放環境音"
							}) : null
						]
					})
				]
			})]
		})]
	});
}
var icons = {
	home: House,
	calendar: CalendarDays,
	compass: Compass,
	heart: Heart
};
function BottomNav() {
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const inIntro = useZenChrome();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
		className: cn("fixed inset-x-0 bottom-0 z-40 border-t border-line bg-canvas/95 backdrop-blur-md transition-transform duration-300 md:hidden", inIntro && "translate-y-full"),
		style: { paddingBottom: "env(safe-area-inset-bottom)" },
		"aria-label": "底部",
		"aria-hidden": inIntro,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "grid grid-cols-4",
			children: BOTTOM_NAV.map((item) => {
				const Icon = icons[item.icon];
				const active = item.match === "exact" ? pathname === item.to : pathname === item.to || pathname.startsWith(`${item.to}/`);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: item.to,
					className: cn("flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-medium no-underline", active ? "text-leaf" : "text-mist"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
						className: "size-5",
						strokeWidth: active ? 2.2 : 1.8
					}), item.label]
				}) }, item.to);
			})
		})
	});
}
function Logo({ className, compact = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/",
		className: cn("flex items-center gap-2.5 text-ink no-underline", className),
		"aria-label": "淡江大學禪學社 首頁",
		children: compact ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: "/images/club-mark.png",
			alt: "",
			className: "size-10 shrink-0"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "font-display text-[15px] font-semibold tracking-tight",
			children: "淡江禪學社"
		})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: "/images/club-logo.png",
			alt: "淡大禪學社 TKU Zen Club",
			className: "h-28 w-auto"
		})
	});
}
/** A new tab is only the explicit blank target. An https link with target self stays in this tab. */
function anchorMode(href, target) {
	if (!href) return "route";
	if (target === "blank") return "blank";
	if (href.startsWith("http://") || href.startsWith("https://")) return "same";
	return "route";
}
function ChromeBlock({ block }) {
	if (block.type === "buttons") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "flex flex-wrap items-center gap-1",
		children: block.props.buttons.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: anchorMode(item.href, item.target) === "route" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: item.href,
			className: "inline-flex min-h-11 items-center rounded-full px-3 text-sm text-mist no-underline hover:text-ink",
			children: item.label
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
			href: item.href,
			target: anchorMode(item.href, item.target) === "blank" ? "_blank" : void 0,
			rel: anchorMode(item.href, item.target) === "blank" ? "noreferrer" : void 0,
			className: "inline-flex min-h-11 items-center rounded-full px-3 text-sm text-mist no-underline hover:text-ink",
			children: item.label
		}) }, `${item.label}-${item.href}`))
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		block.props.title ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm font-medium",
			children: block.props.title
		}) : null,
		block.props.subtitle ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-sm text-mist",
			children: block.props.subtitle
		}) : null,
		block.props.body ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 max-w-md whitespace-pre-wrap text-sm leading-relaxed text-mist",
			children: block.props.body
		}) : null
	] });
}
function ChromeBlocks({ document }) {
	const blocks = chromeBlocks(document);
	if (!blocks.length) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: blocks.map((block) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-chrome-section": block.props.sectionName,
		"data-block-type": block.type,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChromeBlock, { block })
	}, block.id)) });
}
function SiteFooter({ note = DEFAULT_LAYOUT.pages.footer.note, showReplay = true, footer }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "border-t border-line bg-paper",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {}),
				footer ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 max-w-md text-sm leading-relaxed text-mist",
					children: note
				}),
				showReplay ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: replayZen,
					className: "mt-4 min-h-11 text-sm text-leaf",
					children: "再次看看龜龜"
				}) : null
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-6 sm:grid-cols-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChromeBlocks, { document: footer })
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "border-t border-line",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mx-auto max-w-6xl px-4 py-4 text-xs text-mist md:px-6",
				children: [
					"© ",
					(/* @__PURE__ */ new Date()).getFullYear(),
					" ",
					SITE.name,
					" · ",
					SITE.nameEn
				]
			})
		})]
	});
}
function SiteHeader({ showReplay = false, header }) {
	const inIntro = useZenChrome();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: cn("sticky top-0 z-40 border-b backdrop-blur-md transition-colors duration-300", inIntro ? "zen-header border-transparent bg-transparent" : "border-line/70 bg-canvas/92 backdrop-blur-md"),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2 md:px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {
				compact: true,
				className: inIntro ? "text-raised" : void 0
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-end gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "flex flex-wrap items-center gap-1",
					"aria-label": "主要",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChromeBlocks, { document: header })
				}), showReplay && !inIntro ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: replayZen,
					className: "min-h-11 rounded-full px-3 text-sm text-mist hover:text-ink",
					children: "再次看看龜龜"
				}) : null]
			})]
		})
	});
}
function SiteShell({ children, chrome }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-dvh bg-canvas text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "#main",
				className: "sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-raised focus:px-4 focus:py-2",
				children: "跳到主要內容"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {
				showReplay: chrome?.showReplay !== false,
				header: chrome?.header
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				id: "main",
				className: "pb-24 md:pb-0",
				children
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {
				note: chrome?.footerNote,
				showReplay: chrome?.showReplay !== false,
				footer: chrome?.footer
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BottomNav, {})
		]
	});
}
function NotFoundPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto flex min-h-[70vh] max-w-lg flex-col items-center justify-center px-6 py-16 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/images/turtle.jpg",
				alt: "",
				className: "mb-6 size-32 rounded-full object-cover shadow-soft"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-3xl font-semibold tracking-tight",
				children: "好像走到花園外面了"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-mist",
				children: "這頁不存在。回首頁，或直接去看看最近的活動。"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex flex-wrap justify-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						children: "回首頁"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "outline",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/events",
						children: "最近活動"
					})
				})]
			})
		]
	});
}
var styles_default = "/assets/styles-CDsLJI6Q.css";
var FONT = "https://fonts.googleapis.com/css2?family=Figtree:wght@500;600;700&family=Noto+Sans+TC:wght@400;500;600;700&display=swap";
var Route$22 = createRootRoute({
	loader: () => getPublicLayout(),
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: SITE.name },
			{
				name: "description",
				content: SITE.description
			},
			{
				name: "theme-color",
				content: "#F3EEE4"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/png",
				href: "/images/club-mark.png"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "stylesheet",
				href: FONT
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			},
			{
				rel: "canonical",
				href: "/"
			}
		]
	}),
	notFoundComponent: () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotFoundPage, {}) }),
	component: RootDocument
});
function RootDocument() {
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const chrome = Route$22.useLoaderData();
	const bare = pathname.startsWith("/admin") || pathname.startsWith("/login");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "zh-Hant-TW",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("head", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", { dangerouslySetInnerHTML: { __html: "try{var q=location.search.indexOf('zen=1')>=0;if(!q&&sessionStorage.getItem('tku-zen-seen')==='1')document.documentElement.dataset.zenSkip='1'}catch(e){}" } }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: bare ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteShell, {
				chrome,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	});
}
var $$splitComponentImporter$18 = () => import("./routes-C_0kZC1m.mjs");
var Route$21 = createFileRoute("/")({
	loader: async () => {
		const [catalog, page, meta] = await Promise.all([
			loadPublicCatalog(),
			getPublishedPage({ data: { pageKey: "home" } }),
			getSiteMeta()
		]);
		return {
			catalog,
			page: page.page,
			announcement: meta.announcement
		};
	},
	pendingComponent: HomeSkeleton,
	component: lazyRouteComponent($$splitComponentImporter$18, "component"),
	head: () => ({ meta: [{ title: `${SITE.name}｜${SITE.nameEn}` }, {
		name: "description",
		content: SITE.description
	}] })
});
function HomeSkeleton() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-8 p-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-80 w-full rounded-xl" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-[70vh] w-full rounded-xl" })]
	});
}
var $$splitComponentImporter$17 = () => import("./about-cgAKbUjt.mjs");
var Route$20 = createFileRoute("/about")({
	loader: async () => {
		const [page, catalog] = await Promise.all([getPublishedPage({ data: { pageKey: "about" } }), loadPublicCatalog()]);
		return {
			page: page.page,
			catalog
		};
	},
	component: lazyRouteComponent($$splitComponentImporter$17, "component"),
	head: () => ({ meta: [{ title: `認識我們｜${SITE.name}` }, {
		name: "description",
		content: "淡江大學禪學社。不是寺廟，第一次來也沒關係。"
	}] })
});
var $$splitComponentImporter$16 = () => import("./admin-DNRw0VxI.mjs");
var Route$19 = createFileRoute("/admin")({ component: lazyRouteComponent($$splitComponentImporter$16, "component") });
var $$splitComponentImporter$15 = () => import("./events-BIkp57ao.mjs");
var Route$18 = createFileRoute("/events")({ component: lazyRouteComponent($$splitComponentImporter$15, "component") });
var $$splitComponentImporter$14 = () => import("./first-time-spGMORVe.mjs");
var Route$17 = createFileRoute("/first-time")({
	loader: async () => {
		const [catalog, page, meta] = await Promise.all([
			loadPublicCatalog(),
			getPublishedPage({ data: { pageKey: "firstTime" } }),
			getSiteMeta()
		]);
		return {
			catalog,
			page: page.page,
			announcement: meta.announcement
		};
	},
	component: lazyRouteComponent($$splitComponentImporter$14, "component"),
	head: () => ({ meta: [{ title: `第一次來｜${SITE.name}` }, {
		name: "description",
		content: "一個人來可以。不會打坐也可以。只來一次也可以。"
	}] })
});
var $$splitComponentImporter$13 = () => import("./gallery-pApWX2W4.mjs");
var Route$16 = createFileRoute("/gallery")({
	loader: async () => {
		const [catalog, page] = await Promise.all([loadPublicCatalog(), getPublishedPage({ data: { pageKey: "gallery" } })]);
		return {
			catalog,
			page: page.page
		};
	},
	component: lazyRouteComponent($$splitComponentImporter$13, "component"),
	head: () => ({ meta: [{ title: `活動回顧｜${SITE.name}` }, {
		name: "description",
		content: "社團自己的照片，和已經公開過的文宣。不是生成圖。"
	}] })
});
var $$splitComponentImporter$12 = () => import("./join-CumKBOLd.mjs");
var Route$15 = createFileRoute("/join")({
	loader: async () => {
		const [catalog, page] = await Promise.all([loadPublicCatalog(), getPublishedPage({ data: { pageKey: "join" } })]);
		return {
			catalog,
			page: page.page
		};
	},
	component: lazyRouteComponent($$splitComponentImporter$12, "component"),
	head: () => ({ meta: [{ title: `加入我們｜${SITE.name}` }, {
		name: "description",
		content: "想加入，先來一場就好。追 IG @tku_zc，或私訊「想參加」。"
	}] })
});
var $$splitComponentImporter$11 = () => import("./login-C987zzLe.mjs");
var Route$14 = createFileRoute("/login")({
	component: lazyRouteComponent($$splitComponentImporter$11, "component"),
	head: () => ({ meta: [{ title: `後台登入｜${SITE.name}` }] })
});
var Route$13 = createFileRoute("/sitemap.xml")({ server: { handlers: { GET: async () => {
	const origin = "https://tku-zen.grok.app";
	const [events, stories] = await Promise.all([getPublishedEvents(), getPublishedStories()]);
	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[
		"/",
		"/events",
		"/first-time",
		"/about",
		"/stories",
		"/gallery",
		"/join",
		...events.map((e) => `/events/${e.slug}`),
		...stories.map((s) => `/stories/${s.slug}`)
	].map((u) => `  <url><loc>${origin}${u}</loc></url>`).join("\n")}
</urlset>`;
	return new Response(xml, { headers: { "content-type": "application/xml; charset=utf-8" } });
} } } });
var $$splitComponentImporter$10 = () => import("./stories-C-sXcP7G.mjs");
var Route$12 = createFileRoute("/stories")({ component: lazyRouteComponent($$splitComponentImporter$10, "component") });
var $$splitComponentImporter$9 = () => import("./admin-DkoqVhdq.mjs");
var Route$11 = createFileRoute("/admin/")({ component: lazyRouteComponent($$splitComponentImporter$9, "component") });
var $$splitComponentImporter$8 = () => import("./assets-cnbID5iZ.mjs");
var Route$10 = createFileRoute("/admin/assets")({ component: lazyRouteComponent($$splitComponentImporter$8, "component") });
var $$splitComponentImporter$7 = () => import("./content-Ba3DifQq.mjs");
var Route$9 = createFileRoute("/admin/content")({ component: lazyRouteComponent($$splitComponentImporter$7, "component") });
var $$splitComponentImporter$6 = () => import("./events-Cr5Rew_Z.mjs");
var Route$8 = createFileRoute("/admin/events")({ component: lazyRouteComponent($$splitComponentImporter$6, "component") });
var $$splitComponentImporter$5 = () => import("./layout-BRq-MQiZ.mjs").then((n) => n.t);
var Route$7 = createFileRoute("/admin/layout")({ component: lazyRouteComponent($$splitComponentImporter$5, "component") });
var $$splitComponentImporter$4 = () => import("./settings-BedfqMx8.mjs");
var Route$6 = createFileRoute("/admin/settings")({ component: lazyRouteComponent($$splitComponentImporter$4, "component") });
var badgeVariants = cva("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium", {
	variants: { tone: {
		open: "bg-chip-open text-leaf",
		filling: "bg-chip-fill text-ink",
		upcoming: "bg-paper text-mist border border-line",
		full: "bg-chip-end text-mist",
		ended: "bg-chip-end text-mist",
		leaf: "bg-leaf/10 text-leaf",
		coral: "bg-coral/10 text-coral",
		sky: "bg-sky/10 text-sky"
	} },
	defaultVariants: { tone: "upcoming" }
});
function Badge({ className, tone, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn(badgeVariants({ tone }), className),
		...props
	});
}
var toneMap = {
	open: "open",
	filling: "filling",
	upcoming: "upcoming",
	full: "full",
	ended: "ended"
};
function EventCard({ event, featured = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/events/$slug",
		params: { slug: event.slug },
		className: cn("group flex flex-col overflow-hidden rounded-xl bg-raised shadow-lift border border-line/80 no-underline text-ink", featured ? "min-w-[280px]" : ""),
		children: [event.coverImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative aspect-[4/3] overflow-hidden bg-paper",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: event.coverImage,
				alt: "",
				className: "size-full object-contain",
				loading: "lazy"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute left-3 top-3 flex gap-1.5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
					tone: toneMap[event.computedStatus],
					children: STATUS_LABELS[event.computedStatus]
				})
			})]
		}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-1 flex-col gap-2 p-4",
			children: [
				event.coverImage ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
					tone: toneMap[event.computedStatus],
					children: STATUS_LABELS[event.computedStatus]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium tracking-wide text-leaf",
					children: CATEGORY_LABELS[event.categoryId] ?? event.categoryName
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-lg font-semibold leading-snug tracking-tight",
					children: event.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-mist",
					children: formatEventRange(event.startsAt, event.endsAt)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "flex items-center gap-1.5 text-sm text-mist",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
						className: "size-3.5 shrink-0",
						"aria-hidden": true
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "truncate",
						children: event.locationName
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-auto pt-1 text-sm leading-relaxed text-ink/80 line-clamp-2",
					children: event.summary
				})
			]
		})]
	});
}
function EventStatusBadge({ status }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
		tone: toneMap[status],
		children: STATUS_LABELS[status]
	});
}
function track(eventName, extra) {
	if (typeof window === "undefined") return;
	const params = new URLSearchParams(window.location.search);
	trackAnalytics({ data: {
		eventName,
		path: extra?.path ?? window.location.pathname,
		referrer: document.referrer || void 0,
		utmSource: params.get("utm_source") ?? void 0,
		utmMedium: params.get("utm_medium") ?? void 0,
		utmCampaign: params.get("utm_campaign") ?? void 0,
		landingPage: window.location.pathname,
		eventId: extra?.eventId
	} });
}
function RegisterCta({ event }) {
	const remaining = formatRemaining(event.capacity, event.registeredCount);
	const ended = event.computedStatus === "ended";
	const full = event.computedStatus === "full";
	const closed = event.registrationMode === "closed";
	if (ended || full) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl border border-line bg-paper p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-medium",
				children: ended ? "這一場已經結束" : "名額已滿"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-mist",
				children: ended ? "下一場看活動頁，或追 IG @tku_zc。" : "可以看看其他場次，或追 IG @tku_zc。"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				className: "mt-4",
				variant: "outline",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "/events",
					children: "其他活動"
				})
			})
		]
	});
	if (closed) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl border border-line bg-paper p-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-medium",
			children: "不需報名"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-sm text-mist",
			children: event.registrationNote ?? "到現場就好。"
		})]
	});
	const href = event.registrationMode === "instagram_dm" ? withUtm(event.registrationUrl || SITE.instagramDmUrl, {
		medium: "event",
		campaign: event.slug
	}) : event.registrationUrl ? withUtm(event.registrationUrl, {
		medium: "event",
		campaign: event.slug
	}) : withUtm(SITE.instagramUrl, {
		medium: "event",
		campaign: event.slug
	});
	const label = event.registrationMode === "instagram_dm" ? "IG 私訊我要參加" : "我要參加";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl border border-line bg-raised p-5 shadow-lift",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-xl font-semibold tracking-tight",
				children: "想去的話"
			}),
			remaining != null ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 text-sm text-mist",
				children: [
					"還有大約 ",
					remaining,
					" 個位子（社員回報，非即時）"
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-mist",
				children: "報名狀態由社團更新，不會假裝即時人數。"
			}),
			event.registrationNote ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-mist",
				children: event.registrationNote
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				className: "mt-4 w-full",
				size: "lg",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href,
					target: "_blank",
					rel: "noreferrer",
					onClick: () => track("event_register_cta", { eventId: event.id }),
					children: [event.registrationMode === "instagram_dm" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Instagram, { className: "size-4" }) : null, label]
				})
			})
		]
	});
}
function FaqList({ items }) {
	if (!items.length) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-mist",
		children: "常見問題整理中。"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Root2, {
		type: "single",
		collapsible: true,
		className: "divide-y divide-line rounded-xl border border-line bg-raised",
		children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Item, {
			value: item.id,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Trigger2, {
				className: "flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-medium hover:bg-paper",
				onClick: () => track("faq_open", { eventId: item.id }),
				children: [item.question, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "size-4 shrink-0 text-mist transition-transform duration-200 ease-[var(--ease-out)] [[data-state=open]_&]:rotate-180" })]
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content2, {
				className: "overflow-hidden data-[state=closed]:animate-out data-[state=open]:animate-in",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "px-5 pb-5 text-sm leading-relaxed text-mist",
					children: item.answer
				})
			})]
		}, item.id))
	});
}
function MoodPicker({ events, title = "最近的你，是哪一種狀態？", subtitle = "第一次認識禪學社" }) {
	const [mood, setMood] = (0, import_react.useState)(null);
	const selected = MOODS.find((m) => m.id === mood);
	const recs = (0, import_react.useMemo)(() => {
		if (!selected) return [];
		const now = Date.now();
		return events.filter((e) => selected.categories.includes(e.categoryId) && Date.parse(e.endsAt) >= now && e.computedStatus !== "ended").slice(0, 3);
	}, [events, selected]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "bg-paper py-16 md:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-5 md:px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium tracking-wide text-leaf",
					children: subtitle
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-2 max-w-lg font-display text-3xl font-semibold tracking-tight md:text-4xl",
					children: title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 max-w-lg text-mist",
					children: "不是測驗，也不是診斷。選一個最接近的，我們帶你去看看適合的活動。"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8 flex flex-wrap gap-2",
					children: MOODS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							setMood(item.id);
							track("mood_select", { eventId: item.id });
						},
						className: cn("min-h-11 rounded-full border px-4 text-sm transition-colors", mood === item.id ? "border-leaf bg-leaf text-leaf-fg" : "border-line bg-raised text-ink hover:bg-canvas"),
						children: item.label
					}, item.id))
				}),
				selected ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-ink",
						children: selected.lead
					}), recs.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
						children: recs.map((event) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EventCard, { event }, event.id))
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 rounded-xl border border-line bg-raised p-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-mist",
							children: [
								"最近的場次還在排，先追",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: SITE.instagramUrl,
									className: "text-leaf",
									target: "_blank",
									rel: "noreferrer",
									children: ["IG ", SITE.instagramHandle]
								}),
								"。"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							className: "mt-4",
							variant: "outline",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/first-time",
								children: "第一次來專區"
							})
						})]
					})]
				}) : null
			]
		})
	});
}
function InLink$1({ href, className, children, target }) {
	const mode = anchorMode(href, target);
	if (mode === "route") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: href,
		className,
		children
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href,
		className,
		target: mode === "blank" ? "_blank" : void 0,
		rel: mode === "blank" ? "noreferrer" : void 0,
		children
	});
}
function HomeLead({ hero }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "relative isolate overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: hero.image,
				alt: "",
				className: "absolute inset-0 size-full object-cover"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-b from-ink/35 to-canvas" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mx-auto max-w-3xl px-5 py-20 md:py-28",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-4xl font-semibold tracking-tight text-raised",
						children: hero.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 max-w-lg text-raised/90",
						children: hero.subtitle
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 flex flex-wrap gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InLink$1, {
								href: hero.ctaPrimaryHref,
								target: hero.ctaPrimaryTarget,
								children: hero.ctaPrimary
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "outline",
							className: "bg-raised/90",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InLink$1, {
								href: hero.ctaSecondaryHref,
								target: hero.ctaSecondaryTarget,
								children: hero.ctaSecondary
							})
						})]
					})
				]
			})
		]
	});
}
function UpcomingStrip({ events, title, subtitle }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto max-w-6xl px-5 py-16 md:px-6 md:py-20",
		children: [
			subtitle ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-medium tracking-wide text-leaf",
				children: subtitle
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-2 font-display text-3xl font-semibold tracking-tight md:text-4xl",
				children: title
			}),
			events.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
				children: events.map((event) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EventCard, { event }, event.id))
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-6 rounded-xl border border-line bg-paper p-6 text-mist",
				children: [
					"最近的場次還在排，先追",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: SITE.instagramUrl,
						className: "text-leaf underline-offset-2 hover:underline",
						target: "_blank",
						rel: "noreferrer",
						children: ["IG ", SITE.instagramHandle]
					}),
					"。"
				]
			})
		]
	});
}
function PhotoRibbon({ title, subtitle, photos = REAL_PHOTOS, posters = REAL_POSTERS }) {
	const heading = title.trim() || "社團自己的照片";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto max-w-6xl px-5 py-16 md:px-6",
		children: [
			subtitle ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-medium tracking-wide text-leaf",
				children: subtitle
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-2 font-display text-3xl font-semibold tracking-tight",
				children: heading
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 max-w-xl text-sm text-mist",
				children: "現場照來自社團雲端。文宣是 IG 上公開過的圖。不是生成圖，也不是這一週的課表。"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 grid gap-3 sm:grid-cols-3",
				children: photos.map((image) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
					className: "overflow-hidden rounded-xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: image.src,
						alt: image.alt,
						className: "aspect-[4/3] w-full object-cover"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
						className: "mt-2 text-xs text-mist",
						children: image.caption
					})]
				}, image.src))
			}),
			posters.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 flex gap-3 overflow-x-auto pb-2",
				children: posters.map((image) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
					className: "w-40 shrink-0 md:w-48",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: image.src,
						alt: image.alt,
						className: "w-full rounded-xl border border-line bg-paper"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
						className: "mt-2 text-xs text-mist",
						children: image.caption
					})]
				}, image.src))
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/gallery",
					className: "text-leaf",
					children: "全部在活動回顧"
				})
			})
		]
	});
}
function InstagramStrip({ posts, ok, title, subtitle }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto max-w-6xl px-5 py-16 md:px-6",
		children: [
			subtitle ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-medium tracking-wide text-leaf",
				children: subtitle
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-2 font-display text-3xl font-semibold tracking-tight",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: withUtm(SITE.instagramUrl, {
						medium: "home",
						campaign: "instagram"
					}),
					className: "no-underline",
					target: "_blank",
					rel: "noreferrer",
					children: title || SITE.instagramHandle
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 max-w-xl text-sm text-mist",
				children: "點進貼文看完整圖。這裡的縮圖是 IG 給的預覽，有時會裁到字。"
			}),
			ok && posts.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 grid grid-cols-2 gap-3 md:grid-cols-4",
				children: posts.map((post) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: post.postUrl,
					target: "_blank",
					rel: "noreferrer",
					className: "overflow-hidden rounded-xl border border-line bg-paper no-underline",
					children: [post.thumbnailUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: post.thumbnailUrl,
						alt: "",
						className: "aspect-square w-full object-cover"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid aspect-square place-items-center text-sm text-mist",
						children: "貼文"
					}), post.caption ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "line-clamp-2 p-3 text-sm text-ink",
						children: post.caption
					}) : null]
				}, post.id))
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 text-mist",
				children: "最近的貼文正在路上。"
			})
		]
	});
}
function StoriesStrip({ stories, title, subtitle }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "bg-paper py-16 md:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-5 md:px-6",
			children: [
				subtitle ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium tracking-wide text-leaf",
					children: subtitle
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-2 font-display text-3xl font-semibold tracking-tight",
					children: title
				}),
				stories.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8 grid gap-4 md:grid-cols-3",
					children: stories.map((story) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/stories/$slug",
						params: { slug: story.slug },
						className: "rounded-xl border border-line bg-raised p-5 no-underline",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-display text-xl font-semibold leading-snug",
							children: [
								"「",
								story.quote,
								"」"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm text-mist",
							children: story.displayName
						})]
					}, story.id))
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 text-mist",
					children: "真實社員故事籌備中。"
				})
			]
		})
	});
}
function JoinBand({ title, subtitle, buttons = [] }) {
	const actions = buttons.length ? buttons : [{
		label: "私訊「想參加」",
		href: withUtm(SITE.instagramDmUrl, {
			medium: "home",
			campaign: "dm"
		}),
		style: "coral",
		target: "blank"
	}, {
		label: "加入方式",
		href: "/join",
		style: "outline",
		target: "self"
	}];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "mx-auto max-w-6xl px-5 py-16 md:px-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-2xl bg-night px-6 py-12 text-center text-raised md:px-12",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-3xl font-semibold tracking-tight",
					children: title
				}),
				subtitle ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mx-auto mt-3 max-w-lg text-raised/80",
					children: subtitle
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8 flex flex-wrap justify-center gap-3",
					children: actions.map((button) => {
						const mode = anchorMode(button.href, button.target);
						const variant = button.style === "primary" || !button.style ? "default" : button.style;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant,
							className: variant === "outline" ? "bg-transparent text-raised" : void 0,
							children: mode === "route" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: button.href,
								children: button.label
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: button.href,
								target: mode === "blank" ? "_blank" : void 0,
								rel: mode === "blank" ? "noreferrer" : void 0,
								children: button.label
							})
						}, `${button.label}-${button.href}`);
					})
				})
			]
		})
	});
}
function cssImage(src) {
	if (!src || /["'()]/.test(src)) return void 0;
	return `url("${src}")`;
}
function frameClass(block, tone) {
	const props = block.props;
	return cn("relative", tone === "page" && props.paddingY === "sm" && "py-6", tone === "page" && props.paddingY === "md" && "py-12", tone === "page" && props.paddingY === "lg" && "py-20", props.align === "center" && "text-center", props.align === "end" && "text-right", !props.showMobile && "max-md:hidden", !props.showTablet && "md:max-lg:hidden", !props.showDesktop && "lg:hidden", props.animate && "zen-rise", props.hidden && "opacity-60");
}
function Shell({ block, editing, tone, children }) {
	if (block.props.hidden && !editing) return null;
	const image = cssImage(block.props.backgroundImage);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: block.props.anchor || void 0,
		"data-section": block.props.sectionName,
		"data-block-type": block.type,
		className: frameClass(block, tone),
		style: {
			backgroundColor: block.props.backgroundColor || void 0,
			color: block.props.textColor || void 0,
			backgroundImage: image,
			backgroundSize: "cover"
		},
		children: [image ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute inset-0",
			style: { background: `rgb(42 39 35 / ${block.props.backgroundMask})` }
		}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "relative",
			children
		})]
	});
}
function InLink({ href, className, children, blank }) {
	if (!href) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className,
		children
	});
	const mode = anchorMode(href, blank ? "blank" : "self");
	if (mode === "route") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: href,
		className,
		children
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href,
		className,
		target: mode === "blank" ? "_blank" : void 0,
		rel: mode === "blank" ? "noreferrer" : void 0,
		children
	});
}
function Buttons({ block, catalog }) {
	if (block.props.source === "currentEvent" && catalog.currentEvent) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mx-auto max-w-xl px-5",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RegisterCta, { event: catalog.currentEvent })
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("mx-auto flex max-w-6xl flex-wrap gap-3 px-5", block.props.align === "center" && "justify-center"),
		children: block.props.buttons.map((button) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			asChild: true,
			variant: button.style === "primary" ? "default" : button.style,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InLink, {
				href: button.href,
				blank: button.target === "blank",
				children: button.label
			})
		}, `${button.label}-${button.href}`))
	});
}
function EventDirectory({ events }) {
	const [cat, setCat] = (0, import_react.useState)("all");
	const [status, setStatus] = (0, import_react.useState)("all");
	const filtered = (0, import_react.useMemo)(() => events.filter((event) => (cat === "all" || event.categoryId === cat) && (status === "all" || event.computedStatus === status)), [
		cat,
		events,
		status
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex gap-2 overflow-x-auto pb-2",
				children: [
					"all",
					"tea",
					"lecture",
					"class",
					"zen",
					"outdoor",
					"gathering"
				].map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: cn("min-h-11 rounded-full px-3 text-sm", cat === id ? "bg-leaf text-leaf-fg" : "bg-paper"),
					onClick: () => setCat(id),
					children: id === "all" ? "全部" : CATEGORY_LABELS[id]
				}, id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-2 flex gap-2 overflow-x-auto pb-2",
				children: [
					"all",
					"open",
					"filling",
					"upcoming",
					"ended"
				].map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: cn("min-h-11 rounded-full px-3 text-sm", status === id ? "bg-ink text-raised" : "bg-paper"),
					onClick: () => setStatus(id),
					children: id === "all" ? "所有狀態" : id
				}, id))
			}),
			filtered.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
				children: filtered.map((event) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EventCard, { event }, event.id))
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-6 rounded-xl border border-line bg-paper p-6 text-mist",
				children: [
					"最近的場次還在排，先追 IG ",
					SITE.instagramHandle,
					"。"
				]
			})
		]
	});
}
function asMedia(items) {
	return items.flatMap((item) => {
		const media = mediaRecord(item);
		return media ? [media] : [];
	});
}
function ratioClass(ratio) {
	if (ratio === "square") return "aspect-square";
	if (ratio === "4/3") return "aspect-[4/3]";
	if (ratio === "3/4") return "aspect-[3/4]";
	if (ratio === "16/9") return "aspect-video";
	return "";
}
function BlockView({ block, catalog, editing = false, tone = "page" }) {
	const events = block.items;
	const width = block.props.maxWidth === "narrow" ? "max-w-3xl" : block.props.maxWidth === "wide" ? "max-w-7xl" : "max-w-6xl";
	let body = null;
	if (block.type === "turtle") body = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TurtleIntro, {
		props: block.props,
		editing
	});
	else if (block.type === "hero") body = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HomeLead, { hero: {
		title: block.props.title,
		subtitle: block.props.subtitle || block.props.body,
		ctaPrimary: block.props.buttons[0]?.label || "看看最近活動",
		ctaPrimaryHref: block.props.buttons[0]?.href || "/events",
		ctaPrimaryTarget: block.props.buttons[0]?.target,
		ctaSecondary: block.props.buttons[1]?.label || "第一次來？",
		ctaSecondaryHref: block.props.buttons[1]?.href || "/first-time",
		ctaSecondaryTarget: block.props.buttons[1]?.target,
		image: block.props.imageSrc || "/images/hero-garden.jpg"
	} });
	else if (block.type === "announcement") {
		const live = catalog.announcement?.visible ? catalog.announcement : null;
		const text = live?.title || block.props.title;
		if (!text && !editing) return null;
		body = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "bg-leaf text-leaf-fg",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mx-auto max-w-6xl px-5 py-2.5 text-sm",
				children: [live?.href ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: live.href,
					children: text
				}) : text, !live && block.props.subtitle ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "ml-2 opacity-80",
					children: block.props.subtitle
				}) : null]
			})
		});
	} else if (block.type === "eventList" && block.props.showFilters) body = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EventDirectory, { events: events.length ? events : catalog.events });
	else if (block.type === "eventList") body = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UpcomingStrip, {
		events,
		title: block.props.title,
		subtitle: block.props.subtitle
	});
	else if (block.type === "featuredEvents") body = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `mx-auto ${width} px-5`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "font-display text-3xl font-semibold",
			children: block.props.title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-6 flex gap-4 overflow-x-auto",
			children: (events.length ? events : catalog.events.filter((event) => event.featured)).map((event) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "w-72 shrink-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EventCard, {
					event,
					featured: true
				})
			}, event.id))
		})]
	});
	else if (block.type === "eventTimeline") body = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `mx-auto ${width} px-5`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-leaf",
				children: block.props.subtitle
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-3xl font-semibold",
				children: block.props.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mt-6 space-y-4 border-l border-line pl-5",
				children: (events.length ? events : catalog.events.filter((event) => event.computedStatus === "ended")).map((event) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/events/$slug",
					params: { slug: event.slug },
					className: "no-underline",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-mist",
							children: formatEventRange(event.startsAt, event.endsAt)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-xl font-semibold",
							children: event.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-mist",
							children: event.locationName
						})
					]
				}) }, event.id))
			})
		]
	});
	else if (block.type === "mood") body = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MoodPicker, {
		events: events.length ? events : catalog.events,
		title: block.props.title,
		subtitle: block.props.subtitle
	});
	else if (block.type === "stories") body = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StoriesStrip, {
		stories: block.items.length ? block.items : catalog.stories,
		title: block.props.title,
		subtitle: block.props.subtitle
	});
	else if (block.type === "faq") {
		const items = (block.props.source === "currentEvent" ? catalog.currentEvent?.faq ?? [] : block.items).map((item, index) => "question" in item ? item : {
			id: `faq-${index}`,
			question: item.q,
			answer: item.a,
			icon: null,
			sortOrder: index
		});
		body = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: `mx-auto ${width} px-5`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-3xl font-semibold",
				children: block.props.title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FaqList, { items })
			})]
		});
	} else if (block.type === "instagram") body = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InstagramStrip, {
		posts: block.items.length ? block.items : catalog.instagram,
		ok: true,
		title: block.props.title,
		subtitle: block.props.subtitle
	});
	else if (block.type === "photoWall") {
		const wall = photoWallMedia(asMedia(block.items), block.props.source);
		body = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhotoRibbon, {
			title: block.props.title,
			subtitle: block.props.subtitle,
			photos: wall.photos,
			posters: wall.posters
		});
	} else if (block.type === "posterWall") {
		const selected = asMedia(block.items);
		const posters = block.props.source === "manual" ? selected : selected.length ? selected : REAL_POSTERS;
		body = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `mx-auto ${width} px-5`,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-3xl font-semibold",
					children: block.props.title
				}),
				block.props.body ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-mist",
					children: block.props.body
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 columns-2 gap-3 md:columns-3",
					children: posters.map((image) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
						className: "mb-3 break-inside-avoid",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: image.src,
							alt: image.alt,
							className: cn("w-full rounded-lg border border-line object-cover", ratioClass(block.props.imageRatio), block.props.imageCrop === "contain" && "object-contain")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
							className: "mt-2 text-xs text-mist",
							children: image.caption
						})]
					}, image.src))
				})
			]
		});
	} else if (block.type === "joinCta") body = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(JoinBand, {
		title: block.props.title,
		subtitle: block.props.subtitle,
		buttons: block.props.buttons
	});
	else if (block.type === "heading" && block.props.source === "currentEvent" && catalog.currentEvent) {
		const event = catalog.currentEvent;
		body = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `mx-auto grid ${width} gap-6 px-5 md:grid-cols-[1.2fr_0.8fr]`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EventStatusBadge, { status: event.computedStatus }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-3 font-display text-4xl font-semibold",
					children: event.title
				}),
				event.subtitle ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-mist",
					children: event.subtitle
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm",
					children: formatEventRange(event.startsAt, event.endsAt)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-mist",
					children: event.locationName
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 whitespace-pre-wrap",
					children: event.summary
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 whitespace-pre-wrap text-[17px] leading-relaxed",
					children: event.body
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RegisterCta, { event })]
		});
	} else if (block.type === "heading" || block.type === "firstTimeFlow" || block.type === "contact") {
		const columns = block.props.columns === 3 || block.props.columnCount === 3 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2";
		body = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `mx-auto ${width} px-5`,
			children: [
				block.props.subtitle ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium tracking-wide text-leaf",
					children: block.props.subtitle
				}) : null,
				block.props.title ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-2 font-display text-3xl font-semibold md:text-4xl",
					children: block.props.title
				}) : null,
				block.props.body ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 max-w-xl whitespace-pre-wrap text-mist",
					children: block.props.body
				}) : null,
				block.props.items.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: cn("mt-8 grid gap-4", columns),
					children: block.props.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-line bg-raised p-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-xl font-semibold",
							children: item.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-mist",
							children: item.body
						})]
					}, item.title))
				}) : null
			]
		});
	} else if (block.type === "image" || block.type === "imageText") {
		const src = block.props.source === "currentEvent" ? catalog.currentEvent?.coverImage || "" : block.props.imageSrc;
		body = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: cn(`mx-auto ${width} items-center gap-6 px-5`, block.type === "imageText" && "md:grid md:grid-cols-2"),
			children: [src ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src,
				alt: block.props.imageAlt,
				className: cn("w-full rounded-xl", ratioClass(block.props.imageRatio), block.props.imageCrop === "contain" ? "object-contain" : "object-cover")
			}) : null, block.type === "imageText" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-3xl font-semibold",
				children: block.props.title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 whitespace-pre-wrap text-mist",
				children: block.props.body
			})] }) : null]
		});
	} else if (block.type === "buttons") body = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Buttons, {
		block,
		catalog
	});
	else if (block.type === "divider") body = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("hr", { className: "mx-auto max-w-6xl border-line" });
	else if (block.type === "spacer") body = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "h-8",
		"aria-hidden": "true"
	});
	else if (block.type === "columns") {
		const count = block.props.columnCount === 3 ? "md:grid-cols-3" : "md:grid-cols-2";
		body = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: `mx-auto grid ${width} gap-4 px-5 ${count}`,
			children: block.slots.map((column, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: column.map((child) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BlockView, {
				block: child,
				catalog,
				editing,
				tone
			}, child.id)) }, index))
		});
	}
	if (!body) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, {
		block,
		editing,
		tone,
		children: [editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "px-5 text-xs text-mist",
			children: block.props.sectionName || block.type
		}) : null, body]
	});
}
function PageView({ document, catalog, editing = false, tone = "page" }) {
	const blocks = resolvePage(document, catalog, Date.now(), { includeHidden: editing });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: blocks.map((block) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BlockView, {
		block,
		catalog,
		editing,
		tone
	}, block.id)) });
}
var Route$5 = createFileRoute("/events/")({
	loader: async () => {
		const [catalog, page] = await Promise.all([loadPublicCatalog(), getPublishedPage({ data: { pageKey: "events" } })]);
		return {
			catalog,
			page: page.page
		};
	},
	component: EventsPage,
	head: () => ({ meta: [{ title: `活動｜${SITE.name}` }, {
		name: "description",
		content: "看已結束的回顧，或追 IG @tku_zc 等下一場。"
	}] })
});
function EventsPage() {
	const { catalog, page } = Route$5.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageView, {
		document: page,
		catalog
	}) });
}
var $$splitComponentImporter$3 = () => import("./events._slug-BStZu2hx.mjs");
var $$splitNotFoundComponentImporter$1 = () => import("./events._slug-BUf7XOwG.mjs");
var Route$4 = createFileRoute("/events/$slug")({
	loader: async ({ params }) => {
		const [data, layout, catalog] = await Promise.all([
			getEventBySlug({ data: { slug: params.slug } }),
			getPublishedPage({ data: { pageKey: "eventDetail" } }),
			loadPublicCatalog()
		]);
		if (!data) throw notFound();
		return {
			...data,
			page: layout.page,
			catalog
		};
	},
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter$1, "notFoundComponent"),
	component: lazyRouteComponent($$splitComponentImporter$3, "component"),
	head: ({ loaderData }) => ({ meta: [{ title: `${loaderData?.event.title ?? "活動"}｜${SITE.name}` }, {
		name: "description",
		content: loaderData?.event.summary ?? SITE.description
	}] })
});
var $$splitComponentImporter$2 = () => import("./stories.index-DAwjRe0Q.mjs");
var Route$3 = createFileRoute("/stories/")({
	loader: async () => {
		const [catalog, page] = await Promise.all([loadPublicCatalog(), getPublishedPage({ data: { pageKey: "stories" } })]);
		return {
			catalog,
			page: page.page
		};
	},
	component: lazyRouteComponent($$splitComponentImporter$2, "component"),
	head: () => ({ meta: [{ title: `社員故事｜${SITE.name}` }, {
		name: "description",
		content: "真實社員故事籌備中。"
	}] })
});
var $$splitComponentImporter$1 = () => import("./stories._slug-Chd_BS2K.mjs");
var $$splitNotFoundComponentImporter = () => import("./stories._slug-rozaF65w.mjs");
var Route$2 = createFileRoute("/stories/$slug")({
	loader: async ({ params }) => {
		const story = await getStoryBySlug({ data: { slug: params.slug } });
		if (!story) throw notFound();
		return story;
	},
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent"),
	component: lazyRouteComponent($$splitComponentImporter$1, "component"),
	head: ({ loaderData }) => ({ meta: [{ title: `${loaderData?.quote ?? "社員故事"}｜${SITE.name}` }, {
		name: "description",
		content: loaderData?.quote ?? ""
	}] })
});
var $$splitComponentImporter = () => import("./event._id-GnUH3pJT.mjs");
var Route$1 = createFileRoute("/admin/event/$id")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
var Route = createFileRoute("/api/auth/$")({ server: { handlers: {
	GET: ({ request }) => auth.handler(request),
	POST: ({ request }) => auth.handler(request)
} } });
var IndexRoute = Route$21.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$22
});
var AboutRoute = Route$20.update({
	id: "/about",
	path: "/about",
	getParentRoute: () => Route$22
});
var AdminRoute = Route$19.update({
	id: "/admin",
	path: "/admin",
	getParentRoute: () => Route$22
});
var EventsRoute = Route$18.update({
	id: "/events",
	path: "/events",
	getParentRoute: () => Route$22
});
var FirstTimeRoute = Route$17.update({
	id: "/first-time",
	path: "/first-time",
	getParentRoute: () => Route$22
});
var GalleryRoute = Route$16.update({
	id: "/gallery",
	path: "/gallery",
	getParentRoute: () => Route$22
});
var JoinRoute = Route$15.update({
	id: "/join",
	path: "/join",
	getParentRoute: () => Route$22
});
var LoginRoute = Route$14.update({
	id: "/login",
	path: "/login",
	getParentRoute: () => Route$22
});
var SitemapDotxmlRoute = Route$13.update({
	id: "/sitemap.xml",
	path: "/sitemap.xml",
	getParentRoute: () => Route$22
});
var StoriesRoute = Route$12.update({
	id: "/stories",
	path: "/stories",
	getParentRoute: () => Route$22
});
var AdminIndexRoute = Route$11.update({
	id: "/",
	path: "/",
	getParentRoute: () => AdminRoute
});
var AdminAssetsRoute = Route$10.update({
	id: "/assets",
	path: "/assets",
	getParentRoute: () => AdminRoute
});
var AdminContentRoute = Route$9.update({
	id: "/content",
	path: "/content",
	getParentRoute: () => AdminRoute
});
var AdminEventsRoute = Route$8.update({
	id: "/events",
	path: "/events",
	getParentRoute: () => AdminRoute
});
var AdminLayoutRoute = Route$7.update({
	id: "/layout",
	path: "/layout",
	getParentRoute: () => AdminRoute
});
var AdminSettingsRoute = Route$6.update({
	id: "/settings",
	path: "/settings",
	getParentRoute: () => AdminRoute
});
var EventsIndexRoute = Route$5.update({
	id: "/",
	path: "/",
	getParentRoute: () => EventsRoute
});
var EventsSlugRoute = Route$4.update({
	id: "/$slug",
	path: "/$slug",
	getParentRoute: () => EventsRoute
});
var StoriesIndexRoute = Route$3.update({
	id: "/",
	path: "/",
	getParentRoute: () => StoriesRoute
});
var StoriesSlugRoute = Route$2.update({
	id: "/$slug",
	path: "/$slug",
	getParentRoute: () => StoriesRoute
});
var AdminEventIdRoute = Route$1.update({
	id: "/event/$id",
	path: "/event/$id",
	getParentRoute: () => AdminRoute
});
var ApiAuthSplatRoute = Route.update({
	id: "/api/auth/$",
	path: "/api/auth/$",
	getParentRoute: () => Route$22
});
var AdminRouteChildren = {
	AdminAssetsRoute,
	AdminContentRoute,
	AdminEventsRoute,
	AdminLayoutRoute,
	AdminSettingsRoute,
	AdminIndexRoute,
	AdminEventIdRoute
};
var AdminRouteWithChildren = AdminRoute._addFileChildren(AdminRouteChildren);
var EventsRouteChildren = {
	EventsSlugRoute,
	EventsIndexRoute
};
var EventsRouteWithChildren = EventsRoute._addFileChildren(EventsRouteChildren);
var StoriesRouteChildren = {
	StoriesSlugRoute,
	StoriesIndexRoute
};
var rootRouteChildren = {
	IndexRoute,
	AboutRoute,
	AdminRoute: AdminRouteWithChildren,
	EventsRoute: EventsRouteWithChildren,
	FirstTimeRoute,
	GalleryRoute,
	JoinRoute,
	LoginRoute,
	SitemapDotxmlRoute,
	StoriesRoute: StoriesRoute._addFileChildren(StoriesRouteChildren),
	ApiAuthSplatRoute
};
var routeTree = Route$22._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		defaultErrorComponent: AppErrorComponent,
		defaultPreload: "intent",
		scrollRestoration: true
	});
}
//#endregion
export { getSiteMeta as _, Route$4 as a, cn as b, EventStatusBadge as c, Route$17 as d, Route$20 as f, Skeleton as g, Logo as h, Route$3 as i, Route$15 as l, NotFoundPage as m, Route$1 as n, BlockView as o, Route$21 as p, Route$2 as r, PageView as s, router_exports as t, Route$16 as u, loadPublicCatalog as v, Button as y };
