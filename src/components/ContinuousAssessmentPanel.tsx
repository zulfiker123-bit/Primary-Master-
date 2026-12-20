import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Check,
  CheckCircle2,
  ClipboardCheck,
  FileSpreadsheet,
  Search,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { OfficialA4Letterhead, OfficialWatermark } from './OfficialEmblems';
import {
  CaPartKey,
  EVALUATION_TERMS,
  SubjectEvalSchema2026,
} from '../data/evaluationSchema2026';
import {
  EvaluationRecord,
  QualityRating,
  SubjectAssessmentDetail,
  TeacherProfile,
} from '../types';
import { getFormattedBanglaDate, toBanglaDigit } from '../utils/bangla';

export type PiLevelKey = 'A' | 'B' | 'C' | 'D';

export interface PiLevelSpec {
  key: PiLevelKey;
  shortLabel: string;
  title: string;
  indicatorSymbol: string;
  ratio: number;
  remark: string;
  activeClass: string;
  badgeClass: string;
}

export const PI_LEVEL_SPECS: PiLevelSpec[] = [
  {
    key: 'A',
    shortLabel: 'A · অনন্য',
    title: 'অতি উত্তম (৮০–১০০%)',
    indicatorSymbol: '▲',
    ratio: 0.9,
    remark: 'অনন্য পারদর্শিতা (অধিকাংশ যোগ্যতা স্বতঃস্ফূর্তভাবে অর্জিত)',
    activeClass: 'bg-emerald-800 text-white border-emerald-800',
    badgeClass: 'text-emerald-900 bg-emerald-50 border-emerald-300',
  },
  {
    key: 'B',
    shortLabel: 'B · অগ্রগামী',
    title: 'উত্তম (৬০–৭৯%)',
    indicatorSymbol: '●',
    ratio: 0.72,
    remark: 'উত্তম ও অগ্রগামী (মূল শিখনফল সন্তোষজনকভাবে অর্জিত)',
    activeClass: 'bg-sky-700 text-white border-sky-700',
    badgeClass: 'text-sky-900 bg-sky-50 border-sky-300',
  },
  {
    key: 'C',
    shortLabel: 'C · সন্তোষজনক',
    title: 'সন্তোষজনক (৪০–৫৯%)',
    indicatorSymbol: '■',
    ratio: 0.5,
    remark: 'সন্তোষজনক (মৌলিক যোগ্যতা অর্জিত, আরও চর্চা প্রয়োজন)',
    activeClass: 'bg-amber-600 text-white border-amber-600',
    badgeClass: 'text-amber-950 bg-amber-50 border-amber-300',
  },
  {
    key: 'D',
    shortLabel: 'D · সহায়তা',
    title: 'সহায়তা প্রয়োজন (০–৩৯%)',
    indicatorSymbol: '◆',
    ratio: 0.3,
    remark: 'নিরাময়মূলক সহায়তা ও অতিরিক্ত অনুশীলন প্রয়োজন',
    activeClass: 'bg-rose-700 text-white border-rose-700',
    badgeClass: 'text-rose-900 bg-rose-50 border-rose-300',
  },
];

export function derivePiLevel(continuousMarks: number, caMax: number): PiLevelSpec {
  const pct = caMax > 0 ? (continuousMarks / caMax) * 100 : 0;
  if (pct >= 80) return PI_LEVEL_SPECS[0];
  if (pct >= 60) return PI_LEVEL_SPECS[1];
  if (pct >= 40) return PI_LEVEL_SPECS[2];
  return PI_LEVEL_SPECS[3];
}

export function buildCaBreakdownForRatio(
  schema: SubjectEvalSchema2026,
  ratio: number
): { continuousMarks: number; caBreakdown: Record<CaPartKey, number> } {
  const caBreakdown: Record<CaPartKey, number> = {
    textbookWork: 0,
    classActivity: 0,
    comprehension: 0,
    classTest: 0,
  };
  let sum = 0;
  schema.caParts.forEach((part) => {
    const val = Math.max(0, Math.min(part.max, Math.round(part.max * ratio)));
    caBreakdown[part.key] = val;
    sum += val;
  });
  return { continuousMarks: sum, caBreakdown };
}

export interface CaRowItem {
  record: EvaluationRecord;
  detail: SubjectAssessmentDetail;
  meritRank: number;
  attendancePct: number | null;
}

interface ContinuousAssessmentPanelProps {
  classLevel: string;
  term: string;
  isConsolidatedMode: boolean;
  schemas: SubjectEvalSchema2026[];
  rows: CaRowItem[];
  selectedSubjectName: string;
  onSelectSubjectName: (subjectName: string) => void;
  profile: TeacherProfile;
  onSelectTerm: (term: string) => void;
  onUpdateCaPart: (
    recordId: string,
    schema: SubjectEvalSchema2026,
    partKey: CaPartKey,
    value: number
  ) => void;
  onApplyPiLevel: (
    recordIds: string[],
    schema: SubjectEvalSchema2026,
    piLevel: PiLevelSpec
  ) => void;
  onUpdateRemark: (
    recordId: string,
    schema: SubjectEvalSchema2026,
    remark: string
  ) => void;
  onUpdateQuality: (
    recordId: string,
    qualityKey: 'activity' | 'discipline' | 'behavior',
    value: QualityRating
  ) => void;
  onOpenDetailedModal: (record: EvaluationRecord, subjectName: string) => void;
  sheetRef: React.RefObject<HTMLDivElement | null>;
}

export const ContinuousAssessmentPanel: React.FC<ContinuousAssessmentPanelProps> = ({
  classLevel,
  term,
  isConsolidatedMode,
  schemas,
  rows,
  selectedSubjectName,
  onSelectSubjectName,
  profile,
  onSelectTerm,
  onUpdateCaPart,
  onApplyPiLevel,
  onUpdateRemark,
  onUpdateQuality,
  onOpenDetailedModal,
  sheetRef,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [piFilter, setPiFilter] = useState<'all' | PiLevelKey>('all');
  const [bulkPiKey, setBulkPiKey] = useState<PiLevelKey>('B');
  const [selectedIds, setSelectedIds] = useState<Record<string, boolean>>({});
  const [showQualitiesInline, setShowQualitiesInline] = useState(true);

  const activeSchema = useMemo(
    () => schemas.find((s) => s.name === selectedSubjectName) || schemas[0],
    [schemas, selectedSubjectName]
  );

  const enrichedRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return rows
      .map((item) => {
        const pi = derivePiLevel(item.detail.continuousMarks, activeSchema.caMax);
        const pct =
          activeSchema.caMax > 0
            ? Math.round((item.detail.continuousMarks / activeSchema.caMax) * 100)
            : 0;
        return { ...item, pi, pct };
      })
      .filter((item) => {
        const matchesSearch =
          !q ||
          item.record.studentName.toLowerCase().includes(q) ||
          item.record.roll.toLowerCase().includes(q);
        const matchesPi = piFilter === 'all' || item.pi.key === piFilter;
        return matchesSearch && matchesPi;
      });
  }, [rows, activeSchema.caMax, searchQuery, piFilter]);

  const kpiStats = useMemo(() => {
    const count = rows.length;
    if (count === 0) {
      return { avgCa: 0, aCount: 0, bcCount: 0, dCount: 0 };
    }
    let sumCa = 0;
    let aCount = 0;
    let bcCount = 0;
    let dCount = 0;
    rows.forEach((r) => {
      sumCa += r.detail.continuousMarks;
      const pi = derivePiLevel(r.detail.continuousMarks, activeSchema.caMax);
      if (pi.key === 'A') aCount += 1;
      else if (pi.key === 'D') dCount += 1;
      else bcCount += 1;
    });
    return {
      avgCa: Number((sumCa / count).toFixed(1)),
      aCount,
      bcCount,
      dCount,
    };
  }, [rows, activeSchema.caMax]);

  const selectedRecordIds = useMemo(
    () =>
      enrichedRows
        .filter((r) => selectedIds[r.record.id])
        .map((r) => r.record.id),
    [enrichedRows, selectedIds]
  );

  const allVisibleSelected =
    enrichedRows.length > 0 && selectedRecordIds.length === enrichedRows.length;

  const toggleSelectAll = () => {
    if (allVisibleSelected) {
      setSelectedIds({});
      return;
    }
    const next: Record<string, boolean> = {};
    enrichedRows.forEach((r) => {
      next[r.record.id] = true;
    });
    setSelectedIds(next);
  };

  const handleBulkApply = (targetMode: 'selected' | 'empty_only') => {
    if (isConsolidatedMode) return;
    const spec = PI_LEVEL_SPECS.find((p) => p.key === bulkPiKey) || PI_LEVEL_SPECS[1];
    const targetIds =
      targetMode === 'selected'
        ? selectedRecordIds
        : rows
            .filter((r) => r.detail.continuousMarks === 0)
            .map((r) => r.record.id);
    if (targetIds.length === 0) return;
    onApplyPiLevel(targetIds, activeSchema, spec);
    if (targetMode === 'selected') {
      setSelectedIds({});
    }
  };

  return (
    <div className="space-y-4">
      {/* Control Workspace (No-print) */}
      <div className="no-print rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
        {/* 1. Subject Selector Strip */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-emerald-700" aria-hidden="true" />
              <span>বিষয় নির্বাচন করুন — ধারাবাহিক মূল্যায়ন (NCTB ২০২৬)</span>
            </h2>
            <span className="text-xs text-slate-600 tabular-nums">
              {activeSchema.saMax === 0
                ? `১০০% ধারাবাহিক মূল্যায়ন (পূর্ণমান ${toBanglaDigit(activeSchema.caMax)})`
                : `ধারাবাহিক পূর্ণমান: ${toBanglaDigit(activeSchema.caMax)} + সামষ্টিক: ${toBanglaDigit(
                    activeSchema.saMax
                  )}`}
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {schemas.map((schema) => {
              const active = schema.name === activeSchema.name;
              return (
                <button
                  key={schema.id}
                  type="button"
                  onClick={() => onSelectSubjectName(schema.name)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'border-emerald-900 bg-emerald-900 text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span>{schema.shortName}</span>
                  <span
                    className={`text-[10px] tabular-nums ${
                      active ? 'text-emerald-200' : 'text-slate-500'
                    }`}
                  >
                    ({toBanglaDigit(schema.caMax)})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Consolidated Mode Notice */}
        {isConsolidatedMode && (
          <div className="rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-950">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-amber-700 shrink-0" aria-hidden="true" />
              <span>
                বার্ষিক সমন্বিত গড় ভিউতে নম্বর সম্পাদনা লক থাকে। ধারাবাহিক নম্বর বা পারদর্শিতার সূচক এন্ট্রি করতে প্রান্তিক নির্বাচন করুন:
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {EVALUATION_TERMS.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => onSelectTerm(t)}
                  className="rounded-lg border border-amber-400 bg-white px-2.5 py-1 text-[11px] font-bold text-amber-950 hover:bg-amber-100 whitespace-nowrap"
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 2. Search, PI Filter & Bulk Actions */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 pt-2 border-t border-slate-100 items-center">
          <div className="md:col-span-4 relative">
            <Search
              className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="শিক্ষার্থীর নাম বা রোল খুঁজুন..."
              className="w-full h-10 rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3 text-xs sm:text-sm text-slate-900 focus:border-emerald-700 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="md:col-span-3">
            <select
              value={piFilter}
              onChange={(e) => setPiFilter(e.target.value as 'all' | PiLevelKey)}
              aria-label="পারদর্শিতার সূচক ফিল্টার"
              className="w-full h-10 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-800 focus:border-emerald-700 focus:outline-none"
            >
              <option value="all">সকল পারদর্শিতার স্তর ({toBanglaDigit(rows.length)})</option>
              <option value="A">▲ A · অনন্য / অতি উত্তম (৮০%+)</option>
              <option value="B">● B · অগ্রগামী / উত্তম (৬০–৭৯%)</option>
              <option value="C">■ C · সন্তোষজনক (৪০–৫৯%)</option>
              <option value="D">◆ D · সহায়তা প্রয়োজন (&lt;৪০%)</option>
            </select>
          </div>

          {!isConsolidatedMode && (
            <div className="md:col-span-5 flex flex-wrap items-center gap-2 md:justify-end">
              <select
                value={bulkPiKey}
                onChange={(e) => setBulkPiKey(e.target.value as PiLevelKey)}
                aria-label="বাল্ক পারদর্শিতার সূচক"
                className="h-10 rounded-xl border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-800"
              >
                {PI_LEVEL_SPECS.map((spec) => (
                  <option key={spec.key} value={spec.key}>
                    {spec.indicatorSymbol} {spec.shortLabel} ({toBanglaDigit(Math.round(spec.ratio * 100))}%)
                  </option>
                ))}
              </select>

              {selectedRecordIds.length > 0 ? (
                <button
                  type="button"
                  onClick={() => handleBulkApply('selected')}
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-emerald-800 px-3 text-xs font-semibold text-white hover:bg-emerald-900 whitespace-nowrap shrink-0"
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>নির্বাচিতদের সূচক দিন ({toBanglaDigit(selectedRecordIds.length)})</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => handleBulkApply('empty_only')}
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 px-3 text-xs font-semibold text-emerald-950 hover:bg-emerald-100 whitespace-nowrap shrink-0"
                >
                  <Sparkles className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                  <span>শূন্য ঘরে দ্রুত সূচক প্রয়োগ</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setShowQualitiesInline((v) => !v)}
                className={`inline-flex h-10 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold whitespace-nowrap shrink-0 ${
                  showQualitiesInline
                    ? 'border-slate-800 bg-slate-900 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>গুণাবলি ও মন্তব্য</span>
              </button>
            </div>
          )}
        </div>

        {/* 3. 4-Column Continuous Assessment KPI Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs tabular-nums">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2.5">
            <span className="text-slate-500 block text-[11px]">গড় ধারাবাহিক নম্বর</span>
            <span className="font-bold text-slate-900 text-sm">
              {toBanglaDigit(kpiStats.avgCa)} / {toBanglaDigit(activeSchema.caMax)}
            </span>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 px-3 py-2.5">
            <span className="text-emerald-800 block text-[11px]">▲ অনন্য (A · ৮০%+)</span>
            <span className="font-bold text-emerald-950 text-sm">
              {toBanglaDigit(kpiStats.aCount)} জন
            </span>
          </div>
          <div className="rounded-xl border border-sky-200 bg-sky-50/60 px-3 py-2.5">
            <span className="text-sky-800 block text-[11px]">● অগ্রগামী ও সন্তোষজনক (B/C)</span>
            <span className="font-bold text-sky-950 text-sm">
              {toBanglaDigit(kpiStats.bcCount)} জন
            </span>
          </div>
          <div className="rounded-xl border border-rose-200 bg-rose-50/60 px-3 py-2.5">
            <span className="text-rose-800 block text-[11px]">◆ সহায়তা প্রয়োজন (D · &lt;৪০%)</span>
            <span className="font-bold text-rose-900 text-sm">
              {toBanglaDigit(kpiStats.dCount)} জন
            </span>
          </div>
        </div>

        {/* 4. NCTB 4-Area Rubric Reference Legend */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-700">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-bold text-slate-900 inline-flex items-center gap-1">
              <ClipboardCheck className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
              <span>নতুন শিক্ষাক্রম ৪ ক্ষেত্র ({activeSchema.shortName}):</span>
            </span>
            {activeSchema.caParts.map((p) => (
              <span key={p.key} className="tabular-nums">
                <strong>{p.code}</strong> {p.label.split('(')[0].trim()} ({toBanglaDigit(p.max)})
              </span>
            ))}
          </div>
          <span className="text-emerald-800 font-semibold">
            সরাসরি নম্বর লিখুন অথবা ডানের পারদর্শিতার সূচকে (A/B/C/D) ক্লিক করুন — স্বয়ংক্রিয় সেভ হবে
          </span>
        </div>
      </div>

      {/* Printable Continuous Assessment Register */}
      <div
        ref={sheetRef}
        className="relative overflow-hidden print-only-sheet rounded-2xl bg-white border border-slate-200 p-5 sm:p-7 text-slate-900"
      >
        <OfficialWatermark opacityClass="opacity-[0.04]" />

        <div className="relative z-10">
          <OfficialA4Letterhead
            schoolName={profile.school}
            addressLine={`${profile.villagePost ? profile.villagePost + ', ' : ''}${profile.upazila}, ${profile.district}`}
            documentTitle={`ধারাবাহিক মূল্যায়ন রেজিস্টার ও পারদর্শিতার সূচক (PI) — ${activeSchema.name}`}
            subtitle={`শ্রেণি: ${classLevel} · প্রান্তিক: ${term} · ধারাবাহিক পূর্ণমান: ${toBanglaDigit(
              activeSchema.caMax
            )} · ${
              activeSchema.saMax === 0
                ? '১০০% ধারাবাহিক (লিখিত পরীক্ষা নেই)'
                : `সামষ্টিক: ${toBanglaDigit(activeSchema.saMax)}`
            }`}
            compact
          />

          {enrichedRows.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <FileSpreadsheet className="h-8 w-8 text-slate-300 mx-auto" aria-hidden="true" />
              <p className="text-sm text-slate-500">
                {rows.length === 0
                  ? 'এই শ্রেণি ও প্রান্তিকে এখনো কোনো শিক্ষার্থী যোগ করা হয়নি। উপরের ফরম থেকে শিক্ষার্থী যোগ করুন।'
                  : 'অনুসন্ধান বা ফিল্টারে কোনো শিক্ষার্থী পাওয়া যায়নি।'}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-slate-400 text-[11px] min-w-[1040px] tabular-nums">
                <thead>
                  <tr className="bg-slate-100 text-slate-900">
                    {!isConsolidatedMode && (
                      <th className="no-print border border-slate-400 p-1.5 w-8 text-center">
                        <input
                          type="checkbox"
                          checked={allVisibleSelected}
                          onChange={toggleSelectAll}
                          aria-label="সব শিক্ষার্থী নির্বাচন করুন"
                          className="h-3.5 w-3.5 rounded border-slate-400 text-emerald-700"
                        />
                      </th>
                    )}
                    <th className="border border-slate-400 p-1.5 w-12">রোল</th>
                    <th className="border border-slate-400 p-1.5 text-left min-w-[140px]">
                      শিক্ষার্থীর নাম
                    </th>
                    {activeSchema.caParts.map((part) => (
                      <th key={part.key} className="border border-slate-400 p-1.5 text-center w-24">
                        <span className="block font-bold">{part.code}</span>
                        <span className="block text-[9px] font-medium text-slate-600 leading-tight mt-0.5">
                          {part.label.split('(')[0].trim()}
                        </span>
                        <span className="block text-[9px] font-bold text-emerald-800 mt-0.5">
                          (সর্বোচ্চ {toBanglaDigit(part.max)})
                        </span>
                      </th>
                    ))}
                    <th className="border border-slate-400 p-1.5 w-24">
                      <span className="block font-bold">মোট ধারাবাহিক</span>
                      <span className="block text-[9px] font-normal text-slate-600">
                        (পূর্ণমান {toBanglaDigit(activeSchema.caMax)})
                      </span>
                    </th>
                    <th className="border border-slate-400 p-1.5 min-w-[205px]">
                      <span className="block font-bold">পারদর্শিতার সূচক (PI)</span>
                      <span className="block text-[9px] font-normal text-slate-600">
                        ▲ অনন্য · ● অগ্রগামী · ■ সন্তোষজনক · ◆ সহায়তা
                      </span>
                    </th>
                    {showQualitiesInline && (
                      <th className="border border-slate-400 p-1.5 min-w-[165px]">
                        গুণাবলি (সক্রিয়তা / শৃঙ্খলা / আচরণ)
                      </th>
                    )}
                    <th className="border border-slate-400 p-1.5 min-w-[155px] text-left">
                      শিক্ষকের পর্যবেক্ষণ ও মন্তব্য
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {enrichedRows.map(({ record, detail, pi, pct }) => {
                    const bd = detail.caBreakdown || {};
                    const qualities = record.personalQualities || {
                      activity: 'ক' as QualityRating,
                      discipline: 'ক' as QualityRating,
                      behavior: 'ক' as QualityRating,
                    };
                    return (
                      <tr key={record.id} className="hover:bg-slate-50/75">
                        {!isConsolidatedMode && (
                          <td className="no-print border border-slate-400 p-1.5 text-center">
                            <input
                              type="checkbox"
                              checked={Boolean(selectedIds[record.id])}
                              onChange={(e) =>
                                setSelectedIds((prev) => ({
                                  ...prev,
                                  [record.id]: e.target.checked,
                                }))
                              }
                              aria-label={`${record.studentName} নির্বাচন`}
                              className="h-3.5 w-3.5 rounded border-slate-400 text-emerald-700"
                            />
                          </td>
                        )}
                        <td className="border border-slate-400 p-1.5 text-center font-bold">
                          {toBanglaDigit(record.roll)}
                        </td>
                        <td className="border border-slate-400 p-1.5 text-left">
                          <div className="flex items-center justify-between gap-1">
                            <span className="font-semibold text-slate-900">
                              {record.studentName}
                            </span>
                            {!isConsolidatedMode && (
                              <button
                                type="button"
                                onClick={() => onOpenDetailedModal(record, activeSchema.name)}
                                title="সামষ্টিক ও বিস্তারিত ফরম খুলুন"
                                className="no-print rounded px-1.5 py-0.5 text-[10px] font-semibold text-emerald-800 hover:bg-emerald-50 whitespace-nowrap"
                              >
                                সব বিষয়
                              </button>
                            )}
                          </div>
                          {record.isSpecialNeeds && (
                            <span className="block text-[9px] font-semibold text-indigo-800">
                              বিশেষ চাহিদাসম্পন্ন (৩৩%)
                            </span>
                          )}
                        </td>

                        {activeSchema.caParts.map((part) => {
                          const val = bd[part.key] ?? 0;
                          return (
                            <td key={part.key} className="border border-slate-400 p-1 text-center">
                              {isConsolidatedMode ? (
                                <span className="font-bold text-slate-900">
                                  {toBanglaDigit(val)}
                                </span>
                              ) : (
                                <>
                                  <input
                                    type="number"
                                    inputMode="numeric"
                                    min={0}
                                    max={part.max}
                                    value={val}
                                    onFocus={(e) => e.target.select()}
                                    onChange={(e) =>
                                      onUpdateCaPart(
                                        record.id,
                                        activeSchema,
                                        part.key,
                                        Number(e.target.value)
                                      )
                                    }
                                    aria-label={`${record.studentName} ${part.label}`}
                                    className="no-print w-14 h-8 rounded-lg border border-slate-300 bg-white px-1.5 text-center text-xs font-bold text-slate-900 focus:border-emerald-700 focus:ring-2 focus:ring-emerald-200 focus:outline-none"
                                  />
                                  <span className="hidden print:inline font-bold">
                                    {toBanglaDigit(val)}
                                  </span>
                                </>
                              )}
                            </td>
                          );
                        })}

                        <td className="border border-slate-400 p-1.5 text-center">
                          <span className="block text-xs font-extrabold text-slate-950">
                            {toBanglaDigit(detail.continuousMarks)} /{' '}
                            {toBanglaDigit(activeSchema.caMax)}
                          </span>
                          <span className="block text-[10px] text-slate-600">
                            {toBanglaDigit(pct)}%
                          </span>
                        </td>

                        <td className="border border-slate-400 p-1.5 text-center">
                          <div className="no-print grid grid-cols-4 gap-1">
                            {PI_LEVEL_SPECS.map((spec) => {
                              const isCurrent = pi.key === spec.key;
                              return (
                                <button
                                  key={spec.key}
                                  type="button"
                                  disabled={isConsolidatedMode}
                                  title={spec.title}
                                  onClick={() =>
                                    onApplyPiLevel([record.id], activeSchema, spec)
                                  }
                                  className={`h-7 rounded-md border text-[10px] font-bold transition-colors flex items-center justify-center gap-0.5 disabled:opacity-60 ${
                                    isCurrent
                                      ? spec.activeClass
                                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                                  }`}
                                >
                                  <span aria-hidden="true">{spec.indicatorSymbol}</span>
                                  <span>{spec.key}</span>
                                </button>
                              );
                            })}
                          </div>
                          <div
                            className={`mt-1 inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-[10px] font-semibold ${pi.badgeClass}`}
                          >
                            {pi.key === 'D' ? (
                              <AlertCircle className="h-3 w-3 shrink-0" aria-hidden="true" />
                            ) : pi.key === 'A' ? (
                              <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                            ) : (
                              <TrendingUp className="h-3 w-3 shrink-0" aria-hidden="true" />
                            )}
                            <span>{pi.shortLabel}</span>
                          </div>
                        </td>

                        {showQualitiesInline && (
                          <td className="border border-slate-400 p-1 text-center">
                            {isConsolidatedMode ? (
                              <span className="text-[11px] font-semibold text-slate-800">
                                {qualities.activity} / {qualities.discipline} / {qualities.behavior}
                              </span>
                            ) : (
                              <>
                                <div className="no-print grid grid-cols-3 gap-1">
                                  {(['activity', 'discipline', 'behavior'] as const).map((qKey) => (
                                    <select
                                      key={qKey}
                                      value={qualities[qKey]}
                                      onChange={(e) =>
                                        onUpdateQuality(
                                          record.id,
                                          qKey,
                                          e.target.value as QualityRating
                                        )
                                      }
                                      aria-label={`${record.studentName} ${qKey}`}
                                      className="h-7 rounded border border-slate-200 bg-slate-50 px-1 text-[10px] font-bold text-slate-800"
                                    >
                                      <option value="ক">ক</option>
                                      <option value="খ">খ</option>
                                      <option value="গ">গ</option>
                                    </select>
                                  ))}
                                </div>
                                <span className="hidden print:inline text-[11px] font-semibold">
                                  {qualities.activity} · {qualities.discipline} · {qualities.behavior}
                                </span>
                              </>
                            )}
                          </td>
                        )}

                        <td className="border border-slate-400 p-1 text-left">
                          {isConsolidatedMode ? (
                            <span className="text-[10px] text-slate-700">
                              {detail.piRemark || pi.remark}
                            </span>
                          ) : (
                            <>
                              <input
                                type="text"
                                value={detail.piRemark ?? ''}
                                onChange={(e) =>
                                  onUpdateRemark(record.id, activeSchema, e.target.value)
                                }
                                placeholder={pi.remark}
                                className="no-print w-full h-8 rounded-lg border border-slate-200 bg-white px-2 text-[11px] text-slate-800 focus:border-emerald-700 focus:outline-none"
                              />
                              <span className="hidden print:inline text-[10px] text-slate-800">
                                {detail.piRemark || pi.remark}
                              </span>
                            </>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          <div className="mt-8 pt-4 flex items-end justify-between text-xs text-slate-700">
            <div className="text-center">
              <p className="font-medium text-slate-500 mb-6">
                তারিখ: {getFormattedBanglaDate()}
              </p>
              <p className="border-t border-slate-600 pt-1 px-4">শ্রেণি শিক্ষকের স্বাক্ষর</p>
            </div>
            <div className="text-center text-[10px] text-slate-500 hidden sm:block">
              <span className="inline-flex items-center gap-1">
                <Check className="h-3 w-3 text-emerald-700" aria-hidden="true" />
                গুণাবলি: ক = উত্তম, খ = সন্তোষজনক, গ = উন্নতি প্রয়োজন
              </span>
            </div>
            <div className="text-center">
              <p className="border-t border-slate-600 pt-1 px-5 font-semibold">
                প্রধান শিক্ষকের স্বাক্ষর ও সিল
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
