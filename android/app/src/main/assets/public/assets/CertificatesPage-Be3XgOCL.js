import { r as __toESM } from "./rolldown-runtime-nwr4M8im.js";
import { r as require_react, t as require_jsx_runtime } from "./vendor-react-CKX9jmRI.js";
import { Et as Award, Y as FileText, _t as CircleCheck, et as FileCheck, j as Palette } from "./vendor-ui-24b845qu.js";
import { C as getFormattedBanglaDate, E as toBanglaDigit, S as calculateNctbPrimaryGrade, a as GOVT_MONOGRAM_SRC, c as useLocalStorage, i as DPE_LOGO_SRC, k as CLASS_LEVELS } from "./index-JJ5pXwyN.js";
import { n as smartExportWord, t as PageShell } from "./PageShell-BR_mrB7Q.js";
import { f as resolveSubjectDetail2026, l as getEvaluationSchemasForClass, r as applyClassSubjectConfig } from "./evaluationSchema2026-cmpkKK7Z.js";
import { n as exportElementToA4Pdf, t as triggerSmartPrint } from "./printHelper-D081mMQs.js";
// src/pages/CertificatesPage.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var CERTIFICATE_THEMES = {
	gold: {
		key: "gold",
		label: "সোনালী",
		swatchHex: "#7a601b",
		paperBg: "#fcf6e4",
		borderColor: "#7a601b",
		borderLight: "#c4ab6a",
		bannerBg: "#6b5816",
		bannerAccent: "#efe2b6",
		schoolTextColor: "#1a1608",
		microtextRgba: "rgba(110, 82, 18, 0.14)",
		microtextSource: "dpe",
		tableHeaderBg: "#f3ebd0",
		borderStyle: "diamond"
	},
	emerald: {
		key: "emerald",
		label: "সবুজাভ",
		swatchHex: "#1f413f",
		paperBg: "#f8fbfa",
		borderColor: "#214240",
		borderLight: "#88a8a6",
		bannerBg: "#193535",
		bannerAccent: "#d6e7e6",
		schoolTextColor: "#0e2423",
		microtextRgba: "rgba(33, 66, 64, 0.12)",
		microtextSource: "school",
		tableHeaderBg: "#e7f0ef",
		borderStyle: "wave"
	},
	navy: {
		key: "navy",
		label: "নীল",
		swatchHex: "#16335d",
		paperBg: "#f8faff",
		borderColor: "#16335d",
		borderLight: "#8fa4c4",
		bannerBg: "#142f59",
		bannerAccent: "#dce6f6",
		schoolTextColor: "#0b1e3a",
		microtextRgba: "rgba(22, 51, 93, 0.11)",
		microtextSource: "school",
		tableHeaderBg: "#e8eef8",
		borderStyle: "scallop"
	}
};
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
var GRADE_REMARK_MAP = {
	A: "অতি উত্তম",
	B: "উত্তম",
	C: "সন্তোষজনক",
	D: "সহায়তা প্রয়োজন"
};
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
var BN_MONTH_INDEX = {
	জানুয়ারি: "01",
	জানুয়ারি: "01",
	ফেব্রুয়ারি: "02",
	ফেব্রুয়ারি: "02",
	মার্চ: "03",
	এপ্রিল: "04",
	মে: "05",
	জুন: "06",
	জুলাই: "07",
	আগস্ট: "08",
	সেপ্টেম্বর: "09",
	অক্টোবর: "10",
	নভেম্বর: "11",
	ডিসেম্বর: "12"
};
function toAsciiDigits(val) {
	return String(val || "").replace(/[০-৯]/g, (d) => BN_TO_EN[d] ?? d);
}
function parseIssueDateParts(issueDate) {
	const raw = String(issueDate || "").trim();
	const ascii = toAsciiDigits(raw);
	const slashMatch = ascii.match(/(\d{1,2})\s*[/\-.]\s*(\d{1,2})\s*[/\-.]\s*(\d{4})/);
	if (slashMatch) return {
		day: toBanglaDigit(slashMatch[1].padStart(2, "0")),
		month: toBanglaDigit(slashMatch[2].padStart(2, "0")),
		year: toBanglaDigit(slashMatch[3])
	};
	const isoMatch = ascii.match(/(\d{4})-(\d{1,2})-(\d{1,2})/);
	if (isoMatch) return {
		day: toBanglaDigit(isoMatch[3].padStart(2, "0")),
		month: toBanglaDigit(isoMatch[2].padStart(2, "0")),
		year: toBanglaDigit(isoMatch[1])
	};
	for (const [mName, mNum] of Object.entries(BN_MONTH_INDEX)) if (raw.includes(mName)) {
		const nums = ascii.match(/\d+/g) || [];
		if (nums.length >= 2) {
			const dayPart = nums[0] ?? "01";
			const yearPart = nums[nums.length - 1] ?? String((/* @__PURE__ */ new Date()).getFullYear());
			return {
				day: toBanglaDigit(dayPart.padStart(2, "0")),
				month: toBanglaDigit(mNum),
				year: toBanglaDigit(yearPart)
			};
		}
	}
	const now = /* @__PURE__ */ new Date();
	return {
		day: toBanglaDigit(String(now.getDate()).padStart(2, "0")),
		month: toBanglaDigit(String(now.getMonth() + 1).padStart(2, "0")),
		year: toBanglaDigit(String(now.getFullYear()))
	};
}
/** Crisp repeating vector ornamental border frame that prints and exports in full color. */
var OrnamentalBorderFrame = ({ theme }) => {
	const c = theme.borderColor;
	const l = theme.borderLight;
	const bg = theme.paperBg;
	const patHId = `pm-cert-h-${theme.key}`;
	const patVId = `pm-cert-v-${theme.key}`;
	return /* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
		"aria-hidden": "true",
		className: "pm-ignore-font pointer-events-none select-none absolute inset-0 w-full h-full",
		viewBox: "0 0 1102 774",
		preserveAspectRatio: "none",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("defs", { children: [
				theme.borderStyle === "diamond" && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("pattern", {
					id: patHId,
					width: "24",
					height: "22",
					patternUnits: "userSpaceOnUse",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
							width: "24",
							height: "22",
							fill: bg
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("line", {
							x1: "0",
							y1: "2.5",
							x2: "24",
							y2: "2.5",
							stroke: c,
							strokeWidth: "1.6"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("line", {
							x1: "0",
							y1: "19.5",
							x2: "24",
							y2: "19.5",
							stroke: c,
							strokeWidth: "1.6"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
							points: "12,4 22,11 12,18 2,11",
							fill: "none",
							stroke: c,
							strokeWidth: "1.35"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
							points: "12,7.5 17,11 12,14.5 7,11",
							fill: l,
							stroke: c,
							strokeWidth: "0.9"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "0",
							cy: "11",
							r: "1.4",
							fill: c
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "24",
							cy: "11",
							r: "1.4",
							fill: c
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("pattern", {
					id: patVId,
					width: "22",
					height: "24",
					patternUnits: "userSpaceOnUse",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
							width: "22",
							height: "24",
							fill: bg
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("line", {
							x1: "2.5",
							y1: "0",
							x2: "2.5",
							y2: "24",
							stroke: c,
							strokeWidth: "1.6"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("line", {
							x1: "19.5",
							y1: "0",
							x2: "19.5",
							y2: "24",
							stroke: c,
							strokeWidth: "1.6"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
							points: "11,2 18,12 11,22 4,12",
							fill: "none",
							stroke: c,
							strokeWidth: "1.35"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
							points: "11,7 14.5,12 11,17 7.5,12",
							fill: l,
							stroke: c,
							strokeWidth: "0.9"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "11",
							cy: "0",
							r: "1.4",
							fill: c
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "11",
							cy: "24",
							r: "1.4",
							fill: c
						})
					]
				})] }),
				theme.borderStyle === "wave" && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("pattern", {
					id: patHId,
					width: "28",
					height: "22",
					patternUnits: "userSpaceOnUse",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
							width: "28",
							height: "22",
							fill: bg
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("line", {
							x1: "0",
							y1: "2",
							x2: "28",
							y2: "2",
							stroke: c,
							strokeWidth: "1.5"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("line", {
							x1: "0",
							y1: "20",
							x2: "28",
							y2: "20",
							stroke: c,
							strokeWidth: "1.5"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("path", {
							d: "M0 11 Q7 3 14 11 T28 11",
							fill: "none",
							stroke: c,
							strokeWidth: "1.3"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("path", {
							d: "M0 11 Q7 19 14 11 T28 11",
							fill: "none",
							stroke: c,
							strokeWidth: "1.3"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "7",
							cy: "11",
							r: "2",
							fill: l,
							stroke: c,
							strokeWidth: "0.9"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "21",
							cy: "11",
							r: "2",
							fill: l,
							stroke: c,
							strokeWidth: "0.9"
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("pattern", {
					id: patVId,
					width: "22",
					height: "28",
					patternUnits: "userSpaceOnUse",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
							width: "22",
							height: "28",
							fill: bg
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("line", {
							x1: "2",
							y1: "0",
							x2: "2",
							y2: "28",
							stroke: c,
							strokeWidth: "1.5"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("line", {
							x1: "20",
							y1: "0",
							x2: "20",
							y2: "28",
							stroke: c,
							strokeWidth: "1.5"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("path", {
							d: "M11 0 Q3 7 11 14 T11 28",
							fill: "none",
							stroke: c,
							strokeWidth: "1.3"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("path", {
							d: "M11 0 Q19 7 11 14 T11 28",
							fill: "none",
							stroke: c,
							strokeWidth: "1.3"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "11",
							cy: "7",
							r: "2",
							fill: l,
							stroke: c,
							strokeWidth: "0.9"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "11",
							cy: "21",
							r: "2",
							fill: l,
							stroke: c,
							strokeWidth: "0.9"
						})
					]
				})] }),
				theme.borderStyle === "scallop" && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("pattern", {
					id: patHId,
					width: "24",
					height: "22",
					patternUnits: "userSpaceOnUse",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
							width: "24",
							height: "22",
							fill: c
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("line", {
							x1: "0",
							y1: "2",
							x2: "24",
							y2: "2",
							stroke: "#ffffff",
							strokeWidth: "1",
							opacity: "0.8"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("line", {
							x1: "0",
							y1: "20",
							x2: "24",
							y2: "20",
							stroke: "#ffffff",
							strokeWidth: "1",
							opacity: "0.8"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
							cx: "12",
							cy: "11",
							rx: "9",
							ry: "5.5",
							fill: "none",
							stroke: "#ffffff",
							strokeWidth: "1.3"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
							points: "12,7.5 15.5,11 12,14.5 8.5,11",
							fill: "#ffffff"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "0",
							cy: "11",
							r: "1.5",
							fill: l
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "24",
							cy: "11",
							r: "1.5",
							fill: l
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("pattern", {
					id: patVId,
					width: "22",
					height: "24",
					patternUnits: "userSpaceOnUse",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
							width: "22",
							height: "24",
							fill: c
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("line", {
							x1: "2",
							y1: "0",
							x2: "2",
							y2: "24",
							stroke: "#ffffff",
							strokeWidth: "1",
							opacity: "0.8"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("line", {
							x1: "20",
							y1: "0",
							x2: "20",
							y2: "24",
							stroke: "#ffffff",
							strokeWidth: "1",
							opacity: "0.8"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
							cx: "11",
							cy: "12",
							rx: "5.5",
							ry: "9",
							fill: "none",
							stroke: "#ffffff",
							strokeWidth: "1.3"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
							points: "11,8.5 14.5,12 11,15.5 7.5,12",
							fill: "#ffffff"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "11",
							cy: "0",
							r: "1.5",
							fill: l
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "11",
							cy: "24",
							r: "1.5",
							fill: l
						})
					]
				})] })
			] }),
			/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
				x: "0.75",
				y: "0.75",
				width: "1100.5",
				height: "772.5",
				fill: "none",
				stroke: c,
				strokeWidth: "1.5"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
				x: "22",
				y: "0",
				width: "1058",
				height: "22",
				fill: `url(#${patHId})`
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
				x: "22",
				y: "752",
				width: "1058",
				height: "22",
				fill: `url(#${patHId})`
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
				x: "0",
				y: "22",
				width: "22",
				height: "730",
				fill: `url(#${patVId})`
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
				x: "1080",
				y: "22",
				width: "22",
				height: "730",
				fill: `url(#${patVId})`
			}),
			[
				{
					x: 0,
					y: 0
				},
				{
					x: 1080,
					y: 0
				},
				{
					x: 0,
					y: 752
				},
				{
					x: 1080,
					y: 752
				}
			].map((pt, idx) => /* @__PURE__ */ import_jsx_runtime.jsxs("g", {
				transform: `translate(${pt.x}, ${pt.y})`,
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
						width: "22",
						height: "22",
						fill: theme.borderStyle === "scallop" ? c : bg,
						stroke: c,
						strokeWidth: "1.8"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
						points: "11,3 19,11 11,19 3,11",
						fill: theme.borderStyle === "scallop" ? "#ffffff" : l,
						stroke: c,
						strokeWidth: "1.2"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
						cx: "11",
						cy: "11",
						r: "2.4",
						fill: c
					})
				]
			}, idx))
		]
	});
};
function CertificatesPage({ profile, onNavigate, printReady = false, onTogglePrintReady, initialCertType }) {
	const [students] = useLocalStorage("students_list_v1", []);
	const [evalRecords] = useLocalStorage("evaluation_records_v1", []);
	const [subjectConfigs] = useLocalStorage("evaluation_subject_config_v1", {});
	const [themeKey, setThemeKey] = useLocalStorage("certificate_design_theme_v1", "gold");
	const [certType, setCertType] = import_react.useState(initialCertType || "general");
	const [selectedStudentId, setSelectedStudentId] = import_react.useState("");
	import_react.useEffect(() => {
		if (initialCertType) setCertType(initialCertType);
	}, [initialCertType]);
	const [serialNo, setSerialNo] = import_react.useState("");
	const [studentName, setStudentName] = import_react.useState("");
	const [fatherName, setFatherName] = import_react.useState("");
	const [motherName, setMotherName] = import_react.useState("");
	const [village, setVillage] = import_react.useState("");
	const [postOffice, setPostOffice] = import_react.useState(() => profile.villagePost || "");
	const [dob, setDob] = import_react.useState("");
	const [className, setClassName] = import_react.useState("পঞ্চম শ্রেণি");
	const [roll, setRoll] = import_react.useState("");
	const [sessionYear, setSessionYear] = import_react.useState(() => toBanglaDigit((/* @__PURE__ */ new Date()).getFullYear()));
	const [gradeText, setGradeText] = import_react.useState("");
	const [classTeacherName, setClassTeacherName] = import_react.useState(() => profile.name || "");
	const [headTeacherName, setHeadTeacherName] = import_react.useState("");
	const [tcReason, setTcReason] = import_react.useState("অভিভাবকের কর্মস্থল পরিবর্তনের");
	const [issueDate, setIssueDate] = import_react.useState(() => getFormattedBanglaDate());
	const [customRemark, setCustomRemark] = import_react.useState("");
	const [exportingPdf, setExportingPdf] = import_react.useState(false);
	const [exportingWord, setExportingWord] = import_react.useState(false);
	const [bodyFontPx, setBodyFontPx] = import_react.useState(20.5);
	const [previewScale, setPreviewScale] = import_react.useState(1);
	const previewStageRef = import_react.useRef(null);
	const sheetRef = import_react.useRef(null);
	const innerCardRef = import_react.useRef(null);
	const innerFrameRef = import_react.useRef(null);
	const bodySectionRef = import_react.useRef(null);
	const A4_LANDSCAPE_WIDTH_PX = 1122;
	const A4_LANDSCAPE_HEIGHT_PX = 794;
	const activeTheme = CERTIFICATE_THEMES[themeKey] || CERTIFICATE_THEMES.gold;
	const dateParts = import_react.useMemo(() => parseIssueDateParts(issueDate), [issueDate]);
	const microtextUnit = activeTheme.microtextSource === "dpe" ? "প্রাথমিক শিক্ষা অধিদপ্তর" : profile.school || "সরকারি প্রাথমিক বিদ্যালয়";
	const microtextLine = import_react.useMemo(() => Array.from({ length: 12 }, () => microtextUnit).join("   "), [microtextUnit]);
	const gradeRemark = import_react.useMemo(() => {
		return GRADE_REMARK_MAP[gradeText.trim().toUpperCase()] || "";
	}, [gradeText]);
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
			if (st.village) setVillage(st.village);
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
		let size = 20.5;
		bodyEl.style.fontSize = `${size}px`;
		bodyEl.style.lineHeight = "2.05";
		let guard = 0;
		while (frame.scrollHeight > frame.clientHeight + 2 && size > 14 && guard < 16) {
			size -= .5;
			bodyEl.style.fontSize = `${size}px`;
			bodyEl.style.lineHeight = size <= 16.5 ? "1.78" : "1.92";
			guard += 1;
		}
		setBodyFontPx(size);
	}, [
		certType,
		themeKey,
		serialNo,
		studentName,
		fatherName,
		motherName,
		village,
		postOffice,
		dob,
		className,
		roll,
		sessionYear,
		gradeText,
		classTeacherName,
		headTeacherName,
		tcReason,
		issueDate,
		customRemark,
		profile,
		printReady
	]);
	const InlineField = ({ value, minWidthClass = "" }) => {
		const trimmed = (value || "").trim();
		return /* @__PURE__ */ import_jsx_runtime.jsx("span", {
			className: `inline-block border-b-[1.5px] border-dotted border-slate-800 px-2 pb-[1px] font-bold text-slate-950 text-center leading-tight ${minWidthClass}`,
			children: trimmed || "\xA0"
		});
	};
	const schoolAddressLine = [
		profile.villagePost ? `ডাকঘর: ${profile.villagePost}` : "",
		profile.upazila ? `উপজেলা: ${profile.upazila}` : "",
		profile.district ? `জেলা: ${profile.district}` : ""
	].filter(Boolean).join(", ");
	return /* @__PURE__ */ import_jsx_runtime.jsx(PageShell, {
		title: "প্রত্যয়ন পত্র, প্রশংসা পত্র ও ছাড়পত্র",
		subtitle: "৩টি রাজকীয় নকশায় অফিসিয়াল A4 ল্যান্ডস্কেপ সনদ ও ছাড়পত্র তৈরি",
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
								className: `flex items-center justify-center gap-1 rounded-lg py-2 px-1 text-xs font-bold transition-colors whitespace-nowrap ${active ? "bg-[#0F2922] text-white shadow-xs" : "text-slate-600 hover:bg-white/80"}`,
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Icon, {
									className: "h-3.5 w-3.5 shrink-0",
									"aria-hidden": "true"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: t.label })]
							}, t.key);
						})
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "rounded-xl border border-slate-200 bg-slate-50/80 p-3 space-y-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-1.5 text-xs font-bold text-slate-700",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Palette, {
								className: "h-3.5 w-3.5 text-emerald-700",
								"aria-hidden": "true"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "ডিজাইন থিম নির্বাচন" })]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "grid grid-cols-3 gap-2",
							children: [
								"gold",
								"emerald",
								"navy"
							].map((key) => {
								const t = CERTIFICATE_THEMES[key];
								return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => setThemeKey(key),
									className: `flex items-center justify-center gap-1.5 rounded-xl border px-2 py-2 text-xs font-bold transition-all ${themeKey === key ? "bg-white border-slate-900 text-slate-950 shadow-xs ring-2 ring-emerald-200" : "bg-white/70 border-slate-200 text-slate-600 hover:bg-white"}`,
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "h-3.5 w-3.5 rounded-full border border-black/15 shrink-0",
										style: { backgroundColor: t.swatchHex }
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: t.label })]
								}, key);
							})
						})]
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
									children: "সিরিয়াল নং"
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
									placeholder: "২২/১২/২০২৬",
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
									children: "গ্রাম"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
									type: "text",
									value: village,
									onChange: (e) => setVillage(e.target.value),
									placeholder: "গ্রাম",
									className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
								})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									className: "block text-xs font-semibold text-slate-600 mb-1",
									children: "ডাকঘর"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
									type: "text",
									value: postOffice,
									onChange: (e) => setPostOffice(e.target.value),
									placeholder: "ডাকঘর",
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
									placeholder: "দিন/মাস/বছর",
									className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
								})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									className: "block text-xs font-semibold text-slate-600 mb-1",
									children: "শিক্ষাবর্ষ"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
									type: "text",
									value: sessionYear,
									onChange: (e) => setSessionYear(e.target.value),
									placeholder: "শিক্ষাবর্ষ",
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
								className: "space-y-2.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("label", {
										className: "block text-xs font-semibold text-slate-600 mb-1",
										children: "প্রাপ্ত গ্রেড (A / B / C / D)"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("input", {
										type: "text",
										value: gradeText,
										onChange: (e) => setGradeText(e.target.value),
										placeholder: "A",
										className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
									}),
									matchingResultSummary && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => setGradeText(matchingResultSummary.grade),
										className: "mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 hover:underline",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, { className: "h-3 w-3" }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
											"ফলাফল থেকে স্বয়ংক্রিয়ভাবে গ্রেড (",
											matchingResultSummary.grade,
											") বসান"
										] })]
									})
								] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "grid grid-cols-2 gap-2.5",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
										className: "block text-xs font-semibold text-slate-600 mb-1",
										children: "শ্রেণি শিক্ষকের নাম (ঐচ্ছিক)"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
										type: "text",
										value: classTeacherName,
										onChange: (e) => setClassTeacherName(e.target.value),
										placeholder: "শ্রেণি শিক্ষকের নাম",
										className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
									})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
										className: "block text-xs font-semibold text-slate-600 mb-1",
										children: "প্রধান শিক্ষকের নাম (ঐচ্ছিক)"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
										type: "text",
										value: headTeacherName,
										onChange: (e) => setHeadTeacherName(e.target.value),
										placeholder: "প্রধান শিক্ষকের নাম",
										className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
									})] })]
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
							className: "a4-landscape-sheet preserve-card-scale print-only-sheet relative w-full h-full bg-white text-slate-950 box-border p-[10px]",
							children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								ref: innerCardRef,
								className: "relative w-full h-full box-border",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(OrnamentalBorderFrame, { theme: activeTheme }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									ref: innerFrameRef,
									style: {
										backgroundColor: activeTheme.paperBg,
										borderColor: activeTheme.borderColor
									},
									className: "relative m-[22px] w-[calc(100%-44px)] h-[calc(100%-44px)] box-border border-[1.5px] px-9 pt-5 pb-6 flex flex-col justify-start overflow-hidden",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("div", {
											"aria-hidden": "true",
											style: { color: activeTheme.microtextRgba },
											className: "pm-ignore-font pointer-events-none select-none absolute inset-0 z-0 overflow-hidden text-left text-[9.5px] leading-[1.46] font-semibold",
											children: Array.from({ length: 58 }).map((_, i) => /* @__PURE__ */ import_jsx_runtime.jsx("div", {
												className: "whitespace-nowrap pl-0.5",
												children: microtextLine
											}, i))
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "relative z-10 flex items-start justify-between gap-4",
											children: [
												/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
													className: "flex items-center gap-2.5 shrink-0 pt-0.5 w-[210px]",
													children: [/* @__PURE__ */ import_jsx_runtime.jsx("img", {
														src: GOVT_MONOGRAM_SRC,
														alt: "গণপ্রজাতন্ত্রী বাংলাদেশ সরকার",
														className: "official-logo h-[74px] w-[74px] object-contain rounded-full"
													}), /* @__PURE__ */ import_jsx_runtime.jsx("img", {
														src: DPE_LOGO_SRC,
														alt: "প্রাথমিক শিক্ষা অধিদপ্তর",
														className: "official-logo h-[74px] w-[74px] object-contain mix-blend-multiply"
													})]
												}),
												/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
													className: "flex-1 text-center flex flex-col items-center pt-0.5",
													children: [
														/* @__PURE__ */ import_jsx_runtime.jsx("p", {
															className: "text-[17px] font-bold text-slate-950 leading-snug whitespace-nowrap",
															children: "গণপ্রজাতন্ত্রী বাংলাদেশ সরকার"
														}),
														/* @__PURE__ */ import_jsx_runtime.jsx("p", {
															className: "text-[15.5px] font-bold text-slate-900 leading-snug whitespace-nowrap",
															children: "প্রাথমিক ও গণশিক্ষা মন্ত্রণালয়"
														}),
														/* @__PURE__ */ import_jsx_runtime.jsx("p", {
															className: "text-[15.5px] font-bold text-slate-900 leading-snug whitespace-nowrap",
															children: "প্রাথমিক শিক্ষা অধিদপ্তর"
														}),
														/* @__PURE__ */ import_jsx_runtime.jsx("p", {
															style: { color: activeTheme.schoolTextColor },
															className: "text-[31px] font-extrabold leading-tight mt-2 whitespace-nowrap",
															children: profile.school || "সরকারি প্রাথমিক বিদ্যালয়"
														}),
														schoolAddressLine && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
															className: "text-[14.5px] font-semibold text-slate-800 leading-snug mt-0.5 whitespace-nowrap",
															children: schoolAddressLine
														})
													]
												}),
												/* @__PURE__ */ import_jsx_runtime.jsx("div", {
													className: "pm-ignore-font shrink-0 w-[210px]",
													children: /* @__PURE__ */ import_jsx_runtime.jsxs("table", {
														style: { borderColor: activeTheme.borderColor },
														className: "pm-ignore-font w-full border-collapse border text-[10.5px] leading-tight text-center tabular-nums bg-white/85",
														children: [/* @__PURE__ */ import_jsx_runtime.jsx("thead", { children: /* @__PURE__ */ import_jsx_runtime.jsxs("tr", {
															style: { backgroundColor: activeTheme.tableHeaderBg },
															className: "font-bold text-slate-950",
															children: [
																/* @__PURE__ */ import_jsx_runtime.jsx("th", {
																	style: { borderColor: activeTheme.borderColor },
																	className: "border px-1.5 py-[3px]",
																	children: "নম্বর"
																}),
																/* @__PURE__ */ import_jsx_runtime.jsx("th", {
																	style: { borderColor: activeTheme.borderColor },
																	className: "border px-1.5 py-[3px]",
																	children: "গ্রেড"
																}),
																/* @__PURE__ */ import_jsx_runtime.jsx("th", {
																	style: { borderColor: activeTheme.borderColor },
																	className: "border px-1.5 py-[3px]",
																	children: "শিখনের অর্জিত মাত্রা"
																})
															]
														}) }), /* @__PURE__ */ import_jsx_runtime.jsx("tbody", { children: GRADE_SCALE_ROWS.map((row) => /* @__PURE__ */ import_jsx_runtime.jsxs("tr", {
															className: "text-slate-900",
															children: [
																/* @__PURE__ */ import_jsx_runtime.jsx("td", {
																	style: { borderColor: activeTheme.borderColor },
																	className: "border px-1 py-[2.5px] whitespace-nowrap",
																	children: row.range
																}),
																/* @__PURE__ */ import_jsx_runtime.jsx("td", {
																	style: { borderColor: activeTheme.borderColor },
																	className: "border px-1 py-[2.5px] font-bold",
																	children: row.grade
																}),
																/* @__PURE__ */ import_jsx_runtime.jsx("td", {
																	style: { borderColor: activeTheme.borderColor },
																	className: "border px-1 py-[2.5px] font-semibold whitespace-nowrap",
																	children: row.point
																})
															]
														}, row.grade)) })]
													})
												})
											]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "relative z-10 mt-3 flex items-center justify-between text-[15px] font-bold text-slate-950 tabular-nums",
											children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "flex items-center gap-2",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "সিরিয়াল নং-" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
													style: { borderColor: activeTheme.borderColor },
													className: "inline-flex h-[32px] min-w-[92px] items-center justify-center rounded-full border-[1.5px] bg-white px-3.5 text-[15px] font-bold",
													children: toBanglaDigit(serialNo)
												})]
											}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "flex items-center gap-1.5",
												children: [
													/* @__PURE__ */ import_jsx_runtime.jsx("span", {
														className: "mr-0.5",
														children: "তারিখ:"
													}),
													/* @__PURE__ */ import_jsx_runtime.jsx("span", {
														style: { borderColor: activeTheme.borderColor },
														className: "inline-flex h-[32px] w-[42px] items-center justify-center rounded-xl border-[1.5px] bg-white text-[15px] font-bold",
														children: dateParts.day
													}),
													/* @__PURE__ */ import_jsx_runtime.jsx("span", {
														style: { borderColor: activeTheme.borderColor },
														className: "inline-flex h-[32px] w-[42px] items-center justify-center rounded-xl border-[1.5px] bg-white text-[15px] font-bold",
														children: dateParts.month
													}),
													/* @__PURE__ */ import_jsx_runtime.jsx("span", {
														style: { borderColor: activeTheme.borderColor },
														className: "inline-flex h-[32px] w-[62px] items-center justify-center rounded-xl border-[1.5px] bg-white text-[15px] font-bold",
														children: dateParts.year
													})
												]
											})]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("div", {
											className: "relative z-10 mt-2.5 flex items-center justify-center",
											children: activeTheme.borderStyle === "diamond" ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "relative flex items-center",
												children: [
													/* @__PURE__ */ import_jsx_runtime.jsx("div", { style: {
														width: 0,
														height: 0,
														borderTop: "24px solid transparent",
														borderBottom: "24px solid transparent",
														borderRight: `22px solid ${activeTheme.bannerBg}`
													} }),
													/* @__PURE__ */ import_jsx_runtime.jsx("div", {
														style: { backgroundColor: activeTheme.bannerBg },
														className: "h-[48px] min-w-[230px] px-10 flex items-center justify-center gap-3 text-white shadow-xs",
														children: /* @__PURE__ */ import_jsx_runtime.jsx("h2", {
															className: "text-[28px] font-bold leading-none whitespace-nowrap",
															children: titles[certType]
														})
													}),
													/* @__PURE__ */ import_jsx_runtime.jsx("div", { style: {
														width: 0,
														height: 0,
														borderTop: "24px solid transparent",
														borderBottom: "24px solid transparent",
														borderLeft: `22px solid ${activeTheme.bannerBg}`
													} })
												]
											}) : /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												style: {
													backgroundColor: activeTheme.bannerBg,
													borderColor: activeTheme.bannerAccent
												},
												className: "h-[48px] min-w-[260px] rounded-md border px-8 flex items-center justify-center gap-6 text-white shadow-xs",
												children: [
													/* @__PURE__ */ import_jsx_runtime.jsx("span", {
														style: { color: activeTheme.bannerAccent },
														className: "text-sm",
														children: "✦"
													}),
													/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
														className: "text-[28px] font-bold leading-none whitespace-nowrap",
														children: titles[certType]
													}),
													/* @__PURE__ */ import_jsx_runtime.jsx("span", {
														style: { color: activeTheme.bannerAccent },
														className: "text-sm",
														children: "✦"
													})
												]
											})
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											ref: bodySectionRef,
											style: {
												fontSize: `${bodyFontPx}px`,
												lineHeight: bodyFontPx <= 16.5 ? 1.78 : 2.05
											},
											className: "relative z-10 mt-6 text-slate-950 font-normal px-2",
											children: [
												certType === "general" && /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
													className: "text-justify [text-align-last:left]",
													children: [
														"এই মর্মে প্রত্যয়ন করা যাচ্ছে যে, নাম:",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, {
															value: studentName,
															minWidthClass: "min-w-[260px]"
														}),
														", পিতা:",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, {
															value: fatherName,
															minWidthClass: "min-w-[230px]"
														}),
														", মাতা:",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, {
															value: motherName,
															minWidthClass: "min-w-[220px]"
														}),
														", গ্রাম:",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, {
															value: village,
															minWidthClass: "min-w-[120px]"
														}),
														", ডাকঘর:",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, {
															value: postOffice,
															minWidthClass: "min-w-[130px]"
														}),
														", উপজেলা:",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, {
															value: profile.upazila,
															minWidthClass: "min-w-[120px]"
														}),
														", জেলা:",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, {
															value: profile.district,
															minWidthClass: "min-w-[120px]"
														}),
														", বাংলাদেশ। সে এই বিদ্যালয়ে",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, {
															value: toBanglaDigit(sessionYear),
															minWidthClass: "min-w-[80px]"
														}),
														" শিক্ষাবর্ষে",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, {
															value: className,
															minWidthClass: "min-w-[115px]"
														}),
														"-তে বিষয়ভিত্তিক শ্রেণি পরীক্ষা ও ৩য় প্রান্তিক (চূড়ান্ত) পরীক্ষায় অংশগ্রহণ করে",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, {
															value: gradeText,
															minWidthClass: "min-w-[46px]"
														}),
														" গ্রেড অর্জন করেছে",
														gradeRemark ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
															" ",
															"(শিখনের অর্জিত মাত্রা:",
															" ",
															/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, {
																value: gradeRemark,
																minWidthClass: "min-w-[110px]"
															}),
															")"
														] }) : null,
														"। তার শ্রেণি রোল:",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, {
															value: toBanglaDigit(roll),
															minWidthClass: "min-w-[54px]"
														}),
														", জন্মতারিখ:",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, {
															value: toBanglaDigit(dob),
															minWidthClass: "min-w-[135px]"
														}),
														" খ্রি.।"
													]
												}),
												certType === "testimonial" && /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
													className: "text-justify [text-align-last:left]",
													children: [
														"এই মর্মে প্রশংসা ও প্রত্যয়ন করা যাচ্ছে যে, নাম:",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, {
															value: studentName,
															minWidthClass: "min-w-[250px]"
														}),
														", পিতা:",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, {
															value: fatherName,
															minWidthClass: "min-w-[220px]"
														}),
														", মাতা:",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, {
															value: motherName,
															minWidthClass: "min-w-[210px]"
														}),
														", গ্রাম:",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, {
															value: village,
															minWidthClass: "min-w-[115px]"
														}),
														", ডাকঘর:",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, {
															value: postOffice,
															minWidthClass: "min-w-[125px]"
														}),
														", উপজেলা:",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, {
															value: profile.upazila,
															minWidthClass: "min-w-[115px]"
														}),
														", জেলা:",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, {
															value: profile.district,
															minWidthClass: "min-w-[115px]"
														}),
														"। সে এই বিদ্যালয়ে",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, {
															value: toBanglaDigit(sessionYear),
															minWidthClass: "min-w-[76px]"
														}),
														" শিক্ষাবর্ষে",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, {
															value: className,
															minWidthClass: "min-w-[115px]"
														}),
														"-তে নিয়মিত অধ্যয়ন করে",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, {
															value: gradeText,
															minWidthClass: "min-w-[46px]"
														}),
														" গ্রেড অর্জন করেছে",
														gradeRemark ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
															" ",
															"(",
															/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, {
																value: gradeRemark,
																minWidthClass: "min-w-[100px]"
															}),
															")"
														] }) : null,
														"। তার রোল: ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, {
															value: toBanglaDigit(roll),
															minWidthClass: "min-w-[50px]"
														}),
														", জন্মতারিখ:",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, {
															value: toBanglaDigit(dob),
															minWidthClass: "min-w-[130px]"
														}),
														" খ্রি.। বিদ্যালয়ে অধ্যয়নকালে তার আচরণ ভদ্র, বিনয়ী ও সন্তোষজনক ছিল।"
													]
												}),
												certType === "tc" && /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
													className: "text-justify [text-align-last:left]",
													children: [
														"এই মর্মে প্রত্যয়নপূর্বক ছাড়পত্র প্রদান করা যাচ্ছে যে, নাম:",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, {
															value: studentName,
															minWidthClass: "min-w-[250px]"
														}),
														", পিতা:",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, {
															value: fatherName,
															minWidthClass: "min-w-[220px]"
														}),
														", মাতা:",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, {
															value: motherName,
															minWidthClass: "min-w-[210px]"
														}),
														", গ্রাম:",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, {
															value: village,
															minWidthClass: "min-w-[115px]"
														}),
														", ডাকঘর:",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, {
															value: postOffice,
															minWidthClass: "min-w-[125px]"
														}),
														", উপজেলা:",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, {
															value: profile.upazila,
															minWidthClass: "min-w-[115px]"
														}),
														", জেলা:",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, {
															value: profile.district,
															minWidthClass: "min-w-[115px]"
														}),
														"। সে এই বিদ্যালয়ে",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, {
															value: toBanglaDigit(sessionYear),
															minWidthClass: "min-w-[76px]"
														}),
														" শিক্ষাবর্ষে",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, {
															value: className,
															minWidthClass: "min-w-[115px]"
														}),
														"-এর একজন নিয়মিত শিক্ষার্থী ছিল এবং",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, {
															value: gradeText,
															minWidthClass: "min-w-[46px]"
														}),
														" গ্রেড অর্জন করেছে",
														gradeRemark ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
															" ",
															"(",
															/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, {
																value: gradeRemark,
																minWidthClass: "min-w-[100px]"
															}),
															")"
														] }) : null,
														"। তার রোল: ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, {
															value: toBanglaDigit(roll),
															minWidthClass: "min-w-[50px]"
														}),
														", জন্মতারিখ:",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, {
															value: toBanglaDigit(dob),
															minWidthClass: "min-w-[130px]"
														}),
														" খ্রি.।",
														" ",
														/* @__PURE__ */ import_jsx_runtime.jsx(InlineField, {
															value: tcReason,
															minWidthClass: "min-w-[180px]"
														}),
														" কারণে সে অন্যত্র ভর্তির জন্য অত্র বিদ্যালয় পরিত্যাগ করছে।"
													]
												}),
												customRemark.trim() && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
													className: "mt-2 text-justify [text-align-last:left] text-[0.92em] text-slate-900",
													children: customRemark.trim()
												}),
												/* @__PURE__ */ import_jsx_runtime.jsx("p", {
													className: "mt-4 text-center font-bold text-slate-950",
													children: "আমি তার সর্বাঙ্গীন সাফল্য কামনা করছি।"
												})
											]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "relative z-10 mt-auto pt-4 px-2 flex items-end justify-between text-[15px] text-slate-950",
											children: [
												/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
													className: "text-center w-60",
													children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
														className: "border-t-[1.5px] border-dotted border-slate-800 pt-1.5 font-bold whitespace-nowrap",
														children: classTeacherName.trim() || "শ্রেণি শিক্ষকের স্বাক্ষর"
													}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
														className: "text-[13px] font-semibold text-slate-800 whitespace-nowrap",
														children: "শ্রেণি শিক্ষক"
													})]
												}),
												/* @__PURE__ */ import_jsx_runtime.jsx("div", {
													className: "text-center w-36 pb-2",
													children: /* @__PURE__ */ import_jsx_runtime.jsx("p", {
														className: "font-bold text-slate-900 text-[16px] whitespace-nowrap",
														children: "সীল"
													})
												}),
												/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
													className: "text-center w-64",
													children: [
														/* @__PURE__ */ import_jsx_runtime.jsx("p", {
															className: "border-t-[1.5px] border-dotted border-slate-800 pt-1.5 font-bold whitespace-nowrap",
															children: headTeacherName.trim() || "প্রধান শিক্ষকের স্বাক্ষর"
														}),
														/* @__PURE__ */ import_jsx_runtime.jsx("p", {
															className: "text-[13px] font-semibold text-slate-800 whitespace-nowrap",
															children: "প্রধান শিক্ষক"
														}),
														/* @__PURE__ */ import_jsx_runtime.jsx("p", {
															className: "text-[11.5px] font-medium text-slate-700 leading-snug",
															children: profile.school || "সরকারি প্রাথমিক বিদ্যালয়"
														}),
														profile.phone && /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
															className: "text-[11px] font-medium text-slate-700 tabular-nums",
															children: ["মোবাইল: ", toBanglaDigit(profile.phone)]
														})
													]
												})
											]
										})
									]
								})]
							})
						})
					})
				})
			})]
		})
	});
}
export { CertificatesPage as default };
