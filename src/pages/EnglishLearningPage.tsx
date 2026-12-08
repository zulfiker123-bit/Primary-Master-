import React, { useMemo, useRef, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  HelpCircle,
  Keyboard,
  Layers,
  MessageSquareText,
  RefreshCcw,
  RotateCcw,
  Search,
  Shuffle,
  Sparkles,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import { OfficialA4Letterhead, OfficialWatermark } from '../components/OfficialEmblems';
import { PageShell } from '../components/PageShell';
import {
  BASIC_SENTENCE_CATEGORIES,
  BASIC_SENTENCES_100,
  BasicSentenceCategory,
  ENGLISH_VOCABULARY_500,
  ENGLISH_WORD_CATEGORIES,
  EnglishWordCategory,
  EnglishWordItem,
} from '../data/englishLearningVocabulary';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { RouteKey, TeacherProfile } from '../types';
import { toBanglaDigit } from '../utils/bangla';
import { exportElementToA4Pdf } from '../utils/pdfExport';
import { triggerSmartPrint } from '../utils/printHelper';

interface EnglishLearningPageProps {
  profile: TeacherProfile;
  onNavigate: (route: RouteKey) => void;
  printReady?: boolean;
  onTogglePrintReady?: () => void;
}

type LearningTab = 'vocabulary' | 'flashcards' | 'sentences' | 'quiz';
type AgeLevelFilter = 'সব' | '৫–৭ বছর' | '৮–১০ বছর';
type QuizMode = 'mcq' | 'spelling';

const LEARNED_WORDS_KEY = 'english_learning_learned_v1';
const WORDS_PER_PAGE = 24;

interface McqQuestion {
  item: EnglishWordItem;
  options: string[];
}

function buildMcqQuestions(pool: EnglishWordItem[], count = 10): McqQuestion[] {
  const source = pool.length >= 4 ? pool : ENGLISH_VOCABULARY_500;
  const shuffled = [...source].sort(() => Math.random() - 0.5).slice(0, Math.min(count, source.length));

  return shuffled.map((item) => {
    const distractors: string[] = [];
    const seenMeanings = new Set<string>([item.bengaliMeaning]);
    const candidates = [...ENGLISH_VOCABULARY_500].sort(() => Math.random() - 0.5);

    for (const cand of candidates) {
      if (distractors.length >= 3) break;
      if (!seenMeanings.has(cand.bengaliMeaning)) {
        seenMeanings.add(cand.bengaliMeaning);
        distractors.push(cand.bengaliMeaning);
      }
    }

    const options = [item.bengaliMeaning, ...distractors].sort(() => Math.random() - 0.5);
    return { item, options };
  });
}

function buildSpellingWords(pool: EnglishWordItem[], count = 10): EnglishWordItem[] {
  const source = pool.length >= 4 ? pool : ENGLISH_VOCABULARY_500;
  // Prefer single words without spaces for clean kids spelling practice
  const singleWords = source.filter((w) => !w.word.includes(' '));
  const finalPool = singleWords.length >= 4 ? singleWords : source;
  return [...finalPool].sort(() => Math.random() - 0.5).slice(0, Math.min(count, finalPool.length));
}

export default function EnglishLearningPage({
  profile,
  onNavigate,
  printReady = false,
  onTogglePrintReady,
}: EnglishLearningPageProps) {
  const [activeTab, setActiveTab] = useState<LearningTab>('vocabulary');
  const [selectedWordCategory, setSelectedWordCategory] = useState<'সব ক্যাটাগরি' | EnglishWordCategory>(
    'সব ক্যাটাগরি'
  );
  const [selectedSentenceCategory, setSelectedSentenceCategory] = useState<'সব' | BasicSentenceCategory>('সব');
  const [ageFilter, setAgeFilter] = useState<AgeLevelFilter>('সব');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyUnlearned, setOnlyUnlearned] = useState(false);
  const [vocabPage, setVocabPage] = useState(1);

  const [learnedWordIds, setLearnedWordIds] = useLocalStorage<string[]>(LEARNED_WORDS_KEY, []);
  const learnedSet = useMemo(() => new Set(learnedWordIds), [learnedWordIds]);

  // Flashcard state
  const [flashcardIndex, setFlashcardIndex] = useState(0);
  const [flashcardFlipped, setFlashcardFlipped] = useState(false);
  const [flashcardSeed, setFlashcardSeed] = useState(0);

  // Quiz state
  const [quizMode, setQuizMode] = useState<QuizMode>('mcq');
  const [quizSeed, setQuizSeed] = useState(0);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [spellingInput, setSpellingInput] = useState('');
  const [answerChecked, setAnswerChecked] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);

  const [exportingPdf, setExportingPdf] = useState(false);
  const printSheetRef = useRef<HTMLDivElement>(null);

  const speakEnglish = (text: string, rate = 0.88) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = rate;
      window.speechSynthesis.speak(utterance);
    } catch {
      // Ignore speech synthesis errors on unsupported WebViews
    }
  };

  const toggleLearned = (id: string) => {
    setLearnedWordIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const filteredWords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ENGLISH_VOCABULARY_500.filter((item) => {
      if (selectedWordCategory !== 'সব ক্যাটাগরি' && item.category !== selectedWordCategory) {
        return false;
      }
      if (ageFilter !== 'সব' && item.level !== ageFilter) {
        return false;
      }
      if (onlyUnlearned && learnedSet.has(item.id)) {
        return false;
      }
      if (!q) return true;
      return (
        item.word.toLowerCase().includes(q) ||
        item.bengaliMeaning.toLowerCase().includes(q) ||
        item.pronunciation.toLowerCase().includes(q) ||
        item.exampleEn.toLowerCase().includes(q)
      );
    });
  }, [ageFilter, learnedSet, onlyUnlearned, searchQuery, selectedWordCategory]);

  const totalVocabPages = Math.max(1, Math.ceil(filteredWords.length / WORDS_PER_PAGE));
  const safeVocabPage = Math.min(vocabPage, totalVocabPages);
  const pagedWords = useMemo(() => {
    const start = (safeVocabPage - 1) * WORDS_PER_PAGE;
    return filteredWords.slice(start, start + WORDS_PER_PAGE);
  }, [filteredWords, safeVocabPage]);

  const flashcardDeck = useMemo(() => {
    const base = filteredWords.length > 0 ? filteredWords : ENGLISH_VOCABULARY_500;
    if (flashcardSeed === 0) return base;
    return [...base].sort(() => Math.random() - 0.5);
  }, [filteredWords, flashcardSeed]);

  const safeFlashIndex = flashcardDeck.length > 0 ? flashcardIndex % flashcardDeck.length : 0;
  const activeFlashcard = flashcardDeck[safeFlashIndex] || ENGLISH_VOCABULARY_500[0];

  const filteredSentences = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BASIC_SENTENCES_100.filter((s) => {
      if (selectedSentenceCategory !== 'সব' && s.category !== selectedSentenceCategory) {
        return false;
      }
      if (ageFilter !== 'সব' && s.level !== ageFilter) {
        return false;
      }
      if (!q) return true;
      return (
        s.sentenceEn.toLowerCase().includes(q) ||
        s.sentenceBn.toLowerCase().includes(q) ||
        s.pronunciationBn.toLowerCase().includes(q)
      );
    });
  }, [ageFilter, searchQuery, selectedSentenceCategory]);

  const mcqQuestions = useMemo(() => {
    void quizSeed;
    return buildMcqQuestions(filteredWords, 10);
  }, [filteredWords, quizSeed]);

  const spellingQuestions = useMemo(() => {
    void quizSeed;
    return buildSpellingWords(filteredWords, 10);
  }, [filteredWords, quizSeed]);

  const activeTotalQuiz = quizMode === 'mcq' ? mcqQuestions.length : spellingQuestions.length;
  const currentMcq = mcqQuestions[quizIndex];
  const currentSpelling = spellingQuestions[quizIndex];

  const resetQuiz = (nextMode?: QuizMode) => {
    if (nextMode) setQuizMode(nextMode);
    setQuizSeed((s) => s + 1);
    setQuizIndex(0);
    setQuizScore(0);
    setSelectedOption(null);
    setSpellingInput('');
    setAnswerChecked(false);
    setQuizFinished(false);
  };

  const handleSelectMcq = (option: string) => {
    if (answerChecked || !currentMcq) return;
    setSelectedOption(option);
    setAnswerChecked(true);
    if (option === currentMcq.item.bengaliMeaning) {
      setQuizScore((s) => s + 1);
    }
  };

  const handleCheckSpelling = (e: React.FormEvent) => {
    e.preventDefault();
    if (answerChecked || !currentSpelling || !spellingInput.trim()) return;
    setAnswerChecked(true);
    if (spellingInput.trim().toLowerCase() === currentSpelling.word.toLowerCase()) {
      setQuizScore((s) => s + 1);
    }
  };

  const handleNextQuizStep = () => {
    setSelectedOption(null);
    setSpellingInput('');
    setAnswerChecked(false);
    if (quizIndex + 1 < activeTotalQuiz) {
      setQuizIndex((i) => i + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const handlePrint = () => {
    if (!printSheetRef.current) return;
    triggerSmartPrint({
      element: printSheetRef.current,
      filename:
        activeTab === 'sentences'
          ? 'basic-english-100-sentences.pdf'
          : 'english-vocabulary-sheet.pdf',
    });
  };

  const handleExportPdf = async () => {
    if (!printSheetRef.current) return;
    setExportingPdf(true);
    try {
      await exportElementToA4Pdf(
        printSheetRef.current,
        activeTab === 'sentences'
          ? 'basic-english-100-sentences.pdf'
          : 'english-vocabulary-sheet.pdf'
      );
    } finally {
      setExportingPdf(false);
    }
  };

  const printableWords = useMemo(() => {
    const source = filteredWords.length > 0 ? filteredWords : ENGLISH_VOCABULARY_500;
    return source.slice(0, 60);
  }, [filteredWords]);

  const printableSentences = useMemo(() => {
    return filteredSentences.length > 0 ? filteredSentences : BASIC_SENTENCES_100;
  }, [filteredSentences]);

  const learnedPercent = Math.round((learnedWordIds.length / ENGLISH_VOCABULARY_500.length) * 100);

  return (
    <PageShell
      title="ইংরেজি শব্দ শিখি ও মৌলিক বাক্য"
      subtitle="৫–১০ বছর বয়সি শিক্ষার্থীদের জন্য ৫০০টি শ্রেণিবদ্ধ ইংরেজি শব্দ ও ১০০টি মৌলিক বাক্য"
      onNavigate={onNavigate}
      onPrint={handlePrint}
      onExportPdf={handleExportPdf}
      exportingPdf={exportingPdf}
      printReady={printReady}
      onTogglePrintReady={onTogglePrintReady}
    >
      <div className="space-y-6">
        {!printReady && (
          <>
            {/* Summary Strip */}
            <section className="no-print rounded-2xl bg-[#102A23] text-white p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-emerald-300">
                  শিশু-উপযোগী ইংরেজি অনুশীলন (৫–১০ বছর · ১ম–৫ম শ্রেণি)
                </p>
                <h2 className="text-lg sm:text-xl font-bold tracking-tight">
                  ৫০০টি খাঁটি ইংরেজি শব্দার্থ ও ১০০টি দৈনন্দিন মৌলিক বাক্য
                </h2>
                <p className="text-xs text-emerald-100/85">
                  ১২টি ক্যাটাগরি · সঠিক বাংলা উচ্চারণ · অডিও স্পিকার · ফ্ল্যাশকার্ড · অর্থ ও বানান কুইজ
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2.5 sm:gap-3 shrink-0">
                <div className="rounded-xl bg-white/10 px-3.5 py-2.5 text-center">
                  <p className="text-[11px] text-emerald-200/85">মোট শব্দ</p>
                  <p className="text-lg font-bold tabular-nums">
                    {toBanglaDigit(ENGLISH_VOCABULARY_500.length)}
                  </p>
                </div>
                <div className="rounded-xl bg-white/10 px-3.5 py-2.5 text-center">
                  <p className="text-[11px] text-emerald-200/85">মৌলিক বাক্য</p>
                  <p className="text-lg font-bold tabular-nums">
                    {toBanglaDigit(BASIC_SENTENCES_100.length)}
                  </p>
                </div>
                <div className="rounded-xl bg-emerald-500/20 border border-emerald-400/30 px-3.5 py-2.5 text-center">
                  <p className="text-[11px] text-emerald-200">শিখেছে</p>
                  <p className="text-lg font-bold tabular-nums text-emerald-200">
                    {toBanglaDigit(learnedWordIds.length)} ({toBanglaDigit(learnedPercent)}%)
                  </p>
                </div>
              </div>
            </section>

            {/* Primary Learning Mode Tabs */}
            <div className="no-print flex items-center gap-2 overflow-x-auto pb-1">
              {[
                { key: 'vocabulary' as const, label: 'শব্দভান্ডার (৫০০ শব্দ)', icon: BookOpen },
                { key: 'flashcards' as const, label: 'ফ্ল্যাশকার্ড কার্ড', icon: Layers },
                { key: 'sentences' as const, label: '১০০ মৌলিক বাক্য', icon: MessageSquareText },
                { key: 'quiz' as const, label: 'শব্দ ও বানান কুইজ', icon: Award },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => {
                      setActiveTab(tab.key);
                      setSearchQuery('');
                      setVocabPage(1);
                    }}
                    className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#102A23] text-white'
                        : 'bg-white border border-stone-200 text-slate-700 hover:bg-stone-50'
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Shared Search & Age Level Filter Bar */}
            {activeTab !== 'quiz' && (
              <div className="no-print rounded-2xl bg-white border border-stone-200/90 p-4 space-y-3">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                  <div className="relative md:col-span-5">
                    <Search
                      className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                        setVocabPage(1);
                        setFlashcardIndex(0);
                      }}
                      placeholder={
                        activeTab === 'sentences'
                          ? 'ইংরেজি বা বাংলা বাক্য খুঁজুন...'
                          : 'ইংরেজি শব্দ, উচ্চারণ বা বাংলা অর্থ খুঁজুন...'
                      }
                      className="w-full h-11 rounded-xl border border-stone-200 bg-white pl-10 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="অনুসন্ধান মুছুন"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  <div className="md:col-span-4">
                    {activeTab === 'sentences' ? (
                      <select
                        value={selectedSentenceCategory}
                        onChange={(e) =>
                          setSelectedSentenceCategory(e.target.value as 'সব' | BasicSentenceCategory)
                        }
                        aria-label="বাক্যের ক্যাটাগরি"
                        className="w-full h-11 rounded-xl border border-stone-200 bg-white px-3 text-xs sm:text-sm font-semibold text-slate-800 focus:border-emerald-700 focus:outline-none"
                      >
                        <option value="সব">সব ধরন ({toBanglaDigit(BASIC_SENTENCES_100.length)}টি বাক্য)</option>
                        {BASIC_SENTENCE_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <select
                        value={selectedWordCategory}
                        onChange={(e) => {
                          setSelectedWordCategory(e.target.value as 'সব ক্যাটাগরি' | EnglishWordCategory);
                          setVocabPage(1);
                          setFlashcardIndex(0);
                          setFlashcardFlipped(false);
                        }}
                        aria-label="শব্দের ক্যাটাগরি"
                        className="w-full h-11 rounded-xl border border-stone-200 bg-white px-3 text-xs sm:text-sm font-semibold text-slate-800 focus:border-emerald-700 focus:outline-none"
                      >
                        <option value="সব ক্যাটাগরি">
                          সব ক্যাটাগরি ({toBanglaDigit(ENGLISH_VOCABULARY_500.length)}টি শব্দ)
                        </option>
                        {ENGLISH_WORD_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    )}
                  </div>

                  <div className="md:col-span-3 flex items-center gap-1.5 justify-end">
                    {(['সব', '৫–৭ বছর', '৮–১০ বছর'] as AgeLevelFilter[]).map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => {
                          setAgeFilter(lvl);
                          setVocabPage(1);
                          setFlashcardIndex(0);
                        }}
                        className={`h-10 rounded-xl px-3 text-xs font-semibold transition-colors whitespace-nowrap ${
                          ageFilter === lvl
                            ? 'bg-emerald-700 text-white'
                            : 'bg-stone-100 text-slate-700 hover:bg-stone-200'
                        }`}
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>
                </div>

                {activeTab === 'vocabulary' && (
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-stone-100 text-xs">
                    <span className="text-slate-600 tabular-nums">
                      পাওয়া গেছে: <strong className="text-slate-900">{toBanglaDigit(filteredWords.length)}</strong> টি শব্দ
                    </span>
                    <div className="flex items-center gap-3">
                      <label className="inline-flex items-center gap-2 cursor-pointer font-semibold text-slate-700">
                        <input
                          type="checkbox"
                          checked={onlyUnlearned}
                          onChange={(e) => {
                            setOnlyUnlearned(e.target.checked);
                            setVocabPage(1);
                          }}
                          className="h-4 w-4 rounded border-stone-300 text-emerald-700 focus:ring-emerald-600"
                        />
                        <span>শুধু না-শেখা শব্দ দেখাও</span>
                      </label>
                      {learnedWordIds.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setLearnedWordIds([])}
                          className="inline-flex items-center gap-1 text-rose-700 hover:underline font-semibold"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                          <span>অগ্রগতি রিসেট</span>
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB 1: VOCABULARY GRID */}
            {activeTab === 'vocabulary' && (
              <section className="no-print space-y-5">
                {pagedWords.length === 0 ? (
                  <div className="rounded-2xl bg-white border border-stone-200 p-10 text-center space-y-3">
                    <p className="text-sm font-semibold text-slate-700">
                      এই অনুসন্ধান বা ফিল্টারে কোনো শব্দ পাওয়া যায়নি।
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedWordCategory('সব ক্যাটাগরি');
                        setAgeFilter('সব');
                        setOnlyUnlearned(false);
                        setSearchQuery('');
                      }}
                      className="inline-flex h-10 items-center gap-2 rounded-xl bg-emerald-700 px-4 text-xs font-semibold text-white hover:bg-emerald-800"
                    >
                      <span>সব শব্দ দেখুন</span>
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                    {pagedWords.map((item) => {
                      const isLearned = learnedSet.has(item.id);
                      return (
                        <article
                          key={item.id}
                          className={`rounded-2xl border p-4 sm:p-5 flex flex-col justify-between gap-3.5 transition-colors ${
                            isLearned
                              ? 'bg-emerald-50/40 border-emerald-300/80'
                              : 'bg-white border-stone-200/90 hover:border-emerald-700/60'
                          }`}
                        >
                          <div className="space-y-2.5">
                            <div className="flex items-center justify-between gap-2 text-[11px]">
                              <span className="font-semibold text-emerald-800 truncate">
                                {item.category.split(' (')[0]} · {item.level}
                              </span>
                              <div className="flex items-center gap-1.5 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => toggleLearned(item.id)}
                                  aria-label={isLearned ? 'শেখা বাতিল করুন' : 'শিখেছি হিসেবে চিহ্নিত করুন'}
                                  className={`inline-flex h-8 items-center gap-1 rounded-lg px-2.5 text-[11px] font-semibold transition-colors ${
                                    isLearned
                                      ? 'bg-emerald-700 text-white'
                                      : 'bg-stone-100 text-slate-600 hover:bg-emerald-100 hover:text-emerald-900'
                                  }`}
                                >
                                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>{isLearned ? 'শিখেছি' : 'চিহ্নিত'}</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => speakEnglish(item.word)}
                                  aria-label={`${item.word} উচ্চারণ শুনুন`}
                                  title="শব্দের উচ্চারণ শুনুন"
                                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 text-amber-900 hover:bg-amber-200 transition-colors"
                                >
                                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                                </button>
                              </div>
                            </div>

                            <div className="flex items-baseline justify-between gap-2 pt-0.5">
                              <h3 className="text-xl font-bold text-slate-900 tracking-tight">
                                {item.word}
                              </h3>
                              <span className="text-xs font-semibold text-slate-500">
                                উচ্চারণ: {item.pronunciation}
                              </span>
                            </div>

                            <p className="text-base font-bold text-emerald-800">
                              অর্থ: {item.bengaliMeaning}
                            </p>
                          </div>

                          <div className="rounded-xl bg-stone-50 border border-stone-200/70 p-3 space-y-1.5 text-xs">
                            <div className="flex items-start justify-between gap-2">
                              <p className="font-semibold text-slate-900 leading-relaxed">
                                {item.exampleEn}
                              </p>
                              <button
                                type="button"
                                onClick={() => speakEnglish(item.exampleEn, 0.85)}
                                aria-label="উদাহরণ বাক্যটি শুনুন"
                                title="উদাহরণ বাক্যটি শুনুন"
                                className="p-1 rounded-md text-amber-800 hover:bg-amber-100 shrink-0"
                              >
                                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>
                            <p className="text-slate-600 leading-relaxed">{item.exampleBn}</p>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}

                {totalVocabPages > 1 && (
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white border border-stone-200 px-4 py-3 text-xs">
                    <span className="text-slate-600 tabular-nums">
                      পৃষ্ঠা <strong className="text-slate-900">{toBanglaDigit(safeVocabPage)}</strong> /{' '}
                      {toBanglaDigit(totalVocabPages)} (মোট {toBanglaDigit(filteredWords.length)} শব্দ)
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={safeVocabPage <= 1}
                        onClick={() => setVocabPage((p) => Math.max(1, p - 1))}
                        className="inline-flex h-9 items-center gap-1 rounded-xl border border-stone-200 bg-white px-3 font-semibold text-slate-700 hover:bg-stone-50 disabled:opacity-40"
                      >
                        <ChevronLeft className="h-4 w-4" />
                        <span>আগের পৃষ্ঠা</span>
                      </button>
                      <button
                        type="button"
                        disabled={safeVocabPage >= totalVocabPages}
                        onClick={() => setVocabPage((p) => Math.min(totalVocabPages, p + 1))}
                        className="inline-flex h-9 items-center gap-1 rounded-xl border border-stone-200 bg-white px-3 font-semibold text-slate-700 hover:bg-stone-50 disabled:opacity-40"
                      >
                        <span>পরের পৃষ্ঠা</span>
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                )}
              </section>
            )}

            {/* TAB 2: FLASHCARD MODE */}
            {activeTab === 'flashcards' && activeFlashcard && (
              <section className="no-print max-w-2xl mx-auto space-y-5">
                <div className="flex items-center justify-between text-xs text-slate-600 px-1">
                  <span className="font-semibold tabular-nums">
                    ফ্ল্যাশকার্ড {toBanglaDigit(safeFlashIndex + 1)} / {toBanglaDigit(flashcardDeck.length)}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setFlashcardSeed((s) => s + 1);
                      setFlashcardIndex(0);
                      setFlashcardFlipped(false);
                    }}
                    className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3 font-semibold text-slate-700 hover:bg-stone-50"
                  >
                    <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>এলোমেলো সাজাও</span>
                  </button>
                </div>

                <div
                  onClick={() => setFlashcardFlipped((f) => !f)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setFlashcardFlipped((f) => !f);
                    }
                  }}
                  className="cursor-pointer select-none rounded-3xl bg-white border-2 border-stone-200 hover:border-emerald-700 p-8 sm:p-10 text-center space-y-5 shadow-xs transition-colors min-h-[290px] flex flex-col items-center justify-center"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
                    <span>{activeFlashcard.category.split(' (')[0]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeFlashcard.level}</span>
                  </div>

                  <div className="flex items-center justify-center gap-3">
                    <h3 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
                      {activeFlashcard.word}
                    </h3>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        speakEnglish(activeFlashcard.word);
                      }}
                      aria-label="উচ্চারণ শুনুন"
                      className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-900 hover:bg-amber-200 transition-colors"
                    >
                      <Volume2 className="h-6 w-6" aria-hidden="true" />
                    </button>
                  </div>

                  {!flashcardFlipped ? (
                    <div className="pt-2 space-y-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                        <Eye className="h-4 w-4" aria-hidden="true" />
                        <span>অর্থ ও উদাহরণ দেখতে কার্ডে ক্লিক করুন</span>
                      </span>
                    </div>
                  ) : (
                    <div className="w-full pt-4 border-t border-stone-100 space-y-3">
                      <p className="text-sm font-semibold text-slate-500">
                        বাংলা উচ্চারণ: <span className="text-slate-800">{activeFlashcard.pronunciation}</span>
                      </p>
                      <p className="text-2xl font-bold text-emerald-800">
                        {activeFlashcard.bengaliMeaning}
                      </p>
                      <div className="rounded-2xl bg-stone-50 border border-stone-200/80 p-3.5 text-xs sm:text-sm space-y-1">
                        <p className="font-semibold text-slate-900">{activeFlashcard.exampleEn}</p>
                        <p className="text-slate-600">{activeFlashcard.exampleBn}</p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setFlashcardFlipped(false);
                      setFlashcardIndex((i) => (i - 1 + flashcardDeck.length) % flashcardDeck.length);
                    }}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-4 text-xs sm:text-sm font-semibold text-slate-800 hover:bg-stone-50"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>আগের কার্ড</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleLearned(activeFlashcard.id)}
                    className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 text-xs sm:text-sm font-semibold transition-colors ${
                      learnedSet.has(activeFlashcard.id)
                        ? 'bg-emerald-700 text-white'
                        : 'bg-emerald-50 border border-emerald-300 text-emerald-900 hover:bg-emerald-100'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    <span>
                      {learnedSet.has(activeFlashcard.id) ? 'শিখেছি (সম্পন্ন)' : 'শিখেছি হিসেবে রাখো'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setFlashcardFlipped(false);
                      setFlashcardIndex((i) => (i + 1) % flashcardDeck.length);
                    }}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#102A23] px-5 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-900"
                  >
                    <span>পরের কার্ড</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </section>
            )}

            {/* TAB 3: 100 BASIC SENTENCES */}
            {activeTab === 'sentences' && (
              <section className="no-print space-y-4">
                <div className="flex items-center justify-between text-xs text-slate-600 px-1">
                  <span>
                    মোট <strong className="text-slate-900">{toBanglaDigit(filteredSentences.length)}</strong> টি
                    দৈনন্দিন মৌলিক ইংরেজি বাক্য
                  </span>
                </div>

                {filteredSentences.length === 0 ? (
                  <div className="rounded-2xl bg-white border border-stone-200 p-10 text-center space-y-3">
                    <p className="text-sm text-slate-600">এই অনুসন্ধানে কোনো বাক্য পাওয়া যায়নি।</p>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedSentenceCategory('সব');
                        setAgeFilter('সব');
                        setSearchQuery('');
                      }}
                      className="inline-flex h-10 items-center gap-2 rounded-xl bg-emerald-700 px-4 text-xs font-semibold text-white"
                    >
                      <span>সব ১০০টি বাক্য দেখুন</span>
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {filteredSentences.map((s, idx) => (
                      <article
                        key={s.id}
                        className="rounded-2xl bg-white border border-stone-200/90 p-4 sm:p-5 flex flex-col justify-between gap-2.5 hover:border-emerald-700/60 transition-colors"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="space-y-1 min-w-0">
                            <div className="flex items-center gap-2 text-[11px] font-semibold text-emerald-800">
                              <span className="tabular-nums">বাক্য #{toBanglaDigit(idx + 1)}</span>
                              <span aria-hidden="true">·</span>
                              <span className="truncate">{s.category}</span>
                              <span aria-hidden="true">·</span>
                              <span className="text-slate-500">{s.level}</span>
                            </div>
                            <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                              {s.sentenceEn}
                            </h3>
                          </div>
                          <button
                            type="button"
                            onClick={() => speakEnglish(s.sentenceEn, 0.84)}
                            aria-label="বাক্যটি শুনুন"
                            title="বাক্যের ইংরেজি উচ্চারণ শুনুন"
                            className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-900 hover:bg-amber-200 transition-colors shrink-0"
                          >
                            <Volume2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="rounded-xl bg-stone-50 border border-stone-200/70 p-3 space-y-1 text-xs sm:text-sm">
                          <p className="text-slate-600">
                            <span className="font-semibold text-slate-700">উচ্চারণ:</span> {s.pronunciationBn}
                          </p>
                          <p className="font-bold text-emerald-800">
                            অর্থ: {s.sentenceBn}
                          </p>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* TAB 4: QUIZ & SPELLING PRACTICE */}
            {activeTab === 'quiz' && (
              <section className="no-print max-w-2xl mx-auto space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white border border-stone-200 p-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => resetQuiz('mcq')}
                      className={`inline-flex h-10 items-center gap-1.5 rounded-xl px-4 text-xs font-semibold transition-colors ${
                        quizMode === 'mcq'
                          ? 'bg-[#102A23] text-white'
                          : 'bg-stone-100 text-slate-700 hover:bg-stone-200'
                      }`}
                    >
                      <HelpCircle className="h-4 w-4" />
                      <span>শব্দের অর্থ কুইজ (MCQ)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => resetQuiz('spelling')}
                      className={`inline-flex h-10 items-center gap-1.5 rounded-xl px-4 text-xs font-semibold transition-colors ${
                        quizMode === 'spelling'
                          ? 'bg-[#102A23] text-white'
                          : 'bg-stone-100 text-slate-700 hover:bg-stone-200'
                      }`}
                    >
                      <Keyboard className="h-4 w-4" />
                      <span>বানান পরীক্ষা (Spelling)</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => resetQuiz()}
                    className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-stone-200 px-3 text-xs font-semibold text-slate-700 hover:bg-stone-50"
                  >
                    <RefreshCcw className="h-3.5 w-3.5" />
                    <span>নতুন কুইজ</span>
                  </button>
                </div>

                <div className="rounded-3xl bg-white border border-stone-200/90 p-6 sm:p-8 space-y-6">
                  {quizFinished ? (
                    <div className="text-center space-y-5 py-6">
                      <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-800">
                        <Award className="h-8 w-8" />
                      </div>
                      <div className="space-y-1.5">
                        <h3 className="text-2xl font-bold text-slate-900">চমৎকার! কুইজ শেষ হয়েছে</h3>
                        <p className="text-sm text-slate-600 tabular-nums">
                          তোমার অর্জিত নম্বর:{' '}
                          <strong className="text-emerald-800 text-lg">
                            {toBanglaDigit(quizScore)} / {toBanglaDigit(activeTotalQuiz)}
                          </strong>
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => resetQuiz()}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-700 px-6 text-sm font-semibold text-white hover:bg-emerald-800"
                      >
                        <Sparkles className="h-4 w-4" />
                        <span>আবার নতুন প্রশ্ন দিয়ে খেলো</span>
                      </button>
                    </div>
                  ) : quizMode === 'mcq' && currentMcq ? (
                    <div className="space-y-5">
                      <div className="flex items-center justify-between border-b border-stone-100 pb-3 text-xs font-semibold">
                        <span className="text-emerald-800 tabular-nums">
                          প্রশ্ন {toBanglaDigit(quizIndex + 1)} / {toBanglaDigit(activeTotalQuiz)}
                        </span>
                        <span className="text-slate-700 tabular-nums">
                          সঠিক উত্তর: {toBanglaDigit(quizScore)}
                        </span>
                      </div>

                      <div className="text-center space-y-3 py-2">
                        <p className="text-xs font-semibold text-slate-500">
                          নিচের ইংরেজি শব্দটির সঠিক বাংলা অর্থ কোনটি?
                        </p>
                        <div className="inline-flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-6 py-4">
                          <span className="text-3xl font-extrabold text-slate-900">
                            {currentMcq.item.word}
                          </span>
                          <button
                            type="button"
                            onClick={() => speakEnglish(currentMcq.item.word)}
                            aria-label="উচ্চারণ শুনুন"
                            className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-amber-900 shadow-2xs hover:bg-amber-50"
                          >
                            <Volume2 className="h-5 w-5" />
                          </button>
                        </div>
                        <p className="text-xs text-slate-500">
                          উচ্চারণ: {currentMcq.item.pronunciation}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {currentMcq.options.map((opt) => {
                          const isCorrect = opt === currentMcq.item.bengaliMeaning;
                          const isChosen = opt === selectedOption;
                          let cls =
                            'bg-stone-50 border-stone-200 text-slate-800 hover:border-emerald-700 hover:bg-emerald-50/40';
                          if (answerChecked) {
                            if (isCorrect) {
                              cls = 'bg-emerald-100 border-emerald-600 text-emerald-950 font-bold';
                            } else if (isChosen) {
                              cls = 'bg-rose-100 border-rose-500 text-rose-900';
                            } else {
                              cls = 'bg-stone-50 border-stone-200 text-slate-400';
                            }
                          }
                          return (
                            <button
                              key={opt}
                              type="button"
                              disabled={answerChecked}
                              onClick={() => handleSelectMcq(opt)}
                              className={`min-h-[52px] rounded-xl border px-4 py-3 text-sm font-semibold transition-colors flex items-center justify-between gap-2 text-left ${cls}`}
                            >
                              <span>{opt}</span>
                              {answerChecked && isCorrect && (
                                <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" />
                              )}
                              {answerChecked && isChosen && !isCorrect && (
                                <XCircle className="h-4 w-4 text-rose-600 shrink-0" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {answerChecked && (
                        <div className="rounded-2xl bg-stone-50 border border-stone-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="text-xs space-y-0.5">
                            <p className="font-semibold text-slate-900">{currentMcq.item.exampleEn}</p>
                            <p className="text-slate-600">{currentMcq.item.exampleBn}</p>
                          </div>
                          <button
                            type="button"
                            onClick={handleNextQuizStep}
                            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-emerald-700 px-5 text-xs font-semibold text-white hover:bg-emerald-800 shrink-0"
                          >
                            <span>{quizIndex + 1 < activeTotalQuiz ? 'পরবর্তী প্রশ্ন' : 'ফলাফল দেখো'}</span>
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  ) : currentSpelling ? (
                    <form onSubmit={handleCheckSpelling} className="space-y-5">
                      <div className="flex items-center justify-between border-b border-stone-100 pb-3 text-xs font-semibold">
                        <span className="text-emerald-800 tabular-nums">
                          বানান {toBanglaDigit(quizIndex + 1)} / {toBanglaDigit(activeTotalQuiz)}
                        </span>
                        <span className="text-slate-700 tabular-nums">
                          সঠিক বানান: {toBanglaDigit(quizScore)}
                        </span>
                      </div>

                      <div className="text-center space-y-3 py-2">
                        <p className="text-xs font-semibold text-slate-500">
                          শব্দটির অর্থ ও উচ্চারণ শুনে সঠিক ইংরেজি বানান লেখো:
                        </p>
                        <p className="text-2xl sm:text-3xl font-extrabold text-emerald-900">
                          {currentSpelling.bengaliMeaning}
                        </p>
                        <div className="flex items-center justify-center gap-2">
                          <button
                            type="button"
                            onClick={() => speakEnglish(currentSpelling.word, 0.78)}
                            className="inline-flex h-10 items-center gap-2 rounded-xl bg-amber-100 px-4 text-xs font-semibold text-amber-900 hover:bg-amber-200"
                          >
                            <Volume2 className="h-4 w-4" />
                            <span>শব্দটি শুনুন</span>
                          </button>
                          <span className="text-xs font-semibold text-slate-500">
                            ইঙ্গিত: {currentSpelling.word[0]}___ ({toBanglaDigit(currentSpelling.word.length)} অক্ষর)
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-2.5">
                        <input
                          type="text"
                          value={spellingInput}
                          disabled={answerChecked}
                          onChange={(e) => setSpellingInput(e.target.value)}
                          placeholder="এখানে ইংরেজি বানান লিখুন..."
                          autoComplete="off"
                          className="flex-1 h-12 rounded-xl border border-stone-300 px-4 text-base font-bold text-slate-900 focus:border-emerald-700 focus:outline-none"
                        />
                        {!answerChecked && (
                          <button
                            type="submit"
                            className="h-12 rounded-xl bg-emerald-700 px-6 text-sm font-semibold text-white hover:bg-emerald-800"
                          >
                            যাচাই করো
                          </button>
                        )}
                      </div>

                      {answerChecked && (
                        <div
                          className={`rounded-2xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                            spellingInput.trim().toLowerCase() === currentSpelling.word.toLowerCase()
                              ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                              : 'bg-rose-50 border-rose-300 text-rose-900'
                          }`}
                        >
                          <div className="text-xs sm:text-sm space-y-0.5">
                            <p className="font-bold">
                              {spellingInput.trim().toLowerCase() === currentSpelling.word.toLowerCase()
                                ? `সঠিক! বানান: ${currentSpelling.word}`
                                : `সঠিক বানান হবে: ${currentSpelling.word}`}
                            </p>
                            <p className="text-xs opacity-90">{currentSpelling.exampleEn}</p>
                          </div>
                          <button
                            type="button"
                            onClick={handleNextQuizStep}
                            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-[#102A23] px-5 text-xs font-semibold text-white hover:bg-emerald-900 shrink-0"
                          >
                            <span>{quizIndex + 1 < activeTotalQuiz ? 'পরবর্তী' : 'ফলাফল দেখো'}</span>
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        </div>
                      )}
                    </form>
                  ) : null}
                </div>
              </section>
            )}
          </>
        )}

        {/* Official A4 Print / PDF Sheet (Always measurable for html2canvas PDF & Print, visible in printReady mode) */}
        <div
          className={
            printReady
              ? 'mx-auto max-w-[210mm]'
              : 'fixed -left-[9999px] top-0 w-[210mm] opacity-0 pointer-events-none print:static print:opacity-100 print:w-full print:pointer-events-auto'
          }
        >
          <div
            ref={printSheetRef}
            className={`print-only-sheet relative bg-white text-black ${
              printReady ? 'border border-stone-300 shadow-sm p-6 sm:p-8' : 'p-6'
            }`}
          >
            <OfficialWatermark />
            <div className="relative z-10 space-y-4">
              <OfficialA4Letterhead
                schoolName={profile.school || '৮২ নং কোলা সরকারি প্রাথমিক বিদ্যালয়'}
                addressLine={`${profile.villagePost ? profile.villagePost + ', ' : ''}${
                  profile.upazila ? profile.upazila + ', ' : ''
                }${profile.district || ''}`}
                documentTitle={
                  activeTab === 'sentences'
                    ? 'প্রাথমিক ইংরেজি: ১০০টি দৈনন্দিন মৌলিক বাক্য'
                    : `প্রাথমিক ইংরেজি শব্দভান্ডার (${
                        selectedWordCategory === 'সব ক্যাটাগরি' ? 'সকল ক্যাটাগরি' : selectedWordCategory
                      })`
                }
                subtitle="বয়স: ৫–১০ বছর (প্রাক-প্রাথমিক থেকে ৫ম শ্রেণি উপযোগী অনুশীলন শিট)"
                compact
              />

            {activeTab === 'sentences' ? (
              <table className="w-full border-collapse text-xs">
                <thead>
                  <tr className="border border-black bg-stone-100">
                    <th className="border border-black px-2 py-1.5 text-center w-10">ক্রম</th>
                    <th className="border border-black px-2 py-1.5 text-left">ইংরেজি বাক্য</th>
                    <th className="border border-black px-2 py-1.5 text-left">বাংলা উচ্চারণ</th>
                    <th className="border border-black px-2 py-1.5 text-left">বাংলা অর্থ</th>
                  </tr>
                </thead>
                <tbody>
                  {printableSentences.map((s, i) => (
                    <tr key={s.id} className="break-inside-avoid">
                      <td className="border border-black px-2 py-1.5 text-center tabular-nums">
                        {toBanglaDigit(i + 1)}
                      </td>
                      <td className="border border-black px-2 py-1.5 font-semibold">{s.sentenceEn}</td>
                      <td className="border border-black px-2 py-1.5">{s.pronunciationBn}</td>
                      <td className="border border-black px-2 py-1.5">{s.sentenceBn}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <table className="w-full border-collapse text-xs">
                <thead>
                  <tr className="border border-black bg-stone-100">
                    <th className="border border-black px-2 py-1.5 text-center w-10">ক্রম</th>
                    <th className="border border-black px-2 py-1.5 text-left">শব্দ (Word)</th>
                    <th className="border border-black px-2 py-1.5 text-left">উচ্চারণ</th>
                    <th className="border border-black px-2 py-1.5 text-left">বাংলা অর্থ</th>
                    <th className="border border-black px-2 py-1.5 text-left">উদাহরণ বাক্য</th>
                  </tr>
                </thead>
                <tbody>
                  {printableWords.map((w, i) => (
                    <tr key={w.id} className="break-inside-avoid">
                      <td className="border border-black px-2 py-1.5 text-center tabular-nums">
                        {toBanglaDigit(i + 1)}
                      </td>
                      <td className="border border-black px-2 py-1.5 font-bold">{w.word}</td>
                      <td className="border border-black px-2 py-1.5">{w.pronunciation}</td>
                      <td className="border border-black px-2 py-1.5 font-semibold">{w.bengaliMeaning}</td>
                      <td className="border border-black px-2 py-1.5">
                        <span>{w.exampleEn}</span>
                        <span className="block text-[11px] text-slate-700">{w.exampleBn}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
