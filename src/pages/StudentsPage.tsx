import React, { useEffect, useState, useMemo, useRef } from 'react';
import {
  UserPlus,
  ArrowUpCircle,
  Search,
  Trash2,
  X,
  FileSpreadsheet,
  Download,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ListChecks,
  Camera,
  Table2,
  FileCheck2,
  LayoutGrid,
  Pencil,
} from 'lucide-react';
import { PageShell } from '../components/PageShell';
import { OfficialA4Letterhead } from '../components/OfficialEmblems';
import { StudentAdmitCardStudio } from '../components/StudentAdmitCardStudio';
import { StudentSummaryDashboard } from '../components/StudentSummaryDashboard';
import { StudentPasteSheet } from '../components/StudentPasteSheet';
import { SeatPlanConfig, StudentSeatPlanStudio } from '../components/StudentSeatPlanStudio';
import { CLASS_LEVELS } from '../data/curriculum';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { RouteKey, Student, STUDENT_RELIGIONS, TeacherProfile } from '../types';
import { toBanglaDigit } from '../utils/bangla';
import {
  buildExamSeatPlan,
  EXAM_TITLE_PRESETS,
  resizePhotoToDataUrl,
} from '../utils/examPrintHelpers';
import { exportElementToA4Pdf } from '../utils/pdfExport';
import { smartExportWord } from '../utils/wordExport';
import {
  downloadStudentExcelTemplate,
  exportStudentsToExcel,
  normalizeClassLevel,
  normalizeSection,
} from '../utils/studentExcel';
import { triggerSmartPrint } from '../utils/printHelper';

const ALL_CLASSES_OPTION = 'সকল শ্রেণি';

interface StudentsPageProps {
  profile: TeacherProfile;
  onNavigate: (route: RouteKey) => void;
  initialViewMode?: 'register' | 'admit_cards' | 'seat_plan';
}

const INITIAL_STUDENTS: Student[] = [];

export default function StudentsPage({
  profile,
  onNavigate,
  initialViewMode,
}: StudentsPageProps) {
  const [students, setStudents] = useLocalStorage<Student[]>('students_list_v1', INITIAL_STUDENTS);
  const [viewMode, setViewMode] = useState<
    'register' | 'admit_cards' | 'seat_plan' | 'paste_sheet'
  >(initialViewMode || 'register');

  useEffect(() => {
    if (initialViewMode) {
      setViewMode(initialViewMode);
    }
  }, [initialViewMode]);

  const [selectedIdCardIds, setSelectedIdCardIds] = useState<string[]>([]);
  const [examTitle, setExamTitle] = useState<string>(EXAM_TITLE_PRESETS[2]);
  const [seatPlanConfig, setSeatPlanConfig] = useState<SeatPlanConfig>({
    scope: 'all',
    mode: 'mixed_pair',
    seatsPerBench: 2,
    benchesPerRoom: 12,
    roomStartNumber: 1,
    roomPrefix: 'কক্ষ নং',
  });
  const [selectedClass, setSelectedClass] = useState(() =>
    students.length > 12 ? ALL_CLASSES_OPTION : 'পঞ্চম শ্রেণি'
  );
  const [selectedSection, setSelectedSection] = useState('সকল শাখা');
  const [selectedReligion, setSelectedReligion] = useState('সকল ধর্ম');
  const [search, setSearch] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingStudentId, setEditingStudentId] = useState<string | null>(null);
  const [excelBusy, setExcelBusy] = useState(false);
  const [excelStatus, setExcelStatus] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  // Auto-heal any previously uploaded students whose class/section text differed slightly (e.g. 'শ্রেণী' vs 'শ্রেণি' or 'Class 1')
  React.useEffect(() => {
    let changed = false;
    const healed = students.map((s) => {
      const nextClass = normalizeClassLevel(s.classLevel || '', 'পঞ্চম শ্রেণি');
      const nextSection = normalizeSection(s.section || '');
      if (nextClass !== s.classLevel || nextSection !== s.section) {
        changed = true;
        return { ...s, classLevel: nextClass, section: nextSection };
      }
      return s;
    });
    if (changed) {
      setStudents(healed);
    }
  }, [students, setStudents]);

  const [form, setForm] = useState<Omit<Student, 'id'>>({
    classLevel: 'পঞ্চম শ্রেণি',
    section: 'প্রযোজ্য নয়',
    roll: '',
    name: '',
    gender: 'ছাত্র',
    religion: 'ইসলাম',
    fatherName: '',
    motherName: '',
    dob: '',
    guardianPhone: '',
    village: '',
    bloodGroup: '',
    photoDataUrl: undefined,
  });

  const filtered = useMemo(() => {
    return students.filter((s) => {
      const normClass = normalizeClassLevel(s.classLevel || '', 'পঞ্চম শ্রেণি');
      const normSec = normalizeSection(s.section || '');
      const mClass = selectedClass === ALL_CLASSES_OPTION || normClass === selectedClass;
      const mSec = selectedSection === 'সকল শাখা' || normSec === selectedSection;
      const mRel =
        selectedReligion === 'সকল ধর্ম' ||
        (selectedReligion === 'অনুল্লিখিত'
          ? !s.religion
          : (s.religion || '').trim() === selectedReligion);
      const q = search.trim().toLowerCase();
      const mSearch =
        !q ||
        String(s.name || '').toLowerCase().includes(q) ||
        String(s.roll || '').toLowerCase().includes(q) ||
        String(s.fatherName || '').toLowerCase().includes(q) ||
        String(s.religion || '').toLowerCase().includes(q);
      return mClass && mSec && mRel && mSearch;
    });
  }, [students, selectedClass, selectedSection, selectedReligion, search]);

  const seatPlanTargetStudents = useMemo(() => {
    if (seatPlanConfig.scope === 'selected') {
      const idSet = new Set(selectedIdCardIds);
      const picked = students.filter((s) => idSet.has(s.id));
      return picked.length > 0 ? picked : filtered;
    }
    if (seatPlanConfig.scope === 'filtered') {
      return filtered;
    }
    return students;
  }, [seatPlanConfig.scope, students, filtered, selectedIdCardIds]);

  const generatedSeatPlan = useMemo(
    () =>
      buildExamSeatPlan({
        students: seatPlanTargetStudents,
        mode: seatPlanConfig.mode,
        seatsPerBench: seatPlanConfig.seatsPerBench,
        benchesPerRoom: seatPlanConfig.benchesPerRoom,
        roomStartNumber: seatPlanConfig.roomStartNumber,
        roomPrefix: seatPlanConfig.roomPrefix,
      }),
    [
      seatPlanTargetStudents,
      seatPlanConfig.mode,
      seatPlanConfig.seatsPerBench,
      seatPlanConfig.benchesPerRoom,
      seatPlanConfig.roomStartNumber,
      seatPlanConfig.roomPrefix,
    ]
  );

  const resetStudentModalForm = () => {
    setEditingStudentId(null);
    setForm({
      classLevel: selectedClass === ALL_CLASSES_OPTION ? 'পঞ্চম শ্রেণি' : selectedClass,
      section: 'প্রযোজ্য নয়',
      roll: '',
      name: '',
      gender: 'ছাত্র',
      religion: 'ইসলাম',
      fatherName: '',
      motherName: '',
      dob: '',
      guardianPhone: '',
      village: '',
      bloodGroup: '',
      photoDataUrl: undefined,
    });
  };

  const openEditStudentModal = (student: Student) => {
    setEditingStudentId(student.id);
    setForm({
      classLevel: student.classLevel || 'পঞ্চম শ্রেণি',
      section: student.section || 'প্রযোজ্য নয়',
      roll: student.roll || '',
      name: student.name || '',
      gender: student.gender || 'ছাত্র',
      religion: student.religion || '',
      fatherName: student.fatherName || '',
      motherName: student.motherName || '',
      dob: student.dob || '',
      guardianPhone: student.guardianPhone || '',
      village: student.village || '',
      bloodGroup: student.bloodGroup || '',
      photoDataUrl: student.photoDataUrl,
      stipendId: student.stipendId,
      sessionYear: student.sessionYear,
    });
    setShowAddModal(true);
  };

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;

    if (editingStudentId) {
      setStudents((prev) =>
        prev.map((st) =>
          st.id === editingStudentId
            ? {
                ...st,
                ...form,
                roll: form.roll || st.roll,
              }
            : st
        )
      );
      setExcelStatus({
        type: 'success',
        message: `${form.name}-এর শিক্ষার্থী প্রোফাইল তথ্য হালনাগাদ করা হয়েছে।`,
      });
      setShowAddModal(false);
      resetStudentModalForm();
      return;
    }

    const newId = `st-${Date.now()}`;
    const resolvedRoll = form.roll || String(filtered.length + 1).padStart(2, '0');
    const createdStudent: Student = {
      ...form,
      id: newId,
      roll: resolvedRoll,
    };
    setStudents((prev) => [...prev, createdStudent]);
    setShowAddModal(false);
    resetStudentModalForm();
  };

  const handleUpdateStudentPhoto = (studentId: string, photoDataUrl: string) => {
    setStudents((prev) =>
      prev.map((st) => (st.id === studentId ? { ...st, photoDataUrl } : st))
    );
    setExcelStatus({
      type: 'success',
      message: 'শিক্ষার্থীর ছবি প্রবেশপত্রের জন্য সংরক্ষণ করা হয়েছে।',
    });
  };

  const handleModalPhotoSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const dataUrl = await resizePhotoToDataUrl(file);
      setForm((prev) => ({ ...prev, photoDataUrl: dataUrl }));
    } catch {
      // ignore invalid file
    }
  };

  const handlePromoteClass = () => {
    const idx = CLASS_LEVELS.indexOf(selectedClass);
    if (idx === -1 || idx >= CLASS_LEVELS.length - 1) return;
    const nextClass = CLASS_LEVELS[idx + 1];
    setStudents((prev) =>
      prev.map((s) => (s.classLevel === selectedClass ? { ...s, classLevel: nextClass } : s))
    );
    setSelectedClass(nextClass);
  };

  const handleExportExcel = async (scope: 'filtered' | 'all') => {
    const target = scope === 'filtered' ? filtered : students;
    if (target.length === 0) {
      setExcelStatus({
        type: 'error',
        message:
          scope === 'filtered'
            ? `${selectedClass}-এ সেভ করার মতো কোনো শিক্ষার্থী নেই।`
            : 'এক্সপোর্ট করার মতো কোনো শিক্ষার্থীর তথ্য নেই।',
      });
      return;
    }

    setExcelBusy(true);
    setExcelStatus(null);
    try {
      const fileSlug =
        scope === 'filtered'
          ? `students-${selectedClass.replace(/\s+/g, '-')}.xlsx`
          : 'all-students-list.xlsx';
      await exportStudentsToExcel(target, fileSlug);
      setExcelStatus({
        type: 'success',
        message: `${toBanglaDigit(target.length)} জন শিক্ষার্থীর তথ্য Excel (.xlsx) ফাইলে সংরক্ষণ করা হয়েছে।`,
      });
    } catch {
      setExcelStatus({
        type: 'error',
        message: 'Excel ফাইল তৈরি করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।',
      });
    } finally {
      setExcelBusy(false);
    }
  };

  const handleDownloadTemplate = async () => {
    setExcelBusy(true);
    setExcelStatus(null);
    try {
      await downloadStudentExcelTemplate(selectedClass);
      setExcelStatus({
        type: 'success',
        message: 'নমুনা Excel টেমপ্লেট (.xlsx) ডাউনলোড হয়েছে। এই ফরম্যাটে তথ্য পূরণ করে আপলোড করুন।',
      });
    } catch {
      setExcelStatus({
        type: 'error',
        message: 'নমুনা টেমপ্লেট ডাউনলোড করা যায়নি।',
      });
    } finally {
      setExcelBusy(false);
    }
  };

  const handleImportFromPasteSheet = (incoming: Student[], mode: 'append' | 'replace') => {
    if (mode === 'replace') {
      setStudents(incoming);
    } else {
      setStudents((prev) => [...prev, ...incoming]);
    }

    const distinctClasses = Array.from(new Set(incoming.map((r) => r.classLevel)));
    if (distinctClasses.length > 1) {
      setSelectedClass(ALL_CLASSES_OPTION);
    } else if (distinctClasses[0] && CLASS_LEVELS.includes(distinctClasses[0])) {
      setSelectedClass(distinctClasses[0]);
    }
    setSelectedSection('সকল শাখা');
    setSearch('');
    setViewMode('register');

    setExcelStatus({
      type: 'success',
      message:
        mode === 'replace'
          ? `কপি-পেস্ট শিট থেকে ${toBanglaDigit(incoming.length)} জন শিক্ষার্থীর তথ্য দিয়ে তালিকা প্রতিস্থাপন করা হয়েছে।`
          : `কপি-পেস্ট শিট থেকে ${toBanglaDigit(incoming.length)} জন নতুন শিক্ষার্থী তালিকায় যোগ করা হয়েছে।`,
    });
  };

  const [exportingPdf, setExportingPdf] = useState(false);
  const [exportingWord, setExportingWord] = useState(false);
  const sheetRef = useRef<HTMLDivElement>(null);
  const admitCardSheetRef = useRef<HTMLDivElement>(null);
  const seatPlanSheetRef = useRef<HTMLDivElement>(null);

  const getActivePrintableTarget = () => {
    if (viewMode === 'admit_cards') {
      return { el: admitCardSheetRef.current, prefix: 'admit-cards' };
    }
    if (viewMode === 'seat_plan') {
      return { el: seatPlanSheetRef.current, prefix: 'seat-plan' };
    }
    return { el: sheetRef.current, prefix: 'students' };
  };

  const handleExportPdf = async () => {
    const { el, prefix } = getActivePrintableTarget();
    if (!el || exportingPdf) return;
    setExportingPdf(true);
    try {
      await exportElementToA4Pdf(
        el,
        `${prefix}-${selectedClass.replace(/\s+/g, '-')}`
      );
    } catch {
      setExcelStatus({
        type: 'error',
        message: 'PDF তৈরি করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।',
      });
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
    const { el, prefix } = getActivePrintableTarget();
    if (!el || exportingWord) return;
    setExportingWord(true);
    try {
      await smartExportWord({
        element: el,
        filename: `${prefix}-${selectedClass.replace(/\s+/g, '-')}`,
        preserveColors: viewMode !== 'register',
      });
    } catch {
      setExcelStatus({
        type: 'error',
        message: 'MS Word (.docx) ফাইল তৈরি করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।',
      });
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

  const handlePrintActive = () => {
    const { el, prefix } = getActivePrintableTarget();
    triggerSmartPrint({
      element: el,
      filename: `${prefix}-${selectedClass.replace(/\s+/g, '-')}`,
    });
  };

  return (
    <PageShell
      title="শিক্ষার্থীর তথ্য, এডমিট কার্ড ও সিট প্লান"
      subtitle="শ্রেণিভিত্তিক শিক্ষার্থী তালিকা, পরীক্ষার প্রবেশপত্র (Admit Card), সিট প্লান, Excel সেভ ও পেস্ট শিট এবং A4 প্রিন্ট"
      onNavigate={onNavigate}
      onPrint={handlePrintActive}
      printLabel={
        viewMode === 'admit_cards'
          ? 'প্রবেশপত্র প্রিন্ট (A4)'
          : viewMode === 'seat_plan'
          ? 'সিট প্লান প্রিন্ট (A4)'
          : 'A4 প্রিন্ট'
      }
      actions={
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              resetStudentModalForm();
              setShowAddModal(true);
            }}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 text-xs font-semibold text-white hover:bg-emerald-700 whitespace-nowrap shrink-0"
          >
            <UserPlus className="h-4 w-4" aria-hidden="true" />
            <span>নতুন ভর্তি</span>
          </button>
          <button
            type="button"
            disabled={excelBusy}
            onClick={() => handleExportExcel(filtered.length > 0 ? 'filtered' : 'all')}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 disabled:opacity-60 whitespace-nowrap shrink-0"
          >
            {excelBusy ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
            )}
            <span>Excel সেভ</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('paste_sheet')}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3 text-xs font-semibold text-indigo-900 hover:bg-indigo-100 whitespace-nowrap shrink-0"
          >
            <Table2 className="h-4 w-4" aria-hidden="true" />
            <span>Excel পেস্ট শিট</span>
          </button>
        </div>
      }
    >
      {/* Excel / Status Notification */}
      {excelStatus && (
        <div
          role="status"
          className={`no-print mb-4 flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-xs sm:text-sm ${
            excelStatus.type === 'success'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
              : 'border-rose-200 bg-rose-50 text-rose-900'
          }`}
        >
          <div className="flex items-center gap-2 min-w-0">
            {excelStatus.type === 'success' ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" aria-hidden="true" />
            ) : (
              <AlertCircle className="h-4 w-4 text-rose-600 shrink-0" aria-hidden="true" />
            )}
            <span>{excelStatus.message}</span>
          </div>
          <button
            type="button"
            onClick={() => setExcelStatus(null)}
            aria-label="বার্তা বন্ধ করুন"
            className="p-1 opacity-70 hover:opacity-100 shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Summary Dashboard */}
      <StudentSummaryDashboard
        allStudents={students}
        filteredStudents={filtered}
        selectedClass={selectedClass}
        selectedSection={selectedSection}
      />

      {/* Filters & Excel Sheet Quick Actions */}
      <div className="no-print mb-5 rounded-2xl bg-white border border-slate-200 p-4 space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            aria-label="শ্রেণি নির্বাচন"
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium"
          >
            <option value={ALL_CLASSES_OPTION}>সকল শ্রেণি ({toBanglaDigit(students.length)})</option>
            {CLASS_LEVELS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            value={selectedSection}
            onChange={(e) => setSelectedSection(e.target.value)}
            aria-label="শাখা নির্বাচন"
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
          >
            <option value="সকল শাখা">সকল শাখা</option>
            <option value="প্রযোজ্য নয়">প্রযোজ্য নয়</option>
            <option value="ক শাখা">ক শাখা</option>
            <option value="খ শাখা">খ শাখা</option>
            <option value="গ শাখা">গ শাখা</option>
          </select>

          <select
            value={selectedReligion}
            onChange={(e) => setSelectedReligion(e.target.value)}
            aria-label="ধর্ম নির্বাচন"
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
          >
            <option value="সকল ধর্ম">সকল ধর্ম</option>
            {STUDENT_RELIGIONS.map((rel) => (
              <option key={rel} value={rel}>
                {rel}
              </option>
            ))}
            <option value="অনুল্লিখিত">অনুল্লিখিত</option>
          </select>

          <div className="relative flex-1 min-w-[200px]">
            <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="নাম, রোল বা পিতার নাম খুঁজুন..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3 py-2 text-sm"
            />
          </div>

          {selectedClass !== ALL_CLASSES_OPTION &&
            selectedClass !== 'পঞ্চম শ্রেণি' &&
            filtered.length > 0 && (
              <button
                type="button"
                onClick={handlePromoteClass}
                className="inline-flex items-center gap-1.5 rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2 text-xs font-semibold text-amber-800 hover:bg-amber-100 whitespace-nowrap"
              >
                <ArrowUpCircle className="h-4 w-4" />
                <span>শ্রেণি আপডেট (প্রমোশন)</span>
              </button>
            )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <FileSpreadsheet className="h-4 w-4 text-emerald-600 shrink-0" aria-hidden="true" />
            <span>
              Excel শীট (.xlsx / .xls / .csv) দিয়ে শিক্ষার্থীদের তথ্য সেভ ও বাল্ক আপলোড করুন
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={excelBusy}
              onClick={() => handleExportExcel('filtered')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-60 whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
              <span>{selectedClass} Excel সেভ ({toBanglaDigit(filtered.length)})</span>
            </button>
            <button
              type="button"
              disabled={excelBusy}
              onClick={() => handleExportExcel('all')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-60 whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
              <span>সকল শ্রেণির Excel ({toBanglaDigit(students.length)})</span>
            </button>
            <button
              type="button"
              disabled={excelBusy}
              onClick={handleDownloadTemplate}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60 whitespace-nowrap"
            >
              <FileSpreadsheet className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              <span>নমুনা ফরম্যাট (.xlsx)</span>
            </button>
          </div>
        </div>
      </div>

      {/* View Switcher: Register vs Admit Cards vs Seat Plan vs Paste Sheet */}
      <div className="no-print mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white border border-slate-200 p-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setViewMode('register')}
            className={`inline-flex h-10 items-center gap-2 rounded-xl px-4 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${
              viewMode === 'register'
                ? 'bg-[#0F2922] text-white'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <ListChecks className="h-4 w-4" aria-hidden="true" />
            <span>রেজিস্টার ({toBanglaDigit(filtered.length)})</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('admit_cards')}
            className={`inline-flex h-10 items-center gap-2 rounded-xl px-4 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${
              viewMode === 'admit_cards'
                ? 'bg-[#0F2922] text-white'
                : 'bg-emerald-50 text-emerald-900 border border-emerald-200 hover:bg-emerald-100'
            }`}
          >
            <FileCheck2 className="h-4 w-4" aria-hidden="true" />
            <span>প্রবেশপত্র (Admit Card)</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('seat_plan')}
            className={`inline-flex h-10 items-center gap-2 rounded-xl px-4 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${
              viewMode === 'seat_plan'
                ? 'bg-[#0F2922] text-white'
                : 'bg-amber-50 text-amber-950 border border-amber-200 hover:bg-amber-100'
            }`}
          >
            <LayoutGrid className="h-4 w-4" aria-hidden="true" />
            <span>সিট প্লান (Seat Plan)</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('paste_sheet')}
            className={`inline-flex h-10 items-center gap-2 rounded-xl px-4 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${
              viewMode === 'paste_sheet'
                ? 'bg-blue-700 text-white'
                : 'bg-blue-50 text-blue-900 border border-blue-200 hover:bg-blue-100'
            }`}
          >
            <Table2 className="h-4 w-4" aria-hidden="true" />
            <span>Excel পেস্ট শিট</span>
          </button>
        </div>
        <span className="text-xs text-slate-500 px-2">
          A4 মার্জিনবিহীন (০ মিমি) · সরাসরি প্রিন্ট ও PDF সেভ
        </span>
      </div>

      {/* Printable Views */}
      {viewMode === 'paste_sheet' ? (
        <StudentPasteSheet
          defaultClass={selectedClass}
          onImportStudents={handleImportFromPasteSheet}
          onCloseToRegister={() => setViewMode('register')}
        />
      ) : viewMode === 'admit_cards' ? (
        <StudentAdmitCardStudio
          students={students}
          filteredStudents={filtered}
          selectedClass={selectedClass}
          profile={profile}
          sheetRef={admitCardSheetRef}
          selectedIds={selectedIdCardIds}
          onChangeSelectedIds={setSelectedIdCardIds}
          onUpdateStudentPhoto={handleUpdateStudentPhoto}
          seatMapByStudentId={generatedSeatPlan.seatMapByStudentId}
          examTitle={examTitle}
          onChangeExamTitle={setExamTitle}
          onPrint={handlePrintActive}
          onExportPdf={handleExportPdf}
          exportingPdf={exportingPdf}
          onExportWord={handleExportWord}
          exportingWord={exportingWord}
        />
      ) : viewMode === 'seat_plan' ? (
        <StudentSeatPlanStudio
          students={students}
          filteredStudents={filtered}
          selectedClass={selectedClass}
          profile={profile}
          sheetRef={seatPlanSheetRef}
          selectedIds={selectedIdCardIds}
          onChangeSelectedIds={setSelectedIdCardIds}
          config={seatPlanConfig}
          onChangeConfig={setSeatPlanConfig}
          seatPlan={generatedSeatPlan}
          examTitle={examTitle}
          onChangeExamTitle={setExamTitle}
          onPrint={handlePrintActive}
          onExportPdf={handleExportPdf}
          exportingPdf={exportingPdf}
          onExportWord={handleExportWord}
          exportingWord={exportingWord}
        />
      ) : (
        <div
          ref={sheetRef}
          className="print-only-sheet rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-xs"
        >
          <OfficialA4Letterhead
            schoolName={profile.school}
            addressLine={`${profile.villagePost ? profile.villagePost + ', ' : ''}${profile.upazila}, ${profile.district}`}
            documentTitle={`শিক্ষার্থী তালিকা ও রেজিস্টার — ${selectedClass}`}
            subtitle={`মোট শিক্ষার্থী: ${toBanglaDigit(filtered.length)} জন`}
            compact
          />

          {filtered.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500">
              এই শ্রেণিতে এখনো কোনো শিক্ষার্থীর তথ্য নেই। নতুন শিক্ষার্থী যোগ করতে &lsquo;নতুন ভর্তি&rsquo; বা &lsquo;Excel পেস্ট শিট&rsquo; বাটনে ক্লিক করুন।
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-slate-300 text-xs sm:text-sm min-w-[820px]">
                <thead>
                  <tr className="bg-slate-100 text-slate-800 text-left">
                    <th className="border border-slate-300 p-2 text-center">রোল</th>
                    <th className="border border-slate-300 p-2">শিক্ষার্থীর নাম</th>
                    <th className="border border-slate-300 p-2">লিঙ্গ</th>
                    <th className="border border-slate-300 p-2">ধর্ম</th>
                    <th className="border border-slate-300 p-2">পিতা ও মাতার নাম</th>
                    <th className="border border-slate-300 p-2">জন্ম তারিখ</th>
                    <th className="border border-slate-300 p-2">মোবাইল</th>
                    <th className="border border-slate-300 p-2">গ্রাম</th>
                    <th className="no-print border border-slate-300 p-2 text-center">অ্যাকশন</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((s) => (
                    <tr key={s.id} className="hover:bg-slate-50">
                      <td className="border border-slate-300 p-2 text-center font-bold tabular-nums">
                        {toBanglaDigit(s.roll || '-')}
                      </td>
                      <td className="border border-slate-300 p-2 font-semibold">
                        <div className="flex items-center gap-2">
                          {s.photoDataUrl && (
                            <img
                              src={s.photoDataUrl}
                              alt={s.name}
                              className="h-7 w-6 rounded object-cover border border-slate-200 shrink-0"
                            />
                          )}
                          <div>
                            <span>{s.name}</span>
                            {selectedClass === ALL_CLASSES_OPTION && (
                              <p className="text-[11px] font-normal text-emerald-700">
                                {s.classLevel}
                                {s.section && s.section !== 'প্রযোজ্য নয়' ? ` · ${s.section}` : ''}
                              </p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="border border-slate-300 p-2">{s.gender || 'ছাত্র'}</td>
                      <td className="border border-slate-300 p-2 whitespace-nowrap">
                        {s.religion || '—'}
                      </td>
                      <td className="border border-slate-300 p-2 text-xs">
                        পিতা: {s.fatherName || '-'}
                        <br />
                        মাতা: {s.motherName || '-'}
                      </td>
                      <td className="border border-slate-300 p-2 tabular-nums">
                        {toBanglaDigit(s.dob || '-')}
                      </td>
                      <td className="border border-slate-300 p-2 font-mono text-xs">
                        {s.guardianPhone || '-'}
                      </td>
                      <td className="border border-slate-300 p-2">{s.village || '-'}</td>
                      <td className="no-print border border-slate-300 p-2 text-center">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => openEditStudentModal(s)}
                            title="শিক্ষার্থীর তথ্য সম্পাদনা করুন"
                            aria-label="শিক্ষার্থীর তথ্য সম্পাদনা"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700 hover:bg-blue-50"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setStudents((prev) => prev.filter((x) => x.id !== s.id))
                            }
                            aria-label="শিক্ষার্থী মুছুন"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:text-red-600 hover:bg-rose-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Add / Edit Student Modal */}
      {showAddModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <h3 className="text-lg font-bold text-slate-900">
                {editingStudentId ? 'শিক্ষার্থীর তথ্য সম্পাদনা' : 'নতুন শিক্ষার্থী ভর্তি'}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setShowAddModal(false);
                  resetStudentModalForm();
                }}
                className="p-1 text-slate-400 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleAddStudent} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">শ্রেণি</label>
                  <select
                    value={form.classLevel}
                    onChange={(e) => setForm({ ...form, classLevel: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  >
                    {CLASS_LEVELS.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">শাখা</label>
                  <select
                    value={form.section}
                    onChange={(e) => setForm({ ...form, section: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  >
                    <option value="প্রযোজ্য নয়">প্রযোজ্য নয়</option>
                    <option value="ক শাখা">ক শাখা</option>
                    <option value="খ শাখা">খ শাখা</option>
                    <option value="গ শাখা">গ শাখা</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="col-span-2">
                  <label className="block text-xs font-semibold text-slate-600 mb-1">শিক্ষার্থীর নাম</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">রোল</label>
                  <input
                    type="text"
                    value={form.roll}
                    onChange={(e) => setForm({ ...form, roll: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">পিতার নাম</label>
                  <input
                    type="text"
                    required
                    value={form.fatherName}
                    onChange={(e) => setForm({ ...form, fatherName: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">মাতার নাম</label>
                  <input
                    type="text"
                    required
                    value={form.motherName}
                    onChange={(e) => setForm({ ...form, motherName: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">লিঙ্গ</label>
                  <select
                    value={form.gender}
                    onChange={(e) =>
                      setForm({ ...form, gender: e.target.value as 'ছাত্র' | 'ছাত্রী' })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  >
                    <option value="ছাত্র">ছাত্র</option>
                    <option value="ছাত্রী">ছাত্রী</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">ধর্ম</label>
                  <select
                    value={form.religion || ''}
                    onChange={(e) => setForm({ ...form, religion: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  >
                    <option value="">নির্বাচন করুন</option>
                    {STUDENT_RELIGIONS.map((rel) => (
                      <option key={rel} value={rel}>
                        {rel}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">জন্ম তারিখ</label>
                  <input
                    type="text"
                    placeholder="১২/০৫/২০১৭"
                    value={form.dob}
                    onChange={(e) => setForm({ ...form, dob: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">মোবাইল</label>
                  <input
                    type="tel"
                    value={form.guardianPhone}
                    onChange={(e) => setForm({ ...form, guardianPhone: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">গ্রাম/ঠিকানা</label>
                  <input
                    type="text"
                    value={form.village}
                    onChange={(e) => setForm({ ...form, village: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">রক্তের গ্রুপ (ঐচ্ছিক)</label>
                  <select
                    value={form.bloodGroup || ''}
                    onChange={(e) => setForm({ ...form, bloodGroup: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  >
                    <option value="">নির্বাচন করুন</option>
                    {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map((bg) => (
                      <option key={bg} value={bg}>
                        {bg}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                <span className="text-xs font-semibold text-slate-600">
                  প্রবেশপত্রের ছবি (ঐচ্ছিক):
                </span>
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-emerald-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-50">
                  <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{form.photoDataUrl ? 'ছবি যুক্ত হয়েছে ✓' : 'ছবি আপলোড'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleModalPhotoSelected}
                    className="hidden"
                  />
                </label>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddModal(false);
                    resetStudentModalForm();
                  }}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-sm text-slate-600"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#102A23] px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-900"
                >
                  {editingStudentId ? 'আপডেট করুন' : 'সংরক্ষণ করুন'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </PageShell>
  );
}
