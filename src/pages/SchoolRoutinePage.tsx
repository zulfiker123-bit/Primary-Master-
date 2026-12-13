import React, { useMemo, useRef, useState } from 'react';
import {
  Calendar,
  CalendarDays,
  CheckCircle2,
  Clock,
  Pencil,
  Plus,
  RotateCcw,
  Table2,
  Trash2,
} from 'lucide-react';
import { OfficialA4Letterhead, OfficialWatermark } from '../components/OfficialEmblems';
import { PageShell } from '../components/PageShell';
import { CLASS_LEVELS, SUBJECTS_BY_CLASS } from '../data/curriculum';
import { EVALUATION_TERMS } from '../data/evaluationSchema2026';
import {
  buildDefaultSchoolRoutineStore,
  PERIOD_TIME_SLOTS,
  ROUTINE_WEEKDAYS,
} from '../data/schoolDefaults';
import { useLocalStorage } from '../hooks/useLocalStorage';
import {
  AcademicHolidayItem,
  ClassRoutineSlot,
  ExamRoutineEntry,
  RouteKey,
  SchoolRoutineStore,
  TeacherProfile,
} from '../types';
import { toBanglaDigit } from '../utils/bangla';
import { exportElementToA4Pdf } from '../utils/pdfExport';
import { triggerSmartPrint } from '../utils/printHelper';
import { smartExportWord } from '../utils/wordExport';

interface SchoolRoutinePageProps {
  profile: TeacherProfile;
  onNavigate: (route: RouteKey) => void;
}

type RoutineTab = 'class_routine' | 'exam_routine' | 'holidays';

export default function SchoolRoutinePage({
  profile,
  onNavigate,
}: SchoolRoutinePageProps) {
  const defaultStore = useMemo(
    () => buildDefaultSchoolRoutineStore(profile.name),
    [profile.name]
  );

  const [store, setStore] = useLocalStorage<SchoolRoutineStore>(
    'school_routine_data_v1',
    defaultStore
  );

  const [activeTab, setActiveTab] = useState<RoutineTab>('class_routine');
  const [selectedClass, setSelectedClass] = useState<string>('পঞ্চম শ্রেণি');
  const [selectedTerm, setSelectedTerm] = useState<'১ম প্রান্তিক' | '২য় প্রান্তিক' | '৩য় প্রান্তিক'>(
    '১ম প্রান্তিক'
  );
  const [holidayTypeFilter, setHolidayTypeFilter] = useState<string>('সকল');
  const [statusBanner, setStatusBanner] = useState<string | null>(null);
  const [editingSlot, setEditingSlot] = useState<ClassRoutineSlot | null>(null);

  const [examForm, setExamForm] = useState({
    classLevel: 'পঞ্চম শ্রেণি',
    date: '২০২৬-০৪-১৯',
    dayName: 'রবিবার',
    time: 'সকাল ১০:০০ – ১২:৩০',
    subject: 'আমার বাংলা বই',
    room: 'কক্ষ নং ০১',
  });

  const [holidayForm, setHolidayForm] = useState({
    title: '',
    dateText: '',
    days: '১ দিন',
    type: 'সরকারি ছুটি' as AcademicHolidayItem['type'],
  });

  const [exportingPdf, setExportingPdf] = useState(false);
  const [exportingWord, setExportingWord] = useState(false);
  const sheetRef = useRef<HTMLDivElement>(null);

  const classSlotsMap = useMemo(() => {
    const map = new Map<string, ClassRoutineSlot>();
    (store?.classSlots || [])
      .filter((s) => s.classLevel === selectedClass)
      .forEach((s) => {
        map.set(`${s.day}::${s.period}`, s);
      });
    return map;
  }, [store?.classSlots, selectedClass]);

  const filteredExamEntries = useMemo(() => {
    return (store?.examEntries || []).filter(
      (e) =>
        e.term === selectedTerm &&
        (selectedClass === 'সকল শ্রেণি' || e.classLevel === selectedClass)
    );
  }, [store?.examEntries, selectedTerm, selectedClass]);

  const filteredHolidays = useMemo(() => {
    return (store?.holidays || []).filter(
      (h) => holidayTypeFilter === 'সকল' || h.type === holidayTypeFilter
    );
  }, [store?.holidays, holidayTypeFilter]);

  const handleSaveSlot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSlot) return;
    setStore((prev) => {
      const prevSlots = prev?.classSlots || [];
      const exists = prevSlots.some((s) => s.id === editingSlot.id);
      const nextSlots = exists
        ? prevSlots.map((s) => (s.id === editingSlot.id ? editingSlot : s))
        : [...prevSlots, editingSlot];
      return { ...prev, classSlots: nextSlots };
    });
    setStatusBanner(
      `${editingSlot.classLevel} (${editingSlot.day}, ${toBanglaDigit(
        editingSlot.period
      )}ম পিরিয়ড) রুটিন আপডেট হয়েছে।`
    );
    setEditingSlot(null);
  };

  const handleAddExamEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!examForm.subject.trim()) return;
    const item: ExamRoutineEntry = {
      id: `ex-${Date.now()}`,
      term: selectedTerm,
      classLevel: examForm.classLevel,
      date: examForm.date.trim() || '২০২৬-০৪-২০',
      dayName: examForm.dayName,
      time: examForm.time.trim() || 'সকাল ১০:০০ – ১২:৩০',
      subject: examForm.subject.trim(),
      room: examForm.room.trim() || 'কক্ষ নং ০১',
    };
    setStore((prev) => ({
      ...prev,
      examEntries: [...(prev?.examEntries || []), item],
    }));
    setStatusBanner(`${item.classLevel}-এর "${item.subject}" পরীক্ষার সময়সূচি যুক্ত হয়েছে।`);
  };

  const handleAddHoliday = (e: React.FormEvent) => {
    e.preventDefault();
    if (!holidayForm.title.trim() || !holidayForm.dateText.trim()) return;
    const nextItem: AcademicHolidayItem = {
      id: `hol-${Date.now()}`,
      sl: toBanglaDigit((store?.holidays || []).length + 1),
      title: holidayForm.title.trim(),
      dateText: holidayForm.dateText.trim(),
      days: holidayForm.days.trim() || '১ দিন',
      type: holidayForm.type,
    };
    setStore((prev) => ({
      ...prev,
      holidays: [...(prev?.holidays || []), nextItem],
    }));
    setHolidayForm({ title: '', dateText: '', days: '১ দিন', type: 'সরকারি ছুটি' });
    setStatusBanner(`"${nextItem.title}" ২০২৬ শিক্ষাপঞ্জিতে যুক্ত হয়েছে।`);
  };

  const activeFilename =
    activeTab === 'class_routine'
      ? `class-routine-${selectedClass}`.replace(/\s+/g, '-')
      : activeTab === 'exam_routine'
      ? `exam-routine-${selectedTerm}`.replace(/\s+/g, '-')
      : 'academic-holiday-calendar-2026';

  const handleExportPdf = async () => {
    if (!sheetRef.current || exportingPdf) return;
    setExportingPdf(true);
    try {
      await exportElementToA4Pdf(sheetRef.current, activeFilename, {
        orientation: activeTab === 'class_routine' ? 'landscape' : 'portrait',
      });
    } catch {
      setStatusBanner('PDF তৈরি করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।');
      window.dispatchEvent(
        new CustomEvent('app-print-status', {
          detail: {
            state: 'error',
            message: 'PDF তৈরি করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।',
          },
        })
      );
    } finally {
      setExportingPdf(false);
    }
  };

  const handleExportWord = async () => {
    if (!sheetRef.current || exportingWord) return;
    setExportingWord(true);
    try {
      await smartExportWord({
        element: sheetRef.current,
        filename: activeFilename,
        orientation: activeTab === 'class_routine' ? 'landscape' : 'portrait',
      });
    } catch {
      setStatusBanner('MS Word (.docx) ফাইল তৈরি করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।');
      window.dispatchEvent(
        new CustomEvent('app-print-status', {
          detail: {
            state: 'error',
            message: 'MS Word (.docx) ফাইল তৈরি করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।',
          },
        })
      );
    } finally {
      setExportingWord(false);
    }
  };

  return (
    <PageShell
      title="ক্লাস রুটিন, পরীক্ষার সূচি ও শিক্ষাপঞ্জি (২০২৬)"
      subtitle="শ্রেণিভিত্তিক সাপ্তাহিক রুটিন, সাময়িক পরীক্ষার সময়সূচি এবং সরকারি ছুটির তালিকা ও A4 প্রিন্ট"
      onNavigate={onNavigate}
      onPrint={() =>
        triggerSmartPrint({
          element: sheetRef.current,
          filename: activeFilename,
          orientation: activeTab === 'class_routine' ? 'landscape' : 'portrait',
        })
      }
      printLabel="A4 প্রিন্ট করুন"
      onExportPdf={handleExportPdf}
      exportingPdf={exportingPdf}
      onExportWord={handleExportWord}
      exportingWord={exportingWord}
      actions={
        <button
          type="button"
          onClick={() => {
            setStore(defaultStore);
            setStatusBanner('২০২৬ সালের ডিফল্ট রুটিন ও শিক্ষাপঞ্জি রিস্টোর করা হয়েছে।');
          }}
          className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-stone-50 whitespace-nowrap shrink-0"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>ডিফল্ট রিস্টোর</span>
        </button>
      }
    >
      {/* Navigation Tabs */}
      <div className="no-print mb-5 rounded-2xl border border-stone-200 bg-white p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex flex-wrap gap-1.5 rounded-xl bg-stone-100 p-1">
            {(
              [
                { id: 'class_routine' as RoutineTab, label: 'সাপ্তাহিক ক্লাস রুটিন', icon: Table2 },
                { id: 'exam_routine' as RoutineTab, label: 'পরীক্ষার সময়সূচি', icon: Calendar },
                {
                  id: 'holidays' as RoutineTab,
                  label: 'শিক্ষাপঞ্জি ও ছুটির তালিকা',
                  icon: CalendarDays,
                },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'bg-[#0F2922] text-white'
                      : 'text-slate-700 hover:bg-white/70'
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
            <Clock className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
            <span>সমাবেশ: {store?.assemblyTime || defaultStore.assemblyTime}</span>
          </div>
        </div>

        {/* Filter Bar per Tab */}
        {activeTab === 'class_routine' && (
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-stone-100">
            <span className="text-xs font-semibold text-slate-600 mr-1">শ্রেণি:</span>
            {CLASS_LEVELS.map((cls) => (
              <button
                key={cls}
                type="button"
                onClick={() => setSelectedClass(cls)}
                className={`min-h-[38px] rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  selectedClass === cls
                    ? 'bg-emerald-700 text-white'
                    : 'border border-stone-200 bg-stone-50 text-slate-700 hover:bg-stone-100'
                }`}
              >
                {cls}
              </button>
            ))}
          </div>
        )}

        {activeTab === 'exam_routine' && (
          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-stone-100">
            <div className="flex items-center gap-1.5">
              {EVALUATION_TERMS.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setSelectedTerm(t)}
                  className={`min-h-[38px] rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    selectedTerm === t
                      ? 'bg-emerald-700 text-white'
                      : 'border border-stone-200 bg-stone-50 text-slate-700 hover:bg-stone-100'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="h-9 rounded-xl border border-stone-200 bg-stone-50 px-3 text-xs font-semibold"
            >
              <option value="সকল শ্রেণি">সকল শ্রেণি</option>
              {CLASS_LEVELS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        )}

        {activeTab === 'holidays' && (
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-stone-100">
            {['সকল', 'সরকারি ছুটি', 'জাতীয় দিবস', 'অবকাশ', 'বিদ্যালয় অনুষ্ঠান'].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setHolidayTypeFilter(t)}
                className={`min-h-[38px] rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  holidayTypeFilter === t
                    ? 'bg-emerald-700 text-white'
                    : 'border border-stone-200 bg-stone-50 text-slate-700 hover:bg-stone-100'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        )}
      </div>

      {statusBanner && (
        <div
          role="status"
          className="no-print mb-4 flex items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs sm:text-sm font-medium text-emerald-950"
        >
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" aria-hidden="true" />
            <span>{statusBanner}</span>
          </div>
          <button
            type="button"
            onClick={() => setStatusBanner(null)}
            className="text-xs font-semibold text-emerald-800 hover:underline"
          >
            বন্ধ
          </button>
        </div>
      )}

      {/* Printable Main Sheet */}
      <section
        ref={sheetRef}
        className={`${
          activeTab === 'class_routine' ? 'a4-landscape-sheet' : 'a4-paper-sheet'
        } relative rounded-2xl border border-stone-200 bg-white p-5 sm:p-8 space-y-5`}
      >
        <OfficialWatermark />

        {/* TAB 1: WEEKLY CLASS ROUTINE */}
        {activeTab === 'class_routine' && (
          <>
            <OfficialA4Letterhead
              schoolName={profile.school || '৮২ নং কোলা সরকারি প্রাথমিক বিদ্যালয়'}
              addressLine={`${profile.villagePost ? `${profile.villagePost}, ` : ''}${profile.upazila || 'আশাশুনি'}, ${profile.district || 'সাতক্ষীরা'}`}
              documentTitle={`সাপ্তাহিক শ্রেণি রুটিন ২০২৬ — ${selectedClass}`}
              subtitle={`প্রাত্যহিক সমাবেশ: ${store?.assemblyTime || defaultStore.assemblyTime} · টিফিন বিরতি: ${store?.tiffinTime || defaultStore.tiffinTime}`}
            />

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-xs">
                <thead>
                  <tr className="bg-stone-100 text-slate-900">
                    <th className="border border-slate-300 px-3 py-2 text-left w-28">বার / দিন</th>
                    {PERIOD_TIME_SLOTS.map((slot) => (
                      <th key={slot.period} className="border border-slate-300 px-2 py-2 text-center">
                        <div className="font-bold">{toBanglaDigit(slot.period)}ম পিরিয়ড</div>
                        <div className="text-[10px] font-normal text-slate-600 tabular-nums">
                          {slot.time}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ROUTINE_WEEKDAYS.map((day) => (
                    <tr key={day}>
                      <td className="border border-slate-300 px-3 py-3 font-bold text-slate-900 bg-stone-50">
                        {day}
                      </td>
                      {PERIOD_TIME_SLOTS.map((slot) => {
                        const item = classSlotsMap.get(`${day}::${slot.period}`);
                        return (
                          <td
                            key={slot.period}
                            className="border border-slate-300 px-2 py-2 text-center align-top"
                          >
                            {item ? (
                              <div className="space-y-1">
                                <div className="font-bold text-slate-900">{item.subject}</div>
                                <div className="text-[11px] text-slate-600">
                                  {item.teacherName}
                                </div>
                                <button
                                  type="button"
                                  onClick={() => setEditingSlot(item)}
                                  className="no-print inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-800 hover:underline mt-0.5"
                                >
                                  <Pencil className="h-3 w-3" aria-hidden="true" />
                                  <span>সম্পাদনা</span>
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() =>
                                  setEditingSlot({
                                    id: `rt-${selectedClass}-${day}-${slot.period}`,
                                    classLevel: selectedClass,
                                    day,
                                    period: slot.period,
                                    time: slot.time,
                                    subject: (SUBJECTS_BY_CLASS[selectedClass] || [])[0] || 'আমার বাংলা বই',
                                    teacherName: profile.name || 'সহকারী শিক্ষক',
                                  })
                                }
                                className="no-print text-[11px] font-semibold text-slate-400 hover:text-emerald-700"
                              >
                                + যুক্ত করুন
                              </button>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* TAB 2: EXAM SCHEDULE */}
        {activeTab === 'exam_routine' && (
          <>
            <OfficialA4Letterhead
              schoolName={profile.school || '৮২ নং কোলা সরকারি প্রাথমিক বিদ্যালয়'}
              addressLine={`${profile.villagePost ? `${profile.villagePost}, ` : ''}${profile.upazila || 'আশাশুনি'}, ${profile.district || 'সাতক্ষীরা'}`}
              documentTitle={`সাময়িক পরীক্ষার সময়সূচি ২০২৬ — ${selectedTerm}`}
              subtitle={
                selectedClass === 'সকল শ্রেণি'
                  ? 'প্রাক-প্রাথমিক থেকে পঞ্চম শ্রেণি পর্যন্ত সকল শ্রেণি'
                  : selectedClass
              }
            />

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-stone-100 text-slate-900">
                    <th className="border border-slate-300 px-3 py-2 text-left">তারিখ</th>
                    <th className="border border-slate-300 px-3 py-2 text-left">বার</th>
                    <th className="border border-slate-300 px-3 py-2 text-left">শ্রেণি</th>
                    <th className="border border-slate-300 px-3 py-2 text-left">বিষয়</th>
                    <th className="border border-slate-300 px-3 py-2 text-left">সময়</th>
                    <th className="border border-slate-300 px-3 py-2 text-center">কক্ষ</th>
                    <th className="no-print border border-slate-300 px-2 py-2 text-center">
                      মুছুন
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredExamEntries.length === 0 ? (
                    <tr>
                      <td
                        colSpan={7}
                        className="border border-slate-300 px-4 py-6 text-center text-slate-500"
                      >
                        নির্বাচিত প্রান্তিক ও শ্রেণির জন্য কোনো পরীক্ষার রুটিন যুক্ত করা হয়নি।
                      </td>
                    </tr>
                  ) : (
                    filteredExamEntries.map((item) => (
                      <tr key={item.id}>
                        <td className="border border-slate-300 px-3 py-2 font-semibold tabular-nums">
                          {toBanglaDigit(item.date)}
                        </td>
                        <td className="border border-slate-300 px-3 py-2">{item.dayName}</td>
                        <td className="border border-slate-300 px-3 py-2">{item.classLevel}</td>
                        <td className="border border-slate-300 px-3 py-2 font-bold">
                          {item.subject}
                        </td>
                        <td className="border border-slate-300 px-3 py-2 tabular-nums">
                          {item.time}
                        </td>
                        <td className="border border-slate-300 px-3 py-2 text-center">
                          {item.room}
                        </td>
                        <td className="no-print border border-slate-300 px-2 py-2 text-center">
                          <button
                            type="button"
                            aria-label="মুছুন"
                            onClick={() =>
                              setStore((prev) => ({
                                ...prev,
                                examEntries: prev.examEntries.filter((e) => e.id !== item.id),
                              }))
                            }
                            className="p-1 text-slate-400 hover:text-rose-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Add Exam Form */}
            <form
              onSubmit={handleAddExamEntry}
              className="no-print rounded-xl border border-stone-200 bg-stone-50 p-4 grid grid-cols-1 sm:grid-cols-6 gap-3 items-end"
            >
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">শ্রেণি</label>
                <select
                  value={examForm.classLevel}
                  onChange={(e) => {
                    const cls = e.target.value;
                    setExamForm({
                      ...examForm,
                      classLevel: cls,
                      subject: (SUBJECTS_BY_CLASS[cls] || [])[0] || '',
                    });
                  }}
                  className="w-full h-9 rounded-lg border border-stone-200 bg-white px-2 text-xs"
                >
                  {CLASS_LEVELS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">বিষয়</label>
                <select
                  value={examForm.subject}
                  onChange={(e) => setExamForm({ ...examForm, subject: e.target.value })}
                  className="w-full h-9 rounded-lg border border-stone-200 bg-white px-2 text-xs"
                >
                  {(SUBJECTS_BY_CLASS[examForm.classLevel] || []).map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">তারিখ</label>
                <input
                  type="text"
                  value={examForm.date}
                  onChange={(e) => setExamForm({ ...examForm, date: e.target.value })}
                  placeholder="২০২৬-০৪-২০"
                  className="w-full h-9 rounded-lg border border-stone-200 bg-white px-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">বার</label>
                <select
                  value={examForm.dayName}
                  onChange={(e) => setExamForm({ ...examForm, dayName: e.target.value })}
                  className="w-full h-9 rounded-lg border border-stone-200 bg-white px-2 text-xs"
                >
                  {ROUTINE_WEEKDAYS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">সময় ও কক্ষ</label>
                <input
                  type="text"
                  value={examForm.time}
                  onChange={(e) => setExamForm({ ...examForm, time: e.target.value })}
                  className="w-full h-9 rounded-lg border border-stone-200 bg-white px-2 text-xs"
                />
              </div>
              <button
                type="submit"
                className="inline-flex h-9 items-center justify-center gap-1 rounded-lg bg-emerald-700 px-3 text-xs font-semibold text-white hover:bg-emerald-800"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>সূচিতে যোগ করুন</span>
              </button>
            </form>
          </>
        )}

        {/* TAB 3: HOLIDAY CALENDAR 2026 */}
        {activeTab === 'holidays' && (
          <>
            <OfficialA4Letterhead
              schoolName={profile.school || '৮২ নং কোলা সরকারি প্রাথমিক বিদ্যালয়'}
              addressLine={`${profile.villagePost ? `${profile.villagePost}, ` : ''}${profile.upazila || 'আশাশুনি'}, ${profile.district || 'সাতক্ষীরা'}`}
              documentTitle="সরকারি প্রাথমিক বিদ্যালয় শিক্ষাপঞ্জি ও ছুটির তালিকা ২০২৬"
              subtitle="প্রাথমিক শিক্ষা অধিদপ্তর (DPE) নির্ধারিত সরকারি ছুটি, জাতীয় দিবস ও বিদ্যালয় কার্যক্রম"
            />

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-stone-100 text-slate-900">
                    <th className="border border-slate-300 px-3 py-2 text-center w-14">ক্রম</th>
                    <th className="border border-slate-300 px-3 py-2 text-left">
                      ছুটি / দিবসের বিবরণ
                    </th>
                    <th className="border border-slate-300 px-3 py-2 text-left">তারিখ ও সময়কাল</th>
                    <th className="border border-slate-300 px-3 py-2 text-center w-24">দিন</th>
                    <th className="border border-slate-300 px-3 py-2 text-center w-32">ধরন</th>
                    <th className="no-print border border-slate-300 px-2 py-2 text-center w-14">
                      মুছুন
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredHolidays.map((h, idx) => (
                    <tr key={h.id}>
                      <td className="border border-slate-300 px-3 py-2 text-center font-bold tabular-nums">
                        {toBanglaDigit(idx + 1)}
                      </td>
                      <td className="border border-slate-300 px-3 py-2 font-semibold">{h.title}</td>
                      <td className="border border-slate-300 px-3 py-2 tabular-nums">
                        {h.dateText}
                      </td>
                      <td className="border border-slate-300 px-3 py-2 text-center tabular-nums">
                        {h.days}
                      </td>
                      <td className="border border-slate-300 px-3 py-2 text-center">{h.type}</td>
                      <td className="no-print border border-slate-300 px-2 py-2 text-center">
                        <button
                          type="button"
                          aria-label="মুছুন"
                          onClick={() =>
                            setStore((prev) => ({
                              ...prev,
                              holidays: prev.holidays.filter((x) => x.id !== h.id),
                            }))
                          }
                          className="p-1 text-slate-400 hover:text-rose-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <form
              onSubmit={handleAddHoliday}
              className="no-print rounded-xl border border-stone-200 bg-stone-50 p-4 grid grid-cols-1 sm:grid-cols-5 gap-3 items-end"
            >
              <div className="sm:col-span-2">
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  অনুষ্ঠান বা ছুটির নাম *
                </label>
                <input
                  type="text"
                  required
                  value={holidayForm.title}
                  onChange={(e) => setHolidayForm({ ...holidayForm, title: e.target.value })}
                  placeholder="যেমন: বার্ষিক ক্রীড়া প্রতিযোগিতা"
                  className="w-full h-9 rounded-lg border border-stone-200 bg-white px-2.5 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">তারিখ *</label>
                <input
                  type="text"
                  required
                  value={holidayForm.dateText}
                  onChange={(e) => setHolidayForm({ ...holidayForm, dateText: e.target.value })}
                  placeholder="১৫ ফেব্রুয়ারি, ২০২৬"
                  className="w-full h-9 rounded-lg border border-stone-200 bg-white px-2.5 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">ধরন</label>
                <select
                  value={holidayForm.type}
                  onChange={(e) =>
                    setHolidayForm({
                      ...holidayForm,
                      type: e.target.value as AcademicHolidayItem['type'],
                    })
                  }
                  className="w-full h-9 rounded-lg border border-stone-200 bg-white px-2 text-xs"
                >
                  <option value="সরকারি ছুটি">সরকারি ছুটি</option>
                  <option value="জাতীয় দিবস">জাতীয় দিবস</option>
                  <option value="অবকাশ">অবকাশ</option>
                  <option value="বিদ্যালয় অনুষ্ঠান">বিদ্যালয় অনুষ্ঠান</option>
                </select>
              </div>
              <button
                type="submit"
                className="inline-flex h-9 items-center justify-center gap-1 rounded-lg bg-emerald-700 px-3 text-xs font-semibold text-white hover:bg-emerald-800"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>তালিকায় যোগ করুন</span>
              </button>
            </form>
          </>
        )}

        <div className="pt-8 flex justify-end text-xs text-slate-700">
          <div className="text-center">
            <div className="border-t border-slate-400 w-44 pt-1 font-semibold">
              প্রধান শিক্ষকের স্বাক্ষর ও সিল
            </div>
          </div>
        </div>
      </section>

      {/* Edit Routine Slot Modal */}
      {editingSlot && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleSaveSlot}
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl space-y-4"
          >
            <h3 className="text-base font-bold text-slate-900 border-b border-stone-100 pb-2.5">
              রুটিন পিরিয়ড সম্পাদনা ({editingSlot.classLevel} · {editingSlot.day} ·{' '}
              {toBanglaDigit(editingSlot.period)}ম)
            </h3>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">বিষয়</label>
              <select
                value={editingSlot.subject}
                onChange={(e) => setEditingSlot({ ...editingSlot, subject: e.target.value })}
                className="w-full h-10 rounded-xl border border-stone-200 bg-stone-50 px-3 text-sm"
              >
                {(SUBJECTS_BY_CLASS[editingSlot.classLevel] || []).map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
                <option value="সহপাঠ্যক্রমিক ও কাব স্কাউটিং">সহপাঠ্যক্রমিক ও কাব স্কাউটিং</option>
                <option value="শারীরিক শিক্ষা ও খেলাধুলা">শারীরিক শিক্ষা ও খেলাধুলা</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                শিক্ষকের নাম
              </label>
              <input
                type="text"
                value={editingSlot.teacherName}
                onChange={(e) => setEditingSlot({ ...editingSlot, teacherName: e.target.value })}
                className="w-full h-10 rounded-xl border border-stone-200 bg-stone-50 px-3 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">সময়</label>
              <input
                type="text"
                value={editingSlot.time}
                onChange={(e) => setEditingSlot({ ...editingSlot, time: e.target.value })}
                className="w-full h-10 rounded-xl border border-stone-200 bg-stone-50 px-3 text-sm"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingSlot(null)}
                className="rounded-xl border border-stone-200 px-4 py-2 text-xs font-semibold text-slate-700"
              >
                বাতিল
              </button>
              <button
                type="submit"
                className="rounded-xl bg-emerald-700 px-5 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
              >
                সংরক্ষণ করুন
              </button>
            </div>
          </form>
        </div>
      )}
    </PageShell>
  );
}
