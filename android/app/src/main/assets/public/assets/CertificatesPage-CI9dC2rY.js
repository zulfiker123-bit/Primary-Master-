import { r as __toESM } from "./rolldown-runtime-nwr4M8im.js";
import { r as require_react, t as require_jsx_runtime } from "./vendor-react-CKX9jmRI.js";
import { J as FileCheck, U as FileText, vt as Award } from "./vendor-ui-DqsLE8sb.js";
import { E as toBanglaDigit, S as calculateNctbPrimaryGrade, a as GOVT_MONOGRAM_SRC, c as useLocalStorage, i as DPE_LOGO_SRC, k as CLASS_LEVELS, w as getFormattedBanglaDate } from "./index-BzaShOrQ.js";
import { n as smartExportWord, t as PageShell } from "./PageShell-Co4Jloln.js";
import { f as resolveSubjectDetail2026, l as getEvaluationSchemasForClass, r as applyClassSubjectConfig } from "./evaluationSchema2026-cmpkKK7Z.js";
import { n as exportElementToA4Pdf, t as triggerSmartPrint } from "./printHelper-DB04DorP.js";
// src/pages/CertificatesPage.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var GRADE_SCALE_ROWS = [
	{
		range: "৮০%–১০০%",
		grade: "A",
		point: "অতি উত্তম"
	},
	{
		range: "৬০%–৭৯%",
		grade: "B",
		point: "উত্তম"
	},
	{
		range: "৪০%–৫৯%",
		grade: "C",
		point: "সন্তোষজনক"
	},
	{
		range: "০%–৩৯%",
		grade: "D",
		point: "সহায়তা প্রয়োজন"
	}
];
var MICROTEXT_UNIT = "গণপ্রজাতন্ত্রী বাংলাদেশ সরকার  প্রাথমিক শিক্ষা অধিদপ্তর";
var MICROTEXT_LINE = Array.from({ length: 6 }, () => MICROTEXT_UNIT).join("   ");
function CertificatesPage({ profile, onNavigate, printReady = false, onTogglePrintReady, initialCertType }) {
	const [students] = useLocalStorage("students_list_v1", []);
	const [evalRecords] = useLocalStorage("evaluation_records_v1", []);
	const [subjectConfigs] = useLocalStorage("evaluation_subject_config_v1", {});
	const [certType, setCertType] = import_react.useState(initialCertType || "general");
	const [selectedStudentId, setSelectedStudentId] = import_react.useState("");
	import_react.useEffect(() => {
		if (initialCertType) setCertType(initialCertType);
	}, [initialCertType]);
	const [serialNo, setSerialNo] = import_react.useState("০১/২০২৬");
	const [studentName, setStudentName] = import_react.useState("আফসানা মিমি");
	const [fatherName, setFatherName] = import_react.useState("মো: জহিরুল ইসলাম");
	const [motherName, setMotherName] = import_react.useState("নাজমা আক্তার");
	const [dob, setDob] = import_react.useState("১২/০৩/২০১৫");
	const [className, setClassName] = import_react.useState("পঞ্চম শ্রেণি");
	const [roll, setRoll] = import_react.useState("০১");
	const [sessionYear, setSessionYear] = import_react.useState("২০২৬");
	const [gradeText, setGradeText] = import_react.useState("A");
	const [tcReason, setTcReason] = import_react.useState("অভিভাবকের কর্মস্থল পরিবর্তনের");
	const [issueDate, setIssueDate] = import_react.useState(() => getFormattedBanglaDate());
	const [customRemark, setCustomRemark] = import_react.useState("");
	const [exportingPdf, setExportingPdf] = import_react.useState(false);
	const [exportingWord, setExportingWord] = import_react.useState(false);
	const [bodyFontPx, setBodyFontPx] = import_react.useState(22);
	const [previewScale, setPreviewScale] = import_react.useState(1);
	const previewStageRef = import_react.useRef(null);
	const sheetRef = import_react.useRef(null);
	const innerCardRef = import_react.useRef(null);
	const innerFrameRef = import_react.useRef(null);
	const bodySectionRef = import_react.useRef(null);
	const A4_LANDSCAPE_WIDTH_PX = 1122;
	const A4_LANDSCAPE_HEIGHT_PX = 794;
	import_react.useLayoutEffect(() => {
		const stage = previewStageRef.current;
		if (!stage) return;
		const updateScale = () => {
			const availWidth = stage.clientWidth;
			if (availWidth > 0) setPreviewScale(Math.min(1, availWidth / A4_LANDSCAPE_WIDTH_PX));
		};
		updateScale();
		if (typeof ResizeObserver !== "undefined") {
			const observer = new ResizeObserver(updateScale);
			observer.observe(stage);
			return () => observer.disconnect();
		}
		window.addEventListener("resize", updateScale);
		return () => window.removeEventListener("resize", updateScale);
	}, [printReady]);
	const matchingResultSummary = import_react.useMemo(() => {
		const cleanName = studentName.trim().toLowerCase();
		const cleanRoll = toBanglaDigit(roll.trim());
		const matched = evalRecords.find((rec) => rec.classLevel === className && (rec.studentName.trim().toLowerCase() === cleanName || toBanglaDigit(rec.roll.trim()) === cleanRoll));
		if (!matched) return null;
		const schemas = applyClassSubjectConfig(getEvaluationSchemasForClass(matched.classLevel), subjectConfigs[matched.classLevel]);
		let totalObtained = 0;
		let totalFull = 0;
		schemas.forEach((schema) => {
			const detail = resolveSubjectDetail2026(matched, schema);
			totalObtained += detail.continuousMarks + detail.summativeMarks;
			totalFull += schema.fullMarks;
		});
		const pct = totalFull > 0 ? totalObtained / totalFull * 100 : 0;
		const primaryRes = calculateNctbPrimaryGrade(pct, Boolean(matched.isSpecialNeeds));
		return {
			grade: primaryRes.grade,
			remark: primaryRes.remark
		};
	}, [
		evalRecords,
		subjectConfigs,
		studentName,
		roll,
		className
	]);
	const handleSelectStudent = (id) => {
		setSelectedStudentId(id);
		const st = students.find((x) => x.id === id);
		if (st) {
			setStudentName(st.name);
			setFatherName(st.fatherName);
			setMotherName(st.motherName);
			setDob(st.dob || "—");
			setClassName(st.classLevel);
			setRoll(st.roll);
			if (st.sessionYear) setSessionYear(st.sessionYear);
			const matchedEval = evalRecords.find((rec) => rec.classLevel === st.classLevel && (rec.studentName.trim().toLowerCase() === st.name.trim().toLowerCase() || toBanglaDigit(rec.roll.trim()) === toBanglaDigit(st.roll.trim())));
			if (matchedEval) {
				const schemas = applyClassSubjectConfig(getEvaluationSchemasForClass(matchedEval.classLevel), subjectConfigs[matchedEval.classLevel]);
				let totalObtained = 0;
				let totalFull = 0;
				schemas.forEach((schema) => {
					const detail = resolveSubjectDetail2026(matchedEval, schema);
					totalObtained += detail.continuousMarks + detail.summativeMarks;
					totalFull += schema.fullMarks;
				});
				const pct = totalFull > 0 ? totalObtained / totalFull * 100 : 0;
				const primaryRes = calculateNctbPrimaryGrade(pct, Boolean(matchedEval.isSpecialNeeds));
				setGradeText(primaryRes.grade);
			}
		}
	};
	const titles = {
		general: "প্রত্যয়ন পত্র",
		testimonial: "প্রশংসা পত্র",
		tc: "ছাড়পত্র"
	};
	const docFilename = `${certType}-${studentName.trim() || "document"}`.replace(/\s+/g, "-");
	const handleExportPdf = async () => {
		if (!sheetRef.current || exportingPdf) return;
		setExportingPdf(true);
		try {
			await exportElementToA4Pdf(sheetRef.current, docFilename, {
				orientation: "landscape",
				fitSinglePage: true
			});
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
				filename: docFilename,
				orientation: "landscape",
				preserveColors: true
			});
		} finally {
			setExportingWord(false);
		}
	};
	import_react.useLayoutEffect(() => {
		const frame = innerFrameRef.current;
		const bodyEl = bodySectionRef.current;
		if (!frame || !bodyEl) return;
		let size = 22;
		bodyEl.style.fontSize = `${size}px`;
		bodyEl.style.lineHeight = "2.0";
		let guard = 0;
		while (frame.scrollHeight > frame.clientHeight + 2 && size > 15 && guard < 14) {
			size -= .5;
			bodyEl.style.fontSize = `${size}px`;
			bodyEl.style.lineHeight = size <= 17 ? "1.78" : "1.92";
			guard += 1;
		}
		setBodyFontPx(size);
	}, [
		certType,
		serialNo,
		studentName,
		fatherName,
		motherName,
		dob,
		className,
		roll,
		sessionYear,
		gradeText,
		tcReason,
		issueDate,
		customRemark,
		profile,
		printReady
	]);
	const InlineField = ({ value }) => {
		const trimmed = (value || "").trim();
		return /* @__PURE__ */ import_jsx_runtime.jsx("span", {
			className: "inline border-b-[1.5px] border-slate-700 px-[2px] pb-[1px] font-bold text-slate-950 box-decoration-clone",
			children: trimmed || "........."
		});
	};
	return /* @__PURE__ */ import_jsx_runtime.jsx(PageShell, {
		title: "প্রত্যয়ন পত্র, প্রশংসা পত্র ও ছাড়পত্র",
		subtitle: "গণপ্রজাতন্ত্রী বাংলাদেশ সরকার ও প্রাথমিক শিক্ষা অধিদপ্তরের অফিসিয়াল ডিজাইন (পূর্ণ A4 ল্যান্ডস্কেপ)",
		onNavigate,
		onPrint: () => triggerSmartPrint({
			element: sheetRef.current,
			filename: docFilename,
			orientation: "landscape",
			fitSinglePage: true
		}),
		printLabel: "A4 প্রিন্ট করুন",
		printReady,
		onTogglePrintReady,
		onExportPdf: handleExportPdf,
		exportingPdf,
		pdfLabel: "PDF ডাউনলোড",
		onExportWord: handleExportWord,
		exportingWord,
		wordLabel: "Word (.docx)",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: printReady ? "mx-auto max-w-[310mm]" : "grid grid-cols-1 xl:grid-cols-12 gap-6 items-start",
			children: [!printReady && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "no-print xl:col-span-4 rounded-2xl bg-white border border-slate-200 p-5 shadow-xs space-y-4",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "grid grid-cols-3 gap-1.5 rounded-xl bg-slate-100 p-1",
						children: [
							{
								key: "general",
								label: "প্রত্যয়ন পত্র",
								icon: FileCheck
							},
							{
								key: "testimonial",
								label: "প্রশংসা পত্র",
								icon: Award
							},
							{
								key: "tc",
								label: "ছাড়পত্র",
								icon: FileText
							}
						].map((t) => {
							const Icon = t.icon;
							const active = certType === t.key;
							return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => setCertType(t.key),
								className: `flex items-center justify-center gap-1.5 rounded-lg py-2 px-1.5 text-xs font-bold transition-colors whitespace-nowrap ${active ? "bg-[#0F2922] text-white shadow-xs" : "text-slate-600 hover:bg-white/80"}`,
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Icon, {
									className: "h-3.5 w-3.5 shrink-0",
									"aria-hidden": "true"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: t.label })]
							}, t.key);
						})
					}),
					students.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
						className: "block text-xs font-semibold text-slate-600 mb-1",
						children: "শিক্ষার্থী তালিকা থেকে বেছে নিন"
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("select", {
						value: selectedStudentId,
						onChange: (e) => handleSelectStudent(e.target.value),
						className: "w-full rounded-xl border border-emerald-200 bg-emerald-50/50 px-3 py-2 text-sm font-medium text-slate-900",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("option", {
							value: "",
							children: "-- শিক্ষার্থী নির্বাচন করুন --"
						}), students.map((st) => /* @__PURE__ */ import_jsx_runtime.jsxs("option", {
							value: st.id,
							children: [
								st.name,
								" (",
								st.classLevel,
								" · রোল ",
								toBanglaDigit(st.roll),
								")"
							]
						}, st.id))]
					})] }),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-3 text-sm",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "grid grid-cols-2 gap-2.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									className: "block text-xs font-semibold text-slate-600 mb-1",
									children: "ক্রমিক নং"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
									type: "text",
									value: serialNo,
									onChange: (e) => setSerialNo(e.target.value),
									className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
								})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									className: "block text-xs font-semibold text-slate-600 mb-1",
									children: "প্রদানের তারিখ"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
									type: "text",
									value: issueDate,
									onChange: (e) => setIssueDate(e.target.value),
									className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
								})] })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-xs font-semibold text-slate-600 mb-1",
								children: "শিক্ষার্থীর নাম"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
								type: "text",
								value: studentName,
								onChange: (e) => setStudentName(e.target.value),
								className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "grid grid-cols-2 gap-2.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									className: "block text-xs font-semibold text-slate-600 mb-1",
									children: "পিতার নাম"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
									type: "text",
									value: fatherName,
									onChange: (e) => setFatherName(e.target.value),
									className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
								})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									className: "block text-xs font-semibold text-slate-600 mb-1",
									children: "মাতার নাম"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
									type: "text",
									value: motherName,
									onChange: (e) => setMotherName(e.target.value),
									className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
								})] })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "grid grid-cols-2 gap-2.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									className: "block text-xs font-semibold text-slate-600 mb-1",
									children: "জন্মতারিখ"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
									type: "text",
									value: dob,
									onChange: (e) => setDob(e.target.value),
									placeholder: "১২/০৩/২০১৫",
									className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
								})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									className: "block text-xs font-semibold text-slate-600 mb-1",
									children: "শিক্ষাবর্ষ"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
									type: "text",
									value: sessionYear,
									onChange: (e) => setSessionYear(e.target.value),
									placeholder: "২০২৬",
									className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
								})] })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "grid grid-cols-2 gap-2.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									className: "block text-xs font-semibold text-slate-600 mb-1",
									children: "শ্রেণি"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("select", {
									value: className,
									onChange: (e) => setClassName(e.target.value),
									className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm",
									children: CLASS_LEVELS.map((c) => /* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: c,
										children: c
									}, c))
								})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									className: "block text-xs font-semibold text-slate-600 mb-1",
									children: "রোল নং"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
									type: "text",
									value: roll,
									onChange: (e) => setRoll(e.target.value),
									className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
								})] })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									className: "block text-xs font-semibold text-slate-600 mb-1",
									children: "প্রাপ্ত গ্রেড (A / B / C / D)"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
									type: "text",
									value: gradeText,
									onChange: (e) => setGradeText(e.target.value),
									placeholder: "A",
									className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
								})] }), matchingResultSummary && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => setGradeText(matchingResultSummary.grade),
									className: "text-[11px] font-semibold text-emerald-700 hover:underline",
									children: [
										"ফলাফল থেকে স্বয়ংক্রিয়ভাবে গ্রেড (",
										matchingResultSummary.grade,
										") বসান"
									]
								})]
							}),
							certType === "tc" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-xs font-semibold text-slate-600 mb-1",
								children: "বিদ্যালয় পরিত্যাগের কারণ"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
								type: "text",
								value: tcReason,
								onChange: (e) => setTcReason(e.target.value),
								placeholder: "অভিভাবকের কর্মস্থল পরিবর্তনের",
								className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-xs font-semibold text-slate-600 mb-1",
								children: "অতিরিক্ত মন্তব্য / বিশেষ বিবরণ (ঐচ্ছিক)"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("textarea", {
								rows: 2,
								value: customRemark,
								onChange: (e) => setCustomRemark(e.target.value),
								placeholder: "প্রয়োজনে অতিরিক্ত কোনো তথ্য লিখুন (A4 পাতায় স্বয়ংক্রিয়ভাবে ফিট হবে)",
								className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
							})] })
						]
					})
				]
			}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: printReady ? "w-full" : "xl:col-span-8 w-full",
				children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					ref: previewStageRef,
					className: "w-full overflow-hidden rounded-xl shadow-md bg-white border border-slate-200",
					style: { height: `${Math.max(180, Math.round(A4_LANDSCAPE_HEIGHT_PX * previewScale))}px` },
					children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						style: {
							width: `${A4_LANDSCAPE_WIDTH_PX}px`,
							height: `${A4_LANDSCAPE_HEIGHT_PX}px`,
							transform: `scale(${previewScale})`,
							transformOrigin: "top left"
						},
						children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							ref: sheetRef,
							className: "a4-landscape-sheet preserve-card-scale print-only-sheet relative w-full h-full bg-white text-slate-950 box-border p-3",
							children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								ref: innerCardRef,
								className: "relative w-full h-full box-border border-[6px] border-[#785911] p-[3px] bg-[#fefcf4]",
								children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									ref: innerFrameRef,
									className: "relative w-full h-full box-border border-[1.5px] border-[#785911] px-11 pt-6 pb-8 flex flex-col justify-start overflow-hidden",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("div", {
											"aria-hidden": "true",
											style: { color: "rgba(74, 53, 8, 0.16)" },
											className: "pm-ignore-font pointer-events-none select-none absolute inset-0 z-0 overflow-hidden text-left text-[9.5px] leading-[1.52] font-semibold",
											children: Array.from({ length: 56 }).map((_, i) => /* @__PURE__ */ import_jsx_runtime.jsx("div", {
												className: "whitespace-nowrap pl-0.5",
												children: MICROTEXT_LINE
											}, i))
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("div", {
											"aria-hidden": "true",
											className: "official-watermark certificate-watermark pointer-events-none absolute inset-0 z-[1] flex items-center justify-center overflow-hidden opacity-[0.18]",
											children: /* @__PURE__ */ import_jsx_runtime.jsx("img", {
												src: DPE_LOGO_SRC,
												alt: "",
												className: "w-[330px] h-[330px] object-contain select-none mix-blend-multiply"
											})
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "relative z-10 w-full",
											children: [
												/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
													className: "absolute left-0 top-1 space-y-2.5 text-[15px] text-slate-900",
													children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
														className: "flex items-baseline gap-1.5 whitespace-nowrap",
														children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
															className: "font-semibold",
															children: "ক্রমিক নং:"
														}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
															className: "border-b border-slate-700 px-1.5 pb-[1px] font-bold",
															children: toBanglaDigit(serialNo)
														})]
													}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
														className: "flex items-baseline gap-1.5 whitespace-nowrap",
														children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
															className: "font-semibold",
															children: "তারিখ:"
														}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
															className: "border-b border-slate-700 px-1.5 pb-[1px] font-bold",
															children: issueDate
														})]
													})]
												}),
												/* @__PURE__ */ import_jsx_runtime.jsx("div", {
													className: "pm-ignore-font absolute right-0 top-0",
													children: /* @__PURE__ */ import_jsx_runtime.jsxs("table", {
														className: "pm-ignore-font w-[198px] border-collapse border border-slate-700 text-[10.5px] leading-tight text-center tabular-nums bg-white/70",
														children: [/* @__PURE__ */ import_jsx_runtime.jsx("thead", { children: /* @__PURE__ */ import_jsx_runtime.jsxs("tr", {
															className: "bg-amber-900/10 font-bold text-slate-950",
															children: [
																/* @__PURE__ */ import_jsx_runtime.jsx("th", {
																	className: "border border-slate-700 px-1.5 py-[3px]",
																	children: "নম্বর"
																}),
																/* @__PURE__ */ import_jsx_runtime.jsx("th", {
																	className: "border border-slate-700 px-1.5 py-[3px]",
																	children: "গ্রেড"
																}),
																/* @__PURE__ */ import_jsx_runtime.jsx("th", {
																	className: "border border-slate-700 px-1.5 py-[3px]",
																	children: "মান / মন্তব্য"
																})
															]
														}) }), /* @__PURE__ */ import_jsx_runtime.jsx("tbody", { children: GRADE_SCALE_ROWS.map((row) => /* @__PURE__ */ import_jsx_runtime.jsxs("tr", {
															className: "text-slate-900",
															children: [
																/* @__PURE__ */ import_jsx_runtime.jsx("td", {
																	className: "border border-slate-700 px-1.5 py-[2px] whitespace-nowrap",
																	children: row.range
																}),
																/* @__PURE__ */ import_jsx_runtime.jsx("td", {
																	className: "border border-slate-700 px-1.5 py-[2px] font-bold",
																	children: row.grade
																}),
																/* @__PURE__ */ import_jsx_runtime.jsx("td", {
																	className: "border border-slate-700 px-1.5 py-[2px] font-semibold",
																	children: row.point
																})
															]
														}, row.grade)) })]
													})
												}),
												/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
													className: "mx-auto max-w-[540px] text-center flex flex-col items-center",
													children: [
														/* @__PURE__ */ import_jsx_runtime.jsx("img", {
															src: GOVT_MONOGRAM_SRC,
															alt: "গণপ্রজাতন্ত্রী বাংলাদেশ সরকার",
															className: "official-logo h-[74px] w-[74px] object-contain rounded-full mb-1.5"
														}),
														/* @__PURE__ */ import_jsx_runtime.jsx("p", {
															className: "text-[19px] font-bold text-slate-950 leading-snug whitespace-nowrap",
															children: "গণপ্রজাতন্ত্রী বাংলাদেশ সরকার"
														}),
														/* @__PURE__ */ import_jsx_runtime.jsx("p", {
															className: "text-[16px] font-bold text-slate-900 leading-snug whitespace-nowrap",
															children: "প্রাথমিক ও গণশিক্ষা মন্ত্রণালয়"
														}),
														/* @__PURE__ */ import_jsx_runtime.jsx("p", {
															className: "text-[16px] font-bold text-slate-900 leading-snug whitespace-nowrap",
															children: "প্রাথমিক শিক্ষা অধিদপ্তর"
														})
													]
												})
											]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "relative z-10 text-center mt-6 space-y-1",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
												className: "text-[32px] font-bold text-[#0f2922] leading-tight",
												children: profile.school || "সরকারি প্রাথমিক বিদ্যালয়"
											}), (profile.upazila || profile.district) && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
												className: "text-[19px] font-semibold text-slate-800 leading-snug",
												children: [profile.upazila?.trim(), profile.district?.trim()].filter(Boolean).join(", ")
											})]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("div", {
											className: "relative z-10 text-center mt-5",
											children: /* @__PURE__ */ import_jsx_runtime.jsx("h2", {
												className: "inline-block text-[34px] font-bold text-slate-950 leading-[1.35] px-8 pb-1.5 border-b-[2.5px] border-[#785911] whitespace-nowrap",
												children: titles[certType]
											})
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											ref: bodySectionRef,
											style: {
												fontSize: `${bodyFontPx}px`,
												lineHeight: bodyFontPx <= 17 ? 1.78 : 2
											},
											className: "relative z-10 mt-6 text-slate-950 font-normal px-2",
											children: [
												certType === "general" && /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
													className: "text-justify [text-align-last:left]",
													children: [
														"এই মর্মে প্রত্যয়ন করা যাচ্ছে যে, নাম: ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, { value: studentName }),
														", পিতা:",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, { value: fatherName }),
														", মাতা: ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, { value: motherName }),
														", জন্মতারিখ:",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, { value: toBanglaDigit(dob) }),
														" খ্রি., রোল নং:",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, { value: toBanglaDigit(roll) }),
														"। সে অত্র বিদ্যালয়ে",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, { value: toBanglaDigit(sessionYear) }),
														" খ্রি. শিক্ষাবর্ষে",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, { value: className }),
														"-তে বিষয়ভিত্তিক শ্রেণি পরীক্ষা ও ৩য় প্রান্তিক (চূড়ান্ত) পরীক্ষায় অংশগ্রহণ করে",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, { value: gradeText }),
														" গ্রেডে উত্তীর্ণ হয়েছে।"
													]
												}),
												certType === "testimonial" && /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
													className: "text-justify [text-align-last:left]",
													children: [
														"এই মর্মে প্রশংসা ও প্রত্যয়ন করা যাচ্ছে যে, নাম: ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, { value: studentName }),
														", পিতা:",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, { value: fatherName }),
														", মাতা: ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, { value: motherName }),
														", জন্মতারিখ:",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, { value: toBanglaDigit(dob) }),
														" খ্রি., রোল নং:",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, { value: toBanglaDigit(roll) }),
														"। সে অত্র বিদ্যালয়ে",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, { value: toBanglaDigit(sessionYear) }),
														" খ্রি. শিক্ষাবর্ষে",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, { value: className }),
														"-তে নিয়মিত অধ্যয়ন করে",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, { value: gradeText }),
														" গ্রেডে উত্তীর্ণ হয়েছে। বিদ্যালয়ে অধ্যয়নকালে তার আচরণ ভদ্র, বিনয়ী ও সন্তোষজনক ছিল।"
													]
												}),
												certType === "tc" && /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
													className: "text-justify [text-align-last:left]",
													children: [
														"এই মর্মে প্রত্যয়নপূর্বক ছাড়পত্র প্রদান করা যাচ্ছে যে, নাম: ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, { value: studentName }),
														", পিতা:",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, { value: fatherName }),
														", মাতা: ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, { value: motherName }),
														", জন্মতারিখ:",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, { value: toBanglaDigit(dob) }),
														" খ্রি., রোল নং:",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, { value: toBanglaDigit(roll) }),
														"। সে অত্র বিদ্যালয়ে",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, { value: toBanglaDigit(sessionYear) }),
														" খ্রি. শিক্ষাবর্ষে",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, { value: className }),
														"-এর একজন নিয়মিত শিক্ষার্থী ছিল এবং",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, { value: gradeText }),
														" গ্রেডে উত্তীর্ণ হয়েছে।",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, { value: tcReason }),
														" কারণে সে অন্যত্র ভর্তির জন্য অত্র বিদ্যালয় পরিত্যাগ করছে।"
													]
												}),
												customRemark.trim() && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
													className: "mt-2.5 text-justify [text-align-last:left] text-[0.94em] text-slate-900",
													children: customRemark.trim()
												}),
												/* @__PURE__ */ import_jsx_runtime.jsx("p", {
													className: "mt-5 font-semibold text-slate-950",
													children: "আমি তার সর্বাঙ্গীন সাফল্য কামনা করি।"
												})
											]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "relative z-10 mt-auto pt-8 px-2 flex items-end justify-between text-[16.5px] font-bold text-slate-950",
											children: [
												/* @__PURE__ */ import_jsx_runtime.jsx("div", {
													className: "text-center w-52",
													children: /* @__PURE__ */ import_jsx_runtime.jsx("p", {
														className: "border-t-[1.5px] border-slate-800 pt-1.5 whitespace-nowrap",
														children: "শ্রেণি শিক্ষকের স্বাক্ষর"
													})
												}),
												/* @__PURE__ */ import_jsx_runtime.jsx("div", {
													className: "text-center w-36",
													children: /* @__PURE__ */ import_jsx_runtime.jsx("p", {
														className: "pt-1.5 text-slate-800 whitespace-nowrap",
														children: "সীল মোহর"
													})
												}),
												/* @__PURE__ */ import_jsx_runtime.jsx("div", {
													className: "text-center w-52",
													children: /* @__PURE__ */ import_jsx_runtime.jsx("p", {
														className: "border-t-[1.5px] border-slate-800 pt-1.5 whitespace-nowrap",
														children: "প্রধান শিক্ষকের স্বাক্ষর"
													})
												})
											]
										})
									]
								})
							})
						})
					})
				})
			})]
		})
	});
}
export { CertificatesPage as default };
