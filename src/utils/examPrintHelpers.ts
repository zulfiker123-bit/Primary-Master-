import { CLASS_LEVELS } from '../data/curriculum';
import { getEvaluationSchemasForClass } from '../data/evaluationSchema2026';
import { Student } from '../types';
import { toBanglaDigit } from './bangla';
import { normalizeClassLevel } from './studentExcel';

export const EXAM_TITLE_PRESETS = [
  '১ম প্রান্তিক মূল্যায়ন ২০২৬',
  '২য় প্রান্তিক মূল্যায়ন ২০২৬',
  '৩য় প্রান্তিক / বার্ষিক মূল্যায়ন ২০২৬',
  'মডেল টেস্ট ও বৃত্তি প্রস্তুতি ২০২৬',
] as const;

export type SeatArrangementMode = 'mixed_pair' | 'sequential';

export interface ExamRoutineEntry {
  date: string;
  day: string;
  subjectName: string;
  timeOverride?: string;
}

export type ClassRoutineGroupKey = 'pre_primary' | 'class_1_2' | 'class_3_5';

export interface ClassExamScheduleConfig {
  groupKey: ClassRoutineGroupKey;
  groupLabel: string;
  examTime: string;
  rows: ExamRoutineEntry[];
}

export function getClassRoutineGroupKey(classLevel: string): ClassRoutineGroupKey {
  const norm = normalizeClassLevel(classLevel || '', 'পঞ্চম শ্রেণি');
  if (norm === 'প্রাক-প্রাথমিক') return 'pre_primary';
  if (norm === 'প্রথম শ্রেণি' || norm === 'দ্বিতীয় শ্রেণি') return 'class_1_2';
  return 'class_3_5';
}

export function getDefaultClassSchedules2026(): Record<
  ClassRoutineGroupKey,
  ClassExamScheduleConfig
> {
  return {
    pre_primary: {
      groupKey: 'pre_primary',
      groupLabel: 'প্রাক-প্রাথমিক শ্রেণি',
      examTime: 'সকাল ১০:০০টা – ১১:৩০টা',
      rows: [
        {
          date: '০২/১২/২০২৬',
          day: 'বুধবার',
          subjectName: 'আমার বই (মৌখিক ও পর্যবেক্ষণ)',
        },
        {
          date: '০৬/১২/২০২৬',
          day: 'রবিবার',
          subjectName: 'এসো লিখতে শিখি (অনুশীলন খাতা)',
        },
        {
          date: '০৭/১২/২০২৬',
          day: 'সোমবার',
          subjectName: 'ছড়া, গল্প ও খেলা নির্দেশিকা',
        },
      ],
    },
    class_1_2: {
      groupKey: 'class_1_2',
      groupLabel: '১ম ও ২য় শ্রেণি',
      examTime: 'সকাল ১০:০০টা – ১২:০০টা',
      rows: [
        { date: '০২/১২/২০২৬', day: 'বুধবার', subjectName: 'ইংরেজি' },
        { date: '০৬/১২/২০২৬', day: 'রবিবার', subjectName: 'প্রাথমিক গণিত' },
        { date: '০৭/১২/২০২৬', day: 'সোমবার', subjectName: 'বাংলা' },
      ],
    },
    class_3_5: {
      groupKey: 'class_3_5',
      groupLabel: '৩য় – ৫ম শ্রেণি',
      examTime: 'দুপুর ১:০০টা – ৩:৩০টা',
      rows: [
        { date: '০২/১২/২০২৬', day: 'বুধবার', subjectName: 'ইংরেজি' },
        {
          date: '০৩/১২/২০২৬',
          day: 'বৃহস্পতিবার',
          subjectName: 'ইসলাম / হিন্দু / বৌদ্ধ / খ্রীষ্টধর্ম শিক্ষা',
        },
        { date: '০৬/১২/২০২৬', day: 'রবিবার', subjectName: 'প্রাথমিক গণিত' },
        { date: '০৭/১২/২০২৬', day: 'সোমবার', subjectName: 'বাংলা' },
        { date: '০৮/১২/২০২৬', day: 'মঙ্গলবার', subjectName: 'বাংলাদেশ ও বিশ্বপরিচয়' },
        { date: '০৯/১২/২০২৬', day: 'বুধবার', subjectName: 'প্রাথমিক বিজ্ঞান' },
      ],
    },
  };
}

export function getDefaultExamRoutine(classLevel: string): ExamRoutineEntry[] {
  const key = getClassRoutineGroupKey(classLevel);
  return getDefaultClassSchedules2026()[key].rows;
}

export function getScheduleForClass(
  classLevel: string,
  schedules: Record<ClassRoutineGroupKey, ClassExamScheduleConfig>
): ClassExamScheduleConfig {
  const key = getClassRoutineGroupKey(classLevel);
  return schedules[key];
}

export function getEvaluationSubjectsSummary(classLevel: string): string {
  const schemas = getEvaluationSchemasForClass(
    normalizeClassLevel(classLevel || '', 'পঞ্চম শ্রেণি')
  );
  return schemas.map((s) => s.shortName).join(', ');
}

export interface SeatPlanAssignment {
  student: Student;
  seatLabel: string;
  seatIndexInBench: number;
  benchNo: number;
  roomNo: number;
  roomTitle: string;
}

export interface SeatPlanBench {
  benchNo: number;
  seats: SeatPlanAssignment[];
}

export interface RoomClassSummary {
  classLevel: string;
  count: number;
  rollRange: string;
}

export interface SeatPlanRoom {
  roomNo: number;
  roomTitle: string;
  benches: SeatPlanBench[];
  totalStudents: number;
  classSummaries: RoomClassSummary[];
}

export interface GeneratedSeatPlan {
  rooms: SeatPlanRoom[];
  allAssignments: SeatPlanAssignment[];
  seatMapByStudentId: Map<string, SeatPlanAssignment>;
  totalStudents: number;
  totalBenches: number;
}

const BN_DIGIT_MAP: Record<string, string> = {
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

export function parseRollNumeric(roll: string): number {
  const en = String(roll || '').replace(/[০-৯]/g, (d) => BN_DIGIT_MAP[d] || d);
  const digits = en.replace(/[^\d]/g, '');
  if (!digits) return 99999;
  const num = Number(digits);
  return Number.isFinite(num) ? num : 99999;
}

export function getClassOrderIndex(classLevel: string): number {
  const norm = normalizeClassLevel(classLevel || '', 'পঞ্চম শ্রেণি');
  const idx = CLASS_LEVELS.indexOf(norm);
  return idx === -1 ? 99 : idx;
}

export function sortStudentsForExam(students: Student[]): Student[] {
  return [...students].sort((a, b) => {
    const cDiff = getClassOrderIndex(a.classLevel) - getClassOrderIndex(b.classLevel);
    if (cDiff !== 0) return cDiff;
    const rDiff = parseRollNumeric(a.roll) - parseRollNumeric(b.roll);
    if (rDiff !== 0) return rDiff;
    return String(a.name || '').localeCompare(String(b.name || ''), 'bn');
  });
}

export function chunkArray<T>(items: T[], size: number): T[][] {
  if (size <= 0) return [items];
  const chunks: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    chunks.push(items.slice(i, i + size));
  }
  return chunks;
}

export function resizePhotoToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('File read error'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Image load error'));
      img.onload = () => {
        const targetW = 240;
        const targetH = 280;
        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, targetW, targetH);
        const scale = Math.max(targetW / img.width, targetH / img.height);
        const drawW = img.width * scale;
        const drawH = img.height * scale;
        const offsetX = (targetW - drawW) / 2;
        const offsetY = (targetH - drawH) / 2;
        ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
        resolve(canvas.toDataURL('image/jpeg', 0.85));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}


export function buildExamSeatPlan({
  students,
  mode,
  seatsPerBench,
  benchesPerRoom,
  roomStartNumber,
  roomPrefix,
}: {
  students: Student[];
  mode: SeatArrangementMode;
  seatsPerBench: 1 | 2;
  benchesPerRoom: number;
  roomStartNumber: number;
  roomPrefix: string;
}): GeneratedSeatPlan {
  const sortedAll = sortStudentsForExam(students);
  const safeBenchesPerRoom = Math.max(2, Math.min(40, Math.round(benchesPerRoom || 12)));
  const safeStartRoom = Math.max(1, Math.round(roomStartNumber || 1));
  const cleanPrefix = roomPrefix.trim() || 'কক্ষ নং';

  // Pair students into benches according to arrangement mode
  const benchStudentPairs: Student[][] = [];

  if (seatsPerBench === 1) {
    sortedAll.forEach((st) => {
      benchStudentPairs.push([st]);
    });
  } else if (mode === 'sequential') {
    for (let i = 0; i < sortedAll.length; i += 2) {
      const pair = [sortedAll[i]];
      if (sortedAll[i + 1]) pair.push(sortedAll[i + 1]);
      benchStudentPairs.push(pair);
    }
  } else {
    // 'mixed_pair': pair students from DIFFERENT classes on each 2-seat bench whenever possible
    const queuesByClass = new Map<string, Student[]>();
    sortedAll.forEach((st) => {
      const cls = normalizeClassLevel(st.classLevel || '', 'পঞ্চম শ্রেণি');
      const arr = queuesByClass.get(cls) || [];
      arr.push(st);
      queuesByClass.set(cls, arr);
    });

    const getActiveQueues = () =>
      Array.from(queuesByClass.entries())
        .filter(([, q]) => q.length > 0)
        .sort((a, b) => {
          if (b[1].length !== a[1].length) return b[1].length - a[1].length;
          return getClassOrderIndex(a[0]) - getClassOrderIndex(b[0]);
        });

    while (true) {
      const active = getActiveQueues();
      if (active.length === 0) break;

      const [firstCls, firstQueue] = active[0];
      const leftStudent = firstQueue.shift()!;
      const benchPair: Student[] = [leftStudent];

      if (active.length >= 2) {
        // Pick seat B from a different class queue with the most students remaining
        const rightEntry = active.find(([cls, q]) => cls !== firstCls && q.length > 0);
        if (rightEntry) {
          benchPair.push(rightEntry[1].shift()!);
        }
      } else if (firstQueue.length > 0) {
        // Only one class remains
        benchPair.push(firstQueue.shift()!);
      }

      benchStudentPairs.push(benchPair);
    }
  }

  // Allocate benches into rooms
  const roomChunks = chunkArray(benchStudentPairs, safeBenchesPerRoom);
  const rooms: SeatPlanRoom[] = [];
  const allAssignments: SeatPlanAssignment[] = [];
  const seatMapByStudentId = new Map<string, SeatPlanAssignment>();

  roomChunks.forEach((roomBenchPairs, roomIdx) => {
    const roomNo = safeStartRoom + roomIdx;
    const roomTitle = `${cleanPrefix} ${toBanglaDigit(String(roomNo).padStart(2, '0'))}`;
    const classBuckets = new Map<string, Student[]>();
    const benches: SeatPlanBench[] = [];

    roomBenchPairs.forEach((pair, bIdx) => {
      const benchNo = bIdx + 1;
      const seats: SeatPlanAssignment[] = pair.map((student, sIdx) => {
        const seatLabel =
          seatsPerBench === 1 ? 'আসন' : sIdx === 0 ? 'বাম আসন' : 'ডান আসন';
        const assignment: SeatPlanAssignment = {
          student,
          seatLabel,
          seatIndexInBench: sIdx,
          benchNo,
          roomNo,
          roomTitle,
        };
        allAssignments.push(assignment);
        seatMapByStudentId.set(student.id, assignment);

        const cls = normalizeClassLevel(student.classLevel || '', 'পঞ্চম শ্রেণি');
        const list = classBuckets.get(cls) || [];
        list.push(student);
        classBuckets.set(cls, list);

        return assignment;
      });

      benches.push({ benchNo, seats });
    });

    const classSummaries: RoomClassSummary[] = Array.from(classBuckets.entries())
      .sort((a, b) => getClassOrderIndex(a[0]) - getClassOrderIndex(b[0]))
      .map(([classLevel, list]) => {
        const sortedList = [...list].sort(
          (a, b) => parseRollNumeric(a.roll) - parseRollNumeric(b.roll)
        );
        const firstRoll = toBanglaDigit(sortedList[0]?.roll || '—');
        const lastRoll = toBanglaDigit(sortedList[sortedList.length - 1]?.roll || '—');
        return {
          classLevel,
          count: sortedList.length,
          rollRange:
            sortedList.length <= 1 || firstRoll === lastRoll
              ? `রোল ${firstRoll}`
              : `রোল ${firstRoll} – ${lastRoll}`,
        };
      });

    rooms.push({
      roomNo,
      roomTitle,
      benches,
      totalStudents: benches.reduce((s, b) => s + b.seats.length, 0),
      classSummaries,
    });
  });

  return {
    rooms,
    allAssignments,
    seatMapByStudentId,
    totalStudents: allAssignments.length,
    totalBenches: benchStudentPairs.length,
  };
}
