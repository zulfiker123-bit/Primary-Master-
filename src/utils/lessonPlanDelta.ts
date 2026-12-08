import { CURATED_ANNUAL_CHAPTER_PLANS } from '../data/annualLessonPlans';
import { INITIAL_LESSON_PLANS } from '../data/curriculum';
import { LessonPlanItem } from '../types';

export const CUSTOM_LESSON_PLANS_STORAGE_KEY = 'custom_lesson_plans_v1';
export const DELETED_BUILTIN_LP_IDS_KEY = 'custom_lesson_plans_deleted_v1';
export const LP_COMPACT_MIGRATION_FLAG = 'lp_sessions_4435_compacted_v1';

export const BUILT_IN_LESSON_PLAN_MAP = new Map<string, LessonPlanItem>(
  INITIAL_LESSON_PLANS.map((p) => [p.id, p])
);

const LEGACY_CURATED_PLAN_MAP = new Map<string, LessonPlanItem>(
  CURATED_ANNUAL_CHAPTER_PLANS.map((p) => [p.id, p])
);

export function areLessonPlansEqual(a: LessonPlanItem, b: LessonPlanItem): boolean {
  if (a === b) return true;
  return (
    a.classLevel === b.classLevel &&
    a.subject === b.subject &&
    (a.term || '') === (b.term || '') &&
    (a.partLabel || '') === (b.partLabel || '') &&
    a.chapter === b.chapter &&
    a.lessonTitle === b.lessonTitle &&
    a.duration === b.duration &&
    a.warmUp === b.warmUp &&
    a.homework === b.homework &&
    a.learningOutcomes.join('||') === b.learningOutcomes.join('||') &&
    a.materials.join('||') === b.materials.join('||') &&
    a.presentation.join('||') === b.presentation.join('||') &&
    a.evaluation.join('||') === b.evaluation.join('||')
  );
}

/**
 * Returns true if the plan is either a newly created custom lesson plan
 * or an edited override of one of the 4,435 built-in session plans.
 * Drops unmodified legacy 213 chapter-seed items that lived in old localStorage snapshots.
 */
export function isModifiedOrCustomLessonPlan(item: LessonPlanItem): boolean {
  if (!item || typeof item.id !== 'string') return false;
  const builtIn = BUILT_IN_LESSON_PLAN_MAP.get(item.id);
  if (builtIn) {
    return !areLessonPlansEqual(item, builtIn);
  }
  const legacySeed = LEGACY_CURATED_PLAN_MAP.get(item.id);
  if (legacySeed) {
    return !areLessonPlansEqual(item, legacySeed);
  }
  return true;
}

/**
 * Computes total merged daily lesson plan count (4,435 built-in sessions + custom - deleted)
 * without parsing/serializing all 4,435 static items in HomeDashboard or phoneStorage summary.
 */
export function countMergedLessonPlans(): number {
  let pureCustomCount = 0;
  let deletedCount = 0;

  if (typeof window !== 'undefined') {
    try {
      const rawCustom = window.localStorage.getItem(CUSTOM_LESSON_PLANS_STORAGE_KEY);
      if (rawCustom) {
        const parsed = JSON.parse(rawCustom);
        if (Array.isArray(parsed)) {
          const seenCustom = new Set<string>();
          for (const item of parsed) {
            if (!item || typeof item.id !== 'string') continue;
            if (!BUILT_IN_LESSON_PLAN_MAP.has(item.id) && !seenCustom.has(item.id)) {
              const legacySeed = LEGACY_CURATED_PLAN_MAP.get(item.id);
              if (legacySeed && areLessonPlansEqual(item as LessonPlanItem, legacySeed)) {
                continue;
              }
              seenCustom.add(item.id);
              pureCustomCount += 1;
            }
          }
        }
      }
    } catch {
      // ignore parse errors
    }

    try {
      const rawDeleted = window.localStorage.getItem(DELETED_BUILTIN_LP_IDS_KEY);
      if (rawDeleted) {
        const parsedDel = JSON.parse(rawDeleted);
        if (Array.isArray(parsedDel)) {
          const seenDel = new Set<string>();
          for (const id of parsedDel) {
            if (typeof id === 'string' && BUILT_IN_LESSON_PLAN_MAP.has(id) && !seenDel.has(id)) {
              seenDel.add(id);
              deletedCount += 1;
            }
          }
        }
      }
    } catch {
      // ignore parse errors
    }
  }

  return Math.max(0, INITIAL_LESSON_PLANS.length - deletedCount + pureCustomCount);
}
