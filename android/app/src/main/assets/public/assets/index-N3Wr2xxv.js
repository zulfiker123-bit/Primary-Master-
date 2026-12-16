const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/ApplicationsPage-Ccrhr7Hl.js","assets/rolldown-runtime-SbdDWaPq.js","assets/vendor-react-CVQ4gMeL.js","assets/vendor-ui-CEYkt3AX.js","assets/PageShell-IXrDXyRz.js","assets/flnStudentSync-QuusRLfH.js","assets/printHelper-CJLfO7hw.js","assets/MonthlyFlnPage-DR5GcY7-.js","assets/EvaluationPage-CebYK2HU.js","assets/evaluationSchema2026-DOuymXvC.js","assets/studentExcel-CANliQ7N.js","assets/ContinuousAttendancePage-BZi6FDJs.js","assets/types-Bij4-037.js","assets/SchoolRoutinePage-DhxB8vby.js","assets/schoolDefaults-BOeH3wDm.js","assets/SchoolPortalPage-DumRj4aq.js","assets/CertificatesPage-vbFrr1N_.js","assets/StudentsPage-CHXBsgEm.js","assets/NoticesPage-CpjcW9y8.js","assets/PortfolioPage-CB8tcn-V.js","assets/InfoPages-QOOdxzx9.js"])))=>i.map(i=>d[i]);
import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { n as require_client, r as require_react, t as require_jsx_runtime } from "./vendor-react-CVQ4gMeL.js";
import { $ as EllipsisVertical, A as Monitor, Ct as Award, F as LayoutGrid, K as FilePenLine, Q as ExternalLink, R as House, S as Search, St as Bell, T as RefreshCw, U as FolderSync, _ as Smartphone, _t as CalendarDays, at as Clock, ct as ClipboardCheck, dt as CircleAlert, et as Download, ft as ChevronDown, l as TriangleAlert, lt as CircleCheck, n as WifiOff, o as UserCheck, pt as Check, q as FileJson, r as Users, rt as Copy, s as Upload, st as ClipboardList, t as X, tt as Database, w as RotateCcw, wt as ArrowUpRight, y as ShieldCheck, yt as Building2, z as HardDrive } from "./vendor-ui-CEYkt3AX.js";
// \0vite/modulepreload-polyfill.js
(function polyfill() {
	const relList = document.createElement("link").relList;
	if (relList && relList.supports && relList.supports("modulepreload")) return;
	for (const link of document.querySelectorAll("link[rel=\"modulepreload\"]")) processPreload(link);
	new MutationObserver((mutations) => {
		for (const mutation of mutations) {
			if (mutation.type !== "childList") continue;
			for (const node of mutation.addedNodes) if (node.tagName === "LINK" && node.rel === "modulepreload") processPreload(node);
		}
	}).observe(document, {
		childList: true,
		subtree: true
	});
	function getFetchOpts(link) {
		const fetchOpts = {};
		if (link.integrity) fetchOpts.integrity = link.integrity;
		if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
		if (link.crossOrigin === "use-credentials") fetchOpts.credentials = "include";
		else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
		else fetchOpts.credentials = "same-origin";
		return fetchOpts;
	}
	function processPreload(link) {
		if (link.ep) return;
		link.ep = true;
		const fetchOpts = getFetchOpts(link);
		fetch(link.href, fetchOpts);
	}
})();
// src/utils/bangla.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_client = require_client();
var BN_DIGITS = [
	"০",
	"১",
	"২",
	"৩",
	"৪",
	"৫",
	"৬",
	"৭",
	"৮",
	"৯"
];
function toBanglaDigit(val) {
	return String(val).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
}
function getFormattedBanglaDate(date = /* @__PURE__ */ new Date()) {
	return `${toBanglaDigit(String(date.getDate()).padStart(2, "0"))} ${[
		"জানুয়ারি",
		"ফেব্রুয়ারি",
		"মার্চ",
		"এপ্রিল",
		"মে",
		"জুন",
		"জুলাই",
		"আগস্ট",
		"সেপ্টেম্বর",
		"অক্টোবর",
		"নভেম্বর",
		"ডিসেম্বর"
	][date.getMonth()]}, ${toBanglaDigit(date.getFullYear())}`;
}
function getLocalIsoDate(date = /* @__PURE__ */ new Date()) {
	return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
/**
* NCTB প্রাথমিক স্তরের মূল্যায়ন নির্দেশিকা ২০২৬ (পৃষ্ঠা ১১):
* ৮০%-১০০%: A (অতি উত্তম)
* ৬০%-৭৯%: B (উত্তম)
* ৪০%-৫৯%: C (সন্তোষজনক)
* ০%-৩৯%: D (সহায়তা প্রয়োজন — তবে বিশেষ চাহিদাসম্পন্ন শিক্ষার্থীর ক্ষেত্রে ৩৩%+ উত্তীর্ণ)
*/
function calculateNctbPrimaryGrade(percentage, isSpecialNeeds = false) {
	const pct = Math.max(0, Math.min(100, percentage));
	const passPct = isSpecialNeeds ? 33 : 40;
	if (pct >= 80) return {
		grade: "A",
		gpa: "—",
		remark: "অতি উত্তম",
		passed: true
	};
	if (pct >= 60) return {
		grade: "B",
		gpa: "—",
		remark: "উত্তম",
		passed: true
	};
	if (pct >= 40) return {
		grade: "C",
		gpa: "—",
		remark: "সন্তোষজনক",
		passed: true
	};
	if (isSpecialNeeds && pct >= passPct) return {
		grade: "D",
		gpa: "—",
		remark: "সন্তোষজনক (বিশেষ চাহিদা ৩৩%+ পাস)",
		passed: true
	};
	return {
		grade: "D",
		gpa: "—",
		remark: "সহায়তা প্রয়োজন (অকৃতকার্য)",
		passed: false
	};
}
/**
* প্রচলিত GPA 5.00 গ্রেডেশন পদ্ধতি (প্রাথমিক স্তরের ৪০% পাস নিয়ম অথবা বিশেষ চাহিদা ৩৩% পাস নিয়মসহ)
*/
function calculateGpaGrade(percentage, isSpecialNeeds = false) {
	const pct = Math.max(0, Math.min(100, percentage));
	if (pct < (isSpecialNeeds ? 33 : 40)) return {
		grade: "F",
		gpa: "0.00",
		remark: "অকৃতকার্য",
		passed: false
	};
	if (pct >= 80) return {
		grade: "A+",
		gpa: "5.00",
		remark: "অতি উত্তম",
		passed: true
	};
	if (pct >= 70) return {
		grade: "A",
		gpa: "4.00",
		remark: "উত্তম",
		passed: true
	};
	if (pct >= 60) return {
		grade: "A-",
		gpa: "3.50",
		remark: "ভালো",
		passed: true
	};
	if (pct >= 50) return {
		grade: "B",
		gpa: "3.00",
		remark: "সন্তোষজনক",
		passed: true
	};
	if (pct >= 40) return {
		grade: "C",
		gpa: "2.00",
		remark: "চলতি মান",
		passed: true
	};
	return {
		grade: "D",
		gpa: "1.00",
		remark: "সাধারণ পাস (বিশেষ)",
		passed: true
	};
}
function getSubjectPassMarks(fullMarks, isSpecialNeeds = false) {
	if (isSpecialNeeds) return fullMarks === 50 ? 17 : Math.ceil(fullMarks * .33);
	return Math.ceil(fullMarks * .4);
}
function downloadJsonFile(data, filename) {
	const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
	const url = URL.createObjectURL(blob);
	const a = document.createElement("a");
	a.href = url;
	a.download = filename;
	document.body.appendChild(a);
	a.click();
	document.body.removeChild(a);
	URL.revokeObjectURL(url);
}
// src/components/OfficialEmblems.tsx
var import_jsx_runtime = require_jsx_runtime();
var GOVT_MONOGRAM_SRC = "/assets/aistudio/3840px-Government_Seal_of_Bangladesh.svg__1__2d6f6b7f.png";
var DPE_LOGO_SRC = "/assets/aistudio/IMG_37af5b1e-49c8-43ce-b5f9-886334f0761d_f8bf63d3.png";
var GovtMonogramImg = ({ src, alt = "গণপ্রজাতন্ত্রী বাংলাদেশ সরকারের জাতীয় মনোগ্রাম", className = "h-14 w-14 object-contain" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
	src: src || "/assets/aistudio/3840px-Government_Seal_of_Bangladesh.svg__1__2d6f6b7f.png",
	alt,
	referrerPolicy: "no-referrer",
	className: `official-logo rounded-full bg-white p-0.5 object-contain border border-slate-200/80 shadow-2xs ${className}`
});
var DpeLogoImg = ({ src, alt = "প্রাথমিক শিক্ষা অধিদপ্তরের লোগো", className = "h-14 w-14 object-contain" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
	src: src || "/assets/aistudio/IMG_37af5b1e-49c8-43ce-b5f9-886334f0761d_f8bf63d3.png",
	alt,
	referrerPolicy: "no-referrer",
	className: `official-logo rounded-xl bg-white p-0.5 object-contain border border-emerald-200/80 shadow-2xs ${className}`
});
/**
* Standard institutional A4 letterhead featuring Bangladesh Government Monogram on the left,
* official DPE/School header in the center, and Directorate of Primary Education (DPE) logo on the right.
*/
var OfficialA4Letterhead = ({ schoolName, addressLine, documentTitle, subtitle, leftLogoSrc, rightLogoSrc, compact = false, className = "" }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `flex items-center justify-between gap-3 border-b-2 border-slate-900 ${compact ? "pb-3 mb-4" : "pb-4 mb-5"} ${className}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "shrink-0 flex flex-col items-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GovtMonogramImg, {
					src: leftLogoSrc,
					className: compact ? "h-12 w-12 sm:h-14 sm:w-14 object-contain" : "h-14 w-14 sm:h-16 sm:w-16 object-contain"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex-1 min-w-0 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] sm:text-xs font-bold text-emerald-900 tracking-tight",
						children: "গণপ্রজাতন্ত্রী বাংলাদেশ সরকার · প্রাথমিক শিক্ষা অধিদপ্তর"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: `${compact ? "text-base sm:text-lg" : "text-lg sm:text-xl"} font-extrabold text-slate-950 mt-0.5 leading-snug`,
						children: schoolName
					}),
					addressLine && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] sm:text-xs text-slate-600 mt-0.5",
						children: addressLine
					}),
					documentTitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 inline-block border-y border-emerald-800 bg-emerald-50/70 px-4 py-1 rounded-sm",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-xs sm:text-sm font-bold text-emerald-950",
							children: documentTitle
						})
					}),
					subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] sm:text-xs font-semibold text-slate-700 mt-1",
						children: subtitle
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "shrink-0 flex flex-col items-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DpeLogoImg, {
					src: rightLogoSrc,
					className: compact ? "h-12 w-12 sm:h-14 sm:w-14 object-contain" : "h-14 w-14 sm:h-16 sm:w-16 object-contain"
				})
			})
		]
	});
};
var OfficialWatermark = ({ opacityClass = "opacity-[0.06]" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	"aria-hidden": "true",
	className: `official-watermark pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden ${opacityClass}`,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: GOVT_MONOGRAM_SRC,
		alt: "",
		className: "w-60 h-60 sm:w-72 sm:h-72 object-contain select-none"
	})
});
// src/components/Header.tsx
var PRIMARY_NAV_LINKS = [
	{
		route: "home",
		label: "মূল পাতা"
	},
	{
		route: "continuous_attendance",
		label: "হাজিরা খাতা"
	},
	{
		route: "evaluation",
		label: "মূল্যায়ন"
	},
	{
		route: "monthly_fln",
		label: "মাসিক FLN"
	},
	{
		route: "students",
		label: "শিক্ষার্থী"
	}
];
var MORE_SERVICES = [
	{
		route: "monthly_fln",
		label: "মাসিক FLN যাচাই (১২ মাস)",
		desc: "প্রান্তিক যোগ্যতা যাচাই ও প্রতিবেদন",
		icon: ClipboardList
	},
	{
		route: "school_routine",
		label: "ক্লাস রুটিন ও শিক্ষাপঞ্জি",
		desc: "সাপ্তাহিক রুটিন, পরীক্ষা ও ২০২৬ ছুটি",
		icon: CalendarDays
	},
	{
		route: "applications",
		label: "দাপ্তরিক রিপোর্ট ও আবেদন",
		desc: "শিশু জরিপ, হোম ভিজিট ও ছুটি",
		icon: FilePenLine
	},
	{
		route: "certificates",
		label: "সনদ ও প্রত্যয়ন (TC)",
		desc: "প্রশংসাপত্র, ছাড়পত্র ও অধ্যয়ন সনদ",
		icon: Award
	},
	{
		route: "school_portal",
		label: "বিদ্যালয় পোর্টাল ও ভর্তি",
		desc: "অনলাইন ভর্তি, ফলাফল কর্নার ও শিক্ষক",
		icon: Building2
	},
	{
		route: "notices",
		label: "অফিসিয়াল নোটিশ বোর্ড",
		desc: "নোটিশ তৈরি, সম্পাদনা ও A4 প্রিন্ট",
		icon: Bell
	}
];
var Header = ({ currentRoute, onNavigate, onPrefetch, unreadNotices, onOpenProfile, onOpenBackup, onOpenDesktop }) => {
	const [desktopMoreOpen, setDesktopMoreOpen] = (0, import_react.useState)(false);
	const [mobileSheetOpen, setMobileSheetOpen] = (0, import_react.useState)(false);
	const dropdownRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const onDocClick = (e) => {
			if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setDesktopMoreOpen(false);
		};
		const onKeyDown = (e) => {
			if (e.key === "Escape") {
				setDesktopMoreOpen(false);
				setMobileSheetOpen(false);
			}
		};
		document.addEventListener("mousedown", onDocClick);
		document.addEventListener("keydown", onKeyDown);
		return () => {
			document.removeEventListener("mousedown", onDocClick);
			document.removeEventListener("keydown", onKeyDown);
		};
	}, []);
	const isSecondaryRouteActive = MORE_SERVICES.some((item) => item.route !== "monthly_fln" && item.route === currentRoute);
	const navigateAndClose = (route) => {
		setDesktopMoreOpen(false);
		setMobileSheetOpen(false);
		onNavigate(route);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
			className: "no-print sticky top-0 z-40 h-14 md:h-16 bg-[#0F2922] text-white border-b border-emerald-950/60",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex h-full max-w-7xl items-center justify-between gap-4 lg:gap-8 px-3 sm:px-5 xl:px-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => navigateAndClose("home"),
						className: "flex min-w-0 items-center gap-2.5 text-left font-bold tracking-tight text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 rounded-lg py-1 shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: DPE_LOGO_SRC,
							alt: "প্রাইমারি মাস্টার",
							className: "h-8 w-8 sm:h-9 sm:w-9 rounded-xl object-contain ring-1 ring-amber-300/60 shrink-0 bg-white p-0.5"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "truncate text-sm sm:text-base md:text-lg font-display whitespace-nowrap",
							children: "প্রাইমারি মাস্টার"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						className: "hidden lg:flex items-center gap-5 xl:gap-6 text-xs xl:text-sm font-medium text-emerald-100/85",
						"aria-label": "প্রধান নেভিগেশন",
						children: [PRIMARY_NAV_LINKS.map((item) => {
							const active = currentRoute === item.route;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => navigateAndClose(item.route),
								onMouseEnter: () => onPrefetch(item.route),
								className: `relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 rounded ${active ? "text-white font-semibold" : "text-emerald-100/80 hover:text-white"}`,
								children: [item.label, active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inset-x-0 -bottom-0.5 h-0.5 bg-emerald-400 rounded-full" })]
							}, item.route);
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							ref: dropdownRef,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setDesktopMoreOpen((v) => !v),
								"aria-expanded": desktopMoreOpen,
								className: `relative inline-flex items-center gap-1 py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 rounded ${isSecondaryRouteActive || desktopMoreOpen ? "text-white font-semibold" : "text-emerald-100/80 hover:text-white"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "সব সেবা" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
										className: `h-3.5 w-3.5 transition-transform duration-150 ${desktopMoreOpen ? "rotate-180" : ""}`,
										"aria-hidden": "true"
									}),
									isSecondaryRouteActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inset-x-0 -bottom-0.5 h-0.5 bg-emerald-400 rounded-full" })
								]
							}), desktopMoreOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute right-0 mt-3 w-72 rounded-2xl bg-white text-slate-900 shadow-2xl border border-stone-200 p-2 z-50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-0.5",
									children: MORE_SERVICES.filter((s) => s.route !== "monthly_fln").map((item) => {
										const Icon = item.icon;
										const active = currentRoute === item.route;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => navigateAndClose(item.route),
											onMouseEnter: () => onPrefetch(item.route),
											className: `w-full flex items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${active ? "bg-emerald-50 text-emerald-950" : "hover:bg-stone-50 text-slate-800"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
												className: "h-4 w-4 text-emerald-700 mt-0.5 shrink-0",
												"aria-hidden": "true"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "block text-xs font-bold leading-snug",
													children: item.label
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "block text-[11px] text-slate-500 truncate mt-0.5",
													children: item.desc
												})]
											})]
										}, item.route);
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "border-t border-stone-100 mt-1.5 pt-1.5 grid grid-cols-2 gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setDesktopMoreOpen(false);
											onOpenProfile();
										},
										className: "flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold text-slate-700 hover:bg-stone-100",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, {
											className: "h-3.5 w-3.5 text-emerald-700",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "শিক্ষক প্রোফাইল" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setDesktopMoreOpen(false);
											onOpenDesktop();
										},
										className: "flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold text-slate-700 hover:bg-stone-100",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Monitor, {
											className: "h-3.5 w-3.5 text-emerald-700",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "পিসি লিংক" })]
									})]
								})]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => navigateAndClose("notices"),
							onMouseEnter: () => onPrefetch("notices"),
							"aria-label": "অফিসিয়াল নোটিশ বোর্ড",
							title: "অফিসিয়াল নোটিশ বোর্ড",
							className: "relative flex h-10 w-10 items-center justify-center rounded-xl text-emerald-100 hover:bg-white/10 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "h-5 w-5" }), unreadNotices > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute top-1.5 right-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-amber-400 px-1 text-[10px] font-bold text-slate-950 tabular-nums ring-2 ring-[#0F2922]",
								children: toBanglaDigit(unreadNotices)
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onOpenBackup,
							className: "inline-flex h-10 items-center gap-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 px-3 sm:px-3.5 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, {
								className: "h-3.5 w-3.5 text-emerald-200 shrink-0",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ডাটা ব্যাকআপ" })]
						})]
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
			"aria-label": "মোবাইল নেভিগেশন",
			className: "no-print md:hidden fixed bottom-0 left-0 right-0 z-40 h-12 bg-white/95 backdrop-blur-md border-t border-stone-200 grid grid-cols-5 items-center px-1",
			children: [[
				{
					route: "home",
					label: "মূল পাতা",
					fullLabel: "মূল পাতা",
					icon: House
				},
				{
					route: "continuous_attendance",
					label: "হাজিরা",
					fullLabel: "ধারাবাহিক মূল্যায়ন হাজিরা",
					icon: UserCheck
				},
				{
					route: "evaluation",
					label: "মূল্যায়ন",
					fullLabel: "মূল্যায়ন, রেজাল্ট ও মার্কশিট",
					icon: ClipboardCheck
				},
				{
					route: "students",
					label: "শিক্ষার্থী",
					fullLabel: "শিক্ষার্থী প্রোফাইল ও আইডি",
					icon: Users
				}
			].map((tab) => {
				const Icon = tab.icon;
				const active = currentRoute === tab.route;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => navigateAndClose(tab.route),
					onTouchStart: () => onPrefetch(tab.route),
					"aria-label": tab.fullLabel,
					title: tab.fullLabel,
					className: `flex flex-col items-center justify-center h-full text-[10px] font-medium transition-colors whitespace-nowrap ${active ? "text-emerald-800 font-bold" : "text-slate-500 hover:text-slate-900"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
						className: "h-4 w-4 mb-0.5",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tab.label })]
				}, tab.route);
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => setMobileSheetOpen(true),
				"aria-label": "সব প্রশাসনিক সেবা",
				className: `flex flex-col items-center justify-center h-full text-[10px] font-medium transition-colors whitespace-nowrap ${mobileSheetOpen || MORE_SERVICES.some((s) => s.route === currentRoute) ? "text-emerald-800 font-bold" : "text-slate-500 hover:text-slate-900"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGrid, {
					className: "h-4 w-4 mb-0.5",
					"aria-hidden": "true"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "সব সেবা" })]
			})]
		}),
		mobileSheetOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "no-print md:hidden fixed inset-0 z-50 flex items-end bg-slate-900/50 backdrop-blur-xs",
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "সকল প্রশাসনিক সেবা",
			onClick: (e) => {
				if (e.target === e.currentTarget) setMobileSheetOpen(false);
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full rounded-t-3xl bg-white p-4 pb-6 shadow-2xl border-t border-stone-200 max-h-[85vh] overflow-y-auto space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-1.5 bg-stone-300 rounded-full mx-auto" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between px-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base font-bold text-slate-900",
							children: "সকল প্রশাসনিক সেবা ও টুলস"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setMobileSheetOpen(false),
							"aria-label": "বন্ধ করুন",
							className: "flex h-9 w-9 items-center justify-center rounded-xl text-slate-400 hover:bg-stone-100 hover:text-slate-700",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 gap-2.5",
						children: MORE_SERVICES.map((item) => {
							const Icon = item.icon;
							const active = currentRoute === item.route;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => navigateAndClose(item.route),
								className: `min-h-[64px] rounded-2xl border p-3 text-left flex items-start gap-2.5 transition-colors ${active ? "border-emerald-700 bg-emerald-50/70" : "border-stone-200 bg-white hover:bg-stone-50"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
									className: "h-4 w-4 text-emerald-700 mt-0.5 shrink-0",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-xs font-bold text-slate-900 leading-tight",
										children: item.label
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-[10px] text-slate-500 line-clamp-1 mt-0.5",
										children: item.desc
									})]
								})]
							}, item.route);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border-t border-stone-100 pt-3 grid grid-cols-3 gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setMobileSheetOpen(false);
									onOpenProfile();
								},
								className: "min-h-[44px] rounded-xl border border-stone-200 bg-stone-50 px-2 py-2 text-xs font-semibold text-slate-800 flex items-center justify-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, {
									className: "h-3.5 w-3.5 text-emerald-700",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "প্রোফাইল" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setMobileSheetOpen(false);
									onOpenBackup();
								},
								className: "min-h-[44px] rounded-xl bg-[#102A23] px-2 py-2 text-xs font-semibold text-white flex items-center justify-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, {
									className: "h-3.5 w-3.5 text-emerald-300",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ব্যাকআপ" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setMobileSheetOpen(false);
									onOpenDesktop();
								},
								className: "min-h-[44px] rounded-xl border border-stone-200 bg-stone-50 px-2 py-2 text-xs font-semibold text-slate-800 flex items-center justify-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Monitor, {
									className: "h-3.5 w-3.5 text-emerald-700",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "পিসি লিংক" })]
							})
						]
					})
				]
			})
		})
	] });
};
// src/hooks/useOnlineStatus.ts
function useOnlineStatus() {
	const [isOnline, setIsOnline] = (0, import_react.useState)(typeof navigator !== "undefined" ? navigator.onLine : true);
	(0, import_react.useEffect)(() => {
		const handleOnline = () => setIsOnline(true);
		const handleOffline = () => setIsOnline(false);
		window.addEventListener("online", handleOnline);
		window.addEventListener("offline", handleOffline);
		return () => {
			window.removeEventListener("online", handleOnline);
			window.removeEventListener("offline", handleOffline);
		};
	}, []);
	return isOnline;
}
// src/data/curriculum.ts
var CLASS_LEVELS = [
	"প্রাক-প্রাথমিক",
	"প্রথম শ্রেণি",
	"দ্বিতীয় শ্রেণি",
	"তৃতীয় শ্রেণি",
	"চতুর্থ শ্রেণি",
	"পঞ্চম শ্রেণি"
];
var SUBJECTS_BY_CLASS = {
	"প্রাক-প্রাথমিক": [
		"আমার বই",
		"এসো লিখতে শিখি (অনুশীলন খাতা)",
		"ছড়া, গল্প ও খেলা নির্দেশিকা"
	],
	"প্রথম শ্রেণি": [
		"আমার বাংলা বই",
		"English for Today",
		"প্রাথমিক গণিত"
	],
	"দ্বিতীয় শ্রেণি": [
		"আমার বাংলা বই",
		"English for Today",
		"প্রাথমিক গণিত"
	],
	"তৃতীয় শ্রেণি": [
		"আমার বাংলা বই",
		"English for Today",
		"প্রাথমিক গণিত",
		"প্রাথমিক বিজ্ঞান",
		"বাংলাদেশ ও বিশ্বপরিচয়",
		"ধর্ম ও নৈতিক শিক্ষা"
	],
	"চতুর্থ শ্রেণি": [
		"আমার বাংলা বই",
		"English for Today",
		"প্রাথমিক গণিত",
		"প্রাথমিক বিজ্ঞান",
		"বাংলাদেশ ও বিশ্বপরিচয়",
		"ধর্ম ও নৈতিক শিক্ষা"
	],
	"পঞ্চম শ্রেণি": [
		"আমার বাংলা বই",
		"English for Today",
		"প্রাথমিক গণিত",
		"প্রাথমিক বিজ্ঞান",
		"বাংলাদেশ ও বিশ্বপরিচয়",
		"ধর্ম ও নৈতিক শিক্ষা"
	]
};
var DEFAULT_PROFILE = {
	name: "জুলফিকার রহমান",
	designation: "সহকারী শিক্ষক",
	school: "৮২ নং কোলা সরকারি প্রাথমিক বিদ্যালয়",
	villagePost: "কোলা, মাড়িয়ালা",
	upazila: "আশাশুনি",
	district: "সাতক্ষীরা",
	phone: "০১৭৬৭৭৯২২৪৯",
	emisCode: ""
};
var INITIAL_NOTICES = [
	{
		id: "n-1",
		title: "নতুন মাসিক FLN (১২ মাস) যাচাই ও ধারাবাহিক মূল্যায়ন হাজিরা খাতা আপডেট",
		category: "অ্যাপ আপডেট",
		date: "১৬ নভেম্বর, ২০২৬",
		summary: "শ্রেণিভিত্তিক দৈনিক মূল্যায়ন হাজিরা, ১২ মাসের FLN অগ্রগতি যাচাই ও A4 (Narrow Margin) প্রিন্ট/PDF যুক্ত হয়েছে।",
		body: "সকল সম্মানিত শিক্ষকবৃন্দের অবগতির জন্য জানানো যাচ্ছে যে, প্রাইমারি মাস্টার প্রশাসনিক পোর্টালে শ্রেণিভিত্তিক ধারাবাহিক মূল্যায়ন হাজিরা খাতা ও ১২ মাসের মাসিক FLN প্রতিবেদন টুলস যুক্ত করা হয়েছে। সকল দাপ্তরিক রিপোর্ট ও প্রতিবেদন A4 পেজে প্রিন্ট ও PDF সংরক্ষণ করা যাবে।",
		isImportant: true
	},
	{
		id: "n-2",
		title: "সরকারি প্রাথমিক বিদ্যালয় ২০২৬ বার্ষিক মূল্যায়ন সময়সূচি নির্দেশিকা",
		category: "অফিসিয়াল নোটিশ",
		date: "১০ নভেম্বর, ২০২৬",
		summary: "প্রাথমিক শিক্ষা অধিদপ্তর কর্তৃক প্রকাশিত প্রান্তিক ও বার্ষিক মূল্যায়নের নিয়মাবলি ও নম্বর বণ্টন।",
		body: "২০২৬ শিক্ষাবর্ষের বার্ষিক মূল্যায়ন কার্যক্রম সুষ্ঠুভাবে পরিচালনার জন্য ১ম থেকে ৫ম শ্রেণির ধারাবাহিক মূল্যায়ন রেকর্ড ও প্রান্তিক ফলাফল সংরক্ষণ করতে হবে। অ্যাপের \"মূল্যায়ন রেকর্ড\" মডিউল ব্যবহার করে সহজেই গ্রেডশিট ও মার্কশিট প্রিন্ট করা যাবে।",
		isImportant: true
	},
	{
		id: "n-3",
		title: "IPEMIS ও উপবৃত্তি (PESP) তথ্য হালনাগাদ সংক্রান্ত জরুরি নোটিশ",
		category: "অফিসিয়াল নোটিশ",
		date: "০৫ নভেম্বর, ২০২৬",
		summary: "নতুন ভর্তি ও শ্রেণি প্রমোশনকৃত শিক্ষার্থীদের তথ্য IPEMIS পোর্টালে সংরক্ষণের নির্দেশনা।",
		body: "সকল প্রধান শিক্ষক ও সহকারী শিক্ষকদের অনুরোধ করা যাচ্ছে, শিক্ষার্থীদের জন্মনিবন্ধন ও অভিভাবকের মোবাইল নম্বর যাচাই করে বিদ্যালয়ের রেজিস্টারে সংরক্ষণ করতে। \"শিক্ষার্থীর তথ্য\" অপশন থেকে শ্রেণিভিত্তিক ডেটা A4 প্রিন্ট করে নিতে পারবেন।"
	},
	{
		id: "n-4",
		title: "শিক্ষক প্রশিক্ষণ ও দাপ্তরিক আইসিটি কার্যক্রম নির্দেশনা",
		category: "প্রশিক্ষণ বিজ্ঞপ্তি",
		date: "২৮ অক্টোবর, ২০২৬",
		summary: "বিদ্যালয়ের ডিজিটাল নথি ব্যবস্থাপনা ও মুক্তপাঠ অনলাইন কোর্স সম্পন্ন করার আহ্বান।",
		body: "বিদ্যালয়ের প্রশাসনিক কাজ ও ই-পোর্টাল দক্ষতার সাথে পরিচালনার জন্য \"বিদ্যালয় পোর্টাল\" মেনু থেকে সরকারি পোর্টাল ও মুক্তপাঠের কোর্সগুলোতে অংশগ্রহণের জন্য পরামর্শ দেওয়া হলো।"
	}
];
var OFFICIAL_PORTALS = [
	{
		name: "IPEMIS (প্রাথমিক শিক্ষা)",
		url: "https://ipemis.dpe.gov.bd/",
		description: "শিক্ষক, শিক্ষার্থী ও বিদ্যালয়ের কেন্দ্রীয় তথ্য ব্যবস্থাপনা পোর্টাল",
		badge: "কেন্দ্রীয় ডাটাবেস"
	},
	{
		name: "উপবৃত্তি পোর্টাল (PESP)",
		url: "https://pesp.finance.gov.bd/",
		description: "প্রাথমিক শিক্ষা উপবৃত্তি কার্যক্রম ও পেমেন্ট যাচাইকরণ",
		badge: "উপবৃত্তি সেবা"
	},
	{
		name: "মুক্তপাঠ (Muktopaath)",
		url: "https://muktopaath.gov.bd/",
		description: "সরকারি ই-লার্নিং ও শিক্ষক প্রশিক্ষণ সার্টিফিকেট প্ল্যাটফর্ম",
		badge: "অনলাইন প্রশিক্ষণ"
	},
	{
		name: "প্রাথমিক শিক্ষা অধিদপ্তর (DPE)",
		url: "https://www.dpe.gov.bd/",
		description: "অফিস আদেশ, প্রজ্ঞাপন, নিয়োগ ও বার্ষিক ছুটির তালিকা",
		badge: "অফিসিয়াল ওয়েবসাইট"
	},
	{
		name: "জাতীয় শিক্ষাক্রম ও পাঠ্যপুস্তক বোর্ড (NCTB)",
		url: "https://www.nctb.gov.bd/",
		description: "প্রাথমিক স্তরের অফিসিয়াল শিক্ষাক্রম ও মূল্যায়ন নির্দেশিকা",
		badge: "নির্দেশিকা পোর্টাল"
	},
	{
		name: "শিক্ষক বাতায়ন (Teachers Portal)",
		url: "https://www.teachers.gov.bd/",
		description: "শিক্ষক নিবন্ধন, প্রশিক্ষণ আপডেট ও দাপ্তরিক তথ্য",
		badge: "শিক্ষক পোর্টাল"
	}
];
var HOLIDAYS_2026 = [
	{
		sl: "১",
		occasion: "শহীদ দিবস ও আন্তর্জাতিক মাতৃভাষা দিবস",
		date: "২১ ফেব্রুয়ারি, ২০২৬",
		days: "১ দিন"
	},
	{
		sl: "২",
		occasion: "পবিত্র শবে বরাত ও রমজান/ঈদ-উল-ফিতর অবকাশ",
		date: "০৪ মার্চ – ২৫ মার্চ, ২০২৬",
		days: "১৯ দিন"
	},
	{
		sl: "৩",
		occasion: "স্বাধীনতা ও জাতীয় দিবস",
		date: "২৬ মার্চ, ২০২৬",
		days: "১ দিন"
	},
	{
		sl: "৪",
		occasion: "বাংলা নববর্ষ (পহেলা বৈশাখ)",
		date: "১৪ এপ্রিল, ২০২৬",
		days: "১ দিন"
	},
	{
		sl: "৫",
		occasion: "মে দিবস ও বুদ্ধ পূর্ণিমা",
		date: "০১ মে – ০২ মে, ২০২৬",
		days: "২ দিন"
	},
	{
		sl: "৬",
		occasion: "গ্রীষ্মকালীন অবকাশ ও পবিত্র ঈদ-উল-আযহা",
		date: "২৪ মে – ০৬ জুন, ২০২৬",
		days: "১২ দিন"
	},
	{
		sl: "৭",
		occasion: "পবিত্র আশুরা ও জন্মাষ্টমী",
		date: "২৬ জুন ও ০৪ সেপ্টেম্বর, ২০২৬",
		days: "২ দিন"
	},
	{
		sl: "৮",
		occasion: "শরৎকালীন অবকাশ ও শারদীয় দুর্গাপূজা",
		date: "১৮ অক্টোবর – ২২ অক্টোবর, ২০২৬",
		days: "৫ দিন"
	},
	{
		sl: "৯",
		occasion: "বিজয় দিবস, যিশু খ্রিস্টের জন্মদিন ও শীতকালীন অবকাশ",
		date: "১৬ ডিসেম্বর – ২৯ ডিসেম্বর, ২০২৬",
		days: "১১ দিন"
	}
];
// src/data/featureSettings.ts
var DEFAULT_FEATURE_SETTINGS = {
	showNoticeTicker: true,
	tickerLabel: "জরুরি নোটিশ",
	showHeroVisual: false,
	showDeveloperSpotlight: true,
	apkDownloadUrl: "",
	enabledModules: {
		students: true,
		continuous_attendance: true,
		evaluation: true,
		monthly_fln: true,
		school_routine: true,
		applications: true,
		certificates: true,
		school_portal: true
	}
};
// src/utils/phoneStorage.ts
var DB_NAME = "PrimaryTeacherOfflineDB";
var DB_VERSION = 1;
var KV_STORE = "kv";
var HANDLE_STORE = "handles";
var FOLDER_HANDLE_KEY = "phone_backup_dir";
var FILE_BACKUP_NAME = "primary-teacher-offline-backup.json";
var LAST_BACKUP_STORAGE_KEY = "last_backup_at";
var APP_STORAGE_KEYS = [
	"teacher_profile_data",
	"app_notices_v1",
	"app_feature_settings_v1",
	"last_seen_notices_count",
	"students_list_v1",
	"evaluation_records_v1",
	"monthly_fln_records_v1",
	"custom_portals_v1",
	"print_preferences_v1",
	"app_print_preferences_v1",
	"continuous_attendance_records_v1",
	"school_routine_data_v1",
	"school_portal_data_v1",
	LAST_BACKUP_STORAGE_KEY
];
var LEGACY_REMOVED_KEYS = [
	"teacher_forum_v1",
	"custom_lesson_plans_v1",
	"custom_lesson_plans_deleted_v1",
	"custom_questions_v1",
	"custom_questions_deleted_v1",
	"custom_book_notes_v1",
	"edu_videos_v1",
	"nctb_completed_parts_v1",
	"datewise_lp_overrides_v1",
	"annual_lp_selected_year_v1",
	"lesson_reminder_prefs_v1",
	"last_seen_lesson_reminder_date_v1",
	"custom_daily_stories_v1",
	"read_daily_stories_v1",
	"cocurricular_progress_v1",
	"school_club_members_v1",
	"school_club_activity_logs_v1",
	"english_learning_learned_v1",
	"pm_active_sync_uid",
	"annual_lp_seeded_v3",
	"lp_sessions_4435_compacted_v1",
	"rich_qb_seeded_v4",
	"rich_qb_compacted_v5"
];
function openOfflineDB() {
	return new Promise((resolve, reject) => {
		if (typeof indexedDB === "undefined") {
			reject(/* @__PURE__ */ new Error("IndexedDB unavailable"));
			return;
		}
		const req = indexedDB.open(DB_NAME, DB_VERSION);
		req.onupgradeneeded = () => {
			const db = req.result;
			if (!db.objectStoreNames.contains(KV_STORE)) db.createObjectStore(KV_STORE, { keyPath: "key" });
			if (!db.objectStoreNames.contains(HANDLE_STORE)) db.createObjectStore(HANDLE_STORE, { keyPath: "id" });
		};
		req.onsuccess = () => resolve(req.result);
		req.onerror = () => reject(req.error || /* @__PURE__ */ new Error("Failed to open IndexedDB"));
	});
}
async function idbSetItem(key, rawJson) {
	try {
		const db = await openOfflineDB();
		await new Promise((resolve, reject) => {
			const tx = db.transaction(KV_STORE, "readwrite");
			tx.objectStore(KV_STORE).put({
				key,
				value: rawJson,
				updatedAt: Date.now()
			});
			tx.oncomplete = () => resolve();
			tx.onerror = () => reject(tx.error);
		});
		db.close();
	} catch {}
}
async function idbDeleteItems(keys) {
	try {
		const db = await openOfflineDB();
		await new Promise((resolve, reject) => {
			const tx = db.transaction(KV_STORE, "readwrite");
			const store = tx.objectStore(KV_STORE);
			for (const k of keys) store.delete(k);
			tx.oncomplete = () => resolve();
			tx.onerror = () => reject(tx.error);
		});
		db.close();
	} catch {}
}
async function idbGetAllItems() {
	try {
		const db = await openOfflineDB();
		const records = await new Promise((resolve, reject) => {
			const req = db.transaction(KV_STORE, "readonly").objectStore(KV_STORE).getAll();
			req.onsuccess = () => resolve(req.result || []);
			req.onerror = () => reject(req.error);
		});
		db.close();
		const map = {};
		for (const r of records) if (r && typeof r.key === "string" && typeof r.value === "string") map[r.key] = r.value;
		return map;
	} catch {
		return {};
	}
}
async function saveFolderHandle(handle) {
	try {
		const db = await openOfflineDB();
		await new Promise((resolve, reject) => {
			const tx = db.transaction(HANDLE_STORE, "readwrite");
			const store = tx.objectStore(HANDLE_STORE);
			if (handle) store.put({
				id: FOLDER_HANDLE_KEY,
				handle
			});
			else store.delete(FOLDER_HANDLE_KEY);
			tx.oncomplete = () => resolve();
			tx.onerror = () => reject(tx.error);
		});
		db.close();
	} catch {}
}
async function getSavedFolderHandle() {
	try {
		const db = await openOfflineDB();
		const record = await new Promise((resolve, reject) => {
			const req = db.transaction(HANDLE_STORE, "readonly").objectStore(HANDLE_STORE).get(FOLDER_HANDLE_KEY);
			req.onsuccess = () => resolve(req.result);
			req.onerror = () => reject(req.error);
		});
		db.close();
		return record?.handle || null;
	} catch {
		return null;
	}
}
/**
* Hydrates localStorage from IndexedDB on boot and ensures any existing
* localStorage keys are mirrored into IndexedDB (phone default storage).
*/
async function hydratePhoneStorage() {
	if (typeof window === "undefined") return;
	try {
		if (navigator.storage?.persist) {
			if (!await navigator.storage.persisted()) await navigator.storage.persist();
		}
	} catch {}
	const idbItems = await idbGetAllItems();
	for (const [key, value] of Object.entries(idbItems)) {
		if (key.startsWith("user_vault::")) continue;
		try {
			if (window.localStorage.getItem(key) === null) {
				window.localStorage.setItem(key, value);
				window.dispatchEvent(new CustomEvent("local-storage-sync", { detail: { key } }));
			}
		} catch {}
	}
	for (const key of APP_STORAGE_KEYS) try {
		const raw = window.localStorage.getItem(key);
		if (raw !== null && idbItems[key] !== raw) await idbSetItem(key, raw);
	} catch {}
}
async function requestPersistentPhoneStorage() {
	try {
		if (navigator.storage?.persist) return await navigator.storage.persist();
	} catch {}
	return false;
}
async function getPhoneStorageStatus() {
	let persisted = false;
	let usageBytes = 0;
	let quotaBytes = 0;
	let indexedDbReady = typeof indexedDB !== "undefined";
	try {
		if (navigator.storage?.persisted) persisted = await navigator.storage.persisted();
		if (navigator.storage?.estimate) {
			const est = await navigator.storage.estimate();
			usageBytes = est.usage || 0;
			quotaBytes = est.quota || 0;
		}
	} catch {}
	const folderHandle = await getSavedFolderHandle();
	return {
		indexedDbReady,
		persisted,
		usageBytes,
		quotaBytes,
		linkedFolderName: folderHandle?.name || null,
		folderPickerSupported: typeof window !== "undefined" && "showDirectoryPicker" in window
	};
}
function safeReadJson$1(key) {
	try {
		const raw = window.localStorage.getItem(key);
		return raw ? JSON.parse(raw) : null;
	} catch {
		return null;
	}
}
function safeArrayCount(key) {
	const val = safeReadJson$1(key);
	return Array.isArray(val) ? val.length : 0;
}
function getLocalDatabaseSummary() {
	let totalSizeBytes = 0;
	let totalKeys = 0;
	if (typeof window !== "undefined") try {
		totalKeys = window.localStorage.length;
		for (let i = 0; i < window.localStorage.length; i++) {
			const k = window.localStorage.key(i);
			if (!k) continue;
			const v = window.localStorage.getItem(k) || "";
			totalSizeBytes += (k.length + v.length) * 2;
		}
	} catch {}
	const attendanceObj = safeReadJson$1("continuous_attendance_records_v1");
	const attendanceDays = attendanceObj && attendanceObj.days && typeof attendanceObj.days === "object" ? Object.keys(attendanceObj.days).length : 0;
	const lastBackupRaw = safeReadJson$1(LAST_BACKUP_STORAGE_KEY);
	return {
		students: safeArrayCount("students_list_v1"),
		evaluations: safeArrayCount("evaluation_records_v1"),
		notices: safeArrayCount("app_notices_v1"),
		attendanceDays,
		portals: safeArrayCount("custom_portals_v1"),
		flnRecords: safeArrayCount("monthly_fln_records_v1"),
		hasProfile: Boolean(safeReadJson$1("teacher_profile_data")),
		totalKeys,
		totalSizeBytes,
		lastBackupAt: typeof lastBackupRaw === "string" ? lastBackupRaw : null
	};
}
function collectFullOfflineBundle() {
	const rawLocalStorage = {};
	if (typeof window !== "undefined") try {
		for (let i = 0; i < window.localStorage.length; i++) {
			const key = window.localStorage.key(i);
			if (!key) continue;
			const val = window.localStorage.getItem(key);
			if (val !== null) rawLocalStorage[key] = val;
		}
	} catch {}
	return {
		app: "primary-teacher-assistant",
		exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
		version: 5,
		profile: safeReadJson$1("teacher_profile_data"),
		notices: safeReadJson$1("app_notices_v1"),
		featureSettings: safeReadJson$1("app_feature_settings_v1"),
		seenNoticesCount: safeReadJson$1("last_seen_notices_count"),
		students: safeReadJson$1("students_list_v1"),
		evaluations: safeReadJson$1("evaluation_records_v1"),
		flnRecords: safeReadJson$1("monthly_fln_records_v1"),
		portals: safeReadJson$1("custom_portals_v1"),
		continuousAttendance: safeReadJson$1("continuous_attendance_records_v1"),
		schoolRoutine: safeReadJson$1("school_routine_data_v1"),
		schoolPortal: safeReadJson$1("school_portal_data_v1"),
		rawLocalStorage
	};
}
async function downloadFullDatabaseBackup() {
	const nowIso = (/* @__PURE__ */ new Date()).toISOString();
	try {
		const serialized = JSON.stringify(nowIso);
		window.localStorage.setItem(LAST_BACKUP_STORAGE_KEY, serialized);
		await idbSetItem(LAST_BACKUP_STORAGE_KEY, serialized);
		window.dispatchEvent(new CustomEvent("local-storage-sync", { detail: { key: LAST_BACKUP_STORAGE_KEY } }));
	} catch {}
	const filename = `teacher-assistant-backup-${nowIso.slice(0, 10)}.json`;
	downloadJsonFile(collectFullOfflineBundle(), filename);
	await syncAllKeysToIndexedDB();
	return filename;
}
function inspectBackupFile(rawText) {
	const parsed = JSON.parse(rawText);
	if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("Invalid JSON backup object");
	if (!("profile" in parsed || "students" in parsed || "notices" in parsed || "flnRecords" in parsed || "evaluations" in parsed || "rawLocalStorage" in parsed)) throw new Error("Not a valid Teacher Assistant backup file");
	const profileObj = parsed.profile && typeof parsed.profile === "object" ? parsed.profile : null;
	return {
		bundle: parsed,
		exportedAt: typeof parsed.exportedAt === "string" ? parsed.exportedAt : null,
		schoolName: typeof profileObj?.school === "string" ? profileObj.school : "নির্ধারিত নয়",
		teacherName: typeof profileObj?.name === "string" ? profileObj.name : "নির্ধারিত নয়",
		studentsCount: Array.isArray(parsed.students) ? parsed.students.length : 0,
		evaluationsCount: Array.isArray(parsed.evaluations) ? parsed.evaluations.length : 0,
		noticesCount: Array.isArray(parsed.notices) ? parsed.notices.length : 0
	};
}
async function restoreFullDatabaseBundle(parsed) {
	const restoredKeys = /* @__PURE__ */ new Set();
	const writeKey = (key, value, alreadyRaw = false) => {
		try {
			const serialized = alreadyRaw ? String(value) : JSON.stringify(value);
			window.localStorage.setItem(key, serialized);
			restoredKeys.add(key);
		} catch {}
	};
	if (parsed.rawLocalStorage && typeof parsed.rawLocalStorage === "object") {
		for (const [k, v] of Object.entries(parsed.rawLocalStorage)) if (typeof v === "string") writeKey(k, v, true);
	}
	if (parsed.profile && typeof parsed.profile === "object") writeKey("teacher_profile_data", parsed.profile);
	if (Array.isArray(parsed.notices)) writeKey("app_notices_v1", parsed.notices);
	if (parsed.featureSettings && typeof parsed.featureSettings === "object") writeKey("app_feature_settings_v1", parsed.featureSettings);
	if (typeof parsed.seenNoticesCount === "number") writeKey("last_seen_notices_count", parsed.seenNoticesCount);
	if (Array.isArray(parsed.students)) writeKey("students_list_v1", parsed.students);
	if (Array.isArray(parsed.evaluations)) writeKey("evaluation_records_v1", parsed.evaluations);
	if (Array.isArray(parsed.flnRecords)) writeKey("monthly_fln_records_v1", parsed.flnRecords);
	if (Array.isArray(parsed.portals)) writeKey("custom_portals_v1", parsed.portals);
	if (parsed.continuousAttendance && typeof parsed.continuousAttendance === "object") writeKey("continuous_attendance_records_v1", parsed.continuousAttendance);
	if (parsed.schoolRoutine && typeof parsed.schoolRoutine === "object") writeKey("school_routine_data_v1", parsed.schoolRoutine);
	if (parsed.schoolPortal && typeof parsed.schoolPortal === "object") writeKey("school_portal_data_v1", parsed.schoolPortal);
	for (const key of restoredKeys) try {
		const raw = window.localStorage.getItem(key);
		if (raw !== null) await idbSetItem(key, raw);
		window.dispatchEvent(new CustomEvent("local-storage-sync", { detail: { key } }));
	} catch {}
	await migrateOfflineWorkspaceData();
	await syncAllKeysToIndexedDB();
}
var OBSOLETE_NOTICE_KEYWORDS = [
	"পাঠ পরিকল্পনা",
	"প্রশ্ন ব্যাংক",
	"প্রশ্ন সাজেশন",
	"প্রশ্নপত্র",
	"দৈনিক গল্প",
	"গল্প ও সৃজনশীল",
	"সহপাঠ্যক্রম",
	"ক্লাব কার্যক্রম",
	"পাঠ্যবই নোট",
	"ইংরেজি শিখি",
	"ভিডিও ক্লাস",
	"ক্লাউড",
	"ড্যাশবোর্ড",
	"v2.6",
	"v3."
];
function isObsoleteNotice(notice) {
	const combined = `${notice.title || ""} ${notice.summary || ""} ${notice.body || ""}`;
	if (OBSOLETE_NOTICE_KEYWORDS.some((kw) => combined.includes(kw))) return true;
	const dateText = notice.date || "";
	return dateText.includes("২০২৪") || dateText.includes("২০২৫");
}
function writeMigratedKey(key, value) {
	const serialized = JSON.stringify(value);
	try {
		window.localStorage.setItem(key, serialized);
	} catch {}
	idbSetItem(key, serialized);
	window.dispatchEvent(new CustomEvent("local-storage-sync", { detail: { key } }));
}
async function migrateOfflineWorkspaceData() {
	if (typeof window === "undefined") return;
	for (const oldKey of LEGACY_REMOVED_KEYS) try {
		window.localStorage.removeItem(oldKey);
	} catch {}
	await idbDeleteItems([...LEGACY_REMOVED_KEYS]).catch(() => {});
	const rawFeatures = safeReadJson$1("app_feature_settings_v1");
	if (rawFeatures && typeof rawFeatures === "object" && !Array.isArray(rawFeatures)) {
		const parsed = rawFeatures;
		const rawEnabled = parsed.enabledModules && typeof parsed.enabledModules === "object" ? parsed.enabledModules : {};
		const validKeys = Object.keys(DEFAULT_FEATURE_SETTINGS.enabledModules);
		const cleanedModules = { ...DEFAULT_FEATURE_SETTINGS.enabledModules };
		let changed = false;
		for (const k of validKeys) if (typeof rawEnabled[k] === "boolean") cleanedModules[k] = rawEnabled[k];
		else changed = true;
		for (const existingKey of Object.keys(rawEnabled)) if (!(existingKey in DEFAULT_FEATURE_SETTINGS.enabledModules)) changed = true;
		if (parsed.showHeroVisual !== false) changed = true;
		if (changed) writeMigratedKey("app_feature_settings_v1", {
			showNoticeTicker: parsed.showNoticeTicker !== false,
			tickerLabel: typeof parsed.tickerLabel === "string" && parsed.tickerLabel.trim() ? parsed.tickerLabel : DEFAULT_FEATURE_SETTINGS.tickerLabel,
			showHeroVisual: false,
			showDeveloperSpotlight: parsed.showDeveloperSpotlight !== false,
			apkDownloadUrl: typeof parsed.apkDownloadUrl === "string" ? parsed.apkDownloadUrl : "",
			enabledModules: cleanedModules
		});
	}
	const rawNotices = safeReadJson$1("app_notices_v1");
	if (Array.isArray(rawNotices)) {
		const seedById = new Map(INITIAL_NOTICES.map((n) => [n.id, n]));
		let changed = false;
		const nextNotices = [];
		for (const item of rawNotices) {
			if (!item || typeof item !== "object") {
				changed = true;
				continue;
			}
			const notice = item;
			const seedMatch = seedById.get(notice.id);
			if (seedMatch) {
				if (isObsoleteNotice(notice) && notice.title !== seedMatch.title) {
					changed = true;
					nextNotices.push(seedMatch);
				} else nextNotices.push(notice);
			} else if (isObsoleteNotice(notice)) changed = true;
			else nextNotices.push(notice);
		}
		if (changed) {
			const presentIds = new Set(nextNotices.map((n) => n.id));
			for (const seed of INITIAL_NOTICES) if (!presentIds.has(seed.id)) nextNotices.push(seed);
			writeMigratedKey("app_notices_v1", nextNotices);
		}
	}
	const rawProfile = safeReadJson$1("teacher_profile_data");
	if (rawProfile && typeof rawProfile === "object" && !Array.isArray(rawProfile)) {
		const prof = rawProfile;
		if ((prof.name || "").includes("আখতার হোসেন") || prof.school === "আদর্শ সরকারি প্রাথমিক বিদ্যালয়" || prof.upazila === "সেনবাগ" || prof.district === "নোয়াখালী" || prof.phone === "01700000000") writeMigratedKey("teacher_profile_data", DEFAULT_PROFILE);
		else if (!prof.villagePost) writeMigratedKey("teacher_profile_data", {
			...DEFAULT_PROFILE,
			...prof,
			villagePost: DEFAULT_PROFILE.villagePost
		});
	}
}
async function writeBundleToDirectoryHandle(dirHandle) {
	try {
		if (dirHandle.queryPermission) {
			let perm = await dirHandle.queryPermission({ mode: "readwrite" });
			if (perm !== "granted" && dirHandle.requestPermission) perm = await dirHandle.requestPermission({ mode: "readwrite" });
			if (perm !== "granted") return false;
		}
		const writable = await (await dirHandle.getFileHandle(FILE_BACKUP_NAME, { create: true })).createWritable();
		await writable.write(JSON.stringify(collectFullOfflineBundle(), null, 2));
		await writable.close();
		return true;
	} catch {
		return false;
	}
}
/**
* Links a real folder on the phone/computer storage (via File System Access API)
* and saves the offline database file there; if unavailable (e.g., iOS or iframe),
* seamlessly saves to the device's default Downloads folder.
*/
async function saveToPhoneDefaultFolder() {
	const win = window;
	if (typeof win.showDirectoryPicker === "function") try {
		const dirHandle = await win.showDirectoryPicker({
			mode: "readwrite",
			startIn: "documents"
		});
		await saveFolderHandle(dirHandle);
		if (await writeBundleToDirectoryHandle(dirHandle)) return {
			mode: "folder",
			folderName: dirHandle.name
		};
	} catch (err) {
		if ((err instanceof Error ? err.name : "") === "AbortError") throw err;
	}
	downloadJsonFile(collectFullOfflineBundle(), `shikkhok-app-phone-backup-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.json`);
	return { mode: "download" };
}
async function syncAllKeysToIndexedDB() {
	for (const key of APP_STORAGE_KEYS) try {
		const raw = window.localStorage.getItem(key);
		if (raw !== null) await idbSetItem(key, raw);
	} catch {}
}
function formatStorageBytes(bytes) {
	if (!bytes || bytes <= 0) return "০ KB";
	if (bytes < 1024) return `${bytes} B`;
	if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`;
	if (bytes < 1073741824) return `${(bytes / 1048576).toFixed(2)} MB`;
	return `${(bytes / 1073741824).toFixed(2)} GB`;
}
// src/components/HomeDashboard.tsx
var WORKSPACE_MODULES = [
	{
		route: "continuous_attendance",
		managedKey: "continuous_attendance",
		title: "ধারাবাহিক মূল্যায়ন হাজিরা",
		subtitle: "দৈনিক হাজিরা, PI যাচাই, বাড়ির কাজ ও ৮৫% উপস্থিতি রেজিস্টার",
		category: "শিক্ষার্থী ও হাজিরা",
		icon: UserCheck,
		toneClass: "bg-emerald-50 text-emerald-800 border-emerald-200/80"
	},
	{
		route: "evaluation",
		managedKey: "evaluation",
		title: "মূল্যায়ন, রেজাল্ট ও মার্কশিট",
		subtitle: "২০২৬ NCTB ধারাবাহিক ও সামষ্টিক নম্বর, মেধাক্রম ও প্রমোশন",
		category: "মূল্যায়ন ও রিপোর্ট",
		icon: ClipboardCheck,
		toneClass: "bg-rose-50 text-rose-800 border-rose-200/80"
	},
	{
		route: "monthly_fln",
		managedKey: "monthly_fln",
		title: "মাসিক FLN যাচাই (১২ মাস)",
		subtitle: "সকল শ্রেণির প্রান্তিক যোগ্যতা যাচাই, ম্যাট্রিক্স ও প্রতিবেদন",
		category: "মূল্যায়ন ও রিপোর্ট",
		icon: ClipboardList,
		toneClass: "bg-amber-50 text-amber-900 border-amber-200/80"
	},
	{
		route: "students",
		managedKey: "students",
		title: "শিক্ষার্থীর তথ্য, আইডি ও প্রবেশপত্র",
		subtitle: "প্রোফাইল, আইডি কার্ড, প্রবেশপত্র, আসন বিন্যাস ও Excel আমদানি",
		category: "শিক্ষার্থী ও হাজিরা",
		icon: Users,
		toneClass: "bg-cyan-50 text-cyan-800 border-cyan-200/80"
	},
	{
		route: "school_routine",
		managedKey: "school_routine",
		title: "ক্লাস রুটিন ও শিক্ষাপঞ্জি",
		subtitle: "সাপ্তাহিক শ্রেণি রুটিন, পরীক্ষার সময়সূচি ও ২০২৬ ছুটির তালিকা",
		category: "দাপ্তরিক ও বিদ্যালয়",
		icon: CalendarDays,
		toneClass: "bg-orange-50 text-orange-900 border-orange-200/80"
	},
	{
		route: "applications",
		managedKey: "applications",
		title: "দাপ্তরিক রিপোর্ট ও আবেদন",
		subtitle: "শিশু জরিপ, হোম ভিজিট, FLN রিপোর্ট ও ছুটির আবেদনপত্র",
		category: "মূল্যায়ন ও রিপোর্ট",
		icon: FilePenLine,
		toneClass: "bg-sky-50 text-sky-800 border-sky-200/80"
	},
	{
		route: "certificates",
		managedKey: "certificates",
		title: "সনদ ও প্রত্যয়নপত্র (TC)",
		subtitle: "প্রশংসাপত্র, ছাড়পত্র (TC), অধ্যয়ন সনদ PDF ও Word",
		category: "দাপ্তরিক ও বিদ্যালয়",
		icon: Award,
		toneClass: "bg-stone-100 text-stone-800 border-stone-200/90"
	},
	{
		route: "school_portal",
		managedKey: "school_portal",
		title: "বিদ্যালয় পোর্টাল ও ভর্তি",
		subtitle: "অনলাইন ভর্তি, ফলাফল কর্নার, শিক্ষক-এসএমসি, গ্যালারি ও সরকারি লিংক",
		category: "দাপ্তরিক ও বিদ্যালয়",
		icon: Building2,
		toneClass: "bg-indigo-50 text-indigo-900 border-indigo-200/80"
	},
	{
		route: "notices",
		title: "অফিসিয়াল নোটিশ বোর্ড",
		subtitle: "বিদ্যালয়ের নোটিশ তৈরি, সংরক্ষণ ও A4 ফরম্যাটে প্রিন্ট",
		category: "দাপ্তরিক ও বিদ্যালয়",
		icon: Bell,
		toneClass: "bg-emerald-50 text-emerald-900 border-emerald-200/80"
	}
];
var CATEGORIES = [
	"সব",
	"শিক্ষার্থী ও হাজিরা",
	"মূল্যায়ন ও রিপোর্ট",
	"দাপ্তরিক ও বিদ্যালয়"
];
var WEEKDAY_NAMES_BN = [
	"রবিবার",
	"সোমবার",
	"মঙ্গলবার",
	"বুধবার",
	"বৃহস্পতিবার",
	"শুক্রবার",
	"শনিবার"
];
function safeReadJson(storageKey, fallback) {
	try {
		const raw = window.localStorage.getItem(storageKey);
		if (!raw) return fallback;
		return JSON.parse(raw);
	} catch {
		return fallback;
	}
}
var HomeDashboard = ({ profile, notices, featureSettings, onNavigate, onPrefetch, onOpenProfile, onOpenBackup, onOpenDesktop }) => {
	const isOnline = useOnlineStatus();
	const todayBangla = getFormattedBanglaDate();
	const todayIso = getLocalIsoDate();
	const [selectedCategory, setSelectedCategory] = (0, import_react.useState)("সব");
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [storageTick, setStorageTick] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		const onSync = () => setStorageTick((t) => t + 1);
		window.addEventListener("local-storage-sync", onSync);
		return () => window.removeEventListener("local-storage-sync", onSync);
	}, []);
	const activeNotices = (0, import_react.useMemo)(() => Array.isArray(notices) ? notices.filter((n) => n && n.isActive !== false) : [], [notices]);
	const latestNotice = activeNotices[0] || null;
	const liveInsights = (0, import_react.useMemo)(() => {
		const studentsRaw = safeReadJson("students_list_v1", []);
		const evalRaw = safeReadJson("evaluation_records_v1", []);
		const flnRaw = safeReadJson("monthly_fln_records_v1", []);
		const attStore = safeReadJson("continuous_attendance_records_v1", { days: {} });
		const routineStore = safeReadJson("school_routine_data_v1", {});
		const portalStore = safeReadJson("school_portal_data_v1", {});
		const lastBackupAt = window.localStorage.getItem(LAST_BACKUP_STORAGE_KEY);
		let todayPresent = 0;
		let todayMarked = 0;
		const daysMap = attStore?.days || {};
		Object.values(daysMap).forEach((dayRec) => {
			if (dayRec?.date === todayIso && !dayRec.isHoliday && dayRec.entries) Object.values(dayRec.entries).forEach((entry) => {
				if (entry?.status === "P" || entry?.status === "L") {
					todayPresent += 1;
					todayMarked += 1;
				} else if (entry?.status === "A") todayMarked += 1;
			});
		});
		const todayWeekday = WEEKDAY_NAMES_BN[(/* @__PURE__ */ new Date()).getDay()];
		const todayRoutineSlots = Array.isArray(routineStore.classSlots) ? routineStore.classSlots.filter((s) => s.day === todayWeekday).slice(0, 4) : [];
		const nextHoliday = Array.isArray(routineStore.holidays) ? routineStore.holidays[0] || null : null;
		const pendingAdmissions = Array.isArray(portalStore.admissions) ? portalStore.admissions.filter((a) => a?.status === "অপেক্ষমাণ").length : 0;
		return {
			studentsCount: Array.isArray(studentsRaw) ? studentsRaw.length : 0,
			evaluationsCount: Array.isArray(evalRaw) ? evalRaw.length : 0,
			flnCount: Array.isArray(flnRaw) ? flnRaw.length : 0,
			todayPresent,
			todayMarked,
			todayWeekday,
			todayRoutineSlots,
			assemblyTime: routineStore.assemblyTime || "০৯:০০ – ০৯:৩০",
			nextHoliday,
			pendingAdmissions,
			lastBackupAt
		};
	}, [todayIso, storageTick]);
	const visibleModules = (0, import_react.useMemo)(() => {
		const q = searchQuery.trim().toLowerCase();
		const enabledModules = featureSettings?.enabledModules || {};
		return WORKSPACE_MODULES.filter((mod) => {
			if (mod.managedKey && enabledModules[mod.managedKey] === false) return false;
			const matchesCat = selectedCategory === "সব" || mod.category === selectedCategory;
			const matchesSearch = !q || mod.title.toLowerCase().includes(q) || mod.subtitle.toLowerCase().includes(q) || mod.category.toLowerCase().includes(q);
			return matchesCat && matchesSearch;
		});
	}, [
		featureSettings?.enabledModules,
		selectedCategory,
		searchQuery
	]);
	const formattedLastBackup = (0, import_react.useMemo)(() => {
		if (!liveInsights.lastBackupAt) return "এখনো নেওয়া হয়নি";
		try {
			return new Date(liveInsights.lastBackupAt).toLocaleDateString("bn-BD", {
				day: "numeric",
				month: "short",
				year: "numeric"
			});
		} catch {
			return "সংরক্ষিত";
		}
	}, [liveInsights.lastBackupAt]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-7xl px-4 sm:px-6 pt-5 pb-20 md:pb-12 space-y-7",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				"aria-label": "প্রশাসনিক কর্মক্ষেত্র ও বিদ্যালয় সারসংক্ষেপ",
				className: "grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-8 rounded-3xl bg-[#102A23] text-white p-6 sm:p-8 flex flex-col justify-between gap-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-emerald-200/85",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: todayBangla }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									children: "·"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									profile.upazila || "আশাশুনি",
									", ",
									profile.district || "সাতক্ষীরা"
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									children: "·"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isOnline ? "সম্পূর্ণ অফলাইন অ্যাপ · ডিভাইসে সংরক্ষিত" : "অফলাইন মোড · ইন্টারনেট ছাড়াই সক্রিয়" })
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-3 sm:gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start sm:items-center gap-3.5 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: GOVT_MONOGRAM_SRC,
									alt: "গণপ্রজাতন্ত্রী বাংলাদেশ সরকার মনোগ্রাম",
									className: "h-14 w-14 sm:h-16 sm:w-16 rounded-full object-contain ring-2 ring-amber-300/50 bg-white p-0.5 shrink-0"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
											className: "text-xl sm:text-3xl font-bold tracking-tight text-white leading-snug",
											children: profile.name || "জুলফিকার রহমান"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs sm:text-sm text-emerald-100/90 mt-1 leading-relaxed",
											children: [
												profile.designation || "সহকারী শিক্ষক",
												" ·",
												" ",
												profile.school || "৮২ নং কোলা সরকারি প্রাথমিক বিদ্যালয়"
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-emerald-200/75 mt-1 tabular-nums",
											children: [
												profile.villagePost || "কোলা, মাড়িয়ালা",
												" · মোবাইল:",
												" ",
												profile.phone || "০১৭৬৭৭৯২২৪৯",
												profile.emisCode ? ` · EMIS: ${profile.emisCode}` : ""
											]
										})
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: DPE_LOGO_SRC,
								alt: "প্রাথমিক শিক্ষা অধিদপ্তর লোগো",
								className: "h-14 w-14 sm:h-16 sm:w-16 rounded-xl object-contain ring-2 ring-emerald-300/40 bg-white p-0.5 shrink-0"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border-t border-white/15 pt-5 flex flex-wrap items-center gap-2.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onNavigate("continuous_attendance"),
								onMouseEnter: () => onPrefetch("continuous_attendance"),
								className: "inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-500 transition-colors whitespace-nowrap shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, {
									className: "h-4 w-4",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "আজকের হাজিরা নিন" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: onOpenProfile,
								className: "inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white/10 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-white/20 transition-colors whitespace-nowrap shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "তথ্য সম্পাদনা" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onOpenBackup,
								className: "inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white/10 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-white/20 transition-colors whitespace-nowrap shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, {
									className: "h-4 w-4 text-emerald-300",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ব্যাকআপ ও রিস্টোর" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onOpenDesktop,
								className: "inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white/10 px-3.5 py-2 text-xs sm:text-sm font-semibold text-emerald-100 hover:bg-white/20 transition-colors whitespace-nowrap shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Monitor, {
									className: "h-4 w-4 text-emerald-300",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "পিসি লিংক" })]
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-4 rounded-3xl bg-white border border-stone-200/90 p-5 sm:p-6 flex flex-col justify-between gap-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm font-bold text-slate-900",
								children: "বিদ্যালয়ের তাৎক্ষণিক পরিসংখ্যান"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => onNavigate("notices"),
								onMouseEnter: () => onPrefetch("notices"),
								className: "text-xs font-semibold text-emerald-800 hover:underline underline-offset-4 whitespace-nowrap",
								children: "নোটিশ বোর্ড"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 border border-stone-200/80 rounded-2xl overflow-hidden divide-x divide-y divide-stone-200/80",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => onNavigate("students"),
									onMouseEnter: () => onPrefetch("students"),
									className: "p-3.5 text-left hover:bg-stone-50 transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-slate-500",
										children: "নিবন্ধিত শিক্ষার্থী"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xl font-bold text-slate-900 tabular-nums mt-0.5",
										children: [toBanglaDigit(liveInsights.studentsCount), " জন"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => onNavigate("continuous_attendance"),
									onMouseEnter: () => onPrefetch("continuous_attendance"),
									className: "p-3.5 text-left hover:bg-stone-50 transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-slate-500",
										children: "আজকের উপস্থিতি"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xl font-bold text-emerald-800 tabular-nums mt-0.5",
										children: liveInsights.todayMarked > 0 ? `${toBanglaDigit(liveInsights.todayPresent)}/${toBanglaDigit(liveInsights.todayMarked)}` : "এন্ট্রি দিন"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => onNavigate("evaluation"),
									onMouseEnter: () => onPrefetch("evaluation"),
									className: "p-3.5 text-left hover:bg-stone-50 transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-slate-500",
										children: "মূল্যায়ন / FLN"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xl font-bold text-slate-900 tabular-nums mt-0.5",
										children: [
											toBanglaDigit(liveInsights.evaluationsCount),
											" · ",
											toBanglaDigit(liveInsights.flnCount)
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => onNavigate(liveInsights.pendingAdmissions > 0 ? "school_portal" : "notices"),
									className: "p-3.5 text-left hover:bg-stone-50 transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-slate-500",
										children: liveInsights.pendingAdmissions > 0 ? "ভর্তি আবেদন" : "সক্রিয় নোটিশ"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xl font-bold text-slate-900 tabular-nums mt-0.5",
										children: [
											toBanglaDigit(liveInsights.pendingAdmissions > 0 ? liveInsights.pendingAdmissions : activeNotices.length),
											" ",
											"টি"
										]
									})]
								})
							]
						}),
						featureSettings?.showNoticeTicker !== false && latestNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onNavigate("notices"),
							onMouseEnter: () => onPrefetch("notices"),
							className: "group w-full border-t border-stone-100 pt-3.5 text-left flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 text-[11px] font-semibold text-amber-800",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, {
											className: "h-3.5 w-3.5 shrink-0",
											"aria-hidden": "true"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: featureSettings?.tickerLabel || "সাম্প্রতিক নোটিশ" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											children: "·"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-slate-500 font-normal",
											children: latestNotice.date
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs sm:text-sm font-semibold text-slate-900 line-clamp-2 group-hover:text-emerald-800 transition-colors",
									children: latestNotice.title
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
								className: "h-4 w-4 text-slate-400 group-hover:text-emerald-700 shrink-0 mt-1 transition-transform group-hover:translate-x-0.5",
								"aria-hidden": "true"
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				"aria-labelledby": "workspace-modules-heading",
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-200 pb-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							id: "workspace-modules-heading",
							className: "text-xl sm:text-2xl font-bold text-slate-900 tracking-tight",
							children: "সকল প্রশাসনিক সেবাসমূহ"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs sm:text-sm text-slate-600 mt-0.5",
							children: "প্রাথমিক বিদ্যালয়ের হাজিরা, মূল্যায়ন, FLN, শিক্ষার্থী, রুটিন, আবেদন, সনদ ও পোর্টাল"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative w-full md:w-80 shrink-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
									className: "h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none",
									"aria-hidden": "true"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: searchQuery,
									onChange: (e) => setSearchQuery(e.target.value),
									placeholder: "সেবা খুঁজুন (হাজিরা, মূল্যায়ন, রুটিন, সনদ)...",
									className: "w-full h-11 rounded-xl border border-stone-200 bg-white pl-10 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none"
								}),
								searchQuery && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setSearchQuery(""),
									"aria-label": "অনুসন্ধান মুছুন",
									className: "absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-1.5 overflow-x-auto pb-1",
						children: CATEGORIES.map((cat) => {
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setSelectedCategory(cat),
								className: `min-h-[40px] rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${selectedCategory === cat ? "bg-[#102A23] text-white" : "bg-white border border-stone-200 text-slate-700 hover:bg-stone-100"}`,
								children: cat
							}, cat);
						})
					}),
					visibleModules.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-white border border-stone-200 p-8 text-center space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-slate-600",
							children: "নির্বাচিত বিভাগ বা অনুসন্ধানে কোনো মডিউল পাওয়া যায়নি।"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setSelectedCategory("সব");
								setSearchQuery("");
							},
							className: "inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "সব সেবা দেখুন" })
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3",
						children: visibleModules.map((mod) => {
							const Icon = mod.icon;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onNavigate(mod.route),
								onMouseEnter: () => onPrefetch(mod.route),
								onTouchStart: () => onPrefetch(mod.route),
								className: "card-interactive group w-full min-h-[78px] text-left rounded-2xl bg-white border border-stone-200/90 p-4 hover:border-emerald-700 hover:bg-emerald-50/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700/30 flex items-start gap-3.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${mod.toneClass} transition-transform duration-150 group-hover:scale-105`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
										className: "h-5 w-5",
										"aria-hidden": "true"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex-1 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sm font-bold text-slate-900 leading-snug truncate group-hover:text-emerald-900 transition-colors",
											children: mod.title
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
											className: "h-4 w-4 text-slate-300 group-hover:text-emerald-700 shrink-0 transition-transform group-hover:translate-x-0.5",
											"aria-hidden": "true"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-xs text-slate-500 leading-relaxed line-clamp-1 mt-1",
										children: mod.subtitle
									})]
								})]
							}, mod.route);
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				"aria-label": "আজকের ক্লাস রুটিন ও ডাটা নিরাপত্তা",
				className: "grid grid-cols-1 md:grid-cols-2 gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl bg-white border border-stone-200/90 p-5 flex flex-col justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between border-b border-stone-100 pb-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "text-sm font-bold text-slate-900",
									children: [
										"আজকের রুটিন (",
										liveInsights.todayWeekday,
										")"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs text-slate-500",
									children: ["সমাবেশ: ", liveInsights.assemblyTime]
								})]
							}),
							liveInsights.todayWeekday === "শুক্রবার" || liveInsights.todayWeekday === "শনিবার" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs sm:text-sm text-slate-600 leading-relaxed",
								children: [
									"আজ সাপ্তাহিক ছুটি (",
									liveInsights.todayWeekday,
									")। আগামী কর্মদিবসের রুটিন, পরীক্ষার সময়সূচি ও ২০২৬ সরকারি ছুটির তালিকা দেখতে নিচের বাটনে ক্লিক করুন।"
								]
							}) : liveInsights.todayRoutineSlots.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "divide-y divide-stone-100 text-xs",
								children: liveInsights.todayRoutineSlots.map((slot) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "py-1.5 flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-semibold text-slate-800 truncate",
										children: [
											slot.classLevel,
											" · ",
											slot.subject
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-slate-500 tabular-nums shrink-0",
										children: slot.time
									})]
								}, slot.id))
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs sm:text-sm text-slate-600 leading-relaxed",
								children: "সাপ্তাহিক শ্রেণি রুটিন, প্রান্তিক পরীক্ষার সময়সূচি এবং ২০২৬ শিক্ষাবর্ষের সরকারি ছুটির তালিকা A4 ফরম্যাটে সাজিয়ে প্রিন্ট করুন।"
							}),
							liveInsights.nextHoliday && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-emerald-800 font-medium pt-1",
								children: [
									"শিক্ষাপঞ্জি: ",
									liveInsights.nextHoliday.title,
									" (",
									liveInsights.nextHoliday.dateText,
									")"
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onNavigate("school_routine"),
						onMouseEnter: () => onPrefetch("school_routine"),
						className: "min-h-[40px] w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2 text-xs font-semibold text-slate-800 hover:border-emerald-700 hover:bg-emerald-50/50 transition-colors flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "পূর্ণাঙ্গ ক্লাস রুটিন ও ২০২৬ ছুটির তালিকা দেখুন" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
							className: "h-4 w-4 text-slate-400",
							"aria-hidden": "true"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl bg-white border border-stone-200/90 p-5 flex flex-col justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between border-b border-stone-100 pb-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "text-sm font-bold text-slate-900 flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
									className: "h-4 w-4 text-emerald-700",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "অফলাইন ডাটা সংরক্ষণ ও ক্রস-ডিভাইস ব্যাকআপ" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs text-slate-500 tabular-nums",
								children: ["শেষ ব্যাকআপ: ", formattedLastBackup]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs sm:text-sm text-slate-600 leading-relaxed",
							children: [
								"আপনার সকল শিক্ষার্থী, হাজিরা, মূল্যায়ন, FLN, রুটিন ও সনদ এই ডিভাইসের স্টোরেজে স্বয়ংক্রিয়ভাবে সেভ হয়। ফোন পরিবর্তন করলে বা পিসিতে নিতে চাইলে একটি",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono text-xs",
									children: ".json"
								}),
								" ব্যাকআপ ফাইল ডাউনলোড করে অন্য ডিভাইসে রিস্টোর করতে পারবেন।"
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onOpenBackup,
						className: "min-h-[40px] w-full rounded-xl bg-[#102A23] px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-900 transition-colors flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ব্যাকআপ ডাউনলোড ও অন্য ডিভাইসে রিস্টোর করুন" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, {
							className: "h-4 w-4 text-emerald-300",
							"aria-hidden": "true"
						})]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "rounded-2xl bg-white border border-stone-200/90 p-5 sm:p-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 md:grid-cols-12 gap-6 items-start",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "md:col-span-5 space-y-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: DPE_LOGO_SRC,
									alt: "প্রাইমারি মাস্টার",
									className: "h-9 w-9 rounded-xl object-contain border border-stone-200 bg-white p-0.5 shrink-0"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "min-w-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-bold text-slate-900 truncate",
										children: "প্রাইমারি মাস্টার"
									})
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-600 leading-relaxed",
								children: "© ২০২৬ · প্রাথমিক বিদ্যালয়ের সম্পূর্ণ অফলাইন প্রশাসনিক ও দাপ্তরিক ব্যবস্থাপনা প্ল্যাটফর্ম"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "md:col-span-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-xs font-semibold text-slate-500 mb-2.5",
								children: "তথ্য ও নীতিমালা"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
								"aria-label": "ফুটার নেভিগেশন",
								className: "flex flex-col items-start gap-1.5",
								children: [
									{
										route: "about",
										label: "আমাদের সম্পর্কে"
									},
									{
										route: "contact",
										label: "যোগাযোগ করুন"
									},
									{
										route: "privacy_policy",
										label: "গোপনীয়তা ও নীতি"
									},
									{
										route: "terms",
										label: "ব্যবহারের শর্তাবলি"
									},
									...featureSettings?.showDeveloperSpotlight ? [{
										route: "portfolio",
										label: "শিক্ষক ও ডেভেলপার পরিচিতি"
									}] : []
								].map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => onNavigate(link.route),
									onMouseEnter: () => onPrefetch(link.route),
									className: "text-xs font-semibold text-slate-700 hover:text-emerald-800 hover:underline underline-offset-4 transition-colors py-0.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 rounded",
									children: link.label
								}, link.route))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "md:col-span-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-xs font-semibold text-slate-500 mb-2.5",
								children: "শিক্ষক কমিউনিটি"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "https://www.facebook.com/share/g/1MSv9rwTH2/",
									target: "_blank",
									rel: "noopener noreferrer",
									className: "min-h-[42px] rounded-xl border border-stone-200 bg-stone-50/70 px-3.5 py-2 flex items-center justify-between gap-2.5 text-xs font-semibold text-slate-800 hover:border-emerald-700/40 hover:bg-emerald-50/40 hover:text-emerald-950 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-2 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
											viewBox: "0 0 24 24",
											className: "h-4 w-4 text-blue-600 shrink-0 fill-current",
											"aria-hidden": "true",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "truncate",
											children: "ফেসবুক গ্রুপ"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
										className: "h-3.5 w-3.5 text-slate-400 shrink-0",
										"aria-hidden": "true"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "https://chat.whatsapp.com/JPdpnoqmdEo6YVrUs3KlvO?s=cl&p=a&iam=2",
									target: "_blank",
									rel: "noopener noreferrer",
									className: "min-h-[42px] rounded-xl border border-stone-200 bg-stone-50/70 px-3.5 py-2 flex items-center justify-between gap-2.5 text-xs font-semibold text-slate-800 hover:border-emerald-700/50 hover:bg-emerald-50/60 hover:text-emerald-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-2 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
											viewBox: "0 0 24 24",
											className: "h-4 w-4 text-emerald-600 shrink-0 fill-current",
											"aria-hidden": "true",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.391c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-.984-.328-1.688-.641-2.969-1.281-4.906-4.266-5.047-4.469-.141-.188-1.203-1.609-1.203-3.063s.766-2.172 1.031-2.469c.266-.297.578-.375.781-.375.188 0 .391 0 .563.016.172.016.422-.063.656.5.25.594.844 2.047.922 2.203.078.141.125.313.031.5-.094.188-.141.313-.297.484-.141.172-.313.391-.438.516-.141.141-.297.297-.125.594.172.297.766 1.266 1.641 2.047 1.125 1 2.078 1.313 2.375 1.469.297.141.469.125.641-.078.172-.188.734-.859.938-1.156.188-.297.391-.25.656-.156.266.094 1.688.797 1.984.938.297.156.484.219.563.344.078.125.078.734-.172 1.438z" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "truncate",
											children: "হোয়াটসঅ্যাপ গ্রুপ"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
										className: "h-3.5 w-3.5 text-slate-400 shrink-0",
										"aria-hidden": "true"
									})]
								})]
							})]
						})
					]
				})
			})
		]
	});
};
// src/components/Modals.tsx
var ProfileModal = ({ isOpen, onClose, profile, onSave }) => {
	const [form, setForm] = (0, import_react.useState)(profile);
	const [savedFeedback, setSavedFeedback] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setForm(profile);
	}, [profile, isOpen]);
	if (!isOpen) return null;
	const handleSubmit = (e) => {
		e.preventDefault();
		onSave(form);
		setSavedFeedback(true);
		setTimeout(() => {
			setSavedFeedback(false);
			onClose();
		}, 600);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4",
		role: "dialog",
		"aria-modal": "true",
		"aria-labelledby": "profile-modal-title",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md rounded-2xl bg-white p-6 shadow-xl border border-slate-200 max-h-[90vh] overflow-y-auto",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between border-b border-slate-100 pb-3 mb-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 text-lg font-bold text-slate-900",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "h-5 w-5 text-emerald-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							id: "profile-modal-title",
							children: "শিক্ষকের সাধারণ তথ্য"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "বন্ধ করুন",
						className: "flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-slate-500 mb-4 leading-relaxed",
					children: "আপনার তথ্য সম্পূর্ণ নিরাপদ। এটি কেবল আপনার ফোন বা পিসির ডিফল্ট স্টোরেজে (IndexedDB ও লোকাল স্টোরেজ) সম্পূর্ণ অফলাইনে সংরক্ষিত থাকবে এবং আবেদন, মাসিক FLN, মূল্যায়ন ও সনদ ফর্মে স্বয়ংক্রিয়ভাবে পূরণ হবে।"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSubmit,
					className: "space-y-3.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-semibold text-slate-700 mb-1",
							children: "শিক্ষকের নাম"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							required: true,
							value: form.name,
							onChange: (e) => setForm({
								...form,
								name: e.target.value
							}),
							placeholder: "আপনার নাম লিখুন",
							className: "w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-700 mb-1",
								children: "পদবি"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								required: true,
								value: form.designation,
								onChange: (e) => setForm({
									...form,
									designation: e.target.value
								}),
								placeholder: "যেমন: সহকারী শিক্ষক",
								className: "w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-700 mb-1",
								children: "মোবাইল নম্বর"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "tel",
								required: true,
								value: form.phone,
								onChange: (e) => setForm({
									...form,
									phone: e.target.value
								}),
								placeholder: "০১৭৬৭৭৯২২৪৯",
								className: "w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 tabular-nums focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20"
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-semibold text-slate-700 mb-1",
							children: "বিদ্যালয়ের নাম"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							required: true,
							value: form.school,
							onChange: (e) => setForm({
								...form,
								school: e.target.value
							}),
							placeholder: "আপনার বিদ্যালয়ের নাম",
							className: "w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-700 mb-1",
								children: "গ্রাম ও ডাকঘর"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: form.villagePost || "",
								onChange: (e) => setForm({
									...form,
									villagePost: e.target.value
								}),
								placeholder: "যেমন: কোলা, মাড়িয়ালা",
								className: "w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-700 mb-1",
								children: "EMIS / বিদ্যালয় কোড"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: form.emisCode || "",
								onChange: (e) => setForm({
									...form,
									emisCode: e.target.value
								}),
								placeholder: "ঐচ্ছিক",
								className: "w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 tabular-nums focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20"
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-700 mb-1",
								children: "উপজেলা"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: form.upazila,
								onChange: (e) => setForm({
									...form,
									upazila: e.target.value
								}),
								placeholder: "আশাশুনি",
								className: "w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-700 mb-1",
								children: "জেলা"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: form.district,
								onChange: (e) => setForm({
									...form,
									district: e.target.value
								}),
								placeholder: "সাতক্ষীরা",
								className: "w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20"
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: onClose,
								className: "rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50",
								children: "বাতিল"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "submit",
								className: "inline-flex items-center gap-1.5 rounded-xl bg-[#102A23] px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-900 transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: savedFeedback ? "সংরক্ষিত হয়েছে" : "সেভ করুন" })]
							})]
						})
					]
				})
			]
		})
	});
};
var DESKTOP_SHARE_URL = "https://ais-pre-spns32kfyqexhk5yxrw4vb-391577587547.asia-east1.run.app";
function getDesktopShareUrl() {
	if (typeof window === "undefined") return DESKTOP_SHARE_URL;
	const { protocol, hostname, origin } = window.location;
	if ((protocol === "https:" || protocol === "http:") && !(hostname === "localhost" || hostname === "127.0.0.1") && origin) return origin;
	return DESKTOP_SHARE_URL;
}
var DesktopLinkModal = ({ isOpen, onClose }) => {
	const [copied, setCopied] = (0, import_react.useState)(false);
	if (!isOpen) return null;
	const shareUrl = getDesktopShareUrl();
	const handleCopy = async () => {
		try {
			await navigator.clipboard.writeText(shareUrl);
			setCopied(true);
			setTimeout(() => setCopied(false), 2e3);
		} catch {
			try {
				const tempInput = document.createElement("input");
				tempInput.value = shareUrl;
				document.body.appendChild(tempInput);
				tempInput.select();
				document.execCommand("copy");
				document.body.removeChild(tempInput);
				setCopied(true);
				setTimeout(() => setCopied(false), 2e3);
			} catch {}
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4",
		role: "dialog",
		"aria-modal": "true",
		"aria-labelledby": "desktop-modal-title",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md rounded-2xl bg-white p-6 shadow-xl border border-slate-200",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between border-b border-slate-100 pb-3 mb-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 text-lg font-bold text-slate-900",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Monitor, { className: "h-5 w-5 text-emerald-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							id: "desktop-modal-title",
							children: "ডেস্কটপে ব্যবহার করুন"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "বন্ধ করুন",
						className: "flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-slate-600 leading-relaxed mb-4",
					children: [
						"নিচের লিংকটি আপনার ল্যাপটপ বা পিসির ব্রাউজারে খুলে পিসিতেও অফলাইনে ব্যবহার করতে পারেন। ফোনের তথ্য পিসিতে (বা পিসির তথ্য ফোনে) নিতে হোমপেজের ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "ডাটা ব্যাকআপ ও রিস্টোর" }),
						" থেকে ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "font-mono text-xs",
							children: ".json"
						}),
						" ফাইল নিয়ে রিস্টোর করুন।"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-1.5 mb-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						readOnly: true,
						value: shareUrl,
						onClick: (e) => e.currentTarget.select(),
						className: "flex-1 bg-transparent px-2.5 py-1.5 text-xs font-mono text-slate-700 focus:outline-none"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleCopy,
						className: "inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copied ? "কপি হয়েছে" : "কপি" })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-end gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50",
						children: "বন্ধ করুন"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: shareUrl || "#",
						target: "_blank",
						rel: "noopener noreferrer",
						className: "inline-flex items-center gap-1.5 rounded-xl bg-[#102A23] px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-900",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "নতুন ট্যাবে খুলুন" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-4 w-4" })]
					})]
				})
			]
		})
	});
};
// src/components/LocalBackupModal.tsx
var LocalBackupModal = ({ isOpen, onClose }) => {
	const [summary, setSummary] = (0, import_react.useState)(null);
	const [storageStatus, setStorageStatus] = (0, import_react.useState)(null);
	const [pendingPreview, setPendingPreview] = (0, import_react.useState)(null);
	const [feedback, setFeedback] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const fileInputRef = (0, import_react.useRef)(null);
	const refreshSummary = () => {
		setSummary(getLocalDatabaseSummary());
		getPhoneStorageStatus().then(setStorageStatus).catch(() => {});
	};
	(0, import_react.useEffect)(() => {
		if (isOpen) {
			refreshSummary();
			setFeedback(null);
			setPendingPreview(null);
		}
	}, [isOpen]);
	if (!isOpen) return null;
	const formatDateTime = (iso) => {
		if (!iso) return "এখনো কোনো ব্যাকআপ নেওয়া হয়নি";
		try {
			return new Date(iso).toLocaleString("bn-BD", {
				year: "numeric",
				month: "short",
				day: "numeric",
				hour: "2-digit",
				minute: "2-digit"
			});
		} catch {
			return iso;
		}
	};
	const handleDownloadJson = async () => {
		setBusy(true);
		try {
			const filename = await downloadFullDatabaseBackup();
			refreshSummary();
			setFeedback({
				type: "success",
				message: `সম্পূর্ণ ডাটাবেজ (${filename}) সফলভাবে আপনার ডিভাইসে ডাউনলোড হয়েছে।`
			});
		} catch {
			setFeedback({
				type: "error",
				message: "ডাটাবেজ ব্যাকআপ ডাউনলোড করতে সমস্যা হয়েছে।"
			});
		} finally {
			setBusy(false);
		}
	};
	const handleSaveToFolder = async () => {
		setBusy(true);
		try {
			const res = await saveToPhoneDefaultFolder();
			refreshSummary();
			setFeedback({
				type: "success",
				message: res.mode === "folder" ? `ফোনের "${res.folderName}" ফোল্ডারে সম্পূর্ণ ডাটাবেজ সেভ হয়েছে।` : "ফোনের ডিফল্ট Downloads ফোল্ডারে সম্পূর্ণ JSON ব্যাকআপ সেভ হয়েছে।"
			});
		} catch (err) {
			if (!(err instanceof Error && err.name === "AbortError")) setFeedback({
				type: "error",
				message: "ফোল্ডারে সেভ করতে সমস্যা হয়েছে। অনুগ্রহ করে JSON ডাউনলোড ব্যবহার করুন।"
			});
		} finally {
			setBusy(false);
		}
	};
	const handleFileChange = (e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;
		const reader = new FileReader();
		reader.onload = () => {
			try {
				const preview = inspectBackupFile(String(reader.result));
				setPendingPreview(preview);
				setFeedback(null);
			} catch {
				setPendingPreview(null);
				setFeedback({
					type: "error",
					message: "সঠিক ব্যাকআপ ফাইল নয়। এই অ্যাপ থেকে ডাউনলোডকৃত .json ফাইল নির্বাচন করুন।"
				});
			}
		};
		reader.onerror = () => {
			setPendingPreview(null);
			setFeedback({
				type: "error",
				message: "ফাইলটি পড়তে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।"
			});
		};
		reader.readAsText(file);
	};
	const handleConfirmRestore = async () => {
		if (!pendingPreview) return;
		setBusy(true);
		try {
			await restoreFullDatabaseBundle(pendingPreview.bundle);
			setPendingPreview(null);
			refreshSummary();
			setFeedback({
				type: "success",
				message: "ব্যাকআপ ফাইল থেকে সকল শিক্ষার্থী, মূল্যায়ন, মাসিক FLN ও সেটিংস সফলভাবে রিস্টোর হয়েছে!"
			});
		} catch {
			setFeedback({
				type: "error",
				message: "ডাটা রিস্টোর করার সময় ত্রুটি হয়েছে।"
			});
		} finally {
			setBusy(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4",
		role: "dialog",
		"aria-modal": "true",
		"aria-labelledby": "backup-modal-title",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-xl rounded-2xl bg-white p-5 sm:p-6 shadow-xl border border-slate-200 max-h-[90vh] overflow-y-auto space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between border-b border-slate-100 pb-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						id: "backup-modal-title",
						className: "text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, {
							className: "h-5 w-5 text-emerald-700",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "লোকাল ডাটাবেজ ব্যাকআপ ও রিস্টোর (.json)" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "বন্ধ করুন",
						className: "flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs sm:text-sm text-slate-600 leading-relaxed",
					children: [
						"আপনার সকল তথ্য (প্রোফাইল, শিক্ষার্থী, দৈনিক হাজিরা, মূল্যায়ন, মাসিক FLN, রুটিন, পোর্টাল ও নোটিশ) সম্পূর্ণ অফলাইনে আপনার ফোন বা পিসিতে সংরক্ষিত থাকে। অন্য ডিভাইসে ডাটা নিতে নিচে থেকে ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
							className: "text-slate-800",
							children: ".json"
						}),
						" ব্যাকআপ ডাউনলোড করে সেই ডিভাইসে রিস্টোর করুন।"
					]
				}),
				storageStatus && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1.5 font-semibold text-emerald-950",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
							className: "h-4 w-4 text-emerald-700 shrink-0",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: storageStatus.persisted ? "ডিভাইস স্টোরেজ লকড (তথ্য ফোন/পিসিতে স্থায়ীভাবে সংরক্ষিত)" : "অফলাইন ডিভাইস স্টোরেজ সক্রিয় (IndexedDB)" })]
					}), !storageStatus.persisted && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: async () => {
							await requestPersistentPhoneStorage();
							refreshSummary();
						},
						className: "rounded-lg bg-emerald-700 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-emerald-800",
						children: "স্টোরেজ সুরক্ষিত করুন"
					})]
				}),
				feedback && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					role: "status",
					className: `flex items-start gap-2.5 rounded-xl border p-3 text-xs sm:text-sm ${feedback.type === "success" ? "border-emerald-200 bg-emerald-50 text-emerald-900" : "border-rose-200 bg-rose-50 text-rose-900"}`,
					children: [feedback.type === "success" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
						className: "h-4 w-4 text-emerald-600 shrink-0 mt-0.5",
						"aria-hidden": "true"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
						className: "h-4 w-4 text-rose-600 shrink-0 mt-0.5",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: feedback.message })]
				}),
				summary && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-slate-200 bg-slate-50/80 p-4 space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-bold text-slate-800 flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileJson, {
									className: "h-4 w-4 text-emerald-700",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "বর্তমান সংরক্ষিত ডাটাবেজ" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-semibold text-slate-600 tabular-nums",
								children: ["মোট সাইজ: ", formatStorageBytes(summary.totalSizeBytes)]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg bg-white border border-slate-200/80 px-3 py-2 flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-slate-600",
										children: "শিক্ষার্থী"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-slate-900 tabular-nums",
										children: toBanglaDigit(summary.students)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg bg-white border border-slate-200/80 px-3 py-2 flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-slate-600",
										children: "মূল্যায়ন"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-slate-900 tabular-nums",
										children: toBanglaDigit(summary.evaluations)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg bg-white border border-slate-200/80 px-3 py-2 flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-slate-600",
										children: "দৈনিক হাজিরা"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
										className: "text-slate-900 tabular-nums",
										children: [toBanglaDigit(summary.attendanceDays), " দিন"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg bg-white border border-slate-200/80 px-3 py-2 flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-slate-600",
										children: "মাসিক FLN"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-emerald-700 tabular-nums",
										children: toBanglaDigit(summary.flnRecords)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg bg-white border border-slate-200/80 px-3 py-2 flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-slate-600",
										children: "নোটিশ"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-slate-900 tabular-nums",
										children: toBanglaDigit(summary.notices)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg bg-white border border-slate-200/80 px-3 py-2 flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-slate-600",
										children: "প্রোফাইল"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-emerald-700",
										children: summary.hasProfile ? "সংরক্ষিত" : "নেই"
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5 text-[11px] text-slate-500 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
								className: "h-3.5 w-3.5 shrink-0",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["শেষ ব্যাকআপ: ", formatDateTime(summary.lastBackupAt)] })]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: busy,
						onClick: () => void handleDownloadJson(),
						className: "inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-700 transition-colors disabled:opacity-60",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
							className: "h-4 w-4",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ব্যাকআপ ডাউনলোড (.json)" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: busy,
						onClick: () => void handleSaveToFolder(),
						className: "inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs sm:text-sm font-semibold text-emerald-900 hover:bg-emerald-100 transition-colors disabled:opacity-60",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderSync, {
							className: "h-4 w-4",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ফোন/পিসি ফোল্ডারে সেভ" })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border-t border-slate-100 pt-4 space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "text-sm font-bold text-slate-900",
								children: "পূর্বের ব্যাকআপ ফাইল থেকে রিস্টোর"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-slate-500",
								children: [
									"আগে ডাউনলোড করা ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono",
										children: ".json"
									}),
									" ফাইল নির্বাচন করে তথ্য ফিরিয়ে আনুন।"
								]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: busy,
								onClick: () => fileInputRef.current?.click(),
								className: "inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 whitespace-nowrap shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, {
									className: "h-3.5 w-3.5 text-emerald-700",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ফাইল বাছাই করুন" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								ref: fileInputRef,
								type: "file",
								accept: "application/json,.json",
								onChange: handleFileChange,
								className: "hidden"
							})
						]
					}), pendingPreview && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-xs space-y-1 text-slate-700",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-bold text-emerald-950",
									children: "ব্যাকআপ ফাইলের বিবরণ যাচাই:"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									"বিদ্যালয়: ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: pendingPreview.schoolName }),
									" · শিক্ষক: ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: pendingPreview.teacherName })
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									"তারিখ: ",
									formatDateTime(pendingPreview.exportedAt),
									" · শিক্ষার্থী:",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "tabular-nums",
										children: toBanglaDigit(pendingPreview.studentsCount)
									}),
									" · মূল্যায়ন:",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "tabular-nums",
										children: toBanglaDigit(pendingPreview.evaluationsCount)
									}),
									" · নোটিশ:",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "tabular-nums",
										children: toBanglaDigit(pendingPreview.noticesCount)
									})
								] })
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-end gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setPendingPreview(null),
								className: "rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50",
								children: "বাতিল"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: busy,
								onClick: () => void handleConfirmRestore(),
								className: "inline-flex items-center gap-1.5 rounded-lg bg-[#102A23] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-900",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
									className: "h-3.5 w-3.5",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "নিশ্চিত করে রিস্টোর করুন" })]
							})]
						})]
					})]
				})
			]
		})
	});
};
// src/components/OfflineIndicator.tsx
var OfflineIndicator = () => {
	if (!useOnlineStatus()) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "status",
		"aria-live": "polite",
		className: "no-print fixed bottom-14 md:bottom-4 left-4 right-4 sm:right-auto z-40 inline-flex items-center gap-2 rounded-xl bg-emerald-900 px-3.5 py-2 text-xs font-semibold text-white shadow-lg ring-1 ring-emerald-400/50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, {
				className: "h-4 w-4 shrink-0 text-emerald-300",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "অফলাইন মোড — ফোন/পিসিতে স্বয়ংক্রিয়ভাবে সেভ হচ্ছে" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HardDrive, {
				className: "h-3.5 w-3.5 shrink-0 opacity-85 hidden sm:inline",
				"aria-hidden": "true"
			})
		]
	});
	return null;
};
// src/hooks/usePWAInstall.ts
function detectStandaloneMode() {
	if (typeof window === "undefined") return false;
	const win = window;
	return window.matchMedia("(display-mode: standalone)").matches || window.matchMedia("(display-mode: minimal-ui)").matches || window.matchMedia("(display-mode: fullscreen)").matches || win.navigator.standalone === true || window.location.protocol === "capacitor:" || win.Capacitor?.isNativePlatform?.() === true;
}
function usePWAInstall() {
	const [deferredPrompt, setDeferredPrompt] = (0, import_react.useState)(() => typeof window !== "undefined" ? window.__deferredInstallPrompt || null : null);
	const [isInstalled, setIsInstalled] = (0, import_react.useState)(() => detectStandaloneMode());
	const [isIOS, setIsIOS] = (0, import_react.useState)(false);
	const [isAndroid, setIsAndroid] = (0, import_react.useState)(false);
	const [isInAppBrowser, setIsInAppBrowser] = (0, import_react.useState)(false);
	const [isInIframe, setIsInIframe] = (0, import_react.useState)(false);
	const [installOutcome, setInstallOutcome] = (0, import_react.useState)("idle");
	(0, import_react.useEffect)(() => {
		const standalone = detectStandaloneMode();
		setIsInstalled(standalone);
		const ua = window.navigator.userAgent.toLowerCase();
		setIsIOS(/iphone|ipad|ipod/.test(ua));
		setIsAndroid(/android/.test(ua));
		setIsInAppBrowser(/(fbav|fban|instagram|line|whatsapp|micromessenger|wv\)|; wv;|gsa\/)/.test(ua));
		try {
			setIsInIframe(window.self !== window.top);
		} catch {
			setIsInIframe(true);
		}
		if (window.__deferredInstallPrompt) setDeferredPrompt(window.__deferredInstallPrompt);
		const syncFromWindow = () => {
			if (window.__deferredInstallPrompt) setDeferredPrompt(window.__deferredInstallPrompt);
		};
		const handleBeforeInstallPrompt = (e) => {
			e.preventDefault();
			const promptEvent = e;
			window.__deferredInstallPrompt = promptEvent;
			setDeferredPrompt(promptEvent);
		};
		const handleAppInstalled = () => {
			window.__deferredInstallPrompt = null;
			setIsInstalled(true);
			setDeferredPrompt(null);
			setInstallOutcome("accepted");
		};
		const standaloneQuery = window.matchMedia("(display-mode: standalone)");
		const handleDisplayModeChange = () => {
			const nowStandalone = detectStandaloneMode();
			setIsInstalled(nowStandalone);
		};
		window.addEventListener("pwa-prompt-ready", syncFromWindow);
		window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
		window.addEventListener("appinstalled", handleAppInstalled);
		window.addEventListener("pwa-app-installed", handleAppInstalled);
		standaloneQuery.addEventListener("change", handleDisplayModeChange);
		return () => {
			window.removeEventListener("pwa-prompt-ready", syncFromWindow);
			window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
			window.removeEventListener("appinstalled", handleAppInstalled);
			window.removeEventListener("pwa-app-installed", handleAppInstalled);
			standaloneQuery.removeEventListener("change", handleDisplayModeChange);
		};
	}, []);
	const install = (0, import_react.useCallback)(async () => {
		const activePrompt = deferredPrompt || window.__deferredInstallPrompt;
		if (!activePrompt) return "unavailable";
		try {
			setInstallOutcome("installing");
			await activePrompt.prompt();
			const { outcome } = await activePrompt.userChoice;
			window.__deferredInstallPrompt = null;
			setDeferredPrompt(null);
			if (outcome === "accepted") {
				setIsInstalled(true);
				setInstallOutcome("accepted");
				return "accepted";
			}
			setInstallOutcome("dismissed");
			return "dismissed";
		} catch {
			window.__deferredInstallPrompt = null;
			setDeferredPrompt(null);
			setInstallOutcome("idle");
			return "error";
		}
	}, [deferredPrompt]);
	return {
		isInstallable: !!(deferredPrompt || typeof window !== "undefined" && window.__deferredInstallPrompt),
		isInstalled,
		isIOS,
		isAndroid,
		isInAppBrowser,
		isInIframe,
		installOutcome,
		install
	};
}
// src/components/PWAInstallButton.tsx
var POPUP_DURATION_SECONDS = 30;
function getCurrentOrigin() {
	if (typeof window === "undefined") return "";
	return window.location.origin;
}
var PWAInstallPopup = () => {
	const { isInstallable, isInstalled, isIOS, isAndroid, isInAppBrowser, isInIframe, install } = usePWAInstall();
	const [visible, setVisible] = (0, import_react.useState)(() => !isInstalled);
	const [secondsLeft, setSecondsLeft] = (0, import_react.useState)(POPUP_DURATION_SECONDS);
	const [showInstructions, setShowInstructions] = (0, import_react.useState)(false);
	const [installing, setInstalling] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (isInstalled) setVisible(false);
	}, [isInstalled]);
	(0, import_react.useEffect)(() => {
		if (!visible || isInstalled || showInstructions) return;
		const timer = window.setInterval(() => {
			setSecondsLeft((prev) => {
				if (prev <= 1) {
					window.clearInterval(timer);
					setVisible(false);
					return 0;
				}
				return prev - 1;
			});
		}, 1e3);
		return () => window.clearInterval(timer);
	}, [
		visible,
		isInstalled,
		showInstructions
	]);
	if (!visible || isInstalled) return null;
	const directBrowserUrl = `${getCurrentOrigin()}/?autoinstall=1`;
	const androidChromeIntentUrl = typeof window !== "undefined" ? `intent://${window.location.host}/?autoinstall=1#Intent;scheme=https;package=com.android.chrome;end` : directBrowserUrl;
	const progressPercent = Math.max(0, Math.min(100, secondsLeft / POPUP_DURATION_SECONDS * 100));
	const handleInstallClick = async () => {
		if (isInstallable) {
			setInstalling(true);
			const outcome = await install();
			setInstalling(false);
			if (outcome === "accepted") {
				setVisible(false);
				return;
			}
			if (outcome === "dismissed") {
				setVisible(false);
				return;
			}
		}
		setShowInstructions(true);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 backdrop-blur-xs p-4",
		role: "dialog",
		"aria-modal": "true",
		"aria-labelledby": "pwa-install-popup-title",
		onClick: (e) => {
			if (e.target === e.currentTarget) setVisible(false);
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md rounded-2xl bg-white shadow-2xl border border-stone-200 overflow-hidden",
			children: [!showInstructions && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-1.5 w-full bg-stone-100",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-full bg-emerald-600 transition-all duration-1000 ease-linear",
					style: { width: `${progressPercent}%` }
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-5 sm:p-6 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: DPE_LOGO_SRC,
								alt: "প্রাইমারি মাস্টার",
								className: "h-12 w-12 rounded-xl object-contain border border-stone-200 bg-white p-1 shrink-0"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									id: "pwa-install-popup-title",
									className: "text-base sm:text-lg font-bold text-slate-900 leading-snug",
									children: "অ্যাপ ইনস্টল করুন"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-500 mt-0.5",
									children: "প্রাইমারি মাস্টার · সম্পূর্ণ অফলাইন ভার্সন"
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setVisible(false),
							"aria-label": "বন্ধ করুন",
							className: "flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-stone-100 hover:text-slate-700 shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-slate-600 leading-relaxed",
						children: "আপনার ফোন বা পিসিতে সরাসরি অ্যাপটি ইনস্টল করুন—তাহলে ইন্টারনেট ছাড়াই দ্রুত খুলতে ও ব্যবহার করতে পারবেন।"
					}),
					!showInstructions && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl bg-stone-50 border border-stone-200/80 px-3.5 py-2 text-xs text-slate-600 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "পপ-আপটি স্বয়ংক্রিয়ভাবে বন্ধ হবে" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-bold text-emerald-800 tabular-nums",
							children: [toBanglaDigit(secondsLeft), " সেকেন্ড"]
						})]
					}),
					showInstructions && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-xl border border-emerald-200 bg-emerald-50/75 p-4 space-y-2.5",
						children: isIOS ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs sm:text-sm font-bold text-emerald-950 flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, {
								className: "h-4 w-4 text-emerald-700 shrink-0",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "iPhone / iPad (Safari) ইনস্টল নির্দেশনা:" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
							className: "space-y-1 text-xs text-emerald-900 list-decimal list-inside leading-relaxed",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								"Safari ব্রাউজারের নিচের ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Share" }),
								" আইকনে চাপুন।"
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Add to Home Screen" }),
								" নির্বাচন করে ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Add" }),
								" চাপুন।"
							] })]
						})] }) : isAndroid ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs sm:text-sm font-bold text-emerald-950 flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EllipsisVertical, {
								className: "h-4 w-4 text-emerald-700 shrink-0",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Android Chrome ইনস্টল নির্দেশনা:" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
							className: "space-y-1 text-xs text-emerald-900 list-decimal list-inside leading-relaxed",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								"ব্রাউজারের উপরের ডান কোণায় ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "⋮ (তিন ডট)" }),
								" মেনুতে ট্যাপ করুন।"
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Install app" }),
								" অথবা ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Add to Home screen" }),
								" চাপুন।"
							] })]
						})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs sm:text-sm font-bold text-emerald-950 flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Monitor, {
								className: "h-4 w-4 text-emerald-700 shrink-0",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "পিসি / ল্যাপটপ (Chrome / Edge) ইনস্টল নির্দেশনা:" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
							className: "space-y-1 text-xs text-emerald-900 list-decimal list-inside leading-relaxed",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								"অ্যাড্রেস বারের ডান পাশে থাকা ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Install (⊕ / মনিটর)" }),
								" আইকনে ক্লিক করুন।"
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								"অথবা ব্রাউজারের ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "⋮ মেনু → Install Primary Master" }),
								" নির্বাচন করুন।"
							] })]
						})] })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col sm:flex-row gap-2.5 pt-1",
						children: [isInIframe ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: directBrowserUrl,
							target: "_blank",
							rel: "noopener noreferrer",
							onClick: () => setVisible(false),
							className: "flex-1 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#102A23] px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-900 transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
								className: "h-4 w-4 shrink-0",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "অ্যাপ ইনস্টল করুন" })]
						}) : isAndroid && isInAppBrowser ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: androidChromeIntentUrl,
							onClick: () => setVisible(false),
							className: "flex-1 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#102A23] px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-900 transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
								className: "h-4 w-4 shrink-0",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "অ্যাপ ইনস্টল করুন" })]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: installing,
							onClick: () => void handleInstallClick(),
							className: "flex-1 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#102A23] px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-900 disabled:opacity-60 transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
								className: "h-4 w-4 shrink-0",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: installing ? "ইনস্টল হচ্ছে..." : "অ্যাপ ইনস্টল করুন" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setVisible(false),
							className: "inline-flex min-h-[44px] items-center justify-center rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-stone-50 transition-colors",
							children: "পরে করব"
						})]
					})
				]
			})]
		})
	});
};
// \0vite/preload-helper.js
var scriptRel = "modulepreload";
var assetsURL = function(dep) {
	return "/" + dep;
};
var seen = {};
var isCssPreloadUrl = function isCssPreloadUrl(url) {
	return url.pathname.endsWith(".css");
};
var preloadOnce = function preloadOnce(seen, href, preload) {
	if (href in seen) return seen[href];
	const promise = preload();
	if (!promise) {
		seen[href] = void 0;
		return;
	}
	const preloadPromise = promise.then(() => {
		seen[href] = void 0;
	}, (err) => {
		seen[href] = void 0;
		throw err;
	});
	seen[href] = preloadPromise;
	return preloadPromise;
};
var __vitePreload = function preload(baseModule, deps, importerUrl) {
	let promise = Promise.resolve();
	if (deps && deps.length > 0) {
		let preloadedHrefs;
		const cspNonceMeta = document.querySelector("meta[property=csp-nonce]");
		const cspNonce = cspNonceMeta?.nonce || cspNonceMeta?.getAttribute("nonce");
		function allSettled(promises) {
			return Promise.all(promises.map((p) => Promise.resolve(p).then((value) => ({
				status: "fulfilled",
				value
			}), (reason) => ({
				status: "rejected",
				reason
			}))));
		}
		function importMetaResolve(specifier) {
			if (import.meta.resolve) return new URL(import.meta.resolve(specifier));
			return new URL(
				specifier,
				/** #__KEEP__ */
				import.meta.url
			);
		}
		promise = allSettled(deps.map((depString) => {
			depString = assetsURL(depString, importerUrl);
			const dep = importMetaResolve(depString);
			const isCss = isCssPreloadUrl(dep);
			return preloadOnce(seen, dep.href, () => {
				if (preloadedHrefs === void 0) {
					preloadedHrefs = {
						all: /* @__PURE__ */ new Set(),
						styles: /* @__PURE__ */ new Set()
					};
					const links = document.getElementsByTagName("link");
					for (let i = links.length - 1; i >= 0; i--) {
						const link = links[i];
						preloadedHrefs.all.add(link.href);
						if (link.rel === "stylesheet") preloadedHrefs.styles.add(link.href);
					}
				}
				if ((isCss ? preloadedHrefs.styles : preloadedHrefs.all).has(dep.href)) return;
				const link = document.createElement("link");
				link.rel = isCss ? "stylesheet" : scriptRel;
				if (!isCss) link.as = "script";
				link.crossOrigin = "";
				link.href = dep.href;
				if (cspNonce) link.setAttribute("nonce", cspNonce);
				document.head.appendChild(link);
				if (isCss) return new Promise((res, rej) => {
					const handleSettle = (e) => {
						link.removeEventListener("load", handleSettle);
						link.removeEventListener("error", handleSettle);
						if (e.type === "error") rej(/* @__PURE__ */ new Error(`Unable to preload CSS for ${dep}`));
						else res(e);
					};
					link.addEventListener("load", handleSettle);
					link.addEventListener("error", handleSettle);
				});
			});
		}).filter((p) => p !== void 0));
	}
	function handlePreloadError(err) {
		const e = new Event("vite:preloadError", { cancelable: true });
		e.payload = err;
		window.dispatchEvent(e);
		if (!e.defaultPrevented) throw err;
	}
	return promise.then((res) => {
		for (const item of res || []) {
			if (item.status !== "rejected") continue;
			handlePreloadError(item.reason);
		}
		return baseModule().catch(handlePreloadError);
	});
};
// ../../@vite-plugin-pwa/virtual:pwa-register
var autoUpdateMode = "true";
var selfDestroying = "false";
var auto = autoUpdateMode === "true";
var autoDestroy = selfDestroying === "true";
function registerSW(options = {}) {
	const { immediate = false, onNeedReload, onNeedRefresh, onOfflineReady, onRegistered, onRegisteredSW, onRegisterError } = options;
	let wb;
	let registerPromise;
	let sendSkipWaitingMessage;
	const updateServiceWorker = async (_reloadPage = true) => {
		await registerPromise;
		if (!auto) sendSkipWaitingMessage?.();
	};
	async function register() {
		if ("serviceWorker" in navigator) {
			wb = await __vitePreload(async () => {
				const { Workbox } = await import("./workbox-window.prod.es5-CzJxx9q2.js");
				return { Workbox };
			}, []).then(({ Workbox }) => {
				return new Workbox("/sw.js", {
					scope: "/",
					type: "classic"
				});
			}).catch((e) => {
				onRegisterError?.(e);
			});
			if (!wb) return;
			sendSkipWaitingMessage = () => {
				wb?.messageSkipWaiting();
			};
			if (!autoDestroy) {
				if (auto) {
					wb.addEventListener("activated", (event) => {
						if (event.isUpdate || event.isExternal) {
							if (onNeedReload) onNeedReload();
							else window.location.reload();
						}
					});
					wb.addEventListener("installed", (event) => {
						if (!event.isUpdate) onOfflineReady?.();
					});
				} else {
					let onNeedRefreshCalled = false;
					const showSkipWaitingPrompt = () => {
						onNeedRefreshCalled = true;
						wb?.addEventListener("controlling", (event) => {
							if (event.isUpdate) {
								if (onNeedReload) onNeedReload();
								else window.location.reload();
							}
						});
						onNeedRefresh?.();
					};
					wb.addEventListener("installed", (event) => {
						if (typeof event.isUpdate === "undefined") {
							if (typeof event.isExternal !== "undefined") {
								if (event.isExternal) showSkipWaitingPrompt();
								else !onNeedRefreshCalled && onOfflineReady?.();
							} else !onNeedRefreshCalled && onOfflineReady?.();
						} else if (!event.isUpdate) onOfflineReady?.();
					});
					wb.addEventListener("waiting", showSkipWaitingPrompt);
				}
			}
			wb.register({ immediate }).then((r) => {
				if (onRegisteredSW) onRegisteredSW("/sw.js", r);
				else onRegistered?.(r);
			}).catch((e) => {
				onRegisterError?.(e);
			});
		}
	}
	registerPromise = register();
	return updateServiceWorker;
}
// src/utils/appUpdater.ts
var APP_VERSION = "5.0.0";
var RELOAD_GUARD_KEY = "pm_last_auto_reload_ms";
var CHECK_INTERVAL_MS = 18e4;
var swRegistration = null;
var reloadScheduled = false;
var initialized = false;
var listeners = /* @__PURE__ */ new Set();
function notify(status, message) {
	listeners.forEach((cb) => cb(status, message));
}
function subscribeAppUpdateStatus(cb) {
	listeners.add(cb);
	return () => {
		listeners.delete(cb);
	};
}
function canSafelyReloadNow(force = false) {
	try {
		const last = Number(window.sessionStorage.getItem(RELOAD_GUARD_KEY) || "0");
		if (!force && Date.now() - last < 15e3) return false;
		window.sessionStorage.setItem(RELOAD_GUARD_KEY, String(Date.now()));
		return true;
	} catch {
		return !reloadScheduled;
	}
}
async function clearRuntimeCachesAndReload(reason, force = false) {
	if (reloadScheduled) return;
	if (!canSafelyReloadNow(force)) return;
	reloadScheduled = true;
	notify("updating", reason);
	try {
		if (swRegistration) {
			await swRegistration.update();
			if (swRegistration.waiting) swRegistration.waiting.postMessage({ type: "SKIP_WAITING" });
		}
	} catch {}
	try {
		if ("caches" in window) {
			const keys = await window.caches.keys();
			await Promise.all(keys.map((k) => window.caches.delete(k)));
		}
	} catch {}
	window.setTimeout(() => {
		window.location.reload();
	}, 900);
}
async function checkForAppUpdateNow(manual = false) {
	if (typeof window === "undefined" || !navigator.onLine) {
		if (manual) notify("idle");
		return false;
	}
	if (manual) notify("checking", "নতুন আপডেট যাচাই করা হচ্ছে...");
	let updated = false;
	try {
		if (swRegistration) {
			await swRegistration.update();
			if (swRegistration.waiting) {
				swRegistration.waiting.postMessage({ type: "SKIP_WAITING" });
				updated = true;
			}
		}
	} catch {}
	try {
		const res = await fetch(`/version.json?t=${Date.now()}`, {
			cache: "no-store",
			headers: { "Cache-Control": "no-cache" }
		});
		if (res.ok) {
			const remote = await res.json();
			if (remote?.buildId && remote.buildId !== "5.0.0-mxq37i6t") {
				updated = true;
				await clearRuntimeCachesAndReload(`নতুন ভার্সন (${remote.version || "5.0.0"}) পাওয়া গেছে — স্বয়ংক্রিয়ভাবে আপডেট হচ্ছে...`, manual);
				return true;
			}
		}
	} catch {}
	if (manual && !updated) {
		notify("up_to_date", `আপনি সর্বশেষ ভার্সন (v${APP_VERSION}) ব্যবহার করছেন`);
		window.setTimeout(() => notify("idle"), 3e3);
	}
	return updated;
}
function initAppAutoUpdater() {
	if (initialized || typeof window === "undefined") return;
	initialized = true;
	if ("serviceWorker" in navigator) {
		let hadController = Boolean(navigator.serviceWorker.controller);
		navigator.serviceWorker.addEventListener("controllerchange", () => {
			if (!hadController) {
				hadController = true;
				return;
			}
			if (!reloadScheduled && canSafelyReloadNow()) {
				reloadScheduled = true;
				notify("updating", "অ্যাপের নতুন আপডেট ইনস্টল হয়েছে — রিলোড হচ্ছে...");
				window.setTimeout(() => {
					window.location.reload();
				}, 1e3);
			}
		});
	}
	registerSW({
		immediate: true,
		onRegisteredSW(_swUrl, registration) {
			if (!registration) return;
			swRegistration = registration;
			if (registration.waiting) registration.waiting.postMessage({ type: "SKIP_WAITING" });
			registration.addEventListener("updatefound", () => {
				const installing = registration.installing;
				if (!installing) return;
				installing.addEventListener("statechange", () => {
					if (installing.state === "installed" && navigator.serviceWorker.controller) installing.postMessage({ type: "SKIP_WAITING" });
				});
			});
			window.setTimeout(() => {
				checkForAppUpdateNow(false);
			}, 400);
			window.setInterval(() => {
				if (navigator.onLine && document.visibilityState === "visible") checkForAppUpdateNow(false);
			}, CHECK_INTERVAL_MS);
		},
		onNeedRefresh() {
			clearRuntimeCachesAndReload("নতুন আপডেট পাওয়া গেছে — স্বয়ংক্রিয়ভাবে আপডেট হচ্ছে...");
		}
	});
	window.setTimeout(() => {
		checkForAppUpdateNow(false);
	}, 600);
	document.addEventListener("visibilitychange", () => {
		if (document.visibilityState === "visible" && navigator.onLine) checkForAppUpdateNow(false);
	});
	window.addEventListener("online", () => {
		checkForAppUpdateNow(false);
	});
}
// src/components/UpdateBanner.tsx
var UpdateBanner = () => {
	const [status, setStatus] = (0, import_react.useState)("idle");
	const [message, setMessage] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		return subscribeAppUpdateStatus((nextStatus, nextMsg) => {
			setStatus(nextStatus);
			setMessage(nextMsg || "");
		});
	}, []);
	if (status === "idle") return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "status",
		"aria-live": "polite",
		className: `no-print fixed top-16 left-1/2 -translate-x-1/2 z-50 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold shadow-lg transition-all ${status === "up_to_date" ? "bg-emerald-700 text-white" : "bg-[#0F2922] text-emerald-50 ring-1 ring-emerald-400/50"}`,
		children: [status === "up_to_date" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
			className: "h-4 w-4 text-emerald-300 shrink-0",
			"aria-hidden": "true"
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
			className: "h-4 w-4 animate-spin text-emerald-300 shrink-0",
			"aria-hidden": "true"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: message })]
	});
};
// src/hooks/useLocalStorage.ts
function isPlainObject(val) {
	return val !== null && typeof val === "object" && !Array.isArray(val);
}
function normalizeStoredValue(parsed, initialValue) {
	if (Array.isArray(initialValue)) return Array.isArray(parsed) ? parsed : initialValue;
	if (isPlainObject(initialValue)) {
		if (!isPlainObject(parsed)) return initialValue;
		const merged = {
			...initialValue,
			...parsed
		};
		for (const [k, defVal] of Object.entries(initialValue)) {
			const parsedVal = parsed[k];
			if (Array.isArray(defVal)) merged[k] = Array.isArray(parsedVal) ? parsedVal : defVal;
			else if (isPlainObject(defVal)) merged[k] = isPlainObject(parsedVal) ? {
				...defVal,
				...parsedVal
			} : defVal;
		}
		return merged;
	}
	if (typeof initialValue === "number") return typeof parsed === "number" && Number.isFinite(parsed) ? parsed : initialValue;
	if (typeof initialValue === "boolean") return typeof parsed === "boolean" ? parsed : initialValue;
	if (typeof initialValue === "string") return typeof parsed === "string" ? parsed : initialValue;
	return parsed ?? initialValue;
}
function useLocalStorage(key, initialValue) {
	const initialRef = (0, import_react.useRef)(initialValue);
	initialRef.current = initialValue;
	const [storedValue, setStoredValue] = (0, import_react.useState)(() => {
		try {
			const item = window.localStorage.getItem(key);
			if (item === null) return initialValue;
			return normalizeStoredValue(JSON.parse(item), initialValue);
		} catch {
			return initialValue;
		}
	});
	const valueRef = (0, import_react.useRef)(storedValue);
	valueRef.current = storedValue;
	const setValue = (0, import_react.useCallback)((value) => {
		const nextValue = value instanceof Function ? value(valueRef.current) : value;
		valueRef.current = nextValue;
		setStoredValue(nextValue);
		let serialized = "";
		try {
			serialized = JSON.stringify(nextValue);
			window.localStorage.setItem(key, serialized);
		} catch {}
		if (serialized) idbSetItem(key, serialized);
		queueMicrotask(() => {
			window.dispatchEvent(new CustomEvent("local-storage-sync", { detail: { key } }));
		});
	}, [key]);
	(0, import_react.useEffect)(() => {
		const handleSync = (e) => {
			const customEvent = e;
			if (customEvent.detail?.key === key || customEvent.detail?.key === "*") try {
				const item = window.localStorage.getItem(key);
				const next = item !== null ? normalizeStoredValue(JSON.parse(item), initialRef.current) : initialRef.current;
				if (JSON.stringify(valueRef.current) === JSON.stringify(next)) return;
				valueRef.current = next;
				setStoredValue(next);
			} catch {}
		};
		window.addEventListener("local-storage-sync", handleSync);
		return () => window.removeEventListener("local-storage-sync", handleSync);
	}, [key]);
	return [storedValue, setValue];
}
// src/App.tsx
var loadApplications = () => __vitePreload(() => import("./ApplicationsPage-Ccrhr7Hl.js"), __vite__mapDeps([0,1,2,3,4,5,6]));
var loadMonthlyFln = () => __vitePreload(() => import("./MonthlyFlnPage-DR5GcY7-.js"), __vite__mapDeps([7,1,2,3,4,5,6]));
var loadEvaluation = () => __vitePreload(() => import("./EvaluationPage-CebYK2HU.js"), __vite__mapDeps([8,1,2,3,9,10,4,6]));
var loadContinuousAttendance = () => __vitePreload(() => import("./ContinuousAttendancePage-BZi6FDJs.js"), __vite__mapDeps([11,1,2,3,4,9,12,6,10]));
var loadSchoolRoutine = () => __vitePreload(() => import("./SchoolRoutinePage-DhxB8vby.js"), __vite__mapDeps([13,1,2,3,4,9,14,6]));
var loadSchoolPortal = () => __vitePreload(() => import("./SchoolPortalPage-DumRj4aq.js"), __vite__mapDeps([15,1,2,3,4,9,14,12,6,10]));
var loadCertificates = () => __vitePreload(() => import("./CertificatesPage-vbFrr1N_.js"), __vite__mapDeps([16,1,2,3,4,6]));
var loadStudents = () => __vitePreload(() => import("./StudentsPage-CHXBsgEm.js"), __vite__mapDeps([17,1,2,3,4,12,10,5,6]));
var loadNotices = () => __vitePreload(() => import("./NoticesPage-CpjcW9y8.js"), __vite__mapDeps([18,1,2,3,4,6]));
var loadPortfolio = () => __vitePreload(() => import("./PortfolioPage-CB8tcn-V.js"), __vite__mapDeps([19,1,2,3,4]));
var loadInfoPages = () => __vitePreload(() => import("./InfoPages-QOOdxzx9.js"), __vite__mapDeps([20,1,2,3,4]));
function isDynamicImportError(err) {
	const msg = err instanceof Error ? err.message : String(err || "");
	return msg.includes("Failed to fetch dynamically imported module") || msg.includes("Importing a module script failed") || msg.includes("Loading chunk") || msg.includes("error loading dynamically imported module");
}
function lazyWithRetry(loader) {
	return (0, import_react.lazy)(async () => {
		const retryDelays = [300, 800];
		let lastError;
		for (let attempt = 0; attempt <= retryDelays.length; attempt += 1) try {
			return await loader();
		} catch (err) {
			lastError = err;
			if (!isDynamicImportError(err) || attempt === retryDelays.length) break;
			await new Promise((resolve) => window.setTimeout(resolve, retryDelays[attempt]));
		}
		if (typeof window !== "undefined" && isDynamicImportError(lastError)) try {
			const key = "pm_chunk_reload_guard";
			const lastReload = Number(window.sessionStorage.getItem(key) || "0");
			if (Date.now() - lastReload > 15e3) {
				window.sessionStorage.setItem(key, String(Date.now()));
				window.location.reload();
				return new Promise(() => {});
			}
		} catch {}
		throw lastError;
	});
}
var ApplicationsPage = lazyWithRetry(loadApplications);
var MonthlyFlnPage = lazyWithRetry(loadMonthlyFln);
var EvaluationPage = lazyWithRetry(loadEvaluation);
var ContinuousAttendancePage = lazyWithRetry(loadContinuousAttendance);
var SchoolRoutinePage = lazyWithRetry(loadSchoolRoutine);
var SchoolPortalPage = lazyWithRetry(loadSchoolPortal);
var CertificatesPage = lazyWithRetry(loadCertificates);
var StudentsPage = lazyWithRetry(loadStudents);
var NoticesPage = lazyWithRetry(loadNotices);
var PortfolioPage = lazyWithRetry(loadPortfolio);
var InfoPages = lazyWithRetry(loadInfoPages);
var PREFETCH_MAP = {
	applications: loadApplications,
	monthly_fln: loadMonthlyFln,
	evaluation: loadEvaluation,
	continuous_attendance: loadContinuousAttendance,
	school_routine: loadSchoolRoutine,
	school_portal: loadSchoolPortal,
	certificates: loadCertificates,
	students: loadStudents,
	notices: loadNotices,
	portfolio: loadPortfolio,
	about: loadInfoPages,
	contact: loadInfoPages,
	privacy_policy: loadInfoPages,
	terms: loadInfoPages,
	return_refund: loadInfoPages,
	delivery_policy: loadInfoPages,
	pricing: loadInfoPages
};
function RouteSkeleton() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-4 sm:px-6 pt-6 space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-16 rounded-2xl bg-white border border-slate-200 animate-pulse" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-64 rounded-2xl bg-white border border-slate-200 animate-pulse" })]
	});
}
function App() {
	const [route, setRoute] = (0, import_react.useState)(() => {
		const raw = window.location.hash.replace("#", "");
		return raw && (raw === "home" || PREFETCH_MAP[raw]) ? raw : "home";
	});
	const [profile, setProfile] = useLocalStorage("teacher_profile_data", DEFAULT_PROFILE);
	const [notices, setNotices] = useLocalStorage("app_notices_v1", INITIAL_NOTICES);
	const [featureSettings] = useLocalStorage("app_feature_settings_v1", DEFAULT_FEATURE_SETTINGS);
	const [seenNoticesCount, setSeenNoticesCount] = useLocalStorage("last_seen_notices_count", 0);
	const [profileModalOpen, setProfileModalOpen] = (0, import_react.useState)(false);
	const [backupModalOpen, setBackupModalOpen] = (0, import_react.useState)(false);
	const [desktopModalOpen, setDesktopModalOpen] = (0, import_react.useState)(false);
	const [printReady, setPrintReady] = (0, import_react.useState)(false);
	const safeNotices = Array.isArray(notices) ? notices : INITIAL_NOTICES;
	const activeNoticesCount = safeNotices.filter((n) => n && n.isActive !== false).length;
	const unreadNotices = Math.max(0, activeNoticesCount - seenNoticesCount);
	const handleSaveProfile = (0, import_react.useCallback)((nextProfile) => {
		setProfile(nextProfile);
	}, [setProfile]);
	(0, import_react.useEffect)(() => {
		migrateOfflineWorkspaceData();
		try {
			if (window.localStorage.getItem("default_profile_zulfikar_v1")) return;
			if ((profile?.name || "").includes("আখতার হোসেন") || profile?.school === "আদর্শ সরকারি প্রাথমিক বিদ্যালয়" || profile?.upazila === "সেনবাগ" || profile?.district === "নোয়াখালী" || profile?.phone === "01700000000") setProfile(DEFAULT_PROFILE);
			else if (!profile?.villagePost) setProfile({
				...DEFAULT_PROFILE,
				...profile,
				villagePost: DEFAULT_PROFILE.villagePost
			});
			const rawStudents = window.localStorage.getItem("students_list_v1");
			if (rawStudents) {
				const parsedStudents = JSON.parse(rawStudents);
				if (Array.isArray(parsedStudents)) {
					const updatedStudents = parsedStudents.map((s) => {
						if (s?.village === "ছাতারপাইয়া") return {
							...s,
							village: "কোলা"
						};
						if (s?.village === "কানকিরহাট") return {
							...s,
							village: "মাড়িয়ালা"
						};
						return s;
					});
					window.localStorage.setItem("students_list_v1", JSON.stringify(updatedStudents));
				}
			}
			window.localStorage.setItem("default_profile_zulfikar_v1", "1");
		} catch {}
	}, [profile, setProfile]);
	(0, import_react.useEffect)(() => {
		const onHashChange = () => {
			const raw = window.location.hash.replace("#", "");
			setRoute(raw && (raw === "home" || PREFETCH_MAP[raw]) ? raw : "home");
			setPrintReady(false);
		};
		window.addEventListener("hashchange", onHashChange);
		return () => window.removeEventListener("hashchange", onHashChange);
	}, []);
	(0, import_react.useEffect)(() => {
		const loaders = Object.values(PREFETCH_MAP).filter(Boolean);
		let cancelled = false;
		const timer = window.setTimeout(async () => {
			for (const loader of loaders) {
				if (cancelled) break;
				await loader().catch(() => {});
				await new Promise((resolve) => window.setTimeout(resolve, 120));
			}
		}, 2e3);
		return () => {
			cancelled = true;
			window.clearTimeout(timer);
		};
	}, []);
	const handleNavigate = (0, import_react.useCallback)((nextRoute) => {
		setPrintReady(false);
		setRoute(nextRoute);
		window.location.hash = nextRoute === "home" ? "" : nextRoute;
		window.scrollTo({
			top: 0,
			behavior: "instant"
		});
	}, []);
	const handlePrefetch = (0, import_react.useCallback)((target) => {
		const loader = PREFETCH_MAP[target];
		if (loader) loader().catch(() => {});
	}, []);
	const handleMarkAllRead = (0, import_react.useCallback)(() => {
		setSeenNoticesCount(activeNoticesCount);
	}, [activeNoticesCount, setSeenNoticesCount]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col bg-[#F6F7F4] text-slate-900",
		children: [
			!printReady && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {
				currentRoute: route,
				onNavigate: handleNavigate,
				onPrefetch: handlePrefetch,
				unreadNotices,
				onOpenProfile: () => setProfileModalOpen(true),
				onOpenBackup: () => setBackupModalOpen(true),
				onOpenDesktop: () => setDesktopModalOpen(true)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "flex-1",
				children: route === "home" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HomeDashboard, {
					profile,
					notices: safeNotices,
					featureSettings,
					onNavigate: handleNavigate,
					onPrefetch: handlePrefetch,
					onOpenProfile: () => setProfileModalOpen(true),
					onOpenBackup: () => setBackupModalOpen(true),
					onOpenDesktop: () => setDesktopModalOpen(true)
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Suspense, {
					fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RouteSkeleton, {}),
					children: [
						route === "applications" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ApplicationsPage, {
							profile,
							onNavigate: handleNavigate
						}),
						route === "monthly_fln" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MonthlyFlnPage, {
							profile,
							onNavigate: handleNavigate
						}),
						route === "evaluation" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EvaluationPage, {
							profile,
							onNavigate: handleNavigate
						}),
						route === "continuous_attendance" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContinuousAttendancePage, {
							profile,
							onNavigate: handleNavigate
						}),
						route === "school_routine" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SchoolRoutinePage, {
							profile,
							onNavigate: handleNavigate
						}),
						route === "school_portal" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SchoolPortalPage, {
							profile,
							onNavigate: handleNavigate
						}),
						route === "certificates" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CertificatesPage, {
							profile,
							onNavigate: handleNavigate,
							printReady,
							onTogglePrintReady: () => setPrintReady((v) => !v)
						}),
						route === "students" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StudentsPage, {
							profile,
							onNavigate: handleNavigate
						}),
						route === "notices" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NoticesPage, {
							profile,
							notices: safeNotices,
							onUpdateNotices: setNotices,
							onNavigate: handleNavigate,
							onMarkAllRead: handleMarkAllRead,
							printReady,
							onTogglePrintReady: () => setPrintReady((v) => !v)
						}),
						route === "portfolio" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PortfolioPage, { onNavigate: handleNavigate }),
						(route === "about" || route === "contact" || route === "privacy_policy" || route === "terms" || route === "return_refund" || route === "delivery_policy" || route === "pricing") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoPages, {
							route,
							onNavigate: handleNavigate
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProfileModal, {
				isOpen: profileModalOpen,
				onClose: () => setProfileModalOpen(false),
				profile,
				onSave: handleSaveProfile
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocalBackupModal, {
				isOpen: backupModalOpen,
				onClose: () => setBackupModalOpen(false)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DesktopLinkModal, {
				isOpen: desktopModalOpen,
				onClose: () => setDesktopModalOpen(false)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PWAInstallPopup, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UpdateBanner, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfflineIndicator, {})
		]
	});
}
// src/components/ErrorBoundary.tsx
var ErrorBoundary = class extends import_react.Component {
	constructor(props) {
		super(props);
		this.handleReload = async () => {
			try {
				if ("caches" in window) {
					const keys = await window.caches.keys();
					await Promise.all(keys.map((k) => window.caches.delete(k)));
				}
			} catch {}
			window.location.reload();
		};
		this.state = {
			hasError: false,
			errorMessage: ""
		};
	}
	static getDerivedStateFromError(error) {
		return {
			hasError: true,
			errorMessage: error?.message || "অপ্রত্যাশিত ত্রুটি ঘটেছে।"
		};
	}
	componentDidCatch(error, info) {
		console.error("Application ErrorBoundary:", error, info);
		const msg = error?.message || "";
		if ((msg.includes("Failed to fetch dynamically imported module") || msg.includes("Importing a module script failed") || msg.includes("Loading chunk") || msg.includes("error loading dynamically imported module")) && typeof window !== "undefined") try {
			const guardKey = "pm_eb_chunk_reload_ms";
			const last = Number(window.sessionStorage.getItem(guardKey) || "0");
			if (Date.now() - last > 15e3) {
				window.sessionStorage.setItem(guardKey, String(Date.now()));
				window.location.reload();
			}
		} catch {}
	}
	render() {
		if (this.state.hasError) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "min-h-screen flex items-center justify-center bg-[#F6F7F4] p-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-md w-full rounded-2xl border border-rose-200 bg-white p-6 shadow-sm space-y-4 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-rose-50 text-rose-600",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-6 w-6" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-bold text-slate-900",
						children: "সাময়িক সমস্যা হয়েছে"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs sm:text-sm text-slate-600 leading-relaxed",
						children: "অ্যাপটি পুনরায় লোড করলে সমস্যার সমাধান হয়ে যাবে। আপনার সংরক্ষিত ডাটা নিরাপদ রয়েছে।"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => void this.handleReload(),
						className: "inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "পুনরায় চালু করুন" })]
					})
				]
			})
		});
		return this.props.children;
	}
};
// src/main.tsx
initAppAutoUpdater();
hydratePhoneStorage();
(0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorBoundary, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(App, {}) }));
export { getSubjectPassMarks as _, INITIAL_NOTICES as a, DPE_LOGO_SRC as c, OfficialWatermark as d, calculateGpaGrade as f, getLocalIsoDate as g, getFormattedBanglaDate as h, HOLIDAYS_2026 as i, GOVT_MONOGRAM_SRC as l, downloadJsonFile as m, __vitePreload as n, OFFICIAL_PORTALS as o, calculateNctbPrimaryGrade as p, CLASS_LEVELS as r, SUBJECTS_BY_CLASS as s, useLocalStorage as t, OfficialA4Letterhead as u, toBanglaDigit as v };
