import React, { useMemo, useRef, useState } from 'react';
import {
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Plus,
  RotateCcw,
  ShieldCheck,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { OfficialA4Letterhead, OfficialWatermark } from '../components/OfficialEmblems';
import { PageShell } from '../components/PageShell';
import { SCHOOL_CLUBS_DATA } from '../data/schoolClubsData';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { ClubActivityLog, ClubKey, ClubMember, RouteKey, Student, TeacherProfile } from '../types';
import { toBanglaDigit } from '../utils/bangla';
import { exportElementToA4Pdf } from '../utils/pdfExport';
import { triggerSmartPrint } from '../utils/printHelper';

interface ClubManagementPageProps {
  profile: TeacherProfile;
  onNavigate: (route: RouteKey) => void;
  printReady?: boolean;
  onTogglePrintReady?: () => void;
}

const MEMBERS_STORAGE_KEY = 'school_club_members_v1';
const LOGS_STORAGE_KEY = 'school_club_activity_logs_v1';

export default function ClubManagementPage({
  profile,
  onNavigate,
  printReady = false,
  onTogglePrintReady,
}: ClubManagementPageProps) {
  const [activeTab, setActiveTab] = useState<'profiles' | 'members' | 'logs' | 'report'>('profiles');
  const [activeClubKey, setActiveClubKey] = useState<ClubKey>('cub_scouts');

  const [clubMembers, setClubMembers] = useLocalStorage<ClubMember[]>(MEMBERS_STORAGE_KEY, []);
  const [clubLogs, setClubLogs] = useLocalStorage<ClubActivityLog[]>(LOGS_STORAGE_KEY, []);
  const [registeredStudents] = useLocalStorage<Student[]>('students_list_v1', []);

  // Add Member Modal State
  const [addMemberModalOpen, setAddMemberModalOpen] = useState(false);
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [memberRole, setMemberRole] = useState<ClubMember['role']>('সক্রিয় সদস্য');

  // Add Activity Log Modal State
  const [addLogModalOpen, setAddLogModalOpen] = useState(false);
  const [logTitle, setLogTitle] = useState('');
  const [logDate, setLogDate] = useState(new Date().toISOString().slice(0, 10));
  const [logDesc, setLogDesc] = useState('');
  const [logParticipants, setLogParticipants] = useState('20');
  const [logOutcome, setLogOutcome] = useState('');
  const [formError, setFormError] = useState('');
  const [exportingPdf, setExportingPdf] = useState(false);

  const reportSheetRef = useRef<HTMLDivElement>(null);

  const currentClubSpec = useMemo(
    () => SCHOOL_CLUBS_DATA.find((c) => c.clubKey === activeClubKey) || SCHOOL_CLUBS_DATA[0],
    [activeClubKey]
  );

  const currentClubMembers = useMemo(
    () => clubMembers.filter((m) => m.clubKey === activeClubKey),
    [clubMembers, activeClubKey]
  );

  const currentClubLogs = useMemo(
    () => clubLogs.filter((l) => l.clubKey === activeClubKey),
    [clubLogs, activeClubKey]
  );

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudentId) {
      setFormError('অনুগ্রহ করে একজন শিক্ষার্থী নির্বাচন করুন।');
      return;
    }
    const student = registeredStudents.find((s) => s.id === selectedStudentId);
    if (!student) {
      setFormError('শিক্ষার্থী পাওয়া যায়নি।');
      return;
    }

    // Check duplicate in same club
    const exists = clubMembers.some(
      (m) => m.clubKey === activeClubKey && m.studentId === student.id
    );
    if (exists) {
      setFormError('এই শিক্ষার্থী ইতিমধ্যেই এই ক্লাবের সদস্য হিসেবে যুক্ত আছে।');
      return;
    }

    const newMember: ClubMember = {
      id: `club-mem-${Date.now()}`,
      clubKey: activeClubKey,
      studentId: student.id,
      studentName: student.name,
      classLevel: student.classLevel,
      roll: student.roll,
      role: memberRole,
      joinedDate: new Date().toISOString().slice(0, 10),
    };

    setClubMembers((prev) => [newMember, ...prev]);
    setSelectedStudentId('');
    setMemberRole('সক্রিয় সদস্য');
    setFormError('');
    setAddMemberModalOpen(false);
  };

  const handleRemoveMember = (id: string) => {
    setClubMembers((prev) => prev.filter((m) => m.id !== id));
  };

  const handleAddLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!logTitle.trim() || !logDesc.trim()) {
      setFormError('কার্যক্রমের শিরোনাম ও বিবরণ লিখুন।');
      return;
    }

    const newLog: ClubActivityLog = {
      id: `club-log-${Date.now()}`,
      clubKey: activeClubKey,
      date: logDate,
      title: logTitle.trim(),
      description: logDesc.trim(),
      participantsCount: Math.max(1, Number(logParticipants) || 10),
      outcome: logOutcome.trim() || 'সফলভাবে কার্যক্রম সম্পন্ন হয়েছে।',
    };

    setClubLogs((prev) => [newLog, ...prev]);
    setLogTitle('');
    setLogDesc('');
    setLogOutcome('');
    setFormError('');
    setAddLogModalOpen(false);
  };

  const handleRemoveLog = (id: string) => {
    setClubLogs((prev) => prev.filter((l) => l.id !== id));
  };

  const handlePrint = async () => {
    setActiveTab('report');
    setTimeout(async () => {
      await triggerSmartPrint({
        element: reportSheetRef.current,
        filename: `club-report-${activeClubKey}`,
      });
    }, 60);
  };

  const handleExportPdf = async () => {
    setActiveTab('report');
    setExportingPdf(true);
    setTimeout(async () => {
      try {
        if (reportSheetRef.current) {
          await exportElementToA4Pdf(
            reportSheetRef.current,
            `school-club-report-${activeClubKey}.pdf`
          );
        }
      } finally {
        setExportingPdf(false);
      }
    }, 80);
  };

  return (
    <PageShell
      title="ক্লাব পরিচালনা ও কার্যক্রম স্টুডিও"
      subtitle="কাব স্কাউট, পরিবেশ, স্বাস্থ্য, বিতর্ক ও বিজ্ঞান ক্লাব গঠন ও কার্যক্রম পরিচালনা"
      onNavigate={onNavigate}
      onPrint={handlePrint}
      printLabel="ক্লাব রিপোর্ট প্রিন্ট"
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
              onClick={() => setActiveTab('report')}
              className={`inline-flex h-10 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'report'
                  ? 'border-emerald-800 bg-[#102A23] text-white'
                  : 'border-stone-200 bg-white text-slate-700 hover:bg-stone-50'
              }`}
            >
              <ClipboardList className="h-4 w-4" aria-hidden="true" />
              <span>দাপ্তরিক রিপোর্ট শিট</span>
            </button>
          </div>
        ) : undefined
      }
    >
      <div className="space-y-6">
        {/* Club Selector Bar */}
        {!printReady && (
          <nav
            aria-label="স্কুল ক্লাবসমূহ"
            className="no-print flex items-center gap-1.5 overflow-x-auto pb-1"
          >
            {SCHOOL_CLUBS_DATA.map((club) => {
              const active = activeClubKey === club.clubKey;
              return (
                <button
                  key={club.clubKey}
                  type="button"
                  onClick={() => setActiveClubKey(club.clubKey)}
                  className={`min-h-[42px] rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 ${
                    active
                      ? 'bg-[#102A23] text-white shadow-sm'
                      : 'bg-white border border-stone-200 text-slate-700 hover:bg-stone-50'
                  }`}
                >
                  <Award className={`h-4 w-4 ${active ? 'text-amber-300' : 'text-slate-400'}`} />
                  <span>{club.title}</span>
                </button>
              );
            })}
          </nav>
        )}

        {/* Sub-tabs: Profiles, Members, Logs, Report */}
        {!printReady && (
          <div className="no-print flex flex-wrap items-center gap-1.5 border-b border-stone-200 pb-3">
            {(
              [
                { id: 'profiles', label: '১. ক্লাব পরিচিতি ও নির্দেশিকা', icon: BookOpen },
                {
                  id: 'members',
                  label: `২. সদস্য ও কমিটি (${toBanglaDigit(currentClubMembers.length)})`,
                  icon: Users,
                },
                {
                  id: 'logs',
                  label: `৩. কার্যক্রম ও মিটিং লগ (${toBanglaDigit(currentClubLogs.length)})`,
                  icon: Calendar,
                },
                { id: 'report', label: '৪. প্রিন্ট-রেডি ফরম্যাট ও রিপোর্ট', icon: ClipboardList },
              ] as const
            ).map((t) => {
              const Icon = t.icon;
              const active = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`inline-flex h-10 items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-emerald-700 text-white'
                      : 'bg-white border border-stone-200 text-slate-700 hover:bg-stone-50'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* ==================== TAB 1: CLUB PROFILES & GUIDELINES ==================== */}
        {(activeTab === 'profiles' || printReady) && (
          <div className="space-y-6">
            <section className="rounded-2xl bg-white border border-stone-200/90 p-5 sm:p-6 space-y-4 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-stone-100 pb-4">
                <div>
                  <span className="inline-block rounded-md bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-xs font-semibold text-emerald-900 mb-1">
                    {currentClubSpec.badge}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                    {currentClubSpec.title}
                  </h2>
                </div>
                <div className="text-xs text-slate-600 font-medium space-y-0.5 sm:text-right">
                  <p>বয়সসীমা: {currentClubSpec.targetAge}</p>
                  <p>তত্ত্বাবধানে: {currentClubSpec.teacherInCharge}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-4 space-y-2">
                  <h3 className="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-emerald-800" aria-hidden="true" />
                    <span>ক্লাবের মূল লক্ষ্য ও উদ্দেশ্য</span>
                  </h3>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 list-disc list-inside">
                    {currentClubSpec.objectives.map((obj, i) => (
                      <li key={i} className="leading-relaxed">
                        {obj}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-4 space-y-2">
                  <h3 className="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    <Calendar className="h-4 w-4 text-emerald-800" aria-hidden="true" />
                    <span>প্রধান কার্যক্রম ও কর্মসূচি</span>
                  </h3>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 list-disc list-inside">
                    {currentClubSpec.activities.map((act, i) => (
                      <li key={i} className="leading-relaxed">
                        {act}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 space-y-1.5">
                <h3 className="text-xs sm:text-sm font-bold text-emerald-950">
                  মাসিক কর্মপরিকল্পনা ও রুটিন
                </h3>
                <p className="text-xs sm:text-sm text-emerald-900 leading-relaxed">
                  {currentClubSpec.monthlyPlan}
                </p>
              </div>
            </section>
          </div>
        )}

        {/* ==================== TAB 2: MEMBERS & COMMITTEE ==================== */}
        {activeTab === 'members' && !printReady && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900">
                  {currentClubSpec.title} — সদস্য ও কমিটি তালিকা
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  নিবন্ধিত শিক্ষার্থী তালিকা থেকে শিক্ষার্থীদের এই ক্লাবে যুক্ত করুন।
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAddMemberModalOpen(true)}
                className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-emerald-700 px-4 text-xs font-semibold text-white hover:bg-emerald-800 transition-colors whitespace-nowrap self-start sm:self-auto"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>নতুন সদস্য যুক্ত করুন</span>
              </button>
            </div>

            {currentClubMembers.length === 0 ? (
              <div className="rounded-2xl bg-white border border-stone-200 p-8 text-center space-y-3">
                <p className="text-sm text-slate-600">এই ক্লাবে এখনো কোনো সদস্য যুক্ত করা হয়নি।</p>
                <button
                  type="button"
                  onClick={() => setAddMemberModalOpen(true)}
                  className="inline-flex h-10 items-center rounded-xl bg-emerald-700 px-4 text-xs font-semibold text-white hover:bg-emerald-800"
                >
                  প্রথম সদস্য যুক্ত করুন
                </button>
              </div>
            ) : (
              <div className="rounded-2xl bg-white border border-stone-200 overflow-hidden shadow-xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-stone-50 border-b border-stone-200 text-slate-700 font-semibold">
                      <tr>
                        <th className="px-4 py-3">ক্রঃ</th>
                        <th className="px-4 py-3">শিক্ষার্থীর নাম</th>
                        <th className="px-4 py-3">শ্রেণি</th>
                        <th className="px-4 py-3">রোল</th>
                        <th className="px-4 py-3">ক্লাব পদবি</th>
                        <th className="px-4 py-3">যোগদানের তারিখ</th>
                        <th className="px-4 py-3 text-right">কার্যক্রম</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-200 text-slate-800">
                      {currentClubMembers.map((m, idx) => (
                        <tr key={m.id} className="hover:bg-stone-50/70">
                          <td className="px-4 py-3 tabular-nums font-semibold">
                            {toBanglaDigit(idx + 1)}
                          </td>
                          <td className="px-4 py-3 font-bold text-slate-900">{m.studentName}</td>
                          <td className="px-4 py-3">{m.classLevel}</td>
                          <td className="px-4 py-3 tabular-nums">{toBanglaDigit(m.roll)}</td>
                          <td className="px-4 py-3 font-semibold text-emerald-900">{m.role}</td>
                          <td className="px-4 py-3 tabular-nums">{m.joinedDate}</td>
                          <td className="px-4 py-3 text-right">
                            <button
                              type="button"
                              onClick={() => handleRemoveMember(m.id)}
                              className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50"
                              title="সদস্য বাদ দিন"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================== TAB 3: ACTIVITY & MEETING LOGS ==================== */}
        {activeTab === 'logs' && !printReady && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900">
                  {currentClubSpec.title} — কার্যক্রম ও মিটিং বিবরণী
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  ক্লাবের সভা, বৃক্ষরোপণ, হাত ধোয়া মহড়া বা কুইজ প্রতিযোগিতার লগ সংরক্ষণ করুন।
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAddLogModalOpen(true)}
                className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-emerald-700 px-4 text-xs font-semibold text-white hover:bg-emerald-800 transition-colors whitespace-nowrap self-start sm:self-auto"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>নতুন কার্যক্রম লগ করুন</span>
              </button>
            </div>

            {currentClubLogs.length === 0 ? (
              <div className="rounded-2xl bg-white border border-stone-200 p-8 text-center space-y-3">
                <p className="text-sm text-slate-600">এই ক্লাবের এখনো কোনো কার্যক্রম লগ করা হয়নি।</p>
                <button
                  type="button"
                  onClick={() => setAddLogModalOpen(true)}
                  className="inline-flex h-10 items-center rounded-xl bg-emerald-700 px-4 text-xs font-semibold text-white hover:bg-emerald-800"
                >
                  প্রথম কার্যক্রম যুক্ত করুন
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentClubLogs.map((log) => (
                  <div
                    key={log.id}
                    className="rounded-2xl bg-white border border-stone-200 p-5 space-y-3 flex flex-col justify-between shadow-xs"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span className="tabular-nums font-medium">{log.date}</span>
                        <span className="tabular-nums">
                          অংশগ্রহণকারী: {toBanglaDigit(log.participantsCount)} জন
                        </span>
                      </div>
                      <h4 className="text-base font-bold text-slate-900">{log.title}</h4>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        {log.description}
                      </p>
                      <p className="text-xs font-semibold text-emerald-900 pt-1">
                        ফলাফল/অর্জন: {log.outcome}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-stone-100 flex items-center justify-end">
                      <button
                        type="button"
                        onClick={() => handleRemoveLog(log.id)}
                        className="inline-flex h-8 items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-3 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>লগ মুছুন</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ==================== TAB 4: OFFICIAL A4 PRINTABLE REPORT ==================== */}
        {(activeTab === 'report' || printReady) && (
          <article
            ref={reportSheetRef}
            className="print-only-sheet relative mx-auto max-w-4xl rounded-2xl bg-white border border-stone-300/90 p-5 sm:p-8 shadow-xs overflow-hidden text-slate-950"
          >
            <OfficialWatermark opacityClass="opacity-[0.06]" />
            <div className="relative z-10 space-y-5">
              <OfficialA4Letterhead
                schoolName={profile.school || 'সরকারি প্রাথমিক বিদ্যালয়'}
                addressLine={`${profile.upazila ? profile.upazila + ', ' : ''}${profile.district || ''}`}
                documentTitle={`বিদ্যালয় ক্লাব কার্যক্রম প্রতিবেদন: ${currentClubSpec.title}`}
                subtitle={`দায়িত্বরত শিক্ষক: ${profile.name || 'সহকারী শিক্ষক'} · মোট সদস্য: ${toBanglaDigit(currentClubMembers.length)} জন`}
                compact
              />

              <div className="space-y-2">
                <h3 className="text-sm font-bold border-b border-slate-400 pb-1">১. ক্লাবের লক্ষ্য ও উদ্দেশ্য</h3>
                <ul className="space-y-1 text-xs list-disc list-inside">
                  {currentClubSpec.objectives.map((obj, i) => (
                    <li key={i}>{obj}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-bold border-b border-slate-400 pb-1">
                  ২. কার্যনির্বাহী কমিটি ও সদস্য তালিকা ({toBanglaDigit(currentClubMembers.length)} জন)
                </h3>
                {currentClubMembers.length === 0 ? (
                  <p className="text-xs text-slate-600 italic">কোনো সদস্য যুক্ত করা হয়নি।</p>
                ) : (
                  <table className="w-full text-left text-xs border-collapse border border-slate-400">
                    <thead>
                      <tr className="bg-slate-100">
                        <th className="border border-slate-400 p-2">ক্রঃ</th>
                        <th className="border border-slate-400 p-2">শিক্ষার্থীর নাম</th>
                        <th className="border border-slate-400 p-2">শ্রেণি</th>
                        <th className="border border-slate-400 p-2">রোল</th>
                        <th className="border border-slate-400 p-2">পদবি</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentClubMembers.map((m, idx) => (
                        <tr key={m.id}>
                          <td className="border border-slate-400 p-2 tabular-nums">
                            {toBanglaDigit(idx + 1)}
                          </td>
                          <td className="border border-slate-400 p-2 font-bold">{m.studentName}</td>
                          <td className="border border-slate-400 p-2">{m.classLevel}</td>
                          <td className="border border-slate-400 p-2 tabular-nums">
                            {toBanglaDigit(m.roll)}
                          </td>
                          <td className="border border-slate-400 p-2 font-semibold">{m.role}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-bold border-b border-slate-400 pb-1">
                  ৩. সম্প্রতি সম্পন্ন কার্যক্রম ({toBanglaDigit(currentClubLogs.length)}টি লগ)
                </h3>
                {currentClubLogs.length === 0 ? (
                  <p className="text-xs text-slate-600 italic">কোনো কার্যক্রম লগ করা হয়নি।</p>
                ) : (
                  <div className="space-y-2 text-xs">
                    {currentClubLogs.map((log, idx) => (
                      <div key={log.id} className="border border-slate-300 p-2.5 rounded space-y-1">
                        <div className="flex justify-between font-bold">
                          <span>
                            {toBanglaDigit(idx + 1)}. {log.title} ({log.date})
                          </span>
                          <span className="tabular-nums">
                            অংশগ্রহণ: {toBanglaDigit(log.participantsCount)} জন
                          </span>
                        </div>
                        <p>{log.description}</p>
                        <p className="italic text-slate-700">অর্জন: {log.outcome}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <footer className="pt-6 border-t border-slate-400 flex items-center justify-between text-xs">
                <div>
                  <p>প্রধান শিক্ষকের স্বাক্ষর</p>
                  <p className="mt-8">তারিখ: ___________________</p>
                </div>
                <div className="text-right">
                  <p>ক্লাব দায়িত্বপ্রাপ্ত শিক্ষকের স্বাক্ষর</p>
                  <p className="font-bold mt-1">{profile.name || 'সহকারী শিক্ষক'}</p>
                </div>
              </footer>
            </div>
          </article>
        )}
      </div>

      {/* Add Member Modal */}
      {addMemberModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
        >
          <div className="w-full max-w-md rounded-2xl bg-white border border-stone-200 p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">
                {currentClubSpec.title} — নতুন সদস্য যুক্ত করুন
              </h3>
              <button
                type="button"
                onClick={() => setAddMemberModalOpen(false)}
                className="p-1 rounded-lg text-slate-500 hover:bg-stone-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleAddMember} className="space-y-3.5 text-xs sm:text-sm">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  শিক্ষার্থী নির্বাচন করুন *
                </label>
                {registeredStudents.length === 0 ? (
                  <p className="text-xs text-rose-600">
                    কোনো শিক্ষার্থী নিবন্ধিত নেই। প্রথমে ‘শিক্ষার্থীর তথ্য’ মডিউল থেকে শিক্ষার্থী যোগ করুন।
                  </p>
                ) : (
                  <select
                    value={selectedStudentId}
                    onChange={(e) => setSelectedStudentId(e.target.value)}
                    className="h-10 w-full rounded-xl border border-stone-200 px-3 focus:border-emerald-700 focus:outline-none text-xs"
                  >
                    <option value="">-- শিক্ষার্থী সিলেক্ট করুন --</option>
                    {registeredStudents.map((st) => (
                      <option key={st.id} value={st.id}>
                        {st.name} (শ্রেণি: {st.classLevel}, রোল: {st.roll})
                      </option>
                    ))}
                  </select>
                )}
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">ক্লাব পদবি বা ভূমিকা</label>
                <select
                  value={memberRole}
                  onChange={(e) => setMemberRole(e.target.value as ClubMember['role'])}
                  className="h-10 w-full rounded-xl border border-stone-200 px-3 focus:border-emerald-700 focus:outline-none text-xs"
                >
                  <option value="সক্রিয় সদস্য">সক্রিয় সদস্য</option>
                  <option value="সভাপতি / কাব লিডার">সভাপতি / কাব লিডার</option>
                  <option value="সাধারণ সম্পাদক">সাধারণ সম্পাদক</option>
                  <option value="সহকারী লিডার">সহকারী লিডার</option>
                </select>
              </div>

              {formError && <p className="text-xs font-semibold text-rose-600">{formError}</p>}

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setAddMemberModalOpen(false)}
                  className="h-10 rounded-xl border border-stone-200 px-4 text-xs font-semibold text-slate-700 hover:bg-stone-50"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  disabled={registeredStudents.length === 0}
                  className="h-10 rounded-xl bg-emerald-700 px-5 text-xs font-semibold text-white hover:bg-emerald-800 disabled:opacity-50"
                >
                  সদস্য যুক্ত করুন
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Activity Log Modal */}
      {addLogModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
        >
          <div className="w-full max-w-lg rounded-2xl bg-white border border-stone-200 p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">
                {currentClubSpec.title} — নতুন কার্যক্রম লগ করুন
              </h3>
              <button
                type="button"
                onClick={() => setAddLogModalOpen(false)}
                className="p-1 rounded-lg text-slate-500 hover:bg-stone-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleAddLog} className="space-y-3.5 text-xs sm:text-sm">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">কার্যক্রমের শিরোনাম *</label>
                <input
                  type="text"
                  value={logTitle}
                  onChange={(e) => setLogTitle(e.target.value)}
                  placeholder="যেমন: বিদ্যালয় চত্বরে বৃক্ষরোপণ অভিযান..."
                  className="h-10 w-full rounded-xl border border-stone-200 px-3 focus:border-emerald-700 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">তারিখ</label>
                  <input
                    type="date"
                    value={logDate}
                    onChange={(e) => setLogDate(e.target.value)}
                    className="h-10 w-full rounded-xl border border-stone-200 px-3 focus:border-emerald-700 focus:outline-none tabular-nums"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">অংশগ্রহণকারী সংখ্যা</label>
                  <input
                    type="number"
                    min={1}
                    value={logParticipants}
                    onChange={(e) => setLogParticipants(e.target.value)}
                    className="h-10 w-full rounded-xl border border-stone-200 px-3 focus:border-emerald-700 focus:outline-none tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">কার্যক্রমের বিবরণ *</label>
                <textarea
                  rows={3}
                  value={logDesc}
                  onChange={(e) => setLogDesc(e.target.value)}
                  placeholder="আজ কী কী কাজ করা হয়েছে..."
                  className="w-full rounded-xl border border-stone-200 p-3 focus:border-emerald-700 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">ফলাফল ও অর্জন</label>
                <input
                  type="text"
                  value={logOutcome}
                  onChange={(e) => setLogOutcome(e.target.value)}
                  placeholder="যেমন: ১৫টি গাছের চারা রোপণ ও পানি দেওয়া হয়েছে।"
                  className="h-10 w-full rounded-xl border border-stone-200 px-3 focus:border-emerald-700 focus:outline-none"
                />
              </div>

              {formError && <p className="text-xs font-semibold text-rose-600">{formError}</p>}

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setAddLogModalOpen(false)}
                  className="h-10 rounded-xl border border-stone-200 px-4 text-xs font-semibold text-slate-700 hover:bg-stone-50"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  className="h-10 rounded-xl bg-emerald-700 px-5 text-xs font-semibold text-white hover:bg-emerald-800"
                >
                  লগ সংরক্ষণ করুন
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </PageShell>
  );
}
