import React, { useState } from 'react';
import {
  Users,
  FileSignature,
  ClipboardList,
  ClipboardCheck,
  Award,
  Plus,
  Trash2,
  ExternalLink,
  UserCheck,
  CalendarDays,
  Building2,
} from 'lucide-react';
import { CLASS_LEVELS } from '../data/curriculum';
import { useLocalStorage } from '../hooks/useLocalStorage';
import {
  RouteKey,
  Student,
  STUDENT_RELIGIONS,
  TeacherProfile,
} from '../types';
import { toBanglaDigit } from '../utils/bangla';

interface ServiceDataManagerProps {
  profile: TeacherProfile;
  onNavigate: (route: RouteKey) => void;
  onNotify: (type: 'success' | 'error', message: string) => void;
}

type ServiceSection = 'students' | 'forms';

export const ServiceDataManager: React.FC<ServiceDataManagerProps> = ({
  onNavigate,
  onNotify,
}) => {
  const [section, setSection] = useState<ServiceSection>('students');
  const [students, setStudents] = useLocalStorage<Student[]>('students_list_v1', []);

  // Quick Student Form State
  const [studentForm, setStudentForm] = useState({
    classLevel: 'পঞ্চম শ্রেণি',
    section: 'ক শাখা',
    roll: '',
    name: '',
    gender: 'ছাত্র' as 'ছাত্র' | 'ছাত্রী',
    religion: 'ইসলাম',
    fatherName: '',
    motherName: '',
    guardianPhone: '',
  });

  const handleQuickAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentForm.name.trim()) return;
    const item: Student = {
      id: `st-${Date.now()}`,
      classLevel: studentForm.classLevel,
      section: studentForm.section,
      roll: studentForm.roll.trim() || String(students.length + 1).padStart(2, '0'),
      name: studentForm.name.trim(),
      gender: studentForm.gender,
      religion: studentForm.religion || '',
      fatherName: studentForm.fatherName.trim() || '-',
      motherName: studentForm.motherName.trim() || '-',
      dob: '-',
      guardianPhone: studentForm.guardianPhone.trim() || '-',
      village: '-',
    };
    setStudents((prev) => [item, ...prev]);
    setStudentForm({
      ...studentForm,
      roll: '',
      name: '',
      fatherName: '',
      motherName: '',
      guardianPhone: '',
    });
    onNotify('success', `${item.name}-কে ${item.classLevel} তালিকায় যুক্ত করা হয়েছে।`);
  };

  const SERVICE_TABS: {
    id: ServiceSection;
    label: string;
    count?: number;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'students', label: 'শিক্ষার্থীর তথ্য ও দ্রুত ভর্তি', count: students.length, icon: Users },
    { id: 'forms', label: 'প্রশাসনিক কার্যক্রম ও রিপোর্ট', icon: ClipboardList },
  ];

  return (
    <div className="space-y-5">
      {/* Service Selector Strip */}
      <div className="rounded-2xl border border-slate-200 bg-white p-3.5">
        <p className="text-xs font-semibold text-slate-500 mb-2.5 px-1">
          তথ্য যোগ বা পরিচালনার জন্য প্রশাসনিক সেবা নির্বাচন করুন:
        </p>
        <div className="flex flex-wrap gap-2">
          {SERVICE_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = section === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSection(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{tab.label}</span>
                {tab.count !== undefined && (
                  <span className={`tabular-nums ${active ? 'text-blue-100' : 'text-slate-500'}`}>
                    ({toBanglaDigit(tab.count)})
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* STUDENTS QUICK ADMISSION & LIST */}
      {section === 'students' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <form
            onSubmit={handleQuickAddStudent}
            className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 space-y-3"
          >
            <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
              দ্রুত নতুন শিক্ষার্থী ভর্তি
            </h3>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">শ্রেণি</label>
                <select
                  value={studentForm.classLevel}
                  onChange={(e) => setStudentForm({ ...studentForm, classLevel: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs sm:text-sm"
                >
                  {CLASS_LEVELS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">শাখা</label>
                <select
                  value={studentForm.section}
                  onChange={(e) => setStudentForm({ ...studentForm, section: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs sm:text-sm"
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
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  শিক্ষার্থীর নাম
                </label>
                <input
                  type="text"
                  required
                  value={studentForm.name}
                  onChange={(e) => setStudentForm({ ...studentForm, name: e.target.value })}
                  placeholder="শিক্ষার্থীর পূর্ণ নাম"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">রোল</label>
                <input
                  type="text"
                  value={studentForm.roll}
                  onChange={(e) => setStudentForm({ ...studentForm, roll: e.target.value })}
                  placeholder="০১"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">পিতার নাম</label>
                <input
                  type="text"
                  value={studentForm.fatherName}
                  onChange={(e) => setStudentForm({ ...studentForm, fatherName: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">মাতার নাম</label>
                <input
                  type="text"
                  value={studentForm.motherName}
                  onChange={(e) => setStudentForm({ ...studentForm, motherName: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">লিঙ্গ</label>
                <select
                  value={studentForm.gender}
                  onChange={(e) =>
                    setStudentForm({ ...studentForm, gender: e.target.value as 'ছাত্র' | 'ছাত্রী' })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs sm:text-sm"
                >
                  <option value="ছাত্র">ছাত্র</option>
                  <option value="ছাত্রী">ছাত্রী</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">ধর্ম</label>
                <select
                  value={studentForm.religion}
                  onChange={(e) => setStudentForm({ ...studentForm, religion: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs sm:text-sm"
                >
                  {STUDENT_RELIGIONS.map((rel) => (
                    <option key={rel} value={rel}>
                      {rel}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">মোবাইল</label>
                <input
                  type="tel"
                  value={studentForm.guardianPhone}
                  onChange={(e) =>
                    setStudentForm({ ...studentForm, guardianPhone: e.target.value })
                  }
                  placeholder="017xxxxxxxx"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs sm:text-sm"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-700"
            >
              <Plus className="h-4 w-4" />
              <span>শিক্ষার্থী যুক্ত করুন</span>
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm sm:text-base font-bold text-slate-900">
                নিবন্ধিত শিক্ষার্থী ({toBanglaDigit(students.length)} জন)
              </h3>
              <button
                type="button"
                onClick={() => onNavigate('students')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
              >
                <span>Excel সেভ / আপলোড ও পূর্ণ রেজিস্টার</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </button>
            </div>

            {students.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
                এখনো কোনো শিক্ষার্থী নিবন্ধিত নেই। বাম পাশ থেকে ভর্তি করুন অথবা পূর্ণ রেজিস্টারে Excel আপলোড করুন।
              </div>
            ) : (
              students.slice(0, 12).map((s) => (
                <div
                  key={s.id}
                  className="rounded-2xl border border-slate-200 bg-white p-3.5 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-teal-700">
                      {s.classLevel} · রোল {toBanglaDigit(s.roll)} · {s.gender}
                      {s.religion ? ` · ${s.religion}` : ''}
                    </p>
                    <h4 className="text-sm font-bold text-slate-900 truncate">{s.name}</h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setStudents((prev) => prev.filter((item) => item.id !== s.id));
                      onNotify('success', 'শিক্ষার্থীর তথ্য তালিকা থেকে মুছে ফেলা হয়েছে।');
                    }}
                    aria-label="মুছে ফেলুন"
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 shrink-0"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* ADMINISTRATIVE MODULES QUICK LAUNCH */}
      {section === 'forms' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              route: 'continuous_attendance' as RouteKey,
              title: 'ধারাবাহিক মূল্যায়ন হাজিরা',
              desc: 'শ্রেণিভিত্তিক দৈনিক হাজিরা, PI যাচাই, বাড়ির কাজ ও ৮৫% উপস্থিতি রেজিস্টার পরিচালনা করুন।',
              icon: UserCheck,
              btnLabel: 'হাজিরা খাতা খুলুন',
            },
            {
              route: 'evaluation' as RouteKey,
              title: 'মূল্যায়ন রেকর্ড ও রেজাল্ট',
              desc: 'শিক্ষার্থীদের বিষয়ভিত্তিক নম্বর এন্ট্রি, গ্রেড ও প্রান্তিক মার্কশিট তৈরি ও প্রিন্ট করুন।',
              icon: ClipboardCheck,
              btnLabel: 'নম্বর এন্ট্রি ও মার্কশিট',
            },
            {
              route: 'monthly_fln' as RouteKey,
              title: 'মাসিক FLN যাচাই (১২ মাস)',
              desc: '৩য়–৫ম শ্রেণিসহ সকল শ্রেণির প্রান্তিক যোগ্যতাভিত্তিক ১২ মাসের FLN মূল্যায়ন ও A4 প্রতিবেদন।',
              icon: ClipboardList,
              btnLabel: 'FLN যাচাই খুলুন',
            },
            {
              route: 'school_routine' as RouteKey,
              title: 'ক্লাস রুটিন ও শিক্ষাপঞ্জি',
              desc: 'সাপ্তাহিক শ্রেণি রুটিন, পরীক্ষার সময়সূচি ও ২০২৬ সরকারি ছুটির তালিকা পরিচালনা করুন।',
              icon: CalendarDays,
              btnLabel: 'রুটিন ও শিক্ষাপঞ্জি খুলুন',
            },
            {
              route: 'applications' as RouteKey,
              title: 'দাপ্তরিক রিপোর্ট ও আবেদন',
              desc: 'শিশু জরিপ, হোম ভিজিট, FLN রিপোর্ট এবং নৈমিত্তিক ছুটির আবেদন তাৎক্ষণিক তৈরি ও প্রিন্ট করুন।',
              icon: FileSignature,
              btnLabel: 'দাপ্তরিক রিপোর্ট খুলুন',
            },
            {
              route: 'certificates' as RouteKey,
              title: 'সনদ ও প্রত্যয়ন (TC)',
              desc: 'প্রশংসাপত্র, ছাড়পত্র ও অধ্যয়নরত সনদ Print-ready (A4) এবং PDF আকারে ডাউনলোড করুন।',
              icon: Award,
              btnLabel: 'সনদপত্র তৈরি করুন',
            },
            {
              route: 'school_portal' as RouteKey,
              title: 'বিদ্যালয় পোর্টাল (ভর্তি ও কর্নার)',
              desc: 'প্রতিষ্ঠান পরিচিতি, অনলাইন ভর্তি, ফলাফল কর্নার, শিক্ষক-এসএমসি তালিকা ও গ্যালারি পরিচালনা করুন।',
              icon: Building2,
              btnLabel: 'বিদ্যালয় পোর্টাল খুলুন',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.route}
                className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-col justify-between gap-4"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(item.route)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-slate-800 transition-colors"
                >
                  <span>{item.btnLabel}</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
