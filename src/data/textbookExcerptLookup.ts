import { LessonPlanItem } from '../types';
import { TextbookUnitPassage } from './textbookContentTypes';
import { TEXTBOOK_EXCERPTS_BANGLA_PP_TO_2 } from './textbookExcerptsBanglaPPto2';
import { TEXTBOOK_EXCERPTS_BANGLA_3_TO_5 } from './textbookExcerptsBangla3to5';
import { TEXTBOOK_EXCERPTS_ENGLISH_MATH } from './textbookExcerptsEnglishMath';
import { TEXTBOOK_EXCERPTS_SCIENCE_BGS_OTHER } from './textbookExcerptsScienceBgsOther';

export const ALL_TEXTBOOK_UNIT_PASSAGES: TextbookUnitPassage[] = [
  ...TEXTBOOK_EXCERPTS_BANGLA_PP_TO_2,
  ...TEXTBOOK_EXCERPTS_BANGLA_3_TO_5,
  ...TEXTBOOK_EXCERPTS_ENGLISH_MATH,
  ...TEXTBOOK_EXCERPTS_SCIENCE_BGS_OTHER,
];

const BN_DIGITS: Record<string, string> = {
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

function parsePartNumber(lessonTitle: string): number {
  const m = lessonTitle.match(/পর্ব-([০-৯0-9]+)/);
  if (!m) return 1;
  const ascii = m[1].replace(/[০-৯]/g, (d) => BN_DIGITS[d] ?? d);
  const n = Number(ascii);
  return Number.isFinite(n) && n >= 1 ? n : 1;
}

function normalizeSubjectForLookup(subject: string): string {
  if (subject.includes('ইসলাম')) return 'ইসলাম শিক্ষা';
  if (subject.includes('হিন্দু')) return 'হিন্দুধর্ম শিক্ষা';
  if (subject.includes('বৌদ্ধ')) return 'বৌদ্ধধর্ম শিক্ষা';
  if (subject.includes('খ্রিষ্ট')) return 'খ্রিষ্টধর্ম শিক্ষা';
  if (subject.includes('শারীরিক')) return 'শারীরিক ও মানসিক স্বাস্থ্য শিক্ষা';
  if (subject.includes('শিল্পকলা')) return 'শিল্পকলা';
  return subject;
}

export interface ResolvedTextbookMatch {
  passage: TextbookUnitPassage | null;
  bookUnits: TextbookUnitPassage[];
}

export function resolveTextbookExcerpt(plan: LessonPlanItem): ResolvedTextbookMatch {
  const normSub = normalizeSubjectForLookup(plan.subject);

  // Exact class + subject pool first; then cross-class ('*') pool for religion/health/art
  let pool = ALL_TEXTBOOK_UNIT_PASSAGES.filter(
    (p) => p.classLevel === plan.classLevel && p.subject === normSub
  );

  if (pool.length === 0) {
    pool = ALL_TEXTBOOK_UNIT_PASSAGES.filter(
      (p) => p.classLevel === '*' && p.subject === normSub
    );
  }

  // Fallback for combined/alias subject names
  if (pool.length === 0 && plan.subject.includes('ধর্ম')) {
    pool = ALL_TEXTBOOK_UNIT_PASSAGES.filter((p) => p.subject === 'ইসলাম শিক্ষা');
  }
  if (pool.length === 0) {
    pool = ALL_TEXTBOOK_UNIT_PASSAGES.filter(
      (p) => p.classLevel === plan.classLevel
    );
  }

  if (pool.length === 0) {
    return { passage: null, bookUnits: [] };
  }

  const hay = `${plan.chapter} ${plan.lessonTitle} ${plan.learningOutcomes.join(' ')}`.toLowerCase();

  const scored = pool.map((unit, idx) => {
    let score = 0;
    for (const kw of unit.matchKeywords) {
      const k = kw.toLowerCase();
      if (hay.includes(k)) {
        score += k.length >= 5 ? 6 : 4;
      }
    }
    if (hay.includes(unit.subSectionTitle.toLowerCase())) score += 8;
    if (hay.includes(unit.pageRange.toLowerCase())) score += 5;

    // Term heuristic fallback for পুনরালোচনা / প্রান্তিক সিলেবাস sessions
    if (plan.term === '১ম প্রান্তিক' && idx === 0) score += 2;
    if (plan.term === '২য় প্রান্তিক' && idx === Math.floor(pool.length / 2)) score += 2;
    if (plan.term === '৩য় প্রান্তিক' && idx === pool.length - 1) score += 2;

    return { unit, score, idx };
  });

  scored.sort((a, b) => b.score - a.score || a.idx - b.idx);

  const topScore = scored[0].score;
  const topTied = scored.filter((s) => s.score === topScore);

  let chosen = scored[0].unit;
  if (topTied.length > 1) {
    const partNum = parsePartNumber(plan.lessonTitle);
    chosen = topTied[(partNum - 1) % topTied.length].unit;
  }

  return {
    passage: chosen,
    bookUnits: pool,
  };
}
