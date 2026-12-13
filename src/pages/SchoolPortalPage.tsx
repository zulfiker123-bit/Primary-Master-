import React, { useMemo, useRef, useState } from 'react';
import {
  Award,
  Building2,
  Camera,
  CheckCircle2,
  ExternalLink,
  Globe,
  GraduationCap,
  Image as ImageIcon,
  Pencil,
  Plus,
  Search,
  Trash2,
  UserCheck,
  UserPlus,
  Users,
} from 'lucide-react';
import {
  DPE_LOGO_SRC,
  GOVT_MONOGRAM_SRC,
  OfficialA4Letterhead,
  OfficialWatermark,
} from '../components/OfficialEmblems';
import { PageShell } from '../components/PageShell';
import { CLASS_LEVELS, OFFICIAL_PORTALS } from '../data/curriculum';
import {
  EVALUATION_TERMS,
  getEvaluationSchemasForClass,
  normalizeTermName,
  resolveSubjectDetail2026,
} from '../data/evaluationSchema2026';
import { buildDefaultSchoolPortalStore } from '../data/schoolDefaults';
import { useLocalStorage } from '../hooks/useLocalStorage';
import {
  ContinuousAttendanceStore,
  EvaluationRecord,
  GalleryPhotoItem,
  OnlineAdmissionApplication,
  PortalLinkItem,
  RouteKey,
  SchoolPortalStore,
  SmcMember,
  StaffDirectoryMember,
  Student,
  STUDENT_RELIGIONS,
  TeacherProfile,
} from '../types';
import {
  calculateGpaGrade,
  calculateNctbPrimaryGrade,
  getSubjectPassMarks,
  toBanglaDigit,
} from '../utils/bangla';
import { exportElementToA4Pdf } from '../utils/pdfExport';
import { triggerSmartPrint } from '../utils/printHelper';
import { normalizeClassLevel } from '../utils/studentExcel';
import { smartExportWord } from '../utils/wordExport';

interface SchoolPortalPageProps {
  profile: TeacherProfile;
  onNavigate: (route: RouteKey) => void;
}

type PortalTab = 'about' | 'admission' | 'student_corner' | 'staff_smc' | 'gallery_portals';

function compressImageToDataUrl(
  file: File,
  maxWidth = 480,
  maxHeight = 360,
  quality = 0.72
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(maxWidth / img.width, maxHeight / img.height, 1);
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas unavailable'));
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = () => reject(new Error('Image load error'));
      img.src = String(reader.result || '');
    };
    reader.onerror = () => reject(new Error('File read error'));
    reader.readAsDataURL(file);
  });
}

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

export default function SchoolPortalPage({
  profile,
  onNavigate,
}: SchoolPortalPageProps) {
  const defaultStore = useMemo(() => buildDefaultSchoolPortalStore(profile), [profile]);
  const [store, setStore] = useLocalStorage<SchoolPortalStore>(
    'school_portal_data_v1',
    defaultStore
  );
  const [students, setStudents] = useLocalStorage<Student[]>('students_list_v1', []);
  const [evalRecords] = useLocalStorage<EvaluationRecord[]>('evaluation_records_v1', []);
  const [attendanceStore] = useLocalStorage<ContinuousAttendanceStore>(
    'continuous_attendance_records_v1',
    { days: {} }
  );
  const [customPortals, setCustomPortals] = useLocalStorage<PortalLinkItem[]>(
    'custom_portals_v1',
    []
  );

  const [activeTab, setActiveTab] = useState<PortalTab>('about');
  const [statusBanner, setStatusBanner] = useState<string | null>(null);
  const [editingInfo, setEditingInfo] = useState(false);

  // Admission Form State
  const [admissionFilter, setAdmissionFilter] = useState<string>('সকল');
  const [admForm, setAdmForm] = useState({
    sessionYear: '২০২৬',
    classLevel: 'প্রথম শ্রেণি',
    studentName: '',
    gender: 'ছাত্র' as 'ছাত্র' | 'ছাত্রী',
    religion: 'ইসলাম',
    dob: '',
    birthRegNo: '',
    fatherName: '',
    motherName: '',
    guardianPhone: '',
    village: profile.villagePost || '',
    previousSchool: '',
  });

  // Student Corner Search State
  const [cornerClass, setCornerClass] = useState<string>('পঞ্চম শ্রেণি');
  const [cornerTerm, setCornerTerm] = useState<string>('৩য় প্রান্তিক');
  const [cornerRollQuery, setCornerRollQuery] = useState<string>('');

  // Staff / SMC Add Forms
  const [staffForm, setStaffForm] = useState({
    name: '',
    designation: 'সহকারী শিক্ষক',
    qualification: 'স্নাতক, বি.টি.পি.টি',
    phone: '',
    subjects: '',
  });
  const [smcForm, setSmcForm] = useState({
    name: '',
    role: 'অভিভাবক সদস্য',
    category: 'পরিচালনা পর্ষদ',
    phone: '',
  });

  // Gallery & Custom Portal Forms
  const [galleryFilter, setGalleryFilter] = useState<string>('সব');
  const [galleryForm, setGalleryForm] = useState({
    title: '',
    category: 'বিদ্যালয় কার্যক্রম',
    dateText: '২০২৬',
    caption: '',
    imageDataUrl: '',
  });
  const [portalForm, setPortalForm] = useState({
    name: '',
    badge: 'গুরুত্বপূর্ণ লিংক',
    description: '',
    url: '',
  });

  const [exportingPdf, setExportingPdf] = useState(false);
  const [exportingWord, setExportingWord] = useState(false);
  const sheetRef = useRef<HTMLDivElement>(null);

  const schoolName = profile?.school || '৮২ নং কোলা সরকারি প্রাথমিক বিদ্যালয়';
  const schoolInfo = store?.schoolInfo || defaultStore.schoolInfo;
  const admissionsList = store?.admissions || [];
  const staffList = store?.staff || [];
  const smcList = store?.smcMembers || [];
  const galleryList = store?.gallery || [];
  const pendingAdmissionsCount = admissionsList.filter(
    (a) => a.status === 'অপেক্ষমাণ'
  ).length;

  // Student Corner Live Result & Attendance Lookup
  const cornerResult = useMemo(() => {
    const q = cornerRollQuery.trim().toLowerCase();
    const classStudents = students
      .filter((s) => normalizeClassLevel(s.classLevel) === cornerClass)
      .sort((a, b) => parseRollNum(a.roll) - parseRollNum(b.roll));

    const matchedStudent =
      classStudents.find(
        (s) =>
          !q ||
          s.roll.trim().toLowerCase() === q ||
          parseRollNum(s.roll) === parseRollNum(q) ||
          s.name.toLowerCase().includes(q)
      ) || null;

    const normTerm = normalizeTermName(cornerTerm);
    const matchedEval =
      evalRecords.find(
        (r) =>
          normalizeClassLevel(r.classLevel) === cornerClass &&
          normalizeTermName(r.term) === normTerm &&
          (!q
            ? matchedStudent
              ? r.roll.trim() === matchedStudent.roll.trim() ||
                r.studentName.trim() === matchedStudent.name.trim()
              : true
            : r.roll.trim().toLowerCase() === q ||
              parseRollNum(r.roll) === parseRollNum(q) ||
              r.studentName.toLowerCase().includes(q))
      ) || null;

    // Live daily attendance aggregation if student matched
    let recordedDays = 0;
    let presentDays = 0;
    if (matchedStudent) {
      const sk = matchedStudent.id || `${cornerClass}::${matchedStudent.roll}::${matchedStudent.name}`;
      Object.values(attendanceStore?.days || {}).forEach((dayRec) => {
        if (dayRec.classLevel !== cornerClass || dayRec.isHoliday) return;
        const e = dayRec.entries?.[sk];
        if (e) {
          recordedDays += 1;
          if (e.status === 'P') presentDays += 1;
        }
      });
    }

    if (!matchedEval) {
      return {
        student: matchedStudent,
        evalRecord: null,
        subjectRows: [],
        grandTotal: 0,
        maxTotal: 0,
        percentage: 0,
        attendanceDays: presentDays || null,
        workingDays: recordedDays || null,
      };
    }

    const schemas = getEvaluationSchemasForClass(cornerClass);
    let grandTotal = 0;
    let maxTotal = 0;
    const subjectRows = schemas.map((schema) => {
      const detail = resolveSubjectDetail2026(matchedEval, schema);
      const total = detail.continuousMarks + detail.summativeMarks;
      const passMarks = getSubjectPassMarks(schema.fullMarks, Boolean(matchedEval.isSpecialNeeds));
      const pct = schema.fullMarks > 0 ? Math.round((total / schema.fullMarks) * 100) : 0;
      grandTotal += total;
      maxTotal += schema.fullMarks;
      return {
        schema,
        detail,
        total,
        passMarks,
        passed: total >= passMarks,
        nctbGrade: calculateNctbPrimaryGrade(pct, Boolean(matchedEval.isSpecialNeeds)),
        gpaGrade: calculateGpaGrade(pct, Boolean(matchedEval.isSpecialNeeds)),
      };
    });

    const percentage = maxTotal > 0 ? Math.round((grandTotal / maxTotal) * 100) : 0;

    return {
      student: matchedStudent,
      evalRecord: matchedEval,
      subjectRows,
      grandTotal,
      maxTotal,
      percentage,
      attendanceDays: recordedDays > 0 ? presentDays : matchedEval.attendanceDays ?? null,
      workingDays: recordedDays > 0 ? recordedDays : matchedEval.totalWorkingDays ?? null,
    };
  }, [attendanceStore.days, cornerClass, cornerRollQuery, cornerTerm, evalRecords, students]);

  const handleSubmitAdmission = (e: React.FormEvent) => {
    e.preventDefault();
    if (!admForm.studentName.trim() || !admForm.fatherName.trim()) return;
    const item: OnlineAdmissionApplication = {
      id: `adm-${Date.now()}`,
      submittedAt: new Date().toISOString().slice(0, 10),
      sessionYear: admForm.sessionYear,
      classLevel: admForm.classLevel,
      studentName: admForm.studentName.trim(),
      gender: admForm.gender,
      religion: admForm.religion,
      dob: admForm.dob || '-',
      birthRegNo: admForm.birthRegNo.trim() || '-',
      fatherName: admForm.fatherName.trim(),
      motherName: admForm.motherName.trim() || '-',
      guardianPhone: admForm.guardianPhone.trim() || '-',
      village: admForm.village.trim() || '-',
      previousSchool: admForm.previousSchool.trim() || undefined,
      status: 'অপেক্ষমাণ',
    };
    setStore((prev) => ({
      ...prev,
      admissions: [item, ...(prev?.admissions || [])],
    }));
    setAdmForm({
      ...admForm,
      studentName: '',
      dob: '',
      birthRegNo: '',
      fatherName: '',
      motherName: '',
      guardianPhone: '',
      previousSchool: '',
    });
    setStatusBanner(`${item.studentName}-এর অনলাইন ভর্তি আবেদন সফলভাবে জমা হয়েছে।`);
  };

  const handleApproveAndEnroll = (app: OnlineAdmissionApplication) => {
    const existingInClass = students.filter(
      (s) => normalizeClassLevel(s.classLevel) === app.classLevel
    );
    const nextRoll = toBanglaDigit(String(existingInClass.length + 1).padStart(2, '0'));
    const newStudent: Student = {
      id: `st-${Date.now()}`,
      classLevel: app.classLevel,
      section: 'প্রযোজ্য নয়',
      roll: nextRoll,
      name: app.studentName,
      gender: app.gender,
      religion: app.religion,
      fatherName: app.fatherName,
      motherName: app.motherName,
      dob: app.dob,
      guardianPhone: app.guardianPhone,
      village: app.village,
      sessionYear: app.sessionYear,
    };

    setStudents((prev) => [...prev, newStudent]);
    setStore((prev) => ({
      ...prev,
      admissions: (prev?.admissions || []).map((a) =>
        a.id === app.id ? { ...a, status: 'অনুমোদিত' } : a
      ),
    }));
    setStatusBanner(
      `${app.studentName}-এর আবেদন অনুমোদন করে ${app.classLevel} (রোল ${nextRoll})-এ শিক্ষার্থী তালিকায় যুক্ত করা হয়েছে।`
    );
  };

  const handleAddStaff = (e: React.FormEvent) => {
    e.preventDefault();
    if (!staffForm.name.trim()) return;
    const member: StaffDirectoryMember = {
      id: `staff-${Date.now()}`,
      name: staffForm.name.trim(),
      designation: staffForm.designation.trim() || 'সহকারী শিক্ষক',
      qualification: staffForm.qualification.trim() || 'স্নাতক',
      phone: staffForm.phone.trim() || '-',
      subjects: staffForm.subjects.trim() || '-',
    };
    setStore((prev) => ({ ...prev, staff: [...(prev?.staff || []), member] }));
    setStaffForm({
      name: '',
      designation: 'সহকারী শিক্ষক',
      qualification: 'স্নাতক, বি.টি.পি.টি',
      phone: '',
      subjects: '',
    });
    setStatusBanner(`${member.name}-কে শিক্ষক তালিকায় যুক্ত করা হয়েছে।`);
  };

  const handleAddSmc = (e: React.FormEvent) => {
    e.preventDefault();
    if (!smcForm.name.trim()) return;
    const member: SmcMember = {
      id: `smc-${Date.now()}`,
      name: smcForm.name.trim(),
      role: smcForm.role.trim() || 'সদস্য',
      category: smcForm.category.trim() || 'অভিভাবক প্রতিনিধি',
      phone: smcForm.phone.trim() || '-',
    };
    setStore((prev) => ({ ...prev, smcMembers: [...(prev?.smcMembers || []), member] }));
    setSmcForm({ name: '', role: 'অভিভাবক সদস্য', category: 'পরিচালনা পর্ষদ', phone: '' });
    setStatusBanner(`${member.name}-কে পরিচালনা কমিটিতে যুক্ত করা হয়েছে।`);
  };

  const handleGalleryFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageToDataUrl(file);
      setGalleryForm((prev) => ({ ...prev, imageDataUrl: compressed }));
    } catch {
      setStatusBanner('ছবিটি প্রসেস করা যায়নি। অনুগ্রহ করে JPG বা PNG ছবি দিন।');
    } finally {
      e.target.value = '';
    }
  };

  const handleAddGalleryItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!galleryForm.title.trim() || !galleryForm.imageDataUrl) return;
    if (galleryList.length >= 16) {
      setStatusBanner('ডিভাইসের স্টোরেজ সুরক্ষার জন্য গ্যালারিতে সর্বোচ্চ ১৬টি ছবি সংরক্ষণ করা যাবে।');
      return;
    }
    const item: GalleryPhotoItem = {
      id: `gal-${Date.now()}`,
      title: galleryForm.title.trim(),
      category: galleryForm.category,
      dateText: galleryForm.dateText.trim() || '২০২৬',
      caption: galleryForm.caption.trim(),
      imageDataUrl: galleryForm.imageDataUrl,
    };
    setStore((prev) => ({ ...prev, gallery: [item, ...(prev?.gallery || [])] }));
    setGalleryForm({
      title: '',
      category: 'বিদ্যালয় কার্যক্রম',
      dateText: '২০২৬',
      caption: '',
      imageDataUrl: '',
    });
    setStatusBanner(`"${item.title}" বিদ্যালয় গ্যালারিতে যুক্ত হয়েছে।`);
  };

  const handleAddCustomPortal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!portalForm.name.trim() || !portalForm.url.trim()) return;
    const rawUrl = portalForm.url.trim();
    const safeUrl = /^https?:\/\//i.test(rawUrl) ? rawUrl : `https://${rawUrl}`;
    const item: PortalLinkItem = {
      name: portalForm.name.trim(),
      badge: portalForm.badge.trim() || 'পোর্টাল',
      description: portalForm.description.trim() || 'প্রাতিষ্ঠানিক ও শিক্ষা পোর্টাল',
      url: safeUrl,
    };
    setCustomPortals((prev) => [item, ...prev]);
    setPortalForm({ name: '', badge: 'গুরুত্বপূর্ণ লিংক', description: '', url: '' });
    setStatusBanner(`"${item.name}" পোর্টাল তালিকায় যুক্ত হয়েছে।`);
  };

  const filteredAdmissions = useMemo(() => {
    return admissionsList.filter(
      (a) => admissionFilter === 'সকল' || a.status === admissionFilter
    );
  }, [admissionsList, admissionFilter]);

  const filteredGallery = useMemo(() => {
    return galleryList.filter(
      (g) => galleryFilter === 'সব' || g.category === galleryFilter
    );
  }, [galleryList, galleryFilter]);

  const allPortals = useMemo(
    () => [...customPortals, ...OFFICIAL_PORTALS],
    [customPortals]
  );

  const handleExportPdf = async () => {
    if (!sheetRef.current || exportingPdf) return;
    setExportingPdf(true);
    try {
      await exportElementToA4Pdf(sheetRef.current, `school-portal-${activeTab}`);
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
        filename: `school-portal-${activeTab}`,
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
      title="বিদ্যালয় পোর্টাল, অনলাইন ভর্তি ও ফলাফল কর্নার"
      subtitle="প্রতিষ্ঠান পরিচিতি, অনলাইন ভর্তি আবেদন, তাৎক্ষণিক ফলাফল যাচাই, শিক্ষক-এসএমসি তালিকা ও গ্যালারি"
      onNavigate={onNavigate}
      onPrint={() =>
        triggerSmartPrint({
          element: sheetRef.current,
          filename: `school-portal-${activeTab}`,
        })
      }
      printLabel="A4 প্রিন্ট"
      onExportPdf={handleExportPdf}
      exportingPdf={exportingPdf}
      onExportWord={handleExportWord}
      exportingWord={exportingWord}
    >
      {/* Top Portal Tabs */}
      <div className="no-print mb-5 rounded-2xl border border-stone-200 bg-white p-3.5 space-y-3">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: 'about' as PortalTab, label: 'প্রতিষ্ঠান ও বাণী', icon: Building2 },
              {
                id: 'admission' as PortalTab,
                label:
                  pendingAdmissionsCount > 0
                    ? `অনলাইন ভর্তি (${toBanglaDigit(pendingAdmissionsCount)})`
                    : 'অনলাইন ভর্তি আবেদন',
                icon: UserPlus,
              },
              {
                id: 'student_corner' as PortalTab,
                label: 'শিক্ষার্থী কর্নার ও ফলাফল',
                icon: GraduationCap,
              },
              {
                id: 'staff_smc' as PortalTab,
                label: 'শিক্ষক ও পরিচালনা কমিটি',
                icon: Users,
              },
              {
                id: 'gallery_portals' as PortalTab,
                label: 'ফটো গ্যালারি ও সরকারি পোর্টাল',
                icon: Globe,
              },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === tab.id
                    ? 'bg-[#0F2922] text-white'
                    : 'border border-stone-200 bg-stone-50 text-slate-700 hover:bg-stone-100'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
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

      {/* TAB 1: INSTITUTION PROFILE & MESSAGES */}
      {activeTab === 'about' && (
        <div ref={sheetRef} className="space-y-6">
          <section className="rounded-3xl bg-[#102A23] text-white p-6 sm:p-8 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <img
                  src={GOVT_MONOGRAM_SRC}
                  alt="গণপ্রজাতন্ত্রী বাংলাদেশ সরকার"
                  className="h-14 w-14 rounded-full bg-white p-0.5 object-contain shrink-0"
                />
                <div>
                  <p className="text-xs text-emerald-200">
                    স্থাপিত: {schoolInfo.establishedYear || '১৯৭৩'} ·{' '}
                    {profile.upazila || 'আশাশুনি'}, {profile.district || 'সাতক্ষীরা'}
                  </p>
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight mt-0.5">
                    {schoolName}
                  </h2>
                  <p className="text-xs sm:text-sm text-emerald-100/90 mt-1">
                    {schoolInfo.motto}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <img
                  src={DPE_LOGO_SRC}
                  alt="প্রাথমিক শিক্ষা অধিদপ্তর"
                  className="h-12 w-12 rounded-xl bg-white p-0.5 object-contain shrink-0"
                />
                <button
                  type="button"
                  onClick={() => setEditingInfo((v) => !v)}
                  className="no-print inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-white/15 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/25 whitespace-nowrap"
                >
                  <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{editingInfo ? 'সম্পাদনা বন্ধ' : 'তথ্য সম্পাদনা'}</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-white/15 pt-4 tabular-nums">
              <div className="rounded-xl bg-white/10 p-3">
                <p className="text-[11px] text-emerald-200">মোট শিক্ষার্থী</p>
                <p className="text-xl font-bold mt-0.5">{toBanglaDigit(students.length)} জন</p>
              </div>
              <div className="rounded-xl bg-white/10 p-3">
                <p className="text-[11px] text-emerald-200">শিক্ষকমণ্ডলী</p>
                <p className="text-xl font-bold mt-0.5">
                  {toBanglaDigit(staffList.length)} জন
                </p>
              </div>
              <div className="rounded-xl bg-white/10 p-3">
                <p className="text-[11px] text-emerald-200">পরিচালনা কমিটি (SMC)</p>
                <p className="text-xl font-bold mt-0.5">
                  {toBanglaDigit(smcList.length)} জন
                </p>
              </div>
              <div className="rounded-xl bg-white/10 p-3">
                <p className="text-[11px] text-emerald-200">ভর্তি আবেদন</p>
                <p className="text-xl font-bold mt-0.5">
                  {toBanglaDigit(admissionsList.length)} টি
                </p>
              </div>
            </div>
          </section>

          {editingInfo && (
            <div className="no-print rounded-2xl border border-emerald-200 bg-white p-5 space-y-3">
              <h3 className="text-sm font-bold text-slate-900">বিদ্যালয় পোর্টাল তথ্য সম্পাদনা</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    স্থাপিত সাল
                  </label>
                  <input
                    type="text"
                    value={schoolInfo.establishedYear}
                    onChange={(e) =>
                      setStore((prev) => ({
                        ...prev,
                        schoolInfo: { ...(prev?.schoolInfo || defaultStore.schoolInfo), establishedYear: e.target.value },
                      }))
                    }
                    className="w-full h-10 rounded-xl border border-stone-200 px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    EMIS / বিদ্যালয় কোড
                  </label>
                  <input
                    type="text"
                    value={schoolInfo.emisCode}
                    onChange={(e) =>
                      setStore((prev) => ({
                        ...prev,
                        schoolInfo: { ...(prev?.schoolInfo || defaultStore.schoolInfo), emisCode: e.target.value },
                      }))
                    }
                    className="w-full h-10 rounded-xl border border-stone-200 px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">মূলমন্ত্র</label>
                  <input
                    type="text"
                    value={schoolInfo.motto}
                    onChange={(e) =>
                      setStore((prev) => ({
                        ...prev,
                        schoolInfo: { ...(prev?.schoolInfo || defaultStore.schoolInfo), motto: e.target.value },
                      }))
                    }
                    className="w-full h-10 rounded-xl border border-stone-200 px-3 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  বিদ্যালয়ের ইতিহাস ও পরিচিতি
                </label>
                <textarea
                  rows={3}
                  value={schoolInfo.history}
                  onChange={(e) =>
                    setStore((prev) => ({
                      ...prev,
                      schoolInfo: { ...(prev?.schoolInfo || defaultStore.schoolInfo), history: e.target.value },
                    }))
                  }
                  className="w-full rounded-xl border border-stone-200 p-3 text-sm"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    প্রধান শিক্ষকের বাণী
                  </label>
                  <textarea
                    rows={3}
                    value={schoolInfo.headTeacherMessage}
                    onChange={(e) =>
                      setStore((prev) => ({
                        ...prev,
                        schoolInfo: {
                          ...(prev?.schoolInfo || defaultStore.schoolInfo),
                          headTeacherMessage: e.target.value,
                        },
                      }))
                    }
                    className="w-full rounded-xl border border-stone-200 p-3 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    সভাপতির বাণী
                  </label>
                  <textarea
                    rows={3}
                    value={schoolInfo.presidentMessage}
                    onChange={(e) =>
                      setStore((prev) => ({
                        ...prev,
                        schoolInfo: {
                          ...(prev?.schoolInfo || defaultStore.schoolInfo),
                          presidentMessage: e.target.value,
                        },
                      }))
                    }
                    className="w-full rounded-xl border border-stone-200 p-3 text-sm"
                  />
                </div>
              </div>
            </div>
          )}

          <div className="rounded-2xl border border-stone-200 bg-white p-6 space-y-2">
            <h3 className="text-base font-bold text-slate-900">প্রতিষ্ঠানের ইতিহাস ও পরিচিতি</h3>
            <p className="text-sm text-slate-700 leading-relaxed">{schoolInfo.history}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <article className="rounded-2xl border border-stone-200 bg-white p-5 space-y-2">
              <h3 className="text-sm sm:text-base font-bold text-emerald-900">
                প্রধান শিক্ষকের বাণী
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {schoolInfo.headTeacherMessage}
              </p>
            </article>
            <article className="rounded-2xl border border-stone-200 bg-white p-5 space-y-2">
              <h3 className="text-sm sm:text-base font-bold text-emerald-900">
                {schoolInfo.presidentName}-এর বাণী
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {schoolInfo.presidentMessage}
              </p>
            </article>
          </div>
        </div>
      )}

      {/* TAB 2: ONLINE ADMISSION & REGISTER */}
      {activeTab === 'admission' && (
        <div ref={sheetRef} className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <form
            onSubmit={handleSubmitAdmission}
            className="no-print lg:col-span-5 rounded-2xl border border-stone-200 bg-white p-5 space-y-3"
          >
            <h2 className="text-base font-bold text-slate-900 border-b border-stone-100 pb-2.5">
              নতুন অনলাইন ভর্তি আবেদন ফরম
            </h2>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  ভর্তিচ্ছু শ্রেণি
                </label>
                <select
                  value={admForm.classLevel}
                  onChange={(e) => setAdmForm({ ...admForm, classLevel: e.target.value })}
                  className="w-full h-10 rounded-xl border border-stone-200 bg-stone-50 px-3 text-xs sm:text-sm"
                >
                  {CLASS_LEVELS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">শিক্ষাবর্ষ</label>
                <input
                  type="text"
                  value={admForm.sessionYear}
                  onChange={(e) => setAdmForm({ ...admForm, sessionYear: e.target.value })}
                  className="w-full h-10 rounded-xl border border-stone-200 bg-stone-50 px-3 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                শিক্ষার্থীর পূর্ণ নাম *
              </label>
              <input
                type="text"
                required
                value={admForm.studentName}
                onChange={(e) => setAdmForm({ ...admForm, studentName: e.target.value })}
                placeholder="বাংলায় পূর্ণ নাম লিখুন"
                className="w-full h-10 rounded-xl border border-stone-200 bg-stone-50 px-3 text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">লিঙ্গ</label>
                <select
                  value={admForm.gender}
                  onChange={(e) =>
                    setAdmForm({ ...admForm, gender: e.target.value as 'ছাত্র' | 'ছাত্রী' })
                  }
                  className="w-full h-10 rounded-xl border border-stone-200 bg-stone-50 px-3 text-sm"
                >
                  <option value="ছাত্র">ছাত্র</option>
                  <option value="ছাত্রী">ছাত্রী</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">ধর্ম</label>
                <select
                  value={admForm.religion}
                  onChange={(e) => setAdmForm({ ...admForm, religion: e.target.value })}
                  className="w-full h-10 rounded-xl border border-stone-200 bg-stone-50 px-3 text-sm"
                >
                  {STUDENT_RELIGIONS.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">জন্ম তারিখ</label>
                <input
                  type="date"
                  value={admForm.dob}
                  onChange={(e) => setAdmForm({ ...admForm, dob: e.target.value })}
                  className="w-full h-10 rounded-xl border border-stone-200 bg-stone-50 px-3 text-xs sm:text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  জন্মনিবন্ধন নম্বর
                </label>
                <input
                  type="text"
                  value={admForm.birthRegNo}
                  onChange={(e) => setAdmForm({ ...admForm, birthRegNo: e.target.value })}
                  placeholder="১৭ ডিজিট নম্বর"
                  className="w-full h-10 rounded-xl border border-stone-200 bg-stone-50 px-3 text-sm tabular-nums"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  পিতার নাম *
                </label>
                <input
                  type="text"
                  required
                  value={admForm.fatherName}
                  onChange={(e) => setAdmForm({ ...admForm, fatherName: e.target.value })}
                  className="w-full h-10 rounded-xl border border-stone-200 bg-stone-50 px-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">মাতার নাম</label>
                <input
                  type="text"
                  value={admForm.motherName}
                  onChange={(e) => setAdmForm({ ...admForm, motherName: e.target.value })}
                  className="w-full h-10 rounded-xl border border-stone-200 bg-stone-50 px-3 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  অভিভাবকের মোবাইল
                </label>
                <input
                  type="tel"
                  value={admForm.guardianPhone}
                  onChange={(e) => setAdmForm({ ...admForm, guardianPhone: e.target.value })}
                  placeholder="017..."
                  className="w-full h-10 rounded-xl border border-stone-200 bg-stone-50 px-3 text-sm tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">গ্রাম / ঠিকানা</label>
                <input
                  type="text"
                  value={admForm.village}
                  onChange={(e) => setAdmForm({ ...admForm, village: e.target.value })}
                  className="w-full h-10 rounded-xl border border-stone-200 bg-stone-50 px-3 text-sm"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-emerald-700 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800"
            >
              <UserPlus className="h-4 w-4" aria-hidden="true" />
              <span>ভর্তি আবেদন জমা দিন</span>
            </button>
          </form>

          {/* Submitted Applications Register */}
          <div className="lg:col-span-7 a4-paper-sheet relative rounded-2xl border border-stone-200 bg-white p-5 sm:p-6 space-y-4">
            <OfficialWatermark />
            <OfficialA4Letterhead
              schoolName={schoolName}
              addressLine={`${profile.villagePost ? `${profile.villagePost}, ` : ''}${profile.upazila || 'আশাশুনি'}, ${profile.district || 'সাতক্ষীরা'}`}
              documentTitle="অনলাইন ভর্তি আবেদন রেজিস্টার ২০২৬"
              subtitle={`মোট আবেদন: ${toBanglaDigit(admissionsList.length)}টি`}
            />

            <div className="no-print flex flex-wrap gap-1.5">
              {['সকল', 'অপেক্ষমাণ', 'অনুমোদিত', 'বাতিল'].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setAdmissionFilter(st)}
                  className={`min-h-[36px] rounded-xl px-3 py-1 text-xs font-semibold ${
                    admissionFilter === st
                      ? 'bg-[#0F2922] text-white'
                      : 'border border-stone-200 bg-stone-50 text-slate-700'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            {filteredAdmissions.length === 0 ? (
              <div className="rounded-xl border border-stone-200 bg-stone-50 p-6 text-center text-xs sm:text-sm text-slate-500">
                এই বিভাগে কোনো ভর্তি আবেদন নেই।
              </div>
            ) : (
              <div className="space-y-3">
                {filteredAdmissions.map((app) => (
                  <article
                    key={app.id}
                    className="rounded-xl border border-stone-200 p-4 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-xs font-semibold text-emerald-800">
                          {app.classLevel} · শিক্ষাবর্ষ {app.sessionYear} · অবস্থা: {app.status}
                        </p>
                        <h3 className="text-sm sm:text-base font-bold text-slate-900 mt-0.5">
                          {app.studentName} ({app.gender} · {app.religion})
                        </h3>
                      </div>

                      <div className="no-print flex flex-wrap items-center gap-1.5">
                        {app.status !== 'অনুমোদিত' && (
                          <button
                            type="button"
                            onClick={() => handleApproveAndEnroll(app)}
                            className="inline-flex min-h-[36px] items-center gap-1 rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800"
                          >
                            <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>অনুমোদন ও ভর্তি করুন</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() =>
                            setStore((prev) => ({
                              ...prev,
                              admissions: prev.admissions.filter((a) => a.id !== app.id),
                            }))
                          }
                          aria-label="মুছুন"
                          className="p-1.5 text-slate-400 hover:text-rose-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600">
                      পিতা: {app.fatherName} · মাতা: {app.motherName} · মোবাইল:{' '}
                      {app.guardianPhone} · গ্রাম: {app.village}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: STUDENT CORNER & INSTANT RESULT VERIFICATION */}
      {activeTab === 'student_corner' && (
        <div className="space-y-5">
          <div className="no-print rounded-2xl border border-stone-200 bg-white p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  শিক্ষার্থী কর্নার ও তাৎক্ষণিক ফলাফল অনুসন্ধান
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  শ্রেণি, প্রান্তিক ও রোল/নাম লিখে তাৎক্ষণিক ফলাফল, হাজিরা ও প্রশংসাপত্র দেখুন
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate('students')}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3 text-xs font-semibold text-slate-800 hover:bg-stone-100"
                >
                  <span>আইডি ও প্রবেশপত্র</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('certificates')}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3 text-xs font-semibold text-slate-800 hover:bg-stone-100"
                >
                  <Award className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                  <span>সনদ ও ছাড়পত্র</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">শ্রেণি</label>
                <select
                  value={cornerClass}
                  onChange={(e) => setCornerClass(e.target.value)}
                  className="w-full h-10 rounded-xl border border-stone-200 bg-stone-50 px-3 text-sm font-semibold"
                >
                  {CLASS_LEVELS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">প্রান্তিক</label>
                <select
                  value={cornerTerm}
                  onChange={(e) => setCornerTerm(e.target.value)}
                  className="w-full h-10 rounded-xl border border-stone-200 bg-stone-50 px-3 text-sm font-semibold"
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
                  রোল নম্বর বা শিক্ষার্থীর নাম
                </label>
                <div className="relative">
                  <Search
                    className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={cornerRollQuery}
                    onChange={(e) => setCornerRollQuery(e.target.value)}
                    placeholder="যেমন: ০১ বা তাসনিম"
                    className="w-full h-10 rounded-xl border border-stone-200 bg-stone-50 pl-9 pr-3 text-sm"
                  />
                </div>
              </div>
            </div>
          </div>

          <section
            ref={sheetRef}
            className="a4-paper-sheet relative rounded-2xl border border-stone-200 bg-white p-5 sm:p-8 space-y-5"
          >
            <OfficialWatermark />
            <OfficialA4Letterhead
              schoolName={schoolName}
              addressLine={`${profile.villagePost ? `${profile.villagePost}, ` : ''}${profile.upazila || 'আশাশুনি'}, ${profile.district || 'সাতক্ষীরা'}`}
              documentTitle={`শিক্ষার্থী প্রগতি ও ফলাফল বিবরণী — ${cornerClass}`}
              subtitle={`পরীক্ষা / মূল্যায়ন: ${cornerTerm}`}
            />

            {!cornerResult.evalRecord && !cornerResult.student ? (
              <div className="rounded-xl border border-stone-200 bg-stone-50 p-6 text-center text-xs sm:text-sm text-slate-600">
                এই শ্রেণি ও রোলের কোনো মূল্যায়ন ফলাফল এখনো সংরক্ষিত নেই। মূল্যায়ন রেকর্ড থেকে নম্বর এন্ট্রি করুন।
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-xl border border-stone-200 bg-stone-50 p-4 text-xs sm:text-sm">
                  <div>
                    <p className="text-slate-500 text-xs">শিক্ষার্থীর নাম</p>
                    <p className="font-bold text-slate-900">
                      {cornerResult.evalRecord?.studentName || cornerResult.student?.name}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs">রোল ও শ্রেণি</p>
                    <p className="font-bold text-slate-900 tabular-nums">
                      রোল {toBanglaDigit(cornerResult.evalRecord?.roll || cornerResult.student?.roll || '-')} · {cornerClass}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs">মোট প্রাপ্ত নম্বর</p>
                    <p className="font-bold text-emerald-800 tabular-nums">
                      {cornerResult.evalRecord
                        ? `${toBanglaDigit(cornerResult.grandTotal)} / ${toBanglaDigit(
                            cornerResult.maxTotal
                          )} (${toBanglaDigit(cornerResult.percentage)}%)`
                        : 'এখনো নম্বর এন্ট্রি হয়নি'}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs">উপস্থিতি</p>
                    <p className="font-bold text-slate-900 tabular-nums">
                      {cornerResult.workingDays
                        ? `${toBanglaDigit(cornerResult.attendanceDays || 0)} / ${toBanglaDigit(
                            cornerResult.workingDays
                          )} দিন`
                        : 'তথ্য যুক্ত হয়নি'}
                    </p>
                  </div>
                </div>

                {cornerResult.subjectRows.length > 0 && (
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-xs sm:text-sm tabular-nums">
                      <thead>
                        <tr className="bg-stone-100 text-slate-900">
                          <th className="border border-slate-300 px-3 py-2 text-left">বিষয়</th>
                          <th className="border border-slate-300 px-2 py-2 text-center">পূর্ণমান</th>
                          <th className="border border-slate-300 px-2 py-2 text-center">
                            ধারাবাহিক (CA)
                          </th>
                          <th className="border border-slate-300 px-2 py-2 text-center">
                            সামষ্টিক (SA)
                          </th>
                          <th className="border border-slate-300 px-2 py-2 text-center">মোট</th>
                          <th className="border border-slate-300 px-2 py-2 text-center">
                            NCTB গ্রেড / GPA
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {cornerResult.subjectRows.map((row) => (
                          <tr key={row.schema.id}>
                            <td className="border border-slate-300 px-3 py-2 font-semibold">
                              {row.schema.name}
                            </td>
                            <td className="border border-slate-300 px-2 py-2 text-center">
                              {toBanglaDigit(row.schema.fullMarks)}
                            </td>
                            <td className="border border-slate-300 px-2 py-2 text-center">
                              {toBanglaDigit(row.detail.continuousMarks)}
                            </td>
                            <td className="border border-slate-300 px-2 py-2 text-center">
                              {toBanglaDigit(row.detail.summativeMarks)}
                            </td>
                            <td className="border border-slate-300 px-2 py-2 text-center font-bold">
                              {toBanglaDigit(row.total)}
                            </td>
                            <td className="border border-slate-300 px-2 py-2 text-center font-semibold">
                              {row.nctbGrade.grade} (GPA {toBanglaDigit(row.gpaGrade.gpa)})
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </>
            )}
          </section>
        </div>
      )}

      {/* TAB 4: STAFF & SMC DIRECTORY */}
      {activeTab === 'staff_smc' && (
        <div ref={sheetRef} className="space-y-6">
          <div className="a4-paper-sheet relative rounded-2xl border border-stone-200 bg-white p-5 sm:p-7 space-y-5">
            <OfficialWatermark />
            <OfficialA4Letterhead
              schoolName={schoolName}
              addressLine={`${profile.villagePost ? `${profile.villagePost}, ` : ''}${profile.upazila || 'আশাশুনি'}, ${profile.district || 'সাতক্ষীরা'}`}
              documentTitle="শিক্ষক-কর্মচারী ও বিদ্যালয় পরিচালনা পর্ষদ (SMC)"
              subtitle={`শিক্ষক: ${toBanglaDigit(staffList.length)} জন · এসএমসি সদস্য: ${toBanglaDigit(
                smcList.length
              )} জন`}
            />

            <div className="space-y-3">
              <h3 className="text-sm sm:text-base font-bold text-slate-900">শিক্ষকমণ্ডলীর তালিকা</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {staffList.map((st) => (
                  <article
                    key={st.id}
                    className="rounded-xl border border-stone-200 p-4 flex items-start justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-emerald-800">{st.designation}</p>
                      <h4 className="text-sm sm:text-base font-bold text-slate-900">{st.name}</h4>
                      <p className="text-xs text-slate-600">যোগ্যতা: {st.qualification}</p>
                      {st.subjects && (
                        <p className="text-xs text-slate-600">পাঠদান বিষয়: {st.subjects}</p>
                      )}
                      <p className="text-xs text-slate-700 font-medium tabular-nums">
                        মোবাইল: {st.phone}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setStore((prev) => ({
                          ...prev,
                          staff: prev.staff.filter((x) => x.id !== st.id),
                        }))
                      }
                      aria-label="মুছুন"
                      className="no-print p-1.5 text-slate-400 hover:text-rose-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </article>
                ))}
              </div>
            </div>

            <form
              onSubmit={handleAddStaff}
              className="no-print rounded-xl border border-stone-200 bg-stone-50 p-4 grid grid-cols-1 sm:grid-cols-5 gap-2.5 items-end"
            >
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  শিক্ষকের নাম *
                </label>
                <input
                  type="text"
                  required
                  value={staffForm.name}
                  onChange={(e) => setStaffForm({ ...staffForm, name: e.target.value })}
                  className="w-full h-9 rounded-lg border border-stone-200 bg-white px-2.5 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">পদবি</label>
                <input
                  type="text"
                  value={staffForm.designation}
                  onChange={(e) => setStaffForm({ ...staffForm, designation: e.target.value })}
                  className="w-full h-9 rounded-lg border border-stone-200 bg-white px-2.5 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  শিক্ষাগত যোগ্যতা
                </label>
                <input
                  type="text"
                  value={staffForm.qualification}
                  onChange={(e) => setStaffForm({ ...staffForm, qualification: e.target.value })}
                  className="w-full h-9 rounded-lg border border-stone-200 bg-white px-2.5 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">মোবাইল</label>
                <input
                  type="text"
                  value={staffForm.phone}
                  onChange={(e) => setStaffForm({ ...staffForm, phone: e.target.value })}
                  className="w-full h-9 rounded-lg border border-stone-200 bg-white px-2.5 text-xs"
                />
              </div>
              <button
                type="submit"
                className="inline-flex h-9 items-center justify-center gap-1 rounded-lg bg-emerald-700 px-3 text-xs font-semibold text-white hover:bg-emerald-800"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>শিক্ষক যুক্ত</span>
              </button>
            </form>

            <div className="space-y-3 pt-2 border-t border-stone-100">
              <h3 className="text-sm sm:text-base font-bold text-slate-900">
                বিদ্যালয় পরিচালনা কমিটি (SMC / PTA)
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-stone-100 text-slate-900">
                      <th className="border border-slate-300 px-3 py-2 text-center w-14">ক্রম</th>
                      <th className="border border-slate-300 px-3 py-2 text-left">নাম</th>
                      <th className="border border-slate-300 px-3 py-2 text-left">পদের নাম</th>
                      <th className="border border-slate-300 px-3 py-2 text-left">ধরন</th>
                      <th className="border border-slate-300 px-3 py-2 text-left">মোবাইল</th>
                      <th className="no-print border border-slate-300 px-2 py-2 text-center w-14">
                        মুছুন
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {smcList.map((m, i) => (
                      <tr key={m.id}>
                        <td className="border border-slate-300 px-3 py-2 text-center tabular-nums font-bold">
                          {toBanglaDigit(i + 1)}
                        </td>
                        <td className="border border-slate-300 px-3 py-2 font-semibold">
                          {m.name}
                        </td>
                        <td className="border border-slate-300 px-3 py-2">{m.role}</td>
                        <td className="border border-slate-300 px-3 py-2">{m.category}</td>
                        <td className="border border-slate-300 px-3 py-2 tabular-nums">
                          {m.phone}
                        </td>
                        <td className="no-print border border-slate-300 px-2 py-2 text-center">
                          <button
                            type="button"
                            onClick={() =>
                              setStore((prev) => ({
                                ...prev,
                                smcMembers: prev.smcMembers.filter((x) => x.id !== m.id),
                              }))
                            }
                            aria-label="মুছুন"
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
                onSubmit={handleAddSmc}
                className="no-print rounded-xl border border-stone-200 bg-stone-50 p-4 grid grid-cols-1 sm:grid-cols-5 gap-2.5 items-end"
              >
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    সদস্যের নাম *
                  </label>
                  <input
                    type="text"
                    required
                    value={smcForm.name}
                    onChange={(e) => setSmcForm({ ...smcForm, name: e.target.value })}
                    className="w-full h-9 rounded-lg border border-stone-200 bg-white px-2.5 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">পদবি</label>
                  <input
                    type="text"
                    value={smcForm.role}
                    onChange={(e) => setSmcForm({ ...smcForm, role: e.target.value })}
                    className="w-full h-9 rounded-lg border border-stone-200 bg-white px-2.5 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">ধরন</label>
                  <input
                    type="text"
                    value={smcForm.category}
                    onChange={(e) => setSmcForm({ ...smcForm, category: e.target.value })}
                    className="w-full h-9 rounded-lg border border-stone-200 bg-white px-2.5 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">মোবাইল</label>
                  <input
                    type="text"
                    value={smcForm.phone}
                    onChange={(e) => setSmcForm({ ...smcForm, phone: e.target.value })}
                    className="w-full h-9 rounded-lg border border-stone-200 bg-white px-2.5 text-xs"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex h-9 items-center justify-center gap-1 rounded-lg bg-[#0F2922] px-3 text-xs font-semibold text-white hover:bg-emerald-950"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>সদস্য যুক্ত</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: GALLERY & OFFICIAL PORTAL LINKS */}
      {activeTab === 'gallery_portals' && (
        <div ref={sheetRef} className="space-y-6">
          {/* Photo Gallery */}
          <section className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-3">
              <div>
                <h2 className="text-base font-bold text-slate-900">বিদ্যালয় ফটো গ্যালারি</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  বিদ্যালয়ের অনুষ্ঠান, ক্রীড়া, সমাবেশ ও শ্রেণিকক্ষের কার্যক্রমের ছবি সংরক্ষণ
                </p>
              </div>
              <div className="no-print flex flex-wrap gap-1.5">
                {['সব', 'বিদ্যালয় কার্যক্রম', 'জাতীয় দিবস', 'ক্রীড়া ও সংস্কৃতি', 'অভিভাবক সমাবেশ'].map(
                  (c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setGalleryFilter(c)}
                      className={`min-h-[34px] rounded-lg px-2.5 py-1 text-xs font-semibold ${
                        galleryFilter === c
                          ? 'bg-emerald-700 text-white'
                          : 'border border-stone-200 bg-stone-50 text-slate-700'
                      }`}
                    >
                      {c}
                    </button>
                  )
                )}
              </div>
            </div>

            <form
              onSubmit={handleAddGalleryItem}
              className="no-print rounded-xl border border-stone-200 bg-stone-50 p-4 grid grid-cols-1 sm:grid-cols-5 gap-3 items-end"
            >
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  ছবির শিরোনাম *
                </label>
                <input
                  type="text"
                  required
                  value={galleryForm.title}
                  onChange={(e) => setGalleryForm({ ...galleryForm, title: e.target.value })}
                  placeholder="যেমন: স্বাধীনতা দিবস অনুষ্ঠান"
                  className="w-full h-9 rounded-lg border border-stone-200 bg-white px-2.5 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">বিভাগ</label>
                <select
                  value={galleryForm.category}
                  onChange={(e) => setGalleryForm({ ...galleryForm, category: e.target.value })}
                  className="w-full h-9 rounded-lg border border-stone-200 bg-white px-2 text-xs"
                >
                  <option value="বিদ্যালয় কার্যক্রম">বিদ্যালয় কার্যক্রম</option>
                  <option value="জাতীয় দিবস">জাতীয় দিবস</option>
                  <option value="ক্রীড়া ও সংস্কৃতি">ক্রীড়া ও সংস্কৃতি</option>
                  <option value="অভিভাবক সমাবেশ">অভিভাবক সমাবেশ</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  সংক্ষিপ্ত বিবরণ
                </label>
                <input
                  type="text"
                  value={galleryForm.caption}
                  onChange={(e) => setGalleryForm({ ...galleryForm, caption: e.target.value })}
                  placeholder="ঐচ্ছিক"
                  className="w-full h-9 rounded-lg border border-stone-200 bg-white px-2.5 text-xs"
                />
              </div>
              <div>
                <label className="inline-flex w-full h-9 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-emerald-300 bg-white px-3 text-xs font-semibold text-emerald-900 hover:bg-emerald-50">
                  <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{galleryForm.imageDataUrl ? 'ছবি নির্বাচিত ✓' : 'ছবি নির্বাচন'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleGalleryFileChange}
                    className="sr-only"
                  />
                </label>
              </div>
              <button
                type="submit"
                disabled={!galleryForm.imageDataUrl}
                className="inline-flex h-9 items-center justify-center gap-1 rounded-lg bg-emerald-700 px-3 text-xs font-semibold text-white hover:bg-emerald-800 disabled:opacity-50"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>গ্যালারিতে যোগ</span>
              </button>
            </form>

            {filteredGallery.length === 0 ? (
              <div className="rounded-xl border border-stone-200 bg-stone-50 p-6 text-center text-xs sm:text-sm text-slate-500 flex flex-col items-center gap-2">
                <ImageIcon className="h-7 w-7 text-slate-400" aria-hidden="true" />
                <span>এখনো কোনো ছবি যুক্ত করা হয়নি। উপরের ফরম থেকে অনুষ্ঠান বা শ্রেণিকক্ষের ছবি যুক্ত করুন।</span>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredGallery.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-xl border border-stone-200 overflow-hidden bg-white flex flex-col"
                  >
                    <img
                      src={item.imageDataUrl}
                      alt={item.title}
                      className="h-44 w-full object-cover"
                    />
                    <div className="p-3.5 flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[11px] font-semibold text-emerald-800">
                          {item.category} · {item.dateText}
                        </p>
                        <h3 className="text-sm font-bold text-slate-900 mt-0.5">{item.title}</h3>
                        {item.caption && (
                          <p className="text-xs text-slate-600 mt-1">{item.caption}</p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setStore((prev) => ({
                            ...prev,
                            gallery: prev.gallery.filter((g) => g.id !== item.id),
                          }))
                        }
                        aria-label="ছবি মুছুন"
                        className="no-print p-1 text-slate-400 hover:text-rose-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          {/* Official Government & Education Portals */}
          <section className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-6 space-y-4">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                প্রাথমিক শিক্ষা ও সরকারি গুরুত্বপূর্ণ পোর্টালসমূহ
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                IPEMIS, উপবৃত্তি (PESP), DPE, NCTB, মুক্তপাঠ ও কাস্টম শিক্ষা লিংক
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {allPortals.map((portal) => (
                <a
                  key={`${portal.name}-${portal.url}`}
                  href={portal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-stone-200 bg-stone-50/70 p-4 hover:border-emerald-700 hover:bg-emerald-50/30 transition-colors flex flex-col justify-between gap-2"
                >
                  <div>
                    <p className="text-[11px] font-semibold text-emerald-800">{portal.badge}</p>
                    <h3 className="text-sm font-bold text-slate-900 mt-0.5 flex items-center justify-between gap-2">
                      <span>{portal.name}</span>
                      <ExternalLink className="h-3.5 w-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {portal.description}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            <form
              onSubmit={handleAddCustomPortal}
              className="no-print rounded-xl border border-stone-200 bg-stone-50 p-4 grid grid-cols-1 sm:grid-cols-4 gap-2.5 items-end"
            >
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  পোর্টালের নাম *
                </label>
                <input
                  type="text"
                  required
                  value={portalForm.name}
                  onChange={(e) => setPortalForm({ ...portalForm, name: e.target.value })}
                  placeholder="যেমন: জেলা প্রাথমিক শিক্ষা অফিস"
                  className="w-full h-9 rounded-lg border border-stone-200 bg-white px-2.5 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  ওয়েবসাইট লিংক (URL) *
                </label>
                <input
                  type="text"
                  required
                  value={portalForm.url}
                  onChange={(e) => setPortalForm({ ...portalForm, url: e.target.value })}
                  placeholder="https://..."
                  className="w-full h-9 rounded-lg border border-stone-200 bg-white px-2.5 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">বিবরণ</label>
                <input
                  type="text"
                  value={portalForm.description}
                  onChange={(e) => setPortalForm({ ...portalForm, description: e.target.value })}
                  placeholder="সংক্ষিপ্ত তথ্য"
                  className="w-full h-9 rounded-lg border border-stone-200 bg-white px-2.5 text-xs"
                />
              </div>
              <button
                type="submit"
                className="inline-flex h-9 items-center justify-center gap-1 rounded-lg bg-[#0F2922] px-3 text-xs font-semibold text-white hover:bg-emerald-950"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>পোর্টাল যুক্ত করুন</span>
              </button>
            </form>
          </section>
        </div>
      )}
    </PageShell>
  );
}
