import React, { useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  CalendarOff,
  Check,
  CheckCircle2,
  ClipboardCheck,
  FileSpreadsheet,
  ListChecks,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  UserPlus,
  Users,
} from 'lucide-react';
import { OfficialA4Letterhead, OfficialWatermark } from '../components/OfficialEmblems';
import { PageShell } from '../components/PageShell';
import { CLASS_LEVELS } from '../data/curriculum';
import {
  buildCaBreakdownForRatio,
  EVALUATION_TERMS,
  getEvaluationSchemasForClass,
  normalizeTermName,
  PI_LEVEL_SPECS,
  resolveSubjectDetail2026,
} from '../data/evaluationSchema2026';
import { useLocalStorage } from '../hooks/useLocalStorage';
import {
  ContinuousAttendanceStore,
  DailyAttendanceStatus,
  DailyAttendanceStudentEntry,
  DailyPiLevel,
  EvaluationRecord,
  RouteKey,
  Student,
  STUDENT_RELIGIONS,
  TeacherProfile,
} from '../types';
import { getLocalIsoDate, toBanglaDigit } from '../utils/bangla';
import { exportElementToA4Pdf } from '../utils/pdfExport';
import { triggerSmartPrint } from '../utils/printHelper';
import { normalizeClassLevel } from '../utils/studentExcel';
import { smartExportWord } from '../utils/wordExport';

interface ContinuousAttendancePageProps {
  profile: TeacherProfile;
  onNavigate: (route: RouteKey) => void;
}

type AttendanceTab = 'daily' | 'monthly';

const BANGLA_MONTHS = [
  'জানুয়ারি',
  'ফেব্রুয়ারি',
  'মার্চ',
  'এপ্রিল',
  'মে',
  'জুন',
  'জুলাই',
  'আগস্ট',
  'সেপ্টেম্বর',
  'অক্টোবর',
  'নভেম্বর',
  'ডিসেম্বর',
];

const WEEKDAY_BN_SHORT = ['রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহঃ', 'শুক্র', 'শনি'];

const PI_RATIO_MAP: Record<DailyPiLevel, number> = {
  A: 0.9,
  B: 0.75,
  C: 0.55,
  D: 0.35,
};

function parseRollNum(roll: string): number {
  const map: Record<string, string> = {
    '০': '0',
    '১': '1',
    '২': '2',
    '৩': '3',
    '৪': '4',
    '৫': '5',
    '৬': '6',
    '৭': '7',
    '৮': '8',
    '৯': '9',
  };
  const norm = (roll || '').replace(/[০-৯]/g, (d) => map[d] || d);
  const n = Number.parseInt(norm, 10);
  return Number.isFinite(n) ? n : 9999;
}

function getStudentIdentityKey(s: Student): string {
  return s.id || `${normalizeClassLevel(s.classLevel)}::${s.roll}::${s.name}`;
}

function getDaysInMonth(year: number, monthIndex0: number): number {
  return new Date(year, monthIndex0 + 1, 0).getDate();
}

function formatDayIso(year: number, monthIndex0: number, day: number): string {
  return `${year}-${String(monthIndex0 + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

export default function ContinuousAttendancePage({
  profile,
  onNavigate,
}: ContinuousAttendancePageProps) {
  const [students, setStudents] = useLocalStorage<Student[]>('students_list_v1', []);
  const [evalRecords, setEvalRecords] = useLocalStorage<EvaluationRecord[]>(
    'evaluation_records_v1',
    []
  );
  const [store, setStore] = useLocalStorage<ContinuousAttendanceStore>(
    'continuous_attendance_records_v1',
    { days: {} }
  );

  const todayIso = useMemo(() => getLocalIsoDate(), []);
  const [selectedClass, setSelectedClass] = useState<string>('পঞ্চম শ্রেণি');
  const [selectedDate, setSelectedDate] = useState<string>(todayIso);
  const [selectedTerm, setSelectedTerm] = useState<string>('১ম প্রান্তিক');
  const [selectedSubject, setSelectedSubject] = useState<string>('');
  const [activeTab, setActiveTab] = useState<AttendanceTab>('daily');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusBanner, setStatusBanner] = useState<string | null>(null);
  const [showQuickAdd, setShowQuickAdd] = useState(false);
  const [quickStudent, setQuickStudent] = useState({
    roll: '',
    name: '',
    gender: 'ছাত্র' as 'ছাত্র' | 'ছাত্রী',
    religion: 'ইসলাম',
    guardianPhone: '',
  });
  const [exportingPdf, setExportingPdf] = useState(false);
  const [exportingWord, setExportingWord] = useState(false);
  const [exportingExcel, setExportingExcel] = useState(false);

  const dailySheetRef = useRef<HTMLDivElement>(null);
  const monthlySheetRef = useRef<HTMLDivElement>(null);

  const classSchemas = useMemo(
    () => getEvaluationSchemasForClass(selectedClass),
    [selectedClass]
  );

  const effectiveSubject = useMemo(() => {
    if (selectedSubject && classSchemas.some((s) => s.name === selectedSubject)) {
      return selectedSubject;
    }
    return classSchemas[0]?.name || 'আমার বাংলা বই';
  }, [selectedSubject, classSchemas]);

  const classStudents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return students
      .filter((s) => normalizeClassLevel(s.classLevel || '', 'পঞ্চম শ্রেণি') === selectedClass)
      .filter((s) => {
        if (!q) return true;
        return (
          s.name.toLowerCase().includes(q) ||
          (s.roll || '').toLowerCase().includes(q)
        );
      })
      .sort((a, b) => parseRollNum(a.roll) - parseRollNum(b.roll));
  }, [students, selectedClass, searchQuery]);

  const allClassStudents = useMemo(() => {
    return students
      .filter((s) => normalizeClassLevel(s.classLevel || '', 'পঞ্চম শ্রেণি') === selectedClass)
      .sort((a, b) => parseRollNum(a.roll) - parseRollNum(b.roll));
  }, [students, selectedClass]);

  const dayKey = `${selectedClass}::${selectedDate}`;
  const daysMap = store?.days || {};
  const currentDayRecord = daysMap[dayKey];

  const [selectedYear, selectedMonth0] = useMemo(() => {
    const parts = selectedDate.split('-');
    const y = Number.parseInt(parts[0] || '2026', 10) || 2026;
    const m = (Number.parseInt(parts[1] || '1', 10) || 1) - 1;
    return [y, Math.max(0, Math.min(11, m))];
  }, [selectedDate]);

  const daysInSelectedMonth = useMemo(
    () => getDaysInMonth(selectedYear, selectedMonth0),
    [selectedYear, selectedMonth0]
  );

  const dayNumbers = useMemo(
    () => Array.from({ length: daysInSelectedMonth }, (_, i) => i + 1),
    [daysInSelectedMonth]
  );

  const dailySummary = useMemo(() => {
    let present = 0;
    let absent = 0;
    let leave = 0;
    let unmarked = 0;
    let piAssessed = 0;
    const entries = currentDayRecord?.entries || {};

    allClassStudents.forEach((st) => {
      const k = getStudentIdentityKey(st);
      const entry = entries[k];
      if (!entry) {
        unmarked += 1;
        return;
      }
      if (entry.status === 'P') present += 1;
      else if (entry.status === 'A') absent += 1;
      else if (entry.status === 'L') leave += 1;
      if (entry.pi) piAssessed += 1;
    });

    const total = allClassStudents.length;
    const rate = total > 0 ? Math.round((present / total) * 100) : 0;
    return { total, present, absent, leave, unmarked, piAssessed, rate };
  }, [allClassStudents, currentDayRecord]);

  const updateStudentEntry = (
    studentKey: string,
    patch: Partial<DailyAttendanceStudentEntry>
  ) => {
    setStore((prev) => {
      const prevDays = prev?.days || {};
      const prevDay = prevDays[dayKey] || {
        date: selectedDate,
        classLevel: selectedClass,
        entries: {},
      };
      const prevEntry: DailyAttendanceStudentEntry = prevDay.entries?.[studentKey] || {
        status: 'P',
      };
      const nextEntry: DailyAttendanceStudentEntry = {
        ...prevEntry,
        ...patch,
        subject: patch.subject ?? prevEntry.subject ?? effectiveSubject,
      };
      return {
        ...prev,
        days: {
          ...prevDays,
          [dayKey]: {
            ...prevDay,
            isHoliday: false,
            entries: {
              ...(prevDay.entries || {}),
              [studentKey]: nextEntry,
            },
          },
        },
      };
    });
  };

  const markAllStatus = (status: DailyAttendanceStatus) => {
    if (allClassStudents.length === 0) return;
    setStore((prev) => {
      const prevDays = prev?.days || {};
      const prevDay = prevDays[dayKey] || {
        date: selectedDate,
        classLevel: selectedClass,
        entries: {},
      };
      const nextEntries: Record<string, DailyAttendanceStudentEntry> = {
        ...(prevDay.entries || {}),
      };
      allClassStudents.forEach((st) => {
        const k = getStudentIdentityKey(st);
        nextEntries[k] = {
          ...(nextEntries[k] || {}),
          status,
          subject: effectiveSubject,
        };
      });
      return {
        ...prev,
        days: {
          ...prevDays,
          [dayKey]: {
            ...prevDay,
            isHoliday: false,
            entries: nextEntries,
          },
        },
      };
    });
    setStatusBanner(
      `${selectedClass}-এর সকল শিক্ষার্থীর (${toBanglaDigit(allClassStudents.length)} জন) হাজিরা "${
        status === 'P' ? 'উপস্থিত' : status === 'A' ? 'অনুপস্থিত' : 'ছুটি'
      }" হিসেবে সংরক্ষণ করা হয়েছে।`
    );
  };

  const toggleHolidayDay = () => {
    setStore((prev) => {
      const prevDays = prev?.days || {};
      const prevDay = prevDays[dayKey] || {
        date: selectedDate,
        classLevel: selectedClass,
        entries: {},
      };
      const nextHoliday = !prevDay.isHoliday;
      return {
        ...prev,
        days: {
          ...prevDays,
          [dayKey]: {
            ...prevDay,
            isHoliday: nextHoliday,
            holidayTitle: nextHoliday ? 'সরকারি / বিদ্যালয় ছুটি' : undefined,
          },
        },
      };
    });
  };

  const clearCurrentDay = () => {
    setStore((prev) => {
      const nextDays = { ...(prev?.days || {}) };
      delete nextDays[dayKey];
      return { ...prev, days: nextDays };
    });
    setStatusBanner('আজকের নির্বাচিত তারিখের হাজিরা মুছে ফেলা হয়েছে।');
  };

  const handleQuickAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickStudent.name.trim()) return;
    const nextRoll =
      quickStudent.roll.trim() ||
      toBanglaDigit(String(allClassStudents.length + 1).padStart(2, '0'));
    const newStudent: Student = {
      id: `st-${Date.now()}`,
      classLevel: selectedClass,
      section: 'প্রযোজ্য নয়',
      roll: nextRoll,
      name: quickStudent.name.trim(),
      gender: quickStudent.gender,
      religion: quickStudent.religion,
      fatherName: '-',
      motherName: '-',
      dob: '-',
      guardianPhone: quickStudent.guardianPhone.trim() || '-',
      village: '-',
    };
    setStudents((prev) => [...prev, newStudent]);
    setQuickStudent({
      roll: '',
      name: '',
      gender: 'ছাত্র',
      religion: 'ইসলাম',
      guardianPhone: '',
    });
    setShowQuickAdd(false);
    setStatusBanner(`${newStudent.name}-কে ${selectedClass} তালিকায় যুক্ত করা হয়েছে।`);
  };

  // Monthly computed statistics per student
  const monthlyStats = useMemo(() => {
    const safeDays = store?.days || {};
    const monthPrefix = `${selectedYear}-${String(selectedMonth0 + 1).padStart(2, '0')}-`;
    const activeMonthDays = dayNumbers.filter((d) => {
      const iso = `${monthPrefix}${String(d).padStart(2, '0')}`;
      const rec = safeDays[`${selectedClass}::${iso}`];
      return rec && !rec.isHoliday && Object.keys(rec.entries || {}).length > 0;
    });

    const rows = allClassStudents.map((st) => {
      const k = getStudentIdentityKey(st);
      let present = 0;
      let absent = 0;
      let leave = 0;
      const piCounts: Record<DailyPiLevel, number> = { A: 0, B: 0, C: 0, D: 0 };

      const dayStatuses: Record<number, DailyAttendanceStudentEntry | undefined> = {};
      dayNumbers.forEach((d) => {
        const iso = `${monthPrefix}${String(d).padStart(2, '0')}`;
        const rec = safeDays[`${selectedClass}::${iso}`];
        const entry = rec && !rec.isHoliday ? rec.entries?.[k] : undefined;
        dayStatuses[d] = entry;
        if (entry) {
          if (entry.status === 'P') present += 1;
          else if (entry.status === 'A') absent += 1;
          else if (entry.status === 'L') leave += 1;
          if (entry.pi) piCounts[entry.pi] += 1;
        }
      });

      const workingDays = Math.max(activeMonthDays.length, present + absent + leave);
      const pct = workingDays > 0 ? Math.round((present / workingDays) * 100) : 0;

      // Determine dominant PI level
      const totalPi = piCounts.A + piCounts.B + piCounts.C + piCounts.D;
      let avgPi: DailyPiLevel | null = null;
      if (totalPi > 0) {
        const weighted =
          (piCounts.A * 4 + piCounts.B * 3 + piCounts.C * 2 + piCounts.D * 1) / totalPi;
        avgPi = weighted >= 3.5 ? 'A' : weighted >= 2.5 ? 'B' : weighted >= 1.5 ? 'C' : 'D';
      }

      return {
        student: st,
        studentKey: k,
        dayStatuses,
        workingDays,
        present,
        absent,
        leave,
        pct,
        meets85: workingDays > 0 && pct >= 85,
        piCounts,
        avgPi,
      };
    });

    return {
      workingDaysCount: activeMonthDays.length,
      rows,
    };
  }, [allClassStudents, dayNumbers, selectedClass, selectedMonth0, selectedYear, store?.days]);

  // Sync monthly attendance & optional PI score directly into EvaluationPage records
  const handleSyncToEvaluation = (includePiMarks: boolean) => {
    if (allClassStudents.length === 0) {
      setStatusBanner('সিঙ্ক করার জন্য নির্বাচিত শ্রেণিতে শিক্ষার্থী থাকতে হবে।');
      return;
    }

    const safeDays = store?.days || {};
    // Aggregate across ALL recorded days for this class (not only current month) for cumulative working days
    const classDayKeys = Object.keys(safeDays).filter((k) =>
      k.startsWith(`${selectedClass}::`)
    );
    const activeDayRecords = classDayKeys
      .map((k) => safeDays[k])
      .filter((r) => r && !r.isHoliday && Object.keys(r.entries || {}).length > 0);

    if (activeDayRecords.length === 0) {
      setStatusBanner('সিঙ্ক করার মতো কোনো উপস্থিতি রেকর্ড এখনো সংরক্ষিত হয়নি।');
      return;
    }

    const schema = classSchemas.find((s) => s.name === effectiveSubject) || classSchemas[0];

    setEvalRecords((prev) => {
      const next = [...prev];
      const normalizedTerm = normalizeTermName(selectedTerm);

      allClassStudents.forEach((st) => {
        const sk = getStudentIdentityKey(st);
        let present = 0;
        let piWeighted = 0;
        let piTotal = 0;

        activeDayRecords.forEach((rec) => {
          const entry = rec.entries[sk];
          if (entry?.status === 'P') present += 1;
          if (entry?.pi) {
            piWeighted += PI_RATIO_MAP[entry.pi];
            piTotal += 1;
          }
        });

        const totalWorkingDays = activeDayRecords.length;

        const idx = next.findIndex(
          (r) =>
            normalizeClassLevel(r.classLevel) === selectedClass &&
            normalizeTermName(r.term) === normalizedTerm &&
            (r.roll.trim() === st.roll.trim() ||
              r.studentName.trim() === st.name.trim())
        );

        const piRatio = piTotal > 0 ? piWeighted / piTotal : null;

        if (idx >= 0) {
          const existing = next[idx];
          const updatedDetails = { ...(existing.subjectDetails || {}) };

          if (includePiMarks && piRatio !== null && schema) {
            const curDetail = resolveSubjectDetail2026(existing, schema);
            const built = buildCaBreakdownForRatio(schema, piRatio);
            updatedDetails[schema.name] = {
              ...curDetail,
              continuousMarks: built.continuousMarks,
              caBreakdown: built.caBreakdown,
              piRemark: `দৈনিক গড় PI (${Math.round(piRatio * 100)}%) থেকে সিঙ্ককৃত`,
            };
          }

          next[idx] = {
            ...existing,
            attendanceDays: present,
            totalWorkingDays,
            subjectDetails: updatedDetails,
          };
        } else {
          const updatedDetails: EvaluationRecord['subjectDetails'] = {};
          if (includePiMarks && piRatio !== null && schema) {
            const built = buildCaBreakdownForRatio(schema, piRatio);
            updatedDetails[schema.name] = {
              continuousMarks: built.continuousMarks,
              caBreakdown: built.caBreakdown,
              summativeMarks: 0,
              piRemark: `দৈনিক গড় PI থেকে সিঙ্ককৃত`,
            };
          }

          next.push({
            id: `ev-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            classLevel: selectedClass,
            term: normalizedTerm,
            roll: st.roll,
            studentName: st.name,
            bangla: 0,
            english: 0,
            math: 0,
            science: 0,
            bgs: 0,
            religion: 0,
            attendanceDays: present,
            totalWorkingDays,
            personalQualities: { activity: 'ক', discipline: 'ক', behavior: 'ক' },
            subjectDetails: updatedDetails,
          });
        }
      });

      return next;
    });

    setStatusBanner(
      includePiMarks
        ? `${selectedClass} (${selectedTerm}) মূল্যায়ন রেকর্ডে মোট ${toBanglaDigit(
            activeDayRecords.length
          )} কার্যদিবসের উপস্থিতি ও "${effectiveSubject}"-এর PI ধারাবাহিক নম্বর সিঙ্ক করা হয়েছে।`
        : `${selectedClass} (${selectedTerm}) মূল্যায়ন রেকর্ডে মোট ${toBanglaDigit(
            activeDayRecords.length
          )} কার্যদিবসের উপস্থিতি সিঙ্ক করা হয়েছে।`
    );
  };

  const getActiveElement = () =>
    activeTab === 'daily' ? dailySheetRef.current : monthlySheetRef.current;

  const activeFilename =
    activeTab === 'daily'
      ? `daily-attendance-ca-${selectedClass}-${selectedDate}`.replace(/\s+/g, '-')
      : `monthly-attendance-register-${selectedClass}-${selectedYear}-${selectedMonth0 + 1}`.replace(
          /\s+/g,
          '-'
        );

  const handleExportPdf = async () => {
    const el = getActiveElement();
    if (!el || exportingPdf) return;
    setExportingPdf(true);
    try {
      await exportElementToA4Pdf(el, activeFilename, {
        orientation: activeTab === 'monthly' ? 'landscape' : 'portrait',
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
    const el = getActiveElement();
    if (!el || exportingWord) return;
    setExportingWord(true);
    try {
      await smartExportWord({
        element: el,
        filename: activeFilename,
        orientation: activeTab === 'monthly' ? 'landscape' : 'portrait',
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

  const handleExportExcel = async () => {
    if (allClassStudents.length === 0 || exportingExcel) return;
    setExportingExcel(true);
    try {
      const XLSX = await import('xlsx');
      const rows = monthlyStats.rows.map((r) => {
        const rowObj: Record<string, string | number> = {
          'রোল': r.student.roll,
          'শিক্ষার্থীর নাম': r.student.name,
          'শাখা': r.student.section,
        };
        dayNumbers.forEach((d) => {
          const entry = r.dayStatuses[d];
          rowObj[toBanglaDigit(d)] = entry
            ? entry.pi
              ? `${entry.status}(${entry.pi})`
              : entry.status
            : '-';
        });
        rowObj['মোট কার্যদিবস'] = r.workingDays;
        rowObj['উপস্থিত (P)'] = r.present;
        rowObj['অনুপস্থিত (A)'] = r.absent;
        rowObj['ছুটি (L)'] = r.leave;
        rowObj['উপস্থিতির হার (%)'] = `${r.pct}%`;
        rowObj['৮৫% যাচাই'] = r.meets85 ? 'উত্তীর্ণ' : 'সহায়তা প্রয়োজন';
        rowObj['গড় PI'] = r.avgPi || '-';
        return rowObj;
      });

      const ws = XLSX.utils.json_to_sheet(rows);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Attendance_CA');
      XLSX.writeFile(
        wb,
        `attendance-ca-${selectedClass}-${selectedYear}-${selectedMonth0 + 1}.xlsx`.replace(
          /\s+/g,
          '-'
        )
      );
      setStatusBanner('মাসিক হাজিরা ও ধারাবাহিক মূল্যায়ন Excel (.xlsx) ডাউনলোড হয়েছে।');
    } catch {
      setStatusBanner('Excel ফাইল তৈরি করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।');
    } finally {
      setExportingExcel(false);
    }
  };

  return (
    <PageShell
      title="শ্রেণিভিত্তিক ধারাবাহিক মূল্যায়ন হাজিরা"
      subtitle="দৈনিক উপস্থিতি, বিষয়ভিত্তিক পারদর্শিতার সূচক (PI), বাড়ির কাজ ও মাসিক ৮৫% উপস্থিতি যাচাই খাতা"
      onNavigate={onNavigate}
      onPrint={() =>
        triggerSmartPrint({
          element: getActiveElement(),
          filename: activeFilename,
          orientation: activeTab === 'monthly' ? 'landscape' : 'portrait',
        })
      }
      printLabel={activeTab === 'daily' ? 'দৈনিক শীট প্রিন্ট' : 'মাসিক খাতা প্রিন্ট'}
      onExportPdf={handleExportPdf}
      exportingPdf={exportingPdf}
      onExportWord={handleExportWord}
      exportingWord={exportingWord}
      actions={
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={allClassStudents.length === 0 || exportingExcel}
            onClick={() => void handleExportExcel()}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 disabled:opacity-50 whitespace-nowrap shrink-0"
          >
            <FileSpreadsheet className="h-4 w-4 text-emerald-700" aria-hidden="true" />
            <span>Excel (.xlsx)</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('evaluation')}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <span>মূল্যায়ন রেজিস্টার</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      }
    >
      {/* Top Filter & Workspace Bar */}
      <div className="no-print mb-5 rounded-2xl border border-stone-200 bg-white p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-3.5">
          <div className="inline-flex flex-wrap gap-1.5 rounded-xl bg-stone-100 p-1">
            <button
              type="button"
              onClick={() => setActiveTab('daily')}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'daily'
                  ? 'bg-[#0F2922] text-white'
                  : 'text-slate-700 hover:bg-white/70'
              }`}
            >
              <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
              <span>দৈনিক হাজিরা ও PI মূল্যায়ন</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('monthly')}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'monthly'
                  ? 'bg-[#0F2922] text-white'
                  : 'text-slate-700 hover:bg-white/70'
              }`}
            >
              <ListChecks className="h-4 w-4" aria-hidden="true" />
              <span>মাসিক হাজিরা খাতা (৮৫% যাচাই)</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-600 tabular-nums">
            <span>{selectedClass}</span>
            <span aria-hidden="true">·</span>
            <span>মোট শিক্ষার্থী: {toBanglaDigit(allClassStudents.length)} জন</span>
            <span aria-hidden="true">·</span>
            <span className="text-emerald-800">
              উপস্থিতির হার: {toBanglaDigit(dailySummary.rate)}%
            </span>
          </div>
        </div>

        {/* Selectors Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">শ্রেণি</label>
            <select
              value={selectedClass}
              onChange={(e) => {
                setSelectedClass(e.target.value);
                setStatusBanner(null);
              }}
              className="w-full h-10 rounded-xl border border-stone-200 bg-stone-50 px-3 text-xs sm:text-sm font-semibold text-slate-900"
            >
              {CLASS_LEVELS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              তারিখ / মাস নির্বাচন
            </label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => {
                if (e.target.value) setSelectedDate(e.target.value);
              }}
              className="w-full h-10 rounded-xl border border-stone-200 bg-stone-50 px-3 text-xs sm:text-sm font-semibold text-slate-900 tabular-nums"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">প্রান্তিক</label>
            <select
              value={selectedTerm}
              onChange={(e) => setSelectedTerm(e.target.value)}
              className="w-full h-10 rounded-xl border border-stone-200 bg-stone-50 px-3 text-xs sm:text-sm font-semibold text-slate-900"
            >
              {EVALUATION_TERMS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              মূল্যায়নের বিষয়
            </label>
            <select
              value={effectiveSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="w-full h-10 rounded-xl border border-stone-200 bg-stone-50 px-3 text-xs sm:text-sm font-semibold text-slate-900"
            >
              {classSchemas.map((s) => (
                <option key={s.id} value={s.name}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              রোল বা নাম খুঁজুন
            </label>
            <div className="relative">
              <Search
                className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="নাম / রোল..."
                className="w-full h-10 rounded-xl border border-stone-200 bg-stone-50 pl-9 pr-3 text-xs sm:text-sm"
              />
            </div>
          </div>
        </div>

        {/* Action Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-stone-100">
          {activeTab === 'daily' ? (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => markAllStatus('P')}
                disabled={allClassStudents.length === 0}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-800 disabled:opacity-50 whitespace-nowrap"
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>সবাই উপস্থিত (P)</span>
              </button>
              <button
                type="button"
                onClick={toggleHolidayDay}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                  currentDayRecord?.isHoliday
                    ? 'border-amber-600 bg-amber-100 text-amber-950'
                    : 'border-stone-200 bg-white text-slate-700 hover:bg-stone-50'
                }`}
              >
                <CalendarOff className="h-4 w-4" aria-hidden="true" />
                <span>
                  {currentDayRecord?.isHoliday
                    ? 'ছুটির দিন সক্রিয় (বাতিল করুন)'
                    : 'আজ ছুটি / বন্ধ চিহ্নিত করুন'}
                </span>
              </button>
              <button
                type="button"
                onClick={clearCurrentDay}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-rose-50 hover:text-rose-800 whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>আজকের তথ্য মুছুন</span>
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleSyncToEvaluation(false)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#0F2922] px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-950 whitespace-nowrap"
              >
                <RefreshCw className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                <span>উপস্থিতি মূল্যায়ন রেকর্ডে সিঙ্ক করুন</span>
              </button>
              <button
                type="button"
                onClick={() => handleSyncToEvaluation(true)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-emerald-700 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-950 hover:bg-emerald-100 whitespace-nowrap"
              >
                <ClipboardCheck className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                <span>উপস্থিতি + PI নম্বর সিঙ্ক ({effectiveSubject})</span>
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => setShowQuickAdd((v) => !v)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-stone-100 whitespace-nowrap"
          >
            <UserPlus className="h-4 w-4 text-emerald-700" aria-hidden="true" />
            <span>দ্রুত শিক্ষার্থী যোগ</span>
          </button>
        </div>

        {/* Inline Quick Student Form */}
        {showQuickAdd && (
          <form
            onSubmit={handleQuickAddStudent}
            className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-3.5 grid grid-cols-1 sm:grid-cols-6 gap-2.5 items-end"
          >
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">রোল</label>
              <input
                type="text"
                value={quickStudent.roll}
                onChange={(e) => setQuickStudent({ ...quickStudent, roll: e.target.value })}
                placeholder="০১"
                className="w-full h-9 rounded-lg border border-stone-200 bg-white px-2.5 text-xs"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                শিক্ষার্থীর নাম *
              </label>
              <input
                type="text"
                required
                value={quickStudent.name}
                onChange={(e) => setQuickStudent({ ...quickStudent, name: e.target.value })}
                placeholder="শিক্ষার্থীর পূর্ণ নাম"
                className="w-full h-9 rounded-lg border border-stone-200 bg-white px-2.5 text-xs"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">লিঙ্গ</label>
              <select
                value={quickStudent.gender}
                onChange={(e) =>
                  setQuickStudent({
                    ...quickStudent,
                    gender: e.target.value as 'ছাত্র' | 'ছাত্রী',
                  })
                }
                className="w-full h-9 rounded-lg border border-stone-200 bg-white px-2 text-xs"
              >
                <option value="ছাত্র">ছাত্র</option>
                <option value="ছাত্রী">ছাত্রী</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">ধর্ম</label>
              <select
                value={quickStudent.religion}
                onChange={(e) => setQuickStudent({ ...quickStudent, religion: e.target.value })}
                className="w-full h-9 rounded-lg border border-stone-200 bg-white px-2 text-xs"
              >
                {STUDENT_RELIGIONS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="submit"
              className="inline-flex h-9 items-center justify-center gap-1 rounded-lg bg-emerald-700 px-3 text-xs font-semibold text-white hover:bg-emerald-800"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>যুক্ত করুন</span>
            </button>
          </form>
        )}
      </div>

      {statusBanner && (
        <div
          role="status"
          className="no-print mb-4 flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs sm:text-sm font-medium text-emerald-950"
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
            বন্ধ করুন
          </button>
        </div>
      )}

      {/* TAB 1: DAILY ENTRY + PRINTABLE DAILY SHEET */}
      {activeTab === 'daily' && (
        <div className="space-y-5">
          {/* Summary Strip */}
          <div className="no-print grid grid-cols-2 sm:grid-cols-5 gap-3">
            <div className="rounded-xl border border-stone-200 bg-white p-3.5">
              <p className="text-xs text-slate-500">মোট শিক্ষার্থী</p>
              <p className="text-xl font-bold text-slate-900 tabular-nums mt-0.5">
                {toBanglaDigit(dailySummary.total)} জন
              </p>
            </div>
            <div className="rounded-xl border border-stone-200 bg-white p-3.5">
              <p className="text-xs text-slate-500">উপস্থিত (P)</p>
              <p className="text-xl font-bold text-emerald-800 tabular-nums mt-0.5">
                {toBanglaDigit(dailySummary.present)} জন
              </p>
            </div>
            <div className="rounded-xl border border-stone-200 bg-white p-3.5">
              <p className="text-xs text-slate-500">অনুপস্থিত (A)</p>
              <p className="text-xl font-bold text-rose-700 tabular-nums mt-0.5">
                {toBanglaDigit(dailySummary.absent)} জন
              </p>
            </div>
            <div className="rounded-xl border border-stone-200 bg-white p-3.5">
              <p className="text-xs text-slate-500">ছুটি (L)</p>
              <p className="text-xl font-bold text-amber-700 tabular-nums mt-0.5">
                {toBanglaDigit(dailySummary.leave)} জন
              </p>
            </div>
            <div className="rounded-xl border border-stone-200 bg-white p-3.5 col-span-2 sm:col-span-1">
              <p className="text-xs text-slate-500">দৈনিক PI যাচাই</p>
              <p className="text-xl font-bold text-sky-800 tabular-nums mt-0.5">
                {toBanglaDigit(dailySummary.piAssessed)} / {toBanglaDigit(dailySummary.total)}
              </p>
            </div>
          </div>

          {currentDayRecord?.isHoliday && (
            <div className="no-print rounded-2xl border border-amber-300 bg-amber-50 p-4 flex items-center gap-3 text-sm font-semibold text-amber-950">
              <CalendarOff className="h-5 w-5 text-amber-700 shrink-0" aria-hidden="true" />
              <span>
                এই তারিখটি ({toBanglaDigit(selectedDate)}) ছুটি / বিদ্যালয় বন্ধ হিসেবে চিহ্নিত আছে।
                পুনরায় হাজিরা নিতে "আজ ছুটি বাতিল করুন" বাটনে চাপ দিন অথবা যেকোনো শিক্ষার্থীর উপস্থিতি নির্বাচন করুন।
              </span>
            </div>
          )}

          {allClassStudents.length === 0 ? (
            <div className="rounded-2xl border border-stone-200 bg-white p-8 text-center space-y-3">
              <Users className="h-9 w-9 text-slate-400 mx-auto" aria-hidden="true" />
              <h2 className="text-base font-bold text-slate-900">
                {selectedClass}-তে এখনো কোনো শিক্ষার্থী যুক্ত নেই
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                উপরের "দ্রুত শিক্ষার্থী যোগ" বাটন থেকে অথবা শিক্ষার্থী প্রোফাইল / Excel আপলোডের মাধ্যমে শিক্ষার্থী যুক্ত করুন।
              </p>
              <div className="flex flex-wrap justify-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowQuickAdd(true)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>এখনই শিক্ষার্থী যোগ করুন</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('students')}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-stone-100"
                >
                  <span>শিক্ষার্থী প্রোফাইল খুলুন</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-3 no-print">
              {classStudents.map((st) => {
                const k = getStudentIdentityKey(st);
                const entry = currentDayRecord?.entries?.[k];
                const curStatus = entry?.status;

                return (
                  <article
                    key={k}
                    className="rounded-2xl border border-stone-200 bg-white p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                  >
                    {/* Student Info */}
                    <div className="min-w-0 lg:w-64 shrink-0">
                      <div className="flex items-center gap-2 text-xs text-slate-500 tabular-nums">
                        <span className="font-bold text-emerald-900">
                          রোল {toBanglaDigit(st.roll)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{st.gender}</span>
                        {st.religion && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{st.religion}</span>
                          </>
                        )}
                      </div>
                      <h3 className="text-sm sm:text-base font-bold text-slate-900 truncate mt-0.5">
                        {st.name}
                      </h3>
                      {st.guardianPhone && st.guardianPhone !== '-' && (
                        <p className="text-[11px] text-slate-500 tabular-nums mt-0.5">
                          অভিভাবক: {st.guardianPhone}
                        </p>
                      )}
                    </div>

                    {/* Attendance Toggle */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      {(
                        [
                          {
                            code: 'P' as DailyAttendanceStatus,
                            label: 'উপস্থিত',
                            active: 'bg-emerald-700 text-white border-emerald-700',
                          },
                          {
                            code: 'A' as DailyAttendanceStatus,
                            label: 'অনুপস্থিত',
                            active: 'bg-rose-700 text-white border-rose-700',
                          },
                          {
                            code: 'L' as DailyAttendanceStatus,
                            label: 'ছুটি',
                            active: 'bg-amber-600 text-white border-amber-600',
                          },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.code}
                          type="button"
                          onClick={() => updateStudentEntry(k, { status: opt.code })}
                          className={`min-h-[40px] rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                            curStatus === opt.code
                              ? opt.active
                              : 'border-stone-200 bg-stone-50 text-slate-700 hover:bg-stone-100'
                          }`}
                        >
                          {opt.label} ({opt.code})
                        </button>
                      ))}
                    </div>

                    {/* Daily PI Rating */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      {PI_LEVEL_SPECS.map((pi) => {
                        const isPiActive = entry?.pi === pi.key;
                        return (
                          <button
                            key={pi.key}
                            type="button"
                            title={pi.title}
                            onClick={() =>
                              updateStudentEntry(k, {
                                status: curStatus || 'P',
                                pi: isPiActive ? undefined : (pi.key as DailyPiLevel),
                              })
                            }
                            className={`min-h-[38px] rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                              isPiActive
                                ? pi.activeClass
                                : 'border-stone-200 bg-white text-slate-700 hover:bg-stone-50'
                            }`}
                          >
                            {pi.indicatorSymbol} {pi.key}
                          </button>
                        );
                      })}

                      <button
                        type="button"
                        onClick={() =>
                          updateStudentEntry(k, {
                            status: curStatus || 'P',
                            homeworkDone: !entry?.homeworkDone,
                          })
                        }
                        className={`min-h-[38px] inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                          entry?.homeworkDone
                            ? 'border-sky-700 bg-sky-700 text-white'
                            : 'border-stone-200 bg-white text-slate-700 hover:bg-stone-50'
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>বাড়ির কাজ</span>
                      </button>
                    </div>

                    {/* Quick Note */}
                    <div className="lg:w-44 shrink-0">
                      <input
                        type="text"
                        value={entry?.note || ''}
                        onChange={(e) =>
                          updateStudentEntry(k, {
                            status: curStatus || 'P',
                            note: e.target.value,
                          })
                        }
                        placeholder="মন্তব্য (ঐচ্ছিক)"
                        className="w-full h-9 rounded-lg border border-stone-200 bg-stone-50 px-2.5 text-xs"
                      />
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Printable Daily Attendance & CA Register Sheet */}
          {allClassStudents.length > 0 && (
            <section
              ref={dailySheetRef}
              className="a4-paper-sheet relative rounded-2xl border border-stone-200 bg-white p-5 sm:p-8"
            >
              <OfficialWatermark />
              <OfficialA4Letterhead
                schoolName={profile.school || '৮২ নং কোলা সরকারি প্রাথমিক বিদ্যালয়'}
                addressLine={`${profile.villagePost ? `${profile.villagePost}, ` : ''}${profile.upazila || 'আশাশুনি'}, ${profile.district || 'সাতক্ষীরা'}`}
                documentTitle={`দৈনিক হাজিরা ও ধারাবাহিক মূল্যায়ন শীট — ${selectedClass}`}
                subtitle={`তারিখ: ${toBanglaDigit(selectedDate)} · প্রান্তিক: ${selectedTerm} · বিষয়: ${effectiveSubject}`}
              />

              <div className="mt-4 overflow-x-auto">
                <table className="w-full border-collapse text-xs">
                  <thead>
                    <tr className="bg-stone-100 text-slate-900">
                      <th className="border border-slate-300 px-2 py-2 text-center w-14">রোল</th>
                      <th className="border border-slate-300 px-2.5 py-2 text-left">
                        শিক্ষার্থীর নাম
                      </th>
                      <th className="border border-slate-300 px-2 py-2 text-center w-24">
                        উপস্থিতি
                      </th>
                      <th className="border border-slate-300 px-2 py-2 text-center w-28">
                        পারদর্শিতার সূচক (PI)
                      </th>
                      <th className="border border-slate-300 px-2 py-2 text-center w-24">
                        বাড়ির কাজ
                      </th>
                      <th className="border border-slate-300 px-2.5 py-2 text-left">
                        মূল্যায়ন মন্তব্য
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {allClassStudents.map((st) => {
                      const k = getStudentIdentityKey(st);
                      const entry = currentDayRecord?.entries?.[k];
                      const statusLabel =
                        entry?.status === 'P'
                          ? 'উপস্থিত (P)'
                          : entry?.status === 'A'
                          ? 'অনুপস্থিত (A)'
                          : entry?.status === 'L'
                          ? 'ছুটি (L)'
                          : '—';
                      const piSpec = entry?.pi
                        ? PI_LEVEL_SPECS.find((p) => p.key === entry.pi)
                        : null;

                      return (
                        <tr key={k}>
                          <td className="border border-slate-300 px-2 py-1.5 text-center font-bold tabular-nums">
                            {toBanglaDigit(st.roll)}
                          </td>
                          <td className="border border-slate-300 px-2.5 py-1.5 font-semibold">
                            {st.name}
                          </td>
                          <td className="border border-slate-300 px-2 py-1.5 text-center">
                            {statusLabel}
                          </td>
                          <td className="border border-slate-300 px-2 py-1.5 text-center">
                            {piSpec ? `${piSpec.indicatorSymbol} ${piSpec.shortLabel}` : '—'}
                          </td>
                          <td className="border border-slate-300 px-2 py-1.5 text-center">
                            {entry?.homeworkDone ? 'সম্পন্ন ✓' : '—'}
                          </td>
                          <td className="border border-slate-300 px-2.5 py-1.5">
                            {entry?.note || '—'}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="mt-8 flex items-end justify-between text-xs text-slate-700 pt-4">
                <div>
                  <p>
                    মোট শিক্ষার্থী: {toBanglaDigit(dailySummary.total)} · উপস্থিত:{' '}
                    {toBanglaDigit(dailySummary.present)} · অনুপস্থিত:{' '}
                    {toBanglaDigit(dailySummary.absent)} · ছুটি: {toBanglaDigit(dailySummary.leave)}
                  </p>
                </div>
                <div className="text-center">
                  <div className="border-t border-slate-400 w-44 pt-1 font-semibold">
                    শ্রেণি শিক্ষকের স্বাক্ষর
                  </div>
                </div>
              </div>
            </section>
          )}
        </div>
      )}

      {/* TAB 2: MONTHLY MATRIX & 85% ATTENDANCE VERIFICATION */}
      {activeTab === 'monthly' && (
        <section
          ref={monthlySheetRef}
          className="a4-landscape-sheet relative rounded-2xl border border-stone-200 bg-white p-4 sm:p-6 space-y-4"
        >
          <OfficialWatermark />
          <OfficialA4Letterhead
            schoolName={profile.school || '৮২ নং কোলা সরকারি প্রাথমিক বিদ্যালয়'}
            addressLine={`${profile.villagePost ? `${profile.villagePost}, ` : ''}${profile.upazila || 'আশাশুনি'}, ${profile.district || 'সাতক্ষীরা'}`}
            documentTitle={`মাসিক হাজিরা ও ধারাবাহিক মূল্যায়ন রেজিস্টার — ${selectedClass}`}
            subtitle={`মাস: ${BANGLA_MONTHS[selectedMonth0]} ${toBanglaDigit(
              selectedYear
            )} · সক্রিয় কার্যদিবস: ${toBanglaDigit(
              monthlyStats.workingDaysCount
            )} দিন · ন্যূনতম ৮৫% উপস্থিতি যাচাইসহ`}
          />

          <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-200 bg-stone-50 px-4 py-2.5 text-xs">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
                <Calendar className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                <span>সংকেত: P = উপস্থিত · A = অনুপস্থিত · L = ছুটি</span>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <label className="font-semibold text-slate-700">মাস:</label>
              <select
                value={selectedMonth0}
                onChange={(e) => {
                  const m = Number(e.target.value);
                  setSelectedDate(formatDayIso(selectedYear, m, 1));
                }}
                className="h-8 rounded-lg border border-stone-200 bg-white px-2 text-xs font-semibold"
              >
                {BANGLA_MONTHS.map((mName, idx) => (
                  <option key={mName} value={idx}>
                    {mName}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {monthlyStats.rows.length === 0 ? (
            <div className="rounded-xl border border-stone-200 bg-stone-50 p-6 text-center text-xs sm:text-sm text-slate-600">
              নির্বাচিত শ্রেণিতে শিক্ষার্থী তালিকা পাওয়া যায়নি।
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-[10px] sm:text-[11px] tabular-nums">
                <thead>
                  <tr className="bg-stone-100 text-slate-900">
                    <th className="border border-slate-300 px-1.5 py-1.5 text-center">রোল</th>
                    <th className="border border-slate-300 px-2 py-1.5 text-left min-w-[120px]">
                      শিক্ষার্থীর নাম
                    </th>
                    {dayNumbers.map((d) => {
                      const dow = new Date(selectedYear, selectedMonth0, d).getDay();
                      const isWeekend = dow === 5 || dow === 6;
                      return (
                        <th
                          key={d}
                          title={`${toBanglaDigit(d)} ${BANGLA_MONTHS[selectedMonth0]} (${WEEKDAY_BN_SHORT[dow]})`}
                          className={`border border-slate-300 px-1 py-1 text-center min-w-[20px] ${
                            isWeekend ? 'bg-amber-50 text-amber-900' : ''
                          }`}
                        >
                          {toBanglaDigit(d)}
                        </th>
                      );
                    })}
                    <th className="border border-slate-300 px-1.5 py-1.5 text-center">উপঃ</th>
                    <th className="border border-slate-300 px-1.5 py-1.5 text-center">অনুঃ</th>
                    <th className="border border-slate-300 px-1.5 py-1.5 text-center">হার %</th>
                    <th className="border border-slate-300 px-2 py-1.5 text-center">৮৫% যাচাই</th>
                    <th className="border border-slate-300 px-1.5 py-1.5 text-center">গড় PI</th>
                  </tr>
                </thead>
                <tbody>
                  {monthlyStats.rows.map((row) => (
                    <tr key={row.studentKey}>
                      <td className="border border-slate-300 px-1.5 py-1 text-center font-bold">
                        {toBanglaDigit(row.student.roll)}
                      </td>
                      <td className="border border-slate-300 px-2 py-1 font-semibold">
                        {row.student.name}
                      </td>
                      {dayNumbers.map((d) => {
                        const entry = row.dayStatuses[d];
                        const dow = new Date(selectedYear, selectedMonth0, d).getDay();
                        const isWeekend = dow === 5 || dow === 6;
                        return (
                          <td
                            key={d}
                            className={`border border-slate-300 px-0.5 py-1 text-center font-semibold ${
                              entry?.status === 'P'
                                ? 'text-emerald-800'
                                : entry?.status === 'A'
                                ? 'text-rose-700 bg-rose-50/50'
                                : entry?.status === 'L'
                                ? 'text-amber-800 bg-amber-50/40'
                                : isWeekend
                                ? 'bg-stone-50 text-slate-400'
                                : 'text-slate-300'
                            }`}
                          >
                            {entry ? entry.status : isWeekend ? '·' : ''}
                          </td>
                        );
                      })}
                      <td className="border border-slate-300 px-1.5 py-1 text-center font-bold text-emerald-800">
                        {toBanglaDigit(row.present)}
                      </td>
                      <td className="border border-slate-300 px-1.5 py-1 text-center text-rose-700">
                        {toBanglaDigit(row.absent)}
                      </td>
                      <td className="border border-slate-300 px-1.5 py-1 text-center font-bold">
                        {row.workingDays > 0 ? `${toBanglaDigit(row.pct)}%` : '—'}
                      </td>
                      <td className="border border-slate-300 px-2 py-1 text-center">
                        {row.workingDays === 0 ? (
                          <span className="text-slate-400">—</span>
                        ) : row.meets85 ? (
                          <span className="inline-flex items-center gap-1 font-semibold text-emerald-800">
                            <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                            <span>উত্তীর্ণ</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 font-semibold text-rose-700">
                            <AlertCircle className="h-3 w-3 shrink-0" aria-hidden="true" />
                            <span>কম</span>
                          </span>
                        )}
                      </td>
                      <td className="border border-slate-300 px-1.5 py-1 text-center font-bold">
                        {row.avgPi || '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="pt-8 flex items-end justify-between text-xs text-slate-700">
            <div>
              <p>
                মোট কার্যদিবস: {toBanglaDigit(monthlyStats.workingDaysCount)} দিন · ৮৫%+ উপস্থিত:{' '}
                {toBanglaDigit(monthlyStats.rows.filter((r) => r.meets85).length)} জন
              </p>
            </div>
            <div className="flex gap-10">
              <div className="text-center">
                <div className="border-t border-slate-400 w-36 pt-1 font-semibold">
                  শ্রেণি শিক্ষক
                </div>
              </div>
              <div className="text-center">
                <div className="border-t border-slate-400 w-36 pt-1 font-semibold">
                  প্রধান শিক্ষক
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </PageShell>
  );
}
