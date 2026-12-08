import React, { useRef, useState } from 'react';
import { BookMarked } from 'lucide-react';
import { PageShell } from '../components/PageShell';
import { TextbookAndGuidePanel } from '../components/TextbookAndGuidePanel';
import { BookChapterItem, ChapterOrganizedBook } from '../data/bookChapters';
import { RouteKey, TeacherProfile } from '../types';
import { exportElementToA4Pdf } from '../utils/pdfExport';
import { triggerSmartPrint } from '../utils/printHelper';
import { smartExportWord } from '../utils/wordExport';

interface TextbooksPageProps {
  profile: TeacherProfile;
  onNavigate: (route: RouteKey) => void;
}

export const TextbooksPage: React.FC<TextbooksPageProps> = ({
  onNavigate,
}) => {
  const [selectedClass, setSelectedClass] = useState<string>('সকল শ্রেণি');
  const [exportingPdf, setExportingPdf] = useState(false);
  const [exportingWord, setExportingWord] = useState(false);
  const sheetRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    triggerSmartPrint({
      element: sheetRef.current,
      filename: `nctb-textbooks-toc-${selectedClass}`,
    });
  };

  const handleExportPdf = async () => {
    if (!sheetRef.current || exportingPdf) return;
    setExportingPdf(true);
    try {
      await exportElementToA4Pdf(sheetRef.current, `nctb-textbooks-${selectedClass}`);
    } finally {
      setExportingPdf(false);
    }
  };

  const handleExportWord = async () => {
    if (!sheetRef.current || exportingWord) return;
    setExportingWord(true);
    try {
      await smartExportWord({
        element: sheetRef.current,
        filename: `nctb-textbooks-${selectedClass}`,
        preserveColors: true,
      });
    } finally {
      setExportingWord(false);
    }
  };

  const handleCreateDailyPlanFromChapter = (
    book: ChapterOrganizedBook,
    _chapter: BookChapterItem
  ) => {
    try {
      window.sessionStorage.setItem(
        'lp_jump_target',
        JSON.stringify({
          classLevel: book.entry.classLevel,
          subject: book.entry.subject,
        })
      );
    } catch {
      // ignore storage failure
    }
    onNavigate('lesson_plan');
  };

  return (
    <PageShell
      title="পাঠ্যবই (NCTB সূচিপত্র ও পৃষ্ঠাভিত্তিক)"
      subtitle="প্রাক-প্রাথমিক থেকে পঞ্চম শ্রেণির সকল বিষয়ের সূচিপত্র অনুযায়ী পৃষ্ঠা-বাই-পৃষ্ঠা পাঠ্যবই এবং মূল NCTB PDF থেকে টেক্সট যুক্ত করার সুবিধা"
      onNavigate={onNavigate}
      onPrint={handlePrint}
      printLabel="সূচি প্রিন্ট"
      onExportPdf={handleExportPdf}
      exportingPdf={exportingPdf}
      pdfLabel="PDF সংরক্ষণ"
      onExportWord={handleExportWord}
      exportingWord={exportingWord}
      wordLabel="Word (.docx)"
      actions={
        <button
          type="button"
          onClick={() => onNavigate('lesson_plan')}
          className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 text-xs sm:text-sm font-semibold text-emerald-900 hover:bg-emerald-100 transition-colors whitespace-nowrap"
        >
          <BookMarked className="h-4 w-4" aria-hidden="true" />
          <span>দৈনিক পাঠ পরিকল্পনা</span>
        </button>
      }
    >
      <TextbookAndGuidePanel
        mode="textbooks"
        sheetRef={sheetRef}
        selectedClass={selectedClass}
        onChangeSelectedClass={setSelectedClass}
        onNavigate={onNavigate}
        onCreateDailyPlanFromChapter={handleCreateDailyPlanFromChapter}
      />
    </PageShell>
  );
};

export default TextbooksPage;
