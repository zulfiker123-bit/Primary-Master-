import React, { useState, useEffect } from 'react';
import { Bell, Calendar, SlidersHorizontal } from 'lucide-react';
import { PageShell } from '../components/PageShell';
import { NoticeItem, RouteKey } from '../types';

interface NoticesPageProps {
  notices: NoticeItem[];
  onNavigate: (route: RouteKey) => void;
  onMarkAllRead: () => void;
}

export default function NoticesPage({
  notices,
  onNavigate,
  onMarkAllRead,
}: NoticesPageProps) {
  const [filterCat, setFilterCat] = useState<string>('সকল');

  useEffect(() => {
    onMarkAllRead();
  }, [onMarkAllRead, notices.length]);

  const activeNotices = notices.filter((n) => n.isActive !== false);
  const filtered = activeNotices.filter(
    (n) => filterCat === 'সকল' || n.category === filterCat
  );

  return (
    <PageShell
      title="অফিসিয়াল নোটিশ বোর্ড"
      subtitle="বিদ্যালয়ের প্রশাসনিক বিজ্ঞপ্তি, নির্দেশনা ও অফিসিয়াল নোটিশ"
      onNavigate={onNavigate}
      actions={
        <button
          type="button"
          onClick={() => onNavigate('admin_dashboard')}
          className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 text-xs font-semibold text-white hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0"
        >
          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          <span>নোটিশ পরিচালনা</span>
        </button>
      }
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-base font-bold text-slate-900">প্রকাশিত নোটিশসমূহ</h2>
        <div className="flex flex-wrap gap-2">
          {['সকল', 'অফিসিয়াল নোটিশ', 'অ্যাপ আপডেট', 'প্রশিক্ষণ বিজ্ঞপ্তি'].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilterCat(cat)}
              className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                filterCat === cat
                  ? 'bg-blue-600 text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-white border border-slate-200 p-8 text-center space-y-3">
          <p className="text-sm text-slate-500">
            এই বিভাগে বর্তমানে কোনো প্রকাশিত নোটিশ নেই।
          </p>
          <button
            type="button"
            onClick={() => onNavigate('admin_dashboard')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>ড্যাশবোর্ড থেকে নতুন নোটিশ যোগ করুন</span>
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((notice) => (
            <article
              key={notice.id}
              className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-xs space-y-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <div className="flex items-center gap-2">
                  <Bell className="h-4 w-4 text-blue-600" />
                  <span className="font-semibold text-blue-700">{notice.category}</span>
                  {notice.isImportant && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-rose-600">গুরুত্বপূর্ণ</span>
                    </>
                  )}
                </div>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  {notice.date}
                </span>
              </div>

              <h3 className="text-base sm:text-lg font-bold text-slate-900">{notice.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{notice.body}</p>
            </article>
          ))}
        </div>
      )}
    </PageShell>
  );
}
