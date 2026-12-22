const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/deviceDownload-CJzS7zCc.js","assets/index-BzaShOrQ.js","assets/rolldown-runtime-nwr4M8im.js","assets/vendor-react-CKX9jmRI.js","assets/vendor-ui-DqsLE8sb.js","assets/index-CUxScWwA.css"])))=>i.map(i=>d[i]);
import { D as __vitePreload, k as CLASS_LEVELS } from "./index-BzaShOrQ.js";
// src/utils/studentExcel.ts
var EXCEL_HEADERS = [
	"শ্রেণি",
	"শাখা",
	"রোল",
	"শিক্ষার্থীর নাম",
	"লিঙ্গ",
	"ধর্ম",
	"পিতার নাম",
	"মাতার নাম",
	"জন্ম তারিখ",
	"অভিভাবকের মোবাইল",
	"গ্রাম"
];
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
function normalizeKey(k) {
	return k.normalize("NFC").trim().toLowerCase().replace(/[\s_.\-:()[\]/\\]+/g, "");
}
function normalizeClassLevel(raw, fallback = "পঞ্চম শ্রেণি") {
	const cleaned = bnToEnDigits(raw.normalize("NFC").trim().toLowerCase()).replace(/\s+/g, " ");
	if (!cleaned) return fallback;
	if (CLASS_LEVELS.includes(raw.normalize("NFC").trim())) return raw.normalize("NFC").trim();
	if (cleaned.includes("প্রাক") || cleaned.includes("শিশু") || cleaned.includes("pre") || cleaned.includes("nursery") || cleaned.includes("play") || cleaned === "kg" || cleaned === "0") return "প্রাক-প্রাথমিক";
	if (cleaned.includes("প্রথম") || cleaned.includes("1st") || cleaned.includes("১ম") || /(^|\s|-)1(\s|$)/.test(cleaned) || cleaned === "one" || cleaned === "first" || cleaned === "class 1" || cleaned === "class-1" || cleaned === "i" || cleaned.startsWith("1ম")) return "প্রথম শ্রেণি";
	if (cleaned.includes("দ্বিতীয়") || cleaned.includes("দ্বিতীয়") || cleaned.includes("2nd") || cleaned.includes("২য়") || cleaned.includes("২য়") || /(^|\s|-)2(\s|$)/.test(cleaned) || cleaned === "two" || cleaned === "second" || cleaned === "class 2" || cleaned === "class-2" || cleaned === "ii" || cleaned.startsWith("2য়") || cleaned.startsWith("2য়")) return "দ্বিতীয় শ্রেণি";
	if (cleaned.includes("তৃতীয়") || cleaned.includes("তৃতীয়") || cleaned.includes("3rd") || cleaned.includes("৩য়") || cleaned.includes("৩য়") || /(^|\s|-)3(\s|$)/.test(cleaned) || cleaned === "three" || cleaned === "third" || cleaned === "class 3" || cleaned === "class-3" || cleaned === "iii" || cleaned.startsWith("3য়") || cleaned.startsWith("3য়")) return "তৃতীয় শ্রেণি";
	if (cleaned.includes("চতুর্থ") || cleaned.includes("4th") || cleaned.includes("৪র্থ") || /(^|\s|-)4(\s|$)/.test(cleaned) || cleaned === "four" || cleaned === "fourth" || cleaned === "class 4" || cleaned === "class-4" || cleaned === "iv" || cleaned.startsWith("4র্থ")) return "চতুর্থ শ্রেণি";
	if (cleaned.includes("পঞ্চম") || cleaned.includes("5th") || cleaned.includes("৫ম") || /(^|\s|-)5(\s|$)/.test(cleaned) || cleaned === "five" || cleaned === "fifth" || cleaned === "class 5" || cleaned === "class-5" || cleaned === "v" || cleaned.startsWith("5ম")) return "পঞ্চম শ্রেণি";
	return fallback;
}
function normalizeSection(raw) {
	const cleaned = raw.normalize("NFC").trim().toLowerCase();
	if (!cleaned || cleaned === "-" || cleaned === "প্রযোজ্য নয়" || cleaned === "na" || cleaned === "none") return "প্রযোজ্য নয়";
	if (cleaned === "ক" || cleaned === "a" || cleaned.startsWith("ক ") || cleaned.includes("section a")) return "ক শাখা";
	if (cleaned === "খ" || cleaned === "b" || cleaned.startsWith("খ ") || cleaned.includes("section b")) return "খ শাখা";
	if (cleaned === "গ" || cleaned === "c" || cleaned.startsWith("গ ") || cleaned.includes("section c")) return "গ শাখা";
	return raw.normalize("NFC").trim();
}
function normalizePhone(raw) {
	const trimmed = raw.trim();
	if (!trimmed || trimmed === "-") return "";
	const digits = bnToEnDigits(trimmed).replace(/[^\d+]/g, "");
	if (/^1[3-9]\d{8}$/.test(digits)) return `0${digits}`;
	return trimmed;
}
function getField(row, aliases, excludeSubstrings = []) {
	const entries = Object.entries(row);
	const normalizedExcludes = excludeSubstrings.map(normalizeKey).filter(Boolean);
	const isExcluded = (normalizedKey) => normalizedExcludes.some((ex) => normalizedKey.includes(ex));
	for (const alias of aliases) {
		const target = normalizeKey(alias);
		for (const [k, v] of entries) {
			const nk = normalizeKey(k);
			if (nk === target && !isExcluded(nk) && v !== void 0 && v !== null) {
				const s = String(v).trim();
				if (s !== "") return s;
			}
		}
	}
	for (const alias of aliases) {
		const target = normalizeKey(alias);
		if (target.length < 3) continue;
		for (const [k, v] of entries) {
			const nk = normalizeKey(k);
			if (!isExcluded(nk) && (nk.includes(target) || target.includes(nk)) && v !== void 0 && v !== null) {
				const s = String(v).trim();
				if (s !== "") return s;
			}
		}
	}
	return "";
}
function normalizeGender(raw) {
	const val = raw.normalize("NFC").trim().toLowerCase();
	if (val === "ছাত্রী" || val === "female" || val === "f" || val === "girl" || val === "মেয়ে" || val === "মেয়ে" || val.includes("ছাত্রী") || val.includes("মেয়ে") || val.includes("মেয়ে") || val.includes("female")) return "ছাত্রী";
	return "ছাত্র";
}
function normalizeReligion(raw) {
	const cleaned = raw.normalize("NFC").trim();
	if (!cleaned || cleaned === "-" || cleaned === "—") return "";
	const val = cleaned.toLowerCase();
	if (val.includes("ইসলাম") || val.includes("মুসলিম") || val.includes("islam") || val.includes("muslim")) return "ইসলাম";
	if (val.includes("হিন্দু") || val.includes("সনাতন") || val.includes("hindu") || val.includes("sanatan")) return "হিন্দু";
	if (val.includes("বৌদ্ধ") || val.includes("buddh")) return "বৌদ্ধ";
	if (val.includes("খ্রিষ্ট") || val.includes("খ্রিস্ট") || val.includes("christ")) return "খ্রিষ্টান";
	if (val.includes("অন্যান্য") || val === "other" || val === "others") return "অন্যান্য";
	return cleaned;
}
function formatExcelCellDate(val, SSF) {
	if (val === void 0 || val === null || val === "") return "";
	if (typeof val === "number" && val > 1e3 && val < 8e4 && SSF?.parse_date_code) {
		const d = SSF.parse_date_code(val);
		if (d && d.y > 1900) return `${String(d.d).padStart(2, "0")}/${String(d.m).padStart(2, "0")}/${d.y}`;
	}
	if (val instanceof Date && !Number.isNaN(val.getTime())) return `${String(val.getDate()).padStart(2, "0")}/${String(val.getMonth() + 1).padStart(2, "0")}/${val.getFullYear()}`;
	return String(val).trim();
}
async function exportStudentsToExcel(students, filename = "students-list.xlsx") {
	const XLSX = await __vitePreload(() => import("./xlsx-KfUsXNOY.js"), []);
	const rows = students.map((s) => ({
		[EXCEL_HEADERS[0]]: s.classLevel,
		[EXCEL_HEADERS[1]]: s.section,
		[EXCEL_HEADERS[2]]: s.roll,
		[EXCEL_HEADERS[3]]: s.name,
		[EXCEL_HEADERS[4]]: s.gender,
		[EXCEL_HEADERS[5]]: s.religion || "",
		[EXCEL_HEADERS[6]]: s.fatherName,
		[EXCEL_HEADERS[7]]: s.motherName,
		[EXCEL_HEADERS[8]]: s.dob,
		[EXCEL_HEADERS[9]]: s.guardianPhone,
		[EXCEL_HEADERS[10]]: s.village
	}));
	const worksheet = XLSX.utils.json_to_sheet(rows, { header: EXCEL_HEADERS });
	worksheet["!cols"] = [
		{ wch: 16 },
		{ wch: 14 },
		{ wch: 8 },
		{ wch: 24 },
		{ wch: 10 },
		{ wch: 12 },
		{ wch: 22 },
		{ wch: 22 },
		{ wch: 14 },
		{ wch: 16 },
		{ wch: 18 }
	];
	const workbook = XLSX.utils.book_new();
	XLSX.utils.book_append_sheet(workbook, worksheet, "Students");
	const safeFile = filename.endsWith(".xlsx") ? filename : `${filename}.xlsx`;
	const arrayBuf = XLSX.write(workbook, {
		bookType: "xlsx",
		type: "array"
	});
	const { saveBlobToDevice } = await __vitePreload(async () => {
		const { saveBlobToDevice } = await import("./deviceDownload-CJzS7zCc.js");
		return { saveBlobToDevice };
	}, __vite__mapDeps([0,1,2,3,4,5]));
	await saveBlobToDevice(new Blob([arrayBuf], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }), safeFile, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
}
async function downloadStudentExcelTemplate(defaultClass) {
	const resolvedClass = CLASS_LEVELS.includes(defaultClass) ? defaultClass : "পঞ্চম শ্রেণি";
	await exportStudentsToExcel([{
		id: "sample-1",
		classLevel: resolvedClass,
		section: "ক শাখা",
		roll: "০১",
		name: "নমুনা শিক্ষার্থী ১",
		gender: "ছাত্রী",
		religion: "ইসলাম",
		fatherName: "মো: করিম উদ্দিন",
		motherName: "সালমা বেগম",
		dob: "১০/০২/২০১৬",
		guardianPhone: "01700000001",
		village: "কোলা"
	}, {
		id: "sample-2",
		classLevel: resolvedClass,
		section: "ক শাখা",
		roll: "০২",
		name: "নমুনা শিক্ষার্থী ২",
		gender: "ছাত্র",
		religion: "হিন্দু",
		fatherName: "সুমন চন্দ্র দাস",
		motherName: "কবিতা রানী দাস",
		dob: "১৫/০৫/২০১৬",
		guardianPhone: "01800000002",
		village: "মাড়িয়ালা"
	}], "student-excel-template.xlsx");
}
var NAME_ALIASES = [
	"শিক্ষার্থীর নাম",
	"শিক্ষার্থির নাম",
	"ছাত্র/ছাত্রীর নাম",
	"ছাত্র-ছাত্রীর নাম",
	"ছাত্রীর নাম",
	"ছাত্রের নাম",
	"শিক্ষার্থীর নাম (বাংলা)",
	"শিক্ষার্থীর নাম (ইংরেজি)",
	"নাম (বাংলা)",
	"নাম (ইংরেজি)",
	"নাম",
	"শিক্ষার্থী",
	"Student Name",
	"Student's Name",
	"Name of Student",
	"Pupil Name",
	"Full Name",
	"Name"
];
var NAME_EXCLUDE_TOKENS = [
	"পিতা",
	"মাতা",
	"father",
	"mother",
	"অভিভাবক",
	"guardian",
	"বিদ্যালয়",
	"বিদ্যালয়",
	"school",
	"গ্রাম",
	"village"
];
var HEADER_HINT_TOKENS = [
	...NAME_ALIASES,
	"শ্রেণি",
	"শ্রেণী",
	"Class",
	"রোল",
	"Roll",
	"ধর্ম",
	"Religion",
	"পিতার নাম",
	"Father",
	"মাতার নাম",
	"Mother",
	"মোবাইল",
	"Phone",
	"Mobile"
].map(normalizeKey);
function detectHeaderRowIndex(matrix) {
	let bestIdx = 0;
	let bestScore = -1;
	const maxScan = Math.min(matrix.length, 15);
	for (let r = 0; r < maxScan; r += 1) {
		const row = matrix[r];
		if (!Array.isArray(row)) continue;
		let score = 0;
		for (const cell of row) {
			if (cell === void 0 || cell === null) continue;
			const nk = normalizeKey(String(cell));
			if (!nk) continue;
			if (HEADER_HINT_TOKENS.some((hint) => nk === hint || hint.length >= 3 && nk.includes(hint))) score += 1;
		}
		if (score > bestScore) {
			bestScore = score;
			bestIdx = r;
		}
	}
	return bestScore >= 1 ? bestIdx : 0;
}
async function parseStudentsFromExcel(file, fallbackClass) {
	const XLSX = await __vitePreload(() => import("./xlsx-KfUsXNOY.js"), []);
	const buffer = await file.arrayBuffer();
	const workbook = XLSX.read(buffer, {
		type: "array",
		cellDates: false
	});
	if (!workbook.SheetNames.length) return [];
	const defaultClass = CLASS_LEVELS.includes(fallbackClass) ? fallbackClass : "পঞ্চম শ্রেণি";
	const parsed = [];
	const batchStamp = Date.now();
	for (let sIdx = 0; sIdx < workbook.SheetNames.length; sIdx += 1) {
		const sheetName = workbook.SheetNames[sIdx];
		const sheet = workbook.Sheets[sheetName];
		if (!sheet) continue;
		const sheetClassHint = normalizeClassLevel(sheetName, defaultClass);
		const matrix = XLSX.utils.sheet_to_json(sheet, {
			header: 1,
			defval: "",
			raw: true
		});
		if (!matrix.length) continue;
		const headerIdx = detectHeaderRowIndex(matrix);
		const headerRow = (matrix[headerIdx] || []).map((cell, cIdx) => {
			return String(cell ?? "").trim() || `col_${cIdx}`;
		});
		const rowObjects = [];
		for (let r = headerIdx + 1; r < matrix.length; r += 1) {
			const cells = matrix[r];
			if (!Array.isArray(cells)) continue;
			if (!cells.some((c) => String(c ?? "").trim() !== "")) continue;
			const obj = {};
			headerRow.forEach((colName, cIdx) => {
				obj[colName] = cells[cIdx] ?? "";
			});
			rowObjects.push(obj);
		}
		rowObjects.forEach((row, idx) => {
			let name = getField(row, NAME_ALIASES, NAME_EXCLUDE_TOKENS);
			if (!name || NAME_ALIASES.some((a) => normalizeKey(a) === normalizeKey(name))) return;
			name = name.normalize("NFC").trim();
			const rawClass = getField(row, [
				"শ্রেণি",
				"শ্রেণী",
				"Class",
				"Class Level",
				"Class Name"
			]);
			const classLevel = rawClass ? normalizeClassLevel(rawClass, sheetClassHint) : sheetClassHint;
			const section = normalizeSection(getField(row, [
				"শাখা",
				"সেকশন",
				"Section"
			]));
			const roll = getField(row, [
				"রোল",
				"রোল নং",
				"রোল নম্বর",
				"Roll",
				"Roll No",
				"Roll Number",
				"ক্রমিক",
				"ক্রমিক নং",
				"SL"
			]) || String(idx + 1).padStart(2, "0");
			const genderRaw = getField(row, [
				"লিঙ্গ",
				"ছাত্র/ছাত্রী",
				"Gender",
				"Sex"
			]);
			const religionRaw = getField(row, [
				"ধর্ম",
				"ধর্মীয় পরিচয়",
				"ধর্মীয় পরিচয়",
				"Religion",
				"Faith"
			]);
			const fatherName = getField(row, [
				"পিতার নাম",
				"পিতার নাম (বাংলা)",
				"পিতা",
				"Father Name",
				"Father's Name",
				"Father"
			]);
			const motherName = getField(row, [
				"মাতার নাম",
				"মাতার নাম (বাংলা)",
				"মাতা",
				"Mother Name",
				"Mother's Name",
				"Mother"
			]);
			const dobAliasKeys = [
				"জন্ম তারিখ",
				"জন্মতারিখ",
				"জন্ম নিবন্ধন তারিখ",
				"DOB",
				"Date of Birth",
				"Birth Date"
			];
			let rawDobVal = "";
			for (const alias of dobAliasKeys) {
				const target = normalizeKey(alias);
				const foundEntry = Object.entries(row).find(([k, v]) => (normalizeKey(k) === target || normalizeKey(k).includes(target)) && v !== "" && v !== null && v !== void 0);
				if (foundEntry) {
					rawDobVal = foundEntry[1];
					break;
				}
			}
			const dob = formatExcelCellDate(rawDobVal, XLSX.SSF);
			const guardianPhone = normalizePhone(getField(row, [
				"অভিভাবকের মোবাইল",
				"অভিভাবকের মোবাইল নম্বর",
				"মোবাইল নম্বর",
				"মোবাইল নং",
				"মোবাইল",
				"ফোন",
				"Phone",
				"Mobile No",
				"Mobile",
				"Guardian Phone",
				"Contact"
			]));
			const village = getField(row, [
				"গ্রাম",
				"গ্রাম/মহল্লা",
				"ঠিকানা",
				"গ্রাম/ঠিকানা",
				"Village",
				"Address"
			]);
			parsed.push({
				id: `st-xl-${batchStamp}-${sIdx}-${idx}`,
				classLevel,
				section,
				roll,
				name,
				gender: normalizeGender(genderRaw),
				religion: normalizeReligion(religionRaw),
				fatherName: fatherName || "-",
				motherName: motherName || "-",
				dob: dob || "-",
				guardianPhone: guardianPhone || "-",
				village: village || "-"
			});
		});
		if (parsed.length === 0 && matrix.length >= 1) {
			const stringMatrix = matrix.map((r) => Array.isArray(r) ? r.map((c) => String(c ?? "").trim()) : []).filter((r) => r.some((c) => c !== ""));
			if (stringMatrix.length > 0) detectAndMapMatrix(stringMatrix, sheetClassHint).mappedRows.forEach((row, idx) => {
				if (!row.name.trim()) return;
				parsed.push({
					id: `st-xl-${batchStamp}-${sIdx}-inf-${idx}`,
					classLevel: row.classLevel || sheetClassHint,
					section: row.section || "প্রযোজ্য নয়",
					roll: row.roll || String(idx + 1).padStart(2, "0"),
					name: row.name.trim(),
					gender: row.gender || "ছাত্র",
					religion: row.religion || "",
					fatherName: row.fatherName || "-",
					motherName: row.motherName || "-",
					dob: row.dob || "-",
					guardianPhone: row.guardianPhone || "-",
					village: row.village || "-"
				});
			});
		}
	}
	return parsed;
}
function createEmptySheetRow(defaultClass = "পঞ্চম শ্রেণি", indexHint = 0) {
	return {
		id: `sheet-row-${Date.now()}-${indexHint}-${Math.random().toString(36).slice(2, 6)}`,
		classLevel: CLASS_LEVELS.includes(defaultClass) ? defaultClass : "পঞ্চম শ্রেণি",
		section: "প্রযোজ্য নয়",
		roll: "",
		name: "",
		gender: "ছাত্র",
		religion: "",
		fatherName: "",
		motherName: "",
		dob: "",
		guardianPhone: "",
		village: ""
	};
}
function parseDelimitedLine(text, delimiter) {
	const rows = [];
	let row = [];
	let cell = "";
	let inQuotes = false;
	for (let i = 0; i < text.length; i += 1) {
		const ch = text[i];
		const next = text[i + 1];
		if (inQuotes) {
			if (ch === "\"" && next === "\"") {
				cell += "\"";
				i += 1;
			} else if (ch === "\"") inQuotes = false;
			else cell += ch;
			continue;
		}
		if (ch === "\"") inQuotes = true;
		else if (ch === delimiter) {
			row.push(cell.trim());
			cell = "";
		} else if (ch === "\r" && next === "\n") {
			row.push(cell.trim());
			if (row.some((c) => c !== "")) rows.push(row);
			row = [];
			cell = "";
			i += 1;
		} else if (ch === "\n" || ch === "\r") {
			row.push(cell.trim());
			if (row.some((c) => c !== "")) rows.push(row);
			row = [];
			cell = "";
		} else cell += ch;
	}
	row.push(cell.trim());
	if (row.some((c) => c !== "")) rows.push(row);
	return rows;
}
function parseClipboardTextToMatrix(rawText) {
	const cleaned = rawText.replace(/^\uFEFF/, "").trim();
	if (!cleaned) return [];
	const sampleLines = cleaned.split(/\r?\n/).slice(0, 5).join("\n");
	return parseDelimitedLine(cleaned, sampleLines.includes("	") ? "	" : sampleLines.includes(";") && !sampleLines.includes(",") ? ";" : sampleLines.includes(",") ? "," : "	");
}
function parseHtmlTableToMatrix(html) {
	if (!html || !/<table|<tr/i.test(html) || typeof DOMParser === "undefined") return [];
	try {
		const doc = new DOMParser().parseFromString(html, "text/html");
		const trs = Array.from(doc.querySelectorAll("tr"));
		const matrix = [];
		for (const tr of trs) {
			const cells = Array.from(tr.querySelectorAll("th, td")).map((td) => (td.textContent || "").replace(/\s+/g, " ").trim());
			if (cells.some((c) => c !== "")) matrix.push(cells);
		}
		return matrix;
	} catch {
		return [];
	}
}
function matchHeaderToField(headerText) {
	const nk = normalizeKey(headerText);
	if (!nk) return null;
	if (nk.includes("পিতা") || nk.includes("বাবা") || nk.includes("father")) return "fatherName";
	if (nk.includes("মাতা") || nk.includes("মা") && nk.includes("নাম") || nk.includes("mother")) return "motherName";
	if (nk.includes("মোবাইল") || nk.includes("ফোন") || nk.includes("phone") || nk.includes("mobile") || nk.includes("contact") || nk.includes("অভিভাবক")) return "guardianPhone";
	if (nk.includes("জন্ম") || nk.includes("dob") || nk.includes("birth")) return "dob";
	if (nk.includes("রোল") || nk.includes("roll") || nk === "ক্রমিক" || nk === "ক্রমিকনং" || nk === "sl") return "roll";
	if (nk.includes("শ্রেণি") || nk.includes("শ্রেণী") || nk.includes("class")) return "classLevel";
	if (nk.includes("শাখা") || nk.includes("সেকশন") || nk.includes("section")) return "section";
	if (nk.includes("লিঙ্গ") || nk.includes("gender") || nk.includes("sex")) return "gender";
	if (nk.includes("ধর্ম") || nk.includes("religion") || nk.includes("faith")) return "religion";
	if (nk.includes("গ্রাম") || nk.includes("ঠিকানা") || nk.includes("village") || nk.includes("address")) return "village";
	if (NAME_ALIASES.some((alias) => {
		const na = normalizeKey(alias);
		return nk === na || na.length >= 3 && nk.includes(na);
	})) return "name";
	return null;
}
function looksLikePhone(val) {
	const digits = bnToEnDigits(val).replace(/[^\d]/g, "");
	return /^(88)?0?1[3-9]\d{8}$/.test(digits);
}
function looksLikeClassValue(val) {
	const c = bnToEnDigits(val.normalize("NFC").trim().toLowerCase());
	return c.includes("শ্রেণি") || c.includes("শ্রেণী") || c.includes("প্রাক") || c.includes("প্রথম") || c.includes("দ্বিতীয়") || c.includes("দ্বিতীয়") || c.includes("তৃতীয়") || c.includes("তৃতীয়") || c.includes("চতুর্থ") || c.includes("পঞ্চম") || /^(class\s*)?[1-5]$/.test(c) || /^[1-5](st|nd|rd|th|ম|য়|য়|র্থ)$/.test(c);
}
function looksLikeRoll(val) {
	const digits = bnToEnDigits(val.trim());
	return /^\d{1,3}$/.test(digits) && Number(digits) >= 1 && Number(digits) <= 400;
}
function looksLikeGender(val) {
	const v = val.normalize("NFC").trim().toLowerCase();
	return [
		"ছাত্র",
		"ছাত্রী",
		"ছেলে",
		"মেয়ে",
		"মেয়ে",
		"male",
		"female",
		"m",
		"f",
		"boy",
		"girl"
	].includes(v);
}
function looksLikeReligion(val) {
	const v = val.normalize("NFC").trim().toLowerCase();
	return [
		"ইসলাম",
		"ইসলাম ধর্ম",
		"মুসলিম",
		"হিন্দু",
		"হিন্দুধর্ম",
		"সনাতন",
		"বৌদ্ধ",
		"বৌদ্ধধর্ম",
		"খ্রিষ্টান",
		"খ্রিস্টান",
		"খ্রিষ্টধর্ম",
		"islam",
		"muslim",
		"hindu",
		"sanatan",
		"buddhist",
		"christian"
	].includes(v);
}
function looksLikeDate(val) {
	const v = bnToEnDigits(val.trim());
	return /^\d{1,4}[-/.\s]\d{1,2}[-/.\s]\d{1,4}$/.test(v);
}
function applyColumnMappingToMatrix(dataRows, mapping, defaultClass) {
	const fallbackClass = CLASS_LEVELS.includes(defaultClass) ? defaultClass : "পঞ্চম শ্রেণি";
	return dataRows.filter((cells) => cells.some((c) => c.trim() !== "")).map((cells, idx) => {
		const row = createEmptySheetRow(fallbackClass, idx);
		mapping.forEach((field, cIdx) => {
			if (field === "ignore") return;
			const val = (cells[cIdx] ?? "").normalize("NFC").trim();
			if (!val) return;
			switch (field) {
				case "classLevel":
					row.classLevel = normalizeClassLevel(val, fallbackClass);
					break;
				case "section":
					row.section = normalizeSection(val);
					break;
				case "roll":
					row.roll = val;
					break;
				case "name":
					row.name = val;
					break;
				case "gender":
					row.gender = normalizeGender(val);
					break;
				case "religion":
					row.religion = normalizeReligion(val);
					break;
				case "fatherName":
					row.fatherName = val;
					break;
				case "motherName":
					row.motherName = val;
					break;
				case "dob":
					row.dob = val;
					break;
				case "guardianPhone":
					row.guardianPhone = normalizePhone(val);
					break;
				case "village": row.village = val;
			}
		});
		if (!row.roll && row.name) row.roll = String(idx + 1).padStart(2, "0");
		return row;
	});
}
function detectAndMapMatrix(matrix, defaultClass) {
	if (!matrix.length) return {
		hasHeaderRow: false,
		columnMapping: [],
		dataRows: [],
		mappedRows: []
	};
	const colCount = Math.max(...matrix.map((r) => r.length));
	const headerMatches = (matrix[0] || []).map((cell) => matchHeaderToField(cell));
	const recognizedHeaders = headerMatches.filter(Boolean).length;
	const hasHeaderRow = recognizedHeaders >= 2 || colCount === 1 && recognizedHeaders === 1;
	const dataRows = hasHeaderRow ? matrix.slice(1) : matrix;
	const usedFields = /* @__PURE__ */ new Set();
	const columnMapping = Array.from({ length: colCount }, () => "ignore");
	if (hasHeaderRow) headerMatches.forEach((matched, idx) => {
		if (matched && !usedFields.has(matched)) {
			columnMapping[idx] = matched;
			usedFields.add(matched);
		}
	});
	else {
		const sampleRows = dataRows.slice(0, 12);
		for (let c = 0; c < colCount; c += 1) {
			const vals = sampleRows.map((r) => (r[c] ?? "").trim()).filter(Boolean);
			if (vals.length === 0) continue;
			if (!usedFields.has("guardianPhone") && vals.filter(looksLikePhone).length >= Math.ceil(vals.length * .5)) {
				columnMapping[c] = "guardianPhone";
				usedFields.add("guardianPhone");
			} else if (!usedFields.has("classLevel") && vals.filter(looksLikeClassValue).length >= Math.ceil(vals.length * .5)) {
				columnMapping[c] = "classLevel";
				usedFields.add("classLevel");
			} else if (!usedFields.has("gender") && vals.filter(looksLikeGender).length >= Math.ceil(vals.length * .5)) {
				columnMapping[c] = "gender";
				usedFields.add("gender");
			} else if (!usedFields.has("religion") && vals.filter(looksLikeReligion).length >= Math.ceil(vals.length * .5)) {
				columnMapping[c] = "religion";
				usedFields.add("religion");
			} else if (!usedFields.has("dob") && vals.filter(looksLikeDate).length >= Math.ceil(vals.length * .5)) {
				columnMapping[c] = "dob";
				usedFields.add("dob");
			} else if (!usedFields.has("roll") && vals.filter(looksLikeRoll).length >= Math.ceil(vals.length * .6)) {
				columnMapping[c] = "roll";
				usedFields.add("roll");
			}
		}
		const textPriority = [
			"name",
			"fatherName",
			"motherName",
			"village"
		];
		for (let c = 0; c < colCount; c += 1) {
			if (columnMapping[c] !== "ignore") continue;
			if (!dataRows.some((r) => (r[c] ?? "").trim() !== "")) continue;
			const nextField = textPriority.find((f) => !usedFields.has(f));
			if (nextField) {
				columnMapping[c] = nextField;
				usedFields.add(nextField);
			}
		}
	}
	return {
		hasHeaderRow,
		columnMapping,
		dataRows,
		mappedRows: applyColumnMappingToMatrix(dataRows, columnMapping, defaultClass)
	};
}
export { exportStudentsToExcel as a, normalizePhone as c, parseClipboardTextToMatrix as d, parseHtmlTableToMatrix as f, downloadStudentExcelTemplate as i, normalizeReligion as l, createEmptySheetRow as n, normalizeClassLevel as o, parseStudentsFromExcel as p, detectAndMapMatrix as r, normalizeGender as s, applyColumnMappingToMatrix as t, normalizeSection as u };
