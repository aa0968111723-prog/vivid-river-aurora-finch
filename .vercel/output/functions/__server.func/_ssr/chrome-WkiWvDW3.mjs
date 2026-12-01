import { o as publicCatalog } from "./real-media-C_3qUfT_.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/chrome-WkiWvDW3.js
function ended(event, now) {
	if (event.computedStatus) return event.computedStatus === "ended";
	if (event.endsAt) {
		const time = Date.parse(event.endsAt);
		return Number.isFinite(time) && time < now;
	}
	return false;
}
function byIds(records, ids) {
	const map = new Map(records.flatMap((record) => record.id ? [[record.id, record]] : []));
	return ids.flatMap((id) => {
		const found = map.get(id);
		return found ? [found] : [];
	});
}
function pickEvents(source, ids, catalog, now) {
	const events = catalog.events;
	if (source === "manual") return byIds(events, ids);
	if (source === "ended") return events.filter((event) => ended(event, now));
	if (source === "upcoming") return events.filter((event) => !ended(event, now));
	if (source === "featured") return events.filter((event) => event.featured);
	if (source === "currentEvent") return catalog.currentEvent ? [catalog.currentEvent] : [];
	if (source === "related") return catalog.related ?? [];
	if (source === "all") return events;
	return [];
}
function mediaList(records, source, ids) {
	if (source === "manual") return byIds(records, ids);
	return records;
}
function itemsFor(block, catalog, now) {
	const { source, ids } = block.props;
	if (block.type === "eventList" || block.type === "featuredEvents" || block.type === "eventTimeline" || block.type === "mood") return pickEvents(source, ids, catalog, now);
	if (block.type === "stories") {
		const stories = catalog.stories;
		if (source === "manual") return byIds(stories, ids);
		return stories;
	}
	if (block.type === "faq") {
		if (source === "currentEvent") {
			const faq = catalog.currentEvent?.faq;
			return Array.isArray(faq) ? faq : [];
		}
		const faqs = catalog.faq;
		if (source === "manual") return byIds(faqs, ids);
		return faqs;
	}
	if (block.type === "instagram") {
		const posts = catalog.instagram;
		if (source === "manual") return byIds(posts, ids);
		if (source === "featuredIg") return posts.filter((post) => post.featured !== false);
		return posts;
	}
	if (block.type === "photoWall") {
		if (source === "manual") return byIds([...catalog.photos, ...catalog.posters], ids);
		return catalog.photos;
	}
	if (block.type === "posterWall") return mediaList(catalog.posters, source, ids);
	if (block.type === "heading" || block.type === "image" || block.type === "buttons") {
		if (source === "currentEvent" && catalog.currentEvent) return [catalog.currentEvent];
	}
	return [];
}
function resolveBlock(block, catalog, now, includeHidden) {
	if (block.props.hidden && !includeHidden) return null;
	return {
		id: block.id,
		type: block.type,
		props: block.props,
		items: itemsFor(block, catalog, now),
		slots: (block.slots ?? []).map((column) => column.map((child) => resolveBlock(child, catalog, now, includeHidden)).filter((child) => Boolean(child)))
	};
}
function resolvePage(document, catalog, now = Date.now(), options = {}) {
	return document.blocks.map((block) => resolveBlock(block, catalog, now, options.includeHidden === true)).filter((block) => Boolean(block));
}
var CHROME_LISTS = publicCatalog({
	events: [],
	stories: [],
	faq: [],
	instagram: [],
	photos: [],
	posters: []
});
function chromeBlocks(document) {
	if (!document) return [];
	return resolvePage(document, CHROME_LISTS);
}
function publicChrome(store) {
	const footer = store.pages.footer.published;
	const header = store.pages.header.published;
	const contact = footer.blocks.find((block) => block.type === "contact");
	const turtle = store.pages.home.published.blocks.find((block) => block.type === "turtle");
	return {
		showReplay: Boolean(turtle && !turtle.props.hidden && turtle.props.showReplayInHeader && turtle.props.introMode !== "off"),
		footerNote: contact?.props.body || "",
		header,
		footer
	};
}
//#endregion
export { publicChrome as n, resolvePage as r, chromeBlocks as t };
