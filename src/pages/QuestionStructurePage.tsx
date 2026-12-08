import React, { useMemo, useRef, useState } from 'react';
import {
  BookOpenCheck,
  CheckCircle2,
  Eye,
  EyeOff,
  FileDown,
  FileText,
  Layers,
  Printer,
} from 'lucide-react';
import { OfficialA4Letterhead } from '../components/OfficialEmblems';
import { PageShell } from '../components/PageShell';
import { NCTB_QUESTION_STRUCTURES_2026 } from '../data/nctbQuestionStructures2026';
import { getSampleSetsForSubject, getTotalSampleSetCount } from '../data/sampleSetsRegistry';
import {
  SamplePaperSection,
  SubjectQuestionStructure2026,
} from '../data/sampleQuestionSetsTypes';
import { RouteKey, TeacherProfile } from '../types';
import { toBanglaDigit } from '../utils/bangla';
import { exportElementToA4Pdf } from '../utils/pdfExport';
import { triggerSmartPrint } from '../utils/printHelper';
import { smartExportWord } from '../utils/wordExport';

interface QuestionStructurePageProps {
  profile: TeacherProfile;
  onNavigate: (route: RouteKey) => void;
}

const STRUCTURE_CLASSES: SubjectQuestionStructure2026['classLevel'][] = [
  'প্রথম শ্রেণি',
  'দ্বিতীয় শ্রেণি',
  'তৃতীয় শ্রেণি',
  'চতুর্থ শ্রেণি',
  'পঞ্চম শ্রেণি',
];

function deterministicShuffleRightColumn(
  pairs: Array<{ left: string; right: string }>,
  extras: string[] = []
): Array<{ label: string; text: string }> {
  const combined = [...pairs.map((p) => p.right), ...extras];
  const n = combined.length;
  if (n <= 1) {
    return combined.map((text, idx) => ({ label: `${['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii'][idx] || idx + 1}.`, text }));
  }
  const rotated = combined.map((_, idx) => combined[(idx * 3 + 2) % n]);
  const roman = ['ক', 'খ', 'গ', 'ঘ', 'ঙ', 'চ', 'ছ', 'জ'];
  return rotated.map((text, idx) => ({
    label: `${roman[idx] || toBanglaDigit(idx + 1)})`,
    text,
  }));
}

export default function QuestionStructurePage({
  profile,
  onNavigate,
}: QuestionStructurePageProps) {
  const [selectedClass, setSelectedClass] =
    useState<SubjectQuestionStructure2026['classLevel']>('পঞ্চম শ্রেণি');
  const [selectedSubject, setSelectedSubject] = useState<string>('আমার বাংলা বই');
  const [activeTab, setActiveTab] = useState<'structure' | 'samples'>('structure');
  const [activeSetNumber, setActiveSetNumber] = useState<number>(1);
  const [showAnswers, setShowAnswers] = useState<boolean>(true);
  const [schoolName, setSchoolName] = useState(
    profile.school || '৮২ নং কোলা সরকারি প্রাথমিক বিদ্যালয়'
  );
  const [schoolAddress, setSchoolAddress] = useState(
    `${profile.villagePost || 'কোলা, মাড়িয়ালা'}, ${profile.upazila || 'আশাশুনি'}, ${profile.district || 'সাতক্ষীরা'}`
  );
  const [exportingPdf, setExportingPdf] = useState(false);
  const [exportingWord, setExportingWord] = useState(false);

  const structureSheetRef = useRef<HTMLDivElement>(null);
  const sampleSheetRef = useRef<HTMLDivElement>(null);

  const totalSampleCount = useMemo(() => getTotalSampleSetCount(), []);

  const subjectsInClass = useMemo(
    () => NCTB_QUESTION_STRUCTURES_2026.filter((s) => s.classLevel === selectedClass),
    [selectedClass]
  );

  const currentStructure = useMemo(() => {
    return (
      subjectsInClass.find((s) => s.subject === selectedSubject) || subjectsInClass[0]
    );
  }, [subjectsInClass, selectedSubject]);

  const sampleSets = useMemo(() => {
    if (!currentStructure) return [];
    return getSampleSetsForSubject(currentStructure.classLevel, currentStructure.subject);
  }, [currentStructure]);

  const activeSet = useMemo(() => {
    return (
      sampleSets.find((s) => s.setNumber === activeSetNumber) || sampleSets[0] || null
    );
  }, [sampleSets, activeSetNumber]);

  const handleClassChange = (cls: SubjectQuestionStructure2026['classLevel']) => {
    setSelectedClass(cls);
    const list = NCTB_QUESTION_STRUCTURES_2026.filter((s) => s.classLevel === cls);
    if (!list.some((s) => s.subject === selectedSubject)) {
      setSelectedSubject(list[0]?.subject || 'আমার বাংলা বই');
    }
    setActiveSetNumber(1);
  };

  const handleSubjectChange = (sub: string) => {
    setSelectedSubject(sub);
    setActiveSetNumber(1);
  };

  const getExportTarget = () => {
    if (activeTab === 'structure') {
      return {
        element: structureSheetRef.current,
        filename: `nctb-2026-structure-${selectedClass}-${currentStructure?.subject || ''}`.replace(
          /\s+/g,
          '-'
        ),
      };
    }
    return {
      element: sampleSheetRef.current,
      filename: `nctb-2026-sample-set-${activeSet?.setNumber || 1}-${selectedClass}-${
        currentStructure?.subject || ''
      }`.replace(/\s+/g, '-'),
    };
  };

  const handleExportPdf = async () => {
    const { element, filename } = getExportTarget();
    if (!element || exportingPdf) return;
    setExportingPdf(true);
    try {
      await exportElementToA4Pdf(element, filename);
    } finally {
      setExportingPdf(false);
    }
  };

  const handleExportWord = async () => {
    const { element, filename } = getExportTarget();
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

  const renderSampleSection = (sec: SamplePaperSection, isEnglish?: boolean) => {
    const hasMatching = Boolean(sec.matchingPairs && sec.matchingPairs.length > 0);
    const rightColList = hasMatching
      ? deterministicShuffleRightColumn(sec.matchingPairs!, sec.matchingRightExtras)
      : [];

    return (
      <section key={sec.sl} className="space-y-2.5 border-b border-slate-200 pb-4 last:border-b-0">
        <div className="flex items-start justify-between gap-3">
          <h4 className="text-sm font-bold text-slate-900 leading-snug">
            {sec.sl}। {sec.title}
          </h4>
          <span className="shrink-0 rounded-md bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-800 tabular-nums">
            {sec.marksLabel}
          </span>
        </div>

        {sec.instruction && (
          <p className="text-xs italic text-slate-600">{sec.instruction}</p>
        )}

        {sec.passageText && (
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs sm:text-sm leading-relaxed text-slate-800">
            {sec.passageTitle && (
              <p className="font-bold text-slate-900 mb-1">{sec.passageTitle}</p>
            )}
            <p className="whitespace-pre-line">{sec.passageText}</p>
          </div>
        )}

        {sec.tableHeaders && sec.tableRows && sec.tableRows.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-slate-300 text-xs">
              <thead>
                <tr className="bg-slate-100">
                  {sec.tableHeaders.map((h, i) => (
                    <th key={i} className="border border-slate-300 px-2.5 py-1.5 text-left">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sec.tableRows.map((row, rIdx) => (
                  <tr key={rIdx}>
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className="border border-slate-300 px-2.5 py-1.5">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {hasMatching && sec.matchingPairs && (
          <div className="space-y-2">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-slate-300 text-xs sm:text-sm">
                <thead>
                  <tr className="bg-slate-100 text-slate-900">
                    <th className="border border-slate-300 px-3 py-1.5 text-left w-1/2">
                      {isEnglish ? 'Column A' : 'কলাম ক (বাম অংশ)'}
                    </th>
                    <th className="border border-slate-300 px-3 py-1.5 text-left w-1/2">
                      {isEnglish ? 'Column B' : 'কলাম খ (ডান অংশ — ২টি অতিরিক্তসহ)'}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rightColList.map((rightItem, idx) => {
                    const leftItem = sec.matchingPairs?.[idx];
                    return (
                      <tr key={idx}>
                        <td className="border border-slate-300 px-3 py-1.5 align-top">
                          {leftItem ? (
                            <span>
                              <strong className="mr-1">
                                {['ক', 'খ', 'গ', 'ঘ', 'ঙ'][idx] || idx + 1})
                              </strong>
                              {leftItem.left}
                            </span>
                          ) : (
                            <span className="text-slate-300">—</span>
                          )}
                        </td>
                        <td className="border border-slate-300 px-3 py-1.5 align-top">
                          <strong className="mr-1">{rightItem.label}</strong>
                          {rightItem.text}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {showAnswers && (
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 px-3 py-2 text-xs text-emerald-950">
                <strong>সঠিক মিলকরণ উত্তর: </strong>
                {sec.matchingPairs
                  .map(
                    (p, idx) =>
                      `${['ক', 'খ', 'গ', 'ঘ', 'ঙ'][idx] || idx + 1}) ${p.left} → ${p.right}`
                  )
                  .join(' · ')}
              </div>
            )}
          </div>
        )}

        {sec.items.length > 0 && (
          <div className="space-y-2.5 pl-1">
            {sec.items.map((item, idx) => (
              <div key={idx} className="space-y-1 text-xs sm:text-sm text-slate-800">
                <p className="leading-relaxed">
                  {item.label && <strong className="mr-1.5">{item.label}</strong>}
                  <span>{item.prompt}</span>
                </p>

                {item.options && item.options.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1.5 pl-4 text-xs text-slate-700">
                    {item.options.map((opt, oi) => (
                      <div
                        key={oi}
                        className="rounded border border-slate-200 bg-slate-50/70 px-2.5 py-1"
                      >
                        <strong className="mr-1">
                          {isEnglish
                            ? `${['i', 'ii', 'iii', 'iv'][oi] || oi + 1})`
                            : `${['ক', 'খ', 'গ', 'ঘ'][oi] || oi + 1})`}
                        </strong>
                        {opt}
                      </div>
                    ))}
                  </div>
                )}

                {showAnswers && item.answer && (
                  <div className="ml-4 rounded-lg border border-emerald-200/80 bg-emerald-50/60 px-2.5 py-1 text-xs text-emerald-950">
                    <strong>{isEnglish ? 'Ans:' : 'উত্তর:'}</strong> {item.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    );
  };

  return (
    <PageShell
      title="প্রশ্ন কাঠামো ও নমুনা প্রশ্ন (NCTB ২০২৬)"
      subtitle={`১ম–৫ম শ্রেণির সকল বিষয়ের সরকারি NCTB ২০২৬ প্রশ্ন কাঠামো ও কাঠামো অনুযায়ী ${toBanglaDigit(
        totalSampleCount
      )}টি পূর্ণাঙ্গ নমুনা প্রশ্ন সেট (প্রতি বিষয়ে ৫ সেট)`}
      onNavigate={onNavigate}
      onPrint={() => {
        const { element, filename } = getExportTarget();
        triggerSmartPrint({ element, filename });
      }}
      printLabel={activeTab === 'structure' ? 'কাঠামো প্রিন্ট (A4)' : 'নমুনা প্রশ্ন প্রিন্ট (A4)'}
      onExportPdf={() => void handleExportPdf()}
      exportingPdf={exportingPdf}
      pdfLabel="PDF সংরক্ষণ"
      onExportWord={() => void handleExportWord()}
      exportingWord={exportingWord}
      wordLabel="Word (.docx)"
      actions={
        activeTab === 'samples' ? (
          <button
            type="button"
            onClick={() => setShowAnswers((v) => !v)}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            {showAnswers ? (
              <EyeOff className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Eye className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{showAnswers ? 'উত্তরমালা: চালু ✓' : 'উত্তরমালা: বন্ধ'}</span>
          </button>
        ) : undefined
      }
    >
      {/* Class & Subject Selectors */}
      <section className="no-print mb-5 rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              ১. শ্রেণি নির্বাচন করুন (১ম–৫ম শ্রেণি)
            </label>
            <div className="flex flex-wrap gap-1.5">
              {STRUCTURE_CLASSES.map((cls) => {
                const active = selectedClass === cls;
                return (
                  <button
                    key={cls}
                    type="button"
                    onClick={() => handleClassChange(cls)}
                    className={`rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-emerald-900 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {cls}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              ২. বিষয় নির্বাচন করুন ({toBanglaDigit(subjectsInClass.length)}টি বিষয়)
            </label>
            <select
              value={currentStructure?.subject || ''}
              onChange={(e) => handleSubjectChange(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-semibold text-slate-900 focus:border-emerald-700 focus:bg-white focus:outline-none"
            >
              {subjectsInClass.map((sub) => (
                <option key={sub.id} value={sub.subject}>
                  {sub.subject} ({sub.summativeMarks > 0 ? `লিখিত ${toBanglaDigit(sub.summativeMarks)}` : 'ক্লাস টেস্ট ২০'})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Mode Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3.5">
          <div className="flex flex-wrap gap-2" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'structure'}
              onClick={() => setActiveTab('structure')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                activeTab === 'structure'
                  ? 'bg-emerald-900 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <Layers className="h-4 w-4" aria-hidden="true" />
              <span>সরকারি প্রশ্ন কাঠামো (NCTB ২০২৬)</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'samples'}
              onClick={() => setActiveTab('samples')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                activeTab === 'samples'
                  ? 'bg-emerald-900 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>নমুনা প্রশ্নপত্র ({toBanglaDigit(sampleSets.length)} সেট)</span>
            </button>
          </div>

          {currentStructure && (
            <div className="text-xs text-slate-600 tabular-nums">
              <span>PDF রেফারেন্স: </span>
              <strong className="text-slate-900">{currentStructure.pdfPageRef}</strong>
              <span className="mx-1.5">·</span>
              <span>পূর্ণমান: </span>
              <strong className="text-emerald-800">
                {toBanglaDigit(currentStructure.totalSubjectMarks)}
              </strong>
            </div>
          )}
        </div>
      </section>

      {/* TAB 1: OFFICIAL NCTB 2026 STRUCTURE TABLES */}
      {activeTab === 'structure' && currentStructure && (
        <div
          ref={structureSheetRef}
          className="print-only-sheet rounded-2xl bg-white border border-slate-200 p-5 sm:p-7 space-y-5"
        >
          <OfficialA4Letterhead
            schoolName={schoolName}
            addressLine={schoolAddress}
            documentTitle={`${currentStructure.classLevel} · ${currentStructure.subject} — NCTB ২০২৬ প্রশ্ন কাঠামো`}
            subtitle={`${currentStructure.evaluationTitle} · মোট বিষয় নম্বর: ${toBanglaDigit(
              currentStructure.totalSubjectMarks
            )} (${currentStructure.pdfPageRef})`}
            compact
          />

          {/* Assessment Split Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3">
              <p className="font-bold text-emerald-950">বিষয় ও পূর্ণমান</p>
              <p className="mt-1 text-slate-700 tabular-nums">
                {currentStructure.classLevel} — <strong>{currentStructure.subject}</strong> (মোট{' '}
                {toBanglaDigit(currentStructure.totalSubjectMarks)} নম্বর)
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5">
                {currentStructure.resourceType === 'tg_only'
                  ? 'শুধুমাত্র শিক্ষক সহায়িকা (TG) ভিত্তিক মূল্যায়ন'
                  : 'পাঠ্যপুস্তক ও শিক্ষক সহায়িকা ভিত্তিক মূল্যায়ন'}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <p className="font-bold text-slate-900">
                ধারাবাহিক মূল্যায়ন ({toBanglaDigit(currentStructure.continuousMarks)} নম্বর)
              </p>
              <p className="mt-1 text-slate-700 leading-relaxed">
                {currentStructure.continuousBreakdown}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <p className="font-bold text-slate-900">
                {currentStructure.summativeMarks > 0
                  ? `সামষ্টিক লিখিত মূল্যায়ন (${toBanglaDigit(currentStructure.summativeMarks)} নম্বর)`
                  : 'ক্লাস টেস্ট (১০০% ধারাবাহিক)'}
              </p>
              <p className="mt-1 text-slate-700">
                {currentStructure.summativeMarks > 0
                  ? `প্রতি প্রান্তিকে ${toBanglaDigit(
                      currentStructure.summativeMarks
                    )} নম্বরের লিখিত পরীক্ষা`
                  : 'প্রতি প্রান্তিকে ন্যূনতম ২টি ক্লাস টেস্টের গড় (২০ নম্বর)'}
              </p>
            </div>
          </div>

          {/* Term-by-Term Question Structure Tables */}
          <div className="space-y-5">
            {currentStructure.termStructures.map((termStruct) => {
              const itemsSum = termStruct.items.reduce((acc, it) => acc + it.totalMarks, 0);
              return (
                <div
                  key={termStruct.term}
                  className="rounded-xl border border-slate-300 overflow-hidden"
                >
                  <div className="bg-emerald-950 text-white px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                    <span className="font-bold flex items-center gap-1.5">
                      <BookOpenCheck className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                      <span>{termStruct.term}</span>
                    </span>
                    <span className="tabular-nums text-emerald-100">
                      সময়: {termStruct.duration} · পূর্ণমান:{' '}
                      {toBanglaDigit(termStruct.writtenFullMarks)}
                    </span>
                  </div>

                  {termStruct.headerNote && (
                    <div className="bg-amber-50/70 border-b border-slate-200 px-4 py-2 text-xs text-amber-950">
                      {termStruct.headerNote}
                    </div>
                  )}

                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-xs sm:text-sm">
                      <thead>
                        <tr className="bg-slate-100 text-slate-900">
                          <th className="border-b border-r border-slate-300 px-3 py-2 text-center w-14">
                            ক্রমিক
                          </th>
                          <th className="border-b border-r border-slate-300 px-3 py-2 text-left">
                            আইটেমের নাম / প্রশ্নের ধরন
                          </th>
                          <th className="border-b border-r border-slate-300 px-3 py-2 text-left">
                            প্রশ্ন সংখ্যা / নির্দেশনা
                          </th>
                          <th className="border-b border-r border-slate-300 px-3 py-2 text-left">
                            মূল্যায়নের ক্ষেত্র / মন্তব্য
                          </th>
                          <th className="border-b border-r border-slate-300 px-3 py-2 text-center">
                            নম্বর বণ্টন
                          </th>
                          <th className="border-b border-slate-300 px-3 py-2 text-center w-20">
                            মোট
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {termStruct.items.map((item) => (
                          <tr key={item.sl} className="hover:bg-slate-50/80">
                            <td className="border-b border-r border-slate-200 px-3 py-2 text-center font-bold tabular-nums">
                              {item.sl}
                            </td>
                            <td className="border-b border-r border-slate-200 px-3 py-2 font-medium text-slate-900">
                              {item.itemTitle}
                              {item.termTag && (
                                <span className="ml-1.5 rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-900">
                                  {item.termTag}
                                </span>
                              )}
                            </td>
                            <td className="border-b border-r border-slate-200 px-3 py-2 text-slate-700">
                              {item.questionCountNote}
                            </td>
                            <td className="border-b border-r border-slate-200 px-3 py-2 text-xs text-slate-600">
                              {item.evaluationField || 'পাঠ্যপুস্তক ও শিখনফল ভিত্তিক'}
                            </td>
                            <td className="border-b border-r border-slate-200 px-3 py-2 text-center tabular-nums font-medium">
                              {item.marksFormula}
                            </td>
                            <td className="border-b border-slate-200 px-3 py-2 text-center font-bold text-emerald-800 tabular-nums">
                              {toBanglaDigit(item.totalMarks)}
                            </td>
                          </tr>
                        ))}
                        <tr className="bg-emerald-50/70 font-bold text-slate-900">
                          <td colSpan={5} className="border-r border-slate-300 px-3 py-2 text-right">
                            মোট নম্বর ({termStruct.term}):
                          </td>
                          <td className="px-3 py-2 text-center text-emerald-900 tabular-nums">
                            {toBanglaDigit(itemsSum)}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  {termStruct.footnote && (
                    <div className="bg-slate-50 border-t border-slate-200 px-4 py-2 text-[11px] text-slate-600">
                      {termStruct.footnote}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
            <p className="text-xs sm:text-sm text-emerald-950 font-medium flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" aria-hidden="true" />
              <span>
                এই বিষয়ের সরকারি প্রশ্ন কাঠামো অনুসারে {toBanglaDigit(sampleSets.length)} সেট পূর্ণাঙ্গ নমুনা প্রশ্ন প্রস্তুত আছে।
              </span>
            </p>
            <button
              type="button"
              onClick={() => setActiveTab('samples')}
              className="rounded-xl bg-emerald-900 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-950"
            >
              ৫ সেট নমুনা প্রশ্ন দেখুন →
            </button>
          </div>
        </div>
      )}

      {/* TAB 2: 5 COMPLETE SAMPLE QUESTION SETS PER SUBJECT */}
      {activeTab === 'samples' && currentStructure && (
        <div className="space-y-4">
          {/* Set Switcher & Custom School Header Inputs */}
          <div className="no-print rounded-2xl bg-white border border-slate-200 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-2">
                {sampleSets.map((s) => {
                  const active = activeSet?.setNumber === s.setNumber;
                  return (
                    <button
                      key={s.setNumber}
                      type="button"
                      onClick={() => setActiveSetNumber(s.setNumber)}
                      className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                        active
                          ? 'bg-emerald-900 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      সেট–{toBanglaDigit(s.setNumber)} ({s.termLabel})
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => void handleExportWord()}
                  disabled={exportingWord || !activeSet}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-sky-700 px-3 py-2 text-xs font-semibold text-white hover:bg-sky-800 disabled:opacity-50"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{exportingWord ? 'তৈরি হচ্ছে...' : 'Word (.docx)'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => void handleExportPdf()}
                  disabled={exportingPdf || !activeSet}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-800 disabled:opacity-50"
                >
                  <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{exportingPdf ? 'তৈরি হচ্ছে...' : 'PDF'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const { element, filename } = getExportTarget();
                    triggerSmartPrint({ element, filename });
                  }}
                  disabled={!activeSet}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-50"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>প্রিন্ট</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 border-t border-slate-100 pt-3">
              <input
                type="text"
                value={schoolName}
                onChange={(e) => setSchoolName(e.target.value)}
                placeholder="বিদ্যালয়ের নাম"
                aria-label="বিদ্যালয়ের নাম"
                className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
              />
              <input
                type="text"
                value={schoolAddress}
                onChange={(e) => setSchoolAddress(e.target.value)}
                placeholder="বিদ্যালয়ের ঠিকানা"
                aria-label="বিদ্যালয়ের ঠিকানা"
                className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
              />
            </div>
          </div>

          {/* Printable Sample Question Paper */}
          {activeSet ? (
            <div
              ref={sampleSheetRef}
              className="print-only-sheet rounded-2xl bg-white border border-slate-200 p-6 sm:p-9 space-y-5 text-slate-900"
            >
              <div className="border-b-2 border-slate-800 pb-3 space-y-2">
                <OfficialA4Letterhead
                  schoolName={schoolName}
                  addressLine={schoolAddress}
                  documentTitle={activeSet.setTitle}
                  subtitle={activeSet.syllabusScope}
                  compact
                />
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-semibold text-slate-800 pt-1">
                  <span>শ্রেণি: {currentStructure.classLevel}</span>
                  <span>বিষয়: {currentStructure.subject}</span>
                  <span>সময়: {activeSet.duration}</span>
                  <span className="tabular-nums">
                    পূর্ণমান: {toBanglaDigit(activeSet.fullMarks)}
                  </span>
                </div>
              </div>

              <div className="space-y-5">
                {activeSet.sections.map((sec) =>
                  renderSampleSection(sec, activeSet.isEnglish || currentStructure.isEnglish)
                )}
              </div>
            </div>
          ) : (
            <div className="rounded-2xl bg-white border border-slate-200 p-10 text-center text-sm text-slate-600">
              এই বিষয়ের জন্য নমুনা প্রশ্ন সেট পাওয়া যায়নি।
            </div>
          )}
        </div>
      )}
    </PageShell>
  );
}
