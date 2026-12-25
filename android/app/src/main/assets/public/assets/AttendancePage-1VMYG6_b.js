import { r as __toESM } from "./rolldown-runtime-nwr4M8im.js";
import { r as require_react, t as require_jsx_runtime } from "./vendor-react-CKX9jmRI.js";
import { A as Pencil, Ct as CalendarCheck2, F as MessageCircle, P as MessageSquare, T as RotateCcw, _t as CircleCheck, bt as Check, c as UserCheck, ct as Copy, gt as CircleX, i as Users, k as Phone, o as UserX, t as X, x as Send } from "./vendor-ui-24b845qu.js";
import { t as PageShell } from "./PageShell-BR_mrB7Q.js";
import { C as getFormattedBanglaDate, E as toBanglaDigit, c as useLocalStorage, k as CLASS_LEVELS, w as getLocalIsoDate } from "./index-JJ5pXwyN.js";
// src/pages/AttendancePage.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var BN_TO_EN = {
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
var DEFAULT_MESSAGE_TEMPLATE = "সম্মানিত অভিভাবক, আজ ({date}) {school}-এর {class} শ্রেণির শিক্ষার্থী {name} (রোল: {roll}) বিদ্যালয়ে {status} আছে। ধন্যবাদ।";
function toEnglishDigits(input) {
	return input.replace(/[০-৯]/g, (ch) => BN_TO_EN[ch] ?? ch);
}
function parseRollNumber(roll) {
	const num = Number(toEnglishDigits(String(roll || "")).replace(/[^\d]/g, ""));
	return Number.isFinite(num) && num > 0 ? num : Number.MAX_SAFE_INTEGER;
}
/** Converts BD mobile numbers (Bangla or English digits) into 8801XXXXXXXXX format for WhatsApp. */
function normalizeBdWhatsAppPhone(raw) {
	const digits = toEnglishDigits(String(raw || "")).replace(/[^\d]/g, "");
	if (!digits) return null;
	let normalized = digits;
	if (normalized.startsWith("00880")) normalized = normalized.slice(2);
	if (normalized.startsWith("01") && normalized.length === 11) normalized = `88${normalized}`;
	else if (normalized.startsWith("1") && normalized.length === 10) normalized = `880${normalized}`;
	return /^8801[3-9]\d{8}$/.test(normalized) ? normalized : null;
}
/** Converts BD mobile numbers into 01XXXXXXXXX format for native SIM sms: URIs. */
function normalizeBdSmsPhone(raw) {
	const wa = normalizeBdWhatsAppPhone(raw);
	return wa ? `0${wa.slice(3)}` : null;
}
function formatIsoDateBangla(isoDate) {
	const parts = isoDate.split("-").map(Number);
	if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) return getFormattedBanglaDate();
	const dt = new Date(parts[0], parts[1] - 1, parts[2]);
	return Number.isNaN(dt.getTime()) ? getFormattedBanglaDate() : getFormattedBanglaDate(dt);
}
function AttendancePage({ profile, onNavigate }) {
	const [students, setStudents] = useLocalStorage("students_list_v1", []);
	const [attendanceMap, setAttendanceMap] = useLocalStorage("daily_attendance_v1", {});
	const [template, setTemplate] = useLocalStorage("attendance_sms_template_v1", DEFAULT_MESSAGE_TEMPLATE);
	const [selectedClass, setSelectedClass] = import_react.useState("পঞ্চম শ্রেণি");
	const [selectedDate, setSelectedDate] = import_react.useState(() => getLocalIsoDate());
	const [selectedSection, setSelectedSection] = import_react.useState("ALL");
	const [messageFilter, setMessageFilter] = import_react.useState("absent");
	const [copiedNotice, setCopiedNotice] = import_react.useState(null);
	const [editingPhoneId, setEditingPhoneId] = import_react.useState(null);
	const [phoneDraft, setPhoneDraft] = import_react.useState("");
	const classStudents = import_react.useMemo(() => students.filter((s) => s.classLevel === selectedClass).sort((a, b) => parseRollNumber(a.roll) - parseRollNumber(b.roll)), [students, selectedClass]);
	const sectionOptions = import_react.useMemo(() => {
		const set = /* @__PURE__ */ new Set();
		classStudents.forEach((s) => {
			if (s.section?.trim()) set.add(s.section.trim());
		});
		return Array.from(set);
	}, [classStudents]);
	const effectiveSection = selectedSection !== "ALL" && sectionOptions.includes(selectedSection) ? selectedSection : "ALL";
	const visibleStudents = import_react.useMemo(() => effectiveSection === "ALL" ? classStudents : classStudents.filter((s) => (s.section || "").trim() === effectiveSection), [classStudents, effectiveSection]);
	const recordKey = `${selectedDate}__${selectedClass}`;
	const currentRecord = attendanceMap[recordKey];
	const banglaDate = formatIsoDateBangla(selectedDate);
	const schoolName = profile.school || "সরকারি প্রাথমিক বিদ্যালয়";
	const getStatus = (studentId) => currentRecord?.statuses?.[studentId] ?? "present";
	const sentWhatsAppSet = import_react.useMemo(() => new Set(currentRecord?.sentWhatsAppIds || []), [currentRecord?.sentWhatsAppIds]);
	const sentSmsSet = import_react.useMemo(() => new Set(currentRecord?.sentSmsIds || []), [currentRecord?.sentSmsIds]);
	const updateRecord = (updater) => {
		setAttendanceMap((prev) => {
			const base = prev[recordKey] ?? {
				date: selectedDate,
				classLevel: selectedClass,
				statuses: {},
				sentWhatsAppIds: [],
				sentSmsIds: [],
				updatedAt: (/* @__PURE__ */ new Date()).toISOString()
			};
			return {
				...prev,
				[recordKey]: {
					...updater(base),
					updatedAt: (/* @__PURE__ */ new Date()).toISOString()
				}
			};
		});
	};
	const handleToggleStatus = (studentId, status) => {
		updateRecord((base) => ({
			...base,
			statuses: {
				...base.statuses,
				[studentId]: status
			}
		}));
	};
	const handleBulkStatus = (status) => {
		updateRecord((base) => {
			const nextStatuses = { ...base.statuses };
			visibleStudents.forEach((s) => {
				nextStatuses[s.id] = status;
			});
			return {
				...base,
				statuses: nextStatuses
			};
		});
	};
	const markSentWhatsApp = (studentId) => {
		updateRecord((base) => {
			const next = new Set(base.sentWhatsAppIds || []);
			next.add(studentId);
			return {
				...base,
				sentWhatsAppIds: Array.from(next)
			};
		});
	};
	const markSentSms = (studentId) => {
		updateRecord((base) => {
			const next = new Set(base.sentSmsIds || []);
			next.add(studentId);
			return {
				...base,
				sentSmsIds: Array.from(next)
			};
		});
	};
	const handleResetSentStatus = () => {
		updateRecord((base) => ({
			...base,
			sentWhatsAppIds: [],
			sentSmsIds: []
		}));
	};
	const buildStudentMessage = (student, status) => {
		const statusLabel = status === "present" ? "উপস্থিত" : "অনুপস্থিত";
		return template.replaceAll("{name}", student.name).replaceAll("{roll}", toBanglaDigit(student.roll)).replaceAll("{class}", student.classLevel).replaceAll("{date}", banglaDate).replaceAll("{status}", statusLabel).replaceAll("{school}", schoolName);
	};
	const buildWhatsAppUrl = (student, status) => {
		const waPhone = normalizeBdWhatsAppPhone(student.guardianPhone);
		if (!waPhone) return null;
		const msg = buildStudentMessage(student, status);
		return `https://wa.me/${waPhone}?text=${encodeURIComponent(msg)}`;
	};
	const buildSmsUrl = (student, status) => {
		const smsPhone = normalizeBdSmsPhone(student.guardianPhone);
		if (!smsPhone) return null;
		const msg = buildStudentMessage(student, status);
		return `sms:${smsPhone}?body=${encodeURIComponent(msg)}`;
	};
	const stats = import_react.useMemo(() => {
		let present = 0;
		let absent = 0;
		let withPhone = 0;
		visibleStudents.forEach((s) => {
			if (getStatus(s.id) === "absent") absent += 1;
			else present += 1;
			if (normalizeBdWhatsAppPhone(s.guardianPhone)) withPhone += 1;
		});
		return {
			total: visibleStudents.length,
			present,
			absent,
			withPhone
		};
	}, [visibleStudents, currentRecord?.statuses]);
	const targetStudents = import_react.useMemo(() => visibleStudents.filter((s) => {
		const st = getStatus(s.id);
		if (messageFilter === "all") return true;
		return st === messageFilter;
	}), [
		visibleStudents,
		currentRecord?.statuses,
		messageFilter
	]);
	const validWhatsAppTargets = import_react.useMemo(() => targetStudents.filter((s) => Boolean(normalizeBdWhatsAppPhone(s.guardianPhone))), [targetStudents]);
	const missingPhoneCount = targetStudents.length - validWhatsAppTargets.length;
	const sentTargetCount = validWhatsAppTargets.filter((s) => sentWhatsAppSet.has(s.id)).length;
	const nextUnsentStudent = validWhatsAppTargets.find((s) => !sentWhatsAppSet.has(s.id));
	const nextUnsentUrl = nextUnsentStudent ? buildWhatsAppUrl(nextUnsentStudent, getStatus(nextUnsentStudent.id)) : null;
	const summaryMessage = import_react.useMemo(() => {
		const presentList = visibleStudents.filter((s) => getStatus(s.id) === "present");
		const absentList = visibleStudents.filter((s) => getStatus(s.id) === "absent");
		const lines = [
			`${schoolName}`,
			`দৈনিক হাজিরা — ${selectedClass}${effectiveSection !== "ALL" ? ` (${effectiveSection})` : ""}`,
			`তারিখ: ${banglaDate}`,
			`মোট: ${toBanglaDigit(visibleStudents.length)} জন | উপস্থিত: ${toBanglaDigit(presentList.length)} জন | অনুপস্থিত: ${toBanglaDigit(absentList.length)} জন`
		];
		if (messageFilter !== "present" && absentList.length > 0) {
			lines.push("");
			lines.push("অনুপস্থিত শিক্ষার্থী:");
			absentList.forEach((s) => {
				lines.push(`• রোল ${toBanglaDigit(s.roll)}: ${s.name}`);
			});
		}
		if (messageFilter !== "absent" && presentList.length > 0) {
			lines.push("");
			lines.push("উপস্থিত শিক্ষার্থী:");
			presentList.forEach((s) => {
				lines.push(`• রোল ${toBanglaDigit(s.roll)}: ${s.name}`);
			});
		}
		lines.push("");
		lines.push("— সম্মানিত অভিভাবকদের অবগতির জন্য।");
		return lines.join("\n");
	}, [
		visibleStudents,
		currentRecord?.statuses,
		schoolName,
		selectedClass,
		effectiveSection,
		banglaDate,
		messageFilter
	]);
	const groupWhatsAppUrl = `https://wa.me/?text=${encodeURIComponent(summaryMessage)}`;
	const groupSmsPhones = import_react.useMemo(() => validWhatsAppTargets.map((s) => normalizeBdSmsPhone(s.guardianPhone)).filter((p) => Boolean(p)), [validWhatsAppTargets]);
	const groupSmsText = import_react.useMemo(() => {
		if (validWhatsAppTargets.length === 1) {
			const only = validWhatsAppTargets[0];
			return buildStudentMessage(only, getStatus(only.id));
		}
		const statusLabel = messageFilter === "present" ? "উপস্থিত" : messageFilter === "absent" ? "অনুপস্থিত" : "হাজিরা তালিকা";
		const names = validWhatsAppTargets.map((s) => `${toBanglaDigit(s.roll)}. ${s.name}`).join(", ");
		return `${schoolName} (${selectedClass}, ${banglaDate}) — ${statusLabel} (${toBanglaDigit(validWhatsAppTargets.length)} জন): ${names}`;
	}, [
		validWhatsAppTargets,
		schoolName,
		selectedClass,
		banglaDate,
		messageFilter,
		template,
		currentRecord?.statuses
	]);
	const groupSmsUrl = groupSmsPhones.length > 0 ? `sms:${groupSmsPhones.join(",")}?body=${encodeURIComponent(groupSmsText)}` : null;
	const handleCopySummary = async () => {
		try {
			await navigator.clipboard.writeText(summaryMessage);
			setCopiedNotice("হাজিরার তালিকা কপি করা হয়েছে।");
			window.setTimeout(() => setCopiedNotice(null), 3e3);
		} catch {
			setCopiedNotice("কপি করা যায়নি, অনুগ্রহ করে WhatsApp শেয়ার বাটন ব্যবহার করুন।");
			window.setTimeout(() => setCopiedNotice(null), 3e3);
		}
	};
	const handleStartPhoneEdit = (student) => {
		setEditingPhoneId(student.id);
		setPhoneDraft(student.guardianPhone || "");
	};
	const handleSavePhoneEdit = (studentId) => {
		const trimmed = phoneDraft.trim();
		setStudents((prev) => prev.map((s) => s.id === studentId ? {
			...s,
			guardianPhone: trimmed
		} : s));
		setEditingPhoneId(null);
		setPhoneDraft("");
	};
	return /* @__PURE__ */ import_jsx_runtime.jsx(PageShell, {
		title: "দৈনিক হাজিরা ও মেসেজ",
		subtitle: "উপস্থিত/অনুপস্থিত চিহ্নিত করে WhatsApp বা সিম SMS-এ অভিভাবকদের জানান",
		onNavigate,
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "space-y-5",
			children: [/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 shadow-xs space-y-4",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
							className: "block text-xs font-bold text-slate-700 mb-1",
							children: "শ্রেণি নির্বাচন"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("select", {
							value: selectedClass,
							onChange: (e) => {
								setSelectedClass(e.target.value);
								setSelectedSection("ALL");
							},
							className: "w-full h-10 rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm font-semibold text-slate-900 focus:border-emerald-700 focus:bg-white focus:outline-none",
							children: CLASS_LEVELS.map((cls) => /* @__PURE__ */ import_jsx_runtime.jsx("option", {
								value: cls,
								children: cls
							}, cls))
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
							className: "block text-xs font-bold text-slate-700 mb-1",
							children: "হাজিরার তারিখ"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "date",
							value: selectedDate,
							onChange: (e) => setSelectedDate(e.target.value),
							className: "w-full h-10 rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm font-semibold text-slate-900 focus:border-emerald-700 focus:bg-white focus:outline-none"
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
							className: "block text-xs font-bold text-slate-700 mb-1",
							children: "শাখা (ঐচ্ছিক)"
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("select", {
							value: effectiveSection,
							onChange: (e) => setSelectedSection(e.target.value),
							className: "w-full h-10 rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm font-semibold text-slate-900 focus:border-emerald-700 focus:bg-white focus:outline-none",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("option", {
								value: "ALL",
								children: "সকল শাখা"
							}), sectionOptions.map((sec) => /* @__PURE__ */ import_jsx_runtime.jsx("option", {
								value: sec,
								children: sec
							}, sec))]
						})] })
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "grid grid-cols-2 sm:grid-cols-4 gap-2.5 tabular-nums",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "rounded-xl border border-slate-200 bg-slate-50 p-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-1.5 text-xs font-semibold text-slate-600",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Users, { className: "h-3.5 w-3.5 text-slate-500" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "মোট শিক্ষার্থী" })]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-xl font-extrabold text-slate-950 mt-0.5",
								children: [toBanglaDigit(stats.total), " জন"]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "rounded-xl border border-emerald-200 bg-emerald-50/70 p-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-1.5 text-xs font-semibold text-emerald-800",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(UserCheck, { className: "h-3.5 w-3.5 text-emerald-700" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "উপস্থিত" })]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-xl font-extrabold text-emerald-950 mt-0.5",
								children: [toBanglaDigit(stats.present), " জন"]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "rounded-xl border border-rose-200 bg-rose-50/70 p-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-1.5 text-xs font-semibold text-rose-800",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(UserX, { className: "h-3.5 w-3.5 text-rose-700" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "অনুপস্থিত" })]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-xl font-extrabold text-rose-950 mt-0.5",
								children: [toBanglaDigit(stats.absent), " জন"]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "rounded-xl border border-sky-200 bg-sky-50/70 p-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-1.5 text-xs font-semibold text-sky-800",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Phone, { className: "h-3.5 w-3.5 text-sky-700" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "বৈধ মোবাইল নং" })]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-xl font-extrabold text-sky-950 mt-0.5",
								children: [toBanglaDigit(stats.withPhone), " জন"]
							})]
						})
					]
				})]
			}), visibleStudents.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "rounded-2xl bg-white border border-slate-200 p-8 text-center space-y-3",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx(CalendarCheck2, { className: "h-10 w-10 text-emerald-700 mx-auto" }),
					/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
						className: "text-base font-bold text-slate-900",
						children: [selectedClass, "-এ এখনো কোনো শিক্ষার্থী যোগ করা হয়নি"]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-xs sm:text-sm text-slate-600 max-w-md mx-auto",
						children: "প্রথমে শিক্ষার্থী তথ্য পেজে গিয়ে শিক্ষার্থী ও অভিভাবকের মোবাইল নম্বর সংরক্ষণ করুন। এরপর এখানে এক ট্যাপে হাজিরা ও WhatsApp মেসেজ পাঠাতে পারবেন।"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => onNavigate("students", "register"),
						className: "inline-flex h-10 items-center gap-2 rounded-xl bg-emerald-900 px-4 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-950",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Users, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "শিক্ষার্থী তথ্য পেজে যান" })]
					})
				]
			}) : /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "rounded-2xl bg-white border border-emerald-200 p-4 sm:p-5 shadow-xs space-y-4",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "flex flex-wrap items-start justify-between gap-3",
						children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
							className: "text-base font-bold text-emerald-950 flex items-center gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(MessageCircle, { className: "h-5 w-5 text-emerald-600" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "WhatsApp ও সিম SMS মেসেজ পাঠান" })]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "text-xs text-slate-600 mt-1 max-w-2xl leading-relaxed",
							children: [
								"WhatsApp-এর নিরাপত্তা নীতির কারণে ব্যক্তিগত নম্বরে নীরবে অটোমেটিক বাল্ক সেন্ড করা যায় না। তবে এখানে ",
								/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "১ ক্লিকে শ্রেণি WhatsApp গ্রুপে সম্পূর্ণ তালিকা" }),
								" পাঠাতে পারবেন, অথবা নিচের ",
								/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "দ্রুত মেসেজ কিউ" }),
								" দিয়ে প্রতি অভিভাবকের চ্যাট ১ ট্যাপে খুলে Send চাপতে পারবেন।"
							]
						})] })
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "text-xs font-bold text-slate-700 mr-1",
							children: "কাদের পাঠাবেন:"
						}), [
							{
								key: "absent",
								label: `অনুপস্থিত (${toBanglaDigit(stats.absent)})`
							},
							{
								key: "present",
								label: `উপস্থিত (${toBanglaDigit(stats.present)})`
							},
							{
								key: "all",
								label: `উভয় / সকল (${toBanglaDigit(stats.total)})`
							}
						].map((tab) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: () => setMessageFilter(tab.key),
							className: `rounded-xl px-3.5 py-2 text-xs font-bold border transition-colors ${messageFilter === tab.key ? "bg-emerald-900 text-white border-emerald-900" : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"}`,
							children: tab.label
						}, tab.key))]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "grid grid-cols-1 md:grid-cols-3 gap-2.5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("a", {
								href: groupWhatsAppUrl,
								target: "_blank",
								rel: "noopener noreferrer",
								className: "flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-3 text-xs sm:text-sm font-bold text-white text-center transition-colors",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(MessageCircle, { className: "h-4 w-4 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "১ ক্লিকে WhatsApp গ্রুপে তালিকা" })]
							}),
							nextUnsentStudent && nextUnsentUrl ? /* @__PURE__ */ import_jsx_runtime.jsxs("a", {
								href: nextUnsentUrl,
								target: "_blank",
								rel: "noopener noreferrer",
								onClick: () => markSentWhatsApp(nextUnsentStudent.id),
								className: "flex items-center justify-center gap-2 rounded-xl bg-[#102A23] hover:bg-emerald-950 px-4 py-3 text-xs sm:text-sm font-bold text-white text-center transition-colors",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Send, { className: "h-4 w-4 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
									"পরবর্তী অভিভাবক (",
									toBanglaDigit(sentTargetCount + 1),
									"/",
									toBanglaDigit(validWhatsAppTargets.length),
									"): ",
									nextUnsentStudent.name
								] })]
							}) : /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								disabled: true,
								className: "flex items-center justify-center gap-2 rounded-xl bg-emerald-100 px-4 py-3 text-xs sm:text-sm font-bold text-emerald-900 opacity-90",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, { className: "h-4 w-4 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: validWhatsAppTargets.length === 0 ? "এই তালিকায় বৈধ নম্বর নেই" : "সকল অভিভাবকের চ্যাট খোলা হয়েছে" })]
							}),
							groupSmsUrl ? /* @__PURE__ */ import_jsx_runtime.jsxs("a", {
								href: groupSmsUrl,
								className: "flex items-center justify-center gap-2 rounded-xl bg-sky-700 hover:bg-sky-800 px-4 py-3 text-xs sm:text-sm font-bold text-white text-center transition-colors",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(MessageSquare, { className: "h-4 w-4 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
									"অফলাইন গ্রুপ SMS (",
									toBanglaDigit(groupSmsPhones.length),
									" জন)"
								] })]
							}) : /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								disabled: true,
								className: "flex items-center justify-center gap-2 rounded-xl bg-slate-100 px-4 py-3 text-xs sm:text-sm font-semibold text-slate-400",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(MessageSquare, { className: "h-4 w-4 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "অফলাইন গ্রুপ SMS" })]
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-wrap items-center justify-between gap-2 text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 tabular-nums",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-wrap items-center gap-x-3 gap-y-1",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "font-bold text-emerald-900",
								children: [
									"WhatsApp অগ্রগতি: ",
									toBanglaDigit(sentTargetCount),
									" / ",
									toBanglaDigit(validWhatsAppTargets.length),
									" জন"
								]
							}), missingPhoneCount > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "font-semibold text-amber-800",
								children: [
									"(নম্বর নেই/অবৈধ: ",
									toBanglaDigit(missingPhoneCount),
									" জন)"
								]
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => void handleCopySummary(),
								className: "inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-bold text-slate-800 hover:bg-slate-100",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Copy, { className: "h-3 w-3" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "তালিকা কপি" })]
							}), (sentTargetCount > 0 || sentSmsSet.size > 0) && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: handleResetSentStatus,
								className: "inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1 text-[11px] font-bold text-amber-900 hover:bg-amber-100",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "h-3 w-3" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "অগ্রগতি রিসেট" })]
							})]
						})]
					}),
					copiedNotice && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-xs font-semibold text-emerald-800",
						children: copiedNotice
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-1.5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									className: "text-xs font-bold text-slate-700",
									children: "ব্যক্তিগত মেসেজ টেমপ্লেট (বাংলা)"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
									type: "button",
									onClick: () => setTemplate(DEFAULT_MESSAGE_TEMPLATE),
									className: "text-[11px] font-semibold text-emerald-800 hover:underline",
									children: "ডিফল্ট মেসেজে ফিরুন"
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("textarea", {
								rows: 2,
								value: template,
								onChange: (e) => setTemplate(e.target.value),
								className: "w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs sm:text-sm text-slate-900 focus:border-emerald-700 focus:bg-white focus:outline-none"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-[11px] text-slate-500",
								children: [
									"ব্যবহারযোগ্য কোড: ",
									"{name}",
									", ",
									"{roll}",
									", ",
									"{class}",
									", ",
									"{date}",
									", ",
									"{status}",
									", ",
									"{school}"
								]
							})
						]
					})
				]
			}), /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "rounded-2xl bg-white border border-slate-200 shadow-xs overflow-hidden",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-4 py-3 bg-slate-50",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
						className: "text-sm sm:text-base font-bold text-slate-900",
						children: [
							selectedClass,
							" — হাজিরা তালিকা (",
							banglaDate,
							")"
						]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-[11px] text-slate-500",
						children: "সব পরিবর্তন সাথে সাথে ফোনে সংরক্ষিত হয়"
					})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => handleBulkStatus("present"),
							className: "inline-flex items-center gap-1 rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-900 hover:bg-emerald-100",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "সবাই উপস্থিত" })]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => handleBulkStatus("absent"),
							className: "inline-flex items-center gap-1 rounded-xl border border-rose-300 bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-900 hover:bg-rose-100",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleX, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "সবাই অনুপস্থিত" })]
						})]
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "divide-y divide-slate-100",
					children: visibleStudents.map((student) => {
						const status = getStatus(student.id);
						const waUrl = buildWhatsAppUrl(student, status);
						const smsUrl = buildSmsUrl(student, status);
						const isWaSent = sentWhatsAppSet.has(student.id);
						const isSmsSent = sentSmsSet.has(student.id);
						const isEditingPhone = editingPhoneId === student.id;
						return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: `flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3 transition-colors ${status === "absent" ? "bg-rose-50/45" : "hover:bg-slate-50/70"}`,
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-start gap-3 min-w-0",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-extrabold text-slate-800 tabular-nums",
									children: toBanglaDigit(student.roll)
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex flex-wrap items-center gap-1.5",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx("p", {
												className: "text-sm font-bold text-slate-900 truncate",
												children: student.name
											}),
											isWaSent && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-900",
												children: "WhatsApp খোলা হয়েছে"
											}),
											isSmsSent && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "rounded bg-sky-100 px-1.5 py-0.5 text-[10px] font-bold text-sky-900",
												children: "SMS খোলা হয়েছে"
											})
										]
									}), isEditingPhone ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center gap-1.5 mt-1",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx("input", {
												type: "tel",
												value: phoneDraft,
												onChange: (e) => setPhoneDraft(e.target.value),
												placeholder: "01XXXXXXXXX",
												className: "h-7 w-36 rounded-lg border border-emerald-500 px-2 text-xs font-semibold tabular-nums"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("button", {
												type: "button",
												onClick: () => handleSavePhoneEdit(student.id),
												"aria-label": "নম্বর সংরক্ষণ",
												className: "rounded-lg bg-emerald-700 p-1 text-white hover:bg-emerald-800",
												children: /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "h-3.5 w-3.5" })
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("button", {
												type: "button",
												onClick: () => setEditingPhoneId(null),
												"aria-label": "বাতিল",
												className: "rounded-lg bg-slate-200 p-1 text-slate-700 hover:bg-slate-300",
												children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "h-3.5 w-3.5" })
											})
										]
									}) : /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center gap-1.5 mt-0.5 text-xs text-slate-600 tabular-nums",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx(Phone, { className: "h-3 w-3 shrink-0" }),
											/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: waUrl ? "font-medium" : "font-semibold text-amber-800",
												children: student.guardianPhone || "মোবাইল নম্বর নেই"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("button", {
												type: "button",
												onClick: () => handleStartPhoneEdit(student),
												title: "অভিভাবকের মোবাইল নম্বর সম্পাদনা",
												className: "rounded p-0.5 text-slate-400 hover:bg-slate-200 hover:text-slate-700",
												children: /* @__PURE__ */ import_jsx_runtime.jsx(Pencil, { className: "h-3 w-3" })
											})
										]
									})]
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex flex-wrap items-center gap-2 shrink-0",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "inline-flex rounded-xl border border-slate-200 bg-slate-100 p-0.5",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
											type: "button",
											onClick: () => handleToggleStatus(student.id, "present"),
											className: `rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${status === "present" ? "bg-emerald-700 text-white shadow-xs" : "text-slate-600 hover:text-slate-900"}`,
											children: "উপস্থিত"
										}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
											type: "button",
											onClick: () => handleToggleStatus(student.id, "absent"),
											className: `rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${status === "absent" ? "bg-rose-600 text-white shadow-xs" : "text-slate-600 hover:text-slate-900"}`,
											children: "অনুপস্থিত"
										})]
									}),
									waUrl ? /* @__PURE__ */ import_jsx_runtime.jsxs("a", {
										href: waUrl,
										target: "_blank",
										rel: "noopener noreferrer",
										onClick: () => markSentWhatsApp(student.id),
										title: "WhatsApp-এ মেসেজ পাঠান",
										className: "inline-flex h-8 items-center gap-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 px-2.5 text-[11px] font-bold text-white transition-colors",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(MessageCircle, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "WhatsApp" })]
									}) : /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "inline-flex h-8 items-center rounded-lg bg-slate-100 px-2.5 text-[11px] font-semibold text-slate-400",
										children: "নম্বর নেই"
									}),
									smsUrl && /* @__PURE__ */ import_jsx_runtime.jsxs("a", {
										href: smsUrl,
										onClick: () => markSentSms(student.id),
										title: "সিম থেকে অফলাইন SMS পাঠান",
										className: "inline-flex h-8 items-center gap-1 rounded-lg border border-sky-300 bg-sky-50 hover:bg-sky-100 px-2.5 text-[11px] font-bold text-sky-900 transition-colors",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(MessageSquare, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "SMS" })]
									})
								]
							})]
						}, student.id);
					})
				})]
			})] })]
		})
	});
}
export { AttendancePage as default };
