export type RouteKey =
  | 'home'
  | 'students'
  | 'continuous_attendance'
  | 'evaluation'
  | 'monthly_fln'
  | 'school_routine'
  | 'applications'
  | 'certificates'
  | 'school_portal'
  | 'notices'
  | 'admin_dashboard'
  | 'portfolio'
  | 'about'
  | 'contact'
  | 'privacy_policy'
  | 'terms'
  | 'return_refund'
  | 'delivery_policy'
  | 'pricing';

export type ManagedModuleKey =
  | 'students'
  | 'continuous_attendance'
  | 'evaluation'
  | 'monthly_fln'
  | 'school_routine'
  | 'applications'
  | 'certificates'
  | 'school_portal';

export interface FeatureSettings {
  showNoticeTicker: boolean;
  tickerLabel: string;
  showHeroVisual?: boolean;
  showDeveloperSpotlight: boolean;
  apkDownloadUrl?: string;
  enabledModules: Record<ManagedModuleKey, boolean>;
}

export interface TeacherProfile {
  name: string;
  designation: string;
  school: string;
  villagePost?: string;
  upazila: string;
  district: string;
  phone: string;
  emisCode?: string;
}

export type QuestionTypeTag =
  | 'শূন্যস্থান পূরণ'
  | 'সঠিক উত্তর'
  | 'সংক্ষিপ্ত প্রশ্ন'
  | 'রচনামূলক প্রশ্ন';

export type StudentReligion = 'ইসলাম' | 'হিন্দু' | 'বৌদ্ধ' | 'খ্রিষ্টান' | 'অন্যান্য';

export const STUDENT_RELIGIONS: StudentReligion[] = [
  'ইসলাম',
  'হিন্দু',
  'বৌদ্ধ',
  'খ্রিষ্টান',
  'অন্যান্য',
];

export interface Student {
  id: string;
  classLevel: string;
  section: string;
  roll: string;
  name: string;
  gender: 'ছাত্র' | 'ছাত্রী';
  religion?: string;
  fatherName: string;
  motherName: string;
  dob: string;
  guardianPhone: string;
  village: string;
  stipendId?: string;
  bloodGroup?: string;
  photoDataUrl?: string;
  sessionYear?: string;
}

export type GradingSystemMode = 'nctb_2026' | 'gpa_5';

export type QualityRating = 'ক' | 'খ' | 'গ';

export interface SubjectAssessmentDetail {
  /** ধারাবাহিক মূল্যায়ন (Continuous Assessment — NCTB 2026: ৫০ বা ৩০) */
  continuousMarks: number;
  caBreakdown?: {
    /** ১.১ পাঠ্যপুস্তক / শিক্ষক সহায়িকার কাজ সম্পন্ন করা (২০ বা ১০) */
    textbookWork?: number;
    /** ১.২ শ্রেণিকাজে সক্রিয়তা (৫) */
    classActivity?: number;
    /** ১.৩ ভাষাদক্ষতা / বিষয়বস্তুর বোধগম্যতা (৫) */
    comprehension?: number;
    /** ১.৪ ক্লাস টেস্ট (২০ বা ১০) */
    classTest?: number;
    /** Legacy fields kept optional for backward compatibility */
    classwork?: number;
    oral?: number;
    attendance?: number;
  };
  /** সামষ্টিক মূল্যায়ন (Summative Assessment — ২০২৬: ১ম-২য় ৫০, ৩য়-৫ম ৭০, প্রাক-প্রাথমিক/শুধু TG ০) */
  summativeMarks: number;
  /** প্রশ্নকাঠামো ভিত্তিক সামষ্টিক নম্বর বিভাজন (legacy type summary) */
  saSections?: Partial<Record<QuestionTypeTag, number>>;
  /** NCTB 2026 প্রশ্নকাঠামো আইটেম-ভিত্তিক সামষ্টিক নম্বর */
  saPartScores?: Record<string, number>;
  /** মূল্যায়ন মন্তব্য বা পারদর্শিতার সূচক (PI) */
  piRemark?: string;
}

export interface EvaluationRecord {
  id: string;
  classLevel: string;
  term: string;
  roll: string;
  studentName: string;
  bangla: number;
  english: number;
  math: number;
  science: number;
  bgs: number;
  religion: number;
  /** বিশেষ চাহিদাসম্পন্ন শিক্ষার্থী (বিষয়ভিত্তিক পাস ৩৩%) */
  isSpecialNeeds?: boolean;
  /** উপস্থিতি ও কার্যদিবস (ন্যূনতম ৮৫% উপস্থিতি যাচাই) */
  attendanceDays?: number;
  totalWorkingDays?: number;
  /** ব্যক্তিগত ও সামাজিক গুণাবলি (ক = উত্তম, খ = সন্তোষজনক, গ = উন্নতি প্রয়োজন) */
  personalQualities?: {
    activity: QualityRating;
    discipline: QualityRating;
    behavior: QualityRating;
  };
  /** শ্রেণি প্রমোশন অবস্থা (ফেলকৃত বিষয়সহ শর্তসাপেক্ষ প্রমোট সমর্থিত) */
  promotionStatus?: 'pending' | 'promoted' | 'conditional_promoted' | 'retained';
  promotedToClass?: string;
  promotedAt?: string;
  promotionNote?: string;
  /** শ্রেণি-ভিত্তিক বিষয়সমূহের বিস্তারিত ধারাবাহিক + প্রশ্নকাঠামো-ভিত্তিক সামষ্টিক নম্বর */
  subjectDetails?: Record<string, SubjectAssessmentDetail>;
  /** শুধুমাত্র নম্বর এন্ট্রিকৃত বিষয়গুলোর ওপর ফলাফল হিসাব করা হবে কি না */
  onlyEnteredSubjects?: boolean;
}

export interface NoticeItem {
  id: string;
  title: string;
  category: 'অফিসিয়াল নোটিশ' | 'অ্যাপ আপডেট' | 'প্রশিক্ষণ বিজ্ঞপ্তি';
  date: string;
  summary: string;
  body: string;
  isImportant?: boolean;
  isActive?: boolean;
  showInTicker?: boolean;
}

export interface PortalLinkItem {
  name: string;
  badge: string;
  description: string;
  url: string;
}

export type DailyAttendanceStatus = 'P' | 'A' | 'L';
export type DailyPiLevel = 'A' | 'B' | 'C' | 'D';

export interface DailyAttendanceStudentEntry {
  status: DailyAttendanceStatus;
  pi?: DailyPiLevel;
  homeworkDone?: boolean;
  subject?: string;
  note?: string;
}

export interface DailyAttendanceDayRecord {
  date: string;
  classLevel: string;
  isHoliday?: boolean;
  holidayTitle?: string;
  entries: Record<string, DailyAttendanceStudentEntry>;
}

export interface ContinuousAttendanceStore {
  days: Record<string, DailyAttendanceDayRecord>;
  workingDaysOverrides?: Record<string, number>;
}

export interface ClassRoutineSlot {
  id: string;
  classLevel: string;
  day: string;
  period: number;
  time: string;
  subject: string;
  teacherName: string;
}

export interface ExamRoutineEntry {
  id: string;
  term: '১ম প্রান্তিক' | '২য় প্রান্তিক' | '৩য় প্রান্তিক';
  classLevel: string;
  date: string;
  dayName: string;
  time: string;
  subject: string;
  room: string;
}

export interface AcademicHolidayItem {
  id: string;
  sl: string;
  title: string;
  dateText: string;
  days: string;
  type: 'সরকারি ছুটি' | 'জাতীয় দিবস' | 'অবকাশ' | 'বিদ্যালয় অনুষ্ঠান';
}

export interface SchoolRoutineStore {
  assemblyTime: string;
  tiffinTime: string;
  classSlots: ClassRoutineSlot[];
  examEntries: ExamRoutineEntry[];
  holidays: AcademicHolidayItem[];
}

export interface OnlineAdmissionApplication {
  id: string;
  submittedAt: string;
  sessionYear: string;
  classLevel: string;
  studentName: string;
  gender: 'ছাত্র' | 'ছাত্রী';
  religion: string;
  dob: string;
  birthRegNo: string;
  fatherName: string;
  motherName: string;
  guardianPhone: string;
  village: string;
  previousSchool?: string;
  status: 'অপেক্ষমাণ' | 'অনুমোদিত' | 'বাতিল';
}

export interface StaffDirectoryMember {
  id: string;
  name: string;
  designation: string;
  qualification: string;
  phone: string;
  email?: string;
  joiningDate?: string;
  subjects?: string;
  isHeadTeacher?: boolean;
  photoDataUrl?: string;
}

export interface SmcMember {
  id: string;
  name: string;
  role: string;
  category: string;
  phone: string;
}

export interface GalleryPhotoItem {
  id: string;
  title: string;
  category: string;
  dateText: string;
  caption: string;
  imageDataUrl: string;
}

export interface SchoolPortalInfoMeta {
  eiin: string;
  emisCode: string;
  establishedYear: string;
  motto: string;
  history: string;
  headTeacherMessage: string;
  presidentName: string;
  presidentMessage: string;
  bannerHighlight: string;
}

export interface SchoolPortalStore {
  schoolInfo: SchoolPortalInfoMeta;
  admissions: OnlineAdmissionApplication[];
  staff: StaffDirectoryMember[];
  smcMembers: SmcMember[];
  gallery: GalleryPhotoItem[];
}



