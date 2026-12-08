import React, { useMemo, useRef, useState } from 'react';
import {
  Brain,
  CheckCircle2,
  Eye,
  Gamepad2,
  HelpCircle,
  Lightbulb,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Trophy,
  Users,
  XCircle,
} from 'lucide-react';
import { OfficialA4Letterhead, OfficialWatermark } from '../components/OfficialEmblems';
import { PageShell } from '../components/PageShell';
import {
  CO_CURRICULAR_GAME_GUIDES,
  CO_CURRICULAR_LOGIC,
  CO_CURRICULAR_PROBLEMS,
  CO_CURRICULAR_QUIZZES,
  CO_CURRICULAR_RIDDLES,
  DAILY_ASSEMBLY_ACTIVITY_GUIDES,
  MEMORY_DECK_THEMES,
  WORD_SCRAMBLE_WORDS,
} from '../data/coCurricularBank';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { RouteKey, TeacherProfile } from '../types';
import { toBanglaDigit } from '../utils/bangla';
import { exportElementToA4Pdf } from '../utils/pdfExport';
import { triggerSmartPrint } from '../utils/printHelper';

interface CoCurricularPageProps {
  profile: TeacherProfile;
  onNavigate: (route: RouteKey) => void;
  printReady?: boolean;
  onTogglePrintReady?: () => void;
}

type CoTab = 'games' | 'quiz' | 'riddles' | 'logic' | 'problems';
type GameSubMode = 'math' | 'scramble' | 'memory' | 'guides';
type MathLevel = 'easy' | 'medium' | 'hard';

interface CoCurricularProgress {
  points: number;
  solvedQuizzes: string[];
  solvedRiddles: string[];
  solvedLogics: string[];
  completedProblems: string[];
  bestMathStreak: number;
}

const DEFAULT_PROGRESS: CoCurricularProgress = {
  points: 0,
  solvedQuizzes: [],
  solvedRiddles: [],
  solvedLogics: [],
  completedProblems: [],
  bestMathStreak: 0,
};

const PROGRESS_STORAGE_KEY = 'cocurricular_progress_v1';

interface MathChallenge {
  prompt: string;
  options: number[];
  answer: number;
}

function generateMathChallenge(level: MathLevel): MathChallenge {
  let a = 0;
  let b = 0;
  let answer = 0;
  let prompt = '';

  if (level === 'easy') {
    const isAdd = Math.random() > 0.4;
    if (isAdd) {
      a = Math.floor(Math.random() * 18) + 2;
      b = Math.floor(Math.random() * 15) + 2;
      answer = a + b;
      prompt = `${toBanglaDigit(a)} + ${toBanglaDigit(b)} = ?`;
    } else {
      a = Math.floor(Math.random() * 20) + 10;
      b = Math.floor(Math.random() * (a - 2)) + 1;
      answer = a - b;
      prompt = `${toBanglaDigit(a)} − ${toBanglaDigit(b)} = ?`;
    }
  } else if (level === 'medium') {
    const pick = Math.floor(Math.random() * 3);
    if (pick === 0) {
      a = Math.floor(Math.random() * 65) + 15;
      b = Math.floor(Math.random() * 45) + 12;
      answer = a + b;
      prompt = `${toBanglaDigit(a)} + ${toBanglaDigit(b)} = ?`;
    } else if (pick === 1) {
      a = Math.floor(Math.random() * 10) + 2;
      b = Math.floor(Math.random() * 9) + 2;
      answer = a * b;
      prompt = `${toBanglaDigit(a)} × ${toBanglaDigit(b)} = ?`;
    } else {
      a = Math.floor(Math.random() * 80) + 30;
      b = Math.floor(Math.random() * 25) + 5;
      answer = a - b;
      prompt = `${toBanglaDigit(a)} − ${toBanglaDigit(b)} = ?`;
    }
  } else {
    const pick = Math.floor(Math.random() * 3);
    if (pick === 0) {
      b = Math.floor(Math.random() * 11) + 2;
      answer = Math.floor(Math.random() * 14) + 3;
      a = b * answer;
      prompt = `${toBanglaDigit(a)} ÷ ${toBanglaDigit(b)} = ?`;
    } else if (pick === 1) {
      a = Math.floor(Math.random() * 14) + 6;
      b = Math.floor(Math.random() * 11) + 4;
      answer = a * b;
      prompt = `${toBanglaDigit(a)} × ${toBanglaDigit(b)} = ?`;
    } else {
      a = Math.floor(Math.random() * 15) + 5;
      b = Math.floor(Math.random() * 15) + 5;
      const c = Math.floor(Math.random() * 10) + 1;
      answer = a + b - c;
      prompt = `(${toBanglaDigit(a)} + ${toBanglaDigit(b)}) − ${toBanglaDigit(c)} = ?`;
    }
  }

  const wrongSet = new Set<number>([answer]);
  let guard = 0;
  while (wrongSet.size < 4 && guard < 40) {
    guard++;
    const delta = (Math.floor(Math.random() * 9) + 1) * (Math.random() > 0.5 ? 1 : -1);
    const candidate = answer + delta;
    if (candidate >= 0) {
      wrongSet.add(candidate);
    }
  }
  while (wrongSet.size < 4) {
    wrongSet.add(answer + wrongSet.size + 1);
  }
  const options = Array.from(wrongSet).sort(() => Math.random() - 0.5);
  return { prompt, options, answer };
}

function splitGraphemes(text: string): string[] {
  try {
    const IntlAny = Intl as unknown as {
      Segmenter?: new (
        locale: string,
        opts: { granularity: 'grapheme' }
      ) => { segment: (s: string) => Iterable<{ segment: string }> };
    };
    if (typeof IntlAny.Segmenter === 'function') {
      const seg = new IntlAny.Segmenter('bn', { granularity: 'grapheme' });
      return Array.from(seg.segment(text), (s) => s.segment);
    }
  } catch {
    // Fallback below
  }
  return Array.from(text);
}

function shuffleSegments(segments: string[]): string[] {
  const copy = [...segments];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  if (copy.join('') === segments.join('') && copy.length > 1) {
    [copy[0], copy[1]] = [copy[1], copy[0]];
  }
  return copy;
}

interface MemoryCard {
  uid: string;
  pairId: string;
  label: string;
}

function buildMemoryDeck(themeId: string): MemoryCard[] {
  const theme = MEMORY_DECK_THEMES.find((t) => t.id === themeId) || MEMORY_DECK_THEMES[0];
  const cards: MemoryCard[] = [];
  theme.pairs.forEach((p) => {
    cards.push({ uid: `${p.id}-a`, pairId: p.id, label: p.front });
    cards.push({ uid: `${p.id}-b`, pairId: p.id, label: p.match });
  });
  return cards.sort(() => Math.random() - 0.5);
}

export default function CoCurricularPage({
  profile,
  onNavigate,
  printReady = false,
  onTogglePrintReady,
}: CoCurricularPageProps) {
  const [activeTab, setActiveTab] = useState<CoTab>('games');
  const [progress, setProgress] = useLocalStorage<CoCurricularProgress>(
    PROGRESS_STORAGE_KEY,
    DEFAULT_PROGRESS
  );

  // ==================== Games State ====================
  const [gameSubMode, setGameSubMode] = useState<GameSubMode>('math');
  const [mathLevel, setMathLevel] = useState<MathLevel>('easy');
  const [mathChallenge, setMathChallenge] = useState<MathChallenge>(() =>
    generateMathChallenge('easy')
  );
  const [mathFeedback, setMathFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [mathStreak, setMathStreak] = useState(0);
  const [mathScore, setMathScore] = useState(0);

  // Word Scramble State
  const [scrambleIdx, setScrambleIdx] = useState(0);
  const currentScrambleWord = WORD_SCRAMBLE_WORDS[scrambleIdx % WORD_SCRAMBLE_WORDS.length];
  const [scrambledTiles, setScrambledTiles] = useState<string[]>(() =>
    shuffleSegments(splitGraphemes(WORD_SCRAMBLE_WORDS[0].word))
  );
  const [pickedTileIndices, setPickedTileIndices] = useState<number[]>([]);
  const [scrambleStatus, setScrambleStatus] = useState<'playing' | 'won' | 'wrong'>('playing');

  // Memory Match State
  const [memoryThemeId, setMemoryThemeId] = useState<string>(MEMORY_DECK_THEMES[0].id);
  const [memoryCards, setMemoryCards] = useState<MemoryCard[]>(() =>
    buildMemoryDeck(MEMORY_DECK_THEMES[0].id)
  );
  const [flippedUids, setFlippedUids] = useState<string[]>([]);
  const [matchedPairIds, setMatchedPairIds] = useState<string[]>([]);
  const [memoryMoves, setMemoryMoves] = useState(0);

  // Classroom Games filter
  const [gameGuideKind, setGameGuideKind] = useState<
    'সব' | 'মাঠের খেলা' | 'শ্রেণিকক্ষের খেলা' | 'সৃজনশীল ও দলীয় কাজ'
  >('সব');

  // ==================== Quiz State ====================
  const [quizCategory, setQuizCategory] = useState<string>('সব');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  // ==================== Riddles State ====================
  const [riddleCategory, setRiddleCategory] = useState<string>('সব');
  const [shownHints, setShownHints] = useState<Record<string, boolean>>({});
  const [shownRiddleAnswers, setShownRiddleAnswers] = useState<Record<string, boolean>>({});

  // ==================== Logic State ====================
  const [logicCategory, setLogicCategory] = useState<string>('সব');
  const [logicAnswers, setLogicAnswers] = useState<Record<string, number>>({});

  // ==================== Problem Solving State ====================
  const [problemCategory, setProblemCategory] = useState<string>('সব');
  const [expandedSolutions, setExpandedSolutions] = useState<Record<string, boolean>>({});

  // ==================== Print Worksheet State ====================
  const [showPrintWorksheet, setShowPrintWorksheet] = useState(false);
  const [includeAnswerKeyInPrint, setIncludeAnswerKeyInPrint] = useState(true);
  const [exportingPdf, setExportingPdf] = useState(false);
  const worksheetRef = useRef<HTMLDivElement>(null);

  const solvedQuizSet = useMemo(() => new Set(progress.solvedQuizzes), [progress.solvedQuizzes]);
  const solvedRiddleSet = useMemo(() => new Set(progress.solvedRiddles), [progress.solvedRiddles]);
  const solvedLogicSet = useMemo(() => new Set(progress.solvedLogics), [progress.solvedLogics]);
  const completedProblemSet = useMemo(
    () => new Set(progress.completedProblems),
    [progress.completedProblems]
  );

  // Math Sprint handlers
  const handleMathLevelChange = (lvl: MathLevel) => {
    setMathLevel(lvl);
    setMathChallenge(generateMathChallenge(lvl));
    setMathFeedback('idle');
  };

  const handleMathAnswer = (opt: number) => {
    if (mathFeedback !== 'idle') return;
    if (opt === mathChallenge.answer) {
      const nextStreak = mathStreak + 1;
      setMathStreak(nextStreak);
      setMathScore((s) => s + 10);
      setMathFeedback('correct');
      setProgress((prev) => ({
        ...prev,
        points: prev.points + 10,
        bestMathStreak: Math.max(prev.bestMathStreak, nextStreak),
      }));
      setTimeout(() => {
        setMathChallenge(generateMathChallenge(mathLevel));
        setMathFeedback('idle');
      }, 650);
    } else {
      setMathStreak(0);
      setMathFeedback('wrong');
      setTimeout(() => {
        setMathFeedback('idle');
      }, 650);
    }
  };

  // Word Scramble handlers
  const loadScrambleIndex = (nextIdx: number) => {
    const safe = (nextIdx + WORD_SCRAMBLE_WORDS.length) % WORD_SCRAMBLE_WORDS.length;
    setScrambleIdx(safe);
    const target = WORD_SCRAMBLE_WORDS[safe];
    setScrambledTiles(shuffleSegments(splitGraphemes(target.word)));
    setPickedTileIndices([]);
    setScrambleStatus('playing');
  };

  const handlePickTile = (tileIdx: number) => {
    if (scrambleStatus === 'won' || pickedTileIndices.includes(tileIdx)) return;
    const nextPicked = [...pickedTileIndices, tileIdx];
    setPickedTileIndices(nextPicked);
    const built = nextPicked.map((i) => scrambledTiles[i]).join('');
    if (nextPicked.length === scrambledTiles.length) {
      if (built === currentScrambleWord.word) {
        setScrambleStatus('won');
        setProgress((prev) => ({ ...prev, points: prev.points + 15 }));
      } else {
        setScrambleStatus('wrong');
      }
    } else {
      setScrambleStatus('playing');
    }
  };

  // Memory Game handlers
  const resetMemoryGame = (themeId = memoryThemeId) => {
    setMemoryThemeId(themeId);
    setMemoryCards(buildMemoryDeck(themeId));
    setFlippedUids([]);
    setMatchedPairIds([]);
    setMemoryMoves(0);
  };

  const handleFlipMemoryCard = (card: MemoryCard) => {
    if (
      flippedUids.length >= 2 ||
      flippedUids.includes(card.uid) ||
      matchedPairIds.includes(card.pairId)
    ) {
      return;
    }
    const nextFlipped = [...flippedUids, card.uid];
    setFlippedUids(nextFlipped);

    if (nextFlipped.length === 2) {
      setMemoryMoves((m) => m + 1);
      const first = memoryCards.find((c) => c.uid === nextFlipped[0]);
      const second = memoryCards.find((c) => c.uid === nextFlipped[1]);
      if (first && second && first.pairId === second.pairId) {
        setMatchedPairIds((prev) => [...prev, first.pairId]);
        setProgress((prev) => ({ ...prev, points: prev.points + 15 }));
        setFlippedUids([]);
      } else {
        setTimeout(() => {
          setFlippedUids([]);
        }, 700);
      }
    }
  };

  // Quiz answer handler
  const handleSelectQuizOption = (quizId: string, optIdx: number, correctIdx: number) => {
    setQuizAnswers((prev) => ({ ...prev, [quizId]: optIdx }));
    if (optIdx === correctIdx && !solvedQuizSet.has(quizId)) {
      setProgress((prev) => ({
        ...prev,
        points: prev.points + 10,
        solvedQuizzes: [...prev.solvedQuizzes, quizId],
      }));
    }
  };

  // Riddle solved toggle
  const handleMarkRiddleSolved = (riddleId: string) => {
    if (solvedRiddleSet.has(riddleId)) return;
    setProgress((prev) => ({
      ...prev,
      points: prev.points + 10,
      solvedRiddles: [...prev.solvedRiddles, riddleId],
    }));
  };

  // Logic answer handler
  const handleSelectLogicOption = (logicId: string, optIdx: number, correctIdx: number) => {
    setLogicAnswers((prev) => ({ ...prev, [logicId]: optIdx }));
    if (optIdx === correctIdx && !solvedLogicSet.has(logicId)) {
      setProgress((prev) => ({
        ...prev,
        points: prev.points + 15,
        solvedLogics: [...prev.solvedLogics, logicId],
      }));
    }
  };

  // Problem solving completed toggle
  const handleToggleProblemCompleted = (problemId: string) => {
    if (completedProblemSet.has(problemId)) return;
    setProgress((prev) => ({
      ...prev,
      points: prev.points + 20,
      completedProblems: [...prev.completedProblems, problemId],
    }));
  };

  const filteredGameGuides = useMemo(
    () =>
      gameGuideKind === 'সব'
        ? CO_CURRICULAR_GAME_GUIDES
        : CO_CURRICULAR_GAME_GUIDES.filter((g) => g.kind === gameGuideKind),
    [gameGuideKind]
  );

  const filteredQuizzes = useMemo(
    () =>
      quizCategory === 'সব'
        ? CO_CURRICULAR_QUIZZES
        : CO_CURRICULAR_QUIZZES.filter((q) => q.category === quizCategory),
    [quizCategory]
  );

  const filteredRiddles = useMemo(
    () =>
      riddleCategory === 'সব'
        ? CO_CURRICULAR_RIDDLES
        : CO_CURRICULAR_RIDDLES.filter((r) => r.category === riddleCategory),
    [riddleCategory]
  );

  const filteredLogics = useMemo(
    () =>
      logicCategory === 'সব'
        ? CO_CURRICULAR_LOGIC
        : CO_CURRICULAR_LOGIC.filter((l) => l.category === logicCategory),
    [logicCategory]
  );

  const filteredProblems = useMemo(
    () =>
      problemCategory === 'সব'
        ? CO_CURRICULAR_PROBLEMS
        : CO_CURRICULAR_PROBLEMS.filter((p) => p.category === problemCategory),
    [problemCategory]
  );

  const handlePrint = async () => {
    setShowPrintWorksheet(true);
    setTimeout(async () => {
      await triggerSmartPrint({
        element: worksheetRef.current,
        filename: 'cocurricular-activity-sheet',
      });
    }, 60);
  };

  const handleExportPdf = async () => {
    setShowPrintWorksheet(true);
    setExportingPdf(true);
    setTimeout(async () => {
      try {
        if (worksheetRef.current) {
          await exportElementToA4Pdf(worksheetRef.current, 'cocurricular-activity-sheet.pdf');
        }
      } finally {
        setExportingPdf(false);
      }
    }, 80);
  };

  const totalCompletedCount =
    progress.solvedQuizzes.length +
    progress.solvedRiddles.length +
    progress.solvedLogics.length +
    progress.completedProblems.length;

  return (
    <PageShell
      title="সহপাঠ্যক্রমিক কার্যক্রম"
      subtitle="খেলা, কুইজ প্রশ্ন, ধাঁধা, বুদ্ধির লড়াই ও বাস্তব সমস্যা সমাধানের আনন্দময় আসর"
      onNavigate={onNavigate}
      onPrint={handlePrint}
      printLabel="কার্যক্রম শিট প্রিন্ট"
      printReady={printReady}
      onTogglePrintReady={onTogglePrintReady}
      onExportPdf={handleExportPdf}
      exportingPdf={exportingPdf}
      pdfLabel="A4 ওয়ার্কশিট PDF"
      actions={
        !printReady ? (
          <button
            type="button"
            onClick={() => setShowPrintWorksheet((v) => !v)}
            className={`inline-flex h-10 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition-colors whitespace-nowrap ${
              showPrintWorksheet
                ? 'border-emerald-800 bg-[#102A23] text-white'
                : 'border-stone-200 bg-white text-slate-700 hover:bg-stone-50'
            }`}
          >
            <Eye className="h-4 w-4" aria-hidden="true" />
            <span>{showPrintWorksheet ? 'খেলার আসরে ফিরুন' : 'শ্রেণির প্রিন্ট শিট'}</span>
          </button>
        ) : undefined
      }
    >
      <div className="space-y-5">
        {/* Progress & Score Banner */}
        {!printReady && (
          <section
            aria-label="সহপাঠ্যক্রমিক অর্জন"
            className="no-print rounded-2xl bg-white border border-stone-200/90 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 shadow-xs"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#102A23] text-amber-300">
                <Trophy className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-sm sm:text-base font-bold text-slate-900">
                  শ্রেণিকক্ষের দলীয় ও একক স্কোরবোর্ড
                </h2>
                <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                  মোট অর্জিত পয়েন্ট: <strong className="text-emerald-800">{toBanglaDigit(progress.points)}</strong>{' '}
                  · সমাধানকৃত কার্যক্রম: <strong>{toBanglaDigit(totalCompletedCount)}টি</strong> · সেরা গণিত স্ট্রিক:{' '}
                  <strong>{toBanglaDigit(progress.bestMathStreak)}</strong>
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setProgress(DEFAULT_PROGRESS);
                setQuizAnswers({});
                setLogicAnswers({});
                setMathScore(0);
                setMathStreak(0);
              }}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3 text-xs font-semibold text-slate-700 hover:bg-stone-100 self-start sm:self-auto whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>স্কোর রিসেট</span>
            </button>
          </section>
        )}

        {/* Primary 5 Interactive Activity Tabs */}
        {!printReady && !showPrintWorksheet && (
          <>
            <nav
              aria-label="সহপাঠ্যক্রমিক বিভাগ"
              className="no-print flex items-center gap-1.5 overflow-x-auto pb-1"
            >
              {(
                [
                  { id: 'games', label: 'খেলা ও আসর', icon: Gamepad2 },
                  { id: 'quiz', label: 'প্রশ্ন ও কুইজ', icon: HelpCircle },
                  { id: 'riddles', label: 'ধাঁধার আসর', icon: Sparkles },
                  { id: 'logic', label: 'বুদ্ধি ও যুক্তি', icon: Brain },
                  { id: 'problems', label: 'সমস্যা সমাধান ও ক্লাব', icon: Lightbulb },
                ] as const
              ).map((t) => {
                const Icon = t.icon;
                const active = activeTab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActiveTab(t.id)}
                    className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#102A23] text-white'
                        : 'bg-white border border-stone-200 text-slate-700 hover:bg-stone-50'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* ==================== TAB 1: GAMES ==================== */}
            {activeTab === 'games' && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                  {(
                    [
                      { id: 'math', label: '১. দ্রুত গণিত খেলা' },
                      { id: 'scramble', label: '২. শব্দজট (Word Scramble)' },
                      { id: 'memory', label: '৩. স্মৃতি জোড়া মেলানো' },
                      { id: 'guides', label: '৪. মাঠ ও শ্রেণিকক্ষের দলীয় খেলা (১২টি)' },
                    ] as const
                  ).map((sub) => (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => setGameSubMode(sub.id)}
                      className={`h-9 rounded-xl px-3.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                        gameSubMode === sub.id
                          ? 'bg-emerald-700 text-white'
                          : 'bg-white border border-stone-200 text-slate-700 hover:bg-stone-50'
                      }`}
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>

                {/* Game 1: Math Sprint */}
                {gameSubMode === 'math' && (
                  <section className="rounded-2xl bg-white border border-stone-200 p-5 sm:p-6 space-y-5">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-stone-100 pb-4">
                      <div>
                        <h3 className="text-base sm:text-lg font-bold text-slate-900">
                          দ্রুত গণিত চ্যালেঞ্জ
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5">
                          শ্রেণি উপযোগী স্তর নির্বাচন করে সঠিক উত্তরে ক্লিক করুন (প্রতি সঠিক উত্তরে +১০ পয়েন্ট)।
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        {(
                          [
                            { id: 'easy', label: 'সহজ (১ম–২য়)' },
                            { id: 'medium', label: 'মাঝারি (৩য়–৪র্থ)' },
                            { id: 'hard', label: 'চ্যালেঞ্জ (৫ম)' },
                          ] as const
                        ).map((lvl) => (
                          <button
                            key={lvl.id}
                            type="button"
                            onClick={() => handleMathLevelChange(lvl.id)}
                            className={`h-9 rounded-xl px-3 text-xs font-semibold whitespace-nowrap ${
                              mathLevel === lvl.id
                                ? 'bg-[#102A23] text-white'
                                : 'bg-stone-50 border border-stone-200 text-slate-700'
                            }`}
                          >
                            {lvl.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="mx-auto max-w-md space-y-5 py-2 text-center">
                      <div className="flex items-center justify-center gap-4 text-xs font-semibold text-slate-600 tabular-nums">
                        <span>বর্তমান স্কোর: {toBanglaDigit(mathScore)}</span>
                        <span aria-hidden="true">·</span>
                        <span>টানা সঠিক (স্ট্রিক): {toBanglaDigit(mathStreak)}</span>
                      </div>

                      <div className="rounded-2xl border border-stone-200 bg-stone-50/70 py-8 px-4">
                        <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 tabular-nums">
                          {mathChallenge.prompt}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        {mathChallenge.options.map((opt) => {
                          const isAns = opt === mathChallenge.answer;
                          let btnStyle =
                            'border-stone-200 bg-white text-slate-900 hover:border-emerald-700 hover:bg-emerald-50/40';
                          if (mathFeedback === 'correct' && isAns) {
                            btnStyle = 'border-emerald-700 bg-emerald-600 text-white';
                          } else if (mathFeedback === 'wrong' && !isAns) {
                            btnStyle = 'border-stone-200 bg-stone-100 text-slate-500';
                          }
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => handleMathAnswer(opt)}
                              className={`min-h-[54px] rounded-xl border text-xl font-bold tabular-nums transition-colors ${btnStyle}`}
                            >
                              {toBanglaDigit(opt)}
                            </button>
                          );
                        })}
                      </div>

                      <p
                        className={`text-xs font-semibold min-h-[20px] ${
                          mathFeedback === 'correct'
                            ? 'text-emerald-700'
                            : mathFeedback === 'wrong'
                            ? 'text-rose-600'
                            : 'text-slate-500'
                        }`}
                      >
                        {mathFeedback === 'correct'
                          ? 'দারুণ! একদম সঠিক উত্তর (+১০ পয়েন্ট)।'
                          : mathFeedback === 'wrong'
                          ? 'হয়নি! আরেকবার চেষ্টা করো।'
                          : 'অঙ্ক কষে সঠিক সংখ্যায় ট্যাপ করো।'}
                      </p>
                    </div>
                  </section>
                )}

                {/* Game 2: Word Scramble */}
                {gameSubMode === 'scramble' && (
                  <section className="rounded-2xl bg-white border border-stone-200 p-5 sm:p-6 space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-3">
                      <div>
                        <h3 className="text-base sm:text-lg font-bold text-slate-900">
                          এলোমেলো বর্ণ সাজিয়ে শব্দ তৈরি
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                          শব্দ {toBanglaDigit((scrambleIdx % WORD_SCRAMBLE_WORDS.length) + 1)} /{' '}
                          {toBanglaDigit(WORD_SCRAMBLE_WORDS.length)} · বিষয়:{' '}
                          {currentScrambleWord.category}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => loadScrambleIndex(scrambleIdx + 1)}
                        className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3 text-xs font-semibold text-slate-700 hover:bg-stone-100"
                      >
                        <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>পরের শব্দ</span>
                      </button>
                    </div>

                    <div className="mx-auto max-w-lg space-y-5 text-center">
                      <p className="text-sm font-medium text-slate-700">
                        ইঙ্গিত: <strong className="text-slate-900">{currentScrambleWord.hint}</strong>
                      </p>

                      {/* Answer Slots */}
                      <div className="min-h-[56px] rounded-2xl border border-stone-200 bg-stone-50/70 p-3 flex flex-wrap items-center justify-center gap-2">
                        {pickedTileIndices.length === 0 ? (
                          <span className="text-xs text-slate-400">
                            নিচের বর্ণগুলোতে এক এক করে ক্লিক করে সঠিক শব্দ বানাও
                          </span>
                        ) : (
                          pickedTileIndices.map((tileIdx, slotPos) => (
                            <button
                              key={`${tileIdx}-${slotPos}`}
                              type="button"
                              onClick={() => {
                                if (scrambleStatus === 'won') return;
                                setPickedTileIndices((prev) =>
                                  prev.filter((_, idx) => idx !== slotPos)
                                );
                                setScrambleStatus('playing');
                              }}
                              className="min-w-[42px] h-11 rounded-xl border border-emerald-700 bg-white px-3 text-base font-bold text-emerald-950"
                            >
                              {scrambledTiles[tileIdx]}
                            </button>
                          ))
                        )}
                      </div>

                      {/* Scrambled Tiles */}
                      <div className="flex flex-wrap items-center justify-center gap-2">
                        {scrambledTiles.map((seg, idx) => {
                          const used = pickedTileIndices.includes(idx);
                          return (
                            <button
                              key={`${seg}-${idx}`}
                              type="button"
                              disabled={used || scrambleStatus === 'won'}
                              onClick={() => handlePickTile(idx)}
                              className={`min-w-[44px] h-11 rounded-xl border px-3.5 text-base font-bold transition-colors ${
                                used
                                  ? 'border-stone-200 bg-stone-100 text-stone-300'
                                  : 'border-stone-300 bg-white text-slate-900 hover:border-emerald-700 hover:bg-emerald-50/40'
                              }`}
                            >
                              {seg}
                            </button>
                          );
                        })}
                      </div>

                      {scrambleStatus === 'won' && (
                        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs sm:text-sm font-semibold text-emerald-900 space-y-2">
                          <p>অভিনন্দন! সঠিক শব্দ: {currentScrambleWord.word} (+১৫ পয়েন্ট)</p>
                          <button
                            type="button"
                            onClick={() => loadScrambleIndex(scrambleIdx + 1)}
                            className="h-9 rounded-xl bg-emerald-700 px-4 text-xs font-semibold text-white hover:bg-emerald-800"
                          >
                            পরের শব্দ খেলুন
                          </button>
                        </div>
                      )}

                      {scrambleStatus === 'wrong' && (
                        <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs font-semibold text-rose-800 flex items-center justify-center gap-3">
                          <span>শব্দটি মেলেনি! আবার সাজিয়ে দেখো।</span>
                          <button
                            type="button"
                            onClick={() => {
                              setPickedTileIndices([]);
                              setScrambleStatus('playing');
                            }}
                            className="h-8 rounded-lg bg-rose-700 px-3 text-white"
                          >
                            মুছে আবার শুরু
                          </button>
                        </div>
                      )}
                    </div>
                  </section>
                )}

                {/* Game 3: Memory Match */}
                {gameSubMode === 'memory' && (
                  <section className="rounded-2xl bg-white border border-stone-200 p-5 sm:p-6 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-stone-100 pb-3">
                      <div>
                        <h3 className="text-base sm:text-lg font-bold text-slate-900">
                          স্মৃতিশক্তি ও জোড়া মেলানোর খেলা
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                          দুটি কার্ড উল্টে সঠিক জোড়া মেলাও · চাল সংখ্যা: {toBanglaDigit(memoryMoves)} ·
                          মিলেছে: {toBanglaDigit(matchedPairIds.length)} / ৬
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => resetMemoryGame(memoryThemeId)}
                        className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3 text-xs font-semibold text-slate-700 hover:bg-stone-100 self-start sm:self-auto"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>নতুন বোর্ড</span>
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {MEMORY_DECK_THEMES.map((theme) => (
                        <button
                          key={theme.id}
                          type="button"
                          onClick={() => resetMemoryGame(theme.id)}
                          className={`h-8 rounded-xl px-3 text-xs font-semibold transition-colors whitespace-nowrap ${
                            memoryThemeId === theme.id
                              ? 'bg-[#102A23] text-white'
                              : 'bg-stone-50 border border-stone-200 text-slate-700'
                          }`}
                        >
                          {theme.title}
                        </button>
                      ))}
                    </div>

                    {matchedPairIds.length === 6 && (
                      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-center text-xs sm:text-sm font-bold text-emerald-900">
                        সাবাশ! মাত্র {toBanglaDigit(memoryMoves)} চালে সবগুলো জোড়া মিলে গেছে!
                      </div>
                    )}

                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                      {memoryCards.map((card, idx) => {
                        const isMatched = matchedPairIds.includes(card.pairId);
                        const isFlipped = flippedUids.includes(card.uid) || isMatched;
                        return (
                          <button
                            key={card.uid}
                            type="button"
                            onClick={() => handleFlipMemoryCard(card)}
                            className={`min-h-[76px] rounded-xl border p-2.5 text-xs sm:text-sm font-bold transition-colors flex items-center justify-center text-center ${
                              isMatched
                                ? 'border-emerald-600 bg-emerald-50 text-emerald-900'
                                : isFlipped
                                ? 'border-slate-800 bg-white text-slate-900'
                                : 'border-stone-200 bg-[#102A23] text-emerald-100 hover:bg-emerald-950'
                            }`}
                          >
                            {isFlipped ? card.label : `কার্ড ${toBanglaDigit(idx + 1)}`}
                          </button>
                        );
                      })}
                    </div>
                  </section>
                )}

                {/* Game 4: Classroom & Field Guides */}
                {gameSubMode === 'guides' && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {(
                        ['সব', 'মাঠের খেলা', 'শ্রেণিকক্ষের খেলা', 'সৃজনশীল ও দলীয় কাজ'] as const
                      ).map((k) => (
                        <button
                          key={k}
                          type="button"
                          onClick={() => setGameGuideKind(k)}
                          className={`h-9 rounded-xl px-3.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                            gameGuideKind === k
                              ? 'bg-[#102A23] text-white'
                              : 'bg-white border border-stone-200 text-slate-700 hover:bg-stone-50'
                          }`}
                        >
                          {k}
                        </button>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {filteredGameGuides.map((g) => (
                        <div
                          key={g.id}
                          className="rounded-2xl bg-white border border-stone-200 p-5 space-y-3"
                        >
                          <div className="text-[11px] font-medium text-slate-500">
                            {g.kind} · অংশগ্রহণকারী: {g.players}
                          </div>
                          <h3 className="text-base font-bold text-slate-900">{g.title}</h3>
                          <p className="text-xs text-slate-600">
                            <strong>প্রয়োজনীয় উপকরণ:</strong> {g.materials}
                          </p>
                          <ul className="space-y-1 text-xs sm:text-sm text-slate-800 list-disc list-inside">
                            {g.rules.map((r, i) => (
                              <li key={i}>{r}</li>
                            ))}
                          </ul>
                          <p className="pt-2 border-t border-stone-100 text-xs font-semibold text-emerald-900">
                            শিক্ষণীয় দিক: {g.educationalValue}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ==================== TAB 2: QUIZ ==================== */}
            {activeTab === 'quiz' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(
                    [
                      'সব',
                      'বাংলাদেশ ও মুক্তিযুদ্ধ',
                      'বিজ্ঞান ও প্রকৃতি',
                      'বাংলা ও সাহিত্য',
                      'সাধারণ জ্ঞান',
                      'গণিত ও পরিমাপ',
                    ] as const
                  ).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setQuizCategory(cat)}
                      className={`h-9 rounded-xl px-3.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                        quizCategory === cat
                          ? 'bg-[#102A23] text-white'
                          : 'bg-white border border-stone-200 text-slate-700 hover:bg-stone-50'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredQuizzes.map((qz, idx) => {
                    const selectedIdx = quizAnswers[qz.id];
                    const answered = selectedIdx !== undefined;
                    const isRight = answered && selectedIdx === qz.correctIndex;
                    return (
                      <div
                        key={qz.id}
                        className="rounded-2xl bg-white border border-stone-200 p-4 sm:p-5 space-y-3"
                      >
                        <div className="flex items-center justify-between text-[11px] text-slate-500">
                          <span>
                            প্রশ্ন {toBanglaDigit(idx + 1)} · {qz.category}
                          </span>
                          {solvedQuizSet.has(qz.id) && (
                            <span className="font-semibold text-emerald-700">সঠিক হয়েছে</span>
                          )}
                        </div>
                        <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                          {qz.question}
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {qz.options.map((opt, optIdx) => {
                            const isPicked = selectedIdx === optIdx;
                            const isCorrectOpt = optIdx === qz.correctIndex;
                            let cls =
                              'border-stone-200 bg-stone-50/70 text-slate-800 hover:border-emerald-700';
                            if (answered) {
                              if (isCorrectOpt) {
                                cls = 'border-emerald-700 bg-emerald-50 text-emerald-950 font-bold';
                              } else if (isPicked) {
                                cls = 'border-rose-400 bg-rose-50 text-rose-900';
                              }
                            }
                            return (
                              <button
                                key={optIdx}
                                type="button"
                                onClick={() => handleSelectQuizOption(qz.id, optIdx, qz.correctIndex)}
                                className={`min-h-[42px] rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors ${cls}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                        {answered && (
                          <div
                            className={`rounded-xl border p-3 text-xs flex items-start gap-2 ${
                              isRight
                                ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                                : 'border-amber-200 bg-amber-50 text-amber-950'
                            }`}
                          >
                            {isRight ? (
                              <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5" />
                            ) : (
                              <XCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
                            )}
                            <span>{qz.explanation}</span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ==================== TAB 3: RIDDLES ==================== */}
            {activeTab === 'riddles' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(
                    [
                      'সব',
                      'প্রকৃতি ও পরিবেশ',
                      'দৈনন্দিন বস্তু',
                      'ভাষা ও মজার ধাঁধা',
                      'সংখ্যা ও কৌশল',
                    ] as const
                  ).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setRiddleCategory(cat)}
                      className={`h-9 rounded-xl px-3.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                        riddleCategory === cat
                          ? 'bg-[#102A23] text-white'
                          : 'bg-white border border-stone-200 text-slate-700 hover:bg-stone-50'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredRiddles.map((rd, idx) => {
                    const showHint = Boolean(shownHints[rd.id]);
                    const showAns = Boolean(shownRiddleAnswers[rd.id]);
                    const solved = solvedRiddleSet.has(rd.id);
                    return (
                      <div
                        key={rd.id}
                        className="rounded-2xl bg-white border border-stone-200 p-5 space-y-3 flex flex-col justify-between"
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between text-[11px] text-slate-500">
                            <span>
                              ধাঁধা {toBanglaDigit(idx + 1)} · {rd.category}
                            </span>
                            {solved && (
                              <span className="font-semibold text-emerald-700">সমাধানকৃত</span>
                            )}
                          </div>
                          <p className="text-sm sm:text-base font-bold text-slate-900 leading-relaxed">
                            {rd.riddle}
                          </p>
                          {showHint && (
                            <p className="rounded-xl border border-amber-200 bg-amber-50/70 px-3 py-2 text-xs text-amber-950">
                              ইঙ্গিত: {rd.hint}
                            </p>
                          )}
                          {showAns && (
                            <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs sm:text-sm font-bold text-emerald-950">
                              সঠিক উত্তর: {rd.answer}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-stone-100">
                          <button
                            type="button"
                            onClick={() =>
                              setShownHints((prev) => ({ ...prev, [rd.id]: !prev[rd.id] }))
                            }
                            className="h-9 rounded-xl border border-stone-200 bg-stone-50 px-3 text-xs font-semibold text-slate-700 hover:bg-stone-100"
                          >
                            {showHint ? 'ইঙ্গিত লুকাও' : 'ইঙ্গিত দেখো'}
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setShownRiddleAnswers((prev) => ({ ...prev, [rd.id]: !prev[rd.id] }))
                            }
                            className="h-9 rounded-xl bg-[#102A23] px-3 text-xs font-semibold text-white hover:bg-emerald-950"
                          >
                            {showAns ? 'উত্তর লুকাও' : 'উত্তর দেখো'}
                          </button>
                          {!solved && (
                            <button
                              type="button"
                              onClick={() => handleMarkRiddleSolved(rd.id)}
                              className="h-9 rounded-xl border border-emerald-700 bg-emerald-50 px-3 text-xs font-semibold text-emerald-900 hover:bg-emerald-100"
                            >
                              পেরেছি (+১০)
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ==================== TAB 4: LOGIC & IQ ==================== */}
            {activeTab === 'logic' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(
                    ['সব', 'সংখ্যার ধারা', 'যুক্তি ও বিশ্লেষণ', 'বুদ্ধির কৌশল', 'দিক ও সময়'] as const
                  ).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setLogicCategory(cat)}
                      className={`h-9 rounded-xl px-3.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                        logicCategory === cat
                          ? 'bg-[#102A23] text-white'
                          : 'bg-white border border-stone-200 text-slate-700 hover:bg-stone-50'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredLogics.map((lg, idx) => {
                    const selectedIdx = logicAnswers[lg.id];
                    const answered = selectedIdx !== undefined;
                    const isRight = answered && selectedIdx === lg.correctIndex;
                    return (
                      <div
                        key={lg.id}
                        className="rounded-2xl bg-white border border-stone-200 p-5 space-y-3"
                      >
                        <div className="flex items-center justify-between text-[11px] text-slate-500">
                          <span>
                            বুদ্ধির খেলা {toBanglaDigit(idx + 1)} · {lg.category}
                          </span>
                          {solvedLogicSet.has(lg.id) && (
                            <span className="font-semibold text-emerald-700">সমাধানকৃত</span>
                          )}
                        </div>
                        <h3 className="text-sm sm:text-base font-bold text-slate-900">{lg.title}</h3>
                        <p className="text-sm text-slate-800 leading-relaxed">{lg.puzzle}</p>
                        <div className="grid grid-cols-2 gap-2">
                          {lg.options.map((opt, optIdx) => {
                            const isPicked = selectedIdx === optIdx;
                            const isCorrectOpt = optIdx === lg.correctIndex;
                            let cls =
                              'border-stone-200 bg-stone-50/70 text-slate-800 hover:border-emerald-700';
                            if (answered) {
                              if (isCorrectOpt) {
                                cls = 'border-emerald-700 bg-emerald-50 text-emerald-950 font-bold';
                              } else if (isPicked) {
                                cls = 'border-rose-400 bg-rose-50 text-rose-900';
                              }
                            }
                            return (
                              <button
                                key={optIdx}
                                type="button"
                                onClick={() =>
                                  handleSelectLogicOption(lg.id, optIdx, lg.correctIndex)
                                }
                                className={`min-h-[42px] rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${cls}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                        {answered && (
                          <div
                            className={`rounded-xl border p-3 text-xs space-y-1 ${
                              isRight
                                ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                                : 'border-amber-200 bg-amber-50 text-amber-950'
                            }`}
                          >
                            <p className="font-bold">
                              {isRight ? 'একদম ঠিক যুক্তি! (+১৫ পয়েন্ট)' : 'সঠিক যুক্তি ও ব্যাখ্যা:'}
                            </p>
                            <p>{lg.solution}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ==================== TAB 5: PROBLEM SOLVING & CLUBS ==================== */}
            {activeTab === 'problems' && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(
                    [
                      'সব',
                      'গাণিতিক সমস্যা',
                      'নৈতিক সিদ্ধান্ত',
                      'দলীয় ও নেতৃত্ব',
                      'নিরাপত্তা ও পরিবেশ',
                    ] as const
                  ).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setProblemCategory(cat)}
                      className={`h-9 rounded-xl px-3.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                        problemCategory === cat
                          ? 'bg-[#102A23] text-white'
                          : 'bg-white border border-stone-200 text-slate-700 hover:bg-stone-50'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {filteredProblems.map((ps) => {
                    const isExpanded = Boolean(expandedSolutions[ps.id]);
                    const isDone = completedProblemSet.has(ps.id);
                    return (
                      <article
                        key={ps.id}
                        className="rounded-2xl bg-white border border-stone-200 p-5 space-y-3"
                      >
                        <div className="flex items-center justify-between text-[11px] text-slate-500">
                          <span>
                            {ps.category} · {ps.targetClass}
                          </span>
                          {isDone && (
                            <span className="font-semibold text-emerald-700">দলীয় কাজ সম্পন্ন</span>
                          )}
                        </div>
                        <h3 className="text-base font-bold text-slate-900">{ps.title}</h3>
                        <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                          {ps.scenario}
                        </p>

                        <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-3 space-y-1.5">
                          <p className="text-xs font-bold text-slate-800">দলীয় ভাবনার প্রশ্ন:</p>
                          <ul className="space-y-1 text-xs text-slate-700 list-disc list-inside">
                            {ps.guidingQuestions.map((gq, i) => (
                              <li key={i}>{gq}</li>
                            ))}
                          </ul>
                        </div>

                        {isExpanded && (
                          <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5 space-y-2">
                            <p className="text-xs font-bold text-emerald-950">সমাধানের ধাপ:</p>
                            <ol className="space-y-1 text-xs text-slate-800 list-decimal list-inside">
                              {ps.solutionSteps.map((step, i) => (
                                <li key={i}>{step}</li>
                              ))}
                            </ol>
                            <p className="pt-1.5 border-t border-emerald-200/80 text-xs font-semibold text-emerald-900">
                              শিক্ষণফল: {ps.learningOutcome}
                            </p>
                          </div>
                        )}

                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedSolutions((prev) => ({
                                ...prev,
                                [ps.id]: !prev[ps.id],
                              }))
                            }
                            className="h-9 rounded-xl bg-[#102A23] px-3.5 text-xs font-semibold text-white hover:bg-emerald-950"
                          >
                            {isExpanded ? 'সমাধান লুকাও' : 'সমাধান ও ধাপ দেখুন'}
                          </button>
                          {!isDone && (
                            <button
                              type="button"
                              onClick={() => handleToggleProblemCompleted(ps.id)}
                              className="h-9 rounded-xl border border-emerald-700 bg-emerald-50 px-3 text-xs font-semibold text-emerald-900 hover:bg-emerald-100"
                            >
                              ক্লাসে সম্পন্ন হয়েছে (+২০)
                            </button>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>

                {/* Daily Assembly & Cub Scout Club Guides */}
                <section className="rounded-2xl bg-white border border-stone-200 p-5 space-y-4">
                  <div className="flex items-center gap-2 border-b border-stone-100 pb-2.5">
                    <Users className="h-4 w-4 text-emerald-800" aria-hidden="true" />
                    <h3 className="text-sm sm:text-base font-bold text-slate-900">
                      প্রাত্যহিক সমাবেশ ও কাব স্কাউট পরিচালনা নির্দেশিকা
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {DAILY_ASSEMBLY_ACTIVITY_GUIDES.map((guide) => (
                      <div
                        key={guide.id}
                        className="rounded-xl border border-stone-200 bg-stone-50/60 p-4 space-y-2"
                      >
                        <h4 className="text-sm font-bold text-slate-900">{guide.title}</h4>
                        <ul className="space-y-1 text-xs text-slate-700">
                          {guide.steps.map((s, i) => (
                            <li key={i}>{s}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            )}
          </>
        )}

        {/* ==================== PRINTABLE A4 WORKSHEET (B&W + Colorful Logo/Watermark) ==================== */}
        {(showPrintWorksheet || printReady) && (
          <div className="space-y-3">
            {!printReady && (
              <div className="no-print flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white border border-stone-200 px-4 py-2.5 text-xs">
                <span className="font-semibold text-slate-700">
                  শ্রেণিকক্ষের সহপাঠ্যক্রমিক কুইজ, ধাঁধা ও বুদ্ধির পরীক্ষার A4 শিট প্রিভিউ
                </span>
                <label className="inline-flex items-center gap-2 font-semibold text-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeAnswerKeyInPrint}
                    onChange={(e) => setIncludeAnswerKeyInPrint(e.target.checked)}
                    className="h-4 w-4 accent-emerald-700"
                  />
                  <span>শিটের শেষে উত্তরপত্র সংযুক্ত করুন</span>
                </label>
              </div>
            )}

            <article
              ref={worksheetRef}
              className="print-only-sheet relative mx-auto max-w-4xl rounded-2xl bg-white border border-stone-300/90 p-5 sm:p-8 shadow-xs overflow-hidden"
            >
              <OfficialWatermark opacityClass="opacity-[0.06]" />
              <div className="relative z-10 space-y-5 text-slate-950">
                <OfficialA4Letterhead
                  schoolName={profile.school || 'সরকারি প্রাথমিক বিদ্যালয়'}
                  addressLine={`${profile.upazila ? profile.upazila + ', ' : ''}${profile.district || ''}`}
                  documentTitle="সহপাঠ্যক্রমিক কার্যক্রম: কুইজ, ধাঁধা, বুদ্ধি ও সমস্যা সমাধান অনুশীলনপত্র"
                  subtitle="কাব স্কাউট, প্রাত্যহিক সমাবেশ ও সাপ্তাহিক মেধা চর্চা আসর"
                  compact
                />

                {/* Section 1: Sample Quiz Set */}
                <section className="space-y-2">
                  <h3 className="text-sm font-bold border-b border-slate-400 pb-1">
                    ক. জ্ঞান ও কুইজ প্রতিযোগিতা (সঠিক উত্তরে টিক দাও)
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    {filteredQuizzes.slice(0, 6).map((qz, idx) => (
                      <div key={qz.id} className="space-y-1 break-inside-avoid">
                        <p className="font-bold">
                          {toBanglaDigit(idx + 1)}. {qz.question}
                        </p>
                        <p className="text-slate-800">
                          {qz.options.map((op, oi) => `(${['ক', 'খ', 'গ', 'ঘ'][oi]}) ${op}`).join('   ')}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Section 2: Riddles */}
                <section className="space-y-2">
                  <h3 className="text-sm font-bold border-b border-slate-400 pb-1">
                    খ. মজার ধাঁধার আসর (ভেবে উত্তর লেখো)
                  </h3>
                  <div className="space-y-1.5 text-xs">
                    {filteredRiddles.slice(0, 5).map((rd, idx) => (
                      <p key={rd.id} className="leading-relaxed">
                        <strong>{toBanglaDigit(idx + 1)}.</strong> {rd.riddle} — উত্তর: ________________
                      </p>
                    ))}
                  </div>
                </section>

                {/* Section 3: Logic & Problem Solving */}
                <section className="space-y-2">
                  <h3 className="text-sm font-bold border-b border-slate-400 pb-1">
                    গ. বুদ্ধি, যুক্তি ও বাস্তব সমস্যা সমাধান
                  </h3>
                  <div className="space-y-2 text-xs">
                    {filteredLogics.slice(0, 3).map((lg, idx) => (
                      <p key={lg.id} className="leading-relaxed">
                        <strong>{toBanglaDigit(idx + 1)}. {lg.title}:</strong> {lg.puzzle} (বিকল্প:{' '}
                        {lg.options.join(', ')})
                      </p>
                    ))}
                    {filteredProblems.slice(0, 2).map((ps, idx) => (
                      <div key={ps.id} className="pt-1">
                        <p className="font-bold">
                          দলীয় কাজ {toBanglaDigit(idx + 1)} ({ps.title}):
                        </p>
                        <p>{ps.scenario}</p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Optional Answer Key */}
                {includeAnswerKeyInPrint && (
                  <section className="rounded-lg border border-slate-400 p-3 space-y-1.5 text-[11px] break-inside-avoid">
                    <h4 className="font-bold border-b border-slate-300 pb-1">
                      শিক্ষকের জন্য উত্তরপত্র সংকেত
                    </h4>
                    <p>
                      <strong>কুইজ উত্তর:</strong>{' '}
                      {filteredQuizzes
                        .slice(0, 6)
                        .map((qz, i) => `${toBanglaDigit(i + 1)}) ${qz.options[qz.correctIndex]}`)
                        .join(' · ')}
                    </p>
                    <p>
                      <strong>ধাঁধার উত্তর:</strong>{' '}
                      {filteredRiddles
                        .slice(0, 5)
                        .map((rd, i) => `${toBanglaDigit(i + 1)}) ${rd.answer}`)
                        .join(' · ')}
                    </p>
                    <p>
                      <strong>যুক্তি উত্তর:</strong>{' '}
                      {filteredLogics
                        .slice(0, 3)
                        .map((lg, i) => `${toBanglaDigit(i + 1)}) ${lg.options[lg.correctIndex]}`)
                        .join(' · ')}
                    </p>
                  </section>
                )}

                <footer className="pt-3 border-t border-slate-300 flex items-center justify-between text-xs text-slate-800">
                  <span>পরিচালনায়: {profile.name || 'সহকারী শিক্ষক'}</span>
                  <span>সহপাঠ্যক্রমিক ও কাব স্কাউট কার্যক্রম</span>
                </footer>
              </div>
            </article>
          </div>
        )}
      </div>
    </PageShell>
  );
}
