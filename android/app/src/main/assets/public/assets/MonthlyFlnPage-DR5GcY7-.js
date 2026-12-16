import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { r as require_react, t as require_jsx_runtime } from "./vendor-react-CVQ4gMeL.js";
import { D as Plus, E as Printer, J as FileDown, N as LoaderCircle, X as Eye, a as UserPlus, bt as BookOpen, ct as ClipboardCheck, d as Trash2, ht as Calendar, l as TriangleAlert, lt as CircleCheck, w as RotateCcw } from "./vendor-ui-CEYkt3AX.js";
import { t as PageShell } from "./PageShell-IXrDXyRz.js";
import { d as OfficialWatermark, h as getFormattedBanglaDate, t as useLocalStorage, u as OfficialA4Letterhead, v as toBanglaDigit } from "./index-N3Wr2xxv.js";
import { a as evaluateFlnEntryOverall, d as FLN_MONTHS, f as MONTH_FLN_MILESTONES, i as computeSuggestedMathScore, l as FLN_INDICATORS_BY_CLASS, m as getMonthTargetForClass, n as computeFlnClassSummary, p as buildInitialFlnRecords, r as computeFlnSchoolSummary, s as mergeRegisteredStudentsIntoFlnRecords, u as FLN_LEVEL_META } from "./flnStudentSync-QuusRLfH.js";
import { n as exportElementToA4Pdf, t as triggerSmartPrint } from "./printHelper-CJLfO7hw.js";
// src/pages/MonthlyFlnPage.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var LEVEL_ORDER = [
	"mastered",
	"developing",
	"remedial"
];
function MonthlyFlnPage({ profile, onNavigate }) {
	const [records, setRecords] = useLocalStorage("monthly_fln_records_v1", buildInitialFlnRecords());
	const [dismissedIds, setDismissedIds] = useLocalStorage("monthly_fln_dismissed_ids_v1", []);
	const [registeredStudents] = useLocalStorage("students_list_v1", []);
	const [previewIncludeSchoolSummary, setPreviewIncludeSchoolSummary] = (0, import_react.useState)(true);
	const [selectedClass, setSelectedClass] = (0, import_react.useState)("তৃতীয় শ্রেণি");
	const [selectedMonth, setSelectedMonth] = (0, import_react.useState)(() => (/* @__PURE__ */ new Date()).getMonth());
	const [domainFilter, setDomainFilter] = (0, import_react.useState)("সব");
	const [activeTab, setActiveTab] = (0, import_react.useState)("assess");
	const [newRoll, setNewRoll] = (0, import_react.useState)("");
	const [newName, setNewName] = (0, import_react.useState)("");
	const [exportingPdf, setExportingPdf] = (0, import_react.useState)(false);
	const [statusNotice, setStatusNotice] = (0, import_react.useState)("");
	const reportRef = (0, import_react.useRef)(null);
	const showToast = (msg) => {
		setStatusNotice(msg);
		window.setTimeout(() => {
			setStatusNotice((curr) => curr === msg ? "" : curr);
		}, 3200);
	};
	const classIndicators = (0, import_react.useMemo)(() => FLN_INDICATORS_BY_CLASS[selectedClass] || FLN_INDICATORS_BY_CLASS["তৃতীয় শ্রেণি"], [selectedClass]);
	const filteredIndicators = (0, import_react.useMemo)(() => domainFilter === "সব" ? classIndicators : classIndicators.filter((ind) => ind.domain === domainFilter), [classIndicators, domainFilter]);
	const classRecords = (0, import_react.useMemo)(() => records.filter((r) => r.classLevel === selectedClass).sort((a, b) => a.roll.localeCompare(b.roll, "bn", { numeric: true })), [records, selectedClass]);
	const currentMilestone = MONTH_FLN_MILESTONES[selectedMonth] || MONTH_FLN_MILESTONES[0];
	const monthTarget = (0, import_react.useMemo)(() => getMonthTargetForClass(selectedMonth, selectedClass), [selectedMonth, selectedClass]);
	(0, import_react.useEffect)(() => {
		if (registeredStudents.length === 0) return;
		setRecords((prev) => {
			const res = mergeRegisteredStudentsIntoFlnRecords(prev, registeredStudents, dismissedIds);
			return res.changed ? res.nextRecords : prev;
		});
	}, [
		registeredStudents,
		dismissedIds,
		setRecords
	]);
	const monthStats = (0, import_react.useMemo)(() => computeFlnClassSummary(records, selectedClass, selectedMonth), [
		records,
		selectedClass,
		selectedMonth
	]);
	const schoolSummary = (0, import_react.useMemo)(() => computeFlnSchoolSummary(records, selectedMonth), [records, selectedMonth]);
	const matrixMonthSummaries = (0, import_react.useMemo)(() => FLN_MONTHS.map((m) => computeFlnClassSummary(records, selectedClass, m.index)), [records, selectedClass]);
	const updateStudentMonth = (studentId, updater) => {
		const key = String(selectedMonth);
		setRecords((prev) => prev.map((rec) => {
			if (rec.id !== studentId) return rec;
			const monthsMap = rec.months || {};
			const currentEntry = monthsMap[key] || {
				readingWpm: monthTarget.readingWpmGoal,
				mathScore: computeSuggestedMathScore({}, selectedClass),
				mathScoreManual: false,
				indicators: {},
				remark: ""
			};
			return {
				...rec,
				months: {
					...monthsMap,
					[key]: updater(currentEntry)
				}
			};
		}));
	};
	const cycleIndicatorLevel = (studentId, indicatorId) => {
		const targetInd = classIndicators.find((i) => i.id === indicatorId);
		updateStudentMonth(studentId, (entry) => {
			const curr = entry.indicators[indicatorId] || "remedial";
			const next = LEVEL_ORDER[(LEVEL_ORDER.indexOf(curr) + 1) % LEVEL_ORDER.length];
			const nextIndicators = {
				...entry.indicators,
				[indicatorId]: next
			};
			const nextMathScore = targetInd?.domain === "গণিত" && !entry.mathScoreManual ? computeSuggestedMathScore(nextIndicators, selectedClass) : entry.mathScore;
			return {
				...entry,
				mathScore: nextMathScore,
				indicators: nextIndicators
			};
		});
	};
	const setIndicatorLevel = (studentId, indicatorId, level) => {
		const targetInd = classIndicators.find((i) => i.id === indicatorId);
		updateStudentMonth(studentId, (entry) => {
			const nextIndicators = {
				...entry.indicators,
				[indicatorId]: level
			};
			const nextMathScore = targetInd?.domain === "গণিত" && !entry.mathScoreManual ? computeSuggestedMathScore(nextIndicators, selectedClass) : entry.mathScore;
			return {
				...entry,
				mathScore: nextMathScore,
				indicators: nextIndicators
			};
		});
	};
	const handleMarkAllMasteredForStudent = (studentId) => {
		updateStudentMonth(studentId, (entry) => {
			const nextInds = { ...entry.indicators };
			classIndicators.forEach((ind) => {
				nextInds[ind.id] = "mastered";
			});
			return {
				...entry,
				readingWpm: Math.max(entry.readingWpm || 0, monthTarget.readingWpmGoal),
				mathScore: entry.mathScoreManual ? Math.max(entry.mathScore || 0, 90) : computeSuggestedMathScore(nextInds, selectedClass),
				indicators: nextInds,
				remark: "সকল প্রান্তিক যোগ্যতা অর্জিত"
			};
		});
	};
	const handleAddStudent = (e) => {
		e.preventDefault();
		if (!newName.trim()) return;
		const rollStr = newRoll.trim() || toBanglaDigit(String(classRecords.length + 1).padStart(2, "0"));
		const nextRec = {
			id: `fln-${Date.now()}`,
			classLevel: selectedClass,
			roll: rollStr,
			studentName: newName.trim(),
			months: {}
		};
		setRecords((prev) => [...prev, nextRec]);
		setNewName("");
		setNewRoll("");
		showToast(`${selectedClass}-এ নতুন শিক্ষার্থী FLN তালিকায় যুক্ত হয়েছে।`);
	};
	const handleImportFromStudents = () => {
		const classList = registeredStudents.filter((s) => s.classLevel === selectedClass);
		if (classList.length === 0) return;
		const classImpIds = new Set(classList.map((s) => `fln-imp-${s.id}`));
		const nextDismissed = dismissedIds.filter((id) => !classImpIds.has(id));
		if (nextDismissed.length !== dismissedIds.length) setDismissedIds(nextDismissed);
		const merged = mergeRegisteredStudentsIntoFlnRecords(records, classList, nextDismissed);
		if (!merged.changed) {
			showToast(`${selectedClass}-এর নিবন্ধিত শিক্ষার্থীরা ইতিমধ্যেই FLN তালিকায় যুক্ত আছে।`);
			return;
		}
		setRecords(merged.nextRecords);
		showToast(merged.addedCount > 0 ? `${toBanglaDigit(merged.addedCount)} জন শিক্ষার্থী তালিকা থেকে সিঙ্ক হয়েছে।` : `${selectedClass}-এর শিক্ষার্থীর তথ্য হালনাগাদ হয়েছে।`);
	};
	const handleRemoveStudent = (id) => {
		if (id.startsWith("fln-imp-")) setDismissedIds((prev) => prev.includes(id) ? prev : [...prev, id]);
		setRecords((prev) => prev.filter((r) => r.id !== id));
	};
	const handleResetDemo = () => {
		setDismissedIds([]);
		const base = buildInitialFlnRecords();
		const synced = mergeRegisteredStudentsIntoFlnRecords(base, registeredStudents, []);
		setRecords(synced.nextRecords);
		showToast("ডিফল্ট নমুনা ও নিবন্ধিত শিক্ষার্থী রেকর্ড পুনরায় লোড হয়েছে।");
	};
	const handleExportPdf = async () => {
		if (exportingPdf) return;
		setActiveTab("preview");
		setExportingPdf(true);
		setTimeout(async () => {
			try {
				if (reportRef.current) await exportElementToA4Pdf(reportRef.current, `monthly-fln-${selectedClass}-${currentMilestone.monthName}`.replace(/\s+/g, "-"), { orientation: "landscape" });
			} catch {
				showToast("PDF তৈরি করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।");
				window.dispatchEvent(new CustomEvent("app-print-status", { detail: {
					state: "error",
					message: "PDF তৈরি করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।"
				} }));
			} finally {
				setExportingPdf(false);
			}
		}, 150);
	};
	const handlePrint = () => {
		setActiveTab("preview");
		setTimeout(() => {
			triggerSmartPrint({
				element: reportRef.current,
				filename: `monthly-fln-${selectedClass}-${currentMilestone.monthName}`,
				orientation: "landscape"
			});
		}, 150);
	};
	const matchingClassStudentsCount = (0, import_react.useMemo)(() => registeredStudents.filter((s) => s.classLevel === selectedClass).length, [registeredStudents, selectedClass]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageShell, {
		title: "মাসিক FLN যাচাই ও প্রশাসনিক প্রতিবেদন (১২ মাস)",
		subtitle: "৩য়, ৪র্থ ও ৫ম শ্রেণিসহ সকল শ্রেণির ১২ মাসের প্রান্তিক যোগ্যতাভিত্তিক FLN মূল্যায়ন রেকর্ড ও A4 প্রতিবেদন",
		onNavigate,
		onPrint: handlePrint,
		printLabel: "FLN প্রতিবেদন প্রিন্ট (A4)",
		onExportPdf: handleExportPdf,
		exportingPdf,
		pdfLabel: "PDF সংরক্ষণ (A4)",
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: handleResetDemo,
			className: "inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {
				className: "h-3.5 w-3.5",
				"aria-hidden": "true"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "hidden sm:inline",
				children: "ডিফল্ট রিসেট"
			})]
		}),
		children: [
			statusNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				role: "status",
				className: "no-print mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs sm:text-sm font-semibold text-emerald-900 flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
					className: "h-4 w-4 text-emerald-700 shrink-0",
					"aria-hidden": "true"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: statusNotice })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "no-print mb-5 rounded-2xl bg-white border border-stone-200 p-4 space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col lg:flex-row lg:items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-xs font-semibold text-slate-600",
							children: "শ্রেণি নির্বাচন করুন (বিশেষত ৩য়, ৪র্থ, ৫ম সহ সকল শ্রেণি):"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-1.5",
							children: [
								"তৃতীয় শ্রেণি",
								"চতুর্থ শ্রেণি",
								"পঞ্চম শ্রেণি",
								"প্রাক-প্রাথমিক",
								"প্রথম শ্রেণি",
								"দ্বিতীয় শ্রেণি"
							].map((cls) => {
								const active = selectedClass === cls;
								const count = records.filter((r) => r.classLevel === cls).length;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setSelectedClass(cls),
									className: `min-h-[38px] rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${active ? "bg-[#102A23] text-white" : "bg-stone-100 text-slate-700 hover:bg-stone-200/80"}`,
									children: [
										cls,
										" (",
										toBanglaDigit(count),
										")"
									]
								}, cls);
							})
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap items-center gap-1 p-1 bg-stone-100 rounded-xl self-start",
						children: [
							{
								id: "assess",
								label: "মাসিক যাচাই এন্ট্রি",
								icon: ClipboardCheck
							},
							{
								id: "matrix",
								label: "১২ মাসের বার্ষিক ছক",
								icon: Calendar
							},
							{
								id: "preview",
								label: "A4 প্রতিবেদন প্রিভিউ",
								icon: Eye
							}
						].map((tab) => {
							const Icon = tab.icon;
							const active = activeTab === tab.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setActiveTab(tab.id),
								className: `inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${active ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
									className: "h-3.5 w-3.5",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tab.label })]
							}, tab.id);
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border-t border-stone-100 pt-3.5 space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-semibold text-slate-700",
							children: [
								"১২ মাসের যাচাই সময়কাল (",
								currentMilestone.monthName,
								" নির্বাচিত):"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-emerald-800 font-medium",
							children: currentMilestone.focusTheme
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-4 sm:grid-cols-6 md:grid-cols-12 gap-1.5",
						children: FLN_MONTHS.map((m) => {
							const active = selectedMonth === m.index;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setSelectedMonth(m.index),
								className: `min-h-[38px] rounded-xl px-2 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${active ? "bg-emerald-700 text-white" : "bg-stone-50 border border-stone-200 text-slate-700 hover:bg-emerald-50 hover:border-emerald-300"}`,
								children: m.short
							}, m.index);
						})
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "no-print mb-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-7 rounded-2xl bg-white border border-stone-200 p-4 sm:p-5 space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "text-sm sm:text-base font-bold text-slate-900",
								children: [
									selectedClass,
									" — ",
									currentMilestone.monthName,
									" মাসের প্রান্তিক যোগ্যতাভিত্তিক FLN লক্ষ্য"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs font-semibold text-emerald-800 tabular-nums",
								children: [
									"লক্ষ্য পঠন গতি: ",
									toBanglaDigit(monthTarget.readingWpmGoal),
									"+ শব্দ/মিনিট"
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-emerald-50/70 border border-emerald-200/70 p-3 space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-bold text-emerald-950",
										children: "বাংলা সাক্ষরতা"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-slate-700 leading-relaxed",
										children: monthTarget.literacyBanglaTarget
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-sky-50/70 border border-sky-200/70 p-3 space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-bold text-sky-950",
										children: "English সাক্ষরতা"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-slate-700 leading-relaxed",
										children: monthTarget.literacyEnglishTarget
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-amber-50/70 border border-amber-200/70 p-3 space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-bold text-amber-950",
										children: "গণিত সংখ্যাবোধ"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-slate-700 leading-relaxed",
										children: monthTarget.numeracyMathTarget
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-stone-50 border border-stone-200/80 px-3 py-2.5 text-slate-700",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-slate-900",
									children: "যাচাই কৌশল: "
								}), monthTarget.diagnosticPrompt]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-rose-50/60 border border-rose-200/70 px-3 py-2.5 text-slate-700",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-rose-900",
									children: "নিরাময়মূলক ব্যবস্থা: "
								}), monthTarget.remedialAction]
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-5 rounded-2xl bg-white border border-stone-200 p-4 sm:p-5 flex flex-col justify-between gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "text-sm font-bold text-slate-900",
								children: [currentMilestone.monthName, " মাসের অর্জন সারসংক্ষেপ (অটো %)"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs text-slate-600 font-medium tabular-nums",
								children: [
									"মূল্যায়িত: ",
									toBanglaDigit(monthStats.assessedCount),
									"/",
									toBanglaDigit(monthStats.totalStudents),
									" জন (",
									toBanglaDigit(monthStats.assessedPct),
									"%)"
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-2.5 text-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border border-emerald-200 bg-emerald-50/70 p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-emerald-900 font-medium",
										children: "● অর্জিত (দক্ষ)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xl font-bold text-emerald-950 tabular-nums mt-0.5",
										children: [
											toBanglaDigit(monthStats.masteredCount),
											" জন (",
											toBanglaDigit(monthStats.masteredPct),
											"%)"
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border border-amber-200 bg-amber-50/70 p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-amber-900 font-medium",
										children: "◐ অগ্রসরমান (মধ্যম)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xl font-bold text-amber-950 tabular-nums mt-0.5",
										children: [
											toBanglaDigit(monthStats.developingCount),
											" জন (",
											toBanglaDigit(monthStats.developingPct),
											"%)"
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border border-rose-200 bg-rose-50/70 p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-rose-900 font-medium",
										children: "▲ নিরাময় প্রয়োজন"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xl font-bold text-rose-950 tabular-nums mt-0.5",
										children: [
											toBanglaDigit(monthStats.remedialCount),
											" জন (",
											toBanglaDigit(monthStats.remedialPct),
											"%)"
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border border-stone-200 bg-stone-50 p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-slate-600 font-medium",
										children: "সার্বিক FLN ও গতি"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xl font-bold text-slate-900 tabular-nums mt-0.5",
										children: [
											toBanglaDigit(monthStats.overallFlnPct),
											"% · ",
											toBanglaDigit(monthStats.avgWpm),
											" WPM"
										]
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl bg-emerald-50/60 border border-emerald-200/70 px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-emerald-950 tabular-nums",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"বাংলা: ",
									toBanglaDigit(monthStats.banglaAvgPct),
									"%"
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"English: ",
									toBanglaDigit(monthStats.englishAvgPct),
									"%"
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"গণিত: ",
									toBanglaDigit(monthStats.avgMathScore),
									"%"
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"লক্ষ্য WPM অর্জন: ",
									toBanglaDigit(monthStats.targetWpmMetPct),
									"%"
								] })
							]
						})
					]
				})]
			}),
			activeTab === "assess" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "no-print rounded-2xl bg-white border border-stone-200 p-4 flex flex-col lg:flex-row lg:items-end justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleAddStudent,
							className: "flex flex-wrap items-end gap-2 flex-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "w-20",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs font-semibold text-slate-600 mb-1",
										children: "রোল"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: newRoll,
										onChange: (e) => setNewRoll(e.target.value),
										placeholder: "০৪",
										className: "w-full h-10 rounded-xl border border-stone-200 px-3 text-sm"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex-1 min-w-[170px]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "block text-xs font-semibold text-slate-600 mb-1",
										children: [
											"শিক্ষার্থীর নাম (",
											selectedClass,
											")"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: newName,
										onChange: (e) => setNewName(e.target.value),
										placeholder: "শিক্ষার্থীর নাম লিখুন",
										className: "w-full h-10 rounded-xl border border-stone-200 px-3 text-sm"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "submit",
									className: "inline-flex h-10 items-center gap-1.5 rounded-xl bg-emerald-800 px-4 text-xs font-semibold text-white hover:bg-emerald-900",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
										className: "h-4 w-4",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "যোগ করুন" })]
								}),
								matchingClassStudentsCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: handleImportFromStudents,
									className: "inline-flex h-10 items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 text-xs font-semibold text-emerald-900 hover:bg-emerald-100",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, {
										className: "h-4 w-4",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"তালিকা থেকে আমদানি (",
										toBanglaDigit(matchingClassStudentsCount),
										")"
									] })]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-1 p-1 bg-stone-100 rounded-xl self-start lg:self-end",
							children: [
								"সব",
								"বাংলা",
								"English",
								"গণিত"
							].map((dom) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setDomainFilter(dom),
								className: `px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${domainFilter === dom ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"}`,
								children: dom === "সব" ? "সকল বিষয়" : dom
							}, dom))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "no-print rounded-2xl bg-white border border-stone-200 p-4 space-y-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {
								className: "h-4 w-4 text-emerald-700",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [selectedClass, "-এর প্রান্তিক যোগ্যতা ভিত্তিক FLN যাচাই সূচক ও টুলস"] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs",
							children: filteredIndicators.map((ind) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-stone-200/90 bg-stone-50/70 p-3 space-y-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between text-[11px] font-bold text-emerald-900",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ind.competencyCode }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ind.domain })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-semibold text-slate-900 leading-snug",
										children: ind.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-slate-600",
										children: ["লক্ষ্য: ", ind.targetBenchmark]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-slate-500",
										children: ["টুলস: ", ind.verificationTool]
									})
								]
							}, ind.id))
						})]
					}),
					classRecords.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-white border border-stone-200 p-8 text-center space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
								className: "h-8 w-8 text-amber-500 mx-auto",
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm font-semibold text-slate-800",
								children: [selectedClass, "-এ এখনো কোনো শিক্ষার্থী যোগ করা হয়নি।"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-500",
								children: "উপরের ফরম থেকে শিক্ষার্থী যোগ করুন অথবা নিবন্ধিত শিক্ষার্থী তালিকা থেকে আমদানি করুন।"
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-2xl bg-white border border-stone-200 overflow-hidden",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-x-auto",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full text-xs text-left border-collapse",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
										className: "bg-stone-50 border-b border-stone-200 text-slate-700",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-3 px-3 font-bold w-14",
												children: "রোল"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-3 px-3 font-bold min-w-[140px]",
												children: "শিক্ষার্থীর নাম"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-3 px-2 font-bold text-center w-24",
												children: "পঠন গতি (WPM)"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-3 px-2 font-bold text-center w-24",
												children: "গণিত স্কোর (%)"
											}),
											filteredIndicators.map((ind) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", {
												className: "py-3 px-2 font-bold min-w-[145px]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "block text-[10px] text-emerald-800",
													children: ind.competencyCode
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "block truncate max-w-[160px]",
													title: ind.title,
													children: ind.title
												})]
											}, ind.id)),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-3 px-2 font-bold text-center min-w-[100px]",
												children: "সার্বিক স্তর"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-3 px-2 font-bold text-right w-24",
												children: "কার্যক্রম"
											})
										] })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
										className: "divide-y divide-stone-100",
										children: classRecords.map((rec) => {
											const entry = rec.months[String(selectedMonth)];
											const summary = evaluateFlnEntryOverall(entry, selectedClass);
											const overallMeta = FLN_LEVEL_META[summary.overall];
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
												className: "hover:bg-stone-50/70",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "py-2.5 px-3 font-bold text-slate-800 tabular-nums",
														children: rec.roll
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
														className: "py-2.5 px-3",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "font-semibold text-slate-900",
															children: rec.studentName
														}), summary.hasEntry ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "text-[10px] text-slate-500 tabular-nums",
															children: [
																"অর্জন: ",
																toBanglaDigit(summary.masteredCount),
																"/",
																toBanglaDigit(summary.totalIndicators),
																" (",
																toBanglaDigit(summary.percent),
																"%) · বাংলা ",
																toBanglaDigit(summary.domainPercents["বাংলা"]),
																"% · Eng ",
																toBanglaDigit(summary.domainPercents.English),
																"%"
															]
														}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-[10px] text-amber-700 font-medium",
															children: "মূল্যায়ন বাকি — মান নির্বাচন করুন"
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "py-2.5 px-2 text-center",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "number",
															min: 0,
															max: 200,
															value: entry?.readingWpm ?? "",
															placeholder: String(monthTarget.readingWpmGoal),
															onChange: (e) => {
																const val = Math.max(0, Number(e.target.value) || 0);
																updateStudentMonth(rec.id, (prev) => ({
																	...prev,
																	readingWpm: val
																}));
															},
															className: "w-16 h-8 rounded-lg border border-stone-200 px-2 text-center text-xs font-semibold tabular-nums"
														})
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "py-2.5 px-2 text-center",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "inline-flex flex-col items-center gap-0.5",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "number",
																min: 0,
																max: 100,
																value: entry?.mathScore ?? "",
																placeholder: String(computeSuggestedMathScore(entry?.indicators || {}, selectedClass)),
																onChange: (e) => {
																	const val = Math.min(100, Math.max(0, Number(e.target.value) || 0));
																	updateStudentMonth(rec.id, (prev) => ({
																		...prev,
																		mathScore: val,
																		mathScoreManual: true
																	}));
																},
																className: "w-16 h-8 rounded-lg border border-stone-200 px-2 text-center text-xs font-semibold tabular-nums"
															}), entry?.mathScoreManual && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																onClick: () => updateStudentMonth(rec.id, (prev) => ({
																	...prev,
																	mathScoreManual: false,
																	mathScore: computeSuggestedMathScore(prev.indicators || {}, selectedClass)
																})),
																className: "text-[10px] font-semibold text-emerald-700 hover:underline",
																children: "অটো %"
															})]
														})
													}),
													filteredIndicators.map((ind) => {
														const lvl = entry?.indicators[ind.id] || "remedial";
														const meta = FLN_LEVEL_META[lvl];
														return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															className: "py-2.5 px-2",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex flex-col gap-1",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																	type: "button",
																	onClick: () => cycleIndicatorLevel(rec.id, ind.id),
																	title: "মান পরিবর্তন করতে ক্লিক করুন",
																	className: `w-full rounded-lg border px-2 py-1 text-[11px] font-semibold text-left transition-colors ${summary.hasEntry ? meta.badgeClass : "border-stone-200 bg-stone-50 text-slate-500"}`,
																	children: summary.hasEntry ? `${meta.symbol} ${meta.shortLabel}` : "— বাকি"
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																	className: "flex gap-1",
																	children: LEVEL_ORDER.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																		type: "button",
																		onClick: () => setIndicatorLevel(rec.id, ind.id, opt),
																		className: `flex-1 rounded px-1 py-0.5 text-[10px] font-medium border ${summary.hasEntry && lvl === opt ? "border-slate-800 bg-slate-800 text-white" : "border-stone-200 bg-white text-slate-500 hover:bg-stone-100"}`,
																		children: opt === "mastered" ? "দক্ষ" : opt === "developing" ? "মধ্যম" : "নিরাময়"
																	}, opt))
																})]
															})
														}, ind.id);
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "py-2.5 px-2 text-center",
														children: summary.hasEntry ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: `inline-block rounded-lg border px-2 py-1 text-[11px] font-bold whitespace-nowrap tabular-nums ${overallMeta.badgeClass}`,
															children: [
																overallMeta.symbol,
																" ",
																overallMeta.shortLabel,
																" · ",
																toBanglaDigit(summary.percent),
																"%"
															]
														}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "inline-block rounded-lg border border-stone-200 bg-stone-50 px-2 py-1 text-[11px] font-semibold text-slate-500 whitespace-nowrap",
															children: "— বাকি"
														})
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
														className: "py-2.5 px-2 text-right whitespace-nowrap",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => handleMarkAllMasteredForStudent(rec.id),
															title: "সব সূচকে অর্জিত চিহ্নিত করুন",
															className: "inline-flex h-8 items-center justify-center rounded-lg border border-emerald-200 bg-emerald-50 px-2 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-100 mr-1",
															children: "সব দক্ষ"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => handleRemoveStudent(rec.id),
															title: "মুছে ফেলুন",
															className: "inline-flex h-8 w-8 items-center justify-center rounded-lg border border-stone-200 text-slate-400 hover:text-rose-600 hover:bg-rose-50",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
																className: "h-3.5 w-3.5",
																"aria-hidden": "true"
															})
														})]
													})
												]
											}, rec.id);
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tfoot", {
										className: "bg-emerald-50/80 border-t-2 border-emerald-200 text-emerald-950 font-bold",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "py-3 px-3 text-center",
												colSpan: 2,
												children: [
													"শ্রেণির গড় ও অটো % (",
													toBanglaDigit(monthStats.assessedCount),
													"/",
													toBanglaDigit(monthStats.totalStudents),
													" জন মূল্যায়িত ·",
													" ",
													toBanglaDigit(monthStats.assessedPct),
													"%)"
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "py-3 px-2 text-center tabular-nums",
												children: [toBanglaDigit(monthStats.avgWpm), " WPM"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "py-3 px-2 text-center tabular-nums",
												children: [toBanglaDigit(monthStats.avgMathScore), "%"]
											}),
											filteredIndicators.map((ind) => {
												const st = monthStats.indicatorStats[ind.id];
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "py-3 px-2 text-center tabular-nums",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [toBanglaDigit(st?.attainmentPct ?? 0), "%"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "text-[10px] font-medium text-emerald-800",
														children: [
															"দক্ষ: ",
															toBanglaDigit(st?.masteredCount ?? 0),
															"/",
															toBanglaDigit(st?.assessedCount ?? 0),
															" (",
															toBanglaDigit(st?.masteryPct ?? 0),
															"%)"
														]
													})]
												}, ind.id);
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "py-3 px-2 text-center tabular-nums",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [toBanglaDigit(monthStats.overallFlnPct), "%"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-[10px] font-medium text-emerald-800",
													children: [
														"● ",
														toBanglaDigit(monthStats.masteredPct),
														"%"
													]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-3 px-2 text-right text-[10px] font-semibold text-emerald-800",
												children: "অটো হিসাব"
											})
										] })
									})
								]
							})
						})
					})
				]
			}),
			activeTab === "matrix" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl bg-white border border-stone-200 p-4 sm:p-5 space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "text-sm sm:text-base font-bold text-slate-900",
						children: [selectedClass, " — ১২ মাসের (জানুয়ারি–ডিসেম্বর) প্রান্তিক যোগ্যতাভিত্তিক FLN অগ্রগতি ম্যাট্রিক্স"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-slate-500 mt-0.5",
						children: "যেকোনো মাসের ঘরে ক্লিক করে সেই মাসের বিস্তারিত মূল্যায়ন এন্ট্রি খুলতে পারবেন"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 text-xs font-semibold",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-emerald-800",
								children: "● অর্জিত"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-amber-800",
								children: "◐ অগ্রসরমান"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-rose-800",
								children: "▲ নিরাময়"
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full text-xs border-collapse border border-stone-200",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "bg-stone-50 text-slate-800",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "border border-stone-200 py-2.5 px-2 text-center w-12",
										children: "রোল"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "border border-stone-200 py-2.5 px-3 text-left min-w-[140px]",
										children: "শিক্ষার্থীর নাম"
									}),
									FLN_MONTHS.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: `border border-stone-200 py-2 px-1.5 text-center min-w-[54px] ${m.index === selectedMonth ? "bg-emerald-100 text-emerald-950" : ""}`,
										children: m.short
									}, m.index))
								]
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: classRecords.map((rec) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "hover:bg-stone-50/70",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "border border-stone-200 py-2 px-2 text-center font-bold tabular-nums",
										children: rec.roll
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "border border-stone-200 py-2 px-3 font-semibold text-slate-900",
										children: rec.studentName
									}),
									FLN_MONTHS.map((m) => {
										const entry = rec.months[String(m.index)];
										if (!entry) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "border border-stone-200 py-2 px-1 text-center text-slate-400",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													setSelectedMonth(m.index);
													setActiveTab("assess");
												},
												className: "w-full py-1 hover:text-emerald-800",
												title: `${m.name} এন্ট্রি করুন`,
												children: "—"
											})
										}, m.index);
										const summary = evaluateFlnEntryOverall(entry, selectedClass);
										const meta = FLN_LEVEL_META[summary.overall];
										return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: `border border-stone-200 py-1.5 px-1 text-center ${m.index === selectedMonth ? "ring-1 ring-inset ring-emerald-500" : ""}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													setSelectedMonth(m.index);
													setActiveTab("assess");
												},
												className: `w-full rounded px-1 py-1 text-[11px] font-bold tabular-nums ${meta.badgeClass}`,
												title: `${m.name}: ${meta.label} · ${entry.readingWpm || 0} WPM`,
												children: [
													meta.symbol,
													" ",
													toBanglaDigit(summary.percent),
													"%"
												]
											})
										}, m.index);
									})
								]
							}, rec.id)) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tfoot", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "bg-emerald-50/80 text-emerald-950 font-bold",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "border border-stone-200 py-2.5 px-3 text-center",
									colSpan: 2,
									children: "মাসভিত্তিক শ্রেণির গড় FLN (%)"
								}), matrixMonthSummaries.map((mSum, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: `border border-stone-200 py-2 px-1 text-center tabular-nums ${idx === selectedMonth ? "bg-emerald-100" : ""}`,
									children: mSum.assessedCount > 0 ? `${toBanglaDigit(mSum.overallFlnPct)}%` : "—"
								}, idx))]
							}) })
						]
					})
				})]
			}),
			activeTab === "preview" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "no-print flex flex-wrap items-center justify-between gap-2 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-xs text-emerald-950",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-semibold",
						children: "অফিসিয়াল A4 Landscape (মার্জিনবিহীন: ০ মিমি) অটো পূরণকৃত FLN ফরম ও প্রতিবেদন"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setPreviewIncludeSchoolSummary((v) => !v),
								className: `inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors ${previewIncludeSchoolSummary ? "border-emerald-700 bg-white text-emerald-900" : "border-stone-300 bg-white/70 text-slate-700"}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: previewIncludeSchoolSummary ? "✓ সকল শ্রেণিসহ স্কুল ফরম যুক্ত আছে" : "সকল শ্রেণির সারসংক্ষেপ যোগ করুন" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleExportPdf,
								disabled: exportingPdf,
								className: "inline-flex h-9 items-center gap-1.5 rounded-lg bg-emerald-700 px-3 text-xs font-semibold text-white hover:bg-emerald-800 disabled:opacity-60",
								children: [exportingPdf ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
									className: "h-3.5 w-3.5 animate-spin",
									"aria-hidden": "true"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, {
									className: "h-3.5 w-3.5",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: exportingPdf ? "PDF হচ্ছে..." : "PDF ডাউনলোড (A4)" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handlePrint,
								className: "inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#102A23] px-3 text-xs font-semibold text-white hover:bg-emerald-950",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, {
									className: "h-3.5 w-3.5",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "প্রিন্ট (A4 মার্জিনবিহীন)" })]
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					ref: reportRef,
					className: "relative overflow-hidden print-only-sheet rounded-2xl bg-white border border-stone-200 p-5 sm:p-7 text-slate-900",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficialWatermark, { opacityClass: "opacity-[0.04]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative z-10 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficialA4Letterhead, {
								schoolName: profile.school || "৮২ নং কোলা সরকারি প্রাথমিক বিদ্যালয়",
								addressLine: `${profile.villagePost ? profile.villagePost + ", " : ""}${profile.upazila || "আশাশুনি"}, ${profile.district || "সাতক্ষীরা"}`,
								documentTitle: `মাসিক ও বার্ষিক FLN (প্রান্তিক যোগ্যতাভিত্তিক) তথ্য ফরম ও প্রতিবেদন — ${selectedClass}`,
								subtitle: `প্রতিবেদনের মাস: ${currentMilestone.monthName} ২০২৬ · সকল শিক্ষার্থীর ডাটা থেকে স্বয়ংক্রিয়ভাবে % হিসাবকৃত`,
								compact: true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border border-slate-700 rounded-md p-2.5 bg-emerald-50/40 space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] font-bold text-slate-900",
									children: [
										"ক) ",
										selectedClass,
										"-এর মাসিক FLN সারসংক্ষেপ ফরম (সকল শিক্ষার্থীর ডাটা থেকে অটো %):"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-1.5 text-[10px] tabular-nums",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "border border-slate-400 bg-white px-2 py-1.5 rounded",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-slate-500",
												children: "মোট শিক্ষার্থী"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "font-bold text-slate-900",
												children: [toBanglaDigit(monthStats.totalStudents), " জন"]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "border border-slate-400 bg-white px-2 py-1.5 rounded",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-slate-500",
												children: "মূল্যায়িত (%)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "font-bold text-slate-900",
												children: [
													toBanglaDigit(monthStats.assessedCount),
													" জন (",
													toBanglaDigit(monthStats.assessedPct),
													"%)"
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "border border-emerald-500 bg-emerald-50 px-2 py-1.5 rounded",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-emerald-900",
												children: "● অর্জিত (দক্ষ)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "font-bold text-emerald-950",
												children: [
													toBanglaDigit(monthStats.masteredCount),
													" জন (",
													toBanglaDigit(monthStats.masteredPct),
													"%)"
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "border border-amber-500 bg-amber-50 px-2 py-1.5 rounded",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-amber-900",
												children: "◐ অগ্রসরমান"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "font-bold text-amber-950",
												children: [
													toBanglaDigit(monthStats.developingCount),
													" জন (",
													toBanglaDigit(monthStats.developingPct),
													"%)"
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "border border-rose-500 bg-rose-50 px-2 py-1.5 rounded",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-rose-900",
												children: "▲ নিরাময়"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "font-bold text-rose-950",
												children: [
													toBanglaDigit(monthStats.remedialCount),
													" জন (",
													toBanglaDigit(monthStats.remedialPct),
													"%)"
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "border border-slate-400 bg-white px-2 py-1.5 rounded",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-slate-500",
												children: "বাংলা / English"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "font-bold text-slate-900",
												children: [
													toBanglaDigit(monthStats.banglaAvgPct),
													"% / ",
													toBanglaDigit(monthStats.englishAvgPct),
													"%"
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "border border-slate-400 bg-white px-2 py-1.5 rounded",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-slate-500",
												children: "গণিত / পঠন গতি"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "font-bold text-slate-900",
												children: [
													toBanglaDigit(monthStats.avgMathScore),
													"% / ",
													toBanglaDigit(monthStats.avgWpm),
													" WPM"
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "border border-slate-700 bg-slate-900 text-white px-2 py-1.5 rounded",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-emerald-200",
												children: "সার্বিক FLN %"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "font-bold text-sm",
												children: [toBanglaDigit(monthStats.overallFlnPct), "%"]
											})]
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-3 gap-2 text-[11px] border border-slate-400 p-2.5 bg-slate-50/70",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-bold text-slate-900",
										children: "বাংলা প্রান্তিক লক্ষ্য:"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-slate-700",
										children: monthTarget.literacyBanglaTarget
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-bold text-slate-900",
										children: "English প্রান্তিক লক্ষ্য:"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-slate-700",
										children: monthTarget.literacyEnglishTarget
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-bold text-slate-900",
										children: "গণিত প্রান্তিক লক্ষ্য:"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-slate-700",
										children: monthTarget.numeracyMathTarget
									})] })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-bold text-slate-900 mb-1.5",
								children: [
									"খ) ",
									currentMilestone.monthName,
									" মাসের প্রান্তিক যোগ্যতাভিত্তিক FLN যাচাই বিবরণী (",
									selectedClass,
									"):"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full text-[11px] border-collapse border border-slate-700",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "bg-slate-100",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "border border-slate-700 py-1.5 px-2 text-center",
												children: "রোল"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "border border-slate-700 py-1.5 px-2 text-left",
												children: "শিক্ষার্থীর নাম"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "border border-slate-700 py-1.5 px-2 text-center",
												children: "পঠন (WPM)"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "border border-slate-700 py-1.5 px-2 text-center",
												children: "গণিত (%)"
											}),
											classIndicators.map((ind) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "border border-slate-700 py-1.5 px-2 text-center",
												children: ind.competencyCode
											}, ind.id)),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "border border-slate-700 py-1.5 px-2 text-center",
												children: "অর্জন স্তর (%)"
											})
										]
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: classRecords.map((rec) => {
										const entry = rec.months[String(selectedMonth)];
										const summary = evaluateFlnEntryOverall(entry, selectedClass);
										const overallMeta = FLN_LEVEL_META[summary.overall];
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "border border-slate-700 py-1 px-2 text-center tabular-nums font-semibold",
												children: rec.roll
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "border border-slate-700 py-1 px-2 font-medium",
												children: rec.studentName
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "border border-slate-700 py-1 px-2 text-center tabular-nums",
												children: entry?.readingWpm ? toBanglaDigit(entry.readingWpm) : "—"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "border border-slate-700 py-1 px-2 text-center tabular-nums",
												children: entry?.mathScore !== void 0 ? `${toBanglaDigit(entry.mathScore)}%` : "—"
											}),
											classIndicators.map((ind) => {
												if (!summary.hasEntry) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "border border-slate-700 py-1 px-2 text-center text-slate-400",
													children: "—"
												}, ind.id);
												const lvl = entry?.indicators[ind.id] || "remedial";
												const meta = FLN_LEVEL_META[lvl];
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "border border-slate-700 py-1 px-2 text-center",
													children: [
														meta.symbol,
														" ",
														meta.shortLabel
													]
												}, ind.id);
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "border border-slate-700 py-1 px-2 text-center font-bold tabular-nums",
												children: summary.hasEntry ? `${overallMeta.shortLabel} (${toBanglaDigit(summary.percent)}%)` : "— বাকি"
											})
										] }, rec.id);
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tfoot", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "bg-slate-100 font-bold tabular-nums",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "border border-slate-700 py-1.5 px-2 text-center",
												colSpan: 2,
												children: [
													"শ্রেণির গড় ও অটো % (",
													toBanglaDigit(monthStats.assessedCount),
													"/",
													toBanglaDigit(monthStats.totalStudents),
													" জন)"
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "border border-slate-700 py-1.5 px-2 text-center",
												children: toBanglaDigit(monthStats.avgWpm)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "border border-slate-700 py-1.5 px-2 text-center",
												children: [toBanglaDigit(monthStats.avgMathScore), "%"]
											}),
											classIndicators.map((ind) => {
												const st = monthStats.indicatorStats[ind.id];
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "border border-slate-700 py-1.5 px-2 text-center",
													children: [toBanglaDigit(st?.attainmentPct ?? 0), "%"]
												}, ind.id);
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "border border-slate-700 py-1.5 px-2 text-center",
												children: [
													toBanglaDigit(monthStats.overallFlnPct),
													"% (● ",
													toBanglaDigit(monthStats.masteredPct),
													"%)"
												]
											})
										]
									}) })
								]
							})] }),
							previewIncludeSchoolSummary && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: {
									breakInside: "avoid",
									pageBreakInside: "avoid"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs font-bold text-slate-900 mb-1.5",
									children: [
										"গ) বিদ্যালয়ভিত্তিক সকল শ্রেণির FLN সারসংক্ষেপ ফরম — ",
										currentMilestone.monthName,
										" ২০২৬ (সকল শিক্ষার্থীর ডাটা থেকে স্বয়ংক্রিয় %):"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
									className: "w-full text-[10px] border-collapse border border-slate-700 tabular-nums",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: "bg-slate-100",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "border border-slate-700 py-1 px-2 text-left",
													children: "শ্রেণি"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "border border-slate-700 py-1 px-1.5 text-center",
													children: "মোট"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "border border-slate-700 py-1 px-1.5 text-center",
													children: "মূল্যায়িত (%)"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "border border-slate-700 py-1 px-1.5 text-center",
													children: "● অর্জিত (%)"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "border border-slate-700 py-1 px-1.5 text-center",
													children: "◐ অগ্রসরমান (%)"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "border border-slate-700 py-1 px-1.5 text-center",
													children: "▲ নিরাময় (%)"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "border border-slate-700 py-1 px-1.5 text-center",
													children: "বাংলা (%)"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "border border-slate-700 py-1 px-1.5 text-center",
													children: "English (%)"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "border border-slate-700 py-1 px-1.5 text-center",
													children: "গণিত (%)"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "border border-slate-700 py-1 px-1.5 text-center",
													children: "গড় WPM"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "border border-slate-700 py-1 px-1.5 text-center",
													children: "সার্বিক FLN (%)"
												})
											]
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: schoolSummary.classes.map((clsRow) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: clsRow.classLevel === selectedClass ? "bg-emerald-50/70 font-semibold" : "",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "border border-slate-700 py-1 px-2 font-semibold",
													children: clsRow.classLevel
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "border border-slate-700 py-1 px-1.5 text-center",
													children: toBanglaDigit(clsRow.totalStudents)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "border border-slate-700 py-1 px-1.5 text-center",
													children: [
														toBanglaDigit(clsRow.assessedCount),
														" (",
														toBanglaDigit(clsRow.assessedPct),
														"%)"
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "border border-slate-700 py-1 px-1.5 text-center",
													children: [
														toBanglaDigit(clsRow.masteredCount),
														" (",
														toBanglaDigit(clsRow.masteredPct),
														"%)"
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "border border-slate-700 py-1 px-1.5 text-center",
													children: [
														toBanglaDigit(clsRow.developingCount),
														" (",
														toBanglaDigit(clsRow.developingPct),
														"%)"
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "border border-slate-700 py-1 px-1.5 text-center",
													children: [
														toBanglaDigit(clsRow.remedialCount),
														" (",
														toBanglaDigit(clsRow.remedialPct),
														"%)"
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "border border-slate-700 py-1 px-1.5 text-center",
													children: clsRow.assessedCount > 0 ? `${toBanglaDigit(clsRow.banglaAvgPct)}%` : "—"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "border border-slate-700 py-1 px-1.5 text-center",
													children: clsRow.assessedCount > 0 ? `${toBanglaDigit(clsRow.englishAvgPct)}%` : "—"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "border border-slate-700 py-1 px-1.5 text-center",
													children: clsRow.assessedCount > 0 ? `${toBanglaDigit(clsRow.avgMathScore)}%` : "—"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "border border-slate-700 py-1 px-1.5 text-center",
													children: clsRow.avgWpm > 0 ? toBanglaDigit(clsRow.avgWpm) : "—"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "border border-slate-700 py-1 px-1.5 text-center font-bold",
													children: clsRow.assessedCount > 0 ? `${toBanglaDigit(clsRow.overallFlnPct)}%` : "—"
												})
											]
										}, clsRow.classLevel)) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tfoot", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: "bg-slate-200 font-bold",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "border border-slate-700 py-1.5 px-2",
													children: "সর্বমোট / বিদ্যালয় গড়"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "border border-slate-700 py-1.5 px-1.5 text-center",
													children: toBanglaDigit(schoolSummary.totals.totalStudents)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "border border-slate-700 py-1.5 px-1.5 text-center",
													children: [
														toBanglaDigit(schoolSummary.totals.assessedCount),
														" (",
														toBanglaDigit(schoolSummary.totals.assessedPct),
														"%)"
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "border border-slate-700 py-1.5 px-1.5 text-center",
													children: [
														toBanglaDigit(schoolSummary.totals.masteredCount),
														" (",
														toBanglaDigit(schoolSummary.totals.masteredPct),
														"%)"
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "border border-slate-700 py-1.5 px-1.5 text-center",
													children: [
														toBanglaDigit(schoolSummary.totals.developingCount),
														" (",
														toBanglaDigit(schoolSummary.totals.developingPct),
														"%)"
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "border border-slate-700 py-1.5 px-1.5 text-center",
													children: [
														toBanglaDigit(schoolSummary.totals.remedialCount),
														" (",
														toBanglaDigit(schoolSummary.totals.remedialPct),
														"%)"
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "border border-slate-700 py-1.5 px-1.5 text-center",
													children: [toBanglaDigit(schoolSummary.totals.banglaAvgPct), "%"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "border border-slate-700 py-1.5 px-1.5 text-center",
													children: [toBanglaDigit(schoolSummary.totals.englishAvgPct), "%"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "border border-slate-700 py-1.5 px-1.5 text-center",
													children: [toBanglaDigit(schoolSummary.totals.avgMathScore), "%"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "border border-slate-700 py-1.5 px-1.5 text-center",
													children: toBanglaDigit(schoolSummary.totals.avgWpm)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "border border-slate-700 py-1.5 px-1.5 text-center",
													children: [toBanglaDigit(schoolSummary.totals.overallFlnPct), "%"]
												})
											]
										}) })
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-bold text-slate-900 mb-1.5",
								children: [previewIncludeSchoolSummary ? "ঘ" : "গ", ") ১২ মাসের (জানুয়ারি–ডিসেম্বর) বার্ষিক FLN অর্জনের তুলনামূলক ছক:"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full text-[10px] border-collapse border border-slate-700",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "bg-slate-100",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "border border-slate-700 py-1 px-1.5 text-center",
												children: "রোল"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "border border-slate-700 py-1 px-2 text-left",
												children: "নাম"
											}),
											FLN_MONTHS.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "border border-slate-700 py-1 px-1 text-center",
												children: m.short
											}, m.index))
										]
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: classRecords.map((rec) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "border border-slate-700 py-1 px-1.5 text-center tabular-nums",
											children: rec.roll
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "border border-slate-700 py-1 px-2",
											children: rec.studentName
										}),
										FLN_MONTHS.map((m) => {
											const entry = rec.months[String(m.index)];
											if (!entry) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "border border-slate-700 py-1 px-1 text-center",
												children: "—"
											}, m.index);
											const summary = evaluateFlnEntryOverall(entry, selectedClass);
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "border border-slate-700 py-1 px-1 text-center tabular-nums",
												children: [toBanglaDigit(summary.percent), "%"]
											}, m.index);
										})
									] }, rec.id)) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tfoot", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "bg-slate-100 font-bold tabular-nums",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "border border-slate-700 py-1 px-2 text-center",
											colSpan: 2,
											children: "মাসভিত্তিক শ্রেণির গড় (%)"
										}), matrixMonthSummaries.map((mSum, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "border border-slate-700 py-1 px-1 text-center",
											children: mSum.assessedCount > 0 ? `${toBanglaDigit(mSum.overallFlnPct)}%` : "—"
										}, idx))]
									}) })
								]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pt-8 flex items-end justify-between text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-slate-600 mb-4",
									children: ["প্রস্তুতের তারিখ: ", getFormattedBanglaDate()]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "border-t border-slate-700 pt-1 px-4 font-semibold",
									children: [
										profile.name || "জুলফিকার রহমান",
										" (",
										profile.designation || "সহকারী শিক্ষক",
										")"
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "border-t border-slate-700 pt-1 px-6 font-semibold",
										children: "প্রধান শিক্ষকের স্বাক্ষর ও সিল"
									})
								})]
							})
						]
					})]
				})]
			})
		]
	});
}
export { MonthlyFlnPage as default };
