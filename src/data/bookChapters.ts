import { CURATED_ANNUAL_CHAPTER_PLANS } from './annualLessonPlans';
import {
  ANNUAL_PLAN_CLASSES,
  ANNUAL_PLAN_SUBJECTS_BY_CLASS,
  buildDateWiseSchedule,
} from './dateWiseAnnualPlans2026';
import { NCTB_LIBRARY, NctbBookEntry, NctbPart } from './nctbLibrary';
import { LessonPlanItem } from '../types';

export interface BookChapterItem {
  id: string;
  bookId: string;
  chapterNumber: number;
  title: string;
  termLabel: '১ম প্রান্তিক' | '২য় প্রান্তিক' | '৩য় প্রান্তিক';
  termWindow: string;
  duration: string;
  bookSummary: string;
  learningOutcomes: string[];
  warmUp: string;
  teacherGuideSteps: string[];
  teachingMaterials: string[];
  evaluationPoints: string[];
  homework: string;
}

export interface ChapterOrganizedBook {
  entry: NctbBookEntry;
  chapters: BookChapterItem[];
}

const NCTB_TEXTBOOK_PORTAL =
  'https://nctb.portal.gov.bd/site/page/4134572c-d370-4895-b9c6-771f662b4b5f';

function normalizeText(str: string): string {
  return str
    .replace(/অধ্যায়\s*[০-৯0-9]+[:ঃ।\-\s]*/gi, '')
    .replace(/পাঠ\s*[০-৯0-9–\-]+[:ঃ।\-\s]*/gi, '')
    .replace(/Unit\s*[0-9–\-]+[:ঃ।\-\s]*/gi, '')
    .replace(/[()[\].,।:ঃ\-–]/g, ' ')
    .trim()
    .toLowerCase();
}

function matchLessonPlan(
  chapterTitle: string,
  plans: LessonPlanItem[],
  partIndex: number
): LessonPlanItem | undefined {
  if (plans.length === 0) return undefined;
  const cleanChapter = normalizeText(chapterTitle);
  const words = cleanChapter.split(/\s+/).filter((w) => w.length >= 2);

  let bestMatch: LessonPlanItem | undefined;
  let bestScore = 0;

  for (const plan of plans) {
    const planText = normalizeText(`${plan.chapter} ${plan.lessonTitle}`);
    let score = 0;
    for (const w of words) {
      if (planText.includes(w)) {
        score += w.length;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = plan;
    }
  }

  if (bestMatch && bestScore >= 4) return bestMatch;

  const termName =
    partIndex === 0 ? '১ম প্রান্তিক' : partIndex === 1 ? '২য় প্রান্তিক' : '৩য় প্রান্তিক';
  const termPlans = plans.filter((p) => p.term === termName);
  return termPlans[0];
}

function deriveTermLabel(partNumber: 1 | 2 | 3): '১ম প্রান্তিক' | '২য় প্রান্তিক' | '৩য় প্রান্তিক' {
  if (partNumber === 1) return '১ম প্রান্তিক';
  if (partNumber === 2) return '২য় প্রান্তিক';
  return '৩য় প্রান্তিক';
}

export function buildChaptersForBook(entry: NctbBookEntry): BookChapterItem[] {
  const subjectPlans = CURATED_ANNUAL_CHAPTER_PLANS.filter(
    (p) => p.classLevel === entry.classLevel && p.subject === entry.subject
  );

  const chapters: BookChapterItem[] = [];
  let runningNum = 1;

  entry.parts.forEach((part, partIdx) => {
    const termLabel = deriveTermLabel(part.partNumber);
    part.chapters.forEach((rawTitle) => {
      const matchedPlan = matchLessonPlan(rawTitle, subjectPlans, partIdx);
      chapters.push({
        id: `${entry.id}-ch-${runningNum}`,
        bookId: entry.id,
        chapterNumber: runningNum,
        title: rawTitle,
        termLabel,
        termWindow: part.termWindow,
        duration:
          matchedPlan?.duration || (entry.classLevel === 'প্রাক-প্রাথমিক' ? '৩০ মিনিট' : '৪০ মিনিট'),
        bookSummary: matchedPlan
          ? `${matchedPlan.lessonTitle} — ${part.bookSummary}`
          : part.bookSummary,
        learningOutcomes:
          matchedPlan && matchedPlan.learningOutcomes.length > 0
            ? matchedPlan.learningOutcomes
            : [part.assessmentFocus],
        warmUp:
          matchedPlan?.warmUp ||
          'শিক্ষার্থীদের সাথে কুশল বিনিময় এবং ছবি বা বাস্তব প্রশ্নের মাধ্যমে পূর্বজ্ঞান যাচাই।',
        teacherGuideSteps:
          matchedPlan && matchedPlan.presentation.length > 0
            ? [...matchedPlan.presentation, ...part.teacherGuideSteps.slice(0, 2)]
            : part.teacherGuideSteps,
        teachingMaterials:
          matchedPlan && matchedPlan.materials.length > 0
            ? Array.from(new Set([...matchedPlan.materials, ...part.teachingMaterials]))
            : part.teachingMaterials,
        evaluationPoints:
          matchedPlan && matchedPlan.evaluation.length > 0
            ? matchedPlan.evaluation
            : [part.assessmentFocus],
        homework:
          matchedPlan?.homework ||
          'পাঠ্যবইয়ের অনুশীলনীর কাজ খাতায় সুন্দরভাবে অনুশীলন করে আনবে।',
      });
      runningNum += 1;
    });
  });

  return chapters;
}

function buildFallbackBookEntry(
  classLevel: string,
  subject: string,
  clsIndex: number,
  subIndex: number
): NctbBookEntry {
  const schedule = buildDateWiseSchedule(classLevel, subject, 2026);
  const units = schedule.syllabus?.units || [];

  const t1Units = units.filter((u) => u.term === '১ম প্রান্তিক');
  const t2Units = units.filter((u) => u.term === '২য় প্রান্তিক');
  const t3Units = units.filter((u) => u.term === '৩য় প্রান্তিক');

  const makePart = (
    partNumber: 1 | 2 | 3,
    termWindow: string,
    partUnits: typeof units
  ): NctbPart => {
    const chapList =
      partUnits.length > 0
        ? partUnits.map((u) => (u.chapter && !u.title.startsWith(u.chapter) ? `${u.chapter}: ${u.title}` : u.title))
        : [`${subject} — পার্ট ${partNumber}`];
    const subSummary =
      partUnits
        .flatMap((u) => u.subLessons || [u.title])
        .slice(0, 3)
        .join(', ') || subject;
    return {
      partNumber,
      partLabel: `পার্ট ${partNumber}`,
      termWindow,
      chapters: chapList,
      bookSummary: `${classLevel} ${subject}-এর নির্ধারিত পাঠসমূহ: ${subSummary}।`,
      teacherGuideSteps: [
        'পূর্বজ্ঞান যাচাই ও পাঠ্যবইয়ের ছবি পর্যবেক্ষণের মাধ্যমে আলোচনা শুরু করা।',
        'মূল পাঠ্যাংশ প্রমিত উচ্চারণে পাঠ করে জোড়ায় ও দলীয় কাজ পরিচালনা করা।',
        'অনুশীলনীর প্রশ্নোত্তর ও দৈনন্দিন জীবনের প্রয়োগ যাচাই করা।',
      ],
      teachingMaterials: ['NCTB মূল পাঠ্যবই', 'শিক্ষক সহায়িকা (TG)', 'ছবি কার্ড ও চার্ট'],
      assessmentFocus: `${subject}-এর নির্ধারিত প্রান্তিক ও ধারাবাহিক মূল্যায়ন সূচক যাচাই।`,
    };
  };

  const parts: [NctbPart, NctbPart, NctbPart] = [
    makePart(1, '১ম প্রান্তিক (জানুয়ারি – এপ্রিল)', t1Units),
    makePart(2, '২য় প্রান্তিক (মে – আগস্ট)', t2Units),
    makePart(3, '৩য় প্রান্তিক (সেপ্টেম্বর – ডিসেম্বর)', t3Units),
  ];

  return {
    id: `nctb-c${clsIndex + 1}-s${subIndex + 1}`,
    classLevel,
    subject,
    bookTitle: `${subject} — ${classLevel}`,
    teacherGuideTitle: `শিক্ষক সহায়িকা: ${subject} (${classLevel})`,
    editionNote: schedule.syllabus?.authorityNote || `NCTB · ${classLevel} পূর্ণাঙ্গ পাঠ্যপুস্তক`,
    nctbPortalUrl: NCTB_TEXTBOOK_PORTAL,
    parts,
  };
}

/**
 * Ensures EVERY SINGLE syllabus class-subject book across Pre-Primary through Class 5 (all 56 books)
 * is available in CHAPTER_ORGANIZED_BOOKS cleanly.
 */
function buildAll56OrganizedBooks(): ChapterOrganizedBook[] {
  const result: ChapterOrganizedBook[] = [];
  const coveredKeys = new Set<string>();

  ANNUAL_PLAN_CLASSES.forEach((cls, clsIdx) => {
    const subjects = ANNUAL_PLAN_SUBJECTS_BY_CLASS[cls] || [];
    subjects.forEach((sub, subIdx) => {
      const key = `${cls}::${sub}`;
      if (coveredKeys.has(key)) return;
      coveredKeys.add(key);

      const nctbMatch = NCTB_LIBRARY.find(
        (b) => b.classLevel === cls && b.subject === sub
      );
      const entry = nctbMatch || buildFallbackBookEntry(cls, sub, clsIdx, subIdx);
      result.push({
        entry,
        chapters: buildChaptersForBook(entry),
      });
    });
  });

  return result;
}

export const CHAPTER_ORGANIZED_BOOKS: ChapterOrganizedBook[] = buildAll56OrganizedBooks();

export const TOTAL_BOOK_CHAPTERS = CHAPTER_ORGANIZED_BOOKS.reduce(
  (sum, item) => sum + item.chapters.length,
  0
);

export function findBookEntryForClassSubject(
  classLevel: string,
  subject: string
): NctbBookEntry | undefined {
  return CHAPTER_ORGANIZED_BOOKS.find(
    (b) => b.entry.classLevel === classLevel && b.entry.subject === subject
  )?.entry;
}
