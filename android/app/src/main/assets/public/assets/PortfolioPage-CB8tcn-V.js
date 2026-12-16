import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { r as require_react, t as require_jsx_runtime } from "./vendor-react-CVQ4gMeL.js";
import { M as Mail, O as Phone, V as Globe, it as CodeXml, j as MapPin, lt as CircleCheck, u as TrendingUp, x as Send } from "./vendor-ui-CEYkt3AX.js";
import { t as PageShell } from "./PageShell-IXrDXyRz.js";
// src/assets/images/digital_studio_desk_1794703906737.jpg
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var digital_studio_desk_1794703906737_default = "/assets/digital_studio_desk_1794703906737-ktIJ7BBC.jpg";
// src/pages/PortfolioPage.tsx
var import_jsx_runtime = require_jsx_runtime();
function PortfolioPage({ onNavigate }) {
	const [lang, setLang] = (0, import_react.useState)("bn");
	const [sent, setSent] = (0, import_react.useState)(false);
	const [msgForm, setMsgForm] = (0, import_react.useState)({
		name: "",
		email: "",
		message: ""
	});
	const handleSubmit = (e) => {
		e.preventDefault();
		setSent(true);
		setMsgForm({
			name: "",
			email: "",
			message: ""
		});
		setTimeout(() => setSent(false), 3500);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageShell, {
		title: lang === "bn" ? "শিক্ষক ও ডেভেলপার পরিচিতি — জুলফিকার রহমান" : "Profile — Zulfikar Rahman",
		subtitle: "Assistant Teacher · 82 No. Kola Govt. Primary School, Assasuni, Satkhira",
		onNavigate,
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => setLang(lang === "bn" ? "en" : "bn"),
			className: "inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-bold text-slate-800 hover:bg-slate-50",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { className: "h-4 w-4 text-emerald-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "bn" ? "EN" : "বাংলা" })]
		}),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 flex flex-col justify-center space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold text-emerald-700",
								children: lang === "bn" ? "৮২ নং কোলা সরকারি প্রাথমিক বিদ্যালয় · আশাশুনি, সাতক্ষীরা" : "82 No. Kola Govt. Primary School · Assasuni, Satkhira"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-2xl sm:text-3xl font-bold text-slate-900 leading-tight",
								children: lang === "bn" ? "জুলফিকার রহমান" : "Zulfikar Rahman"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium text-slate-600",
								children: lang === "bn" ? "সহকারী শিক্ষক, ৮২ নং কোলা সরকারি প্রাথমিক বিদ্যালয়, আশাশুনি, সাতক্ষীরা।" : "Assistant Teacher, 82 No. Kola Govt. Primary School, Assasuni, Satkhira."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-slate-700 leading-relaxed",
								children: lang === "bn" ? "শিক্ষাব্যবস্থাকে ডিজিটাল ও সহজতর করার লক্ষ্যে এবং প্রাথমিক বিদ্যালয়ের দৈনন্দিন ধারাবাহিক মূল্যায়ন হাজিরা, মাসিক FLN প্রতিবেদন, মূল্যায়ন রেকর্ড, শিক্ষার্থীর আইডি ও প্রবেশপত্র এবং দাপ্তরিক প্রশাসনিক কাজ দ্রুত সম্পন্ন করতে \"প্রাইমারি মাস্টার\" প্ল্যাটফর্মটি সাজানো হয়েছে।" : "Dedicated to modernizing primary school administration with offline-first digital tools for continuous assessment attendance, monthly FLN competency reports, student evaluation records, ID/admit cards, and official workflows."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap gap-4 pt-2 text-xs text-slate-600",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4 text-emerald-700" }), lang === "bn" ? "কোলা, মাড়িয়ালা, আশাশুনি, সাতক্ষীরা" : "Kola, Mariala, Assasuni, Satkhira"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1.5 tabular-nums",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4 text-emerald-700" }), lang === "bn" ? "০১৭৬৭৭৯২২৪৯" : "01767792249"]
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "lg:col-span-5 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 min-h-[240px]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: digital_studio_desk_1794703906737_default,
							alt: "Primary Teacher Digital Workspace",
							referrerPolicy: "no-referrer",
							className: "h-full w-full object-cover"
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "grid grid-cols-1 md:grid-cols-3 gap-4",
					children: [
						{
							icon: CodeXml,
							title: lang === "bn" ? "ওয়েব ও অ্যাপ ডেভেলপমেন্ট" : "Web & App Development",
							desc: lang === "bn" ? "দ্রুতগতির রেসপন্সিভ ওয়ার্ডপ্রেস ও কাস্টম ওয়েব অ্যাপ্লিকেশন, স্কুল ম্যানেজমেন্ট সিস্টেম ও PWA তৈরি।" : "Fast responsive WordPress websites, custom school management web apps, and mobile-ready PWAs."
						},
						{
							icon: TrendingUp,
							title: lang === "bn" ? "ডিজিটাল মার্কেটিং ও SEO" : "Digital Marketing & SEO",
							desc: lang === "bn" ? "গুগল সার্চ অপ্টিমাইজেশন, সোশ্যাল মিডিয়া ক্যাম্পেইন ও ব্র্যান্ড গ্রোথ স্ট্র্যাটেজি।" : "Search engine optimization, conversion-focused ad campaigns, and brand growth strategies."
						},
						{
							icon: Mail,
							title: lang === "bn" ? "শিক্ষকদের আইসিটি ও ফ্রিল্যান্সিং" : "Educator ICT & Freelancing",
							desc: lang === "bn" ? "শিক্ষকদের জন্য ডিজিটাল দক্ষতা উন্নয়ন ও পার্ট-টাইম ফ্রিল্যান্সিং গাইডলাইন।" : "Practical ICT training and part-time freelancing mentorship tailored for educators."
						}
					].map((srv) => {
						const Icon = srv.icon;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-white border border-slate-200 p-5 space-y-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-base font-bold text-slate-900",
									children: srv.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs sm:text-sm text-slate-600 leading-relaxed",
									children: srv.desc
								})
							]
						}, srv.title);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 max-w-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-lg font-bold text-slate-900 mb-1",
							children: lang === "bn" ? "প্রজেক্ট বা পরামর্শের জন্য যোগাযোগ করুন" : "Get in Touch for Projects"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500 mb-4",
							children: lang === "bn" ? "কাস্টম স্কুল ওয়েবসাইট বা ডিজিটাল সেবার জন্য বার্তা পাঠান।" : "Send a message for custom school portals, WordPress builds, or digital consulting."
						}),
						sent ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl bg-emerald-50 border border-emerald-200 p-4 flex items-center gap-2.5 text-sm font-semibold text-emerald-800",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-5 w-5 text-emerald-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "bn" ? "ধন্যবাদ! আপনার বার্তাটি সফলভাবে গৃহীত হয়েছে।" : "Thank you! Your message has been received." })]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleSubmit,
							className: "space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										required: true,
										placeholder: lang === "bn" ? "আপনার নাম" : "Your Name",
										value: msgForm.name,
										onChange: (e) => setMsgForm({
											...msgForm,
											name: e.target.value
										}),
										className: "rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "email",
										required: true,
										placeholder: lang === "bn" ? "ইমেইল ঠিকানা" : "Email Address",
										value: msgForm.email,
										onChange: (e) => setMsgForm({
											...msgForm,
											email: e.target.value
										}),
										className: "rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									rows: 3,
									required: true,
									placeholder: lang === "bn" ? "আপনার বার্তা লিখুন..." : "Write your message...",
									value: msgForm.message,
									onChange: (e) => setMsgForm({
										...msgForm,
										message: e.target.value
									}),
									className: "w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "submit",
									className: "inline-flex items-center gap-1.5 rounded-xl bg-[#102A23] px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-900",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "bn" ? "বার্তা পাঠান" : "Send Message" })]
								})
							]
						})
					]
				})
			]
		})
	});
}
export { PortfolioPage as default };
