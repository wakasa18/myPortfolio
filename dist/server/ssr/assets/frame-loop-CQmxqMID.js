//#region components/ui/horizon-model.ts
var horizonSections = [
	{
		title: "SEAN",
		eyebrow: "SEAN VILLANUEVA / WEB DEVELOPER",
		note: "ABOUT SEAN",
		lines: ["Junior Web Developer", "Santa Maria, Bulacan, Philippines"]
	},
	{
		title: "CODE",
		eyebrow: "FRONT END & BACK END",
		note: "DEVELOPMENT",
		lines: ["PHP, CodeIgniter 4 & MySQL", "HTML, CSS, JavaScript & jQuery/AJAX"]
	},
	{
		title: "WORK",
		eyebrow: "ONGOING TEAM PROJECT / 2025–2026",
		note: "PHARXMACO",
		lines: ["Pharxmaco Drugstore", "Online point of sale & inventory system"]
	}
];
var positions = [
	{
		x: 0,
		y: 30,
		z: 300
	},
	{
		x: 0,
		y: 40,
		z: -50
	},
	{
		x: 0,
		y: 50,
		z: -700
	}
];
function clampProgress(progress) {
	return Number.isFinite(progress) ? Math.min(1, Math.max(0, progress)) : 0;
}
function getCameraPosition(progress) {
	const position = clampProgress(progress) * (positions.length - 1);
	const index = Math.min(Math.floor(position), positions.length - 2);
	const fraction = position - index;
	const from = positions[index], to = positions[index + 1];
	return {
		x: from.x + (to.x - from.x) * fraction,
		y: from.y + (to.y - from.y) * fraction,
		z: from.z + (to.z - from.z) * fraction
	};
}
function getHorizonSection(progress) {
	return Math.round(clampProgress(progress) * (horizonSections.length - 1));
}
function getHorizonQuality(width, height, dpr, coarse, cores) {
	const compact = coarse || width < 768;
	return {
		starCount: compact ? 500 : 1e3,
		starLayers: compact ? 2 : 3,
		pixelRatio: Math.max(.25, Math.min(dpr, compact ? 1 : 1.25, 1600 / Math.max(1, width), 1e3 / Math.max(1, height))),
		bloom: !compact && width >= 900 && cores >= 6
	};
}
//#endregion
//#region app/lib/frame-loop.ts
/** Demand-driven loop: paused/offscreen content leaves no animation callback running. */
function createFrameLoop(draw, request = requestAnimationFrame, cancel = cancelAnimationFrame) {
	let pending = null;
	let running = false;
	let disposed = false;
	let previous = null;
	function schedule() {
		if (!disposed && pending === null) pending = request(tick);
	}
	function tick(now) {
		pending = null;
		if (disposed) return;
		const delta = running && previous !== null ? Math.min(now - previous, 50) : 0;
		previous = now;
		draw(delta);
		if (running) schedule();
	}
	function cancelPending() {
		if (pending !== null) cancel(pending);
		pending = null;
	}
	return {
		setRunning(value) {
			if (disposed || running === value) return;
			running = value;
			previous = null;
			if (value) schedule();
			else cancelPending();
		},
		requestDraw: schedule,
		dispose() {
			disposed = true;
			running = false;
			cancelPending();
		}
	};
}
//#endregion
export { getHorizonSection as a, getHorizonQuality as i, clampProgress as n, horizonSections as o, getCameraPosition as r, createFrameLoop as t };
