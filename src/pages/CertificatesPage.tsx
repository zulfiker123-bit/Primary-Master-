import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Award, CheckCircle2, FileCheck, FileText, Palette } from 'lucide-react';
import { DPE_LOGO_SRC, GOVT_MONOGRAM_SRC } from '../components/OfficialEmblems';
import { PageShell } from '../components/PageShell';
import { CLASS_LEVELS } from '../data/curriculum';
import {
  applyClassSubjectConfig,
  ClassSubjectConfig,
  getEvaluationSchemasForClass,
  resolveSubjectDetail2026,
} from '../data/evaluationSchema2026';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { EvaluationRecord, RouteKey, Student, TeacherProfile } from '../types';
import { calculateNctbPrimaryGrade, getFormattedBanglaDate, toBanglaDigit } from '../utils/bangla';
import { exportElementToA4Pdf } from '../utils/pdfExport';
import { triggerSmartPrint } from '../utils/printHelper';
import { smartExportWord } from '../utils/wordExport';

export type CertificateDocType = 'general' | 'testimonial' | 'tc';
export type CertificateThemeKey = 'gold' | 'emerald' | 'navy';

interface CertificatesPageProps {
  profile: TeacherProfile;
  onNavigate: (route: RouteKey) => void;
  printReady?: boolean;
  onTogglePrintReady?: () => void;
  initialCertType?: CertificateDocType;
}

interface CertificateThemeConfig {
  key: CertificateThemeKey;
  label: string;
  swatchHex: string;
  paperBg: string;
  borderColor: string;
  borderLight: string;
  bannerBg: string;
  bannerAccent: string;
  schoolTextColor: string;
  microtextRgba: string;
  microtextSource: 'dpe' | 'school';
  tableHeaderBg: string;
  borderStyle: 'diamond' | 'wave' | 'scallop';
}

const CERTIFICATE_THEMES: Record<CertificateThemeKey, CertificateThemeConfig> = {
  gold: {
    key: 'gold',
    label: 'সোনালী',
    swatchHex: '#7a601b',
    paperBg: '#fcf6e4',
    borderColor: '#7a601b',
    borderLight: '#c4ab6a',
    bannerBg: '#6b5816',
    bannerAccent: '#efe2b6',
    schoolTextColor: '#1a1608',
    microtextRgba: 'rgba(110, 82, 18, 0.14)',
    microtextSource: 'dpe',
    tableHeaderBg: '#f3ebd0',
    borderStyle: 'diamond',
  },
  emerald: {
    key: 'emerald',
    label: 'সবুজাভ',
    swatchHex: '#1f413f',
    paperBg: '#f8fbfa',
    borderColor: '#214240',
    borderLight: '#88a8a6',
    bannerBg: '#193535',
    bannerAccent: '#d6e7e6',
    schoolTextColor: '#0e2423',
    microtextRgba: 'rgba(33, 66, 64, 0.12)',
    microtextSource: 'school',
    tableHeaderBg: '#e7f0ef',
    borderStyle: 'wave',
  },
  navy: {
    key: 'navy',
    label: 'নীল',
    swatchHex: '#16335d',
    paperBg: '#f8faff',
    borderColor: '#16335d',
    borderLight: '#8fa4c4',
    bannerBg: '#142f59',
    bannerAccent: '#dce6f6',
    schoolTextColor: '#0b1e3a',
    microtextRgba: 'rgba(22, 51, 93, 0.11)',
    microtextSource: 'school',
    tableHeaderBg: '#e8eef8',
    borderStyle: 'scallop',
  },
};

const GRADE_SCALE_ROWS: { range: string; grade: string; point: string }[] = [
  { range: '৮০%–১০০%', grade: 'A', point: 'অতি উত্তম' },
  { range: '৬০%–৭৯%', grade: 'B', point: 'উত্তম' },
  { range: '৪০%–৫৯%', grade: 'C', point: 'সন্তোষজনক' },
  { range: '০%–৩৯%', grade: 'D', point: 'সহায়তা প্রয়োজন' },
];

const GRADE_REMARK_MAP: Record<string, string> = {
  A: 'অতি উত্তম',
  B: 'উত্তম',
  C: 'সন্তোষজনক',
  D: 'সহায়তা প্রয়োজন',
};

const BN_TO_EN: Record<string, string> = {
  '০': '0',
  '১': '1',
  '২': '2',
  '৩': '3',
  '৪': '4',
  '৫': '5',
  '৬': '6',
  '৭': '7',
  '৮': '8',
  '৯': '9',
};

const BN_MONTH_INDEX: Record<string, string> = {
  জানুয়ারি: '01',
  জানুয়ারি: '01',
  ফেব্রুয়ারি: '02',
  ফেব্রুয়ারি: '02',
  মার্চ: '03',
  এপ্রিল: '04',
  মে: '05',
  জুন: '06',
  জুলাই: '07',
  আগস্ট: '08',
  সেপ্টেম্বর: '09',
  অক্টোবর: '10',
  নভেম্বর: '11',
  ডিসেম্বর: '12',
};

function toAsciiDigits(val: string): string {
  return String(val || '').replace(/[০-৯]/g, (d) => BN_TO_EN[d] ?? d);
}

function parseIssueDateParts(issueDate: string): { day: string; month: string; year: string } {
  const raw = String(issueDate || '').trim();
  const ascii = toAsciiDigits(raw);

  // Check dd/mm/yyyy or dd-mm-yyyy
  const slashMatch = ascii.match(/(\d{1,2})\s*[/\-.]\s*(\d{1,2})\s*[/\-.]\s*(\d{4})/);
  if (slashMatch) {
    return {
      day: toBanglaDigit(slashMatch[1].padStart(2, '0')),
      month: toBanglaDigit(slashMatch[2].padStart(2, '0')),
      year: toBanglaDigit(slashMatch[3]),
    };
  }

  // Check yyyy-mm-dd
  const isoMatch = ascii.match(/(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (isoMatch) {
    return {
      day: toBanglaDigit(isoMatch[3].padStart(2, '0')),
      month: toBanglaDigit(isoMatch[2].padStart(2, '0')),
      year: toBanglaDigit(isoMatch[1]),
    };
  }

  // Check Bengali month name format: "২২ ডিসেম্বর, ২০২৬"
  for (const [mName, mNum] of Object.entries(BN_MONTH_INDEX)) {
    if (raw.includes(mName)) {
      const nums = ascii.match(/\d+/g) || [];
      if (nums.length >= 2) {
        const dayPart = nums[0] ?? '01';
        const yearPart = nums[nums.length - 1] ?? String(new Date().getFullYear());
        return {
          day: toBanglaDigit(dayPart.padStart(2, '0')),
          month: toBanglaDigit(mNum),
          year: toBanglaDigit(yearPart),
        };
      }
    }
  }

  const now = new Date();
  return {
    day: toBanglaDigit(String(now.getDate()).padStart(2, '0')),
    month: toBanglaDigit(String(now.getMonth() + 1).padStart(2, '0')),
    year: toBanglaDigit(String(now.getFullYear())),
  };
}

/** Crisp repeating vector ornamental border frame that prints and exports in full color. */
const OrnamentalBorderFrame: React.FC<{ theme: CertificateThemeConfig }> = ({ theme }) => {
  const c = theme.borderColor;
  const l = theme.borderLight;
  const bg = theme.paperBg;
  const patHId = `pm-cert-h-${theme.key}`;
  const patVId = `pm-cert-v-${theme.key}`;

  return (
    <svg
      aria-hidden="true"
      className="pm-ignore-font pointer-events-none select-none absolute inset-0 w-full h-full"
      viewBox="0 0 1102 774"
      preserveAspectRatio="none"
    >
      <defs>
        {theme.borderStyle === 'diamond' && (
          <>
            <pattern id={patHId} width="24" height="22" patternUnits="userSpaceOnUse">
              <rect width="24" height="22" fill={bg} />
              <line x1="0" y1="2.5" x2="24" y2="2.5" stroke={c} strokeWidth="1.6" />
              <line x1="0" y1="19.5" x2="24" y2="19.5" stroke={c} strokeWidth="1.6" />
              <polygon
                points="12,4 22,11 12,18 2,11"
                fill="none"
                stroke={c}
                strokeWidth="1.35"
              />
              <polygon
                points="12,7.5 17,11 12,14.5 7,11"
                fill={l}
                stroke={c}
                strokeWidth="0.9"
              />
              <circle cx="0" cy="11" r="1.4" fill={c} />
              <circle cx="24" cy="11" r="1.4" fill={c} />
            </pattern>
            <pattern id={patVId} width="22" height="24" patternUnits="userSpaceOnUse">
              <rect width="22" height="24" fill={bg} />
              <line x1="2.5" y1="0" x2="2.5" y2="24" stroke={c} strokeWidth="1.6" />
              <line x1="19.5" y1="0" x2="19.5" y2="24" stroke={c} strokeWidth="1.6" />
              <polygon
                points="11,2 18,12 11,22 4,12"
                fill="none"
                stroke={c}
                strokeWidth="1.35"
              />
              <polygon
                points="11,7 14.5,12 11,17 7.5,12"
                fill={l}
                stroke={c}
                strokeWidth="0.9"
              />
              <circle cx="11" cy="0" r="1.4" fill={c} />
              <circle cx="11" cy="24" r="1.4" fill={c} />
            </pattern>
          </>
        )}

        {theme.borderStyle === 'wave' && (
          <>
            <pattern id={patHId} width="28" height="22" patternUnits="userSpaceOnUse">
              <rect width="28" height="22" fill={bg} />
              <line x1="0" y1="2" x2="28" y2="2" stroke={c} strokeWidth="1.5" />
              <line x1="0" y1="20" x2="28" y2="20" stroke={c} strokeWidth="1.5" />
              <path
                d="M0 11 Q7 3 14 11 T28 11"
                fill="none"
                stroke={c}
                strokeWidth="1.3"
              />
              <path
                d="M0 11 Q7 19 14 11 T28 11"
                fill="none"
                stroke={c}
                strokeWidth="1.3"
              />
              <circle cx="7" cy="11" r="2" fill={l} stroke={c} strokeWidth="0.9" />
              <circle cx="21" cy="11" r="2" fill={l} stroke={c} strokeWidth="0.9" />
            </pattern>
            <pattern id={patVId} width="22" height="28" patternUnits="userSpaceOnUse">
              <rect width="22" height="28" fill={bg} />
              <line x1="2" y1="0" x2="2" y2="28" stroke={c} strokeWidth="1.5" />
              <line x1="20" y1="0" x2="20" y2="28" stroke={c} strokeWidth="1.5" />
              <path
                d="M11 0 Q3 7 11 14 T11 28"
                fill="none"
                stroke={c}
                strokeWidth="1.3"
              />
              <path
                d="M11 0 Q19 7 11 14 T11 28"
                fill="none"
                stroke={c}
                strokeWidth="1.3"
              />
              <circle cx="11" cy="7" r="2" fill={l} stroke={c} strokeWidth="0.9" />
              <circle cx="11" cy="21" r="2" fill={l} stroke={c} strokeWidth="0.9" />
            </pattern>
          </>
        )}

        {theme.borderStyle === 'scallop' && (
          <>
            <pattern id={patHId} width="24" height="22" patternUnits="userSpaceOnUse">
              <rect width="24" height="22" fill={c} />
              <line x1="0" y1="2" x2="24" y2="2" stroke="#ffffff" strokeWidth="1" opacity="0.8" />
              <line x1="0" y1="20" x2="24" y2="20" stroke="#ffffff" strokeWidth="1" opacity="0.8" />
              <ellipse cx="12" cy="11" rx="9" ry="5.5" fill="none" stroke="#ffffff" strokeWidth="1.3" />
              <polygon points="12,7.5 15.5,11 12,14.5 8.5,11" fill="#ffffff" />
              <circle cx="0" cy="11" r="1.5" fill={l} />
              <circle cx="24" cy="11" r="1.5" fill={l} />
            </pattern>
            <pattern id={patVId} width="22" height="24" patternUnits="userSpaceOnUse">
              <rect width="22" height="24" fill={c} />
              <line x1="2" y1="0" x2="2" y2="24" stroke="#ffffff" strokeWidth="1" opacity="0.8" />
              <line x1="20" y1="0" x2="20" y2="24" stroke="#ffffff" strokeWidth="1" opacity="0.8" />
              <ellipse cx="11" cy="12" rx="5.5" ry="9" fill="none" stroke="#ffffff" strokeWidth="1.3" />
              <polygon points="11,8.5 14.5,12 11,15.5 7.5,12" fill="#ffffff" />
              <circle cx="11" cy="0" r="1.5" fill={l} />
              <circle cx="11" cy="24" r="1.5" fill={l} />
            </pattern>
          </>
        )}
      </defs>

      {/* Outer Solid Hairline */}
      <rect x="0.75" y="0.75" width="1100.5" height="772.5" fill="none" stroke={c} strokeWidth="1.5" />

      {/* 4 Tiled Ornamental Border Strips */}
      <rect x="22" y="0" width="1058" height="22" fill={`url(#${patHId})`} />
      <rect x="22" y="752" width="1058" height="22" fill={`url(#${patHId})`} />
      <rect x="0" y="22" width="22" height="730" fill={`url(#${patVId})`} />
      <rect x="1080" y="22" width="22" height="730" fill={`url(#${patVId})`} />

      {/* 4 Ornate Corner Medallions */}
      {[
        { x: 0, y: 0 },
        { x: 1080, y: 0 },
        { x: 0, y: 752 },
        { x: 1080, y: 752 },
      ].map((pt, idx) => (
        <g key={idx} transform={`translate(${pt.x}, ${pt.y})`}>
          <rect
            width="22"
            height="22"
            fill={theme.borderStyle === 'scallop' ? c : bg}
            stroke={c}
            strokeWidth="1.8"
          />
          <polygon
            points="11,3 19,11 11,19 3,11"
            fill={theme.borderStyle === 'scallop' ? '#ffffff' : l}
            stroke={c}
            strokeWidth="1.2"
          />
          <circle
            cx="11"
            cy="11"
            r="2.4"
            fill={c}
          />
        </g>
      ))}
    </svg>
  );
};

export default function CertificatesPage({
  profile,
  onNavigate,
  printReady = false,
  onTogglePrintReady,
  initialCertType,
}: CertificatesPageProps) {
  const [students] = useLocalStorage<Student[]>('students_list_v1', []);
  const [evalRecords] = useLocalStorage<EvaluationRecord[]>('evaluation_records_v1', []);
  const [subjectConfigs] = useLocalStorage<Record<string, ClassSubjectConfig>>(
    'evaluation_subject_config_v1',
    {}
  );
  const [themeKey, setThemeKey] = useLocalStorage<CertificateThemeKey>(
    'certificate_design_theme_v1',
    'gold'
  );
  const [certType, setCertType] = useState<CertificateDocType>(initialCertType || 'general');
  const [selectedStudentId, setSelectedStudentId] = useState('');

  useEffect(() => {
    if (initialCertType) {
      setCertType(initialCertType);
    }
  }, [initialCertType]);

  const [serialNo, setSerialNo] = useState('');
  const [studentName, setStudentName] = useState('');
  const [fatherName, setFatherName] = useState('');
  const [motherName, setMotherName] = useState('');
  const [village, setVillage] = useState('');
  const [postOffice, setPostOffice] = useState(() => profile.villagePost || '');
  const [dob, setDob] = useState('');
  const [className, setClassName] = useState('পঞ্চম শ্রেণি');
  const [roll, setRoll] = useState('');
  const [sessionYear, setSessionYear] = useState(() => toBanglaDigit(new Date().getFullYear()));
  const [gradeText, setGradeText] = useState('');
  const [classTeacherName, setClassTeacherName] = useState(() => profile.name || '');
  const [headTeacherName, setHeadTeacherName] = useState('');
  const [tcReason, setTcReason] = useState('অভিভাবকের কর্মস্থল পরিবর্তনের');
  const [issueDate, setIssueDate] = useState(() => getFormattedBanglaDate());
  const [customRemark, setCustomRemark] = useState('');

  const [exportingPdf, setExportingPdf] = useState(false);
  const [exportingWord, setExportingWord] = useState(false);
  const [bodyFontPx, setBodyFontPx] = useState(20.5);
  const [previewScale, setPreviewScale] = useState(1);

  const previewStageRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const innerCardRef = useRef<HTMLDivElement>(null);
  const innerFrameRef = useRef<HTMLDivElement>(null);
  const bodySectionRef = useRef<HTMLDivElement>(null);

  const A4_LANDSCAPE_WIDTH_PX = 1122;
  const A4_LANDSCAPE_HEIGHT_PX = 794;

  const activeTheme = CERTIFICATE_THEMES[themeKey] || CERTIFICATE_THEMES.gold;
  const dateParts = useMemo(() => parseIssueDateParts(issueDate), [issueDate]);

  const microtextUnit =
    activeTheme.microtextSource === 'dpe'
      ? 'প্রাথমিক শিক্ষা অধিদপ্তর'
      : profile.school || 'সরকারি প্রাথমিক বিদ্যালয়';
  const microtextLine = useMemo(
    () => Array.from({ length: 12 }, () => microtextUnit).join('   '),
    [microtextUnit]
  );

  const gradeRemark = useMemo(() => {
    const normalized = gradeText.trim().toUpperCase();
    return GRADE_REMARK_MAP[normalized] || '';
  }, [gradeText]);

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
    const schemas = applyClassSubjectConfig(
      getEvaluationSchemasForClass(matched.classLevel),
      subjectConfigs[matched.classLevel]
    );
    let totalObtained = 0;
    let totalFull = 0;
    schemas.forEach((schema) => {
      const detail = resolveSubjectDetail2026(matched, schema);
      totalObtained += detail.continuousMarks + detail.summativeMarks;
      totalFull += schema.fullMarks;
    });
    const pct = totalFull > 0 ? (totalObtained / totalFull) * 100 : 0;
    const primaryRes = calculateNctbPrimaryGrade(pct, Boolean(matched.isSpecialNeeds));
    return {
      grade: primaryRes.grade,
      remark: primaryRes.remark,
    };
  }, [evalRecords, subjectConfigs, studentName, roll, className]);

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
      if (st.village) setVillage(st.village);
      if (st.sessionYear) setSessionYear(st.sessionYear);

      const matchedEval = evalRecords.find(
        (rec) =>
          rec.classLevel === st.classLevel &&
          (rec.studentName.trim().toLowerCase() === st.name.trim().toLowerCase() ||
            toBanglaDigit(rec.roll.trim()) === toBanglaDigit(st.roll.trim()))
      );
      if (matchedEval) {
        const schemas = applyClassSubjectConfig(
          getEvaluationSchemasForClass(matchedEval.classLevel),
          subjectConfigs[matchedEval.classLevel]
        );
        let totalObtained = 0;
        let totalFull = 0;
        schemas.forEach((schema) => {
          const detail = resolveSubjectDetail2026(matchedEval, schema);
          totalObtained += detail.continuousMarks + detail.summativeMarks;
          totalFull += schema.fullMarks;
        });
        const pct = totalFull > 0 ? (totalObtained / totalFull) * 100 : 0;
        const primaryRes = calculateNctbPrimaryGrade(pct, Boolean(matchedEval.isSpecialNeeds));
        setGradeText(primaryRes.grade);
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

  // Shrink gracefully only if a long remark would overflow the inner frame
  useLayoutEffect(() => {
    const frame = innerFrameRef.current;
    const bodyEl = bodySectionRef.current;
    if (!frame || !bodyEl) return;

    let size = 20.5;
    bodyEl.style.fontSize = `${size}px`;
    bodyEl.style.lineHeight = '2.05';

    let guard = 0;
    while (frame.scrollHeight > frame.clientHeight + 2 && size > 14 && guard < 16) {
      size -= 0.5;
      bodyEl.style.fontSize = `${size}px`;
      bodyEl.style.lineHeight = size <= 16.5 ? '1.78' : '1.92';
      guard += 1;
    }
    setBodyFontPx(size);
  }, [
    certType,
    themeKey,
    serialNo,
    studentName,
    fatherName,
    motherName,
    village,
    postOffice,
    dob,
    className,
    roll,
    sessionYear,
    gradeText,
    classTeacherName,
    headTeacherName,
    tcReason,
    issueDate,
    customRemark,
    profile,
    printReady,
  ]);

  // Dotted-underline inline fill-in field matching formal printed certificates
  const InlineField: React.FC<{ value: string; minWidthClass?: string }> = ({
    value,
    minWidthClass = '',
  }) => {
    const trimmed = (value || '').trim();
    return (
      <span
        className={`inline-block border-b-[1.5px] border-dotted border-slate-800 px-2 pb-[1px] font-bold text-slate-950 text-center leading-tight ${minWidthClass}`}
      >
        {trimmed || '\u00A0'}
      </span>
    );
  };

  const schoolAddressLine = [
    profile.villagePost ? `ডাকঘর: ${profile.villagePost}` : '',
    profile.upazila ? `উপজেলা: ${profile.upazila}` : '',
    profile.district ? `জেলা: ${profile.district}` : '',
  ]
    .filter(Boolean)
    .join(', ');

  return (
    <PageShell
      title="প্রত্যয়ন পত্র, প্রশংসা পত্র ও ছাড়পত্র"
      subtitle="৩টি রাজকীয় নকশায় অফিসিয়াল A4 ল্যান্ডস্কেপ সনদ ও ছাড়পত্র তৈরি"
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
                    className={`flex items-center justify-center gap-1 rounded-lg py-2 px-1 text-xs font-bold transition-colors whitespace-nowrap ${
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

            {/* 3 Switchable Certificate Design Themes */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                <Palette className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                <span>ডিজাইন থিম নির্বাচন</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {(['gold', 'emerald', 'navy'] as CertificateThemeKey[]).map((key) => {
                  const t = CERTIFICATE_THEMES[key];
                  const active = themeKey === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setThemeKey(key)}
                      className={`flex items-center justify-center gap-1.5 rounded-xl border px-2 py-2 text-xs font-bold transition-all ${
                        active
                          ? 'bg-white border-slate-900 text-slate-950 shadow-xs ring-2 ring-emerald-200'
                          : 'bg-white/70 border-slate-200 text-slate-600 hover:bg-white'
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-black/15 shrink-0"
                        style={{ backgroundColor: t.swatchHex }}
                      />
                      <span>{t.label}</span>
                    </button>
                  );
                })}
              </div>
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
                  <label className="block text-xs font-semibold text-slate-600 mb-1">সিরিয়াল নং</label>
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
                    placeholder="২২/১২/২০২৬"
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
                  <label className="block text-xs font-semibold text-slate-600 mb-1">গ্রাম</label>
                  <input
                    type="text"
                    value={village}
                    onChange={(e) => setVillage(e.target.value)}
                    placeholder="গ্রাম"
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">ডাকঘর</label>
                  <input
                    type="text"
                    value={postOffice}
                    onChange={(e) => setPostOffice(e.target.value)}
                    placeholder="ডাকঘর"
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
                    placeholder="দিন/মাস/বছর"
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">শিক্ষাবর্ষ</label>
                  <input
                    type="text"
                    value={sessionYear}
                    onChange={(e) => setSessionYear(e.target.value)}
                    placeholder="শিক্ষাবর্ষ"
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

              <div className="space-y-2.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    প্রাপ্ত গ্রেড (A / B / C / D)
                  </label>
                  <input
                    type="text"
                    value={gradeText}
                    onChange={(e) => setGradeText(e.target.value)}
                    placeholder="A"
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                  {matchingResultSummary && (
                    <button
                      type="button"
                      onClick={() => setGradeText(matchingResultSummary.grade)}
                      className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 hover:underline"
                    >
                      <CheckCircle2 className="h-3 w-3" />
                      <span>ফলাফল থেকে স্বয়ংক্রিয়ভাবে গ্রেড ({matchingResultSummary.grade}) বসান</span>
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      শ্রেণি শিক্ষকের নাম (ঐচ্ছিক)
                    </label>
                    <input
                      type="text"
                      value={classTeacherName}
                      onChange={(e) => setClassTeacherName(e.target.value)}
                      placeholder="শ্রেণি শিক্ষকের নাম"
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      প্রধান শিক্ষকের নাম (ঐচ্ছিক)
                    </label>
                    <input
                      type="text"
                      value={headTeacherName}
                      onChange={(e) => setHeadTeacherName(e.target.value)}
                      placeholder="প্রধান শিক্ষকের নাম"
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                    />
                  </div>
                </div>
              </div>

              {certType === 'tc' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    বিদ্যালয় পরিত্যাগের কারণ
                  </label>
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

        {/* Right Official A4 Landscape Certificate Sheet (3 Switchable Ornamental Themes) */}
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
                className="a4-landscape-sheet preserve-card-scale print-only-sheet relative w-full h-full bg-white text-slate-950 box-border p-[10px]"
              >
                {/* Ornamental Vector Border Frame */}
                <div ref={innerCardRef} className="relative w-full h-full box-border">
                  <OrnamentalBorderFrame theme={activeTheme} />

                  {/* Inner Certificate Paper */}
                  <div
                    ref={innerFrameRef}
                    style={{
                      backgroundColor: activeTheme.paperBg,
                      borderColor: activeTheme.borderColor,
                    }}
                    className="relative m-[22px] w-[calc(100%-44px)] h-[calc(100%-44px)] box-border border-[1.5px] px-9 pt-5 pb-6 flex flex-col justify-start overflow-hidden"
                  >
                    {/* Edge-to-Edge Security Microtext Background (Direct RGBA — Zero Layer Dropout) */}
                    <div
                      aria-hidden="true"
                      style={{ color: activeTheme.microtextRgba }}
                      className="pm-ignore-font pointer-events-none select-none absolute inset-0 z-0 overflow-hidden text-left text-[9.5px] leading-[1.46] font-semibold"
                    >
                      {Array.from({ length: 58 }).map((_, i) => (
                        <div key={i} className="whitespace-nowrap pl-0.5">
                          {microtextLine}
                        </div>
                      ))}
                    </div>

                    {/* Top Header Row: Dual Logos (Left) · Govt & School Info (Center) · Grading Table (Right) */}
                    <div className="relative z-10 flex items-start justify-between gap-4">
                      {/* Left: Govt Seal + DPE Logo Side by Side */}
                      <div className="flex items-center gap-2.5 shrink-0 pt-0.5 w-[210px]">
                        <img
                          src={GOVT_MONOGRAM_SRC}
                          alt="গণপ্রজাতন্ত্রী বাংলাদেশ সরকার"
                          className="official-logo h-[74px] w-[74px] object-contain rounded-full"
                        />
                        <img
                          src={DPE_LOGO_SRC}
                          alt="প্রাথমিক শিক্ষা অধিদপ্তর"
                          className="official-logo h-[74px] w-[74px] object-contain mix-blend-multiply"
                        />
                      </div>

                      {/* Center: Government Ministry + Directorate + Prominent School Name */}
                      <div className="flex-1 text-center flex flex-col items-center pt-0.5">
                        <p className="text-[17px] font-bold text-slate-950 leading-snug whitespace-nowrap">
                          গণপ্রজাতন্ত্রী বাংলাদেশ সরকার
                        </p>
                        <p className="text-[15.5px] font-bold text-slate-900 leading-snug whitespace-nowrap">
                          প্রাথমিক ও গণশিক্ষা মন্ত্রণালয়
                        </p>
                        <p className="text-[15.5px] font-bold text-slate-900 leading-snug whitespace-nowrap">
                          প্রাথমিক শিক্ষা অধিদপ্তর
                        </p>
                        <p
                          style={{ color: activeTheme.schoolTextColor }}
                          className="text-[31px] font-extrabold leading-tight mt-2 whitespace-nowrap"
                        >
                          {profile.school || 'সরকারি প্রাথমিক বিদ্যালয়'}
                        </p>
                        {schoolAddressLine && (
                          <p className="text-[14.5px] font-semibold text-slate-800 leading-snug mt-0.5 whitespace-nowrap">
                            {schoolAddressLine}
                          </p>
                        )}
                      </div>

                      {/* Right: Compact Official Primary Grading Table (A/B/C/D) */}
                      <div className="pm-ignore-font shrink-0 w-[210px]">
                        <table
                          style={{ borderColor: activeTheme.borderColor }}
                          className="pm-ignore-font w-full border-collapse border text-[10.5px] leading-tight text-center tabular-nums bg-white/85"
                        >
                          <thead>
                            <tr
                              style={{ backgroundColor: activeTheme.tableHeaderBg }}
                              className="font-bold text-slate-950"
                            >
                              <th
                                style={{ borderColor: activeTheme.borderColor }}
                                className="border px-1.5 py-[3px]"
                              >
                                নম্বর
                              </th>
                              <th
                                style={{ borderColor: activeTheme.borderColor }}
                                className="border px-1.5 py-[3px]"
                              >
                                গ্রেড
                              </th>
                              <th
                                style={{ borderColor: activeTheme.borderColor }}
                                className="border px-1.5 py-[3px]"
                              >
                                শিখনের অর্জিত মাত্রা
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {GRADE_SCALE_ROWS.map((row) => (
                              <tr key={row.grade} className="text-slate-900">
                                <td
                                  style={{ borderColor: activeTheme.borderColor }}
                                  className="border px-1 py-[2.5px] whitespace-nowrap"
                                >
                                  {row.range}
                                </td>
                                <td
                                  style={{ borderColor: activeTheme.borderColor }}
                                  className="border px-1 py-[2.5px] font-bold"
                                >
                                  {row.grade}
                                </td>
                                <td
                                  style={{ borderColor: activeTheme.borderColor }}
                                  className="border px-1 py-[2.5px] font-semibold whitespace-nowrap"
                                >
                                  {row.point}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Serial Pill (Left) & Split Date Boxes (Right) */}
                    <div className="relative z-10 mt-3 flex items-center justify-between text-[15px] font-bold text-slate-950 tabular-nums">
                      <div className="flex items-center gap-2">
                        <span>সিরিয়াল নং-</span>
                        <span
                          style={{ borderColor: activeTheme.borderColor }}
                          className="inline-flex h-[32px] min-w-[92px] items-center justify-center rounded-full border-[1.5px] bg-white px-3.5 text-[15px] font-bold"
                        >
                          {toBanglaDigit(serialNo)}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <span className="mr-0.5">তারিখ:</span>
                        <span
                          style={{ borderColor: activeTheme.borderColor }}
                          className="inline-flex h-[32px] w-[42px] items-center justify-center rounded-xl border-[1.5px] bg-white text-[15px] font-bold"
                        >
                          {dateParts.day}
                        </span>
                        <span
                          style={{ borderColor: activeTheme.borderColor }}
                          className="inline-flex h-[32px] w-[42px] items-center justify-center rounded-xl border-[1.5px] bg-white text-[15px] font-bold"
                        >
                          {dateParts.month}
                        </span>
                        <span
                          style={{ borderColor: activeTheme.borderColor }}
                          className="inline-flex h-[32px] w-[62px] items-center justify-center rounded-xl border-[1.5px] bg-white text-[15px] font-bold"
                        >
                          {dateParts.year}
                        </span>
                      </div>
                    </div>

                    {/* Centered Ribbon Title Banner */}
                    <div className="relative z-10 mt-2.5 flex items-center justify-center">
                      {activeTheme.borderStyle === 'diamond' ? (
                        <div className="relative flex items-center">
                          <div
                            style={{
                              width: 0,
                              height: 0,
                              borderTop: '24px solid transparent',
                              borderBottom: '24px solid transparent',
                              borderRight: `22px solid ${activeTheme.bannerBg}`,
                            }}
                          />
                          <div
                            style={{ backgroundColor: activeTheme.bannerBg }}
                            className="h-[48px] min-w-[230px] px-10 flex items-center justify-center gap-3 text-white shadow-xs"
                          >
                            <h2 className="text-[28px] font-bold leading-none whitespace-nowrap">
                              {titles[certType]}
                            </h2>
                          </div>
                          <div
                            style={{
                              width: 0,
                              height: 0,
                              borderTop: '24px solid transparent',
                              borderBottom: '24px solid transparent',
                              borderLeft: `22px solid ${activeTheme.bannerBg}`,
                            }}
                          />
                        </div>
                      ) : (
                        <div
                          style={{
                            backgroundColor: activeTheme.bannerBg,
                            borderColor: activeTheme.bannerAccent,
                          }}
                          className="h-[48px] min-w-[260px] rounded-md border px-8 flex items-center justify-center gap-6 text-white shadow-xs"
                        >
                          <span style={{ color: activeTheme.bannerAccent }} className="text-sm">
                            ✦
                          </span>
                          <h2 className="text-[28px] font-bold leading-none whitespace-nowrap">
                            {titles[certType]}
                          </h2>
                          <span style={{ color: activeTheme.bannerAccent }} className="text-sm">
                            ✦
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Certificate Body Prose with Dotted Underlines */}
                    <div
                      ref={bodySectionRef}
                      style={{
                        fontSize: `${bodyFontPx}px`,
                        lineHeight: bodyFontPx <= 16.5 ? 1.78 : 2.05,
                      }}
                      className="relative z-10 mt-6 text-slate-950 font-normal px-2"
                    >
                      {certType === 'general' && (
                        <p className="text-justify [text-align-last:left]">
                          এই মর্মে প্রত্যয়ন করা যাচ্ছে যে, নাম:{' '}
                          <InlineField value={studentName} minWidthClass="min-w-[260px]" />, পিতা:{' '}
                          <InlineField value={fatherName} minWidthClass="min-w-[230px]" />, মাতা:{' '}
                          <InlineField value={motherName} minWidthClass="min-w-[220px]" />, গ্রাম:{' '}
                          <InlineField value={village} minWidthClass="min-w-[120px]" />, ডাকঘর:{' '}
                          <InlineField value={postOffice} minWidthClass="min-w-[130px]" />, উপজেলা:{' '}
                          <InlineField value={profile.upazila} minWidthClass="min-w-[120px]" />, জেলা:{' '}
                          <InlineField value={profile.district} minWidthClass="min-w-[120px]" />, বাংলাদেশ। সে এই বিদ্যালয়ে{' '}
                          <InlineField value={toBanglaDigit(sessionYear)} minWidthClass="min-w-[80px]" /> শিক্ষাবর্ষে{' '}
                          <InlineField value={className} minWidthClass="min-w-[115px]" />-তে বিষয়ভিত্তিক শ্রেণি পরীক্ষা ও ৩য় প্রান্তিক (চূড়ান্ত) পরীক্ষায় অংশগ্রহণ করে{' '}
                          <InlineField value={gradeText} minWidthClass="min-w-[46px]" /> গ্রেড অর্জন করেছে
                          {gradeRemark ? (
                            <>
                              {' '}
                              (শিখনের অর্জিত মাত্রা:{' '}
                              <InlineField value={gradeRemark} minWidthClass="min-w-[110px]" />)
                            </>
                          ) : null}
                          । তার শ্রেণি রোল:{' '}
                          <InlineField value={toBanglaDigit(roll)} minWidthClass="min-w-[54px]" />, জন্মতারিখ:{' '}
                          <InlineField value={toBanglaDigit(dob)} minWidthClass="min-w-[135px]" /> খ্রি.।
                        </p>
                      )}

                      {certType === 'testimonial' && (
                        <p className="text-justify [text-align-last:left]">
                          এই মর্মে প্রশংসা ও প্রত্যয়ন করা যাচ্ছে যে, নাম:{' '}
                          <InlineField value={studentName} minWidthClass="min-w-[250px]" />, পিতা:{' '}
                          <InlineField value={fatherName} minWidthClass="min-w-[220px]" />, মাতা:{' '}
                          <InlineField value={motherName} minWidthClass="min-w-[210px]" />, গ্রাম:{' '}
                          <InlineField value={village} minWidthClass="min-w-[115px]" />, ডাকঘর:{' '}
                          <InlineField value={postOffice} minWidthClass="min-w-[125px]" />, উপজেলা:{' '}
                          <InlineField value={profile.upazila} minWidthClass="min-w-[115px]" />, জেলা:{' '}
                          <InlineField value={profile.district} minWidthClass="min-w-[115px]" />। সে এই বিদ্যালয়ে{' '}
                          <InlineField value={toBanglaDigit(sessionYear)} minWidthClass="min-w-[76px]" /> শিক্ষাবর্ষে{' '}
                          <InlineField value={className} minWidthClass="min-w-[115px]" />-তে নিয়মিত অধ্যয়ন করে{' '}
                          <InlineField value={gradeText} minWidthClass="min-w-[46px]" /> গ্রেড অর্জন করেছে
                          {gradeRemark ? (
                            <>
                              {' '}
                              (<InlineField value={gradeRemark} minWidthClass="min-w-[100px]" />)
                            </>
                          ) : null}
                          । তার রোল: <InlineField value={toBanglaDigit(roll)} minWidthClass="min-w-[50px]" />, জন্মতারিখ:{' '}
                          <InlineField value={toBanglaDigit(dob)} minWidthClass="min-w-[130px]" /> খ্রি.। বিদ্যালয়ে অধ্যয়নকালে তার আচরণ ভদ্র, বিনয়ী ও সন্তোষজনক ছিল।
                        </p>
                      )}

                      {certType === 'tc' && (
                        <p className="text-justify [text-align-last:left]">
                          এই মর্মে প্রত্যয়নপূর্বক ছাড়পত্র প্রদান করা যাচ্ছে যে, নাম:{' '}
                          <InlineField value={studentName} minWidthClass="min-w-[250px]" />, পিতা:{' '}
                          <InlineField value={fatherName} minWidthClass="min-w-[220px]" />, মাতা:{' '}
                          <InlineField value={motherName} minWidthClass="min-w-[210px]" />, গ্রাম:{' '}
                          <InlineField value={village} minWidthClass="min-w-[115px]" />, ডাকঘর:{' '}
                          <InlineField value={postOffice} minWidthClass="min-w-[125px]" />, উপজেলা:{' '}
                          <InlineField value={profile.upazila} minWidthClass="min-w-[115px]" />, জেলা:{' '}
                          <InlineField value={profile.district} minWidthClass="min-w-[115px]" />। সে এই বিদ্যালয়ে{' '}
                          <InlineField value={toBanglaDigit(sessionYear)} minWidthClass="min-w-[76px]" /> শিক্ষাবর্ষে{' '}
                          <InlineField value={className} minWidthClass="min-w-[115px]" />-এর একজন নিয়মিত শিক্ষার্থী ছিল এবং{' '}
                          <InlineField value={gradeText} minWidthClass="min-w-[46px]" /> গ্রেড অর্জন করেছে
                          {gradeRemark ? (
                            <>
                              {' '}
                              (<InlineField value={gradeRemark} minWidthClass="min-w-[100px]" />)
                            </>
                          ) : null}
                          । তার রোল: <InlineField value={toBanglaDigit(roll)} minWidthClass="min-w-[50px]" />, জন্মতারিখ:{' '}
                          <InlineField value={toBanglaDigit(dob)} minWidthClass="min-w-[130px]" /> খ্রি.।{' '}
                          <InlineField value={tcReason} minWidthClass="min-w-[180px]" /> কারণে সে অন্যত্র ভর্তির জন্য অত্র বিদ্যালয় পরিত্যাগ করছে।
                        </p>
                      )}

                      {customRemark.trim() && (
                        <p className="mt-2 text-justify [text-align-last:left] text-[0.92em] text-slate-900">
                          {customRemark.trim()}
                        </p>
                      )}

                      <p className="mt-4 text-center font-bold text-slate-950">
                        আমি তার সর্বাঙ্গীন সাফল্য কামনা করছি।
                      </p>
                    </div>

                    {/* Bottom 3-Column Signature Block */}
                    <div className="relative z-10 mt-auto pt-4 px-2 flex items-end justify-between text-[15px] text-slate-950">
                      <div className="text-center w-60">
                        <p className="border-t-[1.5px] border-dotted border-slate-800 pt-1.5 font-bold whitespace-nowrap">
                          {classTeacherName.trim() || 'শ্রেণি শিক্ষকের স্বাক্ষর'}
                        </p>
                        <p className="text-[13px] font-semibold text-slate-800 whitespace-nowrap">
                          শ্রেণি শিক্ষক
                        </p>
                      </div>

                      <div className="text-center w-36 pb-2">
                        <p className="font-bold text-slate-900 text-[16px] whitespace-nowrap">সীল</p>
                      </div>

                      <div className="text-center w-64">
                        <p className="border-t-[1.5px] border-dotted border-slate-800 pt-1.5 font-bold whitespace-nowrap">
                          {headTeacherName.trim() || 'প্রধান শিক্ষকের স্বাক্ষর'}
                        </p>
                        <p className="text-[13px] font-semibold text-slate-800 whitespace-nowrap">
                          প্রধান শিক্ষক
                        </p>
                        <p className="text-[11.5px] font-medium text-slate-700 leading-snug">
                          {profile.school || 'সরকারি প্রাথমিক বিদ্যালয়'}
                        </p>
                        {profile.phone && (
                          <p className="text-[11px] font-medium text-slate-700 tabular-nums">
                            মোবাইল: {toBanglaDigit(profile.phone)}
                          </p>
                        )}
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
