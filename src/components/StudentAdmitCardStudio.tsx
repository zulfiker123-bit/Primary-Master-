import React, { useMemo, useState } from 'react';
import {
  CalendarClock,
  Camera,
  CheckSquare,
  FileCheck2,
  FileDown,
  FileText,
  Loader2,
  Plus,
  Printer,
  RotateCcw,
  Scissors,
  SlidersHorizontal,
  Square,
  Trash2,
  User,
} from 'lucide-react';
import { DPE_LOGO_SRC, GOVT_MONOGRAM_SRC } from './OfficialEmblems';
import { Student, TeacherProfile } from '../types';
import { getFormattedBanglaDate, toBanglaDigit } from '../utils/bangla';
import {
  chunkArray,
  ClassExamScheduleConfig,
  ClassRoutineGroupKey,
  EXAM_TITLE_PRESETS,
  ExamRoutineEntry,
  getDefaultClassSchedules2026,
  getScheduleForClass,
  resizePhotoToDataUrl,
  SeatPlanAssignment,
  sortStudentsForExam,
} from '../utils/examPrintHelpers';

export type AdmitThemeKey = 'emerald' | 'navy' | 'monochrome';
export type AdmitCardsPerPage = 2 | 3 | 4 | 5;

export interface AdmitFieldVisibility {
  showMonogramLogo: boolean;
  showSchoolAddress: boolean;
  showPhoto: boolean;
  showFatherName: boolean;
  showMotherName: boolean;
  showDob: boolean;
  showGuardianPhone: boolean;
  showCenterName: boolean;
  showSeatInfo: boolean;
  showVillage: boolean;
  showRoutine: boolean;
  showInstructions: boolean;
  showClassTeacherSign: boolean;
  showHeadTeacherSign: boolean;
  showIssueDate: boolean;
}

const DEFAULT_FIELDS_STANDARD: AdmitFieldVisibility = {
  showMonogramLogo: true,
  showSchoolAddress: true,
  showPhoto: true,
  showFatherName: true,
  showMotherName: true,
  showDob: true,
  showGuardianPhone: false,
  showCenterName: true,
  showSeatInfo: true,
  showVillage: false,
  showRoutine: true,
  showInstructions: true,
  showClassTeacherSign: true,
  showHeadTeacherSign: true,
  showIssueDate: true,
};

const PRESET_FIELDS_ALL: AdmitFieldVisibility = {
  showMonogramLogo: true,
  showSchoolAddress: true,
  showPhoto: true,
  showFatherName: true,
  showMotherName: true,
  showDob: true,
  showGuardianPhone: true,
  showCenterName: true,
  showSeatInfo: true,
  showVillage: true,
  showRoutine: true,
  showInstructions: true,
  showClassTeacherSign: true,
  showHeadTeacherSign: true,
  showIssueDate: true,
};

const PRESET_FIELDS_MINIMAL: AdmitFieldVisibility = {
  showMonogramLogo: true,
  showSchoolAddress: false,
  showPhoto: false,
  showFatherName: true,
  showMotherName: false,
  showDob: false,
  showGuardianPhone: false,
  showCenterName: false,
  showSeatInfo: true,
  showVillage: false,
  showRoutine: true,
  showInstructions: false,
  showClassTeacherSign: false,
  showHeadTeacherSign: true,
  showIssueDate: false,
};

const FIELD_LABELS: { key: keyof AdmitFieldVisibility; label: string }[] = [
  { key: 'showMonogramLogo', label: 'মনোগ্রাম ও লোগো' },
  { key: 'showSchoolAddress', label: 'বিদ্যালয়ের ঠিকানা' },
  { key: 'showPhoto', label: 'ছবির বক্স' },
  { key: 'showFatherName', label: 'পিতার নাম' },
  { key: 'showMotherName', label: 'মাতার নাম' },
  { key: 'showDob', label: 'জন্ম তারিখ' },
  { key: 'showGuardianPhone', label: 'অভিভাবকের মোবাইল' },
  { key: 'showCenterName', label: 'পরীক্ষার কেন্দ্র' },
  { key: 'showSeatInfo', label: 'কক্ষ ও বেঞ্চ নং' },
  { key: 'showVillage', label: 'গ্রাম / ঠিকানা' },
  { key: 'showRoutine', label: 'শ্রেণি অনুযায়ী রুটিন ও সময়' },
  { key: 'showInstructions', label: 'পরীক্ষার্থীদের নির্দেশনা' },
  { key: 'showClassTeacherSign', label: 'শ্রেণি শিক্ষকের স্বাক্ষর' },
  { key: 'showHeadTeacherSign', label: 'প্রধান শিক্ষকের স্বাক্ষর' },
  { key: 'showIssueDate', label: 'ইস্যুর তারিখ' },
];

const SCHEDULE_STORAGE_KEY = 'primarymaster_admit_schedules_2026_v1';
const FIELDS_STORAGE_KEY = 'primarymaster_admit_fields_v1';

const ADMIT_THEMES: Record<
  AdmitThemeKey,
  {
    label: string;
    headerBg: string;
    headerText: string;
    subText: string;
    badgeBg: string;
    badgeText: string;
    border: string;
    rollBoxBg: string;
    rollText: string;
    tableHeadBg: string;
  }
> = {
  emerald: {
    label: 'সরকারি সবুজ',
    headerBg: '#0F2922',
    headerText: '#FFFFFF',
    subText: '#A7F3D0',
    badgeBg: '#ECFDF5',
    badgeText: '#065F46',
    border: '#065F46',
    rollBoxBg: '#065F46',
    rollText: '#FFFFFF',
    tableHeadBg: '#ECFDF5',
  },
  navy: {
    label: 'প্রাতিষ্ঠানিক নীল',
    headerBg: '#172554',
    headerText: '#FFFFFF',
    subText: '#BFDBFE',
    badgeBg: '#EFF6FF',
    badgeText: '#1E40AF',
    border: '#1E3A8A',
    rollBoxBg: '#1E3A8A',
    rollText: '#FFFFFF',
    tableHeadBg: '#EFF6FF',
  },
  monochrome: {
    label: 'সাদা-কালো প্রিন্ট',
    headerBg: '#FFFFFF',
    headerText: '#0F172A',
    subText: '#334155',
    badgeBg: '#F1F5F9',
    badgeText: '#0F172A',
    border: '#1E293B',
    rollBoxBg: '#0F172A',
    rollText: '#FFFFFF',
    tableHeadBg: '#F1F5F9',
  },
};

function loadInitialSchedules(): Record<ClassRoutineGroupKey, ClassExamScheduleConfig> {
  const defaults = getDefaultClassSchedules2026();
  try {
    const raw = window.localStorage.getItem(SCHEDULE_STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<
      Record<ClassRoutineGroupKey, ClassExamScheduleConfig>
    >;
    return {
      pre_primary: parsed.pre_primary?.rows ? parsed.pre_primary : defaults.pre_primary,
      class_1_2: parsed.class_1_2?.rows ? parsed.class_1_2 : defaults.class_1_2,
      class_3_5: parsed.class_3_5?.rows ? parsed.class_3_5 : defaults.class_3_5,
    };
  } catch {
    return defaults;
  }
}

function loadInitialFieldVisibility(): AdmitFieldVisibility {
  try {
    const raw = window.localStorage.getItem(FIELDS_STORAGE_KEY);
    if (!raw) return DEFAULT_FIELDS_STANDARD;
    const parsed = JSON.parse(raw) as Partial<AdmitFieldVisibility>;
    return { ...DEFAULT_FIELDS_STANDARD, ...parsed };
  } catch {
    return DEFAULT_FIELDS_STANDARD;
  }
}

interface StudentAdmitCardStudioProps {
  students: Student[];
  filteredStudents: Student[];
  selectedClass: string;
  profile: TeacherProfile;
  sheetRef: React.RefObject<HTMLDivElement | null>;
  selectedIds: string[];
  onChangeSelectedIds: (ids: string[]) => void;
  onUpdateStudentPhoto: (studentId: string, photoDataUrl: string) => void;
  seatMapByStudentId?: Map<string, SeatPlanAssignment>;
  examTitle: string;
  onChangeExamTitle: (title: string) => void;
  onPrint: () => void;
  onExportPdf: () => void;
  exportingPdf: boolean;
  onExportWord?: () => void;
  exportingWord?: boolean;
}

export const StudentAdmitCardStudio: React.FC<StudentAdmitCardStudioProps> = ({
  students,
  filteredStudents,
  selectedClass,
  profile,
  sheetRef,
  selectedIds,
  onChangeSelectedIds,
  onUpdateStudentPhoto,
  seatMapByStudentId,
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

  const renderAdmitAddress = () => {
    const parts: React.ReactNode[] = [];
    if (profile.villagePost?.trim()) {
      parts.push(<span key="vp">{profile.villagePost.trim()}</span>);
    }
    if (profile.upazila?.trim()) {
      if (parts.length > 0) parts.push(<span key="c1">, </span>);
      parts.push(
        <span key="up" className="pm-upazila-text inline-block whitespace-nowrap">
          {profile.upazila.trim()}
        </span>
      );
    }
    if (profile.district?.trim()) {
      if (parts.length > 0) parts.push(<span key="c2">, </span>);
      parts.push(
        <span key="dt" className="pm-district-text inline-block whitespace-nowrap">
          {profile.district.trim()}
        </span>
      );
    }
    return parts.length > 0 ? parts : schoolAddress;
  };

  const [scope, setScope] = useState<'filtered' | 'selected' | 'all'>('filtered');
  const [cardsPerPage, setCardsPerPage] = useState<AdmitCardsPerPage>(2);
  const [themeKey, setThemeKey] = useState<AdmitThemeKey>('emerald');
  const [examCenter, setExamCenter] = useState<string>(schoolName);
  const [issueDate, setIssueDate] = useState<string>(() => getFormattedBanglaDate());
  const [fields, setFields] = useState<AdmitFieldVisibility>(() => loadInitialFieldVisibility());
  const [showFieldPanel, setShowFieldPanel] = useState(false);
  const [showPicker, setShowPicker] = useState(false);
  const [showRoutineEditor, setShowRoutineEditor] = useState(false);
  const [editingGroupKey, setEditingGroupKey] = useState<ClassRoutineGroupKey>('class_3_5');
  const [classSchedules, setClassSchedules] = useState<
    Record<ClassRoutineGroupKey, ClassExamScheduleConfig>
  >(() => loadInitialSchedules());

  const theme = ADMIT_THEMES[themeKey];

  const updateFieldVisibility = (next: AdmitFieldVisibility) => {
    setFields(next);
    try {
      window.localStorage.setItem(FIELDS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage quota
    }
  };

  const toggleField = (key: keyof AdmitFieldVisibility) => {
    updateFieldVisibility({ ...fields, [key]: !fields[key] });
  };

  const updateSchedules = (
    updater: (
      prev: Record<ClassRoutineGroupKey, ClassExamScheduleConfig>
    ) => Record<ClassRoutineGroupKey, ClassExamScheduleConfig>
  ) => {
    setClassSchedules((prev) => {
      const next = updater(prev);
      try {
        window.localStorage.setItem(SCHEDULE_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  };

  const handleGroupTimeChange = (groupKey: ClassRoutineGroupKey, nextTime: string) => {
    updateSchedules((prev) => ({
      ...prev,
      [groupKey]: {
        ...prev[groupKey],
        examTime: nextTime,
      },
    }));
  };

  const handleRoutineRowChange = (
    groupKey: ClassRoutineGroupKey,
    rowIdx: number,
    field: keyof ExamRoutineEntry,
    value: string
  ) => {
    updateSchedules((prev) => {
      const nextRows = prev[groupKey].rows.map((r, i) =>
        i === rowIdx ? { ...r, [field]: value } : r
      );
      return {
        ...prev,
        [groupKey]: { ...prev[groupKey], rows: nextRows },
      };
    });
  };

  const handleAddRoutineRow = (groupKey: ClassRoutineGroupKey) => {
    updateSchedules((prev) => ({
      ...prev,
      [groupKey]: {
        ...prev[groupKey],
        rows: [
          ...prev[groupKey].rows,
          { date: '১০/১২/২০২৬', day: 'বৃহস্পতিবার', subjectName: 'নতুন বিষয়' },
        ],
      },
    }));
  };

  const handleDeleteRoutineRow = (groupKey: ClassRoutineGroupKey, rowIdx: number) => {
    updateSchedules((prev) => ({
      ...prev,
      [groupKey]: {
        ...prev[groupKey],
        rows: prev[groupKey].rows.filter((_, i) => i !== rowIdx),
      },
    }));
  };

  const handleResetDefaultSchedules = () => {
    const defaults = getDefaultClassSchedules2026();
    updateSchedules(() => defaults);
  };

  const targetStudents = useMemo(() => {
    let base: Student[];
    if (scope === 'all') {
      base = students;
    } else if (scope === 'selected') {
      const idSet = new Set(selectedIds);
      const picked = students.filter((s) => idSet.has(s.id));
      base = picked.length > 0 ? picked : filteredStudents;
    } else {
      base = filteredStudents;
    }
    return sortStudentsForExam(base);
  }, [scope, students, filteredStudents, selectedIds]);

  const pages = useMemo(
    () => chunkArray(targetStudents, cardsPerPage),
    [targetStudents, cardsPerPage]
  );

  const toggleSelect = (id: string) => {
    if (selectedIds.includes(id)) {
      onChangeSelectedIds(selectedIds.filter((x) => x !== id));
    } else {
      onChangeSelectedIds([...selectedIds, id]);
    }
  };

  const handleRowPhotoUpload = async (
    studentId: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const dataUrl = await resizePhotoToDataUrl(file);
      onUpdateStudentPhoto(studentId, dataUrl);
    } catch {
      // ignore invalid image
    }
  };

  const activeGroupConfig = classSchedules[editingGroupKey];

  // Build ordered info pairs cleanly for each student based on active Field Visibility toggles
  const getStudentInfoPairs = (student: Student, seatInfo?: SeatPlanAssignment) => {
    const pairs: { label: string; value: string; bold?: boolean }[] = [];
    pairs.push({
      label: 'শ্রেণি ও শাখা',
      value: `${student.classLevel}${
        student.section && student.section !== 'প্রযোজ্য নয়' ? ` (${student.section})` : ''
      }`,
      bold: true,
    });
    if (fields.showFatherName) {
      pairs.push({ label: 'পিতার নাম', value: student.fatherName || '—' });
    }
    if (fields.showMotherName) {
      pairs.push({ label: 'মাতার নাম', value: student.motherName || '—' });
    }
    if (fields.showDob) {
      pairs.push({
        label: 'জন্ম তারিখ',
        value: student.dob ? toBanglaDigit(student.dob) : '—',
      });
    }
    if (fields.showGuardianPhone) {
      pairs.push({ label: 'মোবাইল', value: student.guardianPhone || '—' });
    }
    if (fields.showCenterName) {
      pairs.push({ label: 'কেন্দ্র', value: examCenter || schoolName });
    }
    if (fields.showSeatInfo) {
      pairs.push({
        label: 'কক্ষ ও বেঞ্চ',
        value: seatInfo
          ? `${seatInfo.roomTitle} · বেঞ্চ ${toBanglaDigit(seatInfo.benchNo)}`
          : 'কক্ষ নং: _____',
        bold: true,
      });
    }
    if (fields.showVillage) {
      pairs.push({ label: 'গ্রাম/ঠিকানা', value: student.village || '—' });
    }
    return pairs;
  };

  const enabledFieldCount = FIELD_LABELS.filter((f) => fields[f.key]).length;

  return (
    <div className="space-y-4">
      {/* Studio Controls */}
      <div className="no-print rounded-2xl bg-white border border-stone-200 p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="h-10 w-10 rounded-xl bg-emerald-950 text-white flex items-center justify-center shrink-0">
              <FileCheck2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-slate-900">
                প্রবেশপত্র তৈরি ও প্রিন্ট স্টুডিও (এক পাতায় ২/৩/৪/৫টি · কাস্টম তথ্য · A4)
              </h2>
              <p className="text-xs text-slate-500">
                প্রতি A4 পাতায় ২, ৩, ৪ বা ৫টি করে প্রবেশপত্র এবং কী কী তথ্য প্রিন্ট হবে তা ইচ্ছেমতো বাছাই করুন
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {onExportWord && (
              <button
                type="button"
                disabled={targetStudents.length === 0 || exportingWord}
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
              disabled={targetStudents.length === 0 || exportingPdf}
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
              disabled={targetStudents.length === 0}
              onClick={onPrint}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-emerald-900 px-4 text-xs font-semibold text-white hover:bg-emerald-950 disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              <Printer className="h-4 w-4" />
              <span>প্রবেশপত্র প্রিন্ট ({toBanglaDigit(targetStudents.length)})</span>
            </button>
          </div>
        </div>

        {/* Form Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
          <div>
            <label className="block font-semibold text-slate-600 mb-1">পরীক্ষার নাম</label>
            <input
              type="text"
              list="exam-title-presets"
              value={examTitle}
              onChange={(e) => onChangeExamTitle(e.target.value)}
              placeholder="যেমন: ৩য় প্রান্তিক মূল্যায়ন ২০২৬"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-900"
            />
            <datalist id="exam-title-presets">
              {EXAM_TITLE_PRESETS.map((preset) => (
                <option key={preset} value={preset} />
              ))}
            </datalist>
          </div>

          <div>
            <label className="block font-semibold text-slate-600 mb-1">পরীক্ষার কেন্দ্র</label>
            <input
              type="text"
              value={examCenter}
              onChange={(e) => setExamCenter(e.target.value)}
              placeholder="বিদ্যালয়ের নাম"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-600 mb-1">প্রদানের তারিখ</label>
            <input
              type="text"
              value={issueDate}
              onChange={(e) => setIssueDate(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs"
            />
          </div>
        </div>

        {/* Cards Per Page Selector (2 / 3 / 4 / 5) + Scope + Theme + Drawer Toggles */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 text-xs">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-slate-600">প্রতি A4 পাতায়:</span>
              <div className="inline-flex rounded-xl bg-slate-100 p-1 gap-0.5 tabular-nums">
                {([2, 3, 4, 5] as AdmitCardsPerPage[]).map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setCardsPerPage(num)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                      cardsPerPage === num
                        ? 'bg-emerald-900 text-white shadow-2xs'
                        : 'text-slate-700 hover:bg-white'
                    }`}
                  >
                    {toBanglaDigit(num)}টি
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-slate-600">শিক্ষার্থী:</span>
              <select
                value={scope}
                onChange={(e) => setScope(e.target.value as 'filtered' | 'selected' | 'all')}
                className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold"
              >
                <option value="filtered">
                  {selectedClass} ({toBanglaDigit(filteredStudents.length)} জন)
                </option>
                <option value="selected">
                  বাছাইকৃত ({toBanglaDigit(selectedIds.length)} জন)
                </option>
                <option value="all">সকল শ্রেণি ({toBanglaDigit(students.length)} জন)</option>
              </select>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-slate-600">থিম:</span>
              <select
                value={themeKey}
                onChange={(e) => setThemeKey(e.target.value as AdmitThemeKey)}
                className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold"
              >
                {Object.entries(ADMIT_THEMES).map(([k, val]) => (
                  <option key={k} value={k}>
                    {val.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowFieldPanel((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold whitespace-nowrap ${
                showFieldPanel
                  ? 'border-blue-600 bg-blue-50 text-blue-950'
                  : 'border-blue-200 bg-blue-50/70 text-blue-900 hover:bg-blue-100'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-blue-700" />
              <span>
                কী কী তথ্য থাকবে ({toBanglaDigit(enabledFieldCount)}/{toBanglaDigit(FIELD_LABELS.length)})
              </span>
            </button>

            <button
              type="button"
              onClick={() => setShowRoutineEditor((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold whitespace-nowrap ${
                showRoutineEditor
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-950'
                  : 'border-emerald-200 bg-emerald-50/70 text-emerald-900 hover:bg-emerald-100'
              }`}
            >
              <CalendarClock className="h-3.5 w-3.5 text-emerald-700" />
              <span>{showRoutineEditor ? 'রুটিন বন্ধ' : 'রুটিন ও সময়সূচি সম্পাদনা'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowPicker((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap"
            >
              <CheckSquare className="h-3.5 w-3.5 text-emerald-700" />
              <span>{showPicker ? 'বাছাই লুকান' : 'শিক্ষার্থী বাছাই ও ছবি'}</span>
            </button>
          </div>
        </div>

        {/* Field Visibility Customization Drawer */}
        {showFieldPanel && (
          <div className="pt-3 border-t border-slate-200 bg-blue-50/40 rounded-xl p-3 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-bold text-slate-900">
                প্রবেশপত্রে প্রদর্শিত তথ্য কম/বেশি করুন:
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => updateFieldVisibility(PRESET_FIELDS_ALL)}
                  className="rounded-lg border border-blue-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-blue-900 hover:bg-blue-50"
                >
                  সব তথ্য দেখান
                </button>
                <button
                  type="button"
                  onClick={() => updateFieldVisibility(DEFAULT_FIELDS_STANDARD)}
                  className="rounded-lg border border-emerald-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-emerald-900 hover:bg-emerald-50"
                >
                  প্রয়োজনীয় মূল তথ্য
                </button>
                <button
                  type="button"
                  onClick={() => updateFieldVisibility(PRESET_FIELDS_MINIMAL)}
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100"
                >
                  সংক্ষিপ্ত স্লিপ
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 text-xs">
              {FIELD_LABELS.map(({ key, label }) => {
                const active = fields[key];
                return (
                  <label
                    key={key}
                    className={`flex items-center gap-2 rounded-lg border px-2.5 py-1.5 cursor-pointer transition-colors ${
                      active
                        ? 'border-emerald-300 bg-white text-slate-900 font-semibold'
                        : 'border-slate-200 bg-slate-50 text-slate-500'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={active}
                      onChange={() => toggleField(key)}
                      className="accent-emerald-700 shrink-0"
                    />
                    <span className="truncate">{label}</span>
                  </label>
                );
              })}
            </div>
          </div>
        )}

        {/* Editable Class-Wise Exam Schedule Drawer */}
        {showRoutineEditor && (
          <div className="pt-3 border-t border-slate-200 space-y-3 bg-emerald-50/40 rounded-xl p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {(Object.keys(classSchedules) as ClassRoutineGroupKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setEditingGroupKey(key)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                      editingGroupKey === key
                        ? 'bg-emerald-900 text-white'
                        : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {classSchedules[key].groupLabel}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={handleResetDefaultSchedules}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-100"
              >
                <RotateCcw className="h-3 w-3" />
                <span>২০২৬ সরকারি রুটিন রিসেট</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs">
              <label className="font-semibold text-slate-700">
                {activeGroupConfig.groupLabel}-এর পরীক্ষার সময়:
              </label>
              <input
                type="text"
                value={activeGroupConfig.examTime}
                onChange={(e) => handleGroupTimeChange(editingGroupKey, e.target.value)}
                className="w-64 rounded-lg border border-emerald-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-emerald-950"
              />
            </div>

            <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
              <table className="w-full text-xs border-collapse tabular-nums">
                <thead className="bg-slate-100 text-slate-700">
                  <tr>
                    <th className="border-b border-slate-200 px-2.5 py-1.5 text-left w-32">তারিখ</th>
                    <th className="border-b border-slate-200 px-2.5 py-1.5 text-left w-28">বার</th>
                    <th className="border-b border-slate-200 px-2.5 py-1.5 text-left">বিষয়ের নাম</th>
                    <th className="border-b border-slate-200 px-2.5 py-1.5 text-left w-40">
                      বিকল্প সময় (ঐচ্ছিক)
                    </th>
                    <th className="border-b border-slate-200 px-2 py-1.5 text-center w-12">বাদ</th>
                  </tr>
                </thead>
                <tbody>
                  {activeGroupConfig.rows.map((row, idx) => (
                    <tr key={`${editingGroupKey}-${idx}`} className="border-b border-slate-100">
                      <td className="px-2 py-1">
                        <input
                          type="text"
                          value={row.date}
                          onChange={(e) =>
                            handleRoutineRowChange(editingGroupKey, idx, 'date', e.target.value)
                          }
                          className="w-full rounded border border-slate-200 px-2 py-1 text-xs"
                        />
                      </td>
                      <td className="px-2 py-1">
                        <input
                          type="text"
                          value={row.day}
                          onChange={(e) =>
                            handleRoutineRowChange(editingGroupKey, idx, 'day', e.target.value)
                          }
                          className="w-full rounded border border-slate-200 px-2 py-1 text-xs"
                        />
                      </td>
                      <td className="px-2 py-1">
                        <input
                          type="text"
                          value={row.subjectName}
                          onChange={(e) =>
                            handleRoutineRowChange(
                              editingGroupKey,
                              idx,
                              'subjectName',
                              e.target.value
                            )
                          }
                          className="w-full rounded border border-slate-200 px-2 py-1 text-xs font-semibold"
                        />
                      </td>
                      <td className="px-2 py-1">
                        <input
                          type="text"
                          value={row.timeOverride || ''}
                          onChange={(e) =>
                            handleRoutineRowChange(
                              editingGroupKey,
                              idx,
                              'timeOverride',
                              e.target.value
                            )
                          }
                          placeholder={activeGroupConfig.examTime}
                          className="w-full rounded border border-slate-200 px-2 py-1 text-xs"
                        />
                      </td>
                      <td className="px-2 py-1 text-center">
                        <button
                          type="button"
                          onClick={() => handleDeleteRoutineRow(editingGroupKey, idx)}
                          className="p-1 text-slate-400 hover:text-rose-600"
                          title="সারি মুছুন"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => handleAddRoutineRow(editingGroupKey)}
                className="inline-flex items-center gap-1 rounded-lg bg-emerald-800 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-900"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>বিষয় / তারিখ যোগ করুন</span>
              </button>
            </div>
          </div>
        )}

        {/* Optional Student Picker & Photo Uploader */}
        {showPicker && (
          <div className="pt-3 border-t border-slate-100 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-slate-700">
                শুধু নির্দিষ্ট শিক্ষার্থীদের প্রবেশপত্র প্রিন্ট করতে টিক দিন অথবা ছবি যোগ করুন:
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onChangeSelectedIds(filteredStudents.map((s) => s.id));
                    setScope('selected');
                  }}
                  className="text-emerald-800 font-semibold hover:underline"
                >
                  বর্তমান সবাইকে নির্বাচন করুন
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
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-56 overflow-y-auto pr-1">
              {filteredStudents.map((st) => {
                const isPicked = selectedIds.includes(st.id);
                return (
                  <div
                    key={st.id}
                    className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-1.5 text-xs ${
                      isPicked
                        ? 'border-emerald-400 bg-emerald-50/70'
                        : 'border-stone-200 bg-stone-50/60'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        toggleSelect(st.id);
                        setScope('selected');
                      }}
                      className="flex items-center gap-2 min-w-0 text-left flex-1"
                    >
                      {isPicked ? (
                        <CheckSquare className="h-4 w-4 text-emerald-700 shrink-0" />
                      ) : (
                        <Square className="h-4 w-4 text-slate-400 shrink-0" />
                      )}
                      <span className="font-bold text-slate-700 tabular-nums shrink-0">
                        {toBanglaDigit(st.roll)}.
                      </span>
                      <span className="font-semibold text-slate-900 truncate">{st.name}</span>
                    </button>

                    <label className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-lg border border-stone-200 bg-white px-2 text-[11px] font-semibold text-slate-700 hover:bg-stone-100 shrink-0">
                      <Camera className="h-3 w-3 text-emerald-700" />
                      <span>{st.photoDataUrl ? 'বদল' : 'ছবি'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleRowPhotoUpload(st.id, e)}
                        className="hidden"
                      />
                    </label>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Printable A4 Admit Card Sheet */}
      <div
        ref={sheetRef}
        className="print-only-sheet preserve-card-scale rounded-2xl bg-white border border-stone-200 p-3 sm:p-5 shadow-xs space-y-5"
      >
        {targetStudents.length === 0 ? (
          <div className="py-14 text-center text-sm text-slate-500">
            প্রবেশপত্র তৈরি করার জন্য শিক্ষার্থী রেজিস্টারে শিক্ষার্থী যোগ করুন অথবা উপরের তালিকা থেকে নির্বাচন করুন।
          </div>
        ) : (
          pages.map((pageStudents, pageIdx) => {
            const isLastPage = pageIdx === pages.length - 1;
            return (
              <div
                key={`admit-page-${pageIdx}`}
                data-a4-page="true"
                className={`${
                  !isLastPage
                    ? 'print:break-after-page pb-4 border-b-2 border-dotted border-slate-200 print:border-none print:pb-0'
                    : ''
                }`}
              >
                <div className="no-print flex items-center justify-between text-[11px] text-slate-500 mb-2 px-1">
                  <span>
                    A4 পৃষ্ঠা {toBanglaDigit(pageIdx + 1)} / {toBanglaDigit(pages.length)}
                  </span>
                  <span className="tabular-nums">
                    প্রতি পাতায় {toBanglaDigit(cardsPerPage)}টি প্রবেশপত্র
                  </span>
                </div>

                {/* LAYOUT: 2 per page (Detailed stacked) */}
                {cardsPerPage === 2 && (
                  <div className="flex flex-col gap-3">
                    {pageStudents.map((student, idxInPage) => {
                      const seatInfo = seatMapByStudentId?.get(student.id);
                      const classSchedule = getScheduleForClass(student.classLevel, classSchedules);
                      const infoPairs = getStudentInfoPairs(student, seatInfo);

                      return (
                        <React.Fragment key={student.id}>
                          <div
                            style={{
                              breakInside: 'avoid',
                              pageBreakInside: 'avoid',
                              borderColor: theme.border,
                            }}
                            className="relative overflow-hidden rounded-xl border-2 bg-white text-slate-900 shadow-2xs"
                          >
                            {fields.showMonogramLogo && (
                              <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.04]"
                              >
                                <img
                                  src={GOVT_MONOGRAM_SRC}
                                  alt=""
                                  className="w-36 h-36 object-contain"
                                />
                              </div>
                            )}

                            {/* Top Banner */}
                            <div
                              style={{
                                backgroundColor: theme.headerBg,
                                color: theme.headerText,
                                borderBottom:
                                  themeKey === 'monochrome' ? '2px solid #0F172A' : 'none',
                              }}
                              className="relative z-10 px-3.5 py-2 flex items-center justify-between gap-3"
                            >
                              {fields.showMonogramLogo && (
                                <img
                                  src={GOVT_MONOGRAM_SRC}
                                  alt="জাতীয় মনোগ্রাম"
                                  className="h-10 w-10 rounded-full bg-white p-0.5 object-contain shrink-0 border border-slate-200"
                                />
                              )}
                              <div className="text-center flex-1 min-w-0">
                                <p
                                  style={{ color: theme.subText }}
                                  className="pm-doc-subheading text-[9.5px] font-bold"
                                >
                                  গণপ্রজাতন্ত্রী বাংলাদেশ সরকার · প্রাথমিক শিক্ষা অধিদপ্তর
                                </p>
                                <h3 className="pm-school-name text-sm sm:text-base font-bold leading-snug">
                                  {schoolName}
                                </h3>
                                {fields.showSchoolAddress && schoolAddress && (
                                  <p
                                    style={{ color: theme.subText }}
                                    className="text-[9.5px] leading-snug"
                                  >
                                    {renderAdmitAddress()}
                                  </p>
                                )}
                              </div>
                              {fields.showMonogramLogo && (
                                <img
                                  src={DPE_LOGO_SRC}
                                  alt="অধিদপ্তর লোগো"
                                  className="h-10 w-10 rounded-lg bg-white p-0.5 object-contain shrink-0 border border-slate-200"
                                />
                              )}
                            </div>

                            {/* Ribbon + Roll */}
                            <div
                              style={{
                                backgroundColor: theme.badgeBg,
                                borderColor: '#CBD5E1',
                              }}
                              className="relative z-10 px-3.5 py-1 border-b flex flex-wrap items-center justify-between gap-2"
                            >
                              <div className="pm-doc-heading flex flex-wrap items-center gap-2">
                                <span
                                  style={{
                                    backgroundColor: theme.rollBoxBg,
                                    color: theme.rollText,
                                  }}
                                  className="rounded px-2 py-0.5 text-[11px] font-bold whitespace-nowrap"
                                >
                                  প্রবেশপত্র
                                </span>
                                <span
                                  style={{ color: theme.badgeText }}
                                  className="text-xs font-extrabold"
                                >
                                  {examTitle}
                                </span>
                              </div>
                              <div className="flex items-center gap-2 tabular-nums">
                                <span className="text-[10.5px] font-semibold text-slate-600">
                                  রোল নম্বর:
                                </span>
                                <span
                                  style={{
                                    borderColor: theme.border,
                                    color: theme.badgeText,
                                  }}
                                  className="rounded border-2 bg-white px-2.5 py-0.5 text-xs sm:text-sm font-black"
                                >
                                  {toBanglaDigit(student.roll || '—')}
                                </span>
                              </div>
                            </div>

                            {/* Student Identity + Photo */}
                            <div className="relative z-10 px-3.5 py-2 flex items-start justify-between gap-3">
                              <div className="flex-1 min-w-0 grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-1 text-[11px]">
                                <div className="sm:col-span-2 flex items-baseline gap-1.5 border-b border-slate-200 pb-0.5">
                                  <span className="font-semibold text-slate-600 w-22 shrink-0 whitespace-nowrap">
                                    শিক্ষার্থীর নাম:
                                  </span>
                                  <span className="text-xs sm:text-sm font-extrabold text-slate-950">
                                    {student.name}
                                  </span>
                                </div>
                                {infoPairs.map((pair) => (
                                  <div key={pair.label} className="flex items-baseline gap-1.5 tabular-nums">
                                    <span className="font-semibold text-slate-600 w-20 shrink-0">
                                      {pair.label}:
                                    </span>
                                    <span
                                      className={`truncate ${
                                        pair.bold ? 'font-bold text-slate-950' : 'font-semibold text-slate-800'
                                      }`}
                                    >
                                      {pair.value}
                                    </span>
                                  </div>
                                ))}
                              </div>

                              {fields.showPhoto && (
                                <div className="shrink-0 flex flex-col items-center">
                                  <div
                                    style={{ borderColor: theme.border }}
                                    className="w-[19mm] h-[22mm] rounded-md border bg-slate-50 overflow-hidden flex items-center justify-center"
                                  >
                                    {student.photoDataUrl ? (
                                      <img
                                        src={student.photoDataUrl}
                                        alt={student.name}
                                        className="w-full h-full object-cover"
                                      />
                                    ) : (
                                      <div className="flex flex-col items-center justify-center text-slate-400 text-center px-1">
                                        <User className="h-5 w-5" />
                                        <span className="pm-ignore-font text-[7px] font-semibold mt-0.5">
                                          পাসপোর্ট ছবি
                                        </span>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              )}
                            </div>

                            {/* Routine */}
                            {fields.showRoutine && classSchedule.rows.length > 0 && (
                              <div className="relative z-10 mx-3.5 mb-2 rounded-lg border border-slate-300 overflow-hidden">
                                <div
                                  style={{ backgroundColor: theme.tableHeadBg }}
                                  className="px-2.5 py-1 flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 text-[9.5px] font-extrabold text-slate-900"
                                >
                                  <span>পরীক্ষার রুটিন ({student.classLevel})</span>
                                  <span style={{ color: theme.badgeText }}>
                                    পরীক্ষার সময়: {classSchedule.examTime}
                                  </span>
                                </div>
                                <table className="w-full border-collapse text-[9.2px] leading-tight tabular-nums">
                                  <thead>
                                    <tr className="bg-slate-50 text-slate-700 border-b border-slate-200">
                                      <th className="px-2 py-0.5 text-left border-r border-slate-200 w-20">
                                        তারিখ
                                      </th>
                                      <th className="px-2 py-0.5 text-left border-r border-slate-200 w-20">
                                        বার
                                      </th>
                                      <th className="px-2 py-0.5 text-left border-r border-slate-200">
                                        বিষয়
                                      </th>
                                      <th className="px-2 py-0.5 text-left w-32">সময়</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {classSchedule.rows.map((r, rIdx) => (
                                      <tr
                                        key={`${student.id}-rt-${rIdx}`}
                                        className="border-t border-slate-200"
                                      >
                                        <td className="px-2 py-0.5 font-semibold text-slate-900 border-r border-slate-200 whitespace-nowrap">
                                          {r.date}
                                        </td>
                                        <td className="px-2 py-0.5 text-slate-700 border-r border-slate-200 whitespace-nowrap">
                                          {r.day}
                                        </td>
                                        <td className="px-2 py-0.5 font-bold text-slate-950 border-r border-slate-200">
                                          {r.subjectName}
                                        </td>
                                        <td className="px-2 py-0.5 text-slate-800 whitespace-nowrap">
                                          {r.timeOverride || classSchedule.examTime}
                                        </td>
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            )}

                            {/* Footer */}
                            {(fields.showInstructions ||
                              fields.showClassTeacherSign ||
                              fields.showHeadTeacherSign ||
                              fields.showIssueDate) && (
                              <div className="relative z-10 px-3.5 pb-2 pt-1 border-t border-slate-200 bg-slate-50/60">
                                {fields.showInstructions && (
                                  <div className="text-[8.8px] text-slate-700 leading-snug mb-3.5">
                                    <strong className="text-slate-900">নির্দেশনা:</strong> পরীক্ষা শুরুর ৩০ মিনিট পূর্বে কক্ষে আসন গ্রহণ করতে হবে। প্রবেশপত্র ছাড়া পরীক্ষায় অংশগ্রহণ করা যাবে না। অননুমোদিত কাগজপত্র সঙ্গে আনা নিষেধ।
                                  </div>
                                )}

                                {(fields.showClassTeacherSign ||
                                  fields.showHeadTeacherSign ||
                                  fields.showIssueDate) && (
                                  <div
                                    className={`flex items-end justify-between gap-4 text-[9.8px] font-semibold text-slate-800 ${
                                      !fields.showInstructions ? 'pt-4' : ''
                                    }`}
                                  >
                                    <div>
                                      {fields.showClassTeacherSign && (
                                        <p className="border-t border-slate-700 pt-0.5 px-3">
                                          শ্রেণি শিক্ষকের স্বাক্ষর
                                        </p>
                                      )}
                                    </div>
                                    <div className="text-[9px] text-slate-500 tabular-nums">
                                      {fields.showIssueDate ? `ইস্যু: ${issueDate}` : ''}
                                    </div>
                                    <div>
                                      {fields.showHeadTeacherSign && (
                                        <p className="border-t border-slate-700 pt-0.5 px-3">
                                          প্রধান শিক্ষকের স্বাক্ষর ও সিল
                                        </p>
                                      )}
                                    </div>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>

                          {idxInPage === 0 && pageStudents.length > 1 && (
                            <div className="flex items-center gap-2 text-[9px] text-slate-400">
                              <Scissors className="h-3 w-3 shrink-0" />
                              <div className="flex-1 border-t border-dashed border-slate-300" />
                              <span>এখান থেকে কাটুন</span>
                              <div className="flex-1 border-t border-dashed border-slate-300" />
                            </div>
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>
                )}

                {/* LAYOUT: 3 per page (1x3 Wide Crisp Strips) */}
                {cardsPerPage === 3 && (
                  <div className="flex flex-col gap-2.5">
                    {pageStudents.map((student, idxInPage) => {
                      const seatInfo = seatMapByStudentId?.get(student.id);
                      const classSchedule = getScheduleForClass(student.classLevel, classSchedules);
                      const infoPairs = getStudentInfoPairs(student, seatInfo);

                      return (
                        <React.Fragment key={student.id}>
                          <div
                            style={{
                              breakInside: 'avoid',
                              pageBreakInside: 'avoid',
                              borderColor: theme.border,
                            }}
                            className="relative overflow-hidden rounded-lg border-2 bg-white text-slate-900"
                          >
                            {/* Slim Header */}
                            <div
                              style={{
                                backgroundColor: theme.headerBg,
                                color: theme.headerText,
                                borderBottom:
                                  themeKey === 'monochrome' ? '1.5px solid #0F172A' : 'none',
                              }}
                              className="px-3 py-1 flex items-center justify-between gap-2"
                            >
                              <div className="flex items-center gap-2 min-w-0">
                                {fields.showMonogramLogo && (
                                  <img
                                    src={GOVT_MONOGRAM_SRC}
                                    alt=""
                                    className="h-6 w-6 rounded-full bg-white p-0.5 object-contain shrink-0"
                                  />
                                )}
                                <div className="min-w-0">
                                  <p className="pm-school-name text-xs font-bold leading-snug">
                                    {schoolName}
                                  </p>
                                  {fields.showSchoolAddress && schoolAddress && (
                                    <p style={{ color: theme.subText }} className="text-[8.5px] leading-snug">
                                      {renderAdmitAddress()}
                                    </p>
                                  )}
                                </div>
                              </div>

                              <div className="flex items-center gap-2 shrink-0">
                                <span
                                  style={{
                                    backgroundColor: theme.badgeBg,
                                    color: theme.badgeText,
                                  }}
                                  className="pm-doc-heading rounded px-2 py-0.5 text-[10px] font-extrabold whitespace-nowrap"
                                >
                                  প্রবেশপত্র · {examTitle}
                                </span>
                                <span className="rounded bg-white text-slate-950 border border-slate-300 px-2 py-0.5 text-[11px] font-black tabular-nums whitespace-nowrap">
                                  রোল: {toBanglaDigit(student.roll || '—')}
                                </span>
                              </div>
                            </div>

                            {/* Body */}
                            <div className="px-3 py-1.5 flex items-start justify-between gap-3">
                              <div className="flex-1 min-w-0 space-y-1">
                                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-0.5">
                                  <p className="text-xs font-extrabold text-slate-950">
                                    নাম: {student.name}
                                  </p>
                                  <div className="flex flex-wrap gap-x-3 gap-y-0.5 text-[10px] tabular-nums">
                                    {infoPairs.map((p) => (
                                      <span key={p.label}>
                                        <strong className="text-slate-600">{p.label}: </strong>
                                        <span className={p.bold ? 'font-bold text-slate-950' : ''}>
                                          {p.value}
                                        </span>
                                      </span>
                                    ))}
                                  </div>
                                </div>

                                {fields.showRoutine && classSchedule.rows.length > 0 && (
                                  <div className="rounded border border-slate-300 overflow-hidden">
                                    <div
                                      style={{ backgroundColor: theme.tableHeadBg }}
                                      className="px-2 py-0.5 border-b border-slate-300 flex items-center justify-between text-[8.5px] font-extrabold text-slate-900"
                                    >
                                      <span>পরীক্ষার রুটিন ({student.classLevel})</span>
                                      <span>সময়: {classSchedule.examTime}</span>
                                    </div>
                                    <div className="grid grid-cols-3 gap-x-2 gap-y-0.5 px-2 py-1 text-[8.5px] leading-tight tabular-nums">
                                      {classSchedule.rows.map((r, rIdx) => (
                                        <div key={rIdx} className="truncate">
                                          <span className="font-semibold text-slate-700">
                                            {r.date.slice(0, 5)} ({r.day.slice(0, 3)})
                                          </span>{' '}
                                          <span className="font-bold text-slate-950">
                                            {r.subjectName.split('/')[0].trim()}
                                          </span>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                )}
                              </div>

                              {fields.showPhoto && (
                                <div
                                  style={{ borderColor: theme.border }}
                                  className="w-[15mm] h-[18mm] rounded border bg-slate-50 overflow-hidden flex items-center justify-center shrink-0"
                                >
                                  {student.photoDataUrl ? (
                                    <img
                                      src={student.photoDataUrl}
                                      alt={student.name}
                                      className="w-full h-full object-cover"
                                    />
                                  ) : (
                                    <span className="pm-ignore-font text-[7px] text-slate-400 font-semibold">
                                      ছবি
                                    </span>
                                  )}
                                </div>
                              )}
                            </div>

                            {/* Slim Footer */}
                            {(fields.showInstructions ||
                              fields.showClassTeacherSign ||
                              fields.showHeadTeacherSign ||
                              fields.showIssueDate) && (
                              <div className="px-3 pb-1.5 pt-1 border-t border-slate-200 bg-slate-50/60 flex flex-wrap items-end justify-between gap-2 text-[8.5px]">
                                <span className="text-slate-600 truncate max-w-[55%]">
                                  {fields.showInstructions
                                    ? 'নির্দেশনা: ৩০ মিনিট পূর্বে আসন গ্রহণ করতে হবে; প্রবেশপত্র বাধ্যতামূলক।'
                                    : fields.showIssueDate
                                    ? `ইস্যু: ${issueDate}`
                                    : ''}
                                </span>
                                <div className="flex items-end gap-4 font-semibold text-slate-800 ml-auto pt-2">
                                  {fields.showClassTeacherSign && (
                                    <span className="border-t border-slate-700 pt-0.5 px-2">
                                      শ্রেণি শিক্ষক
                                    </span>
                                  )}
                                  {fields.showHeadTeacherSign && (
                                    <span className="border-t border-slate-700 pt-0.5 px-2">
                                      প্রধান শিক্ষকের স্বাক্ষর
                                    </span>
                                  )}
                                </div>
                              </div>
                            )}
                          </div>

                          {idxInPage < pageStudents.length - 1 && (
                            <div className="border-t border-dashed border-slate-300" />
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>
                )}

                {/* LAYOUT: 4 per page (2x2 Grid) */}
                {cardsPerPage === 4 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-3">
                    {pageStudents.map((student) => {
                      const seatInfo = seatMapByStudentId?.get(student.id);
                      const classSchedule = getScheduleForClass(student.classLevel, classSchedules);
                      const infoPairs = getStudentInfoPairs(student, seatInfo);

                      return (
                        <div
                          key={student.id}
                          style={{
                            breakInside: 'avoid',
                            pageBreakInside: 'avoid',
                            borderColor: theme.border,
                          }}
                          className="relative overflow-hidden rounded-xl border-2 bg-white text-slate-900 flex flex-col justify-between min-h-[126mm]"
                        >
                          {fields.showMonogramLogo && (
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.04]"
                            >
                              <img
                                src={GOVT_MONOGRAM_SRC}
                                alt=""
                                className="w-24 h-24 object-contain"
                              />
                            </div>
                          )}

                          {/* Header */}
                          <div
                            style={{
                              backgroundColor: theme.headerBg,
                              color: theme.headerText,
                              borderBottom:
                                themeKey === 'monochrome' ? '1.5px solid #0F172A' : 'none',
                            }}
                            className="relative z-10 px-2.5 py-1.5 flex items-center justify-between gap-2"
                          >
                            {fields.showMonogramLogo && (
                              <img
                                src={GOVT_MONOGRAM_SRC}
                                alt=""
                                className="h-7 w-7 rounded-full bg-white p-0.5 object-contain shrink-0"
                              />
                            )}
                            <div className="text-center flex-1 min-w-0">
                              <p className="pm-school-name text-[10.5px] font-bold leading-snug">
                                {schoolName}
                              </p>
                              <p
                                style={{ color: theme.subText }}
                                className="pm-doc-heading text-[8.5px] font-bold leading-snug"
                              >
                                প্রবেশপত্র · {examTitle}
                              </p>
                            </div>
                            {fields.showMonogramLogo && (
                              <img
                                src={DPE_LOGO_SRC}
                                alt=""
                                className="h-7 w-7 rounded-md bg-white p-0.5 object-contain shrink-0"
                              />
                            )}
                          </div>

                          {/* Body */}
                          <div className="relative z-10 px-2.5 py-2 flex-1 flex flex-col justify-between gap-1.5">
                            <div className="flex items-start justify-between gap-2">
                              <div className="space-y-0.5 text-[9.5px] flex-1 min-w-0">
                                <div className="flex items-center justify-between gap-2 pb-0.5 border-b border-slate-200">
                                  <span className="font-extrabold text-slate-950 text-[10.8px]">
                                    {student.name}
                                  </span>
                                  <span
                                    style={{
                                      backgroundColor: theme.rollBoxBg,
                                      color: theme.rollText,
                                    }}
                                    className="rounded px-2 py-0.5 text-[10px] font-black tabular-nums shrink-0"
                                  >
                                    রোল: {toBanglaDigit(student.roll || '—')}
                                  </span>
                                </div>
                                {infoPairs.map((p) => (
                                  <p key={p.label} className="truncate tabular-nums">
                                    <strong className="text-slate-600">{p.label}: </strong>
                                    <span className={p.bold ? 'font-bold text-slate-950' : ''}>
                                      {p.value}
                                    </span>
                                  </p>
                                ))}
                              </div>

                              {fields.showPhoto && (
                                <div
                                  style={{ borderColor: theme.border }}
                                  className="w-[15mm] h-[18mm] rounded border bg-slate-50 overflow-hidden flex items-center justify-center shrink-0"
                                >
                                  {student.photoDataUrl ? (
                                    <img
                                      src={student.photoDataUrl}
                                      alt={student.name}
                                      className="w-full h-full object-cover"
                                    />
                                  ) : (
                                    <span className="pm-ignore-font text-[7.5px] text-slate-400 font-semibold">
                                      ছবি
                                    </span>
                                  )}
                                </div>
                              )}
                            </div>

                            {fields.showRoutine && classSchedule.rows.length > 0 && (
                              <div className="rounded border border-slate-300 overflow-hidden">
                                <div
                                  style={{ backgroundColor: theme.tableHeadBg }}
                                  className="px-1.5 py-0.5 border-b border-slate-300 flex items-center justify-between text-[8px] font-bold text-slate-900"
                                >
                                  <span>পরীক্ষার রুটিন</span>
                                  <span>{classSchedule.examTime}</span>
                                </div>
                                <div className="grid grid-cols-2 gap-x-2 gap-y-0.5 px-1.5 py-1 text-[8px] leading-tight tabular-nums">
                                  {classSchedule.rows.map((r, rIdx) => (
                                    <div key={rIdx} className="truncate">
                                      <span className="font-semibold text-slate-700">
                                        {r.date.slice(0, 5)}
                                      </span>{' '}
                                      <span className="font-bold text-slate-950">
                                        {r.subjectName.split('/')[0].trim()}
                                      </span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {fields.showInstructions && (
                              <div className="rounded bg-slate-50 border border-slate-200 px-2 py-0.5 text-[7.8px] text-slate-700 leading-snug">
                                ৩০ মিনিট পূর্বে আসন গ্রহণ করতে হবে। প্রবেশপত্র ছাড়া পরীক্ষা কক্ষে প্রবেশ নিষেধ।
                              </div>
                            )}
                          </div>

                          {/* Footer */}
                          {(fields.showIssueDate ||
                            fields.showClassTeacherSign ||
                            fields.showHeadTeacherSign) && (
                            <div className="relative z-10 px-2.5 pb-2 pt-3 flex items-end justify-between text-[8.2px] font-semibold text-slate-800">
                              <span className="text-slate-500 tabular-nums">
                                {fields.showIssueDate ? issueDate : ''}
                              </span>
                              <div className="flex items-end gap-2">
                                {fields.showClassTeacherSign && (
                                  <span className="border-t border-slate-700 pt-0.5 px-1.5">
                                    শ্রেণি শিক্ষক
                                  </span>
                                )}
                                {fields.showHeadTeacherSign && (
                                  <span className="border-t border-slate-700 pt-0.5 px-1.5">
                                    প্রধান শিক্ষক
                                  </span>
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* LAYOUT: 5 per page (1x5 Ultra-Compact Paper-Saving Wide Slips) */}
                {cardsPerPage === 5 && (
                  <div className="flex flex-col gap-1.5">
                    {pageStudents.map((student, idxInPage) => {
                      const seatInfo = seatMapByStudentId?.get(student.id);
                      const classSchedule = getScheduleForClass(student.classLevel, classSchedules);
                      const infoPairs = getStudentInfoPairs(student, seatInfo);

                      return (
                        <React.Fragment key={student.id}>
                          <div
                            style={{
                              breakInside: 'avoid',
                              pageBreakInside: 'avoid',
                              borderColor: theme.border,
                            }}
                            className="relative overflow-hidden rounded-lg border bg-white text-slate-900"
                          >
                            {/* Micro Top Bar */}
                            <div
                              style={{
                                backgroundColor: theme.headerBg,
                                color: theme.headerText,
                                borderBottom:
                                  themeKey === 'monochrome' ? '1px solid #0F172A' : 'none',
                              }}
                              className="px-2.5 py-1 flex items-center justify-between gap-2 text-[9.5px]"
                            >
                              <div className="flex items-center gap-1.5 min-w-0">
                                {fields.showMonogramLogo && (
                                  <img
                                    src={GOVT_MONOGRAM_SRC}
                                    alt=""
                                    className="h-4 w-4 rounded-full bg-white p-0.2 object-contain shrink-0"
                                  />
                                )}
                                <span className="pm-school-name font-bold leading-snug">{schoolName}</span>
                              </div>
                              <div className="flex items-center gap-1.5 shrink-0">
                                <span
                                  style={{
                                    backgroundColor: theme.badgeBg,
                                    color: theme.badgeText,
                                  }}
                                  className="pm-doc-heading rounded px-1.5 py-0.2 text-[8.5px] font-bold whitespace-nowrap"
                                >
                                  প্রবেশপত্র · {examTitle}
                                </span>
                                <span className="rounded bg-white text-slate-950 border border-slate-300 px-1.5 py-0.2 text-[9.5px] font-black tabular-nums whitespace-nowrap">
                                  রোল: {toBanglaDigit(student.roll || '—')}
                                </span>
                              </div>
                            </div>

                            {/* Compact Strip Body */}
                            <div className="px-2.5 py-1 flex items-center justify-between gap-2.5">
                              <div className="flex-1 min-w-0 space-y-0.5">
                                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.2 text-[9px] tabular-nums">
                                  <span className="font-extrabold text-slate-950 text-[10.5px]">
                                    {student.name}
                                  </span>
                                  {infoPairs.map((p) => (
                                    <span key={p.label} className="text-slate-700">
                                      <strong className="text-slate-500">{p.label}: </strong>
                                      <span className={p.bold ? 'font-bold text-slate-950' : ''}>
                                        {p.value}
                                      </span>
                                    </span>
                                  ))}
                                </div>

                                {fields.showRoutine && classSchedule.rows.length > 0 && (
                                  <div className="text-[8px] text-slate-800 leading-tight truncate tabular-nums bg-slate-50 border border-slate-200 rounded px-1.5 py-0.5">
                                    <strong className="text-emerald-900">
                                      রুটিন ({classSchedule.examTime}):
                                    </strong>{' '}
                                    {classSchedule.rows
                                      .map(
                                        (r) =>
                                          `${r.date.slice(0, 5)} ${r.subjectName.split('/')[0].trim()}`
                                      )
                                      .join(' · ')}
                                  </div>
                                )}
                              </div>

                              <div className="flex items-center gap-2 shrink-0">
                                {fields.showPhoto && (
                                  <div
                                    style={{ borderColor: theme.border }}
                                    className="w-[11mm] h-[13mm] rounded border bg-slate-50 overflow-hidden flex items-center justify-center"
                                  >
                                    {student.photoDataUrl ? (
                                      <img
                                        src={student.photoDataUrl}
                                        alt={student.name}
                                        className="w-full h-full object-cover"
                                      />
                                    ) : (
                                      <span className="pm-ignore-font text-[6.5px] text-slate-400">ছবি</span>
                                    )}
                                  </div>
                                )}
                                {(fields.showClassTeacherSign || fields.showHeadTeacherSign) && (
                                  <div className="text-right text-[7.8px] font-semibold text-slate-700 pt-5 space-y-0.5">
                                    {fields.showHeadTeacherSign && (
                                      <p className="border-t border-slate-600 pt-0.5 px-1.5 whitespace-nowrap">
                                        প্রধান শিক্ষক
                                      </p>
                                    )}
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>

                          {idxInPage < pageStudents.length - 1 && (
                            <div className="border-t border-dashed border-slate-300" />
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
