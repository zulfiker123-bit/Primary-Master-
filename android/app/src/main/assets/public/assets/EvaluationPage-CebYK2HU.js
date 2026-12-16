import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { r as require_react, t as require_jsx_runtime } from "./vendor-react-CVQ4gMeL.js";
import { D as Plus, E as Printer, G as FileSpreadsheet, I as Info, J as FileDown, N as LoaderCircle, W as FileText, a as UserPlus, ct as ClipboardCheck, d as Trash2, et as Download, l as TriangleAlert, lt as CircleCheck, ot as ClipboardPaste, s as Upload, t as X, ut as CircleArrowUp, v as SlidersHorizontal, xt as BookOpenCheck } from "./vendor-ui-CEYkt3AX.js";
import { c as isSubjectEvaluatedForRecord, i as buildCaBreakdownForMarks, l as normalizeTermName, n as EVALUATION_TERMS, o as buildDetailForSchema2026, s as getEvaluationSchemasForClass, t as CONSOLIDATED_ANNUAL_TERM, u as resolveSubjectDetail2026 } from "./evaluationSchema2026-DOuymXvC.js";
import { _ as getSubjectPassMarks, d as OfficialWatermark, f as calculateGpaGrade, h as getFormattedBanglaDate, n as __vitePreload, p as calculateNctbPrimaryGrade, r as CLASS_LEVELS, t as useLocalStorage, u as OfficialA4Letterhead, v as toBanglaDigit } from "./index-N3Wr2xxv.js";
import { d as parseClipboardTextToMatrix, f as parseHtmlTableToMatrix, o as normalizeClassLevel } from "./studentExcel-CANliQ7N.js";
import { n as smartExportWord, t as PageShell } from "./PageShell-IXrDXyRz.js";
import { n as exportElementToA4Pdf, t as triggerSmartPrint } from "./printHelper-CJLfO7hw.js";
// src/utils/evaluationExcel.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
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
function bnToEnDigits(str) {
	return str.replace(/[০-৯]/g, (d) => BN_DIGIT_MAP[d] || d);
}
function normalizeHeaderKey(raw) {
	return bnToEnDigits(raw.normalize("NFC").trim().toLowerCase()).replace(/[\s_.\-:()[\]{}/\\,।|]+/g, "");
}
function normalizeEvaluationTerm(raw, fallbackTerm) {
	const safeFallback = fallbackTerm && fallbackTerm !== "বার্ষিক সমন্বিত (৩ প্রান্তিকের গড়)" ? normalizeTermName(fallbackTerm) : "৩য় প্রান্তিক";
	const cleaned = bnToEnDigits(raw.normalize("NFC").trim().toLowerCase());
	if (!cleaned) return safeFallback;
	if (cleaned.includes("১ম") || cleaned.includes("1ম") || cleaned.includes("প্রথম") || cleaned.includes("1st") || cleaned.includes("first") || cleaned.includes("term1") || cleaned.includes("term 1") || cleaned === "t1" || cleaned === "1") return "১ম প্রান্তিক";
	if (cleaned.includes("২য়") || cleaned.includes("২য়") || cleaned.includes("2য়") || cleaned.includes("2য়") || cleaned.includes("দ্বিতীয়") || cleaned.includes("দ্বিতীয়") || cleaned.includes("2nd") || cleaned.includes("second") || cleaned.includes("term2") || cleaned.includes("term 2") || cleaned === "t2" || cleaned === "2") return "২য় প্রান্তিক";
	if (cleaned.includes("৩য়") || cleaned.includes("৩য়") || cleaned.includes("3য়") || cleaned.includes("3য়") || cleaned.includes("তৃতীয়") || cleaned.includes("তৃতীয়") || cleaned.includes("বার্ষিক") || cleaned.includes("annual") || cleaned.includes("final") || cleaned.includes("3rd") || cleaned.includes("third") || cleaned.includes("term3") || cleaned.includes("term 3") || cleaned === "t3" || cleaned === "3") return "৩য় প্রান্তিক";
	return safeFallback;
}
function parseMarkNumber(val) {
	if (val === void 0 || val === null) return null;
	if (typeof val === "number") {
		if (!Number.isFinite(val) || val < 0) return null;
		return Math.round(val);
	}
	const str = bnToEnDigits(String(val).normalize("NFC").trim());
	if (!str || str === "-" || str === "—" || str.toLowerCase() === "ab" || str.toLowerCase() === "absent") return null;
	const cleaned = str.replace(/[^\d.-]/g, "");
	if (!cleaned) return null;
	const num = Number(cleaned);
	if (!Number.isFinite(num) || num < 0) return null;
	return Math.round(num);
}
function buildDetailFromCaAndSa2026(schema, caMarks, saMarks) {
	const caTarget = Math.max(0, Math.min(schema.caMax, Math.round(caMarks)));
	const saTarget = schema.saMax === 0 ? 0 : Math.max(0, Math.min(schema.saMax, Math.round(saMarks)));
	const caBreakdown = {
		textbookWork: 0,
		classActivity: 0,
		comprehension: 0,
		classTest: 0
	};
	let caAllocated = 0;
	schema.caParts.forEach((part, idx) => {
		if (idx === schema.caParts.length - 1) caBreakdown[part.key] = Math.max(0, Math.min(part.max, caTarget - caAllocated));
		else {
			const val = schema.caMax > 0 ? Math.min(part.max, Math.round(part.max / schema.caMax * caTarget)) : 0;
			caBreakdown[part.key] = val;
			caAllocated += val;
		}
	});
	const caSum = Object.values(caBreakdown).reduce((a, b) => a + b, 0);
	if (caSum < caTarget) {
		let rem = caTarget - caSum;
		for (const part of schema.caParts) {
			const room = part.max - caBreakdown[part.key];
			if (room > 0 && rem > 0) {
				const add = Math.min(room, rem);
				caBreakdown[part.key] += add;
				rem -= add;
			}
		}
	}
	const saPartScores = {};
	const saSections = {};
	if (schema.saMax > 0 && schema.saParts.length > 0) {
		let saAllocated = 0;
		schema.saParts.forEach((part, idx) => {
			const val = idx === schema.saParts.length - 1 ? Math.max(0, Math.min(part.maxMarks, saTarget - saAllocated)) : Math.min(part.maxMarks, Math.round(part.maxMarks / schema.saMax * saTarget));
			saPartScores[part.id] = val;
			saSections[part.questionType] = (saSections[part.questionType] || 0) + val;
			saAllocated += val;
		});
	}
	const total = Object.values(caBreakdown).reduce((a, b) => a + b, 0) + saTarget;
	const pct = schema.fullMarks > 0 ? total / schema.fullMarks * 100 : 0;
	return {
		continuousMarks: Object.values(caBreakdown).reduce((a, b) => a + b, 0),
		caBreakdown,
		summativeMarks: saTarget,
		saSections,
		saPartScores,
		piRemark: pct >= 80 ? "অতি উত্তম পারদর্শিতা" : pct >= 60 ? "উত্তম ও সন্তোষজনক অর্জন" : pct >= 40 ? "সন্তোষজনক (মৌলিক যোগ্যতা অর্জিত)" : "সহায়তা ও নিরাময়মূলক অনুশীলন প্রয়োজন"
	};
}
function normalizeRollDisplay(raw, fallbackIndex) {
	const trimmed = raw.normalize("NFC").trim();
	if (!trimmed) return toBanglaDigit(String(fallbackIndex + 1).padStart(2, "0"));
	const en = bnToEnDigits(trimmed).replace(/[^\d]/g, "");
	if (en) return toBanglaDigit(en.padStart(2, "0"));
	return trimmed;
}
function getRollSortNumber(roll) {
	const en = bnToEnDigits(String(roll || ""));
	const num = Number(en.replace(/[^\d]/g, ""));
	return Number.isFinite(num) && num > 0 ? num : 9999;
}
var IGNORE_MARK_COLUMN_HINTS = [
	"মেধাক্রম",
	"মেধা",
	"rank",
	"merit",
	"position",
	"গ্রেড",
	"grade",
	"gpa",
	"জিপিএ",
	"পয়েন্ট",
	"শতকরা",
	"percentage",
	"সর্বমোট",
	"grandtotal",
	"ধারাবাহিকমোট",
	"সামষ্টিকমোট",
	"ফলাফল",
	"result",
	"status",
	"ফেলকৃত",
	"failed",
	"প্রমোশন",
	"promotion",
	"উপস্থিতিরহার",
	"attendancepct"
];
var SUBJECT_HEADER_KEYWORDS = {
	bangla: [
		"বাংলা",
		"আমারবাংলাবই",
		"bangla",
		"bengali",
		"ban",
		"bn"
	],
	english: [
		"ইংরেজি",
		"ইংরেজী",
		"englishfortoday",
		"english",
		"eng",
		"en"
	],
	math: [
		"গণিত",
		"গনিত",
		"প্রাথমিকগণিত",
		"অঙ্ক",
		"math",
		"mathematics",
		"maths"
	],
	social_science: [
		"সামাজিকবিজ্ঞানওবিজ্ঞান",
		"সাবিওবিজ্ঞান",
		"সামাজিকবিজ্ঞান",
		"সমন্বিত",
		"socialscience"
	],
	bgs: [
		"বাংলাদেশওবিশ্বপরিচয়",
		"বাংলাদেশওবিশ্বপরিচয়",
		"বাবিপ্র",
		"বাবিপা",
		"বিশ্বপরিচয়",
		"সমাজ",
		"bgs",
		"social"
	],
	science: [
		"প্রাথমিকবিজ্ঞান",
		"বিজ্ঞান",
		"science",
		"sci"
	],
	religion: [
		"ধর্মশিক্ষা",
		"ধর্মওনৈতিকশিক্ষা",
		"ধর্ম",
		"ইসলামশিক্ষা",
		"ইসলাম",
		"হিন্দু",
		"বৌদ্ধ",
		"খ্রিষ্ট",
		"খ্রিস্টান",
		"religion",
		"islam",
		"hindu",
		"buddhist",
		"christian",
		"religious"
	],
	arts: [
		"শিল্পকলা",
		"চারুওকারুকলা",
		"চারুকারু",
		"arts",
		"art",
		"music",
		"shilpakala"
	],
	health: [
		"শারীরিকওমানসিকস্বাস্থ্যশিক্ষা",
		"স্বাস্থ্যশিক্ষা",
		"স্বাস্থ্য",
		"শারীরিক",
		"health",
		"pe"
	],
	amar_boi: ["আমারবই", "amarboi"],
	eso_likhte: [
		"এসোলিখতেশিখি",
		"অনুশীলনখাতা",
		"esolikhte"
	],
	chora_khela: [
		"ছড়াগল্পওখেলা",
		"ছড়াওগল্প",
		"ছড়াগল্প",
		"ছড়া",
		"chorakhela"
	]
};
function classifySubjectHeader(headerText, schemas) {
	const nk = normalizeHeaderKey(headerText);
	if (!nk) return null;
	if (IGNORE_MARK_COLUMN_HINTS.some((hint) => nk.includes(normalizeHeaderKey(hint)))) return null;
	const rawLower = bnToEnDigits(headerText.normalize("NFC").trim().toLowerCase());
	const nkNoDigits = nk.replace(/\d+/g, "");
	let kind = "total";
	if (nk.includes("ধারাবাহিক") || nk.includes("continuous") || /(^|[^a-z])ca([^a-z]|$)/.test(rawLower) || nkNoDigits.endsWith("ca")) kind = "ca";
	else if (nk.includes("সামষ্টিক") || nk.includes("summative") || nk.includes("লিখিত") || /(^|[^a-z])sa([^a-z]|$)/.test(rawLower) || nkNoDigits.endsWith("sa")) kind = "sa";
	let cleanedSubjectToken = nk.replace(/ধারাবাহিক/g, "").replace(/সামষ্টিক/g, "").replace(/পূর্ণমান/g, "").replace(/প্রাপ্ত/g, "").replace(/নম্বর/g, "").replace(/মার্কস/g, "").replace(/মার্ক/g, "").replace(/মোট/g, "").replace(/লিখিত/g, "").replace(/continuous/g, "").replace(/summative/g, "").replace(/total/g, "").replace(/marks/g, "").replace(/mark/g, "").replace(/score/g, "").replace(/[\d%]+/g, "");
	if (kind === "ca") cleanedSubjectToken = cleanedSubjectToken.replace(/^ca|ca$/g, "");
	else if (kind === "sa") cleanedSubjectToken = cleanedSubjectToken.replace(/^sa|sa$/g, "");
	if (!cleanedSubjectToken) return null;
	const getSchemaKeywords = (schema) => {
		const keywords = [
			normalizeHeaderKey(schema.name),
			normalizeHeaderKey(schema.shortName),
			...schema.legacyAliases.map(normalizeHeaderKey),
			...(SUBJECT_HEADER_KEYWORDS[schema.id] || []).map(normalizeHeaderKey)
		].filter(Boolean);
		return schema.id === "social_science" ? [
			...keywords,
			"বিজ্ঞান",
			"science",
			"sci"
		].map(normalizeHeaderKey) : keywords;
	};
	for (const schema of schemas) if (getSchemaKeywords(schema).some((kw) => kw && cleanedSubjectToken === kw)) return {
		schemaId: schema.id,
		kind
	};
	for (const schema of schemas) if (getSchemaKeywords(schema).some((kw) => {
		if (!kw || kw.length < 4) return false;
		if (cleanedSubjectToken.includes(kw)) {
			if (schema.id === "science" && cleanedSubjectToken.includes("সামাজিক")) return false;
			if (schema.id === "bangla" && cleanedSubjectToken.includes("বাংলাদেশ")) return false;
			return true;
		}
		return false;
	})) return {
		schemaId: schema.id,
		kind
	};
	return null;
}
var NAME_ALIASES = [
	"শিক্ষার্থীর নাম",
	"শিক্ষার্থির নাম",
	"ছাত্র/ছাত্রীর নাম",
	"ছাত্র-ছাত্রীর নাম",
	"ছাত্রীর নাম",
	"ছাত্রের নাম",
	"নাম",
	"শিক্ষার্থী",
	"Student Name",
	"Student's Name",
	"Name of Student",
	"Full Name",
	"Name"
];
var NAME_EXCLUDE_TOKENS = [
	"পিতা",
	"মাতা",
	"father",
	"mother",
	"বিদ্যালয়",
	"বিদ্যালয়",
	"school"
];
function findTextField(row, aliases, excludeSubstrings = []) {
	const entries = Object.entries(row);
	const excludes = excludeSubstrings.map(normalizeHeaderKey).filter(Boolean);
	const isExcluded = (nk) => excludes.some((ex) => nk.includes(ex));
	for (const alias of aliases) {
		const target = normalizeHeaderKey(alias);
		for (const [k, v] of entries) {
			const nk = normalizeHeaderKey(k);
			if (nk === target && !isExcluded(nk) && v !== void 0 && v !== null) {
				const s = String(v).trim();
				if (s !== "") return s;
			}
		}
	}
	for (const alias of aliases) {
		const target = normalizeHeaderKey(alias);
		if (target.length < 3) continue;
		for (const [k, v] of entries) {
			const nk = normalizeHeaderKey(k);
			if (!isExcluded(nk) && nk.includes(target) && v !== void 0 && v !== null) {
				const s = String(v).trim();
				if (s !== "") return s;
			}
		}
	}
	return "";
}
function getNormalizedKeySet(headers) {
	return headers.map(normalizeHeaderKey).filter(Boolean);
}
var EVAL_HEADER_HINT_TOKENS = [
	...NAME_ALIASES,
	"রোল",
	"রোল নং",
	"Roll",
	"শ্রেণি",
	"শ্রেণী",
	"Class",
	"প্রান্তিক",
	"Term",
	"বাংলা",
	"Bangla",
	"ইংরেজি",
	"English",
	"গণিত",
	"Math",
	"বিজ্ঞান",
	"Science",
	"ধর্ম",
	"Religion",
	"আমার বই"
].map(normalizeHeaderKey);
function detectEvalHeaderRowIndex(matrix) {
	let bestIdx = 0;
	let bestScore = -1;
	const maxScan = Math.min(matrix.length, 15);
	for (let r = 0; r < maxScan; r += 1) {
		const row = matrix[r];
		if (!Array.isArray(row)) continue;
		let score = 0;
		for (const cell of row) {
			if (cell === void 0 || cell === null) continue;
			const nk = normalizeHeaderKey(String(cell));
			if (!nk) continue;
			if (EVAL_HEADER_HINT_TOKENS.some((hint) => hint && (nk === hint || hint.length >= 3 && nk.includes(hint)))) score += 1;
		}
		if (score > bestScore) {
			bestScore = score;
			bestIdx = r;
		}
	}
	return bestScore >= 2 ? bestIdx : 0;
}
function inferBannerMetadata(bannerRows, defaultClass, defaultTerm) {
	let classHint = defaultClass;
	let termHint = defaultTerm;
	for (const row of bannerRows) {
		if (!Array.isArray(row)) continue;
		const lineText = row.map((c) => String(c ?? "")).join(" ");
		if (!lineText.trim()) continue;
		for (const cls of CLASS_LEVELS) if (lineText.includes(cls)) {
			classHint = cls;
			break;
		}
		for (const term of EVALUATION_TERMS) if (lineText.includes(term)) {
			termHint = term;
			break;
		}
	}
	return {
		classHint,
		termHint
	};
}
function parseQualityRating(raw, fallback = "ক") {
	const v = raw.normalize("NFC").trim().toUpperCase();
	if (v === "খ" || v === "B" || v === "2") return "খ";
	if (v === "গ" || v === "C" || v === "3") return "গ";
	if (v === "ক" || v === "A" || v === "1") return "ক";
	return fallback;
}
function parseBooleanFlag(raw) {
	const v = raw.normalize("NFC").trim().toLowerCase();
	return v === "হ্যাঁ" || v === "হ্যা" || v === "yes" || v === "true" || v === "1" || v === "y" || v.includes("বিশেষ");
}
function buildRecordFromMappedRow(rowEntries, opts) {
	const rowObj = {};
	rowEntries.forEach(([k, v]) => {
		rowObj[k] = v;
	});
	const rawName = findTextField(rowObj, NAME_ALIASES, NAME_EXCLUDE_TOKENS);
	if (!rawName || NAME_ALIASES.some((alias) => normalizeHeaderKey(alias) === normalizeHeaderKey(rawName))) return null;
	const studentName = rawName.normalize("NFC").trim();
	const nkName = normalizeHeaderKey(studentName);
	if ([
		"মোট",
		"গড়",
		"পূর্ণমান",
		"পাসনম্বর",
		"পাসমার্ক",
		"পাসমার্কস",
		"মোটনম্বর",
		"সর্বমোট",
		"total",
		"average",
		"fullmarks",
		"passmarks",
		"maxmarks"
	].map(normalizeHeaderKey).includes(nkName)) return null;
	const rawClass = findTextField(rowObj, [
		"শ্রেণি",
		"শ্রেণী",
		"Class",
		"Class Level",
		"Class Name"
	]);
	const classLevel = rawClass ? normalizeClassLevel(rawClass, opts.sheetClassHint) : opts.sheetClassHint;
	const rawTerm = findTextField(rowObj, [
		"প্রান্তিক",
		"মূল্যায়ন প্রান্তিক",
		"পরীক্ষা",
		"Term",
		"Exam"
	]);
	const term = rawTerm ? normalizeEvaluationTerm(rawTerm, opts.sheetTermHint) : opts.sheetTermHint;
	const roll = normalizeRollDisplay(findTextField(rowObj, [
		"রোল",
		"রোল নং",
		"রোল নম্বর",
		"Roll",
		"Roll No",
		"Roll Number",
		"ক্রমিক",
		"SL"
	]), opts.rowIndex);
	const schemas = getEvaluationSchemasForClass(classLevel);
	const subjectInputs = /* @__PURE__ */ new Map();
	for (const [colHeader, rawVal] of rowEntries) {
		const matched = classifySubjectHeader(colHeader, schemas);
		if (!matched) continue;
		const matchedSchema = schemas.find((s) => s.id === matched.schemaId);
		if (matchedSchema) opts.headerSubjects.add(matchedSchema.shortName);
		const markVal = parseMarkNumber(rawVal);
		if (markVal === null) continue;
		const current = subjectInputs.get(matched.schemaId) || {};
		if (matched.kind === "ca") current.ca = markVal;
		else if (matched.kind === "sa") current.sa = markVal;
		else current.total = markVal;
		subjectInputs.set(matched.schemaId, current);
	}
	const subjectDetails = {};
	const legacyMarks = {
		bangla: 0,
		english: 0,
		math: 0,
		science: 0,
		bgs: 0,
		religion: 0
	};
	schemas.forEach((schema) => {
		const input = subjectInputs.get(schema.id);
		if (input && (input.ca !== void 0 || input.sa !== void 0)) {
			const caVal = input.ca ?? 0;
			const saVal = input.sa ?? 0;
			if (caVal > schema.caMax || saVal > schema.saMax) opts.warnings.push(`${studentName} (${schema.shortName}): নির্ধারিত সীমার অতিরিক্ত নম্বর স্বয়ংক্রিয়ভাবে পূর্ণমানের মধ্যে সমন্বয় করা হয়েছে।`);
			const detail = buildDetailFromCaAndSa2026(schema, caVal, saVal);
			subjectDetails[schema.name] = detail;
			opts.detectedSubjects.add(schema.shortName);
			if (schema.legacyField) legacyMarks[schema.legacyField] = detail.continuousMarks + detail.summativeMarks;
		} else if (input && input.total !== void 0) {
			if (input.total > schema.fullMarks) opts.warnings.push(`${studentName} (${schema.shortName}): ${toBanglaDigit(input.total)} নম্বর পূর্ণমান ${toBanglaDigit(schema.fullMarks)}-এর বেশি হওয়ায় সীমাবদ্ধ করা হয়েছে।`);
			const detail = buildDetailForSchema2026(schema, input.total);
			subjectDetails[schema.name] = detail;
			opts.detectedSubjects.add(schema.shortName);
			if (schema.legacyField) legacyMarks[schema.legacyField] = detail.continuousMarks + detail.summativeMarks;
		}
	});
	const attRaw = findTextField(rowObj, [
		"উপস্থিতি (দিন)",
		"উপস্থিতি",
		"উপস্থিত দিন",
		"Attendance Days",
		"Attendance"
	]);
	const workRaw = findTextField(rowObj, [
		"কার্যদিবস",
		"মোট কার্যদিবস",
		"Working Days",
		"Total Working Days"
	]);
	const parsedAtt = parseMarkNumber(attRaw);
	const parsedWork = parseMarkNumber(workRaw);
	const totalWorkingDays = parsedWork !== null && parsedWork > 0 ? parsedWork : 200;
	const attendanceDays = parsedAtt !== null ? Math.min(totalWorkingDays, Math.max(0, parsedAtt)) : Math.min(totalWorkingDays, 175);
	const specialRaw = findTextField(rowObj, [
		"বিশেষ চাহিদা",
		"বিশেষ চাহিদাসম্পন্ন",
		"Special Needs",
		"Special"
	]);
	const isSpecialNeeds = specialRaw ? parseBooleanFlag(specialRaw) : false;
	const activity = parseQualityRating(findTextField(rowObj, [
		"সক্রিয়তা",
		"শ্রেণি সক্রিয়তা",
		"Activity"
	]), "ক");
	const discipline = parseQualityRating(findTextField(rowObj, ["শৃঙ্খলা", "Discipline"]), "ক");
	const behavior = parseQualityRating(findTextField(rowObj, ["আচরণ", "Behavior"]), "ক");
	opts.detectedClasses.add(classLevel);
	opts.detectedTerms.add(term);
	return {
		id: `${opts.idPrefix}-${opts.rowIndex}`,
		classLevel,
		term,
		roll,
		studentName,
		bangla: legacyMarks.bangla,
		english: legacyMarks.english,
		math: legacyMarks.math,
		science: legacyMarks.science,
		bgs: legacyMarks.bgs,
		religion: legacyMarks.religion,
		isSpecialNeeds,
		attendanceDays,
		totalWorkingDays,
		personalQualities: {
			activity,
			discipline,
			behavior
		},
		subjectDetails,
		onlyEnteredSubjects: true
	};
}
async function parseEvaluationResultsFromExcel(file, options) {
	const XLSX = await __vitePreload(() => import("./xlsx-C_QdPfoU.js"), []);
	const buffer = await file.arrayBuffer();
	const workbook = XLSX.read(buffer, {
		type: "array",
		cellDates: false
	});
	const defaultClass = CLASS_LEVELS.includes(options.fallbackClass) ? options.fallbackClass : "পঞ্চম শ্রেণি";
	const defaultTerm = normalizeEvaluationTerm(options.fallbackTerm, "৩য় প্রান্তিক");
	const records = [];
	const detectedClasses = /* @__PURE__ */ new Set();
	const detectedTerms = /* @__PURE__ */ new Set();
	const detectedSubjects = /* @__PURE__ */ new Set();
	const headerSubjects = /* @__PURE__ */ new Set();
	const warnings = [];
	const batchStamp = Date.now();
	const nonGuideSheetNames = workbook.SheetNames.filter((name) => {
		const trimmed = name.trim();
		return trimmed !== "নির্দেশিকা" && trimmed !== "সারসংক্ষেপ" && trimmed.toLowerCase() !== "guideline";
	});
	const targetSheets = nonGuideSheetNames.length > 0 ? nonGuideSheetNames : workbook.SheetNames;
	for (let sIdx = 0; sIdx < targetSheets.length; sIdx += 1) {
		const sheetName = targetSheets[sIdx];
		const sheet = workbook.Sheets[sheetName];
		if (!sheet) continue;
		const matrix = XLSX.utils.sheet_to_json(sheet, {
			header: 1,
			defval: "",
			raw: true
		});
		if (!matrix.length) continue;
		const headerIdx = detectEvalHeaderRowIndex(matrix);
		const sheetTitleClassHint = normalizeClassLevel(sheetName, defaultClass);
		const bannerMeta = inferBannerMetadata(matrix.slice(0, headerIdx), sheetTitleClassHint, defaultTerm);
		const headerRow = (matrix[headerIdx] || []).map((cell, cIdx) => {
			return String(cell ?? "").trim() || `col_${cIdx}`;
		});
		for (let r = headerIdx + 1; r < matrix.length; r += 1) {
			const cells = matrix[r];
			if (!Array.isArray(cells)) continue;
			if (!cells.some((c) => String(c ?? "").trim() !== "")) continue;
			const rec = buildRecordFromMappedRow(headerRow.map((colName, cIdx) => [colName, cells[cIdx] ?? ""]), {
				idPrefix: `ev-xl-${batchStamp}-${sIdx}`,
				rowIndex: r - headerIdx,
				sheetClassHint: bannerMeta.classHint,
				sheetTermHint: bannerMeta.termHint,
				detectedClasses,
				detectedTerms,
				detectedSubjects,
				headerSubjects,
				warnings
			});
			if (rec) records.push(rec);
		}
	}
	const blankSubjects = Array.from(headerSubjects).filter((s) => !detectedSubjects.has(s));
	return {
		records,
		detectedClasses: Array.from(detectedClasses),
		detectedTerms: Array.from(detectedTerms),
		detectedSubjects: Array.from(detectedSubjects),
		blankSubjects,
		sheetCount: targetSheets.length,
		warnings: Array.from(new Set(warnings)).slice(0, 12)
	};
}
function parseEvaluationResultsFromText(rawText, options) {
	const matrix = parseClipboardTextToMatrix(rawText);
	const defaultClass = CLASS_LEVELS.includes(options.fallbackClass) ? options.fallbackClass : "পঞ্চম শ্রেণি";
	const defaultTerm = normalizeEvaluationTerm(options.fallbackTerm, "৩য় প্রান্তিক");
	if (!matrix.length) return {
		records: [],
		detectedClasses: [],
		detectedTerms: [],
		detectedSubjects: [],
		blankSubjects: [],
		sheetCount: 1,
		warnings: []
	};
	const headerIdx = detectEvalHeaderRowIndex(matrix);
	const firstRowHeaders = getNormalizedKeySet(matrix[headerIdx] || []);
	const schemas = getEvaluationSchemasForClass(defaultClass);
	const hasExplicitHeader = firstRowHeaders.some((nk) => NAME_ALIASES.some((a) => nk.includes(normalizeHeaderKey(a)))) || (matrix[headerIdx] || []).some((cell) => classifySubjectHeader(cell, schemas) !== null);
	let headers;
	let dataStartIdx;
	if (hasExplicitHeader) {
		headers = (matrix[headerIdx] || []).map((c, idx) => c.trim() || `col_${idx}`);
		dataStartIdx = headerIdx + 1;
	} else {
		headers = [
			"রোল",
			"শিক্ষার্থীর নাম",
			...schemas.map((s) => s.name)
		];
		dataStartIdx = 0;
	}
	const records = [];
	const detectedClasses = /* @__PURE__ */ new Set();
	const detectedTerms = /* @__PURE__ */ new Set();
	const detectedSubjects = /* @__PURE__ */ new Set();
	const headerSubjects = /* @__PURE__ */ new Set();
	const warnings = [];
	const batchStamp = Date.now();
	for (let r = dataStartIdx; r < matrix.length; r += 1) {
		const cells = matrix[r];
		if (!cells || !cells.some((c) => c.trim() !== "")) continue;
		let adjustedCells = cells;
		if (!hasExplicitHeader && cells.length >= 2 && parseMarkNumber(cells[0]) === null && parseMarkNumber(cells[1]) !== null) adjustedCells = [String(r + 1), ...cells];
		const rec = buildRecordFromMappedRow(headers.map((colName, cIdx) => [colName, adjustedCells[cIdx] ?? ""]), {
			idPrefix: `ev-paste-${batchStamp}`,
			rowIndex: r - dataStartIdx,
			sheetClassHint: defaultClass,
			sheetTermHint: defaultTerm,
			detectedClasses,
			detectedTerms,
			detectedSubjects,
			headerSubjects,
			warnings
		});
		if (rec) records.push(rec);
	}
	const blankSubjects = Array.from(headerSubjects).filter((s) => !detectedSubjects.has(s));
	return {
		records,
		detectedClasses: Array.from(detectedClasses),
		detectedTerms: Array.from(detectedTerms),
		detectedSubjects: Array.from(detectedSubjects),
		blankSubjects,
		sheetCount: 1,
		warnings: Array.from(new Set(warnings)).slice(0, 12)
	};
}
async function downloadEvaluationExcelTemplate({ classLevel, term, existingStudents, existingRows }) {
	const XLSX = await __vitePreload(() => import("./xlsx-C_QdPfoU.js"), []);
	const resolvedClass = CLASS_LEVELS.includes(classLevel) ? classLevel : "পঞ্চম শ্রেণি";
	const resolvedTerm = normalizeEvaluationTerm(term, "৩য় প্রান্তিক");
	const schemas = getEvaluationSchemasForClass(resolvedClass);
	const headers = [
		"শ্রেণি",
		"প্রান্তিক",
		"রোল",
		"শিক্ষার্থীর নাম",
		...schemas.map((s) => `${s.name} (${toBanglaDigit(s.fullMarks)})`),
		"উপস্থিতি (দিন)",
		"কার্যদিবস",
		"বিশেষ চাহিদা (হ্যাঁ/না)"
	];
	const rows = [];
	if (existingRows.length > 0) existingRows.forEach((er) => {
		const obj = {
			শ্রেণি: er.record.classLevel,
			প্রান্তিক: resolvedTerm,
			রোল: er.record.roll,
			"শিক্ষার্থীর নাম": er.record.studentName
		};
		er.bySubject.forEach((sub) => {
			obj[`${sub.schema.name} (${toBanglaDigit(sub.schema.fullMarks)})`] = sub.isIncluded === false ? "" : sub.total;
		});
		obj["উপস্থিতি (দিন)"] = Number(er.record.attendanceDays ?? 175);
		obj["কার্যদিবস"] = Number(er.record.totalWorkingDays ?? 200);
		obj["বিশেষ চাহিদা (হ্যাঁ/না)"] = er.record.isSpecialNeeds ? "হ্যাঁ" : "না";
		rows.push(obj);
	});
	else {
		const classStudents = existingStudents.filter((s) => normalizeClassLevel(s.classLevel || "", resolvedClass) === resolvedClass).sort((a, b) => getRollSortNumber(a.roll) - getRollSortNumber(b.roll));
		if (classStudents.length > 0) classStudents.forEach((st) => {
			const obj = {
				শ্রেণি: resolvedClass,
				প্রান্তিক: resolvedTerm,
				রোল: st.roll,
				"শিক্ষার্থীর নাম": st.name
			};
			schemas.forEach((s) => {
				obj[`${s.name} (${toBanglaDigit(s.fullMarks)})`] = "";
			});
			obj["উপস্থিতি (দিন)"] = 180;
			obj["কার্যদিবস"] = 200;
			obj["বিশেষ চাহিদা (হ্যাঁ/না)"] = "না";
			rows.push(obj);
		});
		else [
			{
				roll: "০১",
				name: "নমুনা শিক্ষার্থী ১",
				pct: .85
			},
			{
				roll: "০২",
				name: "নমুনা শিক্ষার্থী ২",
				pct: .72
			},
			{
				roll: "০৩",
				name: "নমুনা শিক্ষার্থী ৩",
				pct: .64
			}
		].forEach((sm) => {
			const obj = {
				শ্রেণি: resolvedClass,
				প্রান্তিক: resolvedTerm,
				রোল: sm.roll,
				"শিক্ষার্থীর নাম": sm.name
			};
			schemas.forEach((s) => {
				obj[`${s.name} (${toBanglaDigit(s.fullMarks)})`] = Math.round(s.fullMarks * sm.pct);
			});
			obj["উপস্থিতি (দিন)"] = 180;
			obj["কার্যদিবস"] = 200;
			obj["বিশেষ চাহিদা (হ্যাঁ/না)"] = "না";
			rows.push(obj);
		});
	}
	const ws = XLSX.utils.json_to_sheet(rows, { header: headers });
	ws["!cols"] = [
		{ wch: 16 },
		{ wch: 14 },
		{ wch: 8 },
		{ wch: 24 },
		...schemas.map(() => ({ wch: 18 })),
		{ wch: 14 },
		{ wch: 12 },
		{ wch: 18 }
	];
	const guideRows = [
		{
			"বিষয় / ধাপ": "১. নম্বর এন্ট্রি পদ্ধতি",
			নির্দেশনা: "প্রতিটি বিষয়ের কলামে শুধুমাত্র মোট প্রাপ্ত নম্বর (যেমন 85 বা ৮৫) লিখুন। অ্যাপ স্বয়ংক্রিয়ভাবে NCTB ২০২৬ নিয়ম অনুযায়ী ধারাবাহিক ও সামষ্টিক অংশ বিভাজন করে নিবে।"
		},
		{
			"বিষয় / ধাপ": "২. আলাদা ধারাবাহিক ও সামষ্টিক",
			নির্দেশনা: "চাইলে আপনি \"বাংলা (ধারাবাহিক)\" ও \"বাংলা (সামষ্টিক)\" নামে দুটি আলাদা কলামও ব্যবহার করতে পারেন; অ্যাপ উভয় কলাম চিনে নিবে।"
		},
		{
			"বিষয় / ধাপ": "৩. বাংলা বা ইংরেজি সংখ্যা",
			নির্দেশনা: "০-৯ বাংলা সংখ্যা অথবা 0-9 ইংরেজি সংখ্যা — যেকোনোভাবেই নম্বর লেখা যাবে।"
		},
		{
			"বিষয় / ধাপ": "৪. পাশ মার্কস নিয়ম (NCTB ২০২৬)",
			নির্দেশনা: "সাধারণ শিক্ষার্থীর জন্য বিষয়ভিত্তিক ৪০% (১০০-তে ৪০, ৫০-এ ২০) এবং বিশেষ চাহিদাসম্পন্ন শিক্ষার্থীর জন্য ৩৩%।"
		},
		{
			"বিষয় / ধাপ": "৫. শ্রেণি ও প্রান্তিক",
			নির্দেশনা: `এই ফরম্যাটটি "${resolvedClass}" ও "${resolvedTerm}"-এর জন্য তৈরি। প্রয়োজনে "প্রান্তিক" কলামে ১ম/২য়/৩য় প্রান্তিক পরিবর্তন করে আপলোড করতে পারবেন।`
		},
		{
			"বিষয় / ধাপ": "৬. ফাঁকা বিষয় বাদ থাকবে",
			নির্দেশনা: "কেবল যে বিষয়গুলোর কলামে নম্বর লেখা থাকবে, সেগুলোর উপরই রেজাল্ট (পূর্ণমান, শতকরা, গ্রেড ও পাস-ফেল) হিসাব হবে। কলাম না থাকলে বা মার্ক ফাঁকা রাখলে তা ধরা হবে না (০ নম্বর লিখলে তবেই ০ ধরা হবে)।"
		}
	];
	const guideWs = XLSX.utils.json_to_sheet(guideRows);
	guideWs["!cols"] = [{ wch: 28 }, { wch: 85 }];
	const wb = XLSX.utils.book_new();
	XLSX.utils.book_append_sheet(wb, ws, "রেজাল্ট এন্ট্রি");
	XLSX.utils.book_append_sheet(wb, guideWs, "নির্দেশিকা");
	const safeClass = resolvedClass.replace(/\s+/g, "-");
	const safeTerm = resolvedTerm.replace(/\s+/g, "-");
	XLSX.writeFile(wb, `result-template-${safeClass}-${safeTerm}.xlsx`);
}
async function exportEvaluationResultsToExcel({ rows, schemas, classLevel, term, profile }) {
	const XLSX = await __vitePreload(() => import("./xlsx-C_QdPfoU.js"), []);
	const dataRows = rows.map((row) => {
		const obj = {
			মেধাক্রম: row.meritRank > 0 ? toBanglaDigit(row.meritRank) : "—",
			রোল: row.record.roll,
			"শিক্ষার্থীর নাম": row.record.studentName,
			শ্রেণি: row.record.classLevel,
			প্রান্তিক: term
		};
		schemas.forEach((schema) => {
			const sub = row.bySubject.find((s) => s.schema.id === schema.id);
			const included = Boolean(sub) && sub.isIncluded !== false;
			obj[`${schema.shortName} (ধারাবাহিক)`] = included ? sub.detail.continuousMarks : "";
			if (schema.saMax > 0) obj[`${schema.shortName} (সামষ্টিক)`] = included ? sub.detail.summativeMarks : "";
			obj[`${schema.shortName} (মোট)`] = included ? sub.total : "";
		});
		obj["ধারাবাহিক মোট"] = row.maxTotal > 0 ? row.caTotal : "";
		obj["সামষ্টিক মোট"] = row.maxTotal > 0 ? row.saTotal : "";
		obj["সর্বমোট প্রাপ্ত"] = row.maxTotal > 0 ? row.grandTotal : "";
		obj["পূর্ণমান"] = row.maxTotal > 0 ? row.maxTotal : "";
		obj["শতকরা (%)"] = row.maxTotal > 0 ? Number(row.percentage.toFixed(1)) : "";
		obj["NCTB গ্রেড"] = row.nctbOverall.grade;
		obj["GPA গ্রেড"] = row.gpaOverall.grade;
		obj["GPA পয়েন্ট"] = row.gpaOverall.gpa;
		obj["ফলাফল"] = row.maxTotal === 0 ? "নম্বর নেই" : row.passedAllSubjects ? "উত্তীর্ণ" : "সহায়তা প্রয়োজন";
		obj["ফেলকৃত বিষয়"] = row.failedSubjects.length > 0 ? row.failedSubjects.map((f) => `${f.name} (${toBanglaDigit(f.obtained)})`).join(", ") : "—";
		obj["উপস্থিতি (%)"] = row.attendancePct !== null ? row.attendancePct : "—";
		obj["প্রমোশন অবস্থা"] = row.record.promotionStatus === "promoted" ? `প্রমোটেড → ${row.record.promotedToClass || ""}` : row.record.promotionStatus === "conditional_promoted" ? `শর্তসাপেক্ষ প্রমোটেড → ${row.record.promotedToClass || ""}` : row.record.promotionStatus === "retained" ? "পুনঃপঠন" : "—";
		return obj;
	});
	const headers = [
		"মেধাক্রম",
		"রোল",
		"শিক্ষার্থীর নাম",
		"শ্রেণি",
		"প্রান্তিক",
		...schemas.flatMap((s) => s.saMax > 0 ? [
			`${s.shortName} (ধারাবাহিক)`,
			`${s.shortName} (সামষ্টিক)`,
			`${s.shortName} (মোট)`
		] : [`${s.shortName} (ধারাবাহিক)`, `${s.shortName} (মোট)`]),
		"ধারাবাহিক মোট",
		"সামষ্টিক মোট",
		"সর্বমোট প্রাপ্ত",
		"পূর্ণমান",
		"শতকরা (%)",
		"NCTB গ্রেড",
		"GPA গ্রেড",
		"GPA পয়েন্ট",
		"ফলাফল",
		"ফেলকৃত বিষয়",
		"উপস্থিতি (%)",
		"প্রমোশন অবস্থা"
	];
	const aoa = [
		[profile.school || "সরকারি প্রাথমিক বিদ্যালয়"],
		[`${profile.villagePost ? profile.villagePost + ", " : ""}${profile.upazila || ""}, ${profile.district || ""}`.replace(/^,\s*|,\s*$/g, "")],
		[`মূল্যায়ন ফলাফল বিবরণী (Tabulation Sheet) — শ্রেণি: ${classLevel} · প্রান্তিক: ${term}`],
		[],
		headers,
		...dataRows.map((rowObj) => headers.map((h) => rowObj[h] ?? ""))
	];
	const ws = XLSX.utils.aoa_to_sheet(aoa);
	ws["!merges"] = [
		{
			s: {
				r: 0,
				c: 0
			},
			e: {
				r: 0,
				c: Math.min(10, headers.length - 1)
			}
		},
		{
			s: {
				r: 1,
				c: 0
			},
			e: {
				r: 1,
				c: Math.min(10, headers.length - 1)
			}
		},
		{
			s: {
				r: 2,
				c: 0
			},
			e: {
				r: 2,
				c: Math.min(10, headers.length - 1)
			}
		}
	];
	ws["!cols"] = headers.map((h) => {
		if (h === "শিক্ষার্থীর নাম") return { wch: 24 };
		if (h === "ফেলকৃত বিষয়" || h === "প্রমোশন অবস্থা") return { wch: 22 };
		if (h === "মেধাক্রম" || h === "রোল") return { wch: 9 };
		return { wch: 15 };
	});
	const totalCount = rows.filter((r) => r.maxTotal > 0).length;
	const passCount = rows.filter((r) => r.maxTotal > 0 && r.passedAllSubjects).length;
	const failCount = totalCount - passCount;
	const highestRow = rows.find((r) => r.maxTotal > 0);
	const subjectSummaryRows = schemas.map((schema) => {
		const subRows = rows.map((r) => r.bySubject.find((s) => s.schema.id === schema.id)).filter((s) => s !== void 0 && s.isIncluded !== false);
		const subPassCount = subRows.filter((s) => s.passed).length;
		const avg = subRows.length > 0 ? Math.round(subRows.reduce((acc, s) => acc + s.total, 0) / subRows.length * 10) / 10 : 0;
		const passMin = getSubjectPassMarks(schema.fullMarks, false);
		return {
			বিষয়: schema.name,
			পূর্ণমান: schema.fullMarks,
			"পাস নম্বর (৪০%)": passMin,
			"উত্তীর্ণ শিক্ষার্থী": subPassCount,
			"সহায়তা প্রয়োজন": subRows.length - subPassCount,
			"গড় নম্বর": avg
		};
	});
	const summaryAoa = [
		["শ্রেণি ফলাফল সারসংক্ষেপ", `${classLevel} — ${term}`],
		["মোট মূল্যায়িত শিক্ষার্থী", totalCount],
		["সকল বিষয়ে উত্তীর্ণ", passCount],
		["ফেলকৃত বিষয় আছে", failCount],
		["পাসের হার (%)", totalCount > 0 ? Math.round(passCount / totalCount * 1e3) / 10 : 0],
		["সর্বোচ্চ নম্বরপ্রাপ্ত", highestRow ? `${highestRow.record.studentName} (রোল ${highestRow.record.roll}) — ${highestRow.grandTotal}/${highestRow.maxTotal}` : "—"],
		[],
		["বিষয়ভিত্তিক পরিসংখ্যান"],
		[
			"বিষয়",
			"পূর্ণমান",
			"পাস নম্বর (৪০%)",
			"উত্তীর্ণ শিক্ষার্থী",
			"সহায়তা প্রয়োজন",
			"গড় নম্বর"
		],
		...subjectSummaryRows.map((s) => [
			s.বিষয়,
			s.পূর্ণমান,
			s["পাস নম্বর (৪০%)"],
			s["উত্তীর্ণ শিক্ষার্থী"],
			s["সহায়তা প্রয়োজন"],
			s["গড় নম্বর"]
		])
	];
	const summaryWs = XLSX.utils.aoa_to_sheet(summaryAoa);
	summaryWs["!cols"] = [
		{ wch: 30 },
		{ wch: 24 },
		{ wch: 18 },
		{ wch: 18 },
		{ wch: 18 },
		{ wch: 14 }
	];
	const wb = XLSX.utils.book_new();
	XLSX.utils.book_append_sheet(wb, ws, "ফলাফল শিট");
	XLSX.utils.book_append_sheet(wb, summaryWs, "সারসংক্ষেপ");
	const safeClass = classLevel.replace(/\s+/g, "-");
	const safeTerm = term.replace(/\s+/g, "-");
	XLSX.writeFile(wb, `result-sheet-${safeClass}-${safeTerm}.xlsx`);
}
// src/components/EvaluationExcelModal.tsx
var import_jsx_runtime = require_jsx_runtime();
var EvaluationExcelModal = ({ isOpen, onClose, selectedClass, selectedTerm, onDownloadTemplate, onConfirmImport }) => {
	const effectiveTerm = selectedTerm === "বার্ষিক সমন্বিত (৩ প্রান্তিকের গড়)" ? "৩য় প্রান্তিক" : selectedTerm;
	const [activeTab, setActiveTab] = (0, import_react.useState)("file");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [errorMsg, setErrorMsg] = (0, import_react.useState)(null);
	const [fileName, setFileName] = (0, import_react.useState)(null);
	const [pasteText, setPasteText] = (0, import_react.useState)("");
	const [preview, setPreview] = (0, import_react.useState)(null);
	const [importMode, setImportMode] = (0, import_react.useState)("merge");
	const [syncMissingStudents, setSyncMissingStudents] = (0, import_react.useState)(true);
	const fileInputRef = (0, import_react.useRef)(null);
	const pasteOrderSchemas = (0, import_react.useMemo)(() => getEvaluationSchemasForClass(selectedClass), [selectedClass]);
	const previewClass = preview?.detectedClasses[0] || selectedClass;
	const previewSchemas = (0, import_react.useMemo)(() => {
		const allSchemas = getEvaluationSchemasForClass(previewClass);
		if (!preview || preview.records.length === 0) return allSchemas;
		return allSchemas.filter((schema) => preview.records.some((rec) => isSubjectEvaluatedForRecord(rec, schema)));
	}, [preview, previewClass]);
	const previewMaxTotal = (0, import_react.useMemo)(() => previewSchemas.reduce((sum, s) => sum + s.fullMarks, 0), [previewSchemas]);
	const { previewDetectedSubjects, previewBlankSubjects } = (0, import_react.useMemo)(() => {
		if (!preview || preview.records.length === 0) return {
			previewDetectedSubjects: [],
			previewBlankSubjects: []
		};
		const activeSet = /* @__PURE__ */ new Set();
		preview.records.forEach((rec) => {
			getEvaluationSchemasForClass(rec.classLevel).forEach((schema) => {
				if (isSubjectEvaluatedForRecord(rec, schema)) activeSet.add(schema.shortName);
			});
		});
		const allKnownHeaders = /* @__PURE__ */ new Set([...preview.detectedSubjects, ...preview.blankSubjects]);
		return {
			previewDetectedSubjects: Array.from(activeSet),
			previewBlankSubjects: Array.from(allKnownHeaders).filter((name) => !activeSet.has(name))
		};
	}, [preview]);
	if (!isOpen) return null;
	const resetPreviewState = () => {
		setPreview(null);
		setFileName(null);
		setErrorMsg(null);
	};
	const handleFileChange = async (e) => {
		const file = e.target.files?.[0];
		if (!file) return;
		setBusy(true);
		setErrorMsg(null);
		try {
			const parsed = await parseEvaluationResultsFromExcel(file, {
				fallbackClass: selectedClass,
				fallbackTerm: effectiveTerm
			});
			if (parsed.records.length === 0) {
				setPreview(null);
				setErrorMsg("ফাইলটি থেকে কোনো বৈধ শিক্ষার্থীর রেজাল্ট শনাক্ত করা যায়নি। অনুগ্রহ করে নমুনা Excel ফরম্যাট ডাউনলোড করে কলামের নাম মিলিয়ে দেখুন।");
			} else {
				setFileName(file.name);
				setPreview(parsed);
			}
		} catch (err) {
			console.error("Evaluation Excel parse error:", err);
			setPreview(null);
			setErrorMsg("Excel ফাইলটি পড়তে সমস্যা হয়েছে। সঠিক .xlsx, .xls অথবা .csv ফাইল নির্বাচন করুন।");
		} finally {
			setBusy(false);
			if (fileInputRef.current) fileInputRef.current.value = "";
		}
	};
	const handleParsePaste = (rawText) => {
		setErrorMsg(null);
		if (!rawText.trim()) {
			setPreview(null);
			return;
		}
		const parsed = parseEvaluationResultsFromText(rawText, {
			fallbackClass: selectedClass,
			fallbackTerm: effectiveTerm
		});
		if (parsed.records.length === 0) {
			setPreview(null);
			setErrorMsg("পেস্ট করা লেখা থেকে কোনো শিক্ষার্থীর তথ্য পাওয়া যায়নি। Excel বা Google Sheets থেকে রো কপি করে এখানে পেস্ট করুন।");
		} else {
			setFileName("Excel কপি-পেস্ট ডেটা");
			setPreview(parsed);
		}
	};
	const handleTextareaPaste = (e) => {
		const html = e.clipboardData.getData("text/html");
		let nextText = e.clipboardData.getData("text/plain");
		if (html) {
			const htmlMatrix = parseHtmlTableToMatrix(html);
			if (htmlMatrix.length > 0) nextText = htmlMatrix.map((row) => row.join("	")).join("\n");
		}
		if (nextText) {
			e.preventDefault();
			setPasteText(nextText);
			handleParsePaste(nextText);
		}
	};
	const handleRemovePreviewRow = (id) => {
		if (!preview) return;
		const nextRecords = preview.records.filter((r) => r.id !== id);
		if (nextRecords.length === 0) {
			resetPreviewState();
			return;
		}
		setPreview({
			...preview,
			records: nextRecords
		});
	};
	const handleSubmitImport = () => {
		if (!preview || preview.records.length === 0) return;
		onConfirmImport({
			records: preview.records,
			mode: importMode,
			syncMissingStudents,
			detectedSubjects: previewDetectedSubjects,
			blankSubjects: previewBlankSubjects
		});
		resetPreviewState();
		setPasteText("");
		onClose();
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "no-print fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto",
		role: "dialog",
		"aria-modal": "true",
		"aria-labelledby": "eval-excel-modal-title",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "bg-white rounded-2xl max-w-5xl w-full p-5 sm:p-6 shadow-2xl border border-slate-200 my-6 max-h-[92vh] flex flex-col",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-3 pb-3 border-b border-slate-200 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						id: "eval-excel-modal-title",
						className: "text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, { className: "h-5 w-5 text-emerald-700 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Excel শিট থেকে রেজাল্ট আপলোড" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-slate-500 mt-0.5",
						children: [
							"বর্তমান নির্বাচিত: ",
							selectedClass,
							" · ",
							effectiveTerm,
							" (ফাইলে ভিন্ন শ্রেণি/প্রান্তিক থাকলে স্বয়ংক্রিয়ভাবে চিনে নিবে)"
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "মোডাল বন্ধ করুন",
						className: "h-9 w-9 inline-flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "overflow-y-auto flex-1 py-4 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "inline-flex rounded-xl bg-slate-100 p-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setActiveTab("file"),
									className: `inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${activeTab === "file" ? "bg-white text-emerald-900 shadow-xs" : "text-slate-600 hover:text-slate-900"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ফাইল আপলোড (.xlsx / .csv)" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setActiveTab("paste"),
									className: `inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${activeTab === "paste" ? "bg-white text-emerald-900 shadow-xs" : "text-slate-600 hover:text-slate-900"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardPaste, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Excel কপি-পেস্ট" })]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => void onDownloadTemplate(),
								className: "inline-flex h-10 items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 whitespace-nowrap shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4 text-emerald-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "নমুনা Excel ফরম্যাট ডাউনলোড (.xlsx)" })]
							})]
						}),
						activeTab === "file" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border-2 border-dashed border-emerald-200 bg-emerald-50/40 p-5 text-center space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-800",
									children: busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-6 w-6 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, { className: "h-6 w-6" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-bold text-slate-900",
									children: "রেজাল্টের Excel ফাইল (.xlsx / .xls / .csv) নির্বাচন করুন"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-slate-600 mt-1 max-w-xl mx-auto leading-relaxed",
									children: [
										"বাংলা বা ইংরেজি কলামের নাম, ০-৯/0-9 সংখ্যা এবং বিষয়ভিত্তিক মোট নম্বর অথবা আলাদা",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold",
											children: "ধারাবাহিক"
										}),
										" ও",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold",
											children: "সামষ্টিক"
										}),
										" কলাম স্বয়ংক্রিয়ভাবে শনাক্ত করা হবে। যে বিষয়ের কলাম থাকবে না বা মার্ক ফাঁকা থাকবে, তা রেজাল্টে ধরা হবে না।"
									]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl bg-emerald-800 px-5 text-xs font-semibold text-white hover:bg-emerald-900 shadow-xs",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "h-4 w-4" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: busy ? "ফাইল পড়া হচ্ছে..." : "Excel ফাইল বেছে নিন" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											ref: fileInputRef,
											type: "file",
											disabled: busy,
											accept: ".xlsx,.xls,.csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel,text/csv",
											onChange: handleFileChange,
											className: "sr-only"
										})
									]
								}) })
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: "eval-paste-input",
										className: "text-xs font-bold text-slate-800",
										children: "Excel বা Google Sheets থেকে কপি করা রেজাল্ট এখানে পেস্ট করুন (Ctrl+V)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[11px] text-slate-500",
										children: ["শিরোনাম ছাড়া দিলে ক্রম: রোল · নাম · ", pasteOrderSchemas.map((s) => s.shortName).join(" · ")]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									id: "eval-paste-input",
									rows: 5,
									value: pasteText,
									onPaste: handleTextareaPaste,
									onChange: (e) => setPasteText(e.target.value),
									placeholder: "রোল	শিক্ষার্থীর নাম	বাংলা	ইংরেজি	গণিত\n০১	রাফিয়া আক্তার	৮৮	৮২	৯০",
									className: "w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-mono text-slate-800 focus:border-emerald-500 focus:outline-none"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-end gap-2",
									children: [pasteText && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											setPasteText("");
											resetPreviewState();
										},
										className: "rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100",
										children: "মুছে ফেলুন"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => handleParsePaste(pasteText),
										className: "inline-flex items-center gap-1.5 rounded-xl bg-emerald-800 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-900",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "তথ্য যাচাই করুন" })]
									})]
								})
							]
						}),
						errorMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-900 flex items-start gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-4 w-4 text-rose-600 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: errorMsg })]
						}),
						preview && preview.records.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-emerald-200 bg-white overflow-hidden",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-emerald-50/80 border-b border-emerald-200 px-4 py-3 flex flex-wrap items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs text-emerald-950 space-y-0.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "font-bold flex items-center gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 text-emerald-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
													fileName,
													": মোট ",
													toBanglaDigit(preview.records.length),
													" জন শিক্ষার্থীর রেজাল্ট প্রস্তুত"
												] })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] text-emerald-800",
												children: [
													"শ্রেণি: ",
													preview.detectedClasses.join(", "),
													" · প্রান্তিক:",
													" ",
													preview.detectedTerms.join(", "),
													previewDetectedSubjects.length > 0 ? ` · হিসাবকৃত বিষয় (${toBanglaDigit(previewDetectedSubjects.length)}টি): ${previewDetectedSubjects.join(", ")}` : " · এখনো কোনো বিষয়ে নম্বর পাওয়া যায়নি"
												]
											}),
											previewBlankSubjects.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] text-slate-600",
												children: [
													"ফাঁকা থাকায় বাদ পড়া বিষয় (",
													toBanglaDigit(previewBlankSubjects.length),
													"টি):",
													" ",
													previewBlankSubjects.join(", ")
												]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: resetPreviewState,
										className: "text-xs font-semibold text-slate-600 hover:text-rose-700",
										children: "প্রিভিউ বাতিল"
									})]
								}),
								preview.warnings.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-amber-50 border-b border-amber-200 px-4 py-2 text-[11px] text-amber-950 space-y-0.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-bold flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-3.5 w-3.5 text-amber-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "নম্বর সমন্বয় সতর্কতা:" })]
									}), preview.warnings.slice(0, 4).map((w, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["• ", w] }, idx))]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "overflow-x-auto max-h-64",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
										className: "w-full text-xs border-collapse tabular-nums",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
											className: "bg-slate-100 sticky top-0 z-10 text-slate-700",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "border-b border-slate-200 px-2.5 py-2 text-center",
													children: "রোল"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "border-b border-slate-200 px-2.5 py-2 text-left",
													children: "নাম"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "border-b border-slate-200 px-2 py-2 text-left",
													children: "শ্রেণি"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "border-b border-slate-200 px-2 py-2 text-left",
													children: "প্রান্তিক"
												}),
												previewSchemas.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "border-b border-slate-200 px-2 py-2 text-center whitespace-nowrap",
													children: s.shortName
												}, s.id)),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "border-b border-slate-200 px-2.5 py-2 text-center",
													children: "মোট"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "border-b border-slate-200 px-2.5 py-2 text-center",
													children: "অবস্থা"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "border-b border-slate-200 px-2 py-2 text-center",
													children: "বাদ"
												})
											] })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: preview.records.map((rec) => {
											const rowSchemas = getEvaluationSchemasForClass(rec.classLevel);
											let rowTotal = 0;
											let rowMax = 0;
											let failCount = 0;
											let evaluatedCount = 0;
											const subCells = rowSchemas.map((s) => {
												if (!isSubjectEvaluatedForRecord(rec, s)) return {
													id: s.id,
													included: false,
													val: 0,
													passed: true
												};
												const d = resolveSubjectDetail2026(rec, s);
												const val = d.continuousMarks + d.summativeMarks;
												const passed = val >= getSubjectPassMarks(s.fullMarks, Boolean(rec.isSpecialNeeds));
												rowTotal += val;
												rowMax += s.fullMarks;
												evaluatedCount += 1;
												if (!passed) failCount += 1;
												return {
													id: s.id,
													included: true,
													val,
													passed
												};
											});
											const pct = rowMax > 0 ? rowTotal / rowMax * 100 : 0;
											const overall = calculateNctbPrimaryGrade(pct, Boolean(rec.isSpecialNeeds));
											const passedAll = evaluatedCount > 0 && failCount === 0 && overall.passed;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
												className: "hover:bg-slate-50 border-b border-slate-100",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "px-2.5 py-1.5 text-center font-semibold",
														children: toBanglaDigit(rec.roll)
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "px-2.5 py-1.5 font-medium text-slate-900 whitespace-nowrap",
														children: rec.studentName
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "px-2 py-1.5 text-slate-600 whitespace-nowrap",
														children: rec.classLevel
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "px-2 py-1.5 text-slate-600 whitespace-nowrap",
														children: rec.term
													}),
													previewSchemas.map((colSchema) => {
														const matched = subCells.find((c) => c.id === colSchema.id);
														if (!matched || !matched.included) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															className: "px-2 py-1.5 text-center text-slate-400",
															children: "—"
														}, colSchema.id);
														return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															className: `px-2 py-1.5 text-center ${matched.passed ? "text-slate-900" : "text-rose-700 font-semibold"}`,
															children: toBanglaDigit(matched.val)
														}, colSchema.id);
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "px-2.5 py-1.5 text-center font-bold text-slate-900 whitespace-nowrap",
														children: evaluatedCount === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-slate-400 font-normal",
															children: "—"
														}) : rowMax !== previewMaxTotal ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [toBanglaDigit(rowTotal), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-[10px] font-medium text-slate-500",
															children: ["/", toBanglaDigit(rowMax)]
														})] }) : toBanglaDigit(rowTotal)
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "px-2.5 py-1.5 text-center whitespace-nowrap",
														children: evaluatedCount === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "font-medium text-slate-500",
															children: "নম্বর নেই"
														}) : passedAll ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "font-semibold text-emerald-700",
															children: [
																"উত্তীর্ণ (",
																overall.grade,
																")"
															]
														}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "font-semibold text-rose-700",
															children: [
																"সহায়তা (",
																toBanglaDigit(failCount),
																" বিষয়)"
															]
														})
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "px-2 py-1.5 text-center",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => handleRemovePreviewRow(rec.id),
															title: "এই সারিটি বাদ দিন",
															className: "p-1 text-slate-400 hover:text-rose-600",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
														})
													})
												]
											}, rec.id);
										}) })]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-slate-50 border-t border-slate-200 p-4 space-y-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid sm:grid-cols-2 gap-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: `flex items-start gap-2.5 rounded-xl border p-3 cursor-pointer transition-colors ${importMode === "merge" ? "border-emerald-500 bg-emerald-50/70" : "border-slate-200 bg-white"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "radio",
												name: "eval-import-mode",
												checked: importMode === "merge",
												onChange: () => setImportMode("merge"),
												className: "mt-0.5 accent-emerald-700"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-xs",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-bold text-slate-900 block",
													children: "আপডেট ও নতুন যোগ (প্রস্তাবিত)"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-slate-600 text-[11px]",
													children: "রোল/নাম মিলে গেলে নম্বর আপডেট হবে, নতুন শিক্ষার্থীরা যুক্ত হবে (আগের অন্য শ্রেণি-প্রান্তিক অক্ষত থাকবে)।"
												})]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: `flex items-start gap-2.5 rounded-xl border p-3 cursor-pointer transition-colors ${importMode === "replace" ? "border-amber-500 bg-amber-50/70" : "border-slate-200 bg-white"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "radio",
												name: "eval-import-mode",
												checked: importMode === "replace",
												onChange: () => setImportMode("replace"),
												className: "mt-0.5 accent-amber-600"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-xs",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-bold text-slate-900 block",
													children: "সংশ্লিষ্ট শ্রেণি-প্রান্তিক প্রতিস্থাপন"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-slate-600 text-[11px]",
													children: "এই ফাইলের শ্রেণি ও প্রান্তিকের পুরোনো রেকর্ড মুছে শুধুমাত্র নতুন তালিকা ও এই ফাইলের বিষয়গুলো রাখবে।"
												})]
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "checkbox",
											checked: syncMissingStudents,
											onChange: (e) => setSyncMissingStudents(e.target.checked),
											className: "rounded accent-emerald-700"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "মূল শিক্ষার্থী রেজিস্টারে না থাকা শিক্ষার্থীদের স্বয়ংক্রিয়ভাবে তালিকায় যুক্ত করুন" })]
									})]
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pt-3 border-t border-slate-200 flex flex-wrap items-center justify-end gap-2 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50",
						children: "বাতিল"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: !preview || preview.records.length === 0,
						onClick: handleSubmitImport,
						className: "inline-flex items-center gap-1.5 rounded-xl bg-emerald-800 px-5 py-2.5 text-xs font-semibold text-white hover:bg-emerald-900 disabled:opacity-50",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"রেজাল্টে সংরক্ষণ করুন",
							" ",
							preview?.records.length ? `(${toBanglaDigit(preview.records.length)} জন)` : ""
						] })]
					})]
				})
			]
		})
	});
};
// src/components/EvaluationGuidelineModal2026.tsx
var EvaluationGuidelineModal2026 = ({ isOpen, onClose, selectedClass }) => {
	if (!isOpen) return null;
	const class12Schemas = getEvaluationSchemasForClass("প্রথম শ্রেণি");
	const class35Schemas = getEvaluationSchemasForClass("পঞ্চম শ্রেণি");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-3 sm:p-4",
		role: "dialog",
		"aria-modal": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-4xl rounded-2xl bg-white p-5 sm:p-6 shadow-2xl border border-slate-200 max-h-[92vh] overflow-y-auto space-y-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-3 border-b border-slate-200 pb-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold text-emerald-700",
						children: "জাতীয় শিক্ষাক্রম ও পাঠ্যপুস্তক বোর্ড (NCTB) — ২০২৬ নির্দেশিকা"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: "text-base sm:text-lg font-bold text-slate-900 mt-0.5 flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpenCheck, { className: "h-5 w-5 text-emerald-800" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "প্রাথমিক স্তরের বিষয়ভিত্তিক নম্বর বণ্টন, পাস নিয়ম ও গ্রেডেশন" })]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "বন্ধ করুন",
						className: "p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 lg:grid-cols-2 gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-emerald-200 bg-emerald-50/40 p-3.5 space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "text-sm font-bold text-emerald-950",
								children: "১ম ও ২য় শ্রেণি (মোট ৭টি বিষয় — ৫০০ নম্বর)"
							}), (selectedClass === "প্রথম শ্রেণি" || selectedClass === "দ্বিতীয় শ্রেণি") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-md bg-emerald-800 px-2 py-0.5 text-[10px] font-bold text-white",
								children: "নির্বাচিত"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full border-collapse border border-slate-300 bg-white text-xs tabular-nums",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "bg-slate-100 text-slate-900",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "border border-slate-300 p-1.5 text-left",
										children: "বিষয়"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "border border-slate-300 p-1.5",
										children: "ধারাবাহিক"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "border border-slate-300 p-1.5",
										children: "সামষ্টিক"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "border border-slate-300 p-1.5",
										children: "পূর্ণমান"
									})
								]
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [class12Schemas.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: "border border-slate-300 p-1.5 font-medium",
									children: [s.name, s.resourceType === "tg_only" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-[10px] text-slate-500",
										children: "শুধুমাত্র শিক্ষক সহায়িকা"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "border border-slate-300 p-1.5 text-center",
									children: toBanglaDigit(s.caMax)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "border border-slate-300 p-1.5 text-center",
									children: s.saMax > 0 ? `${toBanglaDigit(s.saMax)} (${s.examDuration})` : "—"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "border border-slate-300 p-1.5 text-center font-bold",
									children: toBanglaDigit(s.fullMarks)
								})
							] }, s.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "bg-emerald-100/80 font-bold text-emerald-950",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "border border-slate-300 p-1.5",
										children: "সর্বমোট"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "border border-slate-300 p-1.5 text-center",
										children: "৩৫০"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "border border-slate-300 p-1.5 text-center",
										children: "১৫০"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "border border-slate-300 p-1.5 text-center",
										children: "৫০০"
									})
								]
							})] })]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "text-sm font-bold text-slate-900",
								children: "৩য়, ৪র্থ ও ৫ম শ্রেণি (মোট ৮টি বিষয় — ৭০০ নম্বর)"
							}), (selectedClass === "তৃতীয় শ্রেণি" || selectedClass === "চতুর্থ শ্রেণি" || selectedClass === "পঞ্চম শ্রেণি") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-md bg-emerald-800 px-2 py-0.5 text-[10px] font-bold text-white",
								children: "নির্বাচিত"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full border-collapse border border-slate-300 bg-white text-xs tabular-nums",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "bg-slate-100 text-slate-900",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "border border-slate-300 p-1.5 text-left",
										children: "বিষয়"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "border border-slate-300 p-1.5",
										children: "ধারাবাহিক"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "border border-slate-300 p-1.5",
										children: "সামষ্টিক"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "border border-slate-300 p-1.5",
										children: "পূর্ণমান"
									})
								]
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [class35Schemas.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: "border border-slate-300 p-1.5 font-medium",
									children: [s.name, s.resourceType === "tg_only" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-[10px] text-slate-500",
										children: "শুধুমাত্র শিক্ষক সহায়িকা"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "border border-slate-300 p-1.5 text-center",
									children: toBanglaDigit(s.caMax)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "border border-slate-300 p-1.5 text-center",
									children: s.saMax > 0 ? `${toBanglaDigit(s.saMax)} (${s.examDuration})` : "—"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "border border-slate-300 p-1.5 text-center font-bold",
									children: toBanglaDigit(s.fullMarks)
								})
							] }, s.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "bg-emerald-100/80 font-bold text-emerald-950",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "border border-slate-300 p-1.5",
										children: "সর্বমোট"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "border border-slate-300 p-1.5 text-center",
										children: "২৮০"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "border border-slate-300 p-1.5 text-center",
										children: "৪২০"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "border border-slate-300 p-1.5 text-center",
										children: "৭০০"
									})
								]
							})] })]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-slate-200 p-4 space-y-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "text-sm font-bold text-slate-900",
						children: "ধারাবাহিক মূল্যায়নের ৪টি ক্ষেত্র ও নম্বর বিভাজন (সেকশন ২.৩)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-lg bg-slate-50 border border-slate-200 p-2.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-bold text-slate-900",
										children: "১.১ পাঠ্যপুস্তক / টিজি কাজ"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-slate-600 mt-1",
										children: ["১ম–২য় ও ৫০ নম্বরের বিষয়: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "২০" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-slate-600",
										children: ["৩য়–৫ম (১০০ নম্বরের বিষয়): ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "১০" })]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-lg bg-slate-50 border border-slate-200 p-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-bold text-slate-900",
									children: "১.২ শ্রেণিকাজে সক্রিয়তা"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-slate-600 mt-1",
									children: ["সকল শ্রেণি ও সকল বিষয়: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "৫" })]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-lg bg-slate-50 border border-slate-200 p-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-bold text-slate-900",
									children: "১.৩ ভাষাদক্ষতা / বোধগম্যতা"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-slate-600 mt-1",
									children: ["সকল শ্রেণি ও সকল বিষয়: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "৫" })]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-lg bg-slate-50 border border-slate-200 p-2.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-bold text-slate-900",
										children: "১.৪ ক্লাস টেস্ট"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-slate-600 mt-1",
										children: ["১ম–২য় ও ৫০ নম্বরের বিষয়: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "২০" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-slate-600",
										children: ["৩য়–৫ম (১০০ নম্বরের বিষয়): ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "১০" })]
									})
								]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 md:grid-cols-2 gap-4 text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-amber-200 bg-amber-50/50 p-3.5 space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
							className: "font-bold text-amber-950 flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "h-4 w-4 text-amber-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "পরবর্তী শ্রেণিতে উত্তীর্ণের শর্তাবলি (সেকশন ৩)" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "space-y-1 text-slate-700 list-disc list-inside",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									"প্রতি প্রান্তিকে ন্যূনতম ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "৮৫% উপস্থিতি" }),
									" থাকা আবশ্যক।"
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									"প্রতি বিষয়ে পাস নম্বর ন্যূনতম ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "৪০%" }),
									" (৪০/১০০ অথবা ২০/৫০)।"
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "বিশেষ চাহিদাসম্পন্ন শিক্ষার্থী:" }),
									" বিষয়ভিত্তিক পাস নম্বর ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "৩৩%" }),
									" (৩৩/১০০ অথবা ১৭/৫০)।"
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									"৩টি প্রান্তিকের গড় ফলাফল ন্যূনতম ৪০% হলে বার্ষিক উত্তীর্ণ; তবে ফেলকৃত বিষয় থাকলেও শিক্ষক প্রয়োজনে ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "শর্তসাপেক্ষ প্রমোট" }),
									" করতে পারবেন।"
								] })
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-emerald-200 bg-emerald-50/40 p-3.5 space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
							className: "font-bold text-emerald-950 flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 text-emerald-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "গ্রেডেশন পদ্ধতি (NCTB ২০২৬ ও GPA ৫.০০)" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-lg bg-white border border-slate-200 p-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-bold text-emerald-900 mb-1",
										children: "NCTB ২০২৬ প্রাথমিক গ্রেড"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
										"৮০% – ১০০%: ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "A" }),
										" (অতি উত্তম)"
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
										"৬০% – ৭৯%: ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "B" }),
										" (উত্তম)"
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
										"৪০% – ৫৯%: ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "C" }),
										" (সন্তোষজনক)"
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
										"০% – ৩৯%: ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "D" }),
										" (সহায়তা প্রয়োজন)"
									] })
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-lg bg-white border border-slate-200 p-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-bold text-slate-900 mb-1",
										children: "GPA স্কেল (৫.০০)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "৮০+: A+ (৫.০০) · ৭০+: A (৪.০০)" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "৬০+: A- (৩.৫০) · ৫০+: B (৩.০০)" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "৪০+: C (২.০০) · <৪০%: F (০.০০)" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] text-slate-500 mt-0.5",
										children: "*বিশেষ চাহিদা ৩৩%+ পাস (D = ১.০০)"
									})
								]
							})]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex justify-end pt-2 border-t border-slate-100",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "rounded-xl bg-emerald-900 px-5 py-2 text-xs font-semibold text-white hover:bg-emerald-950",
						children: "বুঝেছি, বন্ধ করুন"
					})
				})
			]
		})
	});
};
// src/components/EvaluationPromotionModal.tsx
function getNextClassLabel(currentClass) {
	const idx = CLASS_LEVELS.indexOf(currentClass);
	if (idx === -1) return "পরবর্তী শ্রেণি";
	if (idx >= CLASS_LEVELS.length - 1) return "ষষ্ঠ শ্রেণি (উত্তীর্ণ / সমাপ্ত)";
	return CLASS_LEVELS[idx + 1];
}
var EvaluationPromotionModal = ({ isOpen, onClose, selectedClass, candidates, mode, onConfirmPromote }) => {
	const defaultNextClass = getNextClassLabel(selectedClass);
	const isClassFive = selectedClass === "পঞ্চম শ্রেণি";
	const [selectedIds, setSelectedIds] = (0, import_react.useState)(() => candidates.map((c) => c.recordId));
	const [targetClass, setTargetClass] = (0, import_react.useState)(defaultNextClass);
	const [includeFailedStudents, setIncludeFailedStudents] = (0, import_react.useState)(true);
	const [promotionType, setPromotionType] = (0, import_react.useState)(() => {
		return candidates.some((c) => c.failedSubjects.length > 0) ? "conditional_promoted" : "promoted";
	});
	const [syncStudentList, setSyncStudentList] = (0, import_react.useState)(!isClassFive);
	const [note, setNote] = (0, import_react.useState)(() => {
		return candidates.some((c) => c.failedSubjects.length > 0) ? "ফেলকৃত বিষয়ে নিরাময়মূলক সহায়তা সাপেক্ষে পরবর্তী শ্রেণিতে শর্তসাপেক্ষে প্রমোট করা হলো।" : "সকল বিষয়ে উত্তীর্ণ হওয়ায় পরবর্তী শ্রেণিতে প্রমোট করা হলো।";
	});
	(0, import_react.useEffect)(() => {
		if (!isOpen) return;
		const nextCls = getNextClassLabel(selectedClass);
		const anyFailed = candidates.some((c) => c.failedSubjects.length > 0);
		setSelectedIds(candidates.map((c) => c.recordId));
		setTargetClass(nextCls);
		setIncludeFailedStudents(true);
		setPromotionType(anyFailed ? "conditional_promoted" : "promoted");
		setSyncStudentList(selectedClass !== "পঞ্চম শ্রেণি");
		setNote(anyFailed ? "ফেলকৃত বিষয়ে নিরাময়মূলক সহায়তা সাপেক্ষে পরবর্তী শ্রেণিতে শর্তসাপেক্ষে প্রমোট করা হলো।" : "সকল বিষয়ে উত্তীর্ণ হওয়ায় পরবর্তী শ্রেণিতে প্রমোট করা হলো।");
	}, [
		isOpen,
		selectedClass,
		candidates
	]);
	if (!isOpen || candidates.length === 0) return null;
	const hasAnyFailed = candidates.some((c) => c.failedSubjects.length > 0);
	const visibleCandidates = mode === "bulk" && !includeFailedStudents ? candidates.filter((c) => c.failedSubjects.length === 0) : candidates;
	const activeIds = mode === "single" ? [candidates[0].recordId] : visibleCandidates.filter((c) => selectedIds.includes(c.recordId)).map((c) => c.recordId);
	const toggleId = (id) => {
		setSelectedIds((prev) => prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]);
	};
	const handleConfirm = (e) => {
		e.preventDefault();
		if (activeIds.length === 0) return;
		onConfirmPromote({
			recordIds: activeIds,
			targetClass: promotionType === "retained" ? selectedClass : targetClass,
			promotionType,
			syncStudentList: promotionType !== "retained" && syncStudentList,
			note: note.trim()
		});
		onClose();
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-3 sm:p-4",
		role: "dialog",
		"aria-modal": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: handleConfirm,
			className: "w-full max-w-2xl rounded-2xl bg-white p-5 sm:p-6 shadow-2xl border border-slate-200 max-h-[92vh] overflow-y-auto space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-2 border-b border-slate-200 pb-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs font-semibold text-emerald-800",
						children: ["শ্রেণি প্রমোশন ব্যবস্থাপনা · ", selectedClass]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: "text-base sm:text-lg font-bold text-slate-900 mt-0.5 flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleArrowUp, { className: "h-5 w-5 text-emerald-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: mode === "single" ? `${candidates[0].studentName} — পরবর্তী শ্রেণিতে প্রমোট` : `শিক্ষার্থী শ্রেণি প্রমোশন (ফেলকৃত বিষয়সহ প্রমোটের অপশন)` })]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "বন্ধ করুন",
						className: "p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
					})]
				}),
				hasAnyFailed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-950 space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "font-bold flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-4 w-4 text-amber-700 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ফেলকৃত বিষয় শনাক্ত হয়েছে — তবে শর্তসাপেক্ষে বা বিশেষ বিবেচনায় প্রমোট করার অপশন সক্রিয় আছে" })]
					}), mode === "single" && candidates[0].failedSubjects.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-[11px] text-amber-900",
						children: [
							"ফেলকৃত বিষয়:",
							" ",
							candidates[0].failedSubjects.map((f) => `${f.name} (${toBanglaDigit(f.obtained)}/${toBanglaDigit(f.fullMarks)}, পাস ${toBanglaDigit(f.passMarks)})`).join(" · ")
						]
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-950 flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 text-emerald-700 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "নির্বাচিত শিক্ষার্থী সকল বিষয়ে পাস মান অর্জন করেছে।" })]
				}),
				mode === "bulk" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "inline-flex items-center gap-2 font-semibold text-slate-800 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: includeFailedStudents,
								onChange: (e) => setIncludeFailedStudents(e.target.checked),
								className: "rounded border-slate-300 text-emerald-800 focus:ring-emerald-700"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ফেলকৃত বিষয় থাকা শিক্ষার্থীদেরও প্রমোশন তালিকায় রাখুন" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setSelectedIds(visibleCandidates.map((c) => c.recordId)),
									className: "text-emerald-800 font-semibold hover:underline",
									children: "সব নির্বাচন"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-slate-300",
									children: "|"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setSelectedIds([]),
									className: "text-slate-600 font-semibold hover:underline",
									children: "বাতিল"
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "max-h-52 overflow-y-auto rounded-xl border border-slate-200 divide-y divide-slate-100",
						children: visibleCandidates.map((c) => {
							const checked = selectedIds.includes(c.recordId);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-center justify-between gap-2 px-3 py-2 text-xs hover:bg-slate-50 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2.5 min-w-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "checkbox",
											checked,
											onChange: () => toggleId(c.recordId),
											className: "rounded border-slate-300 text-emerald-800 focus:ring-emerald-700"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-bold text-slate-700 tabular-nums",
											children: ["রোল ", toBanglaDigit(c.roll)]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-slate-900 truncate",
											children: c.studentName
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 shrink-0 tabular-nums",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-slate-600",
										children: [
											toBanglaDigit(c.grandTotal),
											"/",
											toBanglaDigit(c.maxTotal)
										]
									}), c.failedSubjects.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "rounded-md bg-rose-100 px-2 py-0.5 text-[10px] font-bold text-rose-800",
										children: [toBanglaDigit(c.failedSubjects.length), " বিষয়ে ফেল"]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded-md bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800",
										children: "উত্তীর্ণ"
									})]
								})]
							}, c.recordId);
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block font-semibold text-slate-700 mb-1",
						children: "প্রমোশন ধরন"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						value: promotionType,
						onChange: (e) => setPromotionType(e.target.value),
						className: "w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs sm:text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "promoted",
								children: "নিয়মিত উত্তীর্ণ ও প্রমোট (Promoted)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "conditional_promoted",
								children: "ফেলকৃত বিষয়সহ শর্তসাপেক্ষ / বিশেষ বিবেচনায় প্রমোট"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "retained",
								children: "একই শ্রেণিতে পুনঃপঠন (Retain)"
							})
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block font-semibold text-slate-700 mb-1",
						children: "গন্তব্য শ্রেণি"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						value: targetClass,
						onChange: (e) => setTargetClass(e.target.value),
						disabled: promotionType === "retained",
						className: "w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs sm:text-sm disabled:opacity-60",
						children: [CLASS_LEVELS.map((cls) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: cls,
							children: cls
						}, cls)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "ষষ্ঠ শ্রেণি (উত্তীর্ণ / সমাপ্ত)",
							children: "ষষ্ঠ শ্রেণি (উত্তীর্ণ / সমাপ্ত)"
						})]
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					className: "block text-xs font-semibold text-slate-700 mb-1",
					children: "প্রমোশন মন্তব্য / নিরাময়মূলক নির্দেশনা (মার্কশিটে প্রদর্শিত হবে)"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "text",
					value: note,
					onChange: (e) => setNote(e.target.value),
					placeholder: "যেমন: গণিত বিষয়ে নিরাময়মূলক সহায়তা সাপেক্ষে পরবর্তী শ্রেণিতে প্রমোট",
					className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-xs sm:text-sm"
				})] }),
				promotionType !== "retained" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700 cursor-pointer",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: syncStudentList,
						onChange: (e) => setSyncStudentList(e.target.checked),
						disabled: targetClass.includes("ষষ্ঠ"),
						className: "mt-0.5 rounded border-slate-300 text-emerald-800 focus:ring-emerald-700"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
						"শিক্ষার্থীর তথ্য রেজিস্টারে (",
						selectedClass,
						" → ",
						targetClass,
						") স্বয়ংক্রিয়ভাবে শ্রেণি আপডেট করুন"
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-[11px] text-slate-500 mt-0.5",
						children: targetClass.includes("ষষ্ঠ") ? "পঞ্চম শ্রেণি থেকে সমাপ্তির ক্ষেত্রে মূল শিক্ষার্থী রেজিস্টারে পঞ্চম শ্রেণিই রাখা হবে (শুধু মূল্যায়নে উত্তীর্ণ চিহ্নিত হবে)।" : "অ্যাপের \"শিক্ষার্থীর তথ্য\" মডিউলেও সংশ্লিষ্ট শিক্ষার্থীর শ্রেণি পরবর্তী শ্রেণিতে পরিবর্তন হয়ে যাবে।"
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-end gap-2 pt-3 border-t border-slate-100",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600",
						children: "বাতিল"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "submit",
						disabled: activeIds.length === 0,
						className: "inline-flex items-center gap-1.5 rounded-xl bg-emerald-900 px-5 py-2 text-xs font-semibold text-white hover:bg-emerald-950 disabled:opacity-50",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleArrowUp, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: promotionType === "retained" ? `পুনঃপঠন সংরক্ষণ (${toBanglaDigit(activeIds.length)} জন)` : `প্রমোট নিশ্চিত করুন (${toBanglaDigit(activeIds.length)} জন)` })]
					})]
				})
			]
		})
	});
};
// src/pages/EvaluationPage.tsx
var INITIAL_RECORDS = [
	{
		id: "ev-1",
		classLevel: "পঞ্চম শ্রেণি",
		term: "৩য় প্রান্তিক",
		roll: "০১",
		studentName: "তাসনিম জাহান",
		bangla: 88,
		english: 84,
		math: 92,
		science: 86,
		bgs: 85,
		religion: 90,
		attendanceDays: 186,
		totalWorkingDays: 200,
		personalQualities: {
			activity: "ক",
			discipline: "ক",
			behavior: "ক"
		}
	},
	{
		id: "ev-2",
		classLevel: "পঞ্চম শ্রেণি",
		term: "৩য় প্রান্তিক",
		roll: "০২",
		studentName: "রাফি আহমেদ",
		bangla: 76,
		english: 72,
		math: 81,
		science: 78,
		bgs: 74,
		religion: 82,
		attendanceDays: 178,
		totalWorkingDays: 200,
		personalQualities: {
			activity: "ক",
			discipline: "ক",
			behavior: "খ"
		}
	},
	{
		id: "ev-3",
		classLevel: "পঞ্চম শ্রেণি",
		term: "৩য় প্রান্তিক",
		roll: "০৩",
		studentName: "নুসরাত সুলতানা",
		bangla: 68,
		english: 64,
		math: 70,
		science: 66,
		bgs: 69,
		religion: 75,
		attendanceDays: 172,
		totalWorkingDays: 200,
		personalQualities: {
			activity: "খ",
			discipline: "ক",
			behavior: "ক"
		}
	},
	{
		id: "ev-4",
		classLevel: "পঞ্চম শ্রেণি",
		term: "৩য় প্রান্তিক",
		roll: "০৪",
		studentName: "সাকিবুল ইসলাম",
		bangla: 52,
		english: 34,
		math: 31,
		science: 48,
		bgs: 45,
		religion: 58,
		attendanceDays: 158,
		totalWorkingDays: 200,
		personalQualities: {
			activity: "খ",
			discipline: "খ",
			behavior: "খ"
		}
	}
];
function formatRollNumber(roll) {
	const englishDigits = roll.replace(/[০-৯]/g, (d) => String("০১২৩৪৫৬৭৮৯".indexOf(d)));
	const parsed = Number.parseInt(englishDigits, 10);
	return Number.isNaN(parsed) ? 9999 : parsed;
}
function EvaluationPage({ profile, onNavigate }) {
	const [records, setRecords] = useLocalStorage("evaluation_records_v1", INITIAL_RECORDS);
	const [students, setStudents] = useLocalStorage("students_list_v1", []);
	const [selectedClass, setSelectedClass] = (0, import_react.useState)("পঞ্চম শ্রেণি");
	const [selectedTerm, setSelectedTerm] = (0, import_react.useState)("৩য় প্রান্তিক");
	const [gradingMode, setGradingMode] = (0, import_react.useState)("both");
	const [editingStudentId, setEditingStudentId] = (0, import_react.useState)(null);
	const [editingSubject, setEditingSubject] = (0, import_react.useState)("");
	const [draftDetail, setDraftDetail] = (0, import_react.useState)(null);
	const [draftIsIncluded, setDraftIsIncluded] = (0, import_react.useState)(true);
	const [draftMeta, setDraftMeta] = (0, import_react.useState)(null);
	const [marksheetStudentKey, setMarksheetStudentKey] = (0, import_react.useState)(null);
	const [showGuidelineModal, setShowGuidelineModal] = (0, import_react.useState)(false);
	const [showExcelModal, setShowExcelModal] = (0, import_react.useState)(false);
	const [excelBusy, setExcelBusy] = (0, import_react.useState)(false);
	const [promotionModalState, setPromotionModalState] = (0, import_react.useState)({
		isOpen: false,
		mode: "bulk",
		candidates: []
	});
	const [statusMessage, setStatusMessage] = (0, import_react.useState)(null);
	const [exportingPdf, setExportingPdf] = (0, import_react.useState)(false);
	const [exportingWord, setExportingWord] = (0, import_react.useState)(false);
	const resultSheetRef = (0, import_react.useRef)(null);
	const marksheetRef = (0, import_react.useRef)(null);
	const [newStudentName, setNewStudentName] = (0, import_react.useState)("");
	const [newRoll, setNewRoll] = (0, import_react.useState)("");
	const activeSchemas = (0, import_react.useMemo)(() => getEvaluationSchemasForClass(selectedClass), [selectedClass]);
	const isPrePrimary = selectedClass === "প্রাক-প্রাথমিক";
	const isConsolidatedMode = selectedTerm === CONSOLIDATED_ANNUAL_TERM;
	const evaluatedRows = (0, import_react.useMemo)(() => {
		const classRecords = records.filter((r) => r.classLevel === selectedClass);
		const buildRowFromSingle = (record, sourceIds, isConsolidated, averagedTermCount, perTermDetails) => {
			const isSpecialNeeds = Boolean(record.isSpecialNeeds);
			let caTotal = 0;
			let saTotal = 0;
			let saMaxTotal = 0;
			let maxTotal = 0;
			let evaluatedSubjectCount = 0;
			const emptyGrade = {
				grade: "—",
				gpa: "—",
				remark: "অমূল্যায়িত",
				passed: true
			};
			const bySubject = activeSchemas.map((schema) => {
				let detail;
				let isIncluded = true;
				let termMarks;
				if (isConsolidated && perTermDetails) {
					const d1 = perTermDetails.t1 && isSubjectEvaluatedForRecord(perTermDetails.t1, schema) ? resolveSubjectDetail2026(perTermDetails.t1, schema) : null;
					const d2 = perTermDetails.t2 && isSubjectEvaluatedForRecord(perTermDetails.t2, schema) ? resolveSubjectDetail2026(perTermDetails.t2, schema) : null;
					const d3 = perTermDetails.t3 && isSubjectEvaluatedForRecord(perTermDetails.t3, schema) ? resolveSubjectDetail2026(perTermDetails.t3, schema) : null;
					termMarks = {
						t1: d1 ? d1.continuousMarks + d1.summativeMarks : void 0,
						t2: d2 ? d2.continuousMarks + d2.summativeMarks : void 0,
						t3: d3 ? d3.continuousMarks + d3.summativeMarks : void 0
					};
					const resolvedList = [
						d1,
						d2,
						d3
					].filter((item) => Boolean(item));
					isIncluded = resolvedList.length > 0;
					if (isIncluded) {
						const avgCa = Math.round(resolvedList.reduce((s, item) => s + item.continuousMarks, 0) / resolvedList.length);
						const avgSa = schema.saMax > 0 ? Math.round(resolvedList.reduce((s, item) => s + item.summativeMarks, 0) / resolvedList.length) : 0;
						const baseDetail = buildDetailForSchema2026(schema, avgCa + avgSa);
						const builtCa = buildCaBreakdownForMarks(schema, avgCa);
						detail = {
							...baseDetail,
							continuousMarks: builtCa.continuousMarks,
							caBreakdown: builtCa.caBreakdown,
							summativeMarks: Math.max(0, Math.min(schema.saMax, avgSa))
						};
					} else detail = buildDetailForSchema2026(schema, 0);
				} else {
					isIncluded = isSubjectEvaluatedForRecord(record, schema);
					detail = isIncluded ? resolveSubjectDetail2026(record, schema) : buildDetailForSchema2026(schema, 0);
				}
				const passMarks = getSubjectPassMarks(schema.fullMarks, isSpecialNeeds);
				if (!isIncluded) return {
					schema,
					detail,
					isIncluded: false,
					total: 0,
					passMarks,
					passed: true,
					pct: 0,
					nctbGrade: emptyGrade,
					gpaGrade: emptyGrade,
					termMarks
				};
				const total = detail.continuousMarks + detail.summativeMarks;
				caTotal += detail.continuousMarks;
				saTotal += detail.summativeMarks;
				saMaxTotal += schema.saMax;
				maxTotal += schema.fullMarks;
				evaluatedSubjectCount += 1;
				const passed = total >= passMarks;
				const pct = schema.fullMarks > 0 ? total / schema.fullMarks * 100 : 0;
				const nctbGrade = calculateNctbPrimaryGrade(pct, isSpecialNeeds);
				const gpaGrade = calculateGpaGrade(pct, isSpecialNeeds);
				return {
					schema,
					detail,
					isIncluded: true,
					total,
					passMarks,
					passed,
					pct,
					nctbGrade,
					gpaGrade,
					termMarks
				};
			});
			const grandTotal = caTotal + saTotal;
			const percentage = maxTotal > 0 ? grandTotal / maxTotal * 100 : 0;
			const failedSubjects = bySubject.filter((s) => s.isIncluded && !s.passed).map((s) => ({
				name: s.schema.shortName,
				obtained: s.total,
				fullMarks: s.schema.fullMarks,
				passMarks: s.passMarks
			}));
			const hasEvaluatedSubjects = evaluatedSubjectCount > 0;
			const passedAllSubjects = hasEvaluatedSubjects && failedSubjects.length === 0;
			let nctbOverall;
			let gpaOverall;
			if (!hasEvaluatedSubjects) {
				nctbOverall = {
					grade: "—",
					gpa: "—",
					remark: "নম্বর এন্ট্রি হয়নি",
					passed: false
				};
				gpaOverall = {
					grade: "—",
					gpa: "—",
					remark: "নম্বর এন্ট্রি হয়নি",
					passed: false
				};
			} else {
				const nctbBase = calculateNctbPrimaryGrade(percentage, isSpecialNeeds);
				nctbOverall = passedAllSubjects ? nctbBase : {
					...nctbBase,
					passed: false,
					remark: `${toBanglaDigit(failedSubjects.length)} বিষয়ে সহায়তা প্রয়োজন`
				};
				const gpaBase = calculateGpaGrade(percentage, isSpecialNeeds);
				gpaOverall = passedAllSubjects ? gpaBase : {
					grade: "F",
					gpa: "0.00",
					remark: `${toBanglaDigit(failedSubjects.length)} বিষয়ে অকৃতকার্য`,
					passed: false
				};
			}
			const workingDays = Number(record.totalWorkingDays ?? 0);
			const attDays = Number(record.attendanceDays ?? 0);
			const attendancePct = workingDays > 0 ? Math.round(attDays / workingDays * 100) : null;
			return {
				record,
				sourceRecordIds: sourceIds,
				isConsolidated,
				averagedTermCount,
				bySubject,
				evaluatedSubjectCount,
				caTotal,
				saTotal,
				saMaxTotal,
				grandTotal,
				maxTotal,
				percentage,
				failedSubjects,
				passedAllSubjects,
				nctbOverall,
				gpaOverall,
				attendancePct
			};
		};
		let rawRows = [];
		if (isConsolidatedMode) {
			const grouped = /* @__PURE__ */ new Map();
			classRecords.forEach((r) => {
				const key = `${r.roll.trim()}::${r.studentName.trim()}`;
				const arr = grouped.get(key) || [];
				arr.push(r);
				grouped.set(key, arr);
			});
			grouped.forEach((groupRecords) => {
				const t1 = groupRecords.find((r) => normalizeTermName(r.term) === "১ম প্রান্তিক");
				const t2 = groupRecords.find((r) => normalizeTermName(r.term) === "২য় প্রান্তিক");
				const t3 = groupRecords.find((r) => normalizeTermName(r.term) === "৩য় প্রান্তিক");
				const rep = t3 || t2 || t1 || groupRecords[0];
				const count = [
					t1,
					t2,
					t3
				].filter(Boolean).length || groupRecords.length;
				rawRows.push(buildRowFromSingle(rep, groupRecords.map((g) => g.id), true, count, {
					t1,
					t2,
					t3
				}));
			});
		} else rawRows = classRecords.filter((r) => normalizeTermName(r.term) === selectedTerm).map((r) => buildRowFromSingle(r, [r.id], false, 1));
		const sorted = [...rawRows].sort((a, b) => {
			const aHas = a.evaluatedSubjectCount > 0 ? 1 : 0;
			const bHas = b.evaluatedSubjectCount > 0 ? 1 : 0;
			if (bHas !== aHas) return bHas - aHas;
			if (b.grandTotal !== a.grandTotal) return b.grandTotal - a.grandTotal;
			return formatRollNumber(a.record.roll) - formatRollNumber(b.record.roll);
		});
		let currentRank = 0;
		let rankedPosition = 0;
		let prevScore = -1;
		return sorted.map((row) => {
			if (row.evaluatedSubjectCount === 0) return {
				...row,
				meritRank: 0
			};
			rankedPosition += 1;
			if (row.grandTotal !== prevScore) {
				currentRank = rankedPosition;
				prevScore = row.grandTotal;
			}
			return {
				...row,
				meritRank: currentRank
			};
		});
	}, [
		records,
		selectedClass,
		selectedTerm,
		isConsolidatedMode,
		activeSchemas
	]);
	const sheetSchemas = (0, import_react.useMemo)(() => {
		if (evaluatedRows.length === 0) return activeSchemas;
		return activeSchemas.filter((schema) => evaluatedRows.some((row) => row.bySubject.some((sub) => sub.schema.id === schema.id && sub.isIncluded)));
	}, [activeSchemas, evaluatedRows]);
	const isSubsetOfSubjects = evaluatedRows.length > 0 && sheetSchemas.length < activeSchemas.length;
	const sheetFullTotals = (0, import_react.useMemo)(() => {
		const source = evaluatedRows.length === 0 ? activeSchemas : sheetSchemas;
		return {
			totalFullMarks: source.reduce((s, item) => s + item.fullMarks, 0),
			totalCaMax: source.reduce((s, item) => s + item.caMax, 0),
			totalSaMax: source.reduce((s, item) => s + item.saMax, 0)
		};
	}, [
		activeSchemas,
		sheetSchemas,
		evaluatedRows.length
	]);
	const classStats = (0, import_react.useMemo)(() => {
		return {
			total: evaluatedRows.length,
			passedCount: evaluatedRows.filter((r) => r.passedAllSubjects).length,
			failedCount: evaluatedRows.filter((r) => r.evaluatedSubjectCount > 0 && !r.passedAllSubjects).length,
			promotedCount: evaluatedRows.filter((r) => r.record.promotionStatus === "promoted" || r.record.promotionStatus === "conditional_promoted").length
		};
	}, [evaluatedRows]);
	const marksheetRow = (0, import_react.useMemo)(() => evaluatedRows.find((row) => row.record.id === marksheetStudentKey) || null, [evaluatedRows, marksheetStudentKey]);
	const editingStudent = (0, import_react.useMemo)(() => records.find((r) => r.id === editingStudentId) || null, [records, editingStudentId]);
	const editingSchema = (0, import_react.useMemo)(() => activeSchemas.find((s) => s.name === editingSubject) || activeSchemas[0], [activeSchemas, editingSubject]);
	const handleAddRow = (e) => {
		e.preventDefault();
		if (!newStudentName.trim()) return;
		const targetTerm = isConsolidatedMode ? "৩য় প্রান্তিক" : selectedTerm;
		const defaultPct = 72;
		const targetSchemas = isSubsetOfSubjects ? sheetSchemas : activeSchemas;
		const details = {};
		const legacy = {
			bangla: 0,
			english: 0,
			math: 0,
			science: 0,
			bgs: 0,
			religion: 0
		};
		targetSchemas.forEach((schema) => {
			const targetScore = Math.round(defaultPct / 100 * schema.fullMarks);
			details[schema.name] = buildDetailForSchema2026(schema, targetScore);
			if (schema.legacyField) legacy[schema.legacyField] = targetScore;
		});
		const item = {
			id: `ev-${Date.now()}`,
			classLevel: selectedClass,
			term: targetTerm,
			roll: newRoll.trim() || String(evaluatedRows.length + 1).padStart(2, "0"),
			studentName: newStudentName.trim(),
			...legacy,
			attendanceDays: 175,
			totalWorkingDays: 200,
			personalQualities: {
				activity: "ক",
				discipline: "ক",
				behavior: "ক"
			},
			subjectDetails: details,
			onlyEnteredSubjects: isSubsetOfSubjects ? true : void 0
		};
		setRecords((prev) => [...prev, item]);
		setNewStudentName("");
		setNewRoll("");
		setStatusMessage(`${item.studentName}-কে ${selectedClass} (${targetTerm})-এ যুক্ত করা হয়েছে।`);
	};
	const handleImportClassStudents = () => {
		const classStudents = students.filter((s) => s.classLevel === selectedClass);
		if (classStudents.length === 0) return;
		const targetTerm = isConsolidatedMode ? "৩য় প্রান্তিক" : selectedTerm;
		const existingKeys = new Set(records.filter((r) => r.classLevel === selectedClass && normalizeTermName(r.term) === targetTerm).map((r) => `${r.roll.trim()}::${r.studentName.trim()}`));
		const toAdd = [];
		const defaultPct = 72;
		const targetSchemas = isSubsetOfSubjects ? sheetSchemas : activeSchemas;
		classStudents.forEach((st) => {
			const key = `${st.roll.trim()}::${st.name.trim()}`;
			if (existingKeys.has(key)) return;
			const details = {};
			const legacy = {
				bangla: 0,
				english: 0,
				math: 0,
				science: 0,
				bgs: 0,
				religion: 0
			};
			targetSchemas.forEach((schema) => {
				const targetScore = Math.round(defaultPct / 100 * schema.fullMarks);
				details[schema.name] = buildDetailForSchema2026(schema, targetScore);
				if (schema.legacyField) legacy[schema.legacyField] = targetScore;
			});
			toAdd.push({
				id: `ev-${Date.now()}-${st.id}`,
				classLevel: selectedClass,
				term: targetTerm,
				roll: st.roll,
				studentName: st.name,
				...legacy,
				attendanceDays: 175,
				totalWorkingDays: 200,
				personalQualities: {
					activity: "ক",
					discipline: "ক",
					behavior: "ক"
				},
				subjectDetails: details,
				onlyEnteredSubjects: isSubsetOfSubjects ? true : void 0
			});
		});
		if (toAdd.length > 0) {
			setRecords((prev) => [...prev, ...toAdd]);
			setStatusMessage(`শিক্ষার্থীর তালিকা থেকে ${toBanglaDigit(toAdd.length)} জন শিক্ষার্থী (${targetTerm}) আমদানি করা হয়েছে।`);
		} else setStatusMessage("এই শ্রেণির সকল শিক্ষার্থী ইতোমধ্যেই মূল্যায়ন তালিকায় রয়েছে।");
	};
	const openDetailedEditor = (record, subjectName) => {
		const targetSchema = activeSchemas.find((s) => s.name === subjectName) || activeSchemas.find((s) => isSubjectEvaluatedForRecord(record, s)) || activeSchemas[0];
		setEditingStudentId(record.id);
		setEditingSubject(targetSchema.name);
		setDraftDetail(resolveSubjectDetail2026(record, targetSchema));
		setDraftIsIncluded(isSubjectEvaluatedForRecord(record, targetSchema));
		setDraftMeta({
			isSpecialNeeds: Boolean(record.isSpecialNeeds),
			attendanceDays: Number(record.attendanceDays ?? 175),
			totalWorkingDays: Number(record.totalWorkingDays ?? 200),
			personalQualities: record.personalQualities || {
				activity: "ক",
				discipline: "ক",
				behavior: "ক"
			}
		});
	};
	const saveDraftToRecord = (studentId, schema, detail, meta) => {
		const total = detail.continuousMarks + detail.summativeMarks;
		setRecords((prev) => prev.map((r) => {
			if (r.id !== studentId) return r;
			const nextDetails = {
				...r.subjectDetails || {},
				[schema.name]: detail
			};
			const updated = {
				...r,
				subjectDetails: nextDetails,
				...meta ? {
					isSpecialNeeds: meta.isSpecialNeeds,
					attendanceDays: meta.attendanceDays,
					totalWorkingDays: meta.totalWorkingDays,
					personalQualities: meta.personalQualities
				} : {}
			};
			if (schema.legacyField) updated[schema.legacyField] = total;
			return updated;
		}));
	};
	const removeSubjectFromRecord = (studentId, schema, meta) => {
		setRecords((prev) => prev.map((r) => {
			if (r.id !== studentId) return r;
			const nextDetails = r.onlyEnteredSubjects ? { ...r.subjectDetails || {} } : Object.fromEntries(getEvaluationSchemasForClass(r.classLevel).map((sc) => [sc.name, resolveSubjectDetail2026(r, sc)]));
			delete nextDetails[schema.name];
			schema.legacyAliases.forEach((alias) => {
				delete nextDetails[alias];
			});
			const updated = {
				...r,
				onlyEnteredSubjects: true,
				subjectDetails: nextDetails,
				...meta ? {
					isSpecialNeeds: meta.isSpecialNeeds,
					attendanceDays: meta.attendanceDays,
					totalWorkingDays: meta.totalWorkingDays,
					personalQualities: meta.personalQualities
				} : {}
			};
			if (schema.legacyField) updated[schema.legacyField] = 0;
			return updated;
		}));
	};
	const switchEditorSubject = (subjectName) => {
		if (!editingStudent || subjectName === editingSubject) return;
		const prevSchema = activeSchemas.find((s) => s.name === editingSubject) || activeSchemas[0];
		if (draftDetail && prevSchema) {
			if (draftIsIncluded) saveDraftToRecord(editingStudent.id, prevSchema, draftDetail, draftMeta);
			else removeSubjectFromRecord(editingStudent.id, prevSchema, draftMeta);
		}
		const nextSchema = activeSchemas.find((s) => s.name === subjectName) || activeSchemas[0];
		setEditingSubject(nextSchema.name);
		setDraftDetail(resolveSubjectDetail2026(editingStudent, nextSchema));
		setDraftIsIncluded(isSubjectEvaluatedForRecord(editingStudent, nextSchema));
	};
	const handleSaveEditorModal = () => {
		if (!editingStudent || !editingSchema || !draftDetail) return;
		if (draftIsIncluded) saveDraftToRecord(editingStudent.id, editingSchema, draftDetail, draftMeta);
		else removeSubjectFromRecord(editingStudent.id, editingSchema, draftMeta);
		setEditingStudentId(null);
		setDraftDetail(null);
		setDraftMeta(null);
	};
	const handleCaTotalChange = (value, maxVal) => {
		if (!draftDetail || !editingSchema) return;
		const built = buildCaBreakdownForMarks(editingSchema, Math.max(0, Math.min(maxVal, Math.round(Number.isFinite(value) ? value : 0))));
		setDraftDetail({
			...draftDetail,
			caBreakdown: built.caBreakdown,
			continuousMarks: built.continuousMarks
		});
	};
	const handleSaTotalChange = (value, maxVal) => {
		if (!draftDetail || !editingSchema) return;
		const clamped = Math.max(0, Math.min(maxVal, Math.round(Number.isFinite(value) ? value : 0)));
		const nextPartScores = {};
		const nextSections = {};
		let allocated = 0;
		if (editingSchema.saMax > 0 && editingSchema.saParts.length > 0) editingSchema.saParts.forEach((p, idx) => {
			const partVal = idx === editingSchema.saParts.length - 1 ? Math.max(0, Math.min(p.maxMarks, clamped - allocated)) : Math.min(p.maxMarks, Math.round(p.maxMarks / editingSchema.saMax * clamped));
			nextPartScores[p.id] = partVal;
			nextSections[p.questionType] = (nextSections[p.questionType] || 0) + partVal;
			allocated += partVal;
		});
		setDraftDetail({
			...draftDetail,
			saPartScores: nextPartScores,
			saSections: nextSections,
			summativeMarks: clamped
		});
	};
	const handleDirectSubjectMarksChange = (recordId, schema, field, rawValue) => {
		if (isConsolidatedMode) return;
		const safeNum = Number.isFinite(rawValue) ? rawValue : 0;
		setRecords((prev) => prev.map((r) => {
			if (r.id !== recordId) return r;
			const currentDetail = resolveSubjectDetail2026(r, schema);
			let nextDetail;
			if (field === "ca") {
				const built = buildCaBreakdownForMarks(schema, safeNum);
				nextDetail = {
					...currentDetail,
					continuousMarks: built.continuousMarks,
					caBreakdown: built.caBreakdown
				};
			} else {
				const clampedSa = schema.saMax === 0 ? 0 : Math.max(0, Math.min(schema.saMax, Math.round(safeNum)));
				const nextPartScores = {};
				const nextSections = {};
				let allocated = 0;
				if (schema.saMax > 0 && schema.saParts.length > 0) schema.saParts.forEach((p, idx) => {
					const partVal = idx === schema.saParts.length - 1 ? Math.max(0, Math.min(p.maxMarks, clampedSa - allocated)) : Math.min(p.maxMarks, Math.round(p.maxMarks / schema.saMax * clampedSa));
					nextPartScores[p.id] = partVal;
					nextSections[p.questionType] = (nextSections[p.questionType] || 0) + partVal;
					allocated += partVal;
				});
				nextDetail = {
					...currentDetail,
					summativeMarks: clampedSa,
					saPartScores: nextPartScores,
					saSections: nextSections
				};
			}
			const nextTotal = nextDetail.continuousMarks + nextDetail.summativeMarks;
			const updated = {
				...r,
				subjectDetails: {
					...r.subjectDetails || {},
					[schema.name]: nextDetail
				}
			};
			if (schema.legacyField) updated[schema.legacyField] = nextTotal;
			return updated;
		}));
	};
	const openPromotionForSingle = (row) => {
		setPromotionModalState({
			isOpen: true,
			mode: "single",
			candidates: [{
				recordId: row.record.id,
				studentName: row.record.studentName,
				roll: row.record.roll,
				classLevel: row.record.classLevel,
				grandTotal: row.grandTotal,
				maxTotal: row.maxTotal,
				percentage: row.percentage,
				failedSubjects: row.failedSubjects,
				attendancePct: row.attendancePct,
				currentStatus: row.record.promotionStatus
			}]
		});
	};
	const openPromotionForBulk = () => {
		if (evaluatedRows.length === 0) return;
		setPromotionModalState({
			isOpen: true,
			mode: "bulk",
			candidates: evaluatedRows.map((row) => ({
				recordId: row.record.id,
				studentName: row.record.studentName,
				roll: row.record.roll,
				classLevel: row.record.classLevel,
				grandTotal: row.grandTotal,
				maxTotal: row.maxTotal,
				percentage: row.percentage,
				failedSubjects: row.failedSubjects,
				attendancePct: row.attendancePct,
				currentStatus: row.record.promotionStatus
			}))
		});
	};
	const handleConfirmPromote = ({ recordIds, targetClass, promotionType, syncStudentList, note }) => {
		const todayBn = getFormattedBanglaDate();
		const rowByRecordId = /* @__PURE__ */ new Map();
		evaluatedRows.forEach((row) => {
			row.sourceRecordIds.forEach((id) => rowByRecordId.set(id, row));
			rowByRecordId.set(row.record.id, row);
		});
		const targetRecordIds = /* @__PURE__ */ new Set();
		const promotedStudentIdentityKeys = /* @__PURE__ */ new Set();
		recordIds.forEach((id) => {
			const row = rowByRecordId.get(id);
			if (row) {
				row.sourceRecordIds.forEach((srcId) => targetRecordIds.add(srcId));
				promotedStudentIdentityKeys.add(`${row.record.roll.trim()}::${row.record.studentName.trim()}`);
			} else targetRecordIds.add(id);
		});
		setRecords((prev) => prev.map((r) => {
			if (!targetRecordIds.has(r.id)) return r;
			return {
				...r,
				promotionStatus: promotionType,
				promotedToClass: targetClass,
				promotedAt: todayBn,
				promotionNote: note
			};
		}));
		if (syncStudentList && promotionType !== "retained" && CLASS_LEVELS.includes(targetClass)) setStudents((prev) => prev.map((st) => {
			const identity = `${st.roll.trim()}::${st.name.trim()}`;
			if (st.classLevel === selectedClass && promotedStudentIdentityKeys.has(identity)) return {
				...st,
				classLevel: targetClass
			};
			return st;
		}));
		const actionLabel = promotionType === "retained" ? `${toBanglaDigit(recordIds.length)} জন শিক্ষার্থীকে একই শ্রেণিতে পুনঃপঠন হিসেবে চিহ্নিত করা হয়েছে।` : `${toBanglaDigit(recordIds.length)} জন শিক্ষার্থীকে "${targetClass}"-এ ${promotionType === "conditional_promoted" ? "শর্তসাপেক্ষে (ফেলকৃত বিষয়সহ)" : "নিয়মিতভাবে"} প্রমোট করা হয়েছে।`;
		setStatusMessage(actionLabel);
	};
	const handleExportPdf = async (element, filename, orientation = "portrait") => {
		if (!element || exportingPdf) return;
		setExportingPdf(true);
		try {
			await exportElementToA4Pdf(element, filename, { orientation });
		} catch {
			setStatusMessage("PDF তৈরি করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।");
			window.dispatchEvent(new CustomEvent("app-print-status", { detail: {
				state: "error",
				message: "PDF তৈরি করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।"
			} }));
		} finally {
			setExportingPdf(false);
		}
	};
	const handleExportWord = async (element, filename, orientation = "portrait") => {
		if (!element || exportingWord) return;
		setExportingWord(true);
		try {
			await smartExportWord({
				element,
				filename,
				orientation,
				preserveColors: true
			});
		} catch {
			setStatusMessage("MS Word (.docx) ফাইল তৈরি করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।");
			window.dispatchEvent(new CustomEvent("app-print-status", { detail: {
				state: "error",
				message: "MS Word (.docx) ফাইল তৈরি করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।"
			} }));
		} finally {
			setExportingWord(false);
		}
	};
	const handleExportExcel = async () => {
		if (evaluatedRows.length === 0 || excelBusy) return;
		setExcelBusy(true);
		try {
			await exportEvaluationResultsToExcel({
				rows: evaluatedRows,
				schemas: sheetSchemas,
				classLevel: selectedClass,
				term: selectedTerm,
				profile
			});
			setStatusMessage(`${selectedClass} (${selectedTerm})-এর ${toBanglaDigit(evaluatedRows.length)} জন শিক্ষার্থীর রেজাল্ট Excel ফাইলে (.xlsx) সংরক্ষণ করা হয়েছে।`);
		} catch (err) {
			console.error("Excel result export failed:", err);
			setStatusMessage("Excel ফাইল তৈরি করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।");
		} finally {
			setExcelBusy(false);
		}
	};
	const handleDownloadExcelTemplate = async () => {
		setExcelBusy(true);
		try {
			await downloadEvaluationExcelTemplate({
				classLevel: selectedClass,
				term: selectedTerm,
				existingStudents: students,
				existingRows: evaluatedRows
			});
			setStatusMessage(`${selectedClass}-এর নমুনা রেজাল্ট Excel ফরম্যাট ডাউনলোড হয়েছে। নম্বর পূরণ করে আপলোড করুন।`);
		} catch {
			setStatusMessage("নমুনা Excel ফরম্যাট ডাউনলোড করা যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।");
		} finally {
			setExcelBusy(false);
		}
	};
	const handleConfirmExcelImport = ({ records: importedRecords, mode, syncMissingStudents, detectedSubjects = [], blankSubjects = [] }) => {
		if (importedRecords.length === 0) return;
		let updatedCount = 0;
		let addedCount = 0;
		setRecords((prev) => {
			if (mode === "replace") {
				const targetClassTermPairs = new Set(importedRecords.map((r) => `${r.classLevel}::${normalizeTermName(r.term)}`));
				const kept = prev.filter((existing) => !targetClassTermPairs.has(`${existing.classLevel}::${normalizeTermName(existing.term)}`));
				addedCount = importedRecords.length;
				return [...kept, ...importedRecords];
			}
			const nextList = [...prev];
			importedRecords.forEach((incoming) => {
				const incomingNormTerm = normalizeTermName(incoming.term);
				const incomingNormRoll = formatRollNumber(incoming.roll);
				const incomingNormName = incoming.studentName.trim().toLowerCase();
				const isSameClassTerm = (ex) => ex.classLevel === incoming.classLevel && normalizeTermName(ex.term) === incomingNormTerm;
				let matchIdx = incomingNormName.length > 0 ? nextList.findIndex((ex) => isSameClassTerm(ex) && (ex.studentName || "").trim().toLowerCase() === incomingNormName) : -1;
				if (matchIdx === -1 && incomingNormRoll < 9999) matchIdx = nextList.findIndex((ex) => isSameClassTerm(ex) && formatRollNumber(ex.roll) === incomingNormRoll);
				if (matchIdx !== -1) {
					const existing = nextList[matchIdx];
					nextList[matchIdx] = {
						...existing,
						roll: incoming.roll,
						studentName: incoming.studentName,
						bangla: incoming.bangla,
						english: incoming.english,
						math: incoming.math,
						science: incoming.science,
						bgs: incoming.bgs,
						religion: incoming.religion,
						isSpecialNeeds: incoming.isSpecialNeeds,
						attendanceDays: incoming.attendanceDays,
						totalWorkingDays: incoming.totalWorkingDays,
						personalQualities: incoming.personalQualities,
						subjectDetails: incoming.subjectDetails,
						onlyEnteredSubjects: incoming.onlyEnteredSubjects
					};
					updatedCount += 1;
				} else {
					nextList.push(incoming);
					addedCount += 1;
				}
			});
			return nextList;
		});
		if (syncMissingStudents) setStudents((prevStudents) => {
			const existingKeys = new Set(prevStudents.map((st) => `${normalizeClassLevel(st.classLevel || "", "পঞ্চম শ্রেণি")}::${st.name.trim().toLowerCase()}`));
			const additions = [];
			const stamp = Date.now();
			importedRecords.forEach((rec, idx) => {
				const key = `${rec.classLevel}::${rec.studentName.trim().toLowerCase()}`;
				if (existingKeys.has(key)) return;
				existingKeys.add(key);
				additions.push({
					id: `st-ev-${stamp}-${idx}`,
					classLevel: rec.classLevel,
					section: "প্রযোজ্য নয়",
					roll: rec.roll,
					name: rec.studentName,
					gender: "ছাত্র",
					fatherName: "-",
					motherName: "-",
					dob: "-",
					guardianPhone: "-",
					village: "-"
				});
			});
			return additions.length > 0 ? [...prevStudents, ...additions] : prevStudents;
		});
		const firstImported = importedRecords[0];
		if (firstImported) {
			if (CLASS_LEVELS.includes(firstImported.classLevel)) setSelectedClass(firstImported.classLevel);
			if (firstImported.term) setSelectedTerm(normalizeTermName(firstImported.term));
			setMarksheetStudentKey(null);
		}
		const subjectNoteParts = [];
		if (detectedSubjects.length > 0) subjectNoteParts.push(`${toBanglaDigit(detectedSubjects.length)}টি বিষয়ের উপর হিসাব`);
		if (blankSubjects.length > 0) subjectNoteParts.push(`${toBanglaDigit(blankSubjects.length)}টি ফাঁকা বিষয় বাদ`);
		const subjectSuffix = subjectNoteParts.length > 0 ? ` — ${subjectNoteParts.join(", ")}` : "";
		if (mode === "replace") setStatusMessage(`Excel থেকে ${toBanglaDigit(importedRecords.length)} জন শিক্ষার্থীর রেজাল্ট প্রতিস্থাপন করে সংরক্ষণ করা হয়েছে${subjectSuffix}।`);
		else setStatusMessage(`Excel থেকে ${toBanglaDigit(importedRecords.length)} জন শিক্ষার্থীর রেজাল্ট আমদানি সম্পন্ন (${toBanglaDigit(addedCount)} জন নতুন, ${toBanglaDigit(updatedCount)} জন আপডেট${subjectSuffix})।`);
	};
	const matchingClassStudentCount = (0, import_react.useMemo)(() => students.filter((s) => s.classLevel === selectedClass).length, [students, selectedClass]);
	const renderGradeCell = (nctb, gpa) => {
		if (gradingMode === "nctb_2026") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: `font-extrabold ${nctb.passed ? "text-emerald-800" : "text-rose-700"}`,
			children: nctb.grade
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "block text-[9px] text-slate-600 leading-tight",
			children: nctb.passed ? nctb.remark : "সহায়তা প্রয়োজন"
		})] });
		if (gradingMode === "gpa_5") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: `font-extrabold ${gpa.passed ? "text-emerald-800" : "text-rose-700"}`,
			children: gpa.grade
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "block text-[10px] text-slate-600",
			children: ["GPA ", toBanglaDigit(gpa.gpa)]
		})] });
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: `font-extrabold ${gpa.passed ? "text-emerald-800" : "text-rose-700"}`,
			children: [
				nctb.grade,
				" / ",
				gpa.grade
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "block text-[10px] text-slate-600",
			children: ["GPA ", toBanglaDigit(gpa.gpa)]
		})] });
	};
	const renderPromotionBadge = (record) => {
		if (record.promotionStatus === "promoted") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "inline-flex items-center gap-1 rounded-md bg-emerald-100 border border-emerald-200 px-1.5 py-0.5 text-[10px] font-bold text-emerald-900",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3 w-3" }),
				"প্রমোটেড → ",
				record.promotedToClass || getNextClassLabel(record.classLevel)
			]
		});
		if (record.promotionStatus === "conditional_promoted") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "inline-flex items-center gap-1 rounded-md bg-amber-100 border border-amber-300 px-1.5 py-0.5 text-[10px] font-bold text-amber-950",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleArrowUp, { className: "h-3 w-3" }),
				"শর্তসাপেক্ষ প্রমোটেড →",
				" ",
				record.promotedToClass || getNextClassLabel(record.classLevel)
			]
		});
		if (record.promotionStatus === "retained") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "inline-flex items-center gap-1 rounded-md bg-rose-100 border border-rose-200 px-1.5 py-0.5 text-[10px] font-bold text-rose-800",
			children: [
				"পুনঃপঠন (",
				record.classLevel,
				")"
			]
		});
		return null;
	};
	const resultSheetFilename = `result-sheet-${selectedClass}-${selectedTerm}`.replace(/\s+/g, "-");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageShell, {
		title: "মূল্যায়ন, রেজাল্ট শিট ও মার্কশিট (২০২৬)",
		subtitle: "রেজাল্ট শিট ও মার্কশিটে ধারাবাহিক ও সামষ্টিক মূল্যায়নে প্রাপ্ত নম্বর এন্ট্রি, মেধাক্রম, গ্রেড ও প্রিন্ট",
		onNavigate,
		onPrint: () => triggerSmartPrint({
			element: resultSheetRef.current,
			filename: resultSheetFilename,
			orientation: "landscape"
		}),
		printLabel: "রেজাল্ট শিট প্রিন্ট",
		onExportPdf: () => handleExportPdf(resultSheetRef.current, resultSheetFilename, "landscape"),
		exportingPdf,
		pdfLabel: "রেজাল্ট শিট PDF",
		onExportWord: () => handleExportWord(resultSheetRef.current, resultSheetFilename, "landscape"),
		exportingWord,
		wordLabel: "রেজাল্ট শিট Word (.docx)",
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => onNavigate("continuous_attendance"),
					className: "inline-flex h-10 items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 whitespace-nowrap shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardCheck, {
						className: "h-4 w-4 text-emerald-700",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "দৈনিক হাজিরা খাতা" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setShowExcelModal(true),
					className: "inline-flex h-10 items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-3.5 text-xs font-semibold text-blue-900 hover:bg-blue-100 whitespace-nowrap shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, {
						className: "h-4 w-4 text-blue-700",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Excel রেজাল্ট আপলোড" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					disabled: evaluatedRows.length === 0 || excelBusy,
					onClick: () => void handleExportExcel(),
					className: "inline-flex h-10 items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 disabled:opacity-50 whitespace-nowrap shrink-0",
					children: [excelBusy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
						className: "h-4 w-4 animate-spin",
						"aria-hidden": "true"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, {
						className: "h-4 w-4 text-emerald-700",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Excel ডাউনলোড" })]
				})
			]
		}),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "no-print mb-5 rounded-2xl bg-white border border-slate-200 p-4 space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-900",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, {
								className: "h-4 w-4 text-emerald-700",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "রেজাল্ট শিট, মেধাক্রম ও মার্কশিট" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs text-slate-500 tabular-nums",
							children: [
								"সক্রিয় শ্রেণি: ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-slate-900",
									children: selectedClass
								}),
								" ·",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-slate-900",
									children: selectedTerm
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-end gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-[155px]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-semibold text-slate-600 mb-1",
									children: "শ্রেণি"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: selectedClass,
									onChange: (e) => {
										setSelectedClass(e.target.value);
										setMarksheetStudentKey(null);
										setStatusMessage(null);
									},
									className: "w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm",
									children: CLASS_LEVELS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: c,
										children: c
									}, c))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-[200px]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-semibold text-slate-600 mb-1",
									children: "মূল্যায়ন প্রান্তিক"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: selectedTerm,
									onChange: (e) => {
										setSelectedTerm(e.target.value);
										setMarksheetStudentKey(null);
									},
									className: "w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm",
									children: [EVALUATION_TERMS.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: t,
										children: t
									}, t)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: CONSOLIDATED_ANNUAL_TERM,
										children: CONSOLIDATED_ANNUAL_TERM
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-[215px]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-semibold text-slate-600 mb-1",
									children: "গ্রেডেশন পদ্ধতি"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: gradingMode,
									onChange: (e) => setGradingMode(e.target.value),
									className: "w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "both",
											children: "NCTB ২০২৬ (A–D) + GPA (৫.০০) উভয়"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "nctb_2026",
											children: "NCTB ২০২৬ প্রাথমিক গ্রেড (A / B / C / D)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "gpa_5",
											children: "প্রচলিত GPA গ্রেড (A+ থেকে F / ৫.০০)"
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2 ml-auto",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setShowExcelModal(true),
										className: "inline-flex h-10 items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-3 text-xs font-semibold text-blue-900 hover:bg-blue-100 whitespace-nowrap shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, { className: "h-4 w-4 text-blue-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Excel ফরম্যাট / আপলোড" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setShowGuidelineModal(true),
										className: "inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-800 hover:bg-slate-100 whitespace-nowrap shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpenCheck, { className: "h-4 w-4 text-emerald-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "২০২৬ নম্বর বণ্টন নির্দেশিকা" })]
									}),
									evaluatedRows.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: openPromotionForBulk,
										className: "inline-flex h-10 items-center gap-1.5 rounded-xl bg-amber-600 px-3.5 text-xs font-semibold text-white hover:bg-amber-700 whitespace-nowrap shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleArrowUp, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "শ্রেণি প্রমোট (ফেলসহ)" })]
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-end gap-2 pt-2 border-t border-slate-100",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleAddRow,
							className: "flex flex-1 flex-wrap items-end gap-2 min-w-[260px]",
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
										placeholder: "০৫",
										className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex-1 min-w-[160px]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs font-semibold text-slate-600 mb-1",
										children: "নতুন শিক্ষার্থীর নাম"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: newStudentName,
										onChange: (e) => setNewStudentName(e.target.value),
										placeholder: "শিক্ষার্থীর নাম লিখুন",
										className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "submit",
									className: "inline-flex h-10 items-center gap-1.5 rounded-xl bg-emerald-900 px-4 text-xs font-semibold text-white hover:bg-emerald-950",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "যোগ করুন" })]
								})
							]
						}), matchingClassStudentCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleImportClassStudents,
							className: "inline-flex h-10 items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-100",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"শিক্ষার্থী তালিকা থেকে আনুন (",
								toBanglaDigit(matchingClassStudentCount),
								")"
							] })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs tabular-nums",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-slate-500 block text-[11px]",
									children: "মোট শিক্ষার্থী ও পূর্ণমান"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-bold text-slate-900 text-sm",
									children: [
										toBanglaDigit(classStats.total),
										" জন · পূর্ণমান",
										" ",
										toBanglaDigit(sheetFullTotals.totalFullMarks),
										isSubsetOfSubjects && sheetSchemas.length > 0 ? ` (${toBanglaDigit(sheetSchemas.length)} বিষয়)` : ""
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-emerald-200 bg-emerald-50/60 px-3 py-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-emerald-800 block text-[11px]",
									children: "সকল বিষয়ে উত্তীর্ণ"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-bold text-emerald-950 text-sm",
									children: [toBanglaDigit(classStats.passedCount), " জন"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-rose-200 bg-rose-50/60 px-3 py-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-rose-800 block text-[11px]",
									children: "ফেলকৃত বিষয় আছে"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-bold text-rose-900 text-sm",
									children: [toBanglaDigit(classStats.failedCount), " জন"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-amber-200 bg-amber-50/60 px-3 py-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-amber-900 block text-[11px]",
									children: "প্রমোটেড (শর্তসাপেক্ষসহ)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-bold text-amber-950 text-sm",
									children: [toBanglaDigit(classStats.promotedCount), " জন"]
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl bg-emerald-50/70 border border-emerald-200/80 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-emerald-950",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardCheck, { className: "h-4 w-4 text-emerald-700 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isSubsetOfSubjects ? sheetSchemas.length > 0 ? `বর্তমান রেজাল্টে ${toBanglaDigit(sheetSchemas.length)}টি বিষয় ধরা হয়েছে (${sheetSchemas.map((s) => s.shortName).join(", ")}) — পূর্ণমান ${toBanglaDigit(sheetFullTotals.totalFullMarks)}। অনুপস্থিত বা ফাঁকা মার্কের বিষয়গুলো হিসাব থেকে বাদ রাখা হয়েছে।` : "এখনো কোনো বিষয়ে নম্বর এন্ট্রি করা হয়নি। \"নম্বর\" বাটনে ক্লিক করে অথবা মার্কসহ Excel আপলোড করে নম্বর দিন।" : isPrePrimary ? "প্রাক-প্রাথমিক: ৩টি বিষয়ে ৫০ করে সর্বমোট ১৫০ নম্বর (১০০% ধারাবাহিক পর্যবেক্ষণ)।" : selectedClass === "প্রথম শ্রেণি" || selectedClass === "দ্বিতীয় শ্রেণি" ? "১ম ও ২য় শ্রেণি (NCTB ২০২৬): ৭টি বিষয়ে মোট ৫০০ নম্বর — বাংলা, ইংরেজি, গণিত (ধারাবাহিক ৫০ + সামষ্টিক ৫০ = ১০০) এবং বাকি ৪টি বিষয় ৫০ নম্বর করে ১০০% ধারাবাহিক।" : `${selectedClass} (NCTB ২০২৬): ৮টি বিষয়ে মোট ৭০০ নম্বর — ৬টি মূল বিষয় (ধারাবাহিক ৩০ + সামষ্টিক ৭০ = ১০০) এবং শিল্পকলা ও স্বাস্থ্য শিক্ষা ৫০ নম্বর করে ১০০% ধারাবাহিক।` })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-emerald-800",
							children: "পাস: ৪০% (বিশেষ চাহিদা ৩৩%) · নম্বরে ক্লিক করে অথবা মার্কশিট থেকে ধারাবাহিক ও সামষ্টিক নম্বর বসান"
						})]
					}),
					statusMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-emerald-300 bg-emerald-100/80 px-3.5 py-2 text-xs font-semibold text-emerald-950 flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: statusMessage }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setStatusMessage(null),
							className: "text-emerald-800 hover:text-emerald-950",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				ref: resultSheetRef,
				className: "relative overflow-hidden print-only-sheet rounded-2xl bg-white border border-slate-200 p-5 sm:p-7 shadow-xs text-slate-900",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficialWatermark, { opacityClass: "opacity-[0.04]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative z-10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficialA4Letterhead, {
							schoolName: profile.school,
							addressLine: `${profile.villagePost ? profile.villagePost + ", " : ""}${profile.upazila}, ${profile.district}`,
							documentTitle: `মূল্যায়ন ফলাফল বিবরণী (রেজাল্ট শিট ও মেধাক্রম) — ${selectedTerm}`,
							subtitle: `শ্রেণি: ${selectedClass}${isSubsetOfSubjects ? ` · বিষয়: ${toBanglaDigit(sheetSchemas.length)}টি` : ""} · মোট পূর্ণমান: ${toBanglaDigit(sheetFullTotals.totalFullMarks)} (ধারাবাহিক ${toBanglaDigit(sheetFullTotals.totalCaMax)}${sheetFullTotals.totalSaMax > 0 ? ` + সামষ্টিক ${toBanglaDigit(sheetFullTotals.totalSaMax)}` : ""}) · পাস: ৪০%`,
							compact: true
						}),
						evaluatedRows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "py-10 text-center text-sm text-slate-500",
							children: "এই শ্রেণি ও প্রান্তিকে এখনো কোনো মূল্যায়ন রেকর্ড নেই। উপরের ফরম থেকে শিক্ষার্থী যোগ করুন।"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-x-auto",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: `w-full border-collapse border border-slate-400 text-[11px] tabular-nums ${sheetSchemas.length > 5 ? "min-w-[980px]" : "min-w-[680px]"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "bg-slate-100 text-slate-900",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "border border-slate-400 p-1.5",
											children: "মেধাক্রম"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "border border-slate-400 p-1.5",
											children: "রোল"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "border border-slate-400 p-1.5 text-left min-w-[130px]",
											children: "শিক্ষার্থীর নাম"
										}),
										sheetSchemas.map((schema) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", {
											className: "border border-slate-400 p-1.5 text-center",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block font-bold",
												children: schema.shortName
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "block text-[9px] font-normal text-slate-600",
												children: [
													"পূর্ণঃ ",
													toBanglaDigit(schema.fullMarks),
													" (",
													schema.saMax > 0 ? `ধাঃ${toBanglaDigit(schema.caMax)}+সাঃ${toBanglaDigit(schema.saMax)}` : `ধাঃ${toBanglaDigit(schema.caMax)}`,
													")"
												]
											})]
										}, schema.id)),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "border border-slate-400 p-1.5",
											children: sheetFullTotals.totalFullMarks > 0 ? `মোট (${toBanglaDigit(sheetFullTotals.totalFullMarks)})` : "মোট"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "border border-slate-400 p-1.5",
											children: "গ্রেড ও জিপিএ"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "border border-slate-400 p-1.5",
											children: "ফলাফল ও প্রমোশন"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "no-print border border-slate-400 p-1.5",
											children: "কার্যক্রম"
										})
									]
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
									className: "text-center",
									children: evaluatedRows.map((row) => {
										const r = row.record;
										const hasDifferentMax = row.evaluatedSubjectCount > 0 && row.maxTotal !== sheetFullTotals.totalFullMarks;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: "hover:bg-slate-50/80",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "border border-slate-400 p-1.5 font-extrabold text-emerald-900",
													children: row.meritRank > 0 ? toBanglaDigit(row.meritRank) : "—"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "border border-slate-400 p-1.5 font-semibold",
													children: toBanglaDigit(r.roll)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "border border-slate-400 p-1.5 text-left",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-semibold text-slate-900 block",
														children: r.studentName
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex flex-wrap gap-1 mt-0.5",
														children: [r.isSpecialNeeds && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "rounded bg-indigo-100 px-1 py-0.2 text-[9px] font-bold text-indigo-800",
															children: "বিশেষ চাহিদা (৩৩%)"
														}), row.attendancePct !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: `rounded px-1 py-0.2 text-[9px] font-semibold ${row.attendancePct >= 85 ? "bg-emerald-50 text-emerald-800" : "bg-amber-100 text-amber-900"}`,
															children: [
																"উপঃ ",
																toBanglaDigit(row.attendancePct),
																"%"
															]
														})]
													})]
												}),
												sheetSchemas.map((schema) => {
													const sub = row.bySubject.find((s) => s.schema.id === schema.id);
													const isIncluded = Boolean(sub?.isIncluded);
													const detail = sub?.detail;
													const total = sub?.total ?? 0;
													const passed = sub?.passed ?? true;
													return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: `border border-slate-400 p-1 ${isIncluded && !passed ? "bg-rose-50/90" : ""}`,
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															disabled: isConsolidatedMode,
															onClick: () => openDetailedEditor(r, schema.name),
															title: isConsolidatedMode ? "সমন্বিত গড় ভিউ (সম্পাদনা করতে নির্দিষ্ট প্রান্তিক বেছে নিন)" : isIncluded ? "ধারাবাহিক ও সামষ্টিক নম্বর সম্পাদনা করুন" : "নম্বর ফাঁকা (রেজাল্টে ধরা হয়নি) — যুক্ত করতে ক্লিক করুন",
															className: "w-full rounded-lg px-1 py-0.5 hover:bg-emerald-50 transition-colors disabled:cursor-default disabled:hover:bg-transparent",
															children: isIncluded && detail ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: `block text-xs font-bold ${passed ? "text-slate-900" : "text-rose-700"}`,
																children: [toBanglaDigit(total), !passed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "text-[9px] font-bold ml-0.5",
																	children: "(ফেল)"
																})]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "block text-[9px] text-slate-500",
																children: schema.saMax === 0 ? `ধাঃ ${toBanglaDigit(detail.continuousMarks)}` : `${toBanglaDigit(detail.continuousMarks)}+${toBanglaDigit(detail.summativeMarks)}`
															})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "block text-xs font-semibold text-slate-400",
																children: "—"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "no-print block text-[9px] text-slate-400",
																children: "ফাঁকা"
															})] })
														})
													}, schema.id);
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "border border-slate-400 p-1.5 font-extrabold text-slate-950 whitespace-nowrap",
													children: row.evaluatedSubjectCount === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-slate-400 font-semibold",
														children: "—"
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: toBanglaDigit(row.grandTotal) }),
														hasDifferentMax && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-[10px] font-semibold text-slate-500",
															children: [
																" ",
																"/ ",
																toBanglaDigit(row.maxTotal)
															]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "block text-[9px] font-medium text-slate-500",
															children: [
																toBanglaDigit(Math.round(row.percentage)),
																"%",
																hasDifferentMax ? ` · ${toBanglaDigit(row.evaluatedSubjectCount)} বিষয়` : ""
															]
														})
													] })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "border border-slate-400 p-1.5",
													children: row.evaluatedSubjectCount === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-slate-400 font-semibold",
														children: "—"
													}) : renderGradeCell(row.nctbOverall, row.gpaOverall)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "border border-slate-400 p-1.5",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex flex-col items-center gap-1",
														children: [row.evaluatedSubjectCount === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600",
															children: "নম্বর নেই"
														}) : row.passedAllSubjects ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-900",
															children: "উত্তীর্ণ"
														}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "rounded bg-rose-100 px-1.5 py-0.5 text-[10px] font-bold text-rose-800",
															children: [
																"ফেল (",
																toBanglaDigit(row.failedSubjects.length),
																" বিষয়)"
															]
														}), renderPromotionBadge(r)]
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "no-print border border-slate-400 p-1.5",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex flex-wrap items-center justify-center gap-1",
														children: [
															!isConsolidatedMode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																onClick: () => openDetailedEditor(r),
																title: "বিষয়ভিত্তিক ধারাবাহিক ও সামষ্টিক নম্বর এন্ট্রি",
																className: "inline-flex items-center gap-1 rounded-lg bg-emerald-50 border border-emerald-200 px-2 py-1 text-[10px] font-semibold text-emerald-900 hover:bg-emerald-100",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "নম্বর" })]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																onClick: () => setMarksheetStudentKey(r.id),
																className: "inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2 py-1 text-[10px] font-semibold text-white hover:bg-slate-800",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "মার্কশিট" })]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																onClick: () => openPromotionForSingle(row),
																title: "ফেলকৃত বিষয় থাকলেও প্রমোট করুন",
																className: "inline-flex items-center gap-1 rounded-lg bg-amber-50 border border-amber-300 px-2 py-1 text-[10px] font-semibold text-amber-900 hover:bg-amber-100",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleArrowUp, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "প্রমোট" })]
															}),
															!isConsolidatedMode && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																onClick: () => setRecords((prev) => prev.filter((item) => item.id !== r.id)),
																"aria-label": "মুছুন",
																className: "p-1 text-slate-400 hover:text-red-600",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
															})
														]
													})
												})
											]
										}, r.id);
									})
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-10 pt-4 flex items-end justify-between text-xs text-slate-700",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-medium text-slate-500 mb-6",
									children: ["তারিখ: ", getFormattedBanglaDate()]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "border-t border-slate-600 pt-1 px-4",
									children: "শ্রেণি শিক্ষকের স্বাক্ষর"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "border-t border-slate-600 pt-1 px-5 font-semibold",
									children: "প্রধান শিক্ষকের স্বাক্ষর ও সিল"
								})
							})]
						})
					]
				})]
			}),
			editingStudent && draftDetail && editingSchema && draftMeta && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 backdrop-blur-xs p-3 sm:p-4",
				role: "dialog",
				"aria-modal": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-3xl rounded-2xl bg-white p-5 sm:p-6 shadow-2xl border border-slate-200 max-h-[92vh] overflow-y-auto space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-2 border-b border-slate-200 pb-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-semibold text-emerald-800",
								children: [
									editingStudent.classLevel,
									" · ",
									normalizeTermName(editingStudent.term),
									" · রোল:",
									" ",
									toBanglaDigit(editingStudent.roll)
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "text-base sm:text-lg font-bold text-slate-900 mt-0.5",
								children: [editingStudent.studentName, " — ধারাবাহিক ও সামষ্টিক মূল্যায়ন (২০২৬)"]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									setEditingStudentId(null);
									setDraftDetail(null);
									setDraftMeta(null);
								},
								className: "p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-1.5",
							children: activeSchemas.map((schema) => {
								const isCurrent = editingSchema.name === schema.name;
								const included = isCurrent ? draftIsIncluded : isSubjectEvaluatedForRecord(editingStudent, schema);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => switchEditorSubject(schema.name),
									className: `rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${isCurrent ? "bg-emerald-900 text-white" : included ? "bg-slate-100 text-slate-700 hover:bg-slate-200" : "bg-slate-50 border border-dashed border-slate-300 text-slate-500 hover:bg-slate-100"}`,
									children: [
										schema.shortName,
										" (",
										toBanglaDigit(schema.fullMarks),
										")",
										!included && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "ml-1 opacity-75",
											children: "· ফাঁকা"
										})
									]
								}, schema.id);
							})
						}),
						(() => {
							const totalObtained = draftDetail.continuousMarks + draftDetail.summativeMarks;
							const passLimit = getSubjectPassMarks(editingSchema.fullMarks, draftMeta.isSpecialNeeds);
							const isPassed = totalObtained >= passLimit;
							const pct = editingSchema.fullMarks > 0 ? totalObtained / editingSchema.fullMarks * 100 : 0;
							const nctbG = calculateNctbPrimaryGrade(pct, draftMeta.isSpecialNeeds);
							const gpaG = calculateGpaGrade(pct, draftMeta.isSpecialNeeds);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl bg-emerald-950 text-white p-3.5 flex flex-wrap items-center justify-between gap-3 tabular-nums",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-emerald-200",
											children: [
												"নির্বাচিত বিষয় (",
												editingSchema.resourceType === "tg_only" ? "শুধু শিক্ষক সহায়িকা" : "পাঠ্যপুস্তক ও টিজি",
												")"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-bold",
											children: editingSchema.name
										})] }), draftIsIncluded ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-4 text-xs sm:text-sm",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-emerald-200 block text-[11px]",
													children: [
														"ধারাবাহিক (",
														toBanglaDigit(editingSchema.caMax),
														")"
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-bold",
													children: toBanglaDigit(draftDetail.continuousMarks)
												})] }),
												editingSchema.saMax > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-emerald-200 block text-[11px]",
													children: [
														"সামষ্টিক (",
														toBanglaDigit(editingSchema.saMax),
														")"
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-bold",
													children: toBanglaDigit(draftDetail.summativeMarks)
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "border-l border-white/20 pl-4",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-emerald-200 block text-[11px]",
														children: [
															"মোট (",
															toBanglaDigit(editingSchema.fullMarks),
															") · পাস",
															" ",
															toBanglaDigit(passLimit)
														]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-base font-extrabold",
														children: [
															toBanglaDigit(totalObtained),
															" ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: `text-xs px-1.5 py-0.5 rounded ${isPassed ? "bg-emerald-700 text-white" : "bg-rose-600 text-white"}`,
																children: [
																	nctbG.grade,
																	" / ",
																	gpaG.grade,
																	" (",
																	isPassed ? "পাস" : "ফেল",
																	")"
																]
															})
														]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => {
														setDraftIsIncluded(false);
														setDraftDetail(buildDetailForSchema2026(editingSchema, 0));
													},
													className: "rounded-lg border border-white/25 bg-white/10 px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-white/20 whitespace-nowrap",
													children: "ফাঁকা রাখুন"
												})
											]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "rounded-lg bg-white/10 border border-white/20 px-3 py-1.5 text-xs font-semibold text-emerald-100",
											children: "ফাঁকা — রেজাল্টে ধরা হচ্ছে না"
										})]
									}),
									!draftIsIncluded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-950 flex items-start gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-4 w-4 text-amber-700 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "এই বিষয়টি বর্তমানে ফাঁকা রাখা হয়েছে, তাই পূর্ণমান, গ্রেড বা পাস-ফেল হিসাবে ধরা হচ্ছে না। নিচে কোনো নম্বর (০ সহ) বসালে এটি রেজাল্টে যুক্ত হবে।" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 space-y-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
												className: "text-xs sm:text-sm font-bold text-emerald-950",
												children: [
													"১. ধারাবাহিক মূল্যায়নে প্রাপ্ত নম্বর — পূর্ণমান:",
													" ",
													toBanglaDigit(editingSchema.caMax)
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] text-emerald-800 mt-0.5",
												children: [
													"সরাসরি ধারাবাহিক মূল্যায়নের মোট প্রাপ্ত নম্বর (০ থেকে",
													" ",
													toBanglaDigit(editingSchema.caMax),
													") এন্ট্রি করুন"
												]
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 shrink-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													id: "ca-total-marks-input",
													type: "number",
													inputMode: "numeric",
													min: 0,
													max: editingSchema.caMax,
													value: draftIsIncluded ? draftDetail.continuousMarks : "",
													placeholder: "ফাঁকা",
													onFocus: (e) => e.target.select(),
													onChange: (e) => {
														const raw = e.target.value;
														if (!draftIsIncluded && raw === "") return;
														setDraftIsIncluded(true);
														handleCaTotalChange(Number(raw), editingSchema.caMax);
													},
													className: "w-24 rounded-xl border-2 border-emerald-600/40 bg-white px-3 py-2 text-center text-base font-extrabold text-slate-950 tabular-nums focus:border-emerald-700 focus:outline-none"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-sm font-bold text-emerald-950 tabular-nums",
													children: ["/ ", toBanglaDigit(editingSchema.caMax)]
												})]
											})]
										})
									}),
									editingSchema.saMax > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
												className: "text-xs sm:text-sm font-bold text-slate-900",
												children: [
													"২. সামষ্টিক মূল্যায়ন (মোট লিখিত নম্বর) — পূর্ণমান:",
													" ",
													toBanglaDigit(editingSchema.saMax)
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] text-slate-500 mt-0.5",
												children: [
													"পরীক্ষার সময়: ",
													editingSchema.examDuration,
													" · খাতার মোট প্রাপ্ত নম্বর সরাসরি লিখুন"
												]
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs font-bold text-slate-900 tabular-nums",
												children: [
													"মোট সামষ্টিক: ",
													toBanglaDigit(draftDetail.summativeMarks),
													" /",
													" ",
													toBanglaDigit(editingSchema.saMax)
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-xl bg-white border border-slate-200 p-3.5 flex flex-wrap items-center justify-between gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												htmlFor: "sa-total-marks-input",
												className: "flex-1 min-w-[200px] cursor-pointer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs sm:text-sm font-bold text-slate-900",
													children: "সামষ্টিক মূল্যায়নের মোট প্রাপ্ত নম্বর"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-[11px] text-slate-500 mt-0.5",
													children: [
														"দাগ নং অনুযায়ী আলাদা আলাদা না বসিয়ে সরাসরি মোট সামষ্টিক নম্বর (০ থেকে",
														" ",
														toBanglaDigit(editingSchema.saMax),
														") এন্ট্রি করুন"
													]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 shrink-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													id: "sa-total-marks-input",
													type: "number",
													inputMode: "numeric",
													min: 0,
													max: editingSchema.saMax,
													value: draftIsIncluded ? draftDetail.summativeMarks : "",
													placeholder: "ফাঁকা",
													onFocus: (e) => e.target.select(),
													onChange: (e) => {
														const raw = e.target.value;
														if (!draftIsIncluded && raw === "") return;
														setDraftIsIncluded(true);
														handleSaTotalChange(Number(raw), editingSchema.saMax);
													},
													className: "w-24 rounded-xl border-2 border-emerald-600/40 bg-emerald-50/30 px-3 py-2 text-center text-base font-extrabold text-slate-950 tabular-nums focus:border-emerald-700 focus:bg-white focus:outline-none"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-sm font-bold text-slate-700 tabular-nums",
													children: ["/ ", toBanglaDigit(editingSchema.saMax)]
												})]
											})]
										})]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-amber-950",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "সামষ্টিক মূল্যায়ন: প্রযোজ্য নয় (১০০% ধারাবাহিক মূল্যায়ন — পূর্ণমান ৫০)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-amber-900",
											children: editingSchema.note || "NCTB ২০২৬ নির্দেশিকা অনুযায়ী এই বিষয়ে কোনো লিখিত সামষ্টিক পরীক্ষা অনুষ্ঠিত হবে না।"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-slate-200 bg-white p-4 space-y-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: "text-xs sm:text-sm font-bold text-slate-900",
												children: "৩. উপস্থিতি, বিশেষ চাহিদা ও ব্যক্তিগত-সামাজিক গুণাবলি"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "inline-flex items-center gap-2 text-xs font-semibold text-indigo-900 cursor-pointer bg-indigo-50 border border-indigo-200 rounded-lg px-2.5 py-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "checkbox",
													checked: draftMeta.isSpecialNeeds,
													onChange: (e) => setDraftMeta({
														...draftMeta,
														isSpecialNeeds: e.target.checked
													}),
													className: "rounded border-indigo-300 text-indigo-700"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "বিশেষ চাহিদাসম্পন্ন শিক্ষার্থী (পাস ৩৩%)" })]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 text-xs",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block font-semibold text-slate-600 mb-1",
													children: "কার্যদিবস"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "number",
													min: 1,
													value: draftMeta.totalWorkingDays,
													onChange: (e) => setDraftMeta({
														...draftMeta,
														totalWorkingDays: Math.max(1, Number(e.target.value) || 1)
													}),
													className: "w-full rounded-lg border border-slate-200 px-2.5 py-1.5 tabular-nums"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block font-semibold text-slate-600 mb-1",
													children: "উপস্থিতি দিন"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "number",
													min: 0,
													max: draftMeta.totalWorkingDays,
													value: draftMeta.attendanceDays,
													onChange: (e) => setDraftMeta({
														...draftMeta,
														attendanceDays: Math.max(0, Math.min(draftMeta.totalWorkingDays, Number(e.target.value) || 0))
													}),
													className: "w-full rounded-lg border border-slate-200 px-2.5 py-1.5 tabular-nums"
												})] }),
												[
													"activity",
													"discipline",
													"behavior"
												].map((qKey) => {
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
														className: "block font-semibold text-slate-600 mb-1",
														children: [{
															activity: "সক্রিয়তা",
															discipline: "শৃঙ্খলা",
															behavior: "আচরণ"
														}[qKey], " (গুণাবলি)"]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
														value: draftMeta.personalQualities[qKey],
														onChange: (e) => setDraftMeta({
															...draftMeta,
															personalQualities: {
																...draftMeta.personalQualities,
																[qKey]: e.target.value
															}
														}),
														className: "w-full rounded-lg border border-slate-200 bg-slate-50 px-2 py-1.5 text-xs",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
																value: "ক",
																children: "ক (উত্তম)"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
																value: "খ",
																children: "খ (সন্তোষজনক)"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
																value: "গ",
																children: "গ (উন্নতি প্রয়োজন)"
															})
														]
													})] }, qKey);
												})
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs font-semibold text-slate-700 mb-1",
										children: "বিষয়ভিত্তিক শিক্ষকের মন্তব্য / পারদর্শিতার সূচক"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: draftDetail.piRemark || "",
										onChange: (e) => setDraftDetail({
											...draftDetail,
											piRemark: e.target.value
										}),
										placeholder: "যেমন: অর্জন সূচকে অগ্রগামী",
										className: "w-full rounded-xl border border-slate-200 px-3 py-2 text-xs sm:text-sm"
									})] })
								]
							});
						})(),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-end gap-2 pt-3 border-t border-slate-100",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									setEditingStudentId(null);
									setDraftDetail(null);
									setDraftMeta(null);
								},
								className: "rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600",
								children: "বাতিল"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: handleSaveEditorModal,
								className: "inline-flex items-center gap-1.5 rounded-xl bg-emerald-900 px-5 py-2 text-xs font-semibold text-white hover:bg-emerald-950",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "সংরক্ষণ করুন" })
							})]
						})
					]
				})
			}),
			marksheetRow && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 backdrop-blur-xs p-3 sm:p-4",
				role: "dialog",
				"aria-modal": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-3xl rounded-2xl bg-white p-4 sm:p-6 shadow-2xl border border-slate-200 max-h-[94vh] overflow-y-auto",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "no-print flex items-center justify-between gap-2 mb-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs sm:text-sm font-bold text-slate-700",
								children: "মার্কশিট প্রিভিউ (A4 প্রিন্ট ও PDF)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setMarksheetStudentKey(null),
								"aria-label": "বন্ধ করুন",
								className: "p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							ref: marksheetRef,
							className: "relative overflow-hidden print-only-sheet rounded-xl border-2 border-slate-800 bg-white p-5 sm:p-7 text-slate-900",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficialWatermark, { opacityClass: "opacity-[0.06]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative z-10",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficialA4Letterhead, {
										schoolName: profile.school,
										addressLine: `${profile.villagePost ? profile.villagePost + ", " : ""}${profile.upazila}, ${profile.district}`,
										documentTitle: `শিক্ষার্থীর শিখন অগ্রগতি প্রতিবেদন / মার্কশিট (${selectedTerm})`,
										compact: true
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl bg-slate-50 border border-slate-300 p-3.5 grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-sm sm:text-base mb-4 tabular-nums",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["নাম: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: marksheetRow.record.studentName })] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["শ্রেণি: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: marksheetRow.record.classLevel })] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["রোল নং: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: toBanglaDigit(marksheetRow.record.roll) })] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												"মেধাক্রম:",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: marksheetRow.meritRank > 0 ? `${toBanglaDigit(marksheetRow.meritRank)} তম` : "—" })
											] }),
											marksheetRow.attendancePct !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "col-span-2",
												children: [
													"উপস্থিতি:",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
														toBanglaDigit(marksheetRow.record.attendanceDays ?? 0),
														" /",
														" ",
														toBanglaDigit(marksheetRow.record.totalWorkingDays ?? 0),
														" দিন (",
														toBanglaDigit(marksheetRow.attendancePct),
														"%)"
													] })
												]
											}),
											marksheetRow.record.isSpecialNeeds && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "col-span-2 font-semibold",
												children: "বিশেষ চাহিদাসম্পন্ন শিক্ষার্থী"
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
										className: "w-full border-collapse border border-slate-700 text-sm tabular-nums mb-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
												className: "bg-slate-100 text-slate-950",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "border border-slate-700 p-2 text-left",
														children: "বিষয়"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "border border-slate-700 p-2",
														children: "পূর্ণমান"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "border border-slate-700 p-2",
														children: "ধারাবাহিক"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "border border-slate-700 p-2",
														children: "সামষ্টিক"
													}),
													marksheetRow.isConsolidated && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
															className: "border border-slate-700 p-2",
															children: "১ম প্রাঃ"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
															className: "border border-slate-700 p-2",
															children: "২য় প্রাঃ"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
															className: "border border-slate-700 p-2",
															children: "৩য় প্রাঃ"
														})
													] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "border border-slate-700 p-2",
														children: marksheetRow.isConsolidated ? "গড় প্রাপ্ত" : "মোট প্রাপ্ত"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "border border-slate-700 p-2",
														children: "গ্রেড"
													})
												]
											}) }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [marksheetRow.evaluatedSubjectCount === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												colSpan: marksheetRow.isConsolidated ? 9 : 6,
												className: "border border-slate-700 p-4 text-center text-slate-500",
												children: "এই শিক্ষার্থীর কোনো বিষয়ে এখনো নম্বর এন্ট্রি করা হয়নি।"
											}) }), marksheetRow.bySubject.filter((sub) => sub.isIncluded).map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "border border-slate-700 p-2 font-semibold text-slate-950",
													children: row.schema.name
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "border border-slate-700 p-2 text-center",
													children: toBanglaDigit(row.schema.fullMarks)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "border border-slate-700 p-1.5 text-center font-medium",
													children: marksheetRow.isConsolidated ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: toBanglaDigit(row.detail.continuousMarks) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "no-print inline-flex items-center justify-center gap-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "number",
															inputMode: "numeric",
															min: 0,
															max: row.schema.caMax,
															value: row.detail.continuousMarks,
															onFocus: (e) => e.target.select(),
															onChange: (e) => handleDirectSubjectMarksChange(marksheetRow.record.id, row.schema, "ca", Number(e.target.value)),
															"aria-label": `${row.schema.name} ধারাবাহিক প্রাপ্ত নম্বর`,
															className: "w-14 h-7 rounded border border-emerald-400 bg-white px-1 text-center text-xs font-bold text-slate-950 focus:border-emerald-700 focus:outline-none tabular-nums"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-[11px] text-slate-500",
															children: ["/", toBanglaDigit(row.schema.caMax)]
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "hidden print:inline font-medium",
														children: toBanglaDigit(row.detail.continuousMarks)
													})] })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "border border-slate-700 p-1.5 text-center font-medium",
													children: row.schema.saMax === 0 ? "প্রযোজ্য নয়" : marksheetRow.isConsolidated ? toBanglaDigit(row.detail.summativeMarks) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "no-print inline-flex items-center justify-center gap-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "number",
															inputMode: "numeric",
															min: 0,
															max: row.schema.saMax,
															value: row.detail.summativeMarks,
															onFocus: (e) => e.target.select(),
															onChange: (e) => handleDirectSubjectMarksChange(marksheetRow.record.id, row.schema, "sa", Number(e.target.value)),
															"aria-label": `${row.schema.name} সামষ্টিক প্রাপ্ত নম্বর`,
															className: "w-14 h-7 rounded border border-slate-300 bg-white px-1 text-center text-xs font-bold text-slate-950 focus:border-emerald-700 focus:outline-none tabular-nums"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-[11px] text-slate-500",
															children: ["/", toBanglaDigit(row.schema.saMax)]
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "hidden print:inline font-medium",
														children: toBanglaDigit(row.detail.summativeMarks)
													})] })
												}),
												marksheetRow.isConsolidated && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "border border-slate-700 p-2 text-center",
														children: row.termMarks?.t1 !== void 0 ? toBanglaDigit(row.termMarks.t1) : "—"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "border border-slate-700 p-2 text-center",
														children: row.termMarks?.t2 !== void 0 ? toBanglaDigit(row.termMarks.t2) : "—"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "border border-slate-700 p-2 text-center",
														children: row.termMarks?.t3 !== void 0 ? toBanglaDigit(row.termMarks.t3) : "—"
													})
												] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "border border-slate-700 p-2 text-center font-bold text-slate-950",
													children: toBanglaDigit(row.total)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "border border-slate-700 p-2 text-center font-bold text-slate-950",
													children: row.nctbGrade.grade
												})
											] }, row.schema.id))] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tfoot", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
												className: "bg-slate-100 font-bold text-slate-950",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "border border-slate-700 p-2",
														children: "সর্বমোট"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "border border-slate-700 p-2 text-center",
														children: marksheetRow.maxTotal > 0 ? toBanglaDigit(marksheetRow.maxTotal) : "—"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "border border-slate-700 p-2 text-center",
														children: marksheetRow.maxTotal > 0 ? toBanglaDigit(marksheetRow.caTotal) : "—"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "border border-slate-700 p-2 text-center",
														children: marksheetRow.saMaxTotal > 0 ? toBanglaDigit(marksheetRow.saTotal) : "—"
													}),
													marksheetRow.isConsolidated && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
														colSpan: 3,
														className: "border border-slate-700 p-2 text-center",
														children: [toBanglaDigit(marksheetRow.averagedTermCount), " প্রান্তিকের গড়"]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "border border-slate-700 p-2 text-center",
														children: marksheetRow.maxTotal > 0 ? toBanglaDigit(marksheetRow.grandTotal) : "—"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "border border-slate-700 p-2 text-center",
														children: marksheetRow.nctbOverall.grade
													})
												]
											}) })
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-slate-400 bg-slate-50/70 p-3.5 mb-4 text-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-bold text-slate-950 mb-1.5",
											children: "ব্যক্তিগত ও সামাজিক গুণাবলি (ক = উত্তম, খ = সন্তোষজনক, গ = উন্নতি প্রয়োজন)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap gap-6 text-slate-900",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
													"সক্রিয়তা:",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: marksheetRow.record.personalQualities?.activity || "ক" })
												] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
													"শৃঙ্খলা:",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: marksheetRow.record.personalQualities?.discipline || "ক" })
												] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
													"আচরণ:",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: marksheetRow.record.personalQualities?.behavior || "ক" })
												] })
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border-2 border-slate-800 bg-slate-50 text-slate-950 p-3.5 flex flex-wrap justify-between gap-3 text-sm sm:text-base font-bold tabular-nums mb-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												"মোট প্রাপ্ত:",
												" ",
												marksheetRow.maxTotal > 0 ? `${toBanglaDigit(marksheetRow.grandTotal)} / ${toBanglaDigit(marksheetRow.maxTotal)} (${toBanglaDigit(Math.round(marksheetRow.percentage))}%)` : "—"
											] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												"মেধাক্রম:",
												" ",
												marksheetRow.meritRank > 0 ? `${toBanglaDigit(marksheetRow.meritRank)} তম` : "—"
											] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												"গ্রেড: ",
												marksheetRow.nctbOverall.grade,
												" (",
												marksheetRow.nctbOverall.remark,
												")"
											] })
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-slate-700 text-center",
										children: "গ্রেড স্কেল (NCTB ২০২৬): A (৮০–১০০% অতি উত্তম) · B (৬০–৭৯% উত্তম) · C (৪০–৫৯% সন্তোষজনক) · D (০–৩৯% সহায়তা প্রয়োজন)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-10 pt-4 flex items-end justify-between text-sm text-slate-800",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-center",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-xs text-slate-600 mb-7",
													children: ["প্রদানের তারিখ: ", getFormattedBanglaDate()]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "border-t border-slate-700 pt-1.5 px-4 font-medium",
													children: "শ্রেণি শিক্ষকের স্বাক্ষর"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "border-t border-slate-700 pt-1.5 px-4 font-medium",
													children: "অভিভাবকের স্বাক্ষর"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "border-t border-slate-700 pt-1.5 px-5 font-semibold",
													children: "প্রধান শিক্ষকের স্বাক্ষর ও সিল"
												})
											})
										]
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "no-print mt-4 flex flex-wrap justify-between items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => openPromotionForSingle(marksheetRow),
								className: "inline-flex items-center gap-1.5 rounded-xl bg-amber-600 px-4 py-2 text-xs font-semibold text-white hover:bg-amber-700",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleArrowUp, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: marksheetRow.failedSubjects.length > 0 ? "ফেলকৃত বিষয়সহ প্রমোট করুন" : "পরবর্তী শ্রেণিতে প্রমোট করুন" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setMarksheetStudentKey(null),
										className: "rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600",
										children: "বন্ধ করুন"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => handleExportWord(marksheetRef.current, `marksheet-${marksheetRow.record.studentName}`.replace(/\s+/g, "-"), "portrait"),
										disabled: exportingWord,
										className: "inline-flex items-center gap-1.5 rounded-xl bg-sky-700 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-800 disabled:opacity-60",
										children: [exportingWord ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: exportingWord ? "Word তৈরি হচ্ছে..." : "Word (.docx) ডাউনলোড" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => handleExportPdf(marksheetRef.current, `marksheet-${marksheetRow.record.studentName}`.replace(/\s+/g, "-"), "portrait"),
										disabled: exportingPdf,
										className: "inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-60",
										children: [exportingPdf ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: exportingPdf ? "PDF তৈরি হচ্ছে..." : "PDF ডাউনলোড" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => triggerSmartPrint({
											element: marksheetRef.current,
											filename: `marksheet-${marksheetRow.record.studentName}`,
											orientation: "portrait"
										}),
										className: "inline-flex items-center gap-1.5 rounded-xl bg-emerald-900 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-950",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "মার্কশিট প্রিন্ট" })]
									})
								]
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EvaluationGuidelineModal2026, {
				isOpen: showGuidelineModal,
				onClose: () => setShowGuidelineModal(false),
				selectedClass
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EvaluationPromotionModal, {
				isOpen: promotionModalState.isOpen,
				onClose: () => setPromotionModalState((prev) => ({
					...prev,
					isOpen: false
				})),
				selectedClass,
				candidates: promotionModalState.candidates,
				mode: promotionModalState.mode,
				onConfirmPromote: handleConfirmPromote
			}, `${promotionModalState.mode}-${promotionModalState.candidates.map((c) => c.recordId).join("-")}`),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EvaluationExcelModal, {
				isOpen: showExcelModal,
				onClose: () => setShowExcelModal(false),
				selectedClass,
				selectedTerm,
				onDownloadTemplate: handleDownloadExcelTemplate,
				onConfirmImport: handleConfirmExcelImport
			})
		]
	});
}
export { EvaluationPage as default };
