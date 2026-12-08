import { CURATED_ANNUAL_CHAPTER_PLANS } from '../data/annualLessonPlans';
import { BookChapterItem, ChapterOrganizedBook } from '../data/bookChapters';
import { buildDateWiseSchedule, LessonUnitSpec, TermKey } from '../data/dateWiseAnnualPlans2026';
import { ALL_TEXTBOOK_UNIT_PASSAGES } from '../data/textbookExcerptLookup';
import { TextbookUnitPassage } from '../data/textbookContentTypes';
import { toBanglaDigit } from './bangla';
import { ImportedPdfBookRecord } from './textbookPdfStore';

export interface DigitalTocEntry {
  id: string;
  chapterNumber: number;
  title: string;
  chapterLabel: string;
  termLabel: TermKey;
  startPage: number;
  endPage: number;
  pageRangeText: string;
  subLessons: string[];
  excerptUnit: TextbookUnitPassage | null;
  chapterItem: BookChapterItem | null;
}

export interface DigitalBookPageData {
  bookPage: number;
  totalPages: number;
  tocEntry: DigitalTocEntry;
  subLessonFocus: string;
  pageProgressText: string;
  importedPdfPageText?: string;
  importedPdfPhysicalPage?: number;
  excerptUnit: TextbookUnitPassage | null;
  paragraphs: string[];
  boxTitle?: string;
  boxLines?: string[];
  readAloudTip: string;
  wordMeanings: Array<{ word: string; meaning: string; example: string }>;
  exerciseQuestions: Array<{ label: string; question: string; answerHint: string }>;
  learningOutcomes: string[];
  teacherGuideSteps: string[];
  teachingMaterials: string[];
  homework: string;
}

export interface FullDigitalTextbook {
  book: ChapterOrganizedBook;
  totalPages: number;
  toc: DigitalTocEntry[];
  importedPdf: ImportedPdfBookRecord | null;
  getPageData: (pageNumber: number) => DigitalBookPageData;
}

const BN_TO_EN: Record<string, string> = {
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

function parsePageRange(pagesStr: string, fallbackStart: number, fallbackSpan = 10): { start: number; end: number } {
  const ascii = (pagesStr || '').replace(/[০-৯]/g, (d) => BN_TO_EN[d] ?? d);
  const nums = ascii.match(/\d+/g)?.map(Number).filter((n) => Number.isFinite(n) && n > 0) || [];
  if (nums.length >= 2) {
    const start = Math.min(nums[0], nums[1]);
    const end = Math.max(nums[0], nums[1]);
    return { start, end };
  }
  if (nums.length === 1) {
    return { start: nums[0], end: nums[0] };
  }
  return { start: fallbackStart, end: fallbackStart + fallbackSpan - 1 };
}

function matchBestExcerptForUnit(
  classLevel: string,
  subject: string,
  unitTitle: string,
  chapterLabel: string
): TextbookUnitPassage | null {
  const candidates = ALL_TEXTBOOK_UNIT_PASSAGES.filter(
    (u) => (u.classLevel === classLevel || u.classLevel === '*') && u.subject === subject
  );
  if (candidates.length === 0) return null;

  const hay = `${chapterLabel} ${unitTitle}`.toLowerCase();
  let best = candidates[0];
  let bestScore = -1;

  for (const c of candidates) {
    let score = c.classLevel === classLevel ? 4 : 0;
    for (const kw of c.matchKeywords) {
      if (hay.includes(kw.toLowerCase())) {
        score += kw.length >= 4 ? 6 : 3;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = c;
    }
  }
  return best;
}

function matchBestChapterItem(
  chapters: BookChapterItem[],
  unitTitle: string,
  termLabel: TermKey,
  idx: number
): BookChapterItem | null {
  if (chapters.length === 0) return null;
  const tokens = unitTitle
    .toLowerCase()
    .replace(/[()[\].,।:ঃ\-–]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2);

  let best: BookChapterItem | null = null;
  let bestScore = 0;

  for (const ch of chapters) {
    const chHay = `${ch.title} ${ch.bookSummary}`.toLowerCase();
    let score = ch.termLabel === termLabel ? 2 : 0;
    for (const t of tokens) {
      if (chHay.includes(t)) score += t.length;
    }
    if (score > bestScore) {
      bestScore = score;
      best = ch;
    }
  }
  return best || chapters[idx % chapters.length] || chapters[0];
}

function splitParagraphsForPage(
  unit: TextbookUnitPassage | null,
  pageOffsetInUnit: number,
  unitSpan: number
): string[] {
  if (!unit || unit.excerptParagraphs.length === 0) return [];
  if (unit.excerptParagraphs.length <= 2 || unitSpan <= 2) {
    return unit.excerptParagraphs;
  }
  // Highlight all authentic paragraphs cleanly while cycling lead paragraph on deeper pages
  const idx = pageOffsetInUnit % unit.excerptParagraphs.length;
  if (idx === 0) return unit.excerptParagraphs;
  return [
    unit.excerptParagraphs[idx],
    ...unit.excerptParagraphs.filter((_, i) => i !== idx),
  ];
}

export function buildFullDigitalTextbook(
  book: ChapterOrganizedBook,
  importedPdf: ImportedPdfBookRecord | null = null
): FullDigitalTextbook {
  const { entry, chapters } = book;
  const scheduleData = buildDateWiseSchedule(entry.classLevel, entry.subject, 2026);
  const syllabusUnits: LessonUnitSpec[] = scheduleData.syllabus?.units || [];

  const toc: DigitalTocEntry[] = [];
  let cursorPage = 1;

  if (syllabusUnits.length > 0) {
    syllabusUnits.forEach((u, idx) => {
      const parsed = parsePageRange(u.pages, cursorPage, 10);
      const startPage = Math.max(1, parsed.start);
      const endPage = Math.max(startPage, parsed.end);
      cursorPage = endPage + 1;

      const subLessons = u.subLessons && u.subLessons.length > 0 ? u.subLessons : [u.title];
      const combinedTitle =
        u.chapter && !u.title.startsWith(u.chapter)
          ? `${u.chapter}: ${u.title}`
          : u.title || u.chapter;

      toc.push({
        id: `${entry.id}-toc-${idx + 1}`,
        chapterNumber: idx + 1,
        title: combinedTitle,
        chapterLabel: u.chapter || `অধ্যায় ${toBanglaDigit(idx + 1)}`,
        termLabel: u.term,
        startPage,
        endPage,
        pageRangeText: `${toBanglaDigit(startPage)}–${toBanglaDigit(endPage)}`,
        subLessons,
        excerptUnit: matchBestExcerptForUnit(entry.classLevel, entry.subject, combinedTitle, u.chapter),
        chapterItem: matchBestChapterItem(chapters, combinedTitle, u.term, idx),
      });
    });
  } else {
    chapters.forEach((ch, idx) => {
      const startPage = idx * 8 + 1;
      const endPage = startPage + 7;
      toc.push({
        id: `${entry.id}-toc-${idx + 1}`,
        chapterNumber: idx + 1,
        title: ch.title,
        chapterLabel: `অধ্যায় ${toBanglaDigit(idx + 1)}`,
        termLabel: ch.termLabel,
        startPage,
        endPage,
        pageRangeText: `${toBanglaDigit(startPage)}–${toBanglaDigit(endPage)}`,
        subLessons: [ch.title],
        excerptUnit: matchBestExcerptForUnit(entry.classLevel, entry.subject, ch.title, ch.title),
        chapterItem: ch,
      });
    });
  }

  // If teacher imported a real NCTB PDF with its own detected সূচিপত্র, merge/expose cleanly
  let finalToc = toc;
  if (importedPdf && importedPdf.tocEntries.length >= 3) {
    const syllabusTotal = toc.length > 0 ? toc[toc.length - 1].endPage : importedPdf.totalPdfPages;
    finalToc = importedPdf.tocEntries.map((item, idx) => {
      const refSyllabus = toc[Math.min(idx, toc.length - 1)];
      const safeStart = Math.max(1, item.startPage);
      const safeEnd = Math.max(safeStart, Math.min(item.endPage, importedPdf.totalPdfPages));
      const matchedTerm: TermKey =
        safeStart <= syllabusTotal * 0.35
          ? '১ম প্রান্তিক'
          : safeStart <= syllabusTotal * 0.7
          ? '২য় প্রান্তিক'
          : '৩য় প্রান্তিক';
      return {
        id: item.id,
        chapterNumber: idx + 1,
        title: item.title,
        chapterLabel: `পাঠ/অধ্যায় ${toBanglaDigit(idx + 1)}`,
        termLabel: refSyllabus?.termLabel || matchedTerm,
        startPage: safeStart,
        endPage: safeEnd,
        pageRangeText: `${toBanglaDigit(safeStart)}–${toBanglaDigit(safeEnd)}`,
        subLessons: refSyllabus?.subLessons || [item.title],
        excerptUnit:
          matchBestExcerptForUnit(entry.classLevel, entry.subject, item.title, item.title) ||
          refSyllabus?.excerptUnit ||
          null,
        chapterItem:
          matchBestChapterItem(chapters, item.title, matchedTerm, idx) ||
          refSyllabus?.chapterItem ||
          null,
      };
    });
  }

  const tocMaxPage = finalToc.length > 0 ? finalToc[finalToc.length - 1].endPage : 1;
  const importedBookPagesCount = importedPdf
    ? Math.max(1, importedPdf.totalPdfPages - importedPdf.bookPageStartOffset)
    : 0;
  const totalPages = Math.max(tocMaxPage, importedBookPagesCount, 1);

  const curatedSubjectPlans = CURATED_ANNUAL_CHAPTER_PLANS.filter(
    (p) => p.classLevel === entry.classLevel && p.subject === entry.subject
  );

  const getPageData = (pageNumber: number): DigitalBookPageData => {
    const safePage = Math.max(1, Math.min(totalPages, Math.trunc(pageNumber)));
    const matchedToc =
      finalToc.find((t) => safePage >= t.startPage && safePage <= t.endPage) ||
      finalToc.find((t) => safePage <= t.endPage) ||
      finalToc[finalToc.length - 1];

    const unitSpan = Math.max(1, matchedToc.endPage - matchedToc.startPage + 1);
    const offsetInUnit = Math.max(0, safePage - matchedToc.startPage);
    const subIdx = Math.min(
      matchedToc.subLessons.length - 1,
      Math.floor((offsetInUnit / unitSpan) * matchedToc.subLessons.length)
    );
    const subLessonFocus = matchedToc.subLessons[subIdx] || matchedToc.title;

    // Re-check if subLesson matches an even more specific excerpt unit (e.g. Class 5 Bangla poems vs prose)
    const refinedExcerpt =
      matchBestExcerptForUnit(
        entry.classLevel,
        entry.subject,
        `${subLessonFocus} ${matchedToc.title}`,
        matchedToc.chapterLabel
      ) || matchedToc.excerptUnit;

    const importedPageObj = importedPdf
      ? importedPdf.pages.find((p) => p.bookPage === safePage) ||
        importedPdf.pages[safePage - 1 + importedPdf.bookPageStartOffset]
      : undefined;

    const curatedMatch =
      curatedSubjectPlans.find((cp) => {
        const hay = `${cp.chapter} ${cp.lessonTitle}`.toLowerCase();
        return subLessonFocus
          .toLowerCase()
          .split(/\s+/)
          .some((tok) => tok.length >= 3 && hay.includes(tok));
      }) || curatedSubjectPlans[0];

    const baseParagraphs = splitParagraphsForPage(refinedExcerpt, offsetInUnit, unitSpan);
    const paragraphs =
      baseParagraphs.length > 0
        ? baseParagraphs
        : [
            `পাঠ্যবইয়ের পৃষ্ঠা ${toBanglaDigit(safePage)}: "${subLessonFocus}" (${matchedToc.title}) অংশে শিক্ষার্থীরা ছবি পর্যবেক্ষণ, সরব পাঠ এবং মূল ধারণা অনুশীলন করবে।`,
            matchedToc.chapterItem?.bookSummary ||
              curatedMatch?.presentation.slice(0, 2).join(' ') ||
              `${entry.bookTitle}-এর এই পৃষ্ঠায় নির্ধারিত পাঠ্যাংশ মনোযোগ দিয়ে পড়ে শিক্ষক-নির্দেশিত কাজ ও অনুশীলনী সম্পন্ন করতে হবে।`,
          ];

    return {
      bookPage: safePage,
      totalPages,
      tocEntry: matchedToc,
      subLessonFocus,
      pageProgressText: `পৃষ্ঠা ${toBanglaDigit(safePage)} / ${toBanglaDigit(totalPages)} (অধ্যায়ের ${toBanglaDigit(offsetInUnit + 1)}/${toBanglaDigit(unitSpan)} পৃষ্ঠা)`,
      importedPdfPageText: importedPageObj?.text || undefined,
      importedPdfPhysicalPage: importedPageObj?.pdfPage,
      excerptUnit: refinedExcerpt,
      paragraphs,
      boxTitle: refinedExcerpt?.textbookBoxTitle,
      boxLines: refinedExcerpt?.textbookBoxLines,
      readAloudTip:
        refinedExcerpt?.readAloudTip ||
        'শিক্ষক প্রমিত উচ্চারণে আদর্শ পাঠ করবেন; শিক্ষার্থীরা আঙুল রেখে অনুসরণ করবে এবং জোড়ায় পড়ে মূলভাব বলবে।',
      wordMeanings: refinedExcerpt?.wordMeanings || [],
      exerciseQuestions: refinedExcerpt?.exerciseQuestions || [],
      learningOutcomes: matchedToc.chapterItem?.learningOutcomes ||
        curatedMatch?.learningOutcomes || [`"${subLessonFocus}" পাঠের মূল বিষয়বস্তু বুঝে বলতে ও লিখতে পারবে।`],
      teacherGuideSteps:
        matchedToc.chapterItem?.teacherGuideSteps || curatedMatch?.presentation || [],
      teachingMaterials: matchedToc.chapterItem?.teachingMaterials || curatedMatch?.materials || [],
      homework:
        matchedToc.chapterItem?.homework ||
        curatedMatch?.homework ||
        `পাঠ্যবইয়ের পৃষ্ঠা ${toBanglaDigit(safePage)}-এর মূল পাঠ ও অনুশীলনী খাতায় অনুশীলন করা।`,
    };
  };

  return {
    book,
    totalPages,
    toc: finalToc,
    importedPdf,
    getPageData,
  };
}
