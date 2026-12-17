export type RouteKey =
  | 'home'
  | 'mark_entry'
  | 'exam_results'
  | 'merit_list'
  | 'marksheet'
  | 'students'
  | 'admit_cards'
  | 'seat_plan'
  | 'certificate_general'
  | 'certificate_testimonial'
  | 'certificate_tc';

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
