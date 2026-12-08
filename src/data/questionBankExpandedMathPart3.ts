import { QuestionItem } from '../types';
import { toBanglaDigit } from '../utils/bangla';

type Term = '১ম প্রান্তিক' | '২য় প্রান্তিক' | '৩য় প্রান্তিক';

function bn(n: number | string): string {
  return toBanglaDigit(String(n));
}

function makeNumericOptions(correctNum: number, offsets: number[], suffix = ''): {
  options: string[];
  answer: string;
} {
  const wrongNums: number[] = [];
  for (const off of offsets) {
    const candidate = correctNum + off;
    if (candidate >= 0 && candidate !== correctNum && !wrongNums.includes(candidate)) {
      wrongNums.push(candidate);
    }
  }
  let bump = 1;
  while (wrongNums.length < 3) {
    const candidate = correctNum + bump;
    if (candidate !== correctNum && !wrongNums.includes(candidate)) {
      wrongNums.push(candidate);
    }
    bump++;
  }
  const labels = ['ক)', 'খ)', 'গ)', 'ঘ)'];
  const slot = Math.abs(Math.round(correctNum)) % 4;
  const arranged = [...wrongNums.slice(0, 3)];
  arranged.splice(slot, 0, correctNum);
  const formatted = arranged.map((val, idx) => `${labels[idx]} ${bn(val)}${suffix}`);
  return {
    options: formatted,
    answer: formatted[slot],
  };
}

function buildExpandedMathPart3(): QuestionItem[] {
  const items: QuestionItem[] = [];
  let seq = 1;
  const nextId = (tag: string) => `qbx3-math-${tag}-${seq++}`;

  // ১) ১ম শ্রেণি: শূন্যস্থান যোগ-বিয়োগ, বড়-ছোট সংখ্যা ও দুই অঙ্কের হিসাব (+120)
  const c1Pairs: [number, number][] = [
    [3, 5], [4, 6], [5, 7], [6, 8], [7, 9], [8, 6], [9, 5], [11, 8],
    [13, 6], [16, 4], [19, 7], [22, 9], [25, 14], [28, 11], [33, 15],
    [37, 22], [41, 18], [46, 23], [52, 27], [64, 31],
  ];
  c1Pairs.forEach(([a, b], idx) => {
    const sum = a + b;
    const term: Term = idx < 7 ? '১ম প্রান্তিক' : idx < 14 ? '২য় প্রান্তিক' : '৩য় প্রান্তিক';
    items.push({
      id: nextId('c1-miss-add'),
      classLevel: 'প্রথম শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'সংখ্যা যোগ ও শূন্যস্থান পূরণ',
      type: 'শূন্যস্থান পূরণ',
      subCategory: 'যোগ',
      marks: 2,
      question: `${bn(a)} + ________ = ${bn(sum)}।`,
      answer: bn(b),
    });
    const big = Math.max(a, b);
    const small = Math.min(a, b);
    if (big !== small) {
      const compOpt = makeNumericOptions(big, [-2, -1, 3]);
      items.push({
        id: nextId('c1-big'),
        classLevel: 'প্রথম শ্রেণি',
        subject: 'প্রাথমিক গণিত',
        term,
        chapter: 'বড় ও ছোট সংখ্যা তুলনা',
        type: 'সঠিক উত্তর',
        subCategory: 'সংখ্যা তুলনা',
        marks: 2,
        question: `${bn(big)} এবং ${bn(small)}-এর মধ্যে কোন সংখ্যাটি বড়?`,
        options: compOpt.options,
        answer: compOpt.answer,
      });
    }
    items.push({
      id: nextId('c1-sub-fact'),
      classLevel: 'প্রথম শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'বিয়োগ অনুশীলন',
      type: 'সংক্ষিপ্ত প্রশ্ন',
      subCategory: 'বিয়োগ',
      marks: 2,
      question: `বিয়োগ করো: ${bn(sum)} - ${bn(a)} = কত?`,
      answer: `${bn(b)}`,
    });
  });

  // ২) ২য় শ্রেণি: ৩ অঙ্কের সংখ্যা গঠন, জোড়-বিজোড়, যোগ-বিয়োগ ও সময়-মুদ্রা (+140)
  const c2Numbers = [124, 157, 238, 265, 342, 389, 416, 453, 528, 571, 634, 687, 742, 795, 814, 863, 926, 945];
  c2Numbers.forEach((n, idx) => {
    const term: Term = idx < 6 ? '১ম প্রান্তিক' : idx < 12 ? '২য় প্রান্তিক' : '৩য় প্রান্তিক';
    const isEven = n % 2 === 0;
    items.push({
      id: nextId('c2-evenodd'),
      classLevel: 'দ্বিতীয় শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'সংখ্যা, জোড় ও বিজোড়',
      type: 'সঠিক উত্তর',
      subCategory: 'জোড়-বিজোড়',
      marks: 2,
      question: `${bn(n)} সংখ্যাটি কোন ধরনের সংখ্যা?`,
      options: ['ক) জোড় সংখ্যা', 'খ) বিজোড় সংখ্যা', 'গ) ভগ্নাংশ', 'ঘ) শূন্য'],
      answer: isEven ? 'ক) জোড় সংখ্যা' : 'খ) বিজোড় সংখ্যা',
    });

    const h = Math.floor(n / 100);
    const t = Math.floor((n % 100) / 10);
    const o = n % 10;
    items.push({
      id: nextId('c2-expand'),
      classLevel: 'দ্বিতীয় শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'স্থানীয় মান (শতক, দশক, একক)',
      type: 'শূন্যস্থান পূরণ',
      subCategory: 'স্থানীয় মান',
      marks: 2,
      question: `${bn(n)} = ${bn(h)} শত + ________ দশ + ${bn(o)} এক।`,
      answer: bn(t),
    });

    const addFifty = n + 45;
    items.push({
      id: nextId('c2-plus45'),
      classLevel: 'দ্বিতীয় শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'যোগ অনুশীলন',
      type: 'সংক্ষিপ্ত প্রশ্ন',
      subCategory: 'যোগ',
      marks: 3,
      question: `যোগফল নির্ণয় করো: ${bn(n)} + ৪৫`,
      answer: `${bn(n)} + ৪৫ = ${bn(addFifty)}।`,
    });
  });

  const c2Times: { q: string; ans: number; unit: string; offsets: number[] }[] = [
    { q: '২ দিন = কত ঘণ্টা?', ans: 48, unit: ' ঘণ্টা', offsets: [-12, 12, 24] },
    { q: '৩ সপ্তাহ = কত দিন?', ans: 21, unit: ' দিন', offsets: [-7, 7, 14] },
    { q: '১ ঘণ্টা ৩০ মিনিট = মোট কত মিনিট?', ans: 90, unit: ' মিনিট', offsets: [-30, 15, 30] },
    { q: '৫ বছর = কত মাস?', ans: 60, unit: ' মাস', offsets: [-12, 12, 24] },
    { q: '২ মিনিট = কত সেকেন্ড?', ans: 120, unit: ' সেকেন্ড', offsets: [-60, 30, 60] },
    { q: '৪ টি ২০ টাকার নোটে মোট কত টাকা হয়?', ans: 80, unit: ' টাকা', offsets: [-20, 20, 40] },
    { q: '৫ টি ১০ টাকার নোটে মোট কত টাকা হয়?', ans: 50, unit: ' টাকা', offsets: [-10, 10, 20] },
    { q: '৩ টি ৫০ টাকার নোটে মোট কত টাকা হয়?', ans: 150, unit: ' টাকা', offsets: [-50, 50, 100] },
  ];
  c2Times.forEach((tm) => {
    const { options, answer } = makeNumericOptions(tm.ans, tm.offsets, tm.unit);
    items.push({
      id: nextId('c2-time-mcq'),
      classLevel: 'দ্বিতীয় শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term: '৩য় প্রান্তিক',
      chapter: 'অধ্যায় ৮–৯: সময় ও বাংলাদেশি মুদ্রা',
      type: 'সঠিক উত্তর',
      subCategory: 'সময় ও মুদ্রা',
      marks: 2,
      question: tm.q,
      options,
      answer,
    });
  });

  // ৩) ৩য় শ্রেণি: ৪ অঙ্কের যোগ-বিয়োগ, গুণ-ভাগ, ভগ্নাংশ তুলনা ও পরিমাপ (+130)
  const c3AddSubPairs: [number, number][] = [
    [1245, 632], [2350, 1425], [3468, 2190], [4512, 1875], [5630, 2480],
    [6425, 2918], [7540, 3625], [8215, 4390], [3875, 1642], [4920, 2385],
    [5460, 3175], [6780, 4290], [7240, 2855], [8650, 5175], [9120, 3645],
  ];
  c3AddSubPairs.forEach(([a, b], idx) => {
    const sum = a + b;
    const diff = a - b;
    const term: Term = idx < 5 ? '১ম প্রান্তিক' : idx < 10 ? '২য় প্রান্তিক' : '৩য় প্রান্তিক';
    const addOpt = makeNumericOptions(sum, [-100, 10, 100]);
    items.push({
      id: nextId('c3-add-mcq'),
      classLevel: 'তৃতীয় শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'অধ্যায় ২: যোগ',
      type: 'সঠিক উত্তর',
      subCategory: '৪ অঙ্কের যোগ',
      marks: 2,
      question: `${bn(a)} + ${bn(b)} = কত?`,
      options: addOpt.options,
      answer: addOpt.answer,
    });
    const subOpt = makeNumericOptions(diff, [-100, 20, 100]);
    items.push({
      id: nextId('c3-sub-mcq'),
      classLevel: 'তৃতীয় শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'অধ্যায় ৩: বিয়োগ',
      type: 'সঠিক উত্তর',
      subCategory: '৪ অঙ্কের বিয়োগ',
      marks: 2,
      question: `${bn(a)} - ${bn(b)} = কত?`,
      options: subOpt.options,
      answer: subOpt.answer,
    });
    items.push({
      id: nextId('c3-sub-wp'),
      classLevel: 'তৃতীয় শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'যোগ ও বিয়োগের কথার অঙ্ক',
      type: 'সংক্ষিপ্ত প্রশ্ন',
      subCategory: 'কথার অঙ্ক',
      marks: 4,
      question: `একটি বাজারে প্রথম দিনে ${bn(a)} টাকা এবং দ্বিতীয় দিনে ${bn(b)} টাকার ফল বিক্রি হলো। দুই দিনে মোট কত টাকার ফল বিক্রি হয়েছে এবং প্রথম দিনে কত টাকা বেশি বিক্রি হয়েছে?`,
      answer: `মোট বিক্রি = ${bn(a)} + ${bn(b)} = ${bn(sum)} টাকা। প্রথম দিনে বেশি বিক্রি = ${bn(a)} - ${bn(b)} = ${bn(diff)} টাকা।`,
    });
  });

  // ৪) ৪র্থ শ্রেণি: ভগ্নাংশ রূপান্তর (মিশ্র <-> অপ্রকৃত), দশমিক, কোণ ও একক রূপান্তর (+130)
  const c4MixedFracs: [number, number, number][] = [
    [1, 2, 3], [2, 1, 4], [3, 2, 5], [2, 3, 7], [4, 1, 5], [3, 3, 4],
    [5, 1, 2], [2, 5, 6], [4, 3, 8], [3, 5, 7], [6, 1, 3], [5, 2, 5],
  ];
  c4MixedFracs.forEach(([w, n, d], idx) => {
    const improperNum = w * d + n;
    const term: Term = idx < 6 ? '২য় প্রান্তিক' : '৩য় প্রান্তিক';
    items.push({
      id: nextId('c4-mix-fill'),
      classLevel: 'চতুর্থ শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'অধ্যায় ৮: ভগ্নাংশ (মিশ্র ও অপ্রকৃত)',
      type: 'শূন্যস্থান পূরণ',
      subCategory: 'ভগ্নাংশ রূপান্তর',
      marks: 2,
      question: `${bn(w)} সমস্ত ${bn(n)}/${bn(d)} কে অপ্রকৃত ভগ্নাংশে প্রকাশ করলে হয় ________।`,
      answer: `${bn(improperNum)}/${bn(d)}`,
    });
    items.push({
      id: nextId('c4-imp-sq'),
      classLevel: 'চতুর্থ শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'অধ্যায় ৮: ভগ্নাংশ (মিশ্র ও অপ্রকৃত)',
      type: 'সংক্ষিপ্ত প্রশ্ন',
      subCategory: 'ভগ্নাংশ রূপান্তর',
      marks: 3,
      question: `${bn(improperNum)}/${bn(d)} অপ্রকৃত ভগ্নাংশটিকে মিশ্র ভগ্নাংশে প্রকাশ করো।`,
      answer: `${bn(improperNum)} ÷ ${bn(d)} করলে ভাগফল ${bn(w)} এবং ভাগশেষ ${bn(n)}। অতএব মিশ্র ভগ্নাংশ = ${bn(w)} সমস্ত ${bn(n)}/${bn(d)}।`,
    });
  });

  // ৪র্থ শ্রেণি: ত্রিভুজের ৩য় কোণ নির্ণয় (a + b + c = 180)
  const c4TriAngles: [number, number][] = [
    [40, 60], [50, 70], [45, 45], [30, 60], [55, 65], [75, 45], [80, 50], [35, 85], [65, 55], [90, 35],
  ];
  c4TriAngles.forEach(([a1, a2], idx) => {
    const a3 = 180 - a1 - a2;
    const term: Term = idx < 5 ? '২য় প্রান্তিক' : '৩য় প্রান্তিক';
    const { options, answer } = makeNumericOptions(a3, [-10, 10, 20], '°');
    items.push({
      id: nextId('c4-triang-mcq'),
      classLevel: 'চতুর্থ শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'অধ্যায় ১৩: ত্রিভুজ ও কোণ',
      type: 'সঠিক উত্তর',
      subCategory: 'ত্রিভুজের কোণ',
      marks: 2,
      question: `একটি ত্রিভুজের দুটি কোণ যথাক্রমে ${bn(a1)}° ও ${bn(a2)}° হলে তৃতীয় কোণটি কত ডিগ্রি?`,
      options,
      answer,
    });
    items.push({
      id: nextId('c4-triang-sq'),
      classLevel: 'চতুর্থ শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'অধ্যায় ১৩: ত্রিভুজ ও কোণ',
      type: 'সংক্ষিপ্ত প্রশ্ন',
      subCategory: 'ত্রিভুজের কোণ',
      marks: 4,
      question: `একটি ত্রিভুজের দুটি কোণের পরিমাপ ${bn(a1)}° ও ${bn(a2)}°। ত্রিভুজটির তৃতীয় কোণের পরিমাপ নির্ণয় করো।`,
      answer: `আমরা জানি, ত্রিভুজের তিন কোণের সমষ্টি ১৮০°। অতএব তৃতীয় কোণ = ১৮০° - (${bn(a1)}° + ${bn(a2)}°) = ১৮০° - ${bn(a1 + a2)}° = ${bn(a3)}°।`,
    });
  });

  // ৪র্থ শ্রেণি: গুণিতক ও একক রূপান্তর
  const c4Multiples: [number, number][] = [
    [6, 5], [7, 4], [8, 5], [9, 6], [12, 4], [15, 5], [16, 4], [18, 3],
  ];
  c4Multiples.forEach(([num, count]) => {
    const list: number[] = [];
    for (let i = 1; i <= count; i++) list.push(num * i);
    items.push({
      id: nextId('c4-mult-sq'),
      classLevel: 'চতুর্থ শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term: '২য় প্রান্তিক',
      chapter: 'অধ্যায় ৭: গুণিতক ও গুণনীয়ক',
      type: 'সংক্ষিপ্ত প্রশ্ন',
      subCategory: 'গুণিতক নির্ণয়',
      marks: 3,
      question: `${bn(num)}-এর প্রথম ${bn(count)}টি গুণিতক লেখো।`,
      answer: `${bn(num)}-এর প্রথম ${bn(count)}টি গুণিতক: ${list.map((x) => bn(x)).join(', ')}।`,
    });
  });

  // ৫) ৫ম শ্রেণি: লাভ-ক্ষতি শতকরা, গড়ের অজানা সংখ্যা, ক্ষেত্রফল ও এয়ার/হেক্টর, কাজ-সময় (+150)
  const c5ProfitPct: { cp: number; sp: number; pct: number; term: Term }[] = [
    { cp: 100, sp: 120, pct: 20, term: '২য় প্রান্তিক' },
    { cp: 200, sp: 230, pct: 15, term: '২য় প্রান্তিক' },
    { cp: 400, sp: 440, pct: 10, term: '২য় প্রান্তিক' },
    { cp: 500, sp: 625, pct: 25, term: '২য় প্রান্তিক' },
    { cp: 800, sp: 896, pct: 12, term: '৩য় প্রান্তিক' },
    { cp: 1000, sp: 1180, pct: 18, term: '৩য় প্রান্তিক' },
    { cp: 1200, sp: 1320, pct: 10, term: '৩য় প্রান্তিক' },
    { cp: 2000, sp: 2300, pct: 15, term: '৩য় প্রান্তিক' },
  ];
  c5ProfitPct.forEach((pf) => {
    const profit = pf.sp - pf.cp;
    const { options, answer } = makeNumericOptions(pf.pct, [-5, 5, 10], '%');
    items.push({
      id: nextId('c5-prof-mcq'),
      classLevel: 'পঞ্চম শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term: pf.term,
      chapter: 'অধ্যায় ৯: শতকরা (লাভ ও ক্ষতি)',
      type: 'সঠিক উত্তর',
      subCategory: 'শতকরা লাভ',
      marks: 2,
      question: `একটি দ্রব্য ${bn(pf.cp)} টাকায় কিনে ${bn(pf.sp)} টাকায় বিক্রি করলে শতকরা কত লাভ হবে?`,
      options,
      answer,
    });
    items.push({
      id: nextId('c5-prof-broad'),
      classLevel: 'পঞ্চম শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term: pf.term,
      chapter: 'অধ্যায় ৯: শতকরা (লাভ-ক্ষতি)',
      type: 'রচনামূলক প্রশ্ন',
      subCategory: 'যোগ্যতাভিত্তিক শতকরা',
      marks: 8,
      question: `একজন দোকানদার ${bn(pf.cp)} টাকা দিয়ে একটি ব্যাগ কিনে ${bn(pf.sp)} টাকায় বিক্রি করলেন। (ক) তাঁর কত টাকা লাভ হলো? (খ) শতকরা কত টাকা লাভ হলো?`,
      answer: `(ক) লাভ = বিক্রয়মূল্য - ক্রয়মূল্য = ${bn(pf.sp)} - ${bn(pf.cp)} = ${bn(profit)} টাকা। (খ) শতকরা লাভ = (লাভ ÷ ক্রয়মূল্য) × ১০০ = (${bn(profit)} ÷ ${bn(pf.cp)}) × ১০০ = ${bn(pf.pct)}%।`,
    });
  });

  // ৫ম শ্রেণি: গড় থেকে অজানা সংখ্যা নির্ণয়
  const c5AvgMissing: { count: number; avg: number; known: number[]; term: Term }[] = [
    { count: 3, avg: 20, known: [18, 22], term: '২য় প্রান্তিক' },
    { count: 3, avg: 25, known: [20, 30], term: '২য় প্রান্তিক' },
    { count: 4, avg: 15, known: [12, 16, 18], term: '২য় প্রান্তিক' },
    { count: 4, avg: 30, known: [25, 35, 28], term: '৩য় প্রান্তিক' },
    { count: 5, avg: 40, known: [36, 44, 38, 42], term: '৩য় প্রান্তিক' },
    { count: 5, avg: 50, known: [45, 55, 48, 52], term: '৩য় প্রান্তিক' },
  ];
  c5AvgMissing.forEach((am) => {
    const total = am.count * am.avg;
    const knownSum = am.known.reduce((s, n) => s + n, 0);
    const missing = total - knownSum;
    const { options, answer } = makeNumericOptions(missing, [-4, 4, 8]);
    items.push({
      id: nextId('c5-avgmiss-mcq'),
      classLevel: 'পঞ্চম শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term: am.term,
      chapter: 'অধ্যায় ৮: গড়',
      type: 'সঠিক উত্তর',
      subCategory: 'গড় থেকে সংখ্যা নির্ণয়',
      marks: 2,
      question: `${bn(am.count)}টি সংখ্যার গড় ${bn(am.avg)}। এর মধ্যে ${bn(am.count - 1)}টি সংখ্যা ${am.known.map((x) => bn(x)).join(', ')} হলে অপর সংখ্যাটি কত?`,
      options,
      answer,
    });
    items.push({
      id: nextId('c5-avgmiss-sq'),
      classLevel: 'পঞ্চম শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term: am.term,
      chapter: 'অধ্যায় ৮: গড় সংক্রান্ত সমস্যা',
      type: 'সংক্ষিপ্ত প্রশ্ন',
      subCategory: 'গড়',
      marks: 4,
      question: `${bn(am.count)}টি সংখ্যার গড় ${bn(am.avg)} এবং প্রথম ${bn(am.count - 1)}টি সংখ্যার যোগফল ${bn(knownSum)}। শেষ সংখ্যাটি কত?`,
      answer: `${bn(am.count)}টি সংখ্যার মোট সমষ্টি = ${bn(am.count)} × ${bn(am.avg)} = ${bn(total)}। শেষ সংখ্যাটি = ${bn(total)} - ${bn(knownSum)} = ${bn(missing)}।`,
    });
  });

  // ৫ম শ্রেণি: এয়ার ও হেক্টর রূপান্তর + কাজ ও শ্রমিক (ব্যস্তানুপাতিক ঐকিক নিয়ম)
  const c5HectareAres: { ares: number; sqMeters: number }[] = [
    { ares: 2, sqMeters: 200 },
    { ares: 5, sqMeters: 500 },
    { ares: 12, sqMeters: 1200 },
    { ares: 25, sqMeters: 2500 },
    { ares: 40, sqMeters: 4000 },
  ];
  c5HectareAres.forEach((ha) => {
    const { options, answer } = makeNumericOptions(ha.sqMeters, [-100, 100, 300], ' বর্গমিটার');
    items.push({
      id: nextId('c5-are-mcq'),
      classLevel: 'পঞ্চম শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term: '৩য় প্রান্তিক',
      chapter: 'অধ্যায় ১১: পরিমাপ (এয়ার ও হেক্টর)',
      type: 'সঠিক উত্তর',
      subCategory: 'ক্ষেত্রফলের একক',
      marks: 2,
      question: `১ এয়ার = ১০০ বর্গমিটার হলে, ${bn(ha.ares)} এয়ার = কত বর্গমিটার?`,
      options,
      answer,
    });
  });

  const c5WorkDays: [number, number, number][] = [
    // [w1, d1, w2] -> totalManDays = w1 * d1, d2 = totalManDays / w2
    [4, 6, 8],
    [6, 10, 12],
    [8, 9, 12],
    [10, 12, 15],
    [12, 5, 10],
    [15, 8, 20],
  ];
  c5WorkDays.forEach(([w1, d1, w2], idx) => {
    const d2 = (w1 * d1) / w2;
    const term: Term = idx < 3 ? '১ম প্রান্তিক' : '৩য় প্রান্তিক';
    items.push({
      id: nextId('c5-work-broad'),
      classLevel: 'পঞ্চম শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'অধ্যায় ৩: চার প্রক্রিয়া ও ঐকিক নিয়ম',
      type: 'রচনামূলক প্রশ্ন',
      subCategory: 'কাজ ও সময়ের ঐকিক নিয়ম',
      marks: 8,
      question: `${bn(w1)} জন লোক একটি কাজ ${bn(d1)} দিনে করতে পারে। (ক) ১ জন লোক ওই কাজ কত দিনে করতে পারবে? (খ) ${bn(w2)} জন লোক কাজটি কত দিনে শেষ করতে পারবে?`,
      answer: `(ক) ১ জন লোকের সময় লাগবে = ${bn(w1)} × ${bn(d1)} = ${bn(w1 * d1)} দিন। (খ) ${bn(w2)} জন লোকের সময় লাগবে = ${bn(w1 * d1)} ÷ ${bn(w2)} = ${bn(d2)} দিন।`,
    });
  });

  return items;
}

export const QUESTION_BANK_EXPANDED_MATH_PART3: QuestionItem[] = buildExpandedMathPart3();
