import { a as require_react, o as __toESM, t as require_jsx_runtime } from "../index.js";
import { n as profile } from "./portfolio-profile-Dr4ggQ5w.js";
//#region components/ui/intro-loader.css
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
//#endregion
//#region components/ui/intro-loader.tsx
var import_jsx_runtime = require_jsx_runtime();
var GREETINGS = [
	{
		word: "Hello",
		lang: "en",
		ms: 440
	},
	{
		word: "Hola",
		lang: "es",
		ms: 160
	},
	{
		word: "Bonjour",
		lang: "fr",
		ms: 160
	},
	{
		word: "こんにちは",
		lang: "ja",
		ms: 160
	},
	{
		word: "안녕하세요",
		lang: "ko",
		ms: 160
	},
	{
		word: "Ciao",
		lang: "it",
		ms: 160
	},
	{
		word: "Kumusta",
		lang: "fil",
		ms: 600
	}
];
var GREET_MS = GREETINGS.reduce((total, item) => total + item.ms, 0);
var COUNT_MS = GREET_MS + 900;
var COUNT_STEPS = 20;
var HOLD_MS = 220;
var LIFT_DELAY_MS = 220;
var LIFT_MS = 1e3;
var MAX_WAIT_MS = 4500;
var [roleLast = "", ...roleFirst] = profile.role.split(" ").reverse();
var roleLead = roleFirst.reverse().join(" ");
var place = profile.location.split(",").slice(-2).map((part) => part.trim()).join(", ");
var easeInOutCubic = (t) => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
var ASTERISK_PATHS = [
	"M12 2v20",
	"M2 12h20",
	"M4.93 4.93l14.14 14.14",
	"M19.07 4.93L4.93 19.07"
];
function IntroLoader() {
	const [phase, setPhase] = (0, import_react.useState)("init");
	const [greeting, setGreeting] = (0, import_react.useState)(0);
	const rootRef = (0, import_react.useRef)(null);
	const countRef = (0, import_react.useRef)(null);
	const skipRef = (0, import_react.useRef)(() => {});
	(0, import_react.useEffect)(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			const frame = requestAnimationFrame(() => setPhase("done"));
			return () => cancelAnimationFrame(frame);
		}
		const html = document.documentElement;
		const main = document.querySelector("main");
		const timers = [];
		let raf = 0, cancelled = false, ready = false, current = "init";
		const go = (next) => {
			current = next;
			setPhase(next);
		};
		const later = (fn, ms) => {
			timers.push(window.setTimeout(fn, ms));
		};
		html.classList.add("is-intro");
		main?.setAttribute("inert", "");
		if (!window.location.hash) window.scrollTo({
			top: 0,
			left: 0,
			behavior: "instant"
		});
		const paint = (progress) => {
			const stepped = progress >= 1 ? 1 : Math.floor(progress * COUNT_STEPS) / COUNT_STEPS;
			rootRef.current?.style.setProperty("--p", String(stepped));
			if (countRef.current) countRef.current.textContent = String(Math.round(stepped * 100)).padStart(3, "0");
		};
		const leave = () => {
			if (current === "leaving" || current === "done" || cancelled) return;
			cancelAnimationFrame(raf);
			paint(1);
			go("leaving");
			later(() => {
				html.classList.remove("is-intro");
				main?.removeAttribute("inert");
				window.dispatchEvent(new Event("intro:reveal"));
			}, LIFT_DELAY_MS);
			later(() => go("done"), LIFT_DELAY_MS + LIFT_MS + 80);
		};
		skipRef.current = leave;
		const start = () => {
			if (cancelled || current !== "init") return;
			go("greet");
			let at = 0;
			GREETINGS.forEach((item, index) => {
				later(() => setGreeting(index), at);
				at += item.ms;
			});
			later(() => {
				if (current === "greet") go("name");
			}, GREET_MS);
			const t0 = performance.now();
			const tick = (now) => {
				const eased = easeInOutCubic(Math.max(0, Math.min((now - t0) / COUNT_MS, 1)));
				const progress = ready ? eased : Math.min(eased, .94);
				paint(progress);
				if (progress >= 1) later(leave, HOLD_MS);
				else raf = requestAnimationFrame(tick);
			};
			raf = requestAnimationFrame(tick);
		};
		const fontsReady = (document.fonts?.ready ?? Promise.resolve()).then(() => void 0, () => void 0);
		const pageLoaded = document.readyState === "complete" ? Promise.resolve() : new Promise((resolve) => window.addEventListener("load", () => resolve(), { once: true }));
		const wait = (ms) => new Promise((resolve) => later(resolve, ms));
		Promise.race([fontsReady, wait(700)]).then(start);
		Promise.race([Promise.all([fontsReady, pageLoaded]), wait(MAX_WAIT_MS)]).then(() => {
			ready = true;
		});
		const onKey = (event) => {
			if (event.key === "Escape") leave();
		};
		window.addEventListener("keydown", onKey);
		return () => {
			cancelled = true;
			cancelAnimationFrame(raf);
			timers.forEach(window.clearTimeout);
			window.removeEventListener("keydown", onKey);
			html.classList.remove("is-intro");
			main?.removeAttribute("inert");
		};
	}, []);
	if (phase === "done") return null;
	const greet = GREETINGS[greeting] ?? GREETINGS[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: rootRef,
		className: "intro",
		"data-state": phase,
		role: "status",
		"aria-label": "Loading portfolio",
		onClick: () => skipRef.current(),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "intro-dots",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "intro-glow",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "intro-frame",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "intro-ui",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "intro-top",
						"aria-hidden": "true",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Portfolio 2026" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: place })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "intro-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "intro-greet",
							"aria-hidden": "true",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
								className: "intro-greet-mark",
								viewBox: "0 0 24 24",
								fill: "none",
								stroke: "currentColor",
								strokeWidth: "2.2",
								strokeLinecap: "round",
								focusable: "false",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: ASTERISK_PATHS.join("") })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "intro-greet-clip",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "intro-greet-word",
									lang: greet.lang,
									children: greet.word
								}, greeting)
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "intro-name",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "intro-lockup",
								"aria-hidden": "true",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "intro-word",
									children: "sean".split("").map((letter, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "intro-clip",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "intro-char",
											style: { "--i": index },
											children: letter
										})
									}, index))
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
									className: "intro-star",
									viewBox: "0 0 24 24",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "2.2",
									strokeLinecap: "round",
									focusable: "false",
									children: ASTERISK_PATHS.map((d, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
										d,
										pathLength: 1,
										style: { "--k": index }
									}, d))
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "intro-role",
								"aria-hidden": "true",
								children: [
									roleLead,
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("em", { children: [roleLast, "."] })
								]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "intro-bottom",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "intro-bar",
							"aria-hidden": "true",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "intro-meta",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "intro-count",
								"aria-hidden": "true",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									ref: countRef,
									children: "000"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "%" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "intro-skip",
								children: "Skip"
							})]
						})]
					})
				]
			})
		]
	});
}
//#endregion
export { IntroLoader };
