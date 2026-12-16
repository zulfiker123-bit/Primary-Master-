import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { r as require_react, t as require_jsx_runtime } from "./vendor-react-CVQ4gMeL.js";
import { D as Plus, E as Printer, J as FileDown, N as LoaderCircle, Q as ExternalLink, W as FileText, d as Trash2, r as Users } from "./vendor-ui-CEYkt3AX.js";
import { a as usePrintPreferences, n as smartExportWord, t as PageShell } from "./PageShell-IXrDXyRz.js";
import { h as getFormattedBanglaDate, r as CLASS_LEVELS, t as useLocalStorage, u as OfficialA4Letterhead, v as toBanglaDigit } from "./index-N3Wr2xxv.js";
import { d as FLN_MONTHS, p as buildInitialFlnRecords, r as computeFlnSchoolSummary, s as mergeRegisteredStudentsIntoFlnRecords } from "./flnStudentSync-QuusRLfH.js";
import { n as exportElementToA4Pdf, t as triggerSmartPrint } from "./printHelper-CJLfO7hw.js";
// src/components/ChildSurveyReportView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var DEFAULT_CHILD_SURVEY_STATE = {
	surveyYear: "২০২৬",
	catchmentArea: "কোলা ও মাড়িয়ালা ক্যাচমেন্ট এলাকা",
	wardOrUnion: "কোলা ইউনিয়ন, আশাশুনি",
	surveyDate: "১৫ নভেম্বর ২০২৬",
	memoNo: "সপ্রাবি/জরিপ/২০২৬/০১",
	blankMode: false,
	remarks: "ক্যাচমেন্ট এলাকার ৬–১০+ বছর বয়সী সকল শিশুকে বিদ্যালয়ে শতভাগ ভর্তি নিশ্চিত করতে হোম ভিজিট ও মা-সমাবেশ কার্যক্রম চলমান রয়েছে।",
	ageRows: [
		{
			id: "age-4",
			ageLabel: "৪+ বছর (প্রাক-প্রাথমিক)",
			boys: 14,
			girls: 15,
			enrolledGps: 24,
			enrolledOther: 4,
			specialNeeds: 1,
			outOfSchool: 1
		},
		{
			id: "age-5",
			ageLabel: "৫+ বছর (প্রাক-প্রাথমিক / ১ম)",
			boys: 16,
			girls: 18,
			enrolledGps: 29,
			enrolledOther: 5,
			specialNeeds: 0,
			outOfSchool: 0
		},
		{
			id: "age-6",
			ageLabel: "৬+ বছর (১ম শ্রেণি)",
			boys: 18,
			girls: 17,
			enrolledGps: 31,
			enrolledOther: 4,
			specialNeeds: 1,
			outOfSchool: 0
		},
		{
			id: "age-7",
			ageLabel: "৭+ বছর (২য় শ্রেণি)",
			boys: 17,
			girls: 19,
			enrolledGps: 32,
			enrolledOther: 4,
			specialNeeds: 0,
			outOfSchool: 0
		},
		{
			id: "age-8",
			ageLabel: "৮+ বছর (৩য় শ্রেণি)",
			boys: 15,
			girls: 16,
			enrolledGps: 28,
			enrolledOther: 3,
			specialNeeds: 1,
			outOfSchool: 0
		},
		{
			id: "age-9",
			ageLabel: "৯+ বছর (৪র্থ শ্রেণি)",
			boys: 16,
			girls: 14,
			enrolledGps: 26,
			enrolledOther: 3,
			specialNeeds: 0,
			outOfSchool: 1
		},
		{
			id: "age-10",
			ageLabel: "১০+ বছর (৫ম শ্রেণি)",
			boys: 15,
			girls: 15,
			enrolledGps: 27,
			enrolledOther: 3,
			specialNeeds: 0,
			outOfSchool: 0
		}
	],
	outOfSchoolList: [{
		id: "oos-1",
		childName: "আরিফুল ইসলাম",
		ageOrDob: "৯ বছর ২ মাস",
		parentsName: "মো: রফিকুল ইসলাম ও আকলিমা বেগম",
		address: "পূর্ব কোলা পাড়া",
		remark: "ভর্তির জন্য অভিভাবকের সাথে যোগাযোগ সম্পন্ন"
	}]
};
var ChildSurveyFormControls = ({ state, onChange, registeredStudentCount, onSyncRegisteredCount }) => {
	const updateAgeRow = (id, field, value) => {
		onChange((prev) => ({
			...prev,
			ageRows: prev.ageRows.map((row) => row.id === id ? {
				...row,
				[field]: typeof value === "number" ? Math.max(0, value) : value
			} : row)
		}));
	};
	const updateOosRow = (id, field, value) => {
		onChange((prev) => ({
			...prev,
			outOfSchoolList: prev.outOfSchoolList.map((row) => row.id === id ? {
				...row,
				[field]: value
			} : row)
		}));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3 border-t border-slate-100 pt-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2 rounded-xl bg-emerald-50/70 border border-emerald-200 px-3 py-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs font-semibold text-emerald-950",
					children: "রিপোর্ট প্রিন্টের ধরন:"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => onChange((p) => ({
							...p,
							blankMode: false
						})),
						className: `rounded-lg px-2.5 py-1 text-xs font-semibold ${!state.blankMode ? "bg-[#0F2922] text-white" : "bg-white text-slate-700 border border-slate-200"}`,
						children: "পূরণকৃত"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => onChange((p) => ({
							...p,
							blankMode: true
						})),
						className: `rounded-lg px-2.5 py-1 text-xs font-semibold ${state.blankMode ? "bg-[#0F2922] text-white" : "bg-white text-slate-700 border border-slate-200"}`,
						children: "খালি ছক"
					})]
				})]
			}),
			registeredStudentCount > 0 && !state.blankMode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: onSyncRegisteredCount,
				className: "w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50/60 px-3 py-2 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 transition-colors",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, {
					className: "h-3.5 w-3.5",
					"aria-hidden": "true"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					"নিবন্ধিত শিক্ষার্থী (",
					toBanglaDigit(registeredStudentCount),
					" জন) থেকে ভর্তিকৃত সংখ্যা সমন্বয় করুন"
				] })]
			}),
			!state.blankMode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-xs font-semibold text-slate-600 mb-1",
						children: "জরিপ শিক্ষাবর্ষ"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						value: state.surveyYear,
						onChange: (e) => onChange((p) => ({
							...p,
							surveyYear: e.target.value
						})),
						className: "w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-xs font-semibold text-slate-600 mb-1",
						children: "স্মারক / সূত্র নং"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						value: state.memoNo,
						onChange: (e) => onChange((p) => ({
							...p,
							memoNo: e.target.value
						})),
						className: "w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-xs font-semibold text-slate-600 mb-1",
						children: "ক্যাচমেন্ট এলাকা"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						value: state.catchmentArea,
						onChange: (e) => onChange((p) => ({
							...p,
							catchmentArea: e.target.value
						})),
						className: "w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-xs font-semibold text-slate-600 mb-1",
						children: "জরিপের তারিখ"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						value: state.surveyDate,
						onChange: (e) => onChange((p) => ({
							...p,
							surveyDate: e.target.value
						})),
						className: "w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5 pt-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-xs font-semibold text-slate-700",
						children: "বয়স ভিত্তিক জরিপ সংখ্যা (ছেলে · মেয়ে · সরকারি · অন্যান্য · বহির্ভূত):"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-1.5 max-h-60 overflow-y-auto pr-1",
						children: state.ageRows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-slate-200 bg-slate-50/70 p-2 space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[11px] font-bold text-slate-800",
								children: row.ageLabel
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-5 gap-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-[10px] text-slate-500",
										children: "ছেলে"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										min: 0,
										value: row.boys,
										onChange: (e) => updateAgeRow(row.id, "boys", Number(e.target.value)),
										className: "w-full rounded-lg border border-slate-200 bg-white px-1.5 py-1 text-xs tabular-nums"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-[10px] text-slate-500",
										children: "মেয়ে"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										min: 0,
										value: row.girls,
										onChange: (e) => updateAgeRow(row.id, "girls", Number(e.target.value)),
										className: "w-full rounded-lg border border-slate-200 bg-white px-1.5 py-1 text-xs tabular-nums"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-[10px] text-slate-500",
										children: "স.প্রা.বি"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										min: 0,
										value: row.enrolledGps,
										onChange: (e) => updateAgeRow(row.id, "enrolledGps", Number(e.target.value)),
										className: "w-full rounded-lg border border-slate-200 bg-white px-1.5 py-1 text-xs tabular-nums"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-[10px] text-slate-500",
										children: "অন্যান্য"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										min: 0,
										value: row.enrolledOther,
										onChange: (e) => updateAgeRow(row.id, "enrolledOther", Number(e.target.value)),
										className: "w-full rounded-lg border border-slate-200 bg-white px-1.5 py-1 text-xs tabular-nums"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-[10px] text-slate-500",
										children: "বহির্ভূত"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										min: 0,
										value: row.outOfSchool,
										onChange: (e) => updateAgeRow(row.id, "outOfSchool", Number(e.target.value)),
										className: "w-full rounded-lg border border-slate-200 bg-white px-1.5 py-1 text-xs tabular-nums"
									})] })
								]
							})]
						}, row.id))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5 pt-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-xs font-semibold text-slate-700",
							children: "বিদ্যালয় বহির্ভূত / ভর্তিযোগ্য শিশুর তালিকা:"
						}), state.outOfSchoolList.length < 5 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onChange((p) => ({
								...p,
								outOfSchoolList: [...p.outOfSchoolList, {
									id: `oos-${Date.now()}`,
									childName: "",
									ageOrDob: "",
									parentsName: "",
									address: "",
									remark: ""
								}]
							})),
							className: "inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-800 hover:underline",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3 w-3" }), " আরও শিশু যোগ"]
						})]
					}), state.outOfSchoolList.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-slate-200 bg-slate-50/70 p-2 space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									placeholder: "শিশুর নাম",
									value: item.childName,
									onChange: (e) => updateOosRow(item.id, "childName", e.target.value),
									className: "flex-1 rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									placeholder: "বয়স",
									value: item.ageOrDob,
									onChange: (e) => updateOosRow(item.id, "ageOrDob", e.target.value),
									className: "w-24 rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs"
								}),
								state.outOfSchoolList.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => onChange((p) => ({
										...p,
										outOfSchoolList: p.outOfSchoolList.filter((x) => x.id !== item.id)
									})),
									"aria-label": "সারি মুছুন",
									className: "text-slate-400 hover:text-rose-600 p-1",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								placeholder: "পিতা ও মাতার নাম",
								value: item.parentsName,
								onChange: (e) => updateOosRow(item.id, "parentsName", e.target.value),
								className: "rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								placeholder: "ঠিকানা ও মন্তব্য",
								value: item.address,
								onChange: (e) => updateOosRow(item.id, "address", e.target.value),
								className: "rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs"
							})]
						})]
					}, item.id))]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					className: "block text-xs font-semibold text-slate-600 mb-1",
					children: "জরিপকারীর মন্তব্য ও করণীয়"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					rows: 2,
					value: state.remarks,
					onChange: (e) => onChange((p) => ({
						...p,
						remarks: e.target.value
					})),
					className: "w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
				})] })
			] })
		]
	});
};
var ChildSurveyReportPreview = ({ state, school, upazila, district, teacherName, designation }) => {
	const totals = state.ageRows.reduce((acc, r) => ({
		boys: acc.boys + r.boys,
		girls: acc.girls + r.girls,
		total: acc.total + r.boys + r.girls,
		enrolledGps: acc.enrolledGps + r.enrolledGps,
		enrolledOther: acc.enrolledOther + r.enrolledOther,
		specialNeeds: acc.specialNeeds + r.specialNeeds,
		outOfSchool: acc.outOfSchool + r.outOfSchool
	}), {
		boys: 0,
		girls: 0,
		total: 0,
		enrolledGps: 0,
		enrolledOther: 0,
		specialNeeds: 0,
		outOfSchool: 0
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3 text-slate-900 leading-snug",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficialA4Letterhead, {
				schoolName: school,
				addressLine: `উপজেলা: ${upazila}, জেলা: ${district}`,
				documentTitle: `বার্ষিক শিশু জরিপ প্রতিবেদন — ${state.blankMode ? ".........." : state.surveyYear}`,
				subtitle: `ক্যাচমেন্ট এলাকা: ${state.blankMode ? ".........................." : state.catchmentArea} · জরিপের তারিখ: ${state.blankMode ? "...................." : state.surveyDate}`,
				compact: true,
				className: "mb-3"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap justify-between gap-2 text-xs text-slate-700 border-b border-slate-200 pb-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["সূত্র: ", state.memoNo || "ডিপিই শিশু জরিপ ছক"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["জরিপকারী: ", state.blankMode ? ".................................." : `${teacherName} (${designation})`] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-bold text-xs sm:text-sm",
					children: "১. ক্যাচমেন্ট এলাকায় বয়স ভিত্তিক শিশুর জরিপ তথ্য ছক:"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full border-collapse border border-slate-800 text-xs text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "bg-slate-100 font-bold",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "border border-slate-800 py-1.5 px-2 text-left",
								children: "বয়সসীমা ও শ্রেণি"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "border border-slate-800 py-1.5 px-1.5",
								children: "ছেলে"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "border border-slate-800 py-1.5 px-1.5",
								children: "মেয়ে"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "border border-slate-800 py-1.5 px-1.5",
								children: "মোট শিশু"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "border border-slate-800 py-1.5 px-1.5",
								children: "স. প্রা. বি. ভর্তি"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "border border-slate-800 py-1.5 px-1.5",
								children: "অন্যান্য প্রতিষ্ঠান"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "border border-slate-800 py-1.5 px-1.5",
								children: "বিশেষ চাহিদাসম্পন্ন"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "border border-slate-800 py-1.5 px-1.5",
								children: "বিদ্যালয় বহির্ভূত"
							})
						]
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [state.ageRows.map((row) => {
						const rowTotal = row.boys + row.girls;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "border border-slate-800 py-1 px-2 text-left font-medium",
								children: row.ageLabel
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "border border-slate-800 py-1 px-1.5 tabular-nums",
								children: state.blankMode ? "\xA0" : toBanglaDigit(row.boys)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "border border-slate-800 py-1 px-1.5 tabular-nums",
								children: state.blankMode ? "\xA0" : toBanglaDigit(row.girls)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "border border-slate-800 py-1 px-1.5 font-bold tabular-nums",
								children: state.blankMode ? "\xA0" : toBanglaDigit(rowTotal)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "border border-slate-800 py-1 px-1.5 tabular-nums",
								children: state.blankMode ? "\xA0" : toBanglaDigit(row.enrolledGps)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "border border-slate-800 py-1 px-1.5 tabular-nums",
								children: state.blankMode ? "\xA0" : toBanglaDigit(row.enrolledOther)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "border border-slate-800 py-1 px-1.5 tabular-nums",
								children: state.blankMode ? "\xA0" : toBanglaDigit(row.specialNeeds)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "border border-slate-800 py-1 px-1.5 tabular-nums",
								children: state.blankMode ? "\xA0" : toBanglaDigit(row.outOfSchool)
							})
						] }, row.id);
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "bg-slate-50 font-bold",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "border border-slate-800 py-1.5 px-2 text-left",
								children: "সর্বমোট"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "border border-slate-800 py-1.5 px-1.5 tabular-nums",
								children: state.blankMode ? "\xA0" : toBanglaDigit(totals.boys)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "border border-slate-800 py-1.5 px-1.5 tabular-nums",
								children: state.blankMode ? "\xA0" : toBanglaDigit(totals.girls)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "border border-slate-800 py-1.5 px-1.5 tabular-nums",
								children: state.blankMode ? "\xA0" : toBanglaDigit(totals.total)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "border border-slate-800 py-1.5 px-1.5 tabular-nums",
								children: state.blankMode ? "\xA0" : toBanglaDigit(totals.enrolledGps)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "border border-slate-800 py-1.5 px-1.5 tabular-nums",
								children: state.blankMode ? "\xA0" : toBanglaDigit(totals.enrolledOther)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "border border-slate-800 py-1.5 px-1.5 tabular-nums",
								children: state.blankMode ? "\xA0" : toBanglaDigit(totals.specialNeeds)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "border border-slate-800 py-1.5 px-1.5 tabular-nums",
								children: state.blankMode ? "\xA0" : toBanglaDigit(totals.outOfSchool)
							})
						]
					})] })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1 pt-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-bold text-xs sm:text-sm",
					children: "২. বিদ্যালয় বহির্ভূত / নতুন ভর্তিযোগ্য শিশুর বিস্তারিত তালিকা:"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full border-collapse border border-slate-800 text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "bg-slate-100 font-bold text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "border border-slate-800 py-1.5 px-1.5 w-10",
								children: "ক্রম"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "border border-slate-800 py-1.5 px-2 text-left",
								children: "শিশুর নাম"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "border border-slate-800 py-1.5 px-2 w-24",
								children: "বয়স/জন্ম তারিখ"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "border border-slate-800 py-1.5 px-2 text-left",
								children: "পিতা ও মাতার নাম"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "border border-slate-800 py-1.5 px-2 text-left",
								children: "ঠিকানা ও গৃহীত পদক্ষেপ"
							})
						]
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: state.blankMode ? Array.from({ length: 4 }).map((_, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
							className: "border border-slate-800 py-2 px-1.5 text-center tabular-nums",
							children: [toBanglaDigit(idx + 1), "."]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "border border-slate-800 py-2 px-2",
							children: "\xA0"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "border border-slate-800 py-2 px-2",
							children: "\xA0"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "border border-slate-800 py-2 px-2",
							children: "\xA0"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "border border-slate-800 py-2 px-2",
							children: "\xA0"
						})
					] }, idx)) : state.outOfSchoolList.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						colSpan: 5,
						className: "border border-slate-800 py-2.5 px-2 text-center text-slate-600",
						children: "ক্যাচমেন্ট এলাকায় বিদ্যালয় বহির্ভূত কোনো শিশু নেই (শতভাগ ভর্তি নিশ্চিত)।"
					}) }) : state.outOfSchoolList.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
							className: "border border-slate-800 py-1.5 px-1.5 text-center tabular-nums",
							children: [toBanglaDigit(idx + 1), "."]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "border border-slate-800 py-1.5 px-2 font-medium",
							children: item.childName || "\xA0"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "border border-slate-800 py-1.5 px-2 text-center",
							children: item.ageOrDob || "\xA0"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "border border-slate-800 py-1.5 px-2",
							children: item.parentsName || "\xA0"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "border border-slate-800 py-1.5 px-2",
							children: [item.address, item.remark].filter(Boolean).join(" — ") || "\xA0"
						})
					] }, item.id)) })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pt-1 text-xs leading-relaxed",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "৩. সার্বিক পর্যবেক্ষণ ও সুপারিশ:" }),
					" ",
					state.blankMode ? "........................................................................................................................................" : state.remarks
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pt-10 flex justify-between items-end text-xs font-semibold",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "border-t border-slate-800 pt-1 px-4",
					children: "জরিপকারীর স্বাক্ষর ও তারিখ"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "border-t border-slate-800 pt-1 px-4",
					children: "প্রধান শিক্ষকের স্বাক্ষর ও সিল"
				})]
			})
		]
	});
};
// src/components/FlnOfficialReportView.tsx
var DEFAULT_FLN_REPORT_CONFIG = {
	monthIndex: (/* @__PURE__ */ new Date()).getMonth(),
	scope: "all",
	recipient: "উপজেলা শিক্ষা অফিসার",
	memoNo: "সপ্রাবি/FLN/২০২৬/০৪",
	remedialNote: "নিরাময়মূলক তালিকার শিক্ষার্থীদের জন্য প্রতিদিন শ্রেণি শেষে অতিরিক্ত ১৫ মিনিট ধ্বনি, বর্ণ শনাক্তকরণ, সাবলীল পঠন ও মৌলিক সংখ্যা ধারণার অনুশীলন পরিচালনা করা হচ্ছে।"
};
var FlnReportFormControls = ({ config, onChange, summary, onNavigate }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3 border-t border-slate-100 pt-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 space-y-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs font-bold text-emerald-950",
						children: [
							"লাইভ মাসিক FLN সারসংক্ষেপ (",
							FLN_MONTHS[config.monthIndex]?.name,
							")"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onNavigate("monthly_fln"),
						className: "inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-800 hover:underline",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "নম্বর আপডেট করুন" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
							className: "h-3 w-3",
							"aria-hidden": "true"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-[11px] text-slate-700 tabular-nums",
					children: [
						"মোট শিক্ষার্থী: ",
						toBanglaDigit(summary.totals.totalStudents),
						" জন · মূল্যায়িত:",
						" ",
						toBanglaDigit(summary.totals.assessedCount),
						" জন · সার্বিক FLN:",
						" ",
						toBanglaDigit(summary.totals.overallFlnPct),
						"%"
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					className: "block text-xs font-semibold text-slate-600 mb-1",
					children: "প্রতিবেদনের মাস"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
					value: config.monthIndex,
					onChange: (e) => onChange((p) => ({
						...p,
						monthIndex: Number(e.target.value)
					})),
					className: "w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs text-slate-800",
					children: FLN_MONTHS.map((m, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: idx,
						children: m.name
					}, m.name))
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					className: "block text-xs font-semibold text-slate-600 mb-1",
					children: "শ্রেণি পরিসর"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					value: config.scope,
					onChange: (e) => onChange((p) => ({
						...p,
						scope: e.target.value
					})),
					className: "w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs text-slate-800",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "all",
						children: "সকল শ্রেণি (প্রাক–৫ম)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "fln_3_5",
						children: "বিশেষ FLN (৩য়–৫ম শ্রেণি)"
					})]
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					className: "block text-xs font-semibold text-slate-600 mb-1",
					children: "প্রাপক / কর্তৃপক্ষ"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "text",
					value: config.recipient,
					onChange: (e) => onChange((p) => ({
						...p,
						recipient: e.target.value
					})),
					className: "w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					className: "block text-xs font-semibold text-slate-600 mb-1",
					children: "স্মারক নং"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "text",
					value: config.memoNo,
					onChange: (e) => onChange((p) => ({
						...p,
						memoNo: e.target.value
					})),
					className: "w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
				className: "block text-xs font-semibold text-slate-600 mb-1",
				children: "নিরাময়মূলক পদক্ষেপ ও মন্তব্য"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
				rows: 3,
				value: config.remedialNote,
				onChange: (e) => onChange((p) => ({
					...p,
					remedialNote: e.target.value
				})),
				className: "w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
			})] })
		]
	});
};
var FlnOfficialReportPreview = ({ config, summary, school, upazila, district, teacherName, designation }) => {
	const monthName = FLN_MONTHS[config.monthIndex]?.name || "নভেম্বর";
	const rowsToShow = config.scope === "fln_3_5" ? summary.classes.filter((c) => [
		"তৃতীয় শ্রেণি",
		"চতুর্থ শ্রেণি",
		"পঞ্চম শ্রেণি"
	].includes(c.classLevel)) : summary.classes;
	const scopeTotals = rowsToShow.reduce((acc, c) => ({
		totalStudents: acc.totalStudents + c.totalStudents,
		assessedCount: acc.assessedCount + c.assessedCount,
		masteredCount: acc.masteredCount + c.masteredCount,
		developingCount: acc.developingCount + c.developingCount,
		remedialCount: acc.remedialCount + c.remedialCount,
		weightedOverall: acc.weightedOverall + c.overallFlnPct * c.assessedCount,
		weightedBangla: acc.weightedBangla + c.banglaAvgPct * c.assessedCount,
		weightedEnglish: acc.weightedEnglish + c.englishAvgPct * c.assessedCount,
		weightedMath: acc.weightedMath + c.mathIndicatorAvgPct * c.assessedCount
	}), {
		totalStudents: 0,
		assessedCount: 0,
		masteredCount: 0,
		developingCount: 0,
		remedialCount: 0,
		weightedOverall: 0,
		weightedBangla: 0,
		weightedEnglish: 0,
		weightedMath: 0
	});
	const avgOverallPct = scopeTotals.assessedCount > 0 ? Math.round(scopeTotals.weightedOverall / scopeTotals.assessedCount) : 0;
	const avgBanglaPct = scopeTotals.assessedCount > 0 ? Math.round(scopeTotals.weightedBangla / scopeTotals.assessedCount) : 0;
	const avgEnglishPct = scopeTotals.assessedCount > 0 ? Math.round(scopeTotals.weightedEnglish / scopeTotals.assessedCount) : 0;
	const avgMathPct = scopeTotals.assessedCount > 0 ? Math.round(scopeTotals.weightedMath / scopeTotals.assessedCount) : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3 text-slate-900 leading-snug",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficialA4Letterhead, {
				schoolName: school,
				addressLine: `উপজেলা: ${upazila}, জেলা: ${district}`,
				documentTitle: `মাসিক FLN (Foundational Literacy & Numeracy) অগ্রগতি প্রতিবেদন`,
				subtitle: `${monthName} ২০২৬ · ${config.scope === "fln_3_5" ? "৩য়–৫ম শ্রেণি" : "প্রাক-প্রাথমিক থেকে ৫ম শ্রেণি"}`,
				compact: true,
				className: "mb-3"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap justify-between gap-2 text-xs text-slate-700 border-b border-slate-200 pb-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["স্মারক নং: ", config.memoNo] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["তারিখ: ", getFormattedBanglaDate()] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-xs space-y-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "বরাবর:" }),
					" ",
					config.recipient,
					", ",
					upazila,
					", ",
					district,
					"।"
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "বিষয়:" }),
					" ",
					monthName,
					" ২০২৬ মাসের শ্রেণিভিত্তিক মৌলিক সাক্ষরতা ও গাণিতিক দক্ষতা (FLN) মূল্যায়ন প্রতিবেদন দাখিল প্রসঙ্গে।"
				] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("table", {
				className: "w-full border-collapse border border-slate-800 text-xs text-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "bg-slate-100 font-bold",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "border border-slate-800 py-1.5 px-2",
							children: "মোট শিক্ষার্থী"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "border border-slate-800 py-1.5 px-2",
							children: "মূল্যায়িত শিক্ষার্থী"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "border border-slate-800 py-1.5 px-2",
							children: "বাংলা দক্ষতা"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "border border-slate-800 py-1.5 px-2",
							children: "English দক্ষতা"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "border border-slate-800 py-1.5 px-2",
							children: "গণিত দক্ষতা"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "border border-slate-800 py-1.5 px-2",
							children: "সার্বিক FLN অর্জন"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "font-bold tabular-nums",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
							className: "border border-slate-800 py-1.5 px-2",
							children: [toBanglaDigit(scopeTotals.totalStudents), " জন"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
							className: "border border-slate-800 py-1.5 px-2",
							children: [toBanglaDigit(scopeTotals.assessedCount), " জন"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
							className: "border border-slate-800 py-1.5 px-2",
							children: [toBanglaDigit(avgBanglaPct), "%"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
							className: "border border-slate-800 py-1.5 px-2",
							children: [toBanglaDigit(avgEnglishPct), "%"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
							className: "border border-slate-800 py-1.5 px-2",
							children: [toBanglaDigit(avgMathPct), "%"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
							className: "border border-slate-800 py-1.5 px-2 text-emerald-900",
							children: [toBanglaDigit(avgOverallPct), "%"]
						})
					]
				})] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "font-bold text-xs",
					children: [
						"শ্রেণিভিত্তিক বিস্তারিত FLN মূল্যায়ন সারণি (",
						monthName,
						"):"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full border-collapse border border-slate-800 text-[11px] sm:text-xs text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "bg-slate-100 font-bold",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "border border-slate-800 py-1.5 px-2 text-left",
								children: "শ্রেণি"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "border border-slate-800 py-1.5 px-1",
								children: "মোট"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "border border-slate-800 py-1.5 px-1",
								children: "মূল্যায়িত"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "border border-slate-800 py-1.5 px-1",
								children: "অর্জন (সবুজ)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "border border-slate-800 py-1.5 px-1",
								children: "চলমান (হলুদ)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "border border-slate-800 py-1.5 px-1",
								children: "নিরাময় (লাল)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "border border-slate-800 py-1.5 px-1",
								children: "গড় WPM"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "border border-slate-800 py-1.5 px-1",
								children: "গণিত গড়"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "border border-slate-800 py-1.5 px-1",
								children: "FLN %"
							})
						]
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [rowsToShow.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "border border-slate-800 py-1 px-2 text-left font-semibold",
							children: c.classLevel
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "border border-slate-800 py-1 px-1 tabular-nums",
							children: toBanglaDigit(c.totalStudents)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "border border-slate-800 py-1 px-1 tabular-nums",
							children: toBanglaDigit(c.assessedCount)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "border border-slate-800 py-1 px-1 tabular-nums",
							children: toBanglaDigit(c.masteredCount)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "border border-slate-800 py-1 px-1 tabular-nums",
							children: toBanglaDigit(c.developingCount)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "border border-slate-800 py-1 px-1 tabular-nums",
							children: toBanglaDigit(c.remedialCount)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "border border-slate-800 py-1 px-1 tabular-nums",
							children: toBanglaDigit(c.avgWpm)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "border border-slate-800 py-1 px-1 tabular-nums",
							children: toBanglaDigit(c.avgMathScore)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
							className: "border border-slate-800 py-1 px-1 font-bold tabular-nums",
							children: [toBanglaDigit(c.overallFlnPct), "%"]
						})
					] }, c.classLevel)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "bg-slate-50 font-bold",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "border border-slate-800 py-1.5 px-2 text-left",
								children: "সর্বমোট / গড়"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "border border-slate-800 py-1.5 px-1 tabular-nums",
								children: toBanglaDigit(scopeTotals.totalStudents)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "border border-slate-800 py-1.5 px-1 tabular-nums",
								children: toBanglaDigit(scopeTotals.assessedCount)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "border border-slate-800 py-1.5 px-1 tabular-nums",
								children: toBanglaDigit(scopeTotals.masteredCount)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "border border-slate-800 py-1.5 px-1 tabular-nums",
								children: toBanglaDigit(scopeTotals.developingCount)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "border border-slate-800 py-1.5 px-1 tabular-nums",
								children: toBanglaDigit(scopeTotals.remedialCount)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "border border-slate-800 py-1.5 px-1 tabular-nums",
								children: "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "border border-slate-800 py-1.5 px-1 tabular-nums",
								children: "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
								className: "border border-slate-800 py-1.5 px-1 tabular-nums",
								children: [toBanglaDigit(avgOverallPct), "%"]
							})
						]
					})] })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-xs leading-relaxed pt-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "নিরাময়মূলক পদক্ষেপ ও বিশেষ পর্যবেক্ষণ:" }),
					" ",
					config.remedialNote
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pt-10 flex justify-between items-end text-xs font-semibold",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "border-t border-slate-800 pt-1 px-4",
					children: [
						"প্রতিবেদন প্রস্তুতকারীর স্বাক্ষর (",
						teacherName,
						", ",
						designation,
						")"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "border-t border-slate-800 pt-1 px-4",
					children: "প্রধান শিক্ষকের স্বাক্ষর ও সিল"
				})]
			})
		]
	});
};
// src/pages/ApplicationsPage.tsx
function ApplicationsPage({ profile, onNavigate }) {
	const [activeTab, setActiveTab] = (0, import_react.useState)("child_survey");
	const [leaveSubTab, setLeaveSubTab] = (0, import_react.useState)("assistant_cl");
	const [exportingPdf, setExportingPdf] = (0, import_react.useState)(false);
	const [exportingWord, setExportingWord] = (0, import_react.useState)(false);
	const letterRef = (0, import_react.useRef)(null);
	const [teacherName, setTeacherName] = (0, import_react.useState)(profile?.name || "");
	const [designation, setDesignation] = (0, import_react.useState)(profile?.designation || "");
	const [school, setSchool] = (0, import_react.useState)(profile?.school || "");
	const [upazila, setUpazila] = (0, import_react.useState)(profile?.upazila || "");
	const [district, setDistrict] = (0, import_react.useState)(profile?.district || "");
	const [childSurvey, setChildSurvey] = useLocalStorage("child_survey_report_v1", DEFAULT_CHILD_SURVEY_STATE);
	const [registeredStudents] = useLocalStorage("students_list_v1", []);
	const [flnRecords] = useLocalStorage("monthly_fln_records_v1", buildInitialFlnRecords());
	const [flnDismissedIds] = useLocalStorage("monthly_fln_dismissed_ids_v1", []);
	const [flnConfig, setFlnConfig] = (0, import_react.useState)(DEFAULT_FLN_REPORT_CONFIG);
	const syncedFlnRecords = (0, import_react.useMemo)(() => mergeRegisteredStudentsIntoFlnRecords(flnRecords, registeredStudents, flnDismissedIds).nextRecords, [
		flnRecords,
		registeredStudents,
		flnDismissedIds
	]);
	const flnSchoolSummary = (0, import_react.useMemo)(() => computeFlnSchoolSummary(syncedFlnRecords, flnConfig.monthIndex), [syncedFlnRecords, flnConfig.monthIndex]);
	const [visitDate, setVisitDate] = (0, import_react.useState)(getFormattedBanglaDate());
	const [stayTime, setStayTime] = (0, import_react.useState)("সকাল ১১:০০ হতে ১১:৩০ ঘটিকা");
	const [blankHomeVisitMode, setBlankHomeVisitMode] = (0, import_react.useState)(false);
	const [visitStudents, setVisitStudents] = (0, import_react.useState)([{
		name: "তানভীর আহমেদ",
		classLevel: "চতুর্থ শ্রেণি",
		roll: "০৫"
	}]);
	const [outOfSchoolChildren, setOutOfSchoolChildren] = (0, import_react.useState)([{
		name: "",
		fatherName: "",
		motherName: ""
	}]);
	const [homeAddress, setHomeAddress] = (0, import_react.useState)(profile.villagePost || "কোলা, মাড়িয়ালা");
	const [distanceKm, setDistanceKm] = (0, import_react.useState)("১.৫");
	const [discussionTopic, setDiscussionTopic] = (0, import_react.useState)("নিয়মিত বিদ্যালয়ে উপস্থিতি ও শ্রেণিকক্ষের পাঠ অনুশীলন");
	const [outOfSchoolReason, setOutOfSchoolReason] = (0, import_react.useState)("প্রযোজ্য নয় (বাড়িতে বিদ্যালয় বহির্ভূত শিশু নেই)");
	const [absenceReason, setAbsenceReason] = (0, import_react.useState)("সাময়িক শারীরিক অসুস্থতা ও মৌসুমি জ্বর");
	const [studyDiscussion, setStudyDiscussion] = (0, import_react.useState)("প্রতিদিন বাড়িতে কমপক্ষে ১ ঘণ্টা বাংলা ও গণিত অনুশীলন নিশ্চিত করতে এবং নিয়মিত বিদ্যালয়ে পাঠাতে অভিভাবককে পরামর্শ দেওয়া হয়েছে।");
	const [visitOutcome, setVisitOutcome] = (0, import_react.useState)("অভিভাবক আগামীকাল থেকেই শিক্ষার্থীকে নিয়মিত বিদ্যালয়ে পাঠানোর ও বাড়ির কাজ তদারকি করার অঙ্গীকার করেছেন।");
	const [guardianAttestationName, setGuardianAttestationName] = (0, import_react.useState)("মো: কামাল হোসেন");
	const [reason, setReason] = (0, import_react.useState)("পারিবারিক ও শারীরিক অসুস্থতাজনিত কারণে");
	const [startDate, setStartDate] = (0, import_react.useState)("২০২৬-১১-১৬");
	const [endDate, setEndDate] = (0, import_react.useState)("২০২৬-১১-১৭");
	const [totalDays, setTotalDays] = (0, import_react.useState)(2);
	const [substituteName, setSubstituteName] = (0, import_react.useState)("মোছা: রাবেয়া খাতুন");
	const [substituteDesig, setSubstituteDesig] = (0, import_react.useState)("সহকারী শিক্ষক");
	const [leaveEnjoyed, setLeaveEnjoyed] = (0, import_react.useState)(4);
	const [leaveRemaining, setLeaveRemaining] = (0, import_react.useState)(14);
	const reportTabs = [
		{
			id: "child_survey",
			label: "শিশু জরিপ"
		},
		{
			id: "home_visit",
			label: "হোম ভিজিট"
		},
		{
			id: "fln_report",
			label: "FLN রিপোর্ট"
		},
		{
			id: "leave",
			label: "ছুটির আবেদন পত্র"
		}
	];
	const leaveTemplates = [
		{
			id: "assistant_cl",
			label: "সহকারী শিক্ষকের ছুটি"
		},
		{
			id: "head_cl",
			label: "প্রধান শিক্ষকের ছুটি"
		},
		{
			id: "joining_report",
			label: "যোগদান / ছুটি ভোগ"
		}
	];
	const handleSyncChildSurveyFromStudents = () => {
		if (registeredStudents.length === 0) return;
		const classToRowId = {
			"প্রাক-প্রাথমিক": "age-5",
			"প্রথম শ্রেণি": "age-6",
			"দ্বিতীয় শ্রেণি": "age-7",
			"তৃতীয় শ্রেণি": "age-8",
			"চতুর্থ শ্রেণি": "age-9",
			"পঞ্চম শ্রেণি": "age-10"
		};
		const buckets = {};
		registeredStudents.forEach((st) => {
			const targetId = classToRowId[st.classLevel];
			if (!targetId) return;
			if (!buckets[targetId]) buckets[targetId] = {
				boys: 0,
				girls: 0,
				total: 0
			};
			if (st.gender === "ছাত্রী") buckets[targetId].girls += 1;
			else buckets[targetId].boys += 1;
			buckets[targetId].total += 1;
		});
		setChildSurvey((prev) => {
			const baseRows = Array.isArray(prev?.ageRows) ? prev.ageRows : DEFAULT_CHILD_SURVEY_STATE.ageRows;
			return {
				...DEFAULT_CHILD_SURVEY_STATE,
				...prev || {},
				ageRows: baseRows.map((row) => {
					const b = buckets[row.id];
					if (!b) return row;
					return {
						...row,
						boys: b.boys,
						girls: b.girls,
						enrolledGps: b.total
					};
				})
			};
		});
	};
	const [printPrefs] = usePrintPreferences();
	const letterTextChars = activeTab === "home_visit" ? teacherName.length + school.length + discussionTopic.length + outOfSchoolReason.length + absenceReason.length + studyDiscussion.length + visitOutcome.length : teacherName.length + school.length + reason.length + substituteName.length;
	const dynamicLetterFontPx = printPrefs.fontSizeMode === "custom" ? printPrefs.fontSizePx : activeTab === "child_survey" || activeTab === "fln_report" ? 12.5 : activeTab === "home_visit" ? letterTextChars <= 260 ? 14 : letterTextChars <= 420 ? 13 : 12 : letterTextChars <= 130 ? 15.5 : letterTextChars <= 210 ? 14 : letterTextChars <= 320 ? 13 : 12;
	const exportFileName = activeTab === "leave" ? `official-report-${leaveSubTab}` : `official-report-${activeTab}`;
	const handleExportPdf = async () => {
		if (!letterRef.current || exportingPdf) return;
		setExportingPdf(true);
		try {
			await exportElementToA4Pdf(letterRef.current, exportFileName);
		} catch {
			window.dispatchEvent(new CustomEvent("app-print-status", { detail: {
				state: "error",
				message: "PDF তৈরি করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।"
			} }));
		} finally {
			setExportingPdf(false);
		}
	};
	const handleExportWord = async () => {
		if (!letterRef.current || exportingWord) return;
		setExportingWord(true);
		try {
			await smartExportWord({
				element: letterRef.current,
				filename: exportFileName,
				preserveColors: false
			});
		} catch {
			window.dispatchEvent(new CustomEvent("app-print-status", { detail: {
				state: "error",
				message: "MS Word (.docx) ফাইল তৈরি করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।"
			} }));
		} finally {
			setExportingWord(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageShell, {
		title: "দাপ্তরিক রিপোর্ট ও আবেদনপত্র",
		subtitle: "শিশু জরিপ প্রতিবেদন, হোম ভিজিট ফরম, মাসিক FLN সারসংক্ষেপ রিপোর্ট ও ছুটির আবেদনপত্র — A4 প্রিন্ট, PDF এবং Word (.docx)",
		onNavigate,
		onPrint: () => triggerSmartPrint({
			element: letterRef.current,
			filename: exportFileName
		}),
		printLabel: "রিপোর্ট প্রিন্ট (A4)",
		onExportPdf: handleExportPdf,
		exportingPdf,
		pdfLabel: "PDF সংরক্ষণ",
		onExportWord: handleExportWord,
		exportingWord,
		wordLabel: "Word (.docx)",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "no-print mb-5 flex flex-wrap gap-2",
			children: reportTabs.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => setActiveTab(t.id),
				className: `rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${activeTab === t.id ? "bg-[#0F2922] text-white shadow-xs" : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"}`,
				children: t.label
			}, t.id))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-1 lg:grid-cols-12 gap-5 items-start",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "no-print lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-5 space-y-3.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-base font-bold text-slate-900 border-b border-slate-100 pb-2",
						children: activeTab === "child_survey" ? "শিশু জরিপ তথ্য পূরণ করুন" : activeTab === "home_visit" ? "হোম ভিজিট তথ্য পূরণ করুন" : activeTab === "fln_report" ? "FLN প্রতিবেদন সেটিংস" : "ছুটির আবেদনের তথ্য পূরণ করুন"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-semibold text-slate-600 mb-1",
							children: "শিক্ষকের নাম"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: teacherName,
							onChange: (e) => setTeacherName(e.target.value),
							className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-semibold text-slate-600 mb-1",
							children: "পদবি"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: designation,
							onChange: (e) => setDesignation(e.target.value),
							className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-xs font-semibold text-slate-600 mb-1",
						children: "বিদ্যালয়ের নাম"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						value: school,
						onChange: (e) => setSchool(e.target.value),
						className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-semibold text-slate-600 mb-1",
							children: "উপজেলা"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: upazila,
							onChange: (e) => setUpazila(e.target.value),
							className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-semibold text-slate-600 mb-1",
							children: "জেলা"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: district,
							onChange: (e) => setDistrict(e.target.value),
							className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
						})] })]
					}),
					activeTab === "child_survey" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChildSurveyFormControls, {
						state: childSurvey,
						onChange: setChildSurvey,
						registeredStudentCount: registeredStudents.length,
						onSyncRegisteredCount: handleSyncChildSurveyFromStudents
					}),
					activeTab === "fln_report" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlnReportFormControls, {
						config: flnConfig,
						onChange: setFlnConfig,
						summary: flnSchoolSummary,
						onNavigate
					}),
					activeTab === "home_visit" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3 border-t border-slate-100 pt-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2 rounded-xl bg-emerald-50/70 border border-emerald-200 px-3 py-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-semibold text-emerald-950",
								children: "ফরম প্রিন্টের ধরন:"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setBlankHomeVisitMode(false),
									className: `rounded-lg px-2.5 py-1 text-xs font-semibold ${!blankHomeVisitMode ? "bg-[#0F2922] text-white" : "bg-white text-slate-700 border border-slate-200"}`,
									children: "পূরণকৃত"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setBlankHomeVisitMode(true),
									className: `rounded-lg px-2.5 py-1 text-xs font-semibold ${blankHomeVisitMode ? "bg-[#0F2922] text-white" : "bg-white text-slate-700 border border-slate-200"}`,
									children: "খালি ফরম"
								})]
							})]
						}), !blankHomeVisitMode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-semibold text-slate-600 mb-1",
									children: "০২. ভিজিটের তারিখ"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: visitDate,
									onChange: (e) => setVisitDate(e.target.value),
									className: "w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-semibold text-slate-600 mb-1",
									children: "অবস্থানের সময়"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: stayTime,
									onChange: (e) => setStayTime(e.target.value),
									className: "w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-semibold text-slate-700",
										children: "০৩. বাড়ির ছাত্র/ছাত্রীর তথ্য"
									}), visitStudents.length < 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setVisitStudents((prev) => [...prev, {
											name: "",
											classLevel: "প্রথম শ্রেণি",
											roll: ""
										}]),
										className: "inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-800 hover:underline",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3 w-3" }), " আরও যোগ"]
									})]
								}), visitStudents.map((st, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-12 gap-1.5 items-center",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											placeholder: "নাম",
											value: st.name,
											onChange: (e) => setVisitStudents((prev) => prev.map((r, i) => i === idx ? {
												...r,
												name: e.target.value
											} : r)),
											className: "col-span-5 rounded-lg border border-slate-200 px-2 py-1.5 text-xs"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
											value: st.classLevel,
											onChange: (e) => setVisitStudents((prev) => prev.map((r, i) => i === idx ? {
												...r,
												classLevel: e.target.value
											} : r)),
											className: "col-span-4 rounded-lg border border-slate-200 px-1.5 py-1.5 text-xs",
											children: CLASS_LEVELS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: c,
												children: c
											}, c))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											placeholder: "রোল",
											value: st.roll,
											onChange: (e) => setVisitStudents((prev) => prev.map((r, i) => i === idx ? {
												...r,
												roll: e.target.value
											} : r)),
											className: "col-span-2 rounded-lg border border-slate-200 px-2 py-1.5 text-xs"
										}),
										visitStudents.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setVisitStudents((prev) => prev.filter((_, i) => i !== idx)),
											"aria-label": "সারি মুছুন",
											className: "col-span-1 text-slate-400 hover:text-rose-600 flex justify-center",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
										})
									]
								}, idx))]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-semibold text-slate-700",
										children: "০৪. বিদ্যালয় বহির্ভূত ছেলে/মেয়ের তথ্য"
									}), outOfSchoolChildren.length < 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setOutOfSchoolChildren((prev) => [...prev, {
											name: "",
											fatherName: "",
											motherName: ""
										}]),
										className: "inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-800 hover:underline",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3 w-3" }), " আরও যোগ"]
									})]
								}), outOfSchoolChildren.map((ch, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-12 gap-1.5 items-center",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											placeholder: "নাম",
											value: ch.name,
											onChange: (e) => setOutOfSchoolChildren((prev) => prev.map((r, i) => i === idx ? {
												...r,
												name: e.target.value
											} : r)),
											className: "col-span-4 rounded-lg border border-slate-200 px-2 py-1.5 text-xs"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											placeholder: "পিতার নাম",
											value: ch.fatherName,
											onChange: (e) => setOutOfSchoolChildren((prev) => prev.map((r, i) => i === idx ? {
												...r,
												fatherName: e.target.value
											} : r)),
											className: "col-span-4 rounded-lg border border-slate-200 px-2 py-1.5 text-xs"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											placeholder: "মাতার নাম",
											value: ch.motherName,
											onChange: (e) => setOutOfSchoolChildren((prev) => prev.map((r, i) => i === idx ? {
												...r,
												motherName: e.target.value
											} : r)),
											className: "col-span-3 rounded-lg border border-slate-200 px-2 py-1.5 text-xs"
										}),
										outOfSchoolChildren.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setOutOfSchoolChildren((prev) => prev.filter((_, i) => i !== idx)),
											"aria-label": "সারি মুছুন",
											className: "col-span-1 text-slate-400 hover:text-rose-600 flex justify-center",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
										})
									]
								}, idx))]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-3 gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "col-span-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs font-semibold text-slate-600 mb-1",
										children: "০৫. বাড়ির ঠিকানা"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: homeAddress,
										onChange: (e) => setHomeAddress(e.target.value),
										className: "w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-semibold text-slate-600 mb-1",
									children: "দূরত্ব (কি.মি.)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: distanceKm,
									onChange: (e) => setDistanceKm(e.target.value),
									className: "w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-600 mb-1",
								children: "০৬. পিতা/মাতা/অভিভাবকের সহিত আলোচনার বিষয়"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: discussionTopic,
								onChange: (e) => setDiscussionTopic(e.target.value),
								className: "w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-600 mb-1",
								children: "৬. ক) বিদ্যালয় বহির্ভূতদের ভর্তি না করার কারণ"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: outOfSchoolReason,
								onChange: (e) => setOutOfSchoolReason(e.target.value),
								className: "w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-600 mb-1",
								children: "৬. খ) ছাত্র/ছাত্রীর বিদ্যালয়ে অনুপস্থিতির কারণ"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: absenceReason,
								onChange: (e) => setAbsenceReason(e.target.value),
								className: "w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-600 mb-1",
								children: "৬. গ) পড়াশোনা বিষয়ে আলোচনার সংক্ষিপ্ত বিবরণ"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								rows: 2,
								value: studyDiscussion,
								onChange: (e) => setStudyDiscussion(e.target.value),
								className: "w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-600 mb-1",
								children: "০৭. আলোচনার ফলে অর্জিত সাফল্য/ফলাফল"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								rows: 2,
								value: visitOutcome,
								onChange: (e) => setVisitOutcome(e.target.value),
								className: "w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-600 mb-1",
								children: "০৮. অভিভাবকের নাম (প্রত্যয়ন স্বাক্ষরকারীর জন্য)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: guardianAttestationName,
								onChange: (e) => setGuardianAttestationName(e.target.value),
								placeholder: "অভিভাবকের নাম",
								className: "w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
							})] })
						] })]
					}),
					activeTab === "leave" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3 border-t border-slate-100 pt-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-semibold text-slate-700",
									children: "আবেদনের ধরন:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-3 gap-1.5",
									children: leaveTemplates.map((lt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setLeaveSubTab(lt.id),
										className: `rounded-xl px-2 py-2 text-[11px] font-semibold transition-colors ${leaveSubTab === lt.id ? "bg-emerald-800 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`,
										children: lt.label
									}, lt.id))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-600 mb-1",
								children: "ছুটির কারণ"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: reason,
								onChange: (e) => setReason(e.target.value),
								className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-3 gap-2.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs font-semibold text-slate-600 mb-1",
										children: "শুরুর তারিখ"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "date",
										value: startDate,
										onChange: (e) => setStartDate(e.target.value),
										className: "w-full rounded-xl border border-slate-200 px-2.5 py-2 text-xs"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs font-semibold text-slate-600 mb-1",
										children: "শেষ তারিখ"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "date",
										value: endDate,
										onChange: (e) => setEndDate(e.target.value),
										className: "w-full rounded-xl border border-slate-200 px-2.5 py-2 text-xs"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs font-semibold text-slate-600 mb-1",
										children: "মোট দিন"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										min: 1,
										max: 20,
										value: totalDays,
										onChange: (e) => setTotalDays(Number(e.target.value)),
										className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm tabular-nums"
									})] })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-semibold text-slate-600 mb-1",
									children: "দায়িত্ব পালনকারী শিক্ষক"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: substituteName,
									onChange: (e) => setSubstituteName(e.target.value),
									className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-semibold text-slate-600 mb-1",
									children: "পদবি"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: substituteDesig,
									onChange: (e) => setSubstituteDesig(e.target.value),
									className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-semibold text-slate-600 mb-1",
									children: "ইতিপূর্বে ভোগকৃত ছুটি (দিন)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									value: leaveEnjoyed,
									onChange: (e) => setLeaveEnjoyed(Number(e.target.value)),
									className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm tabular-nums"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-semibold text-slate-600 mb-1",
									children: "অবশিষ্ট পাওনা ছুটি (দিন)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									value: leaveRemaining,
									onChange: (e) => setLeaveRemaining(Number(e.target.value)),
									className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm tabular-nums"
								})] })]
							})
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				ref: letterRef,
				style: { fontSize: `${dynamicLetterFontPx}px` },
				className: "lg:col-span-7 relative overflow-hidden print-only-sheet rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs text-slate-900 leading-relaxed",
				children: [
					(activeTab === "home_visit" || activeTab === "child_survey" || activeTab === "fln_report") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"aria-hidden": "true",
						className: "pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.06]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/assets/aistudio/IMG_37af5b1e-49c8-43ce-b5f9-886334f0761d_f8bf63d3.png",
							alt: "",
							className: "w-72 h-72 sm:w-80 sm:h-80 object-contain select-none"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative z-10",
						children: [
							activeTab === "child_survey" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChildSurveyReportPreview, {
								state: childSurvey,
								school,
								upazila,
								district,
								teacherName,
								designation
							}),
							activeTab === "fln_report" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlnOfficialReportPreview, {
								config: flnConfig,
								summary: flnSchoolSummary,
								school,
								upazila,
								district,
								teacherName,
								designation
							}),
							activeTab === "home_visit" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficialA4Letterhead, {
								schoolName: school,
								addressLine: `উপজেলাঃ ${upazila}, জেলাঃ ${district}।`,
								documentTitle: "ছাত্র/ছাত্রীর বাড়ি গমন (হোম ভিজিট) সংক্রান্ত",
								subtitle: "প্রাথমিক ও গণশিক্ষা বিভাগ",
								compact: true,
								className: "mb-4"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2.5 text-slate-900 leading-snug",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "০১. বাড়ি গমন (ভিজিট) কারী শিক্ষক/শিক্ষিকার নাম:" }),
										" ",
										blankHomeVisitMode ? "...................................................................................." : `${teacherName} (${designation})`
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "০২. ভিজিটের তারিখ:" }),
											" ",
											blankHomeVisitMode ? "..........................................." : visitDate
										] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "বাড়িতে অবস্থানের সময়:" }),
											" ",
											blankHomeVisitMode ? "........................................" : stayTime
										] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1 pt-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-semibold",
											children: "০৩. যে বাড়িতে ভিজিট করা হয়েছে সে বাড়ির ছাত্র/ছাত্রীর তথ্য:"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
											className: "w-full border-collapse border border-slate-800 text-center",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
												className: "bg-slate-50/80 font-bold",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "border border-slate-800 py-1.5 px-2 w-1/2",
														children: "নাম"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "border border-slate-800 py-1.5 px-2 w-1/4",
														children: "শ্রেণি"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "border border-slate-800 py-1.5 px-2 w-1/4",
														children: "রোল নং"
													})
												]
											}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: (blankHomeVisitMode ? [{
												name: "",
												classLevel: "",
												roll: ""
											}, {
												name: "",
												classLevel: "",
												roll: ""
											}] : visitStudents).map((row, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "border border-slate-800 py-1.5 px-2 h-7 text-left",
													children: row.name || "\xA0"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "border border-slate-800 py-1.5 px-2",
													children: row.classLevel || "\xA0"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "border border-slate-800 py-1.5 px-2 tabular-nums",
													children: row.roll ? toBanglaDigit(row.roll) : "\xA0"
												})
											] }, idx)) })]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1 pt-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-semibold",
											children: "০৪. যে বাড়ি ভিজিট করা হয়েছে সে বাড়ির বিদ্যালয় বহির্ভূত ছেলে/মেয়ের তথ্য:"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
											className: "w-full border-collapse border border-slate-800 text-center",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
												className: "bg-slate-50/80 font-bold",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "border border-slate-800 py-1.5 px-2 w-1/3",
														children: "নাম"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "border border-slate-800 py-1.5 px-2 w-1/3",
														children: "পিতার নাম"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "border border-slate-800 py-1.5 px-2 w-1/3",
														children: "মাতার নাম"
													})
												]
											}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: (blankHomeVisitMode ? [{
												name: "",
												fatherName: "",
												motherName: ""
											}] : outOfSchoolChildren).map((row, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "border border-slate-800 py-1.5 px-2 h-7 text-left",
													children: row.name || "\xA0"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "border border-slate-800 py-1.5 px-2 text-left",
													children: row.fatherName || "\xA0"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "border border-slate-800 py-1.5 px-2 text-left",
													children: row.motherName || "\xA0"
												})
											] }, idx)) })]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap justify-between gap-2 pt-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "০৫. বাড়ির ঠিকানা:" }),
											" ",
											blankHomeVisitMode ? "............................................................." : homeAddress
										] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "বিদ্যালয় থেকে বাড়ির দূরত্ব:" }),
											" ",
											blankHomeVisitMode ? "..............." : toBanglaDigit(distanceKm),
											" কি.মি.।"
										] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1.5 pt-0.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "০৬. পিতা/মাতা/অভিভাবকের সহিত আলোচনার বিষয়:" }),
												" ",
												blankHomeVisitMode ? "........................................................................" : discussionTopic
											] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "pl-4",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "৬. ক) বিদ্যালয় গমণ উপযোগী (বিদ্যালয় বহির্ভূত) ছেলে মেয়েদেরকে বিদ্যালয়ের ভর্তি না করার কারণ:" }),
													" ",
													blankHomeVisitMode ? "................................................................................................................." : outOfSchoolReason
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "pl-4",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "৬. খ) ছাত্র/ছাত্রীর বিদ্যালয়ে অনুপস্থিতির কারণ:" }),
													" ",
													blankHomeVisitMode ? "................................................................................................................." : absenceReason
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "pl-4",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "৬. গ) ছাত্র/ছাত্রীর পড়াশোনার বিষয়ে যে আলোচনা হয়েছে তা সংক্ষিপ্ত বিবরণ:" }),
													" ",
													blankHomeVisitMode ? "................................................................................................................." : studyDiscussion
												]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "০৭. আলোচনার ফলে অর্জিত সাফল্য/ফলাফল:" }),
										" ",
										blankHomeVisitMode ? ".................................................................................................." : visitOutcome
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1 pt-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-bold",
											children: "০৮. পিতা/মাতা/অভিভাবকের প্রত্যয়ন:"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "pl-5 text-justify leading-relaxed",
											children: [
												"এই মর্মে প্রত্যয়ন করা যাচ্ছে যে, জনাব",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-semibold",
													children: blankHomeVisitMode ? "...................................................." : teacherName
												}),
												" ",
												"অদ্য তারিখ:",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-semibold",
													children: blankHomeVisitMode ? ".........................." : visitDate
												}),
												" ",
												"সময়ে",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-semibold",
													children: blankHomeVisitMode ? ".............................." : stayTime
												}),
												" ",
												"আমার বাড়ি আসেন এবং উপরোক্ত বিষয়ে আলোচনা করেন।",
												!blankHomeVisitMode && guardianAttestationName.trim() ? ` (অভিভাবক: ${guardianAttestationName.trim()})` : ""
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "pt-10 flex justify-between items-end text-xs font-semibold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "border-t border-slate-800 pt-1 px-4",
											children: "অভিভাবকের স্বাক্ষর ও তারিখ"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "border-t border-slate-800 pt-1 px-4",
											children: "ভিজিট কারীর স্বাক্ষর ও তারিখ"
										})]
									})
								]
							})] }),
							activeTab === "leave" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficialA4Letterhead, {
								schoolName: school,
								addressLine: `উপজেলাঃ ${upazila}, জেলাঃ ${district}।`,
								compact: true,
								className: "mb-4"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between text-xs text-slate-600",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "সূত্র: সরকারি প্রাথমিক বিদ্যালয় ছুটি বিধি" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["তারিখ: ", getFormattedBanglaDate()] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "বরাবর," }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "font-semibold",
											children: [leaveSubTab === "head_cl" ? "উপজেলা শিক্ষা অফিসার" : "প্রধান শিক্ষক", ","]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: leaveSubTab === "head_cl" ? `${upazila}, ${district}` : school }),
										leaveSubTab === "assistant_cl" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
											upazila,
											", ",
											district
										] })
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-bold",
										children: [
											"বিষয়:",
											" ",
											leaveSubTab === "joining_report" ? "নৈমিত্তিক ছুটি ভোগের পর বিদ্যালয়ে যোগদান প্রসঙ্গে।" : `${toBanglaDigit(totalDays)} (${toBanglaDigit(totalDays)}) দিনের নৈমিত্তিক ছুটির আবেদন।`
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "মহোদয়," }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-justify",
										children: [
											"বিনীত নিবেদন এই যে, আমি ",
											teacherName,
											", ",
											designation,
											", ",
											school,
											"। আমার ",
											reason,
											" ",
											"আগামী ",
											toBanglaDigit(startDate),
											" তারিখ হতে ",
											toBanglaDigit(endDate),
											" তারিখ পর্যন্ত মোট ",
											toBanglaDigit(totalDays),
											" দিন",
											" ",
											leaveSubTab === "joining_report" ? "নৈমিত্তিক ছুটি ভোগ শেষে আজ বিদ্যালয়ে যোগদান করলাম।" : `নৈমিত্তিক ছুটির প্রয়োজন। আমার অবর্তমানে বিদ্যালয়ের শ্রেণি কার্যক্রম সুষ্ঠুভাবে পরিচালনার জন্য ${substituteName} (${substituteDesig}) দায়িত্ব পালন করবেন।`
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-slate-300 p-3 text-xs bg-slate-50 grid grid-cols-3 gap-2 tabular-nums",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
												"ইতিপূর্বে ভোগকৃত ছুটি: ",
												toBanglaDigit(leaveEnjoyed),
												" দিন"
											] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
												"প্রার্থীত ছুটি: ",
												toBanglaDigit(totalDays),
												" দিন"
											] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
												"অবশিষ্ট পাওনা: ",
												toBanglaDigit(Math.max(0, leaveRemaining - totalDays)),
												" দিন"
											] })
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
										"অতএব, মহোদয়ের নিকট বিনীত প্রার্থনা, আমাকে উক্ত ",
										toBanglaDigit(totalDays),
										" ",
										"দিনের নৈমিত্তিক ছুটি মঞ্জুর করে বাধিত করবেন।"
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "pt-8 flex justify-between items-end text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-semibold",
											children: "দায়িত্ব পালনকারীর সম্মতি:"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-6 border-t border-slate-500 pt-1 inline-block pr-6",
											children: [
												substituteName,
												" (",
												substituteDesig,
												")"
											]
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-right",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-semibold",
												children: "বিনীত নিবেদক,"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "mt-6 border-t border-slate-500 pt-1 inline-block pl-6",
												children: [
													teacherName,
													" (",
													designation,
													")"
												]
											})]
										})]
									})
								]
							})] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "no-print mt-6 flex flex-wrap justify-end gap-2.5 relative z-10",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleExportWord,
								disabled: exportingWord,
								className: "inline-flex items-center gap-2 rounded-xl bg-sky-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-sky-800 disabled:opacity-60",
								children: [exportingWord ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: exportingWord ? "Word তৈরি হচ্ছে..." : "Word (.docx) সংরক্ষণ" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleExportPdf,
								disabled: exportingPdf,
								className: "inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-60",
								children: [exportingPdf ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: exportingPdf ? "PDF তৈরি হচ্ছে..." : "PDF সংরক্ষণ (A4)" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => triggerSmartPrint({
									element: letterRef.current,
									filename: exportFileName
								}),
								className: "inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "অফিসিয়াল ফরম প্রিন্ট (A4)" })]
							})
						]
					})
				]
			})]
		})]
	});
}
export { ApplicationsPage as default };
