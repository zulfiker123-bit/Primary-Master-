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
  const slot = Math.abs(correctNum) % 4;
  const arranged = [...wrongNums.slice(0, 3)];
  arranged.splice(slot, 0, correctNum);
  const formatted = arranged.map((val, idx) => `${labels[idx]} ${bn(val)}${suffix}`);
  return {
    options: formatted,
    answer: formatted[slot],
  };
}

function buildExpandedMathBank(): QuestionItem[] {
  const items: QuestionItem[] = [];
  let seq = 1;
  const nextId = (tag: string) => `qbx-math-${tag}-${seq++}`;

  // ==================== প্রথম শ্রেণি: প্রাথমিক গণিত ====================
  // ১) সংখ্যা, তুলনা ও স্থানীয় মান
  const c1AddPairs: [number, number][] = [
    [4, 3], [5, 4], [6, 2], [7, 3], [8, 5], [9, 6], [12, 7], [14, 5],
    [15, 13], [21, 16], [24, 15], [32, 17], [36, 23], [42, 16], [45, 24],
    [53, 25], [61, 18], [72, 26], [34, 45], [51, 38],
  ];
  c1AddPairs.forEach(([a, b], idx) => {
    const sum = a + b;
    const term: Term = idx < 7 ? '১ম প্রান্তিক' : idx < 14 ? '২য় প্রান্তিক' : '৩য় প্রান্তিক';
    const { options, answer } = makeNumericOptions(sum, [-2, 1, 3]);
    items.push({
      id: nextId('c1-add-mcq'),
      classLevel: 'প্রথম শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: idx < 10 ? 'অধ্যায় ৩–৭: সংখ্যা ও যোগের ধারণা (১–১০/২০)' : 'অধ্যায় ১১–১৩: বড় সংখ্যার যোগ (১–১০০)',
      type: 'সঠিক উত্তর',
      subCategory: 'যোগ অঙ্ক',
      marks: 2,
      question: `${bn(a)} + ${bn(b)} = কত?`,
      options,
      answer,
    });
    items.push({
      id: nextId('c1-add-wp'),
      classLevel: 'প্রথম শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'কথার অঙ্ক (যোগ)',
      type: 'সংক্ষিপ্ত প্রশ্ন',
      subCategory: 'কথার অঙ্ক',
      marks: 4,
      question: `রাজুর কাছে ${bn(a)}টি মারবেল ছিল। তার বোন তাকে আরও ${bn(b)}টি মারবেল দিল। এখন রাজুর কাছে মোট কয়টি মারবেল হলো?`,
      answer: `রাজুর কাছে ছিল = ${bn(a)}টি, বোন দিল = ${bn(b)}টি। মোট মারবেল = ${bn(a)} + ${bn(b)} = ${bn(sum)}টি।`,
    });
  });

  const c1SubPairs: [number, number][] = [
    [9, 4], [10, 3], [12, 5], [15, 7], [18, 9], [20, 8], [27, 13], [35, 12],
    [48, 25], [56, 24], [69, 34], [75, 41], [86, 32], [95, 43],
  ];
  c1SubPairs.forEach(([a, b], idx) => {
    const diff = a - b;
    const term: Term = idx < 5 ? '১ম প্রান্তিক' : idx < 10 ? '২য় প্রান্তিক' : '৩য় প্রান্তিক';
    const { options, answer } = makeNumericOptions(diff, [-1, 2, 4]);
    items.push({
      id: nextId('c1-sub-mcq'),
      classLevel: 'প্রথম শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'বিয়োগের ধারণা ও কথার অঙ্ক',
      type: 'সঠিক উত্তর',
      subCategory: 'বিয়োগ অঙ্ক',
      marks: 2,
      question: `${bn(a)} - ${bn(b)} = কত?`,
      options,
      answer,
    });
    items.push({
      id: nextId('c1-sub-wp'),
      classLevel: 'প্রথম শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'বিয়োগের ধারণা ও কথার অঙ্ক',
      type: 'সংক্ষিপ্ত প্রশ্ন',
      subCategory: 'কথার অঙ্ক',
      marks: 4,
      question: `একটি গাছে ${bn(a)}টি পাখি বসে ছিল। সেখান থেকে ${bn(b)}টি পাখি উড়ে গেল। গাছে আর কয়টি পাখি রইল?`,
      answer: `গাছে ছিল = ${bn(a)}টি, উড়ে গেল = ${bn(b)}টি। বাকি রইল = ${bn(a)} - ${bn(b)} = ${bn(diff)}টি পাখি।`,
    });
  });

  const c1PlaceValues = [24, 37, 45, 58, 63, 79, 82, 91];
  c1PlaceValues.forEach((num, idx) => {
    const tens = Math.floor(num / 10);
    const ones = num % 10;
    const term: Term = idx < 4 ? '২য় প্রান্তিক' : '৩য় প্রান্তিক';
    items.push({
      id: nextId('c1-pv'),
      classLevel: 'প্রথম শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'দশক ও একক (স্থানীয় মান)',
      type: 'শূন্যস্থান পূরণ',
      subCategory: 'স্থানীয় মান',
      marks: 2,
      question: `${bn(num)} সংখ্যাটিতে ________টি দশক ও ________টি একক আছে।`,
      answer: `${bn(tens)}, ${bn(ones)}`,
    });
  });

  // ==================== দ্বিতীয় শ্রেণি: প্রাথমিক গণিত ====================
  // ১) হাতে রেখে যোগ ও বিয়োগ
  const c2CarryPairs: [number, number][] = [
    [28, 37], [36, 48], [47, 29], [58, 35], [64, 28], [75, 19], [148, 127],
    [239, 145], [367, 258], [456, 379], [528, 294], [635, 187],
  ];
  c2CarryPairs.forEach(([a, b], idx) => {
    const sum = a + b;
    const term: Term = idx < 6 ? '১ম প্রান্তিক' : '২য় প্রান্তিক';
    const { options, answer } = makeNumericOptions(sum, [-10, 2, 10]);
    items.push({
      id: nextId('c2-add-mcq'),
      classLevel: 'দ্বিতীয় শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'অধ্যায় ২: হাতে রেখে যোগ',
      type: 'সঠিক উত্তর',
      subCategory: 'যোগ',
      marks: 2,
      question: `হাতে রেখে যোগ করো: ${bn(a)} + ${bn(b)} = কত?`,
      options,
      answer,
    });
    items.push({
      id: nextId('c2-add-wp'),
      classLevel: 'দ্বিতীয় শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'অধ্যায় ২: হাতে রেখে যোগ',
      type: 'রচনামূলক প্রশ্ন',
      subCategory: 'কথার অঙ্ক',
      marks: 5,
      question: `একটি বিদ্যালয়ে ${bn(a)} জন ছেলে এবং ${bn(b)} জন মেয়ে পড়াশোনা করে। ওই বিদ্যালয়ে মোট কতজন শিক্ষার্থী আছে?`,
      answer: `ছেলে শিক্ষার্থী = ${bn(a)} জন, মেয়ে শিক্ষার্থী = ${bn(b)} জন। মোট শিক্ষার্থী = ${bn(a)} + ${bn(b)} = ${bn(sum)} জন।`,
    });
  });

  // ২) নামতা, গুণ ও ভাগ (১–১০)
  const c2MultPairs: [number, number][] = [
    [3, 4], [4, 6], [5, 7], [6, 8], [7, 6], [8, 5], [9, 4], [7, 8],
    [8, 9], [6, 9], [9, 7], [10, 8], [4, 9], [5, 9],
  ];
  c2MultPairs.forEach(([a, b], idx) => {
    const prod = a * b;
    const term: Term = idx < 7 ? '২য় প্রান্তিক' : '৩য় প্রান্তিক';
    const { options, answer } = makeNumericOptions(prod, [-a, b, a]);
    items.push({
      id: nextId('c2-mul-mcq'),
      classLevel: 'দ্বিতীয় শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'অধ্যায় ৫–৬: নামতা (১–১০) ও গুণ',
      type: 'সঠিক উত্তর',
      subCategory: 'গুণ',
      marks: 2,
      question: `${bn(a)} × ${bn(b)} = কত?`,
      options,
      answer,
    });
    items.push({
      id: nextId('c2-div-fill'),
      classLevel: 'দ্বিতীয় শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'অধ্যায় ৬: ভাগ ও নামতার সম্পর্ক',
      type: 'শূন্যস্থান পূরণ',
      subCategory: 'ভাগ',
      marks: 2,
      question: `${bn(prod)} ÷ ${bn(a)} = ________।`,
      answer: bn(b),
    });
    items.push({
      id: nextId('c2-mul-wp'),
      classLevel: 'দ্বিতীয় শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'গুণ ও ভাগের কথার অঙ্ক',
      type: 'সংক্ষিপ্ত প্রশ্ন',
      subCategory: 'কথার অঙ্ক',
      marks: 4,
      question: `একটি প্যাকেটে ${bn(a)}টি বিস্কুট থাকলে, এরূপ ${bn(b)}টি প্যাকেটে মোট কয়টি বিস্কুট থাকবে?`,
      answer: `১টি প্যাকেটে বিস্কুট = ${bn(a)}টি। অতএব ${bn(b)}টি প্যাকেটে বিস্কুট = ${bn(a)} × ${bn(b)} = ${bn(prod)}টি।`,
    });
  });

  // ==================== তৃতীয় শ্রেণি: প্রাথমিক গণিত ====================
  // ১) ৪ অঙ্কের সংখ্যা, গুণ ও ভাগ
  const c3Ops: [number, number][] = [
    [24, 6], [35, 8], [46, 7], [58, 9], [72, 12], [85, 14], [125, 8], [240, 6],
    [136, 5], [312, 9], [420, 7], [144, 12], [225, 15], [360, 18],
  ];
  c3Ops.forEach(([a, b], idx) => {
    const prod = a * b;
    const term: Term = idx < 5 ? '১ম প্রান্তিক' : idx < 10 ? '২য় প্রান্তিক' : '৩য় প্রান্তিক';
    const { options, answer } = makeNumericOptions(prod, [-12, 10, 24]);
    items.push({
      id: nextId('c3-mul-mcq'),
      classLevel: 'তৃতীয় শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'অধ্যায় ৪–৫: গুণ ও ভাগ',
      type: 'সঠিক উত্তর',
      subCategory: 'গুণ',
      marks: 2,
      question: `${bn(a)} × ${bn(b)} এর গুণফল কত?`,
      options,
      answer,
    });
    items.push({
      id: nextId('c3-div-sq'),
      classLevel: 'তৃতীয় শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'অধ্যায় ৫: ভাগের কথার অঙ্ক',
      type: 'রচনামূলক প্রশ্ন',
      subCategory: 'যোগ্যতাভিত্তিক',
      marks: 6,
      question: `একটি ঝুড়িতে ${bn(prod)}টি আম আছে। যদি ${bn(b)}টি বাক্সে আমগুলো সমানভাবে ভাগ করে রাখা হয়, তবে প্রতিটি বাক্সে কয়টি করে আম থাকবে?`,
      answer: `মোট আম = ${bn(prod)}টি, বাক্স সংখ্যা = ${bn(b)}টি। প্রতিটি বাক্সে আম = ${bn(prod)} ÷ ${bn(b)} = ${bn(a)}টি।`,
    });
  });

  // ২) তৃতীয় শ্রেণি: পরিমাপ ও সময় রূপান্তর
  const c3Measures: { q: string; ans: number; unit: string; offsets: number[]; chapter: string; term: Term }[] = [
    { q: `${bn(5)} মিটারকে সেন্টিমিটারে প্রকাশ করলে কত হবে?`, ans: 500, unit: ' সেমি', offsets: [-450, -50, 500], chapter: 'অধ্যায় ৯: পরিমাপ (দৈর্ঘ্য)', term: '২য় প্রান্তিক' },
    { q: `${bn(7)} কেজি = কত গ্রাম?`, ans: 7000, unit: ' গ্রাম', offsets: [-6300, -700, 700], chapter: 'অধ্যায় ৯: পরিমাপ (ওজন)', term: '২য় প্রান্তিক' },
    { q: `${bn(3)} ঘণ্টা ${bn(25)} মিনিট = মোট কত মিনিট?`, ans: 205, unit: ' মিনিট', offsets: [-25, 15, 45], chapter: 'অধ্যায় ৯: সময়ের হিসাব', term: '২য় প্রান্তিক' },
    { q: `${bn(4)} সপ্তাহ = কত দিন?`, ans: 28, unit: ' দিন', offsets: [-4, 2, 7], chapter: 'অধ্যায় ৯: সময়ের হিসাব', term: '২য় প্রান্তিক' },
    { q: `${bn(8)} টাকা ${bn(50)} পয়সা = কত পয়সা?`, ans: 850, unit: ' পয়সা', offsets: [-800, 50, -50], chapter: 'অধ্যায় ৭: বাংলাদেশি মুদ্রা', term: '২য় প্রান্তিক' },
    { q: `${bn(12)} মিটার ${bn(40)} সেমি = কত সেমি?`, ans: 1240, unit: ' সেমি', offsets: [-1000, -40, 100], chapter: 'অধ্যায় ৯: পরিমাপ (দৈর্ঘ্য)', term: '৩য় প্রান্তিক' },
    { q: `${bn(4)} লিটার = কত মিলিলিটার?`, ans: 4000, unit: ' মিলি', offsets: [-3600, -400, 400], chapter: 'অধ্যায় ৯: তরল পদার্থের আয়তন', term: '৩য় প্রান্তিক' },
    { q: `${bn(6)} মিনিট ${bn(15)} সেকেন্ড = মোট কত সেকেন্ড?`, ans: 375, unit: ' সেকেন্ড', offsets: [-15, 25, -60], chapter: 'অধ্যায় ৯: সময়ের হিসাব', term: '৩য় প্রান্তিক' },
  ];
  c3Measures.forEach((m) => {
    const { options, answer } = makeNumericOptions(m.ans, m.offsets, m.unit);
    items.push({
      id: nextId('c3-meas-mcq'),
      classLevel: 'তৃতীয় শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term: m.term,
      chapter: m.chapter,
      type: 'সঠিক উত্তর',
      subCategory: 'পরিমাপ ও সময়',
      marks: 2,
      question: m.q,
      options,
      answer,
    });
    items.push({
      id: nextId('c3-meas-fill'),
      classLevel: 'তৃতীয় শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term: m.term,
      chapter: m.chapter,
      type: 'শূন্যস্থান পূরণ',
      subCategory: 'পরিমাপ ও সময়',
      marks: 2,
      question: `${m.q.replace('কত হবে?', 'হয় ________।').replace('= কত', '= ________')}`,
      answer: `${bn(m.ans)}${m.unit}`,
    });
  });

  // ==================== চতুর্থ শ্রেণি: প্রাথমিক গণিত ====================
  // ১) ল.সা.গু ও গ.সা.গু + গুণনীয়ক
  const c4LcmGcd: [number, number, number, number][] = [
    // [a, b, gcd, lcm]
    [8, 12, 4, 24],
    [12, 18, 6, 36],
    [15, 20, 5, 60],
    [16, 24, 8, 48],
    [18, 27, 9, 54],
    [14, 21, 7, 42],
    [20, 30, 10, 60],
    [24, 36, 12, 72],
    [9, 15, 3, 45],
    [10, 25, 5, 50],
  ];
  c4LcmGcd.forEach(([a, b, gcd, lcm], idx) => {
    const term: Term = idx < 5 ? '২য় প্রান্তিক' : '৩য় প্রান্তিক';
    const gcdOpt = makeNumericOptions(gcd, [-1, 2, 4]);
    items.push({
      id: nextId('c4-gcd-mcq'),
      classLevel: 'চতুর্থ শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'অধ্যায় ৭: গুণিতক ও গুণনীয়ক (গ.সা.গু ও ল.সা.গু)',
      type: 'সঠিক উত্তর',
      subCategory: 'গ.সা.গু',
      marks: 2,
      question: `${bn(a)} এবং ${bn(b)}-এর গ.সা.গু (গরিষ্ঠ সাধারণ গুণনীয়ক) কত?`,
      options: gcdOpt.options,
      answer: gcdOpt.answer,
    });
    const lcmOpt = makeNumericOptions(lcm, [-6, 6, 12]);
    items.push({
      id: nextId('c4-lcm-mcq'),
      classLevel: 'চতুর্থ শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'অধ্যায় ৭: গুণিতক ও গুণনীয়ক (গ.সা.গু ও ল.সা.গু)',
      type: 'সঠিক উত্তর',
      subCategory: 'ল.সা.গু',
      marks: 2,
      question: `${bn(a)} এবং ${bn(b)}-এর ল.সা.গু (লঘিষ্ঠ সাধারণ গুণিতক) কত?`,
      options: lcmOpt.options,
      answer: lcmOpt.answer,
    });
    items.push({
      id: nextId('c4-lcm-sq'),
      classLevel: 'চতুর্থ শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'অধ্যায় ৭: গুণিতক ও গুণনীয়ক',
      type: 'সংক্ষিপ্ত প্রশ্ন',
      subCategory: 'গ.সা.গু ও ল.সা.গু',
      marks: 4,
      question: `${bn(a)} ও ${bn(b)} এর মৌলিক গুণনীয়কের সাহায্যে গ.সা.গু এবং ল.সা.গু নির্ণয় করো।`,
      answer: `${bn(a)} ও ${bn(b)}-এর গ.সা.গু = ${bn(gcd)} এবং ল.সা.গু = ${bn(lcm)}।`,
    });
  });

  // ২) চতুর্থ শ্রেণি: আয়ত ও বর্গের পরিসীমা ও ক্ষেত্রফল
  const c4Rects: [number, number][] = [
    [12, 8], [15, 10], [20, 12], [18, 9], [25, 14], [30, 16], [14, 7], [22, 11],
  ];
  c4Rects.forEach(([l, w], idx) => {
    const area = l * w;
    const perim = 2 * (l + w);
    const term: Term = idx < 4 ? '২য় প্রান্তিক' : '৩য় প্রান্তিক';
    const areaOpt = makeNumericOptions(area, [-10, 8, 20], ' বর্গমিটার');
    items.push({
      id: nextId('c4-area-mcq'),
      classLevel: 'চতুর্থ শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'অধ্যায় ১০: পরিমাপ ও ক্ষেত্রফল',
      type: 'সঠিক উত্তর',
      subCategory: 'ক্ষেত্রফল',
      marks: 2,
      question: `একটি আয়তাকার বাগানের দৈর্ঘ্য ${bn(l)} মিটার এবং প্রস্থ ${bn(w)} মিটার হলে, বাগানটির ক্ষেত্রফল কত?`,
      options: areaOpt.options,
      answer: areaOpt.answer,
    });
    items.push({
      id: nextId('c4-rect-broad'),
      classLevel: 'চতুর্থ শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'অধ্যায় ১০: পরিমাপ ও ক্ষেত্রফল',
      type: 'রচনামূলক প্রশ্ন',
      subCategory: 'যোগ্যতাভিত্তিক জ্যামিতি ও পরিমাপ',
      marks: 8,
      question: `একটি আয়তাকার খেলার মাঠের দৈর্ঘ্য ${bn(l)} মিটার এবং প্রস্থ ${bn(w)} মিটার। (ক) মাঠটির পরিসীমা নির্ণয় করো। (খ) মাঠটির ক্ষেত্রফল কত বর্গমিটার?`,
      answer: `(ক) পরিসীমা = ২ × (দৈর্ঘ্য + প্রস্থ) = ২ × (${bn(l)} + ${bn(w)}) = ${bn(perim)} মিটার। (খ) ক্ষেত্রফল = দৈর্ঘ্য × প্রস্থ = ${bn(l)} × ${bn(w)} = ${bn(area)} বর্গমিটার।`,
    });
  });

  // ৩) চতুর্থ শ্রেণি: ভগ্নাংশ ও দশমিকের যোগ-বিয়োগ
  const c4Fractions: { aNum: number; bNum: number; den: number; term: Term }[] = [
    { aNum: 2, bNum: 3, den: 7, term: '২য় প্রান্তিক' },
    { aNum: 1, bNum: 4, den: 9, term: '২য় প্রান্তিক' },
    { aNum: 3, bNum: 2, den: 8, term: '২য় প্রান্তিক' },
    { aNum: 4, bNum: 3, den: 11, term: '৩য় প্রান্তিক' },
    { aNum: 5, bNum: 2, den: 12, term: '৩য় প্রান্তিক' },
    { aNum: 3, bNum: 4, den: 10, term: '৩য় প্রান্তিক' },
  ];
  c4Fractions.forEach((f) => {
    const sumNum = f.aNum + f.bNum;
    const diffNum = Math.abs(f.aNum - f.bNum);
    items.push({
      id: nextId('c4-frac-add'),
      classLevel: 'চতুর্থ শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term: f.term,
      chapter: 'অধ্যায় ৮: সাধারণ ভগ্নাংশ',
      type: 'সংক্ষিপ্ত প্রশ্ন',
      subCategory: 'ভগ্নাংশের যোগ',
      marks: 4,
      question: `যোগ করো: ${bn(f.aNum)}/${bn(f.den)} + ${bn(f.bNum)}/${bn(f.den)}`,
      answer: `হর একই (${bn(f.den)}) হওয়ায় লবগুলো যোগ করি: (${bn(f.aNum)} + ${bn(f.bNum)}) / ${bn(f.den)} = ${bn(sumNum)}/${bn(f.den)}।`,
    });
    if (f.aNum > f.bNum) {
      items.push({
        id: nextId('c4-frac-sub'),
        classLevel: 'চতুর্থ শ্রেণি',
        subject: 'প্রাথমিক গণিত',
        term: f.term,
        chapter: 'অধ্যায় ৮: সাধারণ ভগ্নাংশ',
        type: 'শূন্যস্থান পূরণ',
        subCategory: 'ভগ্নাংশের বিয়োগ',
        marks: 2,
        question: `${bn(f.aNum)}/${bn(f.den)} - ${bn(f.bNum)}/${bn(f.den)} = ________।`,
        answer: `${bn(diffNum)}/${bn(f.den)}`,
      });
    }
  });

  // ==================== পঞ্চম শ্রেণি: প্রাথমিক গণিত ====================
  // ১) ঐকিক নিয়ম ও চার প্রক্রিয়া
  const c5Unitary: { unitItem: string; qty1: number; price1: number; qty2: number; term: Term }[] = [
    { unitItem: 'খাতা', qty1: 5, price1: 150, qty2: 12, term: '১ম প্রান্তিক' },
    { unitItem: 'কলম', qty1: 8, price1: 96, qty2: 15, term: '১ম প্রান্তিক' },
    { unitItem: 'পেনসিল', qty1: 6, price1: 72, qty2: 20, term: '১ম প্রান্তিক' },
    { unitItem: 'আপেল', qty1: 4, price1: 120, qty2: 9, term: '১ম প্রান্তিক' },
    { unitItem: 'কেজি চাল', qty1: 7, price1: 490, qty2: 12, term: '১ম প্রান্তিক' },
    { unitItem: 'বই', qty1: 6, price1: 540, qty2: 11, term: '২য় প্রান্তিক' },
    { unitItem: 'ডিম', qty1: 12, price1: 144, qty2: 25, term: '২য় প্রান্তিক' },
    { unitItem: 'টি-শার্ট', qty1: 5, price1: 1250, qty2: 8, term: '৩য় প্রান্তিক' },
  ];
  c5Unitary.forEach((u) => {
    const unitPrice = u.price1 / u.qty1;
    const total2 = unitPrice * u.qty2;
    const { options, answer } = makeNumericOptions(total2, [-unitPrice, unitPrice, unitPrice * 2], ' টাকা');
    items.push({
      id: nextId('c5-uni-mcq'),
      classLevel: 'পঞ্চম শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term: u.term,
      chapter: 'অধ্যায় ৩: চার প্রক্রিয়া ও ঐকিক নিয়ম',
      type: 'সঠিক উত্তর',
      subCategory: 'ঐকিক নিয়ম',
      marks: 2,
      question: `${bn(u.qty1)}টি ${u.unitItem} এর দাম ${bn(u.price1)} টাকা হলে, ${bn(u.qty2)}টি ${u.unitItem} এর দাম কত টাকা?`,
      options,
      answer,
    });
    items.push({
      id: nextId('c5-uni-broad'),
      classLevel: 'পঞ্চম শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term: u.term,
      chapter: 'অধ্যায় ৩: চার প্রক্রিয়া ও ঐকিক নিয়ম',
      type: 'রচনামূলক প্রশ্ন',
      subCategory: 'যোগ্যতাভিত্তিক ঐকিক নিয়ম',
      marks: 8,
      question: `${bn(u.qty1)}টি ${u.unitItem} এর দাম ${bn(u.price1)} টাকা। (ক) ১টি ${u.unitItem} এর দাম কত? (খ) ${bn(u.qty2)}টি ${u.unitItem} কিনতে কত টাকা লাগবে?`,
      answer: `(ক) ১টি ${u.unitItem} এর দাম = ${bn(u.price1)} ÷ ${bn(u.qty1)} = ${bn(unitPrice)} টাকা। (খ) ${bn(u.qty2)}টি ${u.unitItem} এর দাম = ${bn(unitPrice)} × ${bn(u.qty2)} = ${bn(total2)} টাকা।`,
    });
  });

  // ২) পঞ্চম শ্রেণি: গড় (Average) নির্ণয়
  const c5Averages: { nums: number[]; label: string; term: Term }[] = [
    { nums: [12, 16, 20], label: '৩টি সংখ্যার', term: '২য় প্রান্তিক' },
    { nums: [15, 25, 30, 10], label: '৪ জন শিক্ষার্থীর প্রাপ্ত নম্বরের', term: '২য় প্রান্তিক' },
    { nums: [22, 28, 34, 36], label: '৪ দিনের বৃষ্টির পরিমাণের', term: '২য় প্রান্তিক' },
    { nums: [40, 50, 60, 45, 55], label: '৫টি বইয়ের মূল্যের', term: '২য় প্রান্তিক' },
    { nums: [18, 24, 30, 20, 28], label: '৫টি ঝুড়ির আমের সংখ্যার', term: '২য় প্রান্তিক' },
    { nums: [64, 72, 80, 68, 76], label: '৫ জন ছাত্রের ওজনের', term: '৩য় প্রান্তিক' },
    { nums: [100, 120, 140, 160], label: '৪ মাসের সঞ্চয়ের', term: '৩য় প্রান্তিক' },
    { nums: [75, 85, 90, 70], label: '৪টি বিষয়ের নম্বরের', term: '৩য় প্রান্তিক' },
  ];
  c5Averages.forEach((av) => {
    const sum = av.nums.reduce((s, n) => s + n, 0);
    const avg = sum / av.nums.length;
    const { options, answer } = makeNumericOptions(avg, [-3, 2, 5]);
    items.push({
      id: nextId('c5-avg-mcq'),
      classLevel: 'পঞ্চম শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term: av.term,
      chapter: 'অধ্যায় ৮: গড়',
      type: 'সঠিক উত্তর',
      subCategory: 'গড়',
      marks: 2,
      question: `${av.nums.map((n) => bn(n)).join(', ')} — এই সংখ্যাগুলোর গড় কত?`,
      options,
      answer,
    });
    items.push({
      id: nextId('c5-avg-broad'),
      classLevel: 'পঞ্চম শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term: av.term,
      chapter: 'অধ্যায় ৮: গড়',
      type: 'রচনামূলক প্রশ্ন',
      subCategory: 'যোগ্যতাভিত্তিক গড়',
      marks: 8,
      question: `${av.label} মান যথাক্রমে ${av.nums.map((n) => bn(n)).join(', ')}। (ক) রাশিগুলোর যোগফল নির্ণয় করো। (খ) এদের গড় কত?`,
      answer: `(ক) যোগফল = ${av.nums.map((n) => bn(n)).join(' + ')} = ${bn(sum)}। (খ) গড় = রাশিগুলোর যোগফল ÷ রাশির সংখ্যা = ${bn(sum)} ÷ ${bn(av.nums.length)} = ${bn(avg)}।`,
    });
  });

  // ৩) পঞ্চম শ্রেণি: শতকরা, লাভ-ক্ষতি ও সরল মুনাফা
  const c5Percent: { base: number; pct: number; term: Term }[] = [
    { base: 200, pct: 15, term: '২য় প্রান্তিক' },
    { base: 500, pct: 12, term: '২য় প্রান্তিক' },
    { base: 800, pct: 25, term: '২য় প্রান্তিক' },
    { base: 1200, pct: 10, term: '২য় প্রান্তিক' },
    { base: 1500, pct: 20, term: '২য় প্রান্তিক' },
    { base: 2000, pct: 8, term: '৩য় প্রান্তিক' },
    { base: 2500, pct: 16, term: '৩য় প্রান্তিক' },
    { base: 4000, pct: 5, term: '৩য় প্রান্তিক' },
  ];
  c5Percent.forEach((p) => {
    const val = (p.base * p.pct) / 100;
    const { options, answer } = makeNumericOptions(val, [-10, 15, 25], ' টাকা');
    items.push({
      id: nextId('c5-pct-mcq'),
      classLevel: 'পঞ্চম শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term: p.term,
      chapter: 'অধ্যায় ৯: শতকরা ও সরল মুনাফা',
      type: 'সঠিক উত্তর',
      subCategory: 'শতকরা',
      marks: 2,
      question: `${bn(p.base)} টাকার ${bn(p.pct)}% = কত টাকা?`,
      options,
      answer,
    });
    const finalAmt = p.base + val;
    items.push({
      id: nextId('c5-int-broad'),
      classLevel: 'পঞ্চম শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term: p.term,
      chapter: 'অধ্যায় ৯: শতকরা (সরল মুনাফা ও লাভ-ক্ষতি)',
      type: 'রচনামূলক প্রশ্ন',
      subCategory: 'যোগ্যতাভিত্তিক শতকরা',
      marks: 8,
      question: `একজন ব্যবসায়ী ${bn(p.base)} টাকায় একটি পণ্য কিনে ${bn(p.pct)}% লাভে বিক্রি করলেন। (ক) তিনি কত টাকা লাভ করলেন? (খ) পণ্যটির বিক্রয়মূল্য কত?`,
      answer: `(ক) লাভ = ${bn(p.base)} টাকার ${bn(p.pct)}% = (${bn(p.base)} × ${bn(p.pct)}) / ১০০ = ${bn(val)} টাকা। (খ) বিক্রয়মূল্য = ক্রয়মূল্য + লাভ = ${bn(p.base)} + ${bn(val)} = ${bn(finalAmt)} টাকা।`,
    });
  });

  // ৪) পঞ্চম শ্রেণি: বৃত্ত, চতুর্ভুজ, ক্ষেত্রফল ও সময়
  const c5Circles = [4, 5, 6, 7, 8, 9, 10, 12];
  c5Circles.forEach((r, idx) => {
    const d = r * 2;
    const term: Term = idx < 4 ? '২য় প্রান্তিক' : '৩য় প্রান্তিক';
    const { options, answer } = makeNumericOptions(d, [-2, 4, 6], ' সেমি');
    items.push({
      id: nextId('c5-cir-mcq'),
      classLevel: 'পঞ্চম শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'অধ্যায় ১০: জ্যামিতি (বৃত্ত ও চতুর্ভুজ)',
      type: 'সঠিক উত্তর',
      subCategory: 'বৃত্ত',
      marks: 2,
      question: `কোনো বৃত্তের ব্যাসার্ধ ${bn(r)} সেমি হলে, বৃত্তটির ব্যাস কত সেমি?`,
      options,
      answer,
    });
  });

  const c5Triangles: [number, number][] = [
    [10, 6], [12, 8], [16, 9], [14, 10], [20, 12], [18, 7],
  ];
  c5Triangles.forEach(([b, h], idx) => {
    const area = (b * h) / 2;
    const term: Term = idx < 3 ? '২য় প্রান্তিক' : '৩য় প্রান্তিক';
    const { options, answer } = makeNumericOptions(area, [-6, 6, b], ' বর্গসেমি');
    items.push({
      id: nextId('c5-tri-mcq'),
      classLevel: 'পঞ্চম শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'অধ্যায় ১১: পরিমাপ ও ত্রিভুজের ক্ষেত্রফল',
      type: 'সঠিক উত্তর',
      subCategory: 'ত্রিভুজ ক্ষেত্রফল',
      marks: 2,
      question: `একটি ত্রিভুজের ভূমি ${bn(b)} সেমি এবং উচ্চতা ${bn(h)} সেমি হলে, ক্ষেত্রফল কত?`,
      options,
      answer,
    });
    items.push({
      id: nextId('c5-tri-sq'),
      classLevel: 'পঞ্চম শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'অধ্যায় ১১: পরিমাপ ও ক্ষেত্রফল',
      type: 'সংক্ষিপ্ত প্রশ্ন',
      subCategory: 'ক্ষেত্রফল নির্ণয়',
      marks: 4,
      question: `একটি ত্রিভুজক্ষেত্রের ভূমি ${bn(b)} সেমি ও উচ্চতা ${bn(h)} সেমি। ত্রিভুজটির ক্ষেত্রফল নির্ণয় করো।`,
      answer: `ত্রিভুজের ক্ষেত্রফল = (ভূমি × উচ্চতা) ÷ ২ = (${bn(b)} × ${bn(h)}) ÷ ২ = ${bn(b * h)} ÷ ২ = ${bn(area)} বর্গসেমি।`,
    });
  });

  // ৫) পঞ্চম শ্রেণি: খোলা বাক্য, অধিবর্ষ, জ্যামিতি ও দশমিকের গুরুত্বপূর্ণ সূত্রসমূহ
  const curatedMathFacts: Omit<QuestionItem, 'id'>[] = [
    {
      classLevel: 'দ্বিতীয় শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term: '১ম প্রান্তিক',
      chapter: 'সংখ্যা, জোড় ও বিজোড়',
      type: 'সঠিক উত্তর',
      subCategory: 'সংখ্যা ধারণা',
      marks: 2,
      question: 'নিচের কোন সংখ্যাটি জোড় সংখ্যা?',
      options: ['ক) ২৩', 'খ) ৪৭', 'গ) ৫৮', 'ঘ) ৭১'],
      answer: 'গ) ৫৮',
    },
    {
      classLevel: 'দ্বিতীয় শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term: '৩য় প্রান্তিক',
      chapter: 'ভগ্নাংশ ও পরিমাপ',
      type: 'সঠিক উত্তর',
      subCategory: 'প্রাথমিক ভগ্নাংশ',
      marks: 2,
      question: 'একটি রুটিকে সমান ২ ভাগ করলে প্রতিটি ভাগকে কী বলে?',
      options: ['ক) এক-তৃতীয়াংশ', 'খ) অর্ধেক (১/২)', 'গ) এক-চতুর্থাংশ', 'ঘ) পূর্ণ রুটি'],
      answer: 'খ) অর্ধেক (১/২)',
    },
    {
      classLevel: 'তৃতীয় শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term: '৩য় প্রান্তিক',
      chapter: 'অধ্যায় ১০: জ্যামিতি',
      type: 'সংক্ষিপ্ত প্রশ্ন',
      subCategory: 'জ্যামিতিক সংজ্ঞা',
      marks: 4,
      question: 'সমকোণ, সূক্ষ্মকোণ ও স্থূলকোণ কাকে বলে?',
      answer: '৯০° পরিমাপের কোণকে সমকোণ, ৯০°-এর চেয়ে ছোট কোণকে সূক্ষ্মকোণ এবং ৯০°-এর চেয়ে বড় কিন্তু ১৮০°-এর ছোট কোণকে স্থূলকোণ বলে।',
    },
    {
      classLevel: 'চতুর্থ শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term: '১ম প্রান্তিক',
      chapter: 'অধ্যায় ৪: গাণিতিক প্রতীক',
      type: 'সংক্ষিপ্ত প্রশ্ন',
      subCategory: 'গাণিতিক প্রতীক',
      marks: 4,
      question: 'খালি ঘরে সঠিক সম্পর্ক প্রতীক (<, >, =) বসাও: (ক) ৪৫ + ২৫ [ ] ৮০ - ১৫  (খ) ৬ × ৮ [ ] ৫০।',
      answer: '(ক) ৭০ > ৬৫, তাই > বসবে। (খ) ৪৮ < ৫০, তাই < বসবে।',
    },
    {
      classLevel: 'চতুর্থ শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term: '৩য় প্রান্তিক',
      chapter: 'অধ্যায় ১৩: রেখা ও কোণ / ত্রিভুজ',
      type: 'সংক্ষিপ্ত প্রশ্ন',
      subCategory: 'ত্রিভুজ শ্রেণিবিভাগ',
      marks: 4,
      question: 'বাহুভেদে ত্রিভুজ কত প্রকার ও কী কী?',
      answer: 'বাহুভেদে ত্রিভুজ ৩ প্রকার: ১) সমবাহু ত্রিভুজ, ২) সমদ্বিবাহু ত্রিভুজ এবং ৩) বিষমবাহু ত্রিভুজ।',
    },
    {
      classLevel: 'পঞ্চম শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term: '১ম প্রান্তিক',
      chapter: 'অধ্যায় ৪: গাণিতিক প্রতীক ও খোলা বাক্য',
      type: 'সংক্ষিপ্ত প্রশ্ন',
      subCategory: 'খোলা বাক্য',
      marks: 4,
      question: 'ক-এর কোন মানের জন্য খোলা বাক্যটি সত্য হবে: (ক + ৯) × ৩ = ৪২?',
      answer: 'ক + ৯ = ৪২ ÷ ৩ = ১৪, অতএব ক = ১৪ - ৯ = ৫।',
    },
    {
      classLevel: 'পঞ্চম শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term: '২য় প্রান্তিক',
      chapter: 'অধ্যায় ৭: দশমিক ভগ্নাংশ',
      type: 'সঠিক উত্তর',
      subCategory: 'দশমিক গুণ',
      marks: 2,
      question: '০.২ × ০.৩ = কত?',
      options: ['ক) ০.৬', 'খ) ০.০৬', 'গ) ০.০০৬', 'ঘ) ৬.০'],
      answer: 'খ) ০.০৬',
    },
    {
      classLevel: 'পঞ্চম শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term: '৩য় প্রান্তিক',
      chapter: 'অধ্যায় ১০: জ্যামিতি (সামান্তরিক ও রম্বস)',
      type: 'রচনামূলক প্রশ্ন',
      subCategory: 'জ্যামিতিক বৈশিষ্ট্য',
      marks: 6,
      question: 'সামান্তরিক ও রম্বসের ৩টি করে প্রধান বৈশিষ্ট্য লেখো।',
      answer: 'সামান্তরিক: ১) বিপরীত বাহুগুলো পরস্পর সমান ও সমান্তরাল, ২) বিপরীত কোণগুলো সমান, ৩) কর্ণদ্বয় পরস্পরকে সমদ্বিখণ্ডিত করে। রম্বস: ১) চারটি বাহুই সমান, ২) বিপরীত কোণগুলো সমান, ৩) কর্ণদ্বয় পরস্পরকে সমকোণে সমদ্বিখণ্ডিত করে।',
    },
    {
      classLevel: 'পঞ্চম শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term: '৩য় প্রান্তিক',
      chapter: 'অধ্যায় ১২: সময় ও অধিবর্ষ',
      type: 'সঠিক উত্তর',
      subCategory: 'অধিবর্ষ',
      marks: 2,
      question: 'নিচের কোন সালটি অধিবর্ষ (Leap Year)?',
      options: ['ক) ২০২২', 'খ) ২০২৩', 'গ) ২০২৪', 'ঘ) ২০২৫'],
      answer: 'গ) ২০২৪',
    },
    {
      classLevel: 'পঞ্চম শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term: '৩য় প্রান্তিক',
      chapter: 'অধ্যায় ১৩: উপাত্ত বিন্যস্তকরণ',
      type: 'সংক্ষিপ্ত প্রশ্ন',
      subCategory: 'ট্যালি চিহ্ন ও উপাত্ত',
      marks: 4,
      question: '৫ জনের গণিত নম্বর যথাক্রমে ৮০, ৮৫, ৯০, ৭৫, ৯৫। উপাত্তগুলোর সর্বোচ্চ, সর্বনিম্ন ও গড় মান কত?',
      answer: 'সর্বোচ্চ = ৯৫, সর্বনিম্ন = ৭৫ এবং গড় = (৮০ + ৮৫ + ৯০ + ৭৫ + ৯৫) ÷ ৫ = ৪২৫ ÷ ৫ = ৮৫।',
    },
  ];
  curatedMathFacts.forEach((m) => items.push({ id: nextId('cur'), ...m }));

  // ৬) প্রতিটি শ্রেণির জন্য অতিরিক্ত বৈচিত্র্যময় গণিত অনুশীলনী (শূন্যস্থান + সংক্ষিপ্ত)
  // তৃতীয়–পঞ্চম শ্রেণি: ঘড়ির সময়, ভগ্নাংশ, দশমিক ও গুণ-ভাগ ফর্মুলা
  const c4DecPairs: [number, number][] = [
    [35, 14], [48, 25], [62, 19], [75, 28], [84, 36], [96, 42],
  ]; // tenths represented as integer / 10 (e.g. 3.5 + 1.4)
  c4DecPairs.forEach(([a10, b10], idx) => {
    const aStr = bn((a10 / 10).toFixed(1));
    const bStr = bn((b10 / 10).toFixed(1));
    const sumStr = bn(((a10 + b10) / 10).toFixed(1));
    const diffStr = bn(((a10 - b10) / 10).toFixed(1));
    const term: Term = idx < 3 ? '২য় প্রান্তিক' : '৩য় প্রান্তিক';
    items.push({
      id: nextId('c4-dec-add'),
      classLevel: 'চতুর্থ শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'অধ্যায় ৯: দশমিক ভগ্নাংশ',
      type: 'শূন্যস্থান পূরণ',
      subCategory: 'দশমিক যোগ',
      marks: 2,
      question: `${aStr} + ${bStr} = ________।`,
      answer: sumStr,
    });
    items.push({
      id: nextId('c4-dec-sub'),
      classLevel: 'চতুর্থ শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'অধ্যায় ৯: দশমিক ভগ্নাংশ',
      type: 'সংক্ষিপ্ত প্রশ্ন',
      subCategory: 'দশমিক বিয়োগ',
      marks: 3,
      question: `বিয়োগফল নির্ণয় করো: ${aStr} - ${bStr}`,
      answer: `${aStr} - ${bStr} = ${diffStr}`,
    });
  });

  // পঞ্চম শ্রেণি: ভগ্নাংশের গুণ ও সহজ পদ্ধতিতে গুণ
  const c5EasyMul: [number, number][] = [
    [99, 34], [999, 45], [101, 56], [102, 43], [98, 25], [105, 32],
  ];
  c5EasyMul.forEach(([a, b], idx) => {
    const prod = a * b;
    items.push({
      id: nextId('c5-easy-mul'),
      classLevel: 'পঞ্চম শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term: '১ম প্রান্তিক',
      chapter: 'অধ্যায় ১: সহজ পদ্ধতিতে গুণ',
      type: 'সংক্ষিপ্ত প্রশ্ন',
      subCategory: 'সহজ পদ্ধতিতে গুণ',
      marks: 4,
      question: `সহজ পদ্ধতিতে গুণ করো: ${bn(a)} × ${bn(b)}`,
      answer: idx % 2 === 0
        ? a < 100
          ? `(১০০ - ${bn(100 - a)}) × ${bn(b)} = ${bn(100 * b)} - ${bn((100 - a) * b)} = ${bn(prod)}`
          : a < 200
            ? `(১০০ + ${bn(a - 100)}) × ${bn(b)} = ${bn(100 * b)} + ${bn((a - 100) * b)} = ${bn(prod)}`
            : `(১০০০ - ১) × ${bn(b)} = ${bn(1000 * b)} - ${bn(b)} = ${bn(prod)}`
        : a > 500
          ? `(১০০০ - ১) × ${bn(b)} = ${bn(1000 * b)} - ${bn(b)} = ${bn(prod)}`
          : `(১০০ + ${bn(a - 100)}) × ${bn(b)} = ${bn(100 * b)} + ${bn((a - 100) * b)} = ${bn(prod)}`,
    });
  });

  return items;
}

export const QUESTION_BANK_EXPANDED_MATH: QuestionItem[] = buildExpandedMathBank();
