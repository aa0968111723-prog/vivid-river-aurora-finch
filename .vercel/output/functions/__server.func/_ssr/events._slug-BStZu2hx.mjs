import { s as require_jsx_runtime } from "../_libs/dnd-kit__react+react+react-dom.mjs";
import { a as SITE } from "./site-It_Qp0bs.mjs";
import { o as publicCatalog } from "./real-media-C_3qUfT_.mjs";
import { a as Route$4, s as PageView } from "./router-BMtA72rb.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/events._slug-BStZu2hx.js
var import_jsx_runtime = require_jsx_runtime();
function EventDetail() {
	const { event, related, page, catalog } = Route$4.useLoaderData();
	const jsonLd = {
		"@context": "https://schema.org",
		"@type": "Event",
		name: event.title,
		description: event.summary,
		startDate: event.startsAt,
		endDate: event.endsAt,
		eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
		eventStatus: "https://schema.org/EventScheduled",
		location: {
			"@type": "Place",
			name: event.locationName,
			address: event.locationDetail ?? SITE.campus
		},
		organizer: {
			"@type": "Organization",
			name: SITE.name
		},
		image: event.coverImage ? [event.coverImage] : void 0
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
		type: "application/ld+json",
		dangerouslySetInnerHTML: { __html: JSON.stringify(jsonLd) }
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageView, {
		document: page,
		catalog: publicCatalog(catalog, {
			currentEvent: event,
			related
		})
	})] });
}
//#endregion
export { EventDetail as component };
