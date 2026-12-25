export type RouteKey =
  | 'home'
  | 'students'
  | 'attendance'
  | 'evaluation'
  | 'certificates'
  | 'admin_dashboard';

export type ManagedModuleKey = 'students' | 'evaluation' | 'certificates';

export interface FeatureSettings {
  showNoticeTicker?: boolean;
  tickerLabel?: string;
  showHeroVisual?: boolean;
  showDeveloperSpotlight?: boolean;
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
  /** ধারাবাহিক মূল্যায়ন (Continuous Assessment) */
  continuousMarks: number;
  caBreakdown?: {
    textbookWork?: number;
    classActivity?: number;
    comprehension?: number;
    classTest?: number;
    classwork?: number;
    oral?: number;
    attendance?: number;
  };
  /** সামষ্টিক মূল্যায়ন (Summative Assessment) */
  summativeMarks: number;
  saSections?: Partial<Record<QuestionTypeTag, number>>;
  saPartScores?: Record<string, number>;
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
  /** উপস্থিতি ও কার্যদিবস */
  attendanceDays?: number;
  totalWorkingDays?: number;
  /** ব্যক্তিগত ও সামাজিক গুণাবলি */
  personalQualities?: {
    activity: QualityRating;
    discipline: QualityRating;
    behavior: QualityRating;
  };
  /** শ্রেণি প্রমোশন অবস্থা */
  promotionStatus?: 'pending' | 'promoted' | 'conditional_promoted' | 'retained';
  promotedToClass?: string;
  promotedAt?: string;
  promotionNote?: string;
  /** শ্রেণি-ভিত্তিক বিষয়সমূহের নম্বর */
  subjectDetails?: Record<string, SubjectAssessmentDetail>;
  /** শুধুমাত্র নম্বর এন্ট্রিকৃত বিষয়গুলোর ওপর ফলাফল হিসাব করা হবে কি না */
  onlyEnteredSubjects?: boolean;
}

export type AttendanceStatus = 'present' | 'absent';

export interface DailyAttendanceRecord {
  date: string;
  classLevel: string;
  statuses: Record<string, AttendanceStatus>;
  sentWhatsAppIds?: string[];
  sentSmsIds?: string[];
  updatedAt: string;
}
