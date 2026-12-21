import { CLASS_LEVELS } from '../data/curriculum';
import {
  buildDetailForSchema2026,
  CaPartKey,
  CONSOLIDATED_ANNUAL_TERM,
  EVALUATION_TERMS,
  getEvaluationSchemasForClass,
  normalizeTermName,
  SubjectEvalSchema2026,
} from '../data/evaluationSchema2026';
import {
  EvaluationRecord,
  QualityRating,
  QuestionTypeTag,
  Student,
  SubjectAssessmentDetail,
  TeacherProfile,
} from '../types';
import { getSubjectPassMarks, GradeResult, toBanglaDigit } from './bangla';
import { normalizeClassLevel, parseClipboardTextToMatrix } from './studentExcel';

export interface ExcelSubjectColumnOutput {
  schema: SubjectEvalSchema2026;
  detail: SubjectAssessmentDetail;
  isIncluded?: boolean;
  total: number;
  passed: boolean;
}

export interface ExcelStudentRowInput {
  record: EvaluationRecord;
  bySubject: ExcelSubjectColumnOutput[];
  caTotal: number;
  saTotal: number;
  grandTotal: number;
  maxTotal: number;
  percentage: number;
  failedSubjects: { name: string; obtained: number; fullMarks: number; passMarks: number }[];
  passedAllSubjects: boolean;
  nctbOverall: GradeResult;
  gpaOverall: GradeResult;
  attendancePct: number | null;
  meritRank: number;
}

export interface ParsedEvaluationImportResult {
  records: EvaluationRecord[];
  detectedClasses: string[];
  detectedTerms: string[];
  detectedSubjects: string[];
  blankSubjects: string[];
  sheetCount: number;
  warnings: string[];
}

const BN_DIGIT_MAP: Record<string, string> = {
  '০': '0',
  '১': '1',
  '২': '2',
  '৩': '3',
  '৪': '4',
  '৫': '5',
  '৬': '6',
  '৭': '7',
  '৮': '8',
  '৯': '9',
};

function bnToEnDigits(str: string): string {
  return str.replace(/[০-৯]/g, (d) => BN_DIGIT_MAP[d] || d);
}

function normalizeHeaderKey(raw: string): string {
  return bnToEnDigits(raw.normalize('NFC').trim().toLowerCase()).replace(
    /[\s_.\-:()[\]{}/\\,।|]+/g,
    ''
  );
}

export function normalizeEvaluationTerm(raw: string, fallbackTerm: string): string {
  const safeFallback =
    fallbackTerm && fallbackTerm !== CONSOLIDATED_ANNUAL_TERM
      ? normalizeTermName(fallbackTerm)
      : '৩য় প্রান্তিক';
  const cleaned = bnToEnDigits(raw.normalize('NFC').trim().toLowerCase());
  if (!cleaned) return safeFallback;

  if (
    cleaned.includes('১ম') ||
    cleaned.includes('1ম') ||
    cleaned.includes('প্রথম') ||
    cleaned.includes('1st') ||
    cleaned.includes('first') ||
    cleaned.includes('term1') ||
    cleaned.includes('term 1') ||
    cleaned === 't1' ||
    cleaned === '1'
  ) {
    return '১ম প্রান্তিক';
  }
  if (
    cleaned.includes('২য়') ||
    cleaned.includes('২য়') ||
    cleaned.includes('2য়') ||
    cleaned.includes('2য়') ||
    cleaned.includes('দ্বিতীয়') ||
    cleaned.includes('দ্বিতীয়') ||
    cleaned.includes('2nd') ||
    cleaned.includes('second') ||
    cleaned.includes('term2') ||
    cleaned.includes('term 2') ||
    cleaned === 't2' ||
    cleaned === '2'
  ) {
    return '২য় প্রান্তিক';
  }
  if (
    cleaned.includes('৩য়') ||
    cleaned.includes('৩য়') ||
    cleaned.includes('3য়') ||
    cleaned.includes('3য়') ||
    cleaned.includes('তৃতীয়') ||
    cleaned.includes('তৃতীয়') ||
    cleaned.includes('বার্ষিক') ||
    cleaned.includes('annual') ||
    cleaned.includes('final') ||
    cleaned.includes('3rd') ||
    cleaned.includes('third') ||
    cleaned.includes('term3') ||
    cleaned.includes('term 3') ||
    cleaned === 't3' ||
    cleaned === '3'
  ) {
    return '৩য় প্রান্তিক';
  }
  return safeFallback;
}

export function parseMarkNumber(val: unknown): number | null {
  if (val === undefined || val === null) return null;
  if (typeof val === 'number') {
    if (!Number.isFinite(val) || val < 0) return null;
    return Math.round(val);
  }
  const str = bnToEnDigits(String(val).normalize('NFC').trim());
  if (!str || str === '-' || str === '—' || str.toLowerCase() === 'ab' || str.toLowerCase() === 'absent') {
    return null;
  }
  const cleaned = str.replace(/[^\d.-]/g, '');
  if (!cleaned) return null;
  const num = Number(cleaned);
  if (!Number.isFinite(num) || num < 0) return null;
  return Math.round(num);
}

export function buildDetailFromCaAndSa2026(
  schema: SubjectEvalSchema2026,
  caMarks: number,
  saMarks: number
): SubjectAssessmentDetail {
  const caTarget = Math.max(0, Math.min(schema.caMax, Math.round(caMarks)));
  const saTarget =
    schema.saMax === 0 ? 0 : Math.max(0, Math.min(schema.saMax, Math.round(saMarks)));

  const caBreakdown: Record<CaPartKey, number> = {
    textbookWork: 0,
    classActivity: 0,
    comprehension: 0,
    classTest: 0,
  };

  let caAllocated = 0;
  schema.caParts.forEach((part, idx) => {
    if (idx === schema.caParts.length - 1) {
      caBreakdown[part.key] = Math.max(0, Math.min(part.max, caTarget - caAllocated));
    } else {
      const val =
        schema.caMax > 0
          ? Math.min(part.max, Math.round((part.max / schema.caMax) * caTarget))
          : 0;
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

  const saPartScores: Record<string, number> = {};
  const saSections: Partial<Record<QuestionTypeTag, number>> = {};
  if (schema.saMax > 0 && schema.saParts.length > 0) {
    let saAllocated = 0;
    schema.saParts.forEach((part, idx) => {
      const val =
        idx === schema.saParts.length - 1
          ? Math.max(0, Math.min(part.maxMarks, saTarget - saAllocated))
          : Math.min(part.maxMarks, Math.round((part.maxMarks / schema.saMax) * saTarget));
      saPartScores[part.id] = val;
      saSections[part.questionType] = (saSections[part.questionType] || 0) + val;
      saAllocated += val;
    });
  }

  const total = Object.values(caBreakdown).reduce((a, b) => a + b, 0) + saTarget;
  const pct = schema.fullMarks > 0 ? (total / schema.fullMarks) * 100 : 0;

  return {
    continuousMarks: Object.values(caBreakdown).reduce((a, b) => a + b, 0),
    caBreakdown,
    summativeMarks: saTarget,
    saSections,
    saPartScores,
    piRemark:
      pct >= 80
        ? 'অতি উত্তম পারদর্শিতা'
        : pct >= 60
        ? 'উত্তম ও সন্তোষজনক অর্জন'
        : pct >= 40
        ? 'সন্তোষজনক (মৌলিক যোগ্যতা অর্জিত)'
        : 'সহায়তা ও নিরাময়মূলক অনুশীলন প্রয়োজন',
  };
}

function normalizeRollDisplay(raw: string, fallbackIndex: number): string {
  const trimmed = raw.normalize('NFC').trim();
  if (!trimmed) return toBanglaDigit(String(fallbackIndex + 1).padStart(2, '0'));
  const en = bnToEnDigits(trimmed).replace(/[^\d]/g, '');
  if (en) {
    return toBanglaDigit(en.padStart(2, '0'));
  }
  return trimmed;
}

function getRollSortNumber(roll: string): number {
  const en = bnToEnDigits(String(roll || ''));
  const num = Number(en.replace(/[^\d]/g, ''));
  return Number.isFinite(num) && num > 0 ? num : 9999;
}

const IGNORE_MARK_COLUMN_HINTS = [
  'মেধাক্রম',
  'মেধা',
  'rank',
  'merit',
  'position',
  'গ্রেড',
  'grade',
  'gpa',
  'জিপিএ',
  'পয়েন্ট',
  'শতকরা',
  'percentage',
  'সর্বমোট',
  'grandtotal',
  'ধারাবাহিকমোট',
  'সামষ্টিকমোট',
  'ফলাফল',
  'result',
  'status',
  'ফেলকৃত',
  'failed',
  'প্রমোশন',
  'promotion',
  'উপস্থিতিরহার',
  'attendancepct',
];

const SUBJECT_HEADER_KEYWORDS: Record<string, string[]> = {
  bangla: ['বাংলা', 'আমারবাংলাবই', 'bangla', 'bengali', 'ban', 'bn'],
  english: ['ইংরেজি', 'ইংরেজী', 'englishfortoday', 'english', 'eng', 'en'],
  math: ['গণিত', 'গনিত', 'প্রাথমিকগণিত', 'অঙ্ক', 'math', 'mathematics', 'maths'],
  social_science: [
    'সামাজিকবিজ্ঞানওবিজ্ঞান',
    'সাবিওবিজ্ঞান',
    'সামাজিকবিজ্ঞান',
    'সমন্বিত',
    'socialscience',
  ],
  bgs: ['বাংলাদেশওবিশ্বপরিচয়', 'বাংলাদেশওবিশ্বপরিচয়', 'বাবিপ্র', 'বাবিপা', 'বিশ্বপরিচয়', 'সমাজ', 'bgs', 'social'],
  science: ['প্রাথমিকবিজ্ঞান', 'বিজ্ঞান', 'science', 'sci'],
  religion: [
    'ধর্মশিক্ষা',
    'ধর্মওনৈতিকশিক্ষা',
    'ধর্ম',
    'ইসলামশিক্ষা',
    'ইসলাম',
    'হিন্দু',
    'বৌদ্ধ',
    'খ্রিষ্ট',
    'খ্রিস্টান',
    'religion',
    'islam',
    'hindu',
    'buddhist',
    'christian',
    'religious',
  ],
  arts: ['শিল্পকলা', 'চারুওকারুকলা', 'চারুকারু', 'arts', 'art', 'music', 'shilpakala'],
  health: ['শারীরিকওমানসিকস্বাস্থ্যশিক্ষা', 'স্বাস্থ্যশিক্ষা', 'স্বাস্থ্য', 'শারীরিক', 'health', 'pe'],
  amar_boi: ['আমারবই', 'amarboi'],
  eso_likhte: ['এসোলিখতেশিখি', 'অনুশীলনখাতা', 'esolikhte'],
  chora_khela: ['ছড়াগল্পওখেলা', 'ছড়াওগল্প', 'ছড়াগল্প', 'ছড়া', 'chorakhela'],
};

type SubjectMarkKind = 'total' | 'ca' | 'sa';

function classifySubjectHeader(
  headerText: string,
  schemas: SubjectEvalSchema2026[]
): { schemaId: string; kind: SubjectMarkKind } | null {
  const nk = normalizeHeaderKey(headerText);
  if (!nk) return null;

  if (IGNORE_MARK_COLUMN_HINTS.some((hint) => nk.includes(normalizeHeaderKey(hint)))) {
    return null;
  }

  const rawLower = bnToEnDigits(headerText.normalize('NFC').trim().toLowerCase());
  const nkNoDigits = nk.replace(/\d+/g, '');

  let kind: SubjectMarkKind = 'total';
  if (
    nk.includes('ধারাবাহিক') ||
    nk.includes('continuous') ||
    /(^|[^a-z])ca([^a-z]|$)/.test(rawLower) ||
    nkNoDigits.endsWith('ca')
  ) {
    kind = 'ca';
  } else if (
    nk.includes('সামষ্টিক') ||
    nk.includes('summative') ||
    nk.includes('লিখিত') ||
    /(^|[^a-z])sa([^a-z]|$)/.test(rawLower) ||
    nkNoDigits.endsWith('sa')
  ) {
    kind = 'sa';
  }

  // Strip mark & split labels to compare clean subject token
  let cleanedSubjectToken = nk
    .replace(/ধারাবাহিক/g, '')
    .replace(/সামষ্টিক/g, '')
    .replace(/পূর্ণমান/g, '')
    .replace(/প্রাপ্ত/g, '')
    .replace(/নম্বর/g, '')
    .replace(/মার্কস/g, '')
    .replace(/মার্ক/g, '')
    .replace(/মোট/g, '')
    .replace(/লিখিত/g, '')
    .replace(/continuous/g, '')
    .replace(/summative/g, '')
    .replace(/total/g, '')
    .replace(/marks/g, '')
    .replace(/mark/g, '')
    .replace(/score/g, '')
    .replace(/[\d%]+/g, '');

  if (kind === 'ca') {
    cleanedSubjectToken = cleanedSubjectToken.replace(/^ca|ca$/g, '');
  } else if (kind === 'sa') {
    cleanedSubjectToken = cleanedSubjectToken.replace(/^sa|sa$/g, '');
  }

  if (!cleanedSubjectToken) return null;

  const getSchemaKeywords = (schema: SubjectEvalSchema2026) => {
    const keywords = [
      normalizeHeaderKey(schema.name),
      normalizeHeaderKey(schema.shortName),
      ...schema.legacyAliases.map(normalizeHeaderKey),
      ...(SUBJECT_HEADER_KEYWORDS[schema.id] || []).map(normalizeHeaderKey),
    ].filter(Boolean);
    return schema.id === 'social_science'
      ? [...keywords, 'বিজ্ঞান', 'science', 'sci'].map(normalizeHeaderKey)
      : keywords;
  };

  // Pass 1: Exact token match across all schemas first (prevents short tokens like 'en' matching 'science')
  for (const schema of schemas) {
    if (getSchemaKeywords(schema).some((kw) => kw && cleanedSubjectToken === kw)) {
      return { schemaId: schema.id, kind };
    }
  }

  // Pass 2: Safe substring match only for keywords of length >= 4
  for (const schema of schemas) {
    const matched = getSchemaKeywords(schema).some((kw) => {
      if (!kw || kw.length < 4) return false;
      if (cleanedSubjectToken.includes(kw)) {
        if (schema.id === 'science' && cleanedSubjectToken.includes('সামাজিক')) {
          return false;
        }
        if (schema.id === 'bangla' && cleanedSubjectToken.includes('বাংলাদেশ')) {
          return false;
        }
        return true;
      }
      return false;
    });

    if (matched) {
      return { schemaId: schema.id, kind };
    }
  }

  return null;
}

const NAME_ALIASES = [
  'শিক্ষার্থীর নাম',
  'শিক্ষার্থির নাম',
  'ছাত্র/ছাত্রীর নাম',
  'ছাত্র-ছাত্রীর নাম',
  'ছাত্রীর নাম',
  'ছাত্রের নাম',
  'নাম',
  'শিক্ষার্থী',
  'Student Name',
  "Student's Name",
  'Name of Student',
  'Full Name',
  'Name',
];

const NAME_EXCLUDE_TOKENS = ['পিতা', 'মাতা', 'father', 'mother', 'বিদ্যালয়', 'বিদ্যালয়', 'school'];

function findTextField(
  row: Record<string, unknown>,
  aliases: string[],
  excludeSubstrings: string[] = []
): string {
  const entries = Object.entries(row);
  const excludes = excludeSubstrings.map(normalizeHeaderKey).filter(Boolean);
  const isExcluded = (nk: string) => excludes.some((ex) => nk.includes(ex));

  for (const alias of aliases) {
    const target = normalizeHeaderKey(alias);
    for (const [k, v] of entries) {
      const nk = normalizeHeaderKey(k);
      if (nk === target && !isExcluded(nk) && v !== undefined && v !== null) {
        const s = String(v).trim();
        if (s !== '') return s;
      }
    }
  }
  for (const alias of aliases) {
    const target = normalizeHeaderKey(alias);
    if (target.length < 3) continue;
    for (const [k, v] of entries) {
      const nk = normalizeHeaderKey(k);
      if (!isExcluded(nk) && nk.includes(target) && v !== undefined && v !== null) {
        const s = String(v).trim();
        if (s !== '') return s;
      }
    }
  }
  return '';
}

function getNormalizedKeySet(headers: string[]): string[] {
  return headers.map(normalizeHeaderKey).filter(Boolean);
}

const EVAL_HEADER_HINT_TOKENS = [
  ...NAME_ALIASES,
  'রোল',
  'রোল নং',
  'Roll',
  'শ্রেণি',
  'শ্রেণী',
  'Class',
  'প্রান্তিক',
  'Term',
  'বাংলা',
  'Bangla',
  'ইংরেজি',
  'English',
  'গণিত',
  'Math',
  'বিজ্ঞান',
  'Science',
  'ধর্ম',
  'Religion',
  'আমার বই',
].map(normalizeHeaderKey);

function detectEvalHeaderRowIndex(matrix: unknown[][]): number {
  let bestIdx = 0;
  let bestScore = -1;
  const maxScan = Math.min(matrix.length, 15);

  for (let r = 0; r < maxScan; r += 1) {
    const row = matrix[r];
    if (!Array.isArray(row)) continue;
    let score = 0;
    for (const cell of row) {
      if (cell === undefined || cell === null) continue;
      const nk = normalizeHeaderKey(String(cell));
      if (!nk) continue;
      if (
        EVAL_HEADER_HINT_TOKENS.some(
          (hint) => hint && (nk === hint || (hint.length >= 3 && nk.includes(hint)))
        )
      ) {
        score += 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestIdx = r;
    }
  }

  return bestScore >= 2 ? bestIdx : 0;
}

function inferBannerMetadata(
  bannerRows: unknown[][],
  defaultClass: string,
  defaultTerm: string
): { classHint: string; termHint: string } {
  let classHint = defaultClass;
  let termHint = defaultTerm;

  for (const row of bannerRows) {
    if (!Array.isArray(row)) continue;
    const lineText = row.map((c) => String(c ?? '')).join(' ');
    if (!lineText.trim()) continue;

    for (const cls of CLASS_LEVELS) {
      if (lineText.includes(cls)) {
        classHint = cls;
        break;
      }
    }
    for (const term of EVALUATION_TERMS) {
      if (lineText.includes(term)) {
        termHint = term;
        break;
      }
    }
  }

  return { classHint, termHint };
}

function parseQualityRating(raw: string, fallback: QualityRating = 'ক'): QualityRating {
  const v = raw.normalize('NFC').trim().toUpperCase();
  if (v === 'খ' || v === 'B' || v === '2') return 'খ';
  if (v === 'গ' || v === 'C' || v === '3') return 'গ';
  if (v === 'ক' || v === 'A' || v === '1') return 'ক';
  return fallback;
}

function parseBooleanFlag(raw: string): boolean {
  const v = raw.normalize('NFC').trim().toLowerCase();
  return (
    v === 'হ্যাঁ' ||
    v === 'হ্যা' ||
    v === 'yes' ||
    v === 'true' ||
    v === '1' ||
    v === 'y' ||
    v.includes('বিশেষ')
  );
}

function buildRecordFromMappedRow(
  rowEntries: [string, unknown][],
  opts: {
    idPrefix: string;
    rowIndex: number;
    sheetClassHint: string;
    sheetTermHint: string;
    detectedClasses: Set<string>;
    detectedTerms: Set<string>;
    detectedSubjects: Set<string>;
    headerSubjects: Set<string>;
    warnings: string[];
  }
): EvaluationRecord | null {
  const rowObj: Record<string, unknown> = {};
  rowEntries.forEach(([k, v]) => {
    rowObj[k] = v;
  });

  const rawName = findTextField(rowObj, NAME_ALIASES, NAME_EXCLUDE_TOKENS);
  if (
    !rawName ||
    NAME_ALIASES.some((alias) => normalizeHeaderKey(alias) === normalizeHeaderKey(rawName))
  ) {
    return null;
  }
  const studentName = rawName.normalize('NFC').trim();
  // Skip summary/total/full-marks rows that are not students
  const nkName = normalizeHeaderKey(studentName);
  const skipRowNames = [
    'মোট',
    'গড়',
    'পূর্ণমান',
    'পাসনম্বর',
    'পাসমার্ক',
    'পাসমার্কস',
    'মোটনম্বর',
    'সর্বমোট',
    'total',
    'average',
    'fullmarks',
    'passmarks',
    'maxmarks',
  ].map(normalizeHeaderKey);
  if (skipRowNames.includes(nkName)) {
    return null;
  }

  const rawClass = findTextField(rowObj, ['শ্রেণি', 'শ্রেণী', 'Class', 'Class Level', 'Class Name']);
  const classLevel = rawClass
    ? normalizeClassLevel(rawClass, opts.sheetClassHint)
    : opts.sheetClassHint;

  const rawTerm = findTextField(rowObj, ['প্রান্তিক', 'মূল্যায়ন প্রান্তিক', 'পরীক্ষা', 'Term', 'Exam']);
  const term = rawTerm
    ? normalizeEvaluationTerm(rawTerm, opts.sheetTermHint)
    : opts.sheetTermHint;

  const rawRoll = findTextField(rowObj, [
    'রোল',
    'রোল নং',
    'রোল নম্বর',
    'Roll',
    'Roll No',
    'Roll Number',
    'ক্রমিক',
    'SL',
  ]);
  const roll = normalizeRollDisplay(rawRoll, opts.rowIndex);

  const schemas = getEvaluationSchemasForClass(classLevel);
  const subjectInputs = new Map<string, { ca?: number; sa?: number; total?: number }>();

  for (const [colHeader, rawVal] of rowEntries) {
    const matched = classifySubjectHeader(colHeader, schemas);
    if (!matched) continue;
    const matchedSchema = schemas.find((s) => s.id === matched.schemaId);
    if (matchedSchema) {
      opts.headerSubjects.add(matchedSchema.shortName);
    }
    const markVal = parseMarkNumber(rawVal);
    if (markVal === null) continue;

    const current = subjectInputs.get(matched.schemaId) || {};
    if (matched.kind === 'ca') {
      current.ca = markVal;
    } else if (matched.kind === 'sa') {
      current.sa = markVal;
    } else {
      current.total = markVal;
    }
    subjectInputs.set(matched.schemaId, current);
  }

  const subjectDetails: Record<string, SubjectAssessmentDetail> = {};
  const legacyMarks: {
    bangla: number;
    english: number;
    math: number;
    science: number;
    bgs: number;
    religion: number;
  } = {
    bangla: 0,
    english: 0,
    math: 0,
    science: 0,
    bgs: 0,
    religion: 0,
  };

  schemas.forEach((schema) => {
    const input = subjectInputs.get(schema.id);

    if (input && (input.ca !== undefined || input.sa !== undefined)) {
      const caVal = input.ca ?? 0;
      const saVal = input.sa ?? 0;
      if (caVal > schema.caMax || saVal > schema.saMax) {
        opts.warnings.push(
          `${studentName} (${schema.shortName}): নির্ধারিত সীমার অতিরিক্ত নম্বর স্বয়ংক্রিয়ভাবে পূর্ণমানের মধ্যে সমন্বয় করা হয়েছে।`
        );
      }
      const detail = buildDetailFromCaAndSa2026(schema, caVal, saVal);
      subjectDetails[schema.name] = detail;
      opts.detectedSubjects.add(schema.shortName);
      if (schema.legacyField) {
        legacyMarks[schema.legacyField] = detail.continuousMarks + detail.summativeMarks;
      }
    } else if (input && input.total !== undefined) {
      if (input.total > schema.fullMarks) {
        opts.warnings.push(
          `${studentName} (${schema.shortName}): ${toBanglaDigit(input.total)} নম্বর পূর্ণমান ${toBanglaDigit(schema.fullMarks)}-এর বেশি হওয়ায় সীমাবদ্ধ করা হয়েছে।`
        );
      }
      const detail = buildDetailForSchema2026(schema, input.total);
      subjectDetails[schema.name] = detail;
      opts.detectedSubjects.add(schema.shortName);
      if (schema.legacyField) {
        legacyMarks[schema.legacyField] = detail.continuousMarks + detail.summativeMarks;
      }
    }
    // Subjects with missing columns or blank cells are intentionally omitted so they are excluded from results.
  });

  const attRaw = findTextField(rowObj, ['উপস্থিতি (দিন)', 'উপস্থিতি', 'উপস্থিত দিন', 'Attendance Days', 'Attendance']);
  const workRaw = findTextField(rowObj, ['কার্যদিবস', 'মোট কার্যদিবস', 'Working Days', 'Total Working Days']);
  const parsedAtt = parseMarkNumber(attRaw);
  const parsedWork = parseMarkNumber(workRaw);

  const totalWorkingDays = parsedWork !== null && parsedWork > 0 ? parsedWork : 200;
  const attendanceDays =
    parsedAtt !== null
      ? Math.min(totalWorkingDays, Math.max(0, parsedAtt))
      : Math.min(totalWorkingDays, 175);

  const specialRaw = findTextField(rowObj, ['বিশেষ চাহিদা', 'বিশেষ চাহিদাসম্পন্ন', 'Special Needs', 'Special']);
  const isSpecialNeeds = specialRaw ? parseBooleanFlag(specialRaw) : false;

  const activity = parseQualityRating(findTextField(rowObj, ['সক্রিয়তা', 'শ্রেণি সক্রিয়তা', 'Activity']), 'ক');
  const discipline = parseQualityRating(findTextField(rowObj, ['শৃঙ্খলা', 'Discipline']), 'ক');
  const behavior = parseQualityRating(findTextField(rowObj, ['আচরণ', 'Behavior']), 'ক');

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
    personalQualities: { activity, discipline, behavior },
    subjectDetails,
    onlyEnteredSubjects: true,
  };
}

export async function parseEvaluationResultsFromExcel(
  file: File,
  options: { fallbackClass: string; fallbackTerm: string }
): Promise<ParsedEvaluationImportResult> {
  const XLSX = await import('xlsx');
  const buffer = await file.arrayBuffer();
  const workbook = XLSX.read(buffer, { type: 'array', cellDates: false });

  const defaultClass = CLASS_LEVELS.includes(options.fallbackClass)
    ? options.fallbackClass
    : 'পঞ্চম শ্রেণি';
  const defaultTerm = normalizeEvaluationTerm(options.fallbackTerm, '৩য় প্রান্তিক');

  const records: EvaluationRecord[] = [];
  const detectedClasses = new Set<string>();
  const detectedTerms = new Set<string>();
  const detectedSubjects = new Set<string>();
  const headerSubjects = new Set<string>();
  const warnings: string[] = [];
  const batchStamp = Date.now();

  const nonGuideSheetNames = workbook.SheetNames.filter((name) => {
    const trimmed = name.trim();
    return trimmed !== 'নির্দেশিকা' && trimmed !== 'সারসংক্ষেপ' && trimmed.toLowerCase() !== 'guideline';
  });
  const targetSheets = nonGuideSheetNames.length > 0 ? nonGuideSheetNames : workbook.SheetNames;

  for (let sIdx = 0; sIdx < targetSheets.length; sIdx += 1) {
    const sheetName = targetSheets[sIdx];
    const sheet = workbook.Sheets[sheetName];
    if (!sheet) continue;

    const matrix = XLSX.utils.sheet_to_json<unknown[]>(sheet, {
      header: 1,
      defval: '',
      raw: true,
    });
    if (!matrix.length) continue;

    const headerIdx = detectEvalHeaderRowIndex(matrix);
    const sheetTitleClassHint = normalizeClassLevel(sheetName, defaultClass);
    const bannerMeta = inferBannerMetadata(
      matrix.slice(0, headerIdx),
      sheetTitleClassHint,
      defaultTerm
    );

    const headerRow = (matrix[headerIdx] || []).map((cell, cIdx) => {
      const text = String(cell ?? '').trim();
      return text || `col_${cIdx}`;
    });

    for (let r = headerIdx + 1; r < matrix.length; r += 1) {
      const cells = matrix[r];
      if (!Array.isArray(cells)) continue;
      if (!cells.some((c) => String(c ?? '').trim() !== '')) continue;

      const entries: [string, unknown][] = headerRow.map((colName, cIdx) => [
        colName,
        cells[cIdx] ?? '',
      ]);

      const rec = buildRecordFromMappedRow(entries, {
        idPrefix: `ev-xl-${batchStamp}-${sIdx}`,
        rowIndex: r - headerIdx,
        sheetClassHint: bannerMeta.classHint,
        sheetTermHint: bannerMeta.termHint,
        detectedClasses,
        detectedTerms,
        detectedSubjects,
        headerSubjects,
        warnings,
      });

      if (rec) {
        records.push(rec);
      }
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
    warnings: Array.from(new Set(warnings)).slice(0, 12),
  };
}

export function parseEvaluationResultsFromText(
  rawText: string,
  options: { fallbackClass: string; fallbackTerm: string }
): ParsedEvaluationImportResult {
  const matrix = parseClipboardTextToMatrix(rawText);
  const defaultClass = CLASS_LEVELS.includes(options.fallbackClass)
    ? options.fallbackClass
    : 'পঞ্চম শ্রেণি';
  const defaultTerm = normalizeEvaluationTerm(options.fallbackTerm, '৩য় প্রান্তিক');

  if (!matrix.length) {
    return {
      records: [],
      detectedClasses: [],
      detectedTerms: [],
      detectedSubjects: [],
      blankSubjects: [],
      sheetCount: 1,
      warnings: [],
    };
  }

  const headerIdx = detectEvalHeaderRowIndex(matrix);
  const firstRowHeaders = getNormalizedKeySet(matrix[headerIdx] || []);
  const schemas = getEvaluationSchemasForClass(defaultClass);
  const hasExplicitHeader =
    firstRowHeaders.some((nk) => NAME_ALIASES.some((a) => nk.includes(normalizeHeaderKey(a)))) ||
    (matrix[headerIdx] || []).some((cell) => classifySubjectHeader(cell, schemas) !== null);

  let headers: string[];
  let dataStartIdx: number;

  if (hasExplicitHeader) {
    headers = (matrix[headerIdx] || []).map((c, idx) => c.trim() || `col_${idx}`);
    dataStartIdx = headerIdx + 1;
  } else {
    // Headerless paste: assume [রোল, শিক্ষার্থীর নাম, ...subjects in schema order]
    headers = ['রোল', 'শিক্ষার্থীর নাম', ...schemas.map((s) => s.name)];
    dataStartIdx = 0;
  }

  const records: EvaluationRecord[] = [];
  const detectedClasses = new Set<string>();
  const detectedTerms = new Set<string>();
  const detectedSubjects = new Set<string>();
  const headerSubjects = new Set<string>();
  const warnings: string[] = [];
  const batchStamp = Date.now();

  for (let r = dataStartIdx; r < matrix.length; r += 1) {
    const cells = matrix[r];
    if (!cells || !cells.some((c) => c.trim() !== '')) continue;

    // If first column looks like a name and second looks numeric when headerless:
    let adjustedCells = cells;
    if (
      !hasExplicitHeader &&
      cells.length >= 2 &&
      parseMarkNumber(cells[0]) === null &&
      parseMarkNumber(cells[1]) !== null
    ) {
      adjustedCells = [String(r + 1), ...cells];
    }

    const entries: [string, unknown][] = headers.map((colName, cIdx) => [
      colName,
      adjustedCells[cIdx] ?? '',
    ]);

    const rec = buildRecordFromMappedRow(entries, {
      idPrefix: `ev-paste-${batchStamp}`,
      rowIndex: r - dataStartIdx,
      sheetClassHint: defaultClass,
      sheetTermHint: defaultTerm,
      detectedClasses,
      detectedTerms,
      detectedSubjects,
      headerSubjects,
      warnings,
    });
    if (rec) {
      records.push(rec);
    }
  }

  const blankSubjects = Array.from(headerSubjects).filter((s) => !detectedSubjects.has(s));

  return {
    records,
    detectedClasses: Array.from(detectedClasses),
    detectedTerms: Array.from(detectedTerms),
    detectedSubjects: Array.from(detectedSubjects),
    blankSubjects,
    sheetCount: 1,
    warnings: Array.from(new Set(warnings)).slice(0, 12),
  };
}

export async function downloadEvaluationExcelTemplate({
  classLevel,
  term,
  existingStudents,
  existingRows,
}: {
  classLevel: string;
  term: string;
  existingStudents: Student[];
  existingRows: ExcelStudentRowInput[];
}): Promise<void> {
  const XLSX = await import('xlsx');
  const resolvedClass = CLASS_LEVELS.includes(classLevel) ? classLevel : 'পঞ্চম শ্রেণি';
  const resolvedTerm = normalizeEvaluationTerm(term, '৩য় প্রান্তিক');
  const schemas = getEvaluationSchemasForClass(resolvedClass);

  const headers: string[] = [
    'শ্রেণি',
    'প্রান্তিক',
    'রোল',
    'শিক্ষার্থীর নাম',
    ...schemas.map((s) => `${s.name} (${toBanglaDigit(s.fullMarks)})`),
    'উপস্থিতি (দিন)',
    'কার্যদিবস',
    'বিশেষ চাহিদা (হ্যাঁ/না)',
  ];

  const rows: Record<string, string | number>[] = [];

  if (existingRows.length > 0) {
    existingRows.forEach((er) => {
      const obj: Record<string, string | number> = {
        শ্রেণি: er.record.classLevel,
        প্রান্তিক: resolvedTerm,
        রোল: er.record.roll,
        'শিক্ষার্থীর নাম': er.record.studentName,
      };
      er.bySubject.forEach((sub) => {
        obj[`${sub.schema.name} (${toBanglaDigit(sub.schema.fullMarks)})`] =
          sub.isIncluded === false ? '' : sub.total;
      });
      obj['উপস্থিতি (দিন)'] = Number(er.record.attendanceDays ?? 175);
      obj['কার্যদিবস'] = Number(er.record.totalWorkingDays ?? 200);
      obj['বিশেষ চাহিদা (হ্যাঁ/না)'] = er.record.isSpecialNeeds ? 'হ্যাঁ' : 'না';
      rows.push(obj);
    });
  } else {
    const classStudents = existingStudents
      .filter((s) => normalizeClassLevel(s.classLevel || '', resolvedClass) === resolvedClass)
      .sort((a, b) => getRollSortNumber(a.roll) - getRollSortNumber(b.roll));

    if (classStudents.length > 0) {
      classStudents.forEach((st) => {
        const obj: Record<string, string | number> = {
          শ্রেণি: resolvedClass,
          প্রান্তিক: resolvedTerm,
          রোল: st.roll,
          'শিক্ষার্থীর নাম': st.name,
        };
        schemas.forEach((s) => {
          obj[`${s.name} (${toBanglaDigit(s.fullMarks)})`] = '';
        });
        obj['উপস্থিতি (দিন)'] = 180;
        obj['কার্যদিবস'] = 200;
        obj['বিশেষ চাহিদা (হ্যাঁ/না)'] = 'না';
        rows.push(obj);
      });
    } else {
      const samples = [
        { roll: '০১', name: 'নমুনা শিক্ষার্থী ১', pct: 0.85 },
        { roll: '০২', name: 'নমুনা শিক্ষার্থী ২', pct: 0.72 },
        { roll: '০৩', name: 'নমুনা শিক্ষার্থী ৩', pct: 0.64 },
      ];
      samples.forEach((sm) => {
        const obj: Record<string, string | number> = {
          শ্রেণি: resolvedClass,
          প্রান্তিক: resolvedTerm,
          রোল: sm.roll,
          'শিক্ষার্থীর নাম': sm.name,
        };
        schemas.forEach((s) => {
          obj[`${s.name} (${toBanglaDigit(s.fullMarks)})`] = Math.round(s.fullMarks * sm.pct);
        });
        obj['উপস্থিতি (দিন)'] = 180;
        obj['কার্যদিবস'] = 200;
        obj['বিশেষ চাহিদা (হ্যাঁ/না)'] = 'না';
        rows.push(obj);
      });
    }
  }

  const ws = XLSX.utils.json_to_sheet(rows, { header: headers });
  ws['!cols'] = [
    { wch: 16 },
    { wch: 14 },
    { wch: 8 },
    { wch: 24 },
    ...schemas.map(() => ({ wch: 18 })),
    { wch: 14 },
    { wch: 12 },
    { wch: 18 },
  ];

  const guideRows = [
    {
      'বিষয় / ধাপ': '১. নম্বর এন্ট্রি পদ্ধতি',
      নির্দেশনা:
        'প্রতিটি বিষয়ের কলামে শুধুমাত্র মোট প্রাপ্ত নম্বর (যেমন 85 বা ৮৫) লিখুন। অ্যাপ স্বয়ংক্রিয়ভাবে NCTB ২০২৬ নিয়ম অনুযায়ী ধারাবাহিক ও সামষ্টিক অংশ বিভাজন করে নিবে।',
    },
    {
      'বিষয় / ধাপ': '২. আলাদা ধারাবাহিক ও সামষ্টিক',
      নির্দেশনা:
        'চাইলে আপনি "বাংলা (ধারাবাহিক)" ও "বাংলা (সামষ্টিক)" নামে দুটি আলাদা কলামও ব্যবহার করতে পারেন; অ্যাপ উভয় কলাম চিনে নিবে।',
    },
    {
      'বিষয় / ধাপ': '৩. বাংলা বা ইংরেজি সংখ্যা',
      নির্দেশনা: '০-৯ বাংলা সংখ্যা অথবা 0-9 ইংরেজি সংখ্যা — যেকোনোভাবেই নম্বর লেখা যাবে।',
    },
    {
      'বিষয় / ধাপ': '৪. পাশ মার্কস নিয়ম (NCTB ২০২৬)',
      নির্দেশনা:
        'সাধারণ শিক্ষার্থীর জন্য বিষয়ভিত্তিক ৪০% (১০০-তে ৪০, ৫০-এ ২০) এবং বিশেষ চাহিদাসম্পন্ন শিক্ষার্থীর জন্য ৩৩%।',
    },
    {
      'বিষয় / ধাপ': '৫. শ্রেণি ও প্রান্তিক',
      নির্দেশনা:
        `এই ফরম্যাটটি "${resolvedClass}" ও "${resolvedTerm}"-এর জন্য তৈরি। প্রয়োজনে "প্রান্তিক" কলামে ১ম/২য়/৩য় প্রান্তিক পরিবর্তন করে আপলোড করতে পারবেন।`,
    },
    {
      'বিষয় / ধাপ': '৬. ফাঁকা বিষয় বাদ থাকবে',
      নির্দেশনা:
        'কেবল যে বিষয়গুলোর কলামে নম্বর লেখা থাকবে, সেগুলোর উপরই রেজাল্ট (পূর্ণমান, শতকরা, গ্রেড ও পাস-ফেল) হিসাব হবে। কলাম না থাকলে বা মার্ক ফাঁকা রাখলে তা ধরা হবে না (০ নম্বর লিখলে তবেই ০ ধরা হবে)।',
    },
  ];
  const guideWs = XLSX.utils.json_to_sheet(guideRows);
  guideWs['!cols'] = [{ wch: 28 }, { wch: 85 }];

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'রেজাল্ট এন্ট্রি');
  XLSX.utils.book_append_sheet(wb, guideWs, 'নির্দেশিকা');

  const safeClass = resolvedClass.replace(/\s+/g, '-');
  const safeTerm = resolvedTerm.replace(/\s+/g, '-');
  const arrayBuf = XLSX.write(wb, { bookType: 'xlsx', type: 'array' }) as ArrayBuffer;
  const { saveBlobToDevice } = await import('./deviceDownload');
  await saveBlobToDevice(
    new Blob([arrayBuf], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    }),
    `result-template-${safeClass}-${safeTerm}.xlsx`,
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  );
}

export async function exportEvaluationResultsToExcel({
  rows,
  schemas,
  classLevel,
  term,
  profile,
}: {
  rows: ExcelStudentRowInput[];
  schemas: SubjectEvalSchema2026[];
  classLevel: string;
  term: string;
  profile: TeacherProfile;
}): Promise<void> {
  const XLSX = await import('xlsx');

  const dataRows = rows.map((row) => {
    const obj: Record<string, string | number> = {
      মেধাক্রম: row.meritRank > 0 ? toBanglaDigit(row.meritRank) : '—',
      রোল: row.record.roll,
      'শিক্ষার্থীর নাম': row.record.studentName,
      শ্রেণি: row.record.classLevel,
      প্রান্তিক: term,
    };

    schemas.forEach((schema) => {
      const sub = row.bySubject.find((s) => s.schema.id === schema.id);
      const included = Boolean(sub) && sub!.isIncluded !== false;
      obj[`${schema.shortName} (ধারাবাহিক)`] = included ? sub!.detail.continuousMarks : '';
      if (schema.saMax > 0) {
        obj[`${schema.shortName} (সামষ্টিক)`] = included ? sub!.detail.summativeMarks : '';
      }
      obj[`${schema.shortName} (মোট)`] = included ? sub!.total : '';
    });

    obj['ধারাবাহিক মোট'] = row.maxTotal > 0 ? row.caTotal : '';
    obj['সামষ্টিক মোট'] = row.maxTotal > 0 ? row.saTotal : '';
    obj['সর্বমোট প্রাপ্ত'] = row.maxTotal > 0 ? row.grandTotal : '';
    obj['পূর্ণমান'] = row.maxTotal > 0 ? row.maxTotal : '';
    obj['শতকরা (%)'] = row.maxTotal > 0 ? Number(row.percentage.toFixed(1)) : '';
    obj['NCTB গ্রেড'] = row.nctbOverall.grade;
    obj['GPA গ্রেড'] = row.gpaOverall.grade;
    obj['GPA পয়েন্ট'] = row.gpaOverall.gpa;
    obj['ফলাফল'] =
      row.maxTotal === 0 ? 'নম্বর নেই' : row.passedAllSubjects ? 'উত্তীর্ণ' : 'সহায়তা প্রয়োজন';
    obj['ফেলকৃত বিষয়'] =
      row.failedSubjects.length > 0
        ? row.failedSubjects.map((f) => `${f.name} (${toBanglaDigit(f.obtained)})`).join(', ')
        : '—';
    obj['উপস্থিতি (%)'] = row.attendancePct !== null ? row.attendancePct : '—';
    obj['প্রমোশন অবস্থা'] =
      row.record.promotionStatus === 'promoted'
        ? `প্রমোটেড → ${row.record.promotedToClass || ''}`
        : row.record.promotionStatus === 'conditional_promoted'
        ? `শর্তসাপেক্ষ প্রমোটেড → ${row.record.promotedToClass || ''}`
        : row.record.promotionStatus === 'retained'
        ? 'পুনঃপঠন'
        : '—';

    return obj;
  });

  const headers: string[] = [
    'মেধাক্রম',
    'রোল',
    'শিক্ষার্থীর নাম',
    'শ্রেণি',
    'প্রান্তিক',
    ...schemas.flatMap((s) =>
      s.saMax > 0
        ? [`${s.shortName} (ধারাবাহিক)`, `${s.shortName} (সামষ্টিক)`, `${s.shortName} (মোট)`]
        : [`${s.shortName} (ধারাবাহিক)`, `${s.shortName} (মোট)`]
    ),
    'ধারাবাহিক মোট',
    'সামষ্টিক মোট',
    'সর্বমোট প্রাপ্ত',
    'পূর্ণমান',
    'শতকরা (%)',
    'NCTB গ্রেড',
    'GPA গ্রেড',
    'GPA পয়েন্ট',
    'ফলাফল',
    'ফেলকৃত বিষয়',
    'উপস্থিতি (%)',
    'প্রমোশন অবস্থা',
  ];

  // Build AOA so we can include clean school letterhead banner at top + data below
  const aoa: (string | number)[][] = [
    [profile.school || 'সরকারি প্রাথমিক বিদ্যালয়'],
    [
      `${profile.villagePost ? profile.villagePost + ', ' : ''}${profile.upazila || ''}, ${
        profile.district || ''
      }`.replace(/^,\s*|,\s*$/g, ''),
    ],
    [`মূল্যায়ন ফলাফল বিবরণী (Tabulation Sheet) — শ্রেণি: ${classLevel} · প্রান্তিক: ${term}`],
    [],
    headers,
    ...dataRows.map((rowObj) => headers.map((h) => rowObj[h] ?? '')),
  ];

  const ws = XLSX.utils.aoa_to_sheet(aoa);
  ws['!merges'] = [
    { s: { r: 0, c: 0 }, e: { r: 0, c: Math.min(10, headers.length - 1) } },
    { s: { r: 1, c: 0 }, e: { r: 1, c: Math.min(10, headers.length - 1) } },
    { s: { r: 2, c: 0 }, e: { r: 2, c: Math.min(10, headers.length - 1) } },
  ];
  ws['!cols'] = headers.map((h) => {
    if (h === 'শিক্ষার্থীর নাম') return { wch: 24 };
    if (h === 'ফেলকৃত বিষয়' || h === 'প্রমোশন অবস্থা') return { wch: 22 };
    if (h === 'মেধাক্রম' || h === 'রোল') return { wch: 9 };
    return { wch: 15 };
  });

  // Summary Sheet (সারসংক্ষেপ)
  const totalCount = rows.filter((r) => r.maxTotal > 0).length;
  const passCount = rows.filter((r) => r.maxTotal > 0 && r.passedAllSubjects).length;
  const failCount = totalCount - passCount;
  const highestRow = rows.find((r) => r.maxTotal > 0);

  const subjectSummaryRows = schemas.map((schema) => {
    const subRows = rows
      .map((r) => r.bySubject.find((s) => s.schema.id === schema.id))
      .filter((s): s is ExcelSubjectColumnOutput => s !== undefined && s.isIncluded !== false);
    const subPassCount = subRows.filter((s) => s.passed).length;
    const avg =
      subRows.length > 0
        ? Math.round((subRows.reduce((acc, s) => acc + s.total, 0) / subRows.length) * 10) / 10
        : 0;
    const passMin = getSubjectPassMarks(schema.fullMarks, false);
    return {
      বিষয়: schema.name,
      পূর্ণমান: schema.fullMarks,
      'পাস নম্বর (৪০%)': passMin,
      'উত্তীর্ণ শিক্ষার্থী': subPassCount,
      'সহায়তা প্রয়োজন': subRows.length - subPassCount,
      'গড় নম্বর': avg,
    };
  });

  const summaryAoa: (string | number)[][] = [
    ['শ্রেণি ফলাফল সারসংক্ষেপ', `${classLevel} — ${term}`],
    ['মোট মূল্যায়িত শিক্ষার্থী', totalCount],
    ['সকল বিষয়ে উত্তীর্ণ', passCount],
    ['ফেলকৃত বিষয় আছে', failCount],
    ['পাসের হার (%)', totalCount > 0 ? Math.round((passCount / totalCount) * 1000) / 10 : 0],
    [
      'সর্বোচ্চ নম্বরপ্রাপ্ত',
      highestRow
        ? `${highestRow.record.studentName} (রোল ${highestRow.record.roll}) — ${highestRow.grandTotal}/${highestRow.maxTotal}`
        : '—',
    ],
    [],
    ['বিষয়ভিত্তিক পরিসংখ্যান'],
    ['বিষয়', 'পূর্ণমান', 'পাস নম্বর (৪০%)', 'উত্তীর্ণ শিক্ষার্থী', 'সহায়তা প্রয়োজন', 'গড় নম্বর'],
    ...subjectSummaryRows.map((s) => [
      s.বিষয়,
      s.পূর্ণমান,
      s['পাস নম্বর (৪০%)'],
      s['উত্তীর্ণ শিক্ষার্থী'],
      s['সহায়তা প্রয়োজন'],
      s['গড় নম্বর'],
    ]),
  ];

  const summaryWs = XLSX.utils.aoa_to_sheet(summaryAoa);
  summaryWs['!cols'] = [
    { wch: 30 },
    { wch: 24 },
    { wch: 18 },
    { wch: 18 },
    { wch: 18 },
    { wch: 14 },
  ];

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'ফলাফল শিট');
  XLSX.utils.book_append_sheet(wb, summaryWs, 'সারসংক্ষেপ');

  const safeClass = classLevel.replace(/\s+/g, '-');
  const safeTerm = term.replace(/\s+/g, '-');
  const arrayBuf = XLSX.write(wb, { bookType: 'xlsx', type: 'array' }) as ArrayBuffer;
  const { saveBlobToDevice } = await import('./deviceDownload');
  await saveBlobToDevice(
    new Blob([arrayBuf], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    }),
    `result-sheet-${safeClass}-${safeTerm}.xlsx`,
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  );
}
