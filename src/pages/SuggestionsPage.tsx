import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Plus,
  Trash2,
  Printer,
  FilePlus2,
  Sparkles,
  BookOpen,
  Layers,
  FileText,
  Search,
  Check,
  Copy,
  Eye,
  EyeOff,
  ArrowUp,
  ArrowDown,
  RotateCcw,
  X,
  FileDown,
} from 'lucide-react';
import { PageShell } from '../components/PageShell';
import { OfficialA4Letterhead } from '../components/OfficialEmblems';
import { CLASS_LEVELS, SUBJECTS_BY_CLASS } from '../data/curriculum';
import { getBlueprintFor } from '../data/questionStructures';
import { useQuestionBank } from '../hooks/useQuestionBank';
import { QuestionItem, RouteKey, TeacherProfile } from '../types';
import { getFormattedBanglaDate, toBanglaDigit } from '../utils/bangla';
import { exportElementToA4Pdf } from '../utils/pdfExport';
import { triggerSmartPrint } from '../utils/printHelper';
import { smartExportWord } from '../utils/wordExport';

export type StudioTab = 'bank' | 'blueprint' | 'paper';

interface SuggestionsPageProps {
  profile: TeacherProfile;
  onNavigate: (route: RouteKey) => void;
  initialTab?: StudioTab;
}

interface PaperQuestion {
  id: string;
  sourceId?: string;
  type: QuestionItem['type'];
  subCategory?: string;
  chapter?: string;
  text: string;
  options?: string[];
  answer?: string;
  marks: number;
}

const SECTION_ORDER: {
  type: QuestionItem['type'];
  heading: string;
  engHeading: string;
}[] = [
  {
    type: 'সঠিক উত্তর',
    heading: '১। সঠিক উত্তরটি খাতায় লেখ (বহুনির্বাচনি)',
    engHeading: '1. Choose the correct answer (MCQ):',
  },
  {
    type: 'শূন্যস্থান পূরণ',
    heading: '২। উপযুক্ত শব্দ দিয়ে শূন্যস্থান পূরণ করো',
    engHeading: '2. Fill in the blanks with appropriate words:',
  },
  {
    type: 'সংক্ষিপ্ত প্রশ্ন',
    heading: '৩। সংক্ষিপ্ত উত্তর প্রশ্ন ও ব্যাকরণ / অনুশীলন',
    engHeading: '3. Answer the short questions / WH / Grammar:',
  },
  {
    type: 'রচনামূলক প্রশ্ন',
    heading: '৪। যোগ্যতাভিত্তিক, কাঠামোবদ্ধ ও রচনামূলক প্রশ্ন',
    engHeading: '4. Competency-based, Letter / Form & Composition:',
  },
];

const BANK_PAGE_SIZE = 40;

export default function SuggestionsPage({
  profile,
  onNavigate,
  initialTab = 'bank',
}: SuggestionsPageProps) {
  const [bankQuestions, setBankQuestions] = useQuestionBank();
  const [visibleBankCount, setVisibleBankCount] = useState(BANK_PAGE_SIZE);
  const [activeTab, setActiveTab] = useState<StudioTab>(initialTab);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  // Curriculum selectors (supports 'সকল শ্রেণি' & 'সকল বিষয়' in Question Bank tab)
  const [classLevel, setClassLevel] = useState<string>('পঞ্চম শ্রেণি');
  const [subject, setSubject] = useState<string>('আমার বাংলা বই');
  const [termFilter, setTermFilter] = useState<string>('সব প্রান্তিক');
  const [chapterFilter, setChapterFilter] = useState<string>('সকল অধ্যায়');
  const [typeFilter, setTypeFilter] = useState<string>('সব ধরন');
  const [subCatFilter, setSubCatFilter] = useState<string>('সব উপ-ধরন');
  const [search, setSearch] = useState('');

  // Question Bank answers & copy state
  const [showAllBankAnswers, setShowAllBankAnswers] = useState(true);
  const [revealedBankIds, setRevealedBankIds] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Add New Question Modal state
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [newForm, setNewForm] = useState<{
    classLevel: string;
    subject: string;
    term: '১ম প্রান্তিক' | '২য় প্রান্তিক' | '৩য় প্রান্তিক';
    chapter: string;
    type: QuestionItem['type'];
    marks: number;
    question: string;
    answer: string;
    addToPaperAlso: boolean;
  }>({
    classLevel: 'পঞ্চম শ্রেণি',
    subject: 'আমার বাংলা বই',
    term: '১ম প্রান্তিক',
    chapter: '',
    type: 'সংক্ষিপ্ত প্রশ্ন',
    marks: 5,
    question: '',
    answer: '',
    addToPaperAlso: false,
  });

  // Paper Header & Configuration
  const [schoolName, setSchoolName] = useState(
    profile.school || '৮২ নং কোলা সরকারি প্রাথমিক বিদ্যালয়'
  );
  const [schoolAddress, setSchoolAddress] = useState(
    `${profile.villagePost || 'কোলা, মাড়িয়ালা'}, ${profile.upazila || 'আশাশুনি'}, ${profile.district || 'সাতক্ষীরা'}`
  );
  const [examName, setExamName] = useState('বার্ষিক মূল্যায়ন পরীক্ষা - ২০২৬');
  const [examDate, setExamDate] = useState(getFormattedBanglaDate());
  const [duration, setDuration] = useState('২ ঘণ্টা ৩০ মিনিট');
  const [includeAnswerSheet, setIncludeAnswerSheet] = useState(false);

  const [paperQuestions, setPaperQuestions] = useState<PaperQuestion[]>([]);
  const [statusNotice, setStatusNotice] = useState('');
  const [exportingPdf, setExportingPdf] = useState(false);
  const [exportingWord, setExportingWord] = useState(false);

  const bankSheetRef = useRef<HTMLDivElement>(null);
  const blueprintSheetRef = useRef<HTMLDivElement>(null);
  const paperRef = useRef<HTMLDivElement>(null);

  // Custom inline paper composer
  const [customType, setCustomType] = useState<QuestionItem['type']>('সংক্ষিপ্ত প্রশ্ন');
  const [customMarks, setCustomMarks] = useState(5);
  const [customText, setCustomText] = useState('');
  const [customAnswer, setCustomAnswer] = useState('');
  const [saveToBankAlso, setSaveToBankAlso] = useState(true);

  // Resolve concrete Class & Subject for Blueprint / Paper Maker even when browsing 'সকল শ্রেণি' or 'সকল বিষয়'
  const resolvedClass = classLevel === 'সকল শ্রেণি' ? 'পঞ্চম শ্রেণি' : classLevel;
  const resolvedSubject =
    subject === 'সকল বিষয়'
      ? SUBJECTS_BY_CLASS[resolvedClass]?.[0] || 'আমার বাংলা বই'
      : subject;

  // Subject list for selected class
  const subjectsForClass = useMemo(() => {
    if (classLevel === 'সকল শ্রেণি') {
      const unique = new Set<string>();
      Object.values(SUBJECTS_BY_CLASS).forEach((arr) => arr.forEach((s) => unique.add(s)));
      return Array.from(unique);
    }
    return SUBJECTS_BY_CLASS[classLevel] || [];
  }, [classLevel]);

  // Blueprint for resolved class & subject
  const blueprint = useMemo(
    () => getBlueprintFor(resolvedClass, resolvedSubject),
    [resolvedClass, resolvedSubject]
  );

  const buildStarterPaper = (cls: string, sub: string) => {
    const bp = getBlueprintFor(cls, sub);
    const pool = bankQuestions.filter((q) => q.classLevel === cls && q.subject === sub);
    const used = new Set<string>();
    const starter: PaperQuestion[] = [];
    bp.sections.forEach((sec) => {
      const matches = pool.filter((q) => q.type === sec.questionType && !used.has(q.id));
      let count = 0;
      for (const item of matches) {
        if (count >= sec.questionCount) break;
        used.add(item.id);
        starter.push({
          id: `auto-${item.id}-${count}`,
          sourceId: item.id,
          type: sec.questionType,
          subCategory: item.subCategory,
          chapter: item.chapter,
          text: item.question,
          options: item.options,
          answer: item.answer,
          marks: sec.marksPerQuestion,
        });
        count += 1;
      }
    });
    return starter;
  };

  // When class changes, align subject, duration & update paper questions cleanly
  const handleClassChange = (nextClass: string) => {
    setClassLevel(nextClass);
    setChapterFilter('সকল অধ্যায়');
    setSubCatFilter('সব উপ-ধরন');
    if (nextClass === 'সকল শ্রেণি') {
      setSubject('সকল বিষয়');
      return;
    }
    const subs = SUBJECTS_BY_CLASS[nextClass] || [];
    const nextSub = subs.includes(subject) ? subject : subs[0] || '';
    setSubject(nextSub);
    const bp = getBlueprintFor(nextClass, nextSub);
    setDuration(bp.duration);
    setPaperQuestions(buildStarterPaper(nextClass, nextSub));
  };

  const handleSubjectChange = (nextSub: string) => {
    setSubject(nextSub);
    setChapterFilter('সকল অধ্যায়');
    setSubCatFilter('সব উপ-ধরন');
    if (nextSub === 'সকল বিষয়') return;
    const bp = getBlueprintFor(resolvedClass, nextSub);
    setDuration(bp.duration);
    setPaperQuestions(buildStarterPaper(resolvedClass, nextSub));
  };

  // Pool matching selected Class (+ 'সকল শ্রেণি'), Subject (+ 'সকল বিষয়'), and Term
  const subjectPool = useMemo(() => {
    return bankQuestions.filter((q) => {
      const mClass = classLevel === 'সকল শ্রেণি' || q.classLevel === classLevel;
      const mSub = subject === 'সকল বিষয়' || q.subject === subject;
      const mTerm = termFilter === 'সব প্রান্তিক' || q.term === termFilter;
      return mClass && mSub && mTerm;
    });
  }, [bankQuestions, classLevel, subject, termFilter]);

  // Chapters & subcategories inside current pool
  const availableChapters = useMemo(() => {
    const set = new Set<string>();
    subjectPool.forEach((q) => {
      if (q.chapter) set.add(q.chapter);
    });
    return Array.from(set);
  }, [subjectPool]);

  const availableSubCats = useMemo(() => {
    const set = new Set<string>();
    subjectPool.forEach((q) => {
      if (q.subCategory) set.add(q.subCategory);
    });
    return Array.from(set);
  }, [subjectPool]);

  // Filtered bank list for browsing & A4 printing
  const filteredBank = useMemo(() => {
    const qLower = search.trim().toLowerCase();
    return subjectPool.filter((q) => {
      const mChap = chapterFilter === 'সকল অধ্যায়' || q.chapter === chapterFilter;
      const mType = typeFilter === 'সব ধরন' || q.type === typeFilter;
      const mSubCat = subCatFilter === 'সব উপ-ধরন' || q.subCategory === subCatFilter;
      const mSearch =
        !qLower ||
        q.question.toLowerCase().includes(qLower) ||
        q.subject.toLowerCase().includes(qLower) ||
        q.chapter.toLowerCase().includes(qLower) ||
        q.answer.toLowerCase().includes(qLower) ||
        (q.subCategory || '').toLowerCase().includes(qLower);
      return mChap && mType && mSubCat && mSearch;
    });
  }, [subjectPool, chapterFilter, typeFilter, subCatFilter, search]);

  useEffect(() => {
    setVisibleBankCount(BANK_PAGE_SIZE);
  }, [classLevel, subject, termFilter, chapterFilter, typeFilter, subCatFilter, search]);

  const visibleBank = useMemo(
    () => filteredBank.slice(0, visibleBankCount),
    [filteredBank, visibleBankCount]
  );

  const totalMarks = useMemo(
    () => paperQuestions.reduce((acc, q) => acc + Number(q.marks || 0), 0),
    [paperQuestions]
  );

  // Initialize starter blueprint paper on first mount if empty
  useEffect(() => {
    if (paperQuestions.length === 0 && bankQuestions.length > 0) {
      setPaperQuestions(buildStarterPaper(resolvedClass, resolvedSubject));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const showToast = (msg: string) => {
    setStatusNotice(msg);
    window.setTimeout(() => setStatusNotice(''), 3400);
  };

  const toggleOneAnswer = (id: string) => {
    setRevealedBankIds((prev) => ({
      ...prev,
      [id]: !(prev[id] ?? showAllBankAnswers),
    }));
  };

  const handleCopyQuestion = async (id: string, qText: string, ans: string) => {
    try {
      await navigator.clipboard.writeText(`প্রশ্ন: ${qText}\nউত্তর: ${ans}`);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1500);
    } catch {
      // ignore clipboard errors gracefully
    }
  };

  // Add or toggle single question from bank into paper
  const addFromBank = (q: QuestionItem) => {
    if (paperQuestions.some((pq) => pq.sourceId === q.id)) {
      setPaperQuestions((prev) => prev.filter((pq) => pq.sourceId !== q.id));
      return;
    }
    const defaultMark =
      q.marks || (q.type === 'রচনামূলক প্রশ্ন' ? 10 : q.type === 'সঠিক উত্তর' ? 2 : 5);
    setPaperQuestions((prev) => [
      ...prev,
      {
        id: `pq-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        sourceId: q.id,
        type: q.type,
        subCategory: q.subCategory,
        chapter: q.chapter,
        text: q.question,
        options: q.options,
        answer: q.answer,
        marks: defaultMark,
      },
    ]);
  };

  // 1-Click Official NCTB Blueprint Paper Generator
  const handleAutoBuildBlueprintPaper = () => {
    if (classLevel === 'সকল শ্রেণি') setClassLevel(resolvedClass);
    if (subject === 'সকল বিষয়') setSubject(resolvedSubject);

    const concreteBp = getBlueprintFor(resolvedClass, resolvedSubject);
    const fullSubjectPool = bankQuestions.filter(
      (q) => q.classLevel === resolvedClass && q.subject === resolvedSubject
    );
    const termPool =
      termFilter === 'সব প্রান্তিক'
        ? fullSubjectPool
        : fullSubjectPool.filter((q) => q.term === termFilter);
    const chapterFocusedPool =
      chapterFilter === 'সকল অধ্যায়'
        ? termPool
        : termPool.filter((q) => q.chapter === chapterFilter);

    const usedIds = new Set<string>();
    const generated: PaperQuestion[] = [];

    concreteBp.sections.forEach((sec) => {
      const exactChapterMatches = chapterFocusedPool.filter(
        (q) => q.type === sec.questionType && !usedIds.has(q.id)
      );
      const exactTermMatches = termPool.filter(
        (q) => q.type === sec.questionType && !usedIds.has(q.id)
      );
      const fallbackSubjectMatches = fullSubjectPool.filter(
        (q) => q.type === sec.questionType && !usedIds.has(q.id)
      );
      const anyTermMatches = termPool.filter((q) => !usedIds.has(q.id));
      const anyFullMatches = fullSubjectPool.filter((q) => !usedIds.has(q.id));

      const candidates = [
        ...exactChapterMatches,
        ...exactTermMatches,
        ...fallbackSubjectMatches,
        ...anyTermMatches,
        ...anyFullMatches,
      ];

      let picked = 0;
      for (const item of candidates) {
        if (picked >= sec.questionCount) break;
        if (usedIds.has(item.id)) continue;
        usedIds.add(item.id);
        generated.push({
          id: `auto-${item.id}-${picked}`,
          sourceId: item.id,
          type: sec.questionType,
          subCategory: item.subCategory,
          chapter: item.chapter,
          text: item.question,
          options: item.options,
          answer: item.answer,
          marks: sec.marksPerQuestion,
        });
        picked += 1;
      }
    });

    setPaperQuestions(generated);
    setExamName(
      termFilter === 'সব প্রান্তিক'
        ? 'বার্ষিক মূল্যায়ন ও মডেল প্রশ্নপত্র - ২০২৬'
        : `${termFilter} মূল্যায়ন পরীক্ষা - ২০২৬`
    );
    setDuration(concreteBp.duration);
    setIncludeAnswerSheet(false);
    setActiveTab('paper');
    showToast(
      `প্রশ্নকাঠামো অনুযায়ী ${toBanglaDigit(generated.length)}টি প্রশ্নে পূর্ণাঙ্গ প্রশ্নপত্র (পূর্ণমান ${toBanglaDigit(
        generated.reduce((s, q) => s + q.marks, 0)
      )}) তৈরি হয়েছে!`
    );
  };

  // 1-Click 100% Suggestion Sheet Builder (respects chapter & term filters)
  const handleBuildSuggestionSheet = () => {
    if (classLevel === 'সকল শ্রেণি') setClassLevel(resolvedClass);
    if (subject === 'সকল বিষয়') setSubject(resolvedSubject);

    const scopedPool = bankQuestions.filter(
      (q) =>
        q.classLevel === resolvedClass &&
        q.subject === resolvedSubject &&
        (termFilter === 'সব প্রান্তিক' || q.term === termFilter)
    );
    const preferredPool =
      chapterFilter === 'সকল অধ্যায়'
        ? scopedPool
        : scopedPool.filter((q) => q.chapter === chapterFilter);

    const quotas: Array<[QuestionItem['type'], number]> = [
      ['সঠিক উত্তর', 10],
      ['শূন্যস্থান পূরণ', 10],
      ['সংক্ষিপ্ত প্রশ্ন', 8],
      ['রচনামূলক প্রশ্ন', 4],
    ];
    const picked: QuestionItem[] = [];
    const usedIds = new Set<string>();

    quotas.forEach(([qType, limit]) => {
      const fromPreferred = preferredPool.filter(
        (q) => q.type === qType && !usedIds.has(q.id)
      );
      const fromScoped = scopedPool.filter(
        (q) => q.type === qType && !usedIds.has(q.id)
      );
      const candidates =
        chapterFilter !== 'সকল অধ্যায়' && fromPreferred.length >= limit
          ? fromPreferred
          : [...fromPreferred, ...fromScoped];

      for (const item of candidates.slice(0, limit)) {
        if (usedIds.has(item.id)) continue;
        usedIds.add(item.id);
        picked.push(item);
      }
    });

    const fallbackList =
      chapterFilter !== 'সকল অধ্যায়' && preferredPool.length >= 6
        ? preferredPool
        : [...preferredPool, ...scopedPool];

    if (picked.length < 32) {
      for (const item of fallbackList) {
        if (picked.length >= 32) break;
        if (!usedIds.has(item.id)) {
          usedIds.add(item.id);
          picked.push(item);
        }
      }
    }

    const items: PaperQuestion[] = picked.map((q, idx) => ({
      id: `sug-${q.id}-${idx}`,
      sourceId: q.id,
      type: q.type,
      subCategory: q.subCategory,
      chapter: q.chapter,
      text: q.question,
      options: q.options,
      answer: q.answer,
      marks:
        q.marks || (q.type === 'রচনামূলক প্রশ্ন' ? 10 : q.type === 'সঠিক উত্তর' ? 2 : 5),
    }));

    setPaperQuestions(items);
    const scopeLabel =
      chapterFilter !== 'সকল অধ্যায়'
        ? chapterFilter
        : termFilter === 'সব প্রান্তিক'
        ? 'সম্পূর্ণ বই'
        : termFilter;
    setExamName(`শতভাগ প্রস্তুতি সাজেশন ও উত্তরমালা (${scopeLabel}) - ২০২৬`);
    setIncludeAnswerSheet(true);
    setActiveTab('paper');
    showToast(
      `অধ্যায়ভিত্তিক ${toBanglaDigit(items.length)}টি গুরুত্বপূর্ণ প্রশ্ন ও উত্তরসহ সাজেশন শিট প্রস্তুত!`
    );
  };

  // Add from Modal directly into persistent Question Bank (and optionally into Paper)
  const handleAddBankQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newForm.question.trim()) return;
    const newItem: QuestionItem = {
      id: `custom-q-${Date.now()}`,
      classLevel: newForm.classLevel,
      subject: newForm.subject,
      term: newForm.term,
      chapter: newForm.chapter.trim() || 'সাধারণ অধ্যায়',
      type: newForm.type,
      subCategory: 'শিক্ষক সংযোজিত',
      marks: Number(newForm.marks) || 5,
      question: newForm.question.trim(),
      answer: newForm.answer.trim() || 'পাঠ্যবই অনুসরণ করুন।',
    };
    setBankQuestions((prev) => [newItem, ...prev]);

    if (newForm.addToPaperAlso) {
      setPaperQuestions((prev) => [
        ...prev,
        {
          id: `pq-${Date.now()}`,
          sourceId: newItem.id,
          type: newItem.type,
          subCategory: newItem.subCategory,
          chapter: newItem.chapter,
          text: newItem.question,
          answer: newItem.answer,
          marks: newItem.marks || 5,
        },
      ]);
    }

    setAddModalOpen(false);
    setNewForm((prev) => ({
      ...prev,
      chapter: '',
      question: '',
      answer: '',
    }));
    showToast('নতুন প্রশ্নটি প্রশ্ন ভান্ডারে সংরক্ষণ করা হয়েছে।');
  };

  // Inline custom composer inside Paper tab
  const handleAddCustomToPaper = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customText.trim()) return;
    const newId = `custom-pq-${Date.now()}`;
    const bankId = `custom-q-${Date.now()}`;
    setPaperQuestions((prev) => [
      ...prev,
      {
        id: newId,
        sourceId: saveToBankAlso ? bankId : undefined,
        type: customType,
        chapter: chapterFilter !== 'সকল অধ্যায়' ? chapterFilter : 'শিক্ষকের সংযোজিত প্রশ্ন',
        text: customText.trim(),
        answer: customAnswer.trim() || undefined,
        marks: customMarks,
      },
    ]);

    if (saveToBankAlso) {
      setBankQuestions((prev) => [
        {
          id: bankId,
          classLevel: resolvedClass,
          subject: resolvedSubject,
          term:
            termFilter === 'সব প্রান্তিক'
              ? '১ম প্রান্তিক'
              : (termFilter as '১ম প্রান্তিক' | '২য় প্রান্তিক' | '৩য় প্রান্তিক'),
          chapter: chapterFilter !== 'সকল অধ্যায়' ? chapterFilter : 'সাধারণ অধ্যায়',
          type: customType,
          subCategory: 'শিক্ষক সংযোজিত',
          marks: customMarks,
          question: customText.trim(),
          answer: customAnswer.trim() || 'পাঠ্যবই অনুসারে উত্তর লিখতে হবে।',
        },
        ...prev,
      ]);
    }
    setCustomText('');
    setCustomAnswer('');
    showToast('নতুন প্রশ্নটি প্রশ্নপত্রে যুক্ত হয়েছে।');
  };

  const moveQuestion = (id: string, dir: -1 | 1) => {
    setPaperQuestions((prev) => {
      const idx = prev.findIndex((q) => q.id === id);
      const nextIdx = idx + dir;
      if (idx === -1 || nextIdx < 0 || nextIdx >= prev.length) return prev;
      const copy = [...prev];
      const [moved] = copy.splice(idx, 1);
      copy.splice(nextIdx, 0, moved);
      return copy;
    });
  };

  const getActiveExportTarget = () => {
    if (activeTab === 'bank') {
      return {
        element: bankSheetRef.current,
        filename: `question-bank-${classLevel}-${subject}`.replace(/\s+/g, '-'),
      };
    }
    if (activeTab === 'blueprint') {
      return {
        element: blueprintSheetRef.current,
        filename: `question-blueprint-${resolvedClass}-${resolvedSubject}`.replace(/\s+/g, '-'),
      };
    }
    return {
      element: paperRef.current,
      filename: `question-paper-${resolvedClass}-${resolvedSubject}`.replace(/\s+/g, '-'),
    };
  };

  const handleExportPdf = async () => {
    const { element, filename } = getActiveExportTarget();
    if (!element || exportingPdf) return;
    setExportingPdf(true);
    try {
      await exportElementToA4Pdf(element, filename);
    } finally {
      setExportingPdf(false);
    }
  };

  const handleExportWord = async () => {
    const { element, filename } = getActiveExportTarget();
    if (!element || exportingWord) return;
    setExportingWord(true);
    try {
      await smartExportWord({
        element,
        filename,
        orientation: 'portrait',
        preserveColors: true,
      });
    } finally {
      setExportingWord(false);
    }
  };

  const isEnglishSubject = resolvedSubject === 'English for Today';

  // Group paper questions cleanly by NCTB section order
  const groupedPaperSections = useMemo(() => {
    return SECTION_ORDER.map((sec) => ({
      ...sec,
      items: paperQuestions.filter((q) => q.type === sec.type),
    })).filter((g) => g.items.length > 0);
  }, [paperQuestions]);

  let runningNumber = 0;

  return (
    <PageShell
      title="প্রশ্নপত্র ও সাজেশন"
      subtitle={`প্রাক-প্রাথমিক থেকে পঞ্চম শ্রেণির ${toBanglaDigit(
        bankQuestions.length
      )}টি অধ্যায়ভিত্তিক প্রশ্নোত্তর, সাজেশন, NCTB প্রশ্নকাঠামো ও ১-ক্লিক A4 প্রশ্নপত্র মেকার`}
      onNavigate={onNavigate}
      onPrint={() => {
        const { element, filename } = getActiveExportTarget();
        triggerSmartPrint({ element, filename });
      }}
      printLabel={
        activeTab === 'bank'
          ? 'প্রশ্নোত্তর প্রিন্ট (A4)'
          : activeTab === 'blueprint'
          ? 'কাঠামো প্রিন্ট'
          : 'প্রশ্নপত্র প্রিন্ট'
      }
      onExportPdf={() => void handleExportPdf()}
      exportingPdf={exportingPdf}
      pdfLabel="PDF সংরক্ষণ"
      onExportWord={() => void handleExportWord()}
      exportingWord={exportingWord}
      wordLabel="Word (.docx)"
      actions={
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setNewForm((prev) => ({
                ...prev,
                classLevel: resolvedClass,
                subject: resolvedSubject,
              }));
              setAddModalOpen(true);
            }}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-emerald-900 px-3.5 text-xs font-semibold text-white hover:bg-emerald-950 whitespace-nowrap shrink-0"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>নতুন প্রশ্ন যোগ</span>
          </button>
          <button
            type="button"
            onClick={() => {
              const next = !showAllBankAnswers;
              setShowAllBankAnswers(next);
              setRevealedBankIds({});
            }}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            {showAllBankAnswers ? (
              <EyeOff className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Eye className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{showAllBankAnswers ? 'সব উত্তর লুকান' : 'সব উত্তর দেখুন'}</span>
          </button>
        </div>
      }
    >
      {statusNotice && (
        <div
          role="status"
          className="no-print mb-4 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs sm:text-sm font-semibold text-emerald-900 flex items-center gap-2"
        >
          <Sparkles className="h-4 w-4 text-emerald-700 shrink-0" aria-hidden="true" />
          <span>{statusNotice}</span>
        </div>
      )}

      {/* Global Class, Subject, Term Bar & 1-Click Auto Builders */}
      <section className="no-print mb-5 rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              ১. শ্রেণি নির্বাচন করুন (প্রাক–৫ম)
            </label>
            <select
              value={classLevel}
              onChange={(e) => handleClassChange(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-semibold text-slate-900 focus:border-emerald-700 focus:bg-white focus:outline-none"
            >
              <option value="সকল শ্রেণি">সকল শ্রেণি (প্রাক–৫ম)</option>
              {CLASS_LEVELS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              ২. বিষয় নির্বাচন করুন
            </label>
            <select
              value={subject}
              onChange={(e) => handleSubjectChange(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-semibold text-slate-900 focus:border-emerald-700 focus:bg-white focus:outline-none"
            >
              <option value="সকল বিষয়">সকল বিষয়</option>
              {subjectsForClass.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              ৩. প্রান্তিক / সময়সীমা
            </label>
            <select
              value={termFilter}
              onChange={(e) => {
                setTermFilter(e.target.value);
                setChapterFilter('সকল অধ্যায়');
              }}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-semibold text-slate-900 focus:border-emerald-700 focus:bg-white focus:outline-none"
            >
              <option value="সব প্রান্তিক">সম্পূর্ণ বার্ষিক পাঠ্যক্রম</option>
              <option value="১ম প্রান্তিক">১ম প্রান্তিক</option>
              <option value="২য় প্রান্তিক">২য় প্রান্তিক</option>
              <option value="৩য় প্রান্তিক">৩য় প্রান্তিক</option>
            </select>
          </div>
        </div>

        {/* Summary Metrics & Quick 1-Click Auto Builders */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3.5">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600 tabular-nums">
            <span>
              ভান্ডারে প্রশ্ন:{' '}
              <strong className="text-slate-900">{toBanglaDigit(subjectPool.length)}টি</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              অধ্যায়/পাঠ:{' '}
              <strong className="text-slate-900">{toBanglaDigit(availableChapters.length)}টি</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              কাঠামো পূর্ণমান ({resolvedSubject}):{' '}
              <strong className="text-emerald-800">{toBanglaDigit(blueprint.fullMarks)}</strong>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleAutoBuildBlueprintPaper}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>প্রশ্নকাঠামো অনুযায়ী পূর্ণাঙ্গ প্রশ্নপত্র তৈরি</span>
            </button>
            <button
              type="button"
              onClick={handleBuildSuggestionSheet}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-800 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-900 transition-colors whitespace-nowrap shrink-0"
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>শতভাগ সাজেশন শিট</span>
            </button>
          </div>
        </div>
      </section>

      {/* Workspace Tabs */}
      <div className="no-print mb-5 flex flex-wrap gap-2" role="tablist" aria-label="প্রশ্নপত্র ও সাজেশন ট্যাব">
        {[
          {
            id: 'bank' as StudioTab,
            label: `অধ্যায়ভিত্তিক প্রশ্ন ও সমাধান (${toBanglaDigit(filteredBank.length)})`,
            icon: BookOpen,
          },
          {
            id: 'blueprint' as StudioTab,
            label: 'NCTB প্রশ্নকাঠামো ও নম্বর বণ্টন',
            icon: Layers,
          },
          {
            id: 'paper' as StudioTab,
            label: `প্রশ্নপত্র ও সাজেশন প্রিভিউ (${toBanglaDigit(
              paperQuestions.length
            )}টি · ${toBanglaDigit(totalMarks)} নম্বর)`,
            icon: FileText,
          },
        ].map((t) => {
          const Icon = t.icon;
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(t.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-emerald-900 text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: CHAPTER-WISE QUESTION BANK & SOLUTIONS */}
      {activeTab === 'bank' && (
        <div className="space-y-4">
          <div className="no-print rounded-2xl bg-white border border-slate-200 p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            <div className="relative lg:col-span-2">
              <Search
                className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="অধ্যায়, বিষয়, প্রশ্ন বা উত্তর খুঁজুন..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3 py-2 text-sm focus:border-emerald-700 focus:bg-white focus:outline-none"
              />
            </div>
            <select
              value={chapterFilter}
              onChange={(e) => setChapterFilter(e.target.value)}
              aria-label="অধ্যায় বাছাই"
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800"
            >
              <option value="সকল অধ্যায়">সকল অধ্যায় / পাঠ</option>
              {availableChapters.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              aria-label="প্রশ্নের ধরন"
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800"
            >
              <option value="সব ধরন">সব প্রশ্নের ধরন</option>
              <option value="সঠিক উত্তর">সঠিক উত্তর (MCQ)</option>
              <option value="শূন্যস্থান পূরণ">শূন্যস্থান পূরণ</option>
              <option value="সংক্ষিপ্ত প্রশ্ন">সংক্ষিপ্ত / ব্যাকরণ / মৌখিক</option>
              <option value="রচনামূলক প্রশ্ন">যোগ্যতাভিত্তিক / রচনামূলক</option>
            </select>
            <select
              value={subCatFilter}
              onChange={(e) => setSubCatFilter(e.target.value)}
              aria-label="প্রশ্নের উপ-ধরন"
              className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs text-slate-800"
            >
              <option value="সব উপ-ধরন">সব উপ-ধরন</option>
              {availableSubCats.map((sc) => (
                <option key={sc} value={sc}>
                  {sc}
                </option>
              ))}
            </select>
          </div>

          <div
            ref={bankSheetRef}
            className="print-only-sheet space-y-4 rounded-2xl bg-white border border-slate-200 p-4 sm:p-6"
          >
            <OfficialA4Letterhead
              schoolName={schoolName || 'অধ্যায়ভিত্তিক প্রশ্ন ও সমাধান ভান্ডার'}
              addressLine={`শ্রেণি: ${classLevel} · বিষয়: ${subject} · প্রান্তিক: ${termFilter}${
                chapterFilter !== 'সকল অধ্যায়' ? ` · ${chapterFilter}` : ''
              }`}
              documentTitle="অধ্যায়ভিত্তিক প্রশ্নোত্তর ও সাজেশন ভান্ডার"
              subtitle={`প্রদর্শিত প্রশ্ন: ${toBanglaDigit(visibleBank.length)} / ${toBanglaDigit(
                filteredBank.length
              )}টি · ${schoolAddress}`}
              compact
            />

            {filteredBank.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 p-10 text-center space-y-2">
                <p className="text-sm text-slate-600">নির্বাচিত ফিল্টারে কোনো প্রশ্ন পাওয়া যায়নি।</p>
                <button
                  type="button"
                  onClick={() => {
                    setChapterFilter('সকল অধ্যায়');
                    setTypeFilter('সব ধরন');
                    setSubCatFilter('সব উপ-ধরন');
                    setSearch('');
                  }}
                  className="no-print inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-50"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>ফিল্টার রিসেট করুন</span>
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {visibleBank.map((q, idx) => {
                    const alreadyInPaper = paperQuestions.some((pq) => pq.sourceId === q.id);
                    const isAnswerVisible = revealedBankIds[q.id] ?? showAllBankAnswers;
                    return (
                      <article
                        key={q.id}
                        className={`rounded-2xl bg-white border p-4 sm:p-5 flex flex-col justify-between gap-3 transition-colors ${
                          alreadyInPaper
                            ? 'border-emerald-700 ring-1 ring-emerald-700/15'
                            : 'border-slate-200'
                        }`}
                      >
                        <div className="space-y-2">
                          <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px] text-slate-500">
                            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 min-w-0">
                              <span className="font-bold text-slate-800">{q.classLevel}</span>
                              <span aria-hidden="true">·</span>
                              <span className="font-medium text-emerald-800">{q.subject}</span>
                              <span aria-hidden="true">·</span>
                              <span className="font-semibold text-slate-700">{q.chapter}</span>
                            </div>
                            <span className="text-slate-500 font-medium shrink-0">
                              {q.term ? `${q.term} · ` : ''}
                              {q.subCategory || q.type}
                            </span>
                          </div>

                          <h3 className="text-sm font-bold text-slate-900 leading-relaxed">
                            {toBanglaDigit(idx + 1)}. {q.question}
                          </h3>

                          {q.options && (
                            <div className="grid grid-cols-2 gap-1.5 text-xs text-slate-700">
                              {q.options.map((opt, i) => (
                                <div
                                  key={i}
                                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1"
                                >
                                  {opt}
                                </div>
                              ))}
                            </div>
                          )}

                          {isAnswerVisible && (
                            <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/70 px-3 py-2 text-xs text-emerald-950 leading-relaxed">
                              <span className="font-bold">উত্তর: </span>
                              {q.answer}
                            </div>
                          )}
                        </div>

                        <div className="no-print flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
                          <span className="text-xs font-medium text-slate-500 tabular-nums">
                            মান:{' '}
                            {toBanglaDigit(
                              q.marks || (q.type === 'রচনামূলক প্রশ্ন' ? 10 : 5)
                            )}{' '}
                            · {q.type}
                          </span>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleCopyQuestion(q.id, q.question, q.answer)}
                              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2 py-1 text-[11px] font-medium text-slate-600 hover:bg-slate-50"
                            >
                              {copiedId === q.id ? (
                                <Check className="h-3 w-3 text-emerald-700" aria-hidden="true" />
                              ) : (
                                <Copy className="h-3 w-3" aria-hidden="true" />
                              )}
                              <span>{copiedId === q.id ? 'কপি হয়েছে' : 'কপি'}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleOneAnswer(q.id)}
                              className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-200"
                            >
                              {isAnswerVisible ? 'উত্তর লুকান' : 'উত্তর দেখুন'}
                            </button>
                            {q.id.startsWith('custom-q-') && (
                              <button
                                type="button"
                                onClick={() =>
                                  setBankQuestions((prev) => prev.filter((x) => x.id !== q.id))
                                }
                                aria-label="প্রশ্ন মুছুন"
                                className="p-1 text-slate-400 hover:text-red-600"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => addFromBank(q)}
                              className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                                alreadyInPaper
                                  ? 'bg-emerald-800 text-white hover:bg-emerald-900'
                                  : 'bg-slate-900 text-white hover:bg-slate-800'
                              }`}
                            >
                              {alreadyInPaper ? (
                                <>
                                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>যুক্ত হয়েছে</span>
                                </>
                              ) : (
                                <>
                                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>প্রশ্নপত্রে যোগ</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>

                {visibleBank.length < filteredBank.length && (
                  <div className="no-print flex flex-wrap items-center justify-center gap-2.5 pt-2 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() =>
                        setVisibleBankCount((c) =>
                          Math.min(filteredBank.length, c + BANK_PAGE_SIZE)
                        )
                      }
                      className="rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 transition-colors"
                    >
                      আরও{' '}
                      {toBanglaDigit(
                        Math.min(BANK_PAGE_SIZE, filteredBank.length - visibleBank.length)
                      )}
                      টি প্রশ্ন দেখুন (মোট {toBanglaDigit(filteredBank.length)}টি)
                    </button>
                    {filteredBank.length <= 350 && (
                      <button
                        type="button"
                        onClick={() => setVisibleBankCount(filteredBank.length)}
                        className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                      >
                        সবগুলো লোড করুন ({toBanglaDigit(filteredBank.length)}টি)
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: OFFICIAL NCTB BLUEPRINT & MARKS STRUCTURE */}
      {activeTab === 'blueprint' && (
        <div
          ref={blueprintSheetRef}
          className="print-only-sheet rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 space-y-5"
        >
          <OfficialA4Letterhead
            schoolName={schoolName}
            addressLine={schoolAddress}
            documentTitle={`${blueprint.classGroup} · ${blueprint.subject} — প্রশ্নকাঠামো ও নম্বর বণ্টন`}
            subtitle={`মূল্যায়ন পদ্ধতি: ${blueprint.evaluationStyle} · পূর্ণমান: ${toBanglaDigit(
              blueprint.fullMarks
            )} · পাস: ${toBanglaDigit(blueprint.passingMarks)} · সময়: ${blueprint.duration}`}
            compact
          />

          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-slate-300 text-xs sm:text-sm">
              <thead>
                <tr className="bg-slate-100 text-slate-900 text-left">
                  <th className="border border-slate-300 p-3">প্রশ্নকাঠামোর অংশ / বিভাগ</th>
                  <th className="border border-slate-300 p-3">প্রশ্নের ধরন</th>
                  <th className="border border-slate-300 p-3 text-center">প্রশ্ন সংখ্যা</th>
                  <th className="border border-slate-300 p-3 text-center">প্রতিটির মান</th>
                  <th className="border border-slate-300 p-3 text-center">মোট নম্বর</th>
                  <th className="border border-slate-300 p-3">যোগ্যতা ও মূল্যায়ন নির্দেশক</th>
                </tr>
              </thead>
              <tbody>
                {blueprint.sections.map((sec) => (
                  <tr key={sec.id} className="hover:bg-slate-50">
                    <td className="border border-slate-300 p-3 font-semibold text-slate-900">
                      {sec.title}
                    </td>
                    <td className="border border-slate-300 p-3 text-slate-700">
                      {sec.questionType}
                    </td>
                    <td className="border border-slate-300 p-3 text-center tabular-nums font-semibold">
                      {toBanglaDigit(sec.questionCount)}টি
                    </td>
                    <td className="border border-slate-300 p-3 text-center tabular-nums">
                      {toBanglaDigit(sec.marksPerQuestion)}
                    </td>
                    <td className="border border-slate-300 p-3 text-center tabular-nums font-bold text-emerald-800">
                      {toBanglaDigit(sec.totalMarks)}
                    </td>
                    <td className="border border-slate-300 p-3 text-slate-600 text-xs">
                      {sec.competencyNote}
                    </td>
                  </tr>
                ))}
                <tr className="bg-emerald-50/70 font-bold text-slate-900">
                  <td colSpan={4} className="border border-slate-300 p-3 text-right">
                    সর্বমোট নির্ধারিত নম্বর:
                  </td>
                  <td className="border border-slate-300 p-3 text-center text-emerald-900 tabular-nums">
                    {toBanglaDigit(blueprint.fullMarks)}
                  </td>
                  <td className="border border-slate-300 p-3 text-xs text-slate-600">
                    NCTB বার্ষিক পাঠ পরিকল্পনা ও মূল্যায়ন নির্দেশিকা অনুযায়ী
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 border border-slate-200 p-4">
            <p className="text-xs sm:text-sm text-slate-700">
              উপরের প্রশ্নকাঠামো এবং আপনার নির্বাচিত প্রান্তিকের পাঠ পরিকল্পনা মিলিয়ে এক ক্লিকে পূর্ণাঙ্গ প্রশ্নপত্র তৈরি করুন।
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onNavigate('question_structure')}
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-700 bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-emerald-900 hover:bg-emerald-50 transition-colors"
              >
                <Layers className="h-4 w-4" aria-hidden="true" />
                <span>২০২৬ প্রশ্ন কাঠামো ও ৫ সেট নমুনা প্রশ্ন</span>
              </button>
              <button
                type="button"
                onClick={handleAutoBuildBlueprintPaper}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-900 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-950 transition-colors"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>এই কাঠামোতে অটো প্রশ্নপত্র তৈরি করুন</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: A4 QUESTION PAPER & SUGGESTION MAKER */}
      {activeTab === 'paper' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left Controls */}
          <div className="no-print lg:col-span-5 space-y-4">
            <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <h2 className="text-base font-bold text-slate-900">পরীক্ষার শিরোনাম ও তথ্য</h2>
                <button
                  type="button"
                  onClick={() => setIncludeAnswerSheet((v) => !v)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold border transition-colors ${
                    includeAnswerSheet
                      ? 'bg-emerald-800 text-white border-emerald-800'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {includeAnswerSheet ? 'উত্তরমালা: চালু ✓' : 'উত্তরমালা: বন্ধ'}
                </button>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  বিদ্যালয়ের নাম
                </label>
                <input
                  type="text"
                  value={schoolName}
                  onChange={(e) => setSchoolName(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  ঠিকানা (গ্রাম, ডাকঘর, উপজেলা, জেলা)
                </label>
                <input
                  type="text"
                  value={schoolAddress}
                  onChange={(e) => setSchoolAddress(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  পরীক্ষার / সাজেশনের নাম
                </label>
                <input
                  type="text"
                  value={examName}
                  onChange={(e) => setExamName(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">সময়</label>
                  <input
                    type="text"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">তারিখ</label>
                  <input
                    type="text"
                    value={examDate}
                    onChange={(e) => setExamDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
              </div>
            </div>

            <form
              onSubmit={handleAddCustomToPaper}
              className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3"
            >
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                <FilePlus2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                <span>কাস্টম নতুন প্রশ্ন যোগ করুন</span>
              </h3>
              <div className="grid grid-cols-2 gap-2.5">
                <select
                  value={customType}
                  onChange={(e) => setCustomType(e.target.value as QuestionItem['type'])}
                  className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
                >
                  <option value="সঠিক উত্তর">সঠিক উত্তর</option>
                  <option value="শূন্যস্থান পূরণ">শূন্যস্থান পূরণ</option>
                  <option value="সংক্ষিপ্ত প্রশ্ন">সংক্ষিপ্ত প্রশ্ন</option>
                  <option value="রচনামূলক প্রশ্ন">রচনামূলক প্রশ্ন</option>
                </select>
                <input
                  type="number"
                  min={1}
                  max={100}
                  value={customMarks}
                  onChange={(e) => setCustomMarks(Number(e.target.value))}
                  placeholder="নম্বর"
                  className="rounded-xl border border-slate-200 px-3 py-2 text-xs tabular-nums"
                />
              </div>
              <textarea
                rows={2}
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                placeholder="প্রশ্নটি লিখুন..."
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
              <input
                type="text"
                value={customAnswer}
                onChange={(e) => setCustomAnswer(e.target.value)}
                placeholder="সঠিক উত্তর (ঐচ্ছিক)"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
              />
              <label className="flex items-center gap-2 text-xs text-slate-600">
                <input
                  type="checkbox"
                  checked={saveToBankAlso}
                  onChange={(e) => setSaveToBankAlso(e.target.checked)}
                />
                <span>স্থায়ী প্রশ্ন ভান্ডারেও সংরক্ষণ করুন</span>
              </label>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-900 py-2.5 text-xs font-semibold text-white hover:bg-emerald-950"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>প্রশ্নপত্রে যোগ করুন</span>
              </button>
            </form>

            <div className="rounded-2xl bg-white border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setActiveTab('bank')}
                className="text-xs font-semibold text-emerald-800 hover:underline"
              >
                + ভান্ডার থেকে আরও প্রশ্ন বেছে নিন
              </button>
              {paperQuestions.length > 0 && (
                <button
                  type="button"
                  onClick={() => setPaperQuestions([])}
                  className="text-xs font-semibold text-red-600 hover:underline"
                >
                  প্রশ্নপত্র খালি করুন
                </button>
              )}
            </div>
          </div>

          {/* Right Official A4 Paper Sheet */}
          <div className="lg:col-span-7 space-y-4">
            <div
              ref={paperRef}
              className="print-only-sheet rounded-2xl bg-white border border-slate-200 p-6 sm:p-9 text-slate-900"
            >
              <div className="mb-5">
                <OfficialA4Letterhead
                  schoolName={schoolName}
                  addressLine={schoolAddress}
                  documentTitle={examName}
                  compact
                  className="mb-3"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-semibold text-slate-800">
                  <span>শ্রেণি: {resolvedClass}</span>
                  <span>বিষয়: {resolvedSubject}</span>
                  <span>সময়: {duration}</span>
                  <span className="tabular-nums">পূর্ণমান: {toBanglaDigit(totalMarks)}</span>
                </div>
                <p className="mt-1 text-center text-[11px] text-slate-500">তারিখ: {examDate}</p>
              </div>

              {paperQuestions.length === 0 ? (
                <div className="py-12 text-center space-y-3">
                  <p className="text-sm text-slate-500">এখনো কোনো প্রশ্ন যোগ করা হয়নি।</p>
                  <button
                    type="button"
                    onClick={handleAutoBuildBlueprintPaper}
                    className="no-print inline-flex items-center gap-1.5 rounded-xl bg-emerald-900 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-950"
                  >
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>স্বয়ংক্রিয় প্রশ্নপত্র তৈরি করুন</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {groupedPaperSections.map((group) => {
                    const groupTotal = group.items.reduce(
                      (s, item) => s + Number(item.marks || 0),
                      0
                    );
                    return (
                      <section key={group.type} className="space-y-3">
                        <div className="flex items-center justify-between gap-2 border-b border-slate-300 pb-1">
                          <h4 className="text-sm font-bold text-slate-900">
                            {isEnglishSubject ? group.engHeading : group.heading}
                          </h4>
                          <span className="text-xs font-bold text-slate-700 tabular-nums shrink-0">
                            মোট: {toBanglaDigit(groupTotal)}
                          </span>
                        </div>

                        <div className="space-y-3">
                          {group.items.map((pq) => {
                            runningNumber += 1;
                            return (
                              <div
                                key={pq.id}
                                className="flex items-start justify-between gap-3 border-b border-slate-100 pb-2.5 last:border-b-0"
                              >
                                <div className="flex-1 space-y-1.5 text-sm leading-relaxed">
                                  <div>
                                    <span className="font-bold mr-1.5">
                                      {toBanglaDigit(runningNumber)}।
                                    </span>
                                    <span>{pq.text}</span>
                                  </div>
                                  {pq.options && (
                                    <div className="pl-5 grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-xs text-slate-700">
                                      {pq.options.map((opt, oi) => (
                                        <span key={oi}>{opt}</span>
                                      ))}
                                    </div>
                                  )}
                                  {includeAnswerSheet && pq.answer && (
                                    <div className="ml-5 rounded-lg bg-emerald-50/80 border border-emerald-200 px-2.5 py-1.5 text-xs text-emerald-950">
                                      <strong>উত্তর:</strong> {pq.answer}
                                    </div>
                                  )}
                                </div>

                                <div className="flex items-center gap-1.5 shrink-0">
                                  <input
                                    type="number"
                                    min={1}
                                    max={50}
                                    value={pq.marks}
                                    onChange={(e) => {
                                      const val = Math.max(1, Number(e.target.value) || 1);
                                      setPaperQuestions((prev) =>
                                        prev.map((x) =>
                                          x.id === pq.id ? { ...x, marks: val } : x
                                        )
                                      );
                                    }}
                                    aria-label="প্রশ্নের নম্বর"
                                    className="no-print w-12 rounded border border-slate-200 px-1.5 py-0.5 text-center text-xs font-bold tabular-nums"
                                  />
                                  <span className="hidden print:inline text-xs font-bold text-slate-900 tabular-nums">
                                    ({toBanglaDigit(pq.marks)})
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => moveQuestion(pq.id, -1)}
                                    title="উপরে নিন"
                                    className="no-print p-1 text-slate-400 hover:text-slate-700"
                                  >
                                    <ArrowUp className="h-3.5 w-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => moveQuestion(pq.id, 1)}
                                    title="নিচে নিন"
                                    className="no-print p-1 text-slate-400 hover:text-slate-700"
                                  >
                                    <ArrowDown className="h-3.5 w-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setPaperQuestions((prev) =>
                                        prev.filter((q) => q.id !== pq.id)
                                      )
                                    }
                                    aria-label="প্রশ্ন মুছুন"
                                    className="no-print p-1 text-slate-400 hover:text-red-600"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </section>
                    );
                  })}
                </div>
              )}

              <div className="no-print mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => void handleExportWord()}
                  disabled={exportingWord || paperQuestions.length === 0}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-sky-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-sky-800 disabled:opacity-50"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>{exportingWord ? 'Word তৈরি হচ্ছে...' : 'Word (.docx) ডাউনলোড'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => void handleExportPdf()}
                  disabled={exportingPdf || paperQuestions.length === 0}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-800 disabled:opacity-50"
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  <span>{exportingPdf ? 'PDF তৈরি হচ্ছে...' : 'PDF ডাউনলোড'}</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    triggerSmartPrint({
                      element: paperRef.current,
                      filename: `question-paper-${resolvedClass}-${resolvedSubject}`,
                    })
                  }
                  disabled={paperQuestions.length === 0}
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-50"
                >
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  <span>প্রশ্নপত্র প্রিন্ট করুন</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Add New Question & Solution to Question Bank */}
      {addModalOpen && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <h3 className="text-base font-bold text-slate-900">
                নতুন প্রশ্ন ও সমাধান ভান্ডারে যুক্ত করুন
              </h3>
              <button
                type="button"
                onClick={() => setAddModalOpen(false)}
                aria-label="বন্ধ করুন"
                className="p-1 text-slate-400 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleAddBankQuestion} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">শ্রেণি</label>
                  <select
                    value={newForm.classLevel}
                    onChange={(e) => {
                      const cls = e.target.value;
                      const subs = SUBJECTS_BY_CLASS[cls] || [];
                      setNewForm({ ...newForm, classLevel: cls, subject: subs[0] || '' });
                    }}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                  >
                    {CLASS_LEVELS.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">বিষয়</label>
                  <select
                    value={newForm.subject}
                    onChange={(e) => setNewForm({ ...newForm, subject: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                  >
                    {(SUBJECTS_BY_CLASS[newForm.classLevel] || []).map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    প্রান্তিক
                  </label>
                  <select
                    value={newForm.term}
                    onChange={(e) =>
                      setNewForm({
                        ...newForm,
                        term: e.target.value as '১ম প্রান্তিক' | '২য় প্রান্তিক' | '৩য় প্রান্তিক',
                      })
                    }
                    className="w-full rounded-xl border border-slate-200 px-2.5 py-2 text-xs"
                  >
                    <option value="১ম প্রান্তিক">১ম প্রান্তিক</option>
                    <option value="২য় প্রান্তিক">২য় প্রান্তিক</option>
                    <option value="৩য় প্রান্তিক">৩য় প্রান্তিক</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">ধরন</label>
                  <select
                    value={newForm.type}
                    onChange={(e) =>
                      setNewForm({ ...newForm, type: e.target.value as QuestionItem['type'] })
                    }
                    className="w-full rounded-xl border border-slate-200 px-2.5 py-2 text-xs"
                  >
                    <option value="সঠিক উত্তর">সঠিক উত্তর</option>
                    <option value="শূন্যস্থান পূরণ">শূন্যস্থান পূরণ</option>
                    <option value="সংক্ষিপ্ত প্রশ্ন">সংক্ষিপ্ত প্রশ্ন</option>
                    <option value="রচনামূলক প্রশ্ন">রচনামূলক প্রশ্ন</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">মান</label>
                  <input
                    type="number"
                    min={1}
                    max={50}
                    value={newForm.marks}
                    onChange={(e) =>
                      setNewForm({ ...newForm, marks: Math.max(1, Number(e.target.value) || 1) })
                    }
                    className="w-full rounded-xl border border-slate-200 px-2.5 py-2 text-xs tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  অধ্যায় / পাঠ
                </label>
                <input
                  type="text"
                  value={newForm.chapter}
                  onChange={(e) => setNewForm({ ...newForm, chapter: e.target.value })}
                  placeholder="যেমন: অধ্যায় ৩: ভগ্নাংশ"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">প্রশ্ন</label>
                <textarea
                  rows={2}
                  required
                  value={newForm.question}
                  onChange={(e) => setNewForm({ ...newForm, question: e.target.value })}
                  placeholder="প্রশ্নটি লিখুন..."
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  সঠিক উত্তর / সমাধান
                </label>
                <textarea
                  rows={2}
                  value={newForm.answer}
                  onChange={(e) => setNewForm({ ...newForm, answer: e.target.value })}
                  placeholder="উত্তরটি লিখুন..."
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>

              <label className="flex items-center gap-2 text-xs text-slate-700">
                <input
                  type="checkbox"
                  checked={newForm.addToPaperAlso}
                  onChange={(e) =>
                    setNewForm({ ...newForm, addToPaperAlso: e.target.checked })
                  }
                />
                <span>একই সাথে চলমান প্রশ্নপত্রেও যুক্ত করুন</span>
              </label>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setAddModalOpen(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-medium text-slate-600"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-emerald-900 px-5 py-2 text-xs font-semibold text-white hover:bg-emerald-950"
                >
                  সংরক্ষণ করুন
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </PageShell>
  );
}
