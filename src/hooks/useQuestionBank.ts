import { useMemo, useCallback, useEffect, useRef } from 'react';
import { INITIAL_QUESTIONS } from '../data/curriculum';
import { QuestionItem } from '../types';
import {
  areQuestionsEqual,
  BUILT_IN_QUESTION_MAP,
  COMPACT_MIGRATION_FLAG,
  countMergedQuestions,
  CUSTOM_QUESTIONS_STORAGE_KEY,
  DELETED_BUILTIN_IDS_KEY,
  isModifiedOrCustomQuestion,
} from '../utils/questionBankDelta';
import { useLocalStorage } from './useLocalStorage';

export { countMergedQuestions };

/**
 * Shared Question Bank hook that keeps the 5,200+ static curriculum bank in memory
 * while persisting ONLY user-added, edited, or deleted delta entries in localStorage
 * (preventing 5MB mobile localStorage QuotaExceededError and Firestore 1MB overflow).
 */
export function useQuestionBank() {
  const [storedDelta, setStoredDelta] = useLocalStorage<QuestionItem[]>(
    CUSTOM_QUESTIONS_STORAGE_KEY,
    []
  );
  const [deletedBuiltInIds, setDeletedBuiltInIds] = useLocalStorage<string[]>(
    DELETED_BUILTIN_IDS_KEY,
    []
  );

  // One-time cleanup: compact any legacy full-bank snapshots in localStorage['custom_questions_v1']
  // down to custom/modified entries only, preserving all user-created/edited questions.
  useEffect(() => {
    try {
      const migrated = window.localStorage.getItem(COMPACT_MIGRATION_FLAG);
      if (migrated) return;
      const raw = window.localStorage.getItem(CUSTOM_QUESTIONS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.some((q) => q && BUILT_IN_QUESTION_MAP.has(q.id))) {
          const compacted = parsed.filter((q) => q && isModifiedOrCustomQuestion(q));
          setStoredDelta(compacted);
        }
      }
      window.localStorage.setItem(COMPACT_MIGRATION_FLAG, '1');
    } catch {
      // ignore migration error safely
    }
  }, [setStoredDelta]);

  const mergedQuestions = useMemo<QuestionItem[]>(() => {
    const safeDelta = Array.isArray(storedDelta) ? storedDelta : [];
    const deletedSet = new Set(Array.isArray(deletedBuiltInIds) ? deletedBuiltInIds : []);
    const overrideMap = new Map<string, QuestionItem>();
    const pureCustom: QuestionItem[] = [];
    const seenCustomIds = new Set<string>();

    for (const item of safeDelta) {
      if (!item || typeof item.id !== 'string') continue;
      if (BUILT_IN_QUESTION_MAP.has(item.id)) {
        if (!areQuestionsEqual(item, BUILT_IN_QUESTION_MAP.get(item.id)!)) {
          overrideMap.set(item.id, item);
        }
      } else if (!seenCustomIds.has(item.id)) {
        seenCustomIds.add(item.id);
        pureCustom.push(item);
      }
    }

    const builtInMerged = INITIAL_QUESTIONS.filter((q) => !deletedSet.has(q.id)).map(
      (q) => overrideMap.get(q.id) || q
    );

    return [...pureCustom, ...builtInMerged];
  }, [storedDelta, deletedBuiltInIds]);

  const mergedRef = useRef(mergedQuestions);
  mergedRef.current = mergedQuestions;

  const deletedRef = useRef(deletedBuiltInIds);
  deletedRef.current = deletedBuiltInIds;

  const setQuestions = useCallback(
    (updater: QuestionItem[] | ((prev: QuestionItem[]) => QuestionItem[])) => {
      const nextFull =
        typeof updater === 'function' ? updater(mergedRef.current) : updater;

      // Exact reset shortcut (e.g., "ডিফল্ট রিস্টোর")
      if (nextFull === INITIAL_QUESTIONS) {
        setStoredDelta([]);
        if ((deletedRef.current || []).length > 0) {
          setDeletedBuiltInIds([]);
        }
        return;
      }

      const nextCustomAndOverrides: QuestionItem[] = [];
      const nextIdSet = new Set<string>();

      for (const item of nextFull) {
        if (!item || typeof item.id !== 'string') continue;
        nextIdSet.add(item.id);
        if (isModifiedOrCustomQuestion(item)) {
          nextCustomAndOverrides.push(item);
        }
      }

      const nextDeleted: string[] = [];
      for (const builtIn of INITIAL_QUESTIONS) {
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

  return [mergedQuestions, setQuestions] as const;
}
