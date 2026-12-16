import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { r as require_react, t as require_jsx_runtime } from "./vendor-react-CVQ4gMeL.js";
import { E as Printer, J as FileDown, N as LoaderCircle, W as FileText, c as Type, r as Users } from "./vendor-ui-CEYkt3AX.js";
import { a as usePrintPreferences, n as smartExportWord, t as PageShell } from "./PageShell-IXrDXyRz.js";
import { d as OfficialWatermark, h as getFormattedBanglaDate, r as CLASS_LEVELS, t as useLocalStorage, u as OfficialA4Letterhead, v as toBanglaDigit } from "./index-N3Wr2xxv.js";
import { n as exportElementToA4Pdf, t as triggerSmartPrint } from "./printHelper-CJLfO7hw.js";
// src/pages/CertificatesPage.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function computeBaseBodyFontPx(charCount) {
	if (charCount <= 260) return 20;
	if (charCount <= 350) return 18.5;
	if (charCount <= 440) return 17;
	if (charCount <= 540) return 15.5;
	if (charCount <= 680) return 14;
	if (charCount <= 840) return 12.8;
	return 11.5;
}
function CertificatesPage({ profile, onNavigate, printReady = false, onTogglePrintReady }) {
	const [registeredStudents] = useLocalStorage("students_list_v1", []);
	const [printPrefs] = usePrintPreferences();
	const [certType, setCertType] = (0, import_react.useState)("testimonial");
	const [studentName, setStudentName] = (0, import_react.useState)("সাদিয়া আক্তার");
	const [gender, setGender] = (0, import_react.useState)("ছাত্রী");
	const [fatherName, setFatherName] = (0, import_react.useState)("মো: কামাল উদ্দিন");
	const [motherName, setMotherName] = (0, import_react.useState)("হালিমা বেগম");
	const [village, setVillage] = (0, import_react.useState)(profile.villagePost?.split(",")[0]?.trim() || "কোলা");
	const [postOffice, setPostOffice] = (0, import_react.useState)(profile.villagePost?.split(",")[1]?.trim() || "মাড়িয়ালা");
	const [upazila, setUpazila] = (0, import_react.useState)(profile.upazila || "আশাশুনি");
	const [district, setDistrict] = (0, import_react.useState)(profile.district || "সাতক্ষীরা");
	const [classLevel, setClassLevel] = (0, import_react.useState)("পঞ্চম শ্রেণি");
	const [roll, setRoll] = (0, import_react.useState)("০১");
	const [sessionYear, setSessionYear] = (0, import_react.useState)("২০২৬");
	const [dob, setDob] = (0, import_react.useState)("১০/০৪/২০১৫");
	const [schoolName, setSchoolName] = (0, import_react.useState)(profile.school || "৮২ নং কোলা সরকারি প্রাথমিক বিদ্যালয়");
	const [establishedYear, setEstablishedYear] = (0, import_react.useState)("১৯৭২");
	const [issueDate, setIssueDate] = (0, import_react.useState)(getFormattedBanglaDate());
	const [customRemark, setCustomRemark] = (0, import_react.useState)("");
	const [exportingPdf, setExportingPdf] = (0, import_react.useState)(false);
	const [exportingWord, setExportingWord] = (0, import_react.useState)(false);
	const [pdfError, setPdfError] = (0, import_react.useState)("");
	const certRef = (0, import_react.useRef)(null);
	const certFrameRef = (0, import_react.useRef)(null);
	const certContentRef = (0, import_react.useRef)(null);
	const certHeading = certType === "testimonial" ? "প্রশংসাপত্র (Testimonial)" : certType === "certificate" ? "সমাপনী ও কৃতিত্ব সনদপত্র (Certificate)" : certType === "tc" ? "বিদ্যালয় ছাড়পত্র (Transfer Certificate / TC)" : "প্রত্যয়নপত্র";
	const pronoun = "সে";
	const poss = "তার";
	const secondParagraphText = (0, import_react.useMemo)(() => {
		if (certType === "tc") return `${pronoun} বিদ্যালয়ের সকল পাওনাদি পরিশোধ করেছে এবং অভিভাবকের আবেদনের পরিপ্রেক্ষিতে ${poss} অন্য বিদ্যালয়ে ভর্তির নিমিত্তে এই ছাড়পত্র (TC) প্রদান করা হলো। অত্র বিদ্যালয়ে অধ্যয়নকালে ${poss} স্বভাব-চরিত্র ও উপস্থিতি সন্তোষজনক ছিল।`;
		if (certType === "certificate") return `${pronoun} অত্র বিদ্যালয়ের ধারাবাহিক ও সামষ্টিক মূল্যায়ন এবং সকল প্রান্তিক যোগ্যতা (FLN) সফলভাবে অর্জন করেছে। ${poss} মেধা, নৈতিক আচরণ ও সহপাঠক্রমিক কৃতিত্বের স্বীকৃতিস্বরূপ এই সনদপত্র (Certificate) প্রদান করা হলো।`;
		return `আমার জানামতে ${pronoun} একজন মেধাবী, বিনয়ী ও সুশৃঙ্খল শিক্ষার্থী। বিদ্যালয়ের সকল সহপাঠক্রমিক কার্যক্রমে ${poss} অংশগ্রহণ প্রশংসনীয় ছিল। আমি ${poss} জীবনের সর্বাঙ্গীণ উন্নতি ও উজ্জ্বল ভবিষ্যৎ কামনা করি।`;
	}, [
		certType,
		pronoun,
		poss
	]);
	const totalChars = (0, import_react.useMemo)(() => {
		return `${schoolName}${studentName}${fatherName}${motherName}${village}${postOffice}${upazila}${district}${classLevel}${roll}${sessionYear}${dob}${secondParagraphText}${customRemark}`.trim().length + 140;
	}, [
		schoolName,
		studentName,
		fatherName,
		motherName,
		village,
		postOffice,
		upazila,
		district,
		classLevel,
		roll,
		sessionYear,
		dob,
		secondParagraphText,
		customRemark
	]);
	const baseBodyFontPx = (0, import_react.useMemo)(() => computeBaseBodyFontPx(totalChars), [totalChars]);
	const [overflowShrinkPx, setOverflowShrinkPx] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		setOverflowShrinkPx(0);
	}, [
		totalChars,
		certType,
		printReady
	]);
	(0, import_react.useLayoutEffect)(() => {
		const frame = certFrameRef.current;
		const content = certContentRef.current;
		if (!frame || !content) return;
		if (content.scrollHeight > frame.clientHeight + 2 && baseBodyFontPx - overflowShrinkPx > 10.5) setOverflowShrinkPx((prev) => Number((prev + .5).toFixed(1)));
	}, [
		baseBodyFontPx,
		overflowShrinkPx,
		totalChars,
		certType,
		printReady
	]);
	const autoBodyFontPx = Math.max(10.5, Number((baseBodyFontPx - overflowShrinkPx).toFixed(1)));
	const effectiveBodyFontPx = printPrefs.fontSizeMode === "custom" ? printPrefs.fontSizePx : autoBodyFontPx;
	const effectiveLineHeight = effectiveBodyFontPx >= 18 ? 1.9 : effectiveBodyFontPx >= 15 ? 1.72 : effectiveBodyFontPx >= 13 ? 1.56 : 1.44;
	const effectivePaddingPx = effectiveBodyFontPx >= 17 ? 28 : effectiveBodyFontPx >= 14 ? 22 : 16;
	const handleAutofillStudent = (id) => {
		const found = registeredStudents.find((s) => s.id === id);
		if (!found) return;
		setStudentName(found.name);
		setGender(found.gender);
		setFatherName(found.fatherName || fatherName);
		setMotherName(found.motherName || motherName);
		setVillage(found.village || village);
		setClassLevel(found.classLevel || classLevel);
		setRoll(found.roll || roll);
		if (found.dob) setDob(found.dob);
	};
	const handleExportPdf = async () => {
		if (!certRef.current || exportingPdf) return;
		setExportingPdf(true);
		setPdfError("");
		try {
			const safeName = `certificate-${certType}-${studentName || "student"}`.replace(/\s+/g, "-");
			await exportElementToA4Pdf(certRef.current, safeName, {
				orientation: "landscape",
				fitSinglePage: true
			});
		} catch {
			setPdfError("PDF তৈরি করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন অথবা প্রিন্ট অপশন ব্যবহার করুন।");
		} finally {
			setExportingPdf(false);
		}
	};
	const handleExportWord = async () => {
		if (!certRef.current || exportingWord) return;
		setExportingWord(true);
		setPdfError("");
		try {
			const safeName = `certificate-${certType}-${studentName || "student"}`.replace(/\s+/g, "-");
			await smartExportWord({
				element: certRef.current,
				filename: safeName,
				orientation: "landscape",
				preserveColors: true
			});
		} catch {
			setPdfError("MS Word (.docx) ফাইল তৈরি করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।");
		} finally {
			setExportingWord(false);
		}
	};
	const handlePrintLandscape = () => {
		triggerSmartPrint({
			element: certRef.current,
			filename: `certificate-${certType}-${studentName.replace(/\s+/g, "-") || "student"}`,
			orientation: "landscape",
			fitSinglePage: true
		});
	};
	(0, import_react.useEffect)(() => {
		if (!printReady || !onTogglePrintReady) return;
		const onKeyDown = (e) => {
			if (e.key === "Escape") onTogglePrintReady();
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [printReady, onTogglePrintReady]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageShell, {
		title: "প্রশংসাপত্র, সার্টিফিকেট ও ছাড়পত্র (TC)",
		subtitle: "A4 Landscape (২৯৭ × ২১০ মিমি) ফুল পেজে মার্জিনবিহীন (০ মিমি) প্রিন্ট ও PDF · লেখার বিস্তার অনুযায়ী স্বয়ংক্রিয় ফন্ট স্কেলিং",
		onNavigate,
		onPrint: handlePrintLandscape,
		printLabel: "ফুল পেজ প্রিন্ট (Landscape)",
		printReady,
		onTogglePrintReady,
		onExportPdf: handleExportPdf,
		exportingPdf,
		pdfLabel: "PDF সংরক্ষণ (Landscape)",
		onExportWord: handleExportWord,
		exportingWord,
		wordLabel: "Word (.docx) (Landscape)",
		children: [pdfError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "no-print mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700",
			children: pdfError
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: printReady ? "block" : "grid grid-cols-1 xl:grid-cols-12 gap-5 items-start",
			children: [!printReady && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "no-print xl:col-span-4 rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-xs font-semibold text-slate-600 mb-1.5",
						children: "সনদ / পত্রের ধরন নির্বাচন করুন"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 gap-2",
						children: [
							{
								id: "testimonial",
								label: "প্রশংসাপত্র"
							},
							{
								id: "certificate",
								label: "সার্টিফিকেট (সনদ)"
							},
							{
								id: "tc",
								label: "ছাড়পত্র (TC)"
							},
							{
								id: "general",
								label: "প্রত্যয়নপত্র"
							}
						].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setCertType(t.id),
							className: `rounded-xl py-2 px-2.5 text-xs font-semibold border transition-colors ${certType === t.id ? "bg-[#0F2922] text-white border-[#0F2922]" : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"}`,
							children: t.label
						}, t.id))
					})] }),
					registeredStudents.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl bg-emerald-50/70 border border-emerald-200 p-2.5 space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-center gap-1.5 text-[11px] font-bold text-emerald-950",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, {
								className: "h-3.5 w-3.5 text-emerald-700",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "নিবন্ধিত শিক্ষার্থী থেকে অটো-ফিল:" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							defaultValue: "",
							onChange: (e) => handleAutofillStudent(e.target.value),
							className: "w-full rounded-lg border border-emerald-200 bg-white px-2.5 py-1.5 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								disabled: true,
								children: "শিক্ষার্থী নির্বাচন করুন..."
							}), registeredStudents.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: s.id,
								children: [
									s.classLevel,
									" · রোল ",
									toBanglaDigit(s.roll),
									" — ",
									s.name
								]
							}, s.id))]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-semibold text-slate-600 mb-1",
							children: "শিক্ষার্থীর নাম"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: studentName,
							onChange: (e) => setStudentName(e.target.value),
							className: "w-full rounded-xl border border-slate-200 px-3 py-1.5 text-sm"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-semibold text-slate-600 mb-1",
							children: "লিঙ্গ"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: gender,
							onChange: (e) => setGender(e.target.value),
							className: "w-full rounded-xl border border-slate-200 px-3 py-1.5 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "ছাত্র",
								children: "ছাত্র"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "ছাত্রী",
								children: "ছাত্রী"
							})]
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-semibold text-slate-600 mb-1",
							children: "পিতার নাম"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: fatherName,
							onChange: (e) => setFatherName(e.target.value),
							className: "w-full rounded-xl border border-slate-200 px-3 py-1.5 text-sm"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-semibold text-slate-600 mb-1",
							children: "মাতার নাম"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: motherName,
							onChange: (e) => setMotherName(e.target.value),
							className: "w-full rounded-xl border border-slate-200 px-3 py-1.5 text-sm"
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-semibold text-slate-600 mb-1",
							children: "গ্রাম"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: village,
							onChange: (e) => setVillage(e.target.value),
							className: "w-full rounded-xl border border-slate-200 px-3 py-1.5 text-sm"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-semibold text-slate-600 mb-1",
							children: "ডাকঘর"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: postOffice,
							onChange: (e) => setPostOffice(e.target.value),
							className: "w-full rounded-xl border border-slate-200 px-3 py-1.5 text-sm"
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-3 gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-600 mb-1",
								children: "শ্রেণি"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: classLevel,
								onChange: (e) => setClassLevel(e.target.value),
								className: "w-full rounded-xl border border-slate-200 px-2 py-1.5 text-xs",
								children: CLASS_LEVELS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: c,
									children: c
								}, c))
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-600 mb-1",
								children: "রোল নং"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: roll,
								onChange: (e) => setRoll(e.target.value),
								className: "w-full rounded-xl border border-slate-200 px-2.5 py-1.5 text-xs"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-600 mb-1",
								children: "শিক্ষাবর্ষ"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: sessionYear,
								onChange: (e) => setSessionYear(e.target.value),
								className: "w-full rounded-xl border border-slate-200 px-2.5 py-1.5 text-xs"
							})] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-semibold text-slate-600 mb-1",
							children: "জন্ম তারিখ"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: dob,
							onChange: (e) => setDob(e.target.value),
							className: "w-full rounded-xl border border-slate-200 px-3 py-1.5 text-sm"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-semibold text-slate-600 mb-1",
							children: "স্থাপিত (সাল)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: establishedYear,
							onChange: (e) => setEstablishedYear(e.target.value),
							className: "w-full rounded-xl border border-slate-200 px-3 py-1.5 text-sm"
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-xs font-semibold text-slate-600 mb-1",
						children: "বিদ্যালয়ের নাম"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						value: schoolName,
						onChange: (e) => setSchoolName(e.target.value),
						className: "w-full rounded-xl border border-slate-200 px-3 py-1.5 text-sm"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-3 gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: upazila,
								onChange: (e) => setUpazila(e.target.value),
								placeholder: "উপজেলা",
								className: "rounded-xl border border-slate-200 px-2.5 py-1.5 text-xs"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: district,
								onChange: (e) => setDistrict(e.target.value),
								placeholder: "জেলা",
								className: "rounded-xl border border-slate-200 px-2.5 py-1.5 text-xs"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: issueDate,
								onChange: (e) => setIssueDate(e.target.value),
								placeholder: "প্রদানের তারিখ",
								className: "rounded-xl border border-slate-200 px-2.5 py-1.5 text-xs"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-xs font-semibold text-slate-600 mb-1",
						children: "অতিরিক্ত বিবরণ / কৃতিত্ব বা মন্তব্য (ঐচ্ছিক — লেখা বাড়লে ফন্ট নিজে থেকে সমন্বয় হবে)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						rows: 2,
						value: customRemark,
						onChange: (e) => setCustomRemark(e.target.value),
						placeholder: "যেমন: বার্ষিক ক্রীড়া ও সাংস্কৃতিক প্রতিযোগিতায় প্রথম স্থান অর্জন অথবা বিশেষ কারণ...",
						className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between rounded-xl bg-stone-50 border border-stone-200 px-3 py-2 text-[11px] text-slate-700",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1.5 font-semibold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Type, {
								className: "h-3.5 w-3.5 text-emerald-700",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"ফন্ট: ",
								toBanglaDigit(effectiveBodyFontPx),
								" px (",
								printPrefs.fontSizeMode === "custom" ? "নির্ধারিত" : "অটো",
								")"
							] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-semibold text-emerald-800",
							children: [
								"Landscape (মার্জিন: ",
								toBanglaDigit(printPrefs.marginMm),
								" মিমি)"
							]
						})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: printReady ? "block" : "xl:col-span-8 space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					ref: certRef,
					className: "a4-landscape-sheet print-only-sheet bg-white text-slate-900",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						ref: certFrameRef,
						className: "relative overflow-hidden flex-1 h-full w-full flex flex-col border-[6px] border-double border-emerald-900 p-2 bg-white box-border",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficialWatermark, { opacityClass: "opacity-[0.055]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							ref: certContentRef,
							style: { padding: `${effectivePaddingPx}px` },
							className: "relative z-10 flex-1 h-full flex flex-col justify-between border-2 border-emerald-400/90 rounded-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficialA4Letterhead, {
									schoolName,
									addressLine: `স্থাপিত: ${toBanglaDigit(establishedYear)} ইং · উপজেলা: ${upazila}, জেলা: ${district}`,
									documentTitle: certHeading,
									compact: effectiveBodyFontPx < 16,
									className: effectiveBodyFontPx < 15 ? "mb-3 pb-2" : "mb-4"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									style: { fontSize: `${Math.max(11, effectiveBodyFontPx - 4)}px` },
									className: "flex justify-between text-slate-600 mb-3 font-semibold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"স্মারক নং: প্রাবি/সনদ/",
										toBanglaDigit(sessionYear),
										"/",
										toBanglaDigit(roll)
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["প্রদানের তারিখ: ", issueDate] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									style: {
										fontSize: `${effectiveBodyFontPx}px`,
										lineHeight: effectiveLineHeight
									},
									className: "space-y-3 text-justify text-slate-900",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
											"এই মর্মে প্রত্যয়ন/প্রশংসা করা যাচ্ছে যে,",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "underline decoration-dotted text-emerald-950",
												children: studentName
											}),
											", পিতা: ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: fatherName }),
											", মাতা: ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: motherName }),
											", গ্রাম:",
											" ",
											village,
											", ডাকঘর: ",
											postOffice,
											", উপজেলা: ",
											upazila,
											", জেলা: ",
											district,
											" — অত্র বিদ্যালয়ের",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: toBanglaDigit(sessionYear) }),
											" শিক্ষাবর্ষের",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: classLevel }),
											"-র একজন নিয়মিত ",
											gender,
											"। ",
											poss,
											" শ্রেণি রোল",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: toBanglaDigit(roll) }),
											" এবং ভর্তি রেজিস্টার অনুযায়ী জন্ম তারিখ",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: toBanglaDigit(dob) }),
											"।"
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: secondParagraphText }),
										customRemark.trim() && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-medium text-emerald-950",
											children: customRemark.trim()
										})
									]
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: { fontSize: `${Math.max(11.5, effectiveBodyFontPx - 3.5)}px` },
								className: "pt-6 flex items-end justify-between",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "border-t border-slate-800 pt-1 px-5 font-medium",
											children: "শ্রেণি শিক্ষকের স্বাক্ষর"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-center text-[11px] text-slate-500",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "বিদ্যালয়ের কার্যালয় সিল" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "border-t border-slate-800 pt-1 px-6 font-bold text-slate-950",
											children: "প্রধান শিক্ষকের স্বাক্ষর ও সিল"
										})
									})
								]
							})]
						})]
					})
				}), !printReady && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "no-print flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-white border border-slate-200 px-4 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs text-slate-600",
						children: [
							"A4 Landscape ফুল পেজ (২৯৭ × ২১০ মিমি · মার্জিন: ",
							toBanglaDigit(printPrefs.marginMm),
							" মিমি · ফন্ট:",
							" ",
							toBanglaDigit(effectiveBodyFontPx),
							" px)"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleExportWord,
								disabled: exportingWord,
								className: "inline-flex h-10 items-center gap-2 rounded-xl bg-sky-700 px-4 text-xs font-semibold text-white hover:bg-sky-800 disabled:opacity-60",
								children: [exportingWord ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: exportingWord ? "Word তৈরি হচ্ছে..." : "ফুল পেজ Word (.docx)" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleExportPdf,
								disabled: exportingPdf,
								className: "inline-flex h-10 items-center gap-2 rounded-xl bg-emerald-600 px-4 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-60",
								children: [exportingPdf ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: exportingPdf ? "PDF তৈরি হচ্ছে..." : "ফুল পেজ PDF (Landscape)" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handlePrintLandscape,
								className: "inline-flex h-10 items-center gap-2 rounded-xl bg-[#0F2922] px-4 text-xs font-semibold text-white hover:bg-emerald-950",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ফুল পেজ প্রিন্ট (Landscape)" })]
							})
						]
					})]
				})]
			})]
		})]
	});
}
export { CertificatesPage as default };
