import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { r as require_react, t as require_jsx_runtime } from "./vendor-react-CVQ4gMeL.js";
import { B as Grid2x2, C as Scissors, D as Plus, E as Printer, F as LayoutGrid, G as FileSpreadsheet, J as FileDown, N as LoaderCircle, P as ListChecks, Q as ExternalLink, S as Search, T as RefreshCw, W as FileText, Y as FileCheck2, a as UserPlus, b as Share2, d as Trash2, dt as CircleAlert, et as Download, f as Tag, g as SquareCheckBig, h as Square, i as User, k as Pencil, lt as CircleCheck, mt as Camera, nt as CreditCard, ot as ClipboardPaste, p as Table2, pt as Check, r as Users, s as Upload, st as ClipboardList, t as X, ut as CircleArrowUp, v as SlidersHorizontal, vt as CalendarClock, w as RotateCcw, wt as ArrowUpRight, xt as BookOpenCheck } from "./vendor-ui-CEYkt3AX.js";
import { n as smartExportWord, t as PageShell } from "./PageShell-IXrDXyRz.js";
import { c as DPE_LOGO_SRC, d as OfficialWatermark, h as getFormattedBanglaDate, l as GOVT_MONOGRAM_SRC, m as downloadJsonFile, r as CLASS_LEVELS, t as useLocalStorage, u as OfficialA4Letterhead, v as toBanglaDigit } from "./index-N3Wr2xxv.js";
import { t as STUDENT_RELIGIONS } from "./types-Bij4-037.js";
import { a as exportStudentsToExcel, c as normalizePhone, d as parseClipboardTextToMatrix, f as parseHtmlTableToMatrix, i as downloadStudentExcelTemplate, l as normalizeReligion, n as createEmptySheetRow, o as normalizeClassLevel, p as parseStudentsFromExcel, r as detectAndMapMatrix, s as normalizeGender, t as applyColumnMappingToMatrix, u as normalizeSection } from "./studentExcel-CANliQ7N.js";
import { a as evaluateFlnEntryOverall, c as summarizeStudentFlnMonth, d as FLN_MONTHS, i as computeSuggestedMathScore, l as FLN_INDICATORS_BY_CLASS, m as getMonthTargetForClass, o as findStudentFlnRecord, p as buildInitialFlnRecords, t as allocatePercentagesTo100, u as FLN_LEVEL_META } from "./flnStudentSync-QuusRLfH.js";
import { n as exportElementToA4Pdf, t as triggerSmartPrint } from "./printHelper-CJLfO7hw.js";
// src/components/StudentIdCardStudio.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var CARD_THEMES = {
	emerald: {
		label: "সরকারি সবুজ",
		headerBg: "#0F2922",
		accentBg: "#ECFDF5",
		accentText: "#065F46",
		border: "#065F46",
		footerBg: "#0F2922"
	},
	navy: {
		label: "প্রাতিষ্ঠানিক নীল",
		headerBg: "#172554",
		accentBg: "#EFF6FF",
		accentText: "#1E40AF",
		border: "#1E3A8A",
		footerBg: "#172554"
	},
	maroon: {
		label: "ঐতিহ্যবাহী মেরুন",
		headerBg: "#64131E",
		accentBg: "#FFF1F2",
		accentText: "#9F1239",
		border: "#881337",
		footerBg: "#64131E"
	}
};
function resizePhotoToDataUrl(file) {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onerror = () => reject(/* @__PURE__ */ new Error("File read error"));
		reader.onload = () => {
			const img = new Image();
			img.onerror = () => reject(/* @__PURE__ */ new Error("Image load error"));
			img.onload = () => {
				const targetW = 240;
				const targetH = 280;
				const canvas = document.createElement("canvas");
				canvas.width = targetW;
				canvas.height = targetH;
				const ctx = canvas.getContext("2d");
				if (!ctx) {
					resolve(String(reader.result));
					return;
				}
				ctx.fillStyle = "#FFFFFF";
				ctx.fillRect(0, 0, targetW, targetH);
				const scale = Math.max(targetW / img.width, targetH / img.height);
				const drawW = img.width * scale;
				const drawH = img.height * scale;
				const offsetX = (targetW - drawW) / 2;
				const offsetY = (targetH - drawH) / 2;
				ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
				resolve(canvas.toDataURL("image/jpeg", .85));
			};
			img.src = String(reader.result);
		};
		reader.readAsDataURL(file);
	});
}
var StudentIdCardStudio = ({ students, filteredStudents, selectedClass, profile, sheetRef, selectedIds, onChangeSelectedIds, onUpdateStudentPhoto, onAddQuickStudent, onPrint, onExportPdf, exportingPdf, onExportWord, exportingWord = false }) => {
	const [scope, setScope] = (0, import_react.useState)("filtered");
	const [layoutMode, setLayoutMode] = (0, import_react.useState)("front_only");
	const [themeKey, setThemeKey] = (0, import_react.useState)("emerald");
	const [sessionYear, setSessionYear] = (0, import_react.useState)("২০২৬");
	const [showQuickForm, setShowQuickForm] = (0, import_react.useState)(false);
	const defaultQuickClass = CLASS_LEVELS.includes(selectedClass) ? selectedClass : "পঞ্চম শ্রেণি";
	const [quickStudent, setQuickStudent] = (0, import_react.useState)({
		classLevel: defaultQuickClass,
		section: "ক শাখা",
		roll: "",
		name: "",
		gender: "ছাত্র",
		religion: "ইসলাম",
		fatherName: "",
		motherName: "",
		dob: "",
		guardianPhone: "",
		village: "",
		bloodGroup: "",
		photoDataUrl: void 0,
		sessionYear: "২০২৬"
	});
	const theme = CARD_THEMES[themeKey];
	const cardStudents = (0, import_react.useMemo)(() => {
		if (scope === "all") return students;
		if (scope === "selected") {
			const idSet = new Set(selectedIds);
			const picked = students.filter((s) => idSet.has(s.id));
			return picked.length > 0 ? picked : filteredStudents;
		}
		return filteredStudents;
	}, [
		scope,
		students,
		filteredStudents,
		selectedIds
	]);
	const toggleSelect = (id) => {
		if (selectedIds.includes(id)) onChangeSelectedIds(selectedIds.filter((x) => x !== id));
		else onChangeSelectedIds([...selectedIds, id]);
	};
	const selectAllFiltered = () => {
		onChangeSelectedIds(filteredStudents.map((s) => s.id));
		setScope("selected");
	};
	const handleQuickPhoto = async (e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;
		try {
			const dataUrl = await resizePhotoToDataUrl(file);
			setQuickStudent((prev) => ({
				...prev,
				photoDataUrl: dataUrl
			}));
		} catch {}
	};
	const handleRowPhotoUpload = async (studentId, e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;
		try {
			onUpdateStudentPhoto(studentId, await resizePhotoToDataUrl(file));
		} catch {}
	};
	const handleQuickSubmit = (e) => {
		e.preventDefault();
		if (!quickStudent.name.trim()) return;
		onAddQuickStudent({
			...quickStudent,
			roll: quickStudent.roll.trim() || toBanglaDigit(String(filteredStudents.length + 1).padStart(2, "0")),
			sessionYear
		});
		setShowQuickForm(false);
		setQuickStudent({
			classLevel: defaultQuickClass,
			section: "ক শাখা",
			roll: "",
			name: "",
			gender: "ছাত্র",
			religion: "ইসলাম",
			fatherName: "",
			motherName: "",
			dob: "",
			guardianPhone: "",
			village: "",
			bloodGroup: "",
			photoDataUrl: void 0,
			sessionYear
		});
	};
	const schoolName = profile.school || "৮২ নং কোলা সরকারি প্রাথমিক বিদ্যালয়";
	const schoolAddress = `${profile.villagePost ? profile.villagePost + ", " : ""}${profile.upazila || "আশাশুনি"}, ${profile.district || "সাতক্ষীরা"}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "no-print rounded-2xl bg-white border border-stone-200 p-4 space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-10 w-10 rounded-xl bg-emerald-950 text-white flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, {
								className: "h-5 w-5",
								"aria-hidden": "true"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm sm:text-base font-bold text-slate-900",
							children: "শিক্ষার্থী আইডি কার্ড স্টুডিও (Portrait · ৩.৩৭ × ২.১২ ইঞ্চি)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500",
							children: "লোগো, স্কুলের নাম, শিক্ষার্থীর নাম, বাবার নাম, শ্রেণি, রোল ও অভিভাবকের মোবাইলসহ পোর্ট্রেট আইডি কার্ড (A4 প্রিন্ট/PDF)"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setShowQuickForm((v) => !v),
								className: "inline-flex h-10 items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 whitespace-nowrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, {
									className: "h-4 w-4",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "নতুন কার্ড তৈরি" })]
							}),
							onExportWord && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onExportWord,
								disabled: exportingWord || cardStudents.length === 0,
								className: "inline-flex h-10 items-center gap-1.5 rounded-xl bg-sky-700 px-3.5 text-xs font-semibold text-white hover:bg-sky-800 disabled:opacity-60 whitespace-nowrap",
								children: [exportingWord ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
									className: "h-4 w-4 animate-spin",
									"aria-hidden": "true"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {
									className: "h-4 w-4",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: exportingWord ? "Word তৈরি হচ্ছে..." : "আইডি কার্ড Word (.docx)" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onExportPdf,
								disabled: exportingPdf || cardStudents.length === 0,
								className: "inline-flex h-10 items-center gap-1.5 rounded-xl bg-emerald-700 px-3.5 text-xs font-semibold text-white hover:bg-emerald-800 disabled:opacity-60 whitespace-nowrap",
								children: [exportingPdf ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
									className: "h-4 w-4 animate-spin",
									"aria-hidden": "true"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, {
									className: "h-4 w-4",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: exportingPdf ? "PDF তৈরি হচ্ছে..." : "আইডি কার্ড PDF (A4)" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onPrint,
								disabled: cardStudents.length === 0,
								className: "inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#0F2922] px-3.5 text-xs font-semibold text-white hover:bg-emerald-950 disabled:opacity-60 whitespace-nowrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, {
									className: "h-4 w-4",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"A4 প্রিন্ট (",
									toBanglaDigit(cardStudents.length),
									" জন)"
								] })]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 md:grid-cols-4 gap-3 text-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block font-semibold text-slate-600 mb-1",
							children: "কার্ড প্রিন্ট তালিকা"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: scope,
							onChange: (e) => setScope(e.target.value),
							className: "w-full h-10 rounded-xl border border-slate-200 bg-slate-50 px-3 font-medium text-slate-800",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: "filtered",
									children: [
										selectedClass,
										" (",
										toBanglaDigit(filteredStudents.length),
										" জন)"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: "selected",
									children: [
										"নির্বাচিত শিক্ষার্থী (",
										toBanglaDigit(selectedIds.length),
										" জন)"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: "all",
									children: [
										"সকল শ্রেণি (",
										toBanglaDigit(students.length),
										" জন)"
									]
								})
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block font-semibold text-slate-600 mb-1",
							children: "কার্ডের লেআউট"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: layoutMode,
							onChange: (e) => setLayoutMode(e.target.value),
							className: "w-full h-10 rounded-xl border border-slate-200 bg-slate-50 px-3 font-medium text-slate-800",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "front_only",
								children: "শুধু সামনের দিক — Portrait (১ পৃষ্ঠায় ৯টি কার্ড)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "front_and_back",
								children: "সামনে + পেছনে দুই পাশ — Portrait জোড়া"
							})]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block font-semibold text-slate-600 mb-1",
							children: "কার্ডের রঙের থিম"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex gap-1.5",
							children: Object.keys(CARD_THEMES).map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setThemeKey(key),
								className: `flex-1 h-10 rounded-xl border text-[11px] font-semibold transition-colors whitespace-nowrap px-2 ${themeKey === key ? "border-slate-900 bg-slate-900 text-white" : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"}`,
								children: CARD_THEMES[key].label
							}, key))
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block font-semibold text-slate-600 mb-1",
							children: "শিক্ষাবর্ষ / মেয়াদ"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: sessionYear,
							onChange: (e) => setSessionYear(e.target.value),
							placeholder: "২০২৬",
							className: "w-full h-10 rounded-xl border border-slate-200 bg-slate-50 px-3 font-semibold text-slate-800"
						})] })
					]
				}),
				showQuickForm && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleQuickSubmit,
					className: "rounded-xl border border-emerald-200 bg-emerald-50/40 p-4 space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold text-emerald-950",
								children: "দ্রুত নতুন শিক্ষার্থীর তথ্য ও ছবি যোগ করে আইডি কার্ড তৈরি করুন"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setShowQuickForm(false),
								className: "text-xs text-slate-500 hover:text-slate-800 font-semibold",
								children: "বন্ধ করুন"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block font-semibold text-slate-600 mb-1",
									children: "শ্রেণি"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: quickStudent.classLevel,
									onChange: (e) => setQuickStudent({
										...quickStudent,
										classLevel: e.target.value
									}),
									className: "w-full h-9 rounded-lg border border-slate-200 bg-white px-2.5",
									children: CLASS_LEVELS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: c,
										children: c
									}, c))
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block font-semibold text-slate-600 mb-1",
									children: "শিক্ষার্থীর নাম *"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									required: true,
									value: quickStudent.name,
									onChange: (e) => setQuickStudent({
										...quickStudent,
										name: e.target.value
									}),
									placeholder: "পূর্ণ নাম লিখুন",
									className: "w-full h-9 rounded-lg border border-slate-200 bg-white px-2.5"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block font-semibold text-slate-600 mb-1",
									children: "রোল নং"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: quickStudent.roll,
									onChange: (e) => setQuickStudent({
										...quickStudent,
										roll: e.target.value
									}),
									placeholder: "০৩",
									className: "w-full h-9 rounded-lg border border-slate-200 bg-white px-2.5"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block font-semibold text-slate-600 mb-1",
									children: "শাখা"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: quickStudent.section,
									onChange: (e) => setQuickStudent({
										...quickStudent,
										section: e.target.value
									}),
									placeholder: "ক শাখা",
									className: "w-full h-9 rounded-lg border border-slate-200 bg-white px-2.5"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block font-semibold text-slate-600 mb-1",
									children: "পিতার নাম"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: quickStudent.fatherName,
									onChange: (e) => setQuickStudent({
										...quickStudent,
										fatherName: e.target.value
									}),
									className: "w-full h-9 rounded-lg border border-slate-200 bg-white px-2.5"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block font-semibold text-slate-600 mb-1",
									children: "মাতার নাম"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: quickStudent.motherName,
									onChange: (e) => setQuickStudent({
										...quickStudent,
										motherName: e.target.value
									}),
									className: "w-full h-9 rounded-lg border border-slate-200 bg-white px-2.5"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block font-semibold text-slate-600 mb-1",
									children: "ধর্ম, জন্ম তারিখ ও রক্তের গ্রুপ"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
											value: quickStudent.religion || "ইসলাম",
											onChange: (e) => setQuickStudent({
												...quickStudent,
												religion: e.target.value
											}),
											"aria-label": "ধর্ম",
											className: "w-1/3 h-9 rounded-lg border border-slate-200 bg-white px-1",
											children: STUDENT_RELIGIONS.map((rel) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: rel,
												children: rel
											}, rel))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: quickStudent.dob,
											onChange: (e) => setQuickStudent({
												...quickStudent,
												dob: e.target.value
											}),
											placeholder: "১২/০৫/২০১৬",
											className: "w-2/5 h-9 rounded-lg border border-slate-200 bg-white px-1.5"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											value: quickStudent.bloodGroup || "",
											onChange: (e) => setQuickStudent({
												...quickStudent,
												bloodGroup: e.target.value
											}),
											className: "w-1/4 h-9 rounded-lg border border-slate-200 bg-white px-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "",
												children: "রক্ত"
											}), [
												"A+",
												"A-",
												"B+",
												"B-",
												"O+",
												"O-",
												"AB+",
												"AB-"
											].map((bg) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: bg,
												children: bg
											}, bg))]
										})
									]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block font-semibold text-slate-600 mb-1",
									children: "অভিভাবকের মোবাইল ও গ্রাম"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "tel",
										value: quickStudent.guardianPhone,
										onChange: (e) => setQuickStudent({
											...quickStudent,
											guardianPhone: e.target.value
										}),
										placeholder: "017...",
										className: "w-1/2 h-9 rounded-lg border border-slate-200 bg-white px-2"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: quickStudent.village,
										onChange: (e) => setQuickStudent({
											...quickStudent,
											village: e.target.value
										}),
										placeholder: "গ্রাম",
										className: "w-1/2 h-9 rounded-lg border border-slate-200 bg-white px-2"
									})]
								})] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, {
										className: "h-3.5 w-3.5 text-emerald-700",
										"aria-hidden": "true"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: quickStudent.photoDataUrl ? "ছবি পরিবর্তন করুন" : "শিক্ষার্থীর ছবি আপলোড করুন" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "file",
										accept: "image/*",
										onChange: handleQuickPhoto,
										className: "hidden"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "submit",
								className: "inline-flex h-9 items-center gap-1.5 rounded-lg bg-emerald-800 px-4 text-xs font-semibold text-white hover:bg-emerald-900",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
									className: "h-3.5 w-3.5",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "তালিকায় যোগ ও কার্ড তৈরি করুন" })]
							})]
						})
					]
				}),
				filteredStudents.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border-t border-stone-100 pt-3 space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-semibold text-slate-700",
							children: [
								"কার্ড নির্বাচন ও ছবি আপলোড (",
								selectedClass,
								"):"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: selectAllFiltered,
								className: "text-emerald-800 font-semibold hover:underline",
								children: "সবাইকে নির্বাচন করুন"
							}), selectedIds.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => onChangeSelectedIds([]),
								className: "text-slate-500 hover:text-slate-800",
								children: "নির্বাচন মুছুন"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2",
						children: filteredStudents.map((st) => {
							const isPicked = selectedIds.includes(st.id);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs transition-colors ${isPicked ? "border-emerald-400 bg-emerald-50/70" : "border-stone-200 bg-stone-50/60"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										toggleSelect(st.id);
										setScope("selected");
									},
									className: "flex items-center gap-2 min-w-0 text-left flex-1",
									children: [
										isPicked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SquareCheckBig, { className: "h-4 w-4 text-emerald-700 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "h-4 w-4 text-slate-400 shrink-0" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-bold text-slate-700 tabular-nums shrink-0",
											children: [toBanglaDigit(st.roll), "."]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-slate-900 truncate",
											children: st.name
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "inline-flex h-8 cursor-pointer items-center gap-1 rounded-lg border border-stone-200 bg-white px-2 text-[11px] font-semibold text-slate-700 hover:bg-stone-100 shrink-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, {
											className: "h-3.5 w-3.5 text-emerald-700",
											"aria-hidden": "true"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: st.photoDataUrl ? "ছবি বদল" : "ছবি দিন" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "file",
											accept: "image/*",
											onChange: (e) => handleRowPhotoUpload(st.id, e),
											className: "hidden"
										})
									]
								})]
							}, st.id);
						})
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			ref: sheetRef,
			className: "print-only-sheet preserve-card-scale rounded-2xl bg-white border border-stone-200 p-4 sm:p-6 shadow-xs",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2 mb-3 text-[11px] text-slate-600",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "font-bold text-slate-900",
					children: [schoolName, " — শিক্ষার্থী পরিচয়পত্র (Portrait · ৩.৩৭ × ২.১২ ইঞ্চি)"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					"মোট কার্ড: ",
					toBanglaDigit(cardStudents.length),
					"টি · শিক্ষাবর্ষ: ",
					sessionYear,
					" (A4 মার্জিনবিহীন)"
				] })]
			}), cardStudents.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "py-14 text-center text-sm text-slate-500",
				children: "আইডি কার্ড তৈরি করার জন্য উপরে “নতুন কার্ড তৈরি” অথবা শিক্ষার্থী রেজিস্টারে শিক্ষার্থী যোগ করুন।"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `grid gap-3 ${layoutMode === "front_only" ? "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 print:grid-cols-3 justify-items-center" : "grid-cols-1 justify-items-center"}`,
				children: cardStudents.map((student) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: {
						breakInside: "avoid",
						pageBreakInside: "avoid"
					},
					className: `${layoutMode === "front_and_back" ? "flex flex-col sm:flex-row items-center gap-3 p-2 border border-dashed border-slate-300 rounded-lg bg-slate-50/40" : "p-1 border border-dashed border-slate-300 rounded-lg"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: {
							width: "2.12in",
							height: "3.37in",
							borderColor: theme.border,
							backgroundColor: "#FFFFFF"
						},
						className: "relative overflow-hidden rounded-lg border-2 flex flex-col justify-between text-slate-900 shadow-2xs shrink-0 box-border",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								"aria-hidden": "true",
								className: "pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.055]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: GOVT_MONOGRAM_SRC,
									alt: "",
									className: "w-28 h-28 object-contain"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: { backgroundColor: theme.headerBg },
								className: "relative z-10 px-2 pt-1.5 pb-1.5 text-white shrink-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: GOVT_MONOGRAM_SRC,
												alt: "জাতীয় মনোগ্রাম",
												className: "h-6 w-6 rounded-full bg-white p-0.5 object-contain shrink-0"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-[6.8px] font-semibold text-emerald-100 text-center leading-tight",
												children: [
													"গণপ্রজাতন্ত্রী বাংলাদেশ সরকার",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
													"প্রাথমিক শিক্ষা অধিদপ্তর"
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: DPE_LOGO_SRC,
												alt: "বিদ্যালয়/অধিদপ্তর লোগো",
												className: "h-6 w-6 rounded-md bg-white p-0.5 object-contain shrink-0"
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-center text-[9.2px] font-extrabold leading-tight text-white line-clamp-2",
										children: schoolName
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-0.5 text-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-block rounded-xs bg-white/15 px-1.5 py-0.5 text-[7px] font-bold tracking-wide text-amber-200",
											children: ["শিক্ষার্থী পরিচয়পত্র · ", student.sessionYear || sessionYear]
										})
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative z-10 flex-1 flex flex-col items-center justify-between px-2.5 py-1.5 min-h-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col items-center shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										style: { borderColor: theme.border },
										className: "w-[21mm] h-[24mm] rounded-md border-2 overflow-hidden bg-slate-100 flex items-center justify-center shadow-2xs",
										children: student.photoDataUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: student.photoDataUrl,
											alt: student.name,
											className: "w-full h-full object-cover"
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col items-center justify-center text-slate-400",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, {
												className: "h-7 w-7",
												"aria-hidden": "true"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[7px] font-semibold mt-0.5",
												children: "ছবি"
											})]
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										style: { color: theme.accentText },
										className: "mt-1 text-center text-[10.5px] font-extrabold leading-tight line-clamp-2",
										children: student.name
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									style: {
										backgroundColor: theme.accentBg,
										borderColor: "#CBD5E1"
									},
									className: "w-full rounded-md border px-2 py-1.5 text-[8.2px] leading-[1.38] space-y-0.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-baseline justify-between gap-1 border-b border-slate-200/80 pb-0.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-semibold text-slate-600 shrink-0",
												children: "শ্রেণি:"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-bold text-slate-950 text-right truncate",
												children: [student.classLevel, student.section && student.section !== "প্রযোজ্য নয়" ? ` (${student.section})` : ""]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-baseline justify-between gap-1 border-b border-slate-200/80 pb-0.5 tabular-nums",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-semibold text-slate-600 shrink-0",
												children: "রোল নং:"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												style: { color: theme.accentText },
												className: "font-extrabold text-[9px] text-right",
												children: toBanglaDigit(student.roll || "—")
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-baseline justify-between gap-1 border-b border-slate-200/80 pb-0.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-semibold text-slate-600 shrink-0",
												children: "বাবার নাম:"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-semibold text-slate-900 text-right truncate",
												children: student.fatherName || "—"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-baseline justify-between gap-1 tabular-nums",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-semibold text-slate-600 shrink-0",
												children: "অভিভাবক:"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold text-slate-950 font-mono text-[8.3px] text-right",
												children: student.guardianPhone || "—"
											})]
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: { backgroundColor: theme.footerBg },
								className: "relative z-10 px-2 py-1 flex items-center justify-between gap-1 text-[6.6px] text-white shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-emerald-100 truncate max-w-[52%]",
									children: schoolAddress
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "border-t border-white/60 pt-0.5 font-bold text-amber-200 shrink-0",
									children: "প্রধান শিক্ষকের স্বাক্ষর"
								})]
							})
						]
					}), layoutMode === "front_and_back" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: {
							width: "2.12in",
							height: "3.37in",
							borderColor: theme.border,
							backgroundColor: "#FFFFFF"
						},
						className: "relative overflow-hidden rounded-lg border-2 flex flex-col justify-between text-slate-900 shadow-2xs shrink-0 box-border",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								"aria-hidden": "true",
								className: "pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.05]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: "/assets/aistudio/IMG_37af5b1e-49c8-43ce-b5f9-886334f0761d_f8bf63d3.png",
									alt: "",
									className: "w-24 h-24 object-contain"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: { backgroundColor: theme.headerBg },
								className: "relative z-10 px-2 py-1.5 text-center text-white shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[8.5px] font-bold tracking-wide",
									children: "জরুরি তথ্য ও নির্দেশনাবলি"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[7px] text-emerald-100 truncate mt-0.5",
									children: schoolName
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative z-10 px-2.5 py-2 text-[8px] leading-[1.45] space-y-1 flex-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "truncate",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-slate-700",
											children: "মাতার নাম: "
										}), student.motherName || "—"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "truncate tabular-nums",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-slate-700",
											children: "জন্ম তারিখ: "
										}), student.dob ? toBanglaDigit(student.dob) : "—"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "truncate",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "text-slate-700",
												children: "রক্তের গ্রুপ: "
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold text-rose-700",
												children: student.bloodGroup || "—"
											}),
											student.religion ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
												" · ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "text-slate-700",
													children: "ধর্ম: "
												}),
												student.religion
											] }) : null
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "truncate",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-slate-700",
											children: "গ্রাম/ঠিকানা: "
										}), student.village || "—"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "line-clamp-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-slate-700",
											children: "বিদ্যালয়ের ঠিকানা: "
										}), schoolAddress]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "truncate tabular-nums",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-slate-700",
											children: "বিদ্যালয় মোবাইল: "
										}), profile.phone || "—"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "truncate tabular-nums",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-slate-700",
											children: "আইডি নং: "
										}), student.stipendId || student.id.slice(-6).toUpperCase()]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										style: { backgroundColor: theme.accentBg },
										className: "rounded border border-slate-200 px-2 py-1.5 mt-1.5 text-[7.1px] text-slate-700 leading-snug space-y-0.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-bold text-slate-900",
												children: "জরুরি নির্দেশনা:"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "১. বিদ্যালয়ে অবস্থানকালে পরিচয়পত্র সাথে রাখা বাধ্যতামূলক।" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "২. কার্ডটি হারিয়ে গেলে বিদ্যালয় বা অভিভাবকের নম্বরে যোগাযোগ করুন।" })
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: { backgroundColor: theme.footerBg },
								className: "relative z-10 px-2.5 py-1 flex items-center justify-between text-[7px] text-emerald-100 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "পোর্ট্রেট (৩.৩৭×২.১২\")" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-semibold text-white",
									children: ["মেয়াদ: ", student.sessionYear || sessionYear]
								})]
							})
						]
					})]
				}, student.id))
			})]
		})]
	});
};
// src/utils/examPrintHelpers.ts
var EXAM_TITLE_PRESETS = [
	"১ম প্রান্তিক মূল্যায়ন ২০২৬",
	"২য় প্রান্তিক মূল্যায়ন ২০২৬",
	"৩য় প্রান্তিক / বার্ষিক মূল্যায়ন ২০২৬",
	"মডেল টেস্ট ও বৃত্তি প্রস্তুতি ২০২৬"
];
function getClassRoutineGroupKey(classLevel) {
	const norm = normalizeClassLevel(classLevel || "", "পঞ্চম শ্রেণি");
	if (norm === "প্রাক-প্রাথমিক") return "pre_primary";
	if (norm === "প্রথম শ্রেণি" || norm === "দ্বিতীয় শ্রেণি") return "class_1_2";
	return "class_3_5";
}
function getDefaultClassSchedules2026() {
	return {
		pre_primary: {
			groupKey: "pre_primary",
			groupLabel: "প্রাক-প্রাথমিক শ্রেণি",
			examTime: "সকাল ১০:০০টা – ১১:৩০টা",
			rows: [
				{
					date: "০২/১২/২০২৬",
					day: "বুধবার",
					subjectName: "আমার বই (মৌখিক ও পর্যবেক্ষণ)"
				},
				{
					date: "০৬/১২/২০২৬",
					day: "রবিবার",
					subjectName: "এসো লিখতে শিখি (অনুশীলন খাতা)"
				},
				{
					date: "০৭/১২/২০২৬",
					day: "সোমবার",
					subjectName: "ছড়া, গল্প ও খেলা নির্দেশিকা"
				}
			]
		},
		class_1_2: {
			groupKey: "class_1_2",
			groupLabel: "১ম ও ২য় শ্রেণি",
			examTime: "সকাল ১০:০০টা – ১২:০০টা",
			rows: [
				{
					date: "০২/১২/২০২৬",
					day: "বুধবার",
					subjectName: "ইংরেজি"
				},
				{
					date: "০৬/১২/২০২৬",
					day: "রবিবার",
					subjectName: "প্রাথমিক গণিত"
				},
				{
					date: "০৭/১২/২০২৬",
					day: "সোমবার",
					subjectName: "বাংলা"
				}
			]
		},
		class_3_5: {
			groupKey: "class_3_5",
			groupLabel: "৩য় – ৫ম শ্রেণি",
			examTime: "দুপুর ১:০০টা – ৩:৩০টা",
			rows: [
				{
					date: "০২/১২/২০২৬",
					day: "বুধবার",
					subjectName: "ইংরেজি"
				},
				{
					date: "০৩/১২/২০২৬",
					day: "বৃহস্পতিবার",
					subjectName: "ইসলাম / হিন্দু / বৌদ্ধ / খ্রীষ্টধর্ম শিক্ষা"
				},
				{
					date: "০৬/১২/২০২৬",
					day: "রবিবার",
					subjectName: "প্রাথমিক গণিত"
				},
				{
					date: "০৭/১২/২০২৬",
					day: "সোমবার",
					subjectName: "বাংলা"
				},
				{
					date: "০৮/১২/২০২৬",
					day: "মঙ্গলবার",
					subjectName: "বাংলাদেশ ও বিশ্বপরিচয়"
				},
				{
					date: "০৯/১২/২০২৬",
					day: "বুধবার",
					subjectName: "প্রাথমিক বিজ্ঞান"
				}
			]
		}
	};
}
function getScheduleForClass(classLevel, schedules) {
	return schedules[getClassRoutineGroupKey(classLevel)];
}
var BN_DIGIT_MAP = {
	"০": "0",
	"১": "1",
	"২": "2",
	"৩": "3",
	"৪": "4",
	"৫": "5",
	"৬": "6",
	"৭": "7",
	"৮": "8",
	"৯": "9"
};
function parseRollNumeric(roll) {
	const digits = String(roll || "").replace(/[০-৯]/g, (d) => BN_DIGIT_MAP[d] || d).replace(/[^\d]/g, "");
	if (!digits) return 99999;
	const num = Number(digits);
	return Number.isFinite(num) ? num : 99999;
}
function getClassOrderIndex(classLevel) {
	const norm = normalizeClassLevel(classLevel || "", "পঞ্চম শ্রেণি");
	const idx = CLASS_LEVELS.indexOf(norm);
	return idx === -1 ? 99 : idx;
}
function sortStudentsForExam(students) {
	return [...students].sort((a, b) => {
		const cDiff = getClassOrderIndex(a.classLevel) - getClassOrderIndex(b.classLevel);
		if (cDiff !== 0) return cDiff;
		const rDiff = parseRollNumeric(a.roll) - parseRollNumeric(b.roll);
		if (rDiff !== 0) return rDiff;
		return String(a.name || "").localeCompare(String(b.name || ""), "bn");
	});
}
function chunkArray(items, size) {
	if (size <= 0) return [items];
	const chunks = [];
	for (let i = 0; i < items.length; i += size) chunks.push(items.slice(i, i + size));
	return chunks;
}
function buildExamSeatPlan({ students, mode, seatsPerBench, benchesPerRoom, roomStartNumber, roomPrefix }) {
	const sortedAll = sortStudentsForExam(students);
	const safeBenchesPerRoom = Math.max(2, Math.min(40, Math.round(benchesPerRoom || 12)));
	const safeStartRoom = Math.max(1, Math.round(roomStartNumber || 1));
	const cleanPrefix = roomPrefix.trim() || "কক্ষ নং";
	const benchStudentPairs = [];
	if (seatsPerBench === 1) sortedAll.forEach((st) => {
		benchStudentPairs.push([st]);
	});
	else if (mode === "sequential") for (let i = 0; i < sortedAll.length; i += 2) {
		const pair = [sortedAll[i]];
		if (sortedAll[i + 1]) pair.push(sortedAll[i + 1]);
		benchStudentPairs.push(pair);
	}
	else {
		const queuesByClass = /* @__PURE__ */ new Map();
		sortedAll.forEach((st) => {
			const cls = normalizeClassLevel(st.classLevel || "", "পঞ্চম শ্রেণি");
			const arr = queuesByClass.get(cls) || [];
			arr.push(st);
			queuesByClass.set(cls, arr);
		});
		const getActiveQueues = () => Array.from(queuesByClass.entries()).filter(([, q]) => q.length > 0).sort((a, b) => {
			if (b[1].length !== a[1].length) return b[1].length - a[1].length;
			return getClassOrderIndex(a[0]) - getClassOrderIndex(b[0]);
		});
		while (true) {
			const active = getActiveQueues();
			if (active.length === 0) break;
			const [firstCls, firstQueue] = active[0];
			const benchPair = [firstQueue.shift()];
			if (active.length >= 2) {
				const rightEntry = active.find(([cls, q]) => cls !== firstCls && q.length > 0);
				if (rightEntry) benchPair.push(rightEntry[1].shift());
			} else if (firstQueue.length > 0) benchPair.push(firstQueue.shift());
			benchStudentPairs.push(benchPair);
		}
	}
	const roomChunks = chunkArray(benchStudentPairs, safeBenchesPerRoom);
	const rooms = [];
	const allAssignments = [];
	const seatMapByStudentId = /* @__PURE__ */ new Map();
	roomChunks.forEach((roomBenchPairs, roomIdx) => {
		const roomNo = safeStartRoom + roomIdx;
		const roomTitle = `${cleanPrefix} ${toBanglaDigit(String(roomNo).padStart(2, "0"))}`;
		const classBuckets = /* @__PURE__ */ new Map();
		const benches = [];
		roomBenchPairs.forEach((pair, bIdx) => {
			const benchNo = bIdx + 1;
			const seats = pair.map((student, sIdx) => {
				const assignment = {
					student,
					seatLabel: seatsPerBench === 1 ? "আসন" : sIdx === 0 ? "বাম আসন" : "ডান আসন",
					seatIndexInBench: sIdx,
					benchNo,
					roomNo,
					roomTitle
				};
				allAssignments.push(assignment);
				seatMapByStudentId.set(student.id, assignment);
				const cls = normalizeClassLevel(student.classLevel || "", "পঞ্চম শ্রেণি");
				const list = classBuckets.get(cls) || [];
				list.push(student);
				classBuckets.set(cls, list);
				return assignment;
			});
			benches.push({
				benchNo,
				seats
			});
		});
		const classSummaries = Array.from(classBuckets.entries()).sort((a, b) => getClassOrderIndex(a[0]) - getClassOrderIndex(b[0])).map(([classLevel, list]) => {
			const sortedList = [...list].sort((a, b) => parseRollNumeric(a.roll) - parseRollNumeric(b.roll));
			const firstRoll = toBanglaDigit(sortedList[0]?.roll || "—");
			const lastRoll = toBanglaDigit(sortedList[sortedList.length - 1]?.roll || "—");
			return {
				classLevel,
				count: sortedList.length,
				rollRange: sortedList.length <= 1 || firstRoll === lastRoll ? `রোল ${firstRoll}` : `রোল ${firstRoll} – ${lastRoll}`
			};
		});
		rooms.push({
			roomNo,
			roomTitle,
			benches,
			totalStudents: benches.reduce((s, b) => s + b.seats.length, 0),
			classSummaries
		});
	});
	return {
		rooms,
		allAssignments,
		seatMapByStudentId,
		totalStudents: allAssignments.length,
		totalBenches: benchStudentPairs.length
	};
}
// src/components/StudentAdmitCardStudio.tsx
var DEFAULT_FIELDS_STANDARD = {
	showMonogramLogo: true,
	showSchoolAddress: true,
	showPhoto: true,
	showFatherName: true,
	showMotherName: true,
	showDob: true,
	showGuardianPhone: false,
	showCenterName: true,
	showSeatInfo: true,
	showVillage: false,
	showRoutine: true,
	showInstructions: true,
	showClassTeacherSign: true,
	showHeadTeacherSign: true,
	showIssueDate: true
};
var PRESET_FIELDS_ALL = {
	showMonogramLogo: true,
	showSchoolAddress: true,
	showPhoto: true,
	showFatherName: true,
	showMotherName: true,
	showDob: true,
	showGuardianPhone: true,
	showCenterName: true,
	showSeatInfo: true,
	showVillage: true,
	showRoutine: true,
	showInstructions: true,
	showClassTeacherSign: true,
	showHeadTeacherSign: true,
	showIssueDate: true
};
var PRESET_FIELDS_MINIMAL = {
	showMonogramLogo: true,
	showSchoolAddress: false,
	showPhoto: false,
	showFatherName: true,
	showMotherName: false,
	showDob: false,
	showGuardianPhone: false,
	showCenterName: false,
	showSeatInfo: true,
	showVillage: false,
	showRoutine: true,
	showInstructions: false,
	showClassTeacherSign: false,
	showHeadTeacherSign: true,
	showIssueDate: false
};
var FIELD_LABELS = [
	{
		key: "showMonogramLogo",
		label: "মনোগ্রাম ও লোগো"
	},
	{
		key: "showSchoolAddress",
		label: "বিদ্যালয়ের ঠিকানা"
	},
	{
		key: "showPhoto",
		label: "ছবির বক্স"
	},
	{
		key: "showFatherName",
		label: "পিতার নাম"
	},
	{
		key: "showMotherName",
		label: "মাতার নাম"
	},
	{
		key: "showDob",
		label: "জন্ম তারিখ"
	},
	{
		key: "showGuardianPhone",
		label: "অভিভাবকের মোবাইল"
	},
	{
		key: "showCenterName",
		label: "পরীক্ষার কেন্দ্র"
	},
	{
		key: "showSeatInfo",
		label: "কক্ষ ও বেঞ্চ নং"
	},
	{
		key: "showVillage",
		label: "গ্রাম / ঠিকানা"
	},
	{
		key: "showRoutine",
		label: "শ্রেণি অনুযায়ী রুটিন ও সময়"
	},
	{
		key: "showInstructions",
		label: "পরীক্ষার্থীদের নির্দেশনা"
	},
	{
		key: "showClassTeacherSign",
		label: "শ্রেণি শিক্ষকের স্বাক্ষর"
	},
	{
		key: "showHeadTeacherSign",
		label: "প্রধান শিক্ষকের স্বাক্ষর"
	},
	{
		key: "showIssueDate",
		label: "ইস্যুর তারিখ"
	}
];
var SCHEDULE_STORAGE_KEY = "primarymaster_admit_schedules_2026_v1";
var FIELDS_STORAGE_KEY = "primarymaster_admit_fields_v1";
var ADMIT_THEMES = {
	emerald: {
		label: "সরকারি সবুজ",
		headerBg: "#0F2922",
		headerText: "#FFFFFF",
		subText: "#A7F3D0",
		badgeBg: "#ECFDF5",
		badgeText: "#065F46",
		border: "#065F46",
		rollBoxBg: "#065F46",
		rollText: "#FFFFFF",
		tableHeadBg: "#ECFDF5"
	},
	navy: {
		label: "প্রাতিষ্ঠানিক নীল",
		headerBg: "#172554",
		headerText: "#FFFFFF",
		subText: "#BFDBFE",
		badgeBg: "#EFF6FF",
		badgeText: "#1E40AF",
		border: "#1E3A8A",
		rollBoxBg: "#1E3A8A",
		rollText: "#FFFFFF",
		tableHeadBg: "#EFF6FF"
	},
	monochrome: {
		label: "সাদা-কালো প্রিন্ট",
		headerBg: "#FFFFFF",
		headerText: "#0F172A",
		subText: "#334155",
		badgeBg: "#F1F5F9",
		badgeText: "#0F172A",
		border: "#1E293B",
		rollBoxBg: "#0F172A",
		rollText: "#FFFFFF",
		tableHeadBg: "#F1F5F9"
	}
};
function loadInitialSchedules() {
	const defaults = getDefaultClassSchedules2026();
	try {
		const raw = window.localStorage.getItem(SCHEDULE_STORAGE_KEY);
		if (!raw) return defaults;
		const parsed = JSON.parse(raw);
		return {
			pre_primary: parsed.pre_primary?.rows ? parsed.pre_primary : defaults.pre_primary,
			class_1_2: parsed.class_1_2?.rows ? parsed.class_1_2 : defaults.class_1_2,
			class_3_5: parsed.class_3_5?.rows ? parsed.class_3_5 : defaults.class_3_5
		};
	} catch {
		return defaults;
	}
}
function loadInitialFieldVisibility() {
	try {
		const raw = window.localStorage.getItem(FIELDS_STORAGE_KEY);
		if (!raw) return DEFAULT_FIELDS_STANDARD;
		const parsed = JSON.parse(raw);
		return {
			...DEFAULT_FIELDS_STANDARD,
			...parsed
		};
	} catch {
		return DEFAULT_FIELDS_STANDARD;
	}
}
var StudentAdmitCardStudio = ({ students, filteredStudents, selectedClass, profile, sheetRef, selectedIds, onChangeSelectedIds, onUpdateStudentPhoto, seatMapByStudentId, examTitle, onChangeExamTitle, onPrint, onExportPdf, exportingPdf, onExportWord, exportingWord = false }) => {
	const schoolName = profile.school || "সরকারি প্রাথমিক বিদ্যালয়";
	const schoolAddress = `${profile.villagePost ? profile.villagePost + ", " : ""}${profile.upazila || ""}, ${profile.district || ""}`.replace(/^,\s*|,\s*$/g, "");
	const [scope, setScope] = (0, import_react.useState)("filtered");
	const [cardsPerPage, setCardsPerPage] = (0, import_react.useState)(2);
	const [themeKey, setThemeKey] = (0, import_react.useState)("emerald");
	const [examCenter, setExamCenter] = (0, import_react.useState)(schoolName);
	const [issueDate, setIssueDate] = (0, import_react.useState)(() => getFormattedBanglaDate());
	const [fields, setFields] = (0, import_react.useState)(() => loadInitialFieldVisibility());
	const [showFieldPanel, setShowFieldPanel] = (0, import_react.useState)(false);
	const [showPicker, setShowPicker] = (0, import_react.useState)(false);
	const [showRoutineEditor, setShowRoutineEditor] = (0, import_react.useState)(false);
	const [editingGroupKey, setEditingGroupKey] = (0, import_react.useState)("class_3_5");
	const [classSchedules, setClassSchedules] = (0, import_react.useState)(() => loadInitialSchedules());
	const theme = ADMIT_THEMES[themeKey];
	const updateFieldVisibility = (next) => {
		setFields(next);
		try {
			window.localStorage.setItem(FIELDS_STORAGE_KEY, JSON.stringify(next));
		} catch {}
	};
	const toggleField = (key) => {
		updateFieldVisibility({
			...fields,
			[key]: !fields[key]
		});
	};
	const updateSchedules = (updater) => {
		setClassSchedules((prev) => {
			const next = updater(prev);
			try {
				window.localStorage.setItem(SCHEDULE_STORAGE_KEY, JSON.stringify(next));
			} catch {}
			return next;
		});
	};
	const handleGroupTimeChange = (groupKey, nextTime) => {
		updateSchedules((prev) => ({
			...prev,
			[groupKey]: {
				...prev[groupKey],
				examTime: nextTime
			}
		}));
	};
	const handleRoutineRowChange = (groupKey, rowIdx, field, value) => {
		updateSchedules((prev) => {
			const nextRows = prev[groupKey].rows.map((r, i) => i === rowIdx ? {
				...r,
				[field]: value
			} : r);
			return {
				...prev,
				[groupKey]: {
					...prev[groupKey],
					rows: nextRows
				}
			};
		});
	};
	const handleAddRoutineRow = (groupKey) => {
		updateSchedules((prev) => ({
			...prev,
			[groupKey]: {
				...prev[groupKey],
				rows: [...prev[groupKey].rows, {
					date: "১০/১২/২০২৬",
					day: "বৃহস্পতিবার",
					subjectName: "নতুন বিষয়"
				}]
			}
		}));
	};
	const handleDeleteRoutineRow = (groupKey, rowIdx) => {
		updateSchedules((prev) => ({
			...prev,
			[groupKey]: {
				...prev[groupKey],
				rows: prev[groupKey].rows.filter((_, i) => i !== rowIdx)
			}
		}));
	};
	const handleResetDefaultSchedules = () => {
		const defaults = getDefaultClassSchedules2026();
		updateSchedules(() => defaults);
	};
	const targetStudents = (0, import_react.useMemo)(() => {
		let base;
		if (scope === "all") base = students;
		else if (scope === "selected") {
			const idSet = new Set(selectedIds);
			const picked = students.filter((s) => idSet.has(s.id));
			base = picked.length > 0 ? picked : filteredStudents;
		} else base = filteredStudents;
		return sortStudentsForExam(base);
	}, [
		scope,
		students,
		filteredStudents,
		selectedIds
	]);
	const pages = (0, import_react.useMemo)(() => chunkArray(targetStudents, cardsPerPage), [targetStudents, cardsPerPage]);
	const toggleSelect = (id) => {
		if (selectedIds.includes(id)) onChangeSelectedIds(selectedIds.filter((x) => x !== id));
		else onChangeSelectedIds([...selectedIds, id]);
	};
	const handleRowPhotoUpload = async (studentId, e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;
		try {
			onUpdateStudentPhoto(studentId, await resizePhotoToDataUrl(file));
		} catch {}
	};
	const activeGroupConfig = classSchedules[editingGroupKey];
	const getStudentInfoPairs = (student, seatInfo) => {
		const pairs = [];
		pairs.push({
			label: "শ্রেণি ও শাখা",
			value: `${student.classLevel}${student.section && student.section !== "প্রযোজ্য নয়" ? ` (${student.section})` : ""}`,
			bold: true
		});
		if (fields.showFatherName) pairs.push({
			label: "পিতার নাম",
			value: student.fatherName || "—"
		});
		if (fields.showMotherName) pairs.push({
			label: "মাতার নাম",
			value: student.motherName || "—"
		});
		if (fields.showDob) pairs.push({
			label: "জন্ম তারিখ",
			value: student.dob ? toBanglaDigit(student.dob) : "—"
		});
		if (fields.showGuardianPhone) pairs.push({
			label: "মোবাইল",
			value: student.guardianPhone || "—"
		});
		if (fields.showCenterName) pairs.push({
			label: "কেন্দ্র",
			value: examCenter || schoolName
		});
		if (fields.showSeatInfo) pairs.push({
			label: "কক্ষ ও বেঞ্চ",
			value: seatInfo ? `${seatInfo.roomTitle} · বেঞ্চ ${toBanglaDigit(seatInfo.benchNo)}` : "কক্ষ নং: _____",
			bold: true
		});
		if (fields.showVillage) pairs.push({
			label: "গ্রাম/ঠিকানা",
			value: student.village || "—"
		});
		return pairs;
	};
	const enabledFieldCount = FIELD_LABELS.filter((f) => fields[f.key]).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "no-print rounded-2xl bg-white border border-stone-200 p-4 space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-10 w-10 rounded-xl bg-emerald-950 text-white flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCheck2, {
								className: "h-5 w-5",
								"aria-hidden": "true"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm sm:text-base font-bold text-slate-900",
							children: "প্রবেশপত্র তৈরি ও প্রিন্ট স্টুডিও (এক পাতায় ২/৩/৪/৫টি · কাস্টম তথ্য · A4)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500",
							children: "প্রতি A4 পাতায় ২, ৩, ৪ বা ৫টি করে প্রবেশপত্র এবং কী কী তথ্য প্রিন্ট হবে তা ইচ্ছেমতো বাছাই করুন"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							onExportWord && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: targetStudents.length === 0 || exportingWord,
								onClick: onExportWord,
								className: "inline-flex h-10 items-center gap-1.5 rounded-xl border border-sky-200 bg-sky-50 px-3.5 text-xs font-semibold text-sky-900 hover:bg-sky-100 disabled:opacity-50 whitespace-nowrap shrink-0",
								children: [exportingWord ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-4 w-4 text-sky-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: exportingWord ? "Word তৈরি হচ্ছে..." : "Word (.docx)" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: targetStudents.length === 0 || exportingPdf,
								onClick: onExportPdf,
								className: "inline-flex h-10 items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 disabled:opacity-50 whitespace-nowrap shrink-0",
								children: [exportingPdf ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { className: "h-4 w-4 text-emerald-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "PDF সংরক্ষণ" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: targetStudents.length === 0,
								onClick: onPrint,
								className: "inline-flex h-10 items-center gap-1.5 rounded-xl bg-emerald-900 px-4 text-xs font-semibold text-white hover:bg-emerald-950 disabled:opacity-50 whitespace-nowrap shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"প্রবেশপত্র প্রিন্ট (",
									toBanglaDigit(targetStudents.length),
									")"
								] })]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block font-semibold text-slate-600 mb-1",
								children: "পরীক্ষার নাম"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								list: "exam-title-presets",
								value: examTitle,
								onChange: (e) => onChangeExamTitle(e.target.value),
								placeholder: "যেমন: ৩য় প্রান্তিক মূল্যায়ন ২০২৬",
								className: "w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-900"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("datalist", {
								id: "exam-title-presets",
								children: EXAM_TITLE_PRESETS.map((preset) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: preset }, preset))
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block font-semibold text-slate-600 mb-1",
							children: "পরীক্ষার কেন্দ্র"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: examCenter,
							onChange: (e) => setExamCenter(e.target.value),
							placeholder: "বিদ্যালয়ের নাম",
							className: "w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block font-semibold text-slate-600 mb-1",
							children: "প্রদানের তারিখ"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: issueDate,
							onChange: (e) => setIssueDate(e.target.value),
							className: "w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs"
						})] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-slate-600",
									children: "প্রতি A4 পাতায়:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "inline-flex rounded-xl bg-slate-100 p-1 gap-0.5 tabular-nums",
									children: [
										2,
										3,
										4,
										5
									].map((num) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setCardsPerPage(num),
										className: `rounded-lg px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${cardsPerPage === num ? "bg-emerald-900 text-white shadow-2xs" : "text-slate-700 hover:bg-white"}`,
										children: [toBanglaDigit(num), "টি"]
									}, num))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-slate-600",
									children: "শিক্ষার্থী:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: scope,
									onChange: (e) => setScope(e.target.value),
									className: "rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
											value: "filtered",
											children: [
												selectedClass,
												" (",
												toBanglaDigit(filteredStudents.length),
												" জন)"
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
											value: "selected",
											children: [
												"বাছাইকৃত (",
												toBanglaDigit(selectedIds.length),
												" জন)"
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
											value: "all",
											children: [
												"সকল শ্রেণি (",
												toBanglaDigit(students.length),
												" জন)"
											]
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-slate-600",
									children: "থিম:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: themeKey,
									onChange: (e) => setThemeKey(e.target.value),
									className: "rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold",
									children: Object.entries(ADMIT_THEMES).map(([k, val]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: k,
										children: val.label
									}, k))
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setShowFieldPanel((v) => !v),
								className: `inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold whitespace-nowrap ${showFieldPanel ? "border-blue-600 bg-blue-50 text-blue-950" : "border-blue-200 bg-blue-50/70 text-blue-900 hover:bg-blue-100"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "h-3.5 w-3.5 text-blue-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"কী কী তথ্য থাকবে (",
									toBanglaDigit(enabledFieldCount),
									"/",
									toBanglaDigit(FIELD_LABELS.length),
									")"
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setShowRoutineEditor((v) => !v),
								className: `inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold whitespace-nowrap ${showRoutineEditor ? "border-emerald-600 bg-emerald-50 text-emerald-950" : "border-emerald-200 bg-emerald-50/70 text-emerald-900 hover:bg-emerald-100"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarClock, { className: "h-3.5 w-3.5 text-emerald-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: showRoutineEditor ? "রুটিন বন্ধ" : "রুটিন ও সময়সূচি সম্পাদনা" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setShowPicker((v) => !v),
								className: "inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SquareCheckBig, { className: "h-3.5 w-3.5 text-emerald-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: showPicker ? "বাছাই লুকান" : "শিক্ষার্থী বাছাই ও ছবি" })]
							})
						]
					})]
				}),
				showFieldPanel && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pt-3 border-t border-slate-200 bg-blue-50/40 rounded-xl p-3 space-y-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-bold text-slate-900",
							children: "প্রবেশপত্রে প্রদর্শিত তথ্য কম/বেশি করুন:"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => updateFieldVisibility(PRESET_FIELDS_ALL),
									className: "rounded-lg border border-blue-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-blue-900 hover:bg-blue-50",
									children: "সব তথ্য দেখান"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => updateFieldVisibility(DEFAULT_FIELDS_STANDARD),
									className: "rounded-lg border border-emerald-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-emerald-900 hover:bg-emerald-50",
									children: "প্রয়োজনীয় মূল তথ্য"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => updateFieldVisibility(PRESET_FIELDS_MINIMAL),
									className: "rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100",
									children: "সংক্ষিপ্ত স্লিপ"
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 text-xs",
						children: FIELD_LABELS.map(({ key, label }) => {
							const active = fields[key];
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: `flex items-center gap-2 rounded-lg border px-2.5 py-1.5 cursor-pointer transition-colors ${active ? "border-emerald-300 bg-white text-slate-900 font-semibold" : "border-slate-200 bg-slate-50 text-slate-500"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked: active,
									onChange: () => toggleField(key),
									className: "accent-emerald-700 shrink-0"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "truncate",
									children: label
								})]
							}, key);
						})
					})]
				}),
				showRoutineEditor && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pt-3 border-t border-slate-200 space-y-3 bg-emerald-50/40 rounded-xl p-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap items-center gap-1.5",
								children: Object.keys(classSchedules).map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setEditingGroupKey(key),
									className: `rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${editingGroupKey === key ? "bg-emerald-900 text-white" : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"}`,
									children: classSchedules[key].groupLabel
								}, key))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleResetDefaultSchedules,
								className: "inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-100",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "২০২৬ সরকারি রুটিন রিসেট" })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-3 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "font-semibold text-slate-700",
								children: [activeGroupConfig.groupLabel, "-এর পরীক্ষার সময়:"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: activeGroupConfig.examTime,
								onChange: (e) => handleGroupTimeChange(editingGroupKey, e.target.value),
								className: "w-64 rounded-lg border border-emerald-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-emerald-950"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-x-auto rounded-lg border border-slate-200 bg-white",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full text-xs border-collapse tabular-nums",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
									className: "bg-slate-100 text-slate-700",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "border-b border-slate-200 px-2.5 py-1.5 text-left w-32",
											children: "তারিখ"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "border-b border-slate-200 px-2.5 py-1.5 text-left w-28",
											children: "বার"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "border-b border-slate-200 px-2.5 py-1.5 text-left",
											children: "বিষয়ের নাম"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "border-b border-slate-200 px-2.5 py-1.5 text-left w-40",
											children: "বিকল্প সময় (ঐচ্ছিক)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "border-b border-slate-200 px-2 py-1.5 text-center w-12",
											children: "বাদ"
										})
									] })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: activeGroupConfig.rows.map((row, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "border-b border-slate-100",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-2 py-1",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: row.date,
												onChange: (e) => handleRoutineRowChange(editingGroupKey, idx, "date", e.target.value),
												className: "w-full rounded border border-slate-200 px-2 py-1 text-xs"
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-2 py-1",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: row.day,
												onChange: (e) => handleRoutineRowChange(editingGroupKey, idx, "day", e.target.value),
												className: "w-full rounded border border-slate-200 px-2 py-1 text-xs"
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-2 py-1",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: row.subjectName,
												onChange: (e) => handleRoutineRowChange(editingGroupKey, idx, "subjectName", e.target.value),
												className: "w-full rounded border border-slate-200 px-2 py-1 text-xs font-semibold"
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-2 py-1",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: row.timeOverride || "",
												onChange: (e) => handleRoutineRowChange(editingGroupKey, idx, "timeOverride", e.target.value),
												placeholder: activeGroupConfig.examTime,
												className: "w-full rounded border border-slate-200 px-2 py-1 text-xs"
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-2 py-1 text-center",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => handleDeleteRoutineRow(editingGroupKey, idx),
												className: "p-1 text-slate-400 hover:text-rose-600",
												title: "সারি মুছুন",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
											})
										})
									]
								}, `${editingGroupKey}-${idx}`)) })]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex justify-end",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => handleAddRoutineRow(editingGroupKey),
								className: "inline-flex items-center gap-1 rounded-lg bg-emerald-800 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-900",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "বিষয় / তারিখ যোগ করুন" })]
							})
						})
					]
				}),
				showPicker && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pt-3 border-t border-slate-100 space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-slate-700",
							children: "শুধু নির্দিষ্ট শিক্ষার্থীদের প্রবেশপত্র প্রিন্ট করতে টিক দিন অথবা ছবি যোগ করুন:"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									onChangeSelectedIds(filteredStudents.map((s) => s.id));
									setScope("selected");
								},
								className: "text-emerald-800 font-semibold hover:underline",
								children: "বর্তমান সবাইকে নির্বাচন করুন"
							}), selectedIds.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => onChangeSelectedIds([]),
								className: "text-slate-500 hover:text-slate-800",
								children: "নির্বাচন মুছুন"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-56 overflow-y-auto pr-1",
						children: filteredStudents.map((st) => {
							const isPicked = selectedIds.includes(st.id);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `flex items-center justify-between gap-2 rounded-xl border px-3 py-1.5 text-xs ${isPicked ? "border-emerald-400 bg-emerald-50/70" : "border-stone-200 bg-stone-50/60"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										toggleSelect(st.id);
										setScope("selected");
									},
									className: "flex items-center gap-2 min-w-0 text-left flex-1",
									children: [
										isPicked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SquareCheckBig, { className: "h-4 w-4 text-emerald-700 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "h-4 w-4 text-slate-400 shrink-0" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-bold text-slate-700 tabular-nums shrink-0",
											children: [toBanglaDigit(st.roll), "."]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-slate-900 truncate",
											children: st.name
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "inline-flex h-7 cursor-pointer items-center gap-1 rounded-lg border border-stone-200 bg-white px-2 text-[11px] font-semibold text-slate-700 hover:bg-stone-100 shrink-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "h-3 w-3 text-emerald-700" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: st.photoDataUrl ? "বদল" : "ছবি" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "file",
											accept: "image/*",
											onChange: (e) => handleRowPhotoUpload(st.id, e),
											className: "hidden"
										})
									]
								})]
							}, st.id);
						})
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			ref: sheetRef,
			className: "print-only-sheet preserve-card-scale rounded-2xl bg-white border border-stone-200 p-3 sm:p-5 shadow-xs space-y-5",
			children: targetStudents.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "py-14 text-center text-sm text-slate-500",
				children: "প্রবেশপত্র তৈরি করার জন্য শিক্ষার্থী রেজিস্টারে শিক্ষার্থী যোগ করুন অথবা উপরের তালিকা থেকে নির্বাচন করুন।"
			}) : pages.map((pageStudents, pageIdx) => {
				const isLastPage = pageIdx === pages.length - 1;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `${!isLastPage ? "print:break-after-page pb-4 border-b-2 border-dotted border-slate-200 print:border-none print:pb-0" : ""}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "no-print flex items-center justify-between text-[11px] text-slate-500 mb-2 px-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"A4 পৃষ্ঠা ",
								toBanglaDigit(pageIdx + 1),
								" / ",
								toBanglaDigit(pages.length)
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "tabular-nums",
								children: [
									"প্রতি পাতায় ",
									toBanglaDigit(cardsPerPage),
									"টি প্রবেশপত্র"
								]
							})]
						}),
						cardsPerPage === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-col gap-3",
							children: pageStudents.map((student, idxInPage) => {
								const seatInfo = seatMapByStudentId?.get(student.id);
								const classSchedule = getScheduleForClass(student.classLevel, classSchedules);
								const infoPairs = getStudentInfoPairs(student, seatInfo);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									style: {
										breakInside: "avoid",
										pageBreakInside: "avoid",
										borderColor: theme.border
									},
									className: "relative overflow-hidden rounded-xl border-2 bg-white text-slate-900 shadow-2xs",
									children: [
										fields.showMonogramLogo && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											"aria-hidden": "true",
											className: "pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.04]",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: "/assets/aistudio/3840px-Government_Seal_of_Bangladesh.svg__1__2d6f6b7f.png",
												alt: "",
												className: "w-36 h-36 object-contain"
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											style: {
												backgroundColor: theme.headerBg,
												color: theme.headerText,
												borderBottom: themeKey === "monochrome" ? "2px solid #0F172A" : "none"
											},
											className: "relative z-10 px-3.5 py-2 flex items-center justify-between gap-3",
											children: [
												fields.showMonogramLogo && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: "/assets/aistudio/3840px-Government_Seal_of_Bangladesh.svg__1__2d6f6b7f.png",
													alt: "জাতীয় মনোগ্রাম",
													className: "h-10 w-10 rounded-full bg-white p-0.5 object-contain shrink-0 border border-slate-200"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-center flex-1 min-w-0",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															style: { color: theme.subText },
															className: "text-[9.5px] font-bold tracking-wide",
															children: "গণপ্রজাতন্ত্রী বাংলাদেশ সরকার · প্রাথমিক শিক্ষা অধিদপ্তর"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
															className: "text-sm sm:text-base font-extrabold leading-tight truncate",
															children: schoolName
														}),
														fields.showSchoolAddress && schoolAddress && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															style: { color: theme.subText },
															className: "text-[9.5px] truncate",
															children: schoolAddress
														})
													]
												}),
												fields.showMonogramLogo && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: "/assets/aistudio/IMG_37af5b1e-49c8-43ce-b5f9-886334f0761d_f8bf63d3.png",
													alt: "অধিদপ্তর লোগো",
													className: "h-10 w-10 rounded-lg bg-white p-0.5 object-contain shrink-0 border border-slate-200"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											style: {
												backgroundColor: theme.badgeBg,
												borderColor: "#CBD5E1"
											},
											className: "relative z-10 px-3.5 py-1 border-b flex flex-wrap items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													style: {
														backgroundColor: theme.rollBoxBg,
														color: theme.rollText
													},
													className: "rounded px-2 py-0.5 text-[11px] font-extrabold tracking-wide",
													children: "প্রবেশপত্র"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													style: { color: theme.badgeText },
													className: "text-xs font-extrabold",
													children: examTitle
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 tabular-nums",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10.5px] font-semibold text-slate-600",
													children: "রোল নম্বর:"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													style: {
														borderColor: theme.border,
														color: theme.badgeText
													},
													className: "rounded border-2 bg-white px-2.5 py-0.5 text-xs sm:text-sm font-black",
													children: toBanglaDigit(student.roll || "—")
												})]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative z-10 px-3.5 py-2 flex items-start justify-between gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex-1 min-w-0 grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-1 text-[11px]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "sm:col-span-2 flex items-baseline gap-1.5 border-b border-slate-200 pb-0.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-semibold text-slate-600 w-22 shrink-0",
														children: "শিক্ষার্থীর নাম:"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs sm:text-sm font-extrabold text-slate-950 truncate",
														children: student.name
													})]
												}), infoPairs.map((pair) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-baseline gap-1.5 tabular-nums",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-semibold text-slate-600 w-20 shrink-0",
														children: [pair.label, ":"]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: `truncate ${pair.bold ? "font-bold text-slate-950" : "font-semibold text-slate-800"}`,
														children: pair.value
													})]
												}, pair.label))]
											}), fields.showPhoto && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "shrink-0 flex flex-col items-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													style: { borderColor: theme.border },
													className: "w-[19mm] h-[22mm] rounded-md border bg-slate-50 overflow-hidden flex items-center justify-center",
													children: student.photoDataUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
														src: student.photoDataUrl,
														alt: student.name,
														className: "w-full h-full object-cover"
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex flex-col items-center justify-center text-slate-400 text-center px-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "h-5 w-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-[7px] font-semibold mt-0.5",
															children: "পাসপোর্ট ছবি"
														})]
													})
												})
											})]
										}),
										fields.showRoutine && classSchedule.rows.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative z-10 mx-3.5 mb-2 rounded-lg border border-slate-300 overflow-hidden",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												style: { backgroundColor: theme.tableHeadBg },
												className: "px-2.5 py-1 flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 text-[9.5px] font-extrabold text-slate-900",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
													"পরীক্ষার রুটিন (",
													student.classLevel,
													")"
												] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													style: { color: theme.badgeText },
													children: ["পরীক্ষার সময়: ", classSchedule.examTime]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
												className: "w-full border-collapse text-[9.2px] leading-tight tabular-nums",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
													className: "bg-slate-50 text-slate-700 border-b border-slate-200",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
															className: "px-2 py-0.5 text-left border-r border-slate-200 w-20",
															children: "তারিখ"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
															className: "px-2 py-0.5 text-left border-r border-slate-200 w-20",
															children: "বার"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
															className: "px-2 py-0.5 text-left border-r border-slate-200",
															children: "বিষয়"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
															className: "px-2 py-0.5 text-left w-32",
															children: "সময়"
														})
													]
												}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: classSchedule.rows.map((r, rIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
													className: "border-t border-slate-200",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															className: "px-2 py-0.5 font-semibold text-slate-900 border-r border-slate-200 whitespace-nowrap",
															children: r.date
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															className: "px-2 py-0.5 text-slate-700 border-r border-slate-200 whitespace-nowrap",
															children: r.day
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															className: "px-2 py-0.5 font-bold text-slate-950 border-r border-slate-200",
															children: r.subjectName
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															className: "px-2 py-0.5 text-slate-800 whitespace-nowrap",
															children: r.timeOverride || classSchedule.examTime
														})
													]
												}, `${student.id}-rt-${rIdx}`)) })]
											})]
										}),
										(fields.showInstructions || fields.showClassTeacherSign || fields.showHeadTeacherSign || fields.showIssueDate) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative z-10 px-3.5 pb-2 pt-1 border-t border-slate-200 bg-slate-50/60",
											children: [fields.showInstructions && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-[8.8px] text-slate-700 leading-snug mb-3.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "text-slate-900",
													children: "নির্দেশনা:"
												}), " পরীক্ষা শুরুর ৩০ মিনিট পূর্বে কক্ষে আসন গ্রহণ করতে হবে। প্রবেশপত্র ছাড়া পরীক্ষায় অংশগ্রহণ করা যাবে না। অননুমোদিত কাগজপত্র সঙ্গে আনা নিষেধ।"]
											}), (fields.showClassTeacherSign || fields.showHeadTeacherSign || fields.showIssueDate) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: `flex items-end justify-between gap-4 text-[9.8px] font-semibold text-slate-800 ${!fields.showInstructions ? "pt-4" : ""}`,
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: fields.showClassTeacherSign && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "border-t border-slate-700 pt-0.5 px-3",
														children: "শ্রেণি শিক্ষকের স্বাক্ষর"
													}) }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-[9px] text-slate-500 tabular-nums",
														children: fields.showIssueDate ? `ইস্যু: ${issueDate}` : ""
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: fields.showHeadTeacherSign && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "border-t border-slate-700 pt-0.5 px-3",
														children: "প্রধান শিক্ষকের স্বাক্ষর ও সিল"
													}) })
												]
											})]
										})
									]
								}), idxInPage === 0 && pageStudents.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 text-[9px] text-slate-400",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scissors, { className: "h-3 w-3 shrink-0" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-1 border-t border-dashed border-slate-300" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "এখান থেকে কাটুন" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-1 border-t border-dashed border-slate-300" })
									]
								})] }, student.id);
							})
						}),
						cardsPerPage === 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-col gap-2.5",
							children: pageStudents.map((student, idxInPage) => {
								const seatInfo = seatMapByStudentId?.get(student.id);
								const classSchedule = getScheduleForClass(student.classLevel, classSchedules);
								const infoPairs = getStudentInfoPairs(student, seatInfo);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									style: {
										breakInside: "avoid",
										pageBreakInside: "avoid",
										borderColor: theme.border
									},
									className: "relative overflow-hidden rounded-lg border-2 bg-white text-slate-900",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											style: {
												backgroundColor: theme.headerBg,
												color: theme.headerText,
												borderBottom: themeKey === "monochrome" ? "1.5px solid #0F172A" : "none"
											},
											className: "px-3 py-1 flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 min-w-0",
												children: [fields.showMonogramLogo && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: "/assets/aistudio/3840px-Government_Seal_of_Bangladesh.svg__1__2d6f6b7f.png",
													alt: "",
													className: "h-6 w-6 rounded-full bg-white p-0.5 object-contain shrink-0"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs font-extrabold leading-tight truncate",
														children: schoolName
													}), fields.showSchoolAddress && schoolAddress && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														style: { color: theme.subText },
														className: "text-[8.5px] truncate",
														children: schoolAddress
													})]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 shrink-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													style: {
														backgroundColor: theme.badgeBg,
														color: theme.badgeText
													},
													className: "rounded px-2 py-0.5 text-[10px] font-extrabold",
													children: ["প্রবেশপত্র · ", examTitle]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "rounded bg-white text-slate-950 border border-slate-300 px-2 py-0.5 text-[11px] font-black tabular-nums",
													children: ["রোল: ", toBanglaDigit(student.roll || "—")]
												})]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "px-3 py-1.5 flex items-start justify-between gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex-1 min-w-0 space-y-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-0.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-xs font-extrabold text-slate-950",
														children: ["নাম: ", student.name]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "flex flex-wrap gap-x-3 gap-y-0.5 text-[10px] tabular-nums",
														children: infoPairs.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
															className: "text-slate-600",
															children: [p.label, ": "]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: p.bold ? "font-bold text-slate-950" : "",
															children: p.value
														})] }, p.label))
													})]
												}), fields.showRoutine && classSchedule.rows.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "rounded border border-slate-300 overflow-hidden",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														style: { backgroundColor: theme.tableHeadBg },
														className: "px-2 py-0.5 border-b border-slate-300 flex items-center justify-between text-[8.5px] font-extrabold text-slate-900",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
															"পরীক্ষার রুটিন (",
															student.classLevel,
															")"
														] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["সময়: ", classSchedule.examTime] })]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "grid grid-cols-3 gap-x-2 gap-y-0.5 px-2 py-1 text-[8.5px] leading-tight tabular-nums",
														children: classSchedule.rows.map((r, rIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "truncate",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																	className: "font-semibold text-slate-700",
																	children: [
																		r.date.slice(0, 5),
																		" (",
																		r.day.slice(0, 3),
																		")"
																	]
																}),
																" ",
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "font-bold text-slate-950",
																	children: r.subjectName.split("/")[0].trim()
																})
															]
														}, rIdx))
													})]
												})]
											}), fields.showPhoto && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												style: { borderColor: theme.border },
												className: "w-[15mm] h-[18mm] rounded border bg-slate-50 overflow-hidden flex items-center justify-center shrink-0",
												children: student.photoDataUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: student.photoDataUrl,
													alt: student.name,
													className: "w-full h-full object-cover"
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[7px] text-slate-400 font-semibold",
													children: "ছবি"
												})
											})]
										}),
										(fields.showInstructions || fields.showClassTeacherSign || fields.showHeadTeacherSign || fields.showIssueDate) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "px-3 pb-1.5 pt-1 border-t border-slate-200 bg-slate-50/60 flex flex-wrap items-end justify-between gap-2 text-[8.5px]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-slate-600 truncate max-w-[55%]",
												children: fields.showInstructions ? "নির্দেশনা: ৩০ মিনিট পূর্বে আসন গ্রহণ করতে হবে; প্রবেশপত্র বাধ্যতামূলক।" : fields.showIssueDate ? `ইস্যু: ${issueDate}` : ""
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-end gap-4 font-semibold text-slate-800 ml-auto pt-2",
												children: [fields.showClassTeacherSign && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "border-t border-slate-700 pt-0.5 px-2",
													children: "শ্রেণি শিক্ষক"
												}), fields.showHeadTeacherSign && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "border-t border-slate-700 pt-0.5 px-2",
													children: "প্রধান শিক্ষকের স্বাক্ষর"
												})]
											})]
										})
									]
								}), idxInPage < pageStudents.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "border-t border-dashed border-slate-300" })] }, student.id);
							})
						}),
						cardsPerPage === 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-3",
							children: pageStudents.map((student) => {
								const seatInfo = seatMapByStudentId?.get(student.id);
								const classSchedule = getScheduleForClass(student.classLevel, classSchedules);
								const infoPairs = getStudentInfoPairs(student, seatInfo);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									style: {
										breakInside: "avoid",
										pageBreakInside: "avoid",
										borderColor: theme.border
									},
									className: "relative overflow-hidden rounded-xl border-2 bg-white text-slate-900 flex flex-col justify-between min-h-[126mm]",
									children: [
										fields.showMonogramLogo && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											"aria-hidden": "true",
											className: "pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.04]",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: "/assets/aistudio/3840px-Government_Seal_of_Bangladesh.svg__1__2d6f6b7f.png",
												alt: "",
												className: "w-24 h-24 object-contain"
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											style: {
												backgroundColor: theme.headerBg,
												color: theme.headerText,
												borderBottom: themeKey === "monochrome" ? "1.5px solid #0F172A" : "none"
											},
											className: "relative z-10 px-2.5 py-1.5 flex items-center justify-between gap-2",
											children: [
												fields.showMonogramLogo && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: "/assets/aistudio/3840px-Government_Seal_of_Bangladesh.svg__1__2d6f6b7f.png",
													alt: "",
													className: "h-7 w-7 rounded-full bg-white p-0.5 object-contain shrink-0"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-center flex-1 min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[10.5px] font-extrabold leading-tight truncate",
														children: schoolName
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														style: { color: theme.subText },
														className: "text-[8.5px] font-bold truncate",
														children: ["প্রবেশপত্র · ", examTitle]
													})]
												}),
												fields.showMonogramLogo && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: "/assets/aistudio/IMG_37af5b1e-49c8-43ce-b5f9-886334f0761d_f8bf63d3.png",
													alt: "",
													className: "h-7 w-7 rounded-md bg-white p-0.5 object-contain shrink-0"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative z-10 px-2.5 py-2 flex-1 flex flex-col justify-between gap-1.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-start justify-between gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "space-y-0.5 text-[9.5px] flex-1 min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center justify-between gap-2 pb-0.5 border-b border-slate-200",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "font-extrabold text-slate-950 text-[10.8px] truncate",
																children: student.name
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																style: {
																	backgroundColor: theme.rollBoxBg,
																	color: theme.rollText
																},
																className: "rounded px-2 py-0.5 text-[10px] font-black tabular-nums shrink-0",
																children: ["রোল: ", toBanglaDigit(student.roll || "—")]
															})]
														}), infoPairs.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "truncate tabular-nums",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
																className: "text-slate-600",
																children: [p.label, ": "]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: p.bold ? "font-bold text-slate-950" : "",
																children: p.value
															})]
														}, p.label))]
													}), fields.showPhoto && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														style: { borderColor: theme.border },
														className: "w-[15mm] h-[18mm] rounded border bg-slate-50 overflow-hidden flex items-center justify-center shrink-0",
														children: student.photoDataUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
															src: student.photoDataUrl,
															alt: student.name,
															className: "w-full h-full object-cover"
														}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-[7.5px] text-slate-400 font-semibold",
															children: "ছবি"
														})
													})]
												}),
												fields.showRoutine && classSchedule.rows.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "rounded border border-slate-300 overflow-hidden",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														style: { backgroundColor: theme.tableHeadBg },
														className: "px-1.5 py-0.5 border-b border-slate-300 flex items-center justify-between text-[8px] font-bold text-slate-900",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "পরীক্ষার রুটিন" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: classSchedule.examTime })]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "grid grid-cols-2 gap-x-2 gap-y-0.5 px-1.5 py-1 text-[8px] leading-tight tabular-nums",
														children: classSchedule.rows.map((r, rIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "truncate",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "font-semibold text-slate-700",
																	children: r.date.slice(0, 5)
																}),
																" ",
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "font-bold text-slate-950",
																	children: r.subjectName.split("/")[0].trim()
																})
															]
														}, rIdx))
													})]
												}),
												fields.showInstructions && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "rounded bg-slate-50 border border-slate-200 px-2 py-0.5 text-[7.8px] text-slate-700 leading-snug",
													children: "৩০ মিনিট পূর্বে আসন গ্রহণ করতে হবে। প্রবেশপত্র ছাড়া পরীক্ষা কক্ষে প্রবেশ নিষেধ।"
												})
											]
										}),
										(fields.showIssueDate || fields.showClassTeacherSign || fields.showHeadTeacherSign) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative z-10 px-2.5 pb-2 pt-3 flex items-end justify-between text-[8.2px] font-semibold text-slate-800",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-slate-500 tabular-nums",
												children: fields.showIssueDate ? issueDate : ""
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-end gap-2",
												children: [fields.showClassTeacherSign && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "border-t border-slate-700 pt-0.5 px-1.5",
													children: "শ্রেণি শিক্ষক"
												}), fields.showHeadTeacherSign && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "border-t border-slate-700 pt-0.5 px-1.5",
													children: "প্রধান শিক্ষক"
												})]
											})]
										})
									]
								}, student.id);
							})
						}),
						cardsPerPage === 5 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-col gap-1.5",
							children: pageStudents.map((student, idxInPage) => {
								const seatInfo = seatMapByStudentId?.get(student.id);
								const classSchedule = getScheduleForClass(student.classLevel, classSchedules);
								const infoPairs = getStudentInfoPairs(student, seatInfo);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									style: {
										breakInside: "avoid",
										pageBreakInside: "avoid",
										borderColor: theme.border
									},
									className: "relative overflow-hidden rounded-lg border bg-white text-slate-900",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										style: {
											backgroundColor: theme.headerBg,
											color: theme.headerText,
											borderBottom: themeKey === "monochrome" ? "1px solid #0F172A" : "none"
										},
										className: "px-2.5 py-1 flex items-center justify-between gap-2 text-[9.5px]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 min-w-0",
											children: [fields.showMonogramLogo && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: "/assets/aistudio/3840px-Government_Seal_of_Bangladesh.svg__1__2d6f6b7f.png",
												alt: "",
												className: "h-4 w-4 rounded-full bg-white p-0.2 object-contain shrink-0"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-extrabold truncate",
												children: schoolName
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												style: {
													backgroundColor: theme.badgeBg,
													color: theme.badgeText
												},
												className: "rounded px-1.5 py-0.2 text-[8.5px] font-bold",
												children: ["প্রবেশপত্র · ", examTitle]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "rounded bg-white text-slate-950 border border-slate-300 px-1.5 py-0.2 text-[9.5px] font-black tabular-nums",
												children: ["রোল: ", toBanglaDigit(student.roll || "—")]
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "px-2.5 py-1 flex items-center justify-between gap-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex-1 min-w-0 space-y-0.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-baseline gap-x-3 gap-y-0.2 text-[9px] tabular-nums",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-extrabold text-slate-950 text-[10.5px]",
													children: student.name
												}), infoPairs.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-slate-700",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
														className: "text-slate-500",
														children: [p.label, ": "]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: p.bold ? "font-bold text-slate-950" : "",
														children: p.value
													})]
												}, p.label))]
											}), fields.showRoutine && classSchedule.rows.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-[8px] text-slate-800 leading-tight truncate tabular-nums bg-slate-50 border border-slate-200 rounded px-1.5 py-0.5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
														className: "text-emerald-900",
														children: [
															"রুটিন (",
															classSchedule.examTime,
															"):"
														]
													}),
													" ",
													classSchedule.rows.map((r) => `${r.date.slice(0, 5)} ${r.subjectName.split("/")[0].trim()}`).join(" · ")
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 shrink-0",
											children: [fields.showPhoto && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												style: { borderColor: theme.border },
												className: "w-[11mm] h-[13mm] rounded border bg-slate-50 overflow-hidden flex items-center justify-center",
												children: student.photoDataUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: student.photoDataUrl,
													alt: student.name,
													className: "w-full h-full object-cover"
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[6.5px] text-slate-400",
													children: "ছবি"
												})
											}), (fields.showClassTeacherSign || fields.showHeadTeacherSign) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-right text-[7.8px] font-semibold text-slate-700 pt-5 space-y-0.5",
												children: fields.showHeadTeacherSign && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "border-t border-slate-600 pt-0.5 px-1.5 whitespace-nowrap",
													children: "প্রধান শিক্ষক"
												})
											})]
										})]
									})]
								}), idxInPage < pageStudents.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "border-t border-dashed border-slate-300" })] }, student.id);
							})
						})
					]
				}, `admit-page-${pageIdx}`);
			})
		})]
	});
};
// src/components/StudentSummaryDashboard.tsx
var StudentSummaryDashboard = ({ allStudents, filteredStudents, selectedClass, selectedSection, flnRecords = [], selectedFlnMonth = (/* @__PURE__ */ new Date()).getMonth(), onOpenFlnPage }) => {
	const [scope, setScope] = (0, import_react.useState)("class");
	const stats = (0, import_react.useMemo)(() => {
		const source = scope === "class" ? filteredStudents : allStudents;
		const total = source.length;
		const boys = source.filter((s) => s.gender === "ছাত্র").length;
		const girls = source.filter((s) => s.gender === "ছাত্রী").length;
		const boysPct = total > 0 ? Math.round(boys / total * 100) : 0;
		const girlsPct = total > 0 ? 100 - boysPct : 0;
		let flnMastered = 0;
		let flnDeveloping = 0;
		let flnRemedial = 0;
		let flnPending = 0;
		let wpmSum = 0;
		let wpmCount = 0;
		let flnPctSum = 0;
		let flnAssessed = 0;
		source.forEach((student) => {
			const rec = findStudentFlnRecord(student, flnRecords);
			const summary = summarizeStudentFlnMonth(rec, student.classLevel, selectedFlnMonth);
			if (!summary.hasData || !summary.overall) flnPending += 1;
			else {
				flnAssessed += 1;
				flnPctSum += summary.percent;
				if (summary.overall === "mastered") flnMastered += 1;
				else if (summary.overall === "developing") flnDeveloping += 1;
				else flnRemedial += 1;
				if (typeof summary.readingWpm === "number" && summary.readingWpm > 0) {
					wpmSum += summary.readingWpm;
					wpmCount += 1;
				}
			}
		});
		const avgWpm = wpmCount > 0 ? Math.round(wpmSum / wpmCount) : 0;
		const avgFlnPct = flnAssessed > 0 ? Math.round(flnPctSum / flnAssessed) : 0;
		const [flnMasteredPct, flnDevelopingPct, flnRemedialPct, flnPendingPct] = allocatePercentagesTo100([
			flnMastered,
			flnDeveloping,
			flnRemedial,
			flnPending
		]);
		return {
			total,
			boys,
			girls,
			boysPct,
			girlsPct,
			flnMastered,
			flnDeveloping,
			flnRemedial,
			flnPending,
			flnMasteredPct,
			flnDevelopingPct,
			flnRemedialPct,
			flnPendingPct,
			avgWpm,
			avgFlnPct
		};
	}, [
		allStudents,
		filteredStudents,
		flnRecords,
		scope,
		selectedFlnMonth
	]);
	const radius = 36;
	const circumference = 2 * Math.PI * radius;
	const boysStroke = stats.total > 0 ? stats.boys / stats.total * circumference : 0;
	const girlsStroke = stats.total > 0 ? stats.girls / stats.total * circumference : 0;
	const scopeLabel = scope === "all" ? `সকল শ্রেণি · ${toBanglaDigit(allStudents.length)} জন` : `${selectedClass} · ${selectedSection}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"aria-label": "শিক্ষার্থী সারসংক্ষেপ ড্যাশবোর্ড",
		className: "no-print mb-5 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3.5 mb-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-700 shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, {
							className: "h-4.5 w-4.5",
							"aria-hidden": "true"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm sm:text-base font-bold text-slate-900",
							children: "শিক্ষার্থী পরিসংখ্যান ও লিঙ্গভিত্তিক অনুপাত"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500 truncate",
							children: scopeLabel
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					role: "group",
					"aria-label": "পরিসংখ্যান পরিসর নির্বাচন",
					className: "inline-flex items-center gap-1 rounded-xl bg-slate-100 p-1 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setScope("class"),
						"aria-pressed": scope === "class",
						className: `rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${scope === "class" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"}`,
						children: [
							"নির্বাচিত শ্রেণি (",
							toBanglaDigit(filteredStudents.length),
							")"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setScope("all"),
						"aria-pressed": scope === "all",
						className: `rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${scope === "all" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"}`,
						children: [
							"সকল শ্রেণি (",
							toBanglaDigit(allStudents.length),
							")"
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 lg:grid-cols-12 gap-5 items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-100 rounded-xl bg-slate-50/70 border border-slate-200/80",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-medium text-slate-500",
									children: "মোট শিক্ষার্থী"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums",
									children: [toBanglaDigit(stats.total), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "ml-1 text-xs font-medium text-slate-500",
										children: "জন"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-xs text-slate-500 tabular-nums",
									children: [
										"বিদ্যালয়ে মোট: ",
										toBanglaDigit(allStudents.length),
										" জন"
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-medium text-slate-500",
									children: "মোট ছাত্র"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-2xl sm:text-3xl font-bold text-blue-700 tabular-nums",
									children: [toBanglaDigit(stats.boys), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "ml-1 text-xs font-medium text-slate-500",
										children: "জন"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-xs font-medium text-blue-700 tabular-nums",
									children: [
										"শতকরা হার: ",
										toBanglaDigit(stats.boysPct),
										"%"
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-medium text-slate-500",
									children: "মোট ছাত্রী"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-2xl sm:text-3xl font-bold text-emerald-700 tabular-nums",
									children: [toBanglaDigit(stats.girls), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "ml-1 text-xs font-medium text-slate-500",
										children: "জন"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-xs font-medium text-emerald-700 tabular-nums",
									children: [
										"শতকরা হার: ",
										toBanglaDigit(stats.girlsPct),
										"%"
									]
								})
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-5 flex items-center gap-4 sm:gap-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative h-24 w-24 shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
							viewBox: "0 0 100 100",
							className: "h-full w-full -rotate-90",
							role: "img",
							"aria-label": `ছাত্র ${stats.boysPct} শতাংশ এবং ছাত্রী ${stats.girlsPct} শতাংশ`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: "50",
									cy: "50",
									r: radius,
									fill: "none",
									stroke: "#e2e8f0",
									strokeWidth: "12"
								}),
								stats.total > 0 && stats.boys > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: "50",
									cy: "50",
									r: radius,
									fill: "none",
									stroke: "#2563eb",
									strokeWidth: "12",
									strokeDasharray: `${boysStroke} ${circumference}`,
									strokeDashoffset: 0
								}),
								stats.total > 0 && stats.girls > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: "50",
									cy: "50",
									r: radius,
									fill: "none",
									stroke: "#059669",
									strokeWidth: "12",
									strokeDasharray: `${girlsStroke} ${circumference}`,
									strokeDashoffset: -boysStroke
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute inset-0 flex flex-col items-center justify-center text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-base font-bold text-slate-900 leading-none tabular-nums",
								children: toBanglaDigit(stats.total)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] text-slate-500 mt-0.5",
								children: "মোট"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex-1 min-w-0 space-y-2.5",
						children: stats.total === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500",
							children: "এই পরিসরে এখনো কোনো শিক্ষার্থীর তথ্য নেই। নতুন ভর্তি বা Excel আপলোড করলে অনুপাত দেখা যাবে।"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
							viewBox: "0 0 100 8",
							preserveAspectRatio: "none",
							className: "h-2.5 w-full overflow-hidden rounded-full bg-slate-100",
							"aria-hidden": "true",
							children: [stats.boysPct > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
								x: 0,
								y: 0,
								width: stats.boysPct,
								height: 8,
								fill: "#2563eb"
							}), stats.girlsPct > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
								x: stats.boysPct,
								y: 0,
								width: stats.girlsPct,
								height: 8,
								fill: "#059669"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-2 font-medium text-slate-700",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "h-2.5 w-2.5 rounded-xs bg-blue-600 shrink-0",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ছাত্র" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-semibold text-slate-900 tabular-nums",
									children: [
										toBanglaDigit(stats.boys),
										" জন (",
										toBanglaDigit(stats.boysPct),
										"%)"
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-2 font-medium text-slate-700",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "h-2.5 w-2.5 rounded-xs bg-emerald-600 shrink-0",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ছাত্রী" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-semibold text-slate-900 tabular-nums",
									children: [
										toBanglaDigit(stats.girls),
										" জন (",
										toBanglaDigit(stats.girlsPct),
										"%)"
									]
								})]
							})]
						})] })
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 pt-4 border-t border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-800 shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpenCheck, {
							className: "h-4 w-4",
							"aria-hidden": "true"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs font-bold text-slate-800",
							children: [
								"শিক্ষার্থীদের FLN অবস্থা (",
								FLN_MONTHS[selectedFlnMonth]?.name || "চলতি মাস",
								")"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-slate-500",
							children: stats.avgWpm > 0 || stats.avgFlnPct > 0 ? `সার্বিক FLN: ${toBanglaDigit(stats.avgFlnPct)}% · গড় পঠন গতি: ${toBanglaDigit(stats.avgWpm)} শব্দ/মিনিট` : "মাসিক FLN মূল্যায়ন থেকে স্বয়ংক্রিয়ভাবে % হিসাবকৃত"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: `inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold tabular-nums ${FLN_LEVEL_META.mastered.badgeClass}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: FLN_LEVEL_META.mastered.symbol }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"অর্জিত: ",
								toBanglaDigit(stats.flnMastered),
								" জন (",
								toBanglaDigit(stats.flnMasteredPct),
								"%)"
							] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: `inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold tabular-nums ${FLN_LEVEL_META.developing.badgeClass}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: FLN_LEVEL_META.developing.symbol }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"অগ্রসরমান: ",
								toBanglaDigit(stats.flnDeveloping),
								" জন (",
								toBanglaDigit(stats.flnDevelopingPct),
								"%)"
							] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: `inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold tabular-nums ${FLN_LEVEL_META.remedial.badgeClass}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: FLN_LEVEL_META.remedial.symbol }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"সহায়তা প্রয়োজন: ",
								toBanglaDigit(stats.flnRemedial),
								" জন (",
								toBanglaDigit(stats.flnRemedialPct),
								"%)"
							] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-600 tabular-nums",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"মূল্যায়ন বাকি: ",
								toBanglaDigit(stats.flnPending),
								" জন (",
								toBanglaDigit(stats.flnPendingPct),
								"%)"
							] })
						}),
						onOpenFlnPage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onOpenFlnPage,
							className: "inline-flex items-center gap-1 rounded-lg border border-emerald-700/30 bg-emerald-50/70 px-2.5 py-1 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 whitespace-nowrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "মাসিক FLN" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
								className: "h-3.5 w-3.5",
								"aria-hidden": "true"
							})]
						})
					]
				})]
			})
		]
	});
};
// src/components/StudentFlnModal.tsx
var LEVELS = [
	"mastered",
	"developing",
	"remedial"
];
var StudentFlnModal = ({ student, flnRecord, initialMonthIndex, onClose, onSaveMonthEntry, onOpenFullFlnPage }) => {
	const [monthIndex, setMonthIndex] = (0, import_react.useState)(initialMonthIndex);
	(0, import_react.useEffect)(() => {
		setMonthIndex(initialMonthIndex);
	}, [initialMonthIndex, student?.id]);
	const classLevel = student?.classLevel || "তৃতীয় শ্রেণি";
	const indicators = (0, import_react.useMemo)(() => FLN_INDICATORS_BY_CLASS[classLevel] || FLN_INDICATORS_BY_CLASS["তৃতীয় শ্রেণি"], [classLevel]);
	const monthTarget = (0, import_react.useMemo)(() => getMonthTargetForClass(monthIndex, classLevel), [monthIndex, classLevel]);
	const existingEntry = flnRecord?.months[String(monthIndex)];
	const [readingWpm, setReadingWpm] = (0, import_react.useState)(monthTarget.readingWpmGoal);
	const [mathScore, setMathScore] = (0, import_react.useState)(68);
	const [mathScoreManual, setMathScoreManual] = (0, import_react.useState)(false);
	const [indicatorMap, setIndicatorMap] = (0, import_react.useState)({});
	const [remark, setRemark] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		if (!student) return;
		if (existingEntry) {
			setReadingWpm(existingEntry.readingWpm ?? monthTarget.readingWpmGoal);
			setMathScore(existingEntry.mathScore ?? computeSuggestedMathScore(existingEntry.indicators || {}, classLevel));
			setMathScoreManual(Boolean(existingEntry.mathScoreManual));
			setIndicatorMap({ ...existingEntry.indicators });
			setRemark(existingEntry.remark || "");
		} else {
			setReadingWpm(monthTarget.readingWpmGoal);
			const defaults = {};
			indicators.forEach((ind) => {
				defaults[ind.id] = "developing";
			});
			setIndicatorMap(defaults);
			setMathScore(computeSuggestedMathScore(defaults, classLevel));
			setMathScoreManual(false);
			setRemark("");
		}
	}, [
		student,
		monthIndex,
		existingEntry,
		indicators,
		classLevel,
		monthTarget.readingWpmGoal
	]);
	if (!student) return null;
	const previewSummary = evaluateFlnEntryOverall({
		readingWpm,
		mathScore,
		mathScoreManual,
		indicators: indicatorMap,
		remark
	}, classLevel);
	const handleIndicatorChange = (indicatorId, domain, lvl) => {
		const nextMap = {
			...indicatorMap,
			[indicatorId]: lvl
		};
		setIndicatorMap(nextMap);
		if (domain === "গণিত" && !mathScoreManual) setMathScore(computeSuggestedMathScore(nextMap, classLevel));
	};
	const handleMarkAllMastered = () => {
		const nextMap = {};
		indicators.forEach((ind) => {
			nextMap[ind.id] = "mastered";
		});
		setIndicatorMap(nextMap);
		setReadingWpm((prev) => Math.max(prev || 0, monthTarget.readingWpmGoal));
		setMathScore((prev) => mathScoreManual ? Math.max(prev || 0, 90) : computeSuggestedMathScore(nextMap, classLevel));
		if (!remark.trim()) setRemark("প্রান্তিক যোগ্যতা অর্জিত");
	};
	const handleSubmit = (e) => {
		e.preventDefault();
		onSaveMonthEntry(student, monthIndex, {
			readingWpm: Math.max(0, Number(readingWpm) || 0),
			mathScore: Math.max(0, Math.min(100, Number(mathScore) || 0)),
			mathScoreManual,
			indicators: indicatorMap,
			remark: remark.trim()
		});
		onClose();
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 backdrop-blur-xs p-4",
		role: "dialog",
		"aria-modal": "true",
		"aria-labelledby": "student-fln-modal-title",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-2xl rounded-2xl bg-white shadow-xl border border-slate-200 max-h-[92vh] flex flex-col overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-3 border-b border-slate-100 px-5 py-4 bg-slate-50/70",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800 shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpenCheck, {
							className: "h-5 w-5",
							"aria-hidden": "true"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							id: "student-fln-modal-title",
							className: "text-base sm:text-lg font-bold text-slate-900 truncate",
							children: [student.name, " — FLN মূল্যায়ন ও প্রোফাইল"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-slate-500",
							children: [
								student.classLevel,
								" · রোল: ",
								toBanglaDigit(student.roll),
								" · ",
								student.section
							]
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					"aria-label": "বন্ধ করুন",
					className: "rounded-lg p-1.5 text-slate-400 hover:bg-slate-200/70 hover:text-slate-700 shrink-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSubmit,
				className: "overflow-y-auto p-5 space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2 mb-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-bold text-slate-700",
							children: "১২ মাসের FLN অবস্থা (মাস নির্বাচন করুন)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onOpenFullFlnPage,
							className: "inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 hover:underline whitespace-nowrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "মাসিক FLN পাতায় যান" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
								className: "h-3.5 w-3.5",
								"aria-hidden": "true"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-4 sm:grid-cols-6 gap-1.5",
						children: FLN_MONTHS.map((m) => {
							const entry = flnRecord?.months[String(m.index)];
							const isSelected = monthIndex === m.index;
							const evalMonth = entry ? evaluateFlnEntryOverall(entry, classLevel) : null;
							const meta = evalMonth ? FLN_LEVEL_META[evalMonth.overall] : null;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setMonthIndex(m.index),
								className: `rounded-xl border px-2 py-1.5 text-center transition-colors ${isSelected ? "border-emerald-700 bg-[#0F2922] text-white" : "border-slate-200 bg-slate-50/70 text-slate-700 hover:bg-slate-100"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[11px] font-bold",
									children: m.short
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `text-[10px] mt-0.5 font-semibold ${isSelected ? "text-emerald-200" : meta ? meta.textClass : "text-slate-400"}`,
									children: meta ? `${meta.symbol} ${meta.shortLabel}` : "— বাকি"
								})]
							}, m.index);
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 space-y-1 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-bold text-slate-900",
								children: [FLN_MONTHS[monthIndex]?.name, " মাসের FLN লক্ষ্যমাত্রা"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-semibold text-emerald-800 tabular-nums",
								children: [
									"পঠন লক্ষ্য: ",
									toBanglaDigit(monthTarget.readingWpmGoal),
									" শব্দ/মিনিট"
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-slate-600",
							children: [
								"বাংলা: ",
								monthTarget.literacyBanglaTarget,
								" · গণিত: ",
								monthTarget.numeracyMathTarget
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-semibold text-slate-700 mb-1",
							children: "পঠন গতি (শব্দ/মিনিট - WPM)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "number",
							min: 0,
							max: 200,
							value: readingWpm,
							onChange: (e) => setReadingWpm(Number(e.target.value) || 0),
							className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold tabular-nums focus:border-emerald-700 focus:outline-none"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between mb-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-700",
								children: "গণিত সংখ্যাবোধ ও দক্ষতা (%)"
							}), mathScoreManual ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									setMathScoreManual(false);
									setMathScore(computeSuggestedMathScore(indicatorMap, classLevel));
								},
								className: "text-[11px] font-semibold text-emerald-700 hover:underline",
								children: "অটো % বসান"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] font-semibold text-emerald-700",
								children: "সূচক থেকে অটো %"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "number",
							min: 0,
							max: 100,
							value: mathScore,
							onChange: (e) => {
								setMathScoreManual(true);
								setMathScore(Math.min(100, Math.max(0, Number(e.target.value) || 0)));
							},
							className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold tabular-nums focus:border-emerald-700 focus:outline-none"
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs font-bold text-slate-800",
								children: [
									"সাক্ষরতা ও সংখ্যাজ্ঞান সূচক (",
									toBanglaDigit(previewSummary.masteredCount),
									"/",
									toBanglaDigit(previewSummary.totalIndicators),
									" অর্জিত · অটো:",
									" ",
									toBanglaDigit(previewSummary.percent),
									"%)"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleMarkAllMastered,
								className: "inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-100",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
									className: "h-3.5 w-3.5",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "সব অর্জিত করুন" })]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-2",
							children: indicators.map((ind) => {
								const current = indicatorMap[ind.id] || "developing";
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border border-slate-200 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs font-bold text-slate-900",
											children: [
												ind.domain,
												" (",
												ind.competencyCode,
												") — ",
												ind.title
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-slate-500 mt-0.5",
											children: ind.targetBenchmark
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex items-center gap-1 shrink-0",
										children: LEVELS.map((lvl) => {
											const meta = FLN_LEVEL_META[lvl];
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => handleIndicatorChange(ind.id, ind.domain, lvl),
												className: `rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition-colors whitespace-nowrap ${current === lvl ? meta.badgeClass : "border-slate-200 bg-white text-slate-500 hover:bg-slate-50"}`,
												children: [
													meta.symbol,
													" ",
													meta.shortLabel
												]
											}, lvl);
										})
									})]
								}, ind.id);
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-xs font-semibold text-slate-700 mb-1",
						children: "শিক্ষকের মন্তব্য (ঐচ্ছিক)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						value: remark,
						onChange: (e) => setRemark(e.target.value),
						placeholder: "যেমন: পঠন সাবলীল, নিয়মিত অনুশীলন প্রয়োজন...",
						className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-emerald-700 focus:outline-none"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-xs font-semibold text-slate-600 space-y-0.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								"সর্বমোট অবস্থা:",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: FLN_LEVEL_META[previewSummary.overall].textClass,
									children: [
										FLN_LEVEL_META[previewSummary.overall].symbol,
										" ",
										FLN_LEVEL_META[previewSummary.overall].label,
										" (",
										toBanglaDigit(previewSummary.percent),
										"%)"
									]
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-[11px] text-slate-500 tabular-nums",
								children: [
									"বাংলা: ",
									toBanglaDigit(previewSummary.domainPercents["বাংলা"]),
									"% · English:",
									" ",
									toBanglaDigit(previewSummary.domainPercents.English),
									"% · গণিত:",
									" ",
									toBanglaDigit(previewSummary.domainPercents["গণিত"]),
									"%"
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: onClose,
								className: "rounded-xl border border-slate-200 px-4 py-2 text-xs sm:text-sm font-medium text-slate-600 hover:bg-slate-50",
								children: "বাতিল"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								className: "rounded-xl bg-[#0F2922] px-5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-900",
								children: "FLN সংরক্ষণ করুন"
							})]
						})]
					})
				]
			})]
		})
	});
};
// src/components/StudentPasteSheet.tsx
var SHEET_FIELD_OPTIONS = [
	{
		value: "name",
		label: "শিক্ষার্থীর নাম"
	},
	{
		value: "roll",
		label: "রোল নং"
	},
	{
		value: "fatherName",
		label: "বাবার নাম"
	},
	{
		value: "motherName",
		label: "মাতার নাম"
	},
	{
		value: "classLevel",
		label: "শ্রেণি"
	},
	{
		value: "section",
		label: "শাখা"
	},
	{
		value: "gender",
		label: "লিঙ্গ (ছাত্র/ছাত্রী)"
	},
	{
		value: "religion",
		label: "ধর্ম"
	},
	{
		value: "guardianPhone",
		label: "অভিভাবকের মোবাইল"
	},
	{
		value: "dob",
		label: "জন্ম তারিখ"
	},
	{
		value: "village",
		label: "গ্রাম/ঠিকানা"
	},
	{
		value: "ignore",
		label: "বাদ দিন"
	}
];
var GRID_COLUMNS = [
	"classLevel",
	"section",
	"roll",
	"name",
	"gender",
	"religion",
	"fatherName",
	"motherName",
	"guardianPhone",
	"dob",
	"village"
];
var StudentPasteSheet = ({ defaultClass, onImportStudents, onCloseToRegister }) => {
	const initialClass = CLASS_LEVELS.includes(defaultClass) ? defaultClass : "পঞ্চম শ্রেণি";
	const [bulkClass, setBulkClass] = (0, import_react.useState)(initialClass);
	const [bulkSection, setBulkSection] = (0, import_react.useState)("প্রযোজ্য নয়");
	const [pasteInputText, setPasteInputText] = (0, import_react.useState)("");
	const [sheetNotice, setSheetNotice] = (0, import_react.useState)(null);
	const [rows, setRows] = (0, import_react.useState)(() => Array.from({ length: 8 }, (_, idx) => createEmptySheetRow(initialClass, idx)));
	const [rawPasteState, setRawPasteState] = (0, import_react.useState)(null);
	const validStudentsCount = (0, import_react.useMemo)(() => rows.filter((r) => r.name.trim().length > 0).length, [rows]);
	const applySmartMatrix = (matrix) => {
		if (!matrix.length) {
			setSheetNotice({
				type: "error",
				message: "পেস্ট করা লেখায় কোনো সারি বা তথ্য পাওয়া যায়নি। Excel থেকে কপি করে আবার চেষ্টা করুন।"
			});
			return;
		}
		const detected = detectAndMapMatrix(matrix, bulkClass);
		setRawPasteState({
			dataRows: detected.dataRows,
			mapping: detected.columnMapping,
			hasHeaderRow: detected.hasHeaderRow
		});
		if (detected.mappedRows.length > 0) {
			setRows(detected.mappedRows);
			setSheetNotice({
				type: "success",
				message: `Excel থেকে ${toBanglaDigit(detected.mappedRows.length)}টি সারি শিটে বসানো হয়েছে। কলাম ঠিক থাকলে নিচে সংরক্ষণ করুন।`
			});
		} else setSheetNotice({
			type: "error",
			message: "সারিগুলো পড়া যায়নি। অনুগ্রহ করে নিচের টেবিলে সরাসরি পেস্ট বা টাইপ করুন।"
		});
	};
	const handleSmartPasteBoxPaste = (e) => {
		const html = e.clipboardData?.getData("text/html") || "";
		const plain = e.clipboardData?.getData("text/plain") || "";
		const htmlMatrix = parseHtmlTableToMatrix(html);
		const matrix = htmlMatrix.length > 0 ? htmlMatrix : parseClipboardTextToMatrix(plain);
		if (matrix.length > 0) {
			e.preventDefault();
			setPasteInputText(plain || matrix.map((r) => r.join("	")).join("\n"));
			applySmartMatrix(matrix);
		}
	};
	const handleReadClipboardButton = async () => {
		if (typeof navigator === "undefined" || !navigator.clipboard?.readText) {
			setSheetNotice({
				type: "info",
				message: "ব্রাউজার সরাসরি ক্লিপবোর্ড পড়তে দেয়নি—উপরের পেস্ট বক্সে চেপে ধরে \"Paste\" করুন।"
			});
			return;
		}
		try {
			const clipText = await navigator.clipboard.readText();
			if (!clipText.trim()) {
				setSheetNotice({
					type: "error",
					message: "ক্লিপবোর্ডে কোনো তথ্য কপি করা নেই। আগে Excel বা Google Sheets থেকে কপি করুন।"
				});
				return;
			}
			setPasteInputText(clipText);
			const matrix = parseClipboardTextToMatrix(clipText);
			applySmartMatrix(matrix);
		} catch {
			setSheetNotice({
				type: "info",
				message: "ক্লিপবোর্ড অনুমতি মেলেনি—উপরের সাদা বক্সে ট্যাপ করে পেস্ট (Ctrl+V / Paste) করুন।"
			});
		}
	};
	const handleParseManualText = () => {
		const matrix = parseClipboardTextToMatrix(pasteInputText);
		applySmartMatrix(matrix);
	};
	const handleUpdateColumnMapping = (colIdx, nextField) => {
		if (!rawPasteState) return;
		const nextMapping = rawPasteState.mapping.map((f, idx) => idx === colIdx ? nextField : f);
		setRawPasteState({
			...rawPasteState,
			mapping: nextMapping
		});
		const remapped = applyColumnMappingToMatrix(rawPasteState.dataRows, nextMapping, bulkClass);
		setRows(remapped);
	};
	const updateCell = (rowIndex, field, value) => {
		setRows((prev) => prev.map((row, idx) => {
			if (idx !== rowIndex) return row;
			if (field === "gender") return {
				...row,
				gender: value === "ছাত্রী" ? "ছাত্রী" : "ছাত্র"
			};
			return {
				...row,
				[field]: value
			};
		}));
	};
	const handleCellPaste = (startRowIdx, startField, e) => {
		const html = e.clipboardData?.getData("text/html") || "";
		const plain = e.clipboardData?.getData("text/plain") || "";
		const htmlMatrix = parseHtmlTableToMatrix(html);
		const matrix = htmlMatrix.length > 0 ? htmlMatrix : parseClipboardTextToMatrix(plain);
		if (!(matrix.length > 1 || matrix.length === 1 && (matrix[0]?.length || 0) > 1)) return;
		e.preventDefault();
		const startColIdx = GRID_COLUMNS.indexOf(startField);
		if (startColIdx === -1) return;
		setRows((prev) => {
			const neededTotal = startRowIdx + matrix.length;
			const nextRows = [...prev];
			while (nextRows.length < neededTotal) nextRows.push(createEmptySheetRow(bulkClass, nextRows.length));
			matrix.forEach((pastedCells, rOffset) => {
				const targetRow = { ...nextRows[startRowIdx + rOffset] };
				pastedCells.forEach((rawVal, cOffset) => {
					const targetCol = GRID_COLUMNS[startColIdx + cOffset];
					if (!targetCol) return;
					const val = rawVal.normalize("NFC").trim();
					if (!val) return;
					switch (targetCol) {
						case "classLevel":
							targetRow.classLevel = normalizeClassLevel(val, bulkClass);
							break;
						case "section":
							targetRow.section = normalizeSection(val);
							break;
						case "gender":
							targetRow.gender = normalizeGender(val);
							break;
						case "religion":
							targetRow.religion = normalizeReligion(val);
							break;
						case "guardianPhone":
							targetRow.guardianPhone = normalizePhone(val);
							break;
						default: targetRow[targetCol] = val;
					}
				});
				nextRows[startRowIdx + rOffset] = targetRow;
			});
			return nextRows;
		});
		setSheetNotice({
			type: "success",
			message: `${toBanglaDigit(matrix.length)}টি সারি সরাসরি টেবিলের ঘরে পেস্ট হয়েছে।`
		});
	};
	const addEmptyRows = (count) => {
		setRows((prev) => [...prev, ...Array.from({ length: count }, (_, idx) => createEmptySheetRow(bulkClass, prev.length + idx))]);
	};
	const applyClassToAllRows = () => {
		setRows((prev) => prev.map((r) => ({
			...r,
			classLevel: bulkClass
		})));
		setSheetNotice({
			type: "info",
			message: `শিটের সব সারিতে "${bulkClass}" সেট করা হয়েছে।`
		});
	};
	const applySectionToAllRows = () => {
		setRows((prev) => prev.map((r) => ({
			...r,
			section: bulkSection
		})));
		setSheetNotice({
			type: "info",
			message: `শিটের সব সারিতে শাখা "${bulkSection}" সেট করা হয়েছে।`
		});
	};
	const clearSheet = () => {
		setPasteInputText("");
		setRawPasteState(null);
		setRows(Array.from({ length: 8 }, (_, idx) => createEmptySheetRow(bulkClass, idx)));
		setSheetNotice(null);
	};
	const handleSaveToRegister = (mode) => {
		const validRows = rows.filter((r) => r.name.trim().length > 0);
		if (validRows.length === 0) {
			setSheetNotice({
				type: "error",
				message: "সংরক্ষণ করার আগে কমপক্ষে ১ জন শিক্ষার্থীর নাম লিখুন বা পেস্ট করুন।"
			});
			return;
		}
		const stamp = Date.now();
		const readyStudents = validRows.map((r, idx) => ({
			id: `st-sheet-${stamp}-${idx}`,
			classLevel: normalizeClassLevel(r.classLevel || bulkClass, bulkClass),
			section: normalizeSection(r.section || bulkSection),
			roll: r.roll.trim() || String(idx + 1).padStart(2, "0"),
			name: r.name.normalize("NFC").trim(),
			gender: r.gender === "ছাত্রী" ? "ছাত্রী" : "ছাত্র",
			religion: normalizeReligion(r.religion || ""),
			fatherName: r.fatherName.trim() || "-",
			motherName: r.motherName.trim() || "-",
			dob: r.dob.trim() || "-",
			guardianPhone: normalizePhone(r.guardianPhone) || "-",
			village: r.village.trim() || "-"
		}));
		onImportStudents(readyStudents, mode);
		setSheetNotice({
			type: "success",
			message: `${toBanglaDigit(readyStudents.length)} জন শিক্ষার্থীর তথ্য সফলভাবে তালিকায় সংরক্ষণ হয়েছে!`
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "no-print space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-2xl border border-emerald-200 bg-white p-4 sm:p-5 space-y-4 shadow-xs",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-10 w-10 rounded-xl bg-[#102A23] text-white flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Table2, {
								className: "h-5 w-5",
								"aria-hidden": "true"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm sm:text-base font-bold text-slate-900",
							children: "Excel / Google Sheets কপি-পেস্ট শিট (ইন-অ্যাপ টেবিল)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500",
							children: "আপনার ফাইল থেকে নাম, রোল, শ্রেণি, বাবার নাম, মোবাইল কপি (Copy) করে নিচের ঘরে পেস্ট (Paste) করুন—অথবা সরাসরি টেবিলে লিখুন"
						})] })]
					}), onCloseToRegister && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onCloseToRegister,
						className: "rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100",
						children: "তালিকায় ফিরে যান"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lg:col-span-8 space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									htmlFor: "excel-smart-paste-area",
									className: "text-xs font-bold text-slate-700 flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardPaste, {
										className: "h-3.5 w-3.5 text-emerald-700",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ধাপ ১: এখানে Excel / Google Sheets থেকে কপি করা সব তথ্য পেস্ট করুন" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: handleReadClipboardButton,
									className: "inline-flex items-center gap-1.5 rounded-lg bg-[#102A23] px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-900",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardPaste, {
										className: "h-3.5 w-3.5",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ক্লিপবোর্ড থেকে পেস্ট" })]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								id: "excel-smart-paste-area",
								rows: 4,
								value: pasteInputText,
								onChange: (e) => setPasteInputText(e.target.value),
								onPaste: handleSmartPasteBoxPaste,
								placeholder: "উদাহরণ: Excel-এ ঘরগুলো সিলেক্ট করে Copy (Ctrl+C) করুন, তারপর এখানে ক্লিক/চেপে ধরে Paste (Ctrl+V) দিন। হেডার ছাড়া শুধু ডেটা দিলেও স্বয়ংক্রিয়ভাবে কলাম চিনে নেবে...",
								className: "w-full rounded-xl border border-blue-200 bg-blue-50/30 p-3 text-xs font-mono text-slate-800 placeholder:font-sans placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none"
							}),
							pasteInputText.trim() && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex justify-end",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: handleParseManualText,
									className: "inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-800 hover:bg-blue-100",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
										className: "h-3.5 w-3.5",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "টেক্সট থেকে আবার টেবিলে বসান" })]
								})
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lg:col-span-4 rounded-xl border border-slate-200 bg-slate-50/80 p-3 space-y-2.5 flex flex-col justify-between",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold text-slate-800",
								children: "ডিফল্ট শ্রেণি ও শাখা (এক ক্লিকে সব সারিতে)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										value: bulkClass,
										onChange: (e) => setBulkClass(e.target.value),
										"aria-label": "সব সারির শ্রেণি",
										className: "flex-1 h-9 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-800",
										children: CLASS_LEVELS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: c,
											children: c
										}, c))
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: applyClassToAllRows,
										className: "h-9 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-100 whitespace-nowrap",
										children: "সব সারিতে দিন"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										value: bulkSection,
										onChange: (e) => setBulkSection(e.target.value),
										"aria-label": "সব সারির শাখা",
										className: "flex-1 h-9 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-800",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "প্রযোজ্য নয়",
												children: "প্রযোজ্য নয়"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "ক শাখা",
												children: "ক শাখা"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "খ শাখা",
												children: "খ শাখা"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "গ শাখা",
												children: "গ শাখা"
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: applySectionToAllRows,
										className: "h-9 rounded-lg border border-slate-200 bg-white px-2.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap",
										children: "সব সারিতে দিন"
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-slate-500 leading-snug",
								children: "টিপস: সরাসরি নিচের যে কোনো ঘরে (যেমন শুধু নাম বা মোবাইলের ঘরে) ক্লিক করেও Excel-এর পুরো একটি কলাম পেস্ট করতে পারবেন।"
							})
						]
					})]
				}),
				rawPasteState && rawPasteState.mapping.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-amber-200 bg-amber-50/60 p-3 space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs font-bold text-amber-950",
							children: [
								"পেস্ট করা Excel কলাম মিলিয়ে নিন (",
								toBanglaDigit(rawPasteState.mapping.length),
								"টি কলাম):"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] text-amber-800",
							children: "কোনো কলাম ভুল ঘরে বসলে ড্রপডাউন থেকে সঠিক কলাম বেছে দিন"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2",
						children: rawPasteState.mapping.map((mappedField, colIdx) => {
							const sampleVal = rawPasteState.dataRows[0]?.[colIdx] || "";
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-lg border border-amber-200 bg-white p-2 space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-[10px] text-slate-500 truncate",
									children: [
										"কলাম ",
										toBanglaDigit(colIdx + 1),
										": ",
										sampleVal || "(খালি)"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: mappedField,
									onChange: (e) => handleUpdateColumnMapping(colIdx, e.target.value),
									className: "w-full h-8 rounded border border-slate-200 bg-slate-50 px-1.5 text-xs font-semibold text-slate-800",
									children: SHEET_FIELD_OPTIONS.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: opt.value,
										children: opt.label
									}, opt.value))
								})]
							}, colIdx);
						})
					})]
				}),
				sheetNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					role: "status",
					className: `rounded-xl border px-3.5 py-2.5 text-xs font-medium ${sheetNotice.type === "success" ? "border-emerald-200 bg-emerald-50 text-emerald-900" : sheetNotice.type === "error" ? "border-rose-200 bg-rose-50 text-rose-900" : "border-blue-200 bg-blue-50 text-blue-900"}`,
					children: sheetNotice.message
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-2xl border border-slate-200 bg-white p-4 space-y-3 shadow-xs",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, {
							className: "h-4 w-4 text-emerald-700",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-xs sm:text-sm font-bold text-slate-900",
							children: [
								"ধাপ ২: এডিটেবল শিক্ষার্থী শিট (",
								toBanglaDigit(validStudentsCount),
								" জন প্রস্তুত)"
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => addEmptyRows(5),
								className: "inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
									className: "h-3.5 w-3.5",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "+ ৫ সারি" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => addEmptyRows(20),
								className: "inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
									className: "h-3.5 w-3.5",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "+ ২০ সারি" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: clearSheet,
								className: "inline-flex h-8 items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 text-xs font-semibold text-rose-700 hover:bg-rose-100",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
									className: "h-3.5 w-3.5",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "টেবিল খালি করুন" })]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto rounded-xl border border-slate-300 max-h-[540px] overflow-y-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full border-collapse text-xs min-w-[1060px]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
							className: "sticky top-0 z-10 bg-slate-100 text-slate-800",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "border border-slate-300 px-2 py-2 text-center w-10",
									children: "#"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "border border-slate-300 px-2 py-2 text-left w-32",
									children: "শ্রেণি"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "border border-slate-300 px-2 py-2 text-left w-24",
									children: "শাখা"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "border border-slate-300 px-2 py-2 text-center w-16",
									children: "রোল"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "border border-slate-300 px-2 py-2 text-left min-w-[160px]",
									children: "শিক্ষার্থীর নাম *"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "border border-slate-300 px-2 py-2 text-left w-20",
									children: "লিঙ্গ"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "border border-slate-300 px-2 py-2 text-left w-24",
									children: "ধর্ম"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "border border-slate-300 px-2 py-2 text-left min-w-[140px]",
									children: "বাবার নাম"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "border border-slate-300 px-2 py-2 text-left min-w-[140px]",
									children: "মাতার নাম"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "border border-slate-300 px-2 py-2 text-left w-32",
									children: "অভিভাবকের মোবাইল"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "border border-slate-300 px-2 py-2 text-left w-28",
									children: "জন্ম তারিখ"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "border border-slate-300 px-2 py-2 text-left w-28",
									children: "গ্রাম"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "border border-slate-300 px-1.5 py-2 text-center w-10",
									children: "মুছুন"
								})
							] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: rows.map((row, rIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "hover:bg-blue-50/30",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "border border-slate-200 bg-slate-50 px-2 py-1 text-center text-[11px] font-semibold text-slate-500 tabular-nums",
									children: toBanglaDigit(rIdx + 1)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "border border-slate-200 p-0.5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										value: CLASS_LEVELS.includes(row.classLevel) ? row.classLevel : bulkClass,
										onChange: (e) => updateCell(rIdx, "classLevel", e.target.value),
										className: "w-full h-8 rounded px-1.5 bg-transparent focus:bg-white focus:outline-1 focus:outline-blue-500 text-xs",
										children: CLASS_LEVELS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: c,
											children: c
										}, c))
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "border border-slate-200 p-0.5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										value: row.section,
										onChange: (e) => updateCell(rIdx, "section", e.target.value),
										className: "w-full h-8 rounded px-1.5 bg-transparent focus:bg-white focus:outline-1 focus:outline-blue-500 text-xs",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "প্রযোজ্য নয়",
												children: "প্রযোজ্য নয়"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "ক শাখা",
												children: "ক শাখা"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "খ শাখা",
												children: "খ শাখা"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "গ শাখা",
												children: "গ শাখা"
											})
										]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "border border-slate-200 p-0.5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: row.roll,
										onChange: (e) => updateCell(rIdx, "roll", e.target.value),
										onPaste: (e) => handleCellPaste(rIdx, "roll", e),
										placeholder: "০১",
										className: "w-full h-8 rounded px-1.5 text-center bg-transparent focus:bg-white focus:outline-1 focus:outline-blue-500 tabular-nums"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "border border-slate-200 p-0.5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: row.name,
										onChange: (e) => updateCell(rIdx, "name", e.target.value),
										onPaste: (e) => handleCellPaste(rIdx, "name", e),
										placeholder: "নাম লিখুন বা পেস্ট করুন",
										className: "w-full h-8 rounded px-2 font-medium bg-transparent focus:bg-white focus:outline-1 focus:outline-blue-500"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "border border-slate-200 p-0.5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										value: row.gender,
										onChange: (e) => updateCell(rIdx, "gender", e.target.value),
										className: "w-full h-8 rounded px-1 bg-transparent focus:bg-white focus:outline-1 focus:outline-blue-500 text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "ছাত্র",
											children: "ছাত্র"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "ছাত্রী",
											children: "ছাত্রী"
										})]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "border border-slate-200 p-0.5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										value: row.religion,
										onChange: (e) => updateCell(rIdx, "religion", e.target.value),
										className: "w-full h-8 rounded px-1 bg-transparent focus:bg-white focus:outline-1 focus:outline-blue-500 text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "",
											children: "নির্বাচন"
										}), STUDENT_RELIGIONS.map((rel) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: rel,
											children: rel
										}, rel))]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "border border-slate-200 p-0.5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: row.fatherName,
										onChange: (e) => updateCell(rIdx, "fatherName", e.target.value),
										onPaste: (e) => handleCellPaste(rIdx, "fatherName", e),
										placeholder: "বাবার নাম",
										className: "w-full h-8 rounded px-2 bg-transparent focus:bg-white focus:outline-1 focus:outline-blue-500"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "border border-slate-200 p-0.5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: row.motherName,
										onChange: (e) => updateCell(rIdx, "motherName", e.target.value),
										onPaste: (e) => handleCellPaste(rIdx, "motherName", e),
										placeholder: "মাতার নাম",
										className: "w-full h-8 rounded px-2 bg-transparent focus:bg-white focus:outline-1 focus:outline-blue-500"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "border border-slate-200 p-0.5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: row.guardianPhone,
										onChange: (e) => updateCell(rIdx, "guardianPhone", e.target.value),
										onPaste: (e) => handleCellPaste(rIdx, "guardianPhone", e),
										placeholder: "017...",
										className: "w-full h-8 rounded px-2 font-mono bg-transparent focus:bg-white focus:outline-1 focus:outline-blue-500"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "border border-slate-200 p-0.5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: row.dob,
										onChange: (e) => updateCell(rIdx, "dob", e.target.value),
										onPaste: (e) => handleCellPaste(rIdx, "dob", e),
										placeholder: "১২/০৫/২০১৬",
										className: "w-full h-8 rounded px-2 bg-transparent focus:bg-white focus:outline-1 focus:outline-blue-500 tabular-nums"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "border border-slate-200 p-0.5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: row.village,
										onChange: (e) => updateCell(rIdx, "village", e.target.value),
										onPaste: (e) => handleCellPaste(rIdx, "village", e),
										placeholder: "গ্রাম",
										className: "w-full h-8 rounded px-2 bg-transparent focus:bg-white focus:outline-1 focus:outline-blue-500"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "border border-slate-200 p-0.5 text-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setRows((prev) => prev.length <= 1 ? [createEmptySheetRow(bulkClass, 0)] : prev.filter((_, i) => i !== rIdx)),
										"aria-label": "সারি মুছুন",
										className: "inline-flex h-7 w-7 items-center justify-center rounded text-slate-400 hover:bg-rose-50 hover:text-rose-600",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
									})
								})
							]
						}, row.id)) })]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-slate-600",
						children: "সংরক্ষণের পর সব শিক্ষার্থী রেজিস্টারে ও পোর্ট্রেট আইডি কার্ডে স্বয়ংক্রিয়ভাবে যুক্ত হবে।"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: validStudentsCount === 0,
							onClick: () => handleSaveToRegister("replace"),
							className: "inline-flex h-10 items-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 px-4 text-xs sm:text-sm font-semibold text-amber-800 hover:bg-amber-100 disabled:opacity-50",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"আগের তালিকা বদলে সেভ (",
								toBanglaDigit(validStudentsCount),
								")"
							] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: validStudentsCount === 0,
							onClick: () => handleSaveToRegister("append"),
							className: "inline-flex h-10 items-center gap-1.5 rounded-xl bg-emerald-700 px-4 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-800 disabled:opacity-50",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
								className: "h-4 w-4",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"তালিকায় যোগ করুন (",
								toBanglaDigit(validStudentsCount),
								" জন)"
							] })]
						})]
					})]
				})
			]
		})]
	});
};
// src/components/StudentSeatPlanStudio.tsx
var CLASS_BADGE_COLORS = {
	"প্রাক-প্রাথমিক": "bg-purple-50 border-purple-300 text-purple-900",
	"প্রথম শ্রেণি": "bg-sky-50 border-sky-300 text-sky-900",
	"দ্বিতীয় শ্রেণি": "bg-teal-50 border-teal-300 text-teal-900",
	"তৃতীয় শ্রেণি": "bg-amber-50 border-amber-300 text-amber-950",
	"চতুর্থ শ্রেণি": "bg-indigo-50 border-indigo-300 text-indigo-900",
	"পঞ্চম শ্রেণি": "bg-emerald-50 border-emerald-300 text-emerald-950"
};
var StudentSeatPlanStudio = ({ students, filteredStudents, selectedClass, profile, sheetRef, selectedIds, onChangeSelectedIds, config, onChangeConfig, seatPlan, examTitle, onChangeExamTitle, onPrint, onExportPdf, exportingPdf, onExportWord, exportingWord = false }) => {
	const schoolName = profile.school || "সরকারি প্রাথমিক বিদ্যালয়";
	const schoolAddress = `${profile.villagePost ? profile.villagePost + ", " : ""}${profile.upazila || ""}, ${profile.district || ""}`.replace(/^,\s*|,\s*$/g, "");
	const [viewType, setViewType] = (0, import_react.useState)("bench_map");
	const [benchColumns, setBenchColumns] = (0, import_react.useState)(2);
	const [examScheduleLabel, setExamScheduleLabel] = (0, import_react.useState)("সকাল ১০:০০ টা হতে");
	const [showPicker, setShowPicker] = (0, import_react.useState)(false);
	const stickerPages = (0, import_react.useMemo)(() => chunkArray(seatPlan.allAssignments, 15), [seatPlan.allAssignments]);
	const toggleSelect = (id) => {
		if (selectedIds.includes(id)) onChangeSelectedIds(selectedIds.filter((x) => x !== id));
		else onChangeSelectedIds([...selectedIds, id]);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "no-print rounded-2xl bg-white border border-stone-200 p-4 space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-10 w-10 rounded-xl bg-emerald-950 text-white flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGrid, {
								className: "h-5 w-5",
								"aria-hidden": "true"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm sm:text-base font-bold text-slate-900",
							children: "পরীক্ষার সিট প্ল্যান ও বেঞ্চ স্টিকার স্টুডিও (Seat Plan · A4)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500",
							children: "মিশ্র-শ্রেণি বা রোল ক্রমানুসারে কক্ষভিত্তিক বেঞ্চ ডায়াগ্রাম, বেঞ্চে লাগানোর স্টিকার ও নোটিশ বোর্ড তালিকা প্রিন্ট করুন"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							onExportWord && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: seatPlan.totalStudents === 0 || exportingWord,
								onClick: onExportWord,
								className: "inline-flex h-10 items-center gap-1.5 rounded-xl border border-sky-200 bg-sky-50 px-3.5 text-xs font-semibold text-sky-900 hover:bg-sky-100 disabled:opacity-50 whitespace-nowrap shrink-0",
								children: [exportingWord ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-4 w-4 text-sky-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: exportingWord ? "Word তৈরি হচ্ছে..." : "Word (.docx)" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: seatPlan.totalStudents === 0 || exportingPdf,
								onClick: onExportPdf,
								className: "inline-flex h-10 items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 disabled:opacity-50 whitespace-nowrap shrink-0",
								children: [exportingPdf ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { className: "h-4 w-4 text-emerald-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "PDF সংরক্ষণ" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: seatPlan.totalStudents === 0,
								onClick: onPrint,
								className: "inline-flex h-10 items-center gap-1.5 rounded-xl bg-emerald-900 px-4 text-xs font-semibold text-white hover:bg-emerald-950 disabled:opacity-50 whitespace-nowrap shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"সিট প্ল্যান প্রিন্ট (",
									toBanglaDigit(seatPlan.rooms.length),
									" কক্ষ)"
								] })]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex flex-wrap rounded-xl bg-slate-100 p-1 gap-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setViewType("bench_map"),
								className: `inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${viewType === "bench_map" ? "bg-white text-emerald-950 shadow-xs" : "text-slate-600 hover:text-slate-900"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid2x2, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "কক্ষভিত্তিক বেঞ্চ ডায়াগ্রাম" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setViewType("desk_stickers"),
								className: `inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${viewType === "desk_stickers" ? "bg-white text-emerald-950 shadow-xs" : "text-slate-600 hover:text-slate-900"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "বেঞ্চ স্টিকার (কাটিং শিট)" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setViewType("notice_summary"),
								className: `inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${viewType === "notice_summary" ? "bg-white text-emerald-950 shadow-xs" : "text-slate-600 hover:text-slate-900"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardList, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "কক্ষ ও রোল সারসংক্ষেপ (নোটিশ)" })]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-xs font-semibold text-emerald-900 tabular-nums",
						children: [
							"মোট পরীক্ষার্থী: ",
							toBanglaDigit(seatPlan.totalStudents),
							" জন · মোট বেঞ্চ:",
							" ",
							toBanglaDigit(seatPlan.totalBenches),
							"টি · কক্ষ:",
							" ",
							toBanglaDigit(seatPlan.rooms.length),
							"টি"
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5 text-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lg:col-span-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block font-semibold text-slate-600 mb-1",
									children: "পরীক্ষার নাম"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									list: "seat-exam-presets",
									value: examTitle,
									onChange: (e) => onChangeExamTitle(e.target.value),
									className: "w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("datalist", {
									id: "seat-exam-presets",
									children: EXAM_TITLE_PRESETS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: p }, p))
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block font-semibold text-slate-600 mb-1",
							children: "শিক্ষার্থী পরিসর"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: config.scope,
							onChange: (e) => onChangeConfig({
								...config,
								scope: e.target.value
							}),
							className: "w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-semibold",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: "all",
									children: [
										"সকল শ্রেণি (",
										toBanglaDigit(students.length),
										")"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: "filtered",
									children: [
										selectedClass,
										" (",
										toBanglaDigit(filteredStudents.length),
										")"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: "selected",
									children: [
										"বাছাইকৃত (",
										toBanglaDigit(selectedIds.length),
										")"
									]
								})
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block font-semibold text-slate-600 mb-1",
							children: "বসার ধরন"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: config.mode,
							onChange: (e) => onChangeConfig({
								...config,
								mode: e.target.value
							}),
							className: "w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-semibold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "mixed_pair",
								children: "মিশ্র শ্রেণি পাশাপাশি (প্রস্তাবিত)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "sequential",
								children: "শ্রেণি ও রোল ক্রম অনুযায়ী"
							})]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block font-semibold text-slate-600 mb-1",
							children: "প্রতি বেঞ্চে আসন"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: config.seatsPerBench,
							onChange: (e) => onChangeConfig({
								...config,
								seatsPerBench: Number(e.target.value) === 1 ? 1 : 2
							}),
							className: "w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-semibold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: 2,
								children: "২ জন (বাম ও ডান)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: 1,
								children: "১ জন (একক বেঞ্চ)"
							})]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block font-semibold text-slate-600 mb-1",
							children: "প্রতি কক্ষে বেঞ্চ"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							value: config.benchesPerRoom,
							onChange: (e) => onChangeConfig({
								...config,
								benchesPerRoom: Number(e.target.value)
							}),
							className: "w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-semibold tabular-nums",
							children: [
								8,
								10,
								12,
								15,
								18,
								20,
								24,
								30
							].map((num) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: num,
								children: [
									toBanglaDigit(num),
									"টি বেঞ্চ (",
									toBanglaDigit(num * config.seatsPerBench),
									" আসন)"
								]
							}, num))
						})] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-slate-600",
									children: "কক্ষের নাম:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: config.roomPrefix,
									onChange: (e) => onChangeConfig({
										...config,
										roomPrefix: e.target.value
									}),
									className: "w-24 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-xs"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-slate-600",
									children: "শুরু নং:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									min: 1,
									max: 999,
									value: config.roomStartNumber,
									onChange: (e) => onChangeConfig({
										...config,
										roomStartNumber: Math.max(1, Number(e.target.value) || 1)
									}),
									className: "w-16 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-xs tabular-nums"
								})]
							}),
							viewType === "bench_map" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-slate-600",
									children: "বেঞ্চের সারি:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: benchColumns,
									onChange: (e) => setBenchColumns(Number(e.target.value) === 3 ? 3 : 2),
									className: "rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: 2,
										children: "২ সারি (বাম-ডান)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: 3,
										children: "৩ সারি"
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-slate-600",
									children: "সময়:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: examScheduleLabel,
									onChange: (e) => setExamScheduleLabel(e.target.value),
									className: "w-36 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-xs"
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setShowPicker((v) => !v),
						className: "inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SquareCheckBig, { className: "h-3.5 w-3.5 text-emerald-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: showPicker ? "বাছাই প্যানেল লুকান" : "নির্দিষ্ট শিক্ষার্থী বাছাই" })]
					})]
				}),
				showPicker && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pt-3 border-t border-slate-100 space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-slate-700",
							children: "সিট প্ল্যানে নির্দিষ্ট শিক্ষার্থীদের অন্তর্ভুক্ত করতে টিক দিন:"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									onChangeSelectedIds(filteredStudents.map((s) => s.id));
									onChangeConfig({
										...config,
										scope: "selected"
									});
								},
								className: "text-emerald-800 font-semibold hover:underline",
								children: "বর্তমান শ্রেণি সব নির্বাচন"
							}), selectedIds.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => onChangeSelectedIds([]),
								className: "text-slate-500 hover:text-slate-800",
								children: "নির্বাচন মুছুন"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-52 overflow-y-auto pr-1",
						children: filteredStudents.map((st) => {
							const isPicked = selectedIds.includes(st.id);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									toggleSelect(st.id);
									onChangeConfig({
										...config,
										scope: "selected"
									});
								},
								className: `flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs text-left ${isPicked ? "border-emerald-400 bg-emerald-50/70" : "border-stone-200 bg-stone-50/60"}`,
								children: [
									isPicked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SquareCheckBig, { className: "h-4 w-4 text-emerald-700 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "h-4 w-4 text-slate-400 shrink-0" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-bold text-slate-700 tabular-nums shrink-0",
										children: [toBanglaDigit(st.roll), "."]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-slate-900 truncate flex-1",
										children: st.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] text-slate-500 shrink-0",
										children: st.classLevel
									})
								]
							}, st.id);
						})
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			ref: sheetRef,
			className: "print-only-sheet preserve-card-scale rounded-2xl bg-white border border-stone-200 p-4 sm:p-6 shadow-xs space-y-6",
			children: seatPlan.totalStudents === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "py-14 text-center text-sm text-slate-500",
				children: "সিট প্ল্যান তৈরি করার জন্য শিক্ষার্থী রেজিস্টারে শিক্ষার্থী যোগ করুন অথবা পরিসর পরিবর্তন করুন।"
			}) : viewType === "bench_map" ? seatPlan.rooms.map((room, roomIdx) => {
				const isLastRoom = roomIdx === seatPlan.rooms.length - 1;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `relative overflow-hidden ${!isLastRoom ? "print:break-after-page pb-6 border-b-2 border-dashed border-slate-300 print:border-none print:pb-0" : ""}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficialWatermark, { opacityClass: "opacity-[0.04]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative z-10 space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficialA4Letterhead, {
								schoolName,
								addressLine: schoolAddress,
								documentTitle: `পরীক্ষার আসন বিন্যাস (সিট প্ল্যান) — ${room.roomTitle}`,
								subtitle: `${examTitle} · সময়: ${examScheduleLabel} · মোট পরীক্ষার্থী: ${toBanglaDigit(room.totalStudents)} জন (${toBanglaDigit(room.benches.length)} বেঞ্চ)`,
								compact: true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50/70 px-3 py-2 text-xs",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-extrabold text-emerald-950",
										children: "কক্ষে অবস্থানরত শ্রেণি:"
									}), room.classSummaries.map((cs) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "rounded-lg border border-emerald-300 bg-white px-2.5 py-0.5 text-[11px] font-bold text-slate-800 tabular-nums",
										children: [
											cs.classLevel,
											": ",
											cs.rollRange,
											" (",
											toBanglaDigit(cs.count),
											" জন)"
										]
									}, cs.classLevel))]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-lg border border-slate-800 bg-slate-900 text-white text-center py-1.5 text-xs font-bold tracking-wide",
								children: "ব্ল্যাকবোর্ড / হোয়াইটবোর্ড ও কক্ষ পরিদর্শকের আসন (সামনের দিক)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `grid gap-2.5 ${benchColumns === 3 ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 print:grid-cols-3" : "grid-cols-1 sm:grid-cols-2 print:grid-cols-2"}`,
								children: room.benches.map((bench) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									style: {
										breakInside: "avoid",
										pageBreakInside: "avoid"
									},
									className: "rounded-xl border-2 border-slate-700 bg-white overflow-hidden",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-slate-100 border-b border-slate-300 px-2.5 py-1 flex items-center justify-between text-[11px] font-extrabold text-slate-800 tabular-nums",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["বেঞ্চ নং: ", toBanglaDigit(String(bench.benchNo).padStart(2, "0"))] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] font-semibold text-slate-500",
											children: room.roomTitle
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `grid ${config.seatsPerBench === 2 ? "grid-cols-2 divide-x divide-slate-300" : "grid-cols-1"}`,
										children: [bench.seats.map((seat) => {
											const clsStyle = CLASS_BADGE_COLORS[seat.student.classLevel] || "bg-slate-50 border-slate-300 text-slate-900";
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-2 flex flex-col justify-between min-h-[64px]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between gap-1 mb-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[9.5px] font-semibold text-slate-500",
														children: seat.seatLabel
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: `rounded border px-1.5 py-0.2 text-[9.5px] font-bold ${clsStyle}`,
														children: seat.student.classLevel
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-baseline gap-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "rounded bg-slate-900 text-white px-1.5 py-0.5 text-xs font-black tabular-nums shrink-0",
														children: toBanglaDigit(seat.student.roll || "—")
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs font-bold text-slate-950 truncate",
														children: seat.student.name
													})]
												})]
											}, seat.student.id);
										}), config.seatsPerBench === 2 && bench.seats.length === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "p-2 flex items-center justify-center text-[10px] text-slate-400 italic bg-slate-50/50",
											children: "খালি আসন"
										})]
									})]
								}, `bench-${room.roomNo}-${bench.benchNo}`))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pt-8 flex items-end justify-between gap-4 text-xs font-semibold text-slate-800",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "border-t border-slate-700 pt-1 px-4",
										children: "হল সুপার / কক্ষ পরিদর্শকের স্বাক্ষর"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "border-t border-slate-700 pt-1 px-5",
										children: "প্রধান শিক্ষকের স্বাক্ষর ও সিল"
									})
								})]
							})
						]
					})]
				}, `room-${room.roomNo}`);
			}) : viewType === "desk_stickers" ? stickerPages.map((pageStickers, pageIdx) => {
				const isLast = pageIdx === stickerPages.length - 1;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `${!isLast ? "print:break-after-page pb-4 border-b-2 border-dotted border-slate-200 print:border-none print:pb-0" : ""}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between border-b border-slate-300 pb-1.5 mb-3 text-[11px] text-slate-700",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-extrabold text-slate-950",
							children: [
								schoolName,
								" — পরীক্ষার বেঞ্চ স্টিকার (",
								examTitle,
								")"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "tabular-nums",
							children: [
								"পৃষ্ঠা ",
								toBanglaDigit(pageIdx + 1),
								" / ",
								toBanglaDigit(stickerPages.length),
								" · ১৫টি স্টিকার/পাতা"
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 print:grid-cols-3 gap-2.5",
						children: pageStickers.map((seat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: {
								breakInside: "avoid",
								pageBreakInside: "avoid"
							},
							className: "rounded-lg border-2 border-dashed border-slate-600 bg-white p-2.5 flex flex-col justify-between min-h-[44mm]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-1 border-b border-slate-200 pb-1 text-[9.5px] font-bold text-slate-600",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate",
										children: seat.roomTitle
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "shrink-0 text-emerald-900 tabular-nums",
										children: [
											"বেঞ্চ ",
											toBanglaDigit(String(seat.benchNo).padStart(2, "0")),
											" (",
											seat.seatLabel,
											")"
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "my-1.5 flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] font-bold text-slate-600",
										children: seat.student.classLevel
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-extrabold text-slate-950 line-clamp-2 leading-tight mt-0.5",
										children: seat.student.name
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-lg border-2 border-slate-900 bg-slate-900 text-white px-2.5 py-1 text-center shrink-0 tabular-nums",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block text-[8px] font-semibold text-emerald-200 leading-none",
											children: "রোল"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-base font-black leading-tight",
											children: toBanglaDigit(seat.student.roll || "—")
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "border-t border-slate-200 pt-1 flex items-center justify-between text-[8.5px] text-slate-500",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate",
										children: schoolName
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "shrink-0 font-semibold text-slate-700",
										children: examTitle
									})]
								})
							]
						}, `sticker-${seat.student.id}`))
					})]
				}, `sticker-page-${pageIdx}`);
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficialWatermark, { opacityClass: "opacity-[0.04]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative z-10 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficialA4Letterhead, {
							schoolName,
							addressLine: schoolAddress,
							documentTitle: `কক্ষভিত্তিক আসন বিন্যাস সারসংক্ষেপ — ${examTitle}`,
							subtitle: `সময়: ${examScheduleLabel} · মোট কক্ষ: ${toBanglaDigit(seatPlan.rooms.length)}টি · মোট পরীক্ষার্থী: ${toBanglaDigit(seatPlan.totalStudents)} জন`,
							compact: true
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full border-collapse border border-slate-800 text-xs sm:text-sm tabular-nums",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "bg-emerald-950 text-white",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "border border-slate-700 px-3 py-2 text-center w-28",
											children: "কক্ষ নং"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "border border-slate-700 px-3 py-2 text-left",
											children: "শ্রেণি ও রোল নম্বর বিন্যাস"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "border border-slate-700 px-3 py-2 text-center w-24",
											children: "বেঞ্চ"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "border border-slate-700 px-3 py-2 text-center w-28",
											children: "মোট পরীক্ষার্থী"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "border border-slate-700 px-3 py-2 text-center w-40",
											children: "দায়িত্বপ্রাপ্ত পরিদর্শক"
										})
									]
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: seatPlan.rooms.map((room) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "hover:bg-slate-50",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "border border-slate-400 px-3 py-2.5 text-center font-extrabold text-slate-950",
											children: room.roomTitle
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "border border-slate-400 px-3 py-2.5",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex flex-wrap gap-1.5",
												children: room.classSummaries.map((cs) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-block rounded border border-slate-300 bg-slate-50 px-2 py-0.5 text-xs font-semibold text-slate-900",
													children: [
														cs.classLevel,
														": ",
														cs.rollRange,
														" (",
														toBanglaDigit(cs.count),
														" জন)"
													]
												}, cs.classLevel))
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "border border-slate-400 px-3 py-2.5 text-center font-semibold",
											children: [toBanglaDigit(room.benches.length), "টি"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "border border-slate-400 px-3 py-2.5 text-center font-bold text-emerald-900",
											children: [toBanglaDigit(room.totalStudents), " জন"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "border border-slate-400 px-3 py-2.5 text-center text-slate-400",
											children: "____________________"
										})
									]
								}, `sum-${room.roomNo}`)) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tfoot", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "bg-slate-100 font-extrabold text-slate-950",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											colSpan: 2,
											className: "border border-slate-400 px-3 py-2 text-right",
											children: "সর্বমোট হিসাব:"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "border border-slate-400 px-3 py-2 text-center",
											children: [toBanglaDigit(seatPlan.totalBenches), "টি"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "border border-slate-400 px-3 py-2 text-center",
											children: [toBanglaDigit(seatPlan.totalStudents), " জন"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "border border-slate-400 px-3 py-2" })
									]
								}) })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-10 flex items-end justify-between text-xs font-semibold text-slate-800",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "border-t border-slate-700 pt-1 px-4",
								children: "পরীক্ষা পরিচালনা কমিটি"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "border-t border-slate-700 pt-1 px-5",
								children: "প্রধান শিক্ষকের স্বাক্ষর ও সিল"
							})]
						})
					]
				})]
			})
		})]
	});
};
// src/pages/StudentsPage.tsx
var ALL_CLASSES_OPTION = "সকল শ্রেণি";
var INITIAL_STUDENTS = [{
	id: "st-1",
	classLevel: "পঞ্চম শ্রেণি",
	section: "ক শাখা",
	roll: "০১",
	name: "আফসানা মিমি",
	gender: "ছাত্রী",
	religion: "ইসলাম",
	fatherName: "মো: জহিরুল ইসলাম",
	motherName: "নাজমা আক্তার",
	dob: "১২/০৩/২০১৫",
	guardianPhone: "01711223344",
	village: "কোলা"
}, {
	id: "st-2",
	classLevel: "পঞ্চম শ্রেণি",
	section: "ক শাখা",
	roll: "০২",
	name: "মেহেদী হাসান",
	gender: "ছাত্র",
	religion: "ইসলাম",
	fatherName: "আবদুল করিম",
	motherName: "রেহানা পারভীন",
	dob: "২৫/০৬/২০১৫",
	guardianPhone: "01812334455",
	village: "মাড়িয়ালা"
}];
function StudentsPage({ profile, onNavigate }) {
	const [students, setStudents] = useLocalStorage("students_list_v1", INITIAL_STUDENTS);
	const [flnRecords, setFlnRecords] = useLocalStorage("monthly_fln_records_v1", buildInitialFlnRecords());
	const [selectedFlnMonth, setSelectedFlnMonth] = (0, import_react.useState)(() => (/* @__PURE__ */ new Date()).getMonth());
	const [activeFlnStudent, setActiveFlnStudent] = (0, import_react.useState)(null);
	const [viewMode, setViewMode] = (0, import_react.useState)("register");
	const [selectedIdCardIds, setSelectedIdCardIds] = (0, import_react.useState)([]);
	const [examTitle, setExamTitle] = (0, import_react.useState)(EXAM_TITLE_PRESETS[2]);
	const [seatPlanConfig, setSeatPlanConfig] = (0, import_react.useState)({
		scope: "all",
		mode: "mixed_pair",
		seatsPerBench: 2,
		benchesPerRoom: 12,
		roomStartNumber: 1,
		roomPrefix: "কক্ষ নং"
	});
	const [selectedClass, setSelectedClass] = (0, import_react.useState)(() => students.length > 12 ? ALL_CLASSES_OPTION : "পঞ্চম শ্রেণি");
	const [selectedSection, setSelectedSection] = (0, import_react.useState)("সকল শাখা");
	const [selectedReligion, setSelectedReligion] = (0, import_react.useState)("সকল ধর্ম");
	const [search, setSearch] = (0, import_react.useState)("");
	const [showAddModal, setShowAddModal] = (0, import_react.useState)(false);
	const [editingStudentId, setEditingStudentId] = (0, import_react.useState)(null);
	const [initialFlnLevel, setInitialFlnLevel] = (0, import_react.useState)("");
	const [excelBusy, setExcelBusy] = (0, import_react.useState)(false);
	const [excelStatus, setExcelStatus] = (0, import_react.useState)(null);
	const [excelImportPreview, setExcelImportPreview] = (0, import_react.useState)(null);
	const restoreRef = (0, import_react.useRef)(null);
	const excelUploadRef = (0, import_react.useRef)(null);
	import_react.useEffect(() => {
		let changed = false;
		const healed = students.map((s) => {
			const nextClass = normalizeClassLevel(s.classLevel || "", "পঞ্চম শ্রেণি");
			const nextSection = normalizeSection(s.section || "");
			if (nextClass !== s.classLevel || nextSection !== s.section) {
				changed = true;
				return {
					...s,
					classLevel: nextClass,
					section: nextSection
				};
			}
			return s;
		});
		if (changed) setStudents(healed);
	}, [students, setStudents]);
	const [form, setForm] = (0, import_react.useState)({
		classLevel: "পঞ্চম শ্রেণি",
		section: "প্রযোজ্য নয়",
		roll: "",
		name: "",
		gender: "ছাত্র",
		religion: "ইসলাম",
		fatherName: "",
		motherName: "",
		dob: "",
		guardianPhone: "",
		village: "",
		bloodGroup: "",
		photoDataUrl: void 0
	});
	const filtered = (0, import_react.useMemo)(() => {
		return students.filter((s) => {
			const normClass = normalizeClassLevel(s.classLevel || "", "পঞ্চম শ্রেণি");
			const normSec = normalizeSection(s.section || "");
			const mClass = selectedClass === ALL_CLASSES_OPTION || normClass === selectedClass;
			const mSec = selectedSection === "সকল শাখা" || normSec === selectedSection;
			const mRel = selectedReligion === "সকল ধর্ম" || (selectedReligion === "অনুল্লিখিত" ? !s.religion : (s.religion || "").trim() === selectedReligion);
			const q = search.trim().toLowerCase();
			const mSearch = !q || String(s.name || "").toLowerCase().includes(q) || String(s.roll || "").toLowerCase().includes(q) || String(s.fatherName || "").toLowerCase().includes(q) || String(s.religion || "").toLowerCase().includes(q);
			return mClass && mSec && mRel && mSearch;
		});
	}, [
		students,
		selectedClass,
		selectedSection,
		selectedReligion,
		search
	]);
	const seatPlanTargetStudents = (0, import_react.useMemo)(() => {
		if (seatPlanConfig.scope === "selected") {
			const idSet = new Set(selectedIdCardIds);
			const picked = students.filter((s) => idSet.has(s.id));
			return picked.length > 0 ? picked : filtered;
		}
		if (seatPlanConfig.scope === "filtered") return filtered;
		return students;
	}, [
		seatPlanConfig.scope,
		students,
		filtered,
		selectedIdCardIds
	]);
	const generatedSeatPlan = (0, import_react.useMemo)(() => buildExamSeatPlan({
		students: seatPlanTargetStudents,
		mode: seatPlanConfig.mode,
		seatsPerBench: seatPlanConfig.seatsPerBench,
		benchesPerRoom: seatPlanConfig.benchesPerRoom,
		roomStartNumber: seatPlanConfig.roomStartNumber,
		roomPrefix: seatPlanConfig.roomPrefix
	}), [
		seatPlanTargetStudents,
		seatPlanConfig.mode,
		seatPlanConfig.seatsPerBench,
		seatPlanConfig.benchesPerRoom,
		seatPlanConfig.roomStartNumber,
		seatPlanConfig.roomPrefix
	]);
	const handleSaveStudentFln = (student, monthIndex, entry) => {
		const monthKey = String(monthIndex);
		const directId = `fln-imp-${student.id}`;
		const targetName = student.name.trim().toLowerCase();
		setFlnRecords((prev) => {
			const idx = prev.findIndex((r) => r.id === directId || r.classLevel === student.classLevel && r.studentName.trim().toLowerCase() === targetName);
			if (idx !== -1) return prev.map((rec, i) => i === idx ? {
				...rec,
				classLevel: student.classLevel,
				roll: student.roll,
				studentName: student.name,
				months: {
					...rec.months,
					[monthKey]: entry
				}
			} : rec);
			return [...prev, {
				id: directId,
				classLevel: student.classLevel,
				roll: student.roll,
				studentName: student.name,
				months: { [monthKey]: entry }
			}];
		});
		setExcelStatus({
			type: "success",
			message: `${student.name}-এর ${FLN_MONTHS[monthIndex]?.name || ""} মাসের FLN তথ্য সংরক্ষণ করা হয়েছে।`
		});
	};
	const resetStudentModalForm = () => {
		setEditingStudentId(null);
		setInitialFlnLevel("");
		setForm({
			classLevel: selectedClass === ALL_CLASSES_OPTION ? "পঞ্চম শ্রেণি" : selectedClass,
			section: "প্রযোজ্য নয়",
			roll: "",
			name: "",
			gender: "ছাত্র",
			religion: "ইসলাম",
			fatherName: "",
			motherName: "",
			dob: "",
			guardianPhone: "",
			village: "",
			bloodGroup: "",
			photoDataUrl: void 0
		});
	};
	const openEditStudentModal = (student) => {
		setEditingStudentId(student.id);
		setInitialFlnLevel("");
		setForm({
			classLevel: student.classLevel || "পঞ্চম শ্রেণি",
			section: student.section || "প্রযোজ্য নয়",
			roll: student.roll || "",
			name: student.name || "",
			gender: student.gender || "ছাত্র",
			religion: student.religion || "",
			fatherName: student.fatherName || "",
			motherName: student.motherName || "",
			dob: student.dob || "",
			guardianPhone: student.guardianPhone || "",
			village: student.village || "",
			bloodGroup: student.bloodGroup || "",
			photoDataUrl: student.photoDataUrl,
			stipendId: student.stipendId,
			sessionYear: student.sessionYear
		});
		setShowAddModal(true);
	};
	const handleAddStudent = (e) => {
		e.preventDefault();
		if (!form.name.trim()) return;
		if (editingStudentId) {
			setStudents((prev) => prev.map((st) => st.id === editingStudentId ? {
				...st,
				...form,
				roll: form.roll || st.roll
			} : st));
			setExcelStatus({
				type: "success",
				message: `${form.name}-এর শিক্ষার্থী প্রোফাইল তথ্য হালনাগাদ করা হয়েছে।`
			});
			setShowAddModal(false);
			resetStudentModalForm();
			return;
		}
		const newId = `st-${Date.now()}`;
		const resolvedRoll = form.roll || String(filtered.length + 1).padStart(2, "0");
		const createdStudent = {
			...form,
			id: newId,
			roll: resolvedRoll
		};
		setStudents((prev) => [...prev, createdStudent]);
		if (initialFlnLevel) {
			const inds = FLN_INDICATORS_BY_CLASS[createdStudent.classLevel] || FLN_INDICATORS_BY_CLASS["তৃতীয় শ্রেণি"];
			const target = getMonthTargetForClass(selectedFlnMonth, createdStudent.classLevel);
			const indMap = {};
			inds.forEach((ind) => {
				indMap[ind.id] = initialFlnLevel;
			});
			const defaultWpm = initialFlnLevel === "mastered" ? target.readingWpmGoal : initialFlnLevel === "developing" ? Math.max(10, Math.round(target.readingWpmGoal * .75)) : Math.max(5, Math.round(target.readingWpmGoal * .45));
			handleSaveStudentFln(createdStudent, selectedFlnMonth, {
				readingWpm: defaultWpm,
				mathScore: initialFlnLevel === "mastered" ? 85 : initialFlnLevel === "developing" ? 68 : 45,
				indicators: indMap,
				remark: FLN_LEVEL_META[initialFlnLevel].label
			});
		}
		setShowAddModal(false);
		resetStudentModalForm();
	};
	const handleUpdateStudentPhoto = (studentId, photoDataUrl) => {
		setStudents((prev) => prev.map((st) => st.id === studentId ? {
			...st,
			photoDataUrl
		} : st));
		setExcelStatus({
			type: "success",
			message: "শিক্ষার্থীর ছবি আইডি কার্ডের জন্য সংরক্ষণ করা হয়েছে।"
		});
	};
	const handleAddQuickIdCardStudent = (studentData) => {
		const newId = `st-${Date.now()}`;
		setStudents((prev) => [...prev, {
			...studentData,
			id: newId
		}]);
		setSelectedIdCardIds((prev) => [...prev, newId]);
		setExcelStatus({
			type: "success",
			message: `${studentData.name}-এর তথ্য ও আইডি কার্ড তৈরি হয়েছে।`
		});
	};
	const handleModalPhotoSelected = async (e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;
		try {
			const dataUrl = await resizePhotoToDataUrl(file);
			setForm((prev) => ({
				...prev,
				photoDataUrl: dataUrl
			}));
		} catch {}
	};
	const handlePromoteClass = () => {
		const idx = CLASS_LEVELS.indexOf(selectedClass);
		if (idx === -1 || idx >= CLASS_LEVELS.length - 1) return;
		const nextClass = CLASS_LEVELS[idx + 1];
		setStudents((prev) => prev.map((s) => s.classLevel === selectedClass ? {
			...s,
			classLevel: nextClass
		} : s));
		setSelectedClass(nextClass);
	};
	const handleRestore = (e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;
		const reader = new FileReader();
		reader.onerror = () => {
			setExcelStatus({
				type: "error",
				message: "JSON ব্যাকআপ ফাইলটি পড়া যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।"
			});
		};
		reader.onload = () => {
			try {
				const parsed = JSON.parse(String(reader.result));
				if (Array.isArray(parsed)) {
					setStudents(parsed);
					setExcelStatus({
						type: "success",
						message: `JSON ফাইল থেকে ${toBanglaDigit(parsed.length)} জন শিক্ষার্থীর তথ্য রিস্টোর করা হয়েছে।`
					});
				} else setExcelStatus({
					type: "error",
					message: "সঠিক JSON ব্যাকআপ ফাইল নির্বাচন করুন।"
				});
			} catch {
				setExcelStatus({
					type: "error",
					message: "JSON ফাইলটি পড়া যায়নি। সঠিক ব্যাকআপ ফাইল দিন।"
				});
			}
		};
		reader.readAsText(file);
	};
	const handleExportExcel = async (scope) => {
		const target = scope === "filtered" ? filtered : students;
		if (target.length === 0) {
			setExcelStatus({
				type: "error",
				message: scope === "filtered" ? `${selectedClass}-এ সেভ করার মতো কোনো শিক্ষার্থী নেই।` : "এক্সপোর্ট করার মতো কোনো শিক্ষার্থীর তথ্য নেই।"
			});
			return;
		}
		setExcelBusy(true);
		setExcelStatus(null);
		try {
			const fileSlug = scope === "filtered" ? `students-${selectedClass.replace(/\s+/g, "-")}.xlsx` : "all-students-list.xlsx";
			await exportStudentsToExcel(target, fileSlug);
			setExcelStatus({
				type: "success",
				message: `${toBanglaDigit(target.length)} জন শিক্ষার্থীর তথ্য Excel (.xlsx) ফাইলে সংরক্ষণ করা হয়েছে।`
			});
		} catch {
			setExcelStatus({
				type: "error",
				message: "Excel ফাইল তৈরি করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।"
			});
		} finally {
			setExcelBusy(false);
		}
	};
	const handleDownloadTemplate = async () => {
		setExcelBusy(true);
		setExcelStatus(null);
		try {
			await downloadStudentExcelTemplate(selectedClass);
			setExcelStatus({
				type: "success",
				message: "নমুনা Excel টেমপ্লেট (.xlsx) ডাউনলোড হয়েছে। এই ফরম্যাটে তথ্য পূরণ করে আপলোড করুন।"
			});
		} catch {
			setExcelStatus({
				type: "error",
				message: "নমুনা টেমপ্লেট ডাউনলোড করা যায়নি।"
			});
		} finally {
			setExcelBusy(false);
		}
	};
	const handleExcelFileSelected = async (e) => {
		const input = e.target;
		const file = input.files?.[0];
		if (!file) return;
		setExcelBusy(true);
		setExcelStatus(null);
		try {
			const parsed = await parseStudentsFromExcel(file, selectedClass === ALL_CLASSES_OPTION ? "পঞ্চম শ্রেণি" : selectedClass);
			if (parsed.length === 0) {
				setExcelStatus({
					type: "error",
					message: "নির্বাচিত Excel ফাইলে কোনো শিক্ষার্থীর নাম পাওয়া যায়নি। নমুনা ফরম্যাট দেখে কলামের নাম (\"শিক্ষার্থীর নাম\" / \"Name\") ঠিক আছে কিনা যাচাই করুন।"
				});
				return;
			}
			setExcelImportPreview({
				fileName: file.name,
				rows: parsed
			});
		} catch {
			setExcelStatus({
				type: "error",
				message: "Excel/CSV ফাইলটি পড়া যায়নি। অনুগ্রহ করে .xlsx, .xls অথবা .csv ফাইল আপলোড করুন।"
			});
		} finally {
			input.value = "";
			setExcelBusy(false);
		}
	};
	const confirmExcelImport = (mode) => {
		if (!excelImportPreview) return;
		const incoming = excelImportPreview.rows;
		if (mode === "replace") setStudents(incoming);
		else setStudents((prev) => [...prev, ...incoming]);
		const distinctClasses = Array.from(new Set(incoming.map((r) => r.classLevel)));
		if (distinctClasses.length > 1) setSelectedClass(ALL_CLASSES_OPTION);
		else if (distinctClasses[0] && CLASS_LEVELS.includes(distinctClasses[0])) setSelectedClass(distinctClasses[0]);
		setSelectedSection("সকল শাখা");
		setSearch("");
		setExcelStatus({
			type: "success",
			message: mode === "replace" ? `Excel থেকে ${toBanglaDigit(incoming.length)} জন শিক্ষার্থীর তথ্য দিয়ে তালিকা প্রতিস্থাপন করা হয়েছে।` : `Excel থেকে ${toBanglaDigit(incoming.length)} জন নতুন শিক্ষার্থী তালিকায় যোগ করা হয়েছে।`
		});
		setExcelImportPreview(null);
	};
	const handleImportFromPasteSheet = (incoming, mode) => {
		if (mode === "replace") setStudents(incoming);
		else setStudents((prev) => [...prev, ...incoming]);
		const distinctClasses = Array.from(new Set(incoming.map((r) => r.classLevel)));
		if (distinctClasses.length > 1) setSelectedClass(ALL_CLASSES_OPTION);
		else if (distinctClasses[0] && CLASS_LEVELS.includes(distinctClasses[0])) setSelectedClass(distinctClasses[0]);
		setSelectedSection("সকল শাখা");
		setSearch("");
		setViewMode("register");
		setExcelStatus({
			type: "success",
			message: mode === "replace" ? `কপি-পেস্ট শিট থেকে ${toBanglaDigit(incoming.length)} জন শিক্ষার্থীর তথ্য দিয়ে তালিকা প্রতিস্থাপন করা হয়েছে।` : `কপি-পেস্ট শিট থেকে ${toBanglaDigit(incoming.length)} জন নতুন শিক্ষার্থী তালিকায় যোগ করা হয়েছে।`
		});
	};
	const [exportingPdf, setExportingPdf] = (0, import_react.useState)(false);
	const [exportingWord, setExportingWord] = (0, import_react.useState)(false);
	const sheetRef = (0, import_react.useRef)(null);
	const idCardSheetRef = (0, import_react.useRef)(null);
	const admitCardSheetRef = (0, import_react.useRef)(null);
	const seatPlanSheetRef = (0, import_react.useRef)(null);
	const getActivePrintableTarget = () => {
		if (viewMode === "id_cards") return {
			el: idCardSheetRef.current,
			prefix: "student-id-cards"
		};
		if (viewMode === "admit_cards") return {
			el: admitCardSheetRef.current,
			prefix: "admit-cards"
		};
		if (viewMode === "seat_plan") return {
			el: seatPlanSheetRef.current,
			prefix: "seat-plan"
		};
		return {
			el: sheetRef.current,
			prefix: "students"
		};
	};
	const handleExportPdf = async () => {
		const { el, prefix } = getActivePrintableTarget();
		if (!el || exportingPdf) return;
		setExportingPdf(true);
		try {
			await exportElementToA4Pdf(el, `${prefix}-${selectedClass.replace(/\s+/g, "-")}`);
		} catch {
			setExcelStatus({
				type: "error",
				message: "PDF তৈরি করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।"
			});
			window.dispatchEvent(new CustomEvent("app-print-status", { detail: {
				state: "error",
				message: "PDF তৈরি করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।"
			} }));
		} finally {
			setExportingPdf(false);
		}
	};
	const handleExportWord = async () => {
		const { el, prefix } = getActivePrintableTarget();
		if (!el || exportingWord) return;
		setExportingWord(true);
		try {
			await smartExportWord({
				element: el,
				filename: `${prefix}-${selectedClass.replace(/\s+/g, "-")}`,
				preserveColors: viewMode !== "register"
			});
		} catch {
			setExcelStatus({
				type: "error",
				message: "MS Word (.docx) ফাইল তৈরি করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।"
			});
			window.dispatchEvent(new CustomEvent("app-print-status", { detail: {
				state: "error",
				message: "MS Word (.docx) ফাইল তৈরি করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।"
			} }));
		} finally {
			setExportingWord(false);
		}
	};
	const handlePrintActive = () => {
		const { el, prefix } = getActivePrintableTarget();
		triggerSmartPrint({
			element: el,
			filename: `${prefix}-${selectedClass.replace(/\s+/g, "-")}`
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageShell, {
		title: "শিক্ষার্থীর তথ্য, প্রবেশপত্র, সিট প্ল্যান ও আইডি কার্ড",
		subtitle: "শ্রেণিভিত্তিক শিক্ষার্থী প্রোফাইল, প্রবেশপত্র (Admit Card), পরীক্ষার সিট প্ল্যান, আইডি কার্ড, Excel সেভ/আপলোড এবং A4 প্রিন্ট",
		onNavigate,
		onPrint: handlePrintActive,
		printLabel: viewMode === "id_cards" ? "আইডি কার্ড প্রিন্ট (A4)" : viewMode === "admit_cards" ? "প্রবেশপত্র প্রিন্ট (A4)" : viewMode === "seat_plan" ? "সিট প্ল্যান প্রিন্ট (A4)" : "A4 প্রিন্ট",
		onExportPdf: handleExportPdf,
		exportingPdf,
		pdfLabel: viewMode === "id_cards" ? "আইডি কার্ড PDF" : viewMode === "admit_cards" ? "প্রবেশপত্র PDF" : viewMode === "seat_plan" ? "সিট প্ল্যান PDF" : "PDF সংরক্ষণ",
		onExportWord: handleExportWord,
		exportingWord,
		wordLabel: viewMode === "id_cards" ? "আইডি কার্ড Word (.docx)" : viewMode === "admit_cards" ? "প্রবেশপত্র Word (.docx)" : viewMode === "seat_plan" ? "সিট প্ল্যান Word (.docx)" : "Word (.docx)",
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => onNavigate("continuous_attendance"),
					className: "inline-flex h-10 items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 px-3 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 whitespace-nowrap shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListChecks, {
						className: "h-4 w-4 text-emerald-700",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "দৈনিক হাজিরা" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						resetStudentModalForm();
						setShowAddModal(true);
					},
					className: "inline-flex h-10 items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 text-xs font-semibold text-white hover:bg-emerald-700 whitespace-nowrap shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, {
						className: "h-4 w-4",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "নতুন ভর্তি" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					disabled: excelBusy,
					onClick: () => handleExportExcel(filtered.length > 0 ? "filtered" : "all"),
					className: "inline-flex h-10 items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 disabled:opacity-60 whitespace-nowrap shrink-0",
					children: [excelBusy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
						className: "h-4 w-4 animate-spin",
						"aria-hidden": "true"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, {
						className: "h-4 w-4",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Excel সেভ" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setViewMode("paste_sheet"),
					className: "inline-flex h-10 items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3 text-xs font-semibold text-indigo-900 hover:bg-indigo-100 whitespace-nowrap shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Table2, {
						className: "h-4 w-4",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Excel পেস্ট শিট" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: `inline-flex h-10 items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-3 text-xs font-semibold text-blue-800 hover:bg-blue-100 whitespace-nowrap shrink-0 cursor-pointer ${excelBusy ? "pointer-events-none opacity-60" : ""}`,
					children: [
						excelBusy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
							className: "h-4 w-4 animate-spin",
							"aria-hidden": "true"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, {
							className: "h-4 w-4",
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: excelBusy ? "পড়া হচ্ছে..." : "Excel আপলোড" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							ref: excelUploadRef,
							type: "file",
							disabled: excelBusy,
							accept: ".xlsx,.xls,.csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel,text/csv",
							onChange: handleExcelFileSelected,
							className: "sr-only"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => downloadJsonFile(students, "students-backup.json"),
					className: "inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, {
						className: "h-4 w-4",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "JSON শেয়ার" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => restoreRef.current?.click(),
					className: "inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, {
						className: "h-4 w-4",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "রিস্টোর" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					ref: restoreRef,
					type: "file",
					accept: "application/json",
					onChange: handleRestore,
					className: "hidden"
				})
			]
		}),
		children: [
			excelStatus && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				role: "status",
				className: `no-print mb-4 flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-xs sm:text-sm ${excelStatus.type === "success" ? "border-emerald-200 bg-emerald-50 text-emerald-900" : "border-rose-200 bg-rose-50 text-rose-900"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 min-w-0",
					children: [excelStatus.type === "success" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
						className: "h-4 w-4 text-emerald-600 shrink-0",
						"aria-hidden": "true"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
						className: "h-4 w-4 text-rose-600 shrink-0",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: excelStatus.message })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setExcelStatus(null),
					"aria-label": "বার্তা বন্ধ করুন",
					className: "p-1 opacity-70 hover:opacity-100 shrink-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StudentSummaryDashboard, {
				allStudents: students,
				filteredStudents: filtered,
				selectedClass,
				selectedSection,
				flnRecords,
				selectedFlnMonth,
				onOpenFlnPage: () => onNavigate("monthly_fln")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "no-print mb-5 rounded-2xl bg-white border border-slate-200 p-4 space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: selectedClass,
							onChange: (e) => setSelectedClass(e.target.value),
							"aria-label": "শ্রেণি নির্বাচন",
							className: "rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: ALL_CLASSES_OPTION,
								children: [
									"সকল শ্রেণি (",
									toBanglaDigit(students.length),
									")"
								]
							}), CLASS_LEVELS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: c,
								children: c
							}, c))]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: selectedSection,
							onChange: (e) => setSelectedSection(e.target.value),
							"aria-label": "শাখা নির্বাচন",
							className: "rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "সকল শাখা",
									children: "সকল শাখা"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "প্রযোজ্য নয়",
									children: "প্রযোজ্য নয়"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "ক শাখা",
									children: "ক শাখা"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "খ শাখা",
									children: "খ শাখা"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "গ শাখা",
									children: "গ শাখা"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: selectedReligion,
							onChange: (e) => setSelectedReligion(e.target.value),
							"aria-label": "ধর্ম নির্বাচন",
							className: "rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "সকল ধর্ম",
									children: "সকল ধর্ম"
								}),
								STUDENT_RELIGIONS.map((rel) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: rel,
									children: rel
								}, rel)),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "অনুল্লিখিত",
									children: "অনুল্লিখিত"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							value: selectedFlnMonth,
							onChange: (e) => setSelectedFlnMonth(Number(e.target.value)),
							"aria-label": "FLN মাস নির্বাচন",
							className: "rounded-xl border border-emerald-200 bg-emerald-50/70 px-3 py-2 text-sm font-medium text-emerald-950",
							children: FLN_MONTHS.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: m.index,
								children: ["FLN: ", m.name]
							}, m.index))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative flex-1 min-w-[200px]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: search,
								onChange: (e) => setSearch(e.target.value),
								placeholder: "নাম, রোল বা পিতার নাম খুঁজুন...",
								className: "w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3 py-2 text-sm"
							})]
						}),
						selectedClass !== ALL_CLASSES_OPTION && selectedClass !== "পঞ্চম শ্রেণি" && filtered.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handlePromoteClass,
							className: "inline-flex items-center gap-1.5 rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2 text-xs font-semibold text-amber-800 hover:bg-amber-100 whitespace-nowrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleArrowUp, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "শ্রেণি আপডেট (প্রমোশন)" })]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 text-xs text-slate-600",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, {
							className: "h-4 w-4 text-emerald-600 shrink-0",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Excel শীট (.xlsx / .xls / .csv) দিয়ে শিক্ষার্থীদের তথ্য সেভ ও বাল্ক আপলোড করুন" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: excelBusy,
								onClick: () => handleExportExcel("filtered"),
								className: "inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-60 whitespace-nowrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
									className: "h-3.5 w-3.5 text-emerald-600",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									selectedClass,
									" Excel সেভ (",
									toBanglaDigit(filtered.length),
									")"
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: excelBusy,
								onClick: () => handleExportExcel("all"),
								className: "inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-60 whitespace-nowrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
									className: "h-3.5 w-3.5 text-blue-600",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"সকল শ্রেণির Excel (",
									toBanglaDigit(students.length),
									")"
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: excelBusy,
								onClick: handleDownloadTemplate,
								className: "inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60 whitespace-nowrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, {
									className: "h-3.5 w-3.5 text-slate-500",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "নমুনা ফরম্যাট (.xlsx)" })]
							})
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "no-print mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white border border-slate-200 p-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-1.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setViewMode("register"),
							className: `inline-flex h-10 items-center gap-2 rounded-xl px-4 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${viewMode === "register" ? "bg-[#0F2922] text-white" : "text-slate-600 hover:bg-slate-100"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListChecks, {
								className: "h-4 w-4",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"রেজিস্টার (",
								toBanglaDigit(filtered.length),
								")"
							] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setViewMode("admit_cards"),
							className: `inline-flex h-10 items-center gap-2 rounded-xl px-4 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${viewMode === "admit_cards" ? "bg-[#0F2922] text-white" : "bg-emerald-50 text-emerald-900 border border-emerald-200 hover:bg-emerald-100"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCheck2, {
								className: "h-4 w-4",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "প্রবেশপত্র (Admit)" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setViewMode("seat_plan"),
							className: `inline-flex h-10 items-center gap-2 rounded-xl px-4 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${viewMode === "seat_plan" ? "bg-[#0F2922] text-white" : "bg-amber-50 text-amber-950 border border-amber-200 hover:bg-amber-100"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGrid, {
								className: "h-4 w-4",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "সিট প্ল্যান (Seat Plan)" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setViewMode("id_cards"),
							className: `inline-flex h-10 items-center gap-2 rounded-xl px-4 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${viewMode === "id_cards" ? "bg-[#0F2922] text-white" : "bg-slate-50 text-slate-800 border border-slate-200 hover:bg-slate-100"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, {
								className: "h-4 w-4",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "আইডি কার্ড (A4)" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setViewMode("paste_sheet"),
							className: `inline-flex h-10 items-center gap-2 rounded-xl px-4 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${viewMode === "paste_sheet" ? "bg-blue-700 text-white" : "bg-blue-50 text-blue-900 border border-blue-200 hover:bg-blue-100"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Table2, {
								className: "h-4 w-4",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Excel পেস্ট শিট" })]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs text-slate-500 px-2",
					children: "A4 মার্জিনবিহীন (০ মিমি) · সরাসরি প্রিন্ট ও PDF সেভ"
				})]
			}),
			viewMode === "paste_sheet" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StudentPasteSheet, {
				defaultClass: selectedClass,
				onImportStudents: handleImportFromPasteSheet,
				onCloseToRegister: () => setViewMode("register")
			}) : viewMode === "id_cards" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StudentIdCardStudio, {
				students,
				filteredStudents: filtered,
				selectedClass,
				profile,
				sheetRef: idCardSheetRef,
				selectedIds: selectedIdCardIds,
				onChangeSelectedIds: setSelectedIdCardIds,
				onUpdateStudentPhoto: handleUpdateStudentPhoto,
				onAddQuickStudent: handleAddQuickIdCardStudent,
				onPrint: handlePrintActive,
				onExportPdf: handleExportPdf,
				exportingPdf,
				onExportWord: handleExportWord,
				exportingWord
			}) : viewMode === "admit_cards" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StudentAdmitCardStudio, {
				students,
				filteredStudents: filtered,
				selectedClass,
				profile,
				sheetRef: admitCardSheetRef,
				selectedIds: selectedIdCardIds,
				onChangeSelectedIds: setSelectedIdCardIds,
				onUpdateStudentPhoto: handleUpdateStudentPhoto,
				seatMapByStudentId: generatedSeatPlan.seatMapByStudentId,
				examTitle,
				onChangeExamTitle: setExamTitle,
				onPrint: handlePrintActive,
				onExportPdf: handleExportPdf,
				exportingPdf,
				onExportWord: handleExportWord,
				exportingWord
			}) : viewMode === "seat_plan" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StudentSeatPlanStudio, {
				students,
				filteredStudents: filtered,
				selectedClass,
				profile,
				sheetRef: seatPlanSheetRef,
				selectedIds: selectedIdCardIds,
				onChangeSelectedIds: setSelectedIdCardIds,
				config: seatPlanConfig,
				onChangeConfig: setSeatPlanConfig,
				seatPlan: generatedSeatPlan,
				examTitle,
				onChangeExamTitle: setExamTitle,
				onPrint: handlePrintActive,
				onExportPdf: handleExportPdf,
				exportingPdf,
				onExportWord: handleExportWord,
				exportingWord
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				ref: sheetRef,
				className: "print-only-sheet rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficialA4Letterhead, {
					schoolName: profile.school,
					addressLine: `${profile.villagePost ? profile.villagePost + ", " : ""}${profile.upazila}, ${profile.district}`,
					documentTitle: `শিক্ষার্থী তালিকা, রেজিস্টার ও FLN — ${selectedClass}`,
					subtitle: `মোট শিক্ষার্থী: ${toBanglaDigit(filtered.length)} জন · FLN মাস: ${FLN_MONTHS[selectedFlnMonth]?.name || ""}`,
					compact: true
				}), filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "py-10 text-center text-sm text-slate-500",
					children: "এই শ্রেণিতে এখনো কোনো শিক্ষার্থীর তথ্য নেই। নতুন শিক্ষার্থী যোগ করতে ‘নতুন ভর্তি’, ‘Excel আপলোড’ বা ‘রিস্টোর’ বাটনে ক্লিক করুন।"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full border-collapse border border-slate-300 text-xs sm:text-sm min-w-[980px]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "bg-slate-100 text-slate-800 text-left",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "border border-slate-300 p-2 text-center",
									children: "রোল"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "border border-slate-300 p-2",
									children: "শিক্ষার্থীর নাম"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "border border-slate-300 p-2",
									children: "লিঙ্গ"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "border border-slate-300 p-2",
									children: "ধর্ম"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "border border-slate-300 p-2",
									children: "পিতা ও মাতার নাম"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "border border-slate-300 p-2",
									children: "জন্ম তারিখ"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "border border-slate-300 p-2",
									children: "মোবাইল"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "border border-slate-300 p-2",
									children: "গ্রাম"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "border border-slate-300 p-2",
									children: "FLN তথ্য"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "no-print border border-slate-300 p-2 text-center",
									children: "অ্যাকশন"
								})
							]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: filtered.map((s) => {
							const matchedFln = findStudentFlnRecord(s, flnRecords);
							const flnSummary = summarizeStudentFlnMonth(matchedFln, s.classLevel, selectedFlnMonth);
							const flnMeta = flnSummary.overall ? FLN_LEVEL_META[flnSummary.overall] : null;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "hover:bg-slate-50",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "border border-slate-300 p-2 text-center font-bold tabular-nums",
										children: toBanglaDigit(s.roll || "-")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "border border-slate-300 p-2 font-semibold",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [s.photoDataUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: s.photoDataUrl,
												alt: s.name,
												className: "h-7 w-6 rounded object-cover border border-slate-200 shrink-0"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: s.name }), selectedClass === ALL_CLASSES_OPTION && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] font-normal text-emerald-700",
												children: [s.classLevel, s.section && s.section !== "প্রযোজ্য নয়" ? ` · ${s.section}` : ""]
											})] })]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "border border-slate-300 p-2",
										children: s.gender || "ছাত্র"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "border border-slate-300 p-2 whitespace-nowrap",
										children: s.religion || "—"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "border border-slate-300 p-2 text-xs",
										children: [
											"পিতা: ",
											s.fatherName || "-",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
											"মাতা: ",
											s.motherName || "-"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "border border-slate-300 p-2 tabular-nums",
										children: toBanglaDigit(s.dob || "-")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "border border-slate-300 p-2 font-mono text-xs",
										children: s.guardianPhone || "-"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "border border-slate-300 p-2",
										children: s.village || "-"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "border border-slate-300 p-2",
										children: flnSummary.hasData && flnMeta ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center gap-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: `inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-[11px] font-bold whitespace-nowrap tabular-nums ${flnMeta.badgeClass}`,
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: flnMeta.symbol }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
															flnMeta.shortLabel,
															" (",
															toBanglaDigit(flnSummary.percent),
															"%)"
														] })]
													}), flnSummary.isFallbackMonth && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-[10px] text-slate-500",
														children: [
															"(",
															flnSummary.monthName,
															")"
														]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-[11px] text-slate-600 tabular-nums whitespace-nowrap",
													children: [
														"পঠন: ",
														toBanglaDigit(flnSummary.readingWpm ?? 0),
														" WPM · গণিত:",
														" ",
														toBanglaDigit(flnSummary.mathScore ?? 0),
														"%"
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-[10px] text-slate-500 tabular-nums",
													children: [
														"সূচক: ",
														toBanglaDigit(flnSummary.masteredCount),
														"/",
														toBanglaDigit(flnSummary.totalIndicators),
														" অর্জিত"
													]
												})
											]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] text-slate-400",
												children: "মূল্যায়ন বাকি"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setActiveFlnStudent(s),
												className: "no-print text-[11px] font-semibold text-emerald-800 hover:underline whitespace-nowrap",
												children: "+ লিখুন"
											})]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "no-print border border-slate-300 p-2 text-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "inline-flex items-center gap-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => setActiveFlnStudent(s),
													title: "এই শিক্ষার্থীর FLN তথ্য দেখুন ও আপডেট করুন",
													className: "inline-flex h-8 items-center gap-1 rounded-lg border border-blue-200 bg-blue-50 px-2 text-[11px] font-semibold text-blue-800 hover:bg-blue-100 whitespace-nowrap",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpenCheck, {
														className: "h-3.5 w-3.5",
														"aria-hidden": "true"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "FLN" })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => {
														setSelectedIdCardIds([s.id]);
														setViewMode("id_cards");
													},
													title: "এই শিক্ষার্থীর আইডি কার্ড দেখুন ও প্রিন্ট করুন",
													className: "inline-flex h-8 items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-100 whitespace-nowrap",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, {
														className: "h-3.5 w-3.5",
														"aria-hidden": "true"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "আইডি কার্ড" })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => openEditStudentModal(s),
													title: "শিক্ষার্থীর তথ্য ও ধর্ম সম্পাদনা করুন",
													"aria-label": "শিক্ষার্থীর তথ্য সম্পাদনা",
													className: "inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700 hover:bg-blue-50",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "h-3.5 w-3.5" })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setStudents((prev) => prev.filter((x) => x.id !== s.id)),
													"aria-label": "শিক্ষার্থী মুছুন",
													className: "inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:text-red-600 hover:bg-rose-50",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
												})
											]
										})
									})
								]
							}, s.id);
						}) })]
					})
				})]
			}),
			showAddModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4",
				role: "dialog",
				"aria-modal": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-md rounded-2xl bg-white p-6 shadow-xl max-h-[90vh] overflow-y-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between border-b border-slate-100 pb-3 mb-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-lg font-bold text-slate-900",
							children: editingStudentId ? "শিক্ষার্থীর তথ্য সম্পাদনা" : "নতুন শিক্ষার্থী ভর্তি"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setShowAddModal(false);
								resetStudentModalForm();
							},
							className: "p-1 text-slate-400 hover:text-slate-700",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleAddStudent,
						className: "space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-semibold text-slate-600 mb-1",
									children: "শ্রেণি"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: form.classLevel,
									onChange: (e) => setForm({
										...form,
										classLevel: e.target.value
									}),
									className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm",
									children: CLASS_LEVELS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: c,
										children: c
									}, c))
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-semibold text-slate-600 mb-1",
									children: "শাখা"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: form.section,
									onChange: (e) => setForm({
										...form,
										section: e.target.value
									}),
									className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "প্রযোজ্য নয়",
											children: "প্রযোজ্য নয়"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "ক শাখা",
											children: "ক শাখা"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "খ শাখা",
											children: "খ শাখা"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "গ শাখা",
											children: "গ শাখা"
										})
									]
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-3 gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "col-span-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs font-semibold text-slate-600 mb-1",
										children: "শিক্ষার্থীর নাম"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										required: true,
										value: form.name,
										onChange: (e) => setForm({
											...form,
											name: e.target.value
										}),
										className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-semibold text-slate-600 mb-1",
									children: "রোল"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: form.roll,
									onChange: (e) => setForm({
										...form,
										roll: e.target.value
									}),
									className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-semibold text-slate-600 mb-1",
									children: "পিতার নাম"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									required: true,
									value: form.fatherName,
									onChange: (e) => setForm({
										...form,
										fatherName: e.target.value
									}),
									className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-semibold text-slate-600 mb-1",
									children: "মাতার নাম"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									required: true,
									value: form.motherName,
									onChange: (e) => setForm({
										...form,
										motherName: e.target.value
									}),
									className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-semibold text-slate-600 mb-1",
									children: "লিঙ্গ"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: form.gender,
									onChange: (e) => setForm({
										...form,
										gender: e.target.value
									}),
									className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "ছাত্র",
										children: "ছাত্র"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "ছাত্রী",
										children: "ছাত্রী"
									})]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-semibold text-slate-600 mb-1",
									children: "ধর্ম"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: form.religion || "",
									onChange: (e) => setForm({
										...form,
										religion: e.target.value
									}),
									className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "",
										children: "নির্বাচন করুন"
									}), STUDENT_RELIGIONS.map((rel) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: rel,
										children: rel
									}, rel))]
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-semibold text-slate-600 mb-1",
									children: "জন্ম তারিখ"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									placeholder: "১২/০৫/২০১৭",
									value: form.dob,
									onChange: (e) => setForm({
										...form,
										dob: e.target.value
									}),
									className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-semibold text-slate-600 mb-1",
									children: "মোবাইল"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "tel",
									value: form.guardianPhone,
									onChange: (e) => setForm({
										...form,
										guardianPhone: e.target.value
									}),
									className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-semibold text-slate-600 mb-1",
									children: "গ্রাম/ঠিকানা"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: form.village,
									onChange: (e) => setForm({
										...form,
										village: e.target.value
									}),
									className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-semibold text-slate-600 mb-1",
									children: "রক্তের গ্রুপ (ঐচ্ছিক)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: form.bloodGroup || "",
									onChange: (e) => setForm({
										...form,
										bloodGroup: e.target.value
									}),
									className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "",
										children: "নির্বাচন করুন"
									}), [
										"A+",
										"A-",
										"B+",
										"B-",
										"O+",
										"O-",
										"AB+",
										"AB-"
									].map((bg) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: bg,
										children: bg
									}, bg))]
								})] })]
							}),
							!editingStudentId && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-xs font-semibold text-slate-600 mb-1",
								children: [
									"প্রাথমিক FLN অবস্থা (",
									FLN_MONTHS[selectedFlnMonth]?.name,
									") — ঐচ্ছিক"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: initialFlnLevel,
								onChange: (e) => setInitialFlnLevel(e.target.value),
								className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "",
										children: "পরে মূল্যায়ন করবো"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "mastered",
										children: "● অর্জিত (দক্ষ)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "developing",
										children: "◐ অগ্রসরমান (মধ্যম)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "remedial",
										children: "▲ সহায়তা প্রয়োজন"
									})
								]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-semibold text-slate-600",
									children: "আইডি কার্ডের ছবি (ঐচ্ছিক):"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-emerald-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-50",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, {
											className: "h-3.5 w-3.5",
											"aria-hidden": "true"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: form.photoDataUrl ? "ছবি যুক্ত হয়েছে ✓" : "ছবি আপলোড" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "file",
											accept: "image/*",
											onChange: handleModalPhotoSelected,
											className: "hidden"
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-end gap-2 pt-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										setShowAddModal(false);
										resetStudentModalForm();
									},
									className: "rounded-xl border border-slate-200 px-4 py-2 text-sm text-slate-600",
									children: "বাতিল"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									className: "rounded-xl bg-[#102A23] px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-900",
									children: editingStudentId ? "আপডেট করুন" : "সংরক্ষণ করুন"
								})]
							})
						]
					})]
				})
			}),
			excelImportPreview && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4",
				role: "dialog",
				"aria-modal": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-2xl rounded-2xl bg-white p-6 shadow-xl max-h-[90vh] overflow-y-auto",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-3 border-b border-slate-100 pb-3 mb-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-lg font-bold text-slate-900",
								children: "Excel থেকে শিক্ষার্থী আপলোড প্রিভিউ"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-slate-500 mt-0.5",
								children: [
									"ফাইল: ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-slate-700",
										children: excelImportPreview.fileName
									}),
									" · মোট",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-semibold text-emerald-700",
										children: [toBanglaDigit(excelImportPreview.rows.length), " জন"]
									}),
									" ",
									"শিক্ষার্থীর তথ্য পাওয়া গেছে"
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setExcelImportPreview(null),
								"aria-label": "প্রিভিউ বন্ধ করুন",
								className: "p-1 text-slate-400 hover:text-slate-700",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-x-auto rounded-xl border border-slate-200 mb-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full border-collapse text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "bg-slate-50 text-slate-700 text-left",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "border-b border-slate-200 px-3 py-2 text-center",
											children: "রোল"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "border-b border-slate-200 px-3 py-2",
											children: "নাম"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "border-b border-slate-200 px-3 py-2",
											children: "শ্রেণি ও শাখা"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "border-b border-slate-200 px-3 py-2",
											children: "লিঙ্গ"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "border-b border-slate-200 px-3 py-2",
											children: "ধর্ম"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "border-b border-slate-200 px-3 py-2",
											children: "মোবাইল"
										})
									]
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: excelImportPreview.rows.slice(0, 6).map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "border-b border-slate-100 last:border-b-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-2 text-center font-semibold tabular-nums",
											children: toBanglaDigit(row.roll)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-2 font-medium text-slate-900",
											children: row.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "px-3 py-2 text-slate-600",
											children: [
												row.classLevel,
												" (",
												row.section,
												")"
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-2 text-slate-600",
											children: row.gender
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-2 text-slate-600",
											children: row.religion || "—"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-2 font-mono text-slate-600",
											children: row.guardianPhone
										})
									]
								}, row.id)) })]
							})
						}),
						excelImportPreview.rows.length > 6 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-slate-500 mb-4",
							children: [
								"...এবং আরও ",
								toBanglaDigit(excelImportPreview.rows.length - 6),
								" জন শিক্ষার্থীর তথ্য সংযুক্ত হবে।"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-slate-100",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setExcelImportPreview(null),
									className: "rounded-xl border border-slate-200 px-4 py-2 text-xs sm:text-sm font-medium text-slate-600 hover:bg-slate-50",
									children: "বাতিল"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => confirmExcelImport("replace"),
									className: "rounded-xl border border-amber-200 bg-amber-50 px-4 py-2 text-xs sm:text-sm font-semibold text-amber-800 hover:bg-amber-100",
									children: "সকল তথ্য প্রতিস্থাপন করুন"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => confirmExcelImport("append"),
									className: "rounded-xl bg-emerald-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-700",
									children: "আগের তালিকায় যোগ করুন"
								})
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StudentFlnModal, {
				student: activeFlnStudent,
				flnRecord: activeFlnStudent ? findStudentFlnRecord(activeFlnStudent, flnRecords) : void 0,
				initialMonthIndex: selectedFlnMonth,
				onClose: () => setActiveFlnStudent(null),
				onSaveMonthEntry: handleSaveStudentFln,
				onOpenFullFlnPage: () => {
					setActiveFlnStudent(null);
					onNavigate("monthly_fln");
				}
			})
		]
	});
}
export { StudentsPage as default };
