import React, { useMemo, useState } from 'react';
import {
  CalendarCheck2,
  CheckCircle2,
  Copy,
  MessageCircle,
  MessageSquare,
  Phone,
  RotateCcw,
  Send,
  UserCheck,
  UserX,
  Users,
  XCircle,
  Pencil,
  Check,
  X,
} from 'lucide-react';
import { PageShell } from '../components/PageShell';
import { CLASS_LEVELS } from '../data/curriculum';
import { useLocalStorage } from '../hooks/useLocalStorage';
import {
  AttendanceStatus,
  DailyAttendanceRecord,
  RouteKey,
  Student,
  TeacherProfile,
} from '../types';
import {
  getFormattedBanglaDate,
  getLocalIsoDate,
  toBanglaDigit,
} from '../utils/bangla';

interface AttendancePageProps {
  profile: TeacherProfile;
  onNavigate: (route: RouteKey, subTarget?: string) => void;
}

type MessageFilter = 'absent' | 'present' | 'all';

const BN_TO_EN: Record<string, string> = {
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

const DEFAULT_MESSAGE_TEMPLATE =
  'সম্মানিত অভিভাবক, আজ ({date}) {school}-এর {class} শ্রেণির শিক্ষার্থী {name} (রোল: {roll}) বিদ্যালয়ে {status} আছে। ধন্যবাদ।';

function toEnglishDigits(input: string): string {
  return input.replace(/[০-৯]/g, (ch) => BN_TO_EN[ch] ?? ch);
}

function parseRollNumber(roll: string): number {
  const num = Number(toEnglishDigits(String(roll || '')).replace(/[^\d]/g, ''));
  return Number.isFinite(num) && num > 0 ? num : Number.MAX_SAFE_INTEGER;
}

/** Converts BD mobile numbers (Bangla or English digits) into 8801XXXXXXXXX format for WhatsApp. */
function normalizeBdWhatsAppPhone(raw: string): string | null {
  const digits = toEnglishDigits(String(raw || '')).replace(/[^\d]/g, '');
  if (!digits) return null;
  let normalized = digits;
  if (normalized.startsWith('00880')) normalized = normalized.slice(2);
  if (normalized.startsWith('01') && normalized.length === 11) {
    normalized = `88${normalized}`;
  } else if (normalized.startsWith('1') && normalized.length === 10) {
    normalized = `880${normalized}`;
  }
  return /^8801[3-9]\d{8}$/.test(normalized) ? normalized : null;
}

/** Converts BD mobile numbers into 01XXXXXXXXX format for native SIM sms: URIs. */
function normalizeBdSmsPhone(raw: string): string | null {
  const wa = normalizeBdWhatsAppPhone(raw);
  return wa ? `0${wa.slice(3)}` : null;
}

function formatIsoDateBangla(isoDate: string): string {
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) {
    return getFormattedBanglaDate();
  }
  const dt = new Date(parts[0], parts[1] - 1, parts[2]);
  return Number.isNaN(dt.getTime()) ? getFormattedBanglaDate() : getFormattedBanglaDate(dt);
}

export default function AttendancePage({ profile, onNavigate }: AttendancePageProps) {
  const [students, setStudents] = useLocalStorage<Student[]>('students_list_v1', []);
  const [attendanceMap, setAttendanceMap] = useLocalStorage<
    Record<string, DailyAttendanceRecord>
  >('daily_attendance_v1', {});
  const [template, setTemplate] = useLocalStorage<string>(
    'attendance_sms_template_v1',
    DEFAULT_MESSAGE_TEMPLATE
  );

  const [selectedClass, setSelectedClass] = useState<string>('পঞ্চম শ্রেণি');
  const [selectedDate, setSelectedDate] = useState<string>(() => getLocalIsoDate());
  const [selectedSection, setSelectedSection] = useState<string>('ALL');
  const [messageFilter, setMessageFilter] = useState<MessageFilter>('absent');
  const [copiedNotice, setCopiedNotice] = useState<string | null>(null);
  const [editingPhoneId, setEditingPhoneId] = useState<string | null>(null);
  const [phoneDraft, setPhoneDraft] = useState<string>('');

  const classStudents = useMemo(
    () =>
      students
        .filter((s) => s.classLevel === selectedClass)
        .sort((a, b) => parseRollNumber(a.roll) - parseRollNumber(b.roll)),
    [students, selectedClass]
  );

  const sectionOptions = useMemo(() => {
    const set = new Set<string>();
    classStudents.forEach((s) => {
      if (s.section?.trim()) set.add(s.section.trim());
    });
    return Array.from(set);
  }, [classStudents]);

  const effectiveSection =
    selectedSection !== 'ALL' && sectionOptions.includes(selectedSection)
      ? selectedSection
      : 'ALL';

  const visibleStudents = useMemo(
    () =>
      effectiveSection === 'ALL'
        ? classStudents
        : classStudents.filter((s) => (s.section || '').trim() === effectiveSection),
    [classStudents, effectiveSection]
  );

  const recordKey = `${selectedDate}__${selectedClass}`;
  const currentRecord = attendanceMap[recordKey];
  const banglaDate = formatIsoDateBangla(selectedDate);
  const schoolName = profile.school || 'সরকারি প্রাথমিক বিদ্যালয়';

  const getStatus = (studentId: string): AttendanceStatus =>
    currentRecord?.statuses?.[studentId] ?? 'present';

  const sentWhatsAppSet = useMemo(
    () => new Set(currentRecord?.sentWhatsAppIds || []),
    [currentRecord?.sentWhatsAppIds]
  );
  const sentSmsSet = useMemo(
    () => new Set(currentRecord?.sentSmsIds || []),
    [currentRecord?.sentSmsIds]
  );

  const updateRecord = (
    updater: (prev: DailyAttendanceRecord) => DailyAttendanceRecord
  ) => {
    setAttendanceMap((prev) => {
      const base: DailyAttendanceRecord = prev[recordKey] ?? {
        date: selectedDate,
        classLevel: selectedClass,
        statuses: {},
        sentWhatsAppIds: [],
        sentSmsIds: [],
        updatedAt: new Date().toISOString(),
      };
      return {
        ...prev,
        [recordKey]: {
          ...updater(base),
          updatedAt: new Date().toISOString(),
        },
      };
    });
  };

  const handleToggleStatus = (studentId: string, status: AttendanceStatus) => {
    updateRecord((base) => ({
      ...base,
      statuses: {
        ...base.statuses,
        [studentId]: status,
      },
    }));
  };

  const handleBulkStatus = (status: AttendanceStatus) => {
    updateRecord((base) => {
      const nextStatuses = { ...base.statuses };
      visibleStudents.forEach((s) => {
        nextStatuses[s.id] = status;
      });
      return {
        ...base,
        statuses: nextStatuses,
      };
    });
  };

  const markSentWhatsApp = (studentId: string) => {
    updateRecord((base) => {
      const next = new Set(base.sentWhatsAppIds || []);
      next.add(studentId);
      return {
        ...base,
        sentWhatsAppIds: Array.from(next),
      };
    });
  };

  const markSentSms = (studentId: string) => {
    updateRecord((base) => {
      const next = new Set(base.sentSmsIds || []);
      next.add(studentId);
      return {
        ...base,
        sentSmsIds: Array.from(next),
      };
    });
  };

  const handleResetSentStatus = () => {
    updateRecord((base) => ({
      ...base,
      sentWhatsAppIds: [],
      sentSmsIds: [],
    }));
  };

  const buildStudentMessage = (student: Student, status: AttendanceStatus): string => {
    const statusLabel = status === 'present' ? 'উপস্থিত' : 'অনুপস্থিত';
    return template
      .replaceAll('{name}', student.name)
      .replaceAll('{roll}', toBanglaDigit(student.roll))
      .replaceAll('{class}', student.classLevel)
      .replaceAll('{date}', banglaDate)
      .replaceAll('{status}', statusLabel)
      .replaceAll('{school}', schoolName);
  };

  const buildWhatsAppUrl = (student: Student, status: AttendanceStatus): string | null => {
    const waPhone = normalizeBdWhatsAppPhone(student.guardianPhone);
    if (!waPhone) return null;
    const msg = buildStudentMessage(student, status);
    return `https://wa.me/${waPhone}?text=${encodeURIComponent(msg)}`;
  };

  const buildSmsUrl = (student: Student, status: AttendanceStatus): string | null => {
    const smsPhone = normalizeBdSmsPhone(student.guardianPhone);
    if (!smsPhone) return null;
    const msg = buildStudentMessage(student, status);
    return `sms:${smsPhone}?body=${encodeURIComponent(msg)}`;
  };

  const stats = useMemo(() => {
    let present = 0;
    let absent = 0;
    let withPhone = 0;
    visibleStudents.forEach((s) => {
      if (getStatus(s.id) === 'absent') absent += 1;
      else present += 1;
      if (normalizeBdWhatsAppPhone(s.guardianPhone)) withPhone += 1;
    });
    return {
      total: visibleStudents.length,
      present,
      absent,
      withPhone,
    };
  }, [visibleStudents, currentRecord?.statuses]);

  const targetStudents = useMemo(
    () =>
      visibleStudents.filter((s) => {
        const st = getStatus(s.id);
        if (messageFilter === 'all') return true;
        return st === messageFilter;
      }),
    [visibleStudents, currentRecord?.statuses, messageFilter]
  );

  const validWhatsAppTargets = useMemo(
    () =>
      targetStudents.filter((s) => Boolean(normalizeBdWhatsAppPhone(s.guardianPhone))),
    [targetStudents]
  );

  const missingPhoneCount = targetStudents.length - validWhatsAppTargets.length;
  const sentTargetCount = validWhatsAppTargets.filter((s) =>
    sentWhatsAppSet.has(s.id)
  ).length;
  const nextUnsentStudent = validWhatsAppTargets.find(
    (s) => !sentWhatsAppSet.has(s.id)
  );
  const nextUnsentUrl = nextUnsentStudent
    ? buildWhatsAppUrl(nextUnsentStudent, getStatus(nextUnsentStudent.id))
    : null;

  const summaryMessage = useMemo(() => {
    const presentList = visibleStudents.filter((s) => getStatus(s.id) === 'present');
    const absentList = visibleStudents.filter((s) => getStatus(s.id) === 'absent');
    const lines = [
      `${schoolName}`,
      `দৈনিক হাজিরা — ${selectedClass}${effectiveSection !== 'ALL' ? ` (${effectiveSection})` : ''}`,
      `তারিখ: ${banglaDate}`,
      `মোট: ${toBanglaDigit(visibleStudents.length)} জন | উপস্থিত: ${toBanglaDigit(presentList.length)} জন | অনুপস্থিত: ${toBanglaDigit(absentList.length)} জন`,
    ];

    if (messageFilter !== 'present' && absentList.length > 0) {
      lines.push('');
      lines.push('অনুপস্থিত শিক্ষার্থী:');
      absentList.forEach((s) => {
        lines.push(`• রোল ${toBanglaDigit(s.roll)}: ${s.name}`);
      });
    }

    if (messageFilter !== 'absent' && presentList.length > 0) {
      lines.push('');
      lines.push('উপস্থিত শিক্ষার্থী:');
      presentList.forEach((s) => {
        lines.push(`• রোল ${toBanglaDigit(s.roll)}: ${s.name}`);
      });
    }

    lines.push('');
    lines.push('— সম্মানিত অভিভাবকদের অবগতির জন্য।');
    return lines.join('\n');
  }, [visibleStudents, currentRecord?.statuses, schoolName, selectedClass, effectiveSection, banglaDate, messageFilter]);

  const groupWhatsAppUrl = `https://wa.me/?text=${encodeURIComponent(summaryMessage)}`;

  const groupSmsPhones = useMemo(
    () =>
      validWhatsAppTargets
        .map((s) => normalizeBdSmsPhone(s.guardianPhone))
        .filter((p): p is string => Boolean(p)),
    [validWhatsAppTargets]
  );

  const groupSmsText = useMemo(() => {
    if (validWhatsAppTargets.length === 1) {
      const only = validWhatsAppTargets[0];
      return buildStudentMessage(only, getStatus(only.id));
    }
    const statusLabel =
      messageFilter === 'present'
        ? 'উপস্থিত'
        : messageFilter === 'absent'
        ? 'অনুপস্থিত'
        : 'হাজিরা তালিকা';
    const names = validWhatsAppTargets
      .map((s) => `${toBanglaDigit(s.roll)}. ${s.name}`)
      .join(', ');
    return `${schoolName} (${selectedClass}, ${banglaDate}) — ${statusLabel} (${toBanglaDigit(validWhatsAppTargets.length)} জন): ${names}`;
  }, [validWhatsAppTargets, schoolName, selectedClass, banglaDate, messageFilter, template, currentRecord?.statuses]);

  const groupSmsUrl =
    groupSmsPhones.length > 0
      ? `sms:${groupSmsPhones.join(',')}?body=${encodeURIComponent(groupSmsText)}`
      : null;

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryMessage);
      setCopiedNotice('হাজিরার তালিকা কপি করা হয়েছে।');
      window.setTimeout(() => setCopiedNotice(null), 3000);
    } catch {
      setCopiedNotice('কপি করা যায়নি, অনুগ্রহ করে WhatsApp শেয়ার বাটন ব্যবহার করুন।');
      window.setTimeout(() => setCopiedNotice(null), 3000);
    }
  };

  const handleStartPhoneEdit = (student: Student) => {
    setEditingPhoneId(student.id);
    setPhoneDraft(student.guardianPhone || '');
  };

  const handleSavePhoneEdit = (studentId: string) => {
    const trimmed = phoneDraft.trim();
    setStudents((prev) =>
      prev.map((s) => (s.id === studentId ? { ...s, guardianPhone: trimmed } : s))
    );
    setEditingPhoneId(null);
    setPhoneDraft('');
  };

  return (
    <PageShell
      title="দৈনিক হাজিরা ও মেসেজ"
      subtitle="উপস্থিত/অনুপস্থিত চিহ্নিত করে WhatsApp বা সিম SMS-এ অভিভাবকদের জানান"
      onNavigate={onNavigate}
    >
      <div className="space-y-5">
        {/* Controls Bar: Class, Section, Date */}
        <section className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 shadow-xs space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                শ্রেণি নির্বাচন
              </label>
              <select
                value={selectedClass}
                onChange={(e) => {
                  setSelectedClass(e.target.value);
                  setSelectedSection('ALL');
                }}
                className="w-full h-10 rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm font-semibold text-slate-900 focus:border-emerald-700 focus:bg-white focus:outline-none"
              >
                {CLASS_LEVELS.map((cls) => (
                  <option key={cls} value={cls}>
                    {cls}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                হাজিরার তারিখ
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full h-10 rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm font-semibold text-slate-900 focus:border-emerald-700 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                শাখা (ঐচ্ছিক)
              </label>
              <select
                value={effectiveSection}
                onChange={(e) => setSelectedSection(e.target.value)}
                className="w-full h-10 rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm font-semibold text-slate-900 focus:border-emerald-700 focus:bg-white focus:outline-none"
              >
                <option value="ALL">সকল শাখা</option>
                {sectionOptions.map((sec) => (
                  <option key={sec} value={sec}>
                    {sec}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Summary Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 tabular-nums">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                <Users className="h-3.5 w-3.5 text-slate-500" />
                <span>মোট শিক্ষার্থী</span>
              </div>
              <p className="text-xl font-extrabold text-slate-950 mt-0.5">
                {toBanglaDigit(stats.total)} জন
              </p>
            </div>

            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                <UserCheck className="h-3.5 w-3.5 text-emerald-700" />
                <span>উপস্থিত</span>
              </div>
              <p className="text-xl font-extrabold text-emerald-950 mt-0.5">
                {toBanglaDigit(stats.present)} জন
              </p>
            </div>

            <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-3">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-800">
                <UserX className="h-3.5 w-3.5 text-rose-700" />
                <span>অনুপস্থিত</span>
              </div>
              <p className="text-xl font-extrabold text-rose-950 mt-0.5">
                {toBanglaDigit(stats.absent)} জন
              </p>
            </div>

            <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-3">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-sky-800">
                <Phone className="h-3.5 w-3.5 text-sky-700" />
                <span>বৈধ মোবাইল নং</span>
              </div>
              <p className="text-xl font-extrabold text-sky-950 mt-0.5">
                {toBanglaDigit(stats.withPhone)} জন
              </p>
            </div>
          </div>
        </section>

        {visibleStudents.length === 0 ? (
          <section className="rounded-2xl bg-white border border-slate-200 p-8 text-center space-y-3">
            <CalendarCheck2 className="h-10 w-10 text-emerald-700 mx-auto" />
            <h2 className="text-base font-bold text-slate-900">
              {selectedClass}-এ এখনো কোনো শিক্ষার্থী যোগ করা হয়নি
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
              প্রথমে শিক্ষার্থী তথ্য পেজে গিয়ে শিক্ষার্থী ও অভিভাবকের মোবাইল নম্বর সংরক্ষণ করুন। এরপর এখানে এক ট্যাপে হাজিরা ও WhatsApp মেসেজ পাঠাতে পারবেন।
            </p>
            <button
              type="button"
              onClick={() => onNavigate('students', 'register')}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-emerald-900 px-4 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-950"
            >
              <Users className="h-4 w-4" />
              <span>শিক্ষার্থী তথ্য পেজে যান</span>
            </button>
          </section>
        ) : (
          <>
            {/* WhatsApp & Offline SMS Messaging Hub */}
            <section className="rounded-2xl bg-white border border-emerald-200 p-4 sm:p-5 shadow-xs space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-base font-bold text-emerald-950 flex items-center gap-2">
                    <MessageCircle className="h-5 w-5 text-emerald-600" />
                    <span>WhatsApp ও সিম SMS মেসেজ পাঠান</span>
                  </h2>
                  <p className="text-xs text-slate-600 mt-1 max-w-2xl leading-relaxed">
                    WhatsApp-এর নিরাপত্তা নীতির কারণে ব্যক্তিগত নম্বরে নীরবে অটোমেটিক বাল্ক সেন্ড করা যায় না। তবে এখানে <strong>১ ক্লিকে শ্রেণি WhatsApp গ্রুপে সম্পূর্ণ তালিকা</strong> পাঠাতে পারবেন, অথবা নিচের <strong>দ্রুত মেসেজ কিউ</strong> দিয়ে প্রতি অভিভাবকের চ্যাট ১ ট্যাপে খুলে Send চাপতে পারবেন।
                  </p>
                </div>
              </div>

              {/* Filter Tabs */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-slate-700 mr-1">কাদের পাঠাবেন:</span>
                {(
                  [
                    { key: 'absent' as MessageFilter, label: `অনুপস্থিত (${toBanglaDigit(stats.absent)})` },
                    { key: 'present' as MessageFilter, label: `উপস্থিত (${toBanglaDigit(stats.present)})` },
                    { key: 'all' as MessageFilter, label: `উভয় / সকল (${toBanglaDigit(stats.total)})` },
                  ]
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setMessageFilter(tab.key)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-bold border transition-colors ${
                      messageFilter === tab.key
                        ? 'bg-emerald-900 text-white border-emerald-900'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Primary One-Click Actions */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                <a
                  href={groupWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-3 text-xs sm:text-sm font-bold text-white text-center transition-colors"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>১ ক্লিকে WhatsApp গ্রুপে তালিকা</span>
                </a>

                {nextUnsentStudent && nextUnsentUrl ? (
                  <a
                    href={nextUnsentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => markSentWhatsApp(nextUnsentStudent.id)}
                    className="flex items-center justify-center gap-2 rounded-xl bg-[#102A23] hover:bg-emerald-950 px-4 py-3 text-xs sm:text-sm font-bold text-white text-center transition-colors"
                  >
                    <Send className="h-4 w-4 shrink-0" />
                    <span>
                      পরবর্তী অভিভাবক ({toBanglaDigit(sentTargetCount + 1)}/{toBanglaDigit(validWhatsAppTargets.length)}): {nextUnsentStudent.name}
                    </span>
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="flex items-center justify-center gap-2 rounded-xl bg-emerald-100 px-4 py-3 text-xs sm:text-sm font-bold text-emerald-900 opacity-90"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>
                      {validWhatsAppTargets.length === 0
                        ? 'এই তালিকায় বৈধ নম্বর নেই'
                        : 'সকল অভিভাবকের চ্যাট খোলা হয়েছে'}
                    </span>
                  </button>
                )}

                {groupSmsUrl ? (
                  <a
                    href={groupSmsUrl}
                    className="flex items-center justify-center gap-2 rounded-xl bg-sky-700 hover:bg-sky-800 px-4 py-3 text-xs sm:text-sm font-bold text-white text-center transition-colors"
                  >
                    <MessageSquare className="h-4 w-4 shrink-0" />
                    <span>অফলাইন গ্রুপ SMS ({toBanglaDigit(groupSmsPhones.length)} জন)</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="flex items-center justify-center gap-2 rounded-xl bg-slate-100 px-4 py-3 text-xs sm:text-sm font-semibold text-slate-400"
                  >
                    <MessageSquare className="h-4 w-4 shrink-0" />
                    <span>অফলাইন গ্রুপ SMS</span>
                  </button>
                )}
              </div>

              {/* Queue Progress + Copy + Reset */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 tabular-nums">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="font-bold text-emerald-900">
                    WhatsApp অগ্রগতি: {toBanglaDigit(sentTargetCount)} / {toBanglaDigit(validWhatsAppTargets.length)} জন
                  </span>
                  {missingPhoneCount > 0 && (
                    <span className="font-semibold text-amber-800">
                      (নম্বর নেই/অবৈধ: {toBanglaDigit(missingPhoneCount)} জন)
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void handleCopySummary()}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-bold text-slate-800 hover:bg-slate-100"
                  >
                    <Copy className="h-3 w-3" />
                    <span>তালিকা কপি</span>
                  </button>
                  {(sentTargetCount > 0 || sentSmsSet.size > 0) && (
                    <button
                      type="button"
                      onClick={handleResetSentStatus}
                      className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1 text-[11px] font-bold text-amber-900 hover:bg-amber-100"
                    >
                      <RotateCcw className="h-3 w-3" />
                      <span>অগ্রগতি রিসেট</span>
                    </button>
                  )}
                </div>
              </div>

              {copiedNotice && (
                <p className="text-xs font-semibold text-emerald-800">{copiedNotice}</p>
              )}

              {/* Message Template Editor */}
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="text-xs font-bold text-slate-700">
                    ব্যক্তিগত মেসেজ টেমপ্লেট (বাংলা)
                  </label>
                  <button
                    type="button"
                    onClick={() => setTemplate(DEFAULT_MESSAGE_TEMPLATE)}
                    className="text-[11px] font-semibold text-emerald-800 hover:underline"
                  >
                    ডিফল্ট মেসেজে ফিরুন
                  </button>
                </div>
                <textarea
                  rows={2}
                  value={template}
                  onChange={(e) => setTemplate(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs sm:text-sm text-slate-900 focus:border-emerald-700 focus:bg-white focus:outline-none"
                />
                <p className="text-[11px] text-slate-500">
                  ব্যবহারযোগ্য কোড: {'{name}'}, {'{roll}'}, {'{class}'}, {'{date}'}, {'{status}'}, {'{school}'}
                </p>
              </div>
            </section>

            {/* Student Attendance List */}
            <section className="rounded-2xl bg-white border border-slate-200 shadow-xs overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-4 py-3 bg-slate-50">
                <div>
                  <h2 className="text-sm sm:text-base font-bold text-slate-900">
                    {selectedClass} — হাজিরা তালিকা ({banglaDate})
                  </h2>
                  <p className="text-[11px] text-slate-500">
                    সব পরিবর্তন সাথে সাথে ফোনে সংরক্ষিত হয়
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleBulkStatus('present')}
                    className="inline-flex items-center gap-1 rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-900 hover:bg-emerald-100"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>সবাই উপস্থিত</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleBulkStatus('absent')}
                    className="inline-flex items-center gap-1 rounded-xl border border-rose-300 bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-900 hover:bg-rose-100"
                  >
                    <XCircle className="h-3.5 w-3.5" />
                    <span>সবাই অনুপস্থিত</span>
                  </button>
                </div>
              </div>

              <div className="divide-y divide-slate-100">
                {visibleStudents.map((student) => {
                  const status = getStatus(student.id);
                  const waUrl = buildWhatsAppUrl(student, status);
                  const smsUrl = buildSmsUrl(student, status);
                  const isWaSent = sentWhatsAppSet.has(student.id);
                  const isSmsSent = sentSmsSet.has(student.id);
                  const isEditingPhone = editingPhoneId === student.id;

                  return (
                    <div
                      key={student.id}
                      className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3 transition-colors ${
                        status === 'absent' ? 'bg-rose-50/45' : 'hover:bg-slate-50/70'
                      }`}
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-extrabold text-slate-800 tabular-nums">
                          {toBanglaDigit(student.roll)}
                        </span>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <p className="text-sm font-bold text-slate-900 truncate">
                              {student.name}
                            </p>
                            {isWaSent && (
                              <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-900">
                                WhatsApp খোলা হয়েছে
                              </span>
                            )}
                            {isSmsSent && (
                              <span className="rounded bg-sky-100 px-1.5 py-0.5 text-[10px] font-bold text-sky-900">
                                SMS খোলা হয়েছে
                              </span>
                            )}
                          </div>

                          {isEditingPhone ? (
                            <div className="flex items-center gap-1.5 mt-1">
                              <input
                                type="tel"
                                value={phoneDraft}
                                onChange={(e) => setPhoneDraft(e.target.value)}
                                placeholder="01XXXXXXXXX"
                                className="h-7 w-36 rounded-lg border border-emerald-500 px-2 text-xs font-semibold tabular-nums"
                              />
                              <button
                                type="button"
                                onClick={() => handleSavePhoneEdit(student.id)}
                                aria-label="নম্বর সংরক্ষণ"
                                className="rounded-lg bg-emerald-700 p-1 text-white hover:bg-emerald-800"
                              >
                                <Check className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditingPhoneId(null)}
                                aria-label="বাতিল"
                                className="rounded-lg bg-slate-200 p-1 text-slate-700 hover:bg-slate-300"
                              >
                                <X className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          ) : (
                            <div className="flex items-center gap-1.5 mt-0.5 text-xs text-slate-600 tabular-nums">
                              <Phone className="h-3 w-3 shrink-0" />
                              <span
                                className={
                                  waUrl ? 'font-medium' : 'font-semibold text-amber-800'
                                }
                              >
                                {student.guardianPhone || 'মোবাইল নম্বর নেই'}
                              </span>
                              <button
                                type="button"
                                onClick={() => handleStartPhoneEdit(student)}
                                title="অভিভাবকের মোবাইল নম্বর সম্পাদনা"
                                className="rounded p-0.5 text-slate-400 hover:bg-slate-200 hover:text-slate-700"
                              >
                                <Pencil className="h-3 w-3" />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-0.5">
                          <button
                            type="button"
                            onClick={() => handleToggleStatus(student.id, 'present')}
                            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                              status === 'present'
                                ? 'bg-emerald-700 text-white shadow-xs'
                                : 'text-slate-600 hover:text-slate-900'
                            }`}
                          >
                            উপস্থিত
                          </button>
                          <button
                            type="button"
                            onClick={() => handleToggleStatus(student.id, 'absent')}
                            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                              status === 'absent'
                                ? 'bg-rose-600 text-white shadow-xs'
                                : 'text-slate-600 hover:text-slate-900'
                            }`}
                          >
                            অনুপস্থিত
                          </button>
                        </div>

                        {waUrl ? (
                          <a
                            href={waUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => markSentWhatsApp(student.id)}
                            title="WhatsApp-এ মেসেজ পাঠান"
                            className="inline-flex h-8 items-center gap-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 px-2.5 text-[11px] font-bold text-white transition-colors"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            <span>WhatsApp</span>
                          </a>
                        ) : (
                          <span className="inline-flex h-8 items-center rounded-lg bg-slate-100 px-2.5 text-[11px] font-semibold text-slate-400">
                            নম্বর নেই
                          </span>
                        )}

                        {smsUrl && (
                          <a
                            href={smsUrl}
                            onClick={() => markSentSms(student.id)}
                            title="সিম থেকে অফলাইন SMS পাঠান"
                            className="inline-flex h-8 items-center gap-1 rounded-lg border border-sky-300 bg-sky-50 hover:bg-sky-100 px-2.5 text-[11px] font-bold text-sky-900 transition-colors"
                          >
                            <MessageSquare className="h-3.5 w-3.5" />
                            <span>SMS</span>
                          </a>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </>
        )}
      </div>
    </PageShell>
  );
}
