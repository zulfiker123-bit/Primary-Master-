import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { r as require_react, t as require_jsx_runtime } from "./vendor-react-CVQ4gMeL.js";
import { Ct as Award, D as Plus, H as GraduationCap, L as Image$1, Q as ExternalLink, S as Search, V as Globe, a as UserPlus, d as Trash2, k as Pencil, lt as CircleCheck, mt as Camera, o as UserCheck, r as Users, yt as Building2 } from "./vendor-ui-CEYkt3AX.js";
import { _ as getSubjectPassMarks, d as OfficialWatermark, f as calculateGpaGrade, o as OFFICIAL_PORTALS, p as calculateNctbPrimaryGrade, r as CLASS_LEVELS, t as useLocalStorage, u as OfficialA4Letterhead, v as toBanglaDigit } from "./index-N3Wr2xxv.js";
import { n as smartExportWord, t as PageShell } from "./PageShell-IXrDXyRz.js";
import { c as isSubjectEvaluatedForRecord, l as normalizeTermName, n as EVALUATION_TERMS, s as getEvaluationSchemasForClass, u as resolveSubjectDetail2026 } from "./evaluationSchema2026-DOuymXvC.js";
import { r as buildDefaultSchoolPortalStore } from "./schoolDefaults-BOeH3wDm.js";
import { t as STUDENT_RELIGIONS } from "./types-Bij4-037.js";
import { n as exportElementToA4Pdf, t as triggerSmartPrint } from "./printHelper-CJLfO7hw.js";
import { o as normalizeClassLevel } from "./studentExcel-CANliQ7N.js";
// src/pages/SchoolPortalPage.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function compressImageToDataUrl(file, maxWidth = 480, maxHeight = 360, quality = .72) {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => {
			const img = new Image();
			img.onload = () => {
				const scale = Math.min(maxWidth / img.width, maxHeight / img.height, 1);
				const w = Math.max(1, Math.round(img.width * scale));
				const h = Math.max(1, Math.round(img.height * scale));
				const canvas = document.createElement("canvas");
				canvas.width = w;
				canvas.height = h;
				const ctx = canvas.getContext("2d");
				if (!ctx) {
					reject(/* @__PURE__ */ new Error("Canvas unavailable"));
					return;
				}
				ctx.drawImage(img, 0, 0, w, h);
				resolve(canvas.toDataURL("image/jpeg", quality));
			};
			img.onerror = () => reject(/* @__PURE__ */ new Error("Image load error"));
			img.src = String(reader.result || "");
		};
		reader.onerror = () => reject(/* @__PURE__ */ new Error("File read error"));
		reader.readAsDataURL(file);
	});
}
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
function SchoolPortalPage({ profile, onNavigate }) {
	const defaultStore = (0, import_react.useMemo)(() => buildDefaultSchoolPortalStore(profile), [profile]);
	const [store, setStore] = useLocalStorage("school_portal_data_v1", defaultStore);
	const [students, setStudents] = useLocalStorage("students_list_v1", []);
	const [evalRecords] = useLocalStorage("evaluation_records_v1", []);
	const [attendanceStore] = useLocalStorage("continuous_attendance_records_v1", { days: {} });
	const [customPortals, setCustomPortals] = useLocalStorage("custom_portals_v1", []);
	const [activeTab, setActiveTab] = (0, import_react.useState)("about");
	const [statusBanner, setStatusBanner] = (0, import_react.useState)(null);
	const [editingInfo, setEditingInfo] = (0, import_react.useState)(false);
	const [admissionFilter, setAdmissionFilter] = (0, import_react.useState)("সকল");
	const [admForm, setAdmForm] = (0, import_react.useState)({
		sessionYear: "২০২৬",
		classLevel: "প্রথম শ্রেণি",
		studentName: "",
		gender: "ছাত্র",
		religion: "ইসলাম",
		dob: "",
		birthRegNo: "",
		fatherName: "",
		motherName: "",
		guardianPhone: "",
		village: profile.villagePost || "",
		previousSchool: ""
	});
	const [cornerClass, setCornerClass] = (0, import_react.useState)("পঞ্চম শ্রেণি");
	const [cornerTerm, setCornerTerm] = (0, import_react.useState)("৩য় প্রান্তিক");
	const [cornerRollQuery, setCornerRollQuery] = (0, import_react.useState)("");
	const [staffForm, setStaffForm] = (0, import_react.useState)({
		name: "",
		designation: "সহকারী শিক্ষক",
		qualification: "স্নাতক, বি.টি.পি.টি",
		phone: "",
		subjects: ""
	});
	const [smcForm, setSmcForm] = (0, import_react.useState)({
		name: "",
		role: "অভিভাবক সদস্য",
		category: "পরিচালনা পর্ষদ",
		phone: ""
	});
	const [galleryFilter, setGalleryFilter] = (0, import_react.useState)("সব");
	const [galleryForm, setGalleryForm] = (0, import_react.useState)({
		title: "",
		category: "বিদ্যালয় কার্যক্রম",
		dateText: "২০২৬",
		caption: "",
		imageDataUrl: ""
	});
	const [portalForm, setPortalForm] = (0, import_react.useState)({
		name: "",
		badge: "গুরুত্বপূর্ণ লিংক",
		description: "",
		url: ""
	});
	const [exportingPdf, setExportingPdf] = (0, import_react.useState)(false);
	const [exportingWord, setExportingWord] = (0, import_react.useState)(false);
	const sheetRef = (0, import_react.useRef)(null);
	const schoolName = profile?.school || "৮২ নং কোলা সরকারি প্রাথমিক বিদ্যালয়";
	const schoolInfo = store?.schoolInfo || defaultStore.schoolInfo;
	const admissionsList = store?.admissions || [];
	const staffList = store?.staff || [];
	const smcList = store?.smcMembers || [];
	const galleryList = store?.gallery || [];
	const pendingAdmissionsCount = admissionsList.filter((a) => a.status === "অপেক্ষমাণ").length;
	const cornerResult = (0, import_react.useMemo)(() => {
		const q = cornerRollQuery.trim().toLowerCase();
		const matchedStudent = students.filter((s) => normalizeClassLevel(s.classLevel) === cornerClass).sort((a, b) => parseRollNum(a.roll) - parseRollNum(b.roll)).find((s) => !q || s.roll.trim().toLowerCase() === q || parseRollNum(s.roll) === parseRollNum(q) || s.name.toLowerCase().includes(q)) || null;
		const normTerm = normalizeTermName(cornerTerm);
		const matchedEval = evalRecords.find((r) => normalizeClassLevel(r.classLevel) === cornerClass && normalizeTermName(r.term) === normTerm && (!q ? matchedStudent ? r.roll.trim() === matchedStudent.roll.trim() || r.studentName.trim() === matchedStudent.name.trim() : true : r.roll.trim().toLowerCase() === q || parseRollNum(r.roll) === parseRollNum(q) || r.studentName.toLowerCase().includes(q))) || null;
		let recordedDays = 0;
		let presentDays = 0;
		if (matchedStudent) {
			const sk = matchedStudent.id || `${cornerClass}::${matchedStudent.roll}::${matchedStudent.name}`;
			Object.values(attendanceStore?.days || {}).forEach((dayRec) => {
				if (dayRec.classLevel !== cornerClass || dayRec.isHoliday) return;
				const e = dayRec.entries?.[sk];
				if (e) {
					recordedDays += 1;
					if (e.status === "P") presentDays += 1;
				}
			});
		}
		if (!matchedEval) return {
			student: matchedStudent,
			evalRecord: null,
			subjectRows: [],
			grandTotal: 0,
			maxTotal: 0,
			percentage: 0,
			attendanceDays: presentDays || null,
			workingDays: recordedDays || null
		};
		const schemas = getEvaluationSchemasForClass(cornerClass).filter((schema) => isSubjectEvaluatedForRecord(matchedEval, schema));
		let grandTotal = 0;
		let maxTotal = 0;
		const subjectRows = schemas.map((schema) => {
			const detail = resolveSubjectDetail2026(matchedEval, schema);
			const total = detail.continuousMarks + detail.summativeMarks;
			const passMarks = getSubjectPassMarks(schema.fullMarks, Boolean(matchedEval.isSpecialNeeds));
			const pct = schema.fullMarks > 0 ? Math.round(total / schema.fullMarks * 100) : 0;
			grandTotal += total;
			maxTotal += schema.fullMarks;
			return {
				schema,
				detail,
				total,
				passMarks,
				passed: total >= passMarks,
				nctbGrade: calculateNctbPrimaryGrade(pct, Boolean(matchedEval.isSpecialNeeds)),
				gpaGrade: calculateGpaGrade(pct, Boolean(matchedEval.isSpecialNeeds))
			};
		});
		const percentage = maxTotal > 0 ? Math.round(grandTotal / maxTotal * 100) : 0;
		return {
			student: matchedStudent,
			evalRecord: matchedEval,
			subjectRows,
			grandTotal,
			maxTotal,
			percentage,
			attendanceDays: recordedDays > 0 ? presentDays : matchedEval.attendanceDays ?? null,
			workingDays: recordedDays > 0 ? recordedDays : matchedEval.totalWorkingDays ?? null
		};
	}, [
		attendanceStore.days,
		cornerClass,
		cornerRollQuery,
		cornerTerm,
		evalRecords,
		students
	]);
	const handleSubmitAdmission = (e) => {
		e.preventDefault();
		if (!admForm.studentName.trim() || !admForm.fatherName.trim()) return;
		const item = {
			id: `adm-${Date.now()}`,
			submittedAt: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
			sessionYear: admForm.sessionYear,
			classLevel: admForm.classLevel,
			studentName: admForm.studentName.trim(),
			gender: admForm.gender,
			religion: admForm.religion,
			dob: admForm.dob || "-",
			birthRegNo: admForm.birthRegNo.trim() || "-",
			fatherName: admForm.fatherName.trim(),
			motherName: admForm.motherName.trim() || "-",
			guardianPhone: admForm.guardianPhone.trim() || "-",
			village: admForm.village.trim() || "-",
			previousSchool: admForm.previousSchool.trim() || void 0,
			status: "অপেক্ষমাণ"
		};
		setStore((prev) => ({
			...prev,
			admissions: [item, ...prev?.admissions || []]
		}));
		setAdmForm({
			...admForm,
			studentName: "",
			dob: "",
			birthRegNo: "",
			fatherName: "",
			motherName: "",
			guardianPhone: "",
			previousSchool: ""
		});
		setStatusBanner(`${item.studentName}-এর অনলাইন ভর্তি আবেদন সফলভাবে জমা হয়েছে।`);
	};
	const handleApproveAndEnroll = (app) => {
		const existingInClass = students.filter((s) => normalizeClassLevel(s.classLevel) === app.classLevel);
		const nextRoll = toBanglaDigit(String(existingInClass.length + 1).padStart(2, "0"));
		const newStudent = {
			id: `st-${Date.now()}`,
			classLevel: app.classLevel,
			section: "প্রযোজ্য নয়",
			roll: nextRoll,
			name: app.studentName,
			gender: app.gender,
			religion: app.religion,
			fatherName: app.fatherName,
			motherName: app.motherName,
			dob: app.dob,
			guardianPhone: app.guardianPhone,
			village: app.village,
			sessionYear: app.sessionYear
		};
		setStudents((prev) => [...prev, newStudent]);
		setStore((prev) => ({
			...prev,
			admissions: (prev?.admissions || []).map((a) => a.id === app.id ? {
				...a,
				status: "অনুমোদিত"
			} : a)
		}));
		setStatusBanner(`${app.studentName}-এর আবেদন অনুমোদন করে ${app.classLevel} (রোল ${nextRoll})-এ শিক্ষার্থী তালিকায় যুক্ত করা হয়েছে।`);
	};
	const handleAddStaff = (e) => {
		e.preventDefault();
		if (!staffForm.name.trim()) return;
		const member = {
			id: `staff-${Date.now()}`,
			name: staffForm.name.trim(),
			designation: staffForm.designation.trim() || "সহকারী শিক্ষক",
			qualification: staffForm.qualification.trim() || "স্নাতক",
			phone: staffForm.phone.trim() || "-",
			subjects: staffForm.subjects.trim() || "-"
		};
		setStore((prev) => ({
			...prev,
			staff: [...prev?.staff || [], member]
		}));
		setStaffForm({
			name: "",
			designation: "সহকারী শিক্ষক",
			qualification: "স্নাতক, বি.টি.পি.টি",
			phone: "",
			subjects: ""
		});
		setStatusBanner(`${member.name}-কে শিক্ষক তালিকায় যুক্ত করা হয়েছে।`);
	};
	const handleAddSmc = (e) => {
		e.preventDefault();
		if (!smcForm.name.trim()) return;
		const member = {
			id: `smc-${Date.now()}`,
			name: smcForm.name.trim(),
			role: smcForm.role.trim() || "সদস্য",
			category: smcForm.category.trim() || "অভিভাবক প্রতিনিধি",
			phone: smcForm.phone.trim() || "-"
		};
		setStore((prev) => ({
			...prev,
			smcMembers: [...prev?.smcMembers || [], member]
		}));
		setSmcForm({
			name: "",
			role: "অভিভাবক সদস্য",
			category: "পরিচালনা পর্ষদ",
			phone: ""
		});
		setStatusBanner(`${member.name}-কে পরিচালনা কমিটিতে যুক্ত করা হয়েছে।`);
	};
	const handleGalleryFileChange = async (e) => {
		const file = e.target.files?.[0];
		if (!file) return;
		try {
			const compressed = await compressImageToDataUrl(file);
			setGalleryForm((prev) => ({
				...prev,
				imageDataUrl: compressed
			}));
		} catch {
			setStatusBanner("ছবিটি প্রসেস করা যায়নি। অনুগ্রহ করে JPG বা PNG ছবি দিন।");
		} finally {
			e.target.value = "";
		}
	};
	const handleAddGalleryItem = (e) => {
		e.preventDefault();
		if (!galleryForm.title.trim() || !galleryForm.imageDataUrl) return;
		if (galleryList.length >= 16) {
			setStatusBanner("ডিভাইসের স্টোরেজ সুরক্ষার জন্য গ্যালারিতে সর্বোচ্চ ১৬টি ছবি সংরক্ষণ করা যাবে।");
			return;
		}
		const item = {
			id: `gal-${Date.now()}`,
			title: galleryForm.title.trim(),
			category: galleryForm.category,
			dateText: galleryForm.dateText.trim() || "২০২৬",
			caption: galleryForm.caption.trim(),
			imageDataUrl: galleryForm.imageDataUrl
		};
		setStore((prev) => ({
			...prev,
			gallery: [item, ...prev?.gallery || []]
		}));
		setGalleryForm({
			title: "",
			category: "বিদ্যালয় কার্যক্রম",
			dateText: "২০২৬",
			caption: "",
			imageDataUrl: ""
		});
		setStatusBanner(`"${item.title}" বিদ্যালয় গ্যালারিতে যুক্ত হয়েছে।`);
	};
	const handleAddCustomPortal = (e) => {
		e.preventDefault();
		if (!portalForm.name.trim() || !portalForm.url.trim()) return;
		const rawUrl = portalForm.url.trim();
		const safeUrl = /^https?:\/\//i.test(rawUrl) ? rawUrl : `https://${rawUrl}`;
		const item = {
			name: portalForm.name.trim(),
			badge: portalForm.badge.trim() || "পোর্টাল",
			description: portalForm.description.trim() || "প্রাতিষ্ঠানিক ও শিক্ষা পোর্টাল",
			url: safeUrl
		};
		setCustomPortals((prev) => [item, ...prev]);
		setPortalForm({
			name: "",
			badge: "গুরুত্বপূর্ণ লিংক",
			description: "",
			url: ""
		});
		setStatusBanner(`"${item.name}" পোর্টাল তালিকায় যুক্ত হয়েছে।`);
	};
	const filteredAdmissions = (0, import_react.useMemo)(() => {
		return admissionsList.filter((a) => admissionFilter === "সকল" || a.status === admissionFilter);
	}, [admissionsList, admissionFilter]);
	const filteredGallery = (0, import_react.useMemo)(() => {
		return galleryList.filter((g) => galleryFilter === "সব" || g.category === galleryFilter);
	}, [galleryList, galleryFilter]);
	const allPortals = (0, import_react.useMemo)(() => [...customPortals, ...OFFICIAL_PORTALS], [customPortals]);
	const handleExportPdf = async () => {
		if (!sheetRef.current || exportingPdf) return;
		setExportingPdf(true);
		try {
			await exportElementToA4Pdf(sheetRef.current, `school-portal-${activeTab}`);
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
				filename: `school-portal-${activeTab}`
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
		title: "বিদ্যালয় পোর্টাল, অনলাইন ভর্তি ও ফলাফল কর্নার",
		subtitle: "প্রতিষ্ঠান পরিচিতি, অনলাইন ভর্তি আবেদন, তাৎক্ষণিক ফলাফল যাচাই, শিক্ষক-এসএমসি তালিকা ও গ্যালারি",
		onNavigate,
		onPrint: () => triggerSmartPrint({
			element: sheetRef.current,
			filename: `school-portal-${activeTab}`
		}),
		printLabel: "A4 প্রিন্ট",
		onExportPdf: handleExportPdf,
		exportingPdf,
		onExportWord: handleExportWord,
		exportingWord,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "no-print mb-5 rounded-2xl border border-stone-200 bg-white p-3.5 space-y-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-1.5",
					children: [
						{
							id: "about",
							label: "প্রতিষ্ঠান ও বাণী",
							icon: Building2
						},
						{
							id: "admission",
							label: pendingAdmissionsCount > 0 ? `অনলাইন ভর্তি (${toBanglaDigit(pendingAdmissionsCount)})` : "অনলাইন ভর্তি আবেদন",
							icon: UserPlus
						},
						{
							id: "student_corner",
							label: "শিক্ষার্থী কর্নার ও ফলাফল",
							icon: GraduationCap
						},
						{
							id: "staff_smc",
							label: "শিক্ষক ও পরিচালনা কমিটি",
							icon: Users
						},
						{
							id: "gallery_portals",
							label: "ফটো গ্যালারি ও সরকারি পোর্টাল",
							icon: Globe
						}
					].map((tab) => {
						const Icon = tab.icon;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setActiveTab(tab.id),
							className: `inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${activeTab === tab.id ? "bg-[#0F2922] text-white" : "border border-stone-200 bg-stone-50 text-slate-700 hover:bg-stone-100"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								className: "h-4 w-4",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tab.label })]
						}, tab.id);
					})
				})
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
			activeTab === "about" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				ref: sheetRef,
				className: "space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "rounded-3xl bg-[#102A23] text-white p-6 sm:p-8 space-y-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: "/assets/aistudio/3840px-Government_Seal_of_Bangladesh.svg__1__2d6f6b7f.png",
									alt: "গণপ্রজাতন্ত্রী বাংলাদেশ সরকার",
									className: "h-14 w-14 rounded-full bg-white p-0.5 object-contain shrink-0"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-emerald-200",
										children: [
											"স্থাপিত: ",
											schoolInfo.establishedYear || "১৯৭৩",
											" ·",
											" ",
											profile.upazila || "আশাশুনি",
											", ",
											profile.district || "সাতক্ষীরা"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-xl sm:text-2xl font-bold tracking-tight mt-0.5",
										children: schoolName
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs sm:text-sm text-emerald-100/90 mt-1",
										children: schoolInfo.motto
									})
								] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: "/assets/aistudio/IMG_37af5b1e-49c8-43ce-b5f9-886334f0761d_f8bf63d3.png",
									alt: "প্রাথমিক শিক্ষা অধিদপ্তর",
									className: "h-12 w-12 rounded-xl bg-white p-0.5 object-contain shrink-0"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setEditingInfo((v) => !v),
									className: "no-print inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-white/15 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/25 whitespace-nowrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, {
										className: "h-3.5 w-3.5",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: editingInfo ? "সম্পাদনা বন্ধ" : "তথ্য সম্পাদনা" })]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-white/15 pt-4 tabular-nums",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-white/10 p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-emerald-200",
										children: "মোট শিক্ষার্থী"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xl font-bold mt-0.5",
										children: [toBanglaDigit(students.length), " জন"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-white/10 p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-emerald-200",
										children: "শিক্ষকমণ্ডলী"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xl font-bold mt-0.5",
										children: [toBanglaDigit(staffList.length), " জন"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-white/10 p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-emerald-200",
										children: "পরিচালনা কমিটি (SMC)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xl font-bold mt-0.5",
										children: [toBanglaDigit(smcList.length), " জন"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-white/10 p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-emerald-200",
										children: "ভর্তি আবেদন"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xl font-bold mt-0.5",
										children: [toBanglaDigit(admissionsList.length), " টি"]
									})]
								})
							]
						})]
					}),
					editingInfo && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "no-print rounded-2xl border border-emerald-200 bg-white p-5 space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-bold text-slate-900",
								children: "বিদ্যালয় পোর্টাল তথ্য সম্পাদনা"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs font-semibold text-slate-600 mb-1",
										children: "স্থাপিত সাল"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: schoolInfo.establishedYear,
										onChange: (e) => setStore((prev) => ({
											...prev,
											schoolInfo: {
												...prev?.schoolInfo || defaultStore.schoolInfo,
												establishedYear: e.target.value
											}
										})),
										className: "w-full h-10 rounded-xl border border-stone-200 px-3 text-sm"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs font-semibold text-slate-600 mb-1",
										children: "EMIS / বিদ্যালয় কোড"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: schoolInfo.emisCode,
										onChange: (e) => setStore((prev) => ({
											...prev,
											schoolInfo: {
												...prev?.schoolInfo || defaultStore.schoolInfo,
												emisCode: e.target.value
											}
										})),
										className: "w-full h-10 rounded-xl border border-stone-200 px-3 text-sm"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs font-semibold text-slate-600 mb-1",
										children: "মূলমন্ত্র"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: schoolInfo.motto,
										onChange: (e) => setStore((prev) => ({
											...prev,
											schoolInfo: {
												...prev?.schoolInfo || defaultStore.schoolInfo,
												motto: e.target.value
											}
										})),
										className: "w-full h-10 rounded-xl border border-stone-200 px-3 text-sm"
									})] })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-600 mb-1",
								children: "বিদ্যালয়ের ইতিহাস ও পরিচিতি"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								rows: 3,
								value: schoolInfo.history,
								onChange: (e) => setStore((prev) => ({
									...prev,
									schoolInfo: {
										...prev?.schoolInfo || defaultStore.schoolInfo,
										history: e.target.value
									}
								})),
								className: "w-full rounded-xl border border-stone-200 p-3 text-sm"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 md:grid-cols-2 gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-semibold text-slate-600 mb-1",
									children: "প্রধান শিক্ষকের বাণী"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									rows: 3,
									value: schoolInfo.headTeacherMessage,
									onChange: (e) => setStore((prev) => ({
										...prev,
										schoolInfo: {
											...prev?.schoolInfo || defaultStore.schoolInfo,
											headTeacherMessage: e.target.value
										}
									})),
									className: "w-full rounded-xl border border-stone-200 p-3 text-sm"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-semibold text-slate-600 mb-1",
									children: "সভাপতির বাণী"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									rows: 3,
									value: schoolInfo.presidentMessage,
									onChange: (e) => setStore((prev) => ({
										...prev,
										schoolInfo: {
											...prev?.schoolInfo || defaultStore.schoolInfo,
											presidentMessage: e.target.value
										}
									})),
									className: "w-full rounded-xl border border-stone-200 p-3 text-sm"
								})] })]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-stone-200 bg-white p-6 space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base font-bold text-slate-900",
							children: "প্রতিষ্ঠানের ইতিহাস ও পরিচিতি"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-slate-700 leading-relaxed",
							children: schoolInfo.history
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 md:grid-cols-2 gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "rounded-2xl border border-stone-200 bg-white p-5 space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm sm:text-base font-bold text-emerald-900",
								children: "প্রধান শিক্ষকের বাণী"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs sm:text-sm text-slate-700 leading-relaxed",
								children: schoolInfo.headTeacherMessage
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "rounded-2xl border border-stone-200 bg-white p-5 space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "text-sm sm:text-base font-bold text-emerald-900",
								children: [schoolInfo.presidentName, "-এর বাণী"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs sm:text-sm text-slate-700 leading-relaxed",
								children: schoolInfo.presidentMessage
							})]
						})]
					})
				]
			}),
			activeTab === "admission" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				ref: sheetRef,
				className: "grid grid-cols-1 lg:grid-cols-12 gap-5 items-start",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSubmitAdmission,
					className: "no-print lg:col-span-5 rounded-2xl border border-stone-200 bg-white p-5 space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base font-bold text-slate-900 border-b border-stone-100 pb-2.5",
							children: "নতুন অনলাইন ভর্তি আবেদন ফরম"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-700 mb-1",
								children: "ভর্তিচ্ছু শ্রেণি"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: admForm.classLevel,
								onChange: (e) => setAdmForm({
									...admForm,
									classLevel: e.target.value
								}),
								className: "w-full h-10 rounded-xl border border-stone-200 bg-stone-50 px-3 text-xs sm:text-sm",
								children: CLASS_LEVELS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: c,
									children: c
								}, c))
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-700 mb-1",
								children: "শিক্ষাবর্ষ"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: admForm.sessionYear,
								onChange: (e) => setAdmForm({
									...admForm,
									sessionYear: e.target.value
								}),
								className: "w-full h-10 rounded-xl border border-stone-200 bg-stone-50 px-3 text-sm"
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-semibold text-slate-700 mb-1",
							children: "শিক্ষার্থীর পূর্ণ নাম *"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							required: true,
							value: admForm.studentName,
							onChange: (e) => setAdmForm({
								...admForm,
								studentName: e.target.value
							}),
							placeholder: "বাংলায় পূর্ণ নাম লিখুন",
							className: "w-full h-10 rounded-xl border border-stone-200 bg-stone-50 px-3 text-sm"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-700 mb-1",
								children: "লিঙ্গ"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: admForm.gender,
								onChange: (e) => setAdmForm({
									...admForm,
									gender: e.target.value
								}),
								className: "w-full h-10 rounded-xl border border-stone-200 bg-stone-50 px-3 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "ছাত্র",
									children: "ছাত্র"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "ছাত্রী",
									children: "ছাত্রী"
								})]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-700 mb-1",
								children: "ধর্ম"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: admForm.religion,
								onChange: (e) => setAdmForm({
									...admForm,
									religion: e.target.value
								}),
								className: "w-full h-10 rounded-xl border border-stone-200 bg-stone-50 px-3 text-sm",
								children: STUDENT_RELIGIONS.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: r,
									children: r
								}, r))
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-700 mb-1",
								children: "জন্ম তারিখ"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "date",
								value: admForm.dob,
								onChange: (e) => setAdmForm({
									...admForm,
									dob: e.target.value
								}),
								className: "w-full h-10 rounded-xl border border-stone-200 bg-stone-50 px-3 text-xs sm:text-sm"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-700 mb-1",
								children: "জন্মনিবন্ধন নম্বর"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: admForm.birthRegNo,
								onChange: (e) => setAdmForm({
									...admForm,
									birthRegNo: e.target.value
								}),
								placeholder: "১৭ ডিজিট নম্বর",
								className: "w-full h-10 rounded-xl border border-stone-200 bg-stone-50 px-3 text-sm tabular-nums"
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-700 mb-1",
								children: "পিতার নাম *"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								required: true,
								value: admForm.fatherName,
								onChange: (e) => setAdmForm({
									...admForm,
									fatherName: e.target.value
								}),
								className: "w-full h-10 rounded-xl border border-stone-200 bg-stone-50 px-3 text-sm"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-700 mb-1",
								children: "মাতার নাম"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: admForm.motherName,
								onChange: (e) => setAdmForm({
									...admForm,
									motherName: e.target.value
								}),
								className: "w-full h-10 rounded-xl border border-stone-200 bg-stone-50 px-3 text-sm"
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-700 mb-1",
								children: "অভিভাবকের মোবাইল"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "tel",
								value: admForm.guardianPhone,
								onChange: (e) => setAdmForm({
									...admForm,
									guardianPhone: e.target.value
								}),
								placeholder: "017...",
								className: "w-full h-10 rounded-xl border border-stone-200 bg-stone-50 px-3 text-sm tabular-nums"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-700 mb-1",
								children: "গ্রাম / ঠিকানা"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: admForm.village,
								onChange: (e) => setAdmForm({
									...admForm,
									village: e.target.value
								}),
								className: "w-full h-10 rounded-xl border border-stone-200 bg-stone-50 px-3 text-sm"
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "submit",
							className: "w-full inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-emerald-700 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, {
								className: "h-4 w-4",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ভর্তি আবেদন জমা দিন" })]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-7 a4-paper-sheet relative rounded-2xl border border-stone-200 bg-white p-5 sm:p-6 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficialWatermark, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficialA4Letterhead, {
							schoolName,
							addressLine: `${profile.villagePost ? `${profile.villagePost}, ` : ""}${profile.upazila || "আশাশুনি"}, ${profile.district || "সাতক্ষীরা"}`,
							documentTitle: "অনলাইন ভর্তি আবেদন রেজিস্টার ২০২৬",
							subtitle: `মোট আবেদন: ${toBanglaDigit(admissionsList.length)}টি`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "no-print flex flex-wrap gap-1.5",
							children: [
								"সকল",
								"অপেক্ষমাণ",
								"অনুমোদিত",
								"বাতিল"
							].map((st) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setAdmissionFilter(st),
								className: `min-h-[36px] rounded-xl px-3 py-1 text-xs font-semibold ${admissionFilter === st ? "bg-[#0F2922] text-white" : "border border-stone-200 bg-stone-50 text-slate-700"}`,
								children: st
							}, st))
						}),
						filteredAdmissions.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-xl border border-stone-200 bg-stone-50 p-6 text-center text-xs sm:text-sm text-slate-500",
							children: "এই বিভাগে কোনো ভর্তি আবেদন নেই।"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-3",
							children: filteredAdmissions.map((app) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "rounded-xl border border-stone-200 p-4 space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs font-semibold text-emerald-800",
										children: [
											app.classLevel,
											" · শিক্ষাবর্ষ ",
											app.sessionYear,
											" · অবস্থা: ",
											app.status
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
										className: "text-sm sm:text-base font-bold text-slate-900 mt-0.5",
										children: [
											app.studentName,
											" (",
											app.gender,
											" · ",
											app.religion,
											")"
										]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "no-print flex flex-wrap items-center gap-1.5",
										children: [app.status !== "অনুমোদিত" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => handleApproveAndEnroll(app),
											className: "inline-flex min-h-[36px] items-center gap-1 rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, {
												className: "h-3.5 w-3.5",
												"aria-hidden": "true"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "অনুমোদন ও ভর্তি করুন" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setStore((prev) => ({
												...prev,
												admissions: prev.admissions.filter((a) => a.id !== app.id)
											})),
											"aria-label": "মুছুন",
											className: "p-1.5 text-slate-400 hover:text-rose-700",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-slate-600",
									children: [
										"পিতা: ",
										app.fatherName,
										" · মাতা: ",
										app.motherName,
										" · মোবাইল:",
										" ",
										app.guardianPhone,
										" · গ্রাম: ",
										app.village
									]
								})]
							}, app.id))
						})
					]
				})]
			}),
			activeTab === "student_corner" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "no-print rounded-2xl border border-stone-200 bg-white p-4 sm:p-5 space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base font-bold text-slate-900",
							children: "শিক্ষার্থী কর্নার ও তাৎক্ষণিক ফলাফল অনুসন্ধান"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500 mt-0.5",
							children: "শ্রেণি, প্রান্তিক ও রোল/নাম লিখে তাৎক্ষণিক ফলাফল, হাজিরা ও প্রশংসাপত্র দেখুন"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => onNavigate("students"),
								className: "inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3 text-xs font-semibold text-slate-800 hover:bg-stone-100",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "আইডি ও প্রবেশপত্র" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onNavigate("certificates"),
								className: "inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3 text-xs font-semibold text-slate-800 hover:bg-stone-100",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, {
									className: "h-3.5 w-3.5 text-emerald-700",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "সনদ ও ছাড়পত্র" })]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-600 mb-1",
								children: "শ্রেণি"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: cornerClass,
								onChange: (e) => setCornerClass(e.target.value),
								className: "w-full h-10 rounded-xl border border-stone-200 bg-stone-50 px-3 text-sm font-semibold",
								children: CLASS_LEVELS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: c,
									children: c
								}, c))
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-600 mb-1",
								children: "প্রান্তিক"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: cornerTerm,
								onChange: (e) => setCornerTerm(e.target.value),
								className: "w-full h-10 rounded-xl border border-stone-200 bg-stone-50 px-3 text-sm font-semibold",
								children: EVALUATION_TERMS.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: t,
									children: t
								}, t))
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-600 mb-1",
								children: "রোল নম্বর বা শিক্ষার্থীর নাম"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
									className: "h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: cornerRollQuery,
									onChange: (e) => setCornerRollQuery(e.target.value),
									placeholder: "যেমন: ০১ বা তাসনিম",
									className: "w-full h-10 rounded-xl border border-stone-200 bg-stone-50 pl-9 pr-3 text-sm"
								})]
							})] })
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					ref: sheetRef,
					className: "a4-paper-sheet relative rounded-2xl border border-stone-200 bg-white p-5 sm:p-8 space-y-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficialWatermark, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficialA4Letterhead, {
							schoolName,
							addressLine: `${profile.villagePost ? `${profile.villagePost}, ` : ""}${profile.upazila || "আশাশুনি"}, ${profile.district || "সাতক্ষীরা"}`,
							documentTitle: `শিক্ষার্থী প্রগতি ও ফলাফল বিবরণী — ${cornerClass}`,
							subtitle: `পরীক্ষা / মূল্যায়ন: ${cornerTerm}`
						}),
						!cornerResult.evalRecord && !cornerResult.student ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-xl border border-stone-200 bg-stone-50 p-6 text-center text-xs sm:text-sm text-slate-600",
							children: "এই শ্রেণি ও রোলের কোনো মূল্যায়ন ফলাফল এখনো সংরক্ষিত নেই। মূল্যায়ন রেকর্ড থেকে নম্বর এন্ট্রি করুন।"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-xl border border-stone-200 bg-stone-50 p-4 text-xs sm:text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-slate-500 text-xs",
									children: "শিক্ষার্থীর নাম"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-bold text-slate-900",
									children: cornerResult.evalRecord?.studentName || cornerResult.student?.name
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-slate-500 text-xs",
									children: "রোল ও শ্রেণি"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-bold text-slate-900 tabular-nums",
									children: [
										"রোল ",
										toBanglaDigit(cornerResult.evalRecord?.roll || cornerResult.student?.roll || "-"),
										" · ",
										cornerClass
									]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-slate-500 text-xs",
									children: "মোট প্রাপ্ত নম্বর"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-bold text-emerald-800 tabular-nums",
									children: cornerResult.evalRecord && cornerResult.maxTotal > 0 ? `${toBanglaDigit(cornerResult.grandTotal)} / ${toBanglaDigit(cornerResult.maxTotal)} (${toBanglaDigit(cornerResult.percentage)}%)` : "এখনো নম্বর এন্ট্রি হয়নি"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-slate-500 text-xs",
									children: "উপস্থিতি"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-bold text-slate-900 tabular-nums",
									children: cornerResult.workingDays ? `${toBanglaDigit(cornerResult.attendanceDays || 0)} / ${toBanglaDigit(cornerResult.workingDays)} দিন` : "তথ্য যুক্ত হয়নি"
								})] })
							]
						}), cornerResult.subjectRows.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-x-auto",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full border-collapse text-xs sm:text-sm tabular-nums",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "bg-stone-100 text-slate-900",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "border border-slate-300 px-3 py-2 text-left",
											children: "বিষয়"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "border border-slate-300 px-2 py-2 text-center",
											children: "পূর্ণমান"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "border border-slate-300 px-2 py-2 text-center",
											children: "ধারাবাহিক (CA)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "border border-slate-300 px-2 py-2 text-center",
											children: "সামষ্টিক (SA)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "border border-slate-300 px-2 py-2 text-center",
											children: "মোট"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "border border-slate-300 px-2 py-2 text-center",
											children: "NCTB গ্রেড / GPA"
										})
									]
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: cornerResult.subjectRows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "border border-slate-300 px-3 py-2 font-semibold",
										children: row.schema.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "border border-slate-300 px-2 py-2 text-center",
										children: toBanglaDigit(row.schema.fullMarks)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "border border-slate-300 px-2 py-2 text-center",
										children: toBanglaDigit(row.detail.continuousMarks)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "border border-slate-300 px-2 py-2 text-center",
										children: toBanglaDigit(row.detail.summativeMarks)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "border border-slate-300 px-2 py-2 text-center font-bold",
										children: toBanglaDigit(row.total)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "border border-slate-300 px-2 py-2 text-center font-semibold",
										children: [
											row.nctbGrade.grade,
											" (GPA ",
											toBanglaDigit(row.gpaGrade.gpa),
											")"
										]
									})
								] }, row.schema.id)) })]
							})
						})] })
					]
				})]
			}),
			activeTab === "staff_smc" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: sheetRef,
				className: "space-y-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "a4-paper-sheet relative rounded-2xl border border-stone-200 bg-white p-5 sm:p-7 space-y-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficialWatermark, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficialA4Letterhead, {
							schoolName,
							addressLine: `${profile.villagePost ? `${profile.villagePost}, ` : ""}${profile.upazila || "আশাশুনি"}, ${profile.district || "সাতক্ষীরা"}`,
							documentTitle: "শিক্ষক-কর্মচারী ও বিদ্যালয় পরিচালনা পর্ষদ (SMC)",
							subtitle: `শিক্ষক: ${toBanglaDigit(staffList.length)} জন · এসএমসি সদস্য: ${toBanglaDigit(smcList.length)} জন`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm sm:text-base font-bold text-slate-900",
								children: "শিক্ষকমণ্ডলীর তালিকা"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 md:grid-cols-2 gap-3",
								children: staffList.map((st) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "rounded-xl border border-stone-200 p-4 flex items-start justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-semibold text-emerald-800",
												children: st.designation
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: "text-sm sm:text-base font-bold text-slate-900",
												children: st.name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-slate-600",
												children: ["যোগ্যতা: ", st.qualification]
											}),
											st.subjects && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-slate-600",
												children: ["পাঠদান বিষয়: ", st.subjects]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-slate-700 font-medium tabular-nums",
												children: ["মোবাইল: ", st.phone]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setStore((prev) => ({
											...prev,
											staff: prev.staff.filter((x) => x.id !== st.id)
										})),
										"aria-label": "মুছুন",
										className: "no-print p-1.5 text-slate-400 hover:text-rose-700",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
									})]
								}, st.id))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleAddStaff,
							className: "no-print rounded-xl border border-stone-200 bg-stone-50 p-4 grid grid-cols-1 sm:grid-cols-5 gap-2.5 items-end",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[11px] font-semibold text-slate-700 mb-1",
									children: "শিক্ষকের নাম *"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									required: true,
									value: staffForm.name,
									onChange: (e) => setStaffForm({
										...staffForm,
										name: e.target.value
									}),
									className: "w-full h-9 rounded-lg border border-stone-200 bg-white px-2.5 text-xs"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[11px] font-semibold text-slate-700 mb-1",
									children: "পদবি"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: staffForm.designation,
									onChange: (e) => setStaffForm({
										...staffForm,
										designation: e.target.value
									}),
									className: "w-full h-9 rounded-lg border border-stone-200 bg-white px-2.5 text-xs"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[11px] font-semibold text-slate-700 mb-1",
									children: "শিক্ষাগত যোগ্যতা"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: staffForm.qualification,
									onChange: (e) => setStaffForm({
										...staffForm,
										qualification: e.target.value
									}),
									className: "w-full h-9 rounded-lg border border-stone-200 bg-white px-2.5 text-xs"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[11px] font-semibold text-slate-700 mb-1",
									children: "মোবাইল"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: staffForm.phone,
									onChange: (e) => setStaffForm({
										...staffForm,
										phone: e.target.value
									}),
									className: "w-full h-9 rounded-lg border border-stone-200 bg-white px-2.5 text-xs"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "submit",
									className: "inline-flex h-9 items-center justify-center gap-1 rounded-lg bg-emerald-700 px-3 text-xs font-semibold text-white hover:bg-emerald-800",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
										className: "h-3.5 w-3.5",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "শিক্ষক যুক্ত" })]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3 pt-2 border-t border-stone-100",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm sm:text-base font-bold text-slate-900",
									children: "বিদ্যালয় পরিচালনা কমিটি (SMC / PTA)"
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
													children: "নাম"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "border border-slate-300 px-3 py-2 text-left",
													children: "পদের নাম"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "border border-slate-300 px-3 py-2 text-left",
													children: "ধরন"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "border border-slate-300 px-3 py-2 text-left",
													children: "মোবাইল"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "no-print border border-slate-300 px-2 py-2 text-center w-14",
													children: "মুছুন"
												})
											]
										}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: smcList.map((m, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "border border-slate-300 px-3 py-2 text-center tabular-nums font-bold",
												children: toBanglaDigit(i + 1)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "border border-slate-300 px-3 py-2 font-semibold",
												children: m.name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "border border-slate-300 px-3 py-2",
												children: m.role
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "border border-slate-300 px-3 py-2",
												children: m.category
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "border border-slate-300 px-3 py-2 tabular-nums",
												children: m.phone
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "no-print border border-slate-300 px-2 py-2 text-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setStore((prev) => ({
														...prev,
														smcMembers: prev.smcMembers.filter((x) => x.id !== m.id)
													})),
													"aria-label": "মুছুন",
													className: "p-1 text-slate-400 hover:text-rose-700",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
												})
											})
										] }, m.id)) })]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: handleAddSmc,
									className: "no-print rounded-xl border border-stone-200 bg-stone-50 p-4 grid grid-cols-1 sm:grid-cols-5 gap-2.5 items-end",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-[11px] font-semibold text-slate-700 mb-1",
											children: "সদস্যের নাম *"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											required: true,
											value: smcForm.name,
											onChange: (e) => setSmcForm({
												...smcForm,
												name: e.target.value
											}),
											className: "w-full h-9 rounded-lg border border-stone-200 bg-white px-2.5 text-xs"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-[11px] font-semibold text-slate-700 mb-1",
											children: "পদবি"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: smcForm.role,
											onChange: (e) => setSmcForm({
												...smcForm,
												role: e.target.value
											}),
											className: "w-full h-9 rounded-lg border border-stone-200 bg-white px-2.5 text-xs"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-[11px] font-semibold text-slate-700 mb-1",
											children: "ধরন"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: smcForm.category,
											onChange: (e) => setSmcForm({
												...smcForm,
												category: e.target.value
											}),
											className: "w-full h-9 rounded-lg border border-stone-200 bg-white px-2.5 text-xs"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-[11px] font-semibold text-slate-700 mb-1",
											children: "মোবাইল"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: smcForm.phone,
											onChange: (e) => setSmcForm({
												...smcForm,
												phone: e.target.value
											}),
											className: "w-full h-9 rounded-lg border border-stone-200 bg-white px-2.5 text-xs"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "submit",
											className: "inline-flex h-9 items-center justify-center gap-1 rounded-lg bg-[#0F2922] px-3 text-xs font-semibold text-white hover:bg-emerald-950",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
												className: "h-3.5 w-3.5",
												"aria-hidden": "true"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "সদস্য যুক্ত" })]
										})
									]
								})
							]
						})
					]
				})
			}),
			activeTab === "gallery_portals" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				ref: sheetRef,
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-2xl border border-stone-200 bg-white p-5 sm:p-6 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-base font-bold text-slate-900",
								children: "বিদ্যালয় ফটো গ্যালারি"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-500 mt-0.5",
								children: "বিদ্যালয়ের অনুষ্ঠান, ক্রীড়া, সমাবেশ ও শ্রেণিকক্ষের কার্যক্রমের ছবি সংরক্ষণ"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "no-print flex flex-wrap gap-1.5",
								children: [
									"সব",
									"বিদ্যালয় কার্যক্রম",
									"জাতীয় দিবস",
									"ক্রীড়া ও সংস্কৃতি",
									"অভিভাবক সমাবেশ"
								].map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setGalleryFilter(c),
									className: `min-h-[34px] rounded-lg px-2.5 py-1 text-xs font-semibold ${galleryFilter === c ? "bg-emerald-700 text-white" : "border border-stone-200 bg-stone-50 text-slate-700"}`,
									children: c
								}, c))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleAddGalleryItem,
							className: "no-print rounded-xl border border-stone-200 bg-stone-50 p-4 grid grid-cols-1 sm:grid-cols-5 gap-3 items-end",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[11px] font-semibold text-slate-700 mb-1",
									children: "ছবির শিরোনাম *"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									required: true,
									value: galleryForm.title,
									onChange: (e) => setGalleryForm({
										...galleryForm,
										title: e.target.value
									}),
									placeholder: "যেমন: স্বাধীনতা দিবস অনুষ্ঠান",
									className: "w-full h-9 rounded-lg border border-stone-200 bg-white px-2.5 text-xs"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[11px] font-semibold text-slate-700 mb-1",
									children: "বিভাগ"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: galleryForm.category,
									onChange: (e) => setGalleryForm({
										...galleryForm,
										category: e.target.value
									}),
									className: "w-full h-9 rounded-lg border border-stone-200 bg-white px-2 text-xs",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "বিদ্যালয় কার্যক্রম",
											children: "বিদ্যালয় কার্যক্রম"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "জাতীয় দিবস",
											children: "জাতীয় দিবস"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "ক্রীড়া ও সংস্কৃতি",
											children: "ক্রীড়া ও সংস্কৃতি"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "অভিভাবক সমাবেশ",
											children: "অভিভাবক সমাবেশ"
										})
									]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[11px] font-semibold text-slate-700 mb-1",
									children: "সংক্ষিপ্ত বিবরণ"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: galleryForm.caption,
									onChange: (e) => setGalleryForm({
										...galleryForm,
										caption: e.target.value
									}),
									placeholder: "ঐচ্ছিক",
									className: "w-full h-9 rounded-lg border border-stone-200 bg-white px-2.5 text-xs"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "inline-flex w-full h-9 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-emerald-300 bg-white px-3 text-xs font-semibold text-emerald-900 hover:bg-emerald-50",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, {
											className: "h-3.5 w-3.5",
											"aria-hidden": "true"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: galleryForm.imageDataUrl ? "ছবি নির্বাচিত ✓" : "ছবি নির্বাচন" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "file",
											accept: "image/*",
											onChange: handleGalleryFileChange,
											className: "sr-only"
										})
									]
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "submit",
									disabled: !galleryForm.imageDataUrl,
									className: "inline-flex h-9 items-center justify-center gap-1 rounded-lg bg-emerald-700 px-3 text-xs font-semibold text-white hover:bg-emerald-800 disabled:opacity-50",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
										className: "h-3.5 w-3.5",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "গ্যালারিতে যোগ" })]
								})
							]
						}),
						filteredGallery.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-stone-200 bg-stone-50 p-6 text-center text-xs sm:text-sm text-slate-500 flex flex-col items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image$1, {
								className: "h-7 w-7 text-slate-400",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "এখনো কোনো ছবি যুক্ত করা হয়নি। উপরের ফরম থেকে অনুষ্ঠান বা শ্রেণিকক্ষের ছবি যুক্ত করুন।" })]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
							children: filteredGallery.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "rounded-xl border border-stone-200 overflow-hidden bg-white flex flex-col",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: item.imageDataUrl,
									alt: item.title,
									className: "h-44 w-full object-cover"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3.5 flex items-start justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] font-semibold text-emerald-800",
											children: [
												item.category,
												" · ",
												item.dateText
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-sm font-bold text-slate-900 mt-0.5",
											children: item.title
										}),
										item.caption && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-slate-600 mt-1",
											children: item.caption
										})
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setStore((prev) => ({
											...prev,
											gallery: prev.gallery.filter((g) => g.id !== item.id)
										})),
										"aria-label": "ছবি মুছুন",
										className: "no-print p-1 text-slate-400 hover:text-rose-700",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
									})]
								})]
							}, item.id))
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-2xl border border-stone-200 bg-white p-5 sm:p-6 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base font-bold text-slate-900",
							children: "প্রাথমিক শিক্ষা ও সরকারি গুরুত্বপূর্ণ পোর্টালসমূহ"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500 mt-0.5",
							children: "IPEMIS, উপবৃত্তি (PESP), DPE, NCTB, মুক্তপাঠ ও কাস্টম শিক্ষা লিংক"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3",
							children: allPortals.map((portal) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: portal.url,
								target: "_blank",
								rel: "noopener noreferrer",
								className: "rounded-xl border border-stone-200 bg-stone-50/70 p-4 hover:border-emerald-700 hover:bg-emerald-50/30 transition-colors flex flex-col justify-between gap-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-semibold text-emerald-800",
										children: portal.badge
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
										className: "text-sm font-bold text-slate-900 mt-0.5 flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: portal.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
											className: "h-3.5 w-3.5 text-slate-400 shrink-0",
											"aria-hidden": "true"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-slate-600 mt-1 leading-relaxed",
										children: portal.description
									})
								] })
							}, `${portal.name}-${portal.url}`))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleAddCustomPortal,
							className: "no-print rounded-xl border border-stone-200 bg-stone-50 p-4 grid grid-cols-1 sm:grid-cols-4 gap-2.5 items-end",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[11px] font-semibold text-slate-700 mb-1",
									children: "পোর্টালের নাম *"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									required: true,
									value: portalForm.name,
									onChange: (e) => setPortalForm({
										...portalForm,
										name: e.target.value
									}),
									placeholder: "যেমন: জেলা প্রাথমিক শিক্ষা অফিস",
									className: "w-full h-9 rounded-lg border border-stone-200 bg-white px-2.5 text-xs"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[11px] font-semibold text-slate-700 mb-1",
									children: "ওয়েবসাইট লিংক (URL) *"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									required: true,
									value: portalForm.url,
									onChange: (e) => setPortalForm({
										...portalForm,
										url: e.target.value
									}),
									placeholder: "https://...",
									className: "w-full h-9 rounded-lg border border-stone-200 bg-white px-2.5 text-xs"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[11px] font-semibold text-slate-700 mb-1",
									children: "বিবরণ"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: portalForm.description,
									onChange: (e) => setPortalForm({
										...portalForm,
										description: e.target.value
									}),
									placeholder: "সংক্ষিপ্ত তথ্য",
									className: "w-full h-9 rounded-lg border border-stone-200 bg-white px-2.5 text-xs"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "submit",
									className: "inline-flex h-9 items-center justify-center gap-1 rounded-lg bg-[#0F2922] px-3 text-xs font-semibold text-white hover:bg-emerald-950",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
										className: "h-3.5 w-3.5",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "পোর্টাল যুক্ত করুন" })]
								})
							]
						})
					]
				})]
			})
		]
	});
}
export { SchoolPortalPage as default };
