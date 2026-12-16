import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { r as require_react, t as require_jsx_runtime } from "./vendor-react-CVQ4gMeL.js";
import { D as Plus, _t as CalendarDays, at as Clock, d as Trash2, ht as Calendar, k as Pencil, lt as CircleCheck, p as Table2, w as RotateCcw } from "./vendor-ui-CEYkt3AX.js";
import { d as OfficialWatermark, r as CLASS_LEVELS, s as SUBJECTS_BY_CLASS, t as useLocalStorage, u as OfficialA4Letterhead, v as toBanglaDigit } from "./index-N3Wr2xxv.js";
import { n as smartExportWord, t as PageShell } from "./PageShell-IXrDXyRz.js";
import { n as EVALUATION_TERMS } from "./evaluationSchema2026-DOuymXvC.js";
import { i as buildDefaultSchoolRoutineStore, n as ROUTINE_WEEKDAYS, t as PERIOD_TIME_SLOTS } from "./schoolDefaults-BOeH3wDm.js";
import { n as exportElementToA4Pdf, t as triggerSmartPrint } from "./printHelper-CJLfO7hw.js";
// src/pages/SchoolRoutinePage.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function SchoolRoutinePage({ profile, onNavigate }) {
	const defaultStore = (0, import_react.useMemo)(() => buildDefaultSchoolRoutineStore(profile.name), [profile.name]);
	const [store, setStore] = useLocalStorage("school_routine_data_v1", defaultStore);
	const [activeTab, setActiveTab] = (0, import_react.useState)("class_routine");
	const [selectedClass, setSelectedClass] = (0, import_react.useState)("পঞ্চম শ্রেণি");
	const [selectedTerm, setSelectedTerm] = (0, import_react.useState)("১ম প্রান্তিক");
	const [holidayTypeFilter, setHolidayTypeFilter] = (0, import_react.useState)("সকল");
	const [statusBanner, setStatusBanner] = (0, import_react.useState)(null);
	const [editingSlot, setEditingSlot] = (0, import_react.useState)(null);
	const [examForm, setExamForm] = (0, import_react.useState)({
		classLevel: "পঞ্চম শ্রেণি",
		date: "২০২৬-০৪-১৯",
		dayName: "রবিবার",
		time: "সকাল ১০:০০ – ১২:৩০",
		subject: "আমার বাংলা বই",
		room: "কক্ষ নং ০১"
	});
	const [holidayForm, setHolidayForm] = (0, import_react.useState)({
		title: "",
		dateText: "",
		days: "১ দিন",
		type: "সরকারি ছুটি"
	});
	const [exportingPdf, setExportingPdf] = (0, import_react.useState)(false);
	const [exportingWord, setExportingWord] = (0, import_react.useState)(false);
	const sheetRef = (0, import_react.useRef)(null);
	const classSlotsMap = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		(store?.classSlots || []).filter((s) => s.classLevel === selectedClass).forEach((s) => {
			map.set(`${s.day}::${s.period}`, s);
		});
		return map;
	}, [store?.classSlots, selectedClass]);
	const filteredExamEntries = (0, import_react.useMemo)(() => {
		return (store?.examEntries || []).filter((e) => e.term === selectedTerm && (selectedClass === "সকল শ্রেণি" || e.classLevel === selectedClass));
	}, [
		store?.examEntries,
		selectedTerm,
		selectedClass
	]);
	const filteredHolidays = (0, import_react.useMemo)(() => {
		return (store?.holidays || []).filter((h) => holidayTypeFilter === "সকল" || h.type === holidayTypeFilter);
	}, [store?.holidays, holidayTypeFilter]);
	const handleSaveSlot = (e) => {
		e.preventDefault();
		if (!editingSlot) return;
		setStore((prev) => {
			const prevSlots = prev?.classSlots || [];
			const nextSlots = prevSlots.some((s) => s.id === editingSlot.id) ? prevSlots.map((s) => s.id === editingSlot.id ? editingSlot : s) : [...prevSlots, editingSlot];
			return {
				...prev,
				classSlots: nextSlots
			};
		});
		setStatusBanner(`${editingSlot.classLevel} (${editingSlot.day}, ${toBanglaDigit(editingSlot.period)}ম পিরিয়ড) রুটিন আপডেট হয়েছে।`);
		setEditingSlot(null);
	};
	const handleAddExamEntry = (e) => {
		e.preventDefault();
		if (!examForm.subject.trim()) return;
		const item = {
			id: `ex-${Date.now()}`,
			term: selectedTerm,
			classLevel: examForm.classLevel,
			date: examForm.date.trim() || "২০২৬-০৪-২০",
			dayName: examForm.dayName,
			time: examForm.time.trim() || "সকাল ১০:০০ – ১২:৩০",
			subject: examForm.subject.trim(),
			room: examForm.room.trim() || "কক্ষ নং ০১"
		};
		setStore((prev) => ({
			...prev,
			examEntries: [...prev?.examEntries || [], item]
		}));
		setStatusBanner(`${item.classLevel}-এর "${item.subject}" পরীক্ষার সময়সূচি যুক্ত হয়েছে।`);
	};
	const handleAddHoliday = (e) => {
		e.preventDefault();
		if (!holidayForm.title.trim() || !holidayForm.dateText.trim()) return;
		const nextItem = {
			id: `hol-${Date.now()}`,
			sl: toBanglaDigit((store?.holidays || []).length + 1),
			title: holidayForm.title.trim(),
			dateText: holidayForm.dateText.trim(),
			days: holidayForm.days.trim() || "১ দিন",
			type: holidayForm.type
		};
		setStore((prev) => ({
			...prev,
			holidays: [...prev?.holidays || [], nextItem]
		}));
		setHolidayForm({
			title: "",
			dateText: "",
			days: "১ দিন",
			type: "সরকারি ছুটি"
		});
		setStatusBanner(`"${nextItem.title}" ২০২৬ শিক্ষাপঞ্জিতে যুক্ত হয়েছে।`);
	};
	const activeFilename = activeTab === "class_routine" ? `class-routine-${selectedClass}`.replace(/\s+/g, "-") : activeTab === "exam_routine" ? `exam-routine-${selectedTerm}`.replace(/\s+/g, "-") : "academic-holiday-calendar-2026";
	const handleExportPdf = async () => {
		if (!sheetRef.current || exportingPdf) return;
		setExportingPdf(true);
		try {
			await exportElementToA4Pdf(sheetRef.current, activeFilename, { orientation: activeTab === "class_routine" ? "landscape" : "portrait" });
		} catch {
			setStatusBanner("PDF তৈরি করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।");
			window.dispatchEvent(new CustomEvent("app-print-status", { detail: {
				state: "error",
				message: "PDF তৈরি করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।"
			} }));
		} finally {
			setExportingPdf(false);
		}
	};
	const handleExportWord = async () => {
		if (!sheetRef.current || exportingWord) return;
		setExportingWord(true);
		try {
			await smartExportWord({
				element: sheetRef.current,
				filename: activeFilename,
				orientation: activeTab === "class_routine" ? "landscape" : "portrait"
			});
		} catch {
			setStatusBanner("MS Word (.docx) ফাইল তৈরি করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।");
			window.dispatchEvent(new CustomEvent("app-print-status", { detail: {
				state: "error",
				message: "MS Word (.docx) ফাইল তৈরি করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।"
			} }));
		} finally {
			setExportingWord(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageShell, {
		title: "ক্লাস রুটিন, পরীক্ষার সূচি ও শিক্ষাপঞ্জি (২০২৬)",
		subtitle: "শ্রেণিভিত্তিক সাপ্তাহিক রুটিন, সাময়িক পরীক্ষার সময়সূচি এবং সরকারি ছুটির তালিকা ও A4 প্রিন্ট",
		onNavigate,
		onPrint: () => triggerSmartPrint({
			element: sheetRef.current,
			filename: activeFilename,
			orientation: activeTab === "class_routine" ? "landscape" : "portrait"
		}),
		printLabel: "A4 প্রিন্ট করুন",
		onExportPdf: handleExportPdf,
		exportingPdf,
		onExportWord: handleExportWord,
		exportingWord,
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => {
				setStore(defaultStore);
				setStatusBanner("২০২৬ সালের ডিফল্ট রুটিন ও শিক্ষাপঞ্জি রিস্টোর করা হয়েছে।");
			},
			className: "inline-flex h-10 items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-stone-50 whitespace-nowrap shrink-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {
				className: "h-3.5 w-3.5",
				"aria-hidden": "true"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ডিফল্ট রিস্টোর" })]
		}),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "no-print mb-5 rounded-2xl border border-stone-200 bg-white p-4 space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "inline-flex flex-wrap gap-1.5 rounded-xl bg-stone-100 p-1",
							children: [
								{
									id: "class_routine",
									label: "সাপ্তাহিক ক্লাস রুটিন",
									icon: Table2
								},
								{
									id: "exam_routine",
									label: "পরীক্ষার সময়সূচি",
									icon: Calendar
								},
								{
									id: "holidays",
									label: "শিক্ষাপঞ্জি ও ছুটির তালিকা",
									icon: CalendarDays
								}
							].map((tab) => {
								const Icon = tab.icon;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setActiveTab(tab.id),
									className: `inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${activeTab === tab.id ? "bg-[#0F2922] text-white" : "text-slate-700 hover:bg-white/70"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
										className: "h-4 w-4",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tab.label })]
								}, tab.id);
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2 text-xs text-slate-600",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
								className: "h-3.5 w-3.5 text-emerald-700",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["সমাবেশ: ", store?.assemblyTime || defaultStore.assemblyTime] })]
						})]
					}),
					activeTab === "class_routine" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2 pt-2 border-t border-stone-100",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-semibold text-slate-600 mr-1",
							children: "শ্রেণি:"
						}), CLASS_LEVELS.map((cls) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setSelectedClass(cls),
							className: `min-h-[38px] rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${selectedClass === cls ? "bg-emerald-700 text-white" : "border border-stone-200 bg-stone-50 text-slate-700 hover:bg-stone-100"}`,
							children: cls
						}, cls))]
					}),
					activeTab === "exam_routine" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-3 pt-2 border-t border-stone-100",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-1.5",
							children: EVALUATION_TERMS.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setSelectedTerm(t),
								className: `min-h-[38px] rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${selectedTerm === t ? "bg-emerald-700 text-white" : "border border-stone-200 bg-stone-50 text-slate-700 hover:bg-stone-100"}`,
								children: t
							}, t))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: selectedClass,
							onChange: (e) => setSelectedClass(e.target.value),
							className: "h-9 rounded-xl border border-stone-200 bg-stone-50 px-3 text-xs font-semibold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "সকল শ্রেণি",
								children: "সকল শ্রেণি"
							}), CLASS_LEVELS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: c,
								children: c
							}, c))]
						})]
					}),
					activeTab === "holidays" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap items-center gap-2 pt-2 border-t border-stone-100",
						children: [
							"সকল",
							"সরকারি ছুটি",
							"জাতীয় দিবস",
							"অবকাশ",
							"বিদ্যালয় অনুষ্ঠান"
						].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setHolidayTypeFilter(t),
							className: `min-h-[38px] rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${holidayTypeFilter === t ? "bg-emerald-700 text-white" : "border border-stone-200 bg-stone-50 text-slate-700 hover:bg-stone-100"}`,
							children: t
						}, t))
					})
				]
			}),
			statusBanner && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				role: "status",
				className: "no-print mb-4 flex items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs sm:text-sm font-medium text-emerald-950",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
						className: "h-4 w-4 text-emerald-700 shrink-0",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: statusBanner })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setStatusBanner(null),
					className: "text-xs font-semibold text-emerald-800 hover:underline",
					children: "বন্ধ"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				ref: sheetRef,
				className: `${activeTab === "class_routine" ? "a4-landscape-sheet" : "a4-paper-sheet"} relative rounded-2xl border border-stone-200 bg-white p-5 sm:p-8 space-y-5`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficialWatermark, {}),
					activeTab === "class_routine" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficialA4Letterhead, {
						schoolName: profile.school || "৮২ নং কোলা সরকারি প্রাথমিক বিদ্যালয়",
						addressLine: `${profile.villagePost ? `${profile.villagePost}, ` : ""}${profile.upazila || "আশাশুনি"}, ${profile.district || "সাতক্ষীরা"}`,
						documentTitle: `সাপ্তাহিক শ্রেণি রুটিন ২০২৬ — ${selectedClass}`,
						subtitle: `প্রাত্যহিক সমাবেশ: ${store?.assemblyTime || defaultStore.assemblyTime} · টিফিন বিরতি: ${store?.tiffinTime || defaultStore.tiffinTime}`
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-x-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full border-collapse text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "bg-stone-100 text-slate-900",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "border border-slate-300 px-3 py-2 text-left w-28",
									children: "বার / দিন"
								}), PERIOD_TIME_SLOTS.map((slot) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", {
									className: "border border-slate-300 px-2 py-2 text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "font-bold",
										children: [toBanglaDigit(slot.period), "ম পিরিয়ড"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] font-normal text-slate-600 tabular-nums",
										children: slot.time
									})]
								}, slot.period))]
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: ROUTINE_WEEKDAYS.map((day) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "border border-slate-300 px-3 py-3 font-bold text-slate-900 bg-stone-50",
								children: day
							}), PERIOD_TIME_SLOTS.map((slot) => {
								const item = classSlotsMap.get(`${day}::${slot.period}`);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "border border-slate-300 px-2 py-2 text-center align-top",
									children: item ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-bold text-slate-900",
												children: item.subject
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[11px] text-slate-600",
												children: item.teacherName
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setEditingSlot(item),
												className: "no-print inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-800 hover:underline mt-0.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, {
													className: "h-3 w-3",
													"aria-hidden": "true"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "সম্পাদনা" })]
											})
										]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setEditingSlot({
											id: `rt-${selectedClass}-${day}-${slot.period}`,
											classLevel: selectedClass,
											day,
											period: slot.period,
											time: slot.time,
											subject: (SUBJECTS_BY_CLASS[selectedClass] || [])[0] || "আমার বাংলা বই",
											teacherName: profile.name || "সহকারী শিক্ষক"
										}),
										className: "no-print text-[11px] font-semibold text-slate-400 hover:text-emerald-700",
										children: "+ যুক্ত করুন"
									})
								}, slot.period);
							})] }, day)) })]
						})
					})] }),
					activeTab === "exam_routine" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficialA4Letterhead, {
							schoolName: profile.school || "৮২ নং কোলা সরকারি প্রাথমিক বিদ্যালয়",
							addressLine: `${profile.villagePost ? `${profile.villagePost}, ` : ""}${profile.upazila || "আশাশুনি"}, ${profile.district || "সাতক্ষীরা"}`,
							documentTitle: `সাময়িক পরীক্ষার সময়সূচি ২০২৬ — ${selectedTerm}`,
							subtitle: selectedClass === "সকল শ্রেণি" ? "প্রাক-প্রাথমিক থেকে পঞ্চম শ্রেণি পর্যন্ত সকল শ্রেণি" : selectedClass
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-x-auto",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full border-collapse text-xs sm:text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "bg-stone-100 text-slate-900",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "border border-slate-300 px-3 py-2 text-left",
											children: "তারিখ"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "border border-slate-300 px-3 py-2 text-left",
											children: "বার"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "border border-slate-300 px-3 py-2 text-left",
											children: "শ্রেণি"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "border border-slate-300 px-3 py-2 text-left",
											children: "বিষয়"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "border border-slate-300 px-3 py-2 text-left",
											children: "সময়"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "border border-slate-300 px-3 py-2 text-center",
											children: "কক্ষ"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "no-print border border-slate-300 px-2 py-2 text-center",
											children: "মুছুন"
										})
									]
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: filteredExamEntries.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									colSpan: 7,
									className: "border border-slate-300 px-4 py-6 text-center text-slate-500",
									children: "নির্বাচিত প্রান্তিক ও শ্রেণির জন্য কোনো পরীক্ষার রুটিন যুক্ত করা হয়নি।"
								}) }) : filteredExamEntries.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "border border-slate-300 px-3 py-2 font-semibold tabular-nums",
										children: toBanglaDigit(item.date)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "border border-slate-300 px-3 py-2",
										children: item.dayName
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "border border-slate-300 px-3 py-2",
										children: item.classLevel
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "border border-slate-300 px-3 py-2 font-bold",
										children: item.subject
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "border border-slate-300 px-3 py-2 tabular-nums",
										children: item.time
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "border border-slate-300 px-3 py-2 text-center",
										children: item.room
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "no-print border border-slate-300 px-2 py-2 text-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-label": "মুছুন",
											onClick: () => setStore((prev) => ({
												...prev,
												examEntries: prev.examEntries.filter((e) => e.id !== item.id)
											})),
											className: "p-1 text-slate-400 hover:text-rose-700",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
										})
									})
								] }, item.id)) })]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleAddExamEntry,
							className: "no-print rounded-xl border border-stone-200 bg-stone-50 p-4 grid grid-cols-1 sm:grid-cols-6 gap-3 items-end",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[11px] font-semibold text-slate-700 mb-1",
									children: "শ্রেণি"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: examForm.classLevel,
									onChange: (e) => {
										const cls = e.target.value;
										setExamForm({
											...examForm,
											classLevel: cls,
											subject: (SUBJECTS_BY_CLASS[cls] || [])[0] || ""
										});
									},
									className: "w-full h-9 rounded-lg border border-stone-200 bg-white px-2 text-xs",
									children: CLASS_LEVELS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: c,
										children: c
									}, c))
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[11px] font-semibold text-slate-700 mb-1",
									children: "বিষয়"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: examForm.subject,
									onChange: (e) => setExamForm({
										...examForm,
										subject: e.target.value
									}),
									className: "w-full h-9 rounded-lg border border-stone-200 bg-white px-2 text-xs",
									children: (SUBJECTS_BY_CLASS[examForm.classLevel] || []).map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: s,
										children: s
									}, s))
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[11px] font-semibold text-slate-700 mb-1",
									children: "তারিখ"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: examForm.date,
									onChange: (e) => setExamForm({
										...examForm,
										date: e.target.value
									}),
									placeholder: "২০২৬-০৪-২০",
									className: "w-full h-9 rounded-lg border border-stone-200 bg-white px-2 text-xs"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[11px] font-semibold text-slate-700 mb-1",
									children: "বার"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: examForm.dayName,
									onChange: (e) => setExamForm({
										...examForm,
										dayName: e.target.value
									}),
									className: "w-full h-9 rounded-lg border border-stone-200 bg-white px-2 text-xs",
									children: ROUTINE_WEEKDAYS.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: d,
										children: d
									}, d))
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[11px] font-semibold text-slate-700 mb-1",
									children: "সময় ও কক্ষ"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: examForm.time,
									onChange: (e) => setExamForm({
										...examForm,
										time: e.target.value
									}),
									className: "w-full h-9 rounded-lg border border-stone-200 bg-white px-2 text-xs"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "submit",
									className: "inline-flex h-9 items-center justify-center gap-1 rounded-lg bg-emerald-700 px-3 text-xs font-semibold text-white hover:bg-emerald-800",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
										className: "h-4 w-4",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "সূচিতে যোগ করুন" })]
								})
							]
						})
					] }),
					activeTab === "holidays" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficialA4Letterhead, {
							schoolName: profile.school || "৮২ নং কোলা সরকারি প্রাথমিক বিদ্যালয়",
							addressLine: `${profile.villagePost ? `${profile.villagePost}, ` : ""}${profile.upazila || "আশাশুনি"}, ${profile.district || "সাতক্ষীরা"}`,
							documentTitle: "সরকারি প্রাথমিক বিদ্যালয় শিক্ষাপঞ্জি ও ছুটির তালিকা ২০২৬",
							subtitle: "প্রাথমিক শিক্ষা অধিদপ্তর (DPE) নির্ধারিত সরকারি ছুটি, জাতীয় দিবস ও বিদ্যালয় কার্যক্রম"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-x-auto",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full border-collapse text-xs sm:text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "bg-stone-100 text-slate-900",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "border border-slate-300 px-3 py-2 text-center w-14",
											children: "ক্রম"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "border border-slate-300 px-3 py-2 text-left",
											children: "ছুটি / দিবসের বিবরণ"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "border border-slate-300 px-3 py-2 text-left",
											children: "তারিখ ও সময়কাল"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "border border-slate-300 px-3 py-2 text-center w-24",
											children: "দিন"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "border border-slate-300 px-3 py-2 text-center w-32",
											children: "ধরন"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "no-print border border-slate-300 px-2 py-2 text-center w-14",
											children: "মুছুন"
										})
									]
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: filteredHolidays.map((h, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "border border-slate-300 px-3 py-2 text-center font-bold tabular-nums",
										children: toBanglaDigit(idx + 1)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "border border-slate-300 px-3 py-2 font-semibold",
										children: h.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "border border-slate-300 px-3 py-2 tabular-nums",
										children: h.dateText
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "border border-slate-300 px-3 py-2 text-center tabular-nums",
										children: h.days
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "border border-slate-300 px-3 py-2 text-center",
										children: h.type
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "no-print border border-slate-300 px-2 py-2 text-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-label": "মুছুন",
											onClick: () => setStore((prev) => ({
												...prev,
												holidays: prev.holidays.filter((x) => x.id !== h.id)
											})),
											className: "p-1 text-slate-400 hover:text-rose-700",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
										})
									})
								] }, h.id)) })]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleAddHoliday,
							className: "no-print rounded-xl border border-stone-200 bg-stone-50 p-4 grid grid-cols-1 sm:grid-cols-5 gap-3 items-end",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "sm:col-span-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-semibold text-slate-700 mb-1",
										children: "অনুষ্ঠান বা ছুটির নাম *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										required: true,
										value: holidayForm.title,
										onChange: (e) => setHolidayForm({
											...holidayForm,
											title: e.target.value
										}),
										placeholder: "যেমন: বার্ষিক ক্রীড়া প্রতিযোগিতা",
										className: "w-full h-9 rounded-lg border border-stone-200 bg-white px-2.5 text-xs"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[11px] font-semibold text-slate-700 mb-1",
									children: "তারিখ *"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									required: true,
									value: holidayForm.dateText,
									onChange: (e) => setHolidayForm({
										...holidayForm,
										dateText: e.target.value
									}),
									placeholder: "১৫ ফেব্রুয়ারি, ২০২৬",
									className: "w-full h-9 rounded-lg border border-stone-200 bg-white px-2.5 text-xs"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[11px] font-semibold text-slate-700 mb-1",
									children: "ধরন"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: holidayForm.type,
									onChange: (e) => setHolidayForm({
										...holidayForm,
										type: e.target.value
									}),
									className: "w-full h-9 rounded-lg border border-stone-200 bg-white px-2 text-xs",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "সরকারি ছুটি",
											children: "সরকারি ছুটি"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "জাতীয় দিবস",
											children: "জাতীয় দিবস"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "অবকাশ",
											children: "অবকাশ"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "বিদ্যালয় অনুষ্ঠান",
											children: "বিদ্যালয় অনুষ্ঠান"
										})
									]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "submit",
									className: "inline-flex h-9 items-center justify-center gap-1 rounded-lg bg-emerald-700 px-3 text-xs font-semibold text-white hover:bg-emerald-800",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
										className: "h-4 w-4",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "তালিকায় যোগ করুন" })]
								})
							]
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "pt-8 flex justify-end text-xs text-slate-700",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "border-t border-slate-400 w-44 pt-1 font-semibold",
								children: "প্রধান শিক্ষকের স্বাক্ষর ও সিল"
							})
						})
					})
				]
			}),
			editingSlot && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4",
				role: "dialog",
				"aria-modal": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSaveSlot,
					className: "w-full max-w-md rounded-2xl bg-white p-6 shadow-xl space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-base font-bold text-slate-900 border-b border-stone-100 pb-2.5",
							children: [
								"রুটিন পিরিয়ড সম্পাদনা (",
								editingSlot.classLevel,
								" · ",
								editingSlot.day,
								" ·",
								" ",
								toBanglaDigit(editingSlot.period),
								"ম)"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-semibold text-slate-700 mb-1",
							children: "বিষয়"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: editingSlot.subject,
							onChange: (e) => setEditingSlot({
								...editingSlot,
								subject: e.target.value
							}),
							className: "w-full h-10 rounded-xl border border-stone-200 bg-stone-50 px-3 text-sm",
							children: [
								(SUBJECTS_BY_CLASS[editingSlot.classLevel] || []).map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: s,
									children: s
								}, s)),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "সহপাঠ্যক্রমিক ও কাব স্কাউটিং",
									children: "সহপাঠ্যক্রমিক ও কাব স্কাউটিং"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "শারীরিক শিক্ষা ও খেলাধুলা",
									children: "শারীরিক শিক্ষা ও খেলাধুলা"
								})
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-semibold text-slate-700 mb-1",
							children: "শিক্ষকের নাম"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: editingSlot.teacherName,
							onChange: (e) => setEditingSlot({
								...editingSlot,
								teacherName: e.target.value
							}),
							className: "w-full h-10 rounded-xl border border-stone-200 bg-stone-50 px-3 text-sm"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-semibold text-slate-700 mb-1",
							children: "সময়"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: editingSlot.time,
							onChange: (e) => setEditingSlot({
								...editingSlot,
								time: e.target.value
							}),
							className: "w-full h-10 rounded-xl border border-stone-200 bg-stone-50 px-3 text-sm"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-end gap-2 pt-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setEditingSlot(null),
								className: "rounded-xl border border-stone-200 px-4 py-2 text-xs font-semibold text-slate-700",
								children: "বাতিল"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								className: "rounded-xl bg-emerald-700 px-5 py-2 text-xs font-semibold text-white hover:bg-emerald-800",
								children: "সংরক্ষণ করুন"
							})]
						})
					]
				})
			})
		]
	});
}
export { SchoolRoutinePage as default };
