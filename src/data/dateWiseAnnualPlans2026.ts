import { LessonPlanItem } from '../types';
import { toBanglaDigit } from '../utils/bangla';

export type TermKey = '১ম প্রান্তিক' | '২য় প্রান্তিক' | '৩য় প্রান্তিক';

export type CalendarDayType =
  | 'preparatory'
  | 'teaching'
  | 'exam'
  | 'survey_result'
  | 'weekly_holiday'
  | 'govt_holiday';

export interface CalendarDay2026 {
  sl: number;
  isoDate: string; // YYYY-MM-DD
  dateBn: string; // DD/MM/YYYY in Bangla digits
  monthIndex: number; // 0-11
  monthNameBn: string;
  monthShortLabel: string;
  weekdayIdx: number; // 0=Sun..6=Sat
  weekdayBn: string;
  term: TermKey;
  dayType: CalendarDayType;
  holidayOrActivity?: string;
}

export interface LessonUnitSpec {
  term: TermKey;
  chapter: string;
  title: string;
  pages: string;
  sessionsCount: number;
  subLessons?: string[];
}

export interface SubjectAnnualSyllabus {
  classLevel: string;
  subject: string;
  authorityNote: string;
  /** Weekdays when this subject is scheduled: 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu */
  scheduledWeekdays: number[];
  durationMinutes: number;
  termBanners: Record<TermKey, string>;
  prepDescription: (dayOffset: number, dateIso: string) => { topic: string; pages: string };
  units: LessonUnitSpec[];
}

export interface DateWisePlanRow {
  id: string;
  sl: number;
  isoDate: string;
  dateBn: string;
  monthIndex: number;
  monthNameBn: string;
  monthShortLabel: string;
  weekdayIdx: number;
  weekdayBn: string;
  term: TermKey;
  dayType: CalendarDayType;
  isScheduledForSubject: boolean;
  sessionLabel: string; // e.g., "সেশন-১০" / "পিরিয়ড-১৪" / "প্রথম প্রান্তিক মূল্যায়ন" / ""
  chapterTitle: string;
  topicDetail: string;
  pageNumber: string;
  remark: string;
  monthTotalWorkingDays: number;
  monthTotalSubjectClasses: number;
  isFirstDayOfMonth: boolean;
  termBannerBefore?: string;
}

const MONTH_NAMES_BN = [
  'জানুয়ারি',
  'ফেব্রুয়ারি',
  'মার্চ',
  'এপ্রিল',
  'মে',
  'জুন',
  'জুলাই',
  'আগস্ট',
  'সেপ্টেম্বর',
  'অক্টোবর',
  'নভেম্বর',
  'ডিসেম্বর',
];

const WEEKDAYS_BN = [
  'রবিবার',
  'সোমবার',
  'মঙ্গলবার',
  'বুধবার',
  'বৃহস্পতিবার',
  'শুক্রবার',
  'শনিবার',
];

export const MONTHS_LIST_2026 = MONTH_NAMES_BN.map((name, idx) => ({
  index: idx,
  name,
  shortLabel: `${name}-২৬`,
}));

export const MIN_PLAN_YEAR = 2020;
export const MAX_PLAN_YEAR = 2050;
export const DEFAULT_PLAN_YEARS = Array.from({ length: 12 }, (_, i) => 2024 + i);

export function clampPlanYear(year: number): number {
  if (!Number.isFinite(year)) return 2026;
  return Math.min(MAX_PLAN_YEAR, Math.max(MIN_PLAN_YEAR, Math.trunc(year)));
}

export function getMonthsListForYear(year: number) {
  const safeYear = clampPlanYear(year);
  const shortYearBn = toBanglaDigit(String(safeYear).slice(-2));
  return MONTH_NAMES_BN.map((name, idx) => ({
    index: idx,
    name,
    shortLabel: `${name}-${shortYearBn}`,
  }));
}

// Official 2026 NAPE Primary School Holidays & Academic Events (YYYY-MM-DD)
const GOVT_HOLIDAYS_2026: Record<string, string> = {
  '2026-02-01': 'ছুটি: মাঘী পূর্ণিমা',
  '2026-02-04': 'ছুটি: শব-ই-বরাত',
  '2026-02-15': 'ছুটি: শ্রী শ্রী শিবরাত্রি ব্রত',
  '2026-03-03': 'ছুটি: শুভ দোলযাত্রা',
  '2026-04-05': 'ছুটি: ইস্টার সানডে',
  '2026-04-12': 'ছুটি: বৈসাবি উৎসব',
  '2026-04-13': 'ছুটি: চৈত্র সংক্রান্তি',
  '2026-04-14': 'ছুটি: বাংলা নববর্ষ',
  '2026-07-29': 'ছুটি: আষাঢ়ী পূর্ণিমা',
  '2026-08-05': 'ছুটি: জুলাই গণঅভ্যুত্থান দিবস',
  '2026-08-12': 'ছুটি: আখেরি চাহার সোম্বা',
  '2026-08-26': 'ছুটি: পবিত্র ঈদ-ই-মিলাদুন্নবী (সা.)',
  '2026-09-24': 'ছুটি: ফাতেহা-ই-ইয়াজদাহম',
  '2026-10-25': 'ছুটি: শ্রী শ্রী লক্ষ্মীপূজা ও প্রবারণা পূর্ণিমা (আশ্বিনী পূর্ণিমা)',
  '2026-11-08': 'ছুটি: শ্রী শ্রী শ্যামা পূজা',
  '2026-12-16': 'মহান বিজয় দিবস',
};

// Weekly holiday special observances falling on Fri/Sat
const WEEKLY_HOLIDAY_NOTES_2026: Record<string, string> = {
  '2026-01-17': 'সাপ্তাহিক ছুটি (শব-ই-মিরাজ)',
  '2026-02-21': 'সাপ্তাহিক ছুটি (শহিদ দিবস ও আন্তর্জাতিক মাতৃভাষা দিবস)',
  '2026-05-01': 'সাপ্তাহিক ছুটি (মে দিবস ও বুদ্ধ পূর্ণিমা)',
  '2026-06-26': 'সাপ্তাহিক ছুটি (পবিত্র আশুরা)',
  '2026-09-04': 'সাপ্তাহিক ছুটি (শুভ জন্মাষ্টমী)',
  '2026-09-26': 'সাপ্তাহিক ছুটি (মধু পূর্ণিমা / ভাদ্র পূর্ণিমা)',
  '2026-10-10': 'সাপ্তাহিক ছুটি (শুভ মহালয়া)',
};

const DATE_RANGE_EVENTS_2026: Array<{
  start: string;
  end: string;
  type: CalendarDayType;
  label: string;
}> = [
  {
    start: '2026-03-08',
    end: '2026-03-26',
    type: 'govt_holiday',
    label:
      'ছুটি: পবিত্র রমজান, স্বাধীনতা ও জাতীয় দিবস, শ্রী শ্রী হরিচাঁদ ঠাকুরের আবির্ভাব, শব-ই-কদর, জুমাতুল বিদা ও ঈদ-উল-ফিতর',
  },
  {
    start: '2026-05-24',
    end: '2026-06-04',
    type: 'govt_holiday',
    label: 'পবিত্র ঈদ-উল-আযহা ও গ্রীষ্মকালীন অবকাশ',
  },
  {
    start: '2026-10-18',
    end: '2026-10-22',
    type: 'govt_holiday',
    label: 'ছুটি: শারদীয় দুর্গাপূজা',
  },
  {
    start: '2026-12-20',
    end: '2026-12-29',
    type: 'govt_holiday',
    label: 'শীতকালীন অবকাশ ও যিশু খ্রিস্টের জন্মদিন (বড়দিন)',
  },
];

const EXAM_AND_RESULT_ACTIVITIES_2026: Record<
  string,
  { type: CalendarDayType; label: string }
> = {
  '2026-05-05': { type: 'exam', label: 'প্রথম প্রান্তিক মূল্যায়ন — পরীক্ষা' },
  '2026-05-06': { type: 'exam', label: 'প্রথম প্রান্তিক মূল্যায়ন — পরীক্ষা' },
  '2026-05-07': { type: 'exam', label: 'প্রথম প্রান্তিক মূল্যায়ন — পরীক্ষা' },
  '2026-05-10': { type: 'exam', label: 'প্রথম প্রান্তিক মূল্যায়ন — পরীক্ষা ও মৌখিক/ব্যবহারিক' },
  '2026-05-11': { type: 'exam', label: 'প্রথম প্রান্তিক মূল্যায়ন — পরীক্ষা ও মৌখিক/ব্যবহারিক' },
  '2026-05-12': { type: 'exam', label: 'প্রথম প্রান্তিক মূল্যায়ন — পরীক্ষা ও মৌখিক/ব্যবহারিক' },
  '2026-05-13': { type: 'exam', label: 'প্রথম প্রান্তিক মূল্যায়ন — পরীক্ষা ও মৌখিক/ব্যবহারিক' },
  '2026-05-14': { type: 'exam', label: 'প্রথম প্রান্তিক মূল্যায়ন — পরীক্ষা ও মৌখিক/ব্যবহারিক' },

  '2026-08-17': { type: 'exam', label: 'দ্বিতীয় প্রান্তিক মূল্যায়ন — পরীক্ষা' },
  '2026-08-18': { type: 'exam', label: 'দ্বিতীয় প্রান্তিক মূল্যায়ন — পরীক্ষা' },
  '2026-08-19': { type: 'exam', label: 'দ্বিতীয় প্রান্তিক মূল্যায়ন — পরীক্ষা' },
  '2026-08-20': { type: 'exam', label: 'দ্বিতীয় প্রান্তিক মূল্যায়ন — পরীক্ষা' },
  '2026-08-23': { type: 'exam', label: 'দ্বিতীয় প্রান্তিক মূল্যায়ন — পরীক্ষা' },
  '2026-08-24': { type: 'exam', label: 'দ্বিতীয় প্রান্তিক মূল্যায়ন — পরীক্ষা' },
  '2026-08-25': { type: 'exam', label: 'দ্বিতীয় প্রান্তিক মূল্যায়ন — পরীক্ষা ও মৌখিক/ব্যবহারিক' },
  '2026-08-27': { type: 'exam', label: 'দ্বিতীয় প্রান্তিক মূল্যায়ন — পরীক্ষা ও মৌখিক/ব্যবহারিক' },

  '2026-12-01': { type: 'exam', label: 'তৃতীয় প্রান্তিক মূল্যায়ন — পরীক্ষা' },
  '2026-12-02': { type: 'exam', label: 'তৃতীয় প্রান্তিক মূল্যায়ন — পরীক্ষা' },
  '2026-12-03': { type: 'exam', label: 'তৃতীয় প্রান্তিক মূল্যায়ন — পরীক্ষা' },
  '2026-12-06': { type: 'exam', label: 'তৃতীয় প্রান্তিক মূল্যায়ন — পরীক্ষা' },
  '2026-12-07': { type: 'exam', label: 'তৃতীয় প্রান্তিক মূল্যায়ন — পরীক্ষা' },
  '2026-12-08': { type: 'exam', label: 'তৃতীয় প্রান্তিক মূল্যায়ন — পরীক্ষা' },
  '2026-12-09': { type: 'exam', label: 'তৃতীয় প্রান্তিক মূল্যায়ন — পরীক্ষা ও মৌখিক/ব্যবহারিক' },
  '2026-12-10': { type: 'exam', label: 'তৃতীয় প্রান্তিক মূল্যায়ন — পরীক্ষা ও মৌখিক/ব্যবহারিক' },

  '2026-12-13': { type: 'survey_result', label: 'শিশু জরিপ কার্যক্রম' },
  '2026-12-14': { type: 'survey_result', label: 'ফলাফল প্রস্তুত' },
  '2026-12-15': { type: 'survey_result', label: 'ফলাফল প্রস্তুত' },
  '2026-12-17': { type: 'survey_result', label: 'ফলাফল প্রস্তুত' },
  '2026-12-30': { type: 'survey_result', label: 'ফলাফল ও রিপোর্ট কার্ড প্রস্তুত' },
  '2026-12-31': { type: 'survey_result', label: 'ফলাফল প্রকাশ ও রেজাল্ট কার্ড প্রদান' },
};

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function formatUtcIso(dt: Date): string {
  return `${dt.getUTCFullYear()}-${pad2(dt.getUTCMonth() + 1)}-${pad2(dt.getUTCDate())}`;
}

function formatIsoShortBn(isoDate: string): string {
  const [, mm, dd] = isoDate.split('-');
  const monthIdx = Math.max(0, Math.min(11, Number(mm) - 1));
  return `${toBanglaDigit(dd)} ${MONTH_NAMES_BN[monthIdx]}`;
}

function shiftDateInYear(baseIso2026: string, deltaDays: number, targetYear: number): string {
  const [y, m, d] = baseIso2026.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + deltaDays));
  // Ensure shifted date falls within targetYear bounds when projecting nearby lunar cycles
  if (dt.getUTCFullYear() < targetYear) {
    dt.setUTCFullYear(targetYear);
  } else if (dt.getUTCFullYear() > targetYear) {
    dt.setUTCFullYear(targetYear);
  }
  return formatUtcIso(dt);
}

interface YearCalendarMeta {
  year: number;
  days: CalendarDay2026[];
  totalWorkingDays: number;
  term1EndIso: string;
  term2StartIso: string;
  term2EndIso: string;
  term3StartIso: string;
}

const yearCalendarCache = new Map<number, YearCalendarMeta>();

function buildNon2026HolidayAndEventMaps(year: number): {
  govtHolidays: Record<string, string>;
  weeklyNotes: Record<string, string>;
  rangeEvents: Array<{ start: string; end: string; type: CalendarDayType; label: string }>;
} {
  const govtHolidays: Record<string, string> = {};
  const weeklyNotes: Record<string, string> = {};

  // Fixed national & cultural annual dates (MM-DD)
  const fixedHolidays: Array<{ mmdd: string; label: string }> = [
    { mmdd: '02-21', label: 'শহিদ দিবস ও আন্তর্জাতিক মাতৃভাষা দিবস' },
    { mmdd: '03-26', label: 'মহান স্বাধীনতা ও জাতীয় দিবস' },
    { mmdd: '04-13', label: 'ছুটি: চৈত্র সংক্রান্তি' },
    { mmdd: '04-14', label: 'ছুটি: বাংলা নববর্ষ' },
    { mmdd: '05-01', label: 'মহান মে দিবস' },
    { mmdd: '08-05', label: 'জুলাই গণঅভ্যুত্থান দিবস' },
    { mmdd: '12-16', label: 'মহান বিজয় দিবস' },
  ];

  for (const item of fixedHolidays) {
    const iso = `${year}-${item.mmdd}`;
    const dt = new Date(`${iso}T00:00:00Z`);
    const wd = dt.getUTCDay();
    if (wd === 5 || wd === 6) {
      weeklyNotes[iso] = `সাপ্তাহিক ছুটি (${item.label.replace(/^ছুটি:\s*/, '')})`;
    } else {
      govtHolidays[iso] = item.label.startsWith('ছুটি:') ? item.label : `ছুটি: ${item.label}`;
    }
  }

  // Lunar/religious holidays & vacations (exact/projected per year from 2026 NAPE anchors)
  const deltaDays = Math.round((year - 2026) * -10.875);

  const YEAR_SPECIFIC_RANGES: Record<
    number,
    Array<{ start: string; end: string; type: CalendarDayType; label: string }>
  > = {
    2025: [
      {
        start: '2025-03-02',
        end: '2025-04-03',
        type: 'govt_holiday',
        label: 'ছুটি: পবিত্র রমজান, শব-ই-কদর, স্বাধীনতা দিবস ও ঈদ-উল-ফিতর',
      },
      {
        start: '2025-06-01',
        end: '2025-06-15',
        type: 'govt_holiday',
        label: 'পবিত্র ঈদ-উল-আযহা ও গ্রীষ্মকালীন অবকাশ',
      },
      {
        start: '2025-09-28',
        end: '2025-10-03',
        type: 'govt_holiday',
        label: 'ছুটি: শারদীয় দুর্গাপূজা',
      },
    ],
    2027: [
      {
        start: '2027-02-26',
        end: '2027-03-14',
        type: 'govt_holiday',
        label: 'ছুটি: পবিত্র রমজান, শব-ই-কদর, জুমাতুল বিদা ও ঈদ-উল-ফিতর (সম্ভাব্য)',
      },
      {
        start: '2027-05-13',
        end: '2027-05-25',
        type: 'govt_holiday',
        label: 'পবিত্র ঈদ-উল-আযহা ও গ্রীষ্মকালীন অবকাশ (সম্ভাব্য)',
      },
      {
        start: '2027-10-07',
        end: '2027-10-11',
        type: 'govt_holiday',
        label: 'ছুটি: শারদীয় দুর্গাপূজা',
      },
    ],
  };

  const rangeEvents: Array<{ start: string; end: string; type: CalendarDayType; label: string }> =
    YEAR_SPECIFIC_RANGES[year]
      ? [...YEAR_SPECIFIC_RANGES[year]]
      : [
          {
            start: shiftDateInYear('2026-03-08', deltaDays, year),
            end: shiftDateInYear('2026-03-26', deltaDays, year),
            type: 'govt_holiday',
            label: 'ছুটি: পবিত্র রমজান, শব-ই-কদর ও ঈদ-উল-ফিতর (চাঁদ দেখা সাপেক্ষে সমন্বয়যোগ্য)',
          },
          {
            start: shiftDateInYear('2026-05-24', deltaDays, year),
            end: shiftDateInYear('2026-06-04', deltaDays, year),
            type: 'govt_holiday',
            label: 'পবিত্র ঈদ-উল-আযহা ও গ্রীষ্মকালীন অবকাশ (সমন্বয়যোগ্য)',
          },
          {
            start: shiftDateInYear('2026-10-18', (year - 2026) % 3 === 0 ? -11 : 10, year),
            end: shiftDateInYear('2026-10-22', (year - 2026) % 3 === 0 ? -11 : 10, year),
            type: 'govt_holiday',
            label: 'ছুটি: শারদীয় দুর্গাপূজা (সরকারি ছুটি অনুযায়ী সমন্বয়যোগ্য)',
          },
        ];

  // Always include fixed winter vacation (Dec 20 – Dec 29)
  rangeEvents.push({
    start: `${year}-12-20`,
    end: `${year}-12-29`,
    type: 'govt_holiday',
    label: 'শীতকালীন অবকাশ ও যিশু খ্রিস্টের জন্মদিন (বড়দিন)',
  });

  // Projected single-day religious holidays (Shab-e-Barat, Buddha Purnima, Eid-e-Miladunnabi)
  const lunarSingles = [
    { base: '2026-02-04', label: 'ছুটি: শব-ই-বরাত (চাঁদ দেখা সাপেক্ষে)' },
    { base: '2026-05-01', label: 'ছুটি: বুদ্ধ পূর্ণিমা' },
    { base: '2026-08-26', label: 'ছুটি: পবিত্র ঈদ-ই-মিলাদুন্নবী (সা.) (চাঁদ দেখা সাপেক্ষে)' },
  ];
  for (const ls of lunarSingles) {
    const shifted = shiftDateInYear(ls.base, deltaDays, year);
    const dt = new Date(`${shifted}T00:00:00Z`);
    const wd = dt.getUTCDay();
    if (wd !== 5 && wd !== 6 && !govtHolidays[shifted]) {
      govtHolidays[shifted] = ls.label;
    }
  }

  return { govtHolidays, weeklyNotes, rangeEvents };
}

function buildCalendarMetaForYear(rawYear: number): YearCalendarMeta {
  const year = clampPlanYear(rawYear);
  const cached = yearCalendarCache.get(year);
  if (cached) return cached;

  const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  const totalDays = isLeap ? 366 : 365;
  const shortYearBn = toBanglaDigit(String(year).slice(-2));
  const start = new Date(Date.UTC(year, 0, 1));

  if (year === 2026) {
    const days: CalendarDay2026[] = [];
    for (let i = 0; i < 365; i++) {
      const dt = new Date(start.getTime() + i * 86400000);
      const y = dt.getUTCFullYear();
      const m = dt.getUTCMonth();
      const d = dt.getUTCDate();
      const weekdayIdx = dt.getUTCDay();
      const isoDate = `${y}-${pad2(m + 1)}-${pad2(d)}`;
      const dateBn = `${toBanglaDigit(pad2(d))}/${toBanglaDigit(pad2(m + 1))}/${toBanglaDigit(y)}`;
      const monthNameBn = MONTH_NAMES_BN[m];
      const monthShortLabel = `${monthNameBn}-২৬`;
      const weekdayBn = WEEKDAYS_BN[weekdayIdx];
      const term: TermKey =
        isoDate <= '2026-05-16'
          ? '১ম প্রান্তিক'
          : isoDate <= '2026-08-29'
          ? '২য় প্রান্তিক'
          : '৩য় প্রান্তিক';

      let dayType: CalendarDayType = 'teaching';
      let holidayOrActivity: string | undefined;

      const isFriSat = weekdayIdx === 5 || weekdayIdx === 6;
      const rangeMatch = DATE_RANGE_EVENTS_2026.find(
        (r) => isoDate >= r.start && isoDate <= r.end
      );

      if (rangeMatch) {
        dayType = rangeMatch.type;
        holidayOrActivity = isFriSat ? `${rangeMatch.label} (সাপ্তাহিক ছুটি)` : rangeMatch.label;
      } else if (isFriSat) {
        dayType = 'weekly_holiday';
        holidayOrActivity = WEEKLY_HOLIDAY_NOTES_2026[isoDate] || 'সাপ্তাহিক ছুটি';
      } else if (GOVT_HOLIDAYS_2026[isoDate]) {
        dayType = 'govt_holiday';
        holidayOrActivity = GOVT_HOLIDAYS_2026[isoDate];
      } else if (EXAM_AND_RESULT_ACTIVITIES_2026[isoDate]) {
        dayType = EXAM_AND_RESULT_ACTIVITIES_2026[isoDate].type;
        holidayOrActivity = EXAM_AND_RESULT_ACTIVITIES_2026[isoDate].label;
      } else if (isoDate <= '2026-01-13') {
        dayType = 'preparatory';
      }

      days.push({
        sl: i + 1,
        isoDate,
        dateBn,
        monthIndex: m,
        monthNameBn,
        monthShortLabel,
        weekdayIdx,
        weekdayBn,
        term,
        dayType,
        holidayOrActivity,
      });
    }

    const totalWorkingDays = days.filter(
      (d) =>
        d.dayType === 'preparatory' ||
        d.dayType === 'teaching' ||
        d.dayType === 'exam' ||
        d.dayType === 'survey_result'
    ).length;

    const meta: YearCalendarMeta = {
      year: 2026,
      days,
      totalWorkingDays,
      term1EndIso: '2026-05-16',
      term2StartIso: '2026-05-17',
      term2EndIso: '2026-08-29',
      term3StartIso: '2026-08-30',
    };
    yearCalendarCache.set(2026, meta);
    return meta;
  }

  // Dynamic calendar build for any other year (year !== 2026)
  const { govtHolidays, weeklyNotes, rangeEvents } = buildNon2026HolidayAndEventMaps(year);

  interface DraftDay {
    sl: number;
    isoDate: string;
    dateBn: string;
    monthIndex: number;
    monthNameBn: string;
    monthShortLabel: string;
    weekdayIdx: number;
    weekdayBn: string;
    dayType: CalendarDayType;
    holidayOrActivity?: string;
  }

  const drafts: DraftDay[] = [];
  for (let i = 0; i < totalDays; i++) {
    const dt = new Date(start.getTime() + i * 86400000);
    const y = dt.getUTCFullYear();
    const m = dt.getUTCMonth();
    const d = dt.getUTCDate();
    const weekdayIdx = dt.getUTCDay();
    const isoDate = `${y}-${pad2(m + 1)}-${pad2(d)}`;
    const dateBn = `${toBanglaDigit(pad2(d))}/${toBanglaDigit(pad2(m + 1))}/${toBanglaDigit(y)}`;
    const monthNameBn = MONTH_NAMES_BN[m];
    const monthShortLabel = `${monthNameBn}-${shortYearBn}`;
    const weekdayBn = WEEKDAYS_BN[weekdayIdx];
    const isFriSat = weekdayIdx === 5 || weekdayIdx === 6;

    let dayType: CalendarDayType = 'teaching';
    let holidayOrActivity: string | undefined;

    const rangeMatch = rangeEvents.find((r) => isoDate >= r.start && isoDate <= r.end);
    if (rangeMatch) {
      dayType = rangeMatch.type;
      holidayOrActivity = isFriSat ? `${rangeMatch.label} (সাপ্তাহিক ছুটি)` : rangeMatch.label;
    } else if (isFriSat) {
      dayType = 'weekly_holiday';
      holidayOrActivity = weeklyNotes[isoDate] || 'সাপ্তাহিক ছুটি';
    } else if (govtHolidays[isoDate]) {
      dayType = 'govt_holiday';
      holidayOrActivity = govtHolidays[isoDate];
    } else if (isoDate <= `${year}-01-13`) {
      dayType = 'preparatory';
    }

    drafts.push({
      sl: i + 1,
      isoDate,
      dateBn,
      monthIndex: m,
      monthNameBn,
      monthShortLabel,
      weekdayIdx,
      weekdayBn,
      dayType,
      holidayOrActivity,
    });
  }

  // Assign 8 working days each for Term 1 (May), Term 2 (Aug), and Term 3 (Dec) assessments
  const assignExamWindow = (
    startFromIso: string,
    count: number,
    baseLabel: string
  ): string => {
    let assigned = 0;
    let lastExamIso = startFromIso;
    for (const d of drafts) {
      if (d.isoDate < startFromIso) continue;
      if (d.dayType === 'teaching') {
        assigned += 1;
        d.dayType = 'exam';
        d.holidayOrActivity =
          assigned >= count - 2 ? `${baseLabel} — পরীক্ষা ও মৌখিক/ব্যবহারিক` : `${baseLabel} — পরীক্ষা`;
        lastExamIso = d.isoDate;
        if (assigned >= count) break;
      }
    }
    return lastExamIso;
  };

  const exam1EndIso = assignExamWindow(`${year}-05-03`, 8, 'প্রথম প্রান্তিক মূল্যায়ন');
  const exam2EndIso = assignExamWindow(`${year}-08-16`, 8, 'দ্বিতীয় প্রান্তিক মূল্যায়ন');
  const exam3EndIso = assignExamWindow(`${year}-12-01`, 8, 'তৃতীয় প্রান্তিক মূল্যায়ন');

  // Survey & result preparation days after Term 3 exam (up to Dec 19, plus Dec 30-31)
  let assignedSurvey = false;
  for (const d of drafts) {
    if (d.dayType === 'teaching' && d.isoDate > exam3EndIso && d.isoDate <= `${year}-12-19`) {
      d.dayType = 'survey_result';
      if (!assignedSurvey) {
        d.holidayOrActivity = 'শিশু জরিপ কার্যক্রম';
        assignedSurvey = true;
      } else {
        d.holidayOrActivity = 'ফলাফল প্রস্তুত';
      }
    } else if (d.dayType === 'teaching' && (d.isoDate === `${year}-12-30` || d.isoDate === `${year}-12-31`)) {
      d.dayType = 'survey_result';
      d.holidayOrActivity =
        d.isoDate === `${year}-12-31`
          ? 'ফলাফল প্রকাশ ও রেজাল্ট কার্ড প্রদান'
          : 'ফলাফল ও রিপোর্ট কার্ড প্রস্তুত';
    }
  }

  // Compute Term boundaries right after Exam 1 & Exam 2 (including trailing weekend if exam ends Thu)
  const computeTermBoundary = (examEndIso: string): { endIso: string; nextStartIso: string } => {
    const idx = drafts.findIndex((d) => d.isoDate === examEndIso);
    if (idx < 0) return { endIso: examEndIso, nextStartIso: examEndIso };
    let endIdx = idx;
    while (endIdx + 1 < drafts.length && drafts[endIdx + 1].dayType === 'weekly_holiday') {
      endIdx += 1;
    }
    const nextIdx = Math.min(drafts.length - 1, endIdx + 1);
    return {
      endIso: drafts[endIdx].isoDate,
      nextStartIso: drafts[nextIdx].isoDate,
    };
  };

  const t1 = computeTermBoundary(exam1EndIso);
  const t2 = computeTermBoundary(exam2EndIso);

  const days: CalendarDay2026[] = drafts.map((d) => ({
    ...d,
    term:
      d.isoDate <= t1.endIso
        ? '১ম প্রান্তিক'
        : d.isoDate <= t2.endIso
        ? '২য় প্রান্তিক'
        : '৩য় প্রান্তিক',
  }));

  const totalWorkingDays = days.filter(
    (d) =>
      d.dayType === 'preparatory' ||
      d.dayType === 'teaching' ||
      d.dayType === 'exam' ||
      d.dayType === 'survey_result'
  ).length;

  const meta: YearCalendarMeta = {
    year,
    days,
    totalWorkingDays,
    term1EndIso: t1.endIso,
    term2StartIso: t1.nextStartIso,
    term2EndIso: t2.endIso,
    term3StartIso: t2.nextStartIso,
  };
  yearCalendarCache.set(year, meta);
  return meta;
}

export function buildCalendarForYear(year: number): CalendarDay2026[] {
  return buildCalendarMetaForYear(year).days;
}

export const CALENDAR_2026_DAYS: CalendarDay2026[] = buildCalendarMetaForYear(2026).days;

export const ANNUAL_PLAN_CLASSES = [
  'প্রথম শ্রেণি',
  'দ্বিতীয় শ্রেণি',
  'তৃতীয় শ্রেণি',
  'চতুর্থ শ্রেণি',
  'পঞ্চম শ্রেণি',
  'প্রাক-প্রাথমিক',
] as const;

export const ANNUAL_PLAN_SUBJECTS_BY_CLASS: Record<string, string[]> = {
  'প্রথম শ্রেণি': [
    'আমার বাংলা বই',
    'English for Today',
    'প্রাথমিক গণিত',
    'সামাজিক বিজ্ঞান ও প্রাথমিক বিজ্ঞান (সমন্বিত)',
    'ইসলাম শিক্ষা',
    'হিন্দুধর্ম শিক্ষা',
    'বৌদ্ধধর্ম শিক্ষা',
    'খ্রিষ্টধর্ম শিক্ষা',
    'শারীরিক ও মানসিক স্বাস্থ্য শিক্ষা',
    'শিল্পকলা',
  ],
  'দ্বিতীয় শ্রেণি': [
    'আমার বাংলা বই',
    'English for Today',
    'প্রাথমিক গণিত',
    'সামাজিক বিজ্ঞান ও প্রাথমিক বিজ্ঞান (সমন্বিত)',
    'ইসলাম শিক্ষা',
    'হিন্দুধর্ম শিক্ষা',
    'বৌদ্ধধর্ম শিক্ষা',
    'খ্রিষ্টধর্ম শিক্ষা',
    'শারীরিক ও মানসিক স্বাস্থ্য শিক্ষা',
    'শিল্পকলা',
  ],
  'তৃতীয় শ্রেণি': [
    'আমার বাংলা বই',
    'English for Today',
    'প্রাথমিক গণিত',
    'প্রাথমিক বিজ্ঞান',
    'বাংলাদেশ ও বিশ্বপরিচয়',
    'ইসলাম শিক্ষা',
    'হিন্দুধর্ম শিক্ষা',
    'বৌদ্ধধর্ম শিক্ষা',
    'খ্রিষ্টধর্ম শিক্ষা',
    'শারীরিক ও মানসিক স্বাস্থ্য শিক্ষা',
    'শিল্পকলা',
  ],
  'চতুর্থ শ্রেণি': [
    'আমার বাংলা বই',
    'English for Today',
    'প্রাথমিক গণিত',
    'প্রাথমিক বিজ্ঞান',
    'বাংলাদেশ ও বিশ্বপরিচয়',
    'ইসলাম শিক্ষা',
    'হিন্দুধর্ম শিক্ষা',
    'বৌদ্ধধর্ম শিক্ষা',
    'খ্রিষ্টধর্ম শিক্ষা',
    'শারীরিক ও মানসিক স্বাস্থ্য শিক্ষা',
    'শিল্পকলা',
  ],
  'পঞ্চম শ্রেণি': [
    'আমার বাংলা বই',
    'English for Today',
    'প্রাথমিক গণিত',
    'প্রাথমিক বিজ্ঞান',
    'বাংলাদেশ ও বিশ্বপরিচয়',
    'ইসলাম শিক্ষা',
    'হিন্দুধর্ম শিক্ষা',
    'বৌদ্ধধর্ম শিক্ষা',
    'খ্রিষ্টধর্ম শিক্ষা',
    'শারীরিক ও মানসিক স্বাস্থ্য শিক্ষা',
    'শিল্পকলা',
  ],
  'প্রাক-প্রাথমিক': [
    'আমার বই',
    'এসো লিখতে শিখি (অনুশীলন খাতা)',
    'ছড়া, গল্প ও খেলা নির্দেশিকা',
  ],
};

const DEFAULT_TERM_BANNERS = (p1: string, p2: string, p3: string): Record<TermKey, string> => ({
  '১ম প্রান্তিক': `প্রথম প্রান্তিক মূল্যায়নের সিলেবাস: ${p1}। ০১ জানুয়ারি থেকে ০৪ মে ২০২৬ তারিখের মধ্যে সম্পন্ন করতে হবে।`,
  '২য় প্রান্তিক': `দ্বিতীয় প্রান্তিক মূল্যায়নের সিলেবাস: ${p2}। ১৭ মে থেকে ১৬ আগস্ট ২০২৬ তারিখের মধ্যে সম্পন্ন করতে হবে।`,
  '৩য় প্রান্তিক': `তৃতীয় প্রান্তিক মূল্যায়নের সিলেবাস: ${p3}। ৩০ আগস্ট থেকে ৩০ নভেম্বর ২০২৬ তারিখের মধ্যে সম্পন্ন করতে হবে।`,
});

const COMMON_PREP_BN = (idx: number, _iso: string): { topic: string; pages: string } => {
  if (idx === 0) {
    return {
      topic: 'পাঠ্যবই বিতরণ কার্যক্রম এবং শিক্ষার্থীদের সাথে শুভেচ্ছা বিনিময় ও পরিচয় পর্ব',
      pages: '০০',
    };
  }
  const steps = [
    { topic: 'প্রাক-পঠন ও পূর্বজ্ঞান যাচাই (ছবি ও কথোপকথন)', pages: '০০' },
    { topic: 'প্রাক-পঠন: প্রমিত উচ্চারণ ও শ্রবণ অনুশীলন', pages: '০০' },
    { topic: 'প্রাক-পঠন: পরিচিত শব্দ ও ধ্বনি সচেতনতা', pages: '০০' },
    { topic: 'প্রাক-পঠন ও লেখন দক্ষতা উন্নয়ন অনুশীলন', pages: '০০' },
    { topic: 'বর্ণ ও শব্দ জ্ঞান যাচাই (FLN ভিত্তিমূলক পাঠ)', pages: '০০' },
    { topic: 'বর্ণ অনুশীলন ও সুন্দর হাতের লেখার প্রস্তুতি', pages: '০০' },
    { topic: 'শ্রেণিভিত্তিক পাঠ্যবইয়ের অধ্যায় ও সূচিপত্র পরিচিতি', pages: '০০' },
    { topic: 'পঠন ও লিখন প্রস্তুতি মূল্যায়ন ও ফলাবর্তন', pages: '০০' },
  ];
  return steps[(idx - 1) % steps.length] || steps[0];
};

const COMMON_PREP_EN = (idx: number, _iso: string): { topic: string; pages: string } => {
  if (idx === 0) {
    return {
      topic: 'Book Distribution & Greetings (পাঠ্যবই বিতরণ ও শুভেচ্ছা বিনিময়)',
      pages: '00',
    };
  }
  const steps = [
    { topic: 'Preparatory Lesson: Greetings, Classroom Commands & Alphabet Review', pages: '00' },
    { topic: 'Preparatory Lesson: Phonics & Oral Fluency Practice', pages: '00' },
    { topic: 'Preparatory Lesson: Basic Vocabulary & Picture Naming', pages: '00' },
    { topic: 'Preparatory Lesson: Pre-Reading & Listening Comprehension', pages: '00' },
    { topic: 'Preparatory Lesson: Handwriting Readiness & Alphabet Matching', pages: '00' },
    { topic: 'Preparatory Lesson: Introduction to New English for Today Textbook', pages: '00' },
  ];
  return steps[(idx - 1) % steps.length] || steps[0];
};

const COMMON_PREP_MATH = (idx: number, _iso: string): { topic: string; pages: string } => {
  if (idx === 0) {
    return {
      topic: 'পাঠ্যবই বিতরণ কার্যক্রম এবং শিক্ষার্থীদের সাথে শুভেচ্ছা বিনিময় ও পরিচয় পর্ব',
      pages: '০০',
    };
  }
  const steps = [
    { topic: 'প্রস্তুতিমূলক পাঠ: পূর্বশ্রেণির সংখ্যাবোধ ও গণনা যাচাই', pages: '০০' },
    { topic: 'প্রস্তুতিমূলক পাঠ: সংখ্যার তুলনা (কম-বেশি, ছোট-বড়)', pages: '০০' },
    { topic: 'প্রস্তুতিমূলক পাঠ: যোগ-বিয়োগের প্রাথমিক ধারণা পুনরালোচনা', pages: '০০' },
    { topic: 'প্রস্তুতিমূলক পাঠ: সংখ্যা লিখন ও স্থানীয় মান প্রস্তুতি', pages: '০০' },
    { topic: 'প্রস্তুতিমূলক পাঠ: জ্যামিতিক আকৃতি ও বিন্যাস পরিচিতি', pages: '০০' },
    { topic: 'প্রস্তুতিমূলক পাঠ: প্রাথমিক গণিত পাঠ্যবই পরিচিতি', pages: '০০' },
  ];
  return steps[(idx - 1) % steps.length] || steps[0];
};

const COMMON_PREP_GENERAL = (subject: string) => (idx: number, _iso: string) =>
  idx === 0
    ? {
        topic: 'পাঠ্যবই বিতরণ কার্যক্রম এবং শিক্ষার্থীদের সাথে শুভেচ্ছা বিনিময় ও পরিচয় পর্ব',
        pages: '০০',
      }
    : {
        topic: `প্রস্তুতিমূলক বা পূর্ব ক্লাসের ${subject} বিষয়ক অভিজ্ঞতা বিনিময় ও বই পরিচিতি`,
        pages: '০০',
      };

export const ANNUAL_SUBJECT_SYLLABI_2026: SubjectAnnualSyllabus[] = [
  // ==================== ১ম শ্রেণি ====================
  {
    classLevel: 'প্রথম শ্রেণি',
    subject: 'আমার বাংলা বই',
    authorityNote: 'জাতীয় প্রাথমিক শিক্ষা একাডেমি (নেপ) ও এনসিটিবি সূচিপত্র — ২০২৬',
    scheduledWeekdays: [0, 1, 2, 3, 4],
    durationMinutes: 40,
    termBanners: DEFAULT_TERM_BANNERS(
      'পাঠ ১–২২: আমার পরিচয় থেকে ই-কার ঈ-কার শিখি (পৃষ্ঠা ০১–৩১)',
      'পাঠ ২৩–৩৮: বর্ণ শিখি (ট–ঁ) থেকে এসো পড়ি ও লিখি (পৃষ্ঠা ৩২–৫৪)',
      'পাঠ ৩৯–৫৪: ব্যঞ্জনবর্ণ থেকে আমার ঠিকানা (পৃষ্ঠা ৫৫–৮০)'
    ),
    prepDescription: COMMON_PREP_BN,
    units: [
      {
        term: '১ম প্রান্তিক',
        chapter: 'পাঠ ১–৪: আমার পরিচয়, এসো রং করি ও আঁকি, বিদ্যালয় ও সহপাঠী',
        title: 'পরিচয় বিনিময়, পতাকা ও শাপলা রং করা এবং বিদ্যালয়-সহপাঠী পরিচিতি',
        pages: '১–৫',
        sessionsCount: 10,
        subLessons: [
          'পাঠ ১: আমার পরিচয় (পৃ. ১)',
          'পাঠ ২: এসো রং করি ও আঁকি (পৃ. ২)',
          'পাঠ ৩: আমি ও আমার বিদ্যালয় (পৃ. ৩)',
          'পাঠ ৪: আমি ও আমার সহপাঠীরা (পৃ. ৪–৫)',
        ],
      },
      {
        term: '১ম প্রান্তিক',
        chapter: 'পাঠ ৫–৯: আঁকাআঁকি, আমরা কী কী করি, ছড়া ও বাঘ ও রাখাল',
        title: 'রেখা অঙ্কন, দৈনন্দিন কাজ, ছড়া অনুশীলন ও বাঘ ও রাখাল গল্প',
        pages: '৬–১৪',
        sessionsCount: 12,
        subLessons: [
          'পাঠ ৫: আঁকাআঁকি (পৃ. ৬–৭)',
          'পাঠ ৬: আমরা কী কী করি (পৃ. ৮)',
          'পাঠ ৭: আঁকাআঁকি (পৃ. ৯–১০)',
          'পাঠ ৮: ছড়া (পৃ. ১১)',
          'পাঠ ৯: বাঘ ও রাখাল (পৃ. ১২–১৪)',
        ],
      },
      {
        term: '১ম প্রান্তিক',
        chapter: 'পাঠ ১০–১৫: বর্ণ শিখি (স্বরবর্ণ অ–ঔ)',
        title: 'স্বরবর্ণ অ-আ, ই-ঈ, উ-ঊ, ঋ, এ-ঐ, ও-ঔ শোনা, বলা, পড়া ও লেখা',
        pages: '১৫–২১',
        sessionsCount: 14,
        subLessons: [
          'পাঠ ১০: বর্ণ শিখি : অ আ (পৃ. ১৫)',
          'পাঠ ১১: বর্ণ শিখি : ই ঈ (পৃ. ১৬)',
          'পাঠ ১২: বর্ণ শিখি : উ ঊ (পৃ. ১৭)',
          'পাঠ ১৩: বর্ণ শিখি : ঋ (পৃ. ১৮–১৯)',
          'পাঠ ১৪: বর্ণ শিখি : এ ঐ (পৃ. ২০)',
          'পাঠ ১৫: বর্ণ শিখি : ও ঔ (পৃ. ২১)',
        ],
      },
      {
        term: '১ম প্রান্তিক',
        chapter: 'পাঠ ১৬–২২: স্বরবর্ণ অনুশীলন, ইতল বিতল, কারচিহ্ন, ক–ঞ ও আ/ই/ঈ-কার',
        title: 'ইতল বিতল ছড়া, কারচিহ্ন পরিচিতি, ক–ঙ, চ–ঞ এবং আ-কার ও ই/ঈ-কার অনুশীলন',
        pages: '২২–৩১',
        sessionsCount: 20,
        subLessons: [
          'পাঠ ১৬: স্বরবর্ণ (পৃ. ২২–২৩)',
          'পাঠ ১৭: ইতল বিতল (পৃ. ২৪)',
          'পাঠ ১৮: কারচিহ্ন দেখি (পৃ. ২৫)',
          'পাঠ ১৯: বর্ণ শিখি : ক খ গ ঘ ঙ (পৃ. ২৬–২৭)',
          'পাঠ ২০: বর্ণ শিখি : চ ছ জ ঝ ঞ (পৃ. ২৮–২৯)',
          'পাঠ ২১: আ-কার শিখি (পৃ. ৩০)',
          'পাঠ ২২: ই-কার ঈ-কার শিখি (পৃ. ৩১)',
        ],
      },
      {
        term: '২য় প্রান্তিক',
        chapter: 'পাঠ ২৩–২৯: বর্ণ শিখি (ট–ণ, ত–ন, প–ম), ট্রেন ও উ/ঊ/ঋ/এ/ঐ-কার',
        title: 'ট–ণ ও ত–ন বর্ণমালা, ট্রেন ছড়া, প–ম এবং উ-কার থেকে ঐ-কার অনুশীলন',
        pages: '৩২–৪১',
        sessionsCount: 24,
        subLessons: [
          'পাঠ ২৩: বর্ণ শিখি : ট ঠ ড ঢ ণ (পৃ. ৩২–৩৩)',
          'পাঠ ২৪: বর্ণ শিখি : ত থ দ ধ ন (পৃ. ৩৪–৩৫)',
          'পাঠ ২৫: ট্রেন (পৃ. ৩৬)',
          'পাঠ ২৬: বর্ণ শিখি : প ফ ব ভ ম (পৃ. ৩৭–৩৮)',
          'পাঠ ২৭: উ-কার ঊ-কার শিখি (পৃ. ৩৯)',
          'পাঠ ২৮: ঋ-কার শিখি (পৃ. ৪০)',
          'পাঠ ২৯: এ-কার ঐ-কার শিখি (পৃ. ৪১)',
        ],
      },
      {
        term: '২য় প্রান্তিক',
        chapter: 'পাঠ ৩০–৩৮: বর্ণ শিখি (য–ঁ), ও/ঔ-কার, ছবি দেখি শব্দ বানাই ও এসো পড়ি-লিখি',
        title: 'য র ল, শ–হ, ড়–ৎ, ং–ঁ বর্ণ, ও/ঔ-কার এবং ছবি দেখে শব্দ ও অনুচ্ছেদ পঠন',
        pages: '৪২–৫৪',
        sessionsCount: 33,
        subLessons: [
          'পাঠ ৩০: বর্ণ শিখি : য র ল (পৃ. ৪২–৪৩)',
          'পাঠ ৩১: ও-কার ঔ-কার শিখি (পৃ. ৪৪)',
          'পাঠ ৩২: বর্ণ শিখি : শ ষ স হ (পৃ. ৪৫–৪৬)',
          'পাঠ ৩৩: বর্ণ শিখি : ড় ঢ় য় ৎ (পৃ. ৪৭–৪৮)',
          'পাঠ ৩৪: বর্ণ শিখি : ং ঃ ঁ (পৃ. ৪৯–৫০)',
          'পাঠ ৩৫: ছবি দেখি শব্দ বানাই (পৃ. ৫১)',
          'পাঠ ৩৬: এসো পড়ি ও লিখি (পৃ. ৫২)',
          'পাঠ ৩৭: এসো পড়ি ও লিখি (পৃ. ৫৩)',
          'পাঠ ৩৮: এসো পড়ি ও লিখি (পৃ. ৫৪)',
        ],
      },
      {
        term: '৩য় প্রান্তিক',
        chapter: 'পাঠ ৩৯–৪৬: ব্যঞ্জনবর্ণ, মামার বাড়ি, তুলির ঘর, ভোর হলো ও পিঁপড়া-পায়রা',
        title: 'ব্যঞ্জনবর্ণ বিন্যাস, মামার বাড়ি, ভোর হলো, সাত দিনের কথা ও পিঁপড়া-পায়রার গল্প',
        pages: '৫৫–৬৭',
        sessionsCount: 28,
        subLessons: [
          'পাঠ ৩৯: ব্যঞ্জনবর্ণ (পৃ. ৫৫–৫৬)',
          'পাঠ ৪০: মামার বাড়ি (পৃ. ৫৭–৫৮)',
          'পাঠ ৪১: তুলির ঘর (পৃ. ৫৯)',
          'পাঠ ৪২: ভোর হলো (পৃ. ৬০)',
          'পাঠ ৪৩: পড়ি ও লিখি (পৃ. ৬১–৬২)',
          'পাঠ ৪৪: যেতে যেতে পড়ি (পৃ. ৬৩–৬৪)',
          'পাঠ ৪৫: সাত দিনের কথা (পৃ. ৬৫–৬৬)',
          'পাঠ ৪৬: পিঁপড়া ও পায়রার গল্প (পৃ. ৬৭)',
        ],
      },
      {
        term: '৩য় প্রান্তিক',
        chapter: 'পাঠ ৪৭–৫৪: আজকের দিন, ছুটি, আমাদের দেশ, সংখ্যা শিখি, মুক্তিযুদ্ধ ও ঠিকানা',
        title: 'ছুটি কবিতা, মাছের রাজা, বাংলা সংখ্যা (১–২০), আমাদের মুক্তিযুদ্ধ ও ঠিকানা লিখন',
        pages: '৬৮–৮০',
        sessionsCount: 31,
        subLessons: [
          'পাঠ ৪৭: আজকের দিন (পৃ. ৬৮–৬৯)',
          'পাঠ ৪৮: ছুটি (পৃ. ৭০)',
          'পাঠ ৪৯: আমাদের দেশ (পৃ. ৭১–৭২)',
          'পাঠ ৫০: মাছের রাজা (পৃ. ৭৩)',
          'পাঠ ৫১: সংখ্যা শিখি (পৃ. ৭৪–৭৬)',
          'পাঠ ৫২: আমাদের মুক্তিযুদ্ধ (পৃ. ৭৭–৭৮)',
          'পাঠ ৫৩: শব্দ নিয়ে খেলা (পৃ. ৭৯)',
          'পাঠ ৫৪: আমার ঠিকানা (পৃ. ৮০)',
        ],
      },
    ],
  },
  {
    classLevel: 'প্রথম শ্রেণি',
    subject: 'English for Today',
    authorityNote: 'জাতীয় প্রাথমিক শিক্ষা একাডেমি (নেপ) ও এনসিটিবি সূচিপত্র — ২০২৬',
    scheduledWeekdays: [0, 1, 2, 3], // রবি, সোম, মঙ্গল, বুধ (৪ দিন)
    durationMinutes: 40,
    termBanners: DEFAULT_TERM_BANNERS(
      'Unit-1 & Unit-2 (Part A: aA–jJ & Numbers 1–8) [Pages 02–38]',
      'Unit-2 (Part B: kK–zZ & Numbers 9–10) & Unit-3 Classroom Instructions [Pages 39–74]',
      'Unit-4 Questions and Answers & Unit-5 Rhymes and Sounds [Pages 75–95]'
    ),
    prepDescription: COMMON_PREP_EN,
    units: [
      {
        term: '১ম প্রান্তিক',
        chapter: 'Unit-1: Greetings and Farewells (Lessons 1–6)',
        title: 'Good Morning (1–2), How Are You? (1–2), Goodbye & Two Little Blackbirds',
        pages: '২–১১',
        sessionsCount: 16,
        subLessons: [
          'Lesson 1: Good Morning (1) (p. 2)',
          'Lesson 2: Good Morning (2) (p. 4)',
          'Lesson 3: How Are You? (1) (p. 5)',
          'Lesson 4: How Are You? (2) (p. 7)',
          'Lesson 5: Goodbye (p. 8)',
          'Lesson 6: A Rhyme: Two Little Blackbirds (p. 9)',
        ],
      },
      {
        term: '১ম প্রান্তিক',
        chapter: 'Unit-2 (Part A): Alphabet and Numbers (aA–jJ, 1–8)',
        title: 'The Alphabet Song, Letters aA–jJ, Two Little Hands, Counting Cats & Numbers 1–8',
        pages: '১২–৩৮',
        sessionsCount: 28,
        subLessons: [
          'Lesson 1: The Alphabet Song (p. 12)',
          'Lesson 2: aA-bB (p. 14)',
          'Lesson 3: cC-dD (p. 17)',
          'Lesson 4: Numbers 1-2 (p. 20)',
          'Lesson 5: Two Little Hands (p. 22)',
          'Lesson 6: eE-fF (p. 23)',
          'Lesson 7: Numbers: 3-4 (p. 26)',
          'Lesson 8: Counting cats (p. 28)',
          'Lesson 9: gG-hH (p. 29)',
          'Lesson 10: Numbers 5-6 (p. 32)',
          'Lesson 11: iI-jJ (p. 34)',
          'Lesson 12: Numbers 7-8 (p. 37)',
        ],
      },
      {
        term: '২য় প্রান্তিক',
        chapter: 'Unit-2 (Part B): Alphabet and Numbers (kK–zZ, 9–10)',
        title: 'Letters kK–zZ, Numbers 9–10 and Full Review of aA–zZ',
        pages: '৩৯–৬৪',
        sessionsCount: 26,
        subLessons: [
          'Lesson 13: kK-lL (p. 39)',
          'Lesson 14: mM-nN (p. 42)',
          'Lesson 15: Numbers 9-10 (p. 45)',
          'Lesson 16: oO-pP (p. 48)',
          'Lesson 17: qQ-rR (p. 51)',
          'Lesson 18: sS-tT (p. 54)',
          'Lesson 19: uU-wW (p. 57)',
          'Lesson 20: xX-zZ (p. 60)',
          'Lesson 21: Review of aA-zZ (p. 63)',
        ],
      },
      {
        term: '২য় প্রান্তিক',
        chapter: 'Unit-3: Classroom Instructions (Lessons 1–3)',
        title: 'Classroom Instructions 1, 2 & 3 (Stand up, Sit down, Open/Close, Follow Commands)',
        pages: '৬৫–৭৪',
        sessionsCount: 20,
        subLessons: [
          'Lesson 1: Classroom Instructions 1 (p. 65)',
          'Lesson 2: Classroom Instructions 2 (p. 67)',
          'Lesson 3: Classroom Instructions 3 (p. 70)',
        ],
      },
      {
        term: '৩য় প্রান্তিক',
        chapter: 'Unit-4: Questions and Answers (Lessons 1–6)',
        title: 'Self-introduction, In the Village, In the City, At Village Home & In the Classroom',
        pages: '৭৫–৮৫',
        sessionsCount: 24,
        subLessons: [
          'Lesson 1: Self-introduction (p. 75)',
          'Lesson 2: In the Village (p. 76)',
          'Lesson 3: In the City (p. 78)',
          'Lesson 4: At Village Home (p. 80)',
          'Lesson 5: In the Classroom (p. 82)',
          'Lesson 6: Review Lesson (p. 84)',
        ],
      },
      {
        term: '৩য় প্রান্তিক',
        chapter: 'Unit-5: Rhymes and Sounds (Lessons 1–3)',
        title: 'Animal Sounds, Where Do You Live?, A Family Tree & Year Review',
        pages: '৮৬–৯৫',
        sessionsCount: 23,
        subLessons: [
          'Lesson 1: Animal Sounds (p. 86)',
          'Lesson 2: Where Do You Live? (p. 89)',
          'Lesson 3: A Family Tree (p. 92)',
        ],
      },
    ],
  },
  {
    classLevel: 'প্রথম শ্রেণি',
    subject: 'প্রাথমিক গণিত',
    authorityNote: 'জাতীয় প্রাথমিক শিক্ষা একাডেমি (নেপ) ও এনসিটিবি সূচিপত্র — ২০২৬',
    scheduledWeekdays: [0, 1, 2, 3, 4],
    durationMinutes: 40,
    termBanners: DEFAULT_TERM_BANNERS(
      'অধ্যায় ১–৫: তুলনা করি, গণনা, সংখ্যা (১–১০), যোগের ও বিয়োগের ধারণা (পৃষ্ঠা ০১–৫৩)',
      'অধ্যায় ৬–১২: সংখ্যা (১১–৪০), যোগ-বিয়োগ, স্থানীয় মান, নিজে করি ও জ্যামিতি (পৃষ্ঠা ৫৪–৮৫)',
      'অধ্যায় ১৩–১৮: প্যাটার্ন, সংখ্যা (৪১–১০০), দুই অঙ্কের যোগ-বিয়োগ, মুদ্রা ও নিজে করি (পৃষ্ঠা ৮৬–১১২)'
    ),
    prepDescription: COMMON_PREP_MATH,
    units: [
      {
        term: '১ম প্রান্তিক',
        chapter: 'অধ্যায় ১–৩: তুলনা করি, গণনা ও সংখ্যা (১ থেকে ১০)',
        title: 'বস্তুর তুলনা, গণনা এবং ১ থেকে ১০ সংখ্যা পড়া-লেখা ও শূন্যের (০) ধারণা',
        pages: '১–২৮',
        sessionsCount: 28,
        subLessons: [
          'অধ্যায় ১: তুলনা করি (পৃ. ১–৪)',
          'অধ্যায় ২: গণনা (পৃ. ৫–৮)',
          'অধ্যায় ৩: সংখ্যা (১ থেকে ১০) (পৃ. ৯–২৮)',
        ],
      },
      {
        term: '১ম প্রান্তিক',
        chapter: 'অধ্যায় ৪–৫: যোগের ধারণা ও বিয়োগের ধারণা',
        title: '১–১০ পর্যন্ত যোগের (+) ও বিয়োগের (–) ধারণা এবং কথার সমস্যা সমাধান',
        pages: '২৯–৫৩',
        sessionsCount: 28,
        subLessons: [
          'অধ্যায় ৪: যোগের ধারণা (পৃ. ২৯–৪২)',
          'অধ্যায় ৫: বিয়োগের ধারণা (পৃ. ৪৩–৫৩)',
        ],
      },
      {
        term: '২য় প্রান্তিক',
        chapter: 'অধ্যায় ৬–৮: সংখ্যা (১১–২০), যোগ ও বিয়োগ (১১ থেকে ২০)',
        title: '১১ থেকে ২০ পর্যন্ত সংখ্যা গঠন, হাতে না রেখে যোগ ও বিয়োগ অনুশীলন',
        pages: '৫৪–৬৮',
        sessionsCount: 25,
        subLessons: [
          'অধ্যায় ৬: সংখ্যা : ১১ থেকে ২০ (পৃ. ৫৪–৫৭)',
          'অধ্যায় ৭: যোগ (১১ থেকে ২০) (পৃ. ৫৮–৬৫)',
          'অধ্যায় ৮: বিয়োগ (১১ থেকে ২০) (পৃ. ৬৬–৬৮)',
        ],
      },
      {
        term: '২য় প্রান্তিক',
        chapter: 'অধ্যায় ৯–১২: সংখ্যা (২১–৪০), স্থানীয় মান, নিজে করি ও জ্যামিতি',
        title: '২১–৪০ সংখ্যা, দশক-একক স্থানীয় মান, নিজে করি ও জ্যামিতিক আকৃতি',
        pages: '৬৯–৮৫',
        sessionsCount: 32,
        subLessons: [
          'অধ্যায় ৯: সংখ্যা (২১ থেকে ৪০) (পৃ. ৬৯–৭৩)',
          'অধ্যায় ১০: স্থানীয় মান (পৃ. ৭৪–৭৮)',
          'অধ্যায় ১১: নিজে করি (পৃ. ৭৯–৮১)',
          'অধ্যায় ১২: জ্যামিতি (পৃ. ৮২–৮৫)',
        ],
      },
      {
        term: '৩য় প্রান্তিক',
        chapter: 'অধ্যায় ১৩–১৬: প্যাটার্ন, সংখ্যা (৪১–১০০), যোগ ও বিয়োগ',
        title: 'প্যাটার্ন চেনা, ৪১–১০০ সংখ্যা গণনা-লিখন এবং দুই অঙ্কের যোগ ও বিয়োগ',
        pages: '৮৬–১০৪',
        sessionsCount: 34,
        subLessons: [
          'অধ্যায় ১৩: প্যাটার্ন (পৃ. ৮৬–৯১)',
          'অধ্যায় ১৪: সংখ্যা (৪১ থেকে ১০০) (পৃ. ৯২–৯৬)',
          'অধ্যায় ১৫: যোগ (পৃ. ৯৭–১০০)',
          'অধ্যায় ১৬: বিয়োগ (পৃ. ১০১–১০৪)',
        ],
      },
      {
        term: '৩য় প্রান্তিক',
        chapter: 'অধ্যায় ১৭–১৮: বাংলাদেশী মুদ্রা ও নিজে করি',
        title: 'বাংলাদেশী মুদ্রা ও নোট পরিচিতি, হিসাব এবং নিজে করি পুনরালোচনা',
        pages: '১০৫–১১২',
        sessionsCount: 25,
        subLessons: [
          'অধ্যায় ১৭: বাংলাদেশী মুদ্রা (পৃ. ১০৫–১০৮)',
          'অধ্যায় ১৮: নিজে করি (পৃ. ১০৯–১১২)',
        ],
      },
    ],
  },
  {
    classLevel: 'প্রথম শ্রেণি',
    subject: 'সামাজিক বিজ্ঞান ও প্রাথমিক বিজ্ঞান (সমন্বিত)',
    authorityNote: 'জাতীয় প্রাথমিক শিক্ষা একাডেমি (নেপ), ময়মনসিংহ — ২০২৬',
    scheduledWeekdays: [0],
    durationMinutes: 40,
    termBanners: DEFAULT_TERM_BANNERS(
      'অধ্যায় ১–৭: আমাদের পরিবেশ, জীব ও জড়, মানবদেহ ও পরিবার',
      'অধ্যায় ৮–১৪: নিরাপত্তা, ট্রাফিক নিয়ম, পৃথিবী ও মানচিত্র পরিচিতি',
      'অধ্যায় ১৫–২০: বস্তু, টান-ধাক্কা, প্রাকৃতিক সম্পদ ও প্রযুক্তি'
    ),
    prepDescription: COMMON_PREP_GENERAL('সামাজিক ও প্রাথমিক বিজ্ঞান'),
    units: [
      { term: '১ম প্রান্তিক', chapter: 'অধ্যায় ১–৪: আমাদের পরিবেশ, জীব ও জড়, মানবদেহ', title: 'পরিবেশের উপাদান, গাছপালা-প্রাণী চেনা ও দেহের বিভিন্ন অঙ্গের নাম', pages: '১–১৮', sessionsCount: 6 },
      { term: '১ম প্রান্তিক', chapter: 'অধ্যায় ৫–৭: পরিচ্ছন্নতা, পরিবার ও বিদ্যালয়', title: 'হাত ধোয়া, পরিচ্ছন্ন থাকা ও পরিবার-বিদ্যালয়ের সদস্যদের প্রতি শ্রদ্ধা', pages: '১৯–৩২', sessionsCount: 5 },
      { term: '২য় প্রান্তিক', chapter: 'অধ্যায় ৮–১১: নিরাপত্তা, ট্রাফিক বাতি ও ভালো-মন্দ কাজ', title: 'নিরাপদ রাস্তা পারাপার, লাল-হলুদ-সবুজ বাতি ও ভালো আচরণ অনুশীলন', pages: '৩৩–৪৮', sessionsCount: 6 },
      { term: '২য় প্রান্তিক', chapter: 'অধ্যায় ১২–১৪: পৃথিবী, দিন-রাত, আবহাওয়া ও জাতীয় পরিচয়', title: 'সূর্য-চাঁদ, রোদ-বৃষ্টি, বাংলাদেশের মানচিত্র ও জাতীয় প্রতীক', pages: '৪৯–৬২', sessionsCount: 6 },
      { term: '৩য় প্রান্তিক', chapter: 'অধ্যায় ১৫–২০: বস্তু, টান ও ধাক্কা, সম্পদ ও প্রযুক্তি', title: 'কঠিন-তরল বস্তু, বল প্রয়োগ (টান-ধাক্কা), পানি সংরক্ষণ ও দৈনন্দিন প্রযুক্তি', pages: '৬৩–৮৪', sessionsCount: 11 },
    ],
  },

  // ==================== ২য় শ্রেণি ====================
  {
    classLevel: 'দ্বিতীয় শ্রেণি',
    subject: 'আমার বাংলা বই',
    authorityNote: 'জাতীয় প্রাথমিক শিক্ষা একাডেমি (নেপ) ও এনসিটিবি সূচিপত্র — ২০২৬',
    scheduledWeekdays: [0, 1, 2, 3, 4],
    durationMinutes: 40,
    termBanners: DEFAULT_TERM_BANNERS(
      'পাঠ ১–১১: আমার পরিচয় থেকে একুশের গান (পৃষ্ঠা ০১–২২)',
      'পাঠ ১২–২০: ফলাচিহ্ন শিখি থেকে বিড়াল ছানা (পৃষ্ঠা ২৩–৪২)',
      'পাঠ ২১–২৯: ছয় ঋতু থেকে বাক্য নিয়ে খেলা (পৃষ্ঠা ৪৩–৬৪)'
    ),
    prepDescription: COMMON_PREP_BN,
    units: [
      {
        term: '১ম প্রান্তিক',
        chapter: 'পাঠ ১–৬: আমার পরিচয়, স্কুল, আমার বাড়ি, ডালিমকুমার ও কঙ্কাবতী, বর্ণমালা ও ছড়া',
        title: 'পরিচয়-বিদ্যালয়, ডালিমকুমার ও কঙ্কাবতী গল্প, বর্ণমালা পুনরালোচনা ও আয় দেখে যা নাচ',
        pages: '১–১৫',
        sessionsCount: 28,
        subLessons: [
          'পাঠ ১: আমার পরিচয় (পৃ. ১)',
          'পাঠ ২: স্কুলে কেমন লাগছে (পৃ. ৩)',
          'পাঠ ৩: আমার বাড়ি আমার কাজ (পৃ. ৬)',
          'পাঠ ৪: ডালিমকুমার ও কঙ্কাবতী (পৃ. ৭)',
          'পাঠ ৫: আবার পড়ি বর্ণমালা (পৃ. ১২)',
          'পাঠ ৬: আয় দেখে যা নাচ (পৃ. ১৫)',
        ],
      },
      {
        term: '১ম প্রান্তিক',
        chapter: 'পাঠ ৭–১১: কারচিহ্ন, সিংহ আর ইঁদুরের গল্প, যুক্তবর্ণ শিখি ও একুশের গান',
        title: 'কারচিহ্ন দিয়ে শব্দ গঠন, সিংহ আর ইঁদুরের গল্প, দেখে বুঝে কাজ করি, যুক্তবর্ণ ও একুশের গান',
        pages: '১৬–২২',
        sessionsCount: 28,
        subLessons: [
          'পাঠ ৭: কারচিহ্ন দিয়ে শব্দ বানাই (পৃ. ১৬)',
          'পাঠ ৮: সিংহ আর ইঁদুরের গল্প (পৃ. ১৮)',
          'পাঠ ৯: দেখে বুঝে কাজ করি (পৃ. ২০)',
          'পাঠ ১০: যুক্তবর্ণ শিখি (পৃ. ২১)',
          'পাঠ ১১: একুশের গান (পৃ. ২২)',
        ],
      },
      {
        term: '২য় প্রান্তিক',
        chapter: 'পাঠ ১২–১৬: ফলাচিহ্ন শিখি, রেফ চিনি, নানা রকম লেখা, কাজের আনন্দ ও বাক্য লিখি',
        title: 'ফলাচিহ্ন (য/র/ব/ল/ম-ফলা) ও রেফ, নানা রকম লেখা, কাজের আনন্দ কবিতা ও বাক্য লিখন',
        pages: '২৩–৩৩',
        sessionsCount: 28,
        subLessons: [
          'পাঠ ১২: ফলাচিহ্ন শিখি (পৃ. ২৩)',
          'পাঠ ১৩: রেফ চিনি (পৃ. ২৭)',
          'পাঠ ১৪: নানা রকম লেখা (পৃ. ২৮)',
          'পাঠ ১৫: কাজের আনন্দ (পৃ. ৩০)',
          'পাঠ ১৬: বাক্য লিখি (পৃ. ৩৩)',
        ],
      },
      {
        term: '২য় প্রান্তিক',
        chapter: 'পাঠ ১৭–২০: রাজুর আঁকা ছবি, গ্রাম ও শহর, প্রজাপতি ও বিড়াল ছানা',
        title: 'ছবি দেখে গল্প ও বর্ণনা, গ্রাম ও শহরের জীবন, প্রজাপতি কবিতা ও বিড়াল ছানা',
        pages: '৩৪–৪২',
        sessionsCount: 29,
        subLessons: [
          'পাঠ ১৭: রাজুর আঁকা ছবি (পৃ. ৩৪)',
          'পাঠ ১৮: গ্রাম ও শহর (পৃ. ৩৫)',
          'পাঠ ১৯: প্রজাপতি (পৃ. ৩৮)',
          'পাঠ ২০: বিড়াল ছানা (পৃ. ৪০)',
        ],
      },
      {
        term: '৩য় প্রান্তিক',
        chapter: 'পাঠ ২১–২৪: ছয় ঋতু, নববর্ষ, আমাদের ছোটো নদী ও নিজের মতো লিখি',
        title: 'বাংলার ছয় ঋতু, পহেলা বৈশাখ নববর্ষ, রবীন্দ্রনাথের আমাদের ছোটো নদী ও সৃজনশীল লিখন',
        pages: '৪৩–৫৩',
        sessionsCount: 29,
        subLessons: [
          'পাঠ ২১: ছয় ঋতু (পৃ. ৪৩)',
          'পাঠ ২২: নববর্ষ (পৃ. ৪৮)',
          'পাঠ ২৩: আমাদের ছোটো নদী (পৃ. ৫০)',
          'পাঠ ২৪: নিজের মতো লিখি (পৃ. ৫২)',
        ],
      },
      {
        term: '৩য় প্রান্তিক',
        chapter: 'পাঠ ২৫–২৯: সবাই মিলে কাজ করি, মুক্তিসেনা, দুখু মিয়ার জীবন, স্কুলের মাঠে ও বাক্য নিয়ে খেলা',
        title: 'দলীয় সহযোগিতা, মুক্তিযুদ্ধের মুক্তিসেনা, কাজী নজরুলের শৈশব, স্কুলের মাঠ ও বাক্য গঠন',
        pages: '৫৪–৬৪',
        sessionsCount: 30,
        subLessons: [
          'পাঠ ২৫: সবাই মিলে কাজ করি (পৃ. ৫৪)',
          'পাঠ ২৬: মুক্তিসেনা (পৃ. ৫৬)',
          'পাঠ ২৭: দুখু মিয়ার জীবন (পৃ. ৫৮)',
          'পাঠ ২৮: স্কুলের মাঠে (পৃ. ৬০)',
          'পাঠ ২৯: বাক্য নিয়ে খেলা (পৃ. ৬২)',
        ],
      },
    ],
  },
  {
    classLevel: 'দ্বিতীয় শ্রেণি',
    subject: 'English for Today',
    authorityNote: 'জাতীয় প্রাথমিক শিক্ষা একাডেমি (নেপ) ও এনসিটিবি সূচিপত্র — ২০২৬',
    scheduledWeekdays: [0, 1, 2, 3], // রবি, সোম, মঙ্গল, বুধ (৪ দিন)
    durationMinutes: 40,
    termBanners: DEFAULT_TERM_BANNERS(
      'Units 1–3: Greetings, The Alphabet, Words & Numbers (1–30), Commands & Requests [Pages 01–35]',
      'Units 4–7: Asking/Answering Questions, Days of The Week, Sounds & Colours/Shapes [Pages 36–74]',
      'Units 8–10: My Family, friends and I, Animals and Birds, Story Time [Pages 75–98]'
    ),
    prepDescription: COMMON_PREP_EN,
    units: [
      {
        term: '১ম প্রান্তিক',
        chapter: 'Unit-1 & Unit-2: Greetings, Alphabet, Words & Numbers (1–30)',
        title: 'Greetings, Introductions, Farewells, Words aA–zZ, Rhyme & Numbers 1–30',
        pages: '১–৩০',
        sessionsCount: 30,
        subLessons: [
          'Unit 1 Lesson 1–3: Greetings, Introductions & Farewells (p. 1–5)',
          'Unit 2 Lesson 1–4: Words aA–jJ & Numbers 1–10 (p. 6–15)',
          'Unit 2 Lesson 5–7: Rhyme Little Seed, Words kK–oO & Numbers 11–15 (p. 16–20)',
          'Unit 2 Lesson 8–10: Words pP–zZ & Numbers 16–20 (p. 21–27)',
          'Unit 2 Lesson 11–13: Eating Vegetables & Numbers 21–30 (p. 28–30)',
        ],
      },
      {
        term: '১ম প্রান্তিক',
        chapter: 'Unit-3: Commands, Instructions, and Requests',
        title: 'Classroom Commands, Following Instructions & Making Polite Requests',
        pages: '৩১–৩৫',
        sessionsCount: 14,
        subLessons: [
          'Unit 3 Lesson 1: Classroom commands (p. 31)',
          'Unit 3 Lesson 2: Instructions (p. 33)',
          'Unit 3 Lesson 3: Making requests (p. 35)',
        ],
      },
      {
        term: '২য় প্রান্তিক',
        chapter: 'Unit-4 & Unit-5: Asking/Answering Questions & Days of The Week',
        title: 'Good and Bad Habits, Likes/Dislikes, Days of Week & Rima and the Seed',
        pages: '৩৬–৫৪',
        sessionsCount: 24,
        subLessons: [
          'Unit 4 Lesson 1–5: Good & bad habits, What do you like?, Living place (p. 36–41)',
          'Unit 5 Lesson 1–3: Days, Seven days in a week & What day is today? (p. 42–47)',
          'Unit 5 Lesson 4–6: Rima and the seed, How does a plant grow?, Two little birds (p. 48–54)',
        ],
      },
      {
        term: '২য় প্রান্তিক',
        chapter: 'Unit-6 & Unit-7: Play with Sounds & Colours, Shapes, and Signs',
        title: 'Initial & Final Sounds, Colours, Rainbow, Shapes, Sizes & Road Signs',
        pages: '৫৫–৭৪',
        sessionsCount: 22,
        subLessons: [
          'Unit 6 Lesson 1–4: Say the initial & final sounds (p. 55–62)',
          'Unit 7 Lesson 1–2: Colours & Rainbow (p. 63–66)',
          'Unit 7 Lesson 3–6: Shapes, sizes & Road signs (p. 67–74)',
        ],
      },
      {
        term: '৩য় প্রান্তিক',
        chapter: 'Unit-8: My Family, friends and I',
        title: 'Myself, My mother, My father, My brother & A rhyme — Family',
        pages: '৭৫–৮৩',
        sessionsCount: 16,
        subLessons: [
          'Unit 8 Lesson 1: Myself (p. 75)',
          'Unit 8 Lesson 2: My mother (p. 77)',
          'Unit 8 Lesson 3: My father (p. 79)',
          'Unit 8 Lesson 4–5: My brother & A rhyme — Family (p. 81–83)',
        ],
      },
      {
        term: '৩য় প্রান্তিক',
        chapter: 'Unit-9 & Unit-10: Animals and Birds & Story Time',
        title: 'Living Places, Food, Domestic Animals/Birds, The Crow and the Jar & The Boys and the Frog',
        pages: '৮৪–৯৮',
        sessionsCount: 31,
        subLessons: [
          'Unit 9 Lesson 1–4: Living places, food, Domestic animals/birds & A rhyme (p. 84–92)',
          'Unit 10 Lesson 1: The crow and the jar (p. 93)',
          'Unit 10 Lesson 2: The boys and the frog (p. 96)',
        ],
      },
    ],
  },
  {
    classLevel: 'দ্বিতীয় শ্রেণি',
    subject: 'প্রাথমিক গণিত',
    authorityNote: 'জাতীয় প্রাথমিক শিক্ষা একাডেমি (নেপ) ও এনসিটিবি সূচিপত্র — ২০২৬',
    scheduledWeekdays: [0, 1, 2, 3, 4],
    durationMinutes: 40,
    termBanners: DEFAULT_TERM_BANNERS(
      'অধ্যায় ১–২ (অংশ ১): সংখ্যা ও স্থানীয় মান, যোগ (১), বিয়োগ (১) ও গাণিতিক সম্পর্ক (পৃষ্ঠা ০১–৫৪)',
      'অধ্যায় ২ (অংশ ২)–অধ্যায় ৩: যোগ (২), বিয়োগ (২), সমস্যা সমাধান ও গুণের ধারণা (পৃষ্ঠা ৫৫–১০১)',
      'অধ্যায় ৪–৭: জ্যামিতিক আকৃতি ও প্যাটার্ন, পরিমাপ, বাংলাদেশী মুদ্রা ও উপাত্ত (পৃষ্ঠা ১০২–১৩০)'
    ),
    prepDescription: COMMON_PREP_MATH,
    units: [
      {
        term: '১ম প্রান্তিক',
        chapter: 'অধ্যায় ১: সংখ্যা ও স্থানীয় মান (২১ থেকে ১০০)',
        title: 'সংখ্যা পড়া ও কথায় লেখা, গণনা, তুলনা, স্থানীয় মান, জোড়-বিজোড়, প্যাটার্ন ও ক্রমবাচক সংখ্যা',
        pages: '১–৩৯',
        sessionsCount: 34,
        subLessons: [
          'সংখ্যা পড়ি ও কথায় লিখি (২১ থেকে ১০০) (পৃ. ১–৭)',
          'গণনা ও সংখ্যার তুলনা (পৃ. ৮–১৬)',
          'স্থানীয় মান ও তুলনা (স্থানীয় মানের সাহায্যে) (পৃ. ১৭–২৪)',
          'জোড়-বিজোড় সংখ্যা ও সংখ্যা প্যাটার্ন (পৃ. ২৫–৩৩)',
          'ক্রমবাচক সংখ্যা (পৃ. ৩৪–৩৯)',
        ],
      },
      {
        term: '১ম প্রান্তিক',
        chapter: 'অধ্যায় ২ (অংশ ১): যোগ (১), বিয়োগ (১) ও গাণিতিক সম্পর্ক',
        title: 'হাতে না রেখে ও হাতে রেখে প্রাথমিক যোগ (১), বিয়োগ (১) এবং যোগ-বিয়োগের সম্পর্ক',
        pages: '৪০–৫৪',
        sessionsCount: 22,
        subLessons: [
          'যোগ (১) (পৃ. ৪০–৪৫)',
          'বিয়োগ (১) (পৃ. ৪৬–৫২)',
          'গাণিতিক সম্পর্ক (যোগ ও বিয়োগ) (পৃ. ৫৩–৫৪)',
        ],
      },
      {
        term: '২য় প্রান্তিক',
        chapter: 'অধ্যায় ২ (অংশ ২): যোগ (২), বিয়োগ (২) ও কথার সমস্যা',
        title: 'বড় সংখ্যার হাতে রেখে যোগ (২), ধার নিয়ে বিয়োগ (২) এবং যোগ-বিয়োগ সংক্রান্ত সমস্যা',
        pages: '৫৫–৭২',
        sessionsCount: 26,
        subLessons: [
          'যোগ (২) (পৃ. ৫৫–৬৩)',
          'বিয়োগ (২) (পৃ. ৬৪–৬৮)',
          'যোগ ও বিয়োগ সংক্রান্ত সমস্যা (পৃ. ৬৯–৭২)',
        ],
      },
      {
        term: '২য় প্রান্তিক',
        chapter: 'অধ্যায় ৩: গুণ — গুণের ধারণা ও নামতা',
        title: 'বারবার যোগ থেকে গুণের ধারণা ও ১ থেকে ১০ পর্যন্ত গুণের নামতা গঠন ও প্রয়োগ',
        pages: '৭৩–১০১',
        sessionsCount: 31,
        subLessons: [
          'গুণের ধারণা: একই সংখ্যার পুনঃপুন যোগ ও গুণ চিহ্ন (×) (পৃ. ৭৩–৮৫)',
          'গুণের নামতা (১ থেকে ১০) গঠন ও অনুশীলন (পৃ. ৮৬–১০১)',
        ],
      },
      {
        term: '৩য় প্রান্তিক',
        chapter: 'অধ্যায় ৪–৫: জ্যামিতিক আকৃতি ও প্যাটার্ন এবং পরিমাপ',
        title: 'ত্রিভুজ-চতুর্ভুজ-বৃত্ত আকৃতি ও প্যাটার্ন; দৈর্ঘ্য, ওজন, তরলের আয়তন ও সময় পরিমাপ',
        pages: '১০২–১২০',
        sessionsCount: 34,
        subLessons: [
          'অধ্যায় ৪: জ্যামিতিক আকৃতি (পৃ. ১০২–১০৪)',
          'অধ্যায় ৪: প্যাটার্ন (পৃ. ১০৫–১০৬)',
          'অধ্যায় ৫: দৈর্ঘ্য পরিমাপ (পৃ. ১০৭–১১০)',
          'অধ্যায় ৫: ওজন পরিমাপ ও তরলের আয়তন পরিমাপ (পৃ. ১১১–১১৬)',
          'অধ্যায় ৫: সময় পরিমাপ (পৃ. ১১৭–১২০)',
        ],
      },
      {
        term: '৩য় প্রান্তিক',
        chapter: 'অধ্যায় ৬–৭: মুদ্রা (বাংলাদেশী মুদ্রা) ও উপাত্ত',
        title: 'বাংলাদেশী মুদ্রা ও নোটের হিসাব এবং উপাত্ত সংগ্রহ ও সাজানো',
        pages: '১২১–১৩০',
        sessionsCount: 25,
        subLessons: [
          'অধ্যায় ৬: বাংলাদেশী মুদ্রা (পৃ. ১২১–১২৪)',
          'অধ্যায় ৭: উপাত্ত সংগ্রহ এবং সাজানো (পৃ. ১২৫–১৩০)',
        ],
      },
    ],
  },
  {
    classLevel: 'দ্বিতীয় শ্রেণি',
    subject: 'সামাজিক বিজ্ঞান ও প্রাথমিক বিজ্ঞান (সমন্বিত)',
    authorityNote: 'জাতীয় প্রাথমিক শিক্ষা একাডেমি (নেপ), ময়মনসিংহ — ২০২৬',
    scheduledWeekdays: [0],
    durationMinutes: 40,
    termBanners: DEFAULT_TERM_BANNERS(
      'অধ্যায় ১–৮: জীববৈচিত্র্য, খাদ্য ও পুষ্টি, পরিবার ও প্রতিবেশী',
      'অধ্যায় ৯–১৬: প্রাকৃতিক পরিবেশ, পানি, বায়ু, আবহাওয়া ও সামাজিক সম্প্রীতি',
      'অধ্যায় ১৭–২৩: বিদ্যুৎ-জ্বালানি সাশ্রয়, দুর্যোগ সচেতনতা ও প্রযুক্তি'
    ),
    prepDescription: COMMON_PREP_GENERAL('সামাজিক ও প্রাথমিক বিজ্ঞান'),
    units: [
      { term: '১ম প্রান্তিক', chapter: 'অধ্যায় ১–৮: উদ্ভিদ-প্রাণী, সুষম খাদ্য ও সামাজিক সম্পর্ক', title: 'পরিবেশের বিভিন্ন জীব, সুস্থ থাকার খাদ্য ও প্রতিবেশীর সাথে সুসম্পর্ক', pages: '১–৩০', sessionsCount: 11 },
      { term: '২য় প্রান্তিক', chapter: 'অধ্যায় ৯–১৬: পানি, বায়ু, আবহাওয়া ও ঐতিহ্য', title: 'নিরাপদ পানি, বায়ুর ব্যবহার, বাংলাদেশের ঋতু ও জাতীয় উৎসব', pages: '৩১–৬০', sessionsCount: 12 },
      { term: '৩য় প্রান্তিক', chapter: 'অধ্যায় ১৭–২৩: সম্পদ রক্ষা, নিরাপত্তা ও প্রযুক্তি', title: 'বন্যাদুর্গতের সহায়তা, ট্রাফিক ও যোগাযোগ প্রযুক্তির ব্যবহার', pages: '৬১–৮৮', sessionsCount: 11 },
    ],
  },

  // ==================== ৩য় শ্রেণি ====================
  {
    classLevel: 'তৃতীয় শ্রেণি',
    subject: 'আমার বাংলা বই',
    authorityNote: 'জাতীয় প্রাথমিক শিক্ষা একাডেমি (নেপ) ও এনসিটিবি সূচিপত্র — ২০২৬',
    scheduledWeekdays: [0, 1, 2, 3, 4],
    durationMinutes: 40,
    termBanners: DEFAULT_TERM_BANNERS(
      'পাঠ ১–১০: আমাদের কথা থেকে বাক্য পড়ি ও লিখি (পৃষ্ঠা ০১–৩১)',
      'পাঠ ১১–১৯: আনন্দের দিন থেকে আজিকার শিশু (পৃষ্ঠা ৩২–৬৮)',
      'পাঠ ২০–২৯ ও শব্দ ভাণ্ডার: ঢাকাই মসলিন থেকে প্রতিযোগিতায় নাম লিখি (পৃষ্ঠা ৬৯–১০০)'
    ),
    prepDescription: COMMON_PREP_BN,
    units: [
      {
        term: '১ম প্রান্তিক',
        chapter: 'পাঠ ১–৫: আমাদের কথা, পরিবার ও প্রতিবেশী, ময়লার বাকসো, কারচিহ্ন ও ফলাচিহ্ন',
        title: 'পরিচ্ছন্নতা, ময়লার বাকসো ব্যবহার এবং কারচিহ্ন ও ফলাচিহ্ন পুনরালোচনা',
        pages: '১–১৮',
        sessionsCount: 25,
        subLessons: [
          'পাঠ ১: আমাদের কথা (পৃ. ১)',
          'পাঠ ২: আমাদের পরিবার ও আমাদের প্রতিবেশী (পৃ. ৩)',
          'পাঠ ৩: ময়লার বাকসো (পৃ. ৬)',
          'পাঠ ৪: আবার পড়ি কারচিহ্ন (পৃ. ১২)',
          'পাঠ ৫: আবার পড়ি ফলাচিহ্ন (পৃ. ১৫)',
        ],
      },
      {
        term: '১ম প্রান্তিক',
        chapter: 'পাঠ ৬–১০: দেখে বুঝে কাজ করি, ঘাসফড়িং-পিঁপড়া, আমি হব, ব্যাঙের সাজা ও বাক্য পড়ি-লিখি',
        title: 'কর্মঠ পিঁপড়ার গল্প, কাজী নজরুলের আমি হব কবিতা, ব্যাঙের সাজা ও বাক্য অনুশীলন',
        pages: '১৯–৩১',
        sessionsCount: 31,
        subLessons: [
          'পাঠ ৬: দেখে বুঝে কাজ করি (পৃ. ১৯)',
          'পাঠ ৭: ঘাসফড়িং আর পিঁপড়ার গল্প (পৃ. ২০)',
          'পাঠ ৮: আমি হব (পৃ. ২৩)',
          'পাঠ ৯: ব্যাঙের সাজা (পৃ. ২৬)',
          'পাঠ ১০: বাক্য পড়ি ও লিখি (পৃ. ৩১)',
        ],
      },
      {
        term: '২য় প্রান্তিক',
        chapter: 'পাঠ ১১–১৫: আনন্দের দিন, বালুচরে একদিন, আমাদের গ্রাম, নদীর দেশ ও হার-জিতের গল্প',
        title: 'উৎসবের আনন্দ, বালুচরে একদিন, বন্দে আলী মিয়ার আমাদের গ্রাম, নদীর দেশ ও হার-জিতের গল্প',
        pages: '৩২–৫৪',
        sessionsCount: 30,
        subLessons: [
          'পাঠ ১১: আনন্দের দিন (পৃ. ৩২)',
          'পাঠ ১২: বালুচরে একদিন (পৃ. ৩৭)',
          'পাঠ ১৩: আমাদের গ্রাম (পৃ. ৪২)',
          'পাঠ ১৪: নদীর দেশ (পৃ. ৪৫)',
          'পাঠ ১৫: হার-জিতের গল্প (পৃ. ৪৯)',
        ],
      },
      {
        term: '২য় প্রান্তিক',
        chapter: 'পাঠ ১৬–১৯: হাসি, আমাদের উৎসব, রাষ্ট্রভাষা বাংলা চাই ও আজিকার শিশু',
        title: 'হাসি কবিতা, আমাদের উৎসব, একুশের ভাষা আন্দোলন ও আজিকার শিশু কবিতা',
        pages: '৫৫–৬৮',
        sessionsCount: 27,
        subLessons: [
          'পাঠ ১৬: হাসি (পৃ. ৫৫)',
          'পাঠ ১৭: আমাদের উৎসব (পৃ. ৫৮)',
          'পাঠ ১৮: রাষ্ট্রভাষা বাংলা চাই (পৃ. ৬২)',
          'পাঠ ১৯: আজিকার শিশু (পৃ. ৬৫)',
        ],
      },
      {
        term: '৩য় প্রান্তিক',
        chapter: 'পাঠ ২০–২৪: ঢাকাই মসলিন, হজরত আবু বকর (রা), আমার পণ, মানব জয়ের গল্প ও তালগাছ',
        title: 'ঐতিহ্যবাহী মসলিন, মহাপুরুষ জীবনী, আমার পণ, মানব জয়ের গল্প ও রবীন্দ্রনাথের তালগাছ',
        pages: '৬৯–৮৫',
        sessionsCount: 30,
        subLessons: [
          'পাঠ ২০: ঢাকাই মসলিন (পৃ. ৬৯)',
          'পাঠ ২১: হজরত আবু বকর (রা) (পৃ. ৭২)',
          'পাঠ ২২: আমার পণ (পৃ. ৭৬)',
          'পাঠ ২৩: মানব জয়ের গল্প (পৃ. ৮০)',
          'পাঠ ২৪: তালগাছ (পৃ. ৮৩)',
        ],
      },
      {
        term: '৩য় প্রান্তিক',
        chapter: 'পাঠ ২৫–২৯ ও শব্দ ভাণ্ডার: রবীন্দ্রনাথের ছেলেবেলা, আদর্শ ছেলে, রাজারবাগ ও ফরম পূরণ',
        title: 'রবীন্দ্রনাথের ছেলেবেলা, আদর্শ ছেলে, মুক্তিযুদ্ধে রাজারবাগ, ফরম পূরণ ও শব্দ ভাণ্ডার',
        pages: '৮৬–১০০',
        sessionsCount: 29,
        subLessons: [
          'পাঠ ২৫: রবীন্দ্রনাথ ঠাকুরের ছেলেবেলা (পৃ. ৮৬)',
          'পাঠ ২৬: আদর্শ ছেলে (পৃ. ৮৯)',
          'পাঠ ২৭: মুক্তিযুদ্ধে রাজারবাগ (পৃ. ৯২)',
          'পাঠ ২৮: নিজের মতো লিখি (পৃ. ৯৫)',
          'পাঠ ২৯: প্রতিযোগিতায় নাম লিখি ও শব্দ ভাণ্ডার (পৃ. ৯৭–১০০)',
        ],
      },
    ],
  },
  {
    classLevel: 'তৃতীয় শ্রেণি',
    subject: 'English for Today',
    authorityNote: 'জাতীয় প্রাথমিক শিক্ষা একাডেমি (নেপ) ও এনসিটিবি সূচিপত্র — ২০২৬',
    scheduledWeekdays: [0, 1, 2, 3, 4],
    durationMinutes: 40,
    termBanners: DEFAULT_TERM_BANNERS(
      'Unit-1 & Unit-2: Greetings, Introductions, Family, Friends & Numbers 1–70 (Pages 01–33)',
      'Unit-3 to Unit-5: Commands/Requests, Sounds & Numbers 71–100, Their Days (Pages 34–82)',
      'Unit-6 to Unit-8: Cleanliness, Save Our Water & Facts and Fables (Pages 83–118)'
    ),
    prepDescription: COMMON_PREP_EN,
    units: [
      {
        term: '১ম প্রান্তিক',
        chapter: 'Unit-1: Greetings, Farewells, Introductions and Numbers',
        title: 'Hello, Talking about myself, Goodbye, Introducing someone & Numbers 1–30 / 11–20 in words',
        pages: '১–২০',
        sessionsCount: 28,
        subLessons: [
          'Unit 1 Lesson 1–3: Hello, Talking about myself & Greetings (p. 1–7)',
          'Unit 1 Lesson 4–6: Goodbye 1–2 & Numbers 1–30 (p. 8–14)',
          'Unit 1 Lesson 7–9: Introducing myself/someone & Numbers 11–20 in words (p. 15–20)',
        ],
      },
      {
        term: '১ম প্রান্তিক',
        chapter: 'Unit-2: My Friends, Family and Numbers',
        title: 'Talking with friends, My family, Happy House Rhyme & Numbers 31–70',
        pages: '২১–৩৩',
        sessionsCount: 28,
        subLessons: [
          'Unit 2 Lesson 1–2: Talking with friends & Numbers 31–50 (p. 21–25)',
          'Unit 2 Lesson 3–4: My family & Rhyme: It\'s a Happy House (p. 26–28)',
          'Unit 2 Lesson 5–6: My friend & Numbers 51–70 (p. 29–33)',
        ],
      },
      {
        term: '২য় প্রান্তিক',
        chapter: 'Unit-3 & Unit-4: Commands, Requests, Sounds & Ordinal Numbers',
        title: 'Commands & Requests, Vowel Middle Sounds (/æ/, /e/, /ɪ/, /i:/, /ɑ:/, /ʌ/), 71–100 & Ordinals',
        pages: '৩৪–৬৪',
        sessionsCount: 30,
        subLessons: [
          'Unit 3 Lesson 1–3: Simple commands, Following instructions & Rhyme Hello Hello (p. 34–41)',
          'Unit 3 Lesson 4–6: Giving instructions, Making requests & Numbers 71–90 (p. 42–47)',
          'Unit 4 Lesson 1–3: Middle sounds /æ/-/e/, /ɪ/-/i:/ & Row Your Boat (p. 48–55)',
          'Unit 4 Lesson 4–6: Middle sounds /ɑ:/-/ʌ/, Numbers 91–100 & Ordinal numbers (p. 56–64)',
        ],
      },
      {
        term: '২য় প্রান্তিক',
        chapter: 'Unit-5: Their Days',
        title: 'Joyful school time 1–2, Osman\'s village life, Oyshi\'s city life & Rain Rain Go Away',
        pages: '৬৫–৮২',
        sessionsCount: 27,
        subLessons: [
          'Unit 5 Lesson 1–2: Joyful school time 1 & 2 (p. 65–71)',
          'Unit 5 Lesson 3: Osman\'s village life (p. 72)',
          'Unit 5 Lesson 4–5: Oyshi\'s city life & Rhyme: Rain Rain Go Away (p. 76–82)',
        ],
      },
      {
        term: '৩য় প্রান্তিক',
        chapter: 'Unit-6 & Unit-7: Cleanliness & Save Our Water',
        title: 'Good habits, Hand washing steps, Water pollution, Uses of water, Saving water & Sing a Rainbow',
        pages: '৮৩–১০৮',
        sessionsCount: 32,
        subLessons: [
          'Unit 6 Lesson 1–3: Good habits, Steps of washing hands & When to wash hands (p. 83–96)',
          'Unit 7 Lesson 1–2: Water pollution & Uses of water (p. 97–103)',
          'Unit 7 Lesson 3–4: Saving water & Rhyme: Sing a Rainbow (p. 104–108)',
        ],
      },
      {
        term: '৩য় প্রান্তিক',
        chapter: 'Unit-8: Facts and Fables',
        title: 'The Ant and the Grasshopper & Enjoying a hill festival',
        pages: '১০৯–১১৮',
        sessionsCount: 27,
        subLessons: [
          'Unit 8 Lesson 1: The Ant and the Grasshopper (p. 109–114)',
          'Unit 8 Lesson 2: Enjoying a hill festival (p. 115–118)',
        ],
      },
    ],
  },
  {
    classLevel: 'তৃতীয় শ্রেণি',
    subject: 'প্রাথমিক গণিত',
    authorityNote: 'জাতীয় প্রাথমিক শিক্ষা একাডেমি (নেপ) ও এনসিটিবি সূচিপত্র — ২০২৬',
    scheduledWeekdays: [0, 1, 2, 3, 4],
    durationMinutes: 40,
    termBanners: DEFAULT_TERM_BANNERS(
      'অধ্যায় ১–৪: সংখ্যা, যোগ, বিয়োগ ও যোগ-বিয়োগের সম্পর্ক (পৃষ্ঠা ০১–৪১)',
      'অধ্যায় ৫–৮: গুণ, ভাগ, গুণ-ভাগের সম্পর্ক ও চার প্রক্রিয়া সমস্যা (পৃষ্ঠা ৪২–৯০)',
      'অধ্যায় ৯–১৩: ভগ্নাংশ, বাংলাদেশী মুদ্রা, পরিমাপ, জ্যামিতি ও উপাত্ত (পৃষ্ঠা ৯১–১৫৬)'
    ),
    prepDescription: COMMON_PREP_MATH,
    units: [
      {
        term: '১ম প্রান্তিক',
        chapter: 'অধ্যায় ১–২: সংখ্যা ও যোগ',
        title: 'হাজার ও অযুত স্থানীয় মান, সংখ্যা তুলনা এবং হাতে রেখে চার অঙ্কের যোগ',
        pages: '১–৩০',
        sessionsCount: 28,
        subLessons: [
          'অধ্যায় ১: সংখ্যা (পৃ. ১–২০)',
          'অধ্যায় ২: যোগ (পৃ. ২১–৩০)',
        ],
      },
      {
        term: '১ম প্রান্তিক',
        chapter: 'অধ্যায় ৩–৪: বিয়োগ ও যোগ ও বিয়োগের সম্পর্ক',
        title: 'ধার নিয়ে বিয়োগ, যোগ-বিয়োগের বিপরীত সম্পর্ক ও খালি ঘর পূরণ',
        pages: '৩১–৪১',
        sessionsCount: 28,
        subLessons: [
          'অধ্যায় ৩: বিয়োগ (পৃ. ৩১–৩৬)',
          'অধ্যায় ৪: যোগ ও বিয়োগের সম্পর্ক (পৃ. ৩৭–৪১)',
        ],
      },
      {
        term: '২য় প্রান্তিক',
        chapter: 'অধ্যায় ৫–৬: গুণ ও ভাগ',
        title: 'দুই ও তিন অঙ্কের গুণ এবং ভাগশেষসহ ভাগ প্রক্রিয়া ও কথার অঙ্ক',
        pages: '৪২–৭৭',
        sessionsCount: 34,
        subLessons: [
          'অধ্যায় ৫: গুণ (পৃ. ৪২–৬২)',
          'অধ্যায় ৬: ভাগ (পৃ. ৬৩–৭৭)',
        ],
      },
      {
        term: '২য় প্রান্তিক',
        chapter: 'অধ্যায় ৭–৮: গুণ ও ভাগের সম্পর্ক এবং চার প্রক্রিয়া সংক্রান্ত সমস্যা',
        title: 'গুণ ও ভাগের বিপরীত সম্পর্ক এবং যোগ, বিয়োগ, গুণ ও ভাগ সংক্রান্ত মিশ্র সমস্যা',
        pages: '৭৮–৯০',
        sessionsCount: 23,
        subLessons: [
          'অধ্যায় ৭: গুণ ও ভাগের সম্পর্ক (পৃ. ৭৮–৮৩)',
          'অধ্যায় ৮: যোগ, বিয়োগ, গুণ ও ভাগসংক্রান্ত সমস্যা (পৃ. ৮৪–৯০)',
        ],
      },
      {
        term: '৩য় প্রান্তিক',
        chapter: 'অধ্যায় ৯–১০: ভগ্নাংশ ও বাংলাদেশী মুদ্রা',
        title: 'ভগ্নাংশের ধারণা, সমহর ভগ্নাংশের যোগ-বিয়োগ এবং বাংলাদেশী মুদ্রা ও টাকার হিসাব',
        pages: '৯১–১১৭',
        sessionsCount: 28,
        subLessons: [
          'অধ্যায় ৯: ভগ্নাংশ (পৃ. ৯১–১০৬)',
          'অধ্যায় ১০: বাংলাদেশী মুদ্রা (পৃ. ১০৭–১১৭)',
        ],
      },
      {
        term: '৩য় প্রান্তিক',
        chapter: 'অধ্যায় ১১–১৩: পরিমাপ, জ্যামিতি ও উপাত্ত সংগ্রহ ও বিন্যস্তকরণ',
        title: 'দৈর্ঘ্য-ওজন-সময় পরিমাপ, বিন্দু-রেখা-কোণ-ত্রিভুজ-চতুর্ভুজ এবং ট্যালি ও উপাত্ত',
        pages: '১১৮–১৫৬',
        sessionsCount: 31,
        subLessons: [
          'অধ্যায় ১১: পরিমাপ (পৃ. ১১৮–১৩২)',
          'অধ্যায় ১২: জ্যামিতি (পৃ. ১৩৩–১৪৮)',
          'অধ্যায় ১৩: উপাত্ত সংগ্রহ ও বিন্যস্তকরণ (পৃ. ১৪৯–১৫৬)',
        ],
      },
    ],
  },
  {
    classLevel: 'তৃতীয় শ্রেণি',
    subject: 'প্রাথমিক বিজ্ঞান',
    authorityNote: 'জাতীয় প্রাথমিক শিক্ষা একাডেমি (নেপ) ও এনসিটিবি সূচিপত্র — ২০২৬',
    scheduledWeekdays: [0, 1, 2, 3], // ৪ দিন
    durationMinutes: 40,
    termBanners: DEFAULT_TERM_BANNERS(
      'অধ্যায় ১–৪: উদ্ভিদ ও প্রাণী পরিচিতি, সুস্বাস্থ্যের জন্য খাদ্য ও পদার্থ (পৃষ্ঠা ০১–৫৮)',
      'অধ্যায় ৫–৮: শক্তি, বস্তুর উপর বলের প্রভাব, পানি ও মাটি (পৃষ্ঠা ৫৯–১১০)',
      'অধ্যায় ৯–১১ ও শব্দকোষ: জীবনের জন্য সূর্য, প্রযুক্তি ও তথ্য-যোগাযোগ (পৃষ্ঠা ১১১–১৪৭)'
    ),
    prepDescription: COMMON_PREP_GENERAL('প্রাথমিক বিজ্ঞান'),
    units: [
      {
        term: '১ম প্রান্তিক',
        chapter: 'অধ্যায় ১–২: উদ্ভিদ পরিচিতি ও প্রাণী পরিচিতি',
        title: 'উদ্ভিদের শ্রেণিবিন্যাস, মেরুদণ্ডী ও অমেরুদণ্ডী প্রাণীর বৈশিষ্ট্য',
        pages: '১–২২',
        sessionsCount: 16,
        subLessons: [
          'অধ্যায় ১: উদ্ভিদ পরিচিতি (পৃ. ১–১০)',
          'অধ্যায় ২: প্রাণী পরিচিতি (পৃ. ১১–২২)',
        ],
      },
      {
        term: '১ম প্রান্তিক',
        chapter: 'অধ্যায় ৩–৪: সুস্বাস্থ্যের জন্য খাদ্য ও পদার্থ',
        title: 'খাদ্যের পুষ্টি উপাদান, মৌসুমি ফল-সবজি এবং কঠিন, তরল ও বায়বীয় পদার্থ',
        pages: '২৩–৫৮',
        sessionsCount: 18,
        subLessons: [
          'অধ্যায় ৩: সুস্বাস্থ্যের জন্য খাদ্য (পৃ. ২৩–৩৮)',
          'অধ্যায় ৪: পদার্থ (পৃ. ৩৯–৫৮)',
        ],
      },
      {
        term: '২য় প্রান্তিক',
        chapter: 'অধ্যায় ৫–৬: শক্তি ও বস্তুর উপর বলের প্রভাব',
        title: 'শক্তির বিভিন্ন রূপ ও অপচয় রোধ এবং গতি ও আকৃতি পরিবর্তনে বলের প্রভাব',
        pages: '৫৯–৭৯',
        sessionsCount: 17,
        subLessons: [
          'অধ্যায় ৫: শক্তি (পৃ. ৫৯–৬৮)',
          'অধ্যায় ৬: বস্তুর উপর বলের প্রভাব (পৃ. ৬৯–৭৯)',
        ],
      },
      {
        term: '২য় প্রান্তিক',
        chapter: 'অধ্যায় ৭–৮: পানি ও মাটি',
        title: 'পানির উৎস-বিশুদ্ধতা-দূষণ রোধ এবং বেলে, দোআঁশ ও এঁটেল মাটির বৈশিষ্ট্য',
        pages: '৮০–১১০',
        sessionsCount: 17,
        subLessons: [
          'অধ্যায় ৭: পানি (পৃ. ৮০–৯৪)',
          'অধ্যায় ৮: মাটি (পৃ. ৯৫–১১০)',
        ],
      },
      {
        term: '৩য় প্রান্তিক',
        chapter: 'অধ্যায় ৯–১১ ও শব্দকোষ: জীবনের জন্য সূর্য, প্রযুক্তির সঙ্গে পরিচয় ও তথ্য-যোগাযোগ',
        title: 'সূর্যের আলো-তাপ, দৈনন্দিন ও কৃষি প্রযুক্তি, তথ্য বিনিময় ও শব্দকোষ',
        pages: '১১১–১৪৭',
        sessionsCount: 35,
        subLessons: [
          'অধ্যায় ৯: জীবনের জন্য সূর্য (পৃ. ১১১–১২১)',
          'অধ্যায় ১০: প্রযুক্তির সঙ্গে পরিচয় (পৃ. ১২২–১৩২)',
          'অধ্যায় ১১: তথ্য ও যোগাযোগ ও শব্দকোষ (পৃ. ১৩৩–১৪৭)',
        ],
      },
    ],
  },
  {
    classLevel: 'তৃতীয় শ্রেণি',
    subject: 'বাংলাদেশ ও বিশ্বপরিচয়',
    authorityNote: 'জাতীয় প্রাথমিক শিক্ষা একাডেমি (নেপ) ও এনসিটিবি সূচিপত্র — ২০২৬',
    scheduledWeekdays: [0, 1, 4], // ৩ দিন
    durationMinutes: 40,
    termBanners: DEFAULT_TERM_BANNERS(
      'অধ্যায় ১–৪: আমাদের পরিবেশ, সবাই মানুষ, ইতিহাস ও সংস্কৃতি (পৃষ্ঠা ০১–৪১)',
      'অধ্যায় ৫–৮: মহাদেশ ও মহাসাগর, শিশুর ভূমিকা, অধিকার ও নৈতিক গুণ (পৃষ্ঠা ৪২–৭৭)',
      'অধ্যায় ৯–১২ ও শব্দভাণ্ডার: আমাদের দেশ, পেশা, টাকার ব্যবহার ও জরুরি পরিস্থিতি (পৃষ্ঠা ৭৮–১১৫)'
    ),
    prepDescription: COMMON_PREP_GENERAL('বাংলাদেশ ও বিশ্বপরিচয়'),
    units: [
      {
        term: '১ম প্রান্তিক',
        chapter: 'অধ্যায় ১–২: আমাদের পরিবেশ ও আমরা সবাই মানুষ',
        title: 'প্রাকৃতিক ও সামাজিক পরিবেশ সংরক্ষণ এবং বিশেষ চাহিদাসম্পন্ন শিশুর প্রতি সহমর্মিতা',
        pages: '১–২০',
        sessionsCount: 11,
        subLessons: [
          'অধ্যায় ১: আমাদের পরিবেশ (পৃ. ১–১১)',
          'অধ্যায় ২: আমরা সবাই মানুষ (পৃ. ১২–২০)',
        ],
      },
      {
        term: '১ম প্রান্তিক',
        chapter: 'অধ্যায় ৩–৪: আমাদের ইতিহাস ও আমাদের সংস্কৃতি',
        title: 'ভাষা আন্দোলন ও মুক্তিযুদ্ধের ইতিহাস এবং বাংলাদেশের ঐতিহ্যবাহী উৎসব-সংস্কৃতি',
        pages: '২১–৪১',
        sessionsCount: 11,
        subLessons: [
          'অধ্যায় ৩: আমাদের ইতিহাস (পৃ. ২১–৩৪)',
          'অধ্যায় ৪: আমাদের সংস্কৃতি (পৃ. ৩৫–৪১)',
        ],
      },
      {
        term: '২য় প্রান্তিক',
        chapter: 'অধ্যায় ৫–৬: মহাদেশ ও মহাসাগর এবং পরিবার ও বিদ্যালয়ে শিশুর ভূমিকা',
        title: '৭ মহাদেশ ও ৫ মহাসাগর পরিচিতি এবং পরিবার ও বিদ্যালয়ে দায়িত্ব পালন',
        pages: '৪২–৬১',
        sessionsCount: 12,
        subLessons: [
          'অধ্যায় ৫: মহাদেশ ও মহাসাগর (পৃ. ৪২–৫২)',
          'অধ্যায় ৬: পরিবার ও বিদ্যালয়ে শিশুর ভূমিকা (পৃ. ৫৩–৬১)',
        ],
      },
      {
        term: '২য় প্রান্তিক',
        chapter: 'অধ্যায় ৭–৮: শিশু অধিকার ও নিরাপত্তা এবং নৈতিক ও মানবিক গুণ',
        title: 'মৌলিক শিশু অধিকার, নিরাপদ পথচলা ও নৈতিক-মানবিক গুণাবলি চর্চা',
        pages: '৬২–৭৭',
        sessionsCount: 12,
        subLessons: [
          'অধ্যায় ৭: শিশু অধিকার ও নিরাপত্তা (পৃ. ৬২–৭১)',
          'অধ্যায় ৮: নৈতিক ও মানবিক গুণ (পৃ. ৭২–৭৭)',
        ],
      },
      {
        term: '৩য় প্রান্তিক',
        chapter: 'অধ্যায় ৯–১২ ও শব্দভাণ্ডার: আমাদের দেশ, পেশা, টাকার ব্যবহার ও জরুরি পরিস্থিতি মোকাবিলা',
        title: 'মানচিত্রে বাংলাদেশ, বিভিন্ন পেশার মর্যাদা, সঞ্চয়, দুর্যোগ মোকাবিলা ও শব্দভাণ্ডার',
        pages: '৭৮–১১৫',
        sessionsCount: 23,
        subLessons: [
          'অধ্যায় ৯: আমাদের দেশ (পৃ. ৭৮–৮৯)',
          'অধ্যায় ১০: বিভিন্ন পেশা (পৃ. ৯০–৯৯)',
          'অধ্যায় ১১: টাকার ব্যবহার (পৃ. ১০০–১০৪)',
          'অধ্যায় ১২: জরুরি পরিস্থিতি মোকাবিলা ও শব্দভাণ্ডার (পৃ. ১০৫–১১৫)',
        ],
      },
    ],
  },

  // ==================== ৪র্থ শ্রেণি ====================
  {
    classLevel: 'চতুর্থ শ্রেণি',
    subject: 'আমার বাংলা বই',
    authorityNote: 'জাতীয় প্রাথমিক শিক্ষা একাডেমি (নেপ) ও এনসিটিবি সূচিপত্র — ২০২৬',
    scheduledWeekdays: [0, 1, 2, 3, 4],
    durationMinutes: 40,
    termBanners: DEFAULT_TERM_BANNERS(
      'পাঠ ১–৮: রূপময় বাংলাদেশ থেকে চিল ও বিড়াল (পৃষ্ঠা ০১–৪৩)',
      'পাঠ ৯–১৫: বৃষ্টির ছড়া থেকে প্রিয় স্বাধীনতা (পৃষ্ঠা ৪৪–৮২)',
      'পাঠ ১৬–২৩: সোনার থালা থেকে পাঠাগারের সদস্য হই (পৃষ্ঠা ৮৩–১২৫)'
    ),
    prepDescription: COMMON_PREP_BN,
    units: [
      {
        term: '১ম প্রান্তিক',
        chapter: 'পাঠ ১–৪: রূপময় বাংলাদেশ, কেমন বড়াই, শুভেচ্ছা জানাই ও ভাষার খেলা',
        title: 'ষড়ঋতুর বাংলাদেশ, কেমন বড়াই গল্প, শুভেচ্ছা কার্ড ও শব্দ-বাক্যের খেলা',
        pages: '১–২১',
        sessionsCount: 28,
        subLessons: [
          'পাঠ ১: রূপময় বাংলাদেশ (পৃ. ১)',
          'পাঠ ২: কেমন বড়াই (পৃ. ৭)',
          'পাঠ ৩: শুভেচ্ছা জানাই (পৃ. ১১)',
          'পাঠ ৪: ভাষার খেলা (পৃ. ১৬)',
        ],
      },
      {
        term: '১ম প্রান্তিক',
        chapter: 'পাঠ ৫–৮: জন্মেছি এই দেশে, দোয়েল পাখি, একুশের কবিতা ও চিল ও বিড়াল',
        title: 'দেশপ্রেমের কবিতা, জাতীয় পাখি দোয়েল, একুশের চেতনা ও চিল ও বিড়াল গল্প',
        pages: '২২–৪৩',
        sessionsCount: 28,
        subLessons: [
          'পাঠ ৫: জন্মেছি এই দেশে (পৃ. ২২)',
          'পাঠ ৬: দোয়েল পাখি (পৃ. ২৭)',
          'পাঠ ৭: একুশের কবিতা (পৃ. ৩৪)',
          'পাঠ ৮: চিল ও বিড়াল (পৃ. ৩৮)',
        ],
      },
      {
        term: '২য় প্রান্তিক',
        chapter: 'পাঠ ৯–১২: বৃষ্টির ছড়া, ময়নামতি, বাঘখেকো শিয়ালের ছানা ও কাজলা দিদি',
        title: 'বৃষ্টির ছড়া, প্রত্ননগর ময়নামতি, লোকগল্প ও যতীন্দ্রমোহন বাগচীর কাজলা দিদি',
        pages: '৪৪–৬৭',
        sessionsCount: 29,
        subLessons: [
          'পাঠ ৯: বৃষ্টির ছড়া (পৃ. ৪৪)',
          'পাঠ ১০: ময়নামতি (পৃ. ৪৮)',
          'পাঠ ১১: বাঘখেকো শিয়ালের ছানা (পৃ. ৫৬)',
          'পাঠ ১২: কাজলা দিদি (পৃ. ৬৩)',
        ],
      },
      {
        term: '২য় প্রান্তিক',
        chapter: 'পাঠ ১৩–১৫: দানবীর মুহসিন, অমল ও দইওয়ালা ও প্রিয় স্বাধীনতা',
        title: 'হাজী মুহাম্মদ মুহসিনের দানশীলতা, নাট্যাংশ অমল ও দইওয়ালা এবং প্রিয় স্বাধীনতা',
        pages: '৬৮–৮২',
        sessionsCount: 28,
        subLessons: [
          'পাঠ ১৩: দানবীর মুহসিন (পৃ. ৬৮)',
          'পাঠ ১৪: অমল ও দইওয়ালা (পৃ. ৭৩)',
          'পাঠ ১৫: প্রিয় স্বাধীনতা (পৃ. ৭৯)',
        ],
      },
      {
        term: '৩য় প্রান্তিক',
        chapter: 'পাঠ ১৬–১৯: সোনার থালা, লিচু-চোর, মহীয়সী নারী ও লাল জামা',
        title: 'সোনার থালা, কাজী নজরুলের লিচু-চোর, বেগম রোকেয়া ও অন্যান্য মহীয়সী নারী এবং লাল জামা',
        pages: '৮৩–১০৩',
        sessionsCount: 30,
        subLessons: [
          'পাঠ ১৬: সোনার থালা (পৃ. ৮৩)',
          'পাঠ ১৭: লিচু-চোর (পৃ. ৮৯)',
          'পাঠ ১৮: মহীয়সী নারী (পৃ. ৯৪)',
          'পাঠ ১৯: লাল জামা (পৃ. ৯৯)',
        ],
      },
      {
        term: '৩য় প্রান্তিক',
        chapter: 'পাঠ ২০–২৩: চারদিকে দেখি, ভয় পেয়ো না, খলিফা উমর (রা) ও পাঠাগারের সদস্য হই',
        title: 'পরিবেশ পর্যবেক্ষণ, সাহসিকতা, খলিফা উমর (রা)-এর ন্যায়বিচার ও পাঠাগার সদস্য ফরম',
        pages: '১০৪–১২৫',
        sessionsCount: 29,
        subLessons: [
          'পাঠ ২০: চারদিকে দেখি (পৃ. ১০৪)',
          'পাঠ ২১: ভয় পেয়ো না (পৃ. ১০৯)',
          'পাঠ ২২: খলিফা উমর (রা) (পৃ. ১১৩)',
          'পাঠ ২৩: পাঠাগারের সদস্য হই (পৃ. ১২০)',
        ],
      },
    ],
  },
  {
    classLevel: 'চতুর্থ শ্রেণি',
    subject: 'English for Today',
    authorityNote: 'জাতীয় প্রাথমিক শিক্ষা একাডেমি (নেপ) ও এনসিটিবি সূচিপত্র — ২০২৬',
    scheduledWeekdays: [0, 1, 2, 3, 4],
    durationMinutes: 40,
    termBanners: DEFAULT_TERM_BANNERS(
      'Units 1–6: Introducing One Another to Sounds and Numbers (Pages 01–21)',
      'Units 7–12: Telling the Time to Making Friends (Pages 22–56)',
      'Units 13–18: Planning to Visit the Book Fair to Caring for Others (Pages 57–88)'
    ),
    prepDescription: COMMON_PREP_EN,
    units: [
      {
        term: '১ম প্রান্তিক',
        chapter: 'Units 1–6: Introductions, Assembly, Sports, The Little Doctor & Phonics',
        title: 'Introducing One Another, Have a Great Day, My School Assembly, Annual Sports & Little Doctor',
        pages: '১–২১',
        sessionsCount: 56,
        subLessons: [
          'Unit 1: Introducing One Another (p. 1)',
          'Unit 2: Have a Great Day (p. 4)',
          'Unit 3: My School Assembly (p. 6)',
          'Unit 4: Enjoying Annual Sports (p. 9)',
          'Unit 5: The Little Doctor (p. 12)',
          'Unit 6: Sounds and Numbers (p. 18)',
        ],
      },
      {
        term: '২য় প্রান্তিক',
        chapter: 'Units 7–12: Telling Time, My Family, Gardening, Letter, Holiday Trip & Friends',
        title: 'Telling the Time, My Family, Gardening, A Letter to a Friend, Holiday Trip & Making Friends',
        pages: '২২–৫৬',
        sessionsCount: 57,
        subLessons: [
          'Unit 7: Telling the Time (p. 22)',
          'Unit 8: My Family (p. 27)',
          'Unit 9: Gardening (p. 34)',
          'Unit 10: A Letter to a Friend (p. 41)',
          'Unit 11: A Holiday Trip (p. 46)',
          'Unit 12: Making Friends (p. 51)',
        ],
      },
      {
        term: '৩য় প্রান্তিক',
        chapter: 'Units 13–18: Book Fair, Tears of the Earth, Pollution, Nepalese Boy & Caring',
        title: 'Visiting Book Fair, Poem Tears of the Earth, Environment Pollution, Land of Mountains & Caring',
        pages: '৫৭–৮৮',
        sessionsCount: 59,
        subLessons: [
          'Unit 13: Planning to Visit the Book Fair (p. 57)',
          'Unit 14: Poem: Tears of the Earth (p. 64)',
          'Unit 15: Environment Pollution (p. 67)',
          'Unit 16: Talking with a Nepalese Boy (p. 71)',
          'Unit 17: The Land of Mountains (p. 77)',
          'Unit 18: Caring for Others (p. 82)',
        ],
      },
    ],
  },
  {
    classLevel: 'চতুর্থ শ্রেণি',
    subject: 'প্রাথমিক গণিত',
    authorityNote: 'জাতীয় প্রাথমিক শিক্ষা একাডেমি (নেপ) ও এনসিটিবি সূচিপত্র — ২০২৬',
    scheduledWeekdays: [0, 1, 2, 3, 4],
    durationMinutes: 40,
    termBanners: DEFAULT_TERM_BANNERS(
      'অধ্যায় ১–৪: সংখ্যা ও স্থানীয় মান, যোগ ও বিয়োগ, গুণ এবং ভাগ (পৃষ্ঠা ০১–৬৬)',
      'অধ্যায় ৫–৮: গাণিতিক বাক্য, গুণিতক ও গুণনীয়ক, সাধারণ ও দশমিক ভগ্নাংশ (পৃষ্ঠা ৬৭–১২০)',
      'অধ্যায় ৯–১১: পরিমাপ, জ্যামিতি ও উপাত্ত সংগ্রহ ও বিন্যস্তকরণ (পৃষ্ঠা ১২১–১৭৬)'
    ),
    prepDescription: COMMON_PREP_MATH,
    units: [
      {
        term: '১ম প্রান্তিক',
        chapter: 'অধ্যায় ১–২: সংখ্যা ও স্থানীয় মান এবং যোগ ও বিয়োগ',
        title: 'অযুত-লক্ষ-নিযুত-কোটি স্থানীয় মান এবং পাঁচ অঙ্কের হাতে রেখে যোগ ও বিয়োগ',
        pages: '১–৪০',
        sessionsCount: 28,
        subLessons: [
          'অধ্যায় ১: সংখ্যা ও স্থানীয় মান (পৃ. ১–২২)',
          'অধ্যায় ২: যোগ ও বিয়োগ (পৃ. ২৩–৪০)',
        ],
      },
      {
        term: '১ম প্রান্তিক',
        chapter: 'অধ্যায় ৩–৪: গুণ ও ভাগ',
        title: 'তিন ও চার অঙ্কের গুণ এবং দুই-তিন অঙ্কের ভাজক দ্বারা ভাগ ও কথার সমস্যা',
        pages: '৪১–৬৬',
        sessionsCount: 28,
        subLessons: [
          'অধ্যায় ৩: গুণ (পৃ. ৪১–৪৮)',
          'অধ্যায় ৪: ভাগ (পৃ. ৪৯–৬৬)',
        ],
      },
      {
        term: '২য় প্রান্তিক',
        chapter: 'অধ্যায় ৫–৬: গাণিতিক বাক্য ও গুণিতক ও গুণনীয়ক',
        title: 'বন্ধনী ও হিসাবের ক্রম, মৌলিক সংখ্যা, গ.সা.গু ও ল.সা.গু নির্ণয়',
        pages: '৬৭–৯৬',
        sessionsCount: 28,
        subLessons: [
          'অধ্যায় ৫: গাণিতিক বাক্য (পৃ. ৬৭–৮০)',
          'অধ্যায় ৬: গুণিতক ও গুণনীয়ক (পৃ. ৮১–৯৬)',
        ],
      },
      {
        term: '২য় প্রান্তিক',
        chapter: 'অধ্যায় ৭–৮: সাধারণ ভগ্নাংশ ও দশমিক ভগ্নাংশ',
        title: 'প্রকৃত-অপ্রকৃত-মিশ্র ভগ্নাংশ, সমতুল ভগ্নাংশ ও দশমিক ভগ্নাংশের যোগ-বিয়োগ',
        pages: '৯৭–১২০',
        sessionsCount: 29,
        subLessons: [
          'অধ্যায় ৭: সাধারণ ভগ্নাংশ (পৃ. ৯৭–১১০)',
          'অধ্যায় ৮: দশমিক ভগ্নাংশ (পৃ. ১১১–১২০)',
        ],
      },
      {
        term: '৩য় প্রান্তিক',
        chapter: 'অধ্যায় ৯–১১: পরিমাপ, জ্যামিতি ও উপাত্ত সংগ্রহ ও বিন্যস্তকরণ',
        title: 'দৈর্ঘ্য-ওজন-ক্ষেত্রফল পরিমাপ, চাঁদায় কোণ-ত্রিভুজ অঙ্কন ও ট্যালি-স্তম্ভলেখ',
        pages: '১২১–১৭৬',
        sessionsCount: 59,
        subLessons: [
          'অধ্যায় ৯: পরিমাপ (পৃ. ১২১–১৪২)',
          'অধ্যায় ১০: জ্যামিতি (পৃ. ১৪৩–১৬৮)',
          'অধ্যায় ১১: উপাত্ত সংগ্রহ ও বিন্যস্তকরণ (পৃ. ১৬৯–১৭৬)',
        ],
      },
    ],
  },
  {
    classLevel: 'চতুর্থ শ্রেণি',
    subject: 'প্রাথমিক বিজ্ঞান',
    authorityNote: 'জাতীয় প্রাথমিক শিক্ষা একাডেমি (নেপ) ও এনসিটিবি সূচিপত্র — ২০২৬',
    scheduledWeekdays: [0, 1, 3, 4], // ৪ দিন
    durationMinutes: 40,
    termBanners: DEFAULT_TERM_BANNERS(
      'অধ্যায় ১–৪: জীবের বৃদ্ধি ও প্রজনন, স্বাস্থ্য সুরক্ষা, প্রাথমিক চিকিৎসা ও পদার্থ (পৃষ্ঠা ০১–৫২)',
      'অধ্যায় ৫–৮: শক্তি, গতি ও বল, প্রাকৃতিক সম্পদ ও মহাবিশ্ব (পৃষ্ঠা ৫৩–১০৮)',
      'অধ্যায় ৯–১১ ও শব্দকোষ: আবহাওয়া, তথ্য ও প্রযুক্তি এবং আইসিটি সমস্যা সমাধান (পৃষ্ঠা ১০৯–১৫১)'
    ),
    prepDescription: COMMON_PREP_GENERAL('প্রাথমিক বিজ্ঞান'),
    units: [
      {
        term: '১ম প্রান্তিক',
        chapter: 'অধ্যায় ১–৪: জীবের বৃদ্ধি ও প্রজনন, স্বাস্থ্য সুরক্ষা, দুর্ঘটনা ও পদার্থ',
        title: 'উদ্ভিদ-প্রাণীর বৃদ্ধি-প্রজনন, পানিবাহিত রোগ ও স্যালাইন, প্রাথমিক চিকিৎসা এবং পদার্থ',
        pages: '১–৫২',
        sessionsCount: 34,
        subLessons: [
          'অধ্যায় ১: জীবের বৃদ্ধি ও প্রজনন (পৃ. ১–১১)',
          'অধ্যায় ২: স্বাস্থ্য সুরক্ষা (পৃ. ১২–২৫)',
          'অধ্যায় ৩: দুর্ঘটনা ও প্রাথমিক চিকিৎসা (পৃ. ২৬–৩৬)',
          'অধ্যায় ৪: পদার্থ (পৃ. ৩৭–৫২)',
        ],
      },
      {
        term: '২য় প্রান্তিক',
        chapter: 'অধ্যায় ৫–৮: শক্তি, গতি ও বল, প্রাকৃতিক সম্পদ ও মহাবিশ্ব',
        title: 'শক্তির রূপান্তর, গতি ও ঘর্ষণ বল, নবায়নযোগ্য সম্পদ এবং সৌরজগৎ ও চাঁদের দশা',
        pages: '৫৩–১০৮',
        sessionsCount: 34,
        subLessons: [
          'অধ্যায় ৫: শক্তি (পৃ. ৫৩–৬৬)',
          'অধ্যায় ৬: গতি ও বল (পৃ. ৬৭–৭১)',
          'অধ্যায় ৭: প্রাকৃতিক সম্পদ (পৃ. ৭২–৮৯)',
          'অধ্যায় ৮: মহাবিশ্ব (পৃ. ৯০–১০৮)',
        ],
      },
      {
        term: '৩য় প্রান্তিক',
        chapter: 'অধ্যায় ৯–১১ ও শব্দকোষ: আবহাওয়া, তথ্য ও প্রযুক্তি এবং আইসিটি',
        title: 'আবহাওয়ার উপাদান, আধুনিক প্রযুক্তি, সমস্যা সমাধানে তথ্য-যোগাযোগ প্রযুক্তি ও শব্দকোষ',
        pages: '১০৯–১৫১',
        sessionsCount: 35,
        subLessons: [
          'অধ্যায় ৯: আবহাওয়া (পৃ. ১০৯–১২৫)',
          'অধ্যায় ১০: তথ্য ও প্রযুক্তি (পৃ. ১২৬–১৩৮)',
          'অধ্যায় ১১: সমস্যা সমাধানে তথ্য ও যোগাযোগ প্রযুক্তি ও শব্দকোষ (পৃ. ১৩৯–১৫১)',
        ],
      },
    ],
  },
  {
    classLevel: 'চতুর্থ শ্রেণি',
    subject: 'বাংলাদেশ ও বিশ্বপরিচয়',
    authorityNote: 'জাতীয় প্রাথমিক শিক্ষা একাডেমি (নেপ) ও এনসিটিবি সূচিপত্র — ২০২৬',
    scheduledWeekdays: [0, 2, 3], // ৩ দিন
    durationMinutes: 40,
    termBanners: DEFAULT_TERM_BANNERS(
      'অধ্যায় ১–৫: পরিবেশ, ধর্মীয় সম্প্রীতি, সমতা, ক্ষুদ্র নৃগোষ্ঠী ও মুক্তিযুদ্ধের পটভূমি (পৃষ্ঠা ০১–৪১)',
      'অধ্যায় ৬–১০: সাংস্কৃতিক উৎসব, এশিয়ার বৈচিত্র্য, নাগরিক অধিকার, নৈতিকতা ও আমাদের দেশ (পৃষ্ঠা ৪২–৮৮)',
      'অধ্যায় ১১–১৪ ও শব্দভাণ্ডার: জনসংখ্যা, শ্রম ও পেশা, অর্থ-সম্পদ ও জরুরি পরিস্থিতি (পৃষ্ঠা ৮৯–১২০)'
    ),
    prepDescription: COMMON_PREP_GENERAL('বাংলাদেশ ও বিশ্বপরিচয়'),
    units: [
      {
        term: '১ম প্রান্তিক',
        chapter: 'অধ্যায় ১–৫: পরিবেশ, ধর্মীয় সম্প্রীতি, ছেলে-মেয়ে সমতা, নৃগোষ্ঠী ও মুক্তিযুদ্ধের পটভূমি',
        title: 'সামাজিক পরিবেশ, সম্প্রীতি, সমতা, ক্ষুদ্র নৃগোষ্ঠীর সংস্কৃতি ও ১৯৭১-এর পটভূমি',
        pages: '১–৪১',
        sessionsCount: 22,
        subLessons: [
          'অধ্যায় ১: প্রাকৃতিক ও সামাজিক পরিবেশ (পৃ. ১–৮)',
          'অধ্যায় ২: ধর্মীয় সম্প্রীতি (পৃ. ৯–১৭)',
          'অধ্যায় ৩: ছেলে-মেয়ে সমতা (পৃ. ১৮–২৪)',
          'অধ্যায় ৪: বাংলাদেশের ক্ষুদ্র নৃগোষ্ঠী (পৃ. ২৫–৩৪)',
          'অধ্যায় ৫: বাংলাদেশের মুক্তিযুদ্ধের পটভূমি (পৃ. ৩৫–৪১)',
        ],
      },
      {
        term: '২য় প্রান্তিক',
        chapter: 'অধ্যায় ৬–১০: সাংস্কৃতিক উৎসব, এশিয়া, নাগরিক অধিকার, নৈতিক গুণ ও আমাদের দেশ',
        title: 'চিরায়ত উৎসব, এশিয়ার বৈচিত্র্য, নাগরিক দায়িত্ব, মূল্যবোধ ও বাংলাদেশের ভূপ্রকৃতি',
        pages: '৪২–৮৮',
        sessionsCount: 24,
        subLessons: [
          'অধ্যায় ৬: বাংলাদেশের চিরায়ত সাংস্কৃতিক উৎসব (পৃ. ৪২–৪৮)',
          'অধ্যায় ৭: এশিয়ার ভৌগোলিক ও সাংস্কৃতিক বৈচিত্র্য (পৃ. ৪৯–৫৮)',
          'অধ্যায় ৮: সামাজিক দায়িত্ব ও নাগরিক অধিকার (পৃ. ৫৯–৭০)',
          'অধ্যায় ৯: নৈতিক ও মানবিক গুণাবলি (পৃ. ৭১–৭৬)',
          'অধ্যায় ১০: আমাদের দেশ (পৃ. ৭৭–৮৮)',
        ],
      },
      {
        term: '৩য় প্রান্তিক',
        chapter: 'অধ্যায় ১১–১৪ ও শব্দভাণ্ডার: জনসংখ্যা, শ্রম-পেশা, অর্থ-সম্পদ ও জরুরি পরিস্থিতি',
        title: 'জনসংখ্যা পরিস্থিতি, শ্রমের মর্যাদা, অর্থ ও সম্পদ, দুর্যোগ মোকাবিলা ও শব্দভাণ্ডার',
        pages: '৮৯–১২০',
        sessionsCount: 23,
        subLessons: [
          'অধ্যায় ১১: বাংলাদেশের জনসংখ্যা (পৃ. ৮৯–৯৪)',
          'অধ্যায় ১২: শ্রম ও পেশা (পৃ. ৯৫–১০১)',
          'অধ্যায় ১৩: অর্থ ও সম্পদ (পৃ. ১০২–১০৭)',
          'অধ্যায় ১৪: জরুরি পরিস্থিতি মোকাবিলা ও শব্দভাণ্ডার (পৃ. ১০৮–১২০)',
        ],
      },
    ],
  },

  // ==================== ৫ম শ্রেণি ====================
  {
    classLevel: 'পঞ্চম শ্রেণি',
    subject: 'আমার বাংলা বই',
    authorityNote: 'জাতীয় প্রাথমিক শিক্ষা একাডেমি (নেপ) ও এনসিটিবি সূচিপত্র — ২০২৬',
    scheduledWeekdays: [0, 1, 2, 3, 4],
    durationMinutes: 45,
    termBanners: DEFAULT_TERM_BANNERS(
      'পাঠ ১–৮: বৈচিত্র্যময় বাংলাদেশ থেকে রয়েল বেঙ্গল টাইগার (পৃষ্ঠা ০১–৪৬)',
      'পাঠ ৯–১৫: টুকটুক ও চিকু থেকে সংকল্প কবিতা (পৃষ্ঠা ৪৭–৮৯)',
      'পাঠ ১৬–২৩: স্মরণীয় যাঁরা বরণীয় যাঁরা থেকে পোস্টার লিখি, প্ল্যাকার্ড লিখি (পৃষ্ঠা ৯০–১৩৪)'
    ),
    prepDescription: COMMON_PREP_BN,
    units: [
      {
        term: '১ম প্রান্তিক',
        chapter: 'পাঠ ১–৪: বৈচিত্র্যময় বাংলাদেশ, তিতুমীর, দূরের পাল্লা ও পত্র লিখি',
        title: 'বৈচিত্র্যময় বাংলাদেশ, বীর তিতুমীরের বাঁশের কেল্লা, দূরের পাল্লা কবিতা ও পত্র/আবেদন লিখন',
        pages: '১–২৭',
        sessionsCount: 28,
        subLessons: [
          'পাঠ ১: বৈচিত্র্যময় বাংলাদেশ (পৃ. ১)',
          'পাঠ ২: তিতুমীর (পৃ. ৬)',
          'পাঠ ৩: দূরের পাল্লা (পৃ. ১৯)',
          'পাঠ ৪: পত্র লিখি (পৃ. ২৪)',
        ],
      },
      {
        term: '১ম প্রান্তিক',
        chapter: 'পাঠ ৫–৮: ঠিক আছে, সুখু আর দুখু, সাইক্লোন ও রয়েল বেঙ্গল টাইগার',
        title: 'ঠিক আছে, লোকগল্প সুখু আর দুখু, সাইক্লোন দুর্যোগ ও সুন্দরবনের রয়েল বেঙ্গল টাইগার',
        pages: '২৮–৪৬',
        sessionsCount: 28,
        subLessons: [
          'পাঠ ৫: ঠিক আছে (পৃ. ২৮)',
          'পাঠ ৬: সুখু আর দুখু (পৃ. ৩২)',
          'পাঠ ৭: সাইক্লোন (পৃ. ৩৮)',
          'পাঠ ৮: রয়েল বেঙ্গল টাইগার (পৃ. ৪২)',
        ],
      },
      {
        term: '২য় প্রান্তিক',
        chapter: 'পাঠ ৯–১২: টুকটুক ও চিকু, রাখাল ছেলে, কুটির শিল্প ও শিষ্যের সাধনা',
        title: 'টুকটুক ও চিকু, জসীমউদ্‌দীনের রাখাল ছেলে, বাংলার কুটির শিল্প ও শিষ্যের সাধনা',
        pages: '৪৭–৬৮',
        sessionsCount: 29,
        subLessons: [
          'পাঠ ৯: টুকটুক ও চিকু (পৃ. ৪৭)',
          'পাঠ ১০: রাখাল ছেলে (পৃ. ৫৩)',
          'পাঠ ১১: কুটির শিল্প (পৃ. ৫৭)',
          'পাঠ ১২: শিষ্যের সাধনা (পৃ. ৬৩)',
        ],
      },
      {
        term: '২য় প্রান্তিক',
        chapter: 'পাঠ ১৩–১৫: পাখির মতো, কুপোকাত ও সংকল্প',
        title: 'পাখির মতো, হাস্যরসাত্মক কুপোকাত এবং কাজী নজরুল ইসলামের সংকল্প কবিতা',
        pages: '৬৯–৮৯',
        sessionsCount: 28,
        subLessons: [
          'পাঠ ১৩: পাখির মতো (পৃ. ৬৯)',
          'পাঠ ১৪: কুপোকাত (পৃ. ৭৪)',
          'পাঠ ১৫: সংকল্প (পৃ. ৮৪)',
        ],
      },
      {
        term: '৩য় প্রান্তিক',
        chapter: 'পাঠ ১৬–১৯: স্মরণীয় যাঁরা বরণীয় যাঁরা, মাটির নিচে পুরানো নগর, ইচ্ছামতী ও ভাষার খেলা',
        title: 'শহিদ বুদ্ধিজীবী দিবস, উয়ারী-বটেশ্বর প্রত্ননগর, ইচ্ছামতী নদী ও প্রবাদ-বাগধারা',
        pages: '৯০–১১১',
        sessionsCount: 30,
        subLessons: [
          'পাঠ ১৬: স্মরণীয় যাঁরা বরণীয় যাঁরা (পৃ. ৯০)',
          'পাঠ ১৭: মাটির নিচে পুরানো নগর (পৃ. ৯৮)',
          'পাঠ ১৮: ইচ্ছামতী (পৃ. ১০২)',
          'পাঠ ১৯: ভাষার খেলা (পৃ. ১০৭)',
        ],
      },
      {
        term: '৩য় প্রান্তিক',
        chapter: 'পাঠ ২০–২৩: শিক্ষাগুরুর মর্যাদা, বিদায় হজের ভাষণ, আমরা তোমাদের ভুলব না ও পোস্টার-প্ল্যাকার্ড',
        title: 'শিক্ষাগুরুর মর্যাদা, বিদায় হজের বাণী, বীরশ্রেষ্ঠ স্মরণ এবং পোস্টার-প্ল্যাকার্ড লিখন',
        pages: '১১২–১৩৪',
        sessionsCount: 29,
        subLessons: [
          'পাঠ ২০: শিক্ষাগুরুর মর্যাদা (পৃ. ১১২)',
          'পাঠ ২১: বিদায় হজের ভাষণ (পৃ. ১১৯)',
          'পাঠ ২২: আমরা তোমাদের ভুলব না (পৃ. ১২৪)',
          'পাঠ ২৩: পোস্টার লিখি, প্ল্যাকার্ড লিখি (পৃ. ১৩০)',
        ],
      },
    ],
  },
  {
    classLevel: 'পঞ্চম শ্রেণি',
    subject: 'English for Today',
    authorityNote: 'জাতীয় প্রাথমিক শিক্ষা একাডেমি (নেপ) ও এনসিটিবি সূচিপত্র — ২০২৬',
    scheduledWeekdays: [0, 1, 2, 3, 4],
    durationMinutes: 45,
    termBanners: DEFAULT_TERM_BANNERS(
      'Units 1–7: At the Library to The Sundarbans (Pages 01–38)',
      'Units 8–14: A Field Trip to Remember to The Champion Girl (Pages 39–78)',
      'Units 15–20: Poem The Secret Song to Writing a Story (Pages 79–112)'
    ),
    prepDescription: COMMON_PREP_EN,
    units: [
      {
        term: '১ম প্রান্তিক',
        chapter: 'Units 1–7: Library, School Garden, Home District, Student Council & Sundarbans',
        title: 'At the Library, Our School Garden, Be Quiet Please, Home District, Student Council, Email & Sundarbans',
        pages: '১–৩৮',
        sessionsCount: 56,
        subLessons: [
          'Unit 1: At the Library (p. 1)',
          'Unit 2: Our School Garden (p. 7)',
          'Unit 3: Be Quiet, Please (p. 12)',
          'Unit 4: My Home District (p. 16)',
          'Unit 5: Student Council (p. 24)',
          'Unit 6: An Email from Indonesia (p. 30)',
          'Unit 7: The Sundarbans (p. 35)',
        ],
      },
      {
        term: '২য় প্রান্তিক',
        chapter: 'Units 8–14: Field Trip, Get Ready to Listen, The Swing, Requests, Eating Healthy & Champion Girl',
        title: 'Field Trip, Listening Drill, The Swing, Polite Requests, Food Pyramid, Quality Time & Champion Girl',
        pages: '৩৯–৭৮',
        sessionsCount: 57,
        subLessons: [
          'Unit 8: A Field Trip to Remember (p. 39)',
          'Unit 9: Get Ready to Listen (p. 47)',
          'Unit 10: Poem: The Swing (p. 52)',
          'Unit 11: Making Requests (p. 54)',
          'Unit 12: Eating Healthy (p. 61)',
          'Unit 13: Quality Time Together (p. 69)',
          'Unit 14: The Champion Girl (p. 74)',
        ],
      },
      {
        term: '৩য় প্রান্তিক',
        chapter: 'Units 15–20: Secret Song, Giving Tree, Air We Share, Nakshi Kantha, Wind & Sun, Writing a Story',
        title: 'The Secret Song, The Giving Tree, The Air We Share, Nakshi Kantha, Wind and Sun & Story Writing',
        pages: '৭৯–১১২',
        sessionsCount: 59,
        subLessons: [
          'Unit 15: Poem: The Secret Song (p. 79)',
          'Unit 16: The Giving Tree (p. 82)',
          'Unit 17: The Air We Share (p. 91)',
          'Unit 18: Nakshi Kantha (p. 97)',
          'Unit 19: The Wind and the Sun (p. 100)',
          'Unit 20: Writing a Story (p. 106)',
        ],
      },
    ],
  },
  {
    classLevel: 'পঞ্চম শ্রেণি',
    subject: 'প্রাথমিক গণিত',
    authorityNote: 'জাতীয় প্রাথমিক শিক্ষা একাডেমি (নেপ) ও এনসিটিবি সূচিপত্র — ২০২৬',
    scheduledWeekdays: [0, 1, 2, 3, 4],
    durationMinutes: 45,
    termBanners: DEFAULT_TERM_BANNERS(
      'অধ্যায় ১–৩: গুণ ও ভাগ, গাণিতিক বাক্য এবং গুণিতক ও গুণনীয়ক (পৃষ্ঠা ০১–৪৮)',
      'অধ্যায় ৪–৭: সাধারণ ভগ্নাংশ, দশমিক ভগ্নাংশ, শতকরা ও গড় (পৃষ্ঠা ৪৯–১১৪)',
      'অধ্যায় ৮–১০: পরিমাপ, জ্যামিতি ও উপাত্ত বিন্যস্তকরণ (পৃষ্ঠা ১১৫–১৮০)'
    ),
    prepDescription: COMMON_PREP_MATH,
    units: [
      {
        term: '১ম প্রান্তিক',
        chapter: 'অধ্যায় ১–২: গুণ ও ভাগ এবং গাণিতিক বাক্য',
        title: 'সহজ পদ্ধতিতে গুণ-ভাগ, ঐকিক নিয়ম এবং তিন প্রকার বন্ধনী ও খোলা গাণিতিক বাক্য',
        pages: '১–৩০',
        sessionsCount: 28,
        subLessons: [
          'অধ্যায় ১: গুণ ও ভাগ (পৃ. ১–১৬)',
          'অধ্যায় ২: গাণিতিক বাক্য (পৃ. ১৭–৩০)',
        ],
      },
      {
        term: '১ম প্রান্তিক',
        chapter: 'অধ্যায় ৩: গুণিতক ও গুণনীয়ক (ল.সা.গু ও গ.সা.গু)',
        title: 'মৌলিক উৎপাদকে বিশ্লেষণ এবং বাস্তবভিত্তিক ল.সা.গু ও গ.সা.গু যোগ্যতাভিত্তিক সমস্যা',
        pages: '৩১–৪৮',
        sessionsCount: 28,
        subLessons: [
          'অধ্যায় ৩: গুণিতক ও গুণনীয়ক — মৌলিক উৎপাদক, গ.সা.গু ও ল.সা.গু (পৃ. ৩১–৪৮)',
        ],
      },
      {
        term: '২য় প্রান্তিক',
        chapter: 'অধ্যায় ৪–৫: সাধারণ ভগ্নাংশ ও দশমিক ভগ্নাংশ',
        title: 'অপ্রকৃত ও মিশ্র ভগ্নাংশ, ভগ্নাংশের গুণ-ভাগ ("এর") ও দশমিকের গুণ-ভাগ',
        pages: '৪৯–৯০',
        sessionsCount: 34,
        subLessons: [
          'অধ্যায় ৪: সাধারণ ভগ্নাংশ (পৃ. ৪৯–৬২)',
          'অধ্যায় ৫: দশমিক ভগ্নাংশ (পৃ. ৬৩–৯০)',
        ],
      },
      {
        term: '২য় প্রান্তিক',
        chapter: 'অধ্যায় ৬–৭: শতকরা ও গড়',
        title: 'ভগ্নাংশকে শতকরায় প্রকাশ, লাভ-ক্ষতি, সরল মুনাফা ও গড় সংক্রান্ত সৃজনশীল অঙ্ক',
        pages: '৯১–১১৪',
        sessionsCount: 23,
        subLessons: [
          'অধ্যায় ৬: শতকরা (পৃ. ৯১–১০৪)',
          'অধ্যায় ৭: গড় (পৃ. ১০৫–১১৪)',
        ],
      },
      {
        term: '৩য় প্রান্তিক',
        chapter: 'অধ্যায় ৮–১০: পরিমাপ, জ্যামিতি ও উপাত্ত বিন্যস্তকরণ',
        title: 'আয়ত-ত্রিভুজ ক্ষেত্রফল, চতুর্ভুজ ও বৃত্ত অঙ্কন, আয়তলেখ ও জনসংখ্যার ঘনত্ব',
        pages: '১১৫–১৮০',
        sessionsCount: 59,
        subLessons: [
          'অধ্যায় ৮: পরিমাপ (পৃ. ১১৫–১৪৮)',
          'অধ্যায় ৯: জ্যামিতি (পৃ. ১৪৯–১৭০)',
          'অধ্যায় ১০: উপাত্ত বিন্যস্তকরণ (পৃ. ১৭১–১৮০)',
        ],
      },
    ],
  },
  {
    classLevel: 'পঞ্চম শ্রেণি',
    subject: 'প্রাথমিক বিজ্ঞান',
    authorityNote: 'জাতীয় প্রাথমিক শিক্ষা একাডেমি (নেপ) ও এনসিটিবি সূচিপত্র — ২০২৬',
    scheduledWeekdays: [0, 1, 2, 4], // ৪ দিন
    durationMinutes: 40,
    termBanners: DEFAULT_TERM_BANNERS(
      'অধ্যায় ১–৪: জীবের আবাসস্থল, পারস্পরিক নির্ভরশীলতা, খাদ্য ও বয়ঃসন্ধিকাল (পৃষ্ঠা ০১–৩৯)',
      'অধ্যায় ৫–৯: পদার্থের গঠন, শক্তির রূপান্তর, বলের ধারণা, ভূমিরূপ ও পরিবেশ সংরক্ষণ (পৃষ্ঠা ৪০–৯০)',
      'অধ্যায় ১০–১৩ ও শব্দকোষ: পৃথিবীর গতি, জলবায়ু পরিবর্তন, প্রযুক্তি ও আইসিটি (পৃষ্ঠা ৯১–১৫৯)'
    ),
    prepDescription: COMMON_PREP_GENERAL('প্রাথমিক বিজ্ঞান'),
    units: [
      {
        term: '১ম প্রান্তিক',
        chapter: 'অধ্যায় ১–৪: জীবের আবাসস্থল, পারস্পরিক নির্ভরশীলতা, খাদ্য ও বয়ঃসন্ধিকাল',
        title: 'বাস্তুসংস্থান ও খাদ্যশৃঙ্খল, সালোকসংশ্লেষণ, সুষম খাদ্য ও জাঙ্কফুড বর্জন এবং বয়ঃসন্ধিকাল',
        pages: '১–৩৯',
        sessionsCount: 34,
        subLessons: [
          'অধ্যায় ১: জীবের আবাসস্থল (পৃ. ১–১০)',
          'অধ্যায় ২: জীব ও পরিবেশের পারস্পরিক নির্ভরশীলতা (পৃ. ১১–২১)',
          'অধ্যায় ৩: খাদ্য (পৃ. ২২–৩০)',
          'অধ্যায় ৪: বয়ঃসন্ধিকাল (পৃ. ৩১–৩৯)',
        ],
      },
      {
        term: '২য় প্রান্তিক',
        chapter: 'অধ্যায় ৫–৯: পদার্থের গঠন, শক্তির রূপান্তর, বলের ধারণা, ভূমিরূপ ও পরিবেশ সংরক্ষণ',
        title: 'পরমাণু-অণু, তাপ সঞ্চালন, মহাকর্ষ বল, ভূমিরূপ ও ভূমিক্ষয় এবং পরিবেশ সংরক্ষণ',
        pages: '৪০–৯০',
        sessionsCount: 35,
        subLessons: [
          'অধ্যায় ৫: পদার্থের গঠন (পৃ. ৪০–৪৭)',
          'অধ্যায় ৬: শক্তির রূপান্তর (পৃ. ৪৮–৬০)',
          'অধ্যায় ৭: বলের ধারণা (পৃ. ৬১–৭১)',
          'অধ্যায় ৮: ভূমিরূপ (পৃ. ৭২–৮৪)',
          'অধ্যায় ৯: পরিবেশ সংরক্ষণ (পৃ. ৮৫–৯০)',
        ],
      },
      {
        term: '৩য় প্রান্তিক',
        chapter: 'অধ্যায় ১০–১৩ ও শব্দকোষ: পৃথিবীর গতি, জলবায়ু পরিবর্তন, প্রযুক্তি ও আইসিটি',
        title: 'আহ্নিক ও বার্ষিক গতি, গ্রিনহাউস প্রভাব, আমাদের জীবনে প্রযুক্তি, স্ক্র্যাচ আইসিটি ও শব্দকোষ',
        pages: '৯১–১৫৯',
        sessionsCount: 35,
        subLessons: [
          'অধ্যায় ১০: পৃথিবীর গতি (পৃ. ৯১–১০১)',
          'অধ্যায় ১১: জলবায়ু পরিবর্তন (পৃ. ১০২–১১৭)',
          'অধ্যায় ১২: আমাদের জীবনে প্রযুক্তি (পৃ. ১১৮–১২৮)',
          'অধ্যায় ১৩: সমস্যা সমাধানে তথ্য ও যোগাযোগ প্রযুক্তি ও শব্দকোষ (পৃ. ১২৯–১৫৯)',
        ],
      },
    ],
  },
  {
    classLevel: 'পঞ্চম শ্রেণি',
    subject: 'বাংলাদেশ ও বিশ্বপরিচয়',
    authorityNote: 'জাতীয় প্রাথমিক শিক্ষা একাডেমি (নেপ) ও এনসিটিবি সূচিপত্র — ২০২৬',
    scheduledWeekdays: [0, 1, 4], // ৩ দিন
    durationMinutes: 40,
    termBanners: DEFAULT_TERM_BANNERS(
      'অধ্যায় ১–৫: জলবায়ু পরিবর্তন, আমরা মানুষ, ক্ষুদ্র নৃগোষ্ঠী, স্মরণীয় নেতা ও মুক্তিযুদ্ধ (পৃষ্ঠা ০১–৬০)',
      'অধ্যায় ৬–১০: ঐতিহাসিক নিদর্শন, দক্ষিণ এশিয়া, আন্তর্জাতিক সংস্থা, অধিকার-কর্তব্য ও নৈতিক আচরণ (পৃষ্ঠা ৬১–১১৪)',
      'অধ্যায় ১১–১৬ ও শব্দভাণ্ডার: যোগাযোগ মানচিত্র, বনভূমি, প্রাকৃতিক সম্পদ, জনসম্পদ, বাজেট ও জরুরি পরিস্থিতি (পৃষ্ঠা ১১৫–১৬৪)'
    ),
    prepDescription: COMMON_PREP_GENERAL('বাংলাদেশ ও বিশ্বপরিচয়'),
    units: [
      {
        term: '১ম প্রান্তিক',
        chapter: 'অধ্যায় ১–৫: জলবায়ু পরিবর্তন, আমরা মানুষ, ক্ষুদ্র নৃগোষ্ঠী, স্মরণীয় নেতা ও মুক্তিযুদ্ধ',
        title: 'জলবায়ুর প্রভাব, মানবিক সাম্য, ক্ষুদ্র নৃগোষ্ঠী সংস্কৃতি, জাতীয় নেতা ও ১৯৭১ মুক্তিযুদ্ধ',
        pages: '১–৬০',
        sessionsCount: 22,
        subLessons: [
          'অধ্যায় ১: জলবায়ু পরিবর্তন (পৃ. ১–৮)',
          'অধ্যায় ২: আমরা মানুষ (পৃ. ৯–১৮)',
          'অধ্যায় ৩: বাংলাদেশের ক্ষুদ্র নৃগোষ্ঠী (পৃ. ১৯–৩১)',
          'অধ্যায় ৪: আমাদের স্মরণীয় নেতা (পৃ. ৩২–৪০)',
          'অধ্যায় ৫: আমাদের মুক্তিযুদ্ধ (পৃ. ৪১–৬০)',
        ],
      },
      {
        term: '২য় প্রান্তিক',
        chapter: 'অধ্যায় ৬–১০: ঐতিহাসিক নিদর্শন, দক্ষিণ এশিয়া, আন্তর্জাতিক সংস্থা, অধিকার-কর্তব্য ও আচরণ',
        title: 'মহাস্থানগড়-লালবাগ, দক্ষিণ এশিয়ার বৈচিত্র্য, জাতিসংঘ-সার্ক, নাগরিক অধিকার ও নৈতিক আচরণ',
        pages: '৬১–১১৪',
        sessionsCount: 23,
        subLessons: [
          'অধ্যায় ৬: বাংলাদেশের ঐতিহাসিক স্থান ও নিদর্শন (পৃ. ৬১–৭৬)',
          'অধ্যায় ৭: দক্ষিণ এশিয়ার সাংস্কৃতিক বৈচিত্র্য (পৃ. ৭৭–৮৬)',
          'অধ্যায় ৮: আঞ্চলিক ও আন্তর্জাতিক সংস্থা (পৃ. ৮৭–৯৩)',
          'অধ্যায় ৯: রাষ্ট্র এবং সমাজে আমার অধিকার ও কর্তব্য (পৃ. ৯৪–১০৯)',
          'অধ্যায় ১০: নৈতিক ও সামাজিক আচরণ (পৃ. ১১০–১১৪)',
        ],
      },
      {
        term: '৩য় প্রান্তিক',
        chapter: 'অধ্যায় ১১–১৬ ও শব্দভাণ্ডার: মানচিত্র, বনভূমি, প্রাকৃতিক সম্পদ, জনসংখ্যা, বাজেট ও জরুরি পরিস্থিতি',
        title: 'যোগাযোগ মানচিত্র, সুন্দরবন ও পর্যটন, সম্পদ, জনসম্পদ, ব্যক্তিগত বাজেট-ব্যাংক ও জরুরি পরিস্থিতি',
        pages: '১১৫–১৬৪',
        sessionsCount: 23,
        subLessons: [
          'অধ্যায় ১১: বাংলাদেশের যোগাযোগ মানচিত্র (পৃ. ১১৫–১২৫)',
          'অধ্যায় ১২: বাংলাদেশের বনভূমি ও প্রাকৃতিক পর্যটন স্থান (পৃ. ১২৬–১৩২)',
          'অধ্যায় ১৩: বাংলাদেশের প্রাকৃতিক সম্পদ (পৃ. ১৩৩–১৪০)',
          'অধ্যায় ১৪: বাংলাদেশের জনসংখ্যা ও জনসম্পদ (পৃ. ১৪১–১৪৭)',
          'অধ্যায় ১৫: ব্যক্তিগত বাজেট ও ব্যাংক (পৃ. ১৪৮–১৫৩)',
          'অধ্যায় ১৬: জরুরি পরিস্থিতি ও শব্দভাণ্ডার (পৃ. ১৫৪–১৬৪)',
        ],
      },
    ],
  },

  // ==================== প্রাক-প্রাথমিক ====================
  {
    classLevel: 'প্রাক-প্রাথমিক',
    subject: 'আমার বই',
    authorityNote: 'এনসিটিবি / জাতীয় প্রাথমিক শিক্ষা একাডেমি — প্রাক-প্রাথমিক ২০২৬',
    scheduledWeekdays: [0, 1, 2, 3, 4],
    durationMinutes: 30,
    termBanners: DEFAULT_TERM_BANNERS(
      'পার্ট ১: নিজের পরিচয়, পরিবার, ছবি দেখা ও প্রাক-লেখন আঁচড় (পৃষ্ঠা ১–২০)',
      'পার্ট ২: স্বরবর্ণ পরিচিতি, রং-আকৃতি ও ১–১০ গণনা (পৃষ্ঠা ২১–৪৪)',
      'পার্ট ৩: ব্যঞ্জনবর্ণ, ১১–২০ গণনা ও পরিচ্ছন্নতা-প্রস্তুতি (পৃষ্ঠা ৪৫–৬৪)'
    ),
    prepDescription: COMMON_PREP_BN,
    units: [
      { term: '১ম প্রান্তিক', chapter: 'পাঠ ১–৪: পরিচয়, গল্প শোনা ও প্রাক-লেখন', title: 'নিজের নাম ও পরিবার পরিচিতি, বড় ছবি দেখে বলা, সোজা-বাঁকা-গোল দাগ', pages: '১–২০', sessionsCount: 56 },
      { term: '২য় প্রান্তিক', chapter: 'পাঠ ৫–৮: স্বরবর্ণ (অ–ঔ), মৌলিক রং ও ১–১০ গণনা', title: 'ধ্বনি ও ছবির সাথে স্বরবর্ণ, লাল-নীল-হলুদ রং এবং বাস্তব উপকরণ গণনা', pages: '২১–৪৪', sessionsCount: 57 },
      { term: '৩য় প্রান্তিক', chapter: 'পাঠ ৯–১২: ব্যঞ্জনবর্ণ (ক–ন), ১১–২০ গণনা ও স্বাস্থ্যবিধি', title: 'বর্ণ-ছবি মেলানো, ১১–২০ গণনা, হাত ধোয়া ও ১ম শ্রেণির প্রস্তুতি', pages: '৪৫–৬৪', sessionsCount: 59 },
    ],
  },
  {
    classLevel: 'প্রাক-প্রাথমিক',
    subject: 'এসো লিখতে শিখি (অনুশীলন খাতা)',
    authorityNote: 'এনসিটিবি প্রাক-প্রাথমিক অনুশীলন নির্দেশিকা — ২০২৬',
    scheduledWeekdays: [0, 2, 4],
    durationMinutes: 30,
    termBanners: DEFAULT_TERM_BANNERS(
      'অনুশীলন ১–৩: পেন্সিল ধরা, রেখা যোগ ও রং করা',
      'অনুশীলন ৪–৬: স্বরবর্ণ, A–M ও ১–১০ সংখ্যা লিখন',
      'অনুশীলন ৭–৯: ব্যঞ্জনবর্ণ, N–Z, ১১–২০ ও মুক্ত অঙ্কন'
    ),
    prepDescription: COMMON_PREP_GENERAL('এসো লিখতে শিখি'),
    units: [
      { term: '১ম প্রান্তিক', chapter: 'অনুশীলন ১–৩: প্রাক-লেখন আঁচড় ও রং করা', title: 'মোটা পেন্সিল গ্রিপ, বিন্দু যোগে রেখা ও দাগের ভেতরে রং করা', pages: '১–১৬', sessionsCount: 33 },
      { term: '২য় প্রান্তিক', chapter: 'অনুশীলন ৪–৬: স্বরবর্ণ, A–M ও ১–১০ লেখা', title: 'বালির ট্রে ও অনুশীলন খাতায় তীরচিহ্ন ধরে বর্ণ ও সংখ্যা লেখা', pages: '১৭–৩৬', sessionsCount: 34 },
      { term: '৩য় প্রান্তিক', chapter: 'অনুশীলন ৭–৯: ব্যঞ্জনবর্ণ, N–Z ও ১১–২০ লেখা', title: 'অক্ষর ও সংখ্যা অনুশীলন এবং নিজের নাম ও ছবি আঁকা', pages: '৩৭–৫৬', sessionsCount: 35 },
    ],
  },
  {
    classLevel: 'প্রাক-প্রাথমিক',
    subject: 'ছড়া, গল্প ও খেলা নির্দেশিকা',
    authorityNote: 'এনসিটিবি প্রাক-প্রাথমিক সহায়ক নির্দেশিকা — ২০২৬',
    scheduledWeekdays: [1, 3],
    durationMinutes: 30,
    termBanners: DEFAULT_TERM_BANNERS(
      'পার্ট ১: সকালের সমাবেশ, পরিচিত ছড়া ও কল্পনা কর্নার',
      'পার্ট ২: নৈতিক গল্প, দেশীয় খেলা ও পাতা-কাগজের কোলাজ',
      'পার্ট ৩: কণ্ঠভিনয়, সৃজনশীল নাচ-গান ও প্রদর্শনী'
    ),
    prepDescription: COMMON_PREP_GENERAL('ছড়া, গল্প ও খেলা'),
    units: [
      { term: '১ম প্রান্তিক', chapter: 'সমাবেশ ও ছড়া: আয় আয় চাঁদ মামা, হাট্টিমাটিম টিম', title: 'সকালের ব্যায়াম, অঙ্গভঙ্গিসহ ছড়া আবৃত্তি ও ব্লক কর্নারের খেলা', pages: '১–১৫', sessionsCount: 22 },
      { term: '২য় প্রান্তিক', chapter: 'গল্প বলা ও দেশীয় খেলা: শিয়াল-কাক, রুমাল চোর', title: 'বড় বই থেকে গল্প শোনা, দলীয় খেলা ও শুকনো পাতার কোলাজ তৈরি', pages: '১৬–৩০', sessionsCount: 24 },
      { term: '৩য় প্রান্তিক', chapter: 'শিশু আনন্দমেলা ও সৃজনশীল পরিবেশনা', title: 'গল্প অভিনয়, দলগত গান ও প্রাক-প্রাথমিক সমাপনী প্রদর্শনী', pages: '৩১–৪৫', sessionsCount: 23 },
    ],
  },
];

// Helper generator for Religion, Health Education, and Art & Craft across Classes 1–5
function buildCoCurricularAndReligionSyllabi(): SubjectAnnualSyllabus[] {
  const classes = [
    {
      name: 'প্রথম শ্রেণি',
      levelLabel: '১ম',
      religionDays: [1, 4], // সোম ও বৃহঃ (সপ্তাহে ২ দিন)
      healthDays: [3], // বুধ (১ দিন)
      artDays: [2], // মঙ্গল (১ দিন)
    },
    {
      name: 'দ্বিতীয় শ্রেণি',
      levelLabel: '২য়',
      religionDays: [1, 4], // সোম ও বৃহঃ (সপ্তাহে ২ দিন)
      healthDays: [2], // মঙ্গল (১ দিন)
      artDays: [3], // বুধ (১ দিন)
    },
    {
      name: 'তৃতীয় শ্রেণি',
      levelLabel: '৩য়',
      religionDays: [0, 3, 4], // রবি, বুধ, বৃহঃ (সপ্তাহে ৩ দিন)
      healthDays: [2, 4], // মঙ্গল, বৃহঃ (সপ্তাহে ২ দিন)
      artDays: [1, 3], // সোম, বুধ (সপ্তাহে ২ দিন)
    },
    {
      name: 'চতুর্থ শ্রেণি',
      levelLabel: '৪র্থ',
      religionDays: [1, 2, 3], // সোম, মঙ্গল, বুধ (সপ্তাহে ৩ দিন)
      healthDays: [0, 4], // রবি, বৃহঃ (সপ্তাহে ২ দিন)
      artDays: [1, 2], // সোম, মঙ্গল (সপ্তাহে ২ দিন)
    },
    {
      name: 'পঞ্চম শ্রেণি',
      levelLabel: '৫ম',
      religionDays: [0, 2, 4], // রবি, মঙ্গল, বৃহঃ (সপ্তাহে ৩ দিন)
      healthDays: [3], // বুধ (সপ্তাহে ১ দিন)
      artDays: [2, 4], // মঙ্গল, বৃহঃ (সপ্তাহে ২ দিন)
    },
  ];
  const out: SubjectAnnualSyllabus[] = [];

  const ISLAM_CLASS_SPECIFIC: Record<string, { termBanners: Record<TermKey, string>; units: LessonUnitSpec[] }> = {
    'তৃতীয় শ্রেণি': {
      termBanners: DEFAULT_TERM_BANNERS(
        'প্রথম ও দ্বিতীয় অধ্যায়: স্রষ্টা ও সৃষ্টি এবং রাসূল (স.) ও তাঁর সাহাবিগণের জীবনচরিত অনুসরণ (পৃষ্ঠা ০১–৩৯)',
        'তৃতীয় ও চতুর্থ অধ্যায়: নৈতিক ও মানবিক গুণাবলি অর্জন এবং ধর্মীয় সম্প্রীতি (পৃষ্ঠা ৪০–৫৯)',
        'পঞ্চম অধ্যায় ও পুনরালোচনা: জীবজগৎ ও প্রকৃতির প্রতি ভালোবাসা (পৃষ্ঠা ৬০–৬৮)'
      ),
      units: [
        {
          term: '১ম প্রান্তিক',
          chapter: 'প্রথম ও দ্বিতীয় অধ্যায়: স্রষ্টা ও সৃষ্টি এবং রাসূল (স.) ও সাহাবিগণের জীবনচরিত',
          title: 'আল্লাহ তায়ালার পরিচয় ও সৃষ্টি, পবিত্রতা এবং রাসূল (স.) ও সাহাবিগণের আদর্শ অনুসরণ',
          pages: '১–৩৯',
          sessionsCount: 22,
          subLessons: [
            'প্রথম অধ্যায়: স্রষ্টা ও সৃষ্টি (পৃ. ১–২৯)',
            'দ্বিতীয় অধ্যায়: রাসূল (স.) ও তাঁর সাহাবিগণের জীবনচরিত অনুসরণ (পৃ. ৩০–৩৯)',
          ],
        },
        {
          term: '২য় প্রান্তিক',
          chapter: 'তৃতীয় ও চতুর্থ অধ্যায়: নৈতিক ও মানবিক গুণাবলি অর্জন ও ধর্মীয় সম্প্রীতি',
          title: 'সততা-সদাচরণ ও মানবিক গুণাবলি অর্জন এবং সকল ধর্মের মানুষের সাথে সম্প্রীতি',
          pages: '৪০–৫৯',
          sessionsCount: 23,
          subLessons: [
            'তৃতীয় অধ্যায়: নৈতিক ও মানবিক গুণাবলি অর্জন (পৃ. ৪০–৪৯)',
            'চতুর্থ অধ্যায়: ধর্মীয় সম্প্রীতি (পৃ. ৫০–৫৯)',
          ],
        },
        {
          term: '৩য় প্রান্তিক',
          chapter: 'পঞ্চম অধ্যায়: জীবজগৎ ও প্রকৃতির প্রতি ভালোবাসা',
          title: 'গাছপালা, পশুপাখি ও প্রাকৃতিক পরিবেশের প্রতি দয়া ও ভালোবাসা এবং সমাপনী পুনরালোচনা',
          pages: '৬০–৬৮',
          sessionsCount: 23,
          subLessons: [
            'পঞ্চম অধ্যায়: জীবজগৎ ও প্রকৃতির প্রতি ভালোবাসা (পৃ. ৬০–৬৮)',
          ],
        },
      ],
    },
    'চতুর্থ শ্রেণি': {
      termBanners: DEFAULT_TERM_BANNERS(
        'প্রথম ও দ্বিতীয় অধ্যায়: আকাইদ ও ইবাদত এবং নবি-রাসূল ও সাহাবিগণের জীবনচরিত (পৃষ্ঠা ০১–৪৬)',
        'তৃতীয় ও চতুর্থ অধ্যায়: নৈতিক ও মানবিক গুণাবলি অর্জন এবং ধর্মীয় সম্প্রীতি (পৃষ্ঠা ৪৭–৬৮)',
        'পঞ্চম অধ্যায়: জীবজগৎ ও প্রকৃতির প্রতি ভালোবাসা (পৃষ্ঠা ৬৯–৭৬)'
      ),
      units: [
        {
          term: '১ম প্রান্তিক',
          chapter: 'প্রথম ও দ্বিতীয় অধ্যায়: আকাইদ ও ইবাদত এবং নবি-রাসূল ও সাহাবিগণের জীবনচরিত',
          title: 'আল্লাহর নাম, ইমানে মুফাসসাল, সালাত, কুরআন ও সূরা আল-কুরাইশ এবং ইবরাহিম-মুসা-মুহাম্মদ (স.)-উমর-আয়েশা (রা.)',
          pages: '১–৪৬',
          sessionsCount: 22,
          subLessons: [
            'প্রথম অধ্যায়: মহান আল্লাহর সুন্দরতম নামসমূহ ও ইমানে মুফাসসাল (পৃ. ১–৭)',
            'প্রথম অধ্যায়: ইবাদত, সালাতের আহকাম-আরকান ও সালাত আদায়ের নিয়ম (পৃ. ৮–১৭)',
            'প্রথম অধ্যায়: পবিত্র কুরআন তিলাওয়াত, সূরা আল-কুরাইশ ও অনুশীলনী-১ (পৃ. ১৭–২৭)',
            'দ্বিতীয় অধ্যায়: হজরত ইবরাহিম (আ.) ও হজরত মুসা (আ.) (পৃ. ২৮–৩৭)',
            'দ্বিতীয় অধ্যায়: মহানবি হজরত মুহাম্মদ (স.), হজরত উমর (রা.), হজরত আয়েশা (রা.) ও অনুশীলনী-২ (পৃ. ৩৭–৪৬)',
          ],
        },
        {
          term: '২য় প্রান্তিক',
          chapter: 'তৃতীয় ও চতুর্থ অধ্যায়: নৈতিক ও মানবিক গুণাবলি অর্জন ও ধর্মীয় সম্প্রীতি',
          title: 'ভালো-মন্দ ও ন্যায়-অন্যায়, উদারতা, পরোপকার, দেশপ্রেম এবং ধর্মীয় সম্প্রীতি ও সহাবস্থান',
          pages: '৪৭–৬৮',
          sessionsCount: 23,
          subLessons: [
            'তৃতীয় অধ্যায়: ভালো-মন্দ ও ন্যায়-অন্যায়, উদারতা, পরোপকার ও দেশপ্রেম (পৃ. ৪৭–৬০)',
            'চতুর্থ অধ্যায়: ধর্মীয় সম্প্রীতির গুরুত্ব, উত্তম আচরণ ও শান্তিপূর্ণ সহাবস্থান (পৃ. ৬১–৬৮)',
          ],
        },
        {
          term: '৩য় প্রান্তিক',
          chapter: 'পঞ্চম অধ্যায়: জীবজগৎ ও প্রকৃতির প্রতি ভালোবাসা',
          title: 'মানব কল্যাণে সৃষ্টিজগৎ, মহান আল্লাহর সৃষ্টির প্রতি ভালোবাসা ও অনুশীলনী-৫',
          pages: '৬৯–৭৬',
          sessionsCount: 23,
          subLessons: [
            'পঞ্চম অধ্যায়: মানব কল্যাণে সৃষ্টিজগৎ (পৃ. ৬৯–৭১)',
            'পঞ্চম অধ্যায়: মহান আল্লাহর সৃষ্টির প্রতি ভালোবাসা ও অনুশীলনী-৫ (পৃ. ৭২–৭৬)',
          ],
        },
      ],
    },
    'পঞ্চম শ্রেণি': {
      termBanners: DEFAULT_TERM_BANNERS(
        'প্রথম ও দ্বিতীয় অধ্যায়: আকাইদ ও ইবাদত এবং নবি-রাসূল ও সাহাবিগণের জীবনচরিত (পৃষ্ঠা ০১–৫৩)',
        'তৃতীয় ও চতুর্থ অধ্যায়: নৈতিক ও মানবিক গুণাবলি অর্জন এবং ধর্মীয় সম্প্রীতি (পৃষ্ঠা ৫৪–৭১)',
        'পঞ্চম অধ্যায়: জীবজগৎ ও প্রকৃতির প্রতি ভালোবাসা (পৃষ্ঠা ৭২–৮০)'
      ),
      units: [
        {
          term: '১ম প্রান্তিক',
          chapter: 'প্রথম ও দ্বিতীয় অধ্যায়: আকাইদ ও ইবাদত এবং নবি-রাসূল ও সাহাবিগণের জীবনচরিত',
          title: 'একত্ববাদ, শিরক, সালাত-সাওম-জাকাত-হজ-কুরবানি, কুরআন ও সূরা আল-কাওসার এবং দাউদ-ঈসা-মুহাম্মদ (স.)-উসমান-আলী-ফাতেমা (রা.)',
          pages: '১–৫৩',
          sessionsCount: 22,
          subLessons: [
            'প্রথম অধ্যায়: মহান আল্লাহ ও তার একত্ববাদ ও শিরক (পৃ. ১–৬)',
            'প্রথম অধ্যায়: সালাত, সাওম, জাকাত, হজ ও কুরবানি (পৃ. ৭–২৩)',
            'প্রথম অধ্যায়: পবিত্র কুরআন তিলাওয়াত, সূরা আল-কাওসার ও অনুশীলনী-১ (পৃ. ২৩–৩৫)',
            'দ্বিতীয় অধ্যায়: হজরত দাউদ (আ.), হজরত ঈসা (আ.) ও মহানবি হজরত মুহাম্মদ (স.) (পৃ. ৩৬–৪৪)',
            'দ্বিতীয় অধ্যায়: হজরত উসমান (রা.), হজরত আলী (রা.), হজরত ফাতেমা (রা.) ও অনুশীলনী-২ (পৃ. ৪৫–৫৩)',
          ],
        },
        {
          term: '২য় প্রান্তিক',
          chapter: 'তৃতীয় ও চতুর্থ অধ্যায়: নৈতিক ও মানবিক গুণাবলি অর্জন ও ধর্মীয় সম্প্রীতি',
          title: 'আত্মত্যাগ, পারস্পরিক শ্রদ্ধাবোধ, পরমতসহিষ্ণুতা, দেশপ্রেম এবং মদিনা সনদ ও ধর্মীয় সম্প্রীতি',
          pages: '৫৪–৭১',
          sessionsCount: 23,
          subLessons: [
            'তৃতীয় অধ্যায়: আত্মত্যাগ, পারস্পরিক শ্রদ্ধাবোধ, পরমতসহিষ্ণুতা ও দেশপ্রেম (পৃ. ৫৪–৬৫)',
            'চতুর্থ অধ্যায়: ধর্মীয় সম্প্রীতির পরিচয়-গুরুত্ব ও মদিনা সনদ (পৃ. ৬৬–৭১)',
          ],
        },
        {
          term: '৩য় প্রান্তিক',
          chapter: 'পঞ্চম অধ্যায়: জীবজগৎ ও প্রকৃতির প্রতি ভালোবাসা',
          title: 'জীববৈচিত্র্যের গুরুত্ব, মানুষ ও জীবজগতের প্রতি দয়া ও ভালোবাসা এবং অনুশীলনী-৫',
          pages: '৭২–৮০',
          sessionsCount: 23,
          subLessons: [
            'পঞ্চম অধ্যায়: জীববৈচিত্র্যের গুরুত্ব (পৃ. ৭২–৭৫)',
            'পঞ্চম অধ্যায়: মানুষ ও জীবজগতের প্রতি দয়া ও ভালোবাসা ও অনুশীলনী-৫ (পৃ. ৭৫–৮০)',
          ],
        },
      ],
    },
  };

  const HINDU_CLASS_SPECIFIC: Record<string, { termBanners: Record<TermKey, string>; units: LessonUnitSpec[] }> = {
    'তৃতীয় শ্রেণি': {
      termBanners: DEFAULT_TERM_BANNERS(
        'প্রথম ও দ্বিতীয় অধ্যায়: স্রষ্টা-সৃষ্টি ও উপাসনা এবং আদর্শ জীবনচরিত (পৃষ্ঠা ০১–২৯)',
        'তৃতীয় ও চতুর্থ অধ্যায়: নৈতিক গুণাবলি এবং ধর্মগ্রন্থ, পূজা-পার্বণ ও শান্তিপূর্ণ সহাবস্থান (পৃষ্ঠা ৩০–৭০)',
        'পঞ্চম অধ্যায়: প্রকৃতি ও পরিবেশ এবং দেশপ্রেম (পৃষ্ঠা ৭১–৯০)'
      ),
      units: [
        {
          term: '১ম প্রান্তিক',
          chapter: 'প্রথম ও দ্বিতীয় অধ্যায়: স্রষ্টা ও সৃষ্টি, উপাসনা ও প্রার্থনা এবং আদর্শ জীবনচরিত',
          title: 'স্রষ্টা ও সৃষ্টি, সর্বশক্তিমান ঈশ্বর, উপাসনা-প্রার্থনা এবং ধর্মীয় ব্যক্তিত্ব ও জীবনাদর্শ',
          pages: '১–২৯',
          sessionsCount: 22,
          subLessons: [
            'প্রথম অধ্যায়: স্রষ্টা ও সৃষ্টি, সর্বশক্তিমান ঈশ্বর, ঈশ্বরকে ভালোবাসা ও উপাসনা-প্রার্থনা (পৃ. ১–১৬)',
            'দ্বিতীয় অধ্যায়: ধর্মীয় ব্যক্তিত্ব ও জীবনাদর্শ অনুসরণ (পৃ. ১৭–২৯)',
          ],
        },
        {
          term: '২য় প্রান্তিক',
          chapter: 'তৃতীয় ও চতুর্থ অধ্যায়: নৈতিক গুণাবলি এবং ধর্মগ্রন্থ, পূজা-পার্বণ ও সহাবস্থান',
          title: 'মানবিকতা, পরোপকার, ন্যায়-অন্যায়; হিন্দুধর্মগ্রন্থ, দেব-দেবী, পূজা-পার্বণ ও শান্তিপূর্ণ সহাবস্থান',
          pages: '৩০–৭০',
          sessionsCount: 23,
          subLessons: [
            'তৃতীয় অধ্যায়: মানবিকতা, পরোপকার, ন্যায়-অন্যায় ও সকলের তরে সকলে আমরা (পৃ. ৩০–৪৩)',
            'চতুর্থ অধ্যায়: হিন্দুধর্মগ্রন্থ ও দেব-দেবী (পৃ. ৪৪–৫৭)',
            'চতুর্থ অধ্যায়: পূজা-পার্বণ, অন্য ধর্মাবলম্বীদের ধর্মগ্রন্থ ও শান্তিপূর্ণ সহাবস্থান (পৃ. ৫৮–৭০)',
          ],
        },
        {
          term: '৩য় প্রান্তিক',
          chapter: 'পঞ্চম অধ্যায়: প্রকৃতি ও পরিবেশ এবং দেশপ্রেম',
          title: 'মানুষ-প্রকৃতি ও জীব, প্রকৃতির বিপর্যয় মানুষেরই বিপর্যয়, জীবসেবা ও দেশপ্রেম',
          pages: '৭১–৯০',
          sessionsCount: 22,
          subLessons: [
            'পঞ্চম অধ্যায়: মানুষ-প্রকৃতি ও জীব, প্রকৃতির বিপর্যয় ও জীবসেবা (পৃ. ৭১–৮৩)',
            'পঞ্চম অধ্যায়: দেশপ্রেম ও এসো দেশকে ভালোবাসি (পৃ. ৮৪–৯০)',
          ],
        },
      ],
    },
    'চতুর্থ শ্রেণি': {
      termBanners: DEFAULT_TERM_BANNERS(
        'প্রথম ও দ্বিতীয় অধ্যায়: স্রষ্টা-সৃষ্টি ও উপাসনা এবং আদর্শ জীবনচরিত (পৃষ্ঠা ০১–৩৩)',
        'তৃতীয় ও চতুর্থ অধ্যায়: নৈতিক ও মানবিক গুণাবলি এবং ধর্মগ্রন্থ, দেব-দেবী, যোগব্যায়াম ও তীর্থক্ষেত্র (পৃষ্ঠা ৩৪–৮৬)',
        'পঞ্চম অধ্যায়: জীবসেবা ও দেশপ্রেম (পৃষ্ঠা ৮৭–১০৩)'
      ),
      units: [
        {
          term: '১ম প্রান্তিক',
          chapter: 'প্রথম ও দ্বিতীয় অধ্যায়: স্রষ্টা-সৃষ্টি, উপাসনা ও প্রার্থনা এবং আদর্শ জীবনচরিত',
          title: 'স্রষ্টা ও সৃষ্টি, উপাসনা ও প্রার্থনা এবং মুনি-ঋষি, মহাপুরুষ ও মহীয়সী নারী',
          pages: '১–৩৩',
          sessionsCount: 22,
          subLessons: [
            'প্রথম অধ্যায়: স্রষ্টা ও সৃষ্টি এবং উপাসনা ও প্রার্থনা (পৃ. ১–১৩)',
            'দ্বিতীয় অধ্যায়: মুনি-ঋষি, মহাপুরুষ ও মহীয়সী নারী ও জীবনাদর্শ অনুসরণ (পৃ. ১৪–৩৩)',
          ],
        },
        {
          term: '২য় প্রান্তিক',
          chapter: 'তৃতীয় ও চতুর্থ অধ্যায়: নৈতিক গুণাবলি এবং ধর্মগ্রন্থ, পূজা-পার্বণ, যোগব্যায়াম ও তীর্থক্ষেত্র',
          title: 'ত্যাগ, উদারতা, পরমতসহিষ্ণুতা, বিশেষ চাহিদাসম্পন্ন শিশু; ধর্মগ্রন্থ, দেব-দেবী, যোগব্যায়াম, মন্দির ও সহাবস্থান',
          pages: '৩৪–৮৬',
          sessionsCount: 23,
          subLessons: [
            'তৃতীয় অধ্যায়: ত্যাগ, উদারতা, পরমতসহিষ্ণুতা ও বিশেষ চাহিদাসম্পন্ন শিশুর প্রতি ভালোবাসা (পৃ. ৩৪–৫৫)',
            'চতুর্থ অধ্যায়: হিন্দুধর্মগ্রন্থ, দেব-দেবী ও পূজা-পার্বণ (পৃ. ৫৬–৬৯)',
            'চতুর্থ অধ্যায়: যোগব্যায়াম ও আসন, মন্দির ও তীর্থক্ষেত্র ও শান্তিপূর্ণ সহাবস্থান (পৃ. ৭০–৮৬)',
          ],
        },
        {
          term: '৩য় প্রান্তিক',
          chapter: 'পঞ্চম অধ্যায়: জীবসেবা ও দেশপ্রেম',
          title: 'মানুষ, প্রকৃতি ও জীবজগৎ, জীবসেবা এবং দেশপ্রেম অনুশীলন',
          pages: '৮৭–১০৩',
          sessionsCount: 22,
          subLessons: [
            'পঞ্চম অধ্যায়: মানুষ, প্রকৃতি ও জীবজগৎ এবং জীবসেবা (পৃ. ৮৭–৯৭)',
            'পঞ্চম অধ্যায়: দেশপ্রেম (পৃ. ৯৯–১০৩)',
          ],
        },
      ],
    },
    'পঞ্চম শ্রেণি': {
      termBanners: DEFAULT_TERM_BANNERS(
        'প্রথম ও দ্বিতীয় অধ্যায়: সৃষ্টিকর্তা ও হিন্দুধর্মের স্বরূপ এবং অবতার ও আদর্শ জীবনচরিত (পৃষ্ঠা ০১–৪০)',
        'তৃতীয় ও চতুর্থ অধ্যায়: নৈতিক গুণাবলি এবং ধর্মগ্রন্থ, দেব-দেবী ও পূজা, মন্দির ও তীর্থক্ষেত্র (পৃষ্ঠা ৪১–৮১)',
        'পঞ্চম অধ্যায়: জীবসেবা ও দেশপ্রেম (পৃষ্ঠা ৮২–৯৬)'
      ),
      units: [
        {
          term: '১ম প্রান্তিক',
          chapter: 'প্রথম ও দ্বিতীয় অধ্যায়: সৃষ্টিকর্তা ও হিন্দুধর্মের স্বরূপ এবং অবতার ও আদর্শ জীবনচরিত',
          title: 'হিন্দুধর্ম-ঈশ্বরের স্বরূপ, জন্মান্তর ও কর্মফল, অনুশাসন, স্তব-স্তোত্র-প্রার্থনা এবং অবতার ও আদর্শ জীবনচরিত',
          pages: '১–৪০',
          sessionsCount: 22,
          subLessons: [
            'প্রথম অধ্যায়: হিন্দুধর্ম, সৃষ্টিকর্তা ও ঈশ্বরের স্বরূপ, জন্মান্তর-কর্মফল, অনুশাসন ও স্তব-স্তোত্র (পৃ. ১–২০)',
            'দ্বিতীয় অধ্যায়: অবতার ও আদর্শ জীবনচরিত (পৃ. ২১–৪০)',
          ],
        },
        {
          term: '২য় প্রান্তিক',
          chapter: 'তৃতীয় ও চতুর্থ অধ্যায়: নৈতিক ও মানবিক গুণাবলি এবং ধর্মগ্রন্থ, পূজা ও তীর্থক্ষেত্র',
          title: 'সহমর্মিতা, পারস্পরিক শ্রদ্ধাবোধ, সদাচার; হিন্দুধর্মগ্রন্থ, দেব-দেবী ও পূজা এবং মন্দির ও তীর্থক্ষেত্র',
          pages: '৪১–৮১',
          sessionsCount: 23,
          subLessons: [
            'তৃতীয় অধ্যায়: সহমর্মিতা, পারস্পরিক শ্রদ্ধাবোধ ও সদাচার (পৃ. ৪১–৫৫)',
            'চতুর্থ অধ্যায়: হিন্দুধর্মগ্রন্থ, দেব-দেবী ও পূজা এবং মন্দির ও তীর্থক্ষেত্র (পৃ. ৫৬–৮১)',
          ],
        },
        {
          term: '৩য় প্রান্তিক',
          chapter: 'পঞ্চম অধ্যায়: জীবসেবা ও দেশপ্রেম',
          title: 'মানুষ, প্রকৃতি ও ঈশ্বর, জীবসেবা এবং দেশপ্রেম ও সমাপনী পুনরালোচনা',
          pages: '৮২–৯৬',
          sessionsCount: 22,
          subLessons: [
            'পঞ্চম অধ্যায়: মানুষ, প্রকৃতি ও ঈশ্বর (পৃ. ৮২–৮৭)',
            'পঞ্চম অধ্যায়: জীবসেবা ও দেশপ্রেম (পৃ. ৮৮–৯৬)',
          ],
        },
      ],
    },
  };

  for (const cls of classes) {
    const islamOverride = ISLAM_CLASS_SPECIFIC[cls.name];
    // ইসলাম শিক্ষা
    out.push({
      classLevel: cls.name,
      subject: 'ইসলাম শিক্ষা',
      authorityNote: `জাতীয় প্রাথমিক শিক্ষা একাডেমি (নেপ) ও এনসিটিবি সূচিপত্র — ${cls.levelLabel} শ্রেণি ২০২৬`,
      scheduledWeekdays: cls.religionDays,
      durationMinutes: 40,
      termBanners:
        islamOverride?.termBanners ||
        DEFAULT_TERM_BANNERS(
          'প্রথম ও দ্বিতীয় অধ্যায় (স্রষ্টা ও সৃষ্টি, ইবাদত ও পবিত্রতা)',
          'তৃতীয় ও চতুর্থ অধ্যায় (আখলাক, সত্যবাদিতা ও কুরআন-সূরা শিক্ষা)',
          'পঞ্চম অধ্যায় ও পুনরালোচনা (নবি-রাসুলদের জীবনাদর্শ ও মানবসেবা)'
        ),
      prepDescription: COMMON_PREP_GENERAL('ইসলাম শিক্ষা'),
      units: islamOverride?.units || [
        { term: '১ম প্রান্তিক', chapter: '১ম–২য় অধ্যায়: ইমান ও ইবাদত', title: 'মহান আল্লাহর পরিচয়, কালিমা, অজু-পবিত্রতা ও সালাতের গুরুত্ব', pages: '১–২৮', sessionsCount: 22 },
        { term: '২য় প্রান্তিক', chapter: '৩য়–৪র্থ অধ্যায়: আখলাক ও কুরআন শিক্ষা', title: 'সত্যবাদিতা, মাতা-পিতার প্রতি সম্মান, সহপাঠীর সাথে সদাচরণ ও ছোট সূরা', pages: '২৯–৫৬', sessionsCount: 23 },
        { term: '৩য় প্রান্তিক', chapter: '৫ম অধ্যায়: জীবনাদর্শ ও সম্প্রীতি', title: 'মহানবি (সা.)-এর আদর্শ, পরিবেশ-জীবজগতের প্রতি ভালোবাসা ও সমাপনী অনুশীলন', pages: '৫৭–৭৬', sessionsCount: 23 },
      ],
    });

    const hinduOverride = HINDU_CLASS_SPECIFIC[cls.name];
    // হিন্দুধর্ম শিক্ষা
    out.push({
      classLevel: cls.name,
      subject: 'হিন্দুধর্ম শিক্ষা',
      authorityNote: `জাতীয় প্রাথমিক শিক্ষা একাডেমি (নেপ) ও এনসিটিবি সূচিপত্র — ${cls.levelLabel} শ্রেণি ২০২৬`,
      scheduledWeekdays: cls.religionDays,
      durationMinutes: 40,
      termBanners:
        hinduOverride?.termBanners ||
        DEFAULT_TERM_BANNERS(
          'প্রথম ও দ্বিতীয় অধ্যায় (স্রষ্টা, ধর্মগ্রন্থ ও আদর্শ জীবনচরিত)',
          'তৃতীয় ও চতুর্থ অধ্যায় (ধর্মীয় উৎসব, পূজা-পার্বণ ও নৈতিক শিক্ষা)',
          'পঞ্চম অধ্যায় ও পুনরালোচনা (সদাচার, পরোপকার ও পরিবেশ রক্ষা)'
        ),
      prepDescription: COMMON_PREP_GENERAL('হিন্দুধর্ম শিক্ষা'),
      units: hinduOverride?.units || [
        { term: '১ম প্রান্তিক', chapter: '১ম–২য় অধ্যায়: ঈশ্বর ও ধর্মগ্রন্থ পরিচয়', title: 'স্রষ্টার মহিমা, প্রার্থনা-শ্লোক ও মহাপুরুষ-মহীয়সী নারীর জীবনী', pages: '১–২৬', sessionsCount: 22 },
        { term: '২য় প্রান্তিক', chapter: '৩য়–৪র্থ অধ্যায়: পূজা-পার্বণ ও নৈতিক গুণাবলি', title: 'শারদীয় উৎসব, গুরুজনের প্রতি শ্রদ্ধা ও সত্য ও ন্যায়ের পথ অনুসরণ', pages: '২৭–৫৪', sessionsCount: 23 },
        { term: '৩য় প্রান্তিক', chapter: '৫ম অধ্যায়: সদাচার ও সামাজিক সম্প্রীতি', title: 'জীবের প্রতি দয়া, পরিচ্ছন্নতা ও সামগ্রিক পুনরালোচনা', pages: '৫৫–৭৪', sessionsCount: 22 },
      ],
    });

    // বৌদ্ধধর্ম শিক্ষা
    out.push({
      classLevel: cls.name,
      subject: 'বৌদ্ধধর্ম শিক্ষা',
      authorityNote: `জাতীয় প্রাথমিক শিক্ষা একাডেমি (নেপ), ময়মনসিংহ — ${cls.levelLabel} শ্রেণি ২০২৬`,
      scheduledWeekdays: cls.religionDays,
      durationMinutes: 40,
      termBanners: DEFAULT_TERM_BANNERS(
        'প্রথম ও দ্বিতীয় অধ্যায় (গৌতম বুদ্ধের জীবনী ও ত্রিশরণ বন্দনা)',
        'তৃতীয় ও চতুর্থ অধ্যায় (পঞ্চশীল, মৈত্রী-করুণা ও জাতকের গল্প)',
        'পঞ্চম অধ্যায় ও পুনরালোচনা (বৌদ্ধ উৎসব, অহিংসা ও সুশৃঙ্খল জীবন)'
      ),
      prepDescription: COMMON_PREP_GENERAL('বৌদ্ধধর্ম শিক্ষা'),
      units: [
        { term: '১ম প্রান্তিক', chapter: '১ম–২য় অধ্যায়: বুদ্ধ জীবনী ও ত্রিরত্ন', title: 'সিদ্ধার্থের শৈশব, বুদ্ধ-ধর্ম-সংঘ বন্দনা ও পঞ্চশীলের প্রাথমিক শিক্ষা', pages: '১–২৬', sessionsCount: 22 },
        { term: '২য় প্রান্তিক', chapter: '৩য়–৪র্থ অধ্যায়: জাতকের গল্প ও মৈত্রী ভাবনা', title: 'সকল প্রাণীর প্রতি দয়া, সত্য কথা বলা ও নৈতিক শিক্ষামূলক জাতক', pages: '২৭–৫৪', sessionsCount: 23 },
        { term: '৩য় প্রান্তিক', chapter: '৫ম অধ্যায়: পূর্ণিমা উৎসব ও কুশলকর্ম', title: 'বুদ্ধ পূর্ণিমা, প্রবারণা পূর্ণিমা ও মানবকল্যাণমূলক আচরণ অনুশীলন', pages: '৫৫–৭৪', sessionsCount: 23 },
      ],
    });

    // খ্রিষ্টধর্ম শিক্ষা
    out.push({
      classLevel: cls.name,
      subject: 'খ্রিষ্টধর্ম শিক্ষা',
      authorityNote: `জাতীয় প্রাথমিক শিক্ষা একাডেমি (নেপ), ময়মনসিংহ — ${cls.levelLabel} শ্রেণি ২০২৬`,
      scheduledWeekdays: cls.religionDays,
      durationMinutes: 40,
      termBanners: DEFAULT_TERM_BANNERS(
        'প্রথম ও দ্বিতীয় অধ্যায় (সৃষ্টিকর্তা ঈশ্বর ও যিশু খ্রিষ্টের শৈশব)',
        'তৃতীয় ও চতুর্থ অধ্যায় (ক্ষমা, ভালোবাসা ও প্রতিবেশীর সেবা)',
        'পঞ্চম অধ্যায় ও পুনরালোচনা (ধর্মীয় উৎসব, সৎ জীবন ও কৃতজ্ঞতা)'
      ),
      prepDescription: COMMON_PREP_GENERAL('খ্রিষ্টধর্ম শিক্ষা'),
      units: [
        { term: '১ম প্রান্তিক', chapter: '১ম–২য় অধ্যায়: ঈশ্বরের সৃষ্টি ও যিশুর শিক্ষা', title: 'প্রার্থনা, ঈশ্বরের ভালোবাসা ও যিশু খ্রিষ্টের শৈশব ও করুণা', pages: '১–২৫', sessionsCount: 22 },
        { term: '২য় প্রান্তিক', chapter: '৩য়–৪র্থ অধ্যায়: ক্ষমা, সহমর্মিতা ও সত্যবাদিতা', title: 'উত্তম শমরীয়ের উপমা, মাতা-পিতার বাধ্যতা ও শান্তি প্রতিষ্ঠা', pages: '২৬–৫২', sessionsCount: 23 },
        { term: '৩য় প্রান্তিক', chapter: '৫ম অধ্যায়: বড়দিন, ইস্টার ও মানবসেবা', title: 'সৃষ্টি ও প্রকৃতির যত্ন, কৃতজ্ঞতা প্রকাশ ও বার্ষিক পুনরালোচনা', pages: '৫৩–৭২', sessionsCount: 23 },
      ],
    });

    // শারীরিক ও মানসিক স্বাস্থ্য শিক্ষা
    out.push({
      classLevel: cls.name,
      subject: 'শারীরিক ও মানসিক স্বাস্থ্য শিক্ষা',
      authorityNote: `জাতীয় প্রাথমিক শিক্ষা একাডেমি (নেপ), ময়মনসিংহ — ${cls.levelLabel} শ্রেণি ২০২৬`,
      scheduledWeekdays: cls.healthDays,
      durationMinutes: 35,
      termBanners: DEFAULT_TERM_BANNERS(
        '১ম প্রান্তিক: প্রাত্যহিক সমাবেশ, পিটি, দেহভঙ্গি ও ব্যক্তিগত পরিচ্ছন্নতা',
        '২য় প্রান্তিক: দলীয় খেলাধুলা, মানসিক প্রশান্তি ও পুষ্টিকর খাদ্যাভ্যাস',
        '৩য় প্রান্তিক: প্রাথমিক চিকিৎসা, নিরাপদ ক্রীড়া ও বার্ষিক ক্রীড়া প্রস্তুতি'
      ),
      prepDescription: COMMON_PREP_GENERAL('শারীরিক ও মানসিক স্বাস্থ্য শিক্ষা'),
      units: [
        { term: '১ম প্রান্তিক', chapter: 'অংশ ১: প্রাত্যহিক সমাবেশ ও পিটি (১–৬)', title: 'সঠিক দেহভঙ্গিতে দাঁড়ানো, শপথ, জাতীয় সংগীত ও হাত-পায়ের ব্যায়াম', pages: '১–২০', sessionsCount: 11 },
        { term: '২য় প্রান্তিক', chapter: 'অংশ ২: দেশীয় খেলা ও মানসিক স্বাস্থ্য', title: 'কানামাছি, গোল্লাছুট, দৌড়-ঝাঁপ, রাগ নিয়ন্ত্রণ ও বন্ধুত্বপূর্ণ আচরণ', pages: '২১–৪২', sessionsCount: 11 },
        { term: '৩য় প্রান্তিক', chapter: 'অংশ ৩: নিরাপদ আচরণ ও প্রাথমিক স্বাস্থ্যরক্ষা', title: 'ছোট আঘাতে প্রাথমিক যত্ন, বিশ্রাম-ঘুম ও ক্রীড়ানৈপুণ্য প্রদর্শন', pages: '৪৩–৬০', sessionsCount: 11 },
      ],
    });

    // শিল্পকলা
    out.push({
      classLevel: cls.name,
      subject: 'শিল্পকলা',
      authorityNote: `জাতীয় প্রাথমিক শিক্ষা একাডেমি (নেপ), ময়মনসিংহ — ${cls.levelLabel} শ্রেণি ২০২৬`,
      scheduledWeekdays: cls.artDays,
      durationMinutes: 35,
      termBanners: DEFAULT_TERM_BANNERS(
        '১ম প্রান্তিক: চারু ও কারুকলা (রেখা, আকৃতি, প্রাকৃতিক ছবি অঙ্কন)',
        '২য় প্রান্তিক: সংগীত ও নৃত্যকলা (দেশাত্মবোধক গান ও ছন্দ-তাল)',
        '৩য় প্রান্তিক: কাগজের কারুকাজ, মাটির মডেল ও নাট্যকলা অভিনয়'
      ),
      prepDescription: COMMON_PREP_GENERAL('শিল্পকলা'),
      units: [
        { term: '১ম প্রান্তিক', chapter: 'ইউনিট ১: চারু ও কারুকলা — রঙ ও রেখার খেলা', title: 'জাতীয় পতাকা, শাপলা ফুল, ফল-সবজি ও গ্রামের দৃশ্য অঙ্কন-রঙ করা', pages: '১–২৪', sessionsCount: 12 },
        { term: '২য় প্রান্তিক', chapter: 'ইউনিট ২: সংগীত ও নৃত্যকলা অনুশীলন', title: 'জাতীয় সংগীত, রবীন্দ্র-নজরুল ও লোকগীতির তাল-সুর এবং সহজ ছন্দ', pages: '২৫–৪৮', sessionsCount: 11 },
        { term: '৩য় প্রান্তিক', chapter: 'ইউনিট ৩: কারুশিল্প ও নাট্যকলা', title: 'কাগজের নৌকা/ফুল, মাটির খেলনা তৈরি ও গল্পভিত্তিক ছোট নাট্যাভিনয়', pages: '৪৯–৭২', sessionsCount: 12 },
      ],
    });
  }

  return out;
}

const ALL_SYLLABI: SubjectAnnualSyllabus[] = [
  ...ANNUAL_SUBJECT_SYLLABI_2026,
  ...buildCoCurricularAndReligionSyllabi(),
];

export function getSubjectAnnualSyllabus(
  classLevel: string,
  subject: string
): SubjectAnnualSyllabus | undefined {
  return ALL_SYLLABI.find((s) => s.classLevel === classLevel && s.subject === subject);
}

const scheduleCache = new Map<string, DateWisePlanRow[]>();

export interface BuildDateWiseScheduleResult {
  year: number;
  syllabus: SubjectAnnualSyllabus | undefined;
  localizedAuthorityNote: string;
  termDateLabels: Record<TermKey, string>;
  rows: DateWisePlanRow[];
  totalWorkingDays: number;
  totalSubjectSessions: number;
}

export function buildDateWiseSchedule(
  classLevel: string,
  subject: string,
  year: number = 2026
): BuildDateWiseScheduleResult {
  const safeYear = clampPlanYear(year);
  const yearBn = toBanglaDigit(safeYear);
  const calMeta = buildCalendarMetaForYear(safeYear);
  const baseSyllabus = getSubjectAnnualSyllabus(classLevel, subject);

  const termDateLabels: Record<TermKey, string> = {
    '১ম প্রান্তিক': `০১ জানুয়ারি – ${formatIsoShortBn(calMeta.term1EndIso)}`,
    '২য় প্রান্তিক': `${formatIsoShortBn(calMeta.term2StartIso)} – ${formatIsoShortBn(calMeta.term2EndIso)}`,
    '৩য় প্রান্তিক': `${formatIsoShortBn(calMeta.term3StartIso)} – ৩১ ডিসেম্বর`,
  };

  if (!baseSyllabus) {
    return {
      year: safeYear,
      syllabus: undefined,
      localizedAuthorityNote: `জাতীয় প্রাথমিক শিক্ষা একাডেমি (নেপ) কাঠামো — ${yearBn}`,
      termDateLabels,
      rows: [],
      totalWorkingDays: calMeta.totalWorkingDays,
      totalSubjectSessions: 0,
    };
  }

  const localizedAuthorityNote = baseSyllabus.authorityNote.replace(/২০২৬/g, yearBn);
  const syllabus: SubjectAnnualSyllabus =
    safeYear === 2026
      ? baseSyllabus
      : {
          ...baseSyllabus,
          authorityNote: localizedAuthorityNote,
          termBanners: {
            '১ম প্রান্তিক': baseSyllabus.termBanners['১ম প্রান্তিক'].replace(/২০২৬/g, yearBn),
            '২য় প্রান্তিক': baseSyllabus.termBanners['২য় প্রান্তিক'].replace(/২০২৬/g, yearBn),
            '৩য় প্রান্তিক': baseSyllabus.termBanners['৩য় প্রান্তিক'].replace(/২০২৬/g, yearBn),
          },
        };

  const cacheKey = `${safeYear}__${classLevel}__${subject}`;
  const cached = scheduleCache.get(cacheKey);
  if (cached) {
    const totalSubjectSessions = cached.filter(
      (r) => r.dayType === 'preparatory' || (r.dayType === 'teaching' && r.isScheduledForSubject)
    ).length;
    return {
      year: safeYear,
      syllabus,
      localizedAuthorityNote,
      termDateLabels,
      rows: cached,
      totalWorkingDays: calMeta.totalWorkingDays,
      totalSubjectSessions,
    };
  }

  const isDailyCoreSubject = syllabus.scheduledWeekdays.length === 5;
  const yearDays = calMeta.days;
  const firstPrepDayIso =
    yearDays.find((d) => d.dayType === 'preparatory')?.isoDate || `${safeYear}-01-01`;

  // Group scheduled teaching dates per term
  const teachingDaysByTerm: Record<TermKey, CalendarDay2026[]> = {
    '১ম প্রান্তিক': [],
    '২য় প্রান্তিক': [],
    '৩য় প্রান্তিক': [],
  };
  const prepDays: CalendarDay2026[] = [];

  for (const day of yearDays) {
    if (day.dayType === 'preparatory') {
      if (
        day.isoDate === firstPrepDayIso ||
        isDailyCoreSubject ||
        syllabus.scheduledWeekdays.includes(day.weekdayIdx)
      ) {
        prepDays.push(day);
      }
    } else if (day.dayType === 'teaching') {
      if (syllabus.scheduledWeekdays.includes(day.weekdayIdx)) {
        teachingDaysByTerm[day.term].push(day);
      }
    }
  }

  // Assign a lesson entry to every scheduled teaching day in each term
  interface AssignedLesson {
    chapterTitle: string;
    topicDetail: string;
    pageNumber: string;
    sessionNum: number;
  }

  const assignedByIso = new Map<string, AssignedLesson>();
  let runningSession = 0;

  // Assign Prep Phase (Jan 1 – Jan 13)
  let prepCount = 0;
  for (const day of prepDays) {
    if (day.isoDate === firstPrepDayIso) {
      const info = syllabus.prepDescription(0, day.isoDate);
      assignedByIso.set(day.isoDate, {
        chapterTitle: 'শুভেচ্ছা বিনিময় ও পাঠ্যবই বিতরণ',
        topicDetail: info.topic,
        pageNumber: info.pages,
        sessionNum: 0,
      });
    } else {
      prepCount += 1;
      runningSession += 1;
      const info = syllabus.prepDescription(prepCount, day.isoDate);
      assignedByIso.set(day.isoDate, {
        chapterTitle: 'প্রস্তুতিমূলক পাঠ (পঠন ও লিখন দক্ষতা উন্নয়ন)',
        topicDetail: info.topic,
        pageNumber: info.pages,
        sessionNum: runningSession,
      });
    }
  }

  // Distribute Units smoothly across each Term's teaching days
  (['১ম প্রান্তিক', '২য় প্রান্তিক', '৩য় প্রান্তিক'] as TermKey[]).forEach((termKey) => {
    const termDays = teachingDaysByTerm[termKey];
    const termUnits = syllabus.units.filter((u) => u.term === termKey);
    if (termDays.length === 0 || termUnits.length === 0) return;

    const totalUnitWeight = termUnits.reduce((acc, u) => acc + Math.max(1, u.sessionsCount), 0);
    // Reserve last 2 days of each term for পুনরালোচনা / মূল্যায়ন ও ফলাবর্তন if termDays > 5
    const reviewSlots = termDays.length >= 8 ? 2 : termDays.length >= 4 ? 1 : 0;
    const lessonSlotsCount = termDays.length - reviewSlots;

    // Allocate day counts proportionally to unit weights
    const allocatedCounts = termUnits.map((u) =>
      Math.max(1, Math.floor((u.sessionsCount / totalUnitWeight) * lessonSlotsCount))
    );
    let currentSum = allocatedCounts.reduce((a, b) => a + b, 0);
    let idx = 0;
    while (currentSum < lessonSlotsCount) {
      allocatedCounts[idx % allocatedCounts.length] += 1;
      currentSum += 1;
      idx += 1;
    }
    while (currentSum > lessonSlotsCount && allocatedCounts.some((c) => c > 1)) {
      const maxIdx = allocatedCounts.indexOf(Math.max(...allocatedCounts));
      allocatedCounts[maxIdx] -= 1;
      currentSum -= 1;
    }

    let dayCursor = 0;
    termUnits.forEach((unit, uIdx) => {
      const count = allocatedCounts[uIdx];
      const subs = unit.subLessons && unit.subLessons.length > 0 ? unit.subLessons : null;

      for (let part = 1; part <= count && dayCursor < lessonSlotsCount; part++) {
        const day = termDays[dayCursor];
        dayCursor += 1;
        runningSession += 1;

        let partLabel: string;
        let resolvedPage = unit.pages;

        if (subs && subs.length > 0) {
          const subIdx = Math.min(subs.length - 1, Math.floor(((part - 1) / count) * subs.length));
          const subText = subs[subIdx];
          const pageMatch = subText.match(/(?:\(পৃ\.\s*|p\.\s*)([০-৯0-9]+(?:[–\-][০-৯0-9]+)?)\)/);
          if (pageMatch) {
            resolvedPage = pageMatch[1];
          }
          const cleanSub = subText.replace(/\s*\((?:পৃ\.|p\.)\s*[০-৯0-9]+(?:[–\-][০-৯0-9]+)?\)/g, '').trim();
          const sameSubStart = Math.ceil((subIdx * count) / subs.length) + 1;
          const sameSubEnd = Math.min(count, Math.ceil(((subIdx + 1) * count) / subs.length));
          const subSpan = Math.max(1, sameSubEnd - sameSubStart + 1);
          const subPart = Math.max(1, part - sameSubStart + 1);

          partLabel =
            subSpan === 1
              ? cleanSub
              : subPart === subSpan && subSpan >= 3
              ? `${cleanSub} — অনুশীলন ও মূল্যায়ন`
              : `${cleanSub} (পর্ব-${toBanglaDigit(subPart)}/${toBanglaDigit(subSpan)})`;
        } else {
          partLabel =
            count === 1
              ? unit.title
              : part === count && count >= 3
              ? `${unit.title} — অনুশীলন ও পুনরালোচনা`
              : `${unit.title} (পর্ব-${toBanglaDigit(part)}/${toBanglaDigit(count)})`;
        }

        assignedByIso.set(day.isoDate, {
          chapterTitle: unit.chapter,
          topicDetail: partLabel,
          pageNumber: resolvedPage,
          sessionNum: runningSession,
        });
      }
    });

    // Review / Feedback days right before Term Exam
    for (let r = dayCursor; r < termDays.length; r++) {
      const day = termDays[r];
      runningSession += 1;
      const isLast = r === termDays.length - 1;
      assignedByIso.set(day.isoDate, {
        chapterTitle: `${termKey} পুনরালোচনা`,
        topicDetail: isLast
          ? `${termKey} মূল্যায়ন/ফিডব্যাক ও প্রস্তুতি`
          : `${termKey} সিলেবাসের সার্বিক পুনরালোচনা ও সংশোধনমূলক কাজ`,
        pageNumber: termUnits[termUnits.length - 1]?.pages || '',
        sessionNum: runningSession,
      });
    }
  });

  // Precompute monthly working day counts & monthly subject class counts
  const monthWorkingDays = new Array(12).fill(0);
  const monthSubjectClasses = new Array(12).fill(0);

  for (const day of yearDays) {
    const isWorking =
      day.dayType === 'preparatory' ||
      day.dayType === 'teaching' ||
      day.dayType === 'exam' ||
      day.dayType === 'survey_result';
    if (isWorking) {
      monthWorkingDays[day.monthIndex] += 1;
    }
    if (assignedByIso.has(day.isoDate) && (assignedByIso.get(day.isoDate)?.sessionNum || 0) > 0) {
      monthSubjectClasses[day.monthIndex] += 1;
    }
  }

  let seenTerm2Banner = false;
  let seenTerm3Banner = false;
  let prevMonth = -1;

  const rows: DateWisePlanRow[] = yearDays.map((day) => {
    const isFirstDayOfMonth = day.monthIndex !== prevMonth;
    prevMonth = day.monthIndex;

    let termBannerBefore: string | undefined;
    if (day.sl === 1) {
      termBannerBefore = syllabus.termBanners['১ম প্রান্তিক'];
    } else if (!seenTerm2Banner && day.term === '২য় প্রান্তিক') {
      seenTerm2Banner = true;
      termBannerBefore = syllabus.termBanners['২য় প্রান্তিক'];
    } else if (!seenTerm3Banner && day.term === '৩য় প্রান্তিক') {
      seenTerm3Banner = true;
      termBannerBefore = syllabus.termBanners['৩য় প্রান্তিক'];
    }

    const assigned = assignedByIso.get(day.isoDate);
    let sessionLabel = '';
    let chapterTitle = '';
    let topicDetail = '';
    let pageNumber = '';
    let isScheduledForSubject = false;

    if (day.dayType === 'weekly_holiday' || day.dayType === 'govt_holiday') {
      topicDetail = day.holidayOrActivity || 'সরকারি ছুটি';
    } else if (day.dayType === 'exam') {
      sessionLabel =
        day.term === '১ম প্রান্তিক'
          ? 'প্রথম প্রান্তিক মূল্যায়ন'
          : day.term === '২য় প্রান্তিক'
          ? 'দ্বিতীয় প্রান্তিক মূল্যায়ন'
          : 'তৃতীয় প্রান্তিক মূল্যায়ন';
      topicDetail = day.holidayOrActivity || 'পরীক্ষা';
    } else if (day.dayType === 'survey_result') {
      topicDetail = day.holidayOrActivity || 'শিশু জরিপ / ফলাফল';
    } else if (assigned) {
      isScheduledForSubject = true;
      if (assigned.sessionNum === 0) {
        sessionLabel = 'বই বিতরণ';
      } else {
        sessionLabel = `সেশন-${toBanglaDigit(assigned.sessionNum)}`;
      }
      chapterTitle = assigned.chapterTitle;
      topicDetail = assigned.topicDetail;
      pageNumber = assigned.pageNumber;
    } else {
      // Working day when this subject does not have a routine slot (marked × in NAPE plan)
      sessionLabel = '—';
      topicDetail = '× (রুটিন অনুযায়ী অন্য বিষয়ের পাঠদান)';
    }

    const remark = isFirstDayOfMonth
      ? `মোট কর্মদিবস ${toBanglaDigit(monthWorkingDays[day.monthIndex])} দিন; ${subject} ক্লাস ${toBanglaDigit(monthSubjectClasses[day.monthIndex])}টি`
      : '';

    return {
      id: `${classLevel}__${subject}__${day.isoDate}`,
      sl: day.sl,
      isoDate: day.isoDate,
      dateBn: day.dateBn,
      monthIndex: day.monthIndex,
      monthNameBn: day.monthNameBn,
      monthShortLabel: day.monthShortLabel,
      weekdayIdx: day.weekdayIdx,
      weekdayBn: day.weekdayBn,
      term: day.term,
      dayType: day.dayType,
      isScheduledForSubject,
      sessionLabel,
      chapterTitle,
      topicDetail,
      pageNumber,
      remark,
      monthTotalWorkingDays: monthWorkingDays[day.monthIndex],
      monthTotalSubjectClasses: monthSubjectClasses[day.monthIndex],
      isFirstDayOfMonth,
      termBannerBefore,
    };
  });

  scheduleCache.set(cacheKey, rows);

  return {
    year: safeYear,
    syllabus,
    localizedAuthorityNote,
    termDateLabels,
    rows,
    totalWorkingDays: calMeta.totalWorkingDays,
    totalSubjectSessions: runningSession,
  };
}

export function buildDailyLessonPlanFromRow(
  row: DateWisePlanRow,
  classLevel: string,
  subject: string,
  durationMinutes = 40
): LessonPlanItem {
  const isEnglish = subject === 'English for Today';
  return {
    id: `dw-daily-${row.id}`,
    classLevel,
    subject,
    term: row.term,
    partLabel: row.term === '১ম প্রান্তিক' ? 'পার্ট ১' : row.term === '২য় প্রান্তিক' ? 'পার্ট ২' : 'পার্ট ৩',
    chapter: `${row.chapterTitle || subject} (${row.dateBn}, ${row.weekdayBn}${row.pageNumber ? ` · পৃষ্ঠা: ${row.pageNumber}` : ''})`,
    lessonTitle: `${row.sessionLabel ? `${row.sessionLabel}: ` : ''}${row.topicDetail}`,
    duration: `${toBanglaDigit(durationMinutes)} মিনিট`,
    learningOutcomes: isEnglish
      ? [
          `Students will be able to understand and practice "${row.topicDetail}" accurately.`,
          'Students will participate actively in pair/group work and oral-written activities.',
        ]
      : [
          `"${row.topicDetail}" বিষয়ের মূল ধারণা স্পষ্টভাবে বুঝতে ও বলতে পারবে।`,
          `পাঠ্যবইয়ের (${row.pageNumber || 'নির্ধারিত'} পৃষ্ঠা) সংশ্লিষ্ট কাজ ও অনুশীলনী সঠিকভাবে সম্পন্ন করতে পারবে।`,
        ],
    materials: [
      `${subject} পাঠ্যবই (${classLevel})`,
      'শিক্ষক সহায়িকা (TG)',
      'ফ্ল্যাশকার্ড / চার্ট / বাস্তব উপকরণ',
      'চক, ডাস্টার ও বোর্ড',
    ],
    warmUp: isEnglish
      ? 'Greeting students warmly, checking prior knowledge through 2–3 quick questions and a short rhyme/action song.'
      : 'শিক্ষার্থীদের সাথে কুশল বিনিময়, পরিচিত ছড়া/গল্প ও পূর্বদিনের পাঠের ওপর ২–৩টি প্রশ্নের মাধ্যমে পূর্বজ্ঞান যাচাই।',
    presentation: isEnglish
      ? [
          `Introduce today's lesson (${row.chapterTitle}) on page ${row.pageNumber || 'relevant page'} clearly with visual aids.`,
          `Demonstrate pronunciation/concept step by step: ${row.topicDetail}.`,
          'Conduct pair work and small-group guided practice while monitoring slow learners.',
        ]
      : [
          `বাস্তব ও অর্ধবাস্তব (ছবি/চার্ট) উপকরণের সাহায্যে "${row.chapterTitle || subject}" পাঠটি উপস্থাপন।`,
          `পাঠ্যবইয়ের ${row.pageNumber ? `${row.pageNumber} নং` : 'নির্ধারিত'} পৃষ্ঠা খুলে শিক্ষক আদর্শ পাঠ/সমাধান প্রদর্শন করবেন: ${row.topicDetail}।`,
          'জোড়ায় ও ছোট দলে শিক্ষার্থীদের অনুশীলনের সুযোগ দিয়ে ঘুরে ঘুরে ফিডব্যাক প্রদান।',
        ],
    evaluation: isEnglish
      ? [
          'Ask 3–4 students randomly to read/answer orally from today’s activity.',
          'Check written classwork of at least 5 students and provide immediate corrective feedback.',
        ]
      : [
          'দৈবচয়নে ৩–৪ জন শিক্ষার্থীকে পাঠের মূল অংশ মৌখিকভাবে বলতে/পড়তে বলা।',
          'খাতায় বা বোর্ডে নির্ধারিত সংক্ষিপ্ত কাজ লিখিয়ে সঠিকতা যাচাই ও ফলাবর্তন দেওয়া।',
        ],
    homework: isEnglish
      ? `Practice today's lesson (${row.topicDetail}, page ${row.pageNumber || 'textbook'}) cleanly in the notebook at home.`
      : `বাড়ি থেকে "${row.topicDetail}" অংশটি (পৃষ্ঠা: ${row.pageNumber || 'নির্ধারিত'}) ভালোভাবে পড়ে ও অনুশীলনী খাতায় লিখে আনবে।`,
  };
}
