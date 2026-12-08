export type RouteKey =
  | 'home'
  | 'lesson_plan'
  | 'textbooks'
  | 'questions'
  | 'question_structure'
  | 'suggestions'
  | 'applications'
  | 'monthly_fln'
  | 'terminal_competencies'
  | 'evaluation'
  | 'continuous_attendance'
  | 'school_routine'
  | 'school_portal'
  | 'certificates'
  | 'students'
  | 'daily_stories'
  | 'cocurricular'
  | 'club_management'
  | 'english_learning'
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
  | 'lesson_plan'
  | 'textbooks'
  | 'questions'
  | 'question_structure'
  | 'suggestions'
  | 'applications'
  | 'monthly_fln'
  | 'terminal_competencies'
  | 'evaluation'
  | 'continuous_attendance'
  | 'school_routine'
  | 'school_portal'
  | 'certificates'
  | 'students'
  | 'daily_stories'
  | 'cocurricular'
  | 'club_management'
  | 'english_learning';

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

export interface LessonPlanItem {
  id: string;
  classLevel: string;
  subject: string;
  term?: '১ম প্রান্তিক' | '২য় প্রান্তিক' | '৩য় প্রান্তিক';
  partLabel?: 'পার্ট ১' | 'পার্ট ২' | 'পার্ট ৩';
  chapter: string;
  lessonTitle: string;
  duration: string;
  learningOutcomes: string[];
  materials: string[];
  warmUp: string;
  presentation: string[];
  evaluation: string[];
  homework: string;
}

export interface QuestionItem {
  id: string;
  classLevel: string;
  subject: string;
  term?: '১ম প্রান্তিক' | '২য় প্রান্তিক' | '৩য় প্রান্তিক';
  chapter: string;
  type: 'শূন্যস্থান পূরণ' | 'সঠিক উত্তর' | 'সংক্ষিপ্ত প্রশ্ন' | 'রচনামূলক প্রশ্ন';
  subCategory?: string;
  marks?: number;
  question: string;
  options?: string[];
  answer: string;
}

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
  saSections?: Partial<Record<QuestionItem['type'], number>>;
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
}

export interface ForumReply {
  id: string;
  author: string;
  school: string;
  date: string;
  text: string;
}

export interface ForumPost {
  id: string;
  author: string;
  school: string;
  date: string;
  content: string;
  likes: number;
  likedByMe?: boolean;
  replies: ForumReply[];
}

export interface VideoItem {
  id: string;
  title: string;
  category:
    | 'শ্রেণিভিত্তিক পাঠ ও ছড়া'
    | 'শিক্ষক প্রশিক্ষণ ও আইসিটি'
    | 'কাব স্কাউট ও সমাবেশ'
    | 'শিক্ষামূলক বিনোদন';
  classLevel: string;
  duration: string;
  youtubeId: string;
  description: string;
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

export interface BookNoteItem {
  id: string;
  classLevel: string;
  subject: string;
  kind: 'পাঠ্যসূচি' | 'পাঠটীকা' | 'বার্ষিক পরিকল্পনা';
  title: string;
  content: string;
}

export type StoryCategory =
  | 'বাংলাদেশের ইতিহাস ও মুক্তিযুদ্ধ'
  | 'ভাষা আন্দোলন ও বাংলার ঐতিহ্য'
  | 'মহানবী ও মহাপুরুষদের আদর্শ'
  | 'বিজ্ঞানী ও মনীষীদের জীবন'
  | 'সততা, দেশপ্রেম ও মানবতা'
  | 'বিশ্ব ইতিহাস ও প্রেরণা';

export interface MoralStoryItem {
  id: string;
  dayNumber: number;
  category: StoryCategory;
  eraOrContext: string;
  title: string;
  story: string;
  moral: string;
  historicalFact: string;
  discussionQuestions: string[];
  targetClass: 'সকল শ্রেণি' | '১ম–২য় শ্রেণি' | '৩য়–৫ম শ্রেণি';
  readMinutes: number;
  isCustom?: boolean;
}

export interface CoCurricularQuizItem {
  id: string;
  category: 'বাংলাদেশ ও মুক্তিযুদ্ধ' | 'বিজ্ঞান ও প্রকৃতি' | 'বাংলা ও সাহিত্য' | 'সাধারণ জ্ঞান' | 'গণিত ও পরিমাপ';
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface CoCurricularRiddleItem {
  id: string;
  category: 'প্রকৃতি ও পরিবেশ' | 'দৈনন্দিন বস্তু' | 'ভাষা ও মজার ধাঁধা' | 'সংখ্যা ও কৌশল';
  riddle: string;
  hint: string;
  answer: string;
}

export interface CoCurricularLogicItem {
  id: string;
  category: 'সংখ্যার ধারা' | 'যুক্তি ও বিশ্লেষণ' | 'বুদ্ধির কৌশল' | 'দিক ও সময়';
  title: string;
  puzzle: string;
  options: [string, string, string, string];
  correctIndex: number;
  solution: string;
}

export interface CoCurricularProblemItem {
  id: string;
  category: 'গাণিতিক সমস্যা' | 'নৈতিক সিদ্ধান্ত' | 'দলীয় ও নেতৃত্ব' | 'নিরাপত্তা ও পরিবেশ';
  targetClass: '১ম–২য় শ্রেণি' | '৩য়–৫ম শ্রেণি' | 'সকল শ্রেণি';
  title: string;
  scenario: string;
  guidingQuestions: string[];
  solutionSteps: string[];
  learningOutcome: string;
}

export interface CoCurricularGameGuide {
  id: string;
  kind: 'মাঠের খেলা' | 'শ্রেণিকক্ষের খেলা' | 'সৃজনশীল ও দলীয় কাজ';
  title: string;
  players: string;
  materials: string;
  rules: string[];
  educationalValue: string;
}

export type ClubKey =
  | 'cub_scouts'
  | 'eco_club'
  | 'health_club'
  | 'cultural_club'
  | 'sports_club'
  | 'science_club';

export interface ClubMember {
  id: string;
  clubKey: ClubKey;
  studentId: string;
  studentName: string;
  classLevel: string;
  roll: string;
  role: 'সভাপতি / কাব লিডার' | 'সাধারণ সম্পাদক' | 'সহকারী লিডার' | 'সক্রিয় সদস্য';
  joinedDate: string;
}

export interface ClubActivityLog {
  id: string;
  clubKey: ClubKey;
  date: string;
  title: string;
  description: string;
  participantsCount: number;
  outcome: string;
}

export interface SchoolClubSpec {
  clubKey: ClubKey;
  title: string;
  badge: string;
  targetAge: string;
  teacherInCharge: string;
  objectives: string[];
  activities: string[];
  monthlyPlan: string;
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



