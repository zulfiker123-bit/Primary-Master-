import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { r as require_react, t as require_jsx_runtime } from "./vendor-react-CVQ4gMeL.js";
import { D as Plus, G as FileSpreadsheet, P as ListChecks, S as Search, T as RefreshCw, Tt as ArrowRight, a as UserPlus, ct as ClipboardCheck, dt as CircleAlert, gt as CalendarOff, ht as Calendar, lt as CircleCheck, pt as Check, r as Users, w as RotateCcw } from "./vendor-ui-CEYkt3AX.js";
import { d as OfficialWatermark, g as getLocalIsoDate, n as __vitePreload, r as CLASS_LEVELS, t as useLocalStorage, u as OfficialA4Letterhead, v as toBanglaDigit } from "./index-N3Wr2xxv.js";
import { n as smartExportWord, t as PageShell } from "./PageShell-IXrDXyRz.js";
import { a as buildCaBreakdownForRatio, l as normalizeTermName, n as EVALUATION_TERMS, r as PI_LEVEL_SPECS, s as getEvaluationSchemasForClass, u as resolveSubjectDetail2026 } from "./evaluationSchema2026-DOuymXvC.js";
import { t as STUDENT_RELIGIONS } from "./types-Bij4-037.js";
import { n as exportElementToA4Pdf, t as triggerSmartPrint } from "./printHelper-CJLfO7hw.js";
import { o as normalizeClassLevel } from "./studentExcel-CANliQ7N.js";
// src/pages/ContinuousAttendancePage.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var BANGLA_MONTHS = [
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
];
var WEEKDAY_BN_SHORT = [
	"রবি",
	"সোম",
	"মঙ্গল",
	"বুধ",
	"বৃহঃ",
	"শুক্র",
	"শনি"
];
var PI_RATIO_MAP = {
	A: .9,
	B: .75,
	C: .55,
	D: .35
};
function parseRollNum(roll) {
	const map = {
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
	const norm = (roll || "").replace(/[০-৯]/g, (d) => map[d] || d);
	const n = Number.parseInt(norm, 10);
	return Number.isFinite(n) ? n : 9999;
}
function getStudentIdentityKey(s) {
	return s.id || `${normalizeClassLevel(s.classLevel)}::${s.roll}::${s.name}`;
}
function getDaysInMonth(year, monthIndex0) {
	return new Date(year, monthIndex0 + 1, 0).getDate();
}
function formatDayIso(year, monthIndex0, day) {
	return `${year}-${String(monthIndex0 + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}
function ContinuousAttendancePage({ profile, onNavigate }) {
	const [students, setStudents] = useLocalStorage("students_list_v1", []);
	const [evalRecords, setEvalRecords] = useLocalStorage("evaluation_records_v1", []);
	const [store, setStore] = useLocalStorage("continuous_attendance_records_v1", { days: {} });
	const todayIso = (0, import_react.useMemo)(() => getLocalIsoDate(), []);
	const [selectedClass, setSelectedClass] = (0, import_react.useState)("পঞ্চম শ্রেণি");
	const [selectedDate, setSelectedDate] = (0, import_react.useState)(todayIso);
	const [selectedTerm, setSelectedTerm] = (0, import_react.useState)("১ম প্রান্তিক");
	const [selectedSubject, setSelectedSubject] = (0, import_react.useState)("");
	const [activeTab, setActiveTab] = (0, import_react.useState)("daily");
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [statusBanner, setStatusBanner] = (0, import_react.useState)(null);
	const [showQuickAdd, setShowQuickAdd] = (0, import_react.useState)(false);
	const [quickStudent, setQuickStudent] = (0, import_react.useState)({
		roll: "",
		name: "",
		gender: "ছাত্র",
		religion: "ইসলাম",
		guardianPhone: ""
	});
	const [exportingPdf, setExportingPdf] = (0, import_react.useState)(false);
	const [exportingWord, setExportingWord] = (0, import_react.useState)(false);
	const [exportingExcel, setExportingExcel] = (0, import_react.useState)(false);
	const dailySheetRef = (0, import_react.useRef)(null);
	const monthlySheetRef = (0, import_react.useRef)(null);
	const classSchemas = (0, import_react.useMemo)(() => getEvaluationSchemasForClass(selectedClass), [selectedClass]);
	const effectiveSubject = (0, import_react.useMemo)(() => {
		if (selectedSubject && classSchemas.some((s) => s.name === selectedSubject)) return selectedSubject;
		return classSchemas[0]?.name || "আমার বাংলা বই";
	}, [selectedSubject, classSchemas]);
	const classStudents = (0, import_react.useMemo)(() => {
		const q = searchQuery.trim().toLowerCase();
		return students.filter((s) => normalizeClassLevel(s.classLevel || "", "পঞ্চম শ্রেণি") === selectedClass).filter((s) => {
			if (!q) return true;
			return s.name.toLowerCase().includes(q) || (s.roll || "").toLowerCase().includes(q);
		}).sort((a, b) => parseRollNum(a.roll) - parseRollNum(b.roll));
	}, [
		students,
		selectedClass,
		searchQuery
	]);
	const allClassStudents = (0, import_react.useMemo)(() => {
		return students.filter((s) => normalizeClassLevel(s.classLevel || "", "পঞ্চম শ্রেণি") === selectedClass).sort((a, b) => parseRollNum(a.roll) - parseRollNum(b.roll));
	}, [students, selectedClass]);
	const dayKey = `${selectedClass}::${selectedDate}`;
	const currentDayRecord = (store?.days || {})[dayKey];
	const [selectedYear, selectedMonth0] = (0, import_react.useMemo)(() => {
		const parts = selectedDate.split("-");
		const y = Number.parseInt(parts[0] || "2026", 10) || 2026;
		const m = (Number.parseInt(parts[1] || "1", 10) || 1) - 1;
		return [y, Math.max(0, Math.min(11, m))];
	}, [selectedDate]);
	const daysInSelectedMonth = (0, import_react.useMemo)(() => getDaysInMonth(selectedYear, selectedMonth0), [selectedYear, selectedMonth0]);
	const dayNumbers = (0, import_react.useMemo)(() => Array.from({ length: daysInSelectedMonth }, (_, i) => i + 1), [daysInSelectedMonth]);
	const dailySummary = (0, import_react.useMemo)(() => {
		let present = 0;
		let absent = 0;
		let leave = 0;
		let unmarked = 0;
		let piAssessed = 0;
		const entries = currentDayRecord?.entries || {};
		allClassStudents.forEach((st) => {
			const k = getStudentIdentityKey(st);
			const entry = entries[k];
			if (!entry) {
				unmarked += 1;
				return;
			}
			if (entry.status === "P") present += 1;
			else if (entry.status === "A") absent += 1;
			else if (entry.status === "L") leave += 1;
			if (entry.pi) piAssessed += 1;
		});
		const total = allClassStudents.length;
		const rate = total > 0 ? Math.round(present / total * 100) : 0;
		return {
			total,
			present,
			absent,
			leave,
			unmarked,
			piAssessed,
			rate
		};
	}, [allClassStudents, currentDayRecord]);
	const updateStudentEntry = (studentKey, patch) => {
		setStore((prev) => {
			const prevDays = prev?.days || {};
			const prevDay = prevDays[dayKey] || {
				date: selectedDate,
				classLevel: selectedClass,
				entries: {}
			};
			const prevEntry = prevDay.entries?.[studentKey] || { status: "P" };
			const nextEntry = {
				...prevEntry,
				...patch,
				subject: patch.subject ?? prevEntry.subject ?? effectiveSubject
			};
			return {
				...prev,
				days: {
					...prevDays,
					[dayKey]: {
						...prevDay,
						isHoliday: false,
						entries: {
							...prevDay.entries || {},
							[studentKey]: nextEntry
						}
					}
				}
			};
		});
	};
	const markAllStatus = (status) => {
		if (allClassStudents.length === 0) return;
		setStore((prev) => {
			const prevDays = prev?.days || {};
			const prevDay = prevDays[dayKey] || {
				date: selectedDate,
				classLevel: selectedClass,
				entries: {}
			};
			const nextEntries = { ...prevDay.entries || {} };
			allClassStudents.forEach((st) => {
				const k = getStudentIdentityKey(st);
				nextEntries[k] = {
					...nextEntries[k] || {},
					status,
					subject: effectiveSubject
				};
			});
			return {
				...prev,
				days: {
					...prevDays,
					[dayKey]: {
						...prevDay,
						isHoliday: false,
						entries: nextEntries
					}
				}
			};
		});
		setStatusBanner(`${selectedClass}-এর সকল শিক্ষার্থীর (${toBanglaDigit(allClassStudents.length)} জন) হাজিরা "${status === "P" ? "উপস্থিত" : status === "A" ? "অনুপস্থিত" : "ছুটি"}" হিসেবে সংরক্ষণ করা হয়েছে।`);
	};
	const toggleHolidayDay = () => {
		setStore((prev) => {
			const prevDays = prev?.days || {};
			const prevDay = prevDays[dayKey] || {
				date: selectedDate,
				classLevel: selectedClass,
				entries: {}
			};
			const nextHoliday = !prevDay.isHoliday;
			return {
				...prev,
				days: {
					...prevDays,
					[dayKey]: {
						...prevDay,
						isHoliday: nextHoliday,
						holidayTitle: nextHoliday ? "সরকারি / বিদ্যালয় ছুটি" : void 0
					}
				}
			};
		});
	};
	const clearCurrentDay = () => {
		setStore((prev) => {
			const nextDays = { ...prev?.days || {} };
			delete nextDays[dayKey];
			return {
				...prev,
				days: nextDays
			};
		});
		setStatusBanner("আজকের নির্বাচিত তারিখের হাজিরা মুছে ফেলা হয়েছে।");
	};
	const handleQuickAddStudent = (e) => {
		e.preventDefault();
		if (!quickStudent.name.trim()) return;
		const nextRoll = quickStudent.roll.trim() || toBanglaDigit(String(allClassStudents.length + 1).padStart(2, "0"));
		const newStudent = {
			id: `st-${Date.now()}`,
			classLevel: selectedClass,
			section: "প্রযোজ্য নয়",
			roll: nextRoll,
			name: quickStudent.name.trim(),
			gender: quickStudent.gender,
			religion: quickStudent.religion,
			fatherName: "-",
			motherName: "-",
			dob: "-",
			guardianPhone: quickStudent.guardianPhone.trim() || "-",
			village: "-"
		};
		setStudents((prev) => [...prev, newStudent]);
		setQuickStudent({
			roll: "",
			name: "",
			gender: "ছাত্র",
			religion: "ইসলাম",
			guardianPhone: ""
		});
		setShowQuickAdd(false);
		setStatusBanner(`${newStudent.name}-কে ${selectedClass} তালিকায় যুক্ত করা হয়েছে।`);
	};
	const monthlyStats = (0, import_react.useMemo)(() => {
		const safeDays = store?.days || {};
		const monthPrefix = `${selectedYear}-${String(selectedMonth0 + 1).padStart(2, "0")}-`;
		const activeMonthDays = dayNumbers.filter((d) => {
			const iso = `${monthPrefix}${String(d).padStart(2, "0")}`;
			const rec = safeDays[`${selectedClass}::${iso}`];
			return rec && !rec.isHoliday && Object.keys(rec.entries || {}).length > 0;
		});
		const rows = allClassStudents.map((st) => {
			const k = getStudentIdentityKey(st);
			let present = 0;
			let absent = 0;
			let leave = 0;
			const piCounts = {
				A: 0,
				B: 0,
				C: 0,
				D: 0
			};
			const dayStatuses = {};
			dayNumbers.forEach((d) => {
				const iso = `${monthPrefix}${String(d).padStart(2, "0")}`;
				const rec = safeDays[`${selectedClass}::${iso}`];
				const entry = rec && !rec.isHoliday ? rec.entries?.[k] : void 0;
				dayStatuses[d] = entry;
				if (entry) {
					if (entry.status === "P") present += 1;
					else if (entry.status === "A") absent += 1;
					else if (entry.status === "L") leave += 1;
					if (entry.pi) piCounts[entry.pi] += 1;
				}
			});
			const workingDays = Math.max(activeMonthDays.length, present + absent + leave);
			const pct = workingDays > 0 ? Math.round(present / workingDays * 100) : 0;
			const totalPi = piCounts.A + piCounts.B + piCounts.C + piCounts.D;
			let avgPi = null;
			if (totalPi > 0) {
				const weighted = (piCounts.A * 4 + piCounts.B * 3 + piCounts.C * 2 + piCounts.D * 1) / totalPi;
				avgPi = weighted >= 3.5 ? "A" : weighted >= 2.5 ? "B" : weighted >= 1.5 ? "C" : "D";
			}
			return {
				student: st,
				studentKey: k,
				dayStatuses,
				workingDays,
				present,
				absent,
				leave,
				pct,
				meets85: workingDays > 0 && pct >= 85,
				piCounts,
				avgPi
			};
		});
		return {
			workingDaysCount: activeMonthDays.length,
			rows
		};
	}, [
		allClassStudents,
		dayNumbers,
		selectedClass,
		selectedMonth0,
		selectedYear,
		store?.days
	]);
	const handleSyncToEvaluation = (includePiMarks) => {
		if (allClassStudents.length === 0) {
			setStatusBanner("সিঙ্ক করার জন্য নির্বাচিত শ্রেণিতে শিক্ষার্থী থাকতে হবে।");
			return;
		}
		const safeDays = store?.days || {};
		const activeDayRecords = Object.keys(safeDays).filter((k) => k.startsWith(`${selectedClass}::`)).map((k) => safeDays[k]).filter((r) => r && !r.isHoliday && Object.keys(r.entries || {}).length > 0);
		if (activeDayRecords.length === 0) {
			setStatusBanner("সিঙ্ক করার মতো কোনো উপস্থিতি রেকর্ড এখনো সংরক্ষিত হয়নি।");
			return;
		}
		const schema = classSchemas.find((s) => s.name === effectiveSubject) || classSchemas[0];
		setEvalRecords((prev) => {
			const next = [...prev];
			const normalizedTerm = normalizeTermName(selectedTerm);
			allClassStudents.forEach((st) => {
				const sk = getStudentIdentityKey(st);
				let present = 0;
				let piWeighted = 0;
				let piTotal = 0;
				activeDayRecords.forEach((rec) => {
					const entry = rec.entries[sk];
					if (entry?.status === "P") present += 1;
					if (entry?.pi) {
						piWeighted += PI_RATIO_MAP[entry.pi];
						piTotal += 1;
					}
				});
				const totalWorkingDays = activeDayRecords.length;
				const idx = next.findIndex((r) => normalizeClassLevel(r.classLevel) === selectedClass && normalizeTermName(r.term) === normalizedTerm && (r.roll.trim() === st.roll.trim() || r.studentName.trim() === st.name.trim()));
				const piRatio = piTotal > 0 ? piWeighted / piTotal : null;
				if (idx >= 0) {
					const existing = next[idx];
					const updatedDetails = { ...existing.subjectDetails || {} };
					if (includePiMarks && piRatio !== null && schema) {
						const curDetail = resolveSubjectDetail2026(existing, schema);
						const built = buildCaBreakdownForRatio(schema, piRatio);
						updatedDetails[schema.name] = {
							...curDetail,
							continuousMarks: built.continuousMarks,
							caBreakdown: built.caBreakdown,
							piRemark: `দৈনিক গড় PI (${Math.round(piRatio * 100)}%) থেকে সিঙ্ককৃত`
						};
					}
					next[idx] = {
						...existing,
						attendanceDays: present,
						totalWorkingDays,
						subjectDetails: updatedDetails
					};
				} else {
					const updatedDetails = {};
					if (includePiMarks && piRatio !== null && schema) {
						const built = buildCaBreakdownForRatio(schema, piRatio);
						updatedDetails[schema.name] = {
							continuousMarks: built.continuousMarks,
							caBreakdown: built.caBreakdown,
							summativeMarks: 0,
							piRemark: `দৈনিক গড় PI থেকে সিঙ্ককৃত`
						};
					}
					next.push({
						id: `ev-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
						classLevel: selectedClass,
						term: normalizedTerm,
						roll: st.roll,
						studentName: st.name,
						bangla: 0,
						english: 0,
						math: 0,
						science: 0,
						bgs: 0,
						religion: 0,
						attendanceDays: present,
						totalWorkingDays,
						personalQualities: {
							activity: "ক",
							discipline: "ক",
							behavior: "ক"
						},
						subjectDetails: updatedDetails
					});
				}
			});
			return next;
		});
		setStatusBanner(includePiMarks ? `${selectedClass} (${selectedTerm}) মূল্যায়ন রেকর্ডে মোট ${toBanglaDigit(activeDayRecords.length)} কার্যদিবসের উপস্থিতি ও "${effectiveSubject}"-এর PI ধারাবাহিক নম্বর সিঙ্ক করা হয়েছে।` : `${selectedClass} (${selectedTerm}) মূল্যায়ন রেকর্ডে মোট ${toBanglaDigit(activeDayRecords.length)} কার্যদিবসের উপস্থিতি সিঙ্ক করা হয়েছে।`);
	};
	const getActiveElement = () => activeTab === "daily" ? dailySheetRef.current : monthlySheetRef.current;
	const activeFilename = activeTab === "daily" ? `daily-attendance-ca-${selectedClass}-${selectedDate}`.replace(/\s+/g, "-") : `monthly-attendance-register-${selectedClass}-${selectedYear}-${selectedMonth0 + 1}`.replace(/\s+/g, "-");
	const handleExportPdf = async () => {
		const el = getActiveElement();
		if (!el || exportingPdf) return;
		setExportingPdf(true);
		try {
			await exportElementToA4Pdf(el, activeFilename, { orientation: activeTab === "monthly" ? "landscape" : "portrait" });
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
		const el = getActiveElement();
		if (!el || exportingWord) return;
		setExportingWord(true);
		try {
			await smartExportWord({
				element: el,
				filename: activeFilename,
				orientation: activeTab === "monthly" ? "landscape" : "portrait"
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
	const handleExportExcel = async () => {
		if (allClassStudents.length === 0 || exportingExcel) return;
		setExportingExcel(true);
		try {
			const XLSX = await __vitePreload(() => import("./xlsx-C_QdPfoU.js"), []);
			const rows = monthlyStats.rows.map((r) => {
				const rowObj = {
					"রোল": r.student.roll,
					"শিক্ষার্থীর নাম": r.student.name,
					"শাখা": r.student.section
				};
				dayNumbers.forEach((d) => {
					const entry = r.dayStatuses[d];
					rowObj[toBanglaDigit(d)] = entry ? entry.pi ? `${entry.status}(${entry.pi})` : entry.status : "-";
				});
				rowObj["মোট কার্যদিবস"] = r.workingDays;
				rowObj["উপস্থিত (P)"] = r.present;
				rowObj["অনুপস্থিত (A)"] = r.absent;
				rowObj["ছুটি (L)"] = r.leave;
				rowObj["উপস্থিতির হার (%)"] = `${r.pct}%`;
				rowObj["৮৫% যাচাই"] = r.meets85 ? "উত্তীর্ণ" : "সহায়তা প্রয়োজন";
				rowObj["গড় PI"] = r.avgPi || "-";
				return rowObj;
			});
			const ws = XLSX.utils.json_to_sheet(rows);
			const wb = XLSX.utils.book_new();
			XLSX.utils.book_append_sheet(wb, ws, "Attendance_CA");
			XLSX.writeFile(wb, `attendance-ca-${selectedClass}-${selectedYear}-${selectedMonth0 + 1}.xlsx`.replace(/\s+/g, "-"));
			setStatusBanner("মাসিক হাজিরা ও ধারাবাহিক মূল্যায়ন Excel (.xlsx) ডাউনলোড হয়েছে।");
		} catch {
			setStatusBanner("Excel ফাইল তৈরি করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।");
		} finally {
			setExportingExcel(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageShell, {
		title: "শ্রেণিভিত্তিক ধারাবাহিক মূল্যায়ন হাজিরা",
		subtitle: "দৈনিক উপস্থিতি, বিষয়ভিত্তিক পারদর্শিতার সূচক (PI), বাড়ির কাজ ও মাসিক ৮৫% উপস্থিতি যাচাই খাতা",
		onNavigate,
		onPrint: () => triggerSmartPrint({
			element: getActiveElement(),
			filename: activeFilename,
			orientation: activeTab === "monthly" ? "landscape" : "portrait"
		}),
		printLabel: activeTab === "daily" ? "দৈনিক শীট প্রিন্ট" : "মাসিক খাতা প্রিন্ট",
		onExportPdf: handleExportPdf,
		exportingPdf,
		onExportWord: handleExportWord,
		exportingWord,
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				disabled: allClassStudents.length === 0 || exportingExcel,
				onClick: () => void handleExportExcel(),
				className: "inline-flex h-10 items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 disabled:opacity-50 whitespace-nowrap shrink-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, {
					className: "h-4 w-4 text-emerald-700",
					"aria-hidden": "true"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Excel (.xlsx)" })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => onNavigate("evaluation"),
				className: "inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "মূল্যায়ন রেজিস্টার" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
					className: "h-3.5 w-3.5",
					"aria-hidden": "true"
				})]
			})]
		}),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "no-print mb-5 rounded-2xl border border-stone-200 bg-white p-4 sm:p-5 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-3.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex flex-wrap gap-1.5 rounded-xl bg-stone-100 p-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setActiveTab("daily"),
								className: `inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${activeTab === "daily" ? "bg-[#0F2922] text-white" : "text-slate-700 hover:bg-white/70"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardCheck, {
									className: "h-4 w-4",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "দৈনিক হাজিরা ও PI মূল্যায়ন" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setActiveTab("monthly"),
								className: `inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${activeTab === "monthly" ? "bg-[#0F2922] text-white" : "text-slate-700 hover:bg-white/70"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListChecks, {
									className: "h-4 w-4",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "মাসিক হাজিরা খাতা (৮৫% যাচাই)" })]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-600 tabular-nums",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: selectedClass }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									children: "·"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"মোট শিক্ষার্থী: ",
									toBanglaDigit(allClassStudents.length),
									" জন"
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									children: "·"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-emerald-800",
									children: [
										"উপস্থিতির হার: ",
										toBanglaDigit(dailySummary.rate),
										"%"
									]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-600 mb-1",
								children: "শ্রেণি"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: selectedClass,
								onChange: (e) => {
									setSelectedClass(e.target.value);
									setStatusBanner(null);
								},
								className: "w-full h-10 rounded-xl border border-stone-200 bg-stone-50 px-3 text-xs sm:text-sm font-semibold text-slate-900",
								children: CLASS_LEVELS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: c,
									children: c
								}, c))
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-600 mb-1",
								children: "তারিখ / মাস নির্বাচন"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "date",
								value: selectedDate,
								onChange: (e) => {
									if (e.target.value) setSelectedDate(e.target.value);
								},
								className: "w-full h-10 rounded-xl border border-stone-200 bg-stone-50 px-3 text-xs sm:text-sm font-semibold text-slate-900 tabular-nums"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-600 mb-1",
								children: "প্রান্তিক"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: selectedTerm,
								onChange: (e) => setSelectedTerm(e.target.value),
								className: "w-full h-10 rounded-xl border border-stone-200 bg-stone-50 px-3 text-xs sm:text-sm font-semibold text-slate-900",
								children: EVALUATION_TERMS.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: t,
									children: t
								}, t))
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-600 mb-1",
								children: "মূল্যায়নের বিষয়"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: effectiveSubject,
								onChange: (e) => setSelectedSubject(e.target.value),
								className: "w-full h-10 rounded-xl border border-stone-200 bg-stone-50 px-3 text-xs sm:text-sm font-semibold text-slate-900",
								children: classSchemas.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: s.name,
									children: s.name
								}, s.id))
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-600 mb-1",
								children: "রোল বা নাম খুঁজুন"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
									className: "h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: searchQuery,
									onChange: (e) => setSearchQuery(e.target.value),
									placeholder: "নাম / রোল...",
									className: "w-full h-10 rounded-xl border border-stone-200 bg-stone-50 pl-9 pr-3 text-xs sm:text-sm"
								})]
							})] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-stone-100",
						children: [activeTab === "daily" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => markAllStatus("P"),
									disabled: allClassStudents.length === 0,
									className: "inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-800 disabled:opacity-50 whitespace-nowrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
										className: "h-4 w-4",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "সবাই উপস্থিত (P)" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: toggleHolidayDay,
									className: `inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${currentDayRecord?.isHoliday ? "border-amber-600 bg-amber-100 text-amber-950" : "border-stone-200 bg-white text-slate-700 hover:bg-stone-50"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarOff, {
										className: "h-4 w-4",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: currentDayRecord?.isHoliday ? "ছুটির দিন সক্রিয় (বাতিল করুন)" : "আজ ছুটি / বন্ধ চিহ্নিত করুন" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: clearCurrentDay,
									className: "inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-rose-50 hover:text-rose-800 whitespace-nowrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {
										className: "h-3.5 w-3.5",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "আজকের তথ্য মুছুন" })]
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => handleSyncToEvaluation(false),
								className: "inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#0F2922] px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-950 whitespace-nowrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
									className: "h-4 w-4 text-emerald-300",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "উপস্থিতি মূল্যায়ন রেকর্ডে সিঙ্ক করুন" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => handleSyncToEvaluation(true),
								className: "inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-emerald-700 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-950 hover:bg-emerald-100 whitespace-nowrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardCheck, {
									className: "h-4 w-4 text-emerald-700",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"উপস্থিতি + PI নম্বর সিঙ্ক (",
									effectiveSubject,
									")"
								] })]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setShowQuickAdd((v) => !v),
							className: "inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-stone-100 whitespace-nowrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, {
								className: "h-4 w-4 text-emerald-700",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "দ্রুত শিক্ষার্থী যোগ" })]
						})]
					}),
					showQuickAdd && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleQuickAddStudent,
						className: "rounded-xl border border-emerald-200 bg-emerald-50/40 p-3.5 grid grid-cols-1 sm:grid-cols-6 gap-2.5 items-end",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-[11px] font-semibold text-slate-700 mb-1",
								children: "রোল"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: quickStudent.roll,
								onChange: (e) => setQuickStudent({
									...quickStudent,
									roll: e.target.value
								}),
								placeholder: "০১",
								className: "w-full h-9 rounded-lg border border-stone-200 bg-white px-2.5 text-xs"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sm:col-span-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[11px] font-semibold text-slate-700 mb-1",
									children: "শিক্ষার্থীর নাম *"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									required: true,
									value: quickStudent.name,
									onChange: (e) => setQuickStudent({
										...quickStudent,
										name: e.target.value
									}),
									placeholder: "শিক্ষার্থীর পূর্ণ নাম",
									className: "w-full h-9 rounded-lg border border-stone-200 bg-white px-2.5 text-xs"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-[11px] font-semibold text-slate-700 mb-1",
								children: "লিঙ্গ"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: quickStudent.gender,
								onChange: (e) => setQuickStudent({
									...quickStudent,
									gender: e.target.value
								}),
								className: "w-full h-9 rounded-lg border border-stone-200 bg-white px-2 text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "ছাত্র",
									children: "ছাত্র"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "ছাত্রী",
									children: "ছাত্রী"
								})]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-[11px] font-semibold text-slate-700 mb-1",
								children: "ধর্ম"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: quickStudent.religion,
								onChange: (e) => setQuickStudent({
									...quickStudent,
									religion: e.target.value
								}),
								className: "w-full h-9 rounded-lg border border-stone-200 bg-white px-2 text-xs",
								children: STUDENT_RELIGIONS.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: r,
									children: r
								}, r))
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "submit",
								className: "inline-flex h-9 items-center justify-center gap-1 rounded-lg bg-emerald-700 px-3 text-xs font-semibold text-white hover:bg-emerald-800",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
									className: "h-3.5 w-3.5",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "যুক্ত করুন" })]
							})
						]
					})
				]
			}),
			statusBanner && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				role: "status",
				className: "no-print mb-4 flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs sm:text-sm font-medium text-emerald-950",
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
					children: "বন্ধ করুন"
				})]
			}),
			activeTab === "daily" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "no-print grid grid-cols-2 sm:grid-cols-5 gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-stone-200 bg-white p-3.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-500",
									children: "মোট শিক্ষার্থী"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xl font-bold text-slate-900 tabular-nums mt-0.5",
									children: [toBanglaDigit(dailySummary.total), " জন"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-stone-200 bg-white p-3.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-500",
									children: "উপস্থিত (P)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xl font-bold text-emerald-800 tabular-nums mt-0.5",
									children: [toBanglaDigit(dailySummary.present), " জন"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-stone-200 bg-white p-3.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-500",
									children: "অনুপস্থিত (A)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xl font-bold text-rose-700 tabular-nums mt-0.5",
									children: [toBanglaDigit(dailySummary.absent), " জন"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-stone-200 bg-white p-3.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-500",
									children: "ছুটি (L)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xl font-bold text-amber-700 tabular-nums mt-0.5",
									children: [toBanglaDigit(dailySummary.leave), " জন"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-stone-200 bg-white p-3.5 col-span-2 sm:col-span-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-500",
									children: "দৈনিক PI যাচাই"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xl font-bold text-sky-800 tabular-nums mt-0.5",
									children: [
										toBanglaDigit(dailySummary.piAssessed),
										" / ",
										toBanglaDigit(dailySummary.total)
									]
								})]
							})
						]
					}),
					currentDayRecord?.isHoliday && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "no-print rounded-2xl border border-amber-300 bg-amber-50 p-4 flex items-center gap-3 text-sm font-semibold text-amber-950",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarOff, {
							className: "h-5 w-5 text-amber-700 shrink-0",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"এই তারিখটি (",
							toBanglaDigit(selectedDate),
							") ছুটি / বিদ্যালয় বন্ধ হিসেবে চিহ্নিত আছে। পুনরায় হাজিরা নিতে \"আজ ছুটি বাতিল করুন\" বাটনে চাপ দিন অথবা যেকোনো শিক্ষার্থীর উপস্থিতি নির্বাচন করুন।"
						] })]
					}),
					allClassStudents.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-stone-200 bg-white p-8 text-center space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, {
								className: "h-9 w-9 text-slate-400 mx-auto",
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "text-base font-bold text-slate-900",
								children: [selectedClass, "-তে এখনো কোনো শিক্ষার্থী যুক্ত নেই"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs sm:text-sm text-slate-600 max-w-md mx-auto",
								children: "উপরের \"দ্রুত শিক্ষার্থী যোগ\" বাটন থেকে অথবা শিক্ষার্থী প্রোফাইল / Excel আপলোডের মাধ্যমে শিক্ষার্থী যুক্ত করুন।"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap justify-center gap-2 pt-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setShowQuickAdd(true),
									className: "inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
										className: "h-4 w-4",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "এখনই শিক্ষার্থী যোগ করুন" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => onNavigate("students"),
									className: "inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-stone-100",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "শিক্ষার্থী প্রোফাইল খুলুন" })
								})]
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-3 no-print",
						children: classStudents.map((st) => {
							const k = getStudentIdentityKey(st);
							const entry = currentDayRecord?.entries?.[k];
							const curStatus = entry?.status;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "rounded-2xl border border-stone-200 bg-white p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 lg:w-64 shrink-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 text-xs text-slate-500 tabular-nums",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-bold text-emerald-900",
														children: ["রোল ", toBanglaDigit(st.roll)]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														"aria-hidden": "true",
														children: "·"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: st.gender }),
													st.religion && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														"aria-hidden": "true",
														children: "·"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: st.religion })] })
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "text-sm sm:text-base font-bold text-slate-900 truncate mt-0.5",
												children: st.name
											}),
											st.guardianPhone && st.guardianPhone !== "-" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] text-slate-500 tabular-nums mt-0.5",
												children: ["অভিভাবক: ", st.guardianPhone]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex flex-wrap items-center gap-1.5",
										children: [
											{
												code: "P",
												label: "উপস্থিত",
												active: "bg-emerald-700 text-white border-emerald-700"
											},
											{
												code: "A",
												label: "অনুপস্থিত",
												active: "bg-rose-700 text-white border-rose-700"
											},
											{
												code: "L",
												label: "ছুটি",
												active: "bg-amber-600 text-white border-amber-600"
											}
										].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => updateStudentEntry(k, { status: opt.code }),
											className: `min-h-[40px] rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${curStatus === opt.code ? opt.active : "border-stone-200 bg-stone-50 text-slate-700 hover:bg-stone-100"}`,
											children: [
												opt.label,
												" (",
												opt.code,
												")"
											]
										}, opt.code))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-1.5",
										children: [PI_LEVEL_SPECS.map((pi) => {
											const isPiActive = entry?.pi === pi.key;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												title: pi.title,
												onClick: () => updateStudentEntry(k, {
													status: curStatus || "P",
													pi: isPiActive ? void 0 : pi.key
												}),
												className: `min-h-[38px] rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${isPiActive ? pi.activeClass : "border-stone-200 bg-white text-slate-700 hover:bg-stone-50"}`,
												children: [
													pi.indicatorSymbol,
													" ",
													pi.key
												]
											}, pi.key);
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => updateStudentEntry(k, {
												status: curStatus || "P",
												homeworkDone: !entry?.homeworkDone
											}),
											className: `min-h-[38px] inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${entry?.homeworkDone ? "border-sky-700 bg-sky-700 text-white" : "border-stone-200 bg-white text-slate-700 hover:bg-stone-50"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
												className: "h-3.5 w-3.5",
												"aria-hidden": "true"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "বাড়ির কাজ" })]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "lg:w-44 shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: entry?.note || "",
											onChange: (e) => updateStudentEntry(k, {
												status: curStatus || "P",
												note: e.target.value
											}),
											placeholder: "মন্তব্য (ঐচ্ছিক)",
											className: "w-full h-9 rounded-lg border border-stone-200 bg-stone-50 px-2.5 text-xs"
										})
									})
								]
							}, k);
						})
					}),
					allClassStudents.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						ref: dailySheetRef,
						className: "a4-paper-sheet relative rounded-2xl border border-stone-200 bg-white p-5 sm:p-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficialWatermark, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficialA4Letterhead, {
								schoolName: profile.school || "৮২ নং কোলা সরকারি প্রাথমিক বিদ্যালয়",
								addressLine: `${profile.villagePost ? `${profile.villagePost}, ` : ""}${profile.upazila || "আশাশুনি"}, ${profile.district || "সাতক্ষীরা"}`,
								documentTitle: `দৈনিক হাজিরা ও ধারাবাহিক মূল্যায়ন শীট — ${selectedClass}`,
								subtitle: `তারিখ: ${toBanglaDigit(selectedDate)} · প্রান্তিক: ${selectedTerm} · বিষয়: ${effectiveSubject}`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 overflow-x-auto",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
									className: "w-full border-collapse text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "bg-stone-100 text-slate-900",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "border border-slate-300 px-2 py-2 text-center w-14",
												children: "রোল"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "border border-slate-300 px-2.5 py-2 text-left",
												children: "শিক্ষার্থীর নাম"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "border border-slate-300 px-2 py-2 text-center w-24",
												children: "উপস্থিতি"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "border border-slate-300 px-2 py-2 text-center w-28",
												children: "পারদর্শিতার সূচক (PI)"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "border border-slate-300 px-2 py-2 text-center w-24",
												children: "বাড়ির কাজ"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "border border-slate-300 px-2.5 py-2 text-left",
												children: "মূল্যায়ন মন্তব্য"
											})
										]
									}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: allClassStudents.map((st) => {
										const k = getStudentIdentityKey(st);
										const entry = currentDayRecord?.entries?.[k];
										const statusLabel = entry?.status === "P" ? "উপস্থিত (P)" : entry?.status === "A" ? "অনুপস্থিত (A)" : entry?.status === "L" ? "ছুটি (L)" : "—";
										const piSpec = entry?.pi ? PI_LEVEL_SPECS.find((p) => p.key === entry.pi) : null;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "border border-slate-300 px-2 py-1.5 text-center font-bold tabular-nums",
												children: toBanglaDigit(st.roll)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "border border-slate-300 px-2.5 py-1.5 font-semibold",
												children: st.name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "border border-slate-300 px-2 py-1.5 text-center",
												children: statusLabel
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "border border-slate-300 px-2 py-1.5 text-center",
												children: piSpec ? `${piSpec.indicatorSymbol} ${piSpec.shortLabel}` : "—"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "border border-slate-300 px-2 py-1.5 text-center",
												children: entry?.homeworkDone ? "সম্পন্ন ✓" : "—"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "border border-slate-300 px-2.5 py-1.5",
												children: entry?.note || "—"
											})
										] }, k);
									}) })]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-8 flex items-end justify-between text-xs text-slate-700 pt-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									"মোট শিক্ষার্থী: ",
									toBanglaDigit(dailySummary.total),
									" · উপস্থিত:",
									" ",
									toBanglaDigit(dailySummary.present),
									" · অনুপস্থিত:",
									" ",
									toBanglaDigit(dailySummary.absent),
									" · ছুটি: ",
									toBanglaDigit(dailySummary.leave)
								] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "border-t border-slate-400 w-44 pt-1 font-semibold",
										children: "শ্রেণি শিক্ষকের স্বাক্ষর"
									})
								})]
							})
						]
					})
				]
			}),
			activeTab === "monthly" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				ref: monthlySheetRef,
				className: "a4-landscape-sheet relative rounded-2xl border border-stone-200 bg-white p-4 sm:p-6 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficialWatermark, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficialA4Letterhead, {
						schoolName: profile.school || "৮২ নং কোলা সরকারি প্রাথমিক বিদ্যালয়",
						addressLine: `${profile.villagePost ? `${profile.villagePost}, ` : ""}${profile.upazila || "আশাশুনি"}, ${profile.district || "সাতক্ষীরা"}`,
						documentTitle: `মাসিক হাজিরা ও ধারাবাহিক মূল্যায়ন রেজিস্টার — ${selectedClass}`,
						subtitle: `মাস: ${BANGLA_MONTHS[selectedMonth0]} ${toBanglaDigit(selectedYear)} · সক্রিয় কার্যদিবস: ${toBanglaDigit(monthlyStats.workingDaysCount)} দিন · ন্যূনতম ৮৫% উপস্থিতি যাচাইসহ`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "no-print flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-200 bg-stone-50 px-4 py-2.5 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap items-center gap-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1.5 font-semibold text-slate-800",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, {
									className: "h-4 w-4 text-emerald-700",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "সংকেত: P = উপস্থিত · A = অনুপস্থিত · L = ছুটি" })]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "font-semibold text-slate-700",
								children: "মাস:"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: selectedMonth0,
								onChange: (e) => {
									const m = Number(e.target.value);
									setSelectedDate(formatDayIso(selectedYear, m, 1));
								},
								className: "h-8 rounded-lg border border-stone-200 bg-white px-2 text-xs font-semibold",
								children: BANGLA_MONTHS.map((mName, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: idx,
									children: mName
								}, mName))
							})]
						})]
					}),
					monthlyStats.rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-xl border border-stone-200 bg-stone-50 p-6 text-center text-xs sm:text-sm text-slate-600",
						children: "নির্বাচিত শ্রেণিতে শিক্ষার্থী তালিকা পাওয়া যায়নি।"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-x-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full border-collapse text-[10px] sm:text-[11px] tabular-nums",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "bg-stone-100 text-slate-900",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "border border-slate-300 px-1.5 py-1.5 text-center",
										children: "রোল"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "border border-slate-300 px-2 py-1.5 text-left min-w-[120px]",
										children: "শিক্ষার্থীর নাম"
									}),
									dayNumbers.map((d) => {
										const dow = new Date(selectedYear, selectedMonth0, d).getDay();
										const isWeekend = dow === 5 || dow === 6;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											title: `${toBanglaDigit(d)} ${BANGLA_MONTHS[selectedMonth0]} (${WEEKDAY_BN_SHORT[dow]})`,
											className: `border border-slate-300 px-1 py-1 text-center min-w-[20px] ${isWeekend ? "bg-amber-50 text-amber-900" : ""}`,
											children: toBanglaDigit(d)
										}, d);
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "border border-slate-300 px-1.5 py-1.5 text-center",
										children: "উপঃ"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "border border-slate-300 px-1.5 py-1.5 text-center",
										children: "অনুঃ"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "border border-slate-300 px-1.5 py-1.5 text-center",
										children: "হার %"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "border border-slate-300 px-2 py-1.5 text-center",
										children: "৮৫% যাচাই"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "border border-slate-300 px-1.5 py-1.5 text-center",
										children: "গড় PI"
									})
								]
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: monthlyStats.rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "border border-slate-300 px-1.5 py-1 text-center font-bold",
									children: toBanglaDigit(row.student.roll)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "border border-slate-300 px-2 py-1 font-semibold",
									children: row.student.name
								}),
								dayNumbers.map((d) => {
									const entry = row.dayStatuses[d];
									const dow = new Date(selectedYear, selectedMonth0, d).getDay();
									const isWeekend = dow === 5 || dow === 6;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: `border border-slate-300 px-0.5 py-1 text-center font-semibold ${entry?.status === "P" ? "text-emerald-800" : entry?.status === "A" ? "text-rose-700 bg-rose-50/50" : entry?.status === "L" ? "text-amber-800 bg-amber-50/40" : isWeekend ? "bg-stone-50 text-slate-400" : "text-slate-300"}`,
										children: entry ? entry.status : isWeekend ? "·" : ""
									}, d);
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "border border-slate-300 px-1.5 py-1 text-center font-bold text-emerald-800",
									children: toBanglaDigit(row.present)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "border border-slate-300 px-1.5 py-1 text-center text-rose-700",
									children: toBanglaDigit(row.absent)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "border border-slate-300 px-1.5 py-1 text-center font-bold",
									children: row.workingDays > 0 ? `${toBanglaDigit(row.pct)}%` : "—"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "border border-slate-300 px-2 py-1 text-center",
									children: row.workingDays === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-slate-400",
										children: "—"
									}) : row.meets85 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1 font-semibold text-emerald-800",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
											className: "h-3 w-3 shrink-0",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "উত্তীর্ণ" })]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1 font-semibold text-rose-700",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
											className: "h-3 w-3 shrink-0",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "কম" })]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "border border-slate-300 px-1.5 py-1 text-center font-bold",
									children: row.avgPi || "—"
								})
							] }, row.studentKey)) })]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pt-8 flex items-end justify-between text-xs text-slate-700",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"মোট কার্যদিবস: ",
							toBanglaDigit(monthlyStats.workingDaysCount),
							" দিন · ৮৫%+ উপস্থিত:",
							" ",
							toBanglaDigit(monthlyStats.rows.filter((r) => r.meets85).length),
							" জন"
						] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "border-t border-slate-400 w-36 pt-1 font-semibold",
									children: "শ্রেণি শিক্ষক"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "border-t border-slate-400 w-36 pt-1 font-semibold",
									children: "প্রধান শিক্ষক"
								})
							})]
						})]
					})
				]
			})
		]
	});
}
export { ContinuousAttendancePage as default };
