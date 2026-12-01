//#region node_modules/.nitro/vite/services/ssr/assets/state-machine-CHS1w_YU.js
var POSE_KEYS = [
	"breath",
	"headPitch",
	"blink",
	"eyeOpen",
	"enter",
	"nod",
	"particle",
	"wave"
];
function pose(partial) {
	return {
		breath: 0,
		headPitch: 0,
		blink: 0,
		eyeOpen: 1,
		enter: 1,
		nod: 0,
		particle: 0,
		wave: 0,
		...partial
	};
}
function smooth(t) {
	const x = Math.min(1, Math.max(0, t));
	return x * x * (3 - 2 * x);
}
function wave(elapsed, speed, amount) {
	return Math.sin(elapsed * speed) * amount;
}
function targetPose(phase, elapsed) {
	if (phase === "enter") {
		const t = smooth(elapsed / 2);
		return pose({
			enter: t,
			breath: wave(elapsed, 1.2, .03),
			headPitch: (t - 1) * .08,
			eyeOpen: 1
		});
	}
	if (phase === "talk") return pose({
		enter: 1,
		breath: wave(elapsed, 1.4, .025),
		nod: Math.sin(elapsed * 2.2) * .08,
		headPitch: Math.sin(elapsed * 1.3) * .04,
		blink: elapsed % 3.4 > 3.15 ? 1 : 0,
		eyeOpen: elapsed % 3.4 > 3.15 ? .15 : 1
	});
	if (phase === "meditate") return pose({
		enter: 1,
		breath: wave(elapsed, .7, .04),
		eyeOpen: .08,
		blink: 1,
		particle: .45 + wave(elapsed, .5, .08),
		headPitch: -.04
	});
	if (phase === "wake") {
		const t = smooth(elapsed / 1.2);
		return pose({
			enter: 1,
			eyeOpen: .08 + t * .92,
			blink: t > .35 ? 0 : 1,
			wave: Math.sin(t * Math.PI) * .7,
			headPitch: -.04 + t * .08,
			breath: wave(elapsed, 1.1, .02),
			particle: (1 - t) * .2
		});
	}
	return pose({
		enter: 1,
		breath: wave(elapsed, 1.15, .035),
		headPitch: wave(elapsed, .45, .03),
		blink: elapsed % 4.8 > 4.55 ? 1 : 0,
		eyeOpen: elapsed % 4.8 > 4.55 ? .12 : 1
	});
}
/** Next sentence for the 「下一句」control. Enter already shows line 0, so the first click must leave it. */
function nextSpokenStep(phase, line, lineCount) {
	const last = Math.max(0, Math.min(5, lineCount - 1));
	const safeLine = Math.max(0, Math.min(last, line));
	if (phase === "enter") return {
		kind: "line",
		phase: "talk",
		line: last > 0 ? 1 : 0
	};
	if (phase === "talk" && safeLine < last) return {
		kind: "line",
		phase: "talk",
		line: safeLine + 1
	};
	if (phase === "talk") return {
		kind: "meditate",
		line: safeLine
	};
	return {
		kind: "line",
		phase: "talk",
		line: safeLine >= last ? 0 : safeLine + 1
	};
}
function createTurtleMachine() {
	return {
		phase: "enter",
		elapsed: 0,
		pose: targetPose("enter", 0),
		line: 0
	};
}
function transitionTurtle(machine, phase, line = machine.line) {
	return {
		phase,
		elapsed: 0,
		pose: { ...machine.pose },
		line
	};
}
function tickTurtle(machine, dt) {
	const step = Math.max(0, Math.min(dt, .05));
	const elapsed = machine.elapsed + step;
	const target = targetPose(machine.phase, elapsed);
	const blend = 1 - Math.exp(-step * 6);
	const next = { ...machine.pose };
	for (const key of POSE_KEYS) next[key] = machine.pose[key] + (target[key] - machine.pose[key]) * blend;
	return {
		...machine,
		elapsed,
		pose: next
	};
}
/** Absolute head rotation for this frame. Callers must assign it, never add it to the previous frame. */
function applyHeadRotation(rest, pose, look) {
	return {
		x: rest.x + pose.headPitch + look.y * .06,
		y: rest.y + look.x * .12 + pose.nod,
		z: rest.z
	};
}
/** Eye height from the bind scale. A blink replaces the open height; it does not multiply the last frame. */
function applyBlinkScale(restScaleY, pose) {
	const open = pose.blink > .5 ? Math.min(pose.eyeOpen, .15) : pose.eyeOpen;
	return restScaleY * Math.max(.08, open);
}
/** Shell height from the bind scale plus the current breath. */
function applyBreathScale(restScaleY, pose) {
	return restScaleY * (1 + pose.breath);
}
/** Limb angle from the bind rotation. `side` flips left and right; repeated calls with the same pose stay put. */
function applyLimbRotation(restZ, pose, side) {
	return restZ + pose.breath * 1.6 * side + pose.wave * .35 * Math.max(0, side);
}
//#endregion
export { createTurtleMachine as a, transitionTurtle as c, applyLimbRotation as i, applyBreathScale as n, nextSpokenStep as o, applyHeadRotation as r, tickTurtle as s, applyBlinkScale as t };
