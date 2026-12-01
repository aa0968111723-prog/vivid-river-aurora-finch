import { o as __toESM } from "../_runtime.mjs";
import { i as applyLimbRotation, n as applyBreathScale, r as applyHeadRotation, t as applyBlinkScale } from "./state-machine-CHS1w_YU.mjs";
import { c as require_react, s as require_jsx_runtime } from "../_libs/dnd-kit__react+react+react-dom.mjs";
import { a as LoopOnce, i as useFrame, n as useGLTF, o as LoopRepeat, r as Canvas, t as useAnimations } from "../_libs/@react-three/drei+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/turtle-canvas-DlosqH-n.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function bindOf(object, store) {
	const cached = store.get(object.name);
	if (cached) return cached;
	const next = {
		x: object.rotation.x,
		y: object.rotation.y,
		z: object.rotation.z,
		sx: object.scale.x,
		sy: object.scale.y,
		sz: object.scale.z
	};
	store.set(object.name, next);
	return next;
}
function TurtleMesh({ phase, presentation, look, poseRef, particles, onInteract }) {
	const url = presentation === "simple" ? "/models/turtle-lite.glb" : "/models/turtle.glb";
	const group = (0, import_react.useRef)(null);
	const gltf = useGLTF(url);
	const scene = (0, import_react.useMemo)(() => gltf.scene.clone(true), [gltf.scene]);
	const { actions } = useAnimations(gltf.animations, group);
	const binds = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const leafCount = presentation === "simple" ? 0 : Math.round(Math.min(1, particles) * 10);
	(0, import_react.useEffect)(() => {
		const current = actions[phase];
		if (!current) return;
		const loop = phase === "idle" || phase === "meditate" || phase === "talk" ? LoopRepeat : LoopOnce;
		current.reset();
		current.clampWhenFinished = loop === LoopOnce;
		current.setLoop(loop, loop === 2200 ? 1 : Infinity);
		current.fadeIn(.35).play();
		return () => {
			current.fadeOut(.35);
		};
	}, [actions, phase]);
	useFrame(() => {
		const pose = poseRef.current;
		if (!pose) return;
		const head = scene.getObjectByName("Head");
		if (head) {
			const rest = bindOf(head, binds.current);
			const next = applyHeadRotation(rest, pose, look);
			head.rotation.set(next.x, next.y, next.z);
		}
		for (const name of ["EyeL", "EyeR"]) {
			const eye = scene.getObjectByName(name);
			if (!eye) continue;
			const rest = bindOf(eye, binds.current);
			eye.scale.set(rest.sx, applyBlinkScale(rest.sy, pose), rest.sz);
		}
		const shell = scene.getObjectByName("Shell");
		if (shell) {
			const rest = bindOf(shell, binds.current);
			shell.scale.set(rest.sx, applyBreathScale(rest.sy, pose), rest.sz);
		}
		for (const [name, side] of [
			["LegFL", 1],
			["LegFR", -1],
			["LegBL", 1],
			["LegBR", -1]
		]) {
			const leg = scene.getObjectByName(name);
			if (!leg) continue;
			const rest = bindOf(leg, binds.current);
			leg.rotation.set(rest.x, rest.y, applyLimbRotation(rest.z, pose, side));
		}
	});
	const leaves = (0, import_react.useMemo)(() => Array.from({ length: 10 }, (_, index) => ({
		position: [
			(index - 5) * .18,
			.35 + index % 3 * .12,
			-.2 - index % 4 * .08
		],
		scale: .035 + index % 3 * .01
	})), []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		ref: group,
		onClick: (event) => {
			event.stopPropagation();
			onInteract();
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("primitive", { object: scene }), leaves.slice(0, leafCount).map((leaf, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: leaf.position,
			rotation: [
				.4,
				index,
				.2
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("planeGeometry", { args: [leaf.scale, leaf.scale * 1.6] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: index % 2 ? "#d7a15a" : "#7f9a62",
				roughness: .9,
				metalness: 0,
				transparent: true,
				opacity: .55
			})]
		}, index))]
	});
}
function TurtleCanvas({ phase, presentation, look, poseRef, particles, paused, onInteract, onUnavailable }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Canvas, {
		className: "h-full w-full",
		dpr: presentation === "simple" ? 1 : [1, 1.5],
		frameloop: paused ? "never" : "always",
		camera: {
			position: [
				0,
				.35,
				2.55
			],
			fov: 32
		},
		gl: {
			antialias: presentation !== "simple",
			alpha: true,
			powerPreference: "low-power"
		},
		onCreated: ({ gl }) => {
			if (!gl.getContext()) onUnavailable();
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("color", {
				attach: "background",
				args: ["#f6f1e6"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("hemisphereLight", { args: [
				"#fff6ea",
				"#8aa07a",
				.85
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ambientLight", {
				intensity: .28,
				color: "#fff4e4"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("directionalLight", {
				position: [
					2.4,
					3.6,
					2
				],
				intensity: 1.15,
				color: "#ffd7a8"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
				fallback: null,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TurtleMesh, {
					phase,
					presentation,
					look,
					poseRef,
					particles,
					onInteract
				})
			})
		]
	});
}
useGLTF.preload("/models/turtle.glb");
useGLTF.preload("/models/turtle-lite.glb");
//#endregion
export { TurtleCanvas };
