import { QuestionItem } from '../types';

type Term = '১ম প্রান্তিক' | '২য় প্রান্তিক' | '৩য় প্রান্তিক';

interface TranslationPair {
  classLevel: string;
  term: Term;
  chapter: string;
  bangla: string;
  english: string;
  wrongEngs: [string, string, string];
}

interface RhymeItem {
  classLevel: string;
  term: Term;
  word: string;
  rhyme: string;
  wrongs: [string, string, string];
}

interface GrammarDrill {
  classLevel: string;
  term: Term;
  chapter: string;
  subCategory: string;
  blankSentence: string;
  answer: string;
  options: [string, string, string, string];
}

interface PastVerbItem {
  classLevel: string;
  term: Term;
  present: string;
  past: string;
  wrongs: [string, string, string];
}

const ENG_TRANSLATIONS: TranslationPair[] = [
  // Class 1
  { classLevel: 'প্রথম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Simple Greetings & Classroom English', bangla: 'শুভ সকাল।', english: 'Good morning.', wrongEngs: ['Good night.', 'Thank you.', 'See you.'] },
  { classLevel: 'প্রথম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Simple Greetings & Classroom English', bangla: 'দাঁড়াও।', english: 'Stand up.', wrongEngs: ['Sit down.', 'Open the door.', 'Look at me.'] },
  { classLevel: 'প্রথম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Classroom Commands', bangla: 'বইটি খোলো।', english: 'Open your book.', wrongEngs: ['Close your book.', 'Take your pen.', 'Draw a ball.'] },
  { classLevel: 'প্রথম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Classroom Commands', bangla: 'তোমার নাম কী?', english: 'What is your name?', wrongEngs: ['How old are you?', 'Where do you live?', 'How are you?'] },
  { classLevel: 'প্রথম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Numbers & Colours', bangla: 'আমি ভালো আছি, ধন্যবাদ।', english: 'I am fine, thank you.', wrongEngs: ['I am sad today.', 'I am a teacher.', 'I like apples.'] },
  { classLevel: 'প্রথম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Numbers & Colours', bangla: 'এটি একটি লাল গোলাপ।', english: 'It is a red rose.', wrongEngs: ['It is a blue bird.', 'It is a green leaf.', 'It is a big tree.'] },

  // Class 2
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Daily Sentences & Translation', bangla: 'আমি দ্বিতীয় শ্রেণিতে পড়ি।', english: 'I read in class two.', wrongEngs: ['I read in class five.', 'She reads in class one.', 'He is my brother.'] },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Daily Sentences & Translation', bangla: 'সকালে সূর্য ওঠে।', english: 'The sun rises in the morning.', wrongEngs: ['The moon shines at night.', 'Birds fly in the sky.', 'Stars twinkle at night.'] },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Days & Habits', bangla: 'সপ্তাহে সাত দিন।', english: 'There are seven days in a week.', wrongEngs: ['There are twelve months in a year.', 'Today is Sunday.', 'Tomorrow is Friday.'] },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Days & Habits', bangla: 'প্রতিদিন তোমার দাঁত ব্রাশ করো।', english: 'Brush your teeth every day.', wrongEngs: ['Wash your hands before food.', 'Drink clean water.', 'Go to bed early.'] },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Food & Animals', bangla: 'গরু আমাদের দুধ দেয়।', english: 'The cow gives us milk.', wrongEngs: ['The hen lays eggs.', 'The cat catches mice.', 'The goat eats grass.'] },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Food & Animals', bangla: 'আমি আম পছন্দ করি।', english: 'I like mangoes.', wrongEngs: ['I eat rice.', 'She likes bananas.', 'They play football.'] },

  // Class 3
  { classLevel: 'তৃতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Translation & Sentence Construction', bangla: 'আমার বাবা একজন কৃষক।', english: 'My father is a farmer.', wrongEngs: ['My father is a pilot.', 'My uncle is a doctor.', 'My mother is a teacher.'] },
  { classLevel: 'তৃতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Translation & Sentence Construction', bangla: 'আমাদের দেশ খুব সুন্দর।', english: 'Our country is very beautiful.', wrongEngs: ['Our school is very clean.', 'My village is small.', 'Dhaka is a big city.'] },
  { classLevel: 'তৃতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Translation & Sentence Construction', bangla: 'কাকটি খুব চালাক ছিল।', english: 'The crow was very clever.', wrongEngs: ['The fox was hungry.', 'The lion was strong.', 'The dog was loyal.'] },
  { classLevel: 'তৃতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Translation & Sentence Construction', bangla: 'একটি পরিষ্কার ঘরে রোগ কম হয়।', english: 'A clean room has fewer diseases.', wrongEngs: ['Healthy food keeps us fit.', 'We must wash our hands.', 'Exercise is good for health.'] },

  // Class 4
  { classLevel: 'চতুর্থ শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Translation Practice', bangla: 'সাগর চতুর্থ শ্রেণিতে পড়ে।', english: 'Sagar reads in class four.', wrongEngs: ['Sagar lives in Rajshahi.', 'Mita reads in class three.', 'He goes to school by bus.'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Translation Practice', bangla: 'আমাদের ট্রাফিক নিয়ম মেনে চলা উচিত।', english: 'We should obey traffic rules.', wrongEngs: ['We must respect our elders.', 'Never tell a lie.', 'Always speak the truth.'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Translation Practice', bangla: 'দয়া একটি মহৎ গুণ।', english: 'Kindness is a noble virtue.', wrongEngs: ['Honesty is the best policy.', 'Knowledge is power.', 'Unity is strength.'] },

  // Class 5
  { classLevel: 'পঞ্চম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Translation & Competency Writing', bangla: 'সুষম খাদ্য আমাদের সুস্থ রাখে।', english: 'Balanced food keeps us healthy.', wrongEngs: ['Fresh water is safe.', 'Fast food is harmful.', 'Fruits give us vitamins.'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Translation & Competency Writing', bangla: 'ধীর ও স্থির ব্যক্তি প্রতিযোগিতায় জয়ী হয়।', english: 'Slow and steady wins the race.', wrongEngs: ['Look before you leap.', 'Time and tide wait for none.', 'Where there is a will, there is a way.'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Translation & Competency Writing', bangla: 'সেন্ট মার্টিন বাংলাদেশের একমাত্র প্রবাল দ্বীপ।', english: 'Saint Martin’s is the only coral island in Bangladesh.', wrongEngs: ['Cox’s Bazar has the longest sea beach.', 'Sundarbans is a mangrove forest.', 'Sylhet is famous for tea gardens.'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Translation & Competency Writing', bangla: '১৯৭১ সালে বাংলাদেশ স্বাধীনতা লাভ করে।', english: 'Bangladesh achieved independence in 1971.', wrongEngs: ['Bangladesh is an agricultural country.', '21 February is Language Martyrs Day.', 'Dhaka is the capital of Bangladesh.'] },
];

const RHYME_ITEMS: RhymeItem[] = [
  { classLevel: 'প্রথম শ্রেণি', term: '১ম প্রান্তিক', word: 'Cat', rhyme: 'Bat', wrongs: ['Dog', 'Sun', 'Pen'] },
  { classLevel: 'প্রথম শ্রেণি', term: '২য় প্রান্তিক', word: 'Sun', rhyme: 'Run', wrongs: ['Moon', 'Star', 'Tree'] },
  { classLevel: 'প্রথম শ্রেণি', term: '২য় প্রান্তিক', word: 'Pen', rhyme: 'Hen', wrongs: ['Book', 'Cup', 'Fish'] },
  { classLevel: 'প্রথম শ্রেণি', term: '৩য় প্রান্তিক', word: 'Ball', rhyme: 'Tall', wrongs: ['Box', 'Red', 'Fish'] },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '১ম প্রান্তিক', word: 'Book', rhyme: 'Look', wrongs: ['Read', 'Pen', 'Desk'] },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '২য় প্রান্তিক', word: 'Day', rhyme: 'Play', wrongs: ['Night', 'Week', 'Cold'] },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '৩য় প্রান্তিক', word: 'Tree', rhyme: 'Free', wrongs: ['Leaf', 'Bird', 'Pond'] },
  { classLevel: 'তৃতীয় শ্রেণি', term: '১ম প্রান্তিক', word: 'Night', rhyme: 'Bright', wrongs: ['Dark', 'Moon', 'Sleep'] },
];

const GRAMMAR_DRILLS: GrammarDrill[] = [
  // Conjunctions & Modals & Degree
  { classLevel: 'তৃতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Pronouns & Possessives', subCategory: 'Pronouns', blankSentence: 'Rina is my sister. ________ reads in class 3.', answer: 'She', options: ['a) He', 'b) She', 'c) It', 'd) We'] },
  { classLevel: 'তৃতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Pronouns & Possessives', subCategory: 'Pronouns', blankSentence: 'This is Kamal. ________ bag is blue.', answer: 'His', options: ['a) His', 'b) Her', 'c) Its', 'd) Our'] },
  { classLevel: 'তৃতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Modals (can / must / should)', subCategory: 'Modals', blankSentence: 'Birds ________ fly in the sky.', answer: 'can', options: ['a) can', 'b) are', 'c) is', 'd) has'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Conjunctions (and, but, or, because)', subCategory: 'Conjunctions', blankSentence: 'He is poor ________ he is honest.', answer: 'but', options: ['a) and', 'b) but', 'c) or', 'd) so'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Conjunctions (and, but, or, because)', subCategory: 'Conjunctions', blankSentence: 'Rafi ________ his sister go to school together.', answer: 'and', options: ['a) but', 'b) or', 'c) and', 'd) if'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Modals (should / must)', subCategory: 'Modals', blankSentence: 'We ________ wash our hands before eating.', answer: 'should', options: ['a) should', 'b) cannot', 'c) were', 'd) does'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Comparison of Adjectives', subCategory: 'Degree of Adjectives', blankSentence: 'An elephant is ________ than a deer.', answer: 'bigger', options: ['a) big', 'b) bigger', 'c) biggest', 'd) small'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Conjunctions & Complex Clauses', subCategory: 'Conjunctions', blankSentence: 'Sima cannot go to school ________ she has a fever.', answer: 'because', options: ['a) but', 'b) or', 'c) because', 'd) than'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Comparison of Adjectives', subCategory: 'Degree of Adjectives', blankSentence: 'Dhaka is the ________ city in Bangladesh.', answer: 'largest', options: ['a) large', 'b) larger', 'c) largest', 'd) more large'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Adverbs & Frequency', subCategory: 'Adverbs', blankSentence: 'The tortoise walked ________ and steadily.', answer: 'slowly', options: ['a) slow', 'b) slowly', 'c) slower', 'd) slowest'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Prepositions & Modals', subCategory: 'Modals', blankSentence: 'During an earthquake, we ________ stay calm and stay under a sturdy desk.', answer: 'must', options: ['a) must', 'b) may not', 'c) did', 'd) are'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Time, Calendar & Ordinal Numbers', subCategory: 'Calendar', blankSentence: 'In a leap year, February has ________ days.', answer: '29', options: ['a) 28', 'b) 29', 'c) 30', 'd) 31'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Time, Calendar & Ordinal Numbers', subCategory: 'Calendar', blankSentence: 'The ________ month of the year is December.', answer: 'twelfth (12th)', options: ['a) tenth', 'b) eleventh', 'c) twelfth (12th)', 'd) ninth'] },
];

const PAST_VERBS: PastVerbItem[] = [
  { classLevel: 'তৃতীয় শ্রেণি', term: '৩য় প্রান্তিক', present: 'Go', past: 'Went', wrongs: ['Goed', 'Going', 'Goes'] },
  { classLevel: 'তৃতীয় শ্রেণি', term: '৩য় প্রান্তিক', present: 'Eat', past: 'Ate', wrongs: ['Eated', 'Eaten', 'Eats'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '১ম প্রান্তিক', present: 'See', past: 'Saw', wrongs: ['Seed', 'Seen', 'Sees'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '২য় প্রান্তিক', present: 'Write', past: 'Wrote', wrongs: ['Writed', 'Written', 'Writes'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '৩য় প্রান্তিক', present: 'Run', past: 'Ran', wrongs: ['Runned', 'Runs', 'Running'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '১ম প্রান্তিক', present: 'Buy', past: 'Bought', wrongs: ['Buyed', 'Brings', 'Built'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', present: 'Win', past: 'Won', wrongs: ['Winned', 'Wins', 'Winning'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', present: 'Teach', past: 'Taught', wrongs: ['Teached', 'Told', 'Think'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', present: 'Speak', past: 'Spoke', wrongs: ['Speaked', 'Spoken', 'Speaks'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', present: 'Take', past: 'Took', wrongs: ['Taked', 'Taken', 'Takes'] },
];

const GENERAL_PRIMARY_ENGLISH_FACTS: Omit<QuestionItem, 'id'>[] = [
  {
    classLevel: 'প্রথম শ্রেণি',
    subject: 'English for Today',
    term: '১ম প্রান্তিক',
    chapter: 'Alphabet & Vowels',
    type: 'সঠিক উত্তর',
    subCategory: 'Vowels',
    marks: 2,
    question: 'How many vowels are there in the English alphabet (a, e, i, o, u)?',
    options: ['a) 3', 'b) 4', 'c) 5', 'd) 6'],
    answer: 'c) 5',
  },
  {
    classLevel: 'প্রথম শ্রেণি',
    subject: 'English for Today',
    term: '১ম প্রান্তিক',
    chapter: 'Alphabet & Letters',
    type: 'সঠিক উত্তর',
    subCategory: 'Alphabet Order',
    marks: 2,
    question: 'Which letter comes right after "M"?',
    options: ['a) L', 'b) N', 'c) O', 'd) P'],
    answer: 'b) N',
  },
  {
    classLevel: 'প্রথম শ্রেণি',
    subject: 'English for Today',
    term: '২য় প্রান্তিক',
    chapter: 'Alphabet & Letters',
    type: 'সংক্ষিপ্ত প্রশ্ন',
    subCategory: 'Vowels',
    marks: 5,
    question: 'Write the 5 English vowels in both capital and small letters.',
    answer: 'A a, E e, I i, O o, U u',
  },
  {
    classLevel: 'দ্বিতীয় শ্রেণি',
    subject: 'English for Today',
    term: '২য় প্রান্তিক',
    chapter: 'Days of the Week',
    type: 'সংক্ষিপ্ত প্রশ্ন',
    subCategory: 'Days of the Week',
    marks: 5,
    question: 'Write the names of the 7 days of the week in English.',
    answer: 'Saturday, Sunday, Monday, Tuesday, Wednesday, Thursday, Friday.',
  },
  {
    classLevel: 'তৃতীয় শ্রেণি',
    subject: 'English for Today',
    term: '২য় প্রান্তিক',
    chapter: 'Months of the Year',
    type: 'সংক্ষিপ্ত প্রশ্ন',
    subCategory: 'Calendar',
    marks: 6,
    question: 'Write the names of the 12 months of the year in English.',
    answer: 'January, February, March, April, May, June, July, August, September, October, November, December.',
  },
  {
    classLevel: 'চতুর্থ শ্রেণি',
    subject: 'English for Today',
    term: '৩য় প্রান্তিক',
    chapter: 'Unseen Comprehension & True/False',
    type: 'রচনামূলক প্রশ্ন',
    subCategory: 'Comprehension Q&A',
    marks: 8,
    question: 'Read the text: "Trees are our best friends. They give us oxygen, fruits, shade, and wood. They also prevent soil erosion and keep the environment cool. We should plant more trees." Answer: (a) Why are trees our best friends? (b) What should we do?',
    answer: '(a) Trees give us oxygen, fruits, shade, and wood, prevent soil erosion, and keep the environment cool. (b) We should plant more trees.',
  },
  {
    classLevel: 'পঞ্চম শ্রেণি',
    subject: 'English for Today',
    term: '৩য় প্রান্তিক',
    chapter: 'Unseen Comprehension & Short Questions',
    type: 'রচনামূলক প্রশ্ন',
    subCategory: 'Unseen Comprehension',
    marks: 10,
    question: 'Read the passage: "Begum Rokeya was a famous writer and social worker in undivided Bengal. She believed that women should have the same rights and opportunities as men. She fought for women’s education all her life and set up a school in Bhagalpur and later in Kolkata." Answer: (a) Who was Begum Rokeya? (b) What did she believe? (c) Write 2 sentences on her contribution.',
    answer: '(a) Begum Rokeya was a famous writer and social worker. (b) She believed that women should have equal rights and opportunities as men. (c) She fought tirelessly for women’s education and established schools for girls in Bhagalpur and Kolkata.',
  },
];

function buildExpandedEnglishPart2(): QuestionItem[] {
  const items: QuestionItem[] = [];
  let seq = 1;
  const nextId = (tag: string) => `qbx2-en-${tag}-${seq++}`;

  // ১) Translations (MCQ + Direct Translation)
  ENG_TRANSLATIONS.forEach((tr) => {
    items.push({
      id: nextId('tr-mcq'),
      classLevel: tr.classLevel,
      subject: 'English for Today',
      term: tr.term,
      chapter: tr.chapter,
      type: 'সঠিক উত্তর',
      subCategory: 'Translation (MCQ)',
      marks: 2,
      question: `Choose the correct English translation of: "${tr.bangla}"`,
      options: [
        `a) ${tr.wrongEngs[0]}`,
        `b) ${tr.english}`,
        `c) ${tr.wrongEngs[1]}`,
        `d) ${tr.wrongEngs[2]}`,
      ],
      answer: `b) ${tr.english}`,
    });
    items.push({
      id: nextId('tr-sq'),
      classLevel: tr.classLevel,
      subject: 'English for Today',
      term: tr.term,
      chapter: tr.chapter,
      type: 'সংক্ষিপ্ত প্রশ্ন',
      subCategory: 'Translate into English',
      marks: 2,
      question: `Translate into English: "${tr.bangla}"`,
      answer: tr.english,
    });
  });

  // ২) Rhyming Words
  RHYME_ITEMS.forEach((rh) => {
    items.push({
      id: nextId('rhyme'),
      classLevel: rh.classLevel,
      subject: 'English for Today',
      term: rh.term,
      chapter: 'Phonics & Rhyming Words',
      type: 'সঠিক উত্তর',
      subCategory: 'Rhyming Words',
      marks: 2,
      question: `Which word rhymes with "${rh.word}"?`,
      options: [
        `a) ${rh.wrongs[0]}`,
        `b) ${rh.wrongs[1]}`,
        `c) ${rh.rhyme}`,
        `d) ${rh.wrongs[2]}`,
      ],
      answer: `c) ${rh.rhyme}`,
    });
  });

  // ৩) Grammar Drills (MCQ + Fill-in)
  GRAMMAR_DRILLS.forEach((gd) => {
    items.push({
      id: nextId('gd-mcq'),
      classLevel: gd.classLevel,
      subject: 'English for Today',
      term: gd.term,
      chapter: gd.chapter,
      type: 'সঠিক উত্তর',
      subCategory: gd.subCategory,
      marks: 2,
      question: `Choose the right word: ${gd.blankSentence}`,
      options: gd.options,
      answer: gd.answer,
    });
    items.push({
      id: nextId('gd-fill'),
      classLevel: gd.classLevel,
      subject: 'English for Today',
      term: gd.term,
      chapter: gd.chapter,
      type: 'শূন্যস্থান পূরণ',
      subCategory: gd.subCategory,
      marks: 2,
      question: `Fill in the blank: ${gd.blankSentence}`,
      answer: gd.answer,
    });
  });

  // ৪) Past Forms of Verbs
  PAST_VERBS.forEach((pv) => {
    items.push({
      id: nextId('pv-mcq'),
      classLevel: pv.classLevel,
      subject: 'English for Today',
      term: pv.term,
      chapter: 'Verb Forms (Present & Past)',
      type: 'সঠিক উত্তর',
      subCategory: 'Past Form of Verb',
      marks: 2,
      question: `What is the past form of "${pv.present}"?`,
      options: [
        `a) ${pv.past}`,
        `b) ${pv.wrongs[0]}`,
        `c) ${pv.wrongs[1]}`,
        `d) ${pv.wrongs[2]}`,
      ],
      answer: `a) ${pv.past}`,
    });
  });

  // ৫) General Primary English Facts & Unseen Comprehension
  GENERAL_PRIMARY_ENGLISH_FACTS.forEach((g) => {
    items.push({
      id: nextId('gen'),
      ...g,
    });
  });

  return items;
}

export const QUESTION_BANK_EXPANDED_ENGLISH_PART2: QuestionItem[] = buildExpandedEnglishPart2();
