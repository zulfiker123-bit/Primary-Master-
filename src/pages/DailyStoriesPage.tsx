import React, { useMemo, useRef, useState } from 'react';
import {
  BookOpenText,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Compass,
  History,
  MessageCircleQuestion,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { OfficialA4Letterhead, OfficialWatermark } from '../components/OfficialEmblems';
import { PageShell } from '../components/PageShell';
import {
  BUILTIN_DAILY_MORAL_STORIES,
  getStoryForDate,
  shiftIsoDate,
  STORY_CATEGORIES,
} from '../data/dailyMoralStories';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { MoralStoryItem, RouteKey, StoryCategory, TeacherProfile } from '../types';
import { getFormattedBanglaDate, toBanglaDigit } from '../utils/bangla';
import { getLocalIsoDate } from '../utils/lessonReminders';
import { exportElementToA4Pdf } from '../utils/pdfExport';
import { triggerSmartPrint } from '../utils/printHelper';

interface DailyStoriesPageProps {
  profile: TeacherProfile;
  onNavigate: (route: RouteKey) => void;
  printReady?: boolean;
  onTogglePrintReady?: () => void;
}

const CUSTOM_STORIES_KEY = 'custom_daily_stories_v1';
const READ_STORIES_KEY = 'read_daily_stories_v1';
const ITEMS_PER_PAGE = 24;

function formatIsoToBanglaDisplay(isoDate: string): string {
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) {
    return getFormattedBanglaDate();
  }
  const dt = new Date(parts[0], parts[1] - 1, parts[2]);
  return getFormattedBanglaDate(dt);
}

export default function DailyStoriesPage({
  profile,
  onNavigate,
  printReady = false,
  onTogglePrintReady,
}: DailyStoriesPageProps) {
  const todayIso = useMemo(() => getLocalIsoDate(), []);
  const [selectedDate, setSelectedDate] = useState<string>(todayIso);
  const [customStories, setCustomStories] = useLocalStorage<MoralStoryItem[]>(CUSTOM_STORIES_KEY, []);
  const [readStoryIds, setReadStoryIds] = useLocalStorage<string[]>(READ_STORIES_KEY, []);

  // Library filters
  const [selectedCategory, setSelectedCategory] = useState<'সব' | StoryCategory>('সব');
  const [selectedTargetClass, setSelectedTargetClass] = useState<
    'সব' | 'সকল শ্রেণি' | '১ম–২য় শ্রেণি' | '৩য়–৫ম শ্রেণি'
  >('সব');
  const [readFilter, setReadFilter] = useState<'all' | 'unread' | 'read'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);

  // Active reading/printing target (null means showing today's scheduled story on print sheet)
  const [focusedStoryId, setFocusedStoryId] = useState<string | null>(null);
  const [weeklyPrintMode, setWeeklyPrintMode] = useState(false);

  // Add custom story modal
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<StoryCategory>('সততা, দেশপ্রেম ও মানবতা');
  const [newEra, setNewEra] = useState('');
  const [newTargetClass, setNewTargetClass] = useState<'সকল শ্রেণি' | '১ম–২য় শ্রেণি' | '৩য়–৫ম শ্রেণি'>(
    'সকল শ্রেণি'
  );
  const [newStoryBody, setNewStoryBody] = useState('');
  const [newMoral, setNewMoral] = useState('');
  const [newFact, setNewFact] = useState('');
  const [newQuestionsText, setNewQuestionsText] = useState('');
  const [formError, setFormError] = useState('');
  const [exportingPdf, setExportingPdf] = useState(false);

  const printSheetRef = useRef<HTMLDivElement>(null);

  const allStories = useMemo(() => {
    const customNorm = customStories.map((s) => ({ ...s, isCustom: true }));
    return [...customNorm, ...BUILTIN_DAILY_MORAL_STORIES];
  }, [customStories]);

  const readSet = useMemo(() => new Set(readStoryIds), [readStoryIds]);

  const scheduledForSelectedDate = useMemo(
    () => getStoryForDate(selectedDate, allStories),
    [selectedDate, allStories]
  );

  const activeStory = useMemo(() => {
    if (focusedStoryId) {
      const found = allStories.find((s) => s.id === focusedStoryId);
      if (found) return found;
    }
    return scheduledForSelectedDate.story;
  }, [allStories, focusedStoryId, scheduledForSelectedDate.story]);

  const weeklyStories = useMemo(() => {
    return Array.from({ length: 7 }, (_, i) => {
      const iso = shiftIsoDate(selectedDate, i);
      const { story } = getStoryForDate(iso, allStories);
      return { iso, dateLabel: formatIsoToBanglaDisplay(iso), story };
    });
  }, [allStories, selectedDate]);

  const filteredLibrary = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allStories.filter((item) => {
      if (selectedCategory !== 'সব' && item.category !== selectedCategory) return false;
      if (selectedTargetClass !== 'সব' && item.targetClass !== selectedTargetClass) return false;
      if (readFilter === 'read' && !readSet.has(item.id)) return false;
      if (readFilter === 'unread' && readSet.has(item.id)) return false;
      if (q) {
        const hay = `${item.title} ${item.story} ${item.moral} ${item.historicalFact} ${item.eraOrContext} ${item.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [allStories, readFilter, readSet, searchQuery, selectedCategory, selectedTargetClass]);

  const totalPages = Math.max(1, Math.ceil(filteredLibrary.length / ITEMS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const paginatedLibrary = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredLibrary.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredLibrary, safePage]);

  const toggleReadStatus = (storyId: string) => {
    setReadStoryIds((prev) =>
      prev.includes(storyId) ? prev.filter((id) => id !== storyId) : [...prev, storyId]
    );
  };

  const handleSelectDate = (nextIso: string) => {
    setSelectedDate(nextIso);
    setFocusedStoryId(null);
  };

  const handlePrint = async () => {
    await triggerSmartPrint({
      element: printSheetRef.current,
      filename: weeklyPrintMode
        ? `weekly-moral-stories-${selectedDate}`
        : `daily-moral-story-${activeStory.dayNumber}`,
    });
  };

  const handleExportPdf = async () => {
    if (!printSheetRef.current) return;
    setExportingPdf(true);
    try {
      await exportElementToA4Pdf(
        printSheetRef.current,
        weeklyPrintMode
          ? `weekly-moral-stories-${selectedDate}.pdf`
          : `daily-moral-story-${activeStory.dayNumber}.pdf`
      );
    } finally {
      setExportingPdf(false);
    }
  };

  const handleAddStory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newStoryBody.trim() || !newMoral.trim()) {
      setFormError('অনুগ্রহ করে গল্পের শিরোনাম, মূল গল্প এবং নৈতিক শিক্ষা লিখুন।');
      return;
    }

    const questions = newQuestionsText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    const newItem: MoralStoryItem = {
      id: `custom-story-${Date.now()}`,
      dayNumber: allStories.length + 1,
      category: newCategory,
      eraOrContext: newEra.trim() || 'শিক্ষকের সংযোজিত প্রেক্ষাপট',
      title: newTitle.trim(),
      story: newStoryBody.trim(),
      moral: newMoral.trim(),
      historicalFact:
        newFact.trim() || 'শ্রেণিকক্ষের নৈতিক ও ইতিহাস-ভিত্তিক আলোচনার জন্য সংগৃহীত।',
      discussionQuestions:
        questions.length > 0
          ? questions
          : ['এই গল্প থেকে আমরা কী নৈতিক শিক্ষা পেলাম?', 'আমাদের দৈনন্দিন জীবনে এটি কীভাবে মেনে চলব?'],
      targetClass: newTargetClass,
      readMinutes: 2,
      isCustom: true,
    };

    setCustomStories((prev) => [newItem, ...prev]);
    setFocusedStoryId(newItem.id);
    setNewTitle('');
    setNewEra('');
    setNewStoryBody('');
    setNewMoral('');
    setNewFact('');
    setNewQuestionsText('');
    setFormError('');
    setAddModalOpen(false);
  };

  const handleDeleteCustomStory = (id: string) => {
    setCustomStories((prev) => prev.filter((item) => item.id !== id));
    if (focusedStoryId === id) {
      setFocusedStoryId(null);
    }
  };

  const readCount = useMemo(
    () => allStories.filter((s) => readSet.has(s.id)).length,
    [allStories, readSet]
  );

  return (
    <PageShell
      title="দৈনিক নৈতিক ও ইতিহাসভিত্তিক ছোট গল্প"
      subtitle={`প্রতিদিন ১টি করে শিক্ষামূলক গল্প · মোট ${toBanglaDigit(allStories.length)}টি গল্প সংরক্ষিত`}
      onNavigate={onNavigate}
      onPrint={handlePrint}
      printLabel={weeklyPrintMode ? 'সাপ্তাহিক শিট প্রিন্ট' : 'গল্প প্রিন্ট'}
      printReady={printReady}
      onTogglePrintReady={onTogglePrintReady}
      onExportPdf={handleExportPdf}
      exportingPdf={exportingPdf}
      pdfLabel="A4 PDF"
      actions={
        !printReady ? (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setWeeklyPrintMode((v) => !v)}
              aria-pressed={weeklyPrintMode}
              className={`inline-flex h-10 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition-colors whitespace-nowrap ${
                weeklyPrintMode
                  ? 'border-emerald-800 bg-[#102A23] text-white'
                  : 'border-stone-200 bg-white text-slate-700 hover:bg-stone-50'
              }`}
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>{weeklyPrintMode ? 'দৈনিক প্রিন্ট মোড' : '৭ দিনের সাপ্তাহিক শিট'}</span>
            </button>
            <button
              type="button"
              onClick={() => setAddModalOpen(true)}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-emerald-700 px-3.5 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-800 transition-colors whitespace-nowrap"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>নিজস্ব গল্প যোগ</span>
            </button>
          </div>
        ) : undefined
      }
    >
      <div className="space-y-6">
        {/* Daily Calendar Scheduler & Active Story Reader/Print Sheet */}
        {!printReady && (
          <section
            aria-label="তারিখভিত্তিক গল্প নির্বাচন"
            className="no-print rounded-2xl bg-white border border-stone-200/90 p-4 sm:p-5 space-y-4 shadow-xs"
          >
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium">
                  <span>{formatIsoToBanglaDisplay(selectedDate)}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    বছরের {toBanglaDigit(scheduledForSelectedDate.dayOfYear)}তম দিন
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    পঠিত {toBanglaDigit(readCount)} / {toBanglaDigit(allStories.length)}
                  </span>
                </div>
                <h2 className="text-base sm:text-lg font-bold text-slate-900">
                  {focusedStoryId && focusedStoryId !== scheduledForSelectedDate.story.id
                    ? 'নির্বাচিত গল্প পাঠ ও প্রিন্ট প্রিভিউ'
                    : selectedDate === todayIso
                    ? 'আজকের নির্ধারিত নৈতিক ও ঐতিহাসিক গল্প'
                    : 'নির্বাচিত তারিখের নির্ধারিত গল্প'}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleSelectDate(shiftIsoDate(selectedDate, -1))}
                  className="inline-flex h-10 items-center gap-1 rounded-xl border border-stone-200 bg-stone-50 px-3 text-xs font-semibold text-slate-700 hover:bg-stone-100 whitespace-nowrap"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>আগের দিন</span>
                </button>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => e.target.value && handleSelectDate(e.target.value)}
                  aria-label="তারিখ নির্বাচন করুন"
                  className="h-10 rounded-xl border border-stone-200 bg-white px-3 text-xs font-semibold text-slate-800 focus:border-emerald-700 focus:outline-none tabular-nums"
                />
                <button
                  type="button"
                  onClick={() => handleSelectDate(shiftIsoDate(selectedDate, 1))}
                  className="inline-flex h-10 items-center gap-1 rounded-xl border border-stone-200 bg-stone-50 px-3 text-xs font-semibold text-slate-700 hover:bg-stone-100 whitespace-nowrap"
                >
                  <span>পরের দিন</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
                {(selectedDate !== todayIso || focusedStoryId) && (
                  <button
                    type="button"
                    onClick={() => handleSelectDate(todayIso)}
                    className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#102A23] px-3.5 text-xs font-semibold text-white hover:bg-emerald-950 whitespace-nowrap"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>আজকের গল্পে ফিরুন</span>
                  </button>
                )}
              </div>
            </div>

            {!weeklyPrintMode && (
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-stone-100">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                  <span>গল্প নম্বর #{toBanglaDigit(activeStory.dayNumber)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeStory.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeStory.targetClass}</span>
                  <span aria-hidden="true">·</span>
                  <span>পাঠকাল {toBanglaDigit(activeStory.readMinutes)} মিনিট</span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleReadStatus(activeStory.id)}
                    className={`inline-flex h-9 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition-colors whitespace-nowrap ${
                      readSet.has(activeStory.id)
                        ? 'border-emerald-700 bg-emerald-50 text-emerald-900'
                        : 'border-stone-200 bg-white text-slate-700 hover:bg-stone-50'
                    }`}
                  >
                    {readSet.has(activeStory.id) ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                    ) : (
                      <Circle className="h-4 w-4 text-slate-400" aria-hidden="true" />
                    )}
                    <span>
                      {readSet.has(activeStory.id)
                        ? 'শ্রেণিতে শোনানো সম্পন্ন'
                        : 'শোনানো সম্পন্ন হিসেবে চিহ্নিত করুন'}
                    </span>
                  </button>
                  {activeStory.isCustom && (
                    <button
                      type="button"
                      onClick={() => handleDeleteCustomStory(activeStory.id)}
                      className="inline-flex h-9 items-center gap-1 rounded-xl border border-rose-200 bg-rose-50 px-3 text-xs font-semibold text-rose-700 hover:bg-rose-100 whitespace-nowrap"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>মুছুন</span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </section>
        )}

        {/* Official A4 Printable & Screen Readable Story Sheet (B&W text + colorful logo & watermark) */}
        <article
          ref={printSheetRef}
          className="print-only-sheet relative mx-auto max-w-4xl rounded-2xl bg-white border border-stone-300/90 p-5 sm:p-8 shadow-xs overflow-hidden"
        >
          <OfficialWatermark opacityClass="opacity-[0.06]" />
          <div className="relative z-10">
            <OfficialA4Letterhead
              schoolName={profile.school || 'সরকারি প্রাথমিক বিদ্যালয়'}
              addressLine={`${profile.upazila ? profile.upazila + ', ' : ''}${profile.district || ''}`}
              documentTitle={
                weeklyPrintMode
                  ? 'সাপ্তাহিক প্রাত্যহিক সমাবেশ ও শ্রেণিকক্ষের নৈতিক গল্প সংকলন'
                  : 'দৈনিক নৈতিক শিক্ষা ও ইতিহাসভিত্তিক ছোট গল্প'
              }
              subtitle={
                weeklyPrintMode
                  ? `শুরুর তারিখ: ${formatIsoToBanglaDisplay(selectedDate)}`
                  : `তারিখ: ${formatIsoToBanglaDisplay(selectedDate)} · গল্প #${toBanglaDigit(activeStory.dayNumber)} · ${activeStory.category}`
              }
              compact
            />

            {weeklyPrintMode ? (
              <div className="space-y-4">
                {weeklyStories.map((entry, idx) => (
                  <section
                    key={`${entry.iso}-${entry.story.id}`}
                    className="rounded-xl border border-slate-300 p-4 space-y-2 break-inside-avoid"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-1.5">
                      <h3 className="text-sm sm:text-base font-bold text-slate-950">
                        {toBanglaDigit(idx + 1)}. {entry.story.title}
                      </h3>
                      <span className="text-xs font-semibold text-slate-700 tabular-nums">
                        {entry.dateLabel}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600">
                      প্রেক্ষাপট: {entry.story.eraOrContext} · শ্রেণি: {entry.story.targetClass}
                    </p>
                    <p className="text-sm leading-relaxed text-slate-900">{entry.story.story}</p>
                    <p className="text-xs sm:text-sm font-bold text-slate-950 pt-1">
                      নৈতিক শিক্ষা: {entry.story.moral}
                    </p>
                  </section>
                ))}
              </div>
            ) : (
              <div className="space-y-5">
                <header className="space-y-1.5 border-b border-slate-200 pb-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 font-medium">
                    <span>{activeStory.eraOrContext}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeStory.targetClass}</span>
                    <span aria-hidden="true">·</span>
                    <span>গল্প #{toBanglaDigit(activeStory.dayNumber)}</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-950 leading-snug">
                    {activeStory.title}
                  </h2>
                </header>

                <div className="text-base sm:text-[17px] leading-[1.85] text-slate-900 font-normal">
                  {activeStory.story}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  <div className="rounded-xl border border-slate-300 p-4 space-y-1.5 bg-white/80">
                    <h3 className="text-xs sm:text-sm font-bold text-slate-950 flex items-center gap-1.5">
                      <Compass className="h-4 w-4 text-slate-700 no-print" aria-hidden="true" />
                      <span>মূল নৈতিক শিক্ষা</span>
                    </h3>
                    <p className="text-sm font-semibold text-slate-900 leading-relaxed">
                      {activeStory.moral}
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-300 p-4 space-y-1.5 bg-white/80">
                    <h3 className="text-xs sm:text-sm font-bold text-slate-950 flex items-center gap-1.5">
                      <History className="h-4 w-4 text-slate-700 no-print" aria-hidden="true" />
                      <span>ঐতিহাসিক তথ্য ও প্রেক্ষাপট</span>
                    </h3>
                    <p className="text-sm text-slate-800 leading-relaxed">
                      {activeStory.historicalFact}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-300 p-4 space-y-2 bg-white/80">
                  <h3 className="text-xs sm:text-sm font-bold text-slate-950 flex items-center gap-1.5">
                    <MessageCircleQuestion className="h-4 w-4 text-slate-700 no-print" aria-hidden="true" />
                    <span>শ্রেণিকক্ষে শিক্ষার্থীদের সাথে আলোচনা প্রশ্ন</span>
                  </h3>
                  <ul className="space-y-1.5 text-sm text-slate-900 list-disc list-inside">
                    {activeStory.discussionQuestions.map((q, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {q}
                      </li>
                    ))}
                  </ul>
                </div>

                <footer className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-700">
                  <span>উপস্থাপক / শ্রেণিশিক্ষক: {profile.name || 'সহকারী শিক্ষক'}</span>
                  <span>প্রাত্যহিক সমাবেশ ও নৈতিক শিক্ষা কার্যক্রম</span>
                </footer>
              </div>
            )}
          </div>
        </article>

        {/* Full 210+ Stories Browser Library */}
        {!printReady && (
          <section
            aria-label="সকল নৈতিক ও ইতিহাসভিত্তিক গল্পের ভান্ডার"
            className="no-print space-y-4 rounded-2xl bg-white border border-stone-200/90 p-4 sm:p-6 shadow-xs"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-slate-900">
                  সম্পূর্ণ গল্প ভান্ডার ({toBanglaDigit(allStories.length)}টি গল্প)
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  বিষয়, শ্রেণি ও শব্দের মাধ্যমে যেকোনো গল্প খুঁজে পড়ে নিন বা শ্রেণির জন্য প্রিন্ট করুন।
                </p>
              </div>

              <div className="relative w-full md:w-80">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setPage(1);
                  }}
                  placeholder="গল্পের নাম, ইতিহাস বা শিক্ষা খুঁজুন..."
                  className="h-10 w-full rounded-xl border border-stone-200 bg-stone-50/70 pl-9 pr-8 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:bg-white focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setPage(1);
                    }}
                    aria-label="অনুসন্ধান মুছুন"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Category & Class Filters */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                {(['সব', ...STORY_CATEGORIES] as const).map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(cat);
                        setPage(1);
                      }}
                      className={`min-h-[38px] rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#102A23] text-white'
                          : 'bg-stone-50 border border-stone-200 text-slate-700 hover:bg-stone-100'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(['সব', 'সকল শ্রেণি', '১ম–২য় শ্রেণি', '৩য়–৫ম শ্রেণি'] as const).map((cls) => (
                    <button
                      key={cls}
                      type="button"
                      onClick={() => {
                        setSelectedTargetClass(cls);
                        setPage(1);
                      }}
                      className={`h-8 rounded-lg px-2.5 font-semibold transition-colors whitespace-nowrap ${
                        selectedTargetClass === cls
                          ? 'bg-emerald-700 text-white'
                          : 'bg-white border border-stone-200 text-slate-600 hover:bg-stone-50'
                      }`}
                    >
                      {cls === 'সব' ? 'সব শ্রেণি' : cls}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1.5">
                  {(
                    [
                      { id: 'all', label: 'সব গল্প' },
                      { id: 'unread', label: 'শোনানো বাকি' },
                      { id: 'read', label: 'শোনানো হয়েছে' },
                    ] as const
                  ).map((rf) => (
                    <button
                      key={rf.id}
                      type="button"
                      onClick={() => {
                        setReadFilter(rf.id);
                        setPage(1);
                      }}
                      className={`h-8 rounded-lg px-2.5 font-semibold transition-colors whitespace-nowrap ${
                        readFilter === rf.id
                          ? 'bg-slate-900 text-white'
                          : 'bg-white border border-stone-200 text-slate-600 hover:bg-stone-50'
                      }`}
                    >
                      {rf.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Filtered Grid */}
            {paginatedLibrary.length === 0 ? (
              <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-8 text-center space-y-2">
                <p className="text-sm text-slate-600">এই ফিল্টারে কোনো গল্প পাওয়া যায়নি।</p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('সব');
                    setSelectedTargetClass('সব');
                    setReadFilter('all');
                    setSearchQuery('');
                    setPage(1);
                  }}
                  className="inline-flex h-9 items-center rounded-xl bg-emerald-700 px-4 text-xs font-semibold text-white hover:bg-emerald-800"
                >
                  সব ফিল্টার রিসেট করুন
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {paginatedLibrary.map((item) => {
                  const isActive = activeStory.id === item.id && !weeklyPrintMode;
                  const isRead = readSet.has(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setWeeklyPrintMode(false);
                        setFocusedStoryId(item.id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={`text-left rounded-xl border p-4 transition-colors flex flex-col justify-between gap-2.5 ${
                        isActive
                          ? 'border-emerald-700 bg-emerald-50/40'
                          : 'border-stone-200 bg-white hover:border-emerald-700/60 hover:bg-stone-50/60'
                      }`}
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
                          <span className="truncate">
                            দিন {toBanglaDigit(item.dayNumber)} · {item.category}
                          </span>
                          {isRead && (
                            <CheckCircle2
                              className="h-3.5 w-3.5 text-emerald-700 shrink-0"
                              aria-label="পঠিত"
                            />
                          )}
                        </div>
                        <h3 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2">
                          {item.title}
                        </h3>
                        <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                          {item.story}
                        </p>
                      </div>
                      <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-[11px] font-medium text-emerald-900">
                        <span className="truncate">{item.targetClass}</span>
                        <span className="shrink-0 inline-flex items-center gap-1">
                          <BookOpenText className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>পড়ুন ও প্রিন্ট</span>
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-stone-100 text-xs">
                <span className="text-slate-600 tabular-nums">
                  মোট {toBanglaDigit(filteredLibrary.length)}টি গল্প · পৃষ্ঠা{' '}
                  {toBanglaDigit(safePage)} / {toBanglaDigit(totalPages)}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={safePage <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="h-9 rounded-xl border border-stone-200 bg-white px-3 font-semibold text-slate-700 hover:bg-stone-50 disabled:opacity-40"
                  >
                    পূর্ববর্তী
                  </button>
                  <button
                    type="button"
                    disabled={safePage >= totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    className="h-9 rounded-xl border border-stone-200 bg-white px-3 font-semibold text-slate-700 hover:bg-stone-50 disabled:opacity-40"
                  >
                    পরবর্তী
                  </button>
                </div>
              </div>
            )}
          </section>
        )}
      </div>

      {/* Add Custom Story Modal */}
      {addModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-story-modal-title"
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
        >
          <div className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white border border-stone-200 p-5 sm:p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <h2 id="add-story-modal-title" className="text-base sm:text-lg font-bold text-slate-900">
                নতুন নৈতিক ও ইতিহাসভিত্তিক গল্প যোগ করুন
              </h2>
              <button
                type="button"
                onClick={() => setAddModalOpen(false)}
                aria-label="বন্ধ করুন"
                className="p-1.5 rounded-lg text-slate-500 hover:bg-stone-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleAddStory} className="space-y-3.5 text-xs sm:text-sm">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">গল্পের শিরোনাম *</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="যেমন: সততার পুরস্কার..."
                  className="h-10 w-full rounded-xl border border-stone-200 px-3 focus:border-emerald-700 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">বিভাগ</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as StoryCategory)}
                    className="h-10 w-full rounded-xl border border-stone-200 px-3 focus:border-emerald-700 focus:outline-none"
                  >
                    {STORY_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">উপযোগী শ্রেণি</label>
                  <select
                    value={newTargetClass}
                    onChange={(e) =>
                      setNewTargetClass(
                        e.target.value as 'সকল শ্রেণি' | '১ম–২য় শ্রেণি' | '৩য়–৫ম শ্রেণি'
                      )
                    }
                    className="h-10 w-full rounded-xl border border-stone-200 px-3 focus:border-emerald-700 focus:outline-none"
                  >
                    <option value="সকল শ্রেণি">সকল শ্রেণি</option>
                    <option value="১ম–২য় শ্রেণি">১ম–২য় শ্রেণি</option>
                    <option value="৩য়–৫ম শ্রেণি">৩য়–৫ম শ্রেণি</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  ঐতিহাসিক সময় বা প্রেক্ষাপট
                </label>
                <input
                  type="text"
                  value={newEra}
                  onChange={(e) => setNewEra(e.target.value)}
                  placeholder="যেমন: ১৯৭১ সালের মুক্তিযুদ্ধ বা আমাদের গ্রাম"
                  className="h-10 w-full rounded-xl border border-stone-200 px-3 focus:border-emerald-700 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">মূল গল্প *</label>
                <textarea
                  rows={4}
                  value={newStoryBody}
                  onChange={(e) => setNewStoryBody(e.target.value)}
                  placeholder="শিক্ষার্থীদের উপযোগী সহজ ভাষায় গল্পটি লিখুন..."
                  className="w-full rounded-xl border border-stone-200 p-3 focus:border-emerald-700 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">মূল নৈতিক শিক্ষা *</label>
                <input
                  type="text"
                  value={newMoral}
                  onChange={(e) => setNewMoral(e.target.value)}
                  placeholder="গল্প থেকে শিক্ষার্থী কী শিখবে..."
                  className="h-10 w-full rounded-xl border border-stone-200 px-3 focus:border-emerald-700 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  ঐতিহাসিক তথ্য (ঐচ্ছিক)
                </label>
                <input
                  type="text"
                  value={newFact}
                  onChange={(e) => setNewFact(e.target.value)}
                  placeholder="সত্য ঘটনা বা ঐতিহাসিক তথ্য..."
                  className="h-10 w-full rounded-xl border border-stone-200 px-3 focus:border-emerald-700 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  আলোচনা প্রশ্ন (প্রতি লাইনে ১টি প্রশ্ন)
                </label>
                <textarea
                  rows={2}
                  value={newQuestionsText}
                  onChange={(e) => setNewQuestionsText(e.target.value)}
                  placeholder="গল্প শেষে শিক্ষার্থীদের জিজ্ঞাসা করার প্রশ্ন..."
                  className="w-full rounded-xl border border-stone-200 p-3 focus:border-emerald-700 focus:outline-none"
                />
              </div>

              {formError && <p className="text-xs font-semibold text-rose-600">{formError}</p>}

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setAddModalOpen(false)}
                  className="h-10 rounded-xl border border-stone-200 px-4 text-xs font-semibold text-slate-700 hover:bg-stone-50"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  className="h-10 rounded-xl bg-emerald-700 px-5 text-xs font-semibold text-white hover:bg-emerald-800"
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
