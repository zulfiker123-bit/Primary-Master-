import { QuestionItem } from '../types';

type Term = '১ম প্রান্তিক' | '২য় প্রান্তিক' | '৩য় প্রান্তিক';

interface GenderPair {
  classLevel: string;
  term: Term;
  male: string;
  female: string;
  distractors: [string, string, string];
}

interface NumberPair {
  classLevel: string;
  term: Term;
  singular: string;
  plural: string;
  distractors: [string, string, string];
}

interface SandhiPair {
  classLevel: string;
  term: Term;
  joined: string;
  split: string;
  wrongSplits: [string, string, string];
}

interface AuthorEntry {
  classLevel: string;
  term: Term;
  title: string;
  author: string;
  wrongAuthors: [string, string, string];
  theme: string;
}

interface ExtraVocabPair {
  classLevel: string;
  term: Term;
  chapter: string;
  word: string;
  meaning: string;
  opposite?: string;
  distractors: [string, string, string];
}

const GENDER_PAIRS: GenderPair[] = [
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '১ম প্রান্তিক', male: 'বাবা', female: 'মা', distractors: ['চাচি', 'ফুফু', 'খালা'] },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '২য় প্রান্তিক', male: 'ভাই', female: 'বোন', distractors: ['মা', 'খালা', 'দাদি'] },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '২য় প্রান্তিক', male: 'দাদা', female: 'দাদি', distractors: ['নানি', 'মামি', 'চাচি'] },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '৩য় প্রান্তিক', male: 'মোরগ', female: 'মুরগি', distractors: ['হাঁস', 'কবুতর', 'চড়ুই'] },
  { classLevel: 'তৃতীয় শ্রেণি', term: '১ম প্রান্তিক', male: 'রাজা', female: 'রানি', distractors: ['মন্ত্রী', 'প্রজা', 'দাসি'] },
  { classLevel: 'তৃতীয় শ্রেণি', term: '১ম প্রান্তিক', male: 'ছাত্র', female: 'ছাত্রী', distractors: ['শিক্ষিকা', 'সখী', 'বালক'] },
  { classLevel: 'তৃতীয় শ্রেণি', term: '২য় প্রান্তিক', male: 'মামা', female: 'মামি', distractors: ['খালা', 'ফুফু', 'চাচি'] },
  { classLevel: 'তৃতীয় শ্রেণি', term: '২য় প্রান্তিক', male: 'বাঘ', female: 'বাঘিনী', distractors: ['সিংহী', 'হরিণী', 'ময়ূরী'] },
  { classLevel: 'তৃতীয় শ্রেণি', term: '৩য় প্রান্তিক', male: 'সিংহ', female: 'সিংহী', distractors: ['বাঘিনী', 'হস্তিনী', 'ভালুক'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '১ম প্রান্তিক', male: 'শিক্ষক', female: 'শিক্ষিকা', distractors: ['ছাত্রী', 'লেখিকা', 'গায়িকা'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '১ম প্রান্তিক', male: 'লেখক', female: 'লেখিকা', distractors: ['গায়ক', 'পাঠিকা', 'নায়িকা'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '২য় প্রান্তিক', male: 'হরিণ', female: 'হরিণী', distractors: ['ময়ূরী', 'কপোতী', 'কোকিলা'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '২য় প্রান্তিক', male: 'গায়ক', female: 'গায়িকা', distractors: ['নায়িকা', 'সেবিকা', 'গৃহিণী'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '৩য় প্রান্তিক', male: 'বালক', female: 'বালিকা', distractors: ['কিশোর', 'তরুণ', 'যুবক'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '১ম প্রান্তিক', male: 'কবি', female: 'মহিলা কবি', distractors: ['কবিতা', 'পাঠিকা', 'সখী'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '১ম প্রান্তিক', male: 'বীর', female: 'বীরাঙ্গনা', distractors: ['সেবিকা', 'জননী', 'মহীয়সী'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', male: 'কর্তা', female: 'গিন্নি / কর্ত্রী', distractors: ['মালিনী', 'ধোপানি', 'ভৃত্য'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', male: 'সম্রাট', female: 'সম্রাজ্ঞী', distractors: ['রাজকুমারী', 'নবাব', 'বেগম'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', male: 'বুদ্ধিমান', female: 'বুদ্ধিমতী', distractors: ['গুণবান', 'মেধাবী', 'জ্ঞানী'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', male: 'শ্রীমান', female: 'শ্রীমতী', distractors: ['দয়াবতী', 'রূপবতী', 'মহীয়সী'] },
];

const NUMBER_PAIRS: NumberPair[] = [
  { classLevel: 'তৃতীয় শ্রেণি', term: '১ম প্রান্তিক', singular: 'বই', plural: 'বইগুলো', distractors: ['একটি বই', 'বইখানা', 'বইটি'] },
  { classLevel: 'তৃতীয় শ্রেণি', term: '২য় প্রান্তিক', singular: 'ছেলে', plural: 'ছেলেরা', distractors: ['ছেলেটি', 'বালক', 'একজন ছেলে'] },
  { classLevel: 'তৃতীয় শ্রেণি', term: '৩য় প্রান্তিক', singular: 'পাখি', plural: 'পাখিসব / পাখিরা', distractors: ['একটি পাখি', 'পাখিটি', 'ডানা'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '১ম প্রান্তিক', singular: 'ছাত্র', plural: 'ছাত্রবৃন্দ / ছাত্রগণ', distractors: ['ছাত্রটি', 'একজন ছাত্র', 'ছাত্রী'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '২য় প্রান্তিক', singular: 'পাতা', plural: 'পাতারাশি / পাতাগুলো', distractors: ['একটি পাতা', 'পাতাটি', 'ডাল'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '৩য় প্রান্তিক', singular: 'জনতা', plural: 'জনগণ', distractors: ['একজন', 'ব্যক্তিটি', 'মানুষটি'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '১ম প্রান্তিক', singular: 'শিক্ষক', plural: 'শিক্ষকবৃন্দ / শিক্ষকমণ্ডলী', distractors: ['শিক্ষকটি', 'একজন শিক্ষক', 'ছাত্র'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', singular: 'তারা', plural: 'তারকারাজি', distractors: ['একটি তারা', 'তারাটি', 'আকাশ'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', singular: 'পর্বত', plural: 'পর্বতমালা', distractors: ['টিলা', 'পাহাড়টি', 'একটি পর্বত'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', singular: 'মেঘ', plural: 'মেঘমালা / মেঘপুঞ্জ', distractors: ['একখণ্ড মেঘ', 'বৃষ্টি', 'আকাশ'] },
];

const SANDHI_PAIRS: SandhiPair[] = [
  { classLevel: 'তৃতীয় শ্রেণি', term: '২য় প্রান্তিক', joined: 'বিদ্যালয়', split: 'বিদ্যা + আলয়', wrongSplits: ['বিদ্য + আলয়', 'বিদ্যা + লয়', 'বিদ্ + আলয়'] },
  { classLevel: 'তৃতীয় শ্রেণি', term: '৩য় প্রান্তিক', joined: 'হিমালয়', split: 'হিম + আলয়', wrongSplits: ['হিমা + লয়', 'হিম + লয়', 'হি + মালয়'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '১ম প্রান্তিক', joined: 'সূর্যোদয়', split: 'সূর্য + উদয়', wrongSplits: ['সূর্যো + দয়', 'সূর্য + ওদয়', 'সূর্ + উদয়'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '২য় প্রান্তিক', joined: 'মহাশয়', split: 'মহা + আশয়', wrongSplits: ['মহ + আশয়', 'মহা + শয়', 'মহাস + অয়'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '২য় প্রান্তিক', joined: 'পরীক্ষা', split: 'পরি + ঈক্ষা', wrongSplits: ['পর + ইক্ষা', 'পরি + ইক্ষা', 'প + রীক্ষা'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '৩য় প্রান্তিক', joined: 'যথার্থ', split: 'যথা + অর্থ', wrongSplits: ['যথ + অর্থ', 'যথা + আর্থ', 'য + থার্থ'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '১ম প্রান্তিক', joined: 'প্রত্যেক', split: 'প্রতি + এক', wrongSplits: ['প্রত্য + এক', 'প্রত্ + এক', 'প্রতি + ঐক'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '১ম প্রান্তিক', joined: 'সুবন্ত', split: 'সুপ্ + অন্ত', wrongSplits: ['সুব + অন্ত', 'সু + বন্ত', 'সুভ + অন্ত'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', joined: 'নরেন্দ্র', split: 'নর + ইন্দ্র', wrongSplits: ['নরে + ন্দ্র', 'নর + এন্দ্র', 'নরেন + দ্র'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', joined: 'সচ্চিন্তা', split: 'সৎ + চিন্তা', wrongSplits: ['সচ + চিন্তা', 'সদ্ + চিন্তা', 'স + চ্চিন্তা'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', joined: 'উচ্চারণ', split: 'উৎ + চারণ', wrongSplits: ['উচ + চারণ', 'উদ্ + চারণ', 'উৎ + চারন'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', joined: 'পবিত্র', split: 'পো + ইত্র', wrongSplits: ['পবি + ত্র', 'পব + ইত্র', 'পৌ + ইত্র'] },
];

const POETS_AND_WORKS: AuthorEntry[] = [
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '১ম প্রান্তিক', title: 'আমাদের ছোট নদী', author: 'রবীন্দ্রনাথ ঠাকুর', wrongAuthors: ['কাজী নজরুল ইসলাম', 'জসীমউদ্‌দীন', 'সুকুমার রায়'], theme: 'বৈশাখ ও আষাঢ় মাসে বাংলাদেশের ছোট নদীর প্রাকৃতিক সৌন্দর্য ও গ্রামজীবনের ছবি।' },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '২য় প্রান্তিক', title: 'কাজের আনন্দ', author: 'নবকৃষ্ণ ভট্টাচার্য', wrongAuthors: ['রবীন্দ্রনাথ ঠাকুর', 'আহসান হাবীব', 'সুকুমার বড়ুয়া'], theme: 'মৌমাছি ও পিপীলিকার মতো সবাইকে নিজের কাজ পরিশ্রম করে সম্পন্ন করার শিক্ষা।' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '১ম প্রান্তিক', title: 'আমি হব', author: 'কাজী নজরুল ইসলাম', wrongAuthors: ['রবীন্দ্রনাথ ঠাকুর', 'আহসান হাবীব', 'সুফিয়া কামাল'], theme: 'সকালবেলা পাখি ডাকার আগেই ঘুম থেকে জেগে ওঠার শিশুমনের অদম্য ইচ্ছা ও প্রাণশক্তি।' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '২য় প্রান্তিক', title: 'আমাদের গ্রাম', author: 'বন্দে আলী মিয়া', wrongAuthors: ['সুফিয়া কামাল', 'রবীন্দ্রনাথ ঠাকুর', 'জসীমউদ্‌দীন'], theme: 'ছোট ছোট মাটির ঘর, পাঠশালা ও সবুজ গাছপালায় ঘেরা শান্ত-স্নিগ্ধ বাংলাদেশের গ্রামের রূপ।' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '৩য় প্রান্তিক', title: 'তালগাছ', author: 'রবীন্দ্রনাথ ঠাকুর', wrongAuthors: ['সুকুমার রায়', 'আহসান হাবীব', 'ফররুখ আহমদ'], theme: 'এক পায়ে দাঁড়িয়ে থাকা তালগাছের আকাশে উড়ে যাওয়ার কল্পনা ও মায়ের কাছে ফিরে আসার টান।' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '৩য় প্রান্তিক', title: 'আদর্শ ছেলে', author: 'কুসুমকুমারী দাশ', wrongAuthors: ['সুফিয়া কামাল', 'রবীন্দ্রনাথ ঠাকুর', 'জসীমউদ্‌দীন'], theme: 'কথায় নয় কাজে বড় হওয়া এবং সৎ, সাহসী ও পরিশ্রমী মানুষ হয়ে ওঠার আহ্বান।' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '২য় প্রান্তিক', title: 'কাজলা দিদি', author: 'যতীন্দ্রমোহন বাগচী', wrongAuthors: ['জসীমউদ্‌দীন', 'কাজী নজরুল ইসলাম', 'সত্যেন্দ্রনাথ দত্ত'], theme: 'হারানো বড় বোন কাজলা দিদির জন্য ছোট শিশুর আকুল মমতা ও স্মৃতিকাতরতা।' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '৩য় প্রান্তিক', title: 'লিচু-চোর', author: 'কাজী নজরুল ইসলাম', wrongAuthors: ['রবীন্দ্রনাথ ঠাকুর', 'আহসান হাবীব', 'সুফিয়া কামাল'], theme: 'শৈশবের দুরন্তপনা, লিচু পাড়ার হাস্যরসাত্মক অভিজ্ঞতা ও আনন্দময় ছন্দ।' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '১ম প্রান্তিক', title: 'দূরের পাল্লা', author: 'সত্যেন্দ্রনাথ দত্ত', wrongAuthors: ['রবীন্দ্রনাথ ঠাকুর', 'কাজী নজরুল ইসলাম', 'জসীমউদ্‌দীন'], theme: 'বৈচিত্র্যময় নদীর বাঁকে মাঝিদের ছন্দময় নৌকা চালনা ও শ্রমজীবী মানুষের জীবন।' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', title: 'রাখাল ছেলে', author: 'জসীমউদ্‌দীন', wrongAuthors: ['সুকুমার বড়ুয়া', 'আহসান হাবীব', 'রবীন্দ্রনাথ ঠাকুর'], theme: 'বাংলার পল্লিপ্রকৃতিতে রাখাল ছেলের নিসর্গপ্রেম, বাঁশির সুর ও সহজ সরল জীবন।' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', title: 'সংকল্প', author: 'কাজী নজরুল ইসলাম', wrongAuthors: ['রবীন্দ্রনাথ ঠাকুর', 'আহসান হাবীব', 'কাজী কাদের নওয়াজ'], theme: 'অজানাকে জানার এবং আকাশ-সমুদ্র ও বিশ্বভ্রমণ করে নতুন কিছু আবিষ্কারের দৃঢ় প্রতিজ্ঞা।' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', title: 'শিক্ষাগুরুর মর্যাদা', author: 'কাজী কাদের নওয়াজ', wrongAuthors: ['কাজী নজরুল ইসলাম', 'আহসান হাবীব', 'সুকুমার বড়ুয়া'], theme: 'দিল্লির বাদশাহ আলমগীর কর্তৃক শিক্ষকের মর্যাদা সমুন্নত রাখার আদর্শ দৃষ্টান্ত।' },
];

const EXTRA_BANGLA_VOCAB: ExtraVocabPair[] = [
  { classLevel: 'প্রথম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'বর্ণ ও শব্দ', word: 'উদয়', meaning: 'ওঠা বা আবির্ভাব', opposite: 'অস্ত', distractors: ['পতন', 'ঘুম', 'বন্ধ'] },
  { classLevel: 'প্রথম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'ভোর হলো ও প্রকৃতি', word: 'কিরণ', meaning: 'আলো বা রোদ', opposite: 'অন্ধকার', distractors: ['বৃষ্টি', 'বাতাস', 'ধোঁয়া'] },
  { classLevel: 'প্রথম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'আমাদের দেশ ও পরিবেশ', word: 'পল্লী', meaning: 'গ্রাম', opposite: 'শহর', distractors: ['নগর', 'বন্দর', 'পাহাড়'] },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'আমার বাড়ি আমার কাজ', word: 'তৃণ', meaning: 'ঘাস', distractors: ['বড় গাছ', 'নদী', 'মেঘ'] },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'ছয় ঋতু ও নববর্ষ', word: 'শস্য', meaning: 'ফসল বা ধান-গম', distractors: ['বালু', 'পাথর', 'কাঠ'] },
  { classLevel: 'দ্বিতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'সবাই মিলে কাজ করি', word: 'সতর্ক', meaning: 'সাবধান', opposite: 'অসতর্ক', distractors: ['অলস', 'ভয়', 'রাগ'] },
  { classLevel: 'তৃতীয় শ্রেণি', term: '১ম প্রান্তিক', chapter: 'আমাদের কথা ও আমি হব', word: 'মহিমা', meaning: 'গৌরব বা শ্রেষ্ঠত্ব', distractors: ['দুঃখ', 'অবহেলা', 'ভয়'] },
  { classLevel: 'তৃতীয় শ্রেণি', term: '২য় প্রান্তিক', chapter: 'রাষ্ট্রভাষা বাংলা চাই', word: 'আহ্বান', meaning: 'ডাক বা আমন্ত্রণ', opposite: 'বিসর্জন', distractors: ['নিষেধ', 'অস্বীকার', 'ত্যাগ'] },
  { classLevel: 'তৃতীয় শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'মুক্তিযুদ্ধে রাজারবাগ', word: 'সম্মান', meaning: 'শ্রদ্ধা বা মর্যাদা', opposite: 'অপমান', distractors: ['হিংসা', 'নিন্দা', 'ঘৃণা'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '১ম প্রান্তিক', chapter: 'রূপময় বাংলাদেশ', word: 'প্রান্তর', meaning: 'বিস্তীর্ণ খোলা মাঠ', distractors: ['ঘন জঙ্গল', 'গভীর নদী', 'উঁচু পাহাড়'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '২য় প্রান্তিক', chapter: 'ময়নামতি', word: 'প্রত্নতত্ত্ব', meaning: 'প্রাচীন যুগের নিদর্শন ও ইতিহাস বিষয়ক বিদ্যা', distractors: ['আধুনিক বিজ্ঞান', 'জ্যোতিষশাস্ত্র', 'রসায়ন'] },
  { classLevel: 'চতুর্থ শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'খলিফা উমর (রা)', word: 'সুনাম', meaning: 'ভালো নাম বা খ্যাতি', opposite: 'দুর্নাম', distractors: ['লজ্জা', 'ভয়', 'কষ্ট'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'বৈচিত্র্যময় বাংলাদেশ ও সংকল্প', word: 'পাতাল', meaning: 'মাটির অনেক নিচের জগৎ', opposite: 'আকাশ', distractors: ['পাহাড়', 'নদী', 'বাগান'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '১ম প্রান্তিক', chapter: 'তিতুমীর ও আমরা তোমাদের ভুলব না', word: 'অনিবার্য', meaning: 'যা অবশ্যই ঘটবে বা এড়ানো যায় না', distractors: ['অসম্ভব', 'ক্ষণস্থায়ী', 'তুচ্ছ'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'স্মরণীয় যাঁরা বরণীয় যাঁরা', word: 'অবিস্মরণীয়', meaning: 'যা কখনো ভোলার নয়', opposite: 'বিস্মরণীয়', distractors: ['তুচ্ছ', 'ক্ষণস্থায়ী', 'সাধারণ'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', chapter: 'কুটির শিল্প', word: 'ঐতিহ্য', meaning: 'অতীতের গৌরবময় সংস্কৃতি ও ধারা', distractors: ['ভবিষ্যৎ', 'আধুনিকতা', 'কল্পনা'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'মাটির নিচে পুরানো নগর', word: 'জাদুঘর', meaning: 'যেখানে প্রাচীন ও দুর্লভ নিদর্শন সংরক্ষিত থাকে', distractors: ['পাঠাগার', 'বিদ্যালয়', 'চিড়িয়াখানা'] },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', chapter: 'ইচ্ছামতী ও দূরের পাল্লা', word: 'স্রোতস্বিনী', meaning: 'প্রবহমান নদী', distractors: ['পুকুর', 'খাল', 'সাগর'] },
];

const VERB_TENSES_EXERCISES: {
  classLevel: string;
  term: Term;
  base: string;
  past: string;
  present: string;
  future: string;
}[] = [
  { classLevel: 'তৃতীয় শ্রেণি', term: '২য় প্রান্তিক', base: 'আমি বিদ্যালয়ে (যাওয়া)', past: 'আমি বিদ্যালয়ে গিয়েছিলাম।', present: 'আমি বিদ্যালয়ে যাই।', future: 'আমি বিদ্যালয়ে যাব।' },
  { classLevel: 'তৃতীয় শ্রেণি', term: '৩য় প্রান্তিক', base: 'তারা মাঠে বল (খেলা)', past: 'তারা মাঠে বল খেলেছিল।', present: 'তারা মাঠে বল খেলে।', future: 'তারা মাঠে বল খেলবে।' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '১ম প্রান্তিক', base: 'পাখিরা আকাশে (ওড়া)', past: 'পাখিরা আকাশে উড়েছিল।', present: 'পাখিরা আকাশে ওড়ে।', future: 'পাখিরা আকাশে উড়বে।' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '২য় প্রান্তিক', base: 'মা সুস্বাদু পিঠা (বানানো)', past: 'মা সুস্বাদু পিঠা বানিয়েছিলেন।', present: 'মা সুস্বাদু পিঠা বানান।', future: 'মা সুস্বাদু পিঠা বানাবেন।' },
  { classLevel: 'চতুর্থ শ্রেণি', term: '৩য় প্রান্তিক', base: 'আমরা জাতীয় সংগীত (গাওয়া)', past: 'আমরা জাতীয় সংগীত গেয়েছিলাম।', present: 'আমরা জাতীয় সংগীত গাই।', future: 'আমরা জাতীয় সংগীত গাইব।' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '১ম প্রান্তিক', base: 'মুক্তিযোদ্ধারা দেশের জন্য (লড়াই করা)', past: 'মুক্তিযোদ্ধারা দেশের জন্য লড়াই করেছিলেন।', present: 'দেশের মানুষ দেশপ্রেমে উদ্বুদ্ধ হয়ে কাজ করে।', future: 'আমরাও দেশের জন্য ভালো কাজ করব।' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '২য় প্রান্তিক', base: 'কুমোররা মাটির হাঁড়ি (তৈরি করা)', past: 'কুমোররা মাটির হাঁড়ি তৈরি করেছিলেন।', present: 'কুমোররা মাটির হাঁড়ি তৈরি করেন।', future: 'কুমোররা মাটির হাঁড়ি তৈরি করবেন।' },
  { classLevel: 'পঞ্চম শ্রেণি', term: '৩য় প্রান্তিক', base: 'শিক্ষার্থী মনোযোগ দিয়ে বই (পড়া)', past: 'শিক্ষার্থী মনোযোগ দিয়ে বই পড়েছিল।', present: 'শিক্ষার্থী মনোযোগ দিয়ে বই পড়ে।', future: 'শিক্ষার্থী মনোযোগ দিয়ে বই পড়বে।' },
];

function buildExpandedBanglaPart2(): QuestionItem[] {
  const items: QuestionItem[] = [];
  let seq = 1;
  const nextId = (tag: string) => `qbx2-bn-${tag}-${seq++}`;

  // ১) লিঙ্গ পরিবর্তন (MCQ + শূন্যস্থান + সংক্ষিপ্ত)
  GENDER_PAIRS.forEach((g) => {
    items.push({
      id: nextId('gen-mcq'),
      classLevel: g.classLevel,
      subject: 'আমার বাংলা বই',
      term: g.term,
      chapter: 'ব্যাকরণ: লিঙ্গ পরিবর্তন',
      type: 'সঠিক উত্তর',
      subCategory: 'লিঙ্গান্তর',
      marks: 2,
      question: `"${g.male}" শব্দটির স্ত্রীলিঙ্গ কোনটি?`,
      options: [
        `ক) ${g.distractors[0]}`,
        `খ) ${g.female}`,
        `গ) ${g.distractors[1]}`,
        `ঘ) ${g.distractors[2]}`,
      ],
      answer: `খ) ${g.female}`,
    });
    items.push({
      id: nextId('gen-fill'),
      classLevel: g.classLevel,
      subject: 'আমার বাংলা বই',
      term: g.term,
      chapter: 'ব্যাকরণ: লিঙ্গ পরিবর্তন',
      type: 'শূন্যস্থান পূরণ',
      subCategory: 'লিঙ্গান্তর',
      marks: 2,
      question: `লিঙ্গ পরিবর্তন করো: ${g.male} ↔ ________।`,
      answer: g.female,
    });
  });

  // ২) বচন পরিবর্তন
  NUMBER_PAIRS.forEach((nb) => {
    items.push({
      id: nextId('num-mcq'),
      classLevel: nb.classLevel,
      subject: 'আমার বাংলা বই',
      term: nb.term,
      chapter: 'ব্যাকরণ: বচন (একবচন ও বহুবচন)',
      type: 'সঠিক উত্তর',
      subCategory: 'বচন পরিবর্তন',
      marks: 2,
      question: `"${nb.singular}" শব্দটির বহুবচন রূপ কোনটি?`,
      options: [
        `ক) ${nb.distractors[0]}`,
        `খ) ${nb.distractors[1]}`,
        `গ) ${nb.plural}`,
        `ঘ) ${nb.distractors[2]}`,
      ],
      answer: `গ) ${nb.plural}`,
    });
    items.push({
      id: nextId('num-sq'),
      classLevel: nb.classLevel,
      subject: 'আমার বাংলা বই',
      term: nb.term,
      chapter: 'ব্যাকরণ: বচন',
      type: 'সংক্ষিপ্ত প্রশ্ন',
      subCategory: 'বচন পরিবর্তন',
      marks: 2,
      question: `"${nb.singular}" শব্দটির বহুবচন লেখো এবং একবচন ও বহুবচনের ১টি পার্থক্য লেখো।`,
      answer: `বহুবচন: ${nb.plural}। একবচন দ্বারা একটি বস্তু বা প্রাণী এবং বহুবচন দ্বারা একের অধিক বস্তু বা প্রাণী বোঝায়।`,
    });
  });

  // ৩) সন্ধি বিচ্ছেদ
  SANDHI_PAIRS.forEach((sd) => {
    items.push({
      id: nextId('san-mcq'),
      classLevel: sd.classLevel,
      subject: 'আমার বাংলা বই',
      term: sd.term,
      chapter: 'ব্যাকরণ: সন্ধি বিচ্ছেদ',
      type: 'সঠিক উত্তর',
      subCategory: 'সন্ধি বিচ্ছেদ',
      marks: 2,
      question: `"${sd.joined}" শব্দটির সঠিক সন্ধি বিচ্ছেদ কোনটি?`,
      options: [
        `ক) ${sd.split}`,
        `খ) ${sd.wrongSplits[0]}`,
        `গ) ${sd.wrongSplits[1]}`,
        `ঘ) ${sd.wrongSplits[2]}`,
      ],
      answer: `ক) ${sd.split}`,
    });
    items.push({
      id: nextId('san-fill'),
      classLevel: sd.classLevel,
      subject: 'আমার বাংলা বই',
      term: sd.term,
      chapter: 'ব্যাকরণ: সন্ধি বিচ্ছেদ',
      type: 'শূন্যস্থান পূরণ',
      subCategory: 'সন্ধি',
      marks: 2,
      question: `সন্ধি বিচ্ছেদ করো: ${sd.joined} = ________।`,
      answer: sd.split,
    });
  });

  // ৪) কবি-সাহিত্যিক পরিচিতি ও কবিতার মূলভাব
  POETS_AND_WORKS.forEach((pw) => {
    items.push({
      id: nextId('poet-mcq'),
      classLevel: pw.classLevel,
      subject: 'আমার বাংলা বই',
      term: pw.term,
      chapter: `${pw.title} (কবিতা ও কবি পরিচিতি)`,
      type: 'সঠিক উত্তর',
      subCategory: 'কবি ও লেখক পরিচিতি',
      marks: 2,
      question: `"${pw.title}" কবিতাটি কার লেখা?`,
      options: [
        `ক) ${pw.wrongAuthors[0]}`,
        `খ) ${pw.wrongAuthors[1]}`,
        `গ) ${pw.author}`,
        `ঘ) ${pw.wrongAuthors[2]}`,
      ],
      answer: `গ) ${pw.author}`,
    });
    items.push({
      id: nextId('poet-broad'),
      classLevel: pw.classLevel,
      subject: 'আমার বাংলা বই',
      term: pw.term,
      chapter: `${pw.title} (মূলভাব)`,
      type: 'রচনামূলক প্রশ্ন',
      subCategory: 'কবিতার মূলভাব',
      marks: 6,
      question: `"${pw.title}" কবিতার মূলভাব ও কবির নাম নিজের ভাষায় লেখো।`,
      answer: `কবির নাম: ${pw.author}। মূলভাব: ${pw.theme}`,
    });
  });

  // ৫) অতিরিক্ত শব্দার্থ ও বিপরীত শব্দ
  EXTRA_BANGLA_VOCAB.forEach((ev) => {
    items.push({
      id: nextId('evoc-mcq'),
      classLevel: ev.classLevel,
      subject: 'আমার বাংলা বই',
      term: ev.term,
      chapter: ev.chapter,
      type: 'সঠিক উত্তর',
      subCategory: 'শব্দার্থ',
      marks: 2,
      question: `"${ev.word}" শব্দটির সঠিক অর্থ কোনটি?`,
      options: [
        `ক) ${ev.distractors[0]}`,
        `খ) ${ev.meaning}`,
        `গ) ${ev.distractors[1]}`,
        `ঘ) ${ev.distractors[2]}`,
      ],
      answer: `খ) ${ev.meaning}`,
    });
    if (ev.opposite) {
      items.push({
        id: nextId('eopp-fill'),
        classLevel: ev.classLevel,
        subject: 'আমার বাংলা বই',
        term: ev.term,
        chapter: ev.chapter,
        type: 'শূন্যস্থান পূরণ',
        subCategory: 'বিপরীত শব্দ',
        marks: 2,
        question: `বিপরীত শব্দ বসাও: ${ev.word} ↔ ________।`,
        answer: ev.opposite,
      });
    }
  });

  // ৬) ক্রিয়ার কাল ও রূপান্তর
  VERB_TENSES_EXERCISES.forEach((vt) => {
    items.push({
      id: nextId('tense'),
      classLevel: vt.classLevel,
      subject: 'আমার বাংলা বই',
      term: vt.term,
      chapter: 'ব্যাকরণ: ক্রিয়ার কাল (অতীত, বর্তমান, ভবিষ্যৎ)',
      type: 'সংক্ষিপ্ত প্রশ্ন',
      subCategory: 'ক্রিয়ার কাল',
      marks: 5,
      question: `অতীত, বর্তমান ও ভবিষ্যৎ কালে রূপান্তর করো: "${vt.base}"`,
      answer: `অতীত: ${vt.past} বর্তমান: ${vt.present} ভবিষ্যৎ: ${vt.future}`,
    });
  });

  return items;
}

export const QUESTION_BANK_EXPANDED_BANGLA_PART2: QuestionItem[] = buildExpandedBanglaPart2();
