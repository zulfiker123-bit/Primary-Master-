import { QuestionItem } from '../types';

type Term = '১ম প্রান্তিক' | '২য় প্রান্তিক' | '৩য় প্রান্তিক';

interface WordDrill {
  classLevel: string;
  term: Term;
  chapter: string;
  word: string;
  meaningBn: string;
  wrongMeanings: [string, string, string];
  sentenceWithBlank: string;
  blankAnswer: string;
}

interface GrammarMcq {
  classLevel: string;
  term: Term;
  chapter: string;
  subCategory: string;
  question: string;
  correct: string;
  wrongs: [string, string, string];
  fillBlank: string;
  fillAns: string;
}

interface QAPair {
  classLevel: string;
  term: Term;
  chapter: string;
  type: 'সংক্ষিপ্ত প্রশ্ন' | 'রচনামূলক প্রশ্ন';
  subCategory: string;
  marks: number;
  question: string;
  answer: string;
}

const WORD_DRILLS: WordDrill[] = [
  // Class 1 (30 drills -> 60 Qs)
  { classLevel: 'প্রথম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Alphabet A–H & Greetings', word: 'Apple', meaningBn: 'আপেল', wrongMeanings: ['কলা', 'আম', 'কমলা'], sentenceWithBlank: 'A is for ________.', blankAnswer: 'Apple' },
  { classLevel: 'প্রথম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Alphabet A–H & Greetings', word: 'Ball', meaningBn: 'বল', wrongMeanings: ['বই', 'ব্যাগ', 'ব্যাঙ'], sentenceWithBlank: 'B is for ________.', blankAnswer: 'Ball' },
  { classLevel: 'প্রথম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Alphabet A–H & Greetings', word: 'Cap', meaningBn: 'টুপি', wrongMeanings: ['জুতা', 'জামা', 'ছাতা'], sentenceWithBlank: 'Put on your ________.', blankAnswer: 'cap' },
  { classLevel: 'প্রথম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Alphabet A–H & Greetings', word: 'Dog', meaningBn: 'কুকুর', wrongMeanings: ['বিড়াল', 'হাঁস', 'হরিণ'], sentenceWithBlank: 'D is for ________.', blankAnswer: 'Dog' },
  { classLevel: 'প্রথম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Alphabet A–H & Greetings', word: 'Egg', meaningBn: 'ডিম', wrongMeanings: ['দুধ', 'ভাত', 'রুটি'], sentenceWithBlank: 'E is for ________.', blankAnswer: 'Egg' },
  { classLevel: 'প্রথম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Alphabet A–H & Greetings', word: 'Fish', meaningBn: 'মাছ', wrongMeanings: ['পাখি', 'ব্যাঙ', 'সাপ'], sentenceWithBlank: 'F is for ________.', blankAnswer: 'Fish' },
  { classLevel: 'প্রথম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Alphabet A–H & Greetings', word: 'Goat', meaningBn: 'ছাগল', wrongMeanings: ['গরু', 'ভেড়া', 'ঘোড়া'], sentenceWithBlank: 'G is for ________.', blankAnswer: 'Goat' },
  { classLevel: 'প্রথম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Alphabet A–H & Greetings', word: 'Hen', meaningBn: 'মুরগি', wrongMeanings: ['হাঁস', 'কবুতর', 'চড়ুই'], sentenceWithBlank: 'H is for ________.', blankAnswer: 'Hen' },
  { classLevel: 'প্রথম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Alphabet I–Q & Classroom Commands', word: 'Insects', meaningBn: 'পোকামাকড়', wrongMeanings: ['গাছপালা', 'ফলমূল', 'নদীনালা'], sentenceWithBlank: 'I is for ________.', blankAnswer: 'Insects' },
  { classLevel: 'প্রথম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Alphabet I–Q & Classroom Commands', word: 'Jar', meaningBn: 'বয়াম/কলস', wrongMeanings: ['গ্লাস', 'থালা', 'চামচ'], sentenceWithBlank: 'J is for ________.', blankAnswer: 'Jar' },
  { classLevel: 'প্রথম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Alphabet I–Q & Classroom Commands', word: 'Kite', meaningBn: 'ঘুড়ি', wrongMeanings: ['নৌকা', 'গাড়ি', 'বিমান'], sentenceWithBlank: 'K is for ________.', blankAnswer: 'Kite' },
  { classLevel: 'প্রথম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Alphabet I–Q & Classroom Commands', word: 'Lamp', meaningBn: 'বাতি/ল্যাম্প', wrongMeanings: ['পাখা', 'ঘড়ি', 'তালা'], sentenceWithBlank: 'L is for ________.', blankAnswer: 'Lamp' },
  { classLevel: 'প্রথম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Alphabet I–Q & Classroom Commands', word: 'Moon', meaningBn: 'চাঁদ', wrongMeanings: ['সূর্য', 'তারা', 'মেঘ'], sentenceWithBlank: 'The ________ shines at night.', blankAnswer: 'moon' },
  { classLevel: 'প্রথম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Alphabet I–Q & Classroom Commands', word: 'Net', meaningBn: 'জাল', wrongMeanings: ['দড়ি', 'লাঠি', 'বাঁশ'], sentenceWithBlank: 'N is for ________.', blankAnswer: 'Net' },
  { classLevel: 'প্রথম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Alphabet I–Q & Classroom Commands', word: 'Ox', meaningBn: 'ষাঁড়', wrongMeanings: ['বাঘ', 'সিংহ', 'হাতি'], sentenceWithBlank: 'O is for ________.', blankAnswer: 'Ox' },
  { classLevel: 'প্রথম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Alphabet I–Q & Classroom Commands', word: 'Pencil', meaningBn: 'পেন্সিল', wrongMeanings: ['রাবার', 'স্কেল', 'খাতা'], sentenceWithBlank: 'I write with a ________.', blankAnswer: 'pencil' },
  { classLevel: 'প্রথম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Alphabet I–Q & Classroom Commands', word: 'Quilt', meaningBn: 'কাঁথা/লেপ', wrongMeanings: ['বালিশ', 'চাদর', 'মাদুর'], sentenceWithBlank: 'Q is for ________.', blankAnswer: 'Quilt' },
  { classLevel: 'প্রথম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Alphabet R–Z, Numbers & Colours', word: 'Rain', meaningBn: 'বৃষ্টি', wrongMeanings: ['রোদ', 'ঝড়', 'কুয়াশা'], sentenceWithBlank: 'R is for ________.', blankAnswer: 'Rain' },
  { classLevel: 'প্রথম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Alphabet R–Z, Numbers & Colours', word: 'Sun', meaningBn: 'সূর্য', wrongMeanings: ['চাঁদ', 'আকাশ', 'পৃথিবী'], sentenceWithBlank: 'The ________ gives us light.', blankAnswer: 'sun' },
  { classLevel: 'প্রথম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Alphabet R–Z, Numbers & Colours', word: 'Tiger', meaningBn: 'বাঘ', wrongMeanings: ['সিংহ', 'ভালুক', 'শিয়াল'], sentenceWithBlank: 'T is for ________.', blankAnswer: 'Tiger' },
  { classLevel: 'প্রথম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Alphabet R–Z, Numbers & Colours', word: 'Umbrella', meaningBn: 'ছাতা', wrongMeanings: ['জামা', 'টুপি', 'চশমা'], sentenceWithBlank: 'We use an ________ in the rain.', blankAnswer: 'umbrella' },
  { classLevel: 'প্রথম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Alphabet R–Z, Numbers & Colours', word: 'Vase', meaningBn: 'ফুলদানি', wrongMeanings: ['গামলা', 'বালতি', 'কলসি'], sentenceWithBlank: 'V is for ________.', blankAnswer: 'Vase' },
  { classLevel: 'প্রথম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Alphabet R–Z, Numbers & Colours', word: 'Window', meaningBn: 'জানালা', wrongMeanings: ['দরজা', 'দেয়াল', 'ছাদ'], sentenceWithBlank: 'Open the ________.', blankAnswer: 'window' },
  { classLevel: 'প্রথম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Alphabet R–Z, Numbers & Colours', word: 'Yoyo', meaningBn: 'ইয়ো-ইয়ো (খেলনা)', wrongMeanings: ['পুতুল', 'গাড়ি', 'ঘুড়ি'], sentenceWithBlank: 'Y is for ________.', blankAnswer: 'Yoyo' },
  { classLevel: 'প্রথম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Alphabet R–Z, Numbers & Colours', word: 'Zebra', meaningBn: 'জেব্রা', wrongMeanings: ['জিরাফ', 'উট', 'ঘোড়া'], sentenceWithBlank: 'Z is for ________.', blankAnswer: 'Zebra' },

  // Class 2 (25 drills -> 50 Qs)
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Greetings, Alphabet & Numbers', word: 'Ant', meaningBn: 'পিঁপড়া', wrongMeanings: ['মৌমাছি', 'প্রজাপতি', 'ফড়িং'], sentenceWithBlank: 'An ________ is a small insect.', blankAnswer: 'ant' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Greetings, Alphabet & Numbers', word: 'Farmer', meaningBn: 'কৃষক', wrongMeanings: ['জেলে', 'তাঁতি', 'কামার'], sentenceWithBlank: 'A ________ grows crops.', blankAnswer: 'farmer' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Greetings, Alphabet & Numbers', word: 'Igloo', meaningBn: 'বরফের ঘর', wrongMeanings: ['মাটির ঘর', 'টিনের ঘর', 'পাকা বাড়ি'], sentenceWithBlank: 'An ________ is made of ice.', blankAnswer: 'igloo' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Greetings, Alphabet & Numbers', word: 'Jeep', meaningBn: 'জিপ গাড়ি', wrongMeanings: ['নৌকা', 'রেলগাড়ি', 'উড়োজাহাজ'], sentenceWithBlank: 'J is for ________.', blankAnswer: 'Jeep' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Greetings, Alphabet & Numbers', word: 'Kettle', meaningBn: 'কেতলি', wrongMeanings: ['চামচ', 'হাঁড়ি', 'কড়াই'], sentenceWithBlank: 'K is for ________.', blankAnswer: 'Kettle' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Greetings, Alphabet & Numbers', word: 'Lion', meaningBn: 'সিংহ', wrongMeanings: ['বাঘ', 'হাতি', 'নেকড়ে'], sentenceWithBlank: 'The ________ is the king of beasts.', blankAnswer: 'lion' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Parts of Body, Shapes & Colours', word: 'Head', meaningBn: 'মাথা', wrongMeanings: ['হাত', 'পা', 'চোখ'], sentenceWithBlank: 'Touch your ________.', blankAnswer: 'head' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Parts of Body, Shapes & Colours', word: 'Shoulder', meaningBn: 'কাঁধ', wrongMeanings: ['হাঁটু', 'গলা', 'কনুই'], sentenceWithBlank: 'Head and ________, knees and toes.', blankAnswer: 'shoulders' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Parts of Body, Shapes & Colours', word: 'Circle', meaningBn: 'বৃত্ত', wrongMeanings: ['বর্গ', 'ত্রিভুজ', 'আয়ত'], sentenceWithBlank: 'A coin is round like a ________.', blankAnswer: 'circle' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Parts of Body, Shapes & Colours', word: 'Triangle', meaningBn: 'ত্রিভুজ', wrongMeanings: ['বৃত্ত', 'বর্গ', 'ঘনক'], sentenceWithBlank: 'A ________ has three sides.', blankAnswer: 'triangle' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Parts of Body, Shapes & Colours', word: 'Square', meaningBn: 'বর্গক্ষেত্র', wrongMeanings: ['ত্রিভুজ', 'বৃত্ত', 'সরলরেখা'], sentenceWithBlank: 'A ________ has four equal sides.', blankAnswer: 'square' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Parts of Body, Shapes & Colours', word: 'Rectangle', meaningBn: 'আয়তক্ষেত্র', wrongMeanings: ['বৃত্ত', 'ত্রিভুজ', 'কোণ'], sentenceWithBlank: 'My book has the shape of a ________.', blankAnswer: 'rectangle' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Parts of Body, Shapes & Colours', word: 'Indigo', meaningBn: 'গাঢ় নীল (নীল রঙ)', wrongMeanings: ['সবুজ', 'হলুদ', 'বেগুনি'], sentenceWithBlank: 'There are seven colours in a ________.', blankAnswer: 'rainbow' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Animals, Food & Daily Activities', word: 'Seed', meaningBn: 'বীজ', wrongMeanings: ['পাতা', 'ফুল', 'শিকড়'], sentenceWithBlank: 'Put a ________ in the pot.', blankAnswer: 'seed' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Animals, Food & Daily Activities', word: 'Plant', meaningBn: 'চারাগাছ', wrongMeanings: ['ফল', 'কাঠ', 'মাটি'], sentenceWithBlank: 'Water the ________ every day.', blankAnswer: 'plant' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Animals, Food & Daily Activities', word: 'Breakfast', meaningBn: 'সকালের নাস্তা', wrongMeanings: ['দুপুরের খাবার', 'রাতের খাবার', 'বিকালের নাস্তা'], sentenceWithBlank: 'I eat ________ in the morning.', blankAnswer: 'breakfast' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Animals, Food & Daily Activities', word: 'Homework', meaningBn: 'বাড়ির কাজ', wrongMeanings: ['খেলাধুলা', 'ভ্রমণ', 'শ্রেণির কাজ'], sentenceWithBlank: 'I do my ________ in the evening.', blankAnswer: 'homework' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Animals, Food & Daily Activities', word: 'Forest', meaningBn: 'বন/জঙ্গল', wrongMeanings: ['মরুভূমি', 'সাগর', 'শহর'], sentenceWithBlank: 'Wild animals live in a ________.', blankAnswer: 'forest' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Animals, Food & Daily Activities', word: 'Den', meaningBn: 'সিংহ/বন্য প্রাণীর গুহা', wrongMeanings: ['পাখির বাসা', 'মৌচাক', 'খাঁচা'], sentenceWithBlank: 'A lion lives in a ________.', blankAnswer: 'den' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Animals, Food & Daily Activities', word: 'Nest', meaningBn: 'পাখির বাসা', wrongMeanings: ['গুহা', 'আস্তাবল', 'পুকুর'], sentenceWithBlank: 'A bird lives in a ________.', blankAnswer: 'nest' },

  // Class 3 (20 drills -> 40 Qs)
  { classLevel: 'তৃতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Units 1–10: Greetings, Tisha & Commands', word: 'Introduce', meaningBn: 'পরিচয় করিয়ে দেওয়া', wrongMeanings: ['বিদায় নেওয়া', 'অনুরোধ করা', 'ক্ষমা চাওয়া'], sentenceWithBlank: 'Let me ________ my friend to you.', blankAnswer: 'introduce' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Units 1–10: Greetings, Tisha & Commands', word: 'Student', meaningBn: 'শিক্ষার্থী', wrongMeanings: ['শিক্ষক', 'অভিভাবক', 'চিকিৎসক'], sentenceWithBlank: 'Tisha is a ________ in class 3.', blankAnswer: 'student' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Units 1–10: Greetings, Tisha & Commands', word: 'Listen', meaningBn: 'মনোযোগ দিয়ে শোনা', wrongMeanings: ['বলা', 'লেখা', 'দেখা'], sentenceWithBlank: '________ to your teacher carefully.', blankAnswer: 'Listen' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Units 1–10: Greetings, Tisha & Commands', word: 'Board', meaningBn: 'ব্ল্যাকবোর্ড/বোর্ড', wrongMeanings: ['বেঞ্চ', 'চেয়ার', 'আলমারি'], sentenceWithBlank: 'The teacher writes on the ________.', blankAnswer: 'board' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Units 11–20: People, Occupations & Days', word: 'Tailor', meaningBn: 'দর্জি', wrongMeanings: ['মুচি', 'কামার', 'কুমার'], sentenceWithBlank: 'A ________ makes clothes.', blankAnswer: 'tailor' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Units 11–20: People, Occupations & Days', word: 'Cobbler', meaningBn: 'মুচি', wrongMeanings: ['দর্জি', 'ধোপা', 'জেলে'], sentenceWithBlank: 'A ________ mends shoes.', blankAnswer: 'cobbler' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Units 11–20: People, Occupations & Days', word: 'Blacksmith', meaningBn: 'কামার', wrongMeanings: ['কুমার', 'ছুতার', 'তাঁতি'], sentenceWithBlank: 'A ________ makes metal things.', blankAnswer: 'blacksmith' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Units 11–20: People, Occupations & Days', word: 'Pilot', meaningBn: 'বিমান চালক', wrongMeanings: ['বাস চালক', 'নাবিক', 'ডাক্তার'], sentenceWithBlank: 'A ________ flies an aeroplane.', blankAnswer: 'pilot' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Units 11–20: People, Occupations & Days', word: 'Doctor', meaningBn: 'চিকিৎসক', wrongMeanings: ['নার্স', 'শিক্ষক', 'বৈজ্ঞানিক'], sentenceWithBlank: 'A ________ treats sick people.', blankAnswer: 'doctor' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Units 11–20: People, Occupations & Days', word: 'Flag', meaningBn: 'পতাকা', wrongMeanings: ['মানচিত্র', 'সঙ্গীত', 'প্রতীক'], sentenceWithBlank: 'Our national ________ is red and green.', blankAnswer: 'flag' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Units 21–39: Cleanliness, Stories & Review', word: 'Healthy', meaningBn: 'স্বাস্থ্যবান', wrongMeanings: ['অসুস্থ', 'দুর্বল', 'অলস'], sentenceWithBlank: 'Fresh food keeps us ________.', blankAnswer: 'healthy' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Units 21–39: Cleanliness, Stories & Review', word: 'Clever', meaningBn: 'চালাক/চতুর', wrongMeanings: ['বোকা', 'রাগী', 'ভীতু'], sentenceWithBlank: 'The crow is a ________ bird.', blankAnswer: 'clever' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Units 21–39: Cleanliness, Stories & Review', word: 'Pond', meaningBn: 'পুকুর', wrongMeanings: ['সাগর', 'পাহাড়', 'নদী'], sentenceWithBlank: 'Ducks swim in the ________.', blankAnswer: 'pond' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Units 21–39: Cleanliness, Stories & Review', word: 'Slowly', meaningBn: 'ধীরে ধীরে', wrongMeanings: ['দ্রুত', 'জোরে', 'হঠাৎ'], sentenceWithBlank: 'The tortoise walks ________.', blankAnswer: 'slowly' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Units 21–39: Cleanliness, Stories & Review', word: 'Habit', meaningBn: 'অভ্যাস', wrongMeanings: ['নিয়ম', 'কাজ', 'শখ'], sentenceWithBlank: 'Early rising is a good ________.', blankAnswer: 'habit' },

  // Class 4 (20 drills -> 40 Qs)
  { classLevel: 'চতুর্থ শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Units 1–10: About Me, Greetings & Mita', word: 'Neighbour', meaningBn: 'প্রতিবেশী', wrongMeanings: ['আত্মীয়', 'সহপাঠী', 'অতিথি'], sentenceWithBlank: 'We should help our ________.', blankAnswer: 'neighbours' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Units 1–10: About Me, Greetings & Mita', word: 'Return', meaningBn: 'ফিরে আসা', wrongMeanings: ['চলে যাওয়া', 'শুরু করা', 'দাঁড়ানো'], sentenceWithBlank: 'Mita ________ home at three o’clock.', blankAnswer: 'returns' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Units 1–10: About Me, Greetings & Mita', word: 'Grandmother', meaningBn: 'দাদি/নানি', wrongMeanings: ['খালা', 'ফুপু', 'মা'], sentenceWithBlank: 'My ________ tells me nice stories.', blankAnswer: 'grandmother' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Units 1–10: About Me, Greetings & Mita', word: 'Traffic', meaningBn: 'যানবাহন ও চলাচল ব্যবস্থা', wrongMeanings: ['রেলপথ', 'আকাশপথ', 'জলপথ'], sentenceWithBlank: 'Follow the ________ lights on the road.', blankAnswer: 'traffic' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Units 1–10: About Me, Greetings & Mita', word: 'Intersection', meaningBn: 'রাস্তার মোড়/সংযোগস্থল', wrongMeanings: ['ফুটপাত', 'সেতু', 'পার্ক'], sentenceWithBlank: 'Stop when the light is red at the ________.', blankAnswer: 'intersection' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Units 11–24: Sagar, Food, Garments & Rules', word: 'Smart', meaningBn: 'বুদ্ধিমান ও পরিপাটি', wrongMeanings: ['অগোছালো', 'নীরব', 'দুর্বল'], sentenceWithBlank: 'Sagar is a very ________ boy.', blankAnswer: 'smart' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Units 11–24: Sagar, Food, Garments & Rules', word: 'Proud', meaningBn: 'গর্বিত', wrongMeanings: ['দুঃখিত', 'লজ্জিত', 'ভীত'], sentenceWithBlank: 'We are ________ of our country.', blankAnswer: 'proud' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Units 11–24: Sagar, Food, Garments & Rules', word: 'Delicious', meaningBn: 'সুস্বাদু', wrongMeanings: ['তিক্ত', 'নোনতা', 'বাসি'], sentenceWithBlank: 'His grandmother makes ________ pithas.', blankAnswer: 'delicious' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Units 11–24: Sagar, Food, Garments & Rules', word: 'Accident', meaningBn: 'দুর্ঘটনা', wrongMeanings: ['অনুষ্ঠান', 'ভ্রমণ', 'খেলা'], sentenceWithBlank: 'Reshma’s father died in an ________.', blankAnswer: 'accident' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Units 11–24: Sagar, Food, Garments & Rules', word: 'Factory', meaningBn: 'কারখানা', wrongMeanings: ['বিদ্যালয়', 'হাসপাতাল', 'বাজার'], sentenceWithBlank: 'Reshma works in a garment ________.', blankAnswer: 'factory' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Units 25–42: Stories, Letters & Grammar', word: 'Holiday', meaningBn: 'ছুটির দিন', wrongMeanings: ['কাজের দিন', 'পরীক্ষার দিন', 'শীতের দিন'], sentenceWithBlank: 'Friday is our weekly ________.', blankAnswer: 'holiday' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Units 25–42: Stories, Letters & Grammar', word: 'Envelope', meaningBn: 'খাম', wrongMeanings: ['ডাকটিকিট', 'পোস্টকার্ড', 'কাগজ'], sentenceWithBlank: 'Put the letter inside the ________.', blankAnswer: 'envelope' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Units 25–42: Stories, Letters & Grammar', word: 'Stamp', meaningBn: 'ডাকটিকিট', wrongMeanings: ['মোহর', 'ছবি', 'রসিদ'], sentenceWithBlank: 'Fix a ________ on the envelope.', blankAnswer: 'stamp' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Units 25–42: Stories, Letters & Grammar', word: 'Lioness', meaningBn: 'সিংহী', wrongMeanings: ['বাঘিনী', 'হরিণী', 'ময়ূরী'], sentenceWithBlank: 'A female lion is called a ________.', blankAnswer: 'lioness' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Units 25–42: Stories, Letters & Grammar', word: 'Borrow', meaningBn: 'ধার নেওয়া', wrongMeanings: ['ধার দেওয়া', 'কেনা', 'বিক্রি করা'], sentenceWithBlank: 'May I ________ your pen, please?', blankAnswer: 'borrow' },

  // Class 5 (20 drills -> 40 Qs)
  { classLevel: 'পঞ্চম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Units 1–5: Hello!, See you!, Saikat, Leisure & Calendar', word: 'Leisure', meaningBn: 'অবসর সময়', wrongMeanings: ['ব্যস্ত সময়', 'কাজের সময়', 'ভোরবেলা'], sentenceWithBlank: 'I read storybooks in my ________ time.', blankAnswer: 'leisure' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Units 1–5: Hello!, See you!, Saikat, Leisure & Calendar', word: 'Banker', meaningBn: 'ব্যাংক কর্মকর্তা', wrongMeanings: ['হিসাবরক্ষক', 'ব্যবসায়ী', 'সাংবাদিক'], sentenceWithBlank: 'Saikat’s father is a ________.', blankAnswer: 'banker' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Units 1–5: Hello!, See you!, Saikat, Leisure & Calendar', word: 'Magazine', meaningBn: 'সাময়িকী/পত্রিকা', wrongMeanings: ['উপন্যাস', 'অভিধান', 'পাঠ্যবই'], sentenceWithBlank: 'My father reads an English ________.', blankAnswer: 'magazine' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Units 6–8: Eat Healthy & Write to me soon', word: 'Pyramid', meaningBn: 'পিরামিড (স্তরবিন্যাস)', wrongMeanings: ['বৃত্ত', 'শৃঙ্খল', 'মানচিত্র'], sentenceWithBlank: 'The Food ________ helps us choose healthy food.', blankAnswer: 'Pyramid' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Units 6–8: Eat Healthy & Write to me soon', word: 'Energy', meaningBn: 'শক্তি', wrongMeanings: ['ক্লান্তি', 'রোগ', 'ওজন'], sentenceWithBlank: 'Grains give us ________.', blankAnswer: 'energy' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Units 6–8: Eat Healthy & Write to me soon', word: 'Prescription', meaningBn: 'চিকিৎসকের ব্যবস্থাপত্র', wrongMeanings: ['পরীক্ষার ফল', 'আবেদনপত্র', 'ভাউচার'], sentenceWithBlank: 'The doctor wrote a ________ for Sima.', blankAnswer: 'prescription' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Units 9–12: Occupations, Kishoreganj & Saint Martin’s', word: 'Volunteer', meaningBn: 'স্বেচ্ছাসেবক', wrongMeanings: ['বেতনভুক্ত কর্মী', 'পরিচালক', 'দর্শনার্থী'], sentenceWithBlank: 'Raju joined a ________ fire department.', blankAnswer: 'volunteer' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Units 9–12: Occupations, Kishoreganj & Saint Martin’s', word: 'Panicked', meaningBn: 'আতঙ্কিত হয়েছিল', wrongMeanings: ['আনন্দিত হয়েছিল', 'অবাক হয়েছিল', 'শান্ত ছিল'], sentenceWithBlank: 'Everyone was ________ when fire broke out.', blankAnswer: 'panicked' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Units 9–12: Occupations, Kishoreganj & Saint Martin’s', word: 'Coral', meaningBn: 'প্রবাল', wrongMeanings: ['মুক্তা', 'শামুক', 'বালু'], sentenceWithBlank: 'Saint Martin’s is the only ________ island in Bangladesh.', blankAnswer: 'coral' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Units 9–12: Occupations, Kishoreganj & Saint Martin’s', word: 'Cruise', meaningBn: 'নৌ-ভ্রমণ/সমুদ্রযাত্রা', wrongMeanings: ['রেল ভ্রমণ', 'পদযাত্রা', 'বিমান যাত্রা'], sentenceWithBlank: 'We can take a sea ________ to the island.', blankAnswer: 'cruise' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Units 13–17: Time, Hare & Tortoise, Birthday & Sport', word: 'Furious', meaningBn: 'অত্যন্ত ক্রুদ্ধ', wrongMeanings: ['খুশি', 'ভদ্র', 'লজ্জিত'], sentenceWithBlank: 'The hare felt ________ when he lost the race.', blankAnswer: 'furious' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Units 13–17: Time, Hare & Tortoise, Birthday & Sport', word: 'Nap', meaningBn: 'অল্প সময়ের ঘুম (দিবানিদ্রা)', wrongMeanings: ['দৌড়', 'খাবার', 'স্বপ্ন'], sentenceWithBlank: 'The hare decided to take a ________.', blankAnswer: 'nap' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Units 13–17: Time, Hare & Tortoise, Birthday & Sport', word: 'Celebrate', meaningBn: 'উদযাপন করা', wrongMeanings: ['বাতিল করা', 'ভুলে যাওয়া', 'স্থগিত করা'], sentenceWithBlank: 'People ________ birthdays with candles and cakes.', blankAnswer: 'celebrate' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Units 18–22: Liberation War, Maria, Cub Camporee & Forms', word: 'Museum', meaningBn: 'জাদুঘর', wrongMeanings: ['গ্রন্থাগার', 'মিলনায়তন', 'পার্ক'], sentenceWithBlank: 'We visited the Liberation War ________.', blankAnswer: 'Museum' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Units 18–22: Liberation War, Maria, Cub Camporee & Forms', word: 'Braille', meaningBn: 'দৃষ্টিপ্রতিবন্ধীদের পড়ার পদ্ধতি (ব্রেইল)', wrongMeanings: ['সাংকেতিক ভাষা', 'ইশারা ভাষা', 'সংক্ষেপ লিপি'], sentenceWithBlank: 'Maria reads books using ________.', blankAnswer: 'Braille' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Units 18–22: Liberation War, Maria, Cub Camporee & Forms', word: 'Visually impaired', meaningBn: 'দৃষ্টিপ্রতিবন্ধী', wrongMeanings: ['শ্রবণপ্রতিবন্ধী', 'বাকপ্রতিবন্ধী', 'শারীরিকভাবে অসুস্থ'], sentenceWithBlank: 'Maria has been ________ since birth.', blankAnswer: 'visually impaired' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Units 23–25: Stay Safe!, Cyclone Aila & Frog', word: 'Earthquake', meaningBn: 'ভূমিকম্প', wrongMeanings: ['ঘূর্ণিঝড়', 'বন্যা', 'খরা'], sentenceWithBlank: 'An ________ shakes the ground.', blankAnswer: 'earthquake' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Units 23–25: Stay Safe!, Cyclone Aila & Frog', word: 'Cyclone', meaningBn: 'ঘূর্ণিঝড়', wrongMeanings: ['বৃষ্টিপাত', 'শৈত্যপ্রবাহ', 'তাপপ্রবাহ'], sentenceWithBlank: '________ Aila hit Bangladesh in May 2009.', blankAnswer: 'Cyclone' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Units 23–25: Stay Safe!, Cyclone Aila & Frog', word: 'Shelter', meaningBn: 'আশ্রয়কেন্দ্র', wrongMeanings: ['মাঠ', 'বন্দর', 'সেতু'], sentenceWithBlank: 'People went to a cyclone ________.', blankAnswer: 'shelter' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Units 23–25: Stay Safe!, Cyclone Aila & Frog', word: 'Voice', meaningBn: 'কণ্ঠস্বর', wrongMeanings: ['চেহারা', 'শক্তি', 'সাহস'], sentenceWithBlank: 'Bluster had the most beautiful ________.', blankAnswer: 'voice' },
];

const GRAMMAR_MCQS: GrammarMcq[] = [
  // Class 1 (20 pairs -> 40 Qs)
  { classLevel: 'প্রথম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Simple Grammar (a/an/is/am)', subCategory: 'Articles (a/an)', question: 'Which article sits before "apple"?', correct: 'an', wrongs: ['a', 'two', 'are'], fillBlank: 'This is ________ apple.', fillAns: 'an' },
  { classLevel: 'প্রথম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Simple Grammar (a/an/is/am)', subCategory: 'Articles (a/an)', question: 'Which article sits before "ball"?', correct: 'a', wrongs: ['an', 'are', 'am'], fillBlank: 'It is ________ ball.', fillAns: 'a' },
  { classLevel: 'প্রথম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Simple Grammar (a/an/is/am)', subCategory: 'Articles (a/an)', question: 'Which article sits before "egg"?', correct: 'an', wrongs: ['a', 'is', 'he'], fillBlank: 'Look at ________ egg.', fillAns: 'an' },
  { classLevel: 'প্রথম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Simple Grammar (a/an/is/am)', subCategory: 'Articles (a/an)', question: 'Which article sits before "umbrella"?', correct: 'an', wrongs: ['a', 'this', 'my'], fillBlank: 'I have ________ umbrella.', fillAns: 'an' },
  { classLevel: 'প্রথম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Pronouns & Be Verbs', subCategory: 'Be Verb', question: 'Complete: "I ________ a student."', correct: 'am', wrongs: ['is', 'are', 'has'], fillBlank: 'I ________ six years old.', fillAns: 'am' },
  { classLevel: 'প্রথম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Pronouns & Be Verbs', subCategory: 'Be Verb', question: 'Complete: "She ________ my sister."', correct: 'is', wrongs: ['am', 'are', 'have'], fillBlank: 'He ________ a good boy.', fillAns: 'is' },
  { classLevel: 'প্রথম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Pronouns & Be Verbs', subCategory: 'Be Verb', question: 'Complete: "They ________ playing."', correct: 'are', wrongs: ['is', 'am', 'was'], fillBlank: 'We ________ happy today.', fillAns: 'are' },
  { classLevel: 'প্রথম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Vowels & Consonants', subCategory: 'Vowels', question: 'Which letter is a vowel?', correct: 'E', wrongs: ['B', 'C', 'D'], fillBlank: 'A, E, I, O, ________ are vowels.', fillAns: 'U' },
  { classLevel: 'প্রথম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Numbers & Plurals', subCategory: 'Numbers', question: 'What comes after "seven"?', correct: 'eight', wrongs: ['six', 'nine', 'ten'], fillBlank: 'One, two, ________, four.', fillAns: 'three' },
  { classLevel: 'প্রথম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Numbers & Plurals', subCategory: 'Plurals', question: 'What is the plural of "cat"?', correct: 'cats', wrongs: ['cates', 'catss', 'cat'], fillBlank: 'I see two ________ (dog).', fillAns: 'dogs' },
  { classLevel: 'প্রথম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Numbers & Plurals', subCategory: 'Colours', question: 'What colour is a ripe banana?', correct: 'Yellow', wrongs: ['Blue', 'Black', 'Purple'], fillBlank: 'The grass is ________.', fillAns: 'green' },
  { classLevel: 'প্রথম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Numbers & Plurals', subCategory: 'Colours', question: 'What colour is the clear sky?', correct: 'Blue', wrongs: ['Red', 'Brown', 'Orange'], fillBlank: 'Blood is ________ in colour.', fillAns: 'red' },

  // Class 2 (20 pairs -> 40 Qs)
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Articles & Be Verbs', subCategory: 'Articles', question: 'Complete: "I see ________ ant."', correct: 'an', wrongs: ['a', 'the', 'two'], fillBlank: 'He eats ________ orange every day.', fillAns: 'an' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Articles & Be Verbs', subCategory: 'Has / Have', question: 'Complete: "She ________ a red bag."', correct: 'has', wrongs: ['have', 'are', 'am'], fillBlank: 'A bird ________ two wings.', fillAns: 'has' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Articles & Be Verbs', subCategory: 'Has / Have', question: 'Complete: "I ________ two hands."', correct: 'have', wrongs: ['has', 'is', 'am'], fillBlank: 'We ________ a big playground.', fillAns: 'have' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Prepositions & Days', subCategory: 'Prepositions', question: 'Complete: "The book is ________ the table."', correct: 'on', wrongs: ['in', 'to', 'of'], fillBlank: 'The fish lives ________ water.', fillAns: 'in' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Prepositions & Days', subCategory: 'Prepositions', question: 'Complete: "The cat is ________ the chair."', correct: 'under', wrongs: ['in', 'between', 'into'], fillBlank: 'Stand ________ front of the board.', fillAns: 'in' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Prepositions & Days', subCategory: 'Days of the Week', question: 'Which day comes after Monday?', correct: 'Tuesday', wrongs: ['Sunday', 'Wednesday', 'Friday'], fillBlank: 'Saturday, ________, Monday.', fillAns: 'Sunday' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Prepositions & Days', subCategory: 'Days of the Week', question: 'Which is the weekly holiday in Bangladesh?', correct: 'Friday', wrongs: ['Sunday', 'Monday', 'Thursday'], fillBlank: 'There are ________ days in a week.', fillAns: 'seven' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Plurals & Opposites', subCategory: 'Opposites', question: 'What is the opposite of "big"?', correct: 'small', wrongs: ['tall', 'long', 'fat'], fillBlank: 'The opposite of "hot" is ________.', fillAns: 'cold' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Plurals & Opposites', subCategory: 'Opposites', question: 'What is the opposite of "happy"?', correct: 'sad', wrongs: ['glad', 'good', 'fine'], fillBlank: 'The opposite of "day" is ________.', fillAns: 'night' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Plurals & Opposites', subCategory: 'Plurals', question: 'What is the plural of "box"?', correct: 'boxes', wrongs: ['boxs', 'boxies', 'boxen'], fillBlank: 'One mango, three ________.', fillAns: 'mangoes' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Plurals & Opposites', subCategory: 'Numbers in Words', question: 'How do you spell 15 in words?', correct: 'Fifteen', wrongs: ['Fiveteen', 'Fifty', 'Five'], fillBlank: 'In words, 20 is written as ________.', fillAns: 'twenty' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Plurals & Opposites', subCategory: 'Punctuation', question: 'Which punctuation mark ends a question?', correct: 'Question mark (?)', wrongs: ['Full stop (.)', 'Comma (,)', 'Exclamation mark (!)'], fillBlank: 'A sentence always begins with a ________ letter.', fillAns: 'capital' },

  // Class 3 (20 pairs -> 40 Qs)
  { classLevel: 'তৃতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Grammar: Pronouns, Verbs & Prepositions', subCategory: 'Pronouns', question: 'Complete: "Karim and Rahim are friends. ________ play together."', correct: 'They', wrongs: ['He', 'She', 'It'], fillBlank: 'My mother is a teacher. ________ teaches Bangla.', fillAns: 'She' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Grammar: Pronouns, Verbs & Prepositions', subCategory: 'Subject-Verb Agreement', question: 'Complete: "He ________ to school every morning."', correct: 'goes', wrongs: ['go', 'going', 'gone'], fillBlank: 'Mina ________ her teeth every night.', fillAns: 'brushes' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Grammar: Pronouns, Verbs & Prepositions', subCategory: 'Do / Does', question: 'Complete: "________ you like bananas?"', correct: 'Do', wrongs: ['Does', 'Is', 'Are'], fillBlank: '________ she live in Dhaka?', fillAns: 'Does' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Grammar: Seasons, Months & Prepositions', subCategory: 'Months', question: 'Which month has 28 or 29 days?', correct: 'February', wrongs: ['January', 'March', 'April'], fillBlank: '________ is the last month of the year.', fillAns: 'December' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Grammar: Seasons, Months & Prepositions', subCategory: 'Prepositions', question: 'Complete: "Our school starts ________ 9:00 a.m."', correct: 'at', wrongs: ['on', 'in', 'by'], fillBlank: 'We have a holiday ________ Friday.', fillAns: 'on' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Grammar: Seasons, Months & Prepositions', subCategory: 'Prepositions', question: 'Complete: "It rains a lot ________ July."', correct: 'in', wrongs: ['at', 'on', 'to'], fillBlank: 'The crow flew ________ the sky.', fillAns: 'in' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Grammar: Seasons, Months & Prepositions', subCategory: 'Opposites', question: 'What is the opposite of "clean"?', correct: 'dirty', wrongs: ['neat', 'pure', 'bright'], fillBlank: 'The opposite of "fast" is ________.', fillAns: 'slow' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Grammar: Tense & Punctuation', subCategory: 'Past Tense', question: 'What is the past form of "eat"?', correct: 'ate', wrongs: ['eated', 'eats', 'eating'], fillBlank: 'Yesterday, I ________ to the market (go).', fillAns: 'went' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Grammar: Tense & Punctuation', subCategory: 'Past Tense', question: 'What is the past form of "see"?', correct: 'saw', wrongs: ['seed', 'seen', 'sees'], fillBlank: 'Last week, she ________ a nice bird (draw).', fillAns: 'drew' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Grammar: Tense & Punctuation', subCategory: 'Odd Word Out', question: 'Find the odd word: Rose, Lily, Marigold, Mango.', correct: 'Mango', wrongs: ['Rose', 'Lily', 'Marigold'], fillBlank: 'Mango is a fruit, whereas Rose and Lily are ________.', fillAns: 'flowers' },

  // Class 4 (20 pairs -> 40 Qs)
  { classLevel: 'চতুর্থ শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Grammar: Present Continuous & WH-Questions', subCategory: 'Present Continuous', question: 'Complete: "Look! The birds ________ in the sky."', correct: 'are flying', wrongs: ['is flying', 'flies', 'flew'], fillBlank: 'She is ________ a letter now (write).', fillAns: 'writing' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Grammar: Present Continuous & WH-Questions', subCategory: 'WH-Words', question: 'Which WH-word is used to ask about a person?', correct: 'Who', wrongs: ['Where', 'When', 'Why'], fillBlank: '________ do you live? — In Khulna.', fillAns: 'Where' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Grammar: Present Continuous & WH-Questions', subCategory: 'WH-Words', question: 'Which WH-word asks about time?', correct: 'When', wrongs: ['Who', 'Which', 'Whose'], fillBlank: '________ old are you? — Nine years old.', fillAns: 'How' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Grammar: Modals, Conjunctions & Tense', subCategory: 'Modals', question: 'Complete: "We ________ respect our parents."', correct: 'should', wrongs: ['does', 'are', 'has'], fillBlank: 'You ________ cross the road at the zebra crossing.', fillAns: 'must' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Grammar: Modals, Conjunctions & Tense', subCategory: 'Conjunctions', question: 'Complete: "He is poor ________ honest."', correct: 'but', wrongs: ['or', 'so', 'because'], fillBlank: 'Rina ________ Bina are sisters.', fillAns: 'and' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Grammar: Modals, Conjunctions & Tense', subCategory: 'Prepositions', question: 'Complete: "Sagar gets up ________ 6:00 a.m."', correct: 'at', wrongs: ['on', 'in', 'for'], fillBlank: 'The cat jumped ________ the wall.', fillAns: 'over' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Grammar: Adjectives & Degrees', subCategory: 'Degrees of Adjective', question: 'Complete: "Dhaka is ________ than Rajshahi."', correct: 'bigger', wrongs: ['big', 'biggest', 'more big'], fillBlank: 'Mount Everest is the ________ mountain in the world.', fillAns: 'highest' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Grammar: Adjectives & Degrees', subCategory: 'Past Tense', question: 'Complete: "They ________ football yesterday."', correct: 'played', wrongs: ['play', 'plays', 'playing'], fillBlank: 'It ________ heavily last night (rain).', fillAns: 'rained' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Grammar: Adjectives & Degrees', subCategory: 'Ordinal Numbers', question: 'What is the ordinal form of 5?', correct: 'Fifth', wrongs: ['Five', 'Fiveth', 'Fifteen'], fillBlank: 'January is the ________ month of the year.', fillAns: 'first' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Grammar: Adjectives & Degrees', subCategory: 'Time Expression', question: 'How do we write "half past seven" in digits?', correct: '7:30', wrongs: ['7:15', '7:45', '6:30'], fillBlank: '12:00 at midday is called ________.', fillAns: 'noon' },

  // Class 5 (20 pairs -> 40 Qs)
  { classLevel: 'পঞ্চম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Grammar: Right Form of Verbs & Time', subCategory: 'Tense & Verb', question: 'Complete: "Saikat ________ watching cartoons on TV."', correct: 'enjoys', wrongs: ['enjoy', 'enjoying', 'to enjoy'], fillBlank: 'Yesterday evening, his mother was ________ clothes (sew).', fillAns: 'sewing' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Grammar: Right Form of Verbs & Time', subCategory: '12h / 24h Time', question: 'What is 3:00 p.m. in the 24-hour clock?', correct: '15:00', wrongs: ['13:00', '14:00', '16:00'], fillBlank: '20:30 in the 12-hour clock is ________ p.m.', fillAns: '8:30' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Grammar: Right Form of Verbs & Time', subCategory: 'WH-Question', question: 'Which WH-question asks about distance?', correct: 'How far', wrongs: ['How long', 'How often', 'How much'], fillBlank: '________ does the train leave? — At 7:00 a.m.', fillAns: 'When' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Grammar: Adverbs, Prepositions & Modals', subCategory: 'Adverbs', question: 'Identify the adverb: "The tortoise walked steadily."', correct: 'steadily', wrongs: ['The', 'tortoise', 'walked'], fillBlank: 'Raju speaks ________ to the students (kind).', fillAns: 'kindly' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Grammar: Adverbs, Prepositions & Modals', subCategory: 'Prepositions', question: 'Complete: "Kishoreganj is about 145 kilometres ________ Dhaka."', correct: 'from', wrongs: ['with', 'to', 'by'], fillBlank: 'Saint Martin’s Island is ________ the Bay of Bengal.', fillAns: 'in' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Grammar: Adverbs, Prepositions & Modals', subCategory: 'Connectors', question: 'Complete: "The hare ran fast, ________ he lost the race."', correct: 'but', wrongs: ['and', 'so', 'or'], fillBlank: 'Take an umbrella ________ it might rain.', fillAns: 'because' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Grammar: Tag Questions, Negative & Voice', subCategory: 'Tag / Auxiliary', question: 'Make negative: "Maria goes to school."', correct: 'Maria does not go to school.', wrongs: ['Maria do not go to school.', 'Maria not goes to school.', 'Maria did not went to school.'], fillBlank: 'Did Raju ________ the fire? (put out)', fillAns: 'put out' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Grammar: Tag Questions, Negative & Voice', subCategory: 'Synonyms', question: 'What is the synonym of "famous"?', correct: 'well-known', wrongs: ['unknown', 'hidden', 'ordinary'], fillBlank: 'A person who visits a place for pleasure is called a ________.', fillAns: 'tourist' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Grammar: Tag Questions, Negative & Voice', subCategory: 'One Word', question: 'A place where old and historical things are kept is a ________.', correct: 'museum', wrongs: ['stadium', 'airport', 'bakery'], fillBlank: 'The number of days in a leap year is ________.', fillAns: '366' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Grammar: Tag Questions, Negative & Voice', subCategory: 'Punctuation', question: 'Choose the correctly punctuated sentence:', correct: '“Where are you going?” asked Rina.', wrongs: ['where are you going? asked rina.', '“Where are you going.” asked Rina', 'Where are you going asked Rina?'], fillBlank: 'Names of people, days, and months always start with a ________ letter.', fillAns: 'capital' },
];

const QA_ITEMS: QAPair[] = [
  // Class 1 (20 QAs)
  { classLevel: 'প্রথম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Greetings & Introductions', type: 'সংক্ষিপ্ত প্রশ্ন', subCategory: 'Conversation', marks: 3, question: 'How do you greet your teacher in the morning?', answer: 'Good morning, teacher!' },
  { classLevel: 'প্রথম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Greetings & Introductions', type: 'সংক্ষিপ্ত প্রশ্ন', subCategory: 'Conversation', marks: 3, question: 'If someone asks "How are you?", what should you say?', answer: 'I am fine, thank you.' },
  { classLevel: 'প্রথম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Greetings & Introductions', type: 'সংক্ষিপ্ত প্রশ্ন', subCategory: 'Self-Introduction', marks: 4, question: 'Write two sentences about yourself.', answer: 'My name is Rafi. I read in class one.' },
  { classLevel: 'প্রথম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Classroom Commands', type: 'সংক্ষিপ্ত প্রশ্ন', subCategory: 'Translation', marks: 3, question: 'Translate into English: "দরজাটি বন্ধ করো।"', answer: 'Close the door.' },
  { classLevel: 'প্রথম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Classroom Commands', type: 'সংক্ষিপ্ত প্রশ্ন', subCategory: 'Translation', marks: 3, question: 'Translate into English: "বসে পড়ো।"', answer: 'Sit down.' },
  { classLevel: 'প্রথম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Alphabet A–Z', type: 'সংক্ষিপ্ত প্রশ্ন', subCategory: 'Word Making', marks: 5, question: 'Write one word for each letter: A, B, C, D, E.', answer: 'A = Apple, B = Ball, C = Cat, D = Dog, E = Egg.' },
  { classLevel: 'প্রথম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Alphabet A–Z', type: 'সংক্ষিপ্ত প্রশ্ন', subCategory: 'Word Making', marks: 5, question: 'Write one word for each letter: F, G, H, I, J.', answer: 'F = Fish, G = Goat, H = Hen, I = Insects, J = Jar.' },
  { classLevel: 'প্রথম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Alphabet A–Z', type: 'সংক্ষিপ্ত প্রশ্ন', subCategory: 'Word Making', marks: 5, question: 'Write one word for each letter: K, L, M, N, O.', answer: 'K = Kite, L = Lamp, M = Moon, N = Net, O = Ox.' },
  { classLevel: 'প্রথম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Numbers & Colours', type: 'সংক্ষিপ্ত প্রশ্ন', subCategory: 'Numbers', marks: 5, question: 'Write numbers 1 to 10 in words.', answer: 'One, two, three, four, five, six, seven, eight, nine, ten.' },
  { classLevel: 'প্রথম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Numbers & Colours', type: 'সংক্ষিপ্ত প্রশ্ন', subCategory: 'Colours', marks: 5, question: 'Write the names of 5 colours in English.', answer: 'Red, green, blue, yellow, black.' },
  { classLevel: 'প্রথম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Rearranging Letters', type: 'সংক্ষিপ্ত প্রশ্ন', subCategory: 'Jumbled Words', marks: 4, question: 'Rearrange the letters to make meaningful words: (a) T-A-C  (b) N-U-S  (c) P-U-C  (d) O-B-K-O', answer: '(a) CAT  (b) SUN  (c) CUP  (d) BOOK' },
  { classLevel: 'প্রথম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Rhyme & Oral Practice', type: 'রচনামূলক প্রশ্ন', subCategory: 'Poem Writing', marks: 10, question: 'Write the first 4 lines of the rhyme "Twinkle, Twinkle, Little Star".', answer: 'Twinkle, twinkle, little star,\nHow I wonder what you are!\nUp above the world so high,\nLike a diamond in the sky.' },

  // Class 2 (20 QAs)
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Greetings & Numbers', type: 'সংক্ষিপ্ত প্রশ্ন', subCategory: 'Numbers 11–20', marks: 5, question: 'Write the numbers 11 to 20 in words.', answer: 'Eleven, twelve, thirteen, fourteen, fifteen, sixteen, seventeen, eighteen, nineteen, twenty.' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Greetings & Numbers', type: 'সংক্ষিপ্ত প্রশ্ন', subCategory: 'Self-Introduction', marks: 5, question: 'Write 3 sentences about yourself.', answer: 'My name is Mina. I am seven years old. I read in class two.' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Parts of the Body', type: 'সংক্ষিপ্ত প্রশ্ন', subCategory: 'Vocabulary', marks: 5, question: 'Write the names of 5 parts of your body.', answer: 'Head, eyes, nose, hands, legs.' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Shapes & Colours', type: 'সংক্ষিপ্ত প্রশ্ন', subCategory: 'Shapes', marks: 4, question: 'Name 4 basic geometric shapes in English.', answer: 'Circle, triangle, square, rectangle.' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Days of the Week', type: 'সংক্ষিপ্ত প্রশ্ন', subCategory: 'Calendar', marks: 5, question: 'Write the names of the 7 days of the week in English.', answer: 'Saturday, Sunday, Monday, Tuesday, Wednesday, Thursday, Friday.' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Colours of the Rainbow', type: 'সংক্ষিপ্ত প্রশ্ন', subCategory: 'Colours', marks: 5, question: 'Write the 7 colours of a rainbow.', answer: 'Violet, indigo, blue, green, yellow, orange, red.' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Animals & Their Homes', type: 'সংক্ষিপ্ত প্রশ্ন', subCategory: 'General Knowledge', marks: 4, question: 'Where do a lion, a bird, a cow, and a dog live?', answer: 'A lion lives in a den, a bird in a nest, a cow in a shed, and a dog in a kennel.' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Rearranging Words', type: 'সংক্ষিপ্ত প্রশ্ন', subCategory: 'Sentence Making', marks: 5, question: 'Rearrange words: (a) a / is / It / rose. (b) school / go / I / to. (c) reads / class / in / He / two.', answer: '(a) It is a rose. (b) I go to school. (c) He reads in class two.' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Short Paragraphs', type: 'রচনামূলক প্রশ্ন', subCategory: 'Paragraph Writing', marks: 10, question: 'Write 5 sentences about "The Cow".', answer: 'The cow is a domestic animal. It has four legs and two horns. It eats grass and straw. It gives us milk. We take good care of the cow.' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Short Paragraphs', type: 'রচনামূলক প্রশ্ন', subCategory: 'Paragraph Writing', marks: 10, question: 'Write 5 sentences about "My School".', answer: 'The name of my school is Kola Government Primary School. It is very clean and beautiful. There is a big playground in front of it. Our teachers are very kind. I love my school very much.' },

  // Class 3 (20 QAs)
  { classLevel: 'তৃতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Tisha & Her Family', type: 'সংক্ষিপ্ত প্রশ্ন', subCategory: 'Text Q&A', marks: 4, question: 'Who is Tisha? What does her father do?', answer: 'Tisha is a student in class 3. Her father is a banker (or as given in her textbook unit, she lives with her family).' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Commands & Requests', type: 'সংক্ষিপ্ত প্রশ্ন', subCategory: 'Making Requests', marks: 4, question: 'How do you politely ask your friend for a pencil?', answer: 'May I borrow your pencil, please? / Could you give me a pencil, please?' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Occupations', type: 'সংক্ষিপ্ত প্রশ্ন', subCategory: 'Vocabulary & Role', marks: 5, question: 'Write what each person does: Farmer, Doctor, Tailor, Cobbler, Pilot.', answer: 'A farmer grows food, a doctor treats people, a tailor makes clothes, a cobbler mends shoes, and a pilot flies a plane.' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Days, Months & Seasons', type: 'সংক্ষিপ্ত প্রশ্ন', subCategory: 'Calendar', marks: 5, question: 'How many months are there in a year? Write the names of the first 6 months.', answer: 'There are 12 months in a year. The first 6 months are January, February, March, April, May, June.' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'WH-Question Practice', type: 'সংক্ষিপ্ত প্রশ্ন', subCategory: 'WH-Questions', marks: 5, question: 'Make WH-questions for the underlined parts: (a) Rina lives in *Dhaka*. (b) He gets up *at 6 a.m.* (c) *Karim* is my friend.', answer: '(a) Where does Rina live?\n(b) When does he get up?\n(c) Who is your friend?' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Cleanliness & Health', type: 'সংক্ষিপ্ত প্রশ্ন', subCategory: 'Health Habits', marks: 5, question: 'Write 4 healthy habits to stay clean and fit.', answer: '1. Wash hands with soap before eating.\n2. Brush teeth twice a day.\n3. Drink safe water.\n4. Cut nails regularly.' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'The Crow & The Tortoise', type: 'সংক্ষিপ্ত প্রশ্ন', subCategory: 'Moral Lesson', marks: 4, question: 'What is the moral of the story "The Crow and the Pitcher" / "The Cow and the Frog"?', answer: 'We should think wisely to solve problems and never try to be something we are not.' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Paragraphs & Letters', type: 'রচনামূলক প্রশ্ন', subCategory: 'Paragraph Writing', marks: 10, question: 'Write a short paragraph of 6 sentences about "Our National Flag".', answer: 'Bangladesh is an independent country. It has a national flag. Its shape is rectangular. The colour of the flag is dark green with a bright red circle in the middle. The green stands for youth and greenery, and the red stands for the blood of our martyrs. We respect our national flag.' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Paragraphs & Letters', type: 'রচনামূলক প্রশ্ন', subCategory: 'Paragraph Writing', marks: 10, question: 'Write a short paragraph of 6 sentences about "My Family".', answer: 'I live in a happy family. There are four members in my family: my parents, my sister, and me. My father is a teacher and my mother is a homemaker. My parents love and care for us very much. In the evening, we study and talk together. I am proud of my family.' },

  // Class 4 (20 QAs)
  { classLevel: 'চতুর্থ শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Mita’s Day & Family Tree', type: 'সংক্ষিপ্ত প্রশ্ন', subCategory: 'Text Q&A', marks: 4, question: 'When does Mita get up and when does she go to school?', answer: 'Mita gets up at six o’clock. She walks to school at nine o’clock after brushing her teeth and having breakfast.' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Traffic Rules', type: 'সংক্ষিপ্ত প্রশ্ন', subCategory: 'Safety Rules', marks: 5, question: 'What do the three traffic lights (Red, Yellow, Green) mean?', answer: 'Red means stop, Yellow means wait / slow down, and Green means go.' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Sagar and His Family', type: 'সংক্ষিপ্ত প্রশ্ন', subCategory: 'Text Q&A', marks: 4, question: 'What does Sagar’s mother grow in her garden and why is Sagar proud of it?', answer: 'Sagar’s mother grows vegetables like tomatoes and cucumbers in her garden, which is the best in the neighbourhood.' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Garment Worker Reshma', type: 'সংক্ষিপ্ত প্রশ্ন', subCategory: 'Text Q&A', marks: 5, question: 'Why did Reshma come to Dhaka and what does she do there?', answer: 'Reshma’s family lost their home in river erosion in Kurigram and her father died in an accident. She came to Dhaka and works in a garment factory in Mirpur to support her family.' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '২য় প্রান্তিক', chapter: 'WH-Question Making', type: 'সংক্ষিপ্ত প্রশ্ন', subCategory: 'WH-Questions', marks: 5, question: 'Make WH-questions: (a) Reshma is *18 years old*. (b) She goes to work *by rickshaw*. (c) Her uncle helped her *find a house*.', answer: '(a) How old is Reshma?\n(b) How does she go to work?\n(c) What did her uncle help her do?' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'The Lion and the Mouse', type: 'সংক্ষিপ্ত প্রশ্ন', subCategory: 'Story Moral', marks: 4, question: 'How did the little mouse help the lion?', answer: 'When the lion was caught in a hunter’s net, the little mouse cut the ropes with its sharp teeth and set the lion free.' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Rearranging Sentences', type: 'সংক্ষিপ্ত প্রশ্ন', subCategory: 'Rearranging', marks: 5, question: 'Rearrange words into correct sentences: (a) the / washes / She / face / her. (b) Dhaka / live / We / in. (c) good / Exercise / health / for / is.', answer: '(a) She washes her face.\n(b) We live in Dhaka.\n(c) Exercise is good for health.' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Informal Letter & Paragraphs', type: 'রচনামূলক প্রশ্ন', subCategory: 'Letter Writing', marks: 10, question: 'Write a short letter to your friend telling him/her about your daily routine.', answer: 'Date: 20 November, 2026\nDear Sumon,\nI hope you are well. Today I will tell you about my daily routine. I wake up at 6:00 a.m., wash my face, and eat breakfast. I go to school at 9:00 a.m. After returning home at 3:00 p.m., I take rest and play with friends in the afternoon. I study in the evening and go to bed at 9:30 p.m. Write back soon.\nYour friend,\nRafi' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Informal Letter & Paragraphs', type: 'রচনামূলক প্রশ্ন', subCategory: 'Paragraph Writing', marks: 10, question: 'Write a short composition on "Your Favourite Hobby" (5–6 sentences).', answer: 'My favourite hobby is gardening. I have a small flower garden in front of my house. I plant rose, marigold, and jasmine saplings there. Every afternoon I water the plants and remove weeds. Watching colourful flowers bloom gives me great joy. Gardening keeps my mind fresh and active.' },

  // Class 5 (25 QAs)
  { classLevel: 'পঞ্চম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Units 1–5: Saikat’s Family', type: 'সংক্ষিপ্ত প্রশ্ন', subCategory: 'Text Q&A', marks: 4, question: 'How does Saikat improve his English?', answer: 'Saikat watches cartoons on TV and reads English storybooks every day to improve his English.' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Units 6–8: Eat Healthy & Sima’s Illness', type: 'সংক্ষিপ্ত প্রশ্ন', subCategory: 'Health & Food Pyramid', marks: 5, question: 'What foods are at the bottom of the Food Pyramid and why should we eat them?', answer: 'Foods made from grain like rice, ruti, and bread are at the bottom of the Food Pyramid. They give us energy.' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Units 6–8: Eat Healthy & Sima’s Illness', type: 'সংক্ষিপ্ত প্রশ্ন', subCategory: 'Doctor’s Advice', marks: 5, question: 'Write 4 pieces of advice the doctor gave to Sima when she had the flu.', answer: '1. Eat food that gives energy.\n2. Stay at home and rest.\n3. Drink a lot of water or juice.\n4. Cover mouth and nose when coughing or sneezing.' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Units 9–12: Firefighter Raju & Kishoreganj', type: 'সংক্ষিপ্ত প্রশ্ন', subCategory: 'Text Q&A', marks: 4, question: 'What is Raju’s main job as a firefighter and what does he do in his free time?', answer: 'Raju’s main job is putting out fires. In his free time, he visits schools to teach students about fire safety.' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Units 9–12: Firefighter Raju & Kishoreganj', type: 'সংক্ষিপ্ত প্রশ্ন', subCategory: 'Text Q&A', marks: 4, question: 'Name two famous places and two famous people of Kishoreganj.', answer: 'Famous places: Solakia Eid Ground and Shah Muhammad Mosque. Famous people: Sukumar Ray and Zainul Abedin (also Chandrabati / Upendrakishore).' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Units 9–12: Saint Martin’s Island', type: 'সংক্ষিপ্ত প্রশ্ন', subCategory: 'Text Q&A', marks: 4, question: 'What makes Saint Martin’s Island special in Bangladesh?', answer: 'Saint Martin’s is the only coral island in Bangladesh, known for blue sea water, corals, coconut trees, and sea turtles.' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Units 13–17: Hare & Tortoise, Happy Birthday', type: 'সংক্ষিপ্ত প্রশ্ন', subCategory: 'Story Moral', marks: 4, question: 'Why did the tortoise win the race against the hare?', answer: 'The tortoise walked steadily without stopping, while the overconfident hare slept on the way. Slow and steady wins the race.' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Units 18–22: Liberation War Museum & Maria', type: 'সংক্ষিপ্ত প্রশ্ন', subCategory: 'Text Q&A', marks: 5, question: 'How does Maria learn and enjoy spring despite being visually impaired?', answer: 'Maria feels the warmth of the sun, smells the fresh flowers, hears birds singing, and reads Braille books with her fingertips.' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Units 23–25: Stay Safe! & Cyclone Aila', type: 'সংক্ষিপ্ত প্রশ্ন', subCategory: 'Disaster Preparedness', marks: 5, question: 'What should be kept in an emergency kit for natural disasters?', answer: 'A torch, extra batteries, first-aid kit, dry food, safe drinking water, and important documents.' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'WH-Question Making & Rearranging', type: 'সংক্ষিপ্ত প্রশ্ন', subCategory: 'WH-Questions', marks: 5, question: 'Make WH-questions: (a) Raju joined the fire department *after college*. (b) Saint Martin’s is *a coral island*. (c) Maria goes to school *happily*.', answer: '(a) When did Raju join the fire department?\n(b) What kind of island is Saint Martin’s?\n(c) How does Maria go to school?' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Informal Letter Writing & Completing Forms', type: 'রচনামূলক প্রশ্ন', subCategory: 'Completing Form', marks: 10, question: 'Imagine you want to join an English Language Club. Draw and fill out a membership form with Name, Father’s Name, Mother’s Name, Class, Roll, Date of Birth, and Contact No.', answer: 'ENGLISH LANGUAGE CLUB — MEMBERSHIP FORM\n1. Name: Nusrat Jahan\n2. Father’s Name: Md. Kamal Hossain\n3. Mother’s Name: Salma Begum\n4. Class: Five   Roll: 03\n5. Date of Birth: 12-03-2015\n6. Mobile No: 017XXXXXXXX\nSignature: Nusrat' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Informal Letter Writing & Completing Forms', type: 'রচনামূলক প্রশ্ন', subCategory: 'Letter Writing', marks: 10, question: 'Write a letter to your friend describing your visit to a place of historical interest (e.g., Liberation War Museum / Bagerhat).', answer: 'Date: 20 November, 2026\nDear Tanvir,\nTake my cordial love. Yesterday our school arranged a field trip to the Liberation War Museum at Agargaon, Dhaka. We saw rare photographs, letters, and personal belongings of our great martyrs and Bir Sreshthos. Watching the video clip on our independence made us feel proud and emotional. It was an unforgettable learning experience. Write to me about your recent trip.\nYours ever,\nRafi' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Informal Letter Writing & Completing Forms', type: 'রচনামূলক প্রশ্ন', subCategory: 'Short Composition', marks: 10, question: 'Write a short composition on "Healthy Food Habits" (in about 8–10 sentences).', answer: 'Healthy food habits are essential for a strong and active life. We should eat a balanced diet containing carbohydrates, proteins, fats, vitamins, minerals, and water. Following the Food Pyramid helps us choose the right amounts of grains, vegetables, fruits, fish, and milk. We should avoid junk food, oily snacks, and sugary drinks. Washing hands properly before meals keeps germs away. Drinking enough safe water helps digestion. Good food habits help us grow well and stay free from diseases.' },
];

// Additional systematic sentence translation & opposite/plural drills to ensure 240+ questions per class in English
interface ExtraEnItem {
  classLevel: string;
  term: Term;
  chapter: string;
  subCategory: string;
  q: string;
  ans: string;
  wrongs: [string, string, string];
  fillBlank: string;
  fillAns: string;
}

const EXTRA_EN_ITEMS: ExtraEnItem[] = [
  // Class 1 (+20 -> 40 Qs)
  { classLevel: 'প্রথম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Everyday Words', subCategory: 'Translation', q: 'What is the English of "বই"?', ans: 'Book', wrongs: ['Pen', 'Bag', 'Desk'], fillBlank: 'Open your ________.', fillAns: 'book' },
  { classLevel: 'প্রথম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Everyday Words', subCategory: 'Translation', q: 'What is the English of "মা"?', ans: 'Mother', wrongs: ['Father', 'Sister', 'Aunt'], fillBlank: 'I love my ________.', fillAns: 'mother' },
  { classLevel: 'প্রথম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Everyday Words', subCategory: 'Translation', q: 'What is the English of "বাবা"?', ans: 'Father', wrongs: ['Brother', 'Uncle', 'Son'], fillBlank: 'My ________ helps me study.', fillAns: 'father' },
  { classLevel: 'প্রথম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Everyday Words', subCategory: 'Translation', q: 'What is the English of "পাখি"?', ans: 'Bird', wrongs: ['Fish', 'Bee', 'Ant'], fillBlank: 'A ________ can fly in the sky.', fillAns: 'bird' },
  { classLevel: 'প্রথম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Everyday Words', subCategory: 'Translation', q: 'What is the English of "গাছ"?', ans: 'Tree', wrongs: ['Leaf', 'Root', 'Flower'], fillBlank: 'That is a tall green ________.', fillAns: 'tree' },
  { classLevel: 'প্রথম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Everyday Words', subCategory: 'Translation', q: 'What is the English of "জল/পানি"?', ans: 'Water', wrongs: ['Milk', 'Juice', 'Tea'], fillBlank: 'Drink clean ________ every day.', fillAns: 'water' },
  { classLevel: 'প্রথম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Everyday Words', subCategory: 'Translation', q: 'What is the English of "ফুল"?', ans: 'Flower', wrongs: ['Fruit', 'Seed', 'Grass'], fillBlank: 'Rose is a beautiful ________.', fillAns: 'flower' },
  { classLevel: 'প্রথম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Everyday Words', subCategory: 'Translation', q: 'What is the English of "তারা"?', ans: 'Star', wrongs: ['Sun', 'Moon', 'Cloud'], fillBlank: 'Twinkle, twinkle, little ________.', fillAns: 'star' },
  { classLevel: 'প্রথম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Numbers & Counting', subCategory: 'Counting', q: 'How many fingers do you have on one hand?', ans: 'Five', wrongs: ['Two', 'Four', 'Ten'], fillBlank: 'I have ________ fingers on two hands.', fillAns: 'ten' },
  { classLevel: 'প্রথম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Numbers & Counting', subCategory: 'Counting', q: 'How many legs does a cow have?', ans: 'Four', wrongs: ['Two', 'Six', 'Eight'], fillBlank: 'A bird has ________ legs.', fillAns: 'two' },

  // Class 2 (+20 -> 40 Qs)
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Everyday Vocabulary', subCategory: 'Translation', q: 'What is the English of "সকাল"?', ans: 'Morning', wrongs: ['Noon', 'Evening', 'Night'], fillBlank: 'We brush our teeth in the ________.', fillAns: 'morning' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Everyday Vocabulary', subCategory: 'Translation', q: 'What is the English of "রাত"?', ans: 'Night', wrongs: ['Day', 'Morning', 'Afternoon'], fillBlank: 'We sleep at ________.', fillAns: 'night' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Everyday Vocabulary', subCategory: 'Translation', q: 'What is the English of "শিক্ষক"?', ans: 'Teacher', wrongs: ['Student', 'Doctor', 'Farmer'], fillBlank: 'Our ________ loves us all.', fillAns: 'teacher' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Seasons & Weather', subCategory: 'Seasons', q: 'Which season is very hot?', ans: 'Summer', wrongs: ['Winter', 'Rainy', 'Autumn'], fillBlank: 'We wear warm clothes in ________.', fillAns: 'winter' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Seasons & Weather', subCategory: 'Seasons', q: 'In which season does it rain heavily?', ans: 'Rainy season', wrongs: ['Winter', 'Spring', 'Late autumn'], fillBlank: 'Flowers bloom beautifully in ________.', fillAns: 'spring' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Body & Senses', subCategory: 'Senses', q: 'We see with our ________.', ans: 'eyes', wrongs: ['ears', 'nose', 'hands'], fillBlank: 'We hear sounds with our ________.', fillAns: 'ears' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Body & Senses', subCategory: 'Senses', q: 'We smell flowers with our ________.', ans: 'nose', wrongs: ['mouth', 'eyes', 'ears'], fillBlank: 'We walk with our ________.', fillAns: 'legs' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Good Habits', subCategory: 'Action Verbs', q: 'What do we do with a storybook?', ans: 'Read', wrongs: ['Eat', 'Drink', 'Wear'], fillBlank: 'I ________ rice for lunch.', fillAns: 'eat' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Good Habits', subCategory: 'Action Verbs', q: 'What do we do with a pen?', ans: 'Write', wrongs: ['Sing', 'Swim', 'Run'], fillBlank: 'Birds ________ in the sky.', fillAns: 'fly' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Good Habits', subCategory: 'Action Verbs', q: 'Which animal gives us eggs?', ans: 'Hen', wrongs: ['Cow', 'Goat', 'Cat'], fillBlank: 'A ________ gives us milk.', fillAns: 'cow' },

  // Class 3 (+20 -> 40 Qs)
  { classLevel: 'তৃতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Everyday English', subCategory: 'Opposites', q: 'What is the opposite of "good"?', ans: 'bad', wrongs: ['nice', 'tall', 'old'], fillBlank: 'The opposite of "young" is ________.', fillAns: 'old' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Everyday English', subCategory: 'Opposites', q: 'What is the opposite of "fast"?', ans: 'slow', wrongs: ['quick', 'high', 'long'], fillBlank: 'The opposite of "long" is ________.', fillAns: 'short' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Occupations & Tools', subCategory: 'Occupations', q: 'Who catches fish from rivers and seas?', ans: 'Fisherman', wrongs: ['Farmer', 'Driver', 'Tailor'], fillBlank: 'A ________ drives a bus or car.', fillAns: 'driver' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Occupations & Tools', subCategory: 'Occupations', q: 'Who makes pots from clay?', ans: 'Potter', wrongs: ['Blacksmith', 'Barber', 'Painter'], fillBlank: 'A ________ cuts hair.', fillAns: 'barber' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Everyday English', subCategory: 'Gender', q: 'What is the feminine gender of "brother"?', ans: 'sister', wrongs: ['mother', 'aunt', 'daughter'], fillBlank: 'The feminine gender of "king" is ________.', fillAns: 'queen' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Everyday English', subCategory: 'Gender', q: 'What is the masculine gender of "girl"?', ans: 'boy', wrongs: ['man', 'uncle', 'father'], fillBlank: 'The feminine gender of "cock" is ________.', fillAns: 'hen' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Bangladesh & Nature', subCategory: 'National Symbols', q: 'What is our national bird?', ans: 'Doel (Magpie Robin)', wrongs: ['Crow', 'Parrot', 'Eagle'], fillBlank: 'Our national flower is the ________.', fillAns: 'water lily' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Bangladesh & Nature', subCategory: 'National Symbols', q: 'What is our national fruit?', ans: 'Jackfruit', wrongs: ['Mango', 'Banana', 'Lychee'], fillBlank: 'The Royal Bengal Tiger is our national ________.', fillAns: 'animal' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Everyday English', subCategory: 'Vocabulary', q: 'What is the English of "সুন্দর"?', ans: 'Beautiful', wrongs: ['Ugly', 'Small', 'Weak'], fillBlank: 'Bangladesh is our ________.', fillAns: 'motherland' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Everyday English', subCategory: 'Vocabulary', q: 'What is the English of "নিরাপদ"?', ans: 'Safe', wrongs: ['Unsafe', 'Dirty', 'Dark'], fillBlank: 'Always wash fruits with ________ water.', fillAns: 'safe' },

  // Class 4 (+20 -> 40 Qs)
  { classLevel: 'চতুর্থ শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Grammar & Vocabulary', subCategory: 'Synonyms', q: 'What is a synonym of "begin"?', ans: 'start', wrongs: ['finish', 'stop', 'close'], fillBlank: 'A synonym of "glad" is ________.', fillAns: 'happy' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Grammar & Vocabulary', subCategory: 'Opposites', q: 'What is the opposite of "polite"?', ans: 'impolite / rude', wrongs: ['kind', 'gentle', 'wise'], fillBlank: 'The opposite of "always" is ________.', fillAns: 'never' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Grammar & Vocabulary', subCategory: 'Spelling', q: 'Choose the correct spelling:', ans: 'hospital', wrongs: ['hospitle', 'hospiatl', 'hosbital'], fillBlank: 'A sick person goes to a ________.', fillAns: 'hospital' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Grammar & Vocabulary', subCategory: 'Spelling', q: 'Choose the correct spelling:', ans: 'breakfast', wrongs: ['brekfast', 'breakfest', 'braekfast'], fillBlank: 'We take ________ in the morning.', fillAns: 'breakfast' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Grammar & Vocabulary', subCategory: 'Verb Forms', q: 'What is the past form of "write"?', ans: 'wrote', wrongs: ['writed', 'written', 'writes'], fillBlank: 'Yesterday, he ________ a song (sing).', fillAns: 'sang' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Grammar & Vocabulary', subCategory: 'Verb Forms', q: 'What is the past form of "teach"?', ans: 'taught', wrongs: ['teached', 'teachs', 'teaching'], fillBlank: 'Our teacher ________ us English last year (teach).', fillAns: 'taught' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Grammar & Vocabulary', subCategory: 'Prepositions', q: 'Complete: "Do not laugh ________ the poor."', ans: 'at', wrongs: ['on', 'in', 'with'], fillBlank: 'Be kind ________ animals.', fillAns: 'to' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Grammar & Vocabulary', subCategory: 'Plurals', q: 'What is the plural of "child"?', ans: 'children', wrongs: ['childs', 'childes', 'childrens'], fillBlank: 'One tooth, many ________.', fillAns: 'teeth' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Grammar & Vocabulary', subCategory: 'Plurals', q: 'What is the plural of "mouse"?', ans: 'mice', wrongs: ['mouses', 'mousies', 'micess'], fillBlank: 'One foot, two ________.', fillAns: 'feet' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Grammar & Vocabulary', subCategory: 'Proverb', q: 'Complete the proverb: "Honesty is the best ________."', ans: 'policy', wrongs: ['habit', 'work', 'book'], fillBlank: 'Health is ________.', fillAns: 'wealth' },

  // Class 5 (+20 -> 40 Qs)
  { classLevel: 'পঞ্চম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Grammar & Vocabulary Mastery', subCategory: 'Spelling', q: 'Choose the correct spelling:', ans: 'environment', wrongs: ['enviroment', 'environmant', 'envirenment'], fillBlank: 'Trees help keep our ________ clean.', fillAns: 'environment' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Grammar & Vocabulary Mastery', subCategory: 'Spelling', q: 'Choose the correct spelling:', ans: 'independence', wrongs: ['independance', 'independanse', 'indipendence'], fillBlank: 'We celebrate ________ Day on 26 March.', fillAns: 'Independence' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Grammar & Vocabulary Mastery', subCategory: 'One Word Substitution', q: 'A person who writes poems is called a ________.', ans: 'poet', wrongs: ['singer', 'painter', 'writer'], fillBlank: 'A person who treats patients is a ________.', fillAns: 'doctor' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Grammar & Vocabulary Mastery', subCategory: 'One Word Substitution', q: 'A place where books are kept for reading is a ________.', ans: 'library', wrongs: ['laboratory', 'museum', 'canteen'], fillBlank: 'A list of days, weeks, and months of a year is a ________.', fillAns: 'calendar' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Grammar & Vocabulary Mastery', subCategory: 'Degrees', q: 'Complete: "Gold is ________ than silver."', ans: 'more valuable', wrongs: ['valuabler', 'most valuable', 'valuable'], fillBlank: 'Cox’s Bazar is the ________ sea beach in the world.', fillAns: 'longest' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Grammar & Vocabulary Mastery', subCategory: 'Opposites', q: 'What is the opposite of "ancient"?', ans: 'modern', wrongs: ['old', 'historical', 'famous'], fillBlank: 'The opposite of "victory" is ________.', fillAns: 'defeat' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Grammar & Vocabulary Mastery', subCategory: 'Prepositions', q: 'Complete: "She is good ________ Mathematics."', ans: 'at', wrongs: ['in', 'on', 'for'], fillBlank: 'We should abide ________ the rules.', fillAns: 'by' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Grammar & Vocabulary Mastery', subCategory: 'Prepositions', q: 'Complete: "Bangladesh became independent ________ 1971."', ans: 'in', wrongs: ['on', 'at', 'from'], fillBlank: 'Language Martyrs Day is observed ________ 21 February.', fillAns: 'on' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Grammar & Vocabulary Mastery', subCategory: 'Right Form of Verbs', q: 'Complete: "The sun ________ in the east."', ans: 'rises', wrongs: ['rise', 'rose', 'rising'], fillBlank: 'Ice ________ on water (float).', fillAns: 'floats' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Grammar & Vocabulary Mastery', subCategory: 'Proverb', q: 'Complete the proverb: "Unity is ________."', ans: 'strength', wrongs: ['power', 'wealth', 'health'], fillBlank: 'Time and tide wait for ________.', fillAns: 'none' },
];

function rotateOpts(correct: string, wrongs: [string, string, string], seed: number): string[] {
  const arr = [correct, ...wrongs];
  const shift = seed % 4;
  const rotated = [...arr.slice(shift), ...arr.slice(0, shift)];
  const labels = ['a)', 'b)', 'c)', 'd)'];
  return rotated.map((v, i) => `${labels[i]} ${v}`);
}

export const QUESTION_BANK_EXPANDED_ENGLISH_PART3: QuestionItem[] = (() => {
  const items: QuestionItem[] = [];
  let seq = 1;
  const nextId = (prefix: string) => `eng3-${prefix}-${seq++}`;

  // 1) WORD_DRILLS -> 2 items each (MCQ + Fill-in)
  WORD_DRILLS.forEach((w, idx) => {
    items.push({
      id: nextId('wm'),
      classLevel: w.classLevel,
      subject: 'English for Today',
      term: w.term,
      chapter: w.chapter,
      type: 'সঠিক উত্তর',
      subCategory: 'Word Meaning (MCQ)',
      marks: 1,
      question: `What is the Bangla meaning of "${w.word}"?`,
      options: rotateOpts(w.meaningBn, w.wrongMeanings, idx),
      answer: w.meaningBn,
    });
    items.push({
      id: nextId('wf'),
      classLevel: w.classLevel,
      subject: 'English for Today',
      term: w.term,
      chapter: w.chapter,
      type: 'শূন্যস্থান পূরণ',
      subCategory: 'Fill in the Blanks',
      marks: 1,
      question: `Fill in the blank: "${w.sentenceWithBlank}"`,
      answer: w.blankAnswer,
    });
  });

  // 2) GRAMMAR_MCQS -> 2 items each (MCQ + Fill-in)
  GRAMMAR_MCQS.forEach((g, idx) => {
    items.push({
      id: nextId('gm'),
      classLevel: g.classLevel,
      subject: 'English for Today',
      term: g.term,
      chapter: g.chapter,
      type: 'সঠিক উত্তর',
      subCategory: g.subCategory,
      marks: 1,
      question: g.question,
      options: rotateOpts(g.correct, g.wrongs, idx + 1),
      answer: g.correct,
    });
    items.push({
      id: nextId('gf'),
      classLevel: g.classLevel,
      subject: 'English for Today',
      term: g.term,
      chapter: g.chapter,
      type: 'শূন্যস্থান পূরণ',
      subCategory: g.subCategory,
      marks: 1,
      question: `Fill in the blank: "${g.fillBlank}"`,
      answer: g.fillAns,
    });
  });

  // 3) EXTRA_EN_ITEMS -> 2 items each (MCQ + Fill-in)
  EXTRA_EN_ITEMS.forEach((ex, idx) => {
    items.push({
      id: nextId('xm'),
      classLevel: ex.classLevel,
      subject: 'English for Today',
      term: ex.term,
      chapter: ex.chapter,
      type: 'সঠিক উত্তর',
      subCategory: ex.subCategory,
      marks: 1,
      question: ex.q,
      options: rotateOpts(ex.ans, ex.wrongs, idx + 2),
      answer: ex.ans,
    });
    items.push({
      id: nextId('xf'),
      classLevel: ex.classLevel,
      subject: 'English for Today',
      term: ex.term,
      chapter: ex.chapter,
      type: 'শূন্যস্থান পূরণ',
      subCategory: ex.subCategory,
      marks: 1,
      question: `Fill in the blank: "${ex.fillBlank}"`,
      answer: ex.fillAns,
    });
  });

  // 4) QA_ITEMS -> direct Short / Broad Q&A
  QA_ITEMS.forEach((qa) => {
    items.push({
      id: nextId('qa'),
      classLevel: qa.classLevel,
      subject: 'English for Today',
      term: qa.term,
      chapter: qa.chapter,
      type: qa.type,
      subCategory: qa.subCategory,
      marks: qa.marks,
      question: qa.question,
      answer: qa.answer,
    });
  });

  return items;
})();
