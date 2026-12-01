import { c as mergePageDocument } from "./merge-g7CTvFum.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/puck-data-eFgf3oVh.js
var SLOT_NAMES = [
	"col1",
	"col2",
	"col3"
];
function toPuckNode(block, zones) {
	const props = {
		...block.props,
		id: block.id,
		dwell: block.props.dwellMs.map((ms) => ({ ms })),
		manualIds: block.props.ids.map((id) => ({ id }))
	};
	if (block.type === "columns") (block.slots ?? [
		[],
		[],
		[]
	]).slice(0, 3).forEach((column, index) => {
		zones[`${block.id}:${SLOT_NAMES[index]}`] = column.map((child) => toPuckNode(child, zones));
	});
	return {
		type: block.type,
		props
	};
}
function documentToPuck(document) {
	const zones = {};
	return {
		root: { props: { title: "" } },
		content: document.blocks.map((block) => toPuckNode(block, zones)),
		zones
	};
}
function fromPuckNode(node, zones, index) {
	const props = { ...node.props };
	const id = typeof props.id === "string" ? props.id : `block-${index + 1}`;
	delete props.id;
	if (Array.isArray(props.dwell)) props.dwellMs = props.dwell;
	if (Array.isArray(props.manualIds)) props.ids = props.manualIds;
	delete props.dwell;
	delete props.manualIds;
	delete props.col1;
	delete props.col2;
	delete props.col3;
	const slots = SLOT_NAMES.map((name) => (zones[`${id}:${name}`] ?? []).map((child, childIndex) => fromPuckNode(child, zones, childIndex)));
	return {
		id,
		type: node.type,
		props,
		slots: slots.some((column) => column.length) || node.type === "columns" ? slots : void 0
	};
}
function puckToDocument(data, page) {
	const zones = data.zones ?? {};
	const raw = {
		version: 1,
		blocks: (data.content ?? []).map((node, index) => fromPuckNode(node, zones, index))
	};
	return mergePageDocument(raw, page);
}
//#endregion
export { puckToDocument as n, documentToPuck as t };
