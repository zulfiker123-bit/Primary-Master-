import { LessonPlanItem, QuestionItem } from '../types';
import { NCTB_LIBRARY, NctbBookEntry, NctbPart } from '../data/nctbLibrary';
import {
  BASIC_SENTENCES_100,
  ENGLISH_VOCABULARY_500,
} from '../data/englishLearningVocabulary';
import { TextbookUnitPassage } from '../data/textbookContentTypes';
import { resolveTextbookExcerpt } from '../data/textbookExcerptLookup';
import { buildLessonPosterSvg } from './lessonPosterSvg';

export interface CompanionSuggestionItem {
  id: string;
  type: QuestionItem['type'];
  marks: number;
  question: string;
  options?: string[];
  answer: string;
  suggestionTag: string;
}

export interface CompanionHomeworkPlan {
  primaryHomework: string;
  writtenTask: string;
  memorizeTask: string;
  practicalTask: string;
}

export interface CompanionWordMeaning {
  word: string;
  meaning: string;
  example: string;
}

export interface CompanionReadingPassage {
  heading: string;
  sourceNote: string;
  bookTitle?: string;
  chapterHeading?: string;
  pageRange?: string;
  isEnglish: boolean;
  paragraphs: string[];
  textbookBoxTitle?: string;
  textbookBoxLines?: string[];
  readAloudTip: string;
}

export interface CompanionTextbookQuestion {
  id: string;
  label: string;
  question: string;
  answerHint: string;
}

export interface CompanionVisualAndDigitalAids {
  generalMaterials: string[];
  pictures: string[];
  posters: string[];
  digitalMaterials: string[];
  posterDataUri: string;
  posterTitle: string;
  posterCaption: string;
  nctbBookTitle: string;
  nctbBookUrl: string;
}

export interface CompanionBookUnitTab {
  id: string;
  subSectionTitle: string;
  chapterHeading: string;
  pageRange: string;
}

export interface LessonPlanCompanionPack {
  lessonTitleBanner: string;
  chapterAndPageNote: string;
  activeTextbookUnitId?: string;
  bookUnits: CompanionBookUnitTab[];
  readingPassage: CompanionReadingPassage;
  wordMeanings: CompanionWordMeaning[];
  textbookQuestions: CompanionTextbookQuestion[];
  visualAndDigitalAids: CompanionVisualAndDigitalAids;
  memorizationItems: string[];
  homeworkPlan: CompanionHomeworkPlan;
  relatedQuestions: CompanionSuggestionItem[];
  suggestionTip: string;
}

const STOP_WORDS = new Set([
  'পাঠ',
  'অধ্যায়',
  'অধ্যায়',
  'পর্ব',
  'সেশন',
  'টিজি',
  'পিরিয়ড',
  'পৃষ্ঠা',
  'এবং',
  'ও',
  'থেকে',
  'পর্যন্ত',
  'করি',
  'শিখি',
  'পড়ি',
  'লিখি',
  'আমার',
  'আমাদের',
  'মূল',
  'ধারণা',
  'অনুশীলন',
  'পুনরালোচনা',
  'unit',
  'lesson',
  'lessons',
  'page',
  'pages',
  'and',
  'the',
  'for',
  'with',
]);

function extractSearchTokens(text: string): string[] {
  return text
    .replace(/\([০-৯0-9]{2}\/[০-৯0-9]{2}\/[০-৯0-9]{4}[^)]*\)/g, ' ')
    .replace(/ক্রম\s*[০-৯0-9]+/g, ' ')
    .replace(/সেশন-[০-৯0-9]+[:ঃ]?/g, ' ')
    .replace(/পর্ব-[০-৯0-9/]+/g, ' ')
    .replace(/[()[\]{}.,।:ঃ;!?'"–—\-/·]+/g, ' ')
    .toLowerCase()
    .split(/\s+/)
    .filter((w) => w.length >= 2 && !STOP_WORDS.has(w) && !/^[০-৯0-9]+$/.test(w));
}

function extractTopicHeadline(plan: LessonPlanItem): string {
  const cleanedLesson = plan.lessonTitle
    .replace(/^সেশন-[০-৯0-9]+:\s*/i, '')
    .replace(/^বই বিতরণ:\s*/i, '')
    .replace(/\(পর্ব-[০-৯0-9/]+\)/g, '')
    .replace(/—\s*অনুশীলন ও পুনরালোচনা/g, '')
    .trim();
  const cleanedChapter = plan.chapter
    .replace(/\([০-৯0-9]{2}\/[০-৯0-9]{2}\/[০-৯0-9]{4}[^)]*\)/g, '')
    .replace(/·\s*ক্রম\s*[০-৯0-9]+/g, '')
    .trim();
  return cleanedLesson || cleanedChapter || plan.subject;
}

function extractCleanChapterTitle(plan: LessonPlanItem): string {
  return (
    plan.chapter
      .replace(/\([০-৯0-9]{2}\/[০-৯0-9]{2}\/[০-৯0-9]{4}[^)]*\)/g, '')
      .replace(/·\s*ক্রম\s*[০-৯0-9]+/g, '')
      .trim() || plan.subject
  );
}

function extractPageNote(plan: LessonPlanItem): string {
  const m = plan.chapter.match(/পৃষ্ঠা:\s*([০-৯0-9–\-]+)/);
  return m ? `${m[1]} নং পৃষ্ঠা` : 'নির্ধারিত পৃষ্ঠা';
}

function resolveNctbBookContext(
  plan: LessonPlanItem
): { entry: NctbBookEntry | undefined; part: NctbPart | undefined } {
  const candidates = NCTB_LIBRARY.filter((b) => b.classLevel === plan.classLevel);
  let entry = candidates.find((b) => b.subject === plan.subject);
  if (!entry) {
    if (plan.subject.includes('ইসলাম') || plan.subject.includes('হিন্দু') || plan.subject.includes('বৌদ্ধ') || plan.subject.includes('খ্রিষ্ট')) {
      entry = candidates.find((b) => b.subject.includes('ধর্ম') || b.subject.includes(plan.subject.split(' ')[0]));
    } else if (plan.subject.includes('বিজ্ঞান')) {
      entry = candidates.find((b) => b.subject.includes('বিজ্ঞান') || b.subject.includes('পরিবেশ'));
    } else {
      entry = candidates[0];
    }
  }
  if (!entry) return { entry: undefined, part: undefined };
  const partIdx =
    plan.term === '৩য় প্রান্তিক' ? 2 : plan.term === '২য় প্রান্তিক' ? 1 : 0;
  return { entry, part: entry.parts[partIdx] };
}

function resolveCandidateQuestions(
  plan: LessonPlanItem,
  questionBank: QuestionItem[]
): QuestionItem[] {
  const isReligion =
    plan.subject.includes('ইসলাম') ||
    plan.subject.includes('হিন্দু') ||
    plan.subject.includes('বৌদ্ধ') ||
    plan.subject.includes('খ্রিষ্ট') ||
    plan.subject.includes('ধর্ম');

  const directSubjectMatches = questionBank.filter((q) => {
    if (q.classLevel !== plan.classLevel) return false;
    if (q.subject === plan.subject) return true;
    if (isReligion && q.subject === 'ধর্ম ও নৈতিক শিক্ষা') return true;
    return false;
  });

  if (directSubjectMatches.length > 0) return directSubjectMatches;

  if (plan.subject.includes('বিজ্ঞান')) {
    const fallbackSci = questionBank.filter(
      (q) =>
        q.classLevel === plan.classLevel &&
        (q.subject.includes('বিজ্ঞান') || q.subject.includes('পরিচয়'))
    );
    if (fallbackSci.length > 0) return fallbackSci;
  }

  return [];
}

function scoreAndSortQuestions(
  plan: LessonPlanItem,
  questionBank: QuestionItem[]
): QuestionItem[] {
  const candidates = resolveCandidateQuestions(plan, questionBank);
  const tokens = extractSearchTokens(
    `${plan.chapter} ${plan.lessonTitle} ${plan.learningOutcomes.join(' ')}`
  );

  const scored = candidates.map((q) => {
    const hay = `${q.chapter} ${q.question} ${q.answer}`.toLowerCase();
    let score = 0;

    if (!q.id.startsWith('lpq-')) score += 6;
    if (plan.term && q.term === plan.term) score += 4;

    if (plan.subject.includes('ইসলাম') && hay.includes('ইসলাম')) score += 3;
    if (plan.subject.includes('হিন্দু') && (hay.includes('হিন্দু') || hay.includes('ঈশ্বর'))) score += 3;
    if (plan.subject.includes('বৌদ্ধ') && (hay.includes('বৌদ্ধ') || hay.includes('বুদ্ধ'))) score += 3;
    if (plan.subject.includes('খ্রিষ্ট') && (hay.includes('খ্রিষ্ট') || hay.includes('যিশু'))) score += 3;

    for (const tok of tokens) {
      if (hay.includes(tok)) {
        score += tok.length >= 4 ? 3 : 2;
      }
    }

    return { q, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.map((s) => s.q);
}

function pickRelatedQuestions(
  plan: LessonPlanItem,
  sortedQuestions: QuestionItem[],
  excludeIds: Set<string>
): CompanionSuggestionItem[] {
  const chosen: QuestionItem[] = [];
  const typeCounts: Record<string, number> = {};
  const seenText = new Set<string>();

  for (const q of sortedQuestions) {
    if (chosen.length >= 4) break;
    if (excludeIds.has(q.id)) continue;
    const norm = q.question.trim();
    if (seenText.has(norm)) continue;
    const tCount = typeCounts[q.type] || 0;
    if (tCount >= 1) continue;
    seenText.add(norm);
    typeCounts[q.type] = tCount + 1;
    chosen.push(q);
  }

  for (const q of sortedQuestions) {
    if (chosen.length >= 4) break;
    if (excludeIds.has(q.id)) continue;
    const norm = q.question.trim();
    if (seenText.has(norm)) continue;
    seenText.add(norm);
    chosen.push(q);
  }

  // Fallback to top sorted if exclusion left <2
  if (chosen.length < 2) {
    for (const q of sortedQuestions) {
      if (chosen.length >= 3) break;
      const norm = q.question.trim();
      if (seenText.has(norm)) continue;
      seenText.add(norm);
      chosen.push(q);
    }
  }

  if (chosen.length >= 3) {
    return chosen.map((q) => ({
      id: q.id,
      type: q.type,
      marks: q.marks || (q.type === 'রচনামূলক প্রশ্ন' ? 5 : q.type === 'সংক্ষিপ্ত প্রশ্ন' ? 2 : 1),
      question: q.question,
      options: q.options,
      answer: q.answer,
      suggestionTag: q.id.startsWith('lpq-') ? 'পাঠভিত্তিক সাজেশন' : 'সম্ভাব্য মূল্যায়ন সাজেশন (★)',
    }));
  }

  const topic = extractTopicHeadline(plan);
  const pageNote = extractPageNote(plan);
  const isEnglish = plan.subject === 'English for Today';
  const outcomeSummary = plan.learningOutcomes[0] || `${topic} সম্পর্কে মূল ধারণা অর্জন`;

  const synthetic: CompanionSuggestionItem[] = isEnglish
    ? [
        {
          id: `syn-${plan.id}-1`,
          type: 'সংক্ষিপ্ত প্রশ্ন',
          marks: 2,
          question: `What is the main topic of today's lesson (${pageNote})? Write 2 key words/sentences.`,
          answer: `Topic: ${topic}. Students can read and pronounce the key words correctly.`,
          suggestionTag: 'পাঠভিত্তিক সাজেশন',
        },
        {
          id: `syn-${plan.id}-2`,
          type: 'রচনামূলক প্রশ্ন',
          marks: 5,
          question: `Practice and write 3–4 short lines based on "${topic}".`,
          answer: plan.learningOutcomes.join(' '),
          suggestionTag: 'গুরুত্বপূর্ণ সাজেশন (★)',
        },
      ]
    : [
        {
          id: `syn-${plan.id}-1`,
          type: 'সংক্ষিপ্ত প্রশ্ন',
          marks: 2,
          question: `"${topic}" পাঠের (${pageNote}) মূল বক্তব্য বা শিক্ষণীয় বিষয়টি ২ বাক্যে লেখো।`,
          answer: outcomeSummary,
          suggestionTag: 'পাঠভিত্তিক সাজেশন (★)',
        },
        {
          id: `syn-${plan.id}-2`,
          type: 'শূন্যস্থান পূরণ',
          marks: 1,
          question: `${plan.subject} বিষয়ের "${topic}" পাঠটি __________ প্রান্তিক (${pageNote}) সিলেবাসের অন্তর্ভুক্ত।`,
          answer: plan.term || 'নির্ধারিত',
          suggestionTag: 'মৌখিক ও লিখিত যাচাই',
        },
        {
          id: `syn-${plan.id}-3`,
          type: 'রচনামূলক প্রশ্ন',
          marks: 5,
          question: `পাঠ্যবইয়ের ${pageNote} অনুসারে "${topic}"-এর প্রধান ধাপ বা উদাহরণসমূহ বর্ণনা করো।`,
          answer: plan.presentation.slice(0, 2).join(' '),
          suggestionTag: 'সম্ভাব্য মূল্যায়ন সাজেশন (★)',
        },
      ];

  return [
    ...chosen.map((q) => ({
      id: q.id,
      type: q.type,
      marks: q.marks || 2,
      question: q.question,
      options: q.options,
      answer: q.answer,
      suggestionTag: 'সম্ভাব্য মূল্যায়ন সাজেশন (★)',
    })),
    ...synthetic.slice(0, 4 - chosen.length),
  ];
}

// Curated Reading Passages for Core NCTB Primary Topics
interface CuratedPassageMatch {
  keywords: string[];
  heading: string;
  paragraphs: string[];
  readAloudTip: string;
}

const CURATED_BANGLA_PASSAGES: CuratedPassageMatch[] = [
  {
    keywords: ['এই দেশ এই মানুষ', 'বৈচিত্র্যময় বাংলাদেশ', 'সংকল্প', 'বৈচিত্র্য'],
    heading: 'বৈচিত্র্যময় বাংলাদেশ ও সংকল্প (মূল পাঠ্যাংশ)',
    paragraphs: [
      'বাংলাদেশ আমাদের প্রিয় জন্মভূমি। এ দেশে বাঙালি ছাড়াও চাকমা, মারমা, মুরং, তঞ্চঙ্গ্যা, সাঁওতাল ও গারোসহ নানা ক্ষুদ্র নৃগোষ্ঠীর মানুষ বসবাস করে। সবার ভাষা, পোশাক ও উৎসব আলাদা হলেও আমরা একই দেশের অধিবাসী এবং পরস্পরের বন্ধু।',
      'কবি কাজী নজরুল ইসলামের "সংকল্প" কবিতায় কিশোর মন জানায়: "থাকব নাকো বদ্ধ ঘরে, দেখব এবার জগৎটাকে—কেমন করে ঘুরছে মানুষ যুগান্তরের ঘূর্ণিপাকে।" অজানা বিশ্বকে জানার এই অদম্য কৌতূহল আমাদের বিজ্ঞানমনস্ক ও সাহসী হতে শেখায়।',
    ],
    readAloudTip: 'কবিতার চরণগুলো ছন্দ ও যতিচিহ্ন মেনে সরব পাঠে আবৃত্তি করান এবং যুক্তবর্ণযুক্ত শব্দ আলাদা করে চিনিয়ে দিন।',
  },
  {
    keywords: ['সুন্দরবন', 'রয়েল বেঙ্গল টাইগার', 'সাইক্লোন', 'বন্যপ্রাণী'],
    heading: 'রয়েল বেঙ্গল টাইগার ও সুন্দরবনের জীববৈচিত্র্য (পাঠ্যাংশ)',
    paragraphs: [
      'বাংলাদেশের দক্ষিণে প্রকৃতির অপার বিস্ময় সুন্দরবন অবস্থিত। এই বনে বাস করে পৃথিবী বিখ্যাত রয়েল বেঙ্গল টাইগার, চিত্রা হরিণ, বানর, কুমির ও নানা প্রজাতির পাখি। প্রকৃতির ভারসাম্য রক্ষায় প্রতিটি প্রাণী ও বৃক্ষ পরস্পরের ওপর নির্ভরশীল।',
      'একসময় বনে গন্ডার ও প্রচুর শকুন দেখা যেত, কিন্তু বন উজাড় ও অসচেতনতার কারণে আজ অনেক প্রাণী বিলুপ্তপ্রায়। বনের জীববৈচিত্র্য ও উপকূলীয় পরিবেশ রক্ষা করা আমাদের সকলের নৈতিক দায়িত্ব।',
    ],
    readAloudTip: 'সরব পাঠের সময় প্রাণীদের নাম ও বন্যপ্রাণী সংরক্ষণের কারণ স্পষ্ট স্বরে শিক্ষার্থীদের পড়তে দিন।',
  },
  {
    keywords: ['আমরা তোমাদের ভুলব না', 'তিতুমীর', 'বীরের রক্তে', 'মুক্তিযুদ্ধ', 'বীরশ্রেষ্ঠ', 'স্বাধীন'],
    heading: 'মুক্তিযুদ্ধ ও দেশপ্রেমের অমর গাথা (পাঠ্যাংশ)',
    paragraphs: [
      '১৯৭১ সালের মহান মুক্তিযুদ্ধে বাংলার দামাল ছেলেরা বুকের রক্ত ঢেলে দিয়ে ছিনিয়ে এনেছেন আমাদের লাল-সবুজের স্বাধীনতা। বীরশ্রেষ্ঠ মুন্সী আবদুর রউফ ও বীরশ্রেষ্ঠ নূর মোহাম্মদ শেখসহ সাতজন বীরশ্রেষ্ঠ নিজেদের জীবন উৎসর্গ করে সহযোদ্ধাদের রক্ষা করেছিলেন।',
      'তিতুমীরের বাঁশের কেল্লা থেকে শুরু করে মহান মুক্তিযুদ্ধের বীরদের এই অসীম সাহস, ত্যাগ ও দেশপ্রেম চিরকাল নতুন প্রজন্মকে অন্যায়ের বিরুদ্ধে রুখে দাঁড়াতে এবং দেশ গড়ার কাজে অনুপ্রাণিত করে।',
    ],
    readAloudTip: 'আবেগ ও শ্রদ্ধাবোধসহ প্রমিত উচ্চারণে অনুচ্ছেদটি পড়ে মুক্তিযুদ্ধের বীরত্বগাথা শিক্ষার্থীদের সামনে তুলে ধরুন।',
  },
  {
    keywords: ['কুটির শিল্প', 'মৃৎশিল্প', 'টেরাকোটা', 'হাঁড়ি', 'ঢাকাই মসলিন'],
    heading: 'আমাদের ঐতিহ্যবাহী কুটির শিল্প ও মৃৎশিল্প (পাঠ্যাংশ)',
    paragraphs: [
      'গ্রামীণ কারিগরদের নিজ হাতে তৈরি শিল্পকর্মই আমাদের কুটির শিল্প। আমাদের দেশের কুমোর সম্প্রদায় এঁটেল মাটি দিয়ে শখের হাঁড়ি, টেপা পুতুল, কলস, সরা ও সুন্দর পোড়ামাটির ফলক বা টেরাকোটা তৈরি করেন। কান্তজিউর মন্দির ও পাহাড়পুরে প্রাচীন টেরাকোটার অপূর্ব নিদর্শন রয়েছে।',
      'বাঁশ-বেত, নকশিকাঁথা, জামদানি ও মৃৎশিল্পের মতো ঐতিহ্যবাহী কুটির শিল্প সংরক্ষণের মাধ্যমে গ্রামীণ অর্থনীতি সমৃদ্ধ হয়।',
    ],
    readAloudTip: 'অনুচ্ছেদের নতুন শব্দগুলো (কুটির শিল্প, মৃৎশিল্প, টেরাকোটা, সরা) বোর্ডে লিখে উচ্চারণ অনুশীলন করান।',
  },
  {
    keywords: ['স্বরবর্ণ', 'ব্যঞ্জনবর্ণ', 'বর্ণমালা', 'কার-চিহ্ন', 'আ-কার', 'ই-কার'],
    heading: 'বাংলা বর্ণমালা ও কার-চিহ্ন পাঠ্যাংশ',
    paragraphs: [
      'বাংলা ভাষার ধ্বনিগুলোকে সুন্দরভাবে লিখতে আমরা স্বরবর্ণ (অ, আ, ই, ঈ, উ, ঊ, ঋ, এ, ঐ, ও, ঔ) ও ব্যঞ্জনবর্ণ (ক থেকে ঁ) ব্যবহার করি। স্বরবর্ণ যখন ব্যঞ্জনবর্ণের সাথে যুক্ত হয়, তখন তা সংক্ষিপ্ত আকার বা "কার-চিহ্ন" ধারণ করে।',
      'উদাহরণ: আ-কার (া) দিয়ে আম, জাম, মা; ই-কার (ি) দিয়ে পাখি, চিঠি, বই। সঠিক প্রবাহ ও মাত্রা বজায় রেখে বর্ণ লেখা অনুশীলন করলে হাতের লেখা সুন্দর হয়।',
    ],
    readAloudTip: 'প্রতিটি বর্ণ ও কার-চিহ্নের ধ্বনি শিক্ষার্থীদের দিয়ে ৩ বার করে সমস্বরে শুদ্ধ উচ্চারণে পড়ান।',
  },
  {
    keywords: ['ছড়া', 'আতা গাছে', 'আয় আয় চাঁদ', 'বাক বাকুম', 'মামার বাড়ি', 'আমাদের ছোট নদী'],
    heading: 'ছন্দময় ছড়া ও কবিতা পাঠ্যাংশ',
    paragraphs: [
      'ছন্দের তালে তালে ছড়া ও কবিতা পড়লে আমাদের মন আনন্দে ভরে ওঠে এবং বাংলা ভাষার শব্দভান্ডার সমৃদ্ধ হয়। প্রতিটি ছড়ার ভেতরে থাকে প্রকৃতি, পাখি, নদী, মা-বাবা ও গ্রামীণ জীবনের সুন্দর ছবি।',
      'শিক্ষকের সাথে হাততালি দিয়ে ও অঙ্গভঙ্গিসহ বিরামচিহ্ন মেনে আবৃত্তি করলে উচ্চারণ স্পষ্ট ও শ্রুতিমধুর হয়।',
    ],
    readAloudTip: 'প্রথমে শিক্ষক তালে তালে আবৃত্তি করবেন, এরপর শিক্ষার্থীরা দলগত ও এককভাবে আবৃত্তি করবে।',
  },
  {
    keywords: ['ভাষা', 'শহীদ', 'শহিদ', 'একুশ', 'রাষ্ট্রভাষা', 'স্মরণীয় যাঁরা বরণীয় যাঁরা'],
    heading: 'মাতৃভাষা বাংলা ও ভাষা শহিদদের স্মরণ (পাঠ্যাংশ)',
    paragraphs: [
      '১৯৫২ সালের ২১শে ফেব্রুয়ারি আমাদের মায়ের ভাষা বাংলার মর্যাদা রক্ষায় সালাম, বরকত, রফিক, জব্বার ও শফিউরসহ নাম না জানা অনেক বীর রাজপথে প্রাণ দিয়েছিলেন। তাঁদের আত্মত্যাগের বিনিময়ে আমরা বাংলা ভাষায় কথা বলার ও পড়ার অধিকার পেয়েছি।',
      'বর্তমানে ২১শে ফেব্রুয়ারি সারা বিশ্বে "আন্তর্জাতিক মাতৃভাষা দিবস" হিসেবে মর্যাদার সাথে পালিত হয়।',
    ],
    readAloudTip: 'অনুচ্ছেদটি শুদ্ধ ও শ্রদ্ধাপূর্ণ স্বরে পাঠ করান এবং ২১শে ফেব্রুয়ারির ঐতিহাসিক গুরুত্ব প্রশ্নোত্তরে যাচাই করুন।',
  },
];

function buildReadingPassage(
  plan: LessonPlanItem,
  nctbCtx: { entry?: NctbBookEntry; part?: NctbPart },
  matchedUnit: TextbookUnitPassage | null
): CompanionReadingPassage {
  if (matchedUnit) {
    return {
      heading: matchedUnit.subSectionTitle,
      sourceNote: `${matchedUnit.bookTitle} · পৃষ্ঠা: ${matchedUnit.pageRange}`,
      bookTitle: matchedUnit.bookTitle,
      chapterHeading: matchedUnit.chapterHeading,
      pageRange: matchedUnit.pageRange,
      isEnglish: Boolean(matchedUnit.isEnglish),
      paragraphs: matchedUnit.excerptParagraphs,
      textbookBoxTitle: matchedUnit.textbookBoxTitle,
      textbookBoxLines: matchedUnit.textbookBoxLines,
      readAloudTip: matchedUnit.readAloudTip,
    };
  }

  const topic = extractTopicHeadline(plan);
  const cleanChapter = extractCleanChapterTitle(plan);
  const pageNote = extractPageNote(plan);
  const hay = `${plan.chapter} ${plan.lessonTitle} ${plan.learningOutcomes.join(' ')}`.toLowerCase();
  const isEnglish = plan.subject === 'English for Today';

  // 1. Check Curated Bangla Literary / Core Passages
  if (!isEnglish && (plan.subject.includes('বাংলা') || plan.subject === 'আমার বই')) {
    const matched = CURATED_BANGLA_PASSAGES.find((c) =>
      c.keywords.some((kw) => hay.includes(kw.toLowerCase()))
    );
    if (matched) {
      return {
        heading: `${matched.heading} — ${cleanChapter}`,
        sourceNote: `${plan.classLevel} · ${plan.subject} (${pageNote})`,
        isEnglish: false,
        paragraphs: matched.paragraphs,
        readAloudTip: matched.readAloudTip,
      };
    }
  }

  // 2. English for Today Authentic Reading Passage
  if (isEnglish) {
    const tokens = extractSearchTokens(`${plan.chapter} ${plan.lessonTitle}`);
    const matchedSentences = BASIC_SENTENCES_100.filter((s) =>
      tokens.some(
        (t) =>
          s.sentenceEn.toLowerCase().includes(t) ||
          s.category.toLowerCase().includes(t)
      )
    ).slice(0, 4);

    const sampleLines =
      matchedSentences.length >= 2
        ? matchedSentences.map((s) => s.sentenceEn).join(' ')
        : `Today's lesson is about "${topic}". Look at the picture carefully and listen to the teacher. Read the key words aloud with correct pronunciation and practice short sentences with your partner in the classroom.`;

    const p2 =
      plan.classLevel === 'প্রথম শ্রেণি' || plan.classLevel === 'দ্বিতীয় শ্রেণি'
        ? `Let us repeat together: "Good morning, friends! Open your English book at ${pageNote}. Look, listen and say the words clearly."`
        : `Comprehension Focus (${pageNote}): Students read the passage silently first, identify the new words in bold, and answer short questions in complete English sentences.`;

    return {
      heading: `Reading Text: ${topic}`,
      sourceNote: `${plan.classLevel} · English for Today (${pageNote})`,
      isEnglish: true,
      paragraphs: [sampleLines, p2],
      readAloudTip:
        'শিক্ষক প্রথমে প্রমিত উচ্চারণে (Stress ও Intonation-সহ) মডেল রিডিং শোনাবেন; এরপর শিক্ষার্থীরা সমস্বরে ও জোড়ায় (Pair Reading) পড়বে।',
    };
  }

  // 3. Mathematics Concept Reading Passage
  if (plan.subject === 'প্রাথমিক গণিত') {
    const p1 = `${cleanChapter} (${pageNote})-এ আমরা "${topic}"-এর গাণিতিক ধারণা ও সমাধান কৌশল শিখব। ${
      plan.learningOutcomes[0] || ''
    } বাস্তব জীবনের উদাহরণ, যেমন—মার্বেল, কাঠি, কাগজের ভাঁজ বা টাকার হিসাব ব্যবহার করে মূল নিয়মটি ধাপে ধাপে বুঝতে হবে।`;
    const p2 =
      plan.presentation.slice(0, 2).join(' ') ||
      'বোর্ডে উদাহরণ অঙ্কটি মনোযোগ দিয়ে দেখে একক, দশক বা সূত্র অনুসরণ করে অনুশীলনীর সমস্যা সমাধান করি।';

    return {
      heading: `পাঠ্যাংশ ও গাণিতিক ধারণা: ${topic}`,
      sourceNote: `${plan.classLevel} · প্রাথমিক গণিত (${pageNote})`,
      isEnglish: false,
      paragraphs: [p1, p2],
      readAloudTip:
        'গাণিতিক কথার অঙ্কগুলো শিক্ষার্থীদের দিয়ে ধীরে ধীরে পড়িয়ে "কী দেওয়া আছে" এবং "কী বের করতে হবে" তা চিহ্নিত করান।',
    };
  }

  // 4. General (Science / BGS / Religion / Pre-primary / Health / Art)
  const bookSummary = nctbCtx.part?.bookSummary || '';
  const p1 = `${cleanChapter} (${pageNote})-এর মূল পাঠ্য বিষয় হলো "${topic}"। ${
    plan.learningOutcomes[0] || ''
  } ${bookSummary}`.trim();
  const p2 =
    plan.presentation.slice(0, 2).join(' ') ||
    'পাঠ্যবইয়ের সংশ্লিষ্ট ছবি ও অনুচ্ছেদ মনোযোগসহকারে পড়ে মূল তথ্যগুলো চিহ্নিত করা ও দৈনন্দিন জীবনে তা চর্চা করাই এই পাঠের লক্ষ্য।';

  return {
    heading: `পাঠ্যবইয়ের রিডিং অনুচ্ছেদ: ${topic}`,
    sourceNote: `${plan.classLevel} · ${plan.subject} (${pageNote})`,
    isEnglish: false,
    paragraphs: [p1, p2],
    readAloudTip:
      'নিরবচ্ছিন্ন সরব ও নীরব পাঠের মাধ্যমে গুরুত্বপূর্ণ তথ্য ও নতুন শব্দ আন্ডারলাইন করান এবং মূলভাব প্রশ্নোত্তরে যাচাই করুন।',
  };
}

// Vocabulary Dictionary (Bangla / Math / Science / BGS / Religion / General)
interface VocabDictEntry {
  keywords: string[];
  subjectHints?: string[];
  word: string;
  meaning: string;
  example: string;
}

const GENERAL_VOCAB_DICT: VocabDictEntry[] = [
  // বাংলা ও সাহিত্য
  { keywords: ['সংকল্প', 'কবিতা'], word: 'সংকল্প', meaning: 'তীব্র ইচ্ছা বা দৃঢ় প্রতিজ্ঞা', example: 'ভালো মানুষ হওয়ার দৃঢ় সংকল্প করা উচিত।' },
  { keywords: ['সংকল্প', 'যুগান্তর'], word: 'যুগান্তর', meaning: 'এক যুগের পর আরেক যুগ / মহাকালের পরিবর্তন', example: 'যুগান্তরের ঘূর্ণিপাকে পৃথিবী বদলে যাচ্ছে।' },
  { keywords: ['বৈচিত্র্য', 'এই দেশ'], word: 'বৈচিত্র্য', meaning: 'নানারকম ভিন্নতা বা বিভিন্নতা', example: 'আমাদের দেশে ঋতু ও সংস্কৃতির নানা বৈচিত্র্য রয়েছে।' },
  { keywords: ['এই দেশ', 'নৃগোষ্ঠী'], word: 'ক্ষুদ্র নৃগোষ্ঠী', meaning: 'দেশের বিভিন্ন পাহাড়ি ও সমতলের বিশেষ জনগোষ্ঠী', example: 'চাকমা ও মারমা বাংলাদেশের ক্ষুদ্র নৃগোষ্ঠী।' },
  { keywords: ['সুন্দরবন', 'প্রাণী'], word: 'বিলুপ্তপ্রায়', meaning: 'যা প্রায় লোপ বা হারিয়ে যেতে বসেছে', example: 'রয়েল বেঙ্গল টাইগার ও শকুন রক্ষায় বন বাঁচাতে হবে।' },
  { keywords: ['সুন্দরবন', 'গল্প', 'হাতি'], word: 'অহংকার', meaning: 'নিজেকে বড় মনে করে গর্ব বা দম্ভ করা', example: 'অহংকার পতন ডেকে আনে।' },
  { keywords: ['বীর', 'মুক্তিযুদ্ধ', 'বীরশ্রেষ্ঠ'], word: 'আত্মত্যাগ', meaning: 'মহৎ উদ্দেশ্যে নিজের জীবন বা স্বার্থ উৎসর্গ করা', example: 'বীর মুক্তিযোদ্ধাদের আত্মত্যাগে আমরা স্বাধীনতা পেয়েছি।' },
  { keywords: ['বীর', 'মুক্তিযুদ্ধ'], word: 'রণাঙ্গন', meaning: 'যুদ্ধের ময়দান বা যুদ্ধক্ষেত্র', example: 'বীরশ্রেষ্ঠরা রণাঙ্গনে অসীম সাহসিকতা দেখিয়েছেন।' },
  { keywords: ['মৃৎশিল্প', 'কুমোর'], word: 'মৃৎশিল্প', meaning: 'মাটি দিয়ে তৈরি কারুশিল্প বা শিল্পকর্ম', example: 'শখের হাঁড়ি বাংলাদেশের ঐতিহ্যবাহী মৃৎশিল্প।' },
  { keywords: ['মৃৎশিল্প', 'টেরাকোটা'], word: 'টেরাকোটা', meaning: 'পোড়ামাটির তৈরি নকশা ও ফলক', example: 'পাহাড়পুরে প্রাচীন টেরাকোটার নিদর্শন আছে।' },
  { keywords: ['শব্দদূষণ'], word: 'শব্দদূষণ', meaning: 'অতিরিক্ত ও অসহনীয় শব্দে পরিবেশ নষ্ট হওয়া', example: 'অকারণে গাড়ির হর্ন বাজালে শব্দদূষণ হয়।' },
  { keywords: ['স্বরবর্ণ', 'ব্যঞ্জনবর্ণ', 'বর্ণ'], word: 'মাত্রা', meaning: 'বাংলা বর্ণের উপরের অনুভূমিক সরলরেখা', example: '‘অ’ এবং ‘ক’ পূর্ণমাত্রার বর্ণ।' },
  { keywords: ['কার', 'যুক্তবর্ণ'], word: 'যুক্তবর্ণ', meaning: 'দুই বা ততোধিক ব্যঞ্জনবর্ণের মিলিত রূপ', example: '‘বিন্দু’ শব্দে ‘ন্দ’ একটি যুক্তবর্ণ।' },
  { keywords: ['ভাষা', 'একুশ', 'শহীদ'], word: 'মাতৃভাষা', meaning: 'মায়ের মুখ থেকে শেখা প্রথম ভাষা', example: 'বাংলা আমাদের প্রাণের মাতৃভাষা।' },
  { keywords: ['নদী', 'প্রকৃতি', 'ঋতু'], word: 'শস্য-শ্যামল', meaning: 'ফসল ও সবুজ গাছপালায় পরিপূর্ণ', example: 'আমাদের বাংলাদেশ এক শস্য-শ্যামল দেশ।' },
  { keywords: ['ছড়া', 'কবিতা'], word: 'আবৃত্তি', meaning: 'ছন্দ, সুর ও বিরামচিহ্ন মেনে কবিতা পাঠ', example: 'সবাই মিলে তালে তালে ছড়া আবৃত্তি করি।' },

  // গণিত
  { keywords: ['ভগ্নাংশ'], subjectHints: ['গণিত'], word: 'ভগ্নাংশ', meaning: 'কোনো সম্পূর্ণ বস্তু বা সংখ্যার সমান খণ্ডিত অংশ', example: '১/২ এবং ৩/৪ হলো প্রকৃত ভগ্নাংশ।' },
  { keywords: ['ভগ্নাংশ'], subjectHints: ['গণিত'], word: 'লব ও হর', meaning: 'ভগ্নাংশের উপরের সংখ্যাকে লব ও নিচের সংখ্যাকে হর বলে', example: '৩/৫ ভগ্নাংশে লব ৩ এবং হর ৫।' },
  { keywords: ['গুণ', 'নামতা'], subjectHints: ['গণিত'], word: 'গুণফল', meaning: 'গুণ্য ও গুণককে গুণ করে যে ফল পাওয়া যায়', example: '৬ × ৪ = ২৪; এখানে ২৪ হলো গুণফল।' },
  { keywords: ['ভাগ'], subjectHints: ['গণিত'], word: 'ভাজক ও ভাগশেষ', meaning: 'যে সংখ্যা দিয়ে ভাগ করা হয় তা ভাজক এবং অবশিষ্ট অংশ ভাগশেষ', example: '১৫ ÷ ৪ করলে ভাগফল ৩ ও ভাগশেষ ৩ থাকে।' },
  { keywords: ['যোগ', 'বিয়োগ', 'সংখ্যা', 'স্থানীয়'], subjectHints: ['গণিত'], word: 'স্থানীয় মান', meaning: 'কোনো অঙ্ক সংখ্যার যে অবস্থানে থাকে তার মান', example: '২৪৫ সংখ্যায় ৪-এর স্থানীয় মান ৪০ (৪ দশক)।' },
  { keywords: ['জ্যামিতি', 'কোণ', 'ত্রিভুজ', 'বর্গ', 'আয়ত'], subjectHints: ['গণিত'], word: 'সমকোণ', meaning: '৯০ ডিগ্রি পরিমাপের কোণ', example: 'বর্গ ও আয়তক্ষেত্রের প্রতিটি কোণ সমকোণ।' },
  { keywords: ['জ্যামিতি', 'ত্রিভুজ', 'পরিমাপ', 'ক্ষেত্রফল'], subjectHints: ['গণিত'], word: 'পরিসীমা', meaning: 'কোনো আবদ্ধ জ্যামিতিক ক্ষেত্রের চারপাশের মোট দৈর্ঘ্য', example: 'একটি বর্গের প্রতি বাহু ৪ সেমি হলে পরিসীমা ১৬ সেমি।' },
  { keywords: ['শতকরা', 'দশমিক'], subjectHints: ['গণিত'], word: 'শতকরা (%)', meaning: 'প্রতি ১০০ ভাগের মধ্যে কত ভাগ তার হিসাব', example: '২৫% বলতে ১০০ ভাগের মধ্যে ২৫ ভাগ বোঝায়।' },
  { keywords: ['গ.সা.গু', 'ল.সা.গু', 'গুণনীয়ক', 'গুণিতক'], subjectHints: ['গণিত'], word: 'গ.সা.গু.', meaning: 'গরিষ্ঠ সাধারণ গুণনীয়ক (সর্বোচ্চ সাধারণ উৎপাদক)', example: '১২ ও ১৮-এর গ.সা.গু. হলো ৬।' },
  { keywords: ['পরিমাপ', 'সময়', 'ওজন', 'দৈর্ঘ্য'], subjectHints: ['গণিত'], word: 'আদর্শ একক', meaning: 'পরিমাপের সর্বজনস্বীকৃত নির্দিষ্ট মাপ (মিটার, গ্রাম, লিটার)', example: '১ মিটার = ১০০ সেন্টিমিটার।' },

  // বিজ্ঞান ও বাংলাদেশ ও বিশ্বপরিচয়
  { keywords: ['উদ্ভিদ', 'প্রাণী', 'পরিবেশ', 'খাদ্যশৃঙ্খল'], word: 'বাস্তুসংস্থান', meaning: 'পরিবেশের জড় ও জীব উপাদানের পারস্পরিক সম্পর্ক', example: 'পুকুর ও বন একেকটি প্রাকৃতিক বাস্তুসংস্থান।' },
  { keywords: ['উদ্ভিদ', 'খাদ্য'], word: 'সালোকসংশ্লেষণ', meaning: 'সূর্যালোকের সাহায্যে সবুজ উদ্ভিদের নিজের খাদ্য তৈরির প্রক্রিয়া', example: 'উদ্ভিদ পাতায় সালোকসংশ্লেষণ প্রক্রিয়ায় খাদ্য তৈরি করে।' },
  { keywords: ['পানি', 'জলীয়', 'বৃষ্টি'], word: 'ঘনীভবন', meaning: 'তাপ হারিয়ে জলীয় বাষ্পের তরল পানিতে পরিণত হওয়ার প্রক্রিয়া', example: 'জলীয় বাষ্প উপরে উঠে ঘনীভবন প্রক্রিয়ায় মেঘ তৈরি করে।' },
  { keywords: ['বায়ু', 'আবহাওয়া', 'জলবায়ু'], word: 'জলবায়ু', meaning: 'কোনো স্থানের দীর্ঘ সময়ের (৩০–৪০ বছরের) আবহাওয়ার গড় অবস্থা', example: 'বাংলাদেশের জলবায়ু নাতিশীতোষ্ণ ও ক্রান্তীয় মৌসুমি।' },
  { keywords: ['সৌরজগৎ', 'গ্রহ', 'পৃথিবী', 'মহাবিশ্ব'], word: 'সৌরজগৎ', meaning: 'সূর্য এবং তার চারদিকে ঘূর্ণায়মান গ্রহ, উপগ্রহ নিয়ে গঠিত জগৎ', example: 'পৃথিবী সৌরজগতের একটি জীব-বসবাসযোগ্য গ্রহ।' },
  { keywords: ['খাদ্য', 'পুষ্টি', 'স্বাস্থ্য'], word: 'সুষম খাদ্য', meaning: 'শরীরের প্রয়োজনীয় সকল পুষ্টি উপাদান সঠিক পরিমাণে থাকা খাদ্য', example: 'ভাত, ডাল, মাছ, সবজি ও ফল সুষম খাদ্যের অংশ।' },
  { keywords: ['মানবাধিকার', 'নাগরিক', 'সমাজ', 'পরিবার'], word: 'মানবাধিকার', meaning: 'জন্মগতভাবে প্রতিটি মানুষের প্রাপ্য মৌলিক অধিকার', example: 'শিক্ষা ও নিরাপত্তা পাওয়া প্রতিটি শিশুর মানবাধিকার।' },
  { keywords: ['দুর্যোগ', 'বন্যা', 'ঘূর্ণিঝড়'], word: 'প্রাকৃতিক দুর্যোগ', meaning: 'প্রকৃতির আকস্মিক পরিবর্তনে সৃষ্ট বড় ক্ষয়ক্ষতির ঘটনা', example: 'ঘূর্ণিঝড় ও বন্যা বাংলাদেশের প্রধান প্রাকৃতিক দুর্যোগ।' },

  // ধর্ম ও নৈতিকতা + স্বাস্থ্য ও শিল্পকলা
  { keywords: ['ইসলাম', 'ঈমান', 'কালিমা', 'সালাত', 'নামাজ'], word: 'ইবাদত', meaning: 'আল্লাহর নির্দেশ মেনে বিনয়ের সাথে তাঁর উপাসনা ও ভালো কাজ করা', example: 'সালাত আদায় করা ও সত্য কথা বলা শ্রেষ্ঠ ইবাদত।' },
  { keywords: ['আখলাক', 'সততা', 'নৈতিক', 'চরিত্র'], word: 'আখলাক', meaning: 'মানুষের সুন্দর চরিত্র, বিনয় ও উত্তম আচরণ', example: 'সত্যবাদিতা ও পরোপকার উত্তম আখলাকের নিদর্শন।' },
  { keywords: ['হিন্দু', 'ঈশ্বর', 'প্রার্থনা', 'পূজা'], word: 'শ্রদ্ধা', meaning: 'ভক্তি, সম্মান ও পবিত্র ভালোবাসার প্রকাশ', example: 'পিতা-মাতা, গুরুজন ও শিক্ষকের প্রতি শ্রদ্ধা রাখা কর্তব্য।' },
  { keywords: ['বৌদ্ধ', 'পঞ্চশীল', 'মৈত্রী', 'অহিংসা'], word: 'মৈত্রী', meaning: 'সকল প্রাণীর প্রতি ভালোবাসা, দয়া ও বন্ধুত্বপূর্ণ মনোভাব', example: 'গৌতম বুদ্ধ জগতের সকল প্রাণীর প্রতি মৈত্রীর শিক্ষা দিয়েছেন।' },
  { keywords: ['খ্রিষ্ট', 'যিশু', 'ক্ষমা', 'প্রেম'], word: 'সহমর্মিতা', meaning: 'অন্যের কষ্ট অনুভব করে সাহায্য করার মানসিকতা', example: 'বিপদগ্রস্ত মানুষের পাশে দাঁড়ানো প্রকৃত সহমর্মিতা।' },
  { keywords: ['স্বাস্থ্য', 'পরিচ্ছন্নতা', 'ব্যায়াম'], word: 'স্বাস্থ্যবিধি', meaning: 'রোগমুক্ত ও সুস্থ থাকার জন্য নিয়মিত পরিচ্ছন্নতা ও নিয়ম পালন', example: 'খাবারের আগে সাবান দিয়ে হাত ধোয়া জরুরি স্বাস্থ্যবিধি।' },
  { keywords: ['শিল্পকলা', 'অঙ্কন', 'রং'], word: 'সৃজনশীলতা', meaning: 'নিজের কল্পনা ও দক্ষতা দিয়ে নতুন কিছু সৃষ্টি করার ক্ষমতা', example: 'ছবি আঁকা ও মাটির কাজ শিশুর সৃজনশীলতা বাড়ায়।' },
];

function buildWordMeanings(
  plan: LessonPlanItem,
  matchedUnit: TextbookUnitPassage | null
): CompanionWordMeaning[] {
  const hay = `${plan.chapter} ${plan.lessonTitle} ${plan.learningOutcomes.join(' ')}`.toLowerCase();
  const tokens = extractSearchTokens(hay);

  const selected: CompanionWordMeaning[] = [];
  const seenWords = new Set<string>();

  if (matchedUnit && matchedUnit.wordMeanings.length > 0) {
    for (const w of matchedUnit.wordMeanings) {
      if (selected.length >= 5) break;
      if (!seenWords.has(w.word)) {
        seenWords.add(w.word);
        selected.push({ word: w.word, meaning: w.meaning, example: w.example });
      }
    }
    if (selected.length >= 4) {
      return selected.slice(0, 5);
    }
  }

  // 1. English for Today -> Pull real words from ENGLISH_VOCABULARY_500
  if (plan.subject === 'English for Today') {
    const scoredEn = ENGLISH_VOCABULARY_500.map((w) => {
      const wHay = `${w.word} ${w.category} ${w.bengaliMeaning} ${w.exampleEn}`.toLowerCase();
      let score = 0;
      for (const t of tokens) {
        if (wHay.includes(t)) score += t.length >= 4 ? 4 : 2;
      }
      if (plan.classLevel.includes('প্রথম') || plan.classLevel.includes('দ্বিতীয়') || plan.classLevel.includes('তৃতীয়')) {
        if (w.level === '৫–৭ বছর') score += 1;
      } else if (w.level === '৮–১০ বছর') {
        score += 1;
      }
      return { w, score };
    });

    scoredEn.sort((a, b) => b.score - a.score);
    const hasTokenHits = scoredEn[0] && scoredEn[0].score >= 3;
    const pool = hasTokenHits ? scoredEn.slice(0, 12) : scoredEn.slice(0, 60);
    const offset =
      plan.id.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0) %
      Math.max(1, pool.length - 5);

    const extraEn = (hasTokenHits ? pool : pool.slice(offset)).slice(0, 5).map(({ w }) => ({
      word: `${w.word} (${w.pronunciation})`,
      meaning: w.bengaliMeaning,
      example: `${w.exampleEn} — (${w.exampleBn})`,
    }));
    for (const item of extraEn) {
      if (selected.length >= 5) break;
      if (!seenWords.has(item.word)) {
        seenWords.add(item.word);
        selected.push(item);
      }
    }
    if (selected.length >= 4) return selected;
  }

  // 2. Bangla / Math / Science / BGS / Religion / Pre-Primary
  const scoredDict = GENERAL_VOCAB_DICT.map((entry) => {
    let score = 0;
    for (const kw of entry.keywords) {
      if (hay.includes(kw.toLowerCase())) score += 5;
    }
    if (entry.subjectHints) {
      if (entry.subjectHints.some((s) => plan.subject.includes(s))) {
        score += 2;
      } else {
        score -= 4;
      }
    } else if (plan.subject.includes('বাংলা') && GENERAL_VOCAB_DICT.indexOf(entry) < 16) {
      score += 1;
    }
    return { entry, score };
  });

  scoredDict.sort((a, b) => b.score - a.score);

  for (const item of scoredDict) {
    if (selected.length >= 5) break;
    if (item.score <= 0 && selected.length >= 3) break;
    if (seenWords.has(item.entry.word)) continue;
    seenWords.add(item.entry.word);
    selected.push({
      word: item.entry.word,
      meaning: item.entry.meaning,
      example: item.entry.example,
    });
  }

  // Fill up to 5 with authentic subject fallback terms if needed
  const fallbackTerms: CompanionWordMeaning[] =
    plan.subject === 'প্রাথমিক গণিত'
      ? [
          { word: 'সমাধান', meaning: 'গাণিতিক সমস্যার যুক্তিপূর্ণ নির্ণিত উত্তর', example: 'ধাপে ধাপে অঙ্কটির সঠিক সমাধান নির্ণয় করি।' },
          { word: 'মানসাঙ্ক', meaning: 'খাতা-কলম ছাড়াই মনে মনে হিসাব করা', example: 'প্রতিদিন ৫ মিনিট মানসাঙ্ক চর্চা করলে হিসাব দ্রুত হয়।' },
          { word: 'অনুশীলন', meaning: 'নিয়মিত চর্চা বা পুনরায় অভ্যাস করা', example: 'পাঠ্যবইয়ের অনুশীলনীর অঙ্কগুলো বাড়িতে চর্চা করো।' },
        ]
      : [
          { word: 'মূলভাব', meaning: 'কোনো গল্প, কবিতা বা অনুচ্ছেদের সারমর্ম ও প্রধান শিক্ষা', example: 'পাঠ শেষে শিক্ষার্থীরা গল্পের মূলভাব নিজের ভাষায় বলবে।' },
          { word: 'দলীয় কাজ', meaning: 'সহপাঠীদের সাথে মিলেমিশে নির্ধারিত কাজ সম্পন্ন করা', example: 'দলীয় কাজের মাধ্যমে সবার অংশগ্রহণ নিশ্চিত হয়।' },
          { word: 'অনুশীলন', meaning: 'নতুন শেখা বিষয় বারবার চর্চা ও অভ্যাস করা', example: 'শুদ্ধ বানান ও উচ্চারণের জন্য নিয়মিত অনুশীলন প্রয়োজন।' },
        ];

  for (const fb of fallbackTerms) {
    if (selected.length >= 5) break;
    if (!seenWords.has(fb.word)) {
      seenWords.add(fb.word);
      selected.push(fb);
    }
  }

  return selected.slice(0, 5);
}

function pickTextbookQuestions(
  plan: LessonPlanItem,
  sortedQuestions: QuestionItem[],
  wordMeanings: CompanionWordMeaning[],
  matchedUnit: TextbookUnitPassage | null
): { questions: CompanionTextbookQuestion[]; usedIds: Set<string> } {
  const usedIds = new Set<string>();
  const out: CompanionTextbookQuestion[] = [];
  const topic = extractTopicHeadline(plan);
  const pageNote = matchedUnit?.pageRange ? `পৃষ্ঠা ${matchedUnit.pageRange}` : extractPageNote(plan);
  const isEnglish = plan.subject === 'English for Today';

  // 1. Prepend authentic exercise questions directly from matched NCTB textbook unit
  if (matchedUnit && matchedUnit.exerciseQuestions.length > 0) {
    for (let i = 0; i < matchedUnit.exerciseQuestions.length; i++) {
      if (out.length >= 3) break;
      const ex = matchedUnit.exerciseQuestions[i];
      out.push({
        id: `tb-unit-${matchedUnit.id}-${i}`,
        label: ex.label || `পাঠ্যবই অনুশীলনী (পৃষ্ঠা ${matchedUnit.pageRange})`,
        question: ex.question,
        answerHint: ex.answerHint,
      });
    }
  }

  // 2. Supplement with short/comprehension/fill-in textbook exercise items from questionBank
  const exerciseCandidates = sortedQuestions.filter(
    (q) =>
      q.type === 'সংক্ষিপ্ত প্রশ্ন' ||
      q.type === 'রচনামূলক প্রশ্ন' ||
      q.type === 'শূন্যস্থান পূরণ'
  );

  for (const q of exerciseCandidates) {
    if (out.length >= 4) break;
    if (out.some((existing) => existing.question.trim() === q.question.trim())) continue;
    usedIds.add(q.id);
    out.push({
      id: `tb-${q.id}`,
      label: `অনুশীলন ব্যাংক (${q.type})`,
      question: q.question,
      answerHint: q.answer,
    });
  }

  // 3. Ensure at least 2–3 direct textbook comprehension/vocabulary prompts if still under target
  if (out.length < 3) {
    if (isEnglish) {
      out.push({
        id: `tb-syn-${plan.id}-1`,
        label: 'Read & Answer (পাঠ্যবইয়ের অনুশীলনী)',
        question: `Read the passage on "${topic}" (${pageNote}) carefully and make 2 short sentences using any two new words.`,
        answerHint: wordMeanings
          .slice(0, 2)
          .map((w) => w.example)
          .join(' | '),
      });
      if (out.length < 3) {
        out.push({
          id: `tb-syn-${plan.id}-2`,
          label: 'Vocabulary Match (শব্দার্থ ও বানান)',
          question: `Write the Bengali meanings of: ${wordMeanings
            .slice(0, 3)
            .map((w) => w.word.split(' (')[0])
            .join(', ')}.`,
          answerHint: wordMeanings
            .slice(0, 3)
            .map((w) => `${w.word.split(' (')[0]} = ${w.meaning}`)
            .join(', '),
        });
      }
    } else {
      out.push({
        id: `tb-syn-${plan.id}-1`,
        label: `পাঠ্যবইয়ের প্রশ্ন (${pageNote})`,
        question: `"${topic}" পাঠ্যাংশটি পড়ে মূল কথাটি ২–৩টি বাক্যে লেখো এবং নিচের শব্দগুলোর অর্থ বলো: ${wordMeanings
          .slice(0, 3)
          .map((w) => w.word)
          .join(', ')}।`,
        answerHint: `${plan.learningOutcomes[0] || topic} (${wordMeanings
          .slice(0, 2)
          .map((w) => `${w.word}: ${w.meaning}`)
          .join('; ')})`,
      });
      if (out.length < 3) {
        out.push({
          id: `tb-syn-${plan.id}-2`,
          label: 'অনুশীলনী যাচাই (মৌখিক ও লিখিত)',
          question:
            plan.evaluation[0] ||
            `"${topic}" পাঠের (${pageNote}) প্রধান শিক্ষণীয় দিকটি উদাহরণসহ বর্ণনা করো।`,
          answerHint: plan.presentation[0] || plan.learningOutcomes.join(' '),
        });
      }
    }
  }

  return { questions: out.slice(0, 4), usedIds };
}

function buildVisualAndDigitalAids(
  plan: LessonPlanItem,
  topicHeadline: string,
  wordMeanings: CompanionWordMeaning[],
  nctbCtx: { entry?: NctbBookEntry; part?: NctbPart }
): CompanionVisualAndDigitalAids {
  const poster = buildLessonPosterSvg(
    plan,
    topicHeadline,
    wordMeanings.map((w) => w.word.split(' (')[0])
  );

  const pageNote = extractPageNote(plan);
  const subject = plan.subject;
  const hay = `${plan.chapter} ${plan.lessonTitle}`.toLowerCase();

  const generalMaterials = Array.from(
    new Set([...plan.materials, ...(nctbCtx.part?.teachingMaterials || [])])
  );

  // Pictures tailored to subject & topic
  const pictures: string[] = [];
  if (subject === 'English for Today') {
    pictures.push(`"${topicHeadline}"-এর রঙিন ছবির ফ্ল্যাশকার্ড (Word & Picture Cards)`);
    pictures.push('বাক্য গঠনের জন্য পাপেট/স্টোরি বোর্ড ছবি ও অক্ষর কার্ড');
  } else if (subject === 'প্রাথমিক গণিত') {
    pictures.push(
      /জ্যামিতি|ত্রিভুজ|বর্গ|কোণ/.test(hay)
        ? 'ত্রিভুজ, চতুর্ভুজ, বৃত্ত ও কোণের রঙিন জ্যামিতিক চিত্র কার্ড'
        : 'বাস্তব উপকরণ (কাঠি, পুঁতি, দশের আঁটি) ও সংখ্যারেখার রঙিন ছবি'
    );
    pictures.push('ভগ্নাংশ/পরিমাপ বা কথার অঙ্ক বোঝানোর ধাপভিত্তিক দৃশ্যমান চিত্র');
  } else if (subject.includes('বিজ্ঞান')) {
    pictures.push(`"${topicHeadline}" বিষয়ক বৈজ্ঞানিক চিত্র ও ধাপভিত্তিক পর্যবেক্ষণ কার্ড`);
    pictures.push('বাস্তব নমুনা বা পরিবেশের রঙিন আলোকচিত্র');
  } else if (subject.includes('বিশ্বপরিচয়')) {
    pictures.push('বাংলাদেশের মানচিত্র, জাতীয় পতাকা ও ঐতিহাসিক স্থানের আলোকচিত্র');
    pictures.push('বীর মুক্তিযোদ্ধা / সামাজিক পেশাজীবীদের সচিত্র কার্ড');
  } else {
    pictures.push(`"${topicHeadline}" (${pageNote})-এর বিষয়বস্তুভিত্তিক রঙিন গল্প ও ছবির কার্ড`);
    pictures.push('নতুন শব্দ ও যুক্তবর্ণ চেনার জন্য সচিত্র ফ্ল্যাশকার্ড');
  }

  // Posters
  const posters: string[] = [
    poster.posterTitle,
    `পাঠের মূল শব্দার্থ ও অনুশীলন সারণি সংবলিত শ্রেণিকক্ষ দেয়াল পোস্টার (${plan.classLevel})`,
  ];
  if (subject.includes('বিজ্ঞান') || subject.includes('বিশ্বপরিচয়')) {
    posters.push('রঙিন ডায়াগ্রাম চার্ট ও দলীয় কাজের উপস্থাপনা পোস্টার পেপার');
  } else if (subject === 'প্রাথমিক গণিত') {
    posters.push('নামতা / সূত্র ও একক রূপান্তর শ্রেণিকক্ষ দেয়াল চার্ট');
  }

  // Digital materials
  const digitalMaterials: string[] = [
    `NCTB অফিসিয়াল ই-বুক ও শিক্ষক সহায়িকা PDF (${nctbCtx.entry?.bookTitle || subject}, ${pageNote})`,
    `মাল্টিমিডিয়া প্রেজেন্টেশন স্লাইড / স্মার্টবোর্ড ডিসপ্লে: "${topicHeadline}"-এর দৃশ্যমান উপাত্ত`,
    subject === 'English for Today'
      ? 'প্রমিত ইংরেজি উচ্চারণ ও ছড়ার (Audio/Phonics Clip) অডিও-ভিজ্যুয়াল ক্লিপ'
      : 'মুক্তপাঠ / কিশোর বাতায়ন ও প্রাথমিক ডিজিটাল কনটেন্ট (অডিও-ভিডিও ও অ্যানিমেশন ক্লিপ)',
    'শিক্ষকের ল্যাপটপ বা ট্যাবলেট / প্রজেক্টর এবং অফলাইন ছবি-পোস্টার স্লাইড ডেক',
  ];

  return {
    generalMaterials,
    pictures,
    posters,
    digitalMaterials,
    posterDataUri: poster.posterDataUri,
    posterTitle: poster.posterTitle,
    posterCaption: poster.posterCaption,
    nctbBookTitle: nctbCtx.entry?.bookTitle || `${plan.classLevel} · ${plan.subject}`,
    nctbBookUrl: nctbCtx.entry?.nctbPortalUrl || 'https://www.nctb.gov.bd/',
  };
}

function buildMemorizationItems(
  plan: LessonPlanItem,
  relatedQuestions: CompanionSuggestionItem[]
): string[] {
  const topic = extractTopicHeadline(plan);
  const pageNote = extractPageNote(plan);
  const subject = plan.subject;
  const hay = `${plan.chapter} ${plan.lessonTitle}`.toLowerCase();
  const items: string[] = [];

  if (subject === 'আমার বাংলা বই' || subject === 'আমার বই' || subject.includes('এসো লিখতে শিখি')) {
    if (hay.includes('স্বরবর্ণ') || hay.includes('ব্যঞ্জনবর্ণ') || hay.includes('কার') || hay.includes('ফলা')) {
      items.push(`বর্ণ ও কার-ফলা শুদ্ধ উচ্চারণে ক্রমানুসারে মুখস্থ বলা ও না দেখে লেখা (${topic})।`);
    } else if (hay.includes('ছড়া') || hay.includes('কবিতা') || hay.includes('গান')) {
      items.push(`"${topic}" ছড়া/কবিতার নির্ধারিত ৪–৮ চরণ বিরামচিহ্ন ও তাল-ছন্দসহ মুখস্থ আবৃত্তি।`);
    } else {
      items.push(`"${topic}" পাঠের (${pageNote}) নতুন ৫টি শব্দের বানান, অর্থ ও বাক্য গঠন মুখস্থ করা।`);
    }
    items.push('পাঠের মূলভাব ও যুক্তবর্ণ ভেঙে দুটি করে নতুন শব্দ মুখস্থ আয়ত্ত করা।');
  } else if (subject === 'English for Today') {
    items.push(`Key Vocabulary from "${topic}" (${pageNote}): ৫–৮টি নতুন ইংরেজি শব্দের বানান (Spelling) ও বাংলা অর্থ মুখস্থ।`);
    items.push('পাঠের নির্ধারিত Alphabet / Phonics Sound / Dialogue বাক্যগুলো প্রমিত উচ্চারণে মুখস্থ বলা ও লেখা।');
  } else if (subject === 'প্রাথমিক গণিত') {
    if (hay.includes('নামতা') || hay.includes('গুণ') || hay.includes('ভাগ')) {
      items.push('সংশ্লিষ্ট সংখ্যার গুণের নামতা (১–১০/১২) মুখে মুখে দ্রুত বলা ও না দেখে লেখা।');
    } else if (hay.includes('ভগ্নাংশ') || hay.includes('দশমিক') || hay.includes('শতকরা')) {
      items.push(`"${topic}"-এর মূল সূত্র, সংজ্ঞা ও ভগ্নাংশ-শতকরা রূপান্তর নিয়ম মুখস্থ রাখা।`);
    } else if (hay.includes('জ্যামিতি') || hay.includes('আকৃতি') || hay.includes('পরিমাপ')) {
      items.push('জ্যামিতিক সংজ্ঞা, বৈশিষ্ট্য এবং পরিমাপের একক রূপান্তর (যেমন: ১ মি. = ১০০ সেমি., ১ কেজি = ১০০০ গ্রাম) মুখস্থ করা।');
    } else {
      items.push(`"${topic}" (${pageNote}) অনুশীলনীর গাণিতিক নিয়ম, চিহ্ন ও মানসাঙ্ক সূত্র মুখস্থ আয়ত্ত করা।`);
    }
  } else if (subject.includes('বিজ্ঞান')) {
    items.push(`"${topic}" পাঠের প্রধান বৈজ্ঞানিক সংজ্ঞা ও কমপক্ষে ৩টি মূল বৈশিষ্ট্য/পার্থক্য মুখস্থ করা।`);
    items.push(`পাঠ্যবইয়ের ${pageNote} থেকে গুরুত্বপূর্ণ ৩–৫টি এক-কথায় উত্তর ও উদাহরণ আয়ত্ত করা।`);
  } else if (subject === 'বাংলাদেশ ও বিশ্বপরিচয়') {
    items.push(`"${topic}"-এর গুরুত্বপূর্ণ ঐতিহাসিক সাল, তারিখ, স্থান ও ব্যক্তিত্বের নাম মুখস্থ করা।`);
    items.push(`সামাজিক ও নাগরিক দায়িত্ব সংক্রান্ত মূল পয়েন্টগুলো (${pageNote}) ক্রমানুসারে আয়ত্ত করা।`);
  } else if (subject.includes('ইসলাম')) {
    items.push(`"${topic}" সংশ্লিষ্ট নির্ধারিত কালিমা / ছোট সূরা ও দোয়া শুদ্ধ তাজবিদসহ অর্থ মুখস্থ বলা।`);
    items.push('ইবাদত ও আখলাকের মূল নিয়ম ও ভালো কাজের শিক্ষাগুলো মুখস্থ ও চর্চা করা।');
  } else if (subject.includes('হিন্দু') || subject.includes('বৌদ্ধ') || subject.includes('খ্রিষ্ট')) {
    items.push(`"${topic}" পাঠের নির্ধারিত প্রার্থনা / শ্লোক / ত্রিশরণ বা নৈতিক উপদেশ অর্থসহ মুখস্থ করা।`);
  } else {
    items.push(`"${topic}" (${pageNote}) অংশের মূল নিয়ম, শপথ বা ছড়া ও স্বাস্থ্য/শিল্প নির্দেশনা মুখস্থ আয়ত্ত করা।`);
  }

  relatedQuestions.slice(0, 2).forEach((rq) => {
    const cleanQ = rq.question.replace(/\s+/g, ' ').trim();
    const cleanA = rq.answer.replace(/\s+/g, ' ').trim();
    if (cleanQ && cleanA && cleanA.length <= 140) {
      items.push(`গুরুত্বপূর্ণ তথ্য মুখস্থ: ${cleanQ} — উত্তর: ${cleanA}`);
    }
  });

  return items.slice(0, 4);
}

function buildStructuredHomework(plan: LessonPlanItem): CompanionHomeworkPlan {
  const topic = extractTopicHeadline(plan);
  const pageNote = extractPageNote(plan);
  const isEnglish = plan.subject === 'English for Today';
  const isMath = plan.subject === 'প্রাথমিক গণিত';
  const isPP = plan.classLevel === 'প্রাক-প্রাথমিক';

  if (isPP) {
    return {
      primaryHomework: plan.homework,
      writtenTask: `অনুশীলন খাতায় "${topic}" (${pageNote}) অংশের দাগ টানা, বর্ণ বা সংখ্যা চিহ্ন রঙ ও পেন্সিল দিয়ে অনুশীলন করা।`,
      memorizeTask: 'আজকের শেখা ছড়া, ধ্বনি বা সংখ্যার নাম বাড়িতে মা-বাবাকে আনন্দসহকারে শোনানো।',
      practicalTask: 'আশেপাশের পরিবেশ থেকে আজকের পাঠ সংশ্লিষ্ট ২টি জিনিস চিনে নাম বলা।',
    };
  }

  if (isEnglish) {
    return {
      primaryHomework: plan.homework,
      writtenTask: `Write 5–8 new words and 3 short sentences from "${topic}" (${pageNote}) cleanly in the homework notebook.`,
      memorizeTask: 'বাড়িতে নতুন শব্দের বানান, বাংলা অর্থ এবং পাঠ্যাংশের সংলাপ/ছড়া (Rhyme) জোরে পড়ে মুখস্থ করে আসা।',
      practicalTask: 'পাঠের বিষয়বস্তু নিয়ে বাড়ির বড়দের বা সহপাঠীর সাথে ২ মিনিট ইংরেজিতে বলার অনুশীলন করা।',
    };
  }

  if (isMath) {
    return {
      primaryHomework: plan.homework,
      writtenTask: `পাঠ্যবইয়ের ${pageNote} থেকে "${topic}"-এর ক্লাসে করানো নিয়ম অনুসরণ করে ২–৩টি অনুরূপ সমস্যা খাতায় সমাধান করে আনা।`,
      memorizeTask: 'আজকের পাঠের সংশ্লিষ্ট নামতা / সূত্র / একক রূপান্তর না দেখে বলার জন্য মুখস্থ করা।',
      practicalTask: 'বাস্তব উপকরণ (কাঠি, পাতা বা টাকার নোট/দৈনন্দিন হিসাব) দিয়ে ১টি নিজের তৈরি কথার অঙ্ক খাতায় লিখে আনা।',
    };
  }

  return {
    primaryHomework: plan.homework,
    writtenTask: `পাঠ্যবইয়ের ${pageNote} অনুসারে "${topic}" অংশ থেকে মূল ৩টি সংক্ষিপ্ত প্রশ্ন ও শব্দার্থ বাড়ির কাজের খাতায় সুন্দর হাতের লেখায় লিখে আনা।`,
    memorizeTask: 'উপরে নির্ধারিত মূল সংজ্ঞা, কবিতা/তথ্য, শব্দার্থ ও ছোট প্রশ্নগুলো বাসায় ভালোভাবে পড়ে মুখস্থ করে আসা (পরবর্তী ক্লাসে মৌখিক যাচাই হবে)।',
    practicalTask: `অভিভাবকের তত্ত্বাবধানে "${topic}" বিষয়ক একটি ছবি/চার্ট/দৈনন্দিন উদাহরণ খাতায় নোট করে নিয়ে আসা।`,
  };
}

export function buildLessonPlanCompanion(
  plan: LessonPlanItem,
  questionBank: QuestionItem[],
  selectedTextbookUnitId?: string | null
): LessonPlanCompanionPack {
  const topicHeadline = extractTopicHeadline(plan);
  const pageNote = extractPageNote(plan);
  const cleanChapter = extractCleanChapterTitle(plan);
  const nctbCtx = resolveNctbBookContext(plan);
  const resolvedBook = resolveTextbookExcerpt(plan);
  const overrideUnit = selectedTextbookUnitId
    ? resolvedBook.bookUnits.find((u) => u.id === selectedTextbookUnitId) || null
    : null;
  const matchedUnit = overrideUnit || resolvedBook.passage;

  const sortedQuestions = scoreAndSortQuestions(plan, questionBank);
  const wordMeanings = buildWordMeanings(plan, matchedUnit);
  const readingPassage = buildReadingPassage(plan, nctbCtx, matchedUnit);
  const { questions: textbookQuestions, usedIds } = pickTextbookQuestions(
    plan,
    sortedQuestions,
    wordMeanings,
    matchedUnit
  );
  const relatedQuestions = pickRelatedQuestions(plan, sortedQuestions, usedIds);
  const visualAndDigitalAids = buildVisualAndDigitalAids(
    plan,
    topicHeadline,
    wordMeanings,
    nctbCtx
  );
  const memorizationItems = buildMemorizationItems(plan, relatedQuestions);
  const homeworkPlan = buildStructuredHomework(plan);

  const suggestionTip = `${plan.classLevel} · ${plan.subject} (${
    plan.term || 'বার্ষিক'
  }) মূল্যায়নে এই পাঠের ধারাবাহিক ও সামষ্টিক পরীক্ষার জন্য উপরের ★ চিহ্নিত প্রশ্নগুলো বিশেষ গুরুত্বপূর্ণ।`;

  return {
    lessonTitleBanner: plan.lessonTitle,
    chapterAndPageNote: matchedUnit
      ? `${matchedUnit.bookTitle} · ${matchedUnit.chapterHeading} (পৃষ্ঠা: ${matchedUnit.pageRange})`
      : `${cleanChapter} · ${pageNote}`,
    activeTextbookUnitId: matchedUnit?.id,
    bookUnits: resolvedBook.bookUnits.map((u) => ({
      id: u.id,
      subSectionTitle: u.subSectionTitle,
      chapterHeading: u.chapterHeading,
      pageRange: u.pageRange,
    })),
    readingPassage,
    wordMeanings,
    textbookQuestions,
    visualAndDigitalAids,
    memorizationItems,
    homeworkPlan,
    relatedQuestions,
    suggestionTip,
  };
}
