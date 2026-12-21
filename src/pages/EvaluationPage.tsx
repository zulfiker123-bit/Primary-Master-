import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpCircle,
  Award,
  BookOpen,
  BookOpenCheck,
  CheckCircle2,
  ClipboardCheck,
  ClipboardEdit,
  FileDown,
  FileSpreadsheet,
  FileText,
  Loader2,
  Pencil,
  Plus,
  Printer,
  RotateCcw,
  SlidersHorizontal,
  Trash2,
  Upload,
  UserPlus,
  X,
} from 'lucide-react';
import {
  EvaluationExcelModal,
  EvaluationImportMode,
} from '../components/EvaluationExcelModal';
import { EvaluationGuidelineModal2026 } from '../components/EvaluationGuidelineModal2026';
import {
  EvaluationPromotionModal,
  getNextClassLabel,
  StudentPromotionCandidate,
} from '../components/EvaluationPromotionModal';
import {
  ContinuousAssessmentPanel,
  MarkEntryRowItem,
} from '../components/ContinuousAssessmentPanel';
import { OfficialA4Letterhead, OfficialWatermark } from '../components/OfficialEmblems';
import { PageShell } from '../components/PageShell';
import { CLASS_LEVELS } from '../data/curriculum';
import {
  applyClassSubjectConfig,
  buildCaBreakdownForMarks,
  buildDetailForSchema2026,
  CaPartKey,
  ClassSubjectConfig,
  computeCaSaForFullMarks,
  computeGrandFullMarks,
  CONSOLIDATED_ANNUAL_TERM,
  EVALUATION_TERMS,
  getEvaluationSchemasForClass,
  normalizeTermName,
  resolveSubjectDetail2026,
  SubjectEvalSchema2026,
} from '../data/evaluationSchema2026';
import { useLocalStorage } from '../hooks/useLocalStorage';
import {
  EvaluationRecord,
  QualityRating,
  QuestionTypeTag,
  RouteKey,
  Student,
  SubjectAssessmentDetail,
  TeacherProfile,
} from '../types';
import {
  calculateGpaGrade,
  calculateNctbPrimaryGrade,
  getFormattedBanglaDate,
  getSubjectPassMarks,
  GradeResult,
  toBanglaDigit,
} from '../utils/bangla';
import {
  downloadEvaluationExcelTemplate,
  exportEvaluationResultsToExcel,
} from '../utils/evaluationExcel';
import { exportElementToA4Pdf } from '../utils/pdfExport';
import { triggerSmartPrint } from '../utils/printHelper';
import { normalizeClassLevel } from '../utils/studentExcel';
import { smartExportWord } from '../utils/wordExport';

export type EvaluationWorkspaceTab = 'mark_entry' | 'results' | 'merit' | 'marksheet';

interface EvaluationPageProps {
  profile: TeacherProfile;
  onNavigate: (route: RouteKey) => void;
  initialTab?: EvaluationWorkspaceTab;
}

type GradingDisplayMode = 'nctb_2026' | 'gpa_5' | 'both';

interface ComputedSubjectRow {
  schema: SubjectEvalSchema2026;
  detail: SubjectAssessmentDetail;
  total: number;
  passMarks: number;
  passed: boolean;
  pct: number;
  nctbGrade: GradeResult;
  gpaGrade: GradeResult;
  termMarks?: { t1?: number; t2?: number; t3?: number };
}

interface ComputedStudentRow {
  record: EvaluationRecord;
  sourceRecordIds: string[];
  isConsolidated: boolean;
  averagedTermCount: number;
  bySubject: ComputedSubjectRow[];
  caTotal: number;
  saTotal: number;
  grandTotal: number;
  maxTotal: number;
  percentage: number;
  failedSubjects: { name: string; obtained: number; fullMarks: number; passMarks: number }[];
  passedAllSubjects: boolean;
  nctbOverall: GradeResult;
  gpaOverall: GradeResult;
  attendancePct: number | null;
  meritRank: number;
}

const INITIAL_RECORDS: EvaluationRecord[] = [
  {
    id: 'ev-1',
    classLevel: 'পঞ্চম শ্রেণি',
    term: '৩য় প্রান্তিক',
    roll: '০১',
    studentName: 'তাসনিম জাহান',
    bangla: 88,
    english: 84,
    math: 92,
    science: 86,
    bgs: 85,
    religion: 90,
    attendanceDays: 186,
    totalWorkingDays: 200,
    personalQualities: { activity: 'ক', discipline: 'ক', behavior: 'ক' },
  },
  {
    id: 'ev-2',
    classLevel: 'পঞ্চম শ্রেণি',
    term: '৩য় প্রান্তিক',
    roll: '০২',
    studentName: 'রাফি আহমেদ',
    bangla: 76,
    english: 72,
    math: 81,
    science: 78,
    bgs: 74,
    religion: 82,
    attendanceDays: 178,
    totalWorkingDays: 200,
    personalQualities: { activity: 'ক', discipline: 'ক', behavior: 'খ' },
  },
  {
    id: 'ev-3',
    classLevel: 'পঞ্চম শ্রেণি',
    term: '৩য় প্রান্তিক',
    roll: '০৩',
    studentName: 'নুসরাত সুলতানা',
    bangla: 68,
    english: 64,
    math: 70,
    science: 66,
    bgs: 69,
    religion: 75,
    attendanceDays: 172,
    totalWorkingDays: 200,
    personalQualities: { activity: 'খ', discipline: 'ক', behavior: 'ক' },
  },
  {
    id: 'ev-4',
    classLevel: 'পঞ্চম শ্রেণি',
    term: '৩য় প্রান্তিক',
    roll: '০৪',
    studentName: 'সাকিবুল ইসলাম',
    bangla: 52,
    english: 34,
    math: 31,
    science: 48,
    bgs: 45,
    religion: 58,
    attendanceDays: 158,
    totalWorkingDays: 200,
    personalQualities: { activity: 'খ', discipline: 'খ', behavior: 'খ' },
  },
];

function formatRollNumber(roll: string): number {
  const englishDigits = roll.replace(/[০-৯]/g, (d) =>
    String('০১২৩৪৫৬৭৮৯'.indexOf(d))
  );
  const parsed = Number.parseInt(englishDigits, 10);
  return Number.isNaN(parsed) ? 9999 : parsed;
}

export default function EvaluationPage({
  profile,
  onNavigate,
  initialTab,
}: EvaluationPageProps) {
  const [records, setRecords] = useLocalStorage<EvaluationRecord[]>(
    'evaluation_records_v1',
    INITIAL_RECORDS
  );
  const [students, setStudents] = useLocalStorage<Student[]>('students_list_v1', []);
  const [subjectConfigs, setSubjectConfigs] = useLocalStorage<
    Record<string, ClassSubjectConfig>
  >('evaluation_subject_config_v1', {});

  const [activeWorkspace, setActiveWorkspace] = useState<EvaluationWorkspaceTab>(
    initialTab || 'mark_entry'
  );

  useEffect(() => {
    if (initialTab) {
      setActiveWorkspace(initialTab);
    }
  }, [initialTab]);

  const [selectedClass, setSelectedClass] = useState('পঞ্চম শ্রেণি');
  const [selectedTerm, setSelectedTerm] = useState<string>('৩য় প্রান্তিক');
  const [gradingMode, setGradingMode] = useState<GradingDisplayMode>('both');
  const [caSelectedSubject, setCaSelectedSubject] = useState<string>('');
  const [selectedMarksheetStudentId, setSelectedMarksheetStudentId] = useState<string>('ALL');

  // Detailed CA + SA Modal state
  const [editingStudentId, setEditingStudentId] = useState<string | null>(null);
  const [editingSubject, setEditingSubject] = useState<string>('');
  const [draftDetail, setDraftDetail] = useState<SubjectAssessmentDetail | null>(null);
  const [draftMeta, setDraftMeta] = useState<{
    isSpecialNeeds: boolean;
    attendanceDays: number;
    totalWorkingDays: number;
    personalQualities: {
      activity: QualityRating;
      discipline: QualityRating;
      behavior: QualityRating;
    };
  } | null>(null);

  // Guideline, Promotion Modals & feedback
  const [showGuidelineModal, setShowGuidelineModal] = useState(false);
  const [showExcelModal, setShowExcelModal] = useState(false);
  const [excelBusy, setExcelBusy] = useState(false);
  const [promotionModalState, setPromotionModalState] = useState<{
    isOpen: boolean;
    mode: 'single' | 'bulk';
    candidates: StudentPromotionCandidate[];
  }>({ isOpen: false, mode: 'bulk', candidates: [] });
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [exportingPdf, setExportingPdf] = useState(false);
  const [exportingWord, setExportingWord] = useState(false);

  const continuousSheetRef = useRef<HTMLDivElement>(null);
  const resultSheetRef = useRef<HTMLDivElement>(null);
  const meritSheetRef = useRef<HTMLDivElement>(null);
  const allMarksheetsRef = useRef<HTMLDivElement>(null);

  const [newStudentName, setNewStudentName] = useState('');
  const [newRoll, setNewRoll] = useState('');
  const [editingColumn, setEditingColumn] = useState<{
    schemaId: string;
    name: string;
    fullMarks: string;
  } | null>(null);

  const baseSchemas = useMemo(
    () => getEvaluationSchemasForClass(selectedClass),
    [selectedClass]
  );
  const classSubjectConfig = subjectConfigs[selectedClass];
  const activeSchemas = useMemo(
    () => applyClassSubjectConfig(baseSchemas, classSubjectConfig),
    [baseSchemas, classSubjectConfig]
  );
  const removedSchemas = useMemo(() => {
    const removedSet = new Set(classSubjectConfig?.removedIds || []);
    return baseSchemas.filter((s) => removedSet.has(s.id));
  }, [baseSchemas, classSubjectConfig]);
  const hasSubjectCustomizations =
    removedSchemas.length > 0 ||
    Object.keys(classSubjectConfig?.overrides || {}).length > 0;
  const grandFullTotals = useMemo(
    () => computeGrandFullMarks(activeSchemas),
    [activeSchemas]
  );

  const isPrePrimary = selectedClass === 'প্রাক-প্রাথমিক';
  const isConsolidatedMode = selectedTerm === CONSOLIDATED_ANNUAL_TERM;

  // Build evaluated rows for the selected class & term (or 3-term consolidated average)
  const evaluatedRows = useMemo<ComputedStudentRow[]>(() => {
    const classRecords = records.filter((r) => r.classLevel === selectedClass);

    const buildRowFromSingle = (
      record: EvaluationRecord,
      sourceIds: string[],
      isConsolidated: boolean,
      averagedTermCount: number,
      perTermDetails?: {
        t1?: EvaluationRecord;
        t2?: EvaluationRecord;
        t3?: EvaluationRecord;
      }
    ): Omit<ComputedStudentRow, 'meritRank'> => {
      const isSpecialNeeds = Boolean(record.isSpecialNeeds);
      let caTotal = 0;
      let saTotal = 0;

      const bySubject: ComputedSubjectRow[] = activeSchemas.map((schema) => {
        let detail: SubjectAssessmentDetail;
        let termMarks: { t1?: number; t2?: number; t3?: number } | undefined;

        if (isConsolidated && perTermDetails) {
          const termRecords = [
            perTermDetails.t1,
            perTermDetails.t2,
            perTermDetails.t3,
          ].filter((item): item is EvaluationRecord => Boolean(item));

          const d1 = perTermDetails.t1
            ? resolveSubjectDetail2026(perTermDetails.t1, schema)
            : null;
          const d2 = perTermDetails.t2
            ? resolveSubjectDetail2026(perTermDetails.t2, schema)
            : null;
          const d3 = perTermDetails.t3
            ? resolveSubjectDetail2026(perTermDetails.t3, schema)
            : null;

          termMarks = {
            t1: d1 ? d1.continuousMarks + d1.summativeMarks : undefined,
            t2: d2 ? d2.continuousMarks + d2.summativeMarks : undefined,
            t3: d3 ? d3.continuousMarks + d3.summativeMarks : undefined,
          };

          const resolvedList = termRecords.map((tr) =>
            resolveSubjectDetail2026(tr, schema)
          );
          const avgTotal =
            resolvedList.length > 0
              ? Math.round(
                  resolvedList.reduce(
                    (s, item) => s + item.continuousMarks + item.summativeMarks,
                    0
                  ) / resolvedList.length
                )
              : 0;
          detail = buildDetailForSchema2026(schema, avgTotal);
        } else {
          detail = resolveSubjectDetail2026(record, schema);
        }

        const total = detail.continuousMarks + detail.summativeMarks;
        caTotal += detail.continuousMarks;
        saTotal += detail.summativeMarks;

        const passMarks = getSubjectPassMarks(schema.fullMarks, isSpecialNeeds);
        const passed = total >= passMarks;
        const pct = schema.fullMarks > 0 ? (total / schema.fullMarks) * 100 : 0;
        const nctbGrade = calculateNctbPrimaryGrade(pct, isSpecialNeeds);
        const gpaGrade = calculateGpaGrade(pct, isSpecialNeeds);

        return {
          schema,
          detail,
          total,
          passMarks,
          passed,
          pct,
          nctbGrade,
          gpaGrade,
          termMarks,
        };
      });

      const grandTotal = caTotal + saTotal;
      const maxTotal = grandFullTotals.totalFullMarks;
      const percentage = maxTotal > 0 ? (grandTotal / maxTotal) * 100 : 0;
      const failedSubjects = bySubject
        .filter((s) => !s.passed)
        .map((s) => ({
          name: s.schema.shortName,
          obtained: s.total,
          fullMarks: s.schema.fullMarks,
          passMarks: s.passMarks,
        }));
      const passedAllSubjects = failedSubjects.length === 0;

      const nctbBase = calculateNctbPrimaryGrade(percentage, isSpecialNeeds);
      const nctbOverall: GradeResult = passedAllSubjects
        ? nctbBase
        : {
            ...nctbBase,
            passed: false,
            remark: `${toBanglaDigit(failedSubjects.length)} বিষয়ে সহায়তা প্রয়োজন`,
          };

      const gpaBase = calculateGpaGrade(percentage, isSpecialNeeds);
      const gpaOverall: GradeResult = passedAllSubjects
        ? gpaBase
        : {
            grade: 'F',
            gpa: '0.00',
            remark: `${toBanglaDigit(failedSubjects.length)} বিষয়ে অকৃতকার্য`,
            passed: false,
          };

      const workingDays = Number(record.totalWorkingDays ?? 0);
      const attDays = Number(record.attendanceDays ?? 0);
      const attendancePct =
        workingDays > 0 ? Math.round((attDays / workingDays) * 100) : null;

      return {
        record,
        sourceRecordIds: sourceIds,
        isConsolidated,
        averagedTermCount,
        bySubject,
        caTotal,
        saTotal,
        grandTotal,
        maxTotal,
        percentage,
        failedSubjects,
        passedAllSubjects,
        nctbOverall,
        gpaOverall,
        attendancePct,
      };
    };

    let rawRows: Omit<ComputedStudentRow, 'meritRank'>[] = [];

    if (isConsolidatedMode) {
      const grouped = new Map<string, EvaluationRecord[]>();
      classRecords.forEach((r) => {
        const key = `${r.roll.trim()}::${r.studentName.trim()}`;
        const arr = grouped.get(key) || [];
        arr.push(r);
        grouped.set(key, arr);
      });

      grouped.forEach((groupRecords) => {
        const t1 = groupRecords.find((r) => normalizeTermName(r.term) === '১ম প্রান্তিক');
        const t2 = groupRecords.find((r) => normalizeTermName(r.term) === '২য় প্রান্তিক');
        const t3 = groupRecords.find((r) => normalizeTermName(r.term) === '৩য় প্রান্তিক');
        const rep = t3 || t2 || t1 || groupRecords[0];
        const count = [t1, t2, t3].filter(Boolean).length || groupRecords.length;
        rawRows.push(
          buildRowFromSingle(
            rep,
            groupRecords.map((g) => g.id),
            true,
            count,
            { t1, t2, t3 }
          )
        );
      });
    } else {
      const termFiltered = classRecords.filter(
        (r) => normalizeTermName(r.term) === selectedTerm
      );
      rawRows = termFiltered.map((r) => buildRowFromSingle(r, [r.id], false, 1));
    }

    // Sort strictly by মোট প্রাপ্ত নম্বর (grandTotal) descending for Merit Rank
    const sorted = [...rawRows].sort((a, b) => {
      if (b.grandTotal !== a.grandTotal) return b.grandTotal - a.grandTotal;
      return formatRollNumber(a.record.roll) - formatRollNumber(b.record.roll);
    });

    // Dense/Competition merit rank based on grandTotal
    let currentRank = 0;
    let prevScore = -1;
    return sorted.map((row, idx) => {
      if (row.grandTotal !== prevScore) {
        currentRank = idx + 1;
        prevScore = row.grandTotal;
      }
      return { ...row, meritRank: currentRank };
    });
  }, [
    records,
    selectedClass,
    selectedTerm,
    isConsolidatedMode,
    activeSchemas,
    grandFullTotals.totalFullMarks,
  ]);

  const classStats = useMemo(() => {
    const total = evaluatedRows.length;
    const passedCount = evaluatedRows.filter((r) => r.passedAllSubjects).length;
    const failedCount = total - passedCount;
    const promotedCount = evaluatedRows.filter(
      (r) =>
        r.record.promotionStatus === 'promoted' ||
        r.record.promotionStatus === 'conditional_promoted'
    ).length;
    return { total, passedCount, failedCount, promotedCount };
  }, [evaluatedRows]);

  const marksheetRows = useMemo(() => {
    const byRoll = [...evaluatedRows].sort(
      (a, b) => formatRollNumber(a.record.roll) - formatRollNumber(b.record.roll)
    );
    if (selectedMarksheetStudentId === 'ALL') return byRoll;
    const single = byRoll.filter((row) => row.record.id === selectedMarksheetStudentId);
    return single.length > 0 ? single : byRoll;
  }, [evaluatedRows, selectedMarksheetStudentId]);

  const editingStudent = useMemo(
    () => records.find((r) => r.id === editingStudentId) || null,
    [records, editingStudentId]
  );

  const editingSchema = useMemo(
    () =>
      activeSchemas.find((s) => s.name === editingSubject) || activeSchemas[0],
    [activeSchemas, editingSubject]
  );

  const handleAddRow = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudentName.trim()) return;
    const targetTerm = isConsolidatedMode ? '৩য় প্রান্তিক' : selectedTerm;
    const defaultPct = 72;
    const details: Record<string, SubjectAssessmentDetail> = {};
    activeSchemas.forEach((schema) => {
      const targetScore = Math.round((defaultPct / 100) * schema.fullMarks);
      details[schema.name] = buildDetailForSchema2026(schema, targetScore);
    });

    const item: EvaluationRecord = {
      id: `ev-${Date.now()}`,
      classLevel: selectedClass,
      term: targetTerm,
      roll: newRoll.trim() || String(evaluatedRows.length + 1).padStart(2, '0'),
      studentName: newStudentName.trim(),
      bangla: 72,
      english: 72,
      math: 72,
      science: 72,
      bgs: 72,
      religion: 72,
      attendanceDays: 175,
      totalWorkingDays: 200,
      personalQualities: { activity: 'ক', discipline: 'ক', behavior: 'ক' },
      subjectDetails: details,
    };
    setRecords((prev) => [...prev, item]);
    setNewStudentName('');
    setNewRoll('');
    setStatusMessage(
      `${item.studentName}-কে ${selectedClass} (${targetTerm})-এ যুক্ত করা হয়েছে।`
    );
  };

  const handleImportClassStudents = () => {
    const classStudents = students.filter((s) => s.classLevel === selectedClass);
    if (classStudents.length === 0) return;

    const targetTerm = isConsolidatedMode ? '৩য় প্রান্তিক' : selectedTerm;
    const existingKeys = new Set(
      records
        .filter(
          (r) =>
            r.classLevel === selectedClass &&
            normalizeTermName(r.term) === targetTerm
        )
        .map((r) => `${r.roll.trim()}::${r.studentName.trim()}`)
    );

    const toAdd: EvaluationRecord[] = [];
    const defaultPct = 72;

    classStudents.forEach((st) => {
      const key = `${st.roll.trim()}::${st.name.trim()}`;
      if (existingKeys.has(key)) return;
      const details: Record<string, SubjectAssessmentDetail> = {};
      activeSchemas.forEach((schema) => {
        const targetScore = Math.round((defaultPct / 100) * schema.fullMarks);
        details[schema.name] = buildDetailForSchema2026(schema, targetScore);
      });
      toAdd.push({
        id: `ev-${Date.now()}-${st.id}`,
        classLevel: selectedClass,
        term: targetTerm,
        roll: st.roll,
        studentName: st.name,
        bangla: 72,
        english: 72,
        math: 72,
        science: 72,
        bgs: 72,
        religion: 72,
        attendanceDays: 175,
        totalWorkingDays: 200,
        personalQualities: { activity: 'ক', discipline: 'ক', behavior: 'ক' },
        subjectDetails: details,
      });
    });

    if (toAdd.length > 0) {
      setRecords((prev) => [...prev, ...toAdd]);
      setStatusMessage(
        `শিক্ষার্থীর তালিকা থেকে ${toBanglaDigit(toAdd.length)} জন শিক্ষার্থী (${targetTerm}) আমদানি করা হয়েছে।`
      );
    } else {
      setStatusMessage('এই শ্রেণির সকল শিক্ষার্থী ইতোমধ্যেই মূল্যায়ন তালিকায় রয়েছে।');
    }
  };

  const openDetailedEditor = (record: EvaluationRecord, subjectName?: string) => {
    const targetSchema =
      activeSchemas.find((s) => s.name === subjectName) || activeSchemas[0];
    setEditingStudentId(record.id);
    setEditingSubject(targetSchema.name);
    setDraftDetail(resolveSubjectDetail2026(record, targetSchema));
    setDraftMeta({
      isSpecialNeeds: Boolean(record.isSpecialNeeds),
      attendanceDays: Number(record.attendanceDays ?? 175),
      totalWorkingDays: Number(record.totalWorkingDays ?? 200),
      personalQualities: record.personalQualities || {
        activity: 'ক',
        discipline: 'ক',
        behavior: 'ক',
      },
    });
  };

  const saveDraftToRecord = (
    studentId: string,
    schema: SubjectEvalSchema2026,
    detail: SubjectAssessmentDetail,
    meta?: typeof draftMeta
  ) => {
    const total = detail.continuousMarks + detail.summativeMarks;
    setRecords((prev) =>
      prev.map((r) => {
        if (r.id !== studentId) return r;
        const nextDetails = { ...(r.subjectDetails || {}), [schema.name]: detail };
        const updated: EvaluationRecord = {
          ...r,
          subjectDetails: nextDetails,
          ...(meta
            ? {
                isSpecialNeeds: meta.isSpecialNeeds,
                attendanceDays: meta.attendanceDays,
                totalWorkingDays: meta.totalWorkingDays,
                personalQualities: meta.personalQualities,
              }
            : {}),
        };
        if (schema.legacyField) {
          updated[schema.legacyField] = total;
        }
        return updated;
      })
    );
  };

  const switchEditorSubject = (subjectName: string) => {
    if (!editingStudent) return;
    const prevSchema =
      activeSchemas.find((s) => s.name === editingSubject) || activeSchemas[0];
    if (draftDetail && prevSchema) {
      saveDraftToRecord(editingStudent.id, prevSchema, draftDetail, draftMeta);
    }
    const nextSchema =
      activeSchemas.find((s) => s.name === subjectName) || activeSchemas[0];
    setEditingSubject(nextSchema.name);
    setDraftDetail(resolveSubjectDetail2026(editingStudent, nextSchema));
  };

  const handleSaveEditorModal = () => {
    if (!editingStudent || !editingSchema || !draftDetail) return;
    saveDraftToRecord(editingStudent.id, editingSchema, draftDetail, draftMeta);
    setEditingStudentId(null);
    setDraftDetail(null);
    setDraftMeta(null);
  };

  const handleCaPartChange = (key: CaPartKey, value: number, maxVal: number) => {
    if (!draftDetail) return;
    const clamped = Math.max(0, Math.min(maxVal, Math.round(value || 0)));
    const prevBd = draftDetail.caBreakdown || {};
    const nextBd = {
      textbookWork: prevBd.textbookWork ?? 0,
      classActivity: prevBd.classActivity ?? 0,
      comprehension: prevBd.comprehension ?? 0,
      classTest: prevBd.classTest ?? 0,
      [key]: clamped,
    };
    const nextCa =
      nextBd.textbookWork +
      nextBd.classActivity +
      nextBd.comprehension +
      nextBd.classTest;

    setDraftDetail({
      ...draftDetail,
      caBreakdown: nextBd,
      continuousMarks: nextCa,
    });
  };

  const handleSaTotalChange = (value: number, maxVal: number) => {
    if (!draftDetail || !editingSchema) return;
    const safeNum = Number.isFinite(value) ? value : 0;
    const clamped = Math.max(0, Math.min(maxVal, Math.round(safeNum)));

    const nextPartScores: Record<string, number> = {};
    const nextSections: Partial<Record<QuestionTypeTag, number>> = {};
    let allocated = 0;

    if (editingSchema.saMax > 0 && editingSchema.saParts.length > 0) {
      editingSchema.saParts.forEach((p, idx) => {
        const partVal =
          idx === editingSchema.saParts.length - 1
            ? Math.max(0, Math.min(p.maxMarks, clamped - allocated))
            : Math.min(p.maxMarks, Math.round((p.maxMarks / editingSchema.saMax) * clamped));
        nextPartScores[p.id] = partVal;
        nextSections[p.questionType] = (nextSections[p.questionType] || 0) + partVal;
        allocated += partVal;
      });
    }

    setDraftDetail({
      ...draftDetail,
      saPartScores: nextPartScores,
      saSections: nextSections,
      summativeMarks: clamped,
    });
  };

  const effectiveCaSubject = useMemo(() => {
    if (activeSchemas.some((s) => s.name === caSelectedSubject)) {
      return caSelectedSubject;
    }
    return activeSchemas[0]?.name || '';
  }, [activeSchemas, caSelectedSubject]);

  const markEntryRows = useMemo<MarkEntryRowItem[]>(() => {
    return [...evaluatedRows]
      .sort((a, b) => formatRollNumber(a.record.roll) - formatRollNumber(b.record.roll))
      .map((row) => ({
        record: row.record,
        bySubject: row.bySubject.map((s) => ({
          schema: s.schema,
          detail: s.detail,
          total: s.total,
          passed: s.passed,
        })),
        grandTotal: row.grandTotal,
        maxTotal: row.maxTotal,
        percentage: row.percentage,
        passedAllSubjects: row.passedAllSubjects,
        nctbGrade: row.nctbOverall.grade,
        gpaGrade: row.gpaOverall.grade,
        gpa: row.gpaOverall.gpa,
        meritRank: row.meritRank,
      }));
  }, [evaluatedRows]);

  const handleUpdateSubjectTotal = (
    recordId: string,
    schema: SubjectEvalSchema2026,
    totalMarks: number
  ) => {
    if (isConsolidatedMode) return;
    const nextDetail = buildDetailForSchema2026(schema, totalMarks);
    const nextTotal = nextDetail.continuousMarks + nextDetail.summativeMarks;

    setRecords((prev) =>
      prev.map((r) => {
        if (r.id !== recordId) return r;
        const updated: EvaluationRecord = {
          ...r,
          subjectDetails: {
            ...(r.subjectDetails || {}),
            [schema.name]: nextDetail,
          },
        };
        if (schema.legacyField) {
          updated[schema.legacyField] = nextTotal;
        }
        return updated;
      })
    );
  };

  const handleUpdateSubjectCaSa = (
    recordId: string,
    schema: SubjectEvalSchema2026,
    caMarks: number,
    saMarks: number
  ) => {
    if (isConsolidatedMode) return;
    const { continuousMarks, caBreakdown } = buildCaBreakdownForMarks(schema, caMarks);
    const clampedSa =
      schema.saMax === 0
        ? 0
        : Math.max(0, Math.min(schema.saMax, Math.round(Number.isFinite(saMarks) ? saMarks : 0)));

    const nextPartScores: Record<string, number> = {};
    const nextSections: Partial<Record<QuestionTypeTag, number>> = {};
    if (schema.saMax > 0 && schema.saParts.length > 0) {
      let allocated = 0;
      schema.saParts.forEach((p, idx) => {
        const val =
          idx === schema.saParts.length - 1
            ? Math.max(0, Math.min(p.maxMarks, clampedSa - allocated))
            : Math.min(p.maxMarks, Math.round((p.maxMarks / schema.saMax) * clampedSa));
        nextPartScores[p.id] = val;
        nextSections[p.questionType] = (nextSections[p.questionType] || 0) + val;
        allocated += val;
      });
    }

    const nextTotal = continuousMarks + clampedSa;

    setRecords((prev) =>
      prev.map((r) => {
        if (r.id !== recordId) return r;
        const currentDetail = resolveSubjectDetail2026(r, schema);
        const nextDetail: SubjectAssessmentDetail = {
          ...currentDetail,
          continuousMarks,
          caBreakdown,
          summativeMarks: clampedSa,
          saPartScores: schema.saMax === 0 ? {} : nextPartScores,
          saSections: schema.saMax === 0 ? {} : nextSections,
        };
        const updated: EvaluationRecord = {
          ...r,
          subjectDetails: {
            ...(r.subjectDetails || {}),
            [schema.name]: nextDetail,
          },
        };
        if (schema.legacyField) {
          updated[schema.legacyField] = nextTotal;
        }
        return updated;
      })
    );
  };

  const parseBanglaOrEnglishNumber = (raw: string): number => {
    const normalized = raw.replace(/[০-৯]/g, (d) =>
      String('০১২৩৪৫৬৭৮৯'.indexOf(d))
    );
    return Number.parseInt(normalized.trim(), 10);
  };

  const handleRemoveSubjectColumn = (schema: SubjectEvalSchema2026) => {
    if (activeSchemas.length <= 1) {
      setStatusMessage('রেজাল্ট শিটে কমপক্ষে ১টি বিষয় রাখতে হবে।');
      return;
    }
    setSubjectConfigs((prev) => {
      const current = prev[selectedClass] || { removedIds: [], overrides: {} };
      const nextRemoved = Array.from(new Set([...(current.removedIds || []), schema.id]));
      return {
        ...prev,
        [selectedClass]: {
          ...current,
          removedIds: nextRemoved,
        },
      };
    });
    if (caSelectedSubject === schema.name) {
      setCaSelectedSubject('');
    }
    setStatusMessage(
      `“${schema.shortName}” কলামটি ${selectedClass}-এর রেজাল্ট শিট থেকে বাদ দেওয়া হয়েছে।`
    );
  };

  const handleRestoreSubjectColumn = (schemaId: string) => {
    const target = baseSchemas.find((s) => s.id === schemaId);
    setSubjectConfigs((prev) => {
      const current = prev[selectedClass];
      if (!current) return prev;
      return {
        ...prev,
        [selectedClass]: {
          ...current,
          removedIds: (current.removedIds || []).filter((id) => id !== schemaId),
        },
      };
    });
    if (target) {
      setStatusMessage(`“${target.shortName}” কলামটি পুনরায় যুক্ত করা হয়েছে।`);
    }
  };

  const handleResetClassSubjects = () => {
    const currentById = new Map(activeSchemas.map((s) => [s.id, s]));
    setRecords((prev) =>
      prev.map((r) => {
        if (r.classLevel !== selectedClass || !r.subjectDetails) return r;
        const nextDetails = { ...r.subjectDetails };
        let changed = false;
        baseSchemas.forEach((base) => {
          const cur = currentById.get(base.id);
          if (cur && cur.name !== base.name && nextDetails[cur.name]) {
            nextDetails[base.name] = nextDetails[cur.name];
            delete nextDetails[cur.name];
            changed = true;
          }
        });
        return changed ? { ...r, subjectDetails: nextDetails } : r;
      })
    );
    setSubjectConfigs((prev) => {
      const next = { ...prev };
      delete next[selectedClass];
      return next;
    });
    setEditingColumn(null);
    setStatusMessage(
      `${selectedClass}-এর সকল বিষয়, নাম ও পূর্ণমান মূল অবস্থায় ফিরিয়ে আনা হয়েছে।`
    );
  };

  const openColumnEditor = (schema: SubjectEvalSchema2026) => {
    setEditingColumn({
      schemaId: schema.id,
      name: schema.shortName,
      fullMarks: String(schema.fullMarks),
    });
  };

  const handleSaveColumnEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingColumn) return;
    const baseSchema = baseSchemas.find((s) => s.id === editingColumn.schemaId);
    const currentSchema = activeSchemas.find((s) => s.id === editingColumn.schemaId);
    if (!baseSchema || !currentSchema) {
      setEditingColumn(null);
      return;
    }

    const nextName = editingColumn.name.trim() || baseSchema.shortName;
    const parsedMarks = parseBanglaOrEnglishNumber(editingColumn.fullMarks);
    const nextFullMarks =
      Number.isFinite(parsedMarks) && parsedMarks >= 1
        ? Math.min(500, parsedMarks)
        : currentSchema.fullMarks;

    // Migrate any stored subjectDetails entries from previous subject name -> new name
    if (currentSchema.name !== nextName) {
      setRecords((prev) =>
        prev.map((r) => {
          if (r.classLevel !== selectedClass || !r.subjectDetails) return r;
          const details = r.subjectDetails;
          const oldVal =
            details[currentSchema.name] ||
            details[baseSchema.name];
          if (!oldVal) return r;
          const nextDetails = { ...details, [nextName]: oldVal };
          if (currentSchema.name !== nextName) {
            delete nextDetails[currentSchema.name];
          }
          return { ...r, subjectDetails: nextDetails };
        })
      );
      if (caSelectedSubject === currentSchema.name) {
        setCaSelectedSubject(nextName);
      }
    }

    setSubjectConfigs((prev) => {
      const current = prev[selectedClass] || { removedIds: [], overrides: {} };
      return {
        ...prev,
        [selectedClass]: {
          ...current,
          overrides: {
            ...(current.overrides || {}),
            [editingColumn.schemaId]: {
              name: nextName,
              shortName: nextName,
              fullMarks: nextFullMarks,
            },
          },
        },
      };
    });

    setEditingColumn(null);
    setStatusMessage(
      `“${nextName}” বিষয়ের নাম ও পূর্ণমান (${toBanglaDigit(nextFullMarks)}) সংরক্ষণ করা হয়েছে।`
    );
  };

  const handleResetSingleColumn = (schemaId: string) => {
    const baseSchema = baseSchemas.find((s) => s.id === schemaId);
    const currentSchema = activeSchemas.find((s) => s.id === schemaId);
    if (baseSchema && currentSchema && currentSchema.name !== baseSchema.name) {
      setRecords((prev) =>
        prev.map((r) => {
          if (r.classLevel !== selectedClass || !r.subjectDetails) return r;
          const oldVal = r.subjectDetails[currentSchema.name];
          if (!oldVal) return r;
          const nextDetails = { ...r.subjectDetails, [baseSchema.name]: oldVal };
          delete nextDetails[currentSchema.name];
          return { ...r, subjectDetails: nextDetails };
        })
      );
    }
    setSubjectConfigs((prev) => {
      const current = prev[selectedClass];
      if (!current) return prev;
      const nextOverrides = { ...(current.overrides || {}) };
      delete nextOverrides[schemaId];
      return {
        ...prev,
        [selectedClass]: {
          ...current,
          overrides: nextOverrides,
        },
      };
    });
    setEditingColumn(null);
    if (baseSchema) {
      setStatusMessage(
        `“${baseSchema.shortName}” মূল নাম ও পূর্ণমানে (${toBanglaDigit(
          baseSchema.fullMarks
        )}) ফিরিয়ে আনা হয়েছে।`
      );
    }
  };

  const openPromotionForSingle = (row: ComputedStudentRow) => {
    setPromotionModalState({
      isOpen: true,
      mode: 'single',
      candidates: [
        {
          recordId: row.record.id,
          studentName: row.record.studentName,
          roll: row.record.roll,
          classLevel: row.record.classLevel,
          grandTotal: row.grandTotal,
          maxTotal: row.maxTotal,
          percentage: row.percentage,
          failedSubjects: row.failedSubjects,
          attendancePct: row.attendancePct,
          currentStatus: row.record.promotionStatus,
        },
      ],
    });
  };

  const openPromotionForBulk = () => {
    if (evaluatedRows.length === 0) return;
    setPromotionModalState({
      isOpen: true,
      mode: 'bulk',
      candidates: evaluatedRows.map((row) => ({
        recordId: row.record.id,
        studentName: row.record.studentName,
        roll: row.record.roll,
        classLevel: row.record.classLevel,
        grandTotal: row.grandTotal,
        maxTotal: row.maxTotal,
        percentage: row.percentage,
        failedSubjects: row.failedSubjects,
        attendancePct: row.attendancePct,
        currentStatus: row.record.promotionStatus,
      })),
    });
  };

  const handleConfirmPromote = ({
    recordIds,
    targetClass,
    promotionType,
    syncStudentList,
    note,
  }: {
    recordIds: string[];
    targetClass: string;
    promotionType: 'promoted' | 'conditional_promoted' | 'retained';
    syncStudentList: boolean;
    note: string;
  }) => {
    const todayBn = getFormattedBanglaDate();
    const rowByRecordId = new Map<string, ComputedStudentRow>();
    evaluatedRows.forEach((row) => {
      row.sourceRecordIds.forEach((id) => rowByRecordId.set(id, row));
      rowByRecordId.set(row.record.id, row);
    });

    const targetRecordIds = new Set<string>();
    const promotedStudentIdentityKeys = new Set<string>();

    recordIds.forEach((id) => {
      const row = rowByRecordId.get(id);
      if (row) {
        row.sourceRecordIds.forEach((srcId) => targetRecordIds.add(srcId));
        promotedStudentIdentityKeys.add(
          `${row.record.roll.trim()}::${row.record.studentName.trim()}`
        );
      } else {
        targetRecordIds.add(id);
      }
    });

    setRecords((prev) =>
      prev.map((r) => {
        if (!targetRecordIds.has(r.id)) return r;
        return {
          ...r,
          promotionStatus: promotionType,
          promotedToClass: targetClass,
          promotedAt: todayBn,
          promotionNote: note,
        };
      })
    );

    if (syncStudentList && promotionType !== 'retained' && CLASS_LEVELS.includes(targetClass)) {
      setStudents((prev) =>
        prev.map((st) => {
          const identity = `${st.roll.trim()}::${st.name.trim()}`;
          if (
            st.classLevel === selectedClass &&
            promotedStudentIdentityKeys.has(identity)
          ) {
            return { ...st, classLevel: targetClass };
          }
          return st;
        })
      );
    }

    const actionLabel =
      promotionType === 'retained'
        ? `${toBanglaDigit(recordIds.length)} জন শিক্ষার্থীকে একই শ্রেণিতে পুনঃপঠন হিসেবে চিহ্নিত করা হয়েছে।`
        : `${toBanglaDigit(recordIds.length)} জন শিক্ষার্থীকে "${targetClass}"-এ ${
            promotionType === 'conditional_promoted'
              ? 'শর্তসাপেক্ষে (ফেলকৃত বিষয়সহ)'
              : 'নিয়মিতভাবে'
          } প্রমোট করা হয়েছে।`;
    setStatusMessage(actionLabel);
  };

  const handleExportPdf = async (
    element: HTMLElement | null,
    filename: string,
    orientation: 'portrait' | 'landscape' = 'portrait'
  ) => {
    if (!element || exportingPdf) return;
    setExportingPdf(true);
    try {
      await exportElementToA4Pdf(element, filename, { orientation });
    } finally {
      setExportingPdf(false);
    }
  };

  const handleExportWord = async (
    element: HTMLElement | null,
    filename: string,
    orientation: 'portrait' | 'landscape' = 'portrait'
  ) => {
    if (!element || exportingWord) return;
    setExportingWord(true);
    try {
      await smartExportWord({
        element,
        filename,
        orientation,
        preserveColors: true,
      });
    } finally {
      setExportingWord(false);
    }
  };

  const handleExportExcel = async () => {
    if (evaluatedRows.length === 0 || excelBusy) return;
    setExcelBusy(true);
    try {
      await exportEvaluationResultsToExcel({
        rows: evaluatedRows,
        schemas: activeSchemas,
        classLevel: selectedClass,
        term: selectedTerm,
        profile,
      });
      setStatusMessage(
        `${selectedClass} (${selectedTerm})-এর ${toBanglaDigit(evaluatedRows.length)} জন শিক্ষার্থীর রেজাল্ট Excel ফাইলে (.xlsx) সংরক্ষণ করা হয়েছে।`
      );
    } catch (err) {
      console.error('Excel result export failed:', err);
      setStatusMessage('Excel ফাইল তৈরি করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।');
    } finally {
      setExcelBusy(false);
    }
  };

  const handleDownloadExcelTemplate = async () => {
    setExcelBusy(true);
    try {
      await downloadEvaluationExcelTemplate({
        classLevel: selectedClass,
        term: selectedTerm,
        existingStudents: students,
        existingRows: evaluatedRows,
      });
      setStatusMessage(
        `${selectedClass}-এর নমুনা রেজাল্ট Excel ফরম্যাট ডাউনলোড হয়েছে। নম্বর পূরণ করে আপলোড করুন।`
      );
    } finally {
      setExcelBusy(false);
    }
  };

  const handleConfirmExcelImport = ({
    records: importedRecords,
    mode,
    syncMissingStudents,
  }: {
    records: EvaluationRecord[];
    mode: EvaluationImportMode;
    syncMissingStudents: boolean;
  }) => {
    if (importedRecords.length === 0) return;

    let updatedCount = 0;
    let addedCount = 0;

    setRecords((prev) => {
      if (mode === 'replace') {
        const targetClassTermPairs = new Set(
          importedRecords.map(
            (r) => `${r.classLevel}::${normalizeTermName(r.term)}`
          )
        );
        const kept = prev.filter(
          (existing) =>
            !targetClassTermPairs.has(
              `${existing.classLevel}::${normalizeTermName(existing.term)}`
            )
        );
        addedCount = importedRecords.length;
        return [...kept, ...importedRecords];
      }

      const nextList = [...prev];
      importedRecords.forEach((incoming) => {
        const incomingNormTerm = normalizeTermName(incoming.term);
        const incomingNormRoll = formatRollNumber(incoming.roll);
        const incomingNormName = incoming.studentName.trim().toLowerCase();

        const matchIdx = nextList.findIndex((ex) => {
          if (
            ex.classLevel !== incoming.classLevel ||
            normalizeTermName(ex.term) !== incomingNormTerm
          ) {
            return false;
          }
          const sameName = ex.studentName.trim().toLowerCase() === incomingNormName;
          const sameRoll = formatRollNumber(ex.roll) === incomingNormRoll;
          return sameName || (sameRoll && incomingNormRoll < 9999);
        });

        if (matchIdx !== -1) {
          const existing = nextList[matchIdx];
          nextList[matchIdx] = {
            ...existing,
            roll: incoming.roll,
            studentName: incoming.studentName,
            bangla: incoming.bangla,
            english: incoming.english,
            math: incoming.math,
            science: incoming.science,
            bgs: incoming.bgs,
            religion: incoming.religion,
            isSpecialNeeds: incoming.isSpecialNeeds,
            attendanceDays: incoming.attendanceDays,
            totalWorkingDays: incoming.totalWorkingDays,
            personalQualities: incoming.personalQualities,
            subjectDetails: incoming.subjectDetails,
          };
          updatedCount += 1;
        } else {
          nextList.push(incoming);
          addedCount += 1;
        }
      });

      return nextList;
    });

    if (syncMissingStudents) {
      setStudents((prevStudents) => {
        const existingKeys = new Set(
          prevStudents.map(
            (st) =>
              `${normalizeClassLevel(st.classLevel || '', 'পঞ্চম শ্রেণি')}::${st.name.trim().toLowerCase()}`
          )
        );
        const additions: Student[] = [];
        const stamp = Date.now();

        importedRecords.forEach((rec, idx) => {
          const key = `${rec.classLevel}::${rec.studentName.trim().toLowerCase()}`;
          if (existingKeys.has(key)) return;
          existingKeys.add(key);
          additions.push({
            id: `st-ev-${stamp}-${idx}`,
            classLevel: rec.classLevel,
            section: 'প্রযোজ্য নয়',
            roll: rec.roll,
            name: rec.studentName,
            gender: 'ছাত্র',
            fatherName: '-',
            motherName: '-',
            dob: '-',
            guardianPhone: '-',
            village: '-',
          });
        });

        return additions.length > 0 ? [...prevStudents, ...additions] : prevStudents;
      });
    }

    const firstImported = importedRecords[0];
    if (firstImported) {
      if (CLASS_LEVELS.includes(firstImported.classLevel)) {
        setSelectedClass(firstImported.classLevel);
      }
      if (firstImported.term) {
        setSelectedTerm(normalizeTermName(firstImported.term));
      }
      setSelectedMarksheetStudentId('ALL');
    }

    if (mode === 'replace') {
      setStatusMessage(
        `Excel থেকে ${toBanglaDigit(importedRecords.length)} জন শিক্ষার্থীর রেজাল্ট প্রতিস্থাপন করে সংরক্ষণ করা হয়েছে।`
      );
    } else {
      setStatusMessage(
        `Excel থেকে ${toBanglaDigit(importedRecords.length)} জন শিক্ষার্থীর রেজাল্ট আমদানি সম্পন্ন (${toBanglaDigit(addedCount)} জন নতুন, ${toBanglaDigit(updatedCount)} জন আপডেট)।`
      );
    }
  };

  const matchingClassStudentCount = useMemo(
    () => students.filter((s) => s.classLevel === selectedClass).length,
    [students, selectedClass]
  );

  const renderGradeCell = (nctb: GradeResult, gpa: GradeResult) => {
    if (gradingMode === 'nctb_2026') {
      return (
        <div>
          <span
            className={`font-extrabold ${
              nctb.passed ? 'text-emerald-800' : 'text-rose-700'
            }`}
          >
            {nctb.grade}
          </span>
          <span className="block text-[9px] text-slate-600 leading-tight">
            {nctb.passed ? nctb.remark : 'সহায়তা প্রয়োজন'}
          </span>
        </div>
      );
    }
    if (gradingMode === 'gpa_5') {
      return (
        <div>
          <span
            className={`font-extrabold ${
              gpa.passed ? 'text-emerald-800' : 'text-rose-700'
            }`}
          >
            {gpa.grade}
          </span>
          <span className="block text-[10px] text-slate-600">
            GPA {toBanglaDigit(gpa.gpa)}
          </span>
        </div>
      );
    }
    return (
      <div>
        <span
          className={`font-extrabold ${
            gpa.passed ? 'text-emerald-800' : 'text-rose-700'
          }`}
        >
          {nctb.grade} / {gpa.grade}
        </span>
        <span className="block text-[10px] text-slate-600">
          GPA {toBanglaDigit(gpa.gpa)}
        </span>
      </div>
    );
  };

  const renderPromotionBadge = (record: EvaluationRecord) => {
    if (record.promotionStatus === 'promoted') {
      return (
        <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 border border-emerald-200 px-1.5 py-0.5 text-[10px] font-bold text-emerald-900">
          <CheckCircle2 className="h-3 w-3" />
          প্রমোটেড → {record.promotedToClass || getNextClassLabel(record.classLevel)}
        </span>
      );
    }
    if (record.promotionStatus === 'conditional_promoted') {
      return (
        <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 border border-amber-300 px-1.5 py-0.5 text-[10px] font-bold text-amber-950">
          <ArrowUpCircle className="h-3 w-3" />
          শর্তসাপেক্ষ প্রমোটেড →{' '}
          {record.promotedToClass || getNextClassLabel(record.classLevel)}
        </span>
      );
    }
    if (record.promotionStatus === 'retained') {
      return (
        <span className="inline-flex items-center gap-1 rounded-md bg-rose-100 border border-rose-200 px-1.5 py-0.5 text-[10px] font-bold text-rose-800">
          পুনঃপঠন ({record.classLevel})
        </span>
      );
    }
    return null;
  };

  const getActiveSheetMeta = (): {
    el: HTMLElement | null;
    filename: string;
    orientation: 'portrait' | 'landscape';
    printLabel: string;
    pdfLabel: string;
    wordLabel: string;
  } => {
    const clsSlug = selectedClass.replace(/\s+/g, '-');
    const termSlug = selectedTerm.replace(/\s+/g, '-');
    if (activeWorkspace === 'mark_entry') {
      return {
        el: continuousSheetRef.current,
        filename: `mark-entry-${clsSlug}-${termSlug}`,
        orientation: 'landscape',
        printLabel: 'মার্ক এন্ট্রি প্রিন্ট',
        pdfLabel: 'মার্ক এন্ট্রি PDF',
        wordLabel: 'মার্ক এন্ট্রি Word',
      };
    }
    if (activeWorkspace === 'merit') {
      return {
        el: meritSheetRef.current,
        filename: `merit-list-${clsSlug}-${termSlug}`,
        orientation: 'portrait',
        printLabel: 'মেধাক্রম প্রিন্ট',
        pdfLabel: 'মেধাক্রম PDF',
        wordLabel: 'মেধাক্রম Word',
      };
    }
    if (activeWorkspace === 'marksheet') {
      return {
        el: allMarksheetsRef.current,
        filename:
          selectedMarksheetStudentId === 'ALL'
            ? `all-marksheets-${clsSlug}-${termSlug}`
            : `marksheet-${marksheetRows[0]?.record.studentName || clsSlug}`.replace(/\s+/g, '-'),
        orientation: 'portrait',
        printLabel:
          selectedMarksheetStudentId === 'ALL'
            ? 'সব মার্কশিট প্রিন্ট (A4)'
            : 'মার্কশিট প্রিন্ট (A4)',
        pdfLabel:
          selectedMarksheetStudentId === 'ALL' ? 'সব মার্কশিট PDF' : 'মার্কশিট PDF',
        wordLabel:
          selectedMarksheetStudentId === 'ALL' ? 'সব মার্কশিট Word' : 'মার্কশিট Word',
      };
    }
    return {
      el: resultSheetRef.current,
      filename: `result-sheet-${clsSlug}-${termSlug}`,
      orientation: 'landscape',
      printLabel: 'ফলাফল প্রিন্ট',
      pdfLabel: 'ফলাফল PDF',
      wordLabel: 'ফলাফল Word',
    };
  };

  const activeSheetMeta = getActiveSheetMeta();

  return (
    <PageShell
      title="পরীক্ষার মার্ক এন্ট্রি, ফলাফল, মেধাক্রম ও মার্কশিট"
      subtitle="সহজ নম্বর এন্ট্রি ফরম, শ্রেণিভিত্তিক ফলাফল, মেধাক্রম তালিকা এবং সকল শিক্ষার্থীর A4 মার্কশিট প্রিন্ট ও ডাউনলোড"
      onNavigate={onNavigate}
      onPrint={() =>
        triggerSmartPrint({
          element: activeSheetMeta.el,
          filename: activeSheetMeta.filename,
          orientation: activeSheetMeta.orientation,
        })
      }
      printLabel={activeSheetMeta.printLabel}
      onExportPdf={() =>
        handleExportPdf(
          activeSheetMeta.el,
          activeSheetMeta.filename,
          activeSheetMeta.orientation
        )
      }
      exportingPdf={exportingPdf}
      pdfLabel={activeSheetMeta.pdfLabel}
      onExportWord={() =>
        handleExportWord(
          activeSheetMeta.el,
          activeSheetMeta.filename,
          activeSheetMeta.orientation
        )
      }
      exportingWord={exportingWord}
      wordLabel={activeSheetMeta.wordLabel}
      actions={
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowExcelModal(true)}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-3.5 text-xs font-semibold text-blue-900 hover:bg-blue-100 whitespace-nowrap shrink-0"
          >
            <Upload className="h-4 w-4 text-blue-700" aria-hidden="true" />
            <span>Excel রেজাল্ট আপলোড</span>
          </button>
          <button
            type="button"
            disabled={evaluatedRows.length === 0 || excelBusy}
            onClick={() => void handleExportExcel()}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 disabled:opacity-50 whitespace-nowrap shrink-0"
          >
            {excelBusy ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <FileSpreadsheet className="h-4 w-4 text-emerald-700" aria-hidden="true" />
            )}
            <span>Excel ডাউনলোড</span>
          </button>
        </div>
      }
    >
      {/* Controls & Quick Actions */}
      <div className="no-print mb-5 rounded-2xl bg-white border border-slate-200 p-4 space-y-3">
        {/* Segmented 4-Tab Exam Workspace Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div
            role="tablist"
            aria-label="পরীক্ষা কর্মক্ষেত্র"
            className="inline-flex flex-wrap gap-1.5 rounded-xl bg-slate-100 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeWorkspace === 'mark_entry'}
              onClick={() => setActiveWorkspace('mark_entry')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${
                activeWorkspace === 'mark_entry'
                  ? 'bg-emerald-900 text-white shadow-xs'
                  : 'text-slate-700 hover:bg-white/70'
              }`}
            >
              <ClipboardEdit className="h-4 w-4" aria-hidden="true" />
              <span>মার্ক এন্ট্রি</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeWorkspace === 'results'}
              onClick={() => setActiveWorkspace('results')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${
                activeWorkspace === 'results'
                  ? 'bg-emerald-900 text-white shadow-xs'
                  : 'text-slate-700 hover:bg-white/70'
              }`}
            >
              <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
              <span>পরীক্ষার ফলাফল</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeWorkspace === 'merit'}
              onClick={() => setActiveWorkspace('merit')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${
                activeWorkspace === 'merit'
                  ? 'bg-emerald-900 text-white shadow-xs'
                  : 'text-slate-700 hover:bg-white/70'
              }`}
            >
              <Award className="h-4 w-4" aria-hidden="true" />
              <span>মেধাক্রম</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeWorkspace === 'marksheet'}
              onClick={() => setActiveWorkspace('marksheet')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${
                activeWorkspace === 'marksheet'
                  ? 'bg-emerald-900 text-white shadow-xs'
                  : 'text-slate-700 hover:bg-white/70'
              }`}
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>মার্কশিট ({toBanglaDigit(evaluatedRows.length)})</span>
            </button>
          </div>

          <span className="text-xs text-slate-500 tabular-nums">
            সক্রিয় শ্রেণি: <strong className="text-slate-900">{selectedClass}</strong> ·{' '}
            <strong className="text-slate-900">{selectedTerm}</strong>
          </span>
        </div>

        <div className="flex flex-wrap items-end gap-3">
          <div className="min-w-[155px]">
            <label className="block text-xs font-semibold text-slate-600 mb-1">শ্রেণি</label>
            <select
              value={selectedClass}
              onChange={(e) => {
                setSelectedClass(e.target.value);
                setSelectedMarksheetStudentId('ALL');
                setStatusMessage(null);
              }}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
            >
              {CLASS_LEVELS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="min-w-[200px]">
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              মূল্যায়ন প্রান্তিক
            </label>
            <select
              value={selectedTerm}
              onChange={(e) => {
                setSelectedTerm(e.target.value);
                setSelectedMarksheetStudentId('ALL');
              }}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
            >
              {EVALUATION_TERMS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
              <option value={CONSOLIDATED_ANNUAL_TERM}>{CONSOLIDATED_ANNUAL_TERM}</option>
            </select>
          </div>

          <div className="min-w-[215px]">
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              গ্রেডেশন পদ্ধতি
            </label>
            <select
              value={gradingMode}
              onChange={(e) => setGradingMode(e.target.value as GradingDisplayMode)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
            >
              <option value="both">NCTB ২০২৬ (A–D) + GPA (৫.০০) উভয়</option>
              <option value="nctb_2026">NCTB ২০২৬ প্রাথমিক গ্রেড (A / B / C / D)</option>
              <option value="gpa_5">প্রচলিত GPA গ্রেড (A+ থেকে F / ৫.০০)</option>
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-2 ml-auto">
            <button
              type="button"
              onClick={() => setShowExcelModal(true)}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-3 text-xs font-semibold text-blue-900 hover:bg-blue-100 whitespace-nowrap shrink-0"
            >
              <FileSpreadsheet className="h-4 w-4 text-blue-700" />
              <span>Excel ফরম্যাট / আপলোড</span>
            </button>

            <button
              type="button"
              onClick={() => setShowGuidelineModal(true)}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-800 hover:bg-slate-100 whitespace-nowrap shrink-0"
            >
              <BookOpenCheck className="h-4 w-4 text-emerald-700" />
              <span>২০২৬ নম্বর বণ্টন নির্দেশিকা</span>
            </button>

            {evaluatedRows.length > 0 && (
              <button
                type="button"
                onClick={openPromotionForBulk}
                className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-amber-600 px-3.5 text-xs font-semibold text-white hover:bg-amber-700 whitespace-nowrap shrink-0"
              >
                <ArrowUpCircle className="h-4 w-4" />
                <span>শ্রেণি প্রমোট (ফেলসহ)</span>
              </button>
            )}
          </div>
        </div>

        {/* Add Student Row + Import from Student Registry */}
        <div className="flex flex-wrap items-end gap-2 pt-2 border-t border-slate-100">
          <form
            onSubmit={handleAddRow}
            className="flex flex-1 flex-wrap items-end gap-2 min-w-[260px]"
          >
            <div className="w-20">
              <label className="block text-xs font-semibold text-slate-600 mb-1">রোল</label>
              <input
                type="text"
                value={newRoll}
                onChange={(e) => setNewRoll(e.target.value)}
                placeholder="০৫"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
            <div className="flex-1 min-w-[160px]">
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                নতুন শিক্ষার্থীর নাম
              </label>
              <input
                type="text"
                value={newStudentName}
                onChange={(e) => setNewStudentName(e.target.value)}
                placeholder="শিক্ষার্থীর নাম লিখুন"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
            <button
              type="submit"
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-emerald-900 px-4 text-xs font-semibold text-white hover:bg-emerald-950"
            >
              <Plus className="h-4 w-4" />
              <span>যোগ করুন</span>
            </button>
          </form>

          {matchingClassStudentCount > 0 && (
            <button
              type="button"
              onClick={handleImportClassStudents}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-100"
            >
              <UserPlus className="h-4 w-4" />
              <span>
                শিক্ষার্থী তালিকা থেকে আনুন ({toBanglaDigit(matchingClassStudentCount)})
              </span>
            </button>
          )}
        </div>

        {/* Summary KPI Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs tabular-nums">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2">
            <span className="text-slate-500 block text-[11px]">মোট শিক্ষার্থী ও পূর্ণমান</span>
            <span className="font-bold text-slate-900 text-sm">
              {toBanglaDigit(classStats.total)} জন · পূর্ণমান{' '}
              {toBanglaDigit(grandFullTotals.totalFullMarks)}
            </span>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 px-3 py-2">
            <span className="text-emerald-800 block text-[11px]">সকল বিষয়ে উত্তীর্ণ</span>
            <span className="font-bold text-emerald-950 text-sm">
              {toBanglaDigit(classStats.passedCount)} জন
            </span>
          </div>
          <div className="rounded-xl border border-rose-200 bg-rose-50/60 px-3 py-2">
            <span className="text-rose-800 block text-[11px]">ফেলকৃত বিষয় আছে</span>
            <span className="font-bold text-rose-900 text-sm">
              {toBanglaDigit(classStats.failedCount)} জন
            </span>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50/60 px-3 py-2">
            <span className="text-amber-900 block text-[11px]">প্রমোটেড (শর্তসাপেক্ষসহ)</span>
            <span className="font-bold text-amber-950 text-sm">
              {toBanglaDigit(classStats.promotedCount)} জন
            </span>
          </div>
        </div>

        {/* Assessment Structure Info Banner */}
        <div className="rounded-xl bg-emerald-50/70 border border-emerald-200/80 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-emerald-950">
          <div className="flex items-center gap-2">
            <ClipboardCheck className="h-4 w-4 text-emerald-700 shrink-0" />
            <span>
              {hasSubjectCustomizations
                ? `${selectedClass} (কাস্টমাইজড): ${toBanglaDigit(
                    activeSchemas.length
                  )}টি বিষয়ে মোট ${toBanglaDigit(
                    grandFullTotals.totalFullMarks
                  )} নম্বর — ধারাবাহিক ${toBanglaDigit(grandFullTotals.totalCaMax)}${
                    grandFullTotals.totalSaMax > 0
                      ? ` + সামষ্টিক ${toBanglaDigit(grandFullTotals.totalSaMax)}`
                      : ''
                  }।`
                : isPrePrimary
                ? 'প্রাক-প্রাথমিক: ৩টি বিষয়ে ৫০ করে সর্বমোট ১৫০ নম্বর (১০০% ধারাবাহিক পর্যবেক্ষণ)।'
                : selectedClass === 'প্রথম শ্রেণি' || selectedClass === 'দ্বিতীয় শ্রেণি'
                ? '১ম ও ২য় শ্রেণি (NCTB ২০২৬): ৭টি বিষয়ে মোট ৫০০ নম্বর — বাংলা, ইংরেজি, গণিত (ধারাবাহিক ৫০ + সামষ্টিক ৫০ = ১০০) এবং বাকি ৪টি বিষয় ৫০ নম্বর করে ১০০% ধারাবাহিক।'
                : `${selectedClass} (NCTB ২০২৬): ৮টি বিষয়ে মোট ৭০০ নম্বর — ৬টি মূল বিষয় (ধারাবাহিক ৩০ + সামষ্টিক ৭০ = ১০০) এবং শিল্পকলা ও স্বাস্থ্য শিক্ষা ৫০ নম্বর করে ১০০% ধারাবাহিক।`}
            </span>
          </div>
          <span className="font-semibold text-emerald-800">
            পাস: ৪০% (বিশেষ চাহিদা ৩৩%) · নম্বরে ক্লিক করে ধারাবাহিক ও সামষ্টিক মোট নম্বর বসান
          </span>
        </div>

        {statusMessage && (
          <div className="rounded-xl border border-emerald-300 bg-emerald-100/80 px-3.5 py-2 text-xs font-semibold text-emerald-950 flex items-center justify-between gap-2">
            <span>{statusMessage}</span>
            <button
              type="button"
              onClick={() => setStatusMessage(null)}
              className="text-emerald-800 hover:text-emerald-950"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* Active Workspace View */}
      {activeWorkspace === 'mark_entry' ? (
        <ContinuousAssessmentPanel
          classLevel={selectedClass}
          term={selectedTerm}
          isConsolidatedMode={isConsolidatedMode}
          schemas={activeSchemas}
          rows={markEntryRows}
          selectedSubjectName={effectiveCaSubject}
          onSelectSubjectName={setCaSelectedSubject}
          profile={profile}
          onUpdateSubjectTotal={handleUpdateSubjectTotal}
          onUpdateSubjectCaSa={handleUpdateSubjectCaSa}
          onOpenDetailedModal={openDetailedEditor}
          sheetRef={continuousSheetRef}
        />
      ) : activeWorkspace === 'results' ? (
        <div
          ref={resultSheetRef}
          className="relative overflow-hidden print-only-sheet rounded-2xl bg-white border border-slate-200 p-5 sm:p-7 shadow-xs text-slate-900"
        >
        <OfficialWatermark opacityClass="opacity-[0.04]" />

        <div className="relative z-10">
          <OfficialA4Letterhead
            schoolName={profile.school}
            addressLine={`${profile.villagePost ? profile.villagePost + ', ' : ''}${profile.upazila}, ${profile.district}`}
            documentTitle={`মূল্যায়ন ফলাফল বিবরণী (রেজাল্ট শিট ও মেধাক্রম) — ${selectedTerm}`}
            subtitle={`শ্রেণি: ${selectedClass} · মোট পূর্ণমান: ${toBanglaDigit(
              grandFullTotals.totalFullMarks
            )} (ধারাবাহিক ${toBanglaDigit(grandFullTotals.totalCaMax)}${
              grandFullTotals.totalSaMax > 0
                ? ` + সামষ্টিক ${toBanglaDigit(grandFullTotals.totalSaMax)}`
                : ''
            }) · পাস: ৪০%`}
            compact
          />

          {hasSubjectCustomizations && (
            <div className="no-print mb-3 rounded-xl border border-amber-200 bg-amber-50/80 px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-amber-950">
              <div className="flex flex-wrap items-center gap-1.5">
                {removedSchemas.length > 0 && (
                  <>
                    <span className="font-semibold">বাদ দেওয়া বিষয়:</span>
                    {removedSchemas.map((rs) => (
                      <button
                        key={rs.id}
                        type="button"
                        onClick={() => handleRestoreSubjectColumn(rs.id)}
                        className="inline-flex items-center gap-1 rounded-md border border-emerald-300 bg-white px-2 py-0.5 text-[11px] font-semibold text-emerald-900 hover:bg-emerald-50"
                        title={`${rs.shortName} কলাম ফিরিয়ে আনুন`}
                      >
                        <Plus className="h-3 w-3" />
                        <span>{rs.shortName}</span>
                      </button>
                    ))}
                  </>
                )}
                {removedSchemas.length === 0 && (
                  <span className="font-semibold">
                    বিষয়ের নাম বা পূর্ণমান পরিবর্তন করা হয়েছে।
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={handleResetClassSubjects}
                className="inline-flex items-center gap-1 rounded-md border border-amber-300 bg-white px-2 py-1 text-[11px] font-bold text-amber-950 hover:bg-amber-100"
              >
                <RotateCcw className="h-3 w-3" />
                <span>সব বিষয় রিসেট</span>
              </button>
            </div>
          )}

          {evaluatedRows.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500">
              এই শ্রেণি ও প্রান্তিকে এখনো কোনো মূল্যায়ন রেকর্ড নেই। উপরের ফরম থেকে শিক্ষার্থী যোগ করুন।
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-slate-400 text-[11px] min-w-[980px] tabular-nums">
                <thead>
                  <tr className="bg-slate-100 text-slate-900">
                    <th className="border border-slate-400 p-1.5">মেধাক্রম</th>
                    <th className="border border-slate-400 p-1.5">রোল</th>
                    <th className="border border-slate-400 p-1.5 text-left min-w-[130px]">
                      শিক্ষার্থীর নাম
                    </th>
                    {activeSchemas.map((schema) => (
                      <th
                        key={schema.id}
                        className="relative border border-slate-400 p-1.5 pt-2.5 pr-4 text-center align-top group"
                      >
                        <button
                          type="button"
                          onClick={() => handleRemoveSubjectColumn(schema)}
                          aria-label={`${schema.shortName} কলাম বাদ দিন`}
                          title={`${schema.shortName} কলাম বাদ দিন`}
                          className="no-print absolute right-0.5 top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-100 text-rose-700 hover:bg-rose-600 hover:text-white transition-colors"
                        >
                          <X className="h-2.5 w-2.5 stroke-[2.75]" />
                        </button>
                        <button
                          type="button"
                          onClick={() => openColumnEditor(schema)}
                          title="বিষয়ের নাম ও পূর্ণমান পরিবর্তন করুন"
                          className="w-full text-center rounded hover:bg-emerald-50/80 transition-colors px-0.5"
                        >
                          <span className="inline-flex items-center justify-center gap-0.5 font-bold leading-tight">
                            <span>{schema.shortName}</span>
                            <Pencil className="no-print h-2.5 w-2.5 text-emerald-700 shrink-0 opacity-75 group-hover:opacity-100" />
                          </span>
                          <span className="block text-[9px] font-normal text-slate-600 mt-0.5">
                            পূর্ণঃ {toBanglaDigit(schema.fullMarks)} (
                            {schema.saMax > 0
                              ? `ধাঃ${toBanglaDigit(schema.caMax)}+সাঃ${toBanglaDigit(
                                  schema.saMax
                                )}`
                              : `ধাঃ${toBanglaDigit(schema.caMax)}`}
                            )
                          </span>
                        </button>
                      </th>
                    ))}
                    <th className="border border-slate-400 p-1.5">
                      মোট ({toBanglaDigit(grandFullTotals.totalFullMarks)})
                    </th>
                    <th className="border border-slate-400 p-1.5">গ্রেড ও জিপিএ</th>
                    <th className="border border-slate-400 p-1.5">ফলাফল ও প্রমোশন</th>
                    <th className="no-print border border-slate-400 p-1.5">কার্যক্রম</th>
                  </tr>
                </thead>
                <tbody className="text-center">
                  {evaluatedRows.map((row) => {
                    const r = row.record;
                    return (
                      <tr key={r.id} className="hover:bg-slate-50/80">
                        <td className="border border-slate-400 p-1.5 font-extrabold text-emerald-900">
                          {toBanglaDigit(row.meritRank)}
                        </td>
                        <td className="border border-slate-400 p-1.5 font-semibold">
                          {toBanglaDigit(r.roll)}
                        </td>
                        <td className="border border-slate-400 p-1.5 text-left">
                          <span className="font-semibold text-slate-900 block">
                            {r.studentName}
                          </span>
                          <div className="flex flex-wrap gap-1 mt-0.5">
                            {r.isSpecialNeeds && (
                              <span className="rounded bg-indigo-100 px-1 py-0.2 text-[9px] font-bold text-indigo-800">
                                বিশেষ চাহিদা (৩৩%)
                              </span>
                            )}
                            {row.attendancePct !== null && (
                              <span
                                className={`rounded px-1 py-0.2 text-[9px] font-semibold ${
                                  row.attendancePct >= 85
                                    ? 'bg-emerald-50 text-emerald-800'
                                    : 'bg-amber-100 text-amber-900'
                                }`}
                              >
                                উপঃ {toBanglaDigit(row.attendancePct)}%
                              </span>
                            )}
                          </div>
                        </td>
                        {row.bySubject.map(({ schema, detail, total, passed }) => (
                          <td
                            key={schema.id}
                            className={`border border-slate-400 p-1 ${
                              !passed ? 'bg-rose-50/90' : ''
                            }`}
                          >
                            <button
                              type="button"
                              disabled={isConsolidatedMode}
                              onClick={() => openDetailedEditor(r, schema.name)}
                              title={
                                isConsolidatedMode
                                  ? 'সমন্বিত গড় ভিউ (সম্পাদনা করতে নির্দিষ্ট প্রান্তিক বেছে নিন)'
                                  : 'ধারাবাহিক ও সামষ্টিক নম্বর সম্পাদনা করুন'
                              }
                              className="w-full rounded-lg px-1 py-0.5 hover:bg-emerald-50 transition-colors disabled:cursor-default disabled:hover:bg-transparent"
                            >
                              <span
                                className={`block text-xs font-bold ${
                                  passed ? 'text-slate-900' : 'text-rose-700'
                                }`}
                              >
                                {toBanglaDigit(total)}
                                {!passed && (
                                  <span className="text-[9px] font-bold ml-0.5">(ফেল)</span>
                                )}
                              </span>
                              <span className="block text-[9px] text-slate-500">
                                {schema.saMax === 0
                                  ? `ধাঃ ${toBanglaDigit(detail.continuousMarks)}`
                                  : `${toBanglaDigit(detail.continuousMarks)}+${toBanglaDigit(
                                      detail.summativeMarks
                                    )}`}
                              </span>
                            </button>
                          </td>
                        ))}
                        <td className="border border-slate-400 p-1.5 font-extrabold text-slate-950">
                          <span>{toBanglaDigit(row.grandTotal)}</span>
                          <span className="block text-[9px] font-medium text-slate-500">
                            {toBanglaDigit(Math.round(row.percentage))}%
                          </span>
                        </td>
                        <td className="border border-slate-400 p-1.5">
                          {renderGradeCell(row.nctbOverall, row.gpaOverall)}
                        </td>
                        <td className="border border-slate-400 p-1.5">
                          <div className="flex flex-col items-center gap-1">
                            {row.passedAllSubjects ? (
                              <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-900">
                                উত্তীর্ণ
                              </span>
                            ) : (
                              <span className="rounded bg-rose-100 px-1.5 py-0.5 text-[10px] font-bold text-rose-800">
                                ফেল ({toBanglaDigit(row.failedSubjects.length)} বিষয়)
                              </span>
                            )}
                            {renderPromotionBadge(r)}
                          </div>
                        </td>
                        <td className="no-print border border-slate-400 p-1.5">
                          <div className="flex flex-wrap items-center justify-center gap-1">
                            {!isConsolidatedMode && (
                              <button
                                type="button"
                                onClick={() => openDetailedEditor(r)}
                                title="ধারাবাহিক ও সামষ্টিক এন্ট্রি"
                                className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 border border-emerald-200 px-2 py-1 text-[10px] font-semibold text-emerald-900 hover:bg-emerald-100"
                              >
                                <SlidersHorizontal className="h-3 w-3" />
                                <span>নম্বর</span>
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedMarksheetStudentId(r.id);
                                setActiveWorkspace('marksheet');
                              }}
                              className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2 py-1 text-[10px] font-semibold text-white hover:bg-slate-800"
                            >
                              <FileText className="h-3 w-3" />
                              <span>মার্কশিট</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => openPromotionForSingle(row)}
                              title="ফেলকৃত বিষয় থাকলেও প্রমোট করুন"
                              className="inline-flex items-center gap-1 rounded-lg bg-amber-50 border border-amber-300 px-2 py-1 text-[10px] font-semibold text-amber-900 hover:bg-amber-100"
                            >
                              <ArrowUpCircle className="h-3 w-3" />
                              <span>প্রমোট</span>
                            </button>
                            {!isConsolidatedMode && (
                              <button
                                type="button"
                                onClick={() =>
                                  setRecords((prev) => prev.filter((item) => item.id !== r.id))
                                }
                                aria-label="মুছুন"
                                className="p-1 text-slate-400 hover:text-red-600"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* Official Signature Footer on Result Sheet */}
          <div className="mt-10 pt-4 flex items-end justify-between text-xs text-slate-700">
            <div className="text-center">
              <p className="font-medium text-slate-500 mb-6">
                তারিখ: {getFormattedBanglaDate()}
              </p>
              <p className="border-t border-slate-600 pt-1 px-4">শ্রেণি শিক্ষকের স্বাক্ষর</p>
            </div>
            <div className="text-center">
              <p className="border-t border-slate-600 pt-1 px-5 font-semibold">
                প্রধান শিক্ষকের স্বাক্ষর ও সিল
              </p>
            </div>
          </div>
        </div>
        </div>
      ) : activeWorkspace === 'merit' ? (
        <div
          ref={meritSheetRef}
          className="relative overflow-hidden print-only-sheet rounded-2xl bg-white border border-slate-200 p-5 sm:p-7 shadow-xs text-slate-900"
        >
          <OfficialWatermark opacityClass="opacity-[0.04]" />

          <div className="relative z-10">
            <OfficialA4Letterhead
              schoolName={profile.school}
              addressLine={`${profile.villagePost ? profile.villagePost + ', ' : ''}${profile.upazila}, ${profile.district}`}
              documentTitle={`মেধাক্রম তালিকা (Merit List) — ${selectedTerm}`}
              subtitle={`শ্রেণি: ${selectedClass} · মোট শিক্ষার্থী: ${toBanglaDigit(
                evaluatedRows.length
              )} জন · পূর্ণমান: ${toBanglaDigit(grandFullTotals.totalFullMarks)}`}
              compact
            />

            {evaluatedRows.length === 0 ? (
              <div className="py-10 text-center text-sm text-slate-500">
                এই শ্রেণি ও প্রান্তিকে এখনো কোনো মূল্যায়ন রেকর্ড নেই।
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-slate-400 text-xs sm:text-sm min-w-[680px] tabular-nums">
                  <thead>
                    <tr className="bg-slate-100 text-slate-950">
                      <th className="border border-slate-400 p-2 text-center w-20">মেধাক্রম</th>
                      <th className="border border-slate-400 p-2 text-center w-16">রোল</th>
                      <th className="border border-slate-400 p-2 text-left">শিক্ষার্থীর নাম</th>
                      <th className="border border-slate-400 p-2 text-center">মোট প্রাপ্ত নম্বর</th>
                      <th className="border border-slate-400 p-2 text-center">শতকরা (%)</th>
                      <th className="border border-slate-400 p-2 text-center">গ্রেড ও জিপিএ</th>
                      <th className="border border-slate-400 p-2 text-center">ফলাফল</th>
                      <th className="no-print border border-slate-400 p-2 text-center w-28">মার্কশিট</th>
                    </tr>
                  </thead>
                  <tbody>
                    {evaluatedRows.map((row) => (
                      <tr key={row.record.id} className="hover:bg-slate-50/80">
                        <td className="border border-slate-400 p-2 text-center font-extrabold text-emerald-900">
                          {toBanglaDigit(row.meritRank)} তম
                        </td>
                        <td className="border border-slate-400 p-2 text-center font-semibold">
                          {toBanglaDigit(row.record.roll)}
                        </td>
                        <td className="border border-slate-400 p-2 font-semibold text-slate-900">
                          {row.record.studentName}
                        </td>
                        <td className="border border-slate-400 p-2 text-center font-bold">
                          {toBanglaDigit(row.grandTotal)} / {toBanglaDigit(row.maxTotal)}
                        </td>
                        <td className="border border-slate-400 p-2 text-center">
                          {toBanglaDigit(Math.round(row.percentage))}%
                        </td>
                        <td className="border border-slate-400 p-2 text-center">
                          {renderGradeCell(row.nctbOverall, row.gpaOverall)}
                        </td>
                        <td className="border border-slate-400 p-2 text-center">
                          {row.passedAllSubjects ? (
                            <span className="inline-block rounded bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-900">
                              উত্তীর্ণ
                            </span>
                          ) : (
                            <span className="inline-block rounded bg-rose-100 px-2 py-0.5 text-xs font-bold text-rose-800">
                              ফেল ({toBanglaDigit(row.failedSubjects.length)} বিষয়)
                            </span>
                          )}
                        </td>
                        <td className="no-print border border-slate-400 p-2 text-center">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedMarksheetStudentId(row.record.id);
                              setActiveWorkspace('marksheet');
                            }}
                            className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-semibold text-white hover:bg-slate-800"
                          >
                            <FileText className="h-3 w-3" />
                            <span>দেখুন</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="mt-10 pt-4 flex items-end justify-between text-xs text-slate-700">
              <div className="text-center">
                <p className="font-medium text-slate-500 mb-6">
                  তারিখ: {getFormattedBanglaDate()}
                </p>
                <p className="border-t border-slate-600 pt-1 px-4">শ্রেণি শিক্ষকের স্বাক্ষর</p>
              </div>
              <div className="text-center">
                <p className="border-t border-slate-600 pt-1 px-5 font-semibold">
                  প্রধান শিক্ষকের স্বাক্ষর ও সিল
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Marksheet Filter & Bulk Actions Bar */}
          <div className="no-print rounded-2xl bg-white border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <label
                htmlFor="marksheet-student-filter"
                className="text-xs font-bold text-slate-700"
              >
                শিক্ষার্থী নির্বাচন:
              </label>
              <select
                id="marksheet-student-filter"
                value={selectedMarksheetStudentId}
                onChange={(e) => setSelectedMarksheetStudentId(e.target.value)}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs sm:text-sm font-semibold text-slate-900"
              >
                <option value="ALL">
                  সকল শিক্ষার্থীর মার্কশিট ({toBanglaDigit(evaluatedRows.length)} জন · প্রতি পাতায় ১টি)
                </option>
                {[...evaluatedRows]
                  .sort((a, b) => formatRollNumber(a.record.roll) - formatRollNumber(b.record.roll))
                  .map((row) => (
                    <option key={row.record.id} value={row.record.id}>
                      রোল {toBanglaDigit(row.record.roll)} — {row.record.studentName}
                    </option>
                  ))}
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={marksheetRows.length === 0 || exportingWord}
                onClick={() =>
                  void handleExportWord(
                    allMarksheetsRef.current,
                    activeSheetMeta.filename,
                    'portrait'
                  )
                }
                className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-sky-700 px-3.5 text-xs font-semibold text-white hover:bg-sky-800 disabled:opacity-60"
              >
                {exportingWord ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <FileText className="h-3.5 w-3.5" />
                )}
                <span>{activeSheetMeta.wordLabel}</span>
              </button>
              <button
                type="button"
                disabled={marksheetRows.length === 0 || exportingPdf}
                onClick={() =>
                  void handleExportPdf(
                    allMarksheetsRef.current,
                    activeSheetMeta.filename,
                    'portrait'
                  )
                }
                className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
              >
                {exportingPdf ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <FileDown className="h-3.5 w-3.5" />
                )}
                <span>{activeSheetMeta.pdfLabel}</span>
              </button>
              <button
                type="button"
                disabled={marksheetRows.length === 0}
                onClick={() =>
                  triggerSmartPrint({
                    element: allMarksheetsRef.current,
                    filename: activeSheetMeta.filename,
                    orientation: 'portrait',
                  })
                }
                className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-emerald-900 px-3.5 text-xs font-semibold text-white hover:bg-emerald-950 disabled:opacity-60"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>{activeSheetMeta.printLabel}</span>
              </button>
            </div>
          </div>

          {marksheetRows.length === 0 ? (
            <div className="rounded-2xl bg-white border border-slate-200 py-12 text-center text-sm text-slate-500">
              এই শ্রেণি ও প্রান্তিকে এখনো কোনো শিক্ষার্থীর মূল্যায়ন রেকর্ড নেই।
            </div>
          ) : (
            <div ref={allMarksheetsRef} className="space-y-6 print:space-y-0">
              {marksheetRows.map((mRow, idx) => (
                <div
                  key={mRow.record.id}
                  data-a4-page="true"
                  className={`marksheet-a4-page relative overflow-hidden print-only-sheet rounded-2xl border-2 border-slate-800 bg-white p-5 sm:p-7 text-slate-900 shadow-xs max-w-[210mm] mx-auto ${
                    idx < marksheetRows.length - 1 ? 'break-after-page' : ''
                  }`}
                >
                  <OfficialWatermark opacityClass="opacity-[0.06]" />

                  <div className="relative z-10">
                    <OfficialA4Letterhead
                      schoolName={profile.school}
                      addressLine={`${profile.villagePost ? profile.villagePost + ', ' : ''}${profile.upazila}, ${profile.district}`}
                      documentTitle={`শিক্ষার্থীর ফলাফল বিবরণী / মার্কশিট (${selectedTerm})`}
                      compact
                    />

                    <div className="rounded-xl bg-slate-50 border border-slate-300 p-3.5 grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-sm mb-4 tabular-nums">
                      <span>
                        নাম: <strong>{mRow.record.studentName}</strong>
                      </span>
                      <span>
                        শ্রেণি: <strong>{mRow.record.classLevel}</strong>
                      </span>
                      <span>
                        রোল নং: <strong>{toBanglaDigit(mRow.record.roll)}</strong>
                      </span>
                      <span>
                        মেধাক্রম: <strong>{toBanglaDigit(mRow.meritRank)} তম</strong>
                      </span>
                      {mRow.attendancePct !== null && (
                        <span className="col-span-2">
                          উপস্থিতি:{' '}
                          <strong>
                            {toBanglaDigit(mRow.record.attendanceDays ?? 0)} /{' '}
                            {toBanglaDigit(mRow.record.totalWorkingDays ?? 0)} দিন (
                            {toBanglaDigit(mRow.attendancePct)}%)
                          </strong>
                        </span>
                      )}
                      {mRow.record.isSpecialNeeds && (
                        <span className="col-span-2 font-semibold">
                          বিশেষ চাহিদাসম্পন্ন শিক্ষার্থী
                        </span>
                      )}
                    </div>

                    <table className="w-full border-collapse border border-slate-700 text-xs sm:text-sm tabular-nums mb-4">
                      <thead>
                        <tr className="bg-slate-100 text-slate-950">
                          <th className="border border-slate-700 p-2 text-left">বিষয়</th>
                          <th className="border border-slate-700 p-2">পূর্ণমান</th>
                          <th className="border border-slate-700 p-2">ধারাবাহিক</th>
                          <th className="border border-slate-700 p-2">সামষ্টিক</th>
                          {mRow.isConsolidated && (
                            <>
                              <th className="border border-slate-700 p-2">১ম প্রাঃ</th>
                              <th className="border border-slate-700 p-2">২য় প্রাঃ</th>
                              <th className="border border-slate-700 p-2">৩য় প্রাঃ</th>
                            </>
                          )}
                          <th className="border border-slate-700 p-2">
                            {mRow.isConsolidated ? 'গড় প্রাপ্ত' : 'মোট প্রাপ্ত'}
                          </th>
                          <th className="border border-slate-700 p-2">গ্রেড</th>
                        </tr>
                      </thead>
                      <tbody>
                        {mRow.bySubject.map((sub) => (
                          <tr key={sub.schema.id}>
                            <td className="border border-slate-700 p-2 font-semibold text-slate-950">
                              {sub.schema.name}
                            </td>
                            <td className="border border-slate-700 p-2 text-center">
                              {toBanglaDigit(sub.schema.fullMarks)}
                            </td>
                            <td className="border border-slate-700 p-2 text-center font-medium">
                              {toBanglaDigit(sub.detail.continuousMarks)}
                            </td>
                            <td className="border border-slate-700 p-2 text-center font-medium">
                              {sub.schema.saMax > 0
                                ? toBanglaDigit(sub.detail.summativeMarks)
                                : 'প্রযোজ্য নয়'}
                            </td>
                            {mRow.isConsolidated && (
                              <>
                                <td className="border border-slate-700 p-2 text-center">
                                  {sub.termMarks?.t1 !== undefined
                                    ? toBanglaDigit(sub.termMarks.t1)
                                    : '—'}
                                </td>
                                <td className="border border-slate-700 p-2 text-center">
                                  {sub.termMarks?.t2 !== undefined
                                    ? toBanglaDigit(sub.termMarks.t2)
                                    : '—'}
                                </td>
                                <td className="border border-slate-700 p-2 text-center">
                                  {sub.termMarks?.t3 !== undefined
                                    ? toBanglaDigit(sub.termMarks.t3)
                                    : '—'}
                                </td>
                              </>
                            )}
                            <td className="border border-slate-700 p-2 text-center font-bold text-slate-950">
                              {toBanglaDigit(sub.total)}
                            </td>
                            <td className="border border-slate-700 p-2 text-center font-bold text-slate-950">
                              {gradingMode === 'gpa_5' ? sub.gpaGrade.grade : sub.nctbGrade.grade}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                      <tfoot>
                        <tr className="bg-slate-100 font-bold text-slate-950">
                          <td className="border border-slate-700 p-2">সর্বমোট</td>
                          <td className="border border-slate-700 p-2 text-center">
                            {toBanglaDigit(mRow.maxTotal)}
                          </td>
                          <td className="border border-slate-700 p-2 text-center">
                            {toBanglaDigit(mRow.caTotal)}
                          </td>
                          <td className="border border-slate-700 p-2 text-center">
                            {grandFullTotals.totalSaMax > 0 ? toBanglaDigit(mRow.saTotal) : '—'}
                          </td>
                          {mRow.isConsolidated && (
                            <td colSpan={3} className="border border-slate-700 p-2 text-center">
                              {toBanglaDigit(mRow.averagedTermCount)} প্রান্তিকের গড়
                            </td>
                          )}
                          <td className="border border-slate-700 p-2 text-center">
                            {toBanglaDigit(mRow.grandTotal)}
                          </td>
                          <td className="border border-slate-700 p-2 text-center">
                            {gradingMode === 'gpa_5'
                              ? mRow.gpaOverall.grade
                              : mRow.nctbOverall.grade}
                          </td>
                        </tr>
                      </tfoot>
                    </table>

                    <div className="rounded-xl border border-slate-400 bg-slate-50/70 p-3 mb-3 text-xs sm:text-sm">
                      <p className="font-bold text-slate-950 mb-1">
                        ব্যক্তিগত ও সামাজিক গুণাবলি (ক = উত্তম, খ = সন্তোষজনক, গ = উন্নতি প্রয়োজন)
                      </p>
                      <div className="flex flex-wrap gap-6 text-slate-900">
                        <span>
                          সক্রিয়তা:{' '}
                          <strong>{mRow.record.personalQualities?.activity || 'ক'}</strong>
                        </span>
                        <span>
                          শৃঙ্খলা:{' '}
                          <strong>{mRow.record.personalQualities?.discipline || 'ক'}</strong>
                        </span>
                        <span>
                          আচরণ:{' '}
                          <strong>{mRow.record.personalQualities?.behavior || 'ক'}</strong>
                        </span>
                      </div>
                    </div>

                    <div className="rounded-xl border-2 border-slate-800 bg-slate-50 text-slate-950 p-3 flex flex-wrap justify-between gap-3 text-xs sm:text-sm font-bold tabular-nums mb-2">
                      <span>
                        মোট প্রাপ্ত: {toBanglaDigit(mRow.grandTotal)} /{' '}
                        {toBanglaDigit(mRow.maxTotal)} (
                        {toBanglaDigit(Math.round(mRow.percentage))}%)
                      </span>
                      <span>মেধাক্রম: {toBanglaDigit(mRow.meritRank)} তম</span>
                      <span>
                        গ্রেড:{' '}
                        {gradingMode === 'gpa_5'
                          ? `${mRow.gpaOverall.grade} (GPA ${toBanglaDigit(mRow.gpaOverall.gpa)})`
                          : `${mRow.nctbOverall.grade} (${mRow.nctbOverall.remark})`}
                      </span>
                    </div>

                    <div className="no-print flex justify-end mb-2">
                      <button
                        type="button"
                        onClick={() => openPromotionForSingle(mRow)}
                        className="inline-flex items-center gap-1 rounded-lg bg-amber-50 border border-amber-300 px-2.5 py-1 text-xs font-semibold text-amber-900 hover:bg-amber-100"
                      >
                        <ArrowUpCircle className="h-3.5 w-3.5" />
                        <span>শ্রেণি প্রমোট</span>
                      </button>
                    </div>

                    <div className="mt-8 pt-4 flex items-end justify-between text-xs sm:text-sm text-slate-800">
                      <div className="text-center">
                        <p className="text-[11px] text-slate-600 mb-6">
                          প্রদানের তারিখ: {getFormattedBanglaDate()}
                        </p>
                        <p className="border-t border-slate-700 pt-1 px-4 font-medium">
                          শ্রেণি শিক্ষকের স্বাক্ষর
                        </p>
                      </div>
                      <div className="text-center">
                        <p className="border-t border-slate-700 pt-1 px-4 font-medium">
                          অভিভাবকের স্বাক্ষর
                        </p>
                      </div>
                      <div className="text-center">
                        <p className="border-t border-slate-700 pt-1 px-5 font-semibold">
                          প্রধান শিক্ষকের স্বাক্ষর ও সিল
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Detailed CA (4 parts) + SA (Question Structure) + Metadata Editor Modal */}
      {editingStudent && draftDetail && editingSchema && draftMeta && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 backdrop-blur-xs p-3 sm:p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-3xl rounded-2xl bg-white p-5 sm:p-6 shadow-2xl border border-slate-200 max-h-[92vh] overflow-y-auto space-y-4">
            <div className="flex items-start justify-between gap-2 border-b border-slate-200 pb-3">
              <div>
                <p className="text-xs font-semibold text-emerald-800">
                  {editingStudent.classLevel} · {normalizeTermName(editingStudent.term)} · রোল:{' '}
                  {toBanglaDigit(editingStudent.roll)}
                </p>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-0.5">
                  {editingStudent.studentName} — ধারাবাহিক ও সামষ্টিক মূল্যায়ন (২০২৬)
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setEditingStudentId(null);
                  setDraftDetail(null);
                  setDraftMeta(null);
                }}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Subject Selector Strip */}
            <div className="flex flex-wrap gap-1.5">
              {activeSchemas.map((schema) => (
                <button
                  key={schema.id}
                  type="button"
                  onClick={() => switchEditorSubject(schema.name)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                    editingSchema.name === schema.name
                      ? 'bg-emerald-900 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {schema.shortName} ({toBanglaDigit(schema.fullMarks)})
                </button>
              ))}
            </div>

            {(() => {
              const totalObtained = draftDetail.continuousMarks + draftDetail.summativeMarks;
              const passLimit = getSubjectPassMarks(
                editingSchema.fullMarks,
                draftMeta.isSpecialNeeds
              );
              const isPassed = totalObtained >= passLimit;
              const pct =
                editingSchema.fullMarks > 0
                  ? (totalObtained / editingSchema.fullMarks) * 100
                  : 0;
              const nctbG = calculateNctbPrimaryGrade(pct, draftMeta.isSpecialNeeds);
              const gpaG = calculateGpaGrade(pct, draftMeta.isSpecialNeeds);

              return (
                <div className="space-y-4">
                  {/* Live Score Summary */}
                  <div className="rounded-xl bg-emerald-950 text-white p-3.5 flex flex-wrap items-center justify-between gap-3 tabular-nums">
                    <div>
                      <p className="text-[11px] text-emerald-200">
                        নির্বাচিত বিষয় ({editingSchema.resourceType === 'tg_only' ? 'শুধু শিক্ষক সহায়িকা' : 'পাঠ্যপুস্তক ও টিজি'})
                      </p>
                      <p className="text-sm font-bold">{editingSchema.name}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm">
                      <div>
                        <span className="text-emerald-200 block text-[11px]">
                          ধারাবাহিক ({toBanglaDigit(editingSchema.caMax)})
                        </span>
                        <span className="font-bold">
                          {toBanglaDigit(draftDetail.continuousMarks)}
                        </span>
                      </div>
                      {editingSchema.saMax > 0 && (
                        <div>
                          <span className="text-emerald-200 block text-[11px]">
                            সামষ্টিক ({toBanglaDigit(editingSchema.saMax)})
                          </span>
                          <span className="font-bold">
                            {toBanglaDigit(draftDetail.summativeMarks)}
                          </span>
                        </div>
                      )}
                      <div className="border-l border-white/20 pl-4">
                        <span className="text-emerald-200 block text-[11px]">
                          মোট ({toBanglaDigit(editingSchema.fullMarks)}) · পাস{' '}
                          {toBanglaDigit(passLimit)}
                        </span>
                        <span className="text-base font-extrabold">
                          {toBanglaDigit(totalObtained)}{' '}
                          <span
                            className={`text-xs px-1.5 py-0.5 rounded ${
                              isPassed
                                ? 'bg-emerald-700 text-white'
                                : 'bg-rose-600 text-white'
                            }`}
                          >
                            {nctbG.grade} / {gpaG.grade} ({isPassed ? 'পাস' : 'ফেল'})
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Part 1: 4-Area NCTB 2026 Continuous Assessment (CA) */}
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-xs sm:text-sm font-bold text-emerald-950 flex items-center gap-1.5">
                        <BookOpen className="h-4 w-4 text-emerald-700" />
                        <span>
                          ১. ধারাবাহিক মূল্যায়ন (৪টি ক্ষেত্র) — পূর্ণমান:{' '}
                          {toBanglaDigit(editingSchema.caMax)}
                        </span>
                      </h4>
                      <span className="text-xs font-bold text-emerald-800 tabular-nums">
                        প্রাপ্ত: {toBanglaDigit(draftDetail.continuousMarks)} /{' '}
                        {toBanglaDigit(editingSchema.caMax)}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {editingSchema.caParts.map((part) => {
                        const val = draftDetail.caBreakdown?.[part.key] ?? 0;
                        return (
                          <div
                            key={part.key}
                            className="rounded-xl bg-white border border-slate-200 p-3 flex items-center justify-between gap-3"
                          >
                            <label className="text-xs font-semibold text-slate-800 leading-snug flex-1">
                              <span className="text-emerald-800 font-bold mr-1">
                                {part.code}
                              </span>
                              {part.label}
                            </label>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <input
                                type="number"
                                min={0}
                                max={part.max}
                                value={val}
                                onChange={(e) =>
                                  handleCaPartChange(
                                    part.key,
                                    Number(e.target.value),
                                    part.max
                                  )
                                }
                                className="w-16 rounded-lg border border-slate-300 px-2 py-1 text-center text-sm font-bold tabular-nums"
                              />
                              <span className="text-xs text-slate-500 tabular-nums">
                                / {toBanglaDigit(part.max)}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Part 2: Summative Assessment (SA — Direct Total Marks Entry) */}
                  {editingSchema.saMax > 0 ? (
                    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                            ২. সামষ্টিক মূল্যায়ন (মোট লিখিত নম্বর) — পূর্ণমান:{' '}
                            {toBanglaDigit(editingSchema.saMax)}
                          </h4>
                          <p className="text-[11px] text-slate-500 mt-0.5">
                            পরীক্ষার সময়: {editingSchema.examDuration} · খাতার মোট প্রাপ্ত নম্বর সরাসরি লিখুন
                          </p>
                        </div>
                        <span className="text-xs font-bold text-slate-900 tabular-nums">
                          মোট সামষ্টিক: {toBanglaDigit(draftDetail.summativeMarks)} /{' '}
                          {toBanglaDigit(editingSchema.saMax)}
                        </span>
                      </div>

                      <div className="rounded-xl bg-white border border-slate-200 p-3.5 flex flex-wrap items-center justify-between gap-3">
                        <label
                          htmlFor="sa-total-marks-input"
                          className="flex-1 min-w-[200px] cursor-pointer"
                        >
                          <p className="text-xs sm:text-sm font-bold text-slate-900">
                            সামষ্টিক মূল্যায়নের মোট প্রাপ্ত নম্বর
                          </p>
                          <p className="text-[11px] text-slate-500 mt-0.5">
                            দাগ নং অনুযায়ী আলাদা আলাদা না বসিয়ে সরাসরি মোট সামষ্টিক নম্বর (০ থেকে{' '}
                            {toBanglaDigit(editingSchema.saMax)}) এন্ট্রি করুন
                          </p>
                        </label>
                        <div className="flex items-center gap-2 shrink-0">
                          <input
                            id="sa-total-marks-input"
                            type="number"
                            inputMode="numeric"
                            min={0}
                            max={editingSchema.saMax}
                            value={draftDetail.summativeMarks}
                            onFocus={(e) => e.target.select()}
                            onChange={(e) =>
                              handleSaTotalChange(Number(e.target.value), editingSchema.saMax)
                            }
                            className="w-24 rounded-xl border-2 border-emerald-600/40 bg-emerald-50/30 px-3 py-2 text-center text-base font-extrabold text-slate-950 tabular-nums focus:border-emerald-700 focus:bg-white focus:outline-none"
                          />
                          <span className="text-sm font-bold text-slate-700 tabular-nums">
                            / {toBanglaDigit(editingSchema.saMax)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-amber-950">
                      <strong>সামষ্টিক মূল্যায়ন: প্রযোজ্য নয় (১০০% ধারাবাহিক মূল্যায়ন — পূর্ণমান ৫০)</strong>
                      <p className="mt-1 text-amber-900">
                        {editingSchema.note ||
                          'NCTB ২০২৬ নির্দেশিকা অনুযায়ী এই বিষয়ে কোনো লিখিত সামষ্টিক পরীক্ষা অনুষ্ঠিত হবে না।'}
                      </p>
                    </div>
                  )}

                  {/* Part 3: Attendance, Special Needs & Personal/Social Qualities */}
                  <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                        ৩. উপস্থিতি, বিশেষ চাহিদা ও ব্যক্তিগত-সামাজিক গুণাবলি
                      </h4>
                      <label className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-900 cursor-pointer bg-indigo-50 border border-indigo-200 rounded-lg px-2.5 py-1">
                        <input
                          type="checkbox"
                          checked={draftMeta.isSpecialNeeds}
                          onChange={(e) =>
                            setDraftMeta({ ...draftMeta, isSpecialNeeds: e.target.checked })
                          }
                          className="rounded border-indigo-300 text-indigo-700"
                        />
                        <span>বিশেষ চাহিদাসম্পন্ন শিক্ষার্থী (পাস ৩৩%)</span>
                      </label>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 text-xs">
                      <div>
                        <label className="block font-semibold text-slate-600 mb-1">
                          কার্যদিবস
                        </label>
                        <input
                          type="number"
                          min={1}
                          value={draftMeta.totalWorkingDays}
                          onChange={(e) =>
                            setDraftMeta({
                              ...draftMeta,
                              totalWorkingDays: Math.max(1, Number(e.target.value) || 1),
                            })
                          }
                          className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 tabular-nums"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold text-slate-600 mb-1">
                          উপস্থিতি দিন
                        </label>
                        <input
                          type="number"
                          min={0}
                          max={draftMeta.totalWorkingDays}
                          value={draftMeta.attendanceDays}
                          onChange={(e) =>
                            setDraftMeta({
                              ...draftMeta,
                              attendanceDays: Math.max(
                                0,
                                Math.min(
                                  draftMeta.totalWorkingDays,
                                  Number(e.target.value) || 0
                                )
                              ),
                            })
                          }
                          className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 tabular-nums"
                        />
                      </div>

                      {(['activity', 'discipline', 'behavior'] as const).map((qKey) => {
                        const labelMap = {
                          activity: 'সক্রিয়তা',
                          discipline: 'শৃঙ্খলা',
                          behavior: 'আচরণ',
                        };
                        return (
                          <div key={qKey}>
                            <label className="block font-semibold text-slate-600 mb-1">
                              {labelMap[qKey]} (গুণাবলি)
                            </label>
                            <select
                              value={draftMeta.personalQualities[qKey]}
                              onChange={(e) =>
                                setDraftMeta({
                                  ...draftMeta,
                                  personalQualities: {
                                    ...draftMeta.personalQualities,
                                    [qKey]: e.target.value as QualityRating,
                                  },
                                })
                              }
                              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2 py-1.5 text-xs"
                            >
                              <option value="ক">ক (উত্তম)</option>
                              <option value="খ">খ (সন্তোষজনক)</option>
                              <option value="গ">গ (উন্নতি প্রয়োজন)</option>
                            </select>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Teacher Observation / PI Remark */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      বিষয়ভিত্তিক শিক্ষকের মন্তব্য / পারদর্শিতার সূচক
                    </label>
                    <input
                      type="text"
                      value={draftDetail.piRemark || ''}
                      onChange={(e) =>
                        setDraftDetail({ ...draftDetail, piRemark: e.target.value })
                      }
                      placeholder="যেমন: অর্জন সূচকে অগ্রগামী"
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs sm:text-sm"
                    />
                  </div>
                </div>
              );
            })()}

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => {
                  setEditingStudentId(null);
                  setDraftDetail(null);
                  setDraftMeta(null);
                }}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600"
              >
                বাতিল
              </button>
              <button
                type="button"
                onClick={handleSaveEditorModal}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-900 px-5 py-2 text-xs font-semibold text-white hover:bg-emerald-950"
              >
                <span>সংরক্ষণ করুন</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Subject Column Name & Full Marks Modal */}
      {editingColumn && (() => {
        const baseSchema = baseSchemas.find((s) => s.id === editingColumn.schemaId);
        if (!baseSchema) return null;
        const parsedPreview = parseBanglaOrEnglishNumber(editingColumn.fullMarks);
        const validPreview =
          Number.isFinite(parsedPreview) && parsedPreview >= 1
            ? Math.min(500, parsedPreview)
            : baseSchema.fullMarks;
        const scaledPreview = computeCaSaForFullMarks(baseSchema, validPreview);
        const hasOverride = Boolean(classSubjectConfig?.overrides?.[baseSchema.id]);
        return (
          <div className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
            <form
              onSubmit={handleSaveColumnEdit}
              className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-2xl border border-slate-200 space-y-4"
            >
              <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-3">
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    বিষয় সম্পাদনা করুন
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {selectedClass} · মূল বিষয়: {baseSchema.shortName}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setEditingColumn(null)}
                  aria-label="বন্ধ করুন"
                  className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    বিষয়ের নাম
                  </label>
                  <input
                    type="text"
                    required
                    value={editingColumn.name}
                    onChange={(e) =>
                      setEditingColumn((prev) =>
                        prev ? { ...prev, name: e.target.value } : null
                      )
                    }
                    placeholder="বিষয়ের নাম লিখুন"
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    পূর্ণমান (১–৫০০)
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    required
                    value={editingColumn.fullMarks}
                    onChange={(e) =>
                      setEditingColumn((prev) =>
                        prev ? { ...prev, fullMarks: e.target.value } : null
                      )
                    }
                    placeholder="যেমন: ১০০ বা ৫০"
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm tabular-nums focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                  />
                  <p className="mt-1.5 text-[11px] text-slate-600">
                    স্বয়ংক্রিয় বণ্টন: ধারাবাহিক{' '}
                    <strong className="text-emerald-900">
                      {toBanglaDigit(scaledPreview.caMax)}
                    </strong>
                    {scaledPreview.saMax > 0 && (
                      <>
                        {' '}
                        + সামষ্টিক{' '}
                        <strong className="text-emerald-900">
                          {toBanglaDigit(scaledPreview.saMax)}
                        </strong>
                      </>
                    )}{' '}
                    = মোট{' '}
                    <strong className="text-slate-900">
                      {toBanglaDigit(scaledPreview.fullMarks)}
                    </strong>
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100">
                {hasOverride ? (
                  <button
                    type="button"
                    onClick={() => handleResetSingleColumn(baseSchema.id)}
                    className="inline-flex items-center gap-1 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-900 hover:bg-amber-100"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>ডিফল্টে ফিরুন</span>
                  </button>
                ) : (
                  <span />
                )}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingColumn(null)}
                    className="rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    বাতিল
                  </button>
                  <button
                    type="submit"
                    className="rounded-xl bg-emerald-900 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-950"
                  >
                    সংরক্ষণ করুন
                  </button>
                </div>
              </div>
            </form>
          </div>
        );
      })()}

      {/* Guideline Reference Modal */}
      <EvaluationGuidelineModal2026
        isOpen={showGuidelineModal}
        onClose={() => setShowGuidelineModal(false)}
        selectedClass={selectedClass}
      />

      {/* Promotion Modal (Supports Single & Bulk, Including Students with Failed Subjects) */}
      <EvaluationPromotionModal
        key={`${promotionModalState.mode}-${promotionModalState.candidates
          .map((c) => c.recordId)
          .join('-')}`}
        isOpen={promotionModalState.isOpen}
        onClose={() => setPromotionModalState((prev) => ({ ...prev, isOpen: false }))}
        selectedClass={selectedClass}
        candidates={promotionModalState.candidates}
        mode={promotionModalState.mode}
        onConfirmPromote={handleConfirmPromote}
      />
      {/* Excel Upload, Paste & Template Modal */}
      <EvaluationExcelModal
        isOpen={showExcelModal}
        onClose={() => setShowExcelModal(false)}
        selectedClass={selectedClass}
        selectedTerm={selectedTerm}
        onDownloadTemplate={handleDownloadExcelTemplate}
        onConfirmImport={handleConfirmExcelImport}
      />
    </PageShell>
  );
}
