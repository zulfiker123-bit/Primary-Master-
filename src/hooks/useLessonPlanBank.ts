import { useMemo, useCallback, useEffect, useRef } from 'react';
import { INITIAL_LESSON_PLANS } from '../data/curriculum';
import { LessonPlanItem } from '../types';
import {
  areLessonPlansEqual,
  BUILT_IN_LESSON_PLAN_MAP,
  countMergedLessonPlans,
  CUSTOM_LESSON_PLANS_STORAGE_KEY,
  DELETED_BUILTIN_LP_IDS_KEY,
  isModifiedOrCustomLessonPlan,
  LP_COMPACT_MIGRATION_FLAG,
} from '../utils/lessonPlanDelta';
import { useLocalStorage } from './useLocalStorage';

export { countMergedLessonPlans };

/**
 * Shared Daily Lesson Plan Bank hook that keeps the 4,435 session-by-session
 * built-in plans in memory while persisting ONLY user-added, edited, or deleted
 * delta entries in localStorage (preventing 5MB localStorage QuotaExceededError).
 */
export function useLessonPlanBank() {
  const [storedDelta, setStoredDelta] = useLocalStorage<LessonPlanItem[]>(
    CUSTOM_LESSON_PLANS_STORAGE_KEY,
    []
  );
  const [deletedBuiltInIds, setDeletedBuiltInIds] = useLocalStorage<string[]>(
    DELETED_BUILTIN_LP_IDS_KEY,
    []
  );

  // One-time cleanup: compact legacy full-list snapshots in localStorage['custom_lesson_plans_v1']
  // down to truly custom or user-edited entries only, preserving all user creations/edits.
  useEffect(() => {
    try {
      const migrated = window.localStorage.getItem(LP_COMPACT_MIGRATION_FLAG);
      if (migrated) return;
      const raw = window.localStorage.getItem(CUSTOM_LESSON_PLANS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const compacted = parsed.filter((p) => p && isModifiedOrCustomLessonPlan(p));
          if (compacted.length !== parsed.length) {
            setStoredDelta(compacted);
          }
        }
      }
      window.localStorage.setItem(LP_COMPACT_MIGRATION_FLAG, '1');
    } catch {
      // ignore migration error safely
    }
  }, [setStoredDelta]);

  const mergedPlans = useMemo<LessonPlanItem[]>(() => {
    const safeDelta = Array.isArray(storedDelta) ? storedDelta : [];
    const deletedSet = new Set(Array.isArray(deletedBuiltInIds) ? deletedBuiltInIds : []);
    const overrideMap = new Map<string, LessonPlanItem>();
    const pureCustom: LessonPlanItem[] = [];
    const seenCustomIds = new Set<string>();

    for (const item of safeDelta) {
      if (!item || typeof item.id !== 'string') continue;
      if (BUILT_IN_LESSON_PLAN_MAP.has(item.id)) {
        if (!areLessonPlansEqual(item, BUILT_IN_LESSON_PLAN_MAP.get(item.id)!)) {
          overrideMap.set(item.id, item);
        }
      } else if (!seenCustomIds.has(item.id) && isModifiedOrCustomLessonPlan(item)) {
        seenCustomIds.add(item.id);
        pureCustom.push(item);
      }
    }

    const builtInMerged = INITIAL_LESSON_PLANS.filter((p) => !deletedSet.has(p.id)).map(
      (p) => overrideMap.get(p.id) || p
    );

    return [...pureCustom, ...builtInMerged];
  }, [storedDelta, deletedBuiltInIds]);

  const mergedRef = useRef(mergedPlans);
  mergedRef.current = mergedPlans;

  const deletedRef = useRef(deletedBuiltInIds);
  deletedRef.current = deletedBuiltInIds;

  const setPlans = useCallback(
    (updater: LessonPlanItem[] | ((prev: LessonPlanItem[]) => LessonPlanItem[])) => {
      const nextFull =
        typeof updater === 'function' ? updater(mergedRef.current) : updater;

      // Exact reset shortcut (e.g., "ডিফল্ট রিস্টোর")
      if (nextFull === INITIAL_LESSON_PLANS) {
        setStoredDelta([]);
        if ((deletedRef.current || []).length > 0) {
          setDeletedBuiltInIds([]);
        }
        return;
      }

      const nextCustomAndOverrides: LessonPlanItem[] = [];
      const nextIdSet = new Set<string>();

      for (const item of nextFull) {
        if (!item || typeof item.id !== 'string') continue;
        nextIdSet.add(item.id);
        if (isModifiedOrCustomLessonPlan(item)) {
          nextCustomAndOverrides.push(item);
        }
      }

      const nextDeleted: string[] = [];
      for (const builtIn of INITIAL_LESSON_PLANS) {
        if (!nextIdSet.has(builtIn.id)) {
          nextDeleted.push(builtIn.id);
        }
      }

      setStoredDelta(nextCustomAndOverrides);
      const prevDel = Array.isArray(deletedRef.current) ? deletedRef.current : [];
      if (
        prevDel.length !== nextDeleted.length ||
        prevDel.some((id, idx) => id !== nextDeleted[idx])
      ) {
        setDeletedBuiltInIds(nextDeleted);
      }
    },
    [setStoredDelta, setDeletedBuiltInIds]
  );

  return [mergedPlans, setPlans] as const;
}
