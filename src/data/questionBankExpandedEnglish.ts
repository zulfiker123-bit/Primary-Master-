import { QuestionItem } from '../types';

type Term = '১ম প্রান্তিক' | '২য় প্রান্তিক' | '৩য় প্রান্তিক';

interface EngVocab {
  classLevel: string;
  term: Term;
  chapter: string;
  word: string;
  bangla: string;
  distractorsBn: [string, string, string];
  missingPattern?: string;
}

interface EngOpposite {
  classLevel: string;
  term: Term;
  chapter: string;
  word: string;
  opposite: string;
  distractors: [string, string, string];
}

interface EngGrammarCloze {
  classLevel: string;
  term: Term;
  chapter: string;
  subCategory: string;
  sentenceWithBlank: string;
  answer: string;
  options: [string, string, string, string];
}

interface EngWhItem {
  classLevel: string;
  term: Term;
  chapter: string;
  statement: string;
  underlined: string;
  whAnswer: string;
}

interface EngRearrangeItem {
  classLevel: string;
  term: Term;
  chapter: string;
  jumbled: string;
  correct: string;
}

interface EngPluralItem {
  classLevel: string;
  term: Term;
  singular: string;
  plural: string;
  distractors: [string, string, string];
}

const ENG_VOCAB: EngVocab[] = [
  // Class 1
  { classLevel: 'প্রথম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Units 1–3: Greetings & Alphabet (A–H)', word: 'Apple', bangla: 'আপেল', distractorsBn: ['কলা', 'আম', 'কমলা'], missingPattern: 'A _ P _ E' },
  { classLevel: 'প্রথম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Units 1–3: Greetings & Alphabet (A–H)', word: 'Ball', bangla: 'বল', distractorsBn: ['বই', 'কলম', 'ঘুড়ি'], missingPattern: 'B _ L _' },
  { classLevel: 'প্রথম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Units 1–3: Greetings & Alphabet (A–H)', word: 'Cat', bangla: 'বিড়াল', distractorsBn: ['কুকুর', 'পাখি', 'গরু'], missingPattern: 'C _ T' },
  { classLevel: 'প্রথম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Units 1–3: Greetings & Alphabet (A–H)', word: 'Dog', bangla: 'কুকুর', distractorsBn: ['বিড়াল', 'ছাগল', 'হাঁস'], missingPattern: 'D _ G' },
  { classLevel: 'প্রথম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Units 1–3: Greetings & Alphabet (A–H)', word: 'Egg', bangla: 'ডিম', distractorsBn: ['দুধ', 'রুটি', 'মাছ'], missingPattern: 'E _ G' },
  { classLevel: 'প্রথম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Units 1–3: Greetings & Alphabet (A–H)', word: 'Fish', bangla: 'মাছ', distractorsBn: ['মাংস', 'ফল', 'ফুল'], missingPattern: 'F _ S _' },
  { classLevel: 'প্রথম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Units 1–3: Greetings & Alphabet (A–H)', word: 'Goat', bangla: 'ছাগল', distractorsBn: ['ভেড়া', 'গরু', 'ঘোড়া'], missingPattern: 'G _ A _' },
  { classLevel: 'প্রথম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Units 1–3: Greetings & Alphabet (A–H)', word: 'Hen', bangla: 'মুরগি', distractorsBn: ['হাঁস', 'কাক', 'চড়ুই'], missingPattern: 'H _ N' },
  { classLevel: 'প্রথম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Units 4–6: Numbers, Commands & Colours', word: 'Book', bangla: 'বই', distractorsBn: ['খাতা', 'ব্যাগ', 'টেবিল'], missingPattern: 'B _ _ K' },
  { classLevel: 'প্রথম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Units 4–6: Numbers, Commands & Colours', word: 'Moon', bangla: 'চাঁদ', distractorsBn: ['সূর্য', 'তারা', 'মেঘ'], missingPattern: 'M _ _ N' },
  { classLevel: 'প্রথম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Units 4–6: Numbers, Commands & Colours', word: 'Sun', bangla: 'সূর্য', distractorsBn: ['চাঁদ', 'আকাশ', 'বৃষ্টি'], missingPattern: 'S _ N' },
  { classLevel: 'প্রথম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Units 4–6: Numbers, Commands & Colours', word: 'Tree', bangla: 'গাছ', distractorsBn: ['পাতা', 'ফুল', 'নদী'], missingPattern: 'T R _ _' },
  { classLevel: 'প্রথম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Units 4–6: Numbers, Commands & Colours', word: 'Red', bangla: 'লাল', distractorsBn: ['নীল', 'সবুজ', 'হলুদ'], missingPattern: 'R _ D' },
  { classLevel: 'প্রথম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Units 4–6: Numbers, Commands & Colours', word: 'Green', bangla: 'সবুজ', distractorsBn: ['সাদা', 'কালো', 'লাল'], missingPattern: 'G R _ _ N' },
  { classLevel: 'প্রথম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Units 7–10: Alphabet (Q–Z) & Rhymes', word: 'Water', bangla: 'পানি', distractorsBn: ['দুধ', 'চা', 'বাতাস'], missingPattern: 'W _ T _ R' },
  { classLevel: 'প্রথম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Units 7–10: Alphabet (Q–Z) & Rhymes', word: 'Flower', bangla: 'ফুল', distractorsBn: ['ফল', 'পাতা', 'ঘাস'], missingPattern: 'F L _ W _ R' },
  { classLevel: 'প্রথম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Units 7–10: Alphabet (Q–Z) & Rhymes', word: 'Bird', bangla: 'পাখি', distractorsBn: ['প্রজাপতি', 'মাছ', 'ব্যাঙ'], missingPattern: 'B _ R _' },
  { classLevel: 'প্রথম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Units 7–10: Alphabet (Q–Z) & Rhymes', word: 'Zebra', bangla: 'জেব্রা', distractorsBn: ['হাতি', 'বাঘ', 'সিংহ'], missingPattern: 'Z _ B _ A' },

  // Class 2
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Greetings, Introductions & Parts of Body', word: 'Head', bangla: 'মাথা', distractorsBn: ['হাত', 'পা', 'চোখ'], missingPattern: 'H _ A _' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Greetings, Introductions & Parts of Body', word: 'Shoulder', bangla: 'কাঁধ', distractorsBn: ['হাঁটু', 'আঙুল', 'গলা'], missingPattern: 'S H _ U _ D E R' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Greetings, Introductions & Parts of Body', word: 'Teacher', bangla: 'শিক্ষক', distractorsBn: ['ছাত্র', 'ডাক্তার', 'কৃষক'], missingPattern: 'T E _ C _ E R' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Greetings, Introductions & Parts of Body', word: 'Friend', bangla: 'বন্ধু', distractorsBn: ['ভাই', 'প্রতিবেশী', 'শত্রু'], missingPattern: 'F R _ _ N D' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Days of the Week, Colours & Shapes', word: 'Circle', bangla: 'বৃত্ত', distractorsBn: ['ত্রিভুজ', 'বর্গ', 'আয়ত'], missingPattern: 'C _ R _ L E' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Days of the Week, Colours & Shapes', word: 'Triangle', bangla: 'ত্রিভুজ', distractorsBn: ['বৃত্ত', 'রেখা', 'বর্গ'], missingPattern: 'T R _ A _ G L E' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Days of the Week, Colours & Shapes', word: 'Rainbow', bangla: 'রংধনু', distractorsBn: ['মেঘ', 'বৃষ্টি', 'ঝড়'], missingPattern: 'R A _ N _ O W' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Days of the Week, Colours & Shapes', word: 'Morning', bangla: 'সকাল', distractorsBn: ['রাত', 'দুপুর', 'সন্ধ্যা'], missingPattern: 'M _ R _ I N G' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Animals, Food & Everyday Actions', word: 'Breakfast', bangla: 'সকালের নাশতা', distractorsBn: ['দুপুরের খাবার', 'রাতের খাবার', 'টিফিন'], missingPattern: 'B R _ A _ F A S T' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Animals, Food & Everyday Actions', word: 'Farmer', bangla: 'কৃষক', distractorsBn: ['জেলে', 'তাঁতি', 'দর্জি'], missingPattern: 'F A _ M _ R' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Animals, Food & Everyday Actions', word: 'Garden', bangla: 'বাগান', distractorsBn: ['মাঠ', 'নদী', 'রাস্তা'], missingPattern: 'G A _ D _ N' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Animals, Food & Everyday Actions', word: 'Clean', bangla: 'পরিষ্কার', distractorsBn: ['নোংরা', 'পুরাতন', 'ভেজা'], missingPattern: 'C L _ _ N' },

  // Class 3
  { classLevel: 'তৃতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Hello, Introducing Someone & Occupations', word: 'Blacksmith', bangla: 'কামার', distractorsBn: ['কুমোর', 'তাঁতি', 'জেলে'], missingPattern: 'B L _ C K _ M I T H' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Hello, Introducing Someone & Occupations', word: 'Cobbler', bangla: 'মুচি', distractorsBn: ['দর্জি', 'চালক', 'পাইলট'], missingPattern: 'C _ B B _ E R' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Hello, Introducing Someone & Occupations', word: 'Tailor', bangla: 'দর্জি', distractorsBn: ['কৃষক', 'কামার', 'ডাক্তার'], missingPattern: 'T A _ L _ R' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Hello, Introducing Someone & Occupations', word: 'Pilot', bangla: 'বিমান চালক', distractorsBn: ['নাবিক', 'বাস চালক', 'ডাক্তার'] },
  { classLevel: 'তৃতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Months, Calendar & Healthy Habits', word: 'Healthy', bangla: 'স্বাস্থ্যকর', distractorsBn: ['অসুস্থ', 'দুর্বল', 'ক্লান্ত'] },
  { classLevel: 'তৃতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Months, Calendar & Healthy Habits', word: 'Calendar', bangla: 'পঞ্জিকা বা দিনপঞ্জি', distractorsBn: ['ঘড়ি', 'মানচিত্র', 'অভিধান'] },
  { classLevel: 'তৃতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Months, Calendar & Healthy Habits', word: 'Exercise', bangla: 'শরীরচর্চা বা ব্যায়াম', distractorsBn: ['বিশ্রাম', 'ঘুম', 'ভ্রমণ'] },
  { classLevel: 'তৃতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Months, Calendar & Healthy Habits', word: 'Vegetable', bangla: 'শাকসবজি', distractorsBn: ['ফলমূল', 'মাংস', 'মিষ্টি'] },
  { classLevel: 'তৃতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Stories: The Crow & Cleanliness', word: 'Thirsty', bangla: 'তৃষ্ণার্ত', distractorsBn: ['ক্ষুধার্ত', 'ভীত', 'রাগান্বিত'] },
  { classLevel: 'তৃতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Stories: The Crow & Cleanliness', word: 'Clever', bangla: 'চালাক বা বুদ্ধিমান', distractorsBn: ['বোকা', 'অলস', 'ভীরু'] },
  { classLevel: 'তৃতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Stories: The Crow & Cleanliness', word: 'Pebble', bangla: 'নুড়ি পাথর', distractorsBn: ['বালু', 'কাঠ', 'পাতা'] },
  { classLevel: 'তৃতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Stories: The Crow & Cleanliness', word: 'Celebrate', bangla: 'উদ্‌যাপন করা', distractorsBn: ['ভুলে যাওয়া', 'বন্ধ করা', 'লুকানো'] },

  // Class 4
  { classLevel: 'চতুর্থ শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Sagar, Mita & Family', word: 'Housewife', bangla: 'গৃহিণী', distractorsBn: ['শিক্ষিকা', 'নার্স', 'ব্যবসায়ী'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Sagar, Mita & Family', word: 'Delicious', bangla: 'সুস্বাদু', distractorsBn: ['তিক্ত', 'বিস্বাদ', 'বাসি'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Sagar, Mita & Family', word: 'Homework', bangla: 'বাড়ির কাজ', distractorsBn: ['খেলাধুলা', 'ভ্রমণ', 'শ্রেণির কাজ'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Sagar, Mita & Family', word: 'Neighbourhood', bangla: 'প্রতিবেশী এলাকা বা পাড়া', distractorsBn: ['বিদেশ', 'সমুদ্র', 'অরণ্য'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Traffic Rules, Food & Stories', word: 'Intersection', bangla: 'রাস্তার মোড় বা চৌরাস্তা', distractorsBn: ['ফুটপাত', 'সেতু', 'রেললাইন'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Traffic Rules, Food & Stories', word: 'Careful', bangla: 'সতর্ক বা যত্নবান', distractorsBn: ['অসতর্ক', 'উদাসীন', 'ভীত'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Traffic Rules, Food & Stories', word: 'Garment', bangla: 'পোশাক বা বস্ত্র', distractorsBn: ['খাদ্য', 'যানবাহন', 'আসবাব'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Traffic Rules, Food & Stories', word: 'Holiday', bangla: 'ছুটির দিন', distractorsBn: ['কর্মদিবস', 'পরীক্ষার দিন', 'শীতের রাত'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'The Lion & the Mouse, A Visit', word: 'Kindness', bangla: 'দয়া বা করুণা', distractorsBn: ['নিষ্ঠুরতা', 'ক্রোধ', 'হিংসা'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'The Lion & the Mouse, A Visit', word: 'Afraid', bangla: 'ভীত', distractorsBn: ['সাহসী', 'খুশি', 'শান্ত'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'The Lion & the Mouse, A Visit', word: 'Promise', bangla: 'প্রতিজ্ঞা বা অঙ্গীকার', distractorsBn: ['অভিযোগ', 'সন্দেহ', 'ভুল'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'The Lion & the Mouse, A Visit', word: 'Journey', bangla: 'ভ্রমণ বা যাত্রা', distractorsBn: ['বিশ্রাম', 'অবস্থান', 'সমাবেশ'] },

  // Class 5
  { classLevel: 'পঞ্চম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Units 1–8: Hello, Leisure & Eat Healthy', word: 'Leisure', bangla: 'অবসর সময়', distractorsBn: ['ব্যস্ততা', 'কর্মসময়', 'পরীক্ষা'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Units 1–8: Hello, Leisure & Eat Healthy', word: 'Nutrition', bangla: 'পুষ্টি', distractorsBn: ['দূষণ', 'অসুস্থতা', 'ক্ষুধা'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Units 1–8: Hello, Leisure & Eat Healthy', word: 'Pyramid', bangla: 'ত্রিকোণাকার সুউচ্চ কাঠামো বা খাদ্য পিরামিড', distractorsBn: ['বৃত্তাকার পুকুর', 'সোজা রাস্তা', 'নৌবন্দর'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Units 1–8: Hello, Leisure & Eat Healthy', word: 'Medicine', bangla: 'ওষুধ', distractorsBn: ['পানীয়', 'ফল', 'খেলনা'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Units 9–17: Firefighter, Kishoreganj & Sport', word: 'Firefighter', bangla: 'দমকলকর্মী', distractorsBn: ['বৈমানিক', 'চিকিৎসক', 'প্রকৌশলী'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Units 9–17: Firefighter, Kishoreganj & Sport', word: 'Volunteer', bangla: 'স্বেচ্ছাসেবক', distractorsBn: ['কর্মকর্তা', 'ব্যবসায়ী', 'শিল্পী'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Units 9–17: Firefighter, Kishoreganj & Sport', word: 'Island', bangla: 'দ্বীপ', distractorsBn: ['পর্বত', 'মরুভূমি', 'উপত্যকা'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Units 9–17: Firefighter, Kishoreganj & Sport', word: 'Steady', bangla: 'স্থির বা অবিচল', distractorsBn: ['অস্থির', 'দ্রুতগামী', 'ক্লান্ত'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Units 9–17: Firefighter, Kishoreganj & Sport', word: 'Competition', bangla: 'প্রতিযোগিতা', distractorsBn: ['সহযোগিতা', 'ভ্রমণ', 'বিশ্রাম'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Units 18–25: Liberation War, Maria & Cyclone Aila', word: 'Liberation', bangla: 'মুক্তি বা স্বাধীনতা', distractorsBn: ['পরাধীনতা', 'বন্দিদশা', 'বিপর্যয়'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Units 18–25: Liberation War, Maria & Cyclone Aila', word: 'Visually impaired', bangla: 'দৃষ্টিপ্রতিবন্ধী', distractorsBn: ['শ্রবণপ্রতিবন্ধী', 'বাকপ্রতিবন্ধী', 'শারীরিকভাবে সুস্থ'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Units 18–25: Liberation War, Maria & Cyclone Aila', word: 'Braille', bangla: 'দৃষ্টিপ্রতিবন্ধীদের পড়ার বিশেষ উঁচু বিন্দুযুক্ত লিপি', distractorsBn: ['হাতের লেখা', 'টেলিগ্রাম', 'মানচিত্র'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Units 18–25: Liberation War, Maria & Cyclone Aila', word: 'Cyclone', bangla: 'ঘূর্ণিঝড়', distractorsBn: ['ভূমিকম্প', 'খরা', 'তুষারপাত'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Units 18–25: Liberation War, Maria & Cyclone Aila', word: 'Earthquake', bangla: 'ভূমিকম্প', distractorsBn: ['বন্যা', 'ঘূর্ণিঝড়', 'নদীভাঙন'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Units 18–25: Liberation War, Maria & Cyclone Aila', word: 'Emergency', bangla: 'জরুরি অবস্থা', distractorsBn: ['সাধারণ অবস্থা', 'অবসর', 'উৎসব'] },
];

const ENG_OPPOSITES: EngOpposite[] = [
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Adjectives & Opposites', word: 'Big', opposite: 'Small', distractors: ['Tall', 'Long', 'Heavy'] },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Adjectives & Opposites', word: 'Happy', opposite: 'Sad', distractors: ['Glad', 'Kind', 'Good'] },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Adjectives & Opposites', word: 'Tall', opposite: 'Short', distractors: ['Big', 'Fat', 'Wide'] },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Adjectives & Opposites', word: 'Hot', opposite: 'Cold', distractors: ['Warm', 'Dry', 'Wet'] },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Adjectives & Opposites', word: 'Clean', opposite: 'Dirty', distractors: ['Neat', 'Pure', 'Fresh'] },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Adjectives & Opposites', word: 'Day', opposite: 'Night', distractors: ['Morning', 'Week', 'Sun'] },

  { classLevel: 'তৃতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Vocabulary & Antonyms', word: 'Fast', opposite: 'Slow', distractors: ['Quick', 'Strong', 'High'] },
  { classLevel: 'তৃতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Vocabulary & Antonyms', word: 'Early', opposite: 'Late', distractors: ['Soon', 'Before', 'Now'] },
  { classLevel: 'তৃতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Vocabulary & Antonyms', word: 'Strong', opposite: 'Weak', distractors: ['Brave', 'Hard', 'Heavy'] },
  { classLevel: 'তৃতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Vocabulary & Antonyms', word: 'Open', opposite: 'Close', distractors: ['Start', 'Give', 'Show'] },
  { classLevel: 'তৃতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Vocabulary & Antonyms', word: 'Young', opposite: 'Old', distractors: ['Little', 'New', 'Small'] },
  { classLevel: 'তৃতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Vocabulary & Antonyms', word: 'Right', opposite: 'Wrong', distractors: ['True', 'Correct', 'Best'] },

  { classLevel: 'চতুর্থ শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Synonyms & Antonyms', word: 'Heavy', opposite: 'Light', distractors: ['Thick', 'Big', 'Strong'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Synonyms & Antonyms', word: 'Always', opposite: 'Never', distractors: ['Often', 'Usually', 'Sometimes'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Synonyms & Antonyms', word: 'Rich', opposite: 'Poor', distractors: ['Wealthy', 'Kind', 'Great'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Synonyms & Antonyms', word: 'Bright', opposite: 'Dark', distractors: ['Clear', 'White', 'Shiny'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Synonyms & Antonyms', word: 'Kind', opposite: 'Cruel', distractors: ['Gentle', 'Polite', 'Helpful'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Synonyms & Antonyms', word: 'Remember', opposite: 'Forget', distractors: ['Know', 'Learn', 'Think'] },

  { classLevel: 'পঞ্চম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Vocabulary & Word Study', word: 'Healthy', opposite: 'Unhealthy', distractors: ['Active', 'Fresh', 'Clean'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Vocabulary & Word Study', word: 'Polite', opposite: 'Rude', distractors: ['Calm', 'Gentle', 'Honest'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Vocabulary & Word Study', word: 'Safe', opposite: 'Dangerous', distractors: ['Secure', 'Quiet', 'Careful'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Vocabulary & Word Study', word: 'Honest', opposite: 'Dishonest', distractors: ['Truthful', 'Brave', 'Loyal'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Vocabulary & Word Study', word: 'Quiet', opposite: 'Noisy', distractors: ['Silent', 'Peaceful', 'Slow'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Vocabulary & Word Study', word: 'Ancient', opposite: 'Modern', distractors: ['Historic', 'Old', 'Famous'] },
];

const ENG_GRAMMAR_CLOZE: EngGrammarCloze[] = [
  // Articles
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Use of Articles (a / an)', subCategory: 'Articles', sentenceWithBlank: 'This is ________ apple.', answer: 'an', options: ['a) a', 'b) an', 'c) the', 'd) none'] },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Use of Articles (a / an)', subCategory: 'Articles', sentenceWithBlank: 'He has ________ red pen.', answer: 'a', options: ['a) a', 'b) an', 'c) the', 'd) are'] },
  { classLevel: 'তৃতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Articles (a, an, the)', subCategory: 'Articles', sentenceWithBlank: 'My father is ________ honest man.', answer: 'an', options: ['a) a', 'b) an', 'c) the', 'd) on'] },
  { classLevel: 'তৃতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Articles (a, an, the)', subCategory: 'Articles', sentenceWithBlank: '________ sun rises in the east.', answer: 'The', options: ['a) A', 'b) An', 'c) The', 'd) Is'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Articles & Determiners', subCategory: 'Articles', sentenceWithBlank: 'She bought ________ umbrella yesterday.', answer: 'an', options: ['a) a', 'b) an', 'c) the', 'd) in'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Articles & Determiners', subCategory: 'Articles', sentenceWithBlank: 'Mita wants to be ________ doctor.', answer: 'a', options: ['a) a', 'b) an', 'c) the', 'd) at'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Grammar: Articles & Prepositions', subCategory: 'Articles', sentenceWithBlank: 'Raju is ________ firefighter in a big city.', answer: 'a', options: ['a) a', 'b) an', 'c) the', 'd) are'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Grammar: Articles & Prepositions', subCategory: 'Articles', sentenceWithBlank: '________ Padma is one of the largest rivers in Bangladesh.', answer: 'The', options: ['a) A', 'b) An', 'c) The', 'd) It'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Grammar: Articles & Prepositions', subCategory: 'Articles', sentenceWithBlank: 'He reads English for ________ hour every evening.', answer: 'an', options: ['a) a', 'b) an', 'c) the', 'd) to'] },

  // Prepositions
  { classLevel: 'তৃতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Prepositions (in, on, under)', subCategory: 'Prepositions', sentenceWithBlank: 'The book is ________ the table.', answer: 'on', options: ['a) in', 'b) on', 'c) at', 'd) from'] },
  { classLevel: 'তৃতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Prepositions (in, on, under)', subCategory: 'Prepositions', sentenceWithBlank: 'The cat is sleeping ________ the chair.', answer: 'under', options: ['a) under', 'b) into', 'c) above', 'd) of'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Prepositions of Time & Place', subCategory: 'Prepositions', sentenceWithBlank: 'Our school starts ________ 9:00 a.m.', answer: 'at', options: ['a) in', 'b) on', 'c) at', 'd) by'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Prepositions of Time & Place', subCategory: 'Prepositions', sentenceWithBlank: 'We go to school ________ Sunday.', answer: 'on', options: ['a) in', 'b) on', 'c) at', 'd) for'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Prepositions of Time & Place', subCategory: 'Prepositions', sentenceWithBlank: 'Bangladesh became independent ________ 1971.', answer: 'in', options: ['a) at', 'b) on', 'c) in', 'd) to'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Prepositions & Connectives', subCategory: 'Prepositions', sentenceWithBlank: 'Saikat lives ________ his parents in a flat in Bogura.', answer: 'with', options: ['a) with', 'b) between', 'c) under', 'd) off'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Prepositions & Connectives', subCategory: 'Prepositions', sentenceWithBlank: 'Saint Martin’s is the only coral island ________ Bangladesh.', answer: 'in', options: ['a) at', 'b) on', 'c) in', 'd) into'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Prepositions & Connectives', subCategory: 'Prepositions', sentenceWithBlank: 'We should listen carefully ________ our teachers.', answer: 'to', options: ['a) at', 'b) to', 'c) for', 'd) on'] },

  // Verbs & Tenses
  { classLevel: 'প্রথম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Simple Sentences (am / is / are)', subCategory: 'Be-verbs', sentenceWithBlank: 'I ________ a student of Class 1.', answer: 'am', options: ['a) am', 'b) is', 'c) are', 'd) has'] },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Pronouns & Be-verbs', subCategory: 'Be-verbs', sentenceWithBlank: 'They ________ playing in the field.', answer: 'are', options: ['a) am', 'b) is', 'c) are', 'd) was'] },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Pronouns & Be-verbs', subCategory: 'Have / Has', sentenceWithBlank: 'Rina ________ a new red bag.', answer: 'has', options: ['a) have', 'b) has', 'c) am', 'd) are'] },
  { classLevel: 'তৃতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Present Simple & Continuous', subCategory: 'Verbs & Tenses', sentenceWithBlank: 'The sun ________ in the east.', answer: 'rises', options: ['a) rise', 'b) rises', 'c) rising', 'd) rose'] },
  { classLevel: 'তৃতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Present Simple & Continuous', subCategory: 'Verbs & Tenses', sentenceWithBlank: 'We ________ to school every day.', answer: 'go', options: ['a) goes', 'b) go', 'c) going', 'd) gone'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Tense (Present & Past)', subCategory: 'Verbs & Tenses', sentenceWithBlank: 'Yesterday I ________ to the zoo with my uncle.', answer: 'went', options: ['a) go', 'b) goes', 'c) went', 'd) going'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Tense (Present & Past)', subCategory: 'Verbs & Tenses', sentenceWithBlank: 'Look! The birds are ________ in the sky.', answer: 'flying', options: ['a) fly', 'b) flies', 'c) flew', 'd) flying'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Right Form of Verbs & Tenses', subCategory: 'Verbs & Tenses', sentenceWithBlank: 'Saikat ________ watching cartoons on TV at 8 p.m. yesterday.', answer: 'was', options: ['a) is', 'b) was', 'c) were', 'd) has'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Right Form of Verbs & Tenses', subCategory: 'Verbs & Tenses', sentenceWithBlank: 'She ________ a letter to her friend tomorrow.', answer: 'will write', options: ['a) wrote', 'b) writes', 'c) will write', 'd) writing'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Right Form of Verbs & Tenses', subCategory: 'Verbs & Tenses', sentenceWithBlank: 'Maria ________ up early every morning and gets ready for school.', answer: 'gets', options: ['a) get', 'b) gets', 'c) got', 'd) getting'] },
];

const ENG_PLURALS: EngPluralItem[] = [
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '২য় প্রান্তিক', singular: 'Book', plural: 'Books', distractors: ['Bookes', 'Bookies', 'Book'] },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '৩য় প্রান্তিক', singular: 'Mango', plural: 'Mangoes', distractors: ['Mangos', 'Mangi', 'Mangoeses'] },
  { classLevel: 'তৃতীয় শ্রেণি', term: '১ম প্রান্তিক', singular: 'Box', plural: 'Boxes', distractors: ['Boxs', 'Boxies', 'Boxen'] },
  { classLevel: 'তৃতীয় শ্রেণি', term: '২য় প্রান্তিক', singular: 'Baby', plural: 'Babies', distractors: ['Babys', 'Babyes', 'Babieses'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '১ম প্রান্তিক', singular: 'Child', plural: 'Children', distractors: ['Childs', 'Childes', 'Childrens'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '২য় প্রান্তিক', singular: 'Tooth', plural: 'Teeth', distractors: ['Tooths', 'Toothes', 'Teeths'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '৩য় প্রান্তিক', singular: 'Leaf', plural: 'Leaves', distractors: ['Leafs', 'Leafes', 'Leavs'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '১ম প্রান্তিক', singular: 'Mouse', plural: 'Mice', distractors: ['Mouses', 'Mices', 'Mouse'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', singular: 'Foot', plural: 'Feet', distractors: ['Foots', 'Footes', 'Feets'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', singular: 'Woman', plural: 'Women', distractors: ['Womans', 'Womens', 'Womanes'] },
];

const ENG_WH_QUESTIONS: EngWhItem[] = [
  { classLevel: 'তৃতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'WH-Questions Practice', statement: 'Riya is 8 years old.', underlined: '8 years old', whAnswer: 'How old is Riya?' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'WH-Questions Practice', statement: 'Mahbub Alam teaches English.', underlined: 'English', whAnswer: 'What does Mahbub Alam teach?' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'WH-Questions Practice', statement: 'They go to school at 9 a.m.', underlined: 'at 9 a.m.', whAnswer: 'When do they go to school?' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '১ম প্রান্তিক', chapter: 'WH-Questions & Sentence Making', statement: 'Sagar lives in Dhaka.', underlined: 'in Dhaka', whAnswer: 'Where does Sagar live?' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '২য় প্রান্তিক', chapter: 'WH-Questions & Sentence Making', statement: 'Mita goes to school by bus.', underlined: 'by bus', whAnswer: 'How does Mita go to school?' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'WH-Questions & Sentence Making', statement: 'The lion felt angry because the mouse woke him up.', underlined: 'because the mouse woke him up', whAnswer: 'Why did the lion feel angry?' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'WH-Questions (NCTB Item 9)', statement: 'Saikat reads in Class 5.', underlined: 'Class 5', whAnswer: 'What class does Saikat read in?' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'WH-Questions (NCTB Item 9)', statement: 'Sima is at home today because she has the flu.', underlined: 'because she has the flu', whAnswer: 'Why is Sima at home today?' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'WH-Questions (NCTB Item 9)', statement: 'Raju joined a volunteer fire department after college.', underlined: 'after college', whAnswer: 'When did Raju join a volunteer fire department?' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'WH-Questions (NCTB Item 9)', statement: 'You can go to Saint Martin’s Island by sea truck.', underlined: 'by sea truck', whAnswer: 'How can you go to Saint Martin’s Island?' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'WH-Questions (NCTB Item 9)', statement: 'The tortoise won the race.', underlined: 'The tortoise', whAnswer: 'Who won the race?' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'WH-Questions (NCTB Item 9)', statement: 'Our class went to the Liberation War Museum on 14 December.', underlined: 'on 14 December', whAnswer: 'When did your class go to the Liberation War Museum?' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'WH-Questions (NCTB Item 9)', statement: 'Maria uses Braille to read her books.', underlined: 'Braille', whAnswer: 'What does Maria use to read her books?' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'WH-Questions (NCTB Item 9)', statement: 'There are 24 hours in a day.', underlined: '24', whAnswer: 'How many hours are there in a day?' },
];

const ENG_REARRANGE: EngRearrangeItem[] = [
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Rearranging Words', jumbled: 'is / my / name / Rina', correct: 'My name is Rina.' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Rearranging Words', jumbled: 'like / I / mangoes / sweet', correct: 'I like sweet mangoes.' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Rearranging Words into Sentences', jumbled: 'am / I / in / class / three', correct: 'I am in class three.' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Rearranging Words into Sentences', jumbled: 'rises / in / sun / the / east / the', correct: 'The sun rises in the east.' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Rearranging Words into Sentences', jumbled: 'everyday / brush / teeth / your', correct: 'Brush your teeth everyday.' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Rearranging & Capitalization', jumbled: 'father / my / a / is / teacher', correct: 'My father is a teacher.' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Rearranging & Capitalization', jumbled: 'should / we / rules / traffic / obey', correct: 'We should obey traffic rules.' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Rearranging & Capitalization', jumbled: 'is / Bangladesh / our / homeland', correct: 'Bangladesh is our homeland.' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Rearranging Sentences (NCTB Item 12)', jumbled: 'healthy / eat / food / should / we', correct: 'We should eat healthy food.' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'Rearranging Sentences (NCTB Item 12)', jumbled: 'speak / always / the / truth', correct: 'Always speak the truth.' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Rearranging Sentences (NCTB Item 12)', jumbled: 'slow / steady / and / the / wins / race', correct: 'Slow and steady wins the race.' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'Rearranging Sentences (NCTB Item 12)', jumbled: 'in / Kishoreganj / home / district / Mamun’s / is', correct: 'Mamun’s home district is Kishoreganj.' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Rearranging Sentences (NCTB Item 12)', jumbled: 'heavily / in / rains / it / July', correct: 'It rains heavily in July.' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'Rearranging Sentences (NCTB Item 12)', jumbled: 'time / is / what / it / now / ?', correct: 'What time is it now?' },
];

const ENG_COMPOSITIONS_AND_LETTERS: Omit<QuestionItem, 'id'>[] = [
  {
    classLevel: 'তৃতীয় শ্রেণি',
    subject: 'English for Today',
    term: '২য় প্রান্তিক',
    chapter: 'Short Composition: My Family / My School',
    type: 'রচনামূলক প্রশ্ন',
    subCategory: 'Short Composition',
    marks: 10,
    question: 'Write a short paragraph of 5 sentences about "Your Family".',
    answer: 'I live in a happy family. There are four members in my family: my father, my mother, my sister, and me. My father is a teacher and my mother is a housewife. They love us very much and help us with our studies. We are very proud of our family.',
  },
  {
    classLevel: 'তৃতীয় শ্রেণি',
    subject: 'English for Today',
    term: '৩য় প্রান্তিক',
    chapter: 'Short Composition: My School',
    type: 'রচনামূলক প্রশ্ন',
    subCategory: 'Short Composition',
    marks: 10,
    question: 'Write 5 simple sentences about "Your School".',
    answer: 'The name of my school is Kola Government Primary School. It is a neat and clean school with a nice garden. There are six teachers and two hundred students in our school. Our teachers are very kind and helpful. I love my school very much.',
  },
  {
    classLevel: 'চতুর্থ শ্রেণি',
    subject: 'English for Today',
    term: '১ম প্রান্তিক',
    chapter: 'Paragraph Writing: A Good Student / Daily Routine',
    type: 'রচনামূলক প্রশ্ন',
    subCategory: 'Short Composition',
    marks: 10,
    question: 'Write a short composition on "Your Daily Routine" in at least 6 sentences.',
    answer: 'I get up at 6 a.m. every morning. Then I wash my face and brush my teeth. I say my morning prayer and take breakfast at 7:30 a.m. I study for an hour before going to school at 9 a.m. In the afternoon, I play with my friends in the field. At night, I finish my homework and go to bed by 10 p.m.',
  },
  {
    classLevel: 'চতুর্থ শ্রেণি',
    subject: 'English for Today',
    term: '২য় প্রান্তিক',
    chapter: 'Dialogue & Traffic Rules',
    type: 'সংক্ষিপ্ত প্রশ্ন',
    subCategory: 'Capitalization & Punctuation',
    marks: 5,
    question: 'Rewrite using capital letters and punctuation marks: mita lives in dhaka she asks where is the hospital',
    answer: 'Mita lives in Dhaka. She asks, "Where is the hospital?"',
  },
  {
    classLevel: 'চতুর্থ শ্রেণি',
    subject: 'English for Today',
    term: '৩য় প্রান্তিক',
    chapter: 'Paragraph Writing: Bangladesh / My Country',
    type: 'রচনামূলক প্রশ্ন',
    subCategory: 'Short Composition',
    marks: 10,
    question: 'Write a short paragraph of 6 sentences about "Bangladesh".',
    answer: 'Bangladesh is my homeland. It became an independent country in 1971. Dhaka is the capital city of Bangladesh. It is a land of green fields and many rivers like the Padma, Meghna, and Jamuna. Most of the people here are farmers and live in villages. I am proud of my beautiful country.',
  },
  {
    classLevel: 'পঞ্চম শ্রেণি',
    subject: 'English for Today',
    term: '১ম প্রান্তিক',
    chapter: 'Units 6–8: Food Pyramid & Healthy Eating',
    type: 'রচনামূলক প্রশ্ন',
    subCategory: 'Short Composition',
    marks: 10,
    question: 'Write a short composition about "The Food Pyramid" in at least 6 sentences.',
    answer: 'The Food Pyramid helps us understand the different food groups and how much of each we should eat. At the bottom of the pyramid, there are grains like rice, ruti, and bread which give us energy. The next level has fruits and vegetables that provide vitamins and minerals. Above them are fish, meat, dairy, and beans that make us strong. At the very top are fat and oil, which we should eat very little. Eating balanced food keeps us healthy and active.',
  },
  {
    classLevel: 'পঞ্চম শ্রেণি',
    subject: 'English for Today',
    term: '২য় প্রান্তিক',
    chapter: 'Units 9–12: Firefighter & Occupations',
    type: 'রচনামূলক প্রশ্ন',
    subCategory: 'Short Composition',
    marks: 10,
    question: 'Write a short composition about "A Firefighter" (or Raju’s Occupation) in 6 sentences.',
    answer: 'A firefighter is a brave person who puts out fires and saves people in danger. Raju is a full-time firefighter who joined after college. When there is a fire, he goes quickly to extinguish it and rescue people. He also visits schools to teach students about fire safety. Students learn from him not to panic during a fire. A firefighter’s job is very risky yet noble.',
  },
  {
    classLevel: 'পঞ্চম শ্রেণি',
    subject: 'English for Today',
    term: '২য় প্রান্তিক',
    chapter: 'Units 12: Saint Martin’s Island & Tourist Spots',
    type: 'রচনামূলক প্রশ্ন',
    subCategory: 'Short Composition',
    marks: 10,
    question: 'Write a short composition on "Saint Martin’s Island" in 6 sentences.',
    answer: 'Saint Martin’s Island is the only coral island in Bangladesh. It is situated in the Bay of Bengal, south of Cox’s Bazar and Teknaf. The island is famous for its blue water, clean sandy beaches, and coconut trees. Visitors can see colorful corals and turtles laying eggs on the beach. You can reach the island from Teknaf by sea truck or wooden boat. It is one of the most wonderful tourist places in Bangladesh.',
  },
  {
    classLevel: 'পঞ্চম শ্রেণি',
    subject: 'English for Today',
    term: '৩য় প্রান্তিক',
    chapter: 'Informal Letter & Completing Forms',
    type: 'রচনামূলক প্রশ্ন',
    subCategory: 'Informal Letter',
    marks: 10,
    question: 'Write a short informal letter to your friend telling him/her about your leisure activities (or your home district).',
    answer: 'Date & Address (Top Left/Right), Dear [Friend], I received your letter yesterday. Today I am writing about my leisure activities. In my free time, I love reading storybooks, gardening in front of my house, and playing badminton with friends. Reading improves my vocabulary and gardening keeps me close to nature. Please write to me about your hobbies soon. Your loving friend, [Your Name].',
  },
  {
    classLevel: 'পঞ্চম শ্রেণি',
    subject: 'English for Today',
    term: '৩য় প্রান্তিক',
    chapter: '12-Hour / 24-Hour Time & Punctuation',
    type: 'সংক্ষিপ্ত প্রশ্ন',
    subCategory: 'Time Conversion',
    marks: 5,
    question: 'Convert into 24-hour clock format: (a) 8:15 a.m. (b) 2:30 p.m. (c) 9:45 p.m.',
    answer: '(a) 08:15 hours  (b) 14:30 hours  (c) 21:45 hours',
  },
  {
    classLevel: 'পঞ্চম শ্রেণি',
    subject: 'English for Today',
    term: '৩য় প্রান্তিক',
    chapter: 'Completing Forms (NCTB Item 13)',
    type: 'রচনামূলক প্রশ্ন',
    subCategory: 'Form Completion',
    marks: 5,
    question: 'Suppose you want to be a member of your School English Language Club. Prepare and fill out a simple membership form with 5 fields.',
    answer: 'English Language Club Form: 1. Name: [Student Name], 2. Father’s Name: [Father’s Name], 3. Class & Roll: Class 5, Roll 01, 4. Date of Birth: 10-03-2015, 5. School Name: Kola Govt. Primary School, Signature: [Student Signature].',
  },
];

function buildExpandedEnglishBank(): QuestionItem[] {
  const items: QuestionItem[] = [];
  let seq = 1;
  const nextId = (tag: string) => `qbx-en-${tag}-${seq++}`;

  // ১) Vocabulary: Bangla Meaning MCQ + Missing letters / Sentence writing
  ENG_VOCAB.forEach((v) => {
    items.push({
      id: nextId('voc-mcq'),
      classLevel: v.classLevel,
      subject: 'English for Today',
      term: v.term,
      chapter: v.chapter,
      type: 'সঠিক উত্তর',
      subCategory: 'Word Meaning (MCQ)',
      marks: 2,
      question: `What is the Bangla meaning of the word "${v.word}"?`,
      options: [
        `a) ${v.distractorsBn[0]}`,
        `b) ${v.bangla}`,
        `c) ${v.distractorsBn[1]}`,
        `d) ${v.distractorsBn[2]}`,
      ],
      answer: `b) ${v.bangla}`,
    });

    if (v.missingPattern) {
      items.push({
        id: nextId('spell'),
        classLevel: v.classLevel,
        subject: 'English for Today',
        term: v.term,
        chapter: v.chapter,
        type: 'শূন্যস্থান পূরণ',
        subCategory: 'Missing Letters',
        marks: 2,
        question: `Fill in the missing letters to complete the word (${v.bangla}): ${v.missingPattern}`,
        answer: v.word.toUpperCase(),
      });
    } else {
      items.push({
        id: nextId('sent'),
        classLevel: v.classLevel,
        subject: 'English for Today',
        term: v.term,
        chapter: v.chapter,
        type: 'সংক্ষিপ্ত প্রশ্ন',
        subCategory: 'Meaning & Sentence',
        marks: 3,
        question: `Write the Bangla meaning of "${v.word}" and make a simple English sentence with it.`,
        answer: `Bangla: ${v.bangla}. Sentence: We should learn the word "${v.word.toLowerCase()}" carefully.`,
      });
    }
  });

  // ২) Antonyms (Opposite Words)
  ENG_OPPOSITES.forEach((op) => {
    items.push({
      id: nextId('opp-mcq'),
      classLevel: op.classLevel,
      subject: 'English for Today',
      term: op.term,
      chapter: op.chapter,
      type: 'সঠিক উত্তর',
      subCategory: 'Opposite Words',
      marks: 2,
      question: `Which word is the opposite of "${op.word}"?`,
      options: [
        `a) ${op.distractors[0]}`,
        `b) ${op.distractors[1]}`,
        `c) ${op.opposite}`,
        `d) ${op.distractors[2]}`,
      ],
      answer: `c) ${op.opposite}`,
    });

    items.push({
      id: nextId('opp-fill'),
      classLevel: op.classLevel,
      subject: 'English for Today',
      term: op.term,
      chapter: op.chapter,
      type: 'শূন্যস্থান পূরণ',
      subCategory: 'Opposite Words',
      marks: 2,
      question: `Write the opposite word: ${op.word} ↔ ________.`,
      answer: op.opposite,
    });
  });

  // ৩) Grammar Cloze (Articles, Prepositions, Verbs, Tenses)
  ENG_GRAMMAR_CLOZE.forEach((g) => {
    items.push({
      id: nextId('gram-mcq'),
      classLevel: g.classLevel,
      subject: 'English for Today',
      term: g.term,
      chapter: g.chapter,
      type: 'সঠিক উত্তর',
      subCategory: g.subCategory,
      marks: 2,
      question: `Choose the right word to fill in the gap: "${g.sentenceWithBlank}"`,
      options: g.options,
      answer: g.answer,
    });

    items.push({
      id: nextId('gram-fill'),
      classLevel: g.classLevel,
      subject: 'English for Today',
      term: g.term,
      chapter: g.chapter,
      type: 'শূন্যস্থান পূরণ',
      subCategory: g.subCategory,
      marks: 2,
      question: `Fill in the blank accurately: ${g.sentenceWithBlank}`,
      answer: g.answer,
    });
  });

  // ৪) Singular <-> Plural
  ENG_PLURALS.forEach((pl) => {
    items.push({
      id: nextId('plur-mcq'),
      classLevel: pl.classLevel,
      subject: 'English for Today',
      term: pl.term,
      chapter: 'Singular and Plural Nouns',
      type: 'সঠিক উত্তর',
      subCategory: 'Singular-Plural',
      marks: 2,
      question: `What is the plural form of "${pl.singular}"?`,
      options: [
        `a) ${pl.distractors[0]}`,
        `b) ${pl.plural}`,
        `c) ${pl.distractors[1]}`,
        `d) ${pl.distractors[2]}`,
      ],
      answer: `b) ${pl.plural}`,
    });
  });

  // ৫) WH-Question Making
  ENG_WH_QUESTIONS.forEach((wh) => {
    items.push({
      id: nextId('wh'),
      classLevel: wh.classLevel,
      subject: 'English for Today',
      term: wh.term,
      chapter: wh.chapter,
      type: 'সংক্ষিপ্ত প্রশ্ন',
      subCategory: 'WH-Question',
      marks: 2,
      question: `Make a WH-question for the underlined part ("${wh.underlined}"): ${wh.statement}`,
      answer: wh.whAnswer,
    });
  });

  // ৬) Rearranging Jumbled Words
  ENG_REARRANGE.forEach((r) => {
    items.push({
      id: nextId('rear'),
      classLevel: r.classLevel,
      subject: 'English for Today',
      term: r.term,
      chapter: r.chapter,
      type: 'সংক্ষিপ্ত প্রশ্ন',
      subCategory: 'Rearranging',
      marks: 2,
      question: `Rearrange the words in correct order to make a meaningful sentence: ${r.jumbled}`,
      answer: r.correct,
    });
  });

  // ৭) Compositions, Letters, Forms & Time
  ENG_COMPOSITIONS_AND_LETTERS.forEach((c) => {
    items.push({
      id: nextId('comp'),
      ...c,
    });
  });

  return items;
}

export const QUESTION_BANK_EXPANDED_ENGLISH: QuestionItem[] = buildExpandedEnglishBank();
