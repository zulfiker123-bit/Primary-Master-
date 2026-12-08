import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Calendar, ChevronDown, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { toBanglaDigit } from '../utils/bangla';

export interface CalendarAvailableDate {
  isoKey: string;
  dateBn: string;
  weekdayBn: string;
  label: string;
}

interface BanglaCalendarPickerProps {
  selectedDate: string; // 'সকল তারিখ' | 'YYYY-MM-DD'
  onSelectDate: (isoOrAll: string) => void;
  availableDates: CalendarAvailableDate[];
  todayIso: string;
  id?: string;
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

const WEEKDAYS_SHORT_BN = ['রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহঃ', 'শুক্র', 'শনি'];

const pad2 = (n: number): string => (n < 10 ? `0${n}` : String(n));

export const BanglaCalendarPicker: React.FC<BanglaCalendarPickerProps> = ({
  selectedDate,
  onSelectDate,
  availableDates,
  todayIso,
  id,
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const availableMap = useMemo(() => {
    const map = new Map<string, CalendarAvailableDate>();
    for (const d of availableDates) {
      map.set(d.isoKey, d);
    }
    return map;
  }, [availableDates]);

  const initialMonthMeta = useMemo(() => {
    const targetIso =
      selectedDate !== 'সকল তারিখ'
        ? selectedDate
        : availableMap.has(todayIso)
        ? todayIso
        : todayIso.startsWith('2026-')
        ? todayIso
        : availableDates[0]?.isoKey || '2026-01-01';
    const [yStr, mStr] = targetIso.split('-');
    const y = Number(yStr) || 2026;
    const m = (Number(mStr) || 1) - 1;
    return { year: y, month: Math.max(0, Math.min(11, m)) };
  }, [selectedDate, todayIso, availableMap, availableDates]);

  const [viewYear, setViewYear] = useState<number>(initialMonthMeta.year);
  const [viewMonth, setViewMonth] = useState<number>(initialMonthMeta.month);

  useEffect(() => {
    if (selectedDate !== 'সকল তারিখ') {
      const [yStr, mStr] = selectedDate.split('-');
      const y = Number(yStr);
      const m = Number(mStr) - 1;
      if (Number.isFinite(y) && m >= 0 && m <= 11) {
        setViewYear(y);
        setViewMonth(m);
      }
    }
  }, [selectedDate]);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  const calendarCells = useMemo(() => {
    const firstWeekday = new Date(Date.UTC(viewYear, viewMonth, 1)).getUTCDay();
    const daysInMonth = new Date(Date.UTC(viewYear, viewMonth + 1, 0)).getUTCDate();
    const cells: Array<{
      dayNum: number;
      isoKey: string;
      weekdayIdx: number;
    } | null> = [];

    for (let i = 0; i < firstWeekday; i++) {
      cells.push(null);
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const isoKey = `${viewYear}-${pad2(viewMonth + 1)}-${pad2(d)}`;
      const weekdayIdx = (firstWeekday + d - 1) % 7;
      cells.push({ dayNum: d, isoKey, weekdayIdx });
    }
    return cells;
  }, [viewYear, viewMonth]);

  const monthActiveCount = useMemo(() => {
    const prefix = `${viewYear}-${pad2(viewMonth + 1)}-`;
    let count = 0;
    for (const d of availableDates) {
      if (d.isoKey.startsWith(prefix)) count += 1;
    }
    return count;
  }, [availableDates, viewYear, viewMonth]);

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const selectedMeta = selectedDate !== 'সকল তারিখ' ? availableMap.get(selectedDate) : null;
  const displayLabel = useMemo(() => {
    if (selectedDate === 'সকল তারিখ') {
      return `সকল তারিখ (${toBanglaDigit(availableDates.length)} কর্মদিবস)`;
    }
    if (selectedMeta) {
      return `${selectedMeta.label}${selectedDate === todayIso ? ' — আজ' : ''}`;
    }
    const [y, m, d] = selectedDate.split('-');
    if (y && m && d) {
      const dt = new Date(`${selectedDate}T00:00:00Z`);
      const wd = WEEKDAYS_SHORT_BN[dt.getUTCDay()] || '';
      return `${toBanglaDigit(d)}/${toBanglaDigit(m)}/${toBanglaDigit(y)}${wd ? ` (${wd})` : ''}`;
    }
    return selectedDate;
  }, [selectedDate, selectedMeta, availableDates.length, todayIso]);

  return (
    <div ref={containerRef} className="relative">
      <div className="flex items-center gap-1">
        <button
          id={id}
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-haspopup="dialog"
          className={`w-full flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-sm transition-colors ${
            open
              ? 'border-blue-600 bg-white ring-2 ring-blue-100'
              : selectedDate !== 'সকল তারিখ'
              ? 'border-emerald-500 bg-emerald-50/60 text-emerald-950 font-semibold'
              : 'border-slate-300 bg-slate-50 text-slate-900 font-medium hover:bg-white'
          }`}
        >
          <span className="flex items-center gap-2 min-w-0">
            <Calendar
              className={`h-4 w-4 shrink-0 ${
                selectedDate !== 'সকল তারিখ' ? 'text-emerald-700' : 'text-blue-600'
              }`}
              aria-hidden="true"
            />
            <span className="truncate tabular-nums">{displayLabel}</span>
          </span>
          <ChevronDown
            className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
              open ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>

        {selectedDate !== 'সকল তারিখ' && (
          <button
            type="button"
            onClick={() => onSelectDate('সকল তারিখ')}
            title="তারিখ ফিল্টার মুছুন"
            aria-label="তারিখ ফিল্টার মুছুন"
            className="shrink-0 rounded-xl border border-slate-200 bg-slate-50 p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {open && (
        <div
          role="dialog"
          aria-label="ক্যালেন্ডার থেকে তারিখ নির্বাচন"
          className="absolute left-0 top-full mt-2 z-50 w-[310px] sm:w-[340px] rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xl"
        >
          {/* Month & Year Navigation */}
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-100">
            <button
              type="button"
              onClick={handlePrevMonth}
              aria-label="পূর্ববর্তী মাস"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-1.5 flex-1 justify-center">
              <select
                aria-label="মাস নির্বাচন"
                value={viewMonth}
                onChange={(e) => setViewMonth(Number(e.target.value))}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-bold text-slate-800 focus:border-blue-600 focus:outline-none"
              >
                {MONTH_NAMES_BN.map((mName, idx) => (
                  <option key={mName} value={idx}>
                    {mName}
                  </option>
                ))}
              </select>
              <select
                aria-label="সাল নির্বাচন"
                value={viewYear}
                onChange={(e) => setViewYear(Number(e.target.value))}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-bold text-slate-800 tabular-nums focus:border-blue-600 focus:outline-none"
              >
                {[2025, 2026, 2027, 2028].map((yr) => (
                  <option key={yr} value={yr}>
                    {toBanglaDigit(yr)}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={handleNextMonth}
              aria-label="পরবর্তী মাস"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Month Active Summary */}
          <div className="py-1.5 text-center text-[11px] font-medium text-slate-500">
            {monthActiveCount > 0 ? (
              <span>
                {MONTH_NAMES_BN[viewMonth]} {toBanglaDigit(viewYear)}:{' '}
                <strong className="text-emerald-700">
                  {toBanglaDigit(monthActiveCount)}টি কর্মদিবসে
                </strong>{' '}
                পাঠ পরিকল্পনা রয়েছে
              </span>
            ) : (
              <span className="text-amber-700">
                এই মাসে নির্ধারিত সেশন নেই (জানুয়ারি–নভেম্বর ২০২৬ দেখুন)
              </span>
            )}
          </div>

          {/* Weekday Headers */}
          <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-bold pb-1.5">
            {WEEKDAYS_SHORT_BN.map((dayLabel, idx) => {
              const isWeekend = idx === 5 || idx === 6;
              return (
                <div
                  key={dayLabel}
                  className={isWeekend ? 'text-rose-600 py-1' : 'text-slate-600 py-1'}
                >
                  {dayLabel}
                </div>
              );
            })}
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-1">
            {calendarCells.map((cell, idx) => {
              if (!cell) {
                return <div key={`empty-${idx}`} className="h-9" />;
              }
              const isSelected = selectedDate === cell.isoKey;
              const isToday = todayIso === cell.isoKey;
              const isWeekend = cell.weekdayIdx === 5 || cell.weekdayIdx === 6;
              const hasPlans = availableMap.has(cell.isoKey);

              return (
                <button
                  key={cell.isoKey}
                  type="button"
                  onClick={() => {
                    onSelectDate(cell.isoKey);
                    setOpen(false);
                  }}
                  title={
                    hasPlans
                      ? `${toBanglaDigit(cell.dayNum)} ${MONTH_NAMES_BN[viewMonth]} — পাঠ পরিকল্পনা রয়েছে`
                      : isWeekend
                      ? 'সাপ্তাহিক ছুটি'
                      : 'সরকারি ছুটি / পরীক্ষা / নির্ধারিত সেশন নেই'
                  }
                  className={`relative h-9 rounded-lg flex flex-col items-center justify-center text-xs transition-colors tabular-nums ${
                    isSelected
                      ? 'bg-blue-600 text-white font-bold shadow-xs'
                      : hasPlans
                      ? 'bg-emerald-50/80 text-slate-900 font-bold hover:bg-emerald-100 border border-emerald-200/80'
                      : isWeekend
                      ? 'text-rose-500 hover:bg-rose-50/70'
                      : 'text-slate-400 hover:bg-slate-100'
                  } ${isToday && !isSelected ? 'ring-1 ring-blue-500' : ''}`}
                >
                  <span>{toBanglaDigit(cell.dayNum)}</span>
                  {hasPlans && (
                    <span
                      className={`h-1 w-1 rounded-full mt-0.5 ${
                        isSelected ? 'bg-white' : 'bg-emerald-600'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Legend & Quick Actions */}
          <div className="mt-3 pt-2.5 border-t border-slate-100 space-y-2">
            <div className="flex items-center justify-between text-[10px] text-slate-500 px-0.5">
              <span className="inline-flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-emerald-600 inline-block" />
                পাঠ পরিকল্পনা আছে
              </span>
              <span className="text-rose-600 font-medium">শুক্র ও শনি: সাপ্তাহিক ছুটি</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onSelectDate(todayIso);
                  setOpen(false);
                }}
                className="flex-1 rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-1.5 text-xs font-bold text-emerald-900 hover:bg-emerald-100"
              >
                আজকের তারিখ
              </button>
              <button
                type="button"
                onClick={() => {
                  onSelectDate('সকল তারিখ');
                  setOpen(false);
                }}
                className="flex-1 rounded-lg bg-slate-100 border border-slate-200 px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-200"
              >
                সকল তারিখ
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
