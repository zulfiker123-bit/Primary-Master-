import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Award, CheckCircle2, FileCheck, FileText } from 'lucide-react';
import { DPE_LOGO_SRC, GOVT_MONOGRAM_SRC } from '../components/OfficialEmblems';
import { PageShell } from '../components/PageShell';
import { CLASS_LEVELS } from '../data/curriculum';
import { getEvaluationSchemasForClass, resolveSubjectDetail2026 } from '../data/evaluationSchema2026';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { EvaluationRecord, RouteKey, Student, TeacherProfile } from '../types';
import { calculateGpaGrade, getFormattedBanglaDate, toBanglaDigit } from '../utils/bangla';
import { exportElementToA4Pdf } from '../utils/pdfExport';
import { triggerSmartPrint } from '../utils/printHelper';
import { smartExportWord } from '../utils/wordExport';

export type CertificateDocType = 'general' | 'testimonial' | 'tc';

interface CertificatesPageProps {
  profile: TeacherProfile;
  onNavigate: (route: RouteKey) => void;
  printReady?: boolean;
  onTogglePrintReady?: () => void;
  initialCertType?: CertificateDocType;
}

const GRADE_SCALE_ROWS: { range: string; grade: string; point: string }[] = [
  { range: '৮০%–১০০%', grade: 'A+', point: '৫' },
  { range: '৭০%–৭৯%', grade: 'A', point: '৪' },
  { range: '৬০%–৬৯%', grade: 'A-', point: '৩.৫' },
  { range: '৫০%–৫৯%', grade: 'B', point: '৩' },
  { range: '৪০%–৪৯%', grade: 'C', point: '২' },
  { range: '৩৩%–৩৯%', grade: 'D', point: '১' },
  { range: '০%–৩২%', grade: 'F', point: '০' },
];

const MICROTEXT_LINE =
  'গণপ্রজাতন্ত্রী বাংলাদেশ সরকার  প্রাথমিক শিক্ষা অধিদপ্তর  গণপ্রজাতন্ত্রী বাংলাদেশ সরকার  প্রাথমিক শিক্ষা অধিদপ্তর  গণপ্রজাতন্ত্রী বাংলাদেশ সরকার  প্রাথমিক শিক্ষা অধিদপ্তর';

export default function CertificatesPage({
  profile,
  onNavigate,
  printReady = false,
  onTogglePrintReady,
  initialCertType,
}: CertificatesPageProps) {
  const [students] = useLocalStorage<Student[]>('students_list_v1', []);
  const [evalRecords] = useLocalStorage<EvaluationRecord[]>('evaluation_records_v1', []);
  const [certType, setCertType] = useState<CertificateDocType>(initialCertType || 'general');
  const [selectedStudentId, setSelectedStudentId] = useState('');

  useEffect(() => {
    if (initialCertType) {
      setCertType(initialCertType);
    }
  }, [initialCertType]);

  const [serialNo, setSerialNo] = useState('০১/২০২৬');
  const [studentName, setStudentName] = useState('আফসানা মিমি');
  const [fatherName, setFatherName] = useState('মো: জহিরুল ইসলাম');
  const [motherName, setMotherName] = useState('নাজমা আক্তার');
  const [dob, setDob] = useState('১২/০৩/২০১৫');
  const [className, setClassName] = useState('পঞ্চম শ্রেণি');
  const [roll, setRoll] = useState('০১');
  const [sessionYear, setSessionYear] = useState('২০২৬');
  const [gpaText, setGpaText] = useState('৫.০০');
  const [gradeText, setGradeText] = useState('A+');
  const [tcReason, setTcReason] = useState('অভিভাবকের কর্মস্থল পরিবর্তনের');
  const [issueDate, setIssueDate] = useState(() => getFormattedBanglaDate());
  const [customRemark, setCustomRemark] = useState('');

  const [exportingPdf, setExportingPdf] = useState(false);
  const [exportingWord, setExportingWord] = useState(false);
  const [bodyFontPx, setBodyFontPx] = useState(22);
  const [previewScale, setPreviewScale] = useState(1);

  const previewStageRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const innerCardRef = useRef<HTMLDivElement>(null);
  const innerFrameRef = useRef<HTMLDivElement>(null);
  const bodySectionRef = useRef<HTMLDivElement>(null);

  const A4_LANDSCAPE_WIDTH_PX = 1122;
  const A4_LANDSCAPE_HEIGHT_PX = 794;

  useLayoutEffect(() => {
    const stage = previewStageRef.current;
    if (!stage) return;
    const updateScale = () => {
      const availWidth = stage.clientWidth;
      if (availWidth > 0) {
        setPreviewScale(Math.min(1, availWidth / A4_LANDSCAPE_WIDTH_PX));
      }
    };
    updateScale();
    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(updateScale);
      observer.observe(stage);
      return () => observer.disconnect();
    }
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, [printReady]);

  const matchingResultSummary = useMemo(() => {
    const cleanName = studentName.trim().toLowerCase();
    const cleanRoll = toBanglaDigit(roll.trim());
    const matched = evalRecords.find(
      (rec) =>
        rec.classLevel === className &&
        (rec.studentName.trim().toLowerCase() === cleanName ||
          toBanglaDigit(rec.roll.trim()) === cleanRoll)
    );
    if (!matched) return null;
    const schemas = getEvaluationSchemasForClass(matched.classLevel);
    let totalObtained = 0;
    let totalFull = 0;
    schemas.forEach((schema) => {
      const detail = resolveSubjectDetail2026(matched, schema);
      totalObtained += detail.continuousMarks + detail.summativeMarks;
      totalFull += schema.fullMarks;
    });
    const pct = totalFull > 0 ? (totalObtained / totalFull) * 100 : 0;
    const gpaRes = calculateGpaGrade(pct, Boolean(matched.isSpecialNeeds));
    return {
      gpa: toBanglaDigit(gpaRes.gpa),
      grade: gpaRes.grade,
    };
  }, [evalRecords, studentName, roll, className]);

  const handleSelectStudent = (id: string) => {
    setSelectedStudentId(id);
    const st = students.find((x) => x.id === id);
    if (st) {
      setStudentName(st.name);
      setFatherName(st.fatherName);
      setMotherName(st.motherName);
      setDob(st.dob || '—');
      setClassName(st.classLevel);
      setRoll(st.roll);
      if (st.sessionYear) setSessionYear(st.sessionYear);

      const matchedEval = evalRecords.find(
        (rec) =>
          rec.classLevel === st.classLevel &&
          (rec.studentName.trim().toLowerCase() === st.name.trim().toLowerCase() ||
            toBanglaDigit(rec.roll.trim()) === toBanglaDigit(st.roll.trim()))
      );
      if (matchedEval) {
        const schemas = getEvaluationSchemasForClass(matchedEval.classLevel);
        let totalObtained = 0;
        let totalFull = 0;
        schemas.forEach((schema) => {
          const detail = resolveSubjectDetail2026(matchedEval, schema);
          totalObtained += detail.continuousMarks + detail.summativeMarks;
          totalFull += schema.fullMarks;
        });
        const pct = totalFull > 0 ? (totalObtained / totalFull) * 100 : 0;
        const gpaRes = calculateGpaGrade(pct, Boolean(matchedEval.isSpecialNeeds));
        setGpaText(toBanglaDigit(gpaRes.gpa));
        setGradeText(gpaRes.grade);
      }
    }
  };

  const titles: Record<CertificateDocType, string> = {
    general: 'প্রত্যয়ন পত্র',
    testimonial: 'প্রশংসা পত্র',
    tc: 'ছাড়পত্র',
  };

  const docFilename = `${certType}-${studentName.trim() || 'document'}`.replace(/\s+/g, '-');

  const handleExportPdf = async () => {
    if (!sheetRef.current || exportingPdf) return;
    setExportingPdf(true);
    try {
      await exportElementToA4Pdf(sheetRef.current, docFilename, {
        orientation: 'landscape',
        fitSinglePage: true,
      });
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
        filename: docFilename,
        orientation: 'landscape',
        preserveColors: true,
      });
    } finally {
      setExportingWord(false);
    }
  };

  // Standard generous A4 body sizing; shrinks gracefully only if an extra-long remark would exceed the border
  useLayoutEffect(() => {
    const frame = innerFrameRef.current;
    const bodyEl = bodySectionRef.current;
    if (!frame || !bodyEl) return;

    let size = 22;
    bodyEl.style.fontSize = `${size}px`;
    bodyEl.style.lineHeight = '2.0';

    let guard = 0;
    while (frame.scrollHeight > frame.clientHeight + 2 && size > 15 && guard < 14) {
      size -= 0.5;
      bodyEl.style.fontSize = `${size}px`;
      bodyEl.style.lineHeight = size <= 17 ? '1.78' : '1.92';
      guard += 1;
    }
    setBodyFontPx(size);
  }, [
    certType,
    serialNo,
    studentName,
    fatherName,
    motherName,
    dob,
    className,
    roll,
    sessionYear,
    gpaText,
    gradeText,
    tcReason,
    issueDate,
    customRemark,
    profile,
    printReady,
  ]);

  // Tight pure inline underlined value — zero gap before trailing comma/period & flawless text-justify
  const InlineField: React.FC<{ value: string }> = ({ value }) => {
    const trimmed = (value || '').trim();
    return (
      <span className="inline border-b-[1.5px] border-slate-700 px-[2px] pb-[1px] font-bold text-slate-950 box-decoration-clone">
        {trimmed || '.........'}
      </span>
    );
  };

  return (
    <PageShell
      title="প্রত্যয়ন পত্র, প্রশংসা পত্র ও ছাড়পত্র"
      subtitle="গণপ্রজাতন্ত্রী বাংলাদেশ সরকার ও প্রাথমিক শিক্ষা অধিদপ্তরের অফিসিয়াল ডিজাইন (পূর্ণ A4 ল্যান্ডস্কেপ)"
      onNavigate={onNavigate}
      onPrint={() =>
        triggerSmartPrint({
          element: sheetRef.current,
          filename: docFilename,
          orientation: 'landscape',
          fitSinglePage: true,
        })
      }
      printLabel="A4 প্রিন্ট করুন"
      printReady={printReady}
      onTogglePrintReady={onTogglePrintReady}
      onExportPdf={handleExportPdf}
      exportingPdf={exportingPdf}
      pdfLabel="PDF ডাউনলোড"
      onExportWord={handleExportWord}
      exportingWord={exportingWord}
      wordLabel="Word (.docx)"
    >
      <div className={printReady ? 'mx-auto max-w-[310mm]' : 'grid grid-cols-1 xl:grid-cols-12 gap-6 items-start'}>
        {/* Left Form Panel */}
        {!printReady && (
          <div className="no-print xl:col-span-4 rounded-2xl bg-white border border-slate-200 p-5 shadow-xs space-y-4">
            {/* Document Type Tabs (Only 3) */}
            <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-slate-100 p-1">
              {[
                { key: 'general' as const, label: 'প্রত্যয়ন পত্র', icon: FileCheck },
                { key: 'testimonial' as const, label: 'প্রশংসা পত্র', icon: Award },
                { key: 'tc' as const, label: 'ছাড়পত্র', icon: FileText },
              ].map((t) => {
                const Icon = t.icon;
                const active = certType === t.key;
                return (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => setCertType(t.key)}
                    className={`flex items-center justify-center gap-1.5 rounded-lg py-2 px-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#0F2922] text-white shadow-xs'
                        : 'text-slate-600 hover:bg-white/80'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>

            {students.length > 0 && (
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  শিক্ষার্থী তালিকা থেকে বেছে নিন
                </label>
                <select
                  value={selectedStudentId}
                  onChange={(e) => handleSelectStudent(e.target.value)}
                  className="w-full rounded-xl border border-emerald-200 bg-emerald-50/50 px-3 py-2 text-sm font-medium text-slate-900"
                >
                  <option value="">-- শিক্ষার্থী নির্বাচন করুন --</option>
                  {students.map((st) => (
                    <option key={st.id} value={st.id}>
                      {st.name} ({st.classLevel} · রোল {toBanglaDigit(st.roll)})
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="space-y-3 text-sm">
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">ক্রমিক নং</label>
                  <input
                    type="text"
                    value={serialNo}
                    onChange={(e) => setSerialNo(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">প্রদানের তারিখ</label>
                  <input
                    type="text"
                    value={issueDate}
                    onChange={(e) => setIssueDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">শিক্ষার্থীর নাম</label>
                <input
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">পিতার নাম</label>
                  <input
                    type="text"
                    value={fatherName}
                    onChange={(e) => setFatherName(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">মাতার নাম</label>
                  <input
                    type="text"
                    value={motherName}
                    onChange={(e) => setMotherName(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">জন্মতারিখ</label>
                  <input
                    type="text"
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    placeholder="১২/০৩/২০১৫"
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">শিক্ষাবর্ষ</label>
                  <input
                    type="text"
                    value={sessionYear}
                    onChange={(e) => setSessionYear(e.target.value)}
                    placeholder="২০২৬"
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">শ্রেণি</label>
                  <select
                    value={className}
                    onChange={(e) => setClassName(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  >
                    {CLASS_LEVELS.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">রোল নং</label>
                  <input
                    type="text"
                    value={roll}
                    onChange={(e) => setRoll(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              {certType !== 'tc' ? (
                <div className="space-y-2">
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">প্রাপ্ত জি.পি.এ (GPA)</label>
                      <input
                        type="text"
                        value={gpaText}
                        onChange={(e) => setGpaText(e.target.value)}
                        placeholder="৫.০০"
                        className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">প্রাপ্ত গ্রেড</label>
                      <input
                        type="text"
                        value={gradeText}
                        onChange={(e) => setGradeText(e.target.value)}
                        placeholder="A+"
                        className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                      />
                    </div>
                  </div>
                  {matchingResultSummary && (
                    <button
                      type="button"
                      onClick={() => {
                        setGpaText(matchingResultSummary.gpa);
                        setGradeText(matchingResultSummary.grade);
                      }}
                      className="text-[11px] font-semibold text-emerald-700 hover:underline"
                    >
                      ফলাফল থেকে স্বয়ংক্রিয়ভাবে জি.পি.এ ({matchingResultSummary.gpa}) ও গ্রেড ({matchingResultSummary.grade}) বসান
                    </button>
                  )}
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">বিদ্যালয় পরিত্যাগের কারণ</label>
                  <input
                    type="text"
                    value={tcReason}
                    onChange={(e) => setTcReason(e.target.value)}
                    placeholder="অভিভাবকের কর্মস্থল পরিবর্তনের"
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  অতিরিক্ত মন্তব্য / বিশেষ বিবরণ (ঐচ্ছিক)
                </label>
                <textarea
                  rows={2}
                  value={customRemark}
                  onChange={(e) => setCustomRemark(e.target.value)}
                  placeholder="প্রয়োজনে অতিরিক্ত কোনো তথ্য লিখুন (A4 পাতায় স্বয়ংক্রিয়ভাবে ফিট হবে)"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                />
              </div>
            </div>
          </div>
        )}

        {/* Right Official A4 Landscape Certificate Sheet (Fixed Standard Design + Exact Fit-to-Width Preview) */}
        <div className={printReady ? 'w-full' : 'xl:col-span-8 w-full'}>
          <div
            ref={previewStageRef}
            className="w-full overflow-hidden rounded-xl shadow-md bg-white border border-slate-200"
            style={{ height: `${Math.max(180, Math.round(A4_LANDSCAPE_HEIGHT_PX * previewScale))}px` }}
          >
            <div
              style={{
                width: `${A4_LANDSCAPE_WIDTH_PX}px`,
                height: `${A4_LANDSCAPE_HEIGHT_PX}px`,
                transform: `scale(${previewScale})`,
                transformOrigin: 'top left',
              }}
            >
              <div
                ref={sheetRef}
                className="a4-landscape-sheet preserve-card-scale print-only-sheet relative w-full h-full bg-white text-slate-950 box-border p-3"
              >
                {/* Outer Classic Double Olive/Gold Border */}
                <div
                  ref={innerCardRef}
                  className="relative w-full h-full box-border border-[6px] border-[#785911] p-[3px] bg-[#fefcf4]"
                >
                  <div
                    ref={innerFrameRef}
                    className="relative w-full h-full box-border border-[1.5px] border-[#785911] px-11 pt-6 pb-8 flex flex-col justify-start overflow-hidden"
                  >
                    {/* Subtle Security Microtext Texture */}
                    <div
                      aria-hidden="true"
                      className="pm-ignore-font pointer-events-none select-none absolute inset-0 overflow-hidden opacity-[0.038] text-[8.5px] leading-[1.48] font-medium text-[#5a420d] px-1"
                    >
                      {Array.from({ length: 46 }).map((_, i) => (
                        <div key={i} className="whitespace-nowrap overflow-hidden">
                          {MICROTEXT_LINE}
                        </div>
                      ))}
                    </div>

                    {/* Centered Faint DPE Emblem Watermark */}
                    <div
                      aria-hidden="true"
                      className="official-watermark pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden opacity-[0.09]"
                    >
                      <img
                        src={DPE_LOGO_SRC}
                        alt=""
                        className="w-[330px] h-[330px] object-contain select-none"
                      />
                    </div>

                    {/* Top Header Area: Corner Serial/Date (Left) & Grading Table (Right) do NOT push center down */}
                    <div className="relative z-10 w-full">
                      {/* Top Left: Serial & Date */}
                      <div className="absolute left-0 top-1 space-y-2.5 text-[15px] text-slate-900">
                        <div className="flex items-baseline gap-1.5 whitespace-nowrap">
                          <span className="font-semibold">ক্রমিক নং:</span>
                          <span className="border-b border-slate-700 px-1.5 pb-[1px] font-bold">
                            {toBanglaDigit(serialNo)}
                          </span>
                        </div>
                        <div className="flex items-baseline gap-1.5 whitespace-nowrap">
                          <span className="font-semibold">তারিখ:</span>
                          <span className="border-b border-slate-700 px-1.5 pb-[1px] font-bold">
                            {issueDate}
                          </span>
                        </div>
                      </div>

                      {/* Top Right: Compact Official Grading Scale Table */}
                      <div className="pm-ignore-font absolute right-0 top-0">
                        <table className="pm-ignore-font w-[198px] border-collapse border border-slate-700 text-[10.5px] leading-tight text-center tabular-nums bg-white/70">
                          <thead>
                            <tr className="bg-amber-900/10 font-bold text-slate-950">
                              <th className="border border-slate-700 px-1.5 py-[3px]">নম্বর</th>
                              <th className="border border-slate-700 px-1.5 py-[3px]">গ্রেড</th>
                              <th className="border border-slate-700 px-1.5 py-[3px]">গ্রেড পয়েন্ট</th>
                            </tr>
                          </thead>
                          <tbody>
                            {GRADE_SCALE_ROWS.map((row) => (
                              <tr key={row.grade} className="text-slate-900">
                                <td className="border border-slate-700 px-1.5 py-[2px] whitespace-nowrap">
                                  {row.range}
                                </td>
                                <td className="border border-slate-700 px-1.5 py-[2px] font-bold">
                                  {row.grade}
                                </td>
                                <td className="border border-slate-700 px-1.5 py-[2px] font-semibold">
                                  {row.point}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      {/* Center: Govt Seal + Ministry + Directorate */}
                      <div className="mx-auto max-w-[540px] text-center flex flex-col items-center">
                        <img
                          src={GOVT_MONOGRAM_SRC}
                          alt="গণপ্রজাতন্ত্রী বাংলাদেশ সরকার"
                          className="official-logo h-[74px] w-[74px] object-contain rounded-full mb-1.5"
                        />
                        <p className="text-[19px] font-bold text-slate-950 leading-snug whitespace-nowrap">
                          গণপ্রজাতন্ত্রী বাংলাদেশ সরকার
                        </p>
                        <p className="text-[16px] font-bold text-slate-900 leading-snug whitespace-nowrap">
                          প্রাথমিক ও গণশিক্ষা মন্ত্রণালয়
                        </p>
                        <p className="text-[16px] font-bold text-slate-900 leading-snug whitespace-nowrap">
                          প্রাথমিক শিক্ষা অধিদপ্তর
                        </p>
                      </div>
                    </div>

                    {/* School Name & Upazila, District — Balanced Tight Spacing */}
                    <div className="relative z-10 text-center mt-6 space-y-1">
                      <p className="text-[32px] font-bold text-[#0f2922] leading-tight">
                        {profile.school || 'সরকারি প্রাথমিক বিদ্যালয়'}
                      </p>
                      {(profile.upazila || profile.district) && (
                        <p className="text-[19px] font-semibold text-slate-800 leading-snug">
                          {[profile.upazila?.trim(), profile.district?.trim()]
                            .filter(Boolean)
                            .join(', ')}
                        </p>
                      )}
                    </div>

                    {/* Centered Document Title */}
                    <div className="relative z-10 text-center mt-5">
                      <h2 className="inline-block text-[34px] font-bold text-slate-950 leading-[1.35] px-8 pb-1.5 border-b-[2.5px] border-[#785911] whitespace-nowrap">
                        {titles[certType]}
                      </h2>
                    </div>

                    {/* Certificate Body — Rich Proportional Justified Prose */}
                    <div
                      ref={bodySectionRef}
                      style={{ fontSize: `${bodyFontPx}px`, lineHeight: bodyFontPx <= 17 ? 1.78 : 2.0 }}
                      className="relative z-10 mt-6 text-slate-950 font-normal px-2"
                    >
                      {certType === 'general' && (
                        <p className="text-justify [text-align-last:left]">
                          এই মর্মে প্রত্যয়ন করা যাচ্ছে যে, নাম: <InlineField value={studentName} />, পিতা:{' '}
                          <InlineField value={fatherName} />, মাতা: <InlineField value={motherName} />, জন্মতারিখ:{' '}
                          <InlineField value={toBanglaDigit(dob)} /> খ্রি., রোল নং:{' '}
                          <InlineField value={toBanglaDigit(roll)} />। সে অত্র বিদ্যালয়ে{' '}
                          <InlineField value={toBanglaDigit(sessionYear)} /> খ্রি. শিক্ষাবর্ষে{' '}
                          <InlineField value={className} />-তে বিষয়ভিত্তিক শ্রেণি পরীক্ষা ও ৩য় প্রান্তিক (চূড়ান্ত) পরীক্ষায় অংশগ্রহণ করে জি.পি.এ{' '}
                          <InlineField value={toBanglaDigit(gpaText)} /> পেয়ে{' '}
                          <InlineField value={gradeText} /> গ্রেডে উত্তীর্ণ হয়েছে।
                        </p>
                      )}

                      {certType === 'testimonial' && (
                        <p className="text-justify [text-align-last:left]">
                          এই মর্মে প্রশংসা ও প্রত্যয়ন করা যাচ্ছে যে, নাম: <InlineField value={studentName} />, পিতা:{' '}
                          <InlineField value={fatherName} />, মাতা: <InlineField value={motherName} />, জন্মতারিখ:{' '}
                          <InlineField value={toBanglaDigit(dob)} /> খ্রি., রোল নং:{' '}
                          <InlineField value={toBanglaDigit(roll)} />। সে অত্র বিদ্যালয়ে{' '}
                          <InlineField value={toBanglaDigit(sessionYear)} /> খ্রি. শিক্ষাবর্ষে{' '}
                          <InlineField value={className} />-তে নিয়মিত অধ্যয়ন করে জি.পি.এ{' '}
                          <InlineField value={toBanglaDigit(gpaText)} /> পেয়ে{' '}
                          <InlineField value={gradeText} /> গ্রেডে উত্তীর্ণ হয়েছে। বিদ্যালয়ে অধ্যয়নকালে তার আচরণ ভদ্র, বিনয়ী ও সন্তোষজনক ছিল।
                        </p>
                      )}

                      {certType === 'tc' && (
                        <p className="text-justify [text-align-last:left]">
                          এই মর্মে প্রত্যয়নপূর্বক ছাড়পত্র প্রদান করা যাচ্ছে যে, নাম: <InlineField value={studentName} />, পিতা:{' '}
                          <InlineField value={fatherName} />, মাতা: <InlineField value={motherName} />, জন্মতারিখ:{' '}
                          <InlineField value={toBanglaDigit(dob)} /> খ্রি., রোল নং:{' '}
                          <InlineField value={toBanglaDigit(roll)} />। সে অত্র বিদ্যালয়ে{' '}
                          <InlineField value={toBanglaDigit(sessionYear)} /> খ্রি. শিক্ষাবর্ষে{' '}
                          <InlineField value={className} />-এর একজন নিয়মিত শিক্ষার্থী ছিল। তার বিদ্যালয়ের সকল পাওনাদি{' '}
                          <InlineField value={issueDate} /> তারিখ পর্যন্ত পরিশোধিত আছে এবং{' '}
                          <InlineField value={tcReason} /> কারণে সে অন্যত্র ভর্তির জন্য অত্র বিদ্যালয় পরিত্যাগ করছে।
                        </p>
                      )}

                      {customRemark.trim() && (
                        <p className="mt-2.5 text-justify [text-align-last:left] text-[0.94em] text-slate-900">
                          {customRemark.trim()}
                        </p>
                      )}

                      <p className="mt-5 font-semibold text-slate-950">
                        আমি তার সর্বাঙ্গীন সাফল্য কামনা করি।
                      </p>
                    </div>

                    {/* Bottom 3-Column Signatures — Pinned Cleanly to Bottom */}
                    <div className="relative z-10 mt-auto pt-8 px-2 flex items-end justify-between text-[16.5px] font-bold text-slate-950">
                      <div className="text-center w-52">
                        <p className="border-t-[1.5px] border-slate-800 pt-1.5 whitespace-nowrap">শ্রেণি শিক্ষকের স্বাক্ষর</p>
                      </div>
                      <div className="text-center w-36">
                        <p className="pt-1.5 text-slate-800 whitespace-nowrap">সীল মোহর</p>
                      </div>
                      <div className="text-center w-52">
                        <p className="border-t-[1.5px] border-slate-800 pt-1.5 whitespace-nowrap">প্রধান শিক্ষকের স্বাক্ষর</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
