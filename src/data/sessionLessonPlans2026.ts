import { LessonPlanItem } from '../types';
import { toBanglaDigit } from '../utils/bangla';
import {
  buildDailyLessonPlanFromRow,
  buildDateWiseSchedule,
  DateWisePlanRow,
} from './dateWiseAnnualPlans2026';

export interface ClassSubjectSessionTarget {
  classLevel: string;
  subject: string;
  sessionTarget: number;
}

/**
 * দুই শিফটের প্রাথমিক বিদ্যালয়ের বার্ষিক কর্মঘণ্টা ও শ্রেণি-ভিত্তিক সেশন কাঠামো:
 * - প্রাক-প্রাথমিক: ৩৫৫টি সেশন
 * - প্রথম শ্রেণি: ৬৮৫টি সেশন
 * - দ্বিতীয় শ্রেণি: ৬৮৫টি সেশন
 * - তৃতীয় শ্রেণি: ৯০৩টি সেশন
 * - চতুর্থ শ্রেণি: ৯০৩টি সেশন
 * - পঞ্চম শ্রেণি: ৯০৪টি সেশন
 * সর্বমোট = ৪,৪৩৫টি দৈনিক পাঠ পরিকল্পনা (প্রতিটি সেশন অনুযায়ী)
 */
export const SESSION_TARGETS_4435: ClassSubjectSessionTarget[] = [
  // প্রাক-প্রাথমিক = ৩৫৫
  { classLevel: 'প্রাক-প্রাথমিক', subject: 'আমার বই', sessionTarget: 177 },
  { classLevel: 'প্রাক-প্রাথমিক', subject: 'এসো লিখতে শিখি (অনুশীলন খাতা)', sessionTarget: 106 },
  { classLevel: 'প্রাক-প্রাথমিক', subject: 'ছড়া, গল্প ও খেলা নির্দেশিকা', sessionTarget: 72 },

  // প্রথম শ্রেণি = ৬৮৫
  { classLevel: 'প্রথম শ্রেণি', subject: 'আমার বাংলা বই', sessionTarget: 177 },
  { classLevel: 'প্রথম শ্রেণি', subject: 'English for Today', sessionTarget: 141 },
  { classLevel: 'প্রথম শ্রেণি', subject: 'প্রাথমিক গণিত', sessionTarget: 177 },
  { classLevel: 'প্রথম শ্রেণি', subject: 'সামাজিক বিজ্ঞান ও প্রাথমিক বিজ্ঞান (সমন্বিত)', sessionTarget: 35 },
  { classLevel: 'প্রথম শ্রেণি', subject: 'ইসলাম শিক্ষা', sessionTarget: 65 },
  { classLevel: 'প্রথম শ্রেণি', subject: 'শারীরিক ও মানসিক স্বাস্থ্য শিক্ষা', sessionTarget: 30 },
  { classLevel: 'প্রথম শ্রেণি', subject: 'শিল্পকলা', sessionTarget: 30 },
  { classLevel: 'প্রথম শ্রেণি', subject: 'হিন্দুধর্ম শিক্ষা', sessionTarget: 10 },
  { classLevel: 'প্রথম শ্রেণি', subject: 'বৌদ্ধধর্ম শিক্ষা', sessionTarget: 10 },
  { classLevel: 'প্রথম শ্রেণি', subject: 'খ্রিষ্টধর্ম শিক্ষা', sessionTarget: 10 },

  // দ্বিতীয় শ্রেণি = ৬৮৫
  { classLevel: 'দ্বিতীয় শ্রেণি', subject: 'আমার বাংলা বই', sessionTarget: 177 },
  { classLevel: 'দ্বিতীয় শ্রেণি', subject: 'English for Today', sessionTarget: 141 },
  { classLevel: 'দ্বিতীয় শ্রেণি', subject: 'প্রাথমিক গণিত', sessionTarget: 177 },
  { classLevel: 'দ্বিতীয় শ্রেণি', subject: 'সামাজিক বিজ্ঞান ও প্রাথমিক বিজ্ঞান (সমন্বিত)', sessionTarget: 35 },
  { classLevel: 'দ্বিতীয় শ্রেণি', subject: 'ইসলাম শিক্ষা', sessionTarget: 65 },
  { classLevel: 'দ্বিতীয় শ্রেণি', subject: 'শারীরিক ও মানসিক স্বাস্থ্য শিক্ষা', sessionTarget: 30 },
  { classLevel: 'দ্বিতীয় শ্রেণি', subject: 'শিল্পকলা', sessionTarget: 30 },
  { classLevel: 'দ্বিতীয় শ্রেণি', subject: 'হিন্দুধর্ম শিক্ষা', sessionTarget: 10 },
  { classLevel: 'দ্বিতীয় শ্রেণি', subject: 'বৌদ্ধধর্ম শিক্ষা', sessionTarget: 10 },
  { classLevel: 'দ্বিতীয় শ্রেণি', subject: 'খ্রিষ্টধর্ম শিক্ষা', sessionTarget: 10 },

  // তৃতীয় শ্রেণি = ৯০৩
  { classLevel: 'তৃতীয় শ্রেণি', subject: 'আমার বাংলা বই', sessionTarget: 177 },
  { classLevel: 'তৃতীয় শ্রেণি', subject: 'English for Today', sessionTarget: 177 },
  { classLevel: 'তৃতীয় শ্রেণি', subject: 'প্রাথমিক গণিত', sessionTarget: 177 },
  { classLevel: 'তৃতীয় শ্রেণি', subject: 'প্রাথমিক বিজ্ঞান', sessionTarget: 141 },
  { classLevel: 'তৃতীয় শ্রেণি', subject: 'বাংলাদেশ ও বিশ্বপরিচয়', sessionTarget: 109 },
  { classLevel: 'তৃতীয় শ্রেণি', subject: 'ইসলাম শিক্ষা', sessionTarget: 50 },
  { classLevel: 'তৃতীয় শ্রেণি', subject: 'শারীরিক ও মানসিক স্বাস্থ্য শিক্ষা', sessionTarget: 24 },
  { classLevel: 'তৃতীয় শ্রেণি', subject: 'শিল্পকলা', sessionTarget: 24 },
  { classLevel: 'তৃতীয় শ্রেণি', subject: 'হিন্দুধর্ম শিক্ষা', sessionTarget: 8 },
  { classLevel: 'তৃতীয় শ্রেণি', subject: 'বৌদ্ধধর্ম শিক্ষা', sessionTarget: 8 },
  { classLevel: 'তৃতীয় শ্রেণি', subject: 'খ্রিষ্টধর্ম শিক্ষা', sessionTarget: 8 },

  // চতুর্থ শ্রেণি = ৯০৩
  { classLevel: 'চতুর্থ শ্রেণি', subject: 'আমার বাংলা বই', sessionTarget: 177 },
  { classLevel: 'চতুর্থ শ্রেণি', subject: 'English for Today', sessionTarget: 177 },
  { classLevel: 'চতুর্থ শ্রেণি', subject: 'প্রাথমিক গণিত', sessionTarget: 177 },
  { classLevel: 'চতুর্থ শ্রেণি', subject: 'প্রাথমিক বিজ্ঞান', sessionTarget: 142 },
  { classLevel: 'চতুর্থ শ্রেণি', subject: 'বাংলাদেশ ও বিশ্বপরিচয়', sessionTarget: 103 },
  { classLevel: 'চতুর্থ শ্রেণি', subject: 'ইসলাম শিক্ষা', sessionTarget: 52 },
  { classLevel: 'চতুর্থ শ্রেণি', subject: 'শারীরিক ও মানসিক স্বাস্থ্য শিক্ষা', sessionTarget: 24 },
  { classLevel: 'চতুর্থ শ্রেণি', subject: 'শিল্পকলা', sessionTarget: 24 },
  { classLevel: 'চতুর্থ শ্রেণি', subject: 'হিন্দুধর্ম শিক্ষা', sessionTarget: 9 },
  { classLevel: 'চতুর্থ শ্রেণি', subject: 'বৌদ্ধধর্ম শিক্ষা', sessionTarget: 9 },
  { classLevel: 'চতুর্থ শ্রেণি', subject: 'খ্রিষ্টধর্ম শিক্ষা', sessionTarget: 9 },

  // পঞ্চম শ্রেণি = ৯০৪
  { classLevel: 'পঞ্চম শ্রেণি', subject: 'আমার বাংলা বই', sessionTarget: 177 },
  { classLevel: 'পঞ্চম শ্রেণি', subject: 'English for Today', sessionTarget: 177 },
  { classLevel: 'পঞ্চম শ্রেণি', subject: 'প্রাথমিক গণিত', sessionTarget: 177 },
  { classLevel: 'পঞ্চম শ্রেণি', subject: 'প্রাথমিক বিজ্ঞান', sessionTarget: 144 },
  { classLevel: 'পঞ্চম শ্রেণি', subject: 'বাংলাদেশ ও বিশ্বপরিচয়', sessionTarget: 109 },
  { classLevel: 'পঞ্চম শ্রেণি', subject: 'ইসলাম শিক্ষা', sessionTarget: 50 },
  { classLevel: 'পঞ্চম শ্রেণি', subject: 'শারীরিক ও মানসিক স্বাস্থ্য শিক্ষা', sessionTarget: 23 },
  { classLevel: 'পঞ্চম শ্রেণি', subject: 'শিল্পকলা', sessionTarget: 23 },
  { classLevel: 'পঞ্চম শ্রেণি', subject: 'হিন্দুধর্ম শিক্ষা', sessionTarget: 8 },
  { classLevel: 'পঞ্চম শ্রেণি', subject: 'বৌদ্ধধর্ম শিক্ষা', sessionTarget: 8 },
  { classLevel: 'পঞ্চম শ্রেণি', subject: 'খ্রিষ্টধর্ম শিক্ষা', sessionTarget: 8 },
];

function sampleRowsEvenly(rows: DateWisePlanRow[], targetCount: number): DateWisePlanRow[] {
  if (targetCount >= rows.length) return rows;
  if (targetCount <= 0) return [];
  const picked: DateWisePlanRow[] = [];
  const usedIndices = new Set<number>();

  for (let i = 0; i < targetCount; i++) {
    let idx = Math.floor((i * rows.length) / targetCount);
    while (usedIndices.has(idx) && idx < rows.length - 1) {
      idx += 1;
    }
    usedIndices.add(idx);
    picked.push(rows[idx]);
  }
  return picked;
}

function findBestCuratedPlan(
  curatedByClassSubject: Map<string, LessonPlanItem[]>,
  classLevel: string,
  subject: string,
  row: DateWisePlanRow
): LessonPlanItem | undefined {
  const exactKey = `${classLevel}__${subject}`;
  const candidates =
    curatedByClassSubject.get(exactKey) ||
    (subject.includes('ধর্ম')
      ? curatedByClassSubject.get(`${classLevel}__ধর্ম ও নৈতিক শিক্ষা`) ||
        curatedByClassSubject.get(`${classLevel}__ইসলাম ও নৈতিক শিক্ষা`)
      : undefined);

  if (!candidates || candidates.length === 0) return undefined;

  const termCandidates = candidates.filter((c) => !c.term || c.term === row.term);
  const pool = termCandidates.length > 0 ? termCandidates : candidates;

  const textHint = `${row.chapterTitle} ${row.topicDetail}`.toLowerCase();
  let best = pool[0];
  let bestScore = -1;

  for (const plan of pool) {
    const words = `${plan.chapter} ${plan.lessonTitle}`
      .toLowerCase()
      .split(/[\s,।:ঃ\-–()]+/)
      .filter((w) => w.length >= 3);
    let score = 0;
    for (const w of words) {
      if (textHint.includes(w)) {
        score += 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = plan;
    }
  }

  return best;
}

/**
 * দুই শিফটের প্রাথমিক বিদ্যালয়ের সকল শ্রেণি (প্রাক-প্রাথমিক থেকে ৫ম শ্রেণি) ও বিষয়ের
 * ৪,৪৩৫টি পূর্ণাঙ্গ সেশনভিত্তিক দৈনিক পাঠ পরিকল্পনা জেনারেট করে।
 */
export function generateAllSessionLessonPlans(
  curatedChapterPlans: LessonPlanItem[]
): LessonPlanItem[] {
  const curatedByClassSubject = new Map<string, LessonPlanItem[]>();
  for (const plan of curatedChapterPlans) {
    const key = `${plan.classLevel}__${plan.subject}`;
    const list = curatedByClassSubject.get(key);
    if (list) {
      list.push(plan);
    } else {
      curatedByClassSubject.set(key, [plan]);
    }
  }

  const allSessions: LessonPlanItem[] = [];
  let globalIndex = 0;

  SESSION_TARGETS_4435.forEach((spec, specIdx) => {
    const schedule = buildDateWiseSchedule(spec.classLevel, spec.subject, 2026);
    const scheduledRows = schedule.rows.filter((r) => r.isScheduledForSubject);
    const selectedRows = sampleRowsEvenly(scheduledRows, spec.sessionTarget);
    const durationMin = schedule.syllabus?.durationMinutes || 40;

    selectedRows.forEach((row, seqIdx) => {
      globalIndex += 1;
      const base = buildDailyLessonPlanFromRow(row, spec.classLevel, spec.subject, durationMin);
      const curated = findBestCuratedPlan(
        curatedByClassSubject,
        spec.classLevel,
        spec.subject,
        row
      );

      const sessionNumText =
        row.sessionLabel && row.sessionLabel !== '—'
          ? row.sessionLabel
          : `সেশন-${toBanglaDigit(seqIdx + 1)}`;

      const lessonTitle = row.topicDetail.startsWith(sessionNumText)
        ? row.topicDetail
        : `${sessionNumText}: ${row.topicDetail}`;

      allSessions.push({
        id: `lp-s26-${specIdx + 1}-${seqIdx + 1}`,
        classLevel: base.classLevel,
        subject: base.subject,
        term: row.term,
        partLabel: base.partLabel,
        chapter: `${row.chapterTitle || spec.subject} (${row.dateBn}, ${row.weekdayBn}${
          row.pageNumber ? ` · পৃষ্ঠা: ${row.pageNumber}` : ''
        }) · ক্রম ${toBanglaDigit(globalIndex)}`,
        lessonTitle,
        duration: base.duration,
        learningOutcomes:
          curated && curated.learningOutcomes.length > 0
            ? [base.learningOutcomes[0], ...curated.learningOutcomes.slice(0, 2)]
            : base.learningOutcomes,
        materials:
          curated && curated.materials.length > 0
            ? Array.from(new Set([...base.materials, ...curated.materials]))
            : base.materials,
        warmUp: curated?.warmUp || base.warmUp,
        presentation:
          curated && curated.presentation.length > 0
            ? [base.presentation[0], base.presentation[1], ...curated.presentation.slice(0, 2)]
            : base.presentation,
        evaluation:
          curated && curated.evaluation.length > 0
            ? [base.evaluation[0], ...curated.evaluation.slice(0, 2)]
            : base.evaluation,
        homework: curated?.homework ? `${base.homework} (${curated.homework})` : base.homework,
      });
    });
  });

  return allSessions;
}
