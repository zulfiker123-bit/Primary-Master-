import { CLASS_LEVELS, HOLIDAYS_2026, SUBJECTS_BY_CLASS } from './curriculum';
import {
  AcademicHolidayItem,
  ClassRoutineSlot,
  ExamRoutineEntry,
  SchoolPortalStore,
  SchoolRoutineStore,
  SmcMember,
  StaffDirectoryMember,
  TeacherProfile,
} from '../types';
import { toBanglaDigit } from '../utils/bangla';

export const ROUTINE_WEEKDAYS = [
  'রবিবার',
  'সোমবার',
  'মঙ্গলবার',
  'বুধবার',
  'বৃহস্পতিবার',
] as const;

export const PERIOD_TIME_SLOTS: { period: number; time: string }[] = [
  { period: 1, time: '০৯:৩০ – ১০:১৫' },
  { period: 2, time: '১০:১৫ – ১১:০০' },
  { period: 3, time: '১১:০০ – ১১:৪৫' },
  { period: 4, time: '১১:৪৫ – ১২:৩০' },
  { period: 5, time: '০১:১৫ – ০২:০০' },
  { period: 6, time: '০২:০০ – ০২:৪৫' },
];

export function buildDefaultSchoolRoutineStore(teacherName = 'জুলফিকার রহমান'): SchoolRoutineStore {
  const classSlots: ClassRoutineSlot[] = [];

  CLASS_LEVELS.forEach((cls) => {
    const subjects = SUBJECTS_BY_CLASS[cls] || ['আমার বাংলা বই', 'প্রাথমিক গণিত'];
    const maxPeriods = cls === 'প্রাক-প্রাথমিক' ? 4 : cls === 'প্রথম শ্রেণি' || cls === 'দ্বিতীয় শ্রেণি' ? 4 : 6;

    ROUTINE_WEEKDAYS.forEach((day, dayIdx) => {
      for (let p = 1; p <= maxPeriods; p++) {
        const subject = subjects[(dayIdx + p - 1) % subjects.length];
        const slotMeta = PERIOD_TIME_SLOTS[p - 1];
        classSlots.push({
          id: `rt-${cls}-${day}-${p}`,
          classLevel: cls,
          day,
          period: p,
          time: slotMeta.time,
          subject,
          teacherName: p % 2 === 1 ? teacherName : 'সহকারী শিক্ষক',
        });
      }
    });
  });

  const examEntries: ExamRoutineEntry[] = [
    {
      id: 'ex-1',
      term: '১ম প্রান্তিক',
      classLevel: 'পঞ্চম শ্রেণি',
      date: '২০২৬-০৪-১৯',
      dayName: 'রবিবার',
      time: 'সকাল ১০:০০ – ১২:৩০',
      subject: 'আমার বাংলা বই',
      room: 'কক্ষ নং ০১',
    },
    {
      id: 'ex-2',
      term: '১ম প্রান্তিক',
      classLevel: 'পঞ্চম শ্রেণি',
      date: '২০২৬-০৪-২০',
      dayName: 'সোমবার',
      time: 'সকাল ১০:০০ – ১২:৩০',
      subject: 'English for Today',
      room: 'কক্ষ নং ০১',
    },
    {
      id: 'ex-3',
      term: '১ম প্রান্তিক',
      classLevel: 'পঞ্চম শ্রেণি',
      date: '২০২৬-০৪-২১',
      dayName: 'মঙ্গলবার',
      time: 'সকাল ১০:০০ – ১২:৩০',
      subject: 'প্রাথমিক গণিত',
      room: 'কক্ষ নং ০১',
    },
    {
      id: 'ex-4',
      term: '১ম প্রান্তিক',
      classLevel: 'পঞ্চম শ্রেণি',
      date: '২০২৬-০৪-২২',
      dayName: 'বুধবার',
      time: 'সকাল ১০:০০ – ১২:৩০',
      subject: 'প্রাথমিক বিজ্ঞান',
      room: 'কক্ষ নং ০১',
    },
    {
      id: 'ex-5',
      term: '১ম প্রান্তিক',
      classLevel: 'পঞ্চম শ্রেণি',
      date: '২০২৬-০৪-২৩',
      dayName: 'বৃহস্পতিবার',
      time: 'সকাল ১০:০০ – ১২:৩০',
      subject: 'বাংলাদেশ ও বিশ্বপরিচয়',
      room: 'কক্ষ নং ০১',
    },
    {
      id: 'ex-6',
      term: '১ম প্রান্তিক',
      classLevel: 'পঞ্চম শ্রেণি',
      date: '২০২৬-০৪-২৬',
      dayName: 'রবিবার',
      time: 'সকাল ১০:০০ – ১২:৩০',
      subject: 'ধর্ম ও নৈতিক শিক্ষা',
      room: 'কক্ষ নং ০১',
    },
    {
      id: 'ex-7',
      term: '২য় প্রান্তিক',
      classLevel: 'পঞ্চম শ্রেণি',
      date: '২০২৬-০৮-০৯',
      dayName: 'রবিবার',
      time: 'সকাল ১০:০০ – ১২:৩০',
      subject: 'আমার বাংলা বই',
      room: 'কক্ষ নং ০১',
    },
    {
      id: 'ex-8',
      term: '২য় প্রান্তিক',
      classLevel: 'পঞ্চম শ্রেণি',
      date: '২০২৬-০৮-১০',
      dayName: 'সোমবার',
      time: 'সকাল ১০:০০ – ১২:৩০',
      subject: 'English for Today',
      room: 'কক্ষ নং ০১',
    },
    {
      id: 'ex-9',
      term: '২য় প্রান্তিক',
      classLevel: 'পঞ্চম শ্রেণি',
      date: '২০২৬-০৮-১১',
      dayName: 'মঙ্গলবার',
      time: 'সকাল ১০:০০ – ১২:৩০',
      subject: 'প্রাথমিক গণিত',
      room: 'কক্ষ নং ০১',
    },
    {
      id: 'ex-10',
      term: '৩য় প্রান্তিক',
      classLevel: 'পঞ্চম শ্রেণি',
      date: '২০২৬-১১-২৯',
      dayName: 'রবিবার',
      time: 'সকাল ১০:০০ – ১২:৩০',
      subject: 'আমার বাংলা বই',
      room: 'কক্ষ নং ০১',
    },
    {
      id: 'ex-11',
      term: '৩য় প্রান্তিক',
      classLevel: 'পঞ্চম শ্রেণি',
      date: '২০২৬-১১-৩০',
      dayName: 'সোমবার',
      time: 'সকাল ১০:০০ – ১২:৩০',
      subject: 'English for Today',
      room: 'কক্ষ নং ০১',
    },
    {
      id: 'ex-12',
      term: '৩য় প্রান্তিক',
      classLevel: 'পঞ্চম শ্রেণি',
      date: '২০২৬-১২-০১',
      dayName: 'মঙ্গলবার',
      time: 'সকাল ১০:০০ – ১২:৩০',
      subject: 'প্রাথমিক গণিত',
      room: 'কক্ষ নং ০১',
    },
  ];

  const holidays: AcademicHolidayItem[] = HOLIDAYS_2026.map((h, idx) => ({
    id: `hol-${idx + 1}`,
    sl: toBanglaDigit(idx + 1),
    title: h.occasion,
    dateText: h.date,
    days: h.days,
    type:
      h.occasion.includes('দিবস') || h.occasion.includes('নববর্ষ')
        ? 'জাতীয় দিবস'
        : h.occasion.includes('অবকাশ')
        ? 'অবকাশ'
        : 'সরকারি ছুটি',
  }));

  return {
    assemblyTime: '০৯:০০ – ০৯:৩০ (প্রাত্যহিক সমাবেশ ও শপথ)',
    tiffinTime: '১২:৩০ – ০১:১৫ (টিফিন ও বিরতি)',
    classSlots,
    examEntries,
    holidays,
  };
}

export function buildDefaultSchoolPortalStore(profile: TeacherProfile): SchoolPortalStore {
  const schoolName = profile.school || '৮২ নং কোলা সরকারি প্রাথমিক বিদ্যালয়';
  const staff: StaffDirectoryMember[] = [
    {
      id: 'staff-1',
      name: 'প্রধান শিক্ষক (ভারপ্রাপ্ত / পদায়িত)',
      designation: 'প্রধান শিক্ষক',
      qualification: 'এম.এ, সি-ইন-এড / বি.টি.পি.টি',
      phone: profile.phone || '০১৭৬৭৭৯২২৪৯',
      email: 'headteacher@school.edu.bd',
      joiningDate: '২০১৮',
      subjects: 'প্রাথমিক গণিত, বাংলা ও বিদ্যালয় প্রশাসন',
      isHeadTeacher: true,
    },
    {
      id: 'staff-2',
      name: profile.name || 'জুলফিকার রহমান',
      designation: profile.designation || 'সহকারী শিক্ষক',
      qualification: 'স্নাতক / স্নাতকোত্তর, বি.টি.পি.টি',
      phone: profile.phone || '০১৭৬৭৭৯২২৪৯',
      email: 'teacher@school.edu.bd',
      joiningDate: '২০২১',
      subjects: 'আমার বাংলা বই, English for Today, প্রাথমিক বিজ্ঞান',
    },
    {
      id: 'staff-3',
      name: 'সালমা খাতুন',
      designation: 'সহকারী শিক্ষক',
      qualification: 'বি.এস.এস, সি-ইন-এড',
      phone: '০১৭০০০০০০০১',
      email: '',
      joiningDate: '২০১৯',
      subjects: 'প্রাক-প্রাথমিক, বাংলাদেশ ও বিশ্বপরিচয়',
    },
  ];

  const smcMembers: SmcMember[] = [
    {
      id: 'smc-1',
      name: 'বিদ্যালয় পরিচালনা পর্ষদ সভাপতি',
      role: 'সভাপতি (এসএমসি)',
      category: 'বিদ্যোৎসাহী ও অভিভাবক প্রতিনিধি',
      phone: '০১৭০০০০০০১০',
    },
    {
      id: 'smc-2',
      name: 'প্রধান শিক্ষক',
      role: 'সদস্য সচিব',
      category: 'পদাধিকারবলে',
      phone: profile.phone || '০১৭৬৭৭৯২২৪৯',
    },
    {
      id: 'smc-3',
      name: profile.name || 'জুলফিকার রহমান',
      role: 'শিক্ষক প্রতিনিধি',
      category: 'সহকারী শিক্ষক',
      phone: profile.phone || '০১৭৬৭৭৯২২৪৯',
    },
  ];

  return {
    schoolInfo: {
      eiin: '',
      emisCode: profile.emisCode || '',
      establishedYear: '১৯৭৩',
      motto: 'মানসম্মত প্রাথমিক শিক্ষা, আলোকিত ভবিষ্যতের ভিত্তি',
      history: `${schoolName} (${profile.upazila || 'আশাশুনি'}, ${profile.district || 'সাতক্ষীরা'}) এলাকার শিশুদের মাঝে প্রাক-প্রাথমিক থেকে পঞ্চম শ্রেণি পর্যন্ত আনন্দমুখর ও মানসম্মত শিক্ষা বিস্তারে দীর্ঘদিন ধরে নিরলসভাবে কাজ করে যাচ্ছে। জাতীয় শিক্ষাক্রম ও পাঠ্যপুস্তক বোর্ড (NCTB) এবং প্রাথমিক শিক্ষা অধিদপ্তরের (DPE) নির্দেশনা অনুযায়ী নিয়মিত পাঠদান, ধারাবাহিক মূল্যায়ন, কাব স্কাউটিং ও সহপাঠ্যক্রমিক কার্যক্রম পরিচালিত হয়।`,
      headTeacherMessage:
        'সুপ্রিয় শিক্ষার্থী ও সম্মানিত অভিভাবকবৃন্দ, বিদ্যালয়ের সার্বিক শৃঙ্খলা, শতভাগ উপস্থিতি নিশ্চিতকরণ এবং প্রতিটি শিক্ষার্থীর মৌলিক সাক্ষরতা ও গাণিতিক দক্ষতা (FLN) অর্জনে শিক্ষক-অভিভাবক সম্মিলিত প্রচেষ্টা আমাদের প্রধান শক্তি।',
      presidentName: 'সভাপতি, বিদ্যালয় পরিচালনা কমিটি',
      presidentMessage:
        'বিদ্যালয়ের অবকাঠামোগত উন্নয়ন, ঝরে পড়া রোধ এবং ডিজিটাল হাজিরা ও মূল্যায়ন ব্যবস্থাকে আরও গতিশীল করতে স্থানীয় অভিভাবক ও শিক্ষকদের সহযোগিতা কামনা করছি।',
      bannerHighlight: '২০২৬ শিক্ষাবর্ষের ভর্তি, ডিজিটাল হাজিরা ও মূল্যায়ন কার্যক্রম চলছে',
    },
    admissions: [],
    staff,
    smcMembers,
    gallery: [],
  };
}
