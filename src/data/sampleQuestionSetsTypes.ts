export type QuestionFormatCategory =
  | 'mcq'
  | 'fill_blanks'
  | 'true_false'
  | 'matching'
  | 'short_answer'
  | 'descriptive'
  | 'alphabet_writing'
  | 'grammar_punctuation'
  | 'composition_letter'
  | 'math_calculation'
  | 'math_word_problem'
  | 'geometry_data'
  | 'practical_oral'
  | 'creative_arts';

export interface QuestionStructureItem2026 {
  sl: string; // e.g., '১', '1', '১ (ক)'
  itemTitle: string;
  questionCountNote: string; // e.g., '১০টি থাকবে ১০টির উত্তর', '৭টির মধ্যে ৫টি'
  evaluationField?: string; // e.g., 'জ্ঞান-৪, অনুধাবন-৩, প্রয়োগ-২, উচ্চতর-১'
  marksFormula: string; // e.g., '১০×১=১০' or '৫'
  totalMarks: number;
  termTag?: string; // e.g., '১ম ও ২য় প্রান্তিক', 'শুধু ৩য় প্রান্তিক'
}

export interface TermQuestionStructure2026 {
  term: '১ম প্রান্তিক' | '২য় প্রান্তিক' | '৩য় প্রান্তিক' | 'সকল প্রান্তিক (১ম, ২য় ও ৩য়)';
  duration: string;
  writtenFullMarks: number; // ৫০ বা ৭০ (লিখিত) অথবা ২০ (ক্লাস টেস্ট)
  isClassTestOnly?: boolean;
  headerNote?: string;
  items: QuestionStructureItem2026[];
  footnote?: string;
}

export interface SubjectQuestionStructure2026 {
  id: string;
  classLevel: 'প্রথম শ্রেণি' | 'দ্বিতীয় শ্রেণি' | 'তৃতীয় শ্রেণি' | 'চতুর্থ শ্রেণি' | 'পঞ্চম শ্রেণি';
  subject: string;
  aliases?: string[];
  isEnglish?: boolean;
  resourceType: 'textbook_and_tg' | 'tg_only';
  pdfPageRef: string;
  totalSubjectMarks: number; // ১০০ বা ৫০
  continuousMarks: number; // ৫০ বা ৩০
  continuousBreakdown: string; // e.g., 'পাঠ্যপুস্তক কাজ ২০ + সক্রিয়তা ৫ + বোধগম্যতা ৫ + ক্লাস টেস্ট ২০'
  summativeMarks: number; // ৫০ বা ৭০ বা ০
  evaluationTitle: string; // e.g., 'লিখিত সামষ্টিক মূল্যায়ন (৫০ নম্বর)' or 'ক্লাস টেস্ট প্রশ্ন কাঠামো (২০ নম্বর)'
  termStructures: TermQuestionStructure2026[];
}

export interface SamplePaperSubItem {
  label?: string; // e.g., 'ক)', 'a)', '১।'
  prompt: string;
  options?: string[]; // for MCQs
  rightCol?: string; // for matching tables or substitution columns
  answer: string;
  marks?: number;
}

export interface SamplePaperSection {
  sl: string; // e.g., '১', '1'
  title: string;
  instruction?: string;
  marksLabel: string; // e.g., '১×৫=৫' or '১০'
  marks: number;
  passageTitle?: string;
  passageText?: string; // Seen / Unseen reading text or poem lines or math stimulus
  matchingPairs?: Array<{ left: string; right: string }>; // shuffled/raw display handled cleanly
  matchingRightExtras?: string[]; // 2 extra distractors in Column B per NCTB 2026!
  tableHeaders?: string[];
  tableRows?: string[][];
  items: SamplePaperSubItem[];
}

export interface SampleQuestionSet {
  setNumber: 1 | 2 | 3 | 4 | 5;
  setTitle: string; // e.g., 'নমুনা প্রশ্ন সেট–১ (১ম প্রান্তিক মূল্যায়ন)'
  termLabel: '১ম প্রান্তিক' | '২য় প্রান্তিক' | '৩য় প্রান্তিক' | 'বার্ষিক সমন্বিত';
  syllabusScope: string; // Exact 2026 NCTB chapters/units covered
  duration: string;
  fullMarks: number;
  isEnglish?: boolean;
  isClassTest?: boolean;
  sections: SamplePaperSection[];
}
