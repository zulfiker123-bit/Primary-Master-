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

function buildExpandedMathBankPart2(): QuestionItem[] {
  const items: QuestionItem[] = [];
  let seq = 1;
  const nextId = (tag: string) => `qbx2-math-${tag}-${seq++}`;

  // ==================== ১ম শ্রেণি: সংখ্যা তুলনা, ক্রম, পূরণ ও মুদ্রা ====================
  const c1SeqNumbers = [2, 5, 8, 11, 14, 17, 20, 23, 26, 29, 34, 38, 42, 47, 51, 56, 62, 68, 74, 83, 88, 92, 96];
  c1SeqNumbers.forEach((n, idx) => {
    const term: Term = idx < 8 ? '১ম প্রান্তিক' : idx < 16 ? '২য় প্রান্তিক' : '৩য় প্রান্তিক';
    const nextOpt = makeNumericOptions(n + 1, [-1, 2, 3]);
    items.push({
      id: nextId('c1-next'),
      classLevel: 'প্রথম শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'সংখ্যা গণনা ও ক্রম (১–১০০)',
      type: 'সঠিক উত্তর',
      subCategory: 'পরবর্তী সংখ্যা',
      marks: 2,
      question: `${bn(n)} সংখ্যাটির ঠিক পরের সংখ্যাটি কোনটি?`,
      options: nextOpt.options,
      answer: nextOpt.answer,
    });

    items.push({
      id: nextId('c1-seq-fill'),
      classLevel: 'প্রথম শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'সংখ্যার ক্রম পূরণ',
      type: 'শূন্যস্থান পূরণ',
      subCategory: 'সংখ্যা শূন্যস্থান',
      marks: 2,
      question: `খালি ঘর পূরণ করো: ${bn(n)}, ________, ${bn(n + 2)}, ${bn(n + 3)}।`,
      answer: bn(n + 1),
    });

    const tens = Math.floor(n / 10);
    const ones = n % 10;
    if (tens > 0) {
      items.push({
        id: nextId('c1-compose'),
        classLevel: 'প্রথম শ্রেণি',
        subject: 'প্রাথমিক গণিত',
        term,
        chapter: 'দশকের বান্ডিল ও সংখ্যা গঠন',
        type: 'সংক্ষিপ্ত প্রশ্ন',
        subCategory: 'স্থানীয় মান',
        marks: 2,
        question: `${bn(tens)}টি দশ ও ${bn(ones)}টি এক মিলে কোন সংখ্যা হয়?`,
        answer: `${bn(n)} (${bn(tens)} × ১০ + ${bn(ones)} = ${bn(n)})।`,
      });
    }
  });

  const c1Notes: [number, number][] = [
    [5, 2], [10, 5], [10, 10], [20, 5], [20, 10], [50, 10], [50, 20], [50, 50],
  ];
  c1Notes.forEach(([n1, n2]) => {
    const tot = n1 + n2;
    const { options, answer } = makeNumericOptions(tot, [-5, 5, 15], ' টাকা');
    items.push({
      id: nextId('c1-taka-mcq'),
      classLevel: 'প্রথম শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term: '৩য় প্রান্তিক',
      chapter: 'অধ্যায় ১৪: বাংলাদেশি মুদ্রা ও নোট',
      type: 'সঠিক উত্তর',
      subCategory: 'টাকা ও নোট',
      marks: 2,
      question: `তোমার কাছে একটি ${bn(n1)} টাকার নোট ও একটি ${bn(n2)} টাকার নোট আছে। মোট কত টাকা হলো?`,
      options,
      answer,
    });
    items.push({
      id: nextId('c1-taka-sq'),
      classLevel: 'প্রথম শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term: '৩য় প্রান্তিক',
      chapter: 'অধ্যায় ১৪: বাংলাদেশি মুদ্রা ও নোট',
      type: 'সংক্ষিপ্ত প্রশ্ন',
      subCategory: 'টাকার হিসাব',
      marks: 4,
      question: `মিনার কাছে ${bn(tot)} টাকা ছিল। সে ${bn(n2)} টাকার একটি খাতা কিনল। তার কাছে আর কত টাকা রইল?`,
      answer: `মিনার কাছে ছিল = ${bn(tot)} টাকা, খরচ করল = ${bn(n2)} টাকা। বাকি রইল = ${bn(tot)} - ${bn(n2)} = ${bn(n1)} টাকা।`,
    });
  });

  // ==================== ২য় শ্রেণি: ৩ অঙ্কের বিয়োগ, নামতা (২–১০) সম্পূর্ণ অনুশীলন ও ভাগ ====================
  const c2SubPairs: [number, number][] = [
    [62, 28], [74, 39], [81, 46], [93, 57], [150, 75], [243, 128], [364, 189],
    [432, 265], [520, 346], [645, 278], [730, 452], [812, 367],
  ];
  c2SubPairs.forEach(([a, b], idx) => {
    const diff = a - b;
    const term: Term = idx < 6 ? '১ম প্রান্তিক' : '২য় প্রান্তিক';
    const { options, answer } = makeNumericOptions(diff, [-10, 4, 12]);
    items.push({
      id: nextId('c2-sub-mcq'),
      classLevel: 'দ্বিতীয় শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'অধ্যায় ৩: হাতে রেখে বিয়োগ',
      type: 'সঠিক উত্তর',
      subCategory: 'বিয়োগ',
      marks: 2,
      question: `বিয়োগ করো: ${bn(a)} - ${bn(b)} = কত?`,
      options,
      answer,
    });
    items.push({
      id: nextId('c2-sub-wp'),
      classLevel: 'দ্বিতীয় শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'অধ্যায় ৩: বিয়োগের কথার অঙ্ক',
      type: 'রচনামূলক প্রশ্ন',
      subCategory: 'কথার অঙ্ক',
      marks: 5,
      question: `একজন বই বিক্রেতার দোকানে ${bn(a)}টি গল্পের বই ছিল। তিনি ${bn(b)}টি বই বিক্রি করলেন। দোকানে আর কয়টি বই অবশিষ্ট রইল?`,
      answer: `দোকানে বই ছিল = ${bn(a)}টি, বিক্রি করলেন = ${bn(b)}টি। অবশিষ্ট রইল = ${bn(a)} - ${bn(b)} = ${bn(diff)}টি বই।`,
    });
  });

  // ২য় শ্রেণি: সম্পূর্ণ ২ থেকে ১০ এর নামতা অনুশীলন (৩২ জোড়া × ৩ প্রশ্ন = ৯৬টি!)
  const c2Tables: [number, number][] = [
    [2, 6], [2, 8], [2, 9], [3, 5], [3, 7], [3, 9], [4, 4], [4, 7], [4, 8],
    [5, 6], [5, 8], [5, 9], [6, 5], [6, 6], [6, 7], [6, 9],
    [7, 3], [7, 5], [7, 7], [7, 9], [8, 4], [8, 6], [8, 7], [8, 8],
    [9, 3], [9, 5], [9, 6], [9, 8], [9, 9], [10, 4], [10, 7], [10, 9],
  ];
  c2Tables.forEach(([a, b], idx) => {
    const prod = a * b;
    const term: Term = idx < 16 ? '২য় প্রান্তিক' : '৩য় প্রান্তিক';
    const { options, answer } = makeNumericOptions(prod, [-a, a, 2]);
    items.push({
      id: nextId('c2-tab-mcq'),
      classLevel: 'দ্বিতীয় শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'অধ্যায় ৫: নামতা ও গুণ',
      type: 'সঠিক উত্তর',
      subCategory: 'নামতা অনুশীলন',
      marks: 2,
      question: `${bn(a)} × ${bn(b)} = কত?`,
      options,
      answer,
    });
    items.push({
      id: nextId('c2-tab-fill'),
      classLevel: 'দ্বিতীয় শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'অধ্যায় ৫–৬: শূন্যস্থানে গুণফল ও ভাগ',
      type: 'শূন্যস্থান পূরণ',
      subCategory: 'গুণ ও ভাগ',
      marks: 2,
      question: `${bn(a)} × ________ = ${bn(prod)}।`,
      answer: bn(b),
    });
    items.push({
      id: nextId('c2-tab-div'),
      classLevel: 'দ্বিতীয় শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'অধ্যায় ৬: ভাগের ধারণা',
      type: 'সংক্ষিপ্ত প্রশ্ন',
      subCategory: 'ভাগ অঙ্ক',
      marks: 4,
      question: `${bn(prod)}টি কলম ${bn(a)} জন শিক্ষার্থীর মধ্যে সমানভাবে ভাগ করে দিলে প্রত্যেকে কয়টি করে কলম পাবে?`,
      answer: `মোট কলম = ${bn(prod)}টি, শিক্ষার্থী = ${bn(a)} জন। প্রত্যেকে পাবে = ${bn(prod)} ÷ ${bn(a)} = ${bn(b)}টি কলম।`,
    });
  });

  // ==================== ৩য় শ্রেণি: ৪ অঙ্কের স্থানীয় মান, যোগ-বিয়োগ, গুণ-ভাগ, ভগ্নাংশ ও জ্যামিতি ====================
  const c3FourDigitNums: [number, number, number, number][] = [
    [2, 4, 6, 8], [3, 7, 1, 5], [4, 9, 2, 6], [5, 3, 8, 2],
    [6, 1, 7, 4], [7, 8, 3, 9], [8, 5, 4, 1], [9, 2, 6, 3],
  ];
  c3FourDigitNums.forEach(([th, hu, te, on], idx) => {
    const num = th * 1000 + hu * 100 + te * 10 + on;
    const huVal = hu * 100;
    const term: Term = idx < 4 ? '১ম প্রান্তিক' : '২য় প্রান্তিক';
    const { options, answer } = makeNumericOptions(huVal, [-hu * 90, hu * 900, 100]);
    items.push({
      id: nextId('c3-pv-mcq'),
      classLevel: 'তৃতীয় শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'অধ্যায় ১: ৪ অঙ্কের সংখ্যা ও স্থানীয় মান',
      type: 'সঠিক উত্তর',
      subCategory: 'স্থানীয় মান',
      marks: 2,
      question: `${bn(num)} সংখ্যাটিতে "${bn(hu)}" অঙ্কটির স্থানীয় মান কত?`,
      options,
      answer,
    });
    const digits = [th, hu, te, on];
    const maxNum = Number([...digits].sort((a, b) => b - a).join(''));
    const minNum = Number([...digits].sort((a, b) => a - b).join(''));
    items.push({
      id: nextId('c3-maxmin'),
      classLevel: 'তৃতীয় শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'অধ্যায় ১: বৃহত্তম ও ক্ষুদ্রতম সংখ্যা গঠন',
      type: 'সংক্ষিপ্ত প্রশ্ন',
      subCategory: 'সংখ্যা গঠন',
      marks: 4,
      question: `${bn(th)}, ${bn(hu)}, ${bn(te)}, ${bn(on)} অঙ্কগুলো একবার করে ব্যবহার করে গঠিত বৃহত্তম ও ক্ষুদ্রতম সংখ্যার বিয়োগফল কত?`,
      answer: `বৃহত্তম সংখ্যা = ${bn(maxNum)}, ক্ষুদ্রতম সংখ্যা = ${bn(minNum)}। বিয়োগফল = ${bn(maxNum)} - ${bn(minNum)} = ${bn(maxNum - minNum)}।`,
    });
  });

  const c3Fracs: [number, number, number][] = [
    [1, 2, 5], [2, 1, 4], [2, 3, 7], [3, 2, 8], [1, 4, 6], [4, 2, 9], [3, 4, 10], [5, 2, 11],
  ];
  c3Fracs.forEach(([a, b, d], idx) => {
    const sum = a + b;
    const term: Term = idx < 4 ? '২য় প্রান্তিক' : '৩য় প্রান্তিক';
    items.push({
      id: nextId('c3-frac-add'),
      classLevel: 'তৃতীয় শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'অধ্যায় ৮: ভগ্নাংশ',
      type: 'শূন্যস্থান পূরণ',
      subCategory: 'সমহর ভগ্নাংশ যোগ',
      marks: 2,
      question: `${bn(a)}/${bn(d)} + ${bn(b)}/${bn(d)} = ________।`,
      answer: `${bn(sum)}/${bn(d)}`,
    });
    if (a !== b) {
      const big = Math.max(a, b);
      const small = Math.min(a, b);
      items.push({
        id: nextId('c3-frac-sub'),
        classLevel: 'তৃতীয় শ্রেণি',
        subject: 'প্রাথমিক গণিত',
        term,
        chapter: 'অধ্যায় ৮: ভগ্নাংশ',
        type: 'সংক্ষিপ্ত প্রশ্ন',
        subCategory: 'ভগ্নাংশের বিয়োগ',
        marks: 3,
        question: `বিয়োগ করো: ${bn(big)}/${bn(d)} - ${bn(small)}/${bn(d)}`,
        answer: `(${bn(big)} - ${bn(small)}) / ${bn(d)} = ${bn(big - small)}/${bn(d)}।`,
      });
    }
  });

  const c3DivExact: [number, number][] = [
    [144, 6], [168, 7], [216, 8], [252, 9], [324, 12], [450, 15], [560, 14], [648, 18], [725, 25], [840, 24],
  ];
  c3DivExact.forEach(([dividend, divisor], idx) => {
    const q = dividend / divisor;
    const term: Term = idx < 5 ? '২য় প্রান্তিক' : '৩য় প্রান্তিক';
    const { options, answer } = makeNumericOptions(q, [-3, 2, 5]);
    items.push({
      id: nextId('c3-div-mcq'),
      classLevel: 'তৃতীয় শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'অধ্যায় ৫: ভাগ',
      type: 'সঠিক উত্তর',
      subCategory: 'ভাগফল নির্ণয়',
      marks: 2,
      question: `${bn(dividend)} ÷ ${bn(divisor)} এর ভাগফল কত?`,
      options,
      answer,
    });
    items.push({
      id: nextId('c3-div-sq'),
      classLevel: 'তৃতীয় শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'অধ্যায় ৫: ভাগের কথার অঙ্ক',
      type: 'সংক্ষিপ্ত প্রশ্ন',
      subCategory: 'কথার অঙ্ক',
      marks: 4,
      question: `${bn(divisor)}টি কলমের দাম ${bn(dividend)} টাকা হলে ১টি কলমের দাম কত টাকা?`,
      answer: `১টি কলমের দাম = ${bn(dividend)} ÷ ${bn(divisor)} = ${bn(q)} টাকা।`,
    });
  });

  // ==================== ৪র্থ শ্রেণি: চার প্রক্রিয়া (BODMAS), ঐকিক নিয়ম, গুণনীয়ক, ভগ্নাংশ, কোণ ও পরিসীমা ====================
  const c4Bodmas: { expr: string; ans: number; step: string; term: Term }[] = [
    { expr: '২৪ + ৬ × ৩', ans: 42, step: '২৪ + ১৮ = ৪২', term: '১ম প্রান্তিক' },
    { expr: '৫০ - ৮ × ৪', ans: 18, step: '৫০ - ৩২ = ১৮', term: '১ম প্রান্তিক' },
    { expr: '(১২ + ৮) × ৫', ans: 100, step: '২০ × ৫ = ১০০', term: '১ম প্রান্তিক' },
    { expr: '৭২ ÷ (৫ + ৪)', ans: 8, step: '৭২ ÷ ৯ = ৮', term: '১ম প্রান্তিক' },
    { expr: '৩৬ ÷ ৬ + ১৪ × ২', ans: 34, step: '৬ + ২৮ = ৩৪', term: '২য় প্রান্তিক' },
    { expr: '(৪৫ - ১৫) ÷ ৬ × ৪', ans: 20, step: '৩০ ÷ ৬ × ৪ = ৫ × ৪ = ২০', term: '২য় প্রান্তিক' },
    { expr: '১০০ - (২৫ + ১৫) × ২', ans: 20, step: '১০০ - ৪০ × ২ = ১০০ - ৮০ = ২০', term: '২য় প্রান্তিক' },
    { expr: '৮ × (১৫ - ৭) + ১৬', ans: 80, step: '৮ × ৮ + ১৬ = ৬৪ + ১৬ = ৮০', term: '৩য় প্রান্তিক' },
    { expr: '(৯৬ ÷ ১২) × (১৪ - ৬)', ans: 64, step: '৮ × ৮ = ৬৪', term: '৩য় প্রান্তিক' },
    { expr: '৬০ + ৪০ ÷ ৫ - ৮', ans: 60, step: '৬০ + ৮ - ৮ = ৬০', term: '৩য় প্রান্তিক' },
  ];
  c4Bodmas.forEach((b) => {
    const { options, answer } = makeNumericOptions(b.ans, [-4, 6, 12]);
    items.push({
      id: nextId('c4-bod-mcq'),
      classLevel: 'চতুর্থ শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term: b.term,
      chapter: 'অধ্যায় ৫: চার প্রক্রিয়া ও বন্ধনীর ব্যবহার',
      type: 'সঠিক উত্তর',
      subCategory: 'হিসাবের ক্রম',
      marks: 2,
      question: `সরল মান নির্ণয় করো: ${b.expr} = কত?`,
      options,
      answer,
    });
    items.push({
      id: nextId('c4-bod-sq'),
      classLevel: 'চতুর্থ শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term: b.term,
      chapter: 'অধ্যায় ৫: চার প্রক্রিয়া ও বন্ধনীর ব্যবহার',
      type: 'সংক্ষিপ্ত প্রশ্ন',
      subCategory: 'সরল অঙ্ক',
      marks: 4,
      question: `ধাপ দেখিয়ে সমাধান করো: ${b.expr}`,
      answer: `${b.expr} = ${b.step}।`,
    });
  });

  // ৪র্থ শ্রেণি: গুণনীয়ক ও মৌলিক সংখ্যা
  const c4FactorNums = [12, 16, 18, 20, 24, 28, 30, 32, 36, 40, 42, 48];
  c4FactorNums.forEach((n, idx) => {
    const factors: number[] = [];
    for (let i = 1; i <= n; i++) {
      if (n % i === 0) factors.push(i);
    }
    const term: Term = idx < 6 ? '২য় প্রান্তিক' : '৩য় প্রান্তিক';
    const { options, answer } = makeNumericOptions(factors.length, [-1, 1, 2], 'টি');
    items.push({
      id: nextId('c4-fac-mcq'),
      classLevel: 'চতুর্থ শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'অধ্যায় ৭: গুণিতক ও গুণনীয়ক',
      type: 'সঠিক উত্তর',
      subCategory: 'গুণনীয়ক সংখ্যা',
      marks: 2,
      question: `${bn(n)} সংখ্যাটির মোট কয়টি গুণনীয়ক রয়েছে?`,
      options,
      answer,
    });
    items.push({
      id: nextId('c4-fac-sq'),
      classLevel: 'চতুর্থ শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'অধ্যায় ৭: গুণিতক ও গুণনীয়ক',
      type: 'সংক্ষিপ্ত প্রশ্ন',
      subCategory: 'গুণনীয়ক তালিকা',
      marks: 3,
      question: `${bn(n)}-এর সকল গুণনীয়ক (উৎপাদক) নির্ণয় করো।`,
      answer: `${bn(n)}-এর গুণনীয়কগুলো হলো: ${factors.map((f) => bn(f)).join(', ')}।`,
    });
  });

  // ৪র্থ শ্রেণি: বর্গের পরিসীমা ও ক্ষেত্রফল + কোণের প্রকারভেদ
  const c4Squares = [5, 7, 8, 9, 11, 12, 14, 15, 20];
  c4Squares.forEach((side, idx) => {
    const perim = 4 * side;
    const area = side * side;
    const term: Term = idx < 5 ? '২য় প্রান্তিক' : '৩য় প্রান্তিক';
    const perOpt = makeNumericOptions(perim, [-4, 4, 8], ' সেমি');
    items.push({
      id: nextId('c4-sq-per'),
      classLevel: 'চতুর্থ শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'অধ্যায় ১০: পরিমাপ ও জ্যামিতি',
      type: 'সঠিক উত্তর',
      subCategory: 'বর্গের পরিসীমা',
      marks: 2,
      question: `একটি বর্গাকার ক্ষেত্রের এক বাহুর দৈর্ঘ্য ${bn(side)} সেমি হলে, বর্গটির পরিসীমা কত?`,
      options: perOpt.options,
      answer: perOpt.answer,
    });
    items.push({
      id: nextId('c4-sq-area'),
      classLevel: 'চতুর্থ শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'অধ্যায় ১০: পরিমাপ ও জ্যামিতি',
      type: 'সংক্ষিপ্ত প্রশ্ন',
      subCategory: 'বর্গের ক্ষেত্রফল',
      marks: 4,
      question: `${bn(side)} মিটার বাহুবিশিষ্ট একটি বর্গাকার ফুলবাগানের পরিসীমা ও ক্ষেত্রফল নির্ণয় করো।`,
      answer: `পরিসীমা = ৪ × বাহু = ৪ × ${bn(side)} = ${bn(perim)} মিটার। ক্ষেত্রফল = বাহু × বাহু = ${bn(side)} × ${bn(side)} = ${bn(area)} বর্গমিটার।`,
    });
  });

  const c4Angles: { deg: number; typeName: string; wrongs: [string, string, string] }[] = [
    { deg: 35, typeName: 'সূক্ষ্মকোণ', wrongs: ['সমকোণ', 'স্থূলকোণ', 'সরলকোণ'] },
    { deg: 60, typeName: 'সূক্ষ্মকোণ', wrongs: ['সমকোণ', 'স্থূলকোণ', 'প্রবৃদ্ধ কোণ'] },
    { deg: 90, typeName: 'সমকোণ', wrongs: ['সূক্ষ্মকোণ', 'স্থূলকোণ', 'সরলকোণ'] },
    { deg: 115, typeName: 'স্থূলকোণ', wrongs: ['সূক্ষ্মকোণ', 'সমকোণ', 'সরলকোণ'] },
    { deg: 150, typeName: 'স্থূলকোণ', wrongs: ['সূক্ষ্মকোণ', 'সমকোণ', 'সরলকোণ'] },
    { deg: 180, typeName: 'সরলকোণ', wrongs: ['সমকোণ', 'সূক্ষ্মকোণ', 'স্থূলকোণ'] },
  ];
  c4Angles.forEach((an) => {
    items.push({
      id: nextId('c4-ang-mcq'),
      classLevel: 'চতুর্থ শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term: '৩য় প্রান্তিক',
      chapter: 'অধ্যায় ১৩: রেখা ও কোণ',
      type: 'সঠিক উত্তর',
      subCategory: 'কোণের শ্রেণিবিভাগ',
      marks: 2,
      question: `${bn(an.deg)}° পরিমাপের কোণকে কী কোণ বলে?`,
      options: [
        `ক) ${an.wrongs[0]}`,
        `খ) ${an.typeName}`,
        `গ) ${an.wrongs[1]}`,
        `ঘ) ${an.wrongs[2]}`,
      ],
      answer: `খ) ${an.typeName}`,
    });
  });

  // ==================== ৫ম শ্রেণি: গ.সা.গু / ল.সা.গু যোগ্যতাভিত্তিক, ভগ্নাংশ, দশমিক, মুনাফা, সামান্তরিক ও ক্ষেত্রফল ====================
  // ১) ৫ম শ্রেণি: গ.সা.গু ও ল.সা.গু এর বাস্তবভিত্তিক যোগ্যতাভিত্তিক সমস্যা
  const c5LcmStories: [number, number, number, number][] = [
    // [t1, t2, t3, lcm]
    [4, 6, 8, 24],
    [6, 9, 12, 36],
    [10, 15, 20, 60],
    [12, 15, 20, 60],
    [8, 12, 16, 48],
    [10, 12, 15, 60],
  ];
  c5LcmStories.forEach(([t1, t2, t3, lcm], idx) => {
    const term: Term = idx < 3 ? '১ম প্রান্তিক' : '২য় প্রান্তিক';
    const { options, answer } = makeNumericOptions(lcm, [-12, 12, 24], ' মিনিট');
    items.push({
      id: nextId('c5-bell-mcq'),
      classLevel: 'পঞ্চম শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'অধ্যায় ৫: ল.সা.গু ও গ.সা.গু',
      type: 'সঠিক উত্তর',
      subCategory: 'ল.সা.গু প্রয়োগ',
      marks: 2,
      question: `তিনটি ঘণ্টা যথাক্রমে ${bn(t1)}, ${bn(t2)} ও ${bn(t3)} মিনিট পর পর বাজে। একবার একসাথে বাজার কত মিনিট পর আবার একসাথে বাজবে?`,
      options,
      answer,
    });
    items.push({
      id: nextId('c5-bell-broad'),
      classLevel: 'পঞ্চম শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'অধ্যায় ৫: ল.সা.গু সংক্রান্ত যোগ্যতাভিত্তিক সমস্যা',
      type: 'রচনামূলক প্রশ্ন',
      subCategory: 'যোগ্যতাভিত্তিক ল.সা.গু',
      marks: 8,
      question: `তিনটি বাস যথাক্রমে ${bn(t1)}, ${bn(t2)} এবং ${bn(t3)} মিনিট পর পর একটি স্টেশন ছাড়ে। (ক) সংখ্যাগুলোর ল.সা.গু নির্ণয় করো। (খ) সকাল ৮:০০ টায় একসাথে ছাড়ার পর পুনরায় কখন একসাথে ছাড়বে?`,
      answer: `(ক) ${bn(t1)}, ${bn(t2)} ও ${bn(t3)}-এর ল.সা.গু = ${bn(lcm)}। (খ) সকাল ৮:০০ টার ${bn(lcm)} মিনিট পর অর্থাৎ সকাল ${lcm === 60 ? '৯:০০ টায়' : `৮:${bn(lcm)} মিনিটে`} পুনরায় একসাথে ছাড়বে।`,
    });
  });

  // ২) ৫ম শ্রেণি: ভগ্নাংশের গুণ ও ভাগ (আসন্ন নির্ভুল হিসাব)
  const c5FracOps: { n1: number; d1: number; n2: number; d2: number; resStr: string; term: Term }[] = [
    { n1: 2, d1: 3, n2: 3, d2: 5, resStr: '২/৫', term: '২য় প্রান্তিক' },
    { n1: 3, d1: 4, n2: 4, d2: 7, resStr: '৩/৭', term: '২য় প্রান্তিক' },
    { n1: 5, d1: 6, n2: 3, d2: 5, resStr: '১/২', term: '২য় প্রান্তিক' },
    { n1: 4, d1: 9, n2: 3, d2: 8, resStr: '১/৬', term: '২য় প্রান্তিক' },
    { n1: 7, d1: 10, n2: 5, d2: 14, resStr: '১/৪', term: '৩য় প্রান্তিক' },
    { n1: 3, d1: 5, n2: 5, d2: 9, resStr: '১/৩', term: '৩য় প্রান্তিক' },
  ];
  c5FracOps.forEach((f) => {
    items.push({
      id: nextId('c5-fmul'),
      classLevel: 'পঞ্চম শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term: f.term,
      chapter: 'অধ্যায় ৬: ভগ্নাংশের গুণ ও ভাগ',
      type: 'সংক্ষিপ্ত প্রশ্ন',
      subCategory: 'ভগ্নাংশের গুণ',
      marks: 4,
      question: `গুণ করে লঘিষ্ঠ আকারে প্রকাশ করো: (${bn(f.n1)}/${bn(f.d1)}) × (${bn(f.n2)}/${bn(f.d2)})`,
      answer: `(${bn(f.n1)} × ${bn(f.n2)}) / (${bn(f.d1)} × ${bn(f.d2)}) = ${bn(f.n1 * f.n2)}/${bn(f.d1 * f.d2)} = ${f.resStr}।`,
    });
  });

  // ৩) ৫ম শ্রেণি: সরল মুনাফা (I = P × r × n / 100)
  const c5SimpleInterest: { p: number; r: number; t: number; term: Term }[] = [
    { p: 1000, r: 5, t: 2, term: '২য় প্রান্তিক' },
    { p: 2000, r: 6, t: 3, term: '২য় প্রান্তিক' },
    { p: 3000, r: 8, t: 2, term: '২য় প্রান্তিক' },
    { p: 4000, r: 5, t: 4, term: '২য় প্রান্তিক' },
    { p: 5000, r: 7, t: 3, term: '৩য় প্রান্তিক' },
    { p: 6000, r: 10, t: 2, term: '৩য় প্রান্তিক' },
    { p: 8000, r: 6, t: 5, term: '৩য় প্রান্তিক' },
    { p: 10000, r: 8, t: 3, term: '৩য় প্রান্তিক' },
  ];
  c5SimpleInterest.forEach((si) => {
    const interest = (si.p * si.r * si.t) / 100;
    const total = si.p + interest;
    const { options, answer } = makeNumericOptions(interest, [-60, 100, 200], ' টাকা');
    items.push({
      id: nextId('c5-si-mcq'),
      classLevel: 'পঞ্চম শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term: si.term,
      chapter: 'অধ্যায় ৯: শতকরা (সরল মুনাফা)',
      type: 'সঠিক উত্তর',
      subCategory: 'সরল মুনাফা',
      marks: 2,
      question: `বার্ষিক ${bn(si.r)}% মুনাফায় ${bn(si.p)} টাকার ${bn(si.t)} বছরের সরল মুনাফা কত টাকা?`,
      options,
      answer,
    });
    items.push({
      id: nextId('c5-si-broad'),
      classLevel: 'পঞ্চম শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term: si.term,
      chapter: 'অধ্যায় ৯: শতকরা ও মুনাফা',
      type: 'রচনামূলক প্রশ্ন',
      subCategory: 'যোগ্যতাভিত্তিক মুনাফা',
      marks: 8,
      question: `কোনো ব্যাংক থেকে বার্ষিক ${bn(si.r)}% মুনাফায় ${bn(si.p)} টাকা ঋণ নেওয়া হলো। (ক) ${bn(si.t)} বছর পর মোট কত টাকা মুনাফা দিতে হবে? (খ) ${bn(si.t)} বছর পর আসলসহ মোট কত টাকা পরিশোধ করতে হবে?`,
      answer: `(ক) মুনাফা = (আসল × মুনাফার হার × সময়) / ১০০ = (${bn(si.p)} × ${bn(si.r)} × ${bn(si.t)}) / ১০০ = ${bn(interest)} টাকা। (খ) মুনাফা-আসল = ${bn(si.p)} + ${bn(interest)} = ${bn(total)} টাকা।`,
    });
  });

  // ৪) ৫ম শ্রেণি: সামান্তরিকের কোণ ও ক্ষেত্রফল রূপান্তর (এয়ার/হেক্টর)
  const c5ParallelogramAngles = [50, 60, 65, 70, 75, 80, 85, 110];
  c5ParallelogramAngles.forEach((ang, idx) => {
    const adj = 180 - ang;
    const term: Term = idx < 4 ? '২য় প্রান্তিক' : '৩য় প্রান্তিক';
    const { options, answer } = makeNumericOptions(adj, [-10, 10, 20], '°');
    items.push({
      id: nextId('c5-para-mcq'),
      classLevel: 'পঞ্চম শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'অধ্যায় ১০: জ্যামিতি (সামান্তরিক)',
      type: 'সঠিক উত্তর',
      subCategory: 'সামান্তরিকের কোণ',
      marks: 2,
      question: `একটি সামান্তরিকের একটি কোণ ${bn(ang)}° হলে, এর সন্নিহিত কোণটির মান কত?`,
      options,
      answer,
    });
    items.push({
      id: nextId('c5-para-sq'),
      classLevel: 'পঞ্চম শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'অধ্যায় ১০: জ্যামিতি (সামান্তরিক)',
      type: 'সংক্ষিপ্ত প্রশ্ন',
      subCategory: 'সামান্তরিকের কোণ নির্ণয়',
      marks: 4,
      question: `একটি সামান্তরিকের একটি কোণ ${bn(ang)}°। অপর তিনটি কোণের পরিমাপ কত?`,
      answer: `সামান্তরিকের বিপরীত কোণ সমান ও সন্নিহিত দুই কোণের সমষ্টি ১৮০°। তাই বিপরীত কোণ = ${bn(ang)}° এবং অপর দুটি কোণের প্রতিটি = ১৮০° - ${bn(ang)}° = ${bn(adj)}°। অর্থাৎ কোণগুলো: ${bn(ang)}°, ${bn(adj)}°, ${bn(ang)}°, ${bn(adj)}°।`,
    });
  });

  // ৫) ৫ম শ্রেণি: চার প্রক্রিয়ার দুই-ধাপ বিশিষ্ট পিতা-পুত্র / বয়সের অঙ্ক
  const c5AgeProblems: { diffAge: number; factor: number; term: Term }[] = [
    { diffAge: 24, factor: 4, term: '১ম প্রান্তিক' },
    { diffAge: 30, factor: 4, term: '১ম প্রান্তিক' },
    { diffAge: 27, factor: 4, term: '২য় প্রান্তিক' },
    { diffAge: 32, factor: 5, term: '২য় প্রান্তিক' },
    { diffAge: 36, factor: 4, term: '৩য় প্রান্তিক' },
    { diffAge: 40, factor: 5, term: '৩য় প্রান্তিক' },
  ];
  c5AgeProblems.forEach((ag) => {
    const sumAge = ag.diffAge * (ag.factor + 1) / (ag.factor - 1);
    if (Number.isInteger(sumAge)) {
      const son = sumAge / (ag.factor + 1);
      const father = son * ag.factor;
      items.push({
        id: nextId('c5-age-broad'),
        classLevel: 'পঞ্চম শ্রেণি',
        subject: 'প্রাথমিক গণিত',
        term: ag.term,
        chapter: 'অধ্যায় ৩: চার প্রক্রিয়া সম্পর্কিত যোগ্যতাভিত্তিক সমস্যা',
        type: 'রচনামূলক প্রশ্ন',
        subCategory: 'বয়স সংক্রান্ত সমস্যা',
        marks: 8,
        question: `পিতা ও পুত্রের বয়সের সমষ্টি ${bn(sumAge)} বছর। পিতার বয়স পুত্রের বয়সের ${bn(ag.factor)} গুণ। (ক) পুত্রের বয়স কত? (খ) পিতার বয়স কত এবং তাঁদের বয়সের পার্থক্য কত?`,
        answer: `(ক) পিতা ও পুত্রের মোট বয়স = পুত্রের বয়সের (${bn(ag.factor)} + ১) = ${bn(ag.factor + 1)} গুণ। অতএব পুত্রের বয়স = ${bn(sumAge)} ÷ ${bn(ag.factor + 1)} = ${bn(son)} বছর। (খ) পিতার বয়স = ${bn(son)} × ${bn(ag.factor)} = ${bn(father)} বছর এবং পার্থক্য = ${bn(father - son)} বছর।`,
      });
    }
  });

  // ৬) ৫ম শ্রেণি: দশমিক গুণ-ভাগ (প্রমাণিত নির্ভুল)
  const c5DecMul: [number, number][] = [
    [12, 4], [15, 6], [24, 5], [32, 3], [45, 2], [18, 7], [25, 8], [36, 4],
  ]; // tenths * tenths -> hundredths
  c5DecMul.forEach(([a10, b10], idx) => {
    const aStr = bn((a10 / 10).toFixed(1));
    const bStr = bn((b10 / 10).toFixed(1));
    const prodStr = bn(((a10 * b10) / 100).toFixed(2));
    const term: Term = idx < 4 ? '২য় প্রান্তিক' : '৩য় প্রান্তিক';
    items.push({
      id: nextId('c5-dec-fill'),
      classLevel: 'পঞ্চম শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'অধ্যায় ৭: দশমিক ভগ্নাংশের গুণ',
      type: 'শূন্যস্থান পূরণ',
      subCategory: 'দশমিক গুণ',
      marks: 2,
      question: `${aStr} × ${bStr} = ________।`,
      answer: prodStr,
    });
    items.push({
      id: nextId('c5-dec-div'),
      classLevel: 'পঞ্চম শ্রেণি',
      subject: 'প্রাথমিক গণিত',
      term,
      chapter: 'অধ্যায় ৭: দশমিক ভগ্নাংশের ভাগ',
      type: 'সংক্ষিপ্ত প্রশ্ন',
      subCategory: 'দশমিক ভাগ',
      marks: 3,
      question: `ভাগ করো: ${prodStr} ÷ ${bStr}`,
      answer: `${prodStr} ÷ ${bStr} = ${aStr}।`,
    });
  });

  // ৭) ৫ম শ্রেণি: খোলা বাক্য অনুশীলন
  const c5OpenSentences: [number, number, number][] = [
    [3, 5, 26], [4, 7, 35], [5, 8, 43], [6, 9, 45], [7, 4, 46], [8, 6, 54],
  ]; // a * k + b = rhs
  c5OpenSentences.forEach(([a, b, rhs], idx) => {
    const k = (rhs - b) / a;
    if (Number.isInteger(k)) {
      const term: Term = idx < 3 ? '১ম প্রান্তিক' : '৩য় প্রান্তিক';
      const { options, answer } = makeNumericOptions(k, [-2, 1, 3]);
      items.push({
        id: nextId('c5-open-mcq'),
        classLevel: 'পঞ্চম শ্রেণি',
        subject: 'প্রাথমিক গণিত',
        term,
        chapter: 'অধ্যায় ৪: গাণিতিক প্রতীক ও খোলা বাক্য',
        type: 'সঠিক উত্তর',
        subCategory: 'খোলা বাক্য',
        marks: 2,
        question: `ক-এর কোন মানের জন্য "${bn(a)} × ক + ${bn(b)} = ${bn(rhs)}" খোলা বাক্যটি সত্য হবে?`,
        options,
        answer,
      });
    }
  });

  return items;
}

export const QUESTION_BANK_EXPANDED_MATH_PART2: QuestionItem[] = buildExpandedMathBankPart2();
