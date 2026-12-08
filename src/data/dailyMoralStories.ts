import { MoralStoryItem, StoryCategory } from '../types';
import { DAILY_MORAL_STORIES_PART1 } from './dailyMoralStoriesPart1';
import { DAILY_MORAL_STORIES_PART2 } from './dailyMoralStoriesPart2';
import { DAILY_MORAL_STORIES_PART3 } from './dailyMoralStoriesPart3';

export const STORY_CATEGORIES: StoryCategory[] = [
  'বাংলাদেশের ইতিহাস ও মুক্তিযুদ্ধ',
  'ভাষা আন্দোলন ও বাংলার ঐতিহ্য',
  'মহানবী ও মহাপুরুষদের আদর্শ',
  'বিজ্ঞানী ও মনীষীদের জীবন',
  'সততা, দেশপ্রেম ও মানবতা',
  'বিশ্ব ইতিহাস ও প্রেরণা',
];

export const BUILTIN_DAILY_MORAL_STORIES: MoralStoryItem[] = [
  ...DAILY_MORAL_STORIES_PART1,
  ...DAILY_MORAL_STORIES_PART2,
  ...DAILY_MORAL_STORIES_PART3,
];

/**
 * Computes day-of-year (1..366) from a YYYY-MM-DD date string cleanly without DST drift.
 */
export function getDayOfYearFromIso(isoDate: string): number {
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) {
    const now = new Date();
    const start = Date.UTC(now.getFullYear(), 0, 1);
    const cur = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.floor((cur - start) / 86_400_000) + 1;
  }
  const [y, m, d] = parts;
  const start = Date.UTC(y, 0, 1);
  const cur = Date.UTC(y, m - 1, d);
  return Math.max(1, Math.floor((cur - start) / 86_400_000) + 1);
}

/**
 * Deterministic daily story lookup: like a lesson plan calendar, every date maps
 * to a dedicated daily moral story across the full collection (wraps smoothly across 365/366 days).
 */
export function getStoryForDate(
  isoDate: string,
  stories: MoralStoryItem[] = BUILTIN_DAILY_MORAL_STORIES
): { story: MoralStoryItem; dayOfYear: number; cycleIndex: number } {
  const list = stories.length > 0 ? stories : BUILTIN_DAILY_MORAL_STORIES;
  const dayOfYear = getDayOfYearFromIso(isoDate);
  const yearNum = Number(isoDate.slice(0, 4)) || new Date().getFullYear();
  // Shift slightly by year so consecutive academic years don't repeat identical dates on the exact same order
  const zeroIdx = (dayOfYear - 1 + (yearNum - 2026) * 17 + list.length * 10) % list.length;
  return {
    story: list[zeroIdx],
    dayOfYear,
    cycleIndex: zeroIdx + 1,
  };
}

/**
 * Shifts a YYYY-MM-DD date string by +/- deltaDays.
 */
export function shiftIsoDate(isoDate: string, deltaDays: number): string {
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) {
    return isoDate;
  }
  const dt = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2] + deltaDays));
  const y = dt.getUTCFullYear();
  const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const d = String(dt.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
