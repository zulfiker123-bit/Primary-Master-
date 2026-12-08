export interface TextbookWordEntry {
  word: string;
  meaning: string;
  example: string;
}

export interface TextbookExerciseEntry {
  label: string;
  question: string;
  answerHint: string;
}

export interface TextbookUnitPassage {
  id: string;
  classLevel: string; // e.g. 'পঞ্চম শ্রেণি' or '*' for cross-class subjects like religion/art/health
  subject: string;
  matchKeywords: string[];
  bookTitle: string;
  chapterHeading: string;
  subSectionTitle: string;
  pageRange: string;
  isEnglish?: boolean;
  excerptParagraphs: string[];
  textbookBoxTitle?: string;
  textbookBoxLines?: string[];
  readAloudTip: string;
  wordMeanings: TextbookWordEntry[];
  exerciseQuestions: TextbookExerciseEntry[];
}
