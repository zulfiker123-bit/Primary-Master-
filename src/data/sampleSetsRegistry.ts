import { SampleQuestionSet } from './sampleQuestionSetsTypes';
import CLASS_1_SAMPLE_SETS from './sampleSetsClass1';
import CLASS_2_SAMPLE_SETS from './sampleSetsClass2';
import BANGLA_3_TO_5_SETS from './sampleSetsBangla3to5';
import ENGLISH_3_TO_5_SETS from './sampleSetsEnglish3to5';
import MATH_3_TO_5_SETS from './sampleSetsMath3to5';
import { SCIENCE_3_TO_5_SETS, BGS_3_TO_5_SETS } from './sampleSetsScienceBgs3to5';
import { ISLAM_SETS_3_TO_5, HINDU_SETS_3_TO_5 } from './sampleSetsIslamHindu3to5';
import { BUDDHIST_SETS_3_TO_5 } from './sampleSetsBuddhist3to5';
import { CHRISTIAN_SETS_3_TO_5 } from './sampleSetsChristian3to5';
import { ARTS_SETS_3_TO_5, HEALTH_SETS_3_TO_5 } from './sampleSetsArtsHealth3to5';

type UpperPrimaryClass = 'তৃতীয় শ্রেণি' | 'চতুর্থ শ্রেণি' | 'পঞ্চম শ্রেণি';

const SUBJECT_ALIASES: Record<string, string> = {
  বাংলা: 'আমার বাংলা বই',
  ইংরেজি: 'English for Today',
  গণিত: 'প্রাথমিক গণিত',
  বিজ্ঞান: 'প্রাথমিক বিজ্ঞান',
  'সামাজিক বিজ্ঞান ও বিজ্ঞান (সমন্বিত)': 'সামাজিক বিজ্ঞান ও প্রাথমিক বিজ্ঞান (সমন্বিত)',
  'ধর্ম ও নৈতিক শিক্ষা': 'ইসলাম শিক্ষা',
};

function normalizeSubject(subject: string): string {
  return SUBJECT_ALIASES[subject] || subject;
}

const UPPER_CLASS_SUBJECT_SETS: Record<string, Record<UpperPrimaryClass, SampleQuestionSet[]>> = {
  'আমার বাংলা বই': BANGLA_3_TO_5_SETS,
  'English for Today': ENGLISH_3_TO_5_SETS,
  'প্রাথমিক গণিত': MATH_3_TO_5_SETS,
  'প্রাথমিক বিজ্ঞান': SCIENCE_3_TO_5_SETS,
  'বাংলাদেশ ও বিশ্বপরিচয়': BGS_3_TO_5_SETS,
  'ইসলাম শিক্ষা': ISLAM_SETS_3_TO_5,
  'হিন্দুধর্ম শিক্ষা': HINDU_SETS_3_TO_5,
  'বৌদ্ধধর্ম শিক্ষা': BUDDHIST_SETS_3_TO_5,
  'খ্রিষ্টধর্ম শিক্ষা': CHRISTIAN_SETS_3_TO_5,
  শিল্পকলা: ARTS_SETS_3_TO_5,
  'শারীরিক ও মানসিক স্বাস্থ্য শিক্ষা': HEALTH_SETS_3_TO_5,
};

export function getSampleSetsForSubject(
  classLevel: string,
  subject: string
): SampleQuestionSet[] {
  const normalized = normalizeSubject(subject);

  if (classLevel === 'প্রথম শ্রেণি') {
    return CLASS_1_SAMPLE_SETS[normalized] || CLASS_1_SAMPLE_SETS[subject] || [];
  }
  if (classLevel === 'দ্বিতীয় শ্রেণি') {
    return CLASS_2_SAMPLE_SETS[normalized] || CLASS_2_SAMPLE_SETS[subject] || [];
  }
  if (
    classLevel === 'তৃতীয় শ্রেণি' ||
    classLevel === 'চতুর্থ শ্রেণি' ||
    classLevel === 'পঞ্চম শ্রেণি'
  ) {
    const map = UPPER_CLASS_SUBJECT_SETS[normalized] || UPPER_CLASS_SUBJECT_SETS[subject];
    return map ? map[classLevel] || [] : [];
  }
  return [];
}

export function getTotalSampleSetCount(): number {
  const c1 = Object.values(CLASS_1_SAMPLE_SETS).reduce((acc, arr) => acc + arr.length, 0);
  const c2 = Object.values(CLASS_2_SAMPLE_SETS).reduce((acc, arr) => acc + arr.length, 0);
  const c3to5 = Object.values(UPPER_CLASS_SUBJECT_SETS).reduce(
    (acc, byClass) =>
      acc +
      (byClass['তৃতীয় শ্রেণি']?.length || 0) +
      (byClass['চতুর্থ শ্রেণি']?.length || 0) +
      (byClass['পঞ্চম শ্রেণি']?.length || 0),
    0
  );
  return c1 + c2 + c3to5;
}
