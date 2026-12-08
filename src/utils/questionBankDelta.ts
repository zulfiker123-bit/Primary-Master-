import { INITIAL_QUESTIONS } from '../data/curriculum';
import { QuestionItem } from '../types';

export const CUSTOM_QUESTIONS_STORAGE_KEY = 'custom_questions_v1';
export const DELETED_BUILTIN_IDS_KEY = 'custom_questions_deleted_v1';
export const COMPACT_MIGRATION_FLAG = 'rich_qb_compacted_v5';

export const BUILT_IN_QUESTION_MAP = new Map<string, QuestionItem>(
  INITIAL_QUESTIONS.map((q) => [q.id, q])
);

export function areQuestionsEqual(a: QuestionItem, b: QuestionItem): boolean {
  if (a === b) return true;
  const optsA = a.options ? a.options.join('||') : '';
  const optsB = b.options ? b.options.join('||') : '';
  return (
    a.classLevel === b.classLevel &&
    a.subject === b.subject &&
    (a.term || '') === (b.term || '') &&
    a.chapter === b.chapter &&
    a.type === b.type &&
    (a.subCategory || '') === (b.subCategory || '') &&
    (a.marks || 0) === (b.marks || 0) &&
    a.question === b.question &&
    optsA === optsB &&
    a.answer === b.answer
  );
}

export function isModifiedOrCustomQuestion(item: QuestionItem): boolean {
  if (!item || typeof item.id !== 'string') return false;
  const builtIn = BUILT_IN_QUESTION_MAP.get(item.id);
  if (!builtIn) return true;
  return !areQuestionsEqual(item, builtIn);
}

/**
 * Computes total merged question count without parsing/serializing all 5,200+ static items.
 */
export function countMergedQuestions(): number {
  let pureCustomCount = 0;
  let deletedCount = 0;

  if (typeof window !== 'undefined') {
    try {
      const rawCustom = window.localStorage.getItem(CUSTOM_QUESTIONS_STORAGE_KEY);
      if (rawCustom) {
        const parsed = JSON.parse(rawCustom);
        if (Array.isArray(parsed)) {
          const seenCustom = new Set<string>();
          for (const item of parsed) {
            const id = typeof item?.id === 'string' ? item.id : '';
            if (id && !BUILT_IN_QUESTION_MAP.has(id) && !seenCustom.has(id)) {
              seenCustom.add(id);
              pureCustomCount += 1;
            }
          }
        }
      }
    } catch {
      // ignore parse errors
    }

    try {
      const rawDeleted = window.localStorage.getItem(DELETED_BUILTIN_IDS_KEY);
      if (rawDeleted) {
        const parsedDel = JSON.parse(rawDeleted);
        if (Array.isArray(parsedDel)) {
          const seenDel = new Set<string>();
          for (const id of parsedDel) {
            if (typeof id === 'string' && BUILT_IN_QUESTION_MAP.has(id) && !seenDel.has(id)) {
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

  return Math.max(0, INITIAL_QUESTIONS.length - deletedCount + pureCustomCount);
}
