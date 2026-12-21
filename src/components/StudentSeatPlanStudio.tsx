import React, { useMemo, useState } from 'react';
import {
  CheckSquare,
  ClipboardList,
  FileDown,
  FileText,
  Grid2x2,
  LayoutGrid,
  Loader2,
  Printer,
  Square,
  Tag,
} from 'lucide-react';
import { OfficialA4Letterhead, OfficialWatermark } from './OfficialEmblems';
import { Student, TeacherProfile } from '../types';
import { toBanglaDigit } from '../utils/bangla';
import {
  chunkArray,
  EXAM_TITLE_PRESETS,
  GeneratedSeatPlan,
  SeatArrangementMode,
} from '../utils/examPrintHelpers';

export type SeatPlanViewType = 'bench_map' | 'desk_stickers' | 'notice_summary';

export interface SeatPlanConfig {
  scope: 'all' | 'filtered' | 'selected';
  mode: SeatArrangementMode;
  seatsPerBench: 1 | 2;
  benchesPerRoom: number;
  roomStartNumber: number;
  roomPrefix: string;
}

interface StudentSeatPlanStudioProps {
  students: Student[];
  filteredStudents: Student[];
  selectedClass: string;
  profile: TeacherProfile;
  sheetRef: React.RefObject<HTMLDivElement | null>;
  selectedIds: string[];
  onChangeSelectedIds: (ids: string[]) => void;
  config: SeatPlanConfig;
  onChangeConfig: (next: SeatPlanConfig) => void;
  seatPlan: GeneratedSeatPlan;
  examTitle: string;
  onChangeExamTitle: (title: string) => void;
  onPrint: () => void;
  onExportPdf: () => void;
  exportingPdf: boolean;
  onExportWord?: () => void;
  exportingWord?: boolean;
}

const CLASS_BADGE_COLORS: Record<string, string> = {
  'প্রাক-প্রাথমিক': 'bg-purple-50 border-purple-300 text-purple-900',
  'প্রথম শ্রেণি': 'bg-sky-50 border-sky-300 text-sky-900',
  'দ্বিতীয় শ্রেণি': 'bg-teal-50 border-teal-300 text-teal-900',
  'তৃতীয় শ্রেণি': 'bg-amber-50 border-amber-300 text-amber-950',
  'চতুর্থ শ্রেণি': 'bg-indigo-50 border-indigo-300 text-indigo-900',
  'পঞ্চম শ্রেণি': 'bg-emerald-50 border-emerald-300 text-emerald-950',
};

export const StudentSeatPlanStudio: React.FC<StudentSeatPlanStudioProps> = ({
  students,
  filteredStudents,
  selectedClass,
  profile,
  sheetRef,
  selectedIds,
  onChangeSelectedIds,
  config,
  onChangeConfig,
  seatPlan,
  examTitle,
  onChangeExamTitle,
  onPrint,
  onExportPdf,
  exportingPdf,
  onExportWord,
  exportingWord = false,
}) => {
  const schoolName = profile.school || 'সরকারি প্রাথমিক বিদ্যালয়';
  const schoolAddress = `${profile.villagePost ? profile.villagePost + ', ' : ''}${
    profile.upazila || ''
  }, ${profile.district || ''}`.replace(/^,\s*|,\s*$/g, '');

  const [viewType, setViewType] = useState<SeatPlanViewType>('bench_map');
  const [benchColumns, setBenchColumns] = useState<2 | 3>(2);
  const [examScheduleLabel, setExamScheduleLabel] = useState('সকাল ১০:০০ টা হতে');
  const [showPicker, setShowPicker] = useState(false);

  const stickerPages = useMemo(
    () => chunkArray(seatPlan.allAssignments, 15),
    [seatPlan.allAssignments]
  );

  const toggleSelect = (id: string) => {
    if (selectedIds.includes(id)) {
      onChangeSelectedIds(selectedIds.filter((x) => x !== id));
    } else {
      onChangeSelectedIds([...selectedIds, id]);
    }
  };

  return (
    <div className="space-y-4">
      {/* Studio Controls */}
      <div className="no-print rounded-2xl bg-white border border-stone-200 p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="h-10 w-10 rounded-xl bg-emerald-950 text-white flex items-center justify-center shrink-0">
              <LayoutGrid className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-slate-900">
                পরীক্ষার সিট প্ল্যান ও বেঞ্চ স্টিকার স্টুডিও (Seat Plan · A4)
              </h2>
              <p className="text-xs text-slate-500">
                মিশ্র-শ্রেণি বা রোল ক্রমানুসারে কক্ষভিত্তিক বেঞ্চ ডায়াগ্রাম, বেঞ্চে লাগানোর স্টিকার ও নোটিশ বোর্ড তালিকা প্রিন্ট করুন
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {onExportWord && (
              <button
                type="button"
                disabled={seatPlan.totalStudents === 0 || exportingWord}
                onClick={onExportWord}
                className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-sky-200 bg-sky-50 px-3.5 text-xs font-semibold text-sky-900 hover:bg-sky-100 disabled:opacity-50 whitespace-nowrap shrink-0"
              >
                {exportingWord ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <FileText className="h-4 w-4 text-sky-700" />
                )}
                <span>{exportingWord ? 'Word তৈরি হচ্ছে...' : 'Word (.docx)'}</span>
              </button>
            )}
            <button
              type="button"
              disabled={seatPlan.totalStudents === 0 || exportingPdf}
              onClick={onExportPdf}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              {exportingPdf ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <FileDown className="h-4 w-4 text-emerald-700" />
              )}
              <span>PDF সংরক্ষণ</span>
            </button>
            <button
              type="button"
              disabled={seatPlan.totalStudents === 0}
              onClick={onPrint}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-emerald-900 px-4 text-xs font-semibold text-white hover:bg-emerald-950 disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              <Printer className="h-4 w-4" />
              <span>সিট প্ল্যান প্রিন্ট ({toBanglaDigit(seatPlan.rooms.length)} কক্ষ)</span>
            </button>
          </div>
        </div>

        {/* Document Type Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex flex-wrap rounded-xl bg-slate-100 p-1 gap-1">
            <button
              type="button"
              onClick={() => setViewType('bench_map')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                viewType === 'bench_map'
                  ? 'bg-white text-emerald-950 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Grid2x2 className="h-3.5 w-3.5" />
              <span>কক্ষভিত্তিক বেঞ্চ ডায়াগ্রাম</span>
            </button>
            <button
              type="button"
              onClick={() => setViewType('desk_stickers')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                viewType === 'desk_stickers'
                  ? 'bg-white text-emerald-950 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Tag className="h-3.5 w-3.5" />
              <span>বেঞ্চ স্টিকার (কাটিং শিট)</span>
            </button>
            <button
              type="button"
              onClick={() => setViewType('notice_summary')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                viewType === 'notice_summary'
                  ? 'bg-white text-emerald-950 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ClipboardList className="h-3.5 w-3.5" />
              <span>কক্ষ ও রোল সারসংক্ষেপ (নোটিশ)</span>
            </button>
          </div>

          <div className="text-xs font-semibold text-emerald-900 tabular-nums">
            মোট পরীক্ষার্থী: {toBanglaDigit(seatPlan.totalStudents)} জন · মোট বেঞ্চ:{' '}
            {toBanglaDigit(seatPlan.totalBenches)}টি · কক্ষ:{' '}
            {toBanglaDigit(seatPlan.rooms.length)}টি
          </div>
        </div>

        {/* Seating Arrangement Settings */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5 text-xs">
          <div className="lg:col-span-2">
            <label className="block font-semibold text-slate-600 mb-1">পরীক্ষার নাম</label>
            <input
              type="text"
              list="seat-exam-presets"
              value={examTitle}
              onChange={(e) => onChangeExamTitle(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold"
            />
            <datalist id="seat-exam-presets">
              {EXAM_TITLE_PRESETS.map((p) => (
                <option key={p} value={p} />
              ))}
            </datalist>
          </div>

          <div>
            <label className="block font-semibold text-slate-600 mb-1">শিক্ষার্থী পরিসর</label>
            <select
              value={config.scope}
              onChange={(e) =>
                onChangeConfig({
                  ...config,
                  scope: e.target.value as SeatPlanConfig['scope'],
                })
              }
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-semibold"
            >
              <option value="all">সকল শ্রেণি ({toBanglaDigit(students.length)})</option>
              <option value="filtered">
                {selectedClass} ({toBanglaDigit(filteredStudents.length)})
              </option>
              <option value="selected">বাছাইকৃত ({toBanglaDigit(selectedIds.length)})</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-600 mb-1">বসার ধরন</label>
            <select
              value={config.mode}
              onChange={(e) =>
                onChangeConfig({
                  ...config,
                  mode: e.target.value as SeatArrangementMode,
                })
              }
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-semibold"
            >
              <option value="mixed_pair">মিশ্র শ্রেণি পাশাপাশি (প্রস্তাবিত)</option>
              <option value="sequential">শ্রেণি ও রোল ক্রম অনুযায়ী</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-600 mb-1">প্রতি বেঞ্চে আসন</label>
            <select
              value={config.seatsPerBench}
              onChange={(e) =>
                onChangeConfig({
                  ...config,
                  seatsPerBench: Number(e.target.value) === 1 ? 1 : 2,
                })
              }
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-semibold"
            >
              <option value={2}>২ জন (বাম ও ডান)</option>
              <option value={1}>১ জন (একক বেঞ্চ)</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-600 mb-1">প্রতি কক্ষে বেঞ্চ</label>
            <select
              value={config.benchesPerRoom}
              onChange={(e) =>
                onChangeConfig({
                  ...config,
                  benchesPerRoom: Number(e.target.value),
                })
              }
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-semibold tabular-nums"
            >
              {[8, 10, 12, 15, 18, 20, 24, 30].map((num) => (
                <option key={num} value={num}>
                  {toBanglaDigit(num)}টি বেঞ্চ ({toBanglaDigit(num * config.seatsPerBench)} আসন)
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 text-xs">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-slate-600">কক্ষের নাম:</span>
              <input
                type="text"
                value={config.roomPrefix}
                onChange={(e) => onChangeConfig({ ...config, roomPrefix: e.target.value })}
                className="w-24 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-xs"
              />
            </div>

            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-slate-600">শুরু নং:</span>
              <input
                type="number"
                min={1}
                max={999}
                value={config.roomStartNumber}
                onChange={(e) =>
                  onChangeConfig({
                    ...config,
                    roomStartNumber: Math.max(1, Number(e.target.value) || 1),
                  })
                }
                className="w-16 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-xs tabular-nums"
              />
            </div>

            {viewType === 'bench_map' && (
              <div className="flex items-center gap-1.5">
                <span className="font-semibold text-slate-600">বেঞ্চের সারি:</span>
                <select
                  value={benchColumns}
                  onChange={(e) => setBenchColumns(Number(e.target.value) === 3 ? 3 : 2)}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-xs"
                >
                  <option value={2}>২ সারি (বাম-ডান)</option>
                  <option value={3}>৩ সারি</option>
                </select>
              </div>
            )}

            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-slate-600">সময়:</span>
              <input
                type="text"
                value={examScheduleLabel}
                onChange={(e) => setExamScheduleLabel(e.target.value)}
                className="w-36 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-xs"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowPicker((v) => !v)}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            <CheckSquare className="h-3.5 w-3.5 text-emerald-700" />
            <span>{showPicker ? 'বাছাই প্যানেল লুকান' : 'নির্দিষ্ট শিক্ষার্থী বাছাই'}</span>
          </button>
        </div>

        {showPicker && (
          <div className="pt-3 border-t border-slate-100 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-slate-700">
                সিট প্ল্যানে নির্দিষ্ট শিক্ষার্থীদের অন্তর্ভুক্ত করতে টিক দিন:
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onChangeSelectedIds(filteredStudents.map((s) => s.id));
                    onChangeConfig({ ...config, scope: 'selected' });
                  }}
                  className="text-emerald-800 font-semibold hover:underline"
                >
                  বর্তমান শ্রেণি সব নির্বাচন
                </button>
                {selectedIds.length > 0 && (
                  <button
                    type="button"
                    onClick={() => onChangeSelectedIds([])}
                    className="text-slate-500 hover:text-slate-800"
                  >
                    নির্বাচন মুছুন
                  </button>
                )}
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-52 overflow-y-auto pr-1">
              {filteredStudents.map((st) => {
                const isPicked = selectedIds.includes(st.id);
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => {
                      toggleSelect(st.id);
                      onChangeConfig({ ...config, scope: 'selected' });
                    }}
                    className={`flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs text-left ${
                      isPicked
                        ? 'border-emerald-400 bg-emerald-50/70'
                        : 'border-stone-200 bg-stone-50/60'
                    }`}
                  >
                    {isPicked ? (
                      <CheckSquare className="h-4 w-4 text-emerald-700 shrink-0" />
                    ) : (
                      <Square className="h-4 w-4 text-slate-400 shrink-0" />
                    )}
                    <span className="font-bold text-slate-700 tabular-nums shrink-0">
                      {toBanglaDigit(st.roll)}.
                    </span>
                    <span className="font-semibold text-slate-900 truncate flex-1">{st.name}</span>
                    <span className="text-[10px] text-slate-500 shrink-0">{st.classLevel}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Printable Output Container */}
      <div
        ref={sheetRef}
        className="print-only-sheet preserve-card-scale rounded-2xl bg-white border border-stone-200 p-4 sm:p-6 shadow-xs space-y-6"
      >
        {seatPlan.totalStudents === 0 ? (
          <div className="py-14 text-center text-sm text-slate-500">
            সিট প্ল্যান তৈরি করার জন্য শিক্ষার্থী রেজিস্টারে শিক্ষার্থী যোগ করুন অথবা পরিসর পরিবর্তন করুন।
          </div>
        ) : viewType === 'bench_map' ? (
          /* 1. ROOM-BY-ROOM VISUAL BENCH DIAGRAM */
          seatPlan.rooms.map((room, roomIdx) => {
            const isLastRoom = roomIdx === seatPlan.rooms.length - 1;
            return (
              <div
                key={`room-${room.roomNo}`}
                data-a4-page="true"
                className={`relative overflow-hidden ${
                  !isLastRoom
                    ? 'print:break-after-page pb-6 border-b-2 border-dashed border-slate-300 print:border-none print:pb-0'
                    : ''
                }`}
              >
                <OfficialWatermark opacityClass="opacity-[0.04]" />

                <div className="relative z-10 space-y-3">
                  <OfficialA4Letterhead
                    schoolName={schoolName}
                    addressLine={schoolAddress}
                    documentTitle={`পরীক্ষার আসন বিন্যাস (সিট প্ল্যান) — ${room.roomTitle}`}
                    subtitle={`${examTitle} · সময়: ${examScheduleLabel} · মোট পরীক্ষার্থী: ${toBanglaDigit(
                      room.totalStudents
                    )} জন (${toBanglaDigit(room.benches.length)} বেঞ্চ)`}
                    compact
                  />

                  {/* Room Class Distribution Strip */}
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50/70 px-3 py-2 text-xs">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-extrabold text-emerald-950">কক্ষে অবস্থানরত শ্রেণি:</span>
                      {room.classSummaries.map((cs) => (
                        <span
                          key={cs.classLevel}
                          className="rounded-lg border border-emerald-300 bg-white px-2.5 py-0.5 text-[11px] font-bold text-slate-800 tabular-nums"
                        >
                          {cs.classLevel}: {cs.rollRange} ({toBanglaDigit(cs.count)} জন)
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Invigilator Front Desk Indicator */}
                  <div className="rounded-lg border border-slate-800 bg-slate-900 text-white text-center py-1.5 text-xs font-bold tracking-wide">
                    ব্ল্যাকবোর্ড / হোয়াইটবোর্ড ও কক্ষ পরিদর্শকের আসন (সামনের দিক)
                  </div>

                  {/* Bench Matrix */}
                  <div
                    className={`grid gap-2.5 ${
                      benchColumns === 3
                        ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 print:grid-cols-3'
                        : 'grid-cols-1 sm:grid-cols-2 print:grid-cols-2'
                    }`}
                  >
                    {room.benches.map((bench) => (
                      <div
                        key={`bench-${room.roomNo}-${bench.benchNo}`}
                        style={{ breakInside: 'avoid', pageBreakInside: 'avoid' }}
                        className="rounded-xl border-2 border-slate-700 bg-white overflow-hidden"
                      >
                        <div className="bg-slate-100 border-b border-slate-300 px-2.5 py-1 flex items-center justify-between text-[11px] font-extrabold text-slate-800 tabular-nums">
                          <span>বেঞ্চ নং: {toBanglaDigit(String(bench.benchNo).padStart(2, '0'))}</span>
                          <span className="text-[10px] font-semibold text-slate-500">
                            {room.roomTitle}
                          </span>
                        </div>

                        <div
                          className={`grid ${
                            config.seatsPerBench === 2 ? 'grid-cols-2 divide-x divide-slate-300' : 'grid-cols-1'
                          }`}
                        >
                          {bench.seats.map((seat) => {
                            const clsStyle =
                              CLASS_BADGE_COLORS[seat.student.classLevel] ||
                              'bg-slate-50 border-slate-300 text-slate-900';
                            return (
                              <div
                                key={seat.student.id}
                                className="p-2 flex flex-col justify-between min-h-[64px]"
                              >
                                <div className="flex items-center justify-between gap-1 mb-1">
                                  <span className="text-[9.5px] font-semibold text-slate-500">
                                    {seat.seatLabel}
                                  </span>
                                  <span
                                    className={`rounded border px-1.5 py-0.2 text-[9.5px] font-bold ${clsStyle}`}
                                  >
                                    {seat.student.classLevel}
                                  </span>
                                </div>
                                <div className="flex items-baseline gap-1.5">
                                  <span className="rounded bg-slate-900 text-white px-1.5 py-0.5 text-xs font-black tabular-nums shrink-0">
                                    {toBanglaDigit(seat.student.roll || '—')}
                                  </span>
                                  <span className="text-xs font-bold text-slate-950 truncate">
                                    {seat.student.name}
                                  </span>
                                </div>
                              </div>
                            );
                          })}
                          {config.seatsPerBench === 2 && bench.seats.length === 1 && (
                            <div className="p-2 flex items-center justify-center text-[10px] text-slate-400 italic bg-slate-50/50">
                              খালি আসন
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Signature Footer */}
                  <div className="pt-8 flex items-end justify-between gap-4 text-xs font-semibold text-slate-800">
                    <div className="text-center">
                      <p className="border-t border-slate-700 pt-1 px-4">
                        হল সুপার / কক্ষ পরিদর্শকের স্বাক্ষর
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="border-t border-slate-700 pt-1 px-5">
                        প্রধান শিক্ষকের স্বাক্ষর ও সিল
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        ) : viewType === 'desk_stickers' ? (
          /* 2. CUTTABLE DESK / BENCH STICKERS (15 per A4 Page) */
          stickerPages.map((pageStickers, pageIdx) => {
            const isLast = pageIdx === stickerPages.length - 1;
            return (
              <div
                key={`sticker-page-${pageIdx}`}
                data-a4-page="true"
                className={`${
                  !isLast
                    ? 'print:break-after-page pb-4 border-b-2 border-dotted border-slate-200 print:border-none print:pb-0'
                    : ''
                }`}
              >
                <div className="flex items-center justify-between border-b border-slate-300 pb-1.5 mb-3 text-[11px] text-slate-700">
                  <span className="font-extrabold text-slate-950">
                    {schoolName} — পরীক্ষার বেঞ্চ স্টিকার ({examTitle})
                  </span>
                  <span className="tabular-nums">
                    পৃষ্ঠা {toBanglaDigit(pageIdx + 1)} / {toBanglaDigit(stickerPages.length)} · ১৫টি স্টিকার/পাতা
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 print:grid-cols-3 gap-2.5">
                  {pageStickers.map((seat) => (
                    <div
                      key={`sticker-${seat.student.id}`}
                      style={{ breakInside: 'avoid', pageBreakInside: 'avoid' }}
                      className="rounded-lg border-2 border-dashed border-slate-600 bg-white p-2.5 flex flex-col justify-between min-h-[44mm]"
                    >
                      <div className="flex items-center justify-between gap-1 border-b border-slate-200 pb-1 text-[9.5px] font-bold text-slate-600">
                        <span className="truncate">{seat.roomTitle}</span>
                        <span className="shrink-0 text-emerald-900 tabular-nums">
                          বেঞ্চ {toBanglaDigit(String(seat.benchNo).padStart(2, '0'))} ({seat.seatLabel})
                        </span>
                      </div>

                      <div className="my-1.5 flex items-center justify-between gap-2">
                        <div>
                          <p className="text-[10px] font-bold text-slate-600">
                            {seat.student.classLevel}
                          </p>
                          <p className="text-xs font-extrabold text-slate-950 line-clamp-2 leading-tight mt-0.5">
                            {seat.student.name}
                          </p>
                        </div>
                        <div className="rounded-lg border-2 border-slate-900 bg-slate-900 text-white px-2.5 py-1 text-center shrink-0 tabular-nums">
                          <span className="block text-[8px] font-semibold text-emerald-200 leading-none">
                            রোল
                          </span>
                          <span className="text-base font-black leading-tight">
                            {toBanglaDigit(seat.student.roll || '—')}
                          </span>
                        </div>
                      </div>

                      <div className="border-t border-slate-200 pt-1 flex items-center justify-between text-[8.5px] text-slate-500">
                        <span className="truncate">{schoolName}</span>
                        <span className="shrink-0 font-semibold text-slate-700">{examTitle}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })
        ) : (
          /* 3. NOTICE BOARD & ROOM DOOR SUMMARY SHEET */
          <div className="relative overflow-hidden">
            <OfficialWatermark opacityClass="opacity-[0.04]" />

            <div className="relative z-10 space-y-4">
              <OfficialA4Letterhead
                schoolName={schoolName}
                addressLine={schoolAddress}
                documentTitle={`কক্ষভিত্তিক আসন বিন্যাস সারসংক্ষেপ — ${examTitle}`}
                subtitle={`সময়: ${examScheduleLabel} · মোট কক্ষ: ${toBanglaDigit(
                  seatPlan.rooms.length
                )}টি · মোট পরীক্ষার্থী: ${toBanglaDigit(seatPlan.totalStudents)} জন`}
                compact
              />

              <table className="w-full border-collapse border border-slate-800 text-xs sm:text-sm tabular-nums">
                <thead>
                  <tr className="bg-emerald-950 text-white">
                    <th className="border border-slate-700 px-3 py-2 text-center w-28">কক্ষ নং</th>
                    <th className="border border-slate-700 px-3 py-2 text-left">
                      শ্রেণি ও রোল নম্বর বিন্যাস
                    </th>
                    <th className="border border-slate-700 px-3 py-2 text-center w-24">বেঞ্চ</th>
                    <th className="border border-slate-700 px-3 py-2 text-center w-28">
                      মোট পরীক্ষার্থী
                    </th>
                    <th className="border border-slate-700 px-3 py-2 text-center w-40">
                      দায়িত্বপ্রাপ্ত পরিদর্শক
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {seatPlan.rooms.map((room) => (
                    <tr key={`sum-${room.roomNo}`} className="hover:bg-slate-50">
                      <td className="border border-slate-400 px-3 py-2.5 text-center font-extrabold text-slate-950">
                        {room.roomTitle}
                      </td>
                      <td className="border border-slate-400 px-3 py-2.5">
                        <div className="flex flex-wrap gap-1.5">
                          {room.classSummaries.map((cs) => (
                            <span
                              key={cs.classLevel}
                              className="inline-block rounded border border-slate-300 bg-slate-50 px-2 py-0.5 text-xs font-semibold text-slate-900"
                            >
                              {cs.classLevel}: {cs.rollRange} ({toBanglaDigit(cs.count)} জন)
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="border border-slate-400 px-3 py-2.5 text-center font-semibold">
                        {toBanglaDigit(room.benches.length)}টি
                      </td>
                      <td className="border border-slate-400 px-3 py-2.5 text-center font-bold text-emerald-900">
                        {toBanglaDigit(room.totalStudents)} জন
                      </td>
                      <td className="border border-slate-400 px-3 py-2.5 text-center text-slate-400">
                        ____________________
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="bg-slate-100 font-extrabold text-slate-950">
                    <td colSpan={2} className="border border-slate-400 px-3 py-2 text-right">
                      সর্বমোট হিসাব:
                    </td>
                    <td className="border border-slate-400 px-3 py-2 text-center">
                      {toBanglaDigit(seatPlan.totalBenches)}টি
                    </td>
                    <td className="border border-slate-400 px-3 py-2 text-center">
                      {toBanglaDigit(seatPlan.totalStudents)} জন
                    </td>
                    <td className="border border-slate-400 px-3 py-2" />
                  </tr>
                </tfoot>
              </table>

              <div className="pt-10 flex items-end justify-between text-xs font-semibold text-slate-800">
                <p className="border-t border-slate-700 pt-1 px-4">পরীক্ষা পরিচালনা কমিটি</p>
                <p className="border-t border-slate-700 pt-1 px-5">প্রধান শিক্ষকের স্বাক্ষর ও সিল</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
