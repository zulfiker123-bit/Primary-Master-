export interface NctbPart {
  partNumber: 1 | 2 | 3;
  partLabel: string;
  termWindow: string;
  chapters: string[];
  bookSummary: string;
  teacherGuideSteps: string[];
  teachingMaterials: string[];
  assessmentFocus: string;
}

export interface NctbBookEntry {
  id: string;
  classLevel: string;
  subject: string;
  bookTitle: string;
  teacherGuideTitle: string;
  editionNote: string;
  nctbPortalUrl: string;
  parts: [NctbPart, NctbPart, NctbPart];
}

const NCTB_TEXTBOOK_PORTAL = 'https://nctb.portal.gov.bd/site/page/4134572c-d370-4895-b9c6-771f662b4b5f';
const NCTB_HOME_URL = 'https://www.nctb.gov.bd/';

export const NCTB_LIBRARY: NctbBookEntry[] = [
  // ==================== প্রাক-প্রাথমিক (Pre-Primary) ====================
  {
    id: 'pp-amar-boi',
    classLevel: 'প্রাক-প্রাথমিক',
    subject: 'আমার বই',
    bookTitle: 'আমার বই (প্রাক-প্রাথমিক শিক্ষা)',
    teacherGuideTitle: 'প্রাক-প্রাথমিক শিক্ষক সহায়িকা (আমার বই ও কার্যাবলি)',
    editionNote: 'NCTB · ৪–৫ বছর বয়সী শিশুদের সমন্বিত শিখন ও প্রস্তুতি',
    nctbPortalUrl: NCTB_TEXTBOOK_PORTAL,
    parts: [
      {
        partNumber: 1,
        partLabel: 'পার্ট ১',
        termWindow: '১ম প্রান্তিক (জানুয়ারি – এপ্রিল)',
        chapters: [
          'পাঠ ১: আমার পরিচয় ও পরিবার',
          'পাঠ ২: আমার বিদ্যালয় ও বন্ধুরা',
          'পাঠ ৩: ছবি দেখে কথা বলা ও গল্প শোনা',
          'পাঠ ৪: প্রাথমিক আঁচড় কাটা (সোজা, বাঁকা ও গোল দাগ)',
        ],
        bookSummary:
          'শিশুর বিদ্যালয়ের পরিবেশের সাথে খাপ খাওয়ানো, নিজের নাম-পরিচয় বলা, ছবি পর্যবেক্ষণ ও হাতের সূক্ষ্ম পেশির সঞ্চালন।',
        teacherGuideSteps: [
          'প্রতিদিন সকালে ১৫ মিনিট কুশল বিনিময় ও পরিচিত ছড়া আবৃত্তি।',
          'ফ্ল্যাশকার্ড ও রঙিন ছবির মাধ্যমে শিশুকে মুক্তভাবে কথা বলতে উৎসাহিত করা।',
          'বালি, মাটি বা স্লেটে মুক্তহস্তে দাগ টানা অনুশীলন করানো।',
        ],
        teachingMaterials: ['রঙিন ছবির চার্ট', 'বালির ট্রে', 'রঙ পেন্সিল', 'ফ্ল্যাশকার্ড'],
        assessmentFocus: 'পর্যবেক্ষণভিত্তিক মূল্যায়ন: শিশু নিজের নাম বলতে ও ছবির বর্ণনা দিতে পারে কি না।',
      },
      {
        partNumber: 2,
        partLabel: 'পার্ট ২',
        termWindow: '২য় প্রান্তিক (মে – আগস্ট)',
        chapters: [
          'পাঠ ৫: স্বরবর্ণ পরিচিতি (অ, আ, ই, ঈ, উ, ঊ)',
          'পাঠ ৬: রং, আকৃতি ও আকারের ধারণা (বড়-ছোট, লম্বা-খাটো)',
          'পাঠ ৭: ১ থেকে ১০ পর্যন্ত গণনা ও সংখ্যা প্রতীক',
          'পাঠ ৮: পরিবেশের ফুল, ফল, পশু-পাখি পরিচিতি',
        ],
        bookSummary:
          'ছবি ও খেলার মাধ্যমে প্রাথমিক বর্ণ পরিচিতি, মৌলিক রং ও জ্যামিতিক আকৃতি চেনা এবং বাস্তব বস্তু গুনে ১–১০ ধারণা।',
        teacherGuideSteps: [
          'বর্ণের ধ্বনি উচ্চারণের সাথে পরিচিত শব্দ ও ছবি মিলিয়ে শেখানো।',
          'পাতা, কাঠি ও বোতাম দিয়ে ১–১০ পর্যন্ত বাস্তব গণনা খেলা করানো।',
          'রঙিন কাগজ ভাঁজ করে কাগজের নৌকা/ফুল তৈরি অনুশীলন।',
        ],
        teachingMaterials: ['বর্ণ কার্ড', 'কাঠি ও পুঁতি', 'রঙিন কাগজ', 'পশু-পাখির মডেল'],
        assessmentFocus: 'খেলার ছলে বর্ণ শনাক্তকরণ ও ১–১০ পর্যন্ত বস্তু গণনা যাচাই।',
      },
      {
        partNumber: 3,
        partLabel: 'পার্ট ৩',
        termWindow: '৩য় প্রান্তিক (সেপ্টেম্বর – ডিসেম্বর)',
        chapters: [
          'পাঠ ৯: স্বরবর্ণ ও প্রাথমিক ব্যঞ্জনবর্ণ (ক–ঞ) পরিচিতি',
          'পাঠ ১০: ১১ থেকে ২০ পর্যন্ত গণনা ও তুলনা',
          'পাঠ ১১: ব্যক্তিগত পরিচ্ছন্নতা, স্বাস্থ্য ও নিরাপত্তা',
          'পাঠ ১২: মুক্তিযুদ্ধের গল্প, জাতীয় প্রতীক ও ১ম শ্রেণির প্রস্তুতি',
        ],
        bookSummary:
          'প্রাথমিক সাক্ষরতা ও সংখ্যা জ্ঞানের পূর্ণতা, ব্যক্তিগত স্বাস্থ্যবিধি অনুশীলন এবং ১ম শ্রেণিতে উত্তরণের মানসিক প্রস্তুতি।',
        teacherGuideSteps: [
          'হাত ধোয়া, দাঁত ব্রাশ ও পরিচ্ছন্ন থাকার ব্যবহারিক মহড়া করানো।',
          'শব্দ ও ছবির কার্ড মিলানোর দলীয় খেলা পরিচালনা করা।',
          'শিশুর পোর্টফোলিও ও সার্বিক বিকাশ চেকলিস্ট হালনাগাদ করা।',
        ],
        teachingMaterials: ['স্বাস্থ্যবিধি পোস্টার', 'সংখ্যা কার্ড (১–২০)', 'গল্পের বই'],
        assessmentFocus: 'সার্বিক বিকাশ চেকলিস্ট (শারীরিক, সামাজিক-আবেগিক, ভাষা ও প্রাক-গাণিতিক)।',
      },
    ],
  },
  {
    id: 'pp-onushilon',
    classLevel: 'প্রাক-প্রাথমিক',
    subject: 'এসো লিখতে শিখি (অনুশীলন খাতা)',
    bookTitle: 'এসো লিখতে শিখি — প্রাক-প্রাথমিক অনুশীলন খাতা',
    teacherGuideTitle: 'শিক্ষক নির্দেশিকা: প্রাক-লেখন ও প্রাক-গাণিতিক অনুশীলন',
    editionNote: 'NCTB · প্রাক-লেখন, ছড়া ও সৃজনশীল কার্যাবলি',
    nctbPortalUrl: NCTB_TEXTBOOK_PORTAL,
    parts: [
      {
        partNumber: 1,
        partLabel: 'পার্ট ১',
        termWindow: '১ম প্রান্তিক (জানুয়ারি – এপ্রিল)',
        chapters: [
          'অনুশীলন ১: পেন্সিল ধরা ও মুক্ত আঁচড়',
          'অনুশীলন ২: বিন্দু যোগ করে সোজা ও বাঁকা রেখা',
          'অনুশীলন ৩: জ্যামিতিক আকার ও নকশায় রং করা',
        ],
        bookSummary: 'হাত ও চোখের সমন্বয় তৈরি এবং সঠিকভাবে পেন্সিল ধরে রেখা টানার প্রাথমিক দক্ষতা।',
        teacherGuideSteps: [
          'শিশুর আঙুল ও কব্জি নমনীয় করতে ক্লে/মাটির কাজ করানো।',
          'দাগ বা বিন্দু মিলানোর আগে বাতাসে ও বোর্ডে আঙুল দিয়ে আঁকা।',
        ],
        teachingMaterials: ['মোটা পেন্সিল/মোম রং', 'ক্লে/মাটি', 'বিন্দুযুক্ত ওয়ার্কশিট'],
        assessmentFocus: 'সঠিক পেন্সিল গ্রিপ ও দাগের ভেতরে রং করার দক্ষতা।',
      },
      {
        partNumber: 2,
        partLabel: 'পার্ট ২',
        termWindow: '২য় প্রান্তিক (মে – আগস্ট)',
        chapters: [
          'অনুশীলন ৪: স্বরবর্ণ লেখার প্রবাহ (অ–ঔ)',
          'অনুশীলন ৫: ইংরেজি বড় হাতের অক্ষর পরিচিতি (A–M)',
          'অনুশীলন ৬: ১ থেকে ১০ সংখ্যা লেখার অনুশীলন',
        ],
        bookSummary: 'সঠিক স্ট্রোক ও তীরচিহ্ন অনুসরণ করে বাংলা স্বরবর্ণ, ইংরেজি অক্ষর ও সংখ্যা লেখা।',
        teacherGuideSteps: [
          'প্রতিটি বর্ণের স্ট্রোক বোর্ডে বড় করে এঁকে দিকনির্দেশনা দেখানো।',
          'জোরপূর্বক সুন্দর লেখার বদলে আনন্দময় অনুশীলন নিশ্চিত করা।',
        ],
        teachingMaterials: ['বর্ণ লেখার স্ট্রোক চার্ট', 'ডটেড অনুশীলন পাতা'],
        assessmentFocus: 'সঠিক প্রবাহে অন্তত ৫–৭টি বর্ণ ও সংখ্যা অনুকরণে লেখা।',
      },
      {
        partNumber: 3,
        partLabel: 'পার্ট ৩',
        termWindow: '৩য় প্রান্তিক (সেপ্টেম্বর – ডিসেম্বর)',
        chapters: [
          'অনুশীলন ৭: ব্যঞ্জনবর্ণ (ক–ন) ও ইংরেজি (N–Z) অনুশীলন',
          'অনুশীলন ৮: ১১ থেকে ২০ সংখ্যা লেখা ও মিলকরণ',
          'অনুশীলন ৯: মুক্ত চিত্রাঙ্কন ও নিজের নাম লেখার চেষ্টা',
        ],
        bookSummary: 'বর্ণ ও সংখ্যা অনুশীলনের পরবর্তী ধাপ এবং সৃজনশীল ছবি আঁকা ও রঙের ব্যবহার।',
        teacherGuideSteps: [
          'শিশুদের আঁকা ছবি শ্রেণিকক্ষের দেয়ালিকায় প্রদর্শন করা।',
          '১ম শ্রেণির শিক্ষকের কাছে শিশুর অগ্রগতি তথ্য হস্তান্তর করা।',
        ],
        teachingMaterials: ['আঁকার খাতা', 'ওয়াটার কালার/প্যাস্টেল', 'প্রদর্শন বোর্ড'],
        assessmentFocus: 'সৃজনশীল অংশগ্রহণ ও ১ম শ্রেণির প্রাক-প্রস্তুতি মূল্যায়ন।',
      },
    ],
  },
  {
    id: 'pp-chora-khela',
    classLevel: 'প্রাক-প্রাথমিক',
    subject: 'ছড়া, গল্প ও খেলা নির্দেশিকা',
    bookTitle: 'ছড়া ও গল্পের বই (প্রাক-প্রাথমিক সহায়ক)',
    teacherGuideTitle: 'প্রাক-প্রাথমিক শিক্ষকের ছড়া, খেলা ও চারু-কারু সহায়িকা',
    editionNote: 'NCTB · চারটি শিখন কর্নার ও আনন্দময় পাঠদান',
    nctbPortalUrl: NCTB_HOME_URL,
    parts: [
      {
        partNumber: 1,
        partLabel: 'পার্ট ১',
        termWindow: '১ম প্রান্তিক (জানুয়ারি – এপ্রিল)',
        chapters: [
          'সকালের সমাবেশ ও শারীরিক ব্যায়াম',
          'ছড়া: আয় আয় চাঁদ মামা, হাট্টিমাটিম টিম',
          'কল্পনা ও অভিনয় কর্নারের খেলা',
        ],
        bookSummary: 'দৈনিক সমাবেশ, ছন্দময় ছড়া আবৃত্তি এবং নিরাপদ ও আনন্দদায়ক শ্রেণি পরিবেশ তৈরি।',
        teacherGuideSteps: [
          'অঙ্গভঙ্গিসহ ছড়া আবৃত্তি করে শিশুদের সাথে নিয়ে অভিনয় করা।',
          'বই কর্নার ও ব্লক কর্নারে পালাক্রমে খেলার নিয়ম শেখানো।',
        ],
        teachingMaterials: ['পুতুল/মুখোশ', 'ব্লক সেট', 'তবলা/খঞ্জনি'],
        assessmentFocus: 'দলীয় খেলায় সহযোগিতা ও ছড়া আবৃত্তিতে স্বতঃস্ফূর্ত অংশগ্রহণ।',
      },
      {
        partNumber: 2,
        partLabel: 'পার্ট ২',
        termWindow: '২য় প্রান্তিক (মে – আগস্ট)',
        chapters: [
          'গল্প বলা: শিয়াল ও কাক, খরগোশ ও কচ্ছপ',
          'দলীয় খেলা: রুমাল চোর, কানামাছি ভোঁ ভোঁ',
          'পাতা ও কাগজের কোলাজ তৈরি',
        ],
        bookSummary: 'নৈতিক গল্পের মাধ্যমে শ্রবণ ও কথন দক্ষতা বৃদ্ধি এবং দেশীয় খেলার মাধ্যমে শারীরিক বিকাশ।',
        teacherGuideSteps: [
          'গল্প বলার মাঝখানে থেমে শিশুদের অনুমান করতে বলা ("এরপর কী হলো?")।',
          'প্রাকৃতিক উপকরণ (শুকনো পাতা, বীজ) দিয়ে কোলাজ তৈরিতে সহায়তা।',
        ],
        teachingMaterials: ['গল্পের বড় বই (Big Book)', 'শুকনো পাতা', 'আঠা ও চার্ট পেপার'],
        assessmentFocus: 'গল্পের মূলভাব নিজের ভাষায় বলা ও নির্দেশনা অনুসরণ।',
      },
      {
        partNumber: 3,
        partLabel: 'পার্ট ৩',
        termWindow: '৩য় প্রান্তিক (সেপ্টেম্বর – ডিসেম্বর)',
        chapters: [
          'দেশাত্মবোধক গান ও বিজয় দিবসের ছড়া',
          'সৃজনশীল গল্প তৈরি ও প্রদর্শনী',
          'প্রাক-প্রাথমিক সমাপনী উৎসব ও প্রগতি প্রতিবেদন',
        ],
        bookSummary: 'সাংস্কৃতিক চেতনা, আত্মবিশ্বাস গঠন ও অভিভাবকদের সাথে শিশুর অগ্রগতি বিনিময়।',
        teacherGuideSteps: [
          'প্রতিটি শিশুর কাজের নমুনা নিয়ে বছর শেষে প্রদর্শনীর আয়োজন।',
          'অভিভাবক সমাবেশে শিশুর ইতিবাচক দিকগুলো তুলে ধরা।',
        ],
        teachingMaterials: ['শিশুর কাজের ফাইল (Portfolio)', 'সাংস্কৃতিক উপকরণ'],
        assessmentFocus: 'বার্ষিক প্রাক-প্রাথমিক পর্যবেক্ষণ সনদ প্রস্তুতকরণ।',
      },
    ],
  },

  // ==================== প্রথম শ্রেণি (Class 1) ====================
  {
    id: 'c1-bangla',
    classLevel: 'প্রথম শ্রেণি',
    subject: 'আমার বাংলা বই',
    bookTitle: 'আমার বাংলা বই — প্রথম শ্রেণি',
    teacherGuideTitle: 'শিক্ষক সহায়িকা: আমার বাংলা বই (প্রথম শ্রেণি)',
    editionNote: 'NCTB · ২০২৬ সূচিপত্র অনুযায়ী ৫৪টি পাঠ (পৃষ্ঠা ১–৮০)',
    nctbPortalUrl: NCTB_TEXTBOOK_PORTAL,
    parts: [
      {
        partNumber: 1,
        partLabel: 'পার্ট ১',
        termWindow: '১ম প্রান্তিক (জানুয়ারি – এপ্রিল)',
        chapters: [
          'পাঠ ১–৭: আমার পরিচয়, এসো রং করি ও আঁকি, আমি ও আমার বিদ্যালয়, আমি ও আমার সহপাঠীরা, আঁকাআঁকি, আমরা কী কী করি (পৃ. ১–১০)',
          'পাঠ ৮–১৫: ছড়া, বাঘ ও রাখাল, বর্ণ শিখি : অ আ, ই ঈ, উ ঊ, ঋ, এ ঐ, ও ঔ (পৃ. ১১–২১)',
          'পাঠ ১৬–২২: স্বরবর্ণ, ইতল বিতল, কারচিহ্ন দেখি, ক–ঙ, চ–ঞ, আ-কার ও ই-কার ঈ-কার শিখি (পৃ. ২২–৩১)',
        ],
        bookSummary: 'নিজের পরিচয় ও বিদ্যালয় পরিচিতি, স্বরবর্ণ (অ–ঔ), ইতল বিতল ছড়া, ক–ঞ বর্ণ ও প্রাথমিক কারচিহ্ন পঠন-লিখন।',
        teacherGuideSteps: [
          'ছবি দেখিয়ে পূর্বজ্ঞান যাচাই ও ধ্বনি-বর্ণ-শব্দ ক্রমে পাঠদান।',
          'বোর্ডে বড় করে বর্ণ লিখে সঠিক প্রবাহ প্রদর্শন এবং বাঘ ও রাখাল গল্পের নৈতিক শিক্ষা।',
          'কার্ড ব্যবহার করে আ-কার ও ই/ঈ-কার দিয়ে শব্দ গঠন অনুশীলন।',
        ],
        teachingMaterials: ['বর্ণ ও কার-চিহ্ন ফ্ল্যাশকার্ড', 'রঙিন পেন্সিল', 'বোর্ড ও চক'],
        assessmentFocus: 'স্বরবর্ণ ও ক–ঞ শনাক্তকরণ এবং সহজ ২-অক্ষরের শব্দ পড়া ও লেখা।',
      },
      {
        partNumber: 2,
        partLabel: 'পার্ট ২',
        termWindow: '২য় প্রান্তিক (মে – আগস্ট)',
        chapters: [
          'পাঠ ২৩–২৯: বর্ণ শিখি : ট–ণ, ত–ন, ট্রেন, প–ম এবং উ-কার ঊ-কার, ঋ-কার, এ-কার ঐ-কার শিখি (পৃ. ৩২–৪১)',
          'পাঠ ৩০–৩৪: বর্ণ শিখি : য র ল, ও-কার ঔ-কার, শ–হ, ড় ঢ় য় ৎ এবং ং ঃ ঁ (পৃ. ৪২–৫০)',
          'পাঠ ৩৫–৩৮: ছবি দেখি শব্দ বানাই ও এসো পড়ি ও লিখি (পৃ. ৫১–৫৪)',
        ],
        bookSummary: 'সম্পূর্ণ ব্যঞ্জনবর্ণ (ট থেকে ঁ), ট্রেন ছড়া, সকল কারচিহ্ন (ু, ূ, ৃ, ে, ৈ, ো, ৌ) এবং ছবি দেখে শব্দ ও অনুচ্ছেদ গঠন।',
        teacherGuideSteps: [
          'কারচিহ্নের সাথে ব্যঞ্জনবর্ণ যুক্ত করে দ্রুত শব্দ তৈরির খেলা পরিচালনা।',
          'ট্রেন ছড়াটি ছন্দ ও তালে তালে সমস্বরে আবৃত্তি করানো।',
          'পাঠ ৩৬–৩৮-এর সহজ বাক্যগুলো আঙুল রেখে সরব পাঠে অনুশীলন।',
        ],
        teachingMaterials: ['ব্যঞ্জনবর্ণ ও কার-চিহ্ন চার্ট', 'ছবি-শব্দ কার্ড', 'ট্রেন ছড়ার পোস্টার'],
        assessmentFocus: 'সকল কারচিহ্নযুক্ত শব্দ গঠন ও ছোট বাক্য দেখে স্পষ্ট উচ্চারণে পড়া।',
      },
      {
        partNumber: 3,
        partLabel: 'পার্ট ৩',
        termWindow: '৩য় প্রান্তিক (সেপ্টেম্বর – ডিসেম্বর)',
        chapters: [
          'পাঠ ৩৯–৪৪: ব্যঞ্জনবর্ণ, মামার বাড়ি, তুলির ঘর, ভোর হলো, পড়ি ও লিখি, যেতে যেতে পড়ি (পৃ. ৫৫–৬৪)',
          'পাঠ ৪৫–৪৯: সাত দিনের কথা, পিঁপড়া ও পায়রার গল্প, আজকের দিন, ছুটি, আমাদের দেশ (পৃ. ৬৫–৭২)',
          'পাঠ ৫০–৫৪: মাছের রাজা, সংখ্যা শিখি, আমাদের মুক্তিযুদ্ধ, শব্দ নিয়ে খেলা, আমার ঠিকানা (পৃ. ৭৩–৮০)',
        ],
        bookSummary: 'মামার বাড়ি, ভোর হলো ও ছুটি কবিতা, পিঁপড়া ও পায়রার গল্প, আমাদের মুক্তিযুদ্ধ, বাংলা সংখ্যা ও নিজের ঠিকানা লিখন।',
        teacherGuideSteps: [
          'কবিতা আবৃত্তি ও পিঁপড়া-পায়রার গল্প পড়ে মৌখিক ও ১-বাক্যের প্রশ্নোত্তর অনুশীলন।',
          'সপ্তাহের সাত দিনের নাম, বাংলা সংখ্যা ও মুক্তিযুদ্ধের প্রাথমিক ধারণা আলোচনা।',
          'শব্দ নিয়ে খেলা ও নিজের নাম-ঠিকানা নির্ভুলভাবে লিখতে সহায়তা।',
        ],
        teachingMaterials: ['গল্প ও কবিতার চার্ট', 'মুক্তিযুদ্ধের ছবি', 'সংখ্যা কার্ড'],
        assessmentFocus: 'পঠন সাবলীলতা, শুদ্ধ বানানে শ্রুতলিপি ও নিজের ঠিকানা লেখা।',
      },
    ],
  },
  {
    id: 'c1-english',
    classLevel: 'প্রথম শ্রেণি',
    subject: 'English for Today',
    bookTitle: 'English for Today — Class One',
    teacherGuideTitle: "Teacher's Guide: English for Today (Class 1)",
    editionNote: 'NCTB · ২০২৬ সূচিপত্র অনুযায়ী Units 1–5 (Pages 2–95)',
    nctbPortalUrl: NCTB_TEXTBOOK_PORTAL,
    parts: [
      {
        partNumber: 1,
        partLabel: 'পার্ট ১',
        termWindow: '১ম প্রান্তিক (জানুয়ারি – এপ্রিল)',
        chapters: [
          'Unit 1: Greetings and Farewells — Good Morning 1–2, How Are You? 1–2, Goodbye, Rhyme: Two Little Blackbirds (p. 2–11)',
          'Unit 2 (Part A): Alphabet Song & Letters aA–mM, Numbers 1–5 (p. 12–36)',
        ],
        bookSummary: 'Greetings, farewells, basic rhymes, Alphabet Song, phonics & tracing of letters aA–mM, and counting numbers 1–5.',
        teacherGuideSteps: [
          'Drill morning greetings and "How are you?" dialogues in pairs.',
          'Teach phonics sounds and letter shapes from aA to mM with picture flashcards.',
          'Practice counting 1–5 using classroom objects.',
        ],
        teachingMaterials: ['Alphabet flashcards (aA–mM)', 'Picture cards', 'Audio rhymes'],
        assessmentFocus: 'Oral greeting response, recognizing aA–mM, and counting 1–5.',
      },
      {
        partNumber: 2,
        partLabel: 'পার্ট ২',
        termWindow: '২য় প্রান্তিক (মে – আগস্ট)',
        chapters: [
          'Unit 2 (Part B): Letters nN–zZ & Numbers 6–10 (p. 37–64)',
          'Unit 3: Classroom Instructions — Classroom Instructions 1, 2 & 3 (p. 65–74)',
        ],
        bookSummary: 'Completing letters nN–zZ, counting 6–10, and responding to everyday classroom commands via TPR.',
        teacherGuideSteps: [
          'Trace letters nN–zZ in the air before writing in notebooks.',
          'Use TPR games ("Stand up, Sit down, Open your book") for Unit 3.',
        ],
        teachingMaterials: ['Full A–Z chart', 'Number cards 1–10', 'Action cue cards'],
        assessmentFocus: 'Writing aA–zZ in sequence, numbers 1–10, and following instructions.',
      },
      {
        partNumber: 3,
        partLabel: 'পার্ট ৩',
        termWindow: '৩য় প্রান্তিক (সেপ্টেম্বর – ডিসেম্বর)',
        chapters: [
          'Unit 4: Questions and Answers — Self Introduction, Village, City, Village Home, Classroom, Review (p. 75–85)',
          'Unit 5: Rhymes and Sounds — Animal Sounds, Where Do You Live?, Family Tree (p. 86–95)',
        ],
        bookSummary: 'Answering simple personal/place questions, animal sound rhymes, and naming family members using a Family Tree.',
        teacherGuideSteps: [
          'Conduct pair-work Q&A about village, city, home, and classroom.',
          'Sing Animal Sounds and guide students to complete their Family Tree.',
        ],
        teachingMaterials: ['Village/City picture posters', 'Animal cards', 'Family Tree chart'],
        assessmentFocus: 'Speaking simple Q&A sentences and reciting Unit 5 rhymes.',
      },
    ],
  },
  {
    id: 'c1-math',
    classLevel: 'প্রথম শ্রেণি',
    subject: 'প্রাথমিক গণিত',
    bookTitle: 'প্রাথমিক গণিত — প্রথম শ্রেণি',
    teacherGuideTitle: 'শিক্ষক সহায়িকা: প্রাথমিক গণিত (প্রথম শ্রেণি)',
    editionNote: 'NCTB · ২০২৬ সূচিপত্র অনুযায়ী ১৮টি অধ্যায় (পৃষ্ঠা ১–১১২)',
    nctbPortalUrl: NCTB_TEXTBOOK_PORTAL,
    parts: [
      {
        partNumber: 1,
        partLabel: 'পার্ট ১',
        termWindow: '১ম প্রান্তিক (জানুয়ারি – এপ্রিল)',
        chapters: [
          'অধ্যায় ১–৩: তুলনা করি (১), গণনা (৫) ও সংখ্যা ১ থেকে ১০ (৯)',
          'অধ্যায় ৪–৫: যোগের ধারণা (২৯) ও বিয়োগের ধারণা (৪৩)',
        ],
        bookSummary: 'বাস্তব বস্তুর তুলনা, গণনা ও ১–১০ (০ সহ) সংখ্যা ধারণা এবং ১০ পর্যন্ত যোগ-বিয়োগের প্রাথমিক ভিত্তি।',
        teacherGuideSteps: [
          'কাঠি, পাতা ও মার্বেল দিয়ে তুলনা, গণনা এবং শূন্য (০)-এর ধারণা প্রদর্শন।',
          'একত্রিত করে যোগ (+) ও বাদ দিয়ে বিয়োগ (-) গল্পের মাধ্যমে বোঝানো।',
        ],
        teachingMaterials: ['কাঠি, মার্বেল, পাতা', 'সংখ্যা কার্ড (০–১০)'],
        assessmentFocus: 'বস্তু গুনে সংখ্যা লেখা ও ১–১০ পর্যন্ত যোগ-বিয়োগ সমাধান।',
      },
      {
        partNumber: 2,
        partLabel: 'পার্ট ২',
        termWindow: '২য় প্রান্তিক (মে – আগস্ট)',
        chapters: [
          'অধ্যায় ৬–৮: সংখ্যা : ১১ থেকে ২০ (৫৪), যোগ (১১ থেকে ২০) (৫৮) ও বিয়োগ (১১ থেকে ২০) (৬৬)',
          'অধ্যায় ৯–১১: সংখ্যা ২১ থেকে ৪০ (৬৯), স্থানীয় মান (৭৪) ও নিজে করি (৭৯)',
        ],
        bookSummary: '১১–৪০ সংখ্যা গঠন, দশক-এককের স্থানীয় মান এবং ২০ পর্যন্ত যোগ-বিয়োগ অনুশীলন।',
        teacherGuideSteps: [
          '১০ কাঠির বান্ডিল তৈরি করে একক ও দশকের স্থানীয় মান স্পষ্ট করা।',
          'নিজে করি (অধ্যায় ১১) অনুশীলনের মাধ্যমে পিছিয়ে পড়া শিশুদের যাচাই।',
        ],
        teachingMaterials: ['১০ কাঠির বান্ডিল', 'স্থানীয় মান বোর্ড', 'যোগ-বিয়োগ কার্ড'],
        assessmentFocus: '২০ পর্যন্ত যোগ-বিয়োগ ও ২১–৪০ সংখ্যার স্থানীয় মান নির্ণয়।',
      },
      {
        partNumber: 3,
        partLabel: 'পার্ট ৩',
        termWindow: '৩য় প্রান্তিক (সেপ্টেম্বর – ডিসেম্বর)',
        chapters: [
          'অধ্যায় ১২–১৩: জ্যামিতি (৮২) ও প্যাটার্ন (৮৬)',
          'অধ্যায় ১৪–১৬: সংখ্যা ৪১ থেকে ১০০ (৯২), যোগ (৯৭) ও বিয়োগ (১০১)',
          'অধ্যায় ১৭–১৮: বাংলাদেশী মুদ্রা (১০৫) ও নিজে করি (১০৯–১১২)',
        ],
        bookSummary: 'মৌলিক জ্যামিতি ও প্যাটার্ন, ৪১–১০০ সংখ্যা ও যোগ-বিয়োগ, বাংলাদেশী মুদ্রা ও চূড়ান্ত নিজে করি।',
        teacherGuideSteps: [
          'গোল, ত্রিভুজ, চতুর্ভুজ ও রঙিন প্যাটার্ন হাতে-কলমে সাজানো।',
          'নমুনা কয়েন ও নোট দিয়ে বাংলাদেশী মুদ্রা পরিচিতি এবং ১–১০০ পুনর্পাঠ।',
        ],
        teachingMaterials: ['নমুনা মুদ্রা ও নোট', 'জ্যামিতিক ব্লক', '১০০ চার্ট'],
        assessmentFocus: '৪১–১০০ সংখ্যা লিখন, দুই অঙ্কের সহজ যোগ-বিয়োগ, জ্যামিতি ও মুদ্রা চেনা।',
      },
    ],
  },


  // ==================== দ্বিতীয় শ্রেণি (Class 2) ====================
  {
    id: 'c2-bangla',
    classLevel: 'দ্বিতীয় শ্রেণি',
    subject: 'আমার বাংলা বই',
    bookTitle: 'আমার বাংলা বই — দ্বিতীয় শ্রেণি',
    teacherGuideTitle: 'শিক্ষক সহায়িকা: আমার বাংলা বই (দ্বিতীয় শ্রেণি)',
    editionNote: 'NCTB · ২০২৬ সূচিপত্র অনুযায়ী ২৯টি পাঠ (পৃষ্ঠা ১–৬৪)',
    nctbPortalUrl: NCTB_TEXTBOOK_PORTAL,
    parts: [
      {
        partNumber: 1,
        partLabel: 'পার্ট ১',
        termWindow: '১ম প্রান্তিক (জানুয়ারি – এপ্রিল)',
        chapters: [
          'পাঠ ১–৫: আমার পরিচয়, স্কুলে কেমন লাগছে, আমার বাড়ি আমার কাজ, ডালিমকুমার ও কঙ্কাবতী, আবার পড়ি বর্ণমালা (পৃ. ১–১৪)',
          'পাঠ ৬–১১: আয় দেখে যা নাচ, কারচিহ্ন দিয়ে শব্দ বানাই, সিংহ আর ইঁদুরের গল্প, দেখে বুঝে কাজ করি, যুক্তবর্ণ শিখি, একুশের গান (পৃ. ১৫–২২)',
        ],
        bookSummary: 'পরিচয়-বিদ্যালয় অভিজ্ঞতা, ডালিমকুমার ও কঙ্কাবতী রূপকথা, সিংহ ও ইঁদুরের গল্প, যুক্তবর্ণ ও একুশের গান।',
        teacherGuideSteps: [
          'গল্পগুলো সরব পাঠে পড়িয়ে চরিত্র ও নৈতিক শিক্ষা আলোচনা।',
          'বোর্ডে যুক্তবর্ণ ভেঙে দুটি করে নতুন শব্দ গঠন অনুশীলন।',
        ],
        teachingMaterials: ['যুক্তবর্ণ চার্ট', 'শহিদ মিনারের ছবি', 'পাঠ্যবই'],
        assessmentFocus: 'যুক্তবর্ণ বিভাজন, একুশের গান আবৃত্তি ও সংক্ষিপ্ত প্রশ্নোত্তর।',
      },
      {
        partNumber: 2,
        partLabel: 'পার্ট ২',
        termWindow: '২য় প্রান্তিক (মে – আগস্ট)',
        chapters: [
          'পাঠ ১২–১৬: ফলাচিহ্ন শিখি, রেফ চিনি, নানা রকম লেখা, কাজের আনন্দ, বাক্য লিখি (পৃ. ২৩–৩৩)',
          'পাঠ ১৭–২০: রাজুর আঁকা ছবি, গ্রাম ও শহর, প্রজাপতি, বিড়াল ছানা (পৃ. ৩৪–৪২)',
        ],
        bookSummary: 'ফলাচিহ্ন ও রেফ-এর ব্যবহার, কাজের আনন্দ কবিতা, গ্রাম ও শহরের বৈচিত্র্য এবং প্রজাপতি ও বিড়াল ছানা পাঠ।',
        teacherGuideSteps: [
          'ফলাচিহ্ন (্র, ্য, ্ব, ্ম, ্ল) ও রেফ (র্) যোগে শুদ্ধ বানানে শব্দ ও বাক্য লেখানো।',
          'কাজের আনন্দ কবিতা ছন্দের তালে আবৃত্তি ও প্রকৃতি পর্যবেক্ষণ।',
        ],
        teachingMaterials: ['ফলাচিহ্ন ও রেফ চার্ট', 'গ্রাম-শহর ছবি', 'শব্দ কার্ড'],
        assessmentFocus: 'ফলা-রেফযুক্ত শব্দ লেখা ও সাবলীল পঠন দক্ষতা।',
      },
      {
        partNumber: 3,
        partLabel: 'পার্ট ৩',
        termWindow: '৩য় প্রান্তিক (সেপ্টেম্বর – ডিসেম্বর)',
        chapters: [
          'পাঠ ২১–২৪: ছয় ঋতু, নববর্ষ, আমাদের ছোটো নদী, নিজের মতো লিখি (পৃ. ৪৩–৫৩)',
          'পাঠ ২৫–২৯: সবাই মিলে কাজ করি, মুক্তিসেনা, দুখু মিয়ার জীবন, স্কুলের মাঠে, বাক্য নিয়ে খেলা (পৃ. ৫৪–৬৪)',
        ],
        bookSummary: 'বাংলাদেশের ছয় ঋতু ও নববর্ষ, রবীন্দ্রনাথের আমাদের ছোটো নদী, মুক্তিসেনা, দুখু মিয়ার জীবন ও অনুচ্ছেদ রচনা।',
        teacherGuideSteps: [
          'ছয় ঋতু ও বৈশাখী নববর্ষের ছবি দেখিয়ে সংক্ষিপ্ত অনুচ্ছেদ লেখানো।',
          'মুক্তিসেনা ও দুখু মিয়ার জীবনী পাঠ করে প্রশ্নোত্তর অনুশীলন।',
        ],
        teachingMaterials: ['৬ ঋতুর চার্ট', 'মুক্তিযুদ্ধের ছবি', 'অনুচ্ছেদ ফ্রেম'],
        assessmentFocus: 'কবিতা আবৃত্তি, অদেখা অনুচ্ছেদ ও ৫ বাক্যে অনুচ্ছেদ লিখন।',
      },
    ],
  },
  {
    id: 'c2-english',
    classLevel: 'দ্বিতীয় শ্রেণি',
    subject: 'English for Today',
    bookTitle: 'English for Today — Class Two',
    teacherGuideTitle: "Teacher's Guide: English for Today (Class 2)",
    editionNote: 'NCTB · ২০২৬ সূচিপত্র অনুযায়ী Units 1–10 (Pages 1–98)',
    nctbPortalUrl: NCTB_TEXTBOOK_PORTAL,
    parts: [
      {
        partNumber: 1,
        partLabel: 'পার্ট ১',
        termWindow: '১ম প্রান্তিক (জানুয়ারি – এপ্রিল)',
        chapters: [
          'Unit 1–2: Greetings, Introductions and Farewells (1–5); Alphabet, Words and Numbers 1–30 (6–30)',
          'Unit 3–4: Commands, Instructions and Requests (31–35); Asking and Answering Questions (36–41)',
        ],
        bookSummary: 'Greetings, alphabet-word practice, numbers 1–30, classroom commands/requests, and asking simple questions.',
        teacherGuideSteps: [
          'Conduct chain drills for greetings and polite requests.',
          'Practice spelling words aA–zZ and writing numbers 1–30.',
        ],
        teachingMaterials: ['Alphabet & Number flashcards (1–30)', 'Dialogue strips'],
        assessmentFocus: 'Short dialogues, numbers 1–30, and simple Q&A responses.',
      },
      {
        partNumber: 2,
        partLabel: 'পার্ট ২',
        termWindow: '২য় প্রান্তিক (মে – আগস্ট)',
        chapters: [
          'Unit 5: Days of The Week & Story: Rima and the Seed (p. 42–54)',
          'Unit 6–7: Let\'s Play with Sounds (p. 55–62); Colours, Shapes and Signs (p. 63–74)',
        ],
        bookSummary: 'Seven days of the week, Rima and the Seed story, phonics rhyming sounds, colours, shapes, and road signs.',
        teacherGuideSteps: [
          'Use calendar chart for days of the week and act out "Rima and the seed".',
          'Demonstrate traffic/road signs, colours, and shapes with cutouts.',
        ],
        teachingMaterials: ['Calendar chart', 'Shape cutouts', 'Traffic sign flashcards'],
        assessmentFocus: 'Spelling 7 days, phonics matching, and naming colours/shapes/signs.',
      },
      {
        partNumber: 3,
        partLabel: 'পার্ট ৩',
        termWindow: '৩য় প্রান্তিক (সেপ্টেম্বর – ডিসেম্বর)',
        chapters: [
          'Unit 8–9: My Family, Friends and I (p. 75–83); Animals and Birds (p. 84–92)',
          'Unit 10: Story Time — The Crow and the Jar & The Boys and the Frog (p. 93–98)',
        ],
        bookSummary: 'Describing family and friends, naming animals and birds, and reading moral fables in Story Time.',
        teacherGuideSteps: [
          'Guide students to speak and write 3–4 simple sentences about their family.',
          'Read and role-play "The Crow and the Jar" and "The Boys and the Frog".',
        ],
        teachingMaterials: ['Family & Animal flashcards', 'Story sequence pictures'],
        assessmentFocus: 'Short story comprehension and writing simple sentences.',
      },
    ],
  },
  {
    id: 'c2-math',
    classLevel: 'দ্বিতীয় শ্রেণি',
    subject: 'প্রাথমিক গণিত',
    bookTitle: 'প্রাথমিক গণিত — দ্বিতীয় শ্রেণি',
    teacherGuideTitle: 'শিক্ষক সহায়িকা: প্রাথমিক গণিত (দ্বিতীয় শ্রেণি)',
    editionNote: 'NCTB · ২০২৬ সূচিপত্র অনুযায়ী ৭টি অধ্যায় (পৃষ্ঠা ১–১৩০)',
    nctbPortalUrl: NCTB_TEXTBOOK_PORTAL,
    parts: [
      {
        partNumber: 1,
        partLabel: 'পার্ট ১',
        termWindow: '১ম প্রান্তিক (জানুয়ারি – এপ্রিল)',
        chapters: [
          'অধ্যায় ১: সংখ্যা ও স্থানীয় মান — ১০১–১০০০, সংখ্যা তুলনা, জোড়-বিজোড় ও ক্রমবাচক সংখ্যা (পৃ. ১–৩৯)',
          'অধ্যায় ২ (প্রথমাংশ): যোগ ১, বিয়োগ ১ ও যোগ ও বিয়োগের সম্পর্ক (পৃ. ৪০–৫৯)',
        ],
        bookSummary: '১০০০ পর্যন্ত সংখ্যা ও শতক-দশক-একক স্থানীয় মান, জোড়-বিজোড় সংখ্যা এবং যোগ-বিয়োগের সম্পর্ক।',
        teacherGuideSteps: [
          'শতক, দশক ও এককের ব্লক কার্ড দিয়ে ১–১০০০ সংখ্যা গঠন শেখানো।',
          'বাস্তব উদাহরণে যোগ ও বিয়োগের বিপরীত সম্পর্ক প্রদর্শন।',
        ],
        teachingMaterials: ['স্থানীয় মান চার্ট', 'সংখ্যা কার্ড', 'দশকের বান্ডিল'],
        assessmentFocus: 'তিন অঙ্কের সংখ্যার স্থানীয় মান ও ২ অঙ্কের যোগ-বিয়োগ সমাধান।',
      },
      {
        partNumber: 2,
        partLabel: 'পার্ট ২',
        termWindow: '২য় প্রান্তিক (মে – আগস্ট)',
        chapters: [
          'অধ্যায় ২ (বাকি অংশ): যোগ ২, বিয়োগ ২ এবং যোগ ও বিয়োগ সংক্রান্ত সমস্যা (পৃ. ৬০–৭২)',
          'অধ্যায় ৩: গুণ — গুণের ধারণা ও ১ থেকে ১০-এর নামতা অনুশীলন (পৃ. ৭৩–১০১)',
        ],
        bookSummary: 'হাতে রেখে যোগ ও ধার নিয়ে বিয়োগ এবং বারবার যোগের সংক্ষিপ্ত রূপ হিসেবে গুণ ও নামতা।',
        teacherGuideSteps: [
          'হাতে রেখে যোগ ও ধার নেওয়ার বিয়োগ বোর্ডে রঙিন চকে ধাপে ধাপে দেখানো।',
          'দলীয় বস্তু সাজিয়ে গুণের ধারণা ও নামতা (১–১০) তৈরি করানো।',
        ],
        teachingMaterials: ['নামতা চার্ট (১–১০)', 'মার্বেল ও বাটি', 'কথার অঙ্ক কার্ড'],
        assessmentFocus: 'হাতে রেখে যোগ-বিয়োগ সমস্যা ও ১–১০ নামতা প্রয়োগ।',
      },
      {
        partNumber: 3,
        partLabel: 'পার্ট ৩',
        termWindow: '৩য় প্রান্তিক (সেপ্টেম্বর – ডিসেম্বর)',
        chapters: [
          'অধ্যায় ৪–৫: জ্যামিতিক আকৃতি ও প্যাটার্ন (১০২–১০৬) এবং পরিমাপ — দৈর্ঘ্য, ওজন, তরল আয়তন, সময় (১০৭–১২০)',
          'অধ্যায় ৬–৭: বাংলাদেশী মুদ্রা (১২১–১২৪) এবং উপাত্ত সংগ্রহ এবং সাজানো (১২৫–১৩০)',
        ],
        bookSummary: 'ত্রিভুজ-চতুর্ভুজ-বৃত্ত ও প্যাটার্ন, দৈর্ঘ্য-ওজন-আয়তন-সময়ের পরিমাপ, বাংলাদেশী মুদ্রা ও উপাত্ত বিন্যাস।',
        teacherGuideSteps: [
          'মডেল ঘড়ি, স্কেল, বাটখারা ও মগ ব্যবহার করে বাস্তব পরিমাপ অনুশীলন।',
          'শ্রেণির শিক্ষার্থীদের প্রিয় ফল বা খেলা নিয়ে উপাত্ত সংগ্রহ ও সাজানো।',
        ],
        teachingMaterials: ['জ্যামিতিক আকৃতি কার্ড', 'মডেল ঘড়ি ও স্কেল', 'নমুনা টাকা'],
        assessmentFocus: 'পরিমাপ, সময় পড়া, মুদ্রা হিসাব ও জ্যামিতিক আকৃতি শনাক্তকরণ।',
      },
    ],
  },

  // ==================== তৃতীয় শ্রেণি (Class 3) ====================
  {
    id: 'c3-bangla',
    classLevel: 'তৃতীয় শ্রেণি',
    subject: 'আমার বাংলা বই',
    bookTitle: 'আমার বাংলা বই — তৃতীয় শ্রেণি',
    teacherGuideTitle: 'শিক্ষক সহায়িকা: আমার বাংলা বই (তৃতীয় শ্রেণি)',
    editionNote: 'NCTB · ২০২৬ সূচিপত্র অনুযায়ী ২৯টি পাঠ ও শব্দ ভাণ্ডার (পৃষ্ঠা ১–১০০)',
    nctbPortalUrl: NCTB_TEXTBOOK_PORTAL,
    parts: [
      {
        partNumber: 1,
        partLabel: 'পার্ট ১',
        termWindow: '১ম প্রান্তিক (জানুয়ারি – এপ্রিল)',
        chapters: [
          'পাঠ ১–৫: আমাদের কথা, আমাদের পরিবার ও প্রতিবেশী, ময়লার বাকসো, আবার পড়ি কারচিহ্ন, আবার পড়ি ফলাচিহ্ন (পৃ. ১–১৮)',
          'পাঠ ৬–১০: দেখে বুঝে কাজ করি, ঘাসফড়িং আর পিঁপড়ার গল্প, আমি হব, ব্যাঙের সাজা, বাক্য পড়ি ও লিখি (পৃ. ১৯–৩১)',
        ],
        bookSummary: 'পরিবার-প্রতিবেশী ও পরিচ্ছন্নতা, কার-ফলাচিহ্ন পুনর্পাঠ, আমি হব কবিতা ও নৈতিক গল্প পাঠ।',
        teacherGuideSteps: [
          'নীরব ও সরব পাঠের মাধ্যমে পাঠ্যবইয়ের মূলভাব নিজের ভাষায় বলা অনুশীলন।',
          'কারচিহ্ন ও ফলাচিহ্নযুক্ত নতুন শব্দ দিয়ে বাক্য গঠন করানো।',
        ],
        teachingMaterials: ['ফলা ও কারচিহ্ন পোস্টার', 'শব্দ কার্ড', 'অভিধান'],
        assessmentFocus: 'পাঠ্যাংশ পড়ে সৃজনশীল ও সংক্ষিপ্ত প্রশ্নের উত্তর এবং শব্দার্থ লিখন।',
      },
      {
        partNumber: 2,
        partLabel: 'পার্ট ২',
        termWindow: '২য় প্রান্তিক (মে – আগস্ট)',
        chapters: [
          'পাঠ ১১–১৫: আনন্দের দিন, বালুচরে একদিন, আমাদের গ্রাম, নদীর দেশ, হার-জিতের গল্প (পৃ. ৩২–৫৪)',
          'পাঠ ১৬–১৯: হাসি, আমাদের উৎসব, রাষ্ট্রভাষা বাংলা চাই, আজিকার শিশু (পৃ. ৫৫–৬৮)',
        ],
        bookSummary: 'আমাদের গ্রাম ও আজিকার শিশু কবিতা, নদীমাতৃক বাংলাদেশ, উৎসব ও রাষ্ট্রভাষা বাংলা চাই ইতিহাস।',
        teacherGuideSteps: [
          'বন্দে আলী মিয়ার "আমাদের গ্রাম" ও "আজিকার শিশু" কবিতা ছন্দে আবৃত্তি করানো।',
          '১৯৫২ সালের ভাষা আন্দোলনের ছবি দেখিয়ে রাষ্ট্রভাষা বাংলা চাই পাঠ আলোচনা।',
        ],
        teachingMaterials: ['শহিদ মিনারের ছবি', 'বিরামচিহ্ন কার্ড', 'নদীর দেশের পোস্টার'],
        assessmentFocus: 'কবিতার মূলভাব, সঠিক বিরামচিহ্ন প্রয়োগ ও যুক্তবর্ণ বিভাজন।',
      },
      {
        partNumber: 3,
        partLabel: 'পার্ট ৩',
        termWindow: '৩য় প্রান্তিক (সেপ্টেম্বর – ডিসেম্বর)',
        chapters: [
          'পাঠ ২০–২৪: ঢাকাই মসলিন, হজরত আবু বকর (রা), আমার পণ, মানব জয়ের গল্প, তালগাছ (পৃ. ৬৯–৮৫)',
          'পাঠ ২৫–২৯ ও শব্দ ভাণ্ডার: রবীন্দ্রনাথ ঠাকুরের ছেলেবেলা, আদর্শ ছেলে, মুক্তিযুদ্ধে রাজারবাগ, নিজের মতো লিখি, প্রতিযোগিতায় নাম লিখি (পৃ. ৮৬–১০০)',
        ],
        bookSummary: 'ঐতিহ্যবাহী ঢাকাই মসলিন, মহাপুরুষ জীবনী, আমার পণ, তালগাছ, আদর্শ ছেলে, রাজারবাগের প্রতিরোধ ও ফরম পূরণ।',
        teacherGuideSteps: [
          'রবীন্দ্রনাথের "তালগাছ" ও কুসুমকুমারী দাশের "আদর্শ ছেলে" কবিতা আবৃত্তি।',
          '১৯৭১-এ রাজারবাগ প্রতিরোধ ও প্রতিযোগিতায় নাম লেখার ফরম পূরণ অনুশীলন।',
        ],
        teachingMaterials: ['রাজারবাগ ও মসলিন ছবি', 'ফরম পূরণ নমুনা শীট'],
        assessmentFocus: 'অদেখা অনুচ্ছেদ মূল্যায়ন, ফরম পূরণ ও অনুচ্ছেদ রচনা।',
      },
    ],
  },
  {
    id: 'c3-english',
    classLevel: 'তৃতীয় শ্রেণি',
    subject: 'English for Today',
    bookTitle: 'English for Today — Class Three',
    teacherGuideTitle: "Teacher's Guide: English for Today (Class 3)",
    editionNote: 'NCTB · ২০২৬ সূচিপত্র অনুযায়ী Units 1–8 (Pages 1–118)',
    nctbPortalUrl: NCTB_TEXTBOOK_PORTAL,
    parts: [
      {
        partNumber: 1,
        partLabel: 'পার্ট ১',
        termWindow: '১ম প্রান্তিক (জানুয়ারি – এপ্রিল)',
        chapters: [
          'Unit 1–2: Greetings, Farewells, Introductions & Numbers 1–30 (1–20); My Friends, Family and Numbers 31–70 (21–33)',
          'Unit 3–4: Commands, Instructions & Requests, Numbers 71–90 (34–47); Sounds, Numbers 91–100 & Ordinals (48–64)',
        ],
        bookSummary: 'Greetings, friends & family descriptions, classroom commands/requests, numbers 1–100, and ordinal numbers.',
        teacherGuideSteps: [
          'Role-play greeting and introduction dialogues in pairs.',
          'Practice Wh-questions (Who, What, Where) and number drills 1–100 + Ordinals.',
        ],
        teachingMaterials: ['Number flashcards (1–100)', 'Family chart', 'Audio rhymes'],
        assessmentFocus: 'Oral dialogues, ordinal numbers, and writing 4 sentences about a family.',
      },
      {
        partNumber: 2,
        partLabel: 'পার্ট ২',
        termWindow: '২য় প্রান্তিক (মে – আগস্ট)',
        chapters: [
          'Unit 5 (Lessons 1–3): Joyful school time 1 & 2, Osman\'s village life (p. 65–75)',
          'Unit 5 (Lessons 4–5): Oyshi\'s city life & Rhyme: Rain Rain Go Away (p. 76–82)',
        ],
        bookSummary: 'Comparing village life and city life routines, joyful school days, and Rain Rain Go Away rhyme.',
        teacherGuideSteps: [
          'Compare Osman\'s village routine and Oyshi\'s city routine on a Venn chart.',
          'Drill Present Simple verbs for daily activities.',
        ],
        teachingMaterials: ['Village vs. City picture cards', 'Action verb cards'],
        assessmentFocus: 'Reading comprehension (True/False, Match, Q&A) & guided paragraph writing.',
      },
      {
        partNumber: 3,
        partLabel: 'পার্ট ৩',
        termWindow: '৩য় প্রান্তিক (সেপ্টেম্বর – ডিসেম্বর)',
        chapters: [
          'Unit 6–7: Cleanliness — Good habits & Hand washing steps (83–96); Save Our Water & Sing a Rainbow (97–108)',
          'Unit 8: Facts and Fables — The Ant and the Grasshopper & Enjoying a hill festival (p. 109–118)',
        ],
        bookSummary: 'Cleanliness and hand-washing steps, water conservation, Sing a Rainbow, and The Ant and the Grasshopper.',
        teacherGuideSteps: [
          'Demonstrate 6 steps of washing hands and discuss saving water at school.',
          'Act out "The Ant and the Grasshopper" and write 5 sentences on saving water.',
        ],
        teachingMaterials: ['Handwashing poster', 'Story sequence cards', 'Model papers'],
        assessmentFocus: 'Seen/Unseen comprehension, punctuation, and guided writing.',
      },
    ],
  },
  {
    id: 'c3-math',
    classLevel: 'তৃতীয় শ্রেণি',
    subject: 'প্রাথমিক গণিত',
    bookTitle: 'প্রাথমিক গণিত — তৃতীয় শ্রেণি',
    teacherGuideTitle: 'শিক্ষক সহায়িকা: প্রাথমিক গণিত (তৃতীয় শ্রেণি)',
    editionNote: 'NCTB · ২০২৬ সূচিপত্র অনুযায়ী ১৩টি অধ্যায় (পৃষ্ঠা ১–১৫৬)',
    nctbPortalUrl: NCTB_TEXTBOOK_PORTAL,
    parts: [
      {
        partNumber: 1,
        partLabel: 'পার্ট ১',
        termWindow: '১ম প্রান্তিক (জানুয়ারি – এপ্রিল)',
        chapters: [
          'অধ্যায় ১–২: সংখ্যা (১–২০) এবং যোগ (২১–৩০)',
          'অধ্যায় ৩–৪: বিয়োগ (৩১–৩৬) এবং যোগ ও বিয়োগের সম্পর্ক (৩৭–৪১)',
        ],
        bookSummary: '১০,০০০ পর্যন্ত সংখ্যা ও স্থানীয় মান, চার অঙ্কের যোগ-বিয়োগ এবং যোগ ও বিয়োগের বিপরীত সম্পর্ক।',
        teacherGuideSteps: [
          'হাজার ও অযুদের সংখ্যা কার্ড দিয়ে স্থানীয় মান স্পষ্ট করা।',
          'যোগ ও বিয়োগের সম্পর্ক ব্যবহার করে খালি ঘর পূরণ অনুশীলন।',
        ],
        teachingMaterials: ['সংখ্যা ব্লক (১–১০০০)', 'স্থানীয় মান বোর্ড'],
        assessmentFocus: '৪ অঙ্কের যোগ-বিয়োগ ও খালি ঘর পূরণ সমস্যা সমাধান।',
      },
      {
        partNumber: 2,
        partLabel: 'পার্ট ২',
        termWindow: '২য় প্রান্তিক (মে – আগস্ট)',
        chapters: [
          'অধ্যায় ৫–৬: গুণ (৪২–৬২) এবং ভাগ (৬৩–৭৭)',
          'অধ্যায় ৭–৮: গুণ ও ভাগের সম্পর্ক (৭৮–৮৩) এবং যোগ, বিয়োগ, গুণ ও ভাগসংক্রান্ত সমস্যা (৮৪–৯০)',
        ],
        bookSummary: 'দুই-তিন অঙ্কের গুণ, ভাগশেষসহ ভাগ, গুণ-ভাগের সম্পর্ক ও চার প্রক্রিয়া সংক্রান্ত কথার সমস্যা।',
        teacherGuideSteps: [
          'বোর্ডে ভাগ প্রক্রিয়ার প্রতিটি ধাপ (ভাজ্য, ভাজক, ভাগফল, ভাগশেষ) দেখানো।',
          'বাস্তব জীবনের দোকান ও বণ্টন সমস্যার মাধ্যমে চার প্রক্রিয়া অনুশীলন।',
        ],
        teachingMaterials: ['গুণ-ভাগ ফ্লোচার্ট', 'নামতা চার্ট', 'ওয়ার্কশিট'],
        assessmentFocus: 'ভাগশেষসহ ভাগ ও চার প্রক্রিয়ার যোগ্যতাভিত্তিক সমস্যা।',
      },
      {
        partNumber: 3,
        partLabel: 'পার্ট ৩',
        termWindow: '৩য় প্রান্তিক (সেপ্টেম্বর – ডিসেম্বর)',
        chapters: [
          'অধ্যায় ৯–১০: ভগ্নাংশ (৯১–১০৬) এবং বাংলাদেশী মুদ্রা (১০৭–১১৭)',
          'অধ্যায় ১১–১৩: পরিমাপ (১১৮–১৩২), জ্যামিতি (১৩৩–১৪৮) এবং উপাত্ত সংগ্রহ ও বিন্যস্তকরণ (১৪৯–১৫৬)',
        ],
        bookSummary: 'সমহর ভগ্নাংশের যোগ-বিয়োগ, বাংলাদেশী মুদ্রা, পরিমাপ একক, কোণ-ত্রিভুজ-চতুর্ভুজ জ্যামিতি ও ট্যালি উপাত্ত।',
        teacherGuideSteps: [
          'ভগ্নাংশের কাগজ স্ট্রিপ ও চাঁদা/স্কেল দিয়ে জ্যামিতিক চিত্র এঁকে দেখানো।',
          'ট্যালি চিহ্ন ব্যবহার করে শ্রেণির উপাত্ত সংগ্রহ ও বিন্যাস করানো।',
        ],
        teachingMaterials: ['জ্যামিতি বক্স', 'ভগ্নাংশ স্ট্রিপ', 'ট্যালি চার্ট'],
        assessmentFocus: 'ভগ্নাংশ হিসাব, মুদ্রা-পরিমাপ ও জ্যামিতি-উপাত্ত বিন্যাস।',
      },
    ],
  },
  {
    id: 'c3-science',
    classLevel: 'তৃতীয় শ্রেণি',
    subject: 'প্রাথমিক বিজ্ঞান',
    bookTitle: 'প্রাথমিক বিজ্ঞান — তৃতীয় শ্রেণি',
    teacherGuideTitle: 'শিক্ষক সহায়িকা: প্রাথমিক বিজ্ঞান (তৃতীয় শ্রেণি)',
    editionNote: 'NCTB · ২০২৬ সূচিপত্র অনুযায়ী ১১টি অধ্যায় ও শব্দকোষ (পৃষ্ঠা ১–১৪৭)',
    nctbPortalUrl: NCTB_TEXTBOOK_PORTAL,
    parts: [
      {
        partNumber: 1,
        partLabel: 'পার্ট ১',
        termWindow: '১ম প্রান্তিক (জানুয়ারি – এপ্রিল)',
        chapters: [
          'অধ্যায় ১–২: উদ্ভিদ পরিচিতি (১–১০) ও প্রাণী পরিচিতি (১১–২২)',
          'অধ্যায় ৩–৪: সুস্বাস্থ্যের জন্য খাদ্য (২৩–৩৮) ও পদার্থ (৩৯–৫৮)',
        ],
        bookSummary: 'উদ্ভিদ ও প্রাণীর শ্রেণিবিন্যাস, পুষ্টিকর ও মৌসুমি খাদ্য এবং কঠিন-তরল-বায়বীয় পদার্থের বৈশিষ্ট্য।',
        teacherGuideSteps: [
          'বিদ্যালয় প্রাঙ্গণে উদ্ভিদ পর্যবেক্ষণ ও মেরুদণ্ডী-অমেরুদণ্ডী প্রাণীর তালিকা তৈরি।',
          'বরফ, পানি ও জলীয়বাষ্পের মাধ্যমে পদার্থের তিন অবস্থা প্রদর্শন।',
        ],
        teachingMaterials: ['উদ্ভিদ-প্রাণী চার্ট', 'খাদ্য পিরামিড', 'পানির গ্লাস ও বরফ'],
        assessmentFocus: 'উদ্ভিদ-প্রাণী শ্রেণিবিভাগ, সুষম খাদ্য ও পদার্থের অবস্থা।',
      },
      {
        partNumber: 2,
        partLabel: 'পার্ট ২',
        termWindow: '২য় প্রান্তিক (মে – আগস্ট)',
        chapters: [
          'অধ্যায় ৫–৬: শক্তি (৫৯–৬৮) ও বস্তুর উপর বলের প্রভাব (৬৯–৭৯)',
          'অধ্যায় ৭–৮: পানি (৮০–৯৪) ও মাটি (৯৫–১১০)',
        ],
        bookSummary: 'তাপ-আলো-বিদ্যুৎ শক্তি, বলের প্রয়োগে গতি ও আকৃতি পরিবর্তন, নিরাপদ পানি এবং বেলে-দোআঁশ-এঁটেল মাটি।',
        teacherGuideSteps: [
          'টান ও ধাক্কা বলের ব্যবহারিক খেলা এবং ৩ প্রকার মাটির নমুনা পরীক্ষা।',
          'নিরাপদ পানি বিশুদ্ধকরণ ও পানি দূষণ রোধে সচেতনতা আলোচনা।',
        ],
        teachingMaterials: ['৩ প্রকার মাটির নমুনা', 'বল, গ্লাস ও ছাঁকনি'],
        assessmentFocus: 'শক্তি-বলের প্রভাব, পানির উৎস ও মাটির প্রকারভেদ।',
      },
      {
        partNumber: 3,
        partLabel: 'পার্ট ৩',
        termWindow: '৩য় প্রান্তিক (সেপ্টেম্বর – ডিসেম্বর)',
        chapters: [
          'অধ্যায় ৯–১০: জীবনের জন্য সূর্য (১১১–১২১) ও প্রযুক্তির সঙ্গে পরিচয় (১২২–১৩২)',
          'অধ্যায় ১১ ও শব্দকোষ: তথ্য ও যোগাযোগ (১৩৩–১৪৪) ও শব্দকোষ (১৪৫–১৪৭)',
        ],
        bookSummary: 'পৃথিবীতে জীবনের জন্য সূর্যের গুরুত্ব, কৃষি-শিক্ষা-চিকিৎসা প্রযুক্তি ও তথ্য বিনিময়।',
        teacherGuideSteps: [
          'সূর্যের আলো ও তাপের প্রয়োজনীয়তা এবং আধুনিক প্রযুক্তির ছবির কার্ড প্রদর্শন।',
          'শব্দকোষ ব্যবহার করে বৈজ্ঞানিক শব্দের অর্থ অনুশীলন।',
        ],
        teachingMaterials: ['প্রযুক্তির ছবির কার্ড', 'সৌরশক্তি পোস্টার'],
        assessmentFocus: 'সূর্যের ভূমিকা, প্রযুক্তির সুফল ও তথ্য বিনিময়ের মাধ্যম।',
      },
    ],
  },
  {
    id: 'c3-bgs',
    classLevel: 'তৃতীয় শ্রেণি',
    subject: 'বাংলাদেশ ও বিশ্বপরিচয়',
    bookTitle: 'বাংলাদেশ ও বিশ্বপরিচয় — তৃতীয় শ্রেণি',
    teacherGuideTitle: 'শিক্ষক সহায়িকা: বাংলাদেশ ও বিশ্বপরিচয় (তৃতীয় শ্রেণি)',
    editionNote: 'NCTB · ২০২৬ সূচিপত্র অনুযায়ী ১২টি অধ্যায় ও শব্দভাণ্ডার (পৃষ্ঠা ১–১১৫)',
    nctbPortalUrl: NCTB_TEXTBOOK_PORTAL,
    parts: [
      {
        partNumber: 1,
        partLabel: 'পার্ট ১',
        termWindow: '১ম প্রান্তিক (জানুয়ারি – এপ্রিল)',
        chapters: [
          'অধ্যায় ১–২: আমাদের পরিবেশ (১) ও আমরা সবাই মানুষ (১২)',
          'অধ্যায় ৩–৪: আমাদের ইতিহাস (২১) ও আমাদের সংস্কৃতি (৩৫)',
        ],
        bookSummary: 'পরিবেশ সংরক্ষণ, সবার প্রতি সমতা ও সহমর্মিতা, বাংলাদেশের গৌরবময় ইতিহাস এবং উৎসব-সংস্কৃতি।',
        teacherGuideSteps: [
          'প্রাকৃতিক ও সামাজিক পরিবেশের তুলনা এবং বিশেষ চাহিদাসম্পন্ন সহপাঠীদের প্রতি শ্রদ্ধা।',
          '২১শে ফেব্রুয়ারি ও ২৬শে মার্চের ইতিহাস ও দেশীয় সংস্কৃতি আলোচনা।',
        ],
        teachingMaterials: ['পরিবেশ পোস্টার', 'জাতীয় দিবসের ছবি'],
        assessmentFocus: 'মানুষের সমতা, ঐতিহাসিক দিবস ও সংস্কৃতির বর্ণনা।',
      },
      {
        partNumber: 2,
        partLabel: 'পার্ট ২',
        termWindow: '২য় প্রান্তিক (মে – আগস্ট)',
        chapters: [
          'অধ্যায় ৫–৬: মহাদেশ ও মহাসাগর (৪২) এবং পরিবার ও বিদ্যালয়ে শিশুর ভূমিকা (৫৩)',
          'অধ্যায় ৭–৮: শিশু অধিকার ও নিরাপত্তা (৬২) এবং নৈতিক ও মানবিক গুণ (৭২)',
        ],
        bookSummary: '৭ মহাদেশ ও ৫ মহাসাগর, পরিবার-বিদ্যালয়ে দায়িত্ব, শিশু অধিকার-নিরাপত্তা ও নৈতিক গুণাবলি।',
        teacherGuideSteps: [
          'গ্লোব ও বিশ্ব মানচিত্রে ৭ মহাদেশ ও এশিয়ায় বাংলাদেশের অবস্থান দেখানো।',
          'শিশুর মৌলিক অধিকার ও সৎ-মানবিক গুণাবলি নিয়ে দলীয় আলোচনা।',
        ],
        teachingMaterials: ['গ্লোব ও বিশ্ব মানচিত্র', 'শিশু অধিকার চার্ট'],
        assessmentFocus: 'মহাদেশ-মহাসাগরের নাম, শিশু অধিকার ও নৈতিক আচরণ।',
      },
      {
        partNumber: 3,
        partLabel: 'পার্ট ৩',
        termWindow: '৩য় প্রান্তিক (সেপ্টেম্বর – ডিসেম্বর)',
        chapters: [
          'অধ্যায় ৯–১০: আমাদের দেশ (৭৮) ও বিভিন্ন পেশা (৯০)',
          'অধ্যায় ১১–১২ ও শব্দভাণ্ডার: টাকার ব্যবহার (১০০), জরুরি পরিস্থিতি মোকাবিলা (১০৫) ও শব্দভাণ্ডার (১১২–১১৫)',
        ],
        bookSummary: 'বাংলাদেশের মানচিত্র-নদনদী, বিভিন্ন পেশার মর্যাদা, টাকার সঞ্চয় ও জরুরি দুর্যোগ-অগ্নিকাণ্ড মোকাবিলা।',
        teacherGuideSteps: [
          'মানচিত্রে বাংলাদেশের বিভাগ ও নদ-নদী চিহ্নিত করা এবং জরুরি সাহায্য নম্বর ৯৯৯ অনুশীলন।',
          'শব্দভাণ্ডার অধ্যায় থেকে মূল পরিভাষাসমূহ পুনরালোচনা।',
        ],
        teachingMaterials: ['বাংলাদেশের মানচিত্র', 'পেশাজীবীর ছবি', 'জরুরি পরিস্থিতি চার্ট'],
        assessmentFocus: 'মানচিত্র পরিচিতি, টাকার সঠিক ব্যবহার ও জরুরি পরিস্থিতি মোকাবিলা।',
      },
    ],
  },
  {
    id: 'c3-islam',
    classLevel: 'তৃতীয় শ্রেণি',
    subject: 'ইসলাম শিক্ষা',
    bookTitle: 'ইসলাম শিক্ষা — তৃতীয় শ্রেণি',
    teacherGuideTitle: 'শিক্ষক সহায়িকা: ইসলাম শিক্ষা (তৃতীয় শ্রেণি)',
    editionNote: 'NCTB · ২০২৬ সূচিপত্র অনুযায়ী ৫টি অধ্যায় (পৃষ্ঠা ১–৬৮)',
    nctbPortalUrl: NCTB_TEXTBOOK_PORTAL,
    parts: [
      {
        partNumber: 1,
        partLabel: 'পার্ট ১',
        termWindow: '১ম প্রান্তিক (জানুয়ারি – এপ্রিল)',
        chapters: [
          'প্রথম অধ্যায়: স্রষ্টা ও সৃষ্টি — আল্লাহ তায়ালার পরিচয়, অনুগ্রহ, ইমান, পরিচ্ছন্নতা, অজু ও সালাতের প্রাথমিক নিয়ম (পৃ. ১–২৯)',
        ],
        bookSummary: 'মহান আল্লাহর পরিচয় ও তাঁর সৃষ্টির প্রতি কৃতজ্ঞতা, ইমানের মৌলিক ধারণা, পবিত্রতা ও সালাতের প্রাথমিক শিক্ষা।',
        teacherGuideSteps: [
          'চারপাশের সৃষ্টি দেখিয়ে আল্লাহর কুদরত ও অনুগ্রহের কথা আলোচনা।',
          'অজুর ফরজ ও সালাতের নিয়মাবলি হাতে-কলমে অনুশীলন।',
        ],
        teachingMaterials: ['ইমান ও অজু চার্ট', 'পাঠ্যবই'],
        assessmentFocus: 'আল্লাহর পরিচয়, পবিত্রতা ও অজু-সালাতের নিয়মাবলি।',
      },
      {
        partNumber: 2,
        partLabel: 'পার্ট ২',
        termWindow: '২য় প্রান্তিক (মে – আগস্ট)',
        chapters: [
          'দ্বিতীয় অধ্যায়: রাসূল (স.) ও তাঁর সাহাবিগণের জীবনচরিত অনুসরণ (পৃ. ৩০–৩৯)',
          'তৃতীয় অধ্যায়: নৈতিক ও মানবিক গুণাবলি অর্জন (পৃ. ৪০–৪৯)',
        ],
        bookSummary: 'মহানবি (স.) ও তাঁর সাহাবিগণের আদর্শ জীবনচরিত এবং সত্যবাদিতা, সততা, পিতামাতা ও বড়দের সম্মান অর্জন।',
        teacherGuideSteps: [
          'মহানবি (স.)-এর শৈশব, সত্যবাদিতা ও সাহাবিগণের ত্যাগের গল্প শোনানো।',
          'দৈনন্দিন জীবনে নৈতিক ও মানবিক গুণাবলি চর্চার তালিকা তৈরি।',
        ],
        teachingMaterials: ['জীবনীভিত্তিক কার্ড', 'ভালো কাজের চার্ট'],
        assessmentFocus: 'মহানবি (স.) ও সাহাবিদের আদর্শ এবং নৈতিক গুণাবলি।',
      },
      {
        partNumber: 3,
        partLabel: 'পার্ট ৩',
        termWindow: '৩য় প্রান্তিক (সেপ্টেম্বর – ডিসেম্বর)',
        chapters: [
          'চতুর্থ অধ্যায়: ধর্মীয় সম্প্রীতি — সকলের সাথে মিলেমিশে থাকা ও প্রতিবেশীর প্রতি সদাচরণ (পৃ. ৫০–৫৯)',
          'পঞ্চম অধ্যায়: জীবজগৎ ও প্রকৃতির প্রতি ভালোবাসা (পৃ. ৬০–৬৮)',
        ],
        bookSummary: 'ধর্মীয় সম্প্রীতি, অসহায় মানুষের সেবা এবং গাছপালা ও পশুপাখিসহ জীবজগৎ ও প্রকৃতির প্রতি ভালোবাসা।',
        teacherGuideSteps: [
          'বিভিন্ন ধর্ম ও প্রতিবেশীর সাথে সৌহার্দ্যপূর্ণ আচরণের বাস্তব উদাহরণ।',
          'বৃক্ষরোপণ ও পশুপাখির প্রতি দয়া প্রদর্শনের শিক্ষা।',
        ],
        teachingMaterials: ['সম্প্রীতি ও প্রকৃতি পোস্টার', 'পাঠ্যবই'],
        assessmentFocus: 'ধর্মীয় সম্প্রীতির গুরুত্ব ও জীবজগতের প্রতি দায়িত্ববোধ।',
      },
    ],
  },
  {
    id: 'c3-hindu',
    classLevel: 'তৃতীয় শ্রেণি',
    subject: 'হিন্দুধর্ম শিক্ষা',
    bookTitle: 'হিন্দুধর্ম শিক্ষা — তৃতীয় শ্রেণি',
    teacherGuideTitle: 'শিক্ষক সহায়িকা: হিন্দুধর্ম শিক্ষা (তৃতীয় শ্রেণি)',
    editionNote: 'NCTB · ২০২৬ সূচিপত্র অনুযায়ী ৫টি অধ্যায় (পৃষ্ঠা ১–৯০)',
    nctbPortalUrl: NCTB_TEXTBOOK_PORTAL,
    parts: [
      {
        partNumber: 1,
        partLabel: 'পার্ট ১',
        termWindow: '১ম প্রান্তিক (জানুয়ারি – এপ্রিল)',
        chapters: [
          'প্রথম অধ্যায়: স্রষ্টা ও সৃষ্টি এবং উপাসনা ও প্রার্থনা — ১ম পরিচ্ছেদ: স্রষ্টা ও সৃষ্টি; ২য় পরিচ্ছেদ: উপাসনা ও প্রার্থনা (পৃ. ১–১৬)',
        ],
        bookSummary: 'এক ও অদ্বিতীয় ঈশ্বরের পরিচয়, তাঁর বিচিত্র সৃষ্টি এবং প্রাত্যহিক উপাসনা ও প্রার্থনা মন্ত্র অনুশীলন।',
        teacherGuideSteps: [
          'প্রকৃতির সৌন্দর্য দেখিয়ে স্রষ্টা ও সৃষ্টির সম্পর্ক বোঝানো।',
          'শুদ্ধ উচ্চারণে প্রার্থনা মন্ত্র আবৃত্তি ও অর্থ ব্যাখ্যা।',
        ],
        teachingMaterials: ['প্রার্থনা চার্ট', 'পাঠ্যবই'],
        assessmentFocus: 'স্রষ্টার মহিমা বর্ণনা ও প্রার্থনা মন্ত্র শুদ্ধ উচ্চারণ।',
      },
      {
        partNumber: 2,
        partLabel: 'পার্ট ২',
        termWindow: '২য় প্রান্তিক (মে – আগস্ট)',
        chapters: [
          'দ্বিতীয় অধ্যায়: আদর্শ জীবনচরিত — প্রহ্লাদ, শবরী, একলব্য ও শঙ্করদেব (পৃ. ১৭–২৯)',
          'তৃতীয় অধ্যায়: নৈতিক ও মানবিক গুণাবলি — শ্রদ্ধা, ভক্তি, সহিষ্ণুতা, সততা, সহমর্মিতা ও সহযোগিতা (পৃ. ৩০–৪৩)',
        ],
        bookSummary: 'প্রহ্লাদ, শবরী, একলব্য ও শঙ্করদেবের আদর্শ জীবন এবং গুরুজন ভক্তি, সততা, সহিষ্ণুতা ও সহযোগিতার চর্চা।',
        teacherGuideSteps: [
          'আদর্শ চরিত্রগুলোর গল্প নাট্যরূপে বা প্রশ্নের মাধ্যমে উপস্থাপন।',
          'শ্রেণিকক্ষে সহমর্মিতা ও সত্যবাদিতা চর্চার উদাহরণ আলোচনা।',
        ],
        teachingMaterials: ['আদর্শ জীবনচরিত কার্ড', 'পাঠ্যবই'],
        assessmentFocus: 'মহৎ জীবনচরিত থেকে শিক্ষা ও নৈতিক গুণাবলি লিখন।',
      },
      {
        partNumber: 3,
        partLabel: 'পার্ট ৩',
        termWindow: '৩য় প্রান্তিক (সেপ্টেম্বর – ডিসেম্বর)',
        chapters: [
          'চতুর্থ অধ্যায়: ধর্মগ্রন্থ, পূজা-পার্বণ ও ধর্মীয় উৎসব এবং শান্তিপূর্ণ সহাবস্থান (পৃ. ৪৪–৭০)',
          'পঞ্চম অধ্যায়: প্রকৃতি ও পরিবেশ এবং দেশপ্রেম — প্রকৃতি রক্ষা, জীবপ্রেম ও দেশপ্রেম (পৃ. ৭১–৯০)',
        ],
        bookSummary: 'হিন্দুধর্মের প্রধান ধর্মগ্রন্থ, পূজা-পার্বণ, শান্তিপূর্ণ সহাবস্থান এবং প্রকৃতি সংরক্ষণ, জীবপ্রেম ও দেশপ্রেম।',
        teacherGuideSteps: [
          'পূজা-পার্বণের সামাজিক সম্প্রীতির দিক এবং পরিবেশ-বৃক্ষ রক্ষার গুরুত্ব আলোচনা।',
          'বার্ষিক পুনরালোচনা ও প্রশ্নোত্তর অনুশীলন।',
        ],
        teachingMaterials: ['ধর্মীয় উৎসব পোস্টার', 'প্রকৃতি ও দেশপ্রেম চার্ট'],
        assessmentFocus: 'ধর্মগ্রন্থ ও উৎসবের নাম, শান্তিপূর্ণ সহাবস্থান ও দেশপ্রেম।',
      },
    ],
  },
  {
    id: 'c3-religion',
    classLevel: 'তৃতীয় শ্রেণি',
    subject: 'ধর্ম ও নৈতিক শিক্ষা',
    bookTitle: 'ইসলাম / হিন্দু / বৌদ্ধ / খ্রিষ্টধর্ম শিক্ষা — তৃতীয় শ্রেণি',
    teacherGuideTitle: 'শিক্ষক সহায়িকা: ধর্ম ও নৈতিক শিক্ষা (তৃতীয় শ্রেণি)',
    editionNote: 'NCTB · ২০২৬ সূচিপত্র ভিত্তিক স্রষ্টা-প্রার্থনা, জীবনচরিত, নৈতিক গুণ, সম্প্রীতি ও প্রকৃতি',
    nctbPortalUrl: NCTB_TEXTBOOK_PORTAL,
    parts: [
      {
        partNumber: 1,
        partLabel: 'পার্ট ১',
        termWindow: '১ম প্রান্তিক (জানুয়ারি – এপ্রিল)',
        chapters: [
          'অধ্যায় ১: স্রষ্টা ও সৃষ্টি এবং উপাসনা ও প্রার্থনার মৌলিক নিয়ম',
          'পরিচ্ছন্নতা, শুদ্ধাচার ও প্রাথমিক প্রার্থনা-দোয়া অনুশীলন',
        ],
        bookSummary: 'সৃষ্টিকর্তার পরিচয়, পবিত্রতা ও প্রাথমিক উপাসনা-প্রার্থনার নিয়ম জানা।',
        teacherGuideSteps: [
          'ব্যবহারিকভাবে পরিচ্ছন্নতা ও প্রার্থনার নিয়ম শ্রেণিতে অনুশীলন।',
          'সহিহ ও স্পষ্ট উচ্চারণে দোয়া/মন্ত্র/প্রার্থনা চর্চা।',
        ],
        teachingMaterials: ['প্রার্থনা ও শুদ্ধাচার চার্ট', 'পাঠ্যবই'],
        assessmentFocus: 'মৌখিক অনুশীলন ও নৈতিক মূল্যবোধ যাচাই।',
      },
      {
        partNumber: 2,
        partLabel: 'পার্ট ২',
        termWindow: '২য় প্রান্তিক (মে – আগস্ট)',
        chapters: [
          'অধ্যায় ২: রাসূল (স.) / অবতার ও আদর্শ মহাপুরুষদের জীবনচরিত অনুসরণ',
          'অধ্যায় ৩: নৈতিক ও মানবিক গুণাবলি অর্জন (সততা, শ্রদ্ধা, সহমর্মিতা)',
        ],
        bookSummary: 'সদাচরণ, সত্যবাদিতা, সহমর্মিতা এবং পিতামাতা ও শিক্ষকের প্রতি কর্তব্য পালন।',
        teacherGuideSteps: [
          'সততা ও পরোপকার বিষয়ক জীবনী গল্প শুনিয়ে শিক্ষার্থীদের অনুপ্রাণিত করা।',
          'দৈনন্দিন জীবনে ভালো কাজের ডায়েরি লেখার অভ্যাস তৈরি।',
        ],
        teachingMaterials: ['নৈতিক গল্পের কার্ড', 'ভালো কাজের চার্ট'],
        assessmentFocus: 'শ্রেণি আচরণ পর্যবেক্ষণ ও সংক্ষিপ্ত প্রশ্নোত্তর।',
      },
      {
        partNumber: 3,
        partLabel: 'পার্ট ৩',
        termWindow: '৩য় প্রান্তিক (সেপ্টেম্বর – ডিসেম্বর)',
        chapters: [
          'অধ্যায় ৪: ধর্মীয় সম্প্রীতি, ধর্মগ্রন্থ ও ধর্মীয় উৎসব',
          'অধ্যায় ৫: জীবজগৎ, প্রকৃতি-পরিবেশের প্রতি ভালোবাসা ও দেশপ্রেম',
        ],
        bookSummary: 'সকল ধর্মের মানুষের সাথে শান্তিপূর্ণ সহাবস্থান এবং প্রকৃতি ও দেশের প্রতি ভালোবাসা।',
        teacherGuideSteps: [
          'সম্প্রীতি ও পরিবেশ রক্ষায় করণীয় আলোচনা ও প্রশ্নোত্তর তৈরি।',
          'বার্ষিক মূল্যায়নের জন্য অধ্যায়ভিত্তিক পুনরালোচনা।',
        ],
        teachingMaterials: ['জীবনীভিত্তিক সময়রেখা', 'পাঠ্যবই'],
        assessmentFocus: 'লিখিত ও ব্যবহারিক মূল্যায়ন (শূন্যস্থান, সঠিক উত্তর, বর্ণনা)।',
      },
    ],
  },

  // ==================== চতুর্থ শ্রেণি (Class 4) ====================
  {
    id: 'c4-bangla',
    classLevel: 'চতুর্থ শ্রেণি',
    subject: 'আমার বাংলা বই',
    bookTitle: 'আমার বাংলা বই — চতুর্থ শ্রেণি',
    teacherGuideTitle: 'শিক্ষক সহায়িকা: আমার বাংলা বই (চতুর্থ শ্রেণি)',
    editionNote: 'NCTB · ২০২৬ সূচিপত্র অনুযায়ী ২৩টি পাঠ (পৃষ্ঠা ১–১২৫)',
    nctbPortalUrl: NCTB_TEXTBOOK_PORTAL,
    parts: [
      {
        partNumber: 1,
        partLabel: 'পার্ট ১',
        termWindow: '১ম প্রান্তিক (জানুয়ারি – এপ্রিল)',
        chapters: [
          'পাঠ ১–৪: রূপময় বাংলাদেশ (১), কেমন বড়াই (৭), শুভেচ্ছা জানাই (১১), ভাষার খেলা (১৬)',
          'পাঠ ৫–৮: জন্মেছি এই দেশে (২২), দোয়েল পাখি (২৭), একুশের কবিতা (৩৪), চিল ও বিড়াল (৩৮)',
        ],
        bookSummary: 'বাংলার ষড়ঋতু ও রূপবৈচিত্র্য, শুভেচ্ছা কার্ড লিখন, ভাষার খেলা, জাতীয় পাখি দোয়েল ও একুশের কবিতা।',
        teacherGuideSteps: [
          'রূপময় বাংলাদেশ ও একুশের কবিতা সরব পাঠে বিশ্লেষণ ও মূলভাব লিখন।',
          'যুক্তবর্ণ বিভাজন ও ভাষার খেলা অনুশীলনের মাধ্যমে ব্যাকরণ চর্চা।',
        ],
        teachingMaterials: ['বাংলার ঋতু ও দোয়েলের ছবি', 'শুভেচ্ছা কার্ড ও ব্যাকরণ চার্ট'],
        assessmentFocus: 'কবিতার মূলভাব লিখন, শব্দার্থ ও যোগ্যতাভিত্তিক প্রশ্নোত্তর।',
      },
      {
        partNumber: 2,
        partLabel: 'পার্ট ২',
        termWindow: '২য় প্রান্তিক (মে – আগস্ট)',
        chapters: [
          'পাঠ ৯–১২: বৃষ্টির ছড়া (৪৪), ময়নামতি (৪৮), বাঘখেকো শিয়ালের ছানা (৫৬), কাজলা দিদি (৬৩)',
          'পাঠ ১৩–১৫: দানবীর মুহসিন (৬৮), অমল ও দইওয়ালা (৭৩), প্রিয় স্বাধীনতা (৭৯)',
        ],
        bookSummary: 'ঐতিহাসিক ময়নামতি প্রত্নতত্ত্ব, কাজলা দিদি কবিতা, দানবীর মুহসিন, নাট্যাংশ অমল ও দইওয়ালা এবং প্রিয় স্বাধীনতা।',
        teacherGuideSteps: [
          'যতীন্দ্রমোহন বাগচীর "কাজলা দিদি" আবৃত্তি ও "অমল ও দইওয়ালা" নাট্যাংশ অভিনয়।',
          'হাজী মুহাম্মদ মুহসিনের উদারতা ও ময়নামতির ঐতিহাসিক নিদর্শন আলোচনা।',
        ],
        teachingMaterials: ['ময়নামতির ছবি', 'নাট্যাংশ সংলাপ কার্ড'],
        assessmentFocus: 'যোগ্যতাভিত্তিক অনুচ্ছেদ বিশ্লেষণ ও বিরামচিহ্ন শুদ্ধিকরণ।',
      },
      {
        partNumber: 3,
        partLabel: 'পার্ট ৩',
        termWindow: '৩য় প্রান্তিক (সেপ্টেম্বর – ডিসেম্বর)',
        chapters: [
          'পাঠ ১৬–১৯: সোনার থালা (৮৩), লিচু-চোর (৮৯), মহীয়সী নারী (৯৪), লাল জামা (৯৯)',
          'পাঠ ২০–২৩: চারদিকে দেখি (১০৪), ভয় পেয়ো না (১০৯), খলিফা উমর (রা) (১১৩), পাঠাগারের সদস্য হই (১২০–১২৫)',
        ],
        bookSummary: 'কাজী নজরুলের লিচু-চোর, মহীয়সী নারী বেগম রোকেয়া ও নারী জাগরণ, খলিফা উমর (রা)-এর ন্যায়বিচার ও পাঠাগারের সদস্য ফরম।',
        teacherGuideSteps: [
          '"লিচু-চোর" ছন্দে আবৃত্তি ও বেগম রোকেয়ার জীবনী থেকে প্রবন্ধ রচনা অনুশীলন।',
          'বিদ্যালয় পাঠাগার সদস্য ফরম পূরণের বাস্তব অনুশীলন।',
        ],
        teachingMaterials: ['ফরম নমুনা শীট', 'মহীয়সী নারীদের ছবি', 'মডেল রচনা কাঠামো'],
        assessmentFocus: 'অদেখা অনুচ্ছেদ, পাঠাগার ফরম পূরণ ও ২০০ শব্দের প্রবন্ধ রচনা।',
      },
    ],
  },
  {
    id: 'c4-english',
    classLevel: 'চতুর্থ শ্রেণি',
    subject: 'English for Today',
    bookTitle: 'English for Today — Class Four',
    teacherGuideTitle: "Teacher's Guide: English for Today (Class 4)",
    editionNote: 'NCTB · ২০২৬ সূচিপত্র অনুযায়ী Units 1–18 (Pages 1–88)',
    nctbPortalUrl: NCTB_TEXTBOOK_PORTAL,
    parts: [
      {
        partNumber: 1,
        partLabel: 'পার্ট ১',
        termWindow: '১ম প্রান্তিক (জানুয়ারি – এপ্রিল)',
        chapters: [
          'Units 1–3: Introducing One Another (1), Have a Great Day (4), My School Assembly (6)',
          'Units 4–6: Enjoying Annual Sports (9), The Little Doctor (12), Sounds and Numbers (18–21)',
        ],
        bookSummary: 'Introducing others, school assembly, annual sports day, health tips in The Little Doctor, and phonics/numbers.',
        teacherGuideSteps: [
          'Role-play greeting dialogues and health checkup scenes from "The Little Doctor".',
          'Teach WH-question framing from Unit 1–5 passages.',
        ],
        teachingMaterials: ['Assembly & Sports pictures', 'Grammar cue chart'],
        assessmentFocus: 'Seen Passage Q&A, WH-questions, and phonics drills.',
      },
      {
        partNumber: 2,
        partLabel: 'পার্ট ২',
        termWindow: '২য় প্রান্তিক (মে – আগস্ট)',
        chapters: [
          'Units 7–9: Telling the Time (22), My Family (27), Gardening (34)',
          'Units 10–12: A Letter to a Friend (41), A Holiday Trip (46), Making Friends (51–56)',
        ],
        bookSummary: 'Telling exact clock time (a.m./p.m.), family descriptions, school gardening, writing a friendly letter, and trips.',
        teacherGuideSteps: [
          'Practice asking and telling time with a movable clock face.',
          'Teach all 6 parts of a friendly letter using Unit 10.',
        ],
        teachingMaterials: ['Teaching clock', 'Letter template poster', 'Word cards'],
        assessmentFocus: 'Telling time, friendly letter writing, and short paragraph on My Family/Garden.',
      },
      {
        partNumber: 3,
        partLabel: 'পার্ট ৩',
        termWindow: '৩য় প্রান্তিক (সেপ্টেম্বর – ডিসেম্বর)',
        chapters: [
          'Units 13–15: Planning to Visit the Book Fair (57), Poem: Tears of the Earth (64), Environment Pollution (67)',
          'Units 16–18: Talking with a Nepalese Boy (71), The Land of Mountains (77), Caring for Others (82–88)',
        ],
        bookSummary: 'Visiting the Book Fair, Tears of the Earth poem, environment pollution, Nepal travelogue, and caring for others.',
        teacherGuideSteps: [
          'Recite "Tears of the Earth" and list practical ways to reduce pollution.',
          'Practice Unseen comprehension, rearranging sentences, and short composition.',
        ],
        teachingMaterials: ['Environment poster', 'Rearrange strips', 'Model test papers'],
        assessmentFocus: 'Unseen comprehension, rearranging sentences, and short composition.',
      },
    ],
  },
  {
    id: 'c4-math',
    classLevel: 'চতুর্থ শ্রেণি',
    subject: 'প্রাথমিক গণিত',
    bookTitle: 'প্রাথমিক গণিত — চতুর্থ শ্রেণি',
    teacherGuideTitle: 'শিক্ষক সহায়িকা: প্রাথমিক গণিত (চতুর্থ শ্রেণি)',
    editionNote: 'NCTB · ২০২৬ সূচিপত্র অনুযায়ী ১১টি অধ্যায় (পৃষ্ঠা ১–১৭৬)',
    nctbPortalUrl: NCTB_TEXTBOOK_PORTAL,
    parts: [
      {
        partNumber: 1,
        partLabel: 'পার্ট ১',
        termWindow: '১ম প্রান্তিক (জানুয়ারি – এপ্রিল)',
        chapters: [
          'অধ্যায় ১–২: সংখ্যা ও স্থানীয় মান (১–২২) এবং যোগ ও বিয়োগ (২৩–৪০)',
          'অধ্যায় ৩–৪: গুণ (৪১–৪৮) এবং ভাগ (৪৯–৬৬)',
        ],
        bookSummary: 'লক্ষ-নিযুত-কোটি পর্যন্ত সংখ্যার স্থানীয় মান, পাঁচ অঙ্কের যোগ-বিয়োগ এবং বড় সংখ্যার গুণ ও ভাগ।',
        teacherGuideSteps: [
          'কোটি পর্যন্ত স্থানীয় মানের ছক বোর্ডে এঁকে অঙ্কে ও কথায় লেখা অনুশীলন।',
          'দুই ও তিন অঙ্কের ভাজক দ্বারা ভাগের সহজ অনুমান কৌশল শেখানো।',
        ],
        teachingMaterials: ['কোটি পর্যন্ত স্থানীয় মান চার্ট', 'নম্বর ফ্লিপ কার্ড'],
        assessmentFocus: 'অঙ্কে ও কথায় লেখা এবং চার প্রক্রিয়ার যোগ্যতাভিত্তিক সমস্যা।',
      },
      {
        partNumber: 2,
        partLabel: 'পার্ট ২',
        termWindow: '২য় প্রান্তিক (মে – আগস্ট)',
        chapters: [
          'অধ্যায় ৫–৬: গাণিতিক বাক্য (৬৭–৮০) এবং গুণিতক ও গুণনীয়ক (৮১–৯৬)',
          'অধ্যায় ৭–৮: সাধারণ ভগ্নাংশ (৯৭–১১০) এবং দশমিক ভগ্নাংশ (১১১–১২০)',
        ],
        bookSummary: 'গাণিতিক বাক্য ও বন্ধনীর হিসাব, মৌলিক সংখ্যা, গ.সা.গু ও ল.সা.গু, সাধারণ ভগ্নাংশ ও দশমিক ভগ্নাংশ।',
        teacherGuideSteps: [
          '১–১০০ গ্রিডে মৌলিক সংখ্যা এবং সাধারণ ও দশমিক ভগ্নাংশের যোগ-বিয়োগ দেখানো।',
          'বন্ধনীর ( ) কাজ আগে করার নিয়ম কথার অঙ্কে প্রয়োগ।',
        ],
        teachingMaterials: ['১–১০০ গ্রিড চার্ট', 'ভগ্নাংশ ও দশমিক কার্ড'],
        assessmentFocus: 'গ.সা.গু/ল.সা.গু এবং সাধারণ ও দশমিক ভগ্নাংশের সমস্যা সমাধান।',
      },
      {
        partNumber: 3,
        partLabel: 'পার্ট ৩',
        termWindow: '৩য় প্রান্তিক (সেপ্টেম্বর – ডিসেম্বর)',
        chapters: [
          'অধ্যায় ৯: পরিমাপ — দৈর্ঘ্য, ওজন, আয়তন, সময় ও ক্ষেত্রফল (পৃ. ১২১–১৪২)',
          'অধ্যায় ১০–১১: জ্যামিতি (১৪৩–১৬৮) এবং উপাত্ত সংগ্রহ ও বিন্যস্তকরণ (১৬৯–১৭৬)',
        ],
        bookSummary: 'মেট্রিক পরিমাপ ও ক্ষেত্রফল, চাঁদার সাহায্যে কোণ-ত্রিভুজ অঙ্কন, ট্যালি ও স্তম্ভলেখ তৈরি।',
        teacherGuideSteps: [
          'বোর্ডে চাঁদা ও স্কেল ব্যবহার করে ৩০°, ৬০°, ৯০°, ১২০° কোণ ও ত্রিভুজ এঁকে দেখানো।',
          'শ্রেণির উপাত্ত দিয়ে ট্যালি সারণি ও স্তম্ভলেখ অঙ্কন অনুশীলন।',
        ],
        teachingMaterials: ['বোর্ড চাঁদা ও স্কেল', 'গ্রাফ পেপার', 'ট্যালি চার্ট'],
        assessmentFocus: 'পরিমাপ-ক্ষেত্রফল, কোণ-ত্রিভুজ অঙ্কন ও উপাত্ত স্তম্ভলেখ।',
      },
    ],
  },
  {
    id: 'c4-science',
    classLevel: 'চতুর্থ শ্রেণি',
    subject: 'প্রাথমিক বিজ্ঞান',
    bookTitle: 'প্রাথমিক বিজ্ঞান — চতুর্থ শ্রেণি',
    teacherGuideTitle: 'শিক্ষক সহায়িকা: প্রাথমিক বিজ্ঞান (চতুর্থ শ্রেণি)',
    editionNote: 'NCTB · ২০২৬ সূচিপত্র অনুযায়ী ১১টি অধ্যায় ও শব্দকোষ (পৃষ্ঠা ১–১৫১)',
    nctbPortalUrl: NCTB_TEXTBOOK_PORTAL,
    parts: [
      {
        partNumber: 1,
        partLabel: 'পার্ট ১',
        termWindow: '১ম প্রান্তিক (জানুয়ারি – এপ্রিল)',
        chapters: [
          'অধ্যায় ১–২: জীবের বৃদ্ধি ও প্রজনন (১–১১) এবং স্বাস্থ্য সুরক্ষা (১২–২৫)',
          'অধ্যায় ৩–৪: দুর্ঘটনা ও প্রাথমিক চিকিৎসা (২৬–৩৬) এবং পদার্থ (৩৭–৫২)',
        ],
        bookSummary: 'উদ্ভিদ-প্রাণীর বৃদ্ধি ও প্রজনন, পানিবাহিত রোগ ও খাবার স্যালাইন, প্রাথমিক চিকিৎসা এবং পদার্থের বৈশিষ্ট্য।',
        teacherGuideSteps: [
          'ক্লাসে সঠিক পরিমাপে খাবার স্যালাইন (ORS) তৈরি ও প্রাথমিক চিকিৎসার মহড়া।',
          'কঠিন, তরল ও বায়বীয় পদার্থের আয়তন ও ওজন পরীক্ষা প্রদর্শন।',
        ],
        teachingMaterials: ['ফার্স্ট এইড বক্স', 'লবণ-চিনি-পানি', 'উদ্ভিদ-প্রাণী চার্ট'],
        assessmentFocus: 'পানিবাহিত রোগ প্রতিকার, স্যালাইন প্রস্তুতি ও প্রাথমিক চিকিৎসা।',
      },
      {
        partNumber: 2,
        partLabel: 'পার্ট ২',
        termWindow: '২য় প্রান্তিক (মে – আগস্ট)',
        chapters: [
          'অধ্যায় ৫–৬: শক্তি (৫৩–৬৬) এবং গতি ও বল (৬৭–৭১)',
          'অধ্যায় ৭–৮: প্রাকৃতিক সম্পদ (৭২–৮৯) এবং মহাবিশ্ব (৯০–১০৮)',
        ],
        bookSummary: 'শক্তির রূপ ও সংরক্ষণ, গতি ও বল, নবায়নযোগ্য-অনবায়নযোগ্য প্রাকৃতিক সম্পদ এবং সৌরজগৎ ও চাঁদের দশা।',
        teacherGuideSteps: [
          'টর্চ ও বল দিয়ে চাঁদের দশা এবং সৌরজগতের গ্রহসমূহ প্রদর্শন।',
          'বাংলাদেশের প্রাকৃতিক সম্পদ (পানি, গ্যাস, বন, সূর্যালোক) সংরক্ষণের উপায় আলোচনা।',
        ],
        teachingMaterials: ['টর্চ ও গ্লোব', 'সৌরজগতের চার্ট', 'সম্পদ কার্ড'],
        assessmentFocus: 'শক্তি-বল, নবায়নযোগ্য সম্পদ ও চাঁদ-সৌরজগৎ বিষয়ক প্রশ্নোত্তর।',
      },
      {
        partNumber: 3,
        partLabel: 'পার্ট ৩',
        termWindow: '৩য় প্রান্তিক (সেপ্টেম্বর – ডিসেম্বর)',
        chapters: [
          'অধ্যায় ৯–১০: আবহাওয়া (১০৯–১২৫) এবং তথ্য ও প্রযুক্তি (১২৬–১৩৮)',
          'অধ্যায় ১১ ও শব্দকোষ: সমস্যা সমাধানে তথ্য ও যোগাযোগ প্রযুক্তি (১৩৯–১৪৮) ও শব্দকোষ (১৪৯–১৫১)',
        ],
        bookSummary: 'আবহাওয়ার উপাদান ও পূর্বাভাস, আধুনিক প্রযুক্তি এবং সমস্যা সমাধানে তথ্য ও যোগাযোগ প্রযুক্তি ও স্ক্র্যাচ।',
        teacherGuideSteps: [
          'দৈনিক তাপমাত্রা ও মেঘ পর্যবেক্ষণ চার্ট এবং স্ক্র্যাচ ব্লক প্রোগ্রামিং পরিচিতি।',
          'শব্দকোষ থেকে মূল বৈজ্ঞানিক পরিভাষাসমূহ পুনরালোচনা।',
        ],
        teachingMaterials: ['থার্মোমিটার/আবহাওয়া চার্ট', 'আইসিটি ও স্ক্র্যাচ পোস্টার'],
        assessmentFocus: 'আবহাওয়া উপাদান, তথ্য-যোগাযোগ প্রযুক্তি ও কাঠামোবদ্ধ উত্তর।',
      },
    ],
  },
  {
    id: 'c4-bgs',
    classLevel: 'চতুর্থ শ্রেণি',
    subject: 'বাংলাদেশ ও বিশ্বপরিচয়',
    bookTitle: 'বাংলাদেশ ও বিশ্বপরিচয় — চতুর্থ শ্রেণি',
    teacherGuideTitle: 'শিক্ষক সহায়িকা: বাংলাদেশ ও বিশ্বপরিচয় (চতুর্থ শ্রেণি)',
    editionNote: 'NCTB · ২০২৬ সূচিপত্র অনুযায়ী ১৪টি অধ্যায় ও শব্দভাণ্ডার (পৃষ্ঠা ১–১২০)',
    nctbPortalUrl: NCTB_TEXTBOOK_PORTAL,
    parts: [
      {
        partNumber: 1,
        partLabel: 'পার্ট ১',
        termWindow: '১ম প্রান্তিক (জানুয়ারি – এপ্রিল)',
        chapters: [
          'অধ্যায় ১–৩: প্রাকৃতিক ও সামাজিক পরিবেশ (১), ধর্মীয় সম্প্রীতি (৯), ছেলে-মেয়ে সমতা (১৮)',
          'অধ্যায় ৪–৫: বাংলাদেশের ক্ষুদ্র নৃগোষ্ঠী (২৫) এবং বাংলাদেশের মুক্তিযুদ্ধের পটভূমি (৩৫)',
        ],
        bookSummary: 'পরিবেশ, ধর্মীয় সম্প্রীতি, জেন্ডার সমতা, চাকমা-মারমা-সাঁওতাল-মণিপুরি সংস্কৃতি ও মুক্তিযুদ্ধের পটভূমি।',
        teacherGuideSteps: [
          'ক্ষুদ্র নৃগোষ্ঠীর উৎসব ও জীবনধারা ছকের মাধ্যমে তুলনা।',
          '১৯৫২, ১৯৬৯ ও ১৯৭১-এর মুক্তিযুদ্ধের পটভূমি সময়রেখায় উপস্থাপন।',
        ],
        teachingMaterials: ['নৃগোষ্ঠী উৎসবের ছবি', 'মুক্তিযুদ্ধ পটভূমি চার্ট'],
        assessmentFocus: 'সম্প্রীতি, ছেলে-মেয়ে সমতা ও ক্ষুদ্র নৃগোষ্ঠীর বর্ণনা।',
      },
      {
        partNumber: 2,
        partLabel: 'পার্ট ২',
        termWindow: '২য় প্রান্তিক (মে – আগস্ট)',
        chapters: [
          'অধ্যায় ৬–৮: বাংলাদেশের চিরায়ত সাংস্কৃতিক উৎসব (৪২), এশিয়ার ভৌগোলিক ও সাংস্কৃতিক বৈচিত্র্য (৪৯), সামাজিক দায়িত্ব ও নাগরিক অধিকার (৫৯)',
          'অধ্যায় ৯–১০: নৈতিক ও মানবিক গুণাবলি (৭১) এবং আমাদের দেশ (৭৭)',
        ],
        bookSummary: 'চিরায়ত সাংস্কৃতিক উৎসব, এশিয়া মহাদেশ, নাগরিক অধিকার ও দায়িত্ব, নৈতিক গুণাবলি এবং বাংলাদেশের ভূপ্রকৃতি।',
        teacherGuideSteps: [
          'শ্রেণিতে গণতান্ত্রিক উপায়ে শ্রেণিনেতা নির্বাচনের মহড়া ও এশিয়া মানচিত্র প্রদর্শন।',
          'বাংলাদেশের ভূপ্রকৃতি (পাহাড়, সোপান ও সমভূমি) মানচিত্রে দেখানো।',
        ],
        teachingMaterials: ['এশিয়া ও বাংলাদেশ মানচিত্র', 'নাগরিক অধিকার পোস্টার'],
        assessmentFocus: 'সাংস্কৃতিক উৎসব, নাগরিক অধিকার ও বাংলাদেশের ভূপ্রকৃতি।',
      },
      {
        partNumber: 3,
        partLabel: 'পার্ট ৩',
        termWindow: '৩য় প্রান্তিক (সেপ্টেম্বর – ডিসেম্বর)',
        chapters: [
          'অধ্যায় ১১–১২: বাংলাদেশের জনসংখ্যা (৮৯) এবং শ্রম ও পেশা (৯৫)',
          'অধ্যায় ১৩–১৪ ও শব্দভাণ্ডার: অর্থ ও সম্পদ (১০২), জরুরি পরিস্থিতি মোকাবিলা (১০৮) ও শব্দভাণ্ডার (১১৬–১২০)',
        ],
        bookSummary: 'বাংলাদেশের জনসংখ্যা পরিস্থিতি, সকল শ্রম-পেশার মর্যাদা, অর্থ ও রাষ্ট্রীয় সম্পদ রক্ষা এবং দুর্যোগ মোকাবিলা।',
        teacherGuideSteps: [
          'দুর্যোগকালীন জরুরি ব্যাগ প্রস্তুতি ও রাষ্ট্রীয় সম্পদ সংরক্ষণের নিয়ম আলোচনা।',
          'শব্দভাণ্ডারের মূল শব্দগুলোর পুনরালোচনা।',
        ],
        teachingMaterials: ['দুর্যোগ সচেতনতা চার্ট', 'পেশা ও সম্পদ পোস্টার'],
        assessmentFocus: 'শ্রম-পেশার মর্যাদা, জনসংখ্যা প্রভাব ও দুর্যোগ মোকাবিলা কৌশল।',
      },
    ],
  },
  {
    id: 'c4-islam',
    classLevel: 'চতুর্থ শ্রেণি',
    subject: 'ইসলাম শিক্ষা',
    bookTitle: 'ইসলাম শিক্ষা — চতুর্থ শ্রেণি',
    teacherGuideTitle: 'শিক্ষক সহায়িকা: ইসলাম শিক্ষা (চতুর্থ শ্রেণি)',
    editionNote: 'NCTB · ২০২৬ সূচিপত্র অনুযায়ী ৫টি অধ্যায় (পৃষ্ঠা ১–৭৬)',
    nctbPortalUrl: NCTB_TEXTBOOK_PORTAL,
    parts: [
      {
        partNumber: 1,
        partLabel: 'পার্ট ১',
        termWindow: '১ম প্রান্তিক (জানুয়ারি – এপ্রিল)',
        chapters: [
          'প্রথম অধ্যায়: আকাইদ ও ইবাদত — ১ম পরিচ্ছেদ: আকাইদ (১–১২); ২য় পরিচ্ছেদ: ইবাদত — সালাত, সাওম ও জাকাত (১৩–২৭)',
        ],
        bookSummary: 'আকাইদের মৌলিক বিশ্বাস (তাওহিদ, রিসালাত, আখিরাত) এবং সালাত, সাওম ও জাকাতের নিয়ম ও গুরুত্ব।',
        teacherGuideSteps: [
          'সালাতের আরকান-আহকাম ও রাকাত সংখ্যা ছকের মাধ্যমে অনুশীলন।',
          'রমজানের রোজা ও দরিদ্রের প্রতি জাকাতের সামাজিক গুরুত্ব আলোচনা।',
        ],
        teachingMaterials: ['সালাত ও আকাইদ চার্ট', 'পাঠ্যবই'],
        assessmentFocus: 'আকাইদের মূল বিশ্বাস ও সালাত-সাওমের নিয়মাবলি।',
      },
      {
        partNumber: 2,
        partLabel: 'পার্ট ২',
        termWindow: '২য় প্রান্তিক (মে – আগস্ট)',
        chapters: [
          'দ্বিতীয় অধ্যায়: নবি, রাসূল ও মহানবি (স.)-এর সাহাবিগণের জীবনচরিত (পৃ. ২৮–৪৬)',
          'তৃতীয় অধ্যায়: নৈতিক ও মানবিক গুণাবলি অর্জন (পৃ. ৪৭–৬০)',
        ],
        bookSummary: 'হযরত ইবরাহিম (আ.), ঈসা (আ.) ও মহানবি (স.)-এর সাহাবিদের আদর্শ এবং সততা, ক্ষমা, শৃঙ্খলা ও নৈতিক গুণাবলি।',
        teacherGuideSteps: [
          'সাহাবিদের জীবনচরিত থেকে ন্যায়বিচার ও আমানতদারিতার গল্প উপস্থাপন।',
          'শ্রেণিকক্ষে উত্তম চরিত্রের অনুশীলনমূলক কাজ।',
        ],
        teachingMaterials: ['জীবনী চার্ট', 'নৈতিক গুণাবলি পোস্টার'],
        assessmentFocus: 'নবি-রাসূল ও সাহাবিদের আদর্শ এবং নৈতিক প্রশ্নের উত্তর।',
      },
      {
        partNumber: 3,
        partLabel: 'পার্ট ৩',
        termWindow: '৩য় প্রান্তিক (সেপ্টেম্বর – ডিসেম্বর)',
        chapters: [
          'চতুর্থ অধ্যায়: ধর্মীয় সম্প্রীতি — সাম্প্রদায়িক সম্প্রীতি, প্রতিবেশী ও সমাজের সকলের প্রতি শ্রদ্ধা (পৃ. ৬১–৬৮)',
          'পঞ্চম অধ্যায়: জীবজগৎ ও প্রকৃতির প্রতি ভালোবাসা — উদ্ভিদ ও প্রাণীর যত্ন (পৃ. ৬৯–৭৬)',
        ],
        bookSummary: 'অন্য ধর্মের মানুষের প্রতি সম্মান ও সম্প্রীতি এবং পরিবেশের গাছপালা ও জীবজন্তুর প্রতি দয়াশীল আচরণ।',
        teacherGuideSteps: [
          'ধর্মীয় সম্প্রীতি ও পরিবেশ সংরক্ষণের ইসলামি নির্দেশনা আলোচনা।',
          'বার্ষিক পুনরালোচনা ও মডেল প্রশ্নপত্র অনুশীলন।',
        ],
        teachingMaterials: ['সম্প্রীতি ও পরিবেশ চার্ট', 'পাঠ্যবই'],
        assessmentFocus: 'ধর্মীয় সম্প্রীতি ও প্রকৃতি সুরক্ষা বিষয়ক কাঠামোবদ্ধ প্রশ্ন।',
      },
    ],
  },
  {
    id: 'c4-hindu',
    classLevel: 'চতুর্থ শ্রেণি',
    subject: 'হিন্দুধর্ম শিক্ষা',
    bookTitle: 'হিন্দুধর্ম শিক্ষা — চতুর্থ শ্রেণি',
    teacherGuideTitle: 'শিক্ষক সহায়িকা: হিন্দুধর্ম শিক্ষা (চতুর্থ শ্রেণি)',
    editionNote: 'NCTB · ২০২৬ সূচিপত্র অনুযায়ী ৫টি অধ্যায় (পৃষ্ঠা ১–১০৩)',
    nctbPortalUrl: NCTB_TEXTBOOK_PORTAL,
    parts: [
      {
        partNumber: 1,
        partLabel: 'পার্ট ১',
        termWindow: '১ম প্রান্তিক (জানুয়ারি – এপ্রিল)',
        chapters: [
          'প্রথম অধ্যায়: স্রষ্টা ও সৃষ্টি এবং উপাসনা ও প্রার্থনা — সাকার ও নিরাকার উপাসনা ও প্রার্থনা মন্ত্র (পৃ. ১–১৩)',
        ],
        bookSummary: 'স্রষ্টা ও সৃষ্টির বৈচিত্র্য এবং সাকার ও নিরাকার উপাসনা পদ্ধতি ও প্রার্থনা মন্ত্রের অর্থ অনুশীলন।',
        teacherGuideSteps: [
          'সাকার ও নিরাকার উপাসনার ধারণা সহজ উদাহরণে বুঝিয়ে দেওয়া।',
          'প্রার্থনা মন্ত্র শুদ্ধ উচ্চারণে আবৃত্তি করানো।',
        ],
        teachingMaterials: ['উপাসনা ও মন্ত্র চার্ট', 'পাঠ্যবই'],
        assessmentFocus: 'উপাসনার ধরন ও প্রার্থনা মন্ত্রের অর্থ।',
      },
      {
        partNumber: 2,
        partLabel: 'পার্ট ২',
        termWindow: '২য় প্রান্তিক (মে – আগস্ট)',
        chapters: [
          'দ্বিতীয় অধ্যায়: আদর্শ জীবনচরিত — বিশ্বামিত্র, গার্গী, রাজা শিবী, রন্তিদেব ও নচিকেতা (পৃ. ১৪–৩৩)',
          'তৃতীয় অধ্যায়: নৈতিক ও মানবিক গুণাবলি — পরোপকার, ত্যাগ, ক্ষমা ও কর্তব্যনিষ্ঠা (পৃ. ৩৪–৫৫)',
        ],
        bookSummary: 'বিদুষী গার্গী, রাজা শিবী, নচিকেতা প্রমুখের আদর্শ জীবনী এবং পরোপকার, ত্যাগ, ক্ষমা ও কর্তব্যনিষ্ঠা অনুশীলন।',
        teacherGuideSteps: [
          'রাজা শিবী ও নচিকেতার সত্য-ত্যাগের আদর্শ গল্প আকারে আলোচনা।',
          'দৈনন্দিন জীবনে পরোপকার ও ক্ষমা চর্চার উদাহরণ তৈরি।',
        ],
        teachingMaterials: ['জীবনী চার্ট', 'নৈতিক পোস্টার'],
        assessmentFocus: 'জীবনী থেকে শিক্ষণীয় দিক ও নৈতিক গুণাবলি লিখন।',
      },
      {
        partNumber: 3,
        partLabel: 'পার্ট ৩',
        termWindow: '৩য় প্রান্তিক (সেপ্টেম্বর – ডিসেম্বর)',
        chapters: [
          'চতুর্থ অধ্যায়: ধর্মগ্রন্থ, দেব-দেবী ও পূজা-পার্বণ, যোগব্যায়াম, মন্দির ও তীর্থক্ষেত্র (পৃ. ৫৬–৮৬)',
          'পঞ্চম অধ্যায়: জীবসেবা ও দেশপ্রেম — সকল জীবে সেবা ও স্বদেশপ্রেম (পৃ. ৮৭–১০৩)',
        ],
        bookSummary: 'বেদ-গীতা-রামায়ণ-মহাভারত, পূজা-পার্বণ, যোগব্যায়াম ও তীর্থক্ষেত্র পরিচিতি এবং জীবসেবা ও দেশপ্রেম।',
        teacherGuideSteps: [
          'সহজ যোগব্যায়ামের উপকারিতা এবং বাংলাদেশের প্রধান মন্দির ও তীর্থক্ষেত্রের পরিচিতি।',
          'জীবসেবা ও দেশপ্রেম নিয়ে দলীয় আলোচনা ও বার্ষিক পুনরালোচনা।',
        ],
        teachingMaterials: ['যোগব্যায়াম ও তীর্থক্ষেত্র চার্ট', 'মডেল প্রশ্নপত্র'],
        assessmentFocus: 'ধর্মগ্রন্থ, যোগব্যায়াম, তীর্থক্ষেত্র ও জীবসেবা-দেশপ্রেম।',
      },
    ],
  },
  {
    id: 'c4-religion',
    classLevel: 'চতুর্থ শ্রেণি',
    subject: 'ধর্ম ও নৈতিক শিক্ষা',
    bookTitle: 'ইসলাম / হিন্দু / বৌদ্ধ / খ্রিষ্টধর্ম শিক্ষা — চতুর্থ শ্রেণি',
    teacherGuideTitle: 'শিক্ষক সহায়িকা: ধর্ম ও নৈতিক শিক্ষা (চতুর্থ শ্রেণি)',
    editionNote: 'NCTB · ২০২৬ সূচিপত্র ভিত্তিক বিশ্বাস-উপাসনা, জীবনচরিত, নৈতিক গুণ, সম্প্রীতি ও প্রকৃতি',
    nctbPortalUrl: NCTB_TEXTBOOK_PORTAL,
    parts: [
      {
        partNumber: 1,
        partLabel: 'পার্ট ১',
        termWindow: '১ম প্রান্তিক (জানুয়ারি – এপ্রিল)',
        chapters: [
          'অধ্যায় ১: আকাইদ/মৌলিক বিশ্বাস এবং ইবাদত/উপাসনা ও প্রার্থনার পূর্ণাঙ্গ নিয়ম',
        ],
        bookSummary: 'বিশ্বাসের মৌলিক স্তম্ভসমূহ এবং নিয়মিত উপাসনা, পবিত্রতা ও পরোপকারের বিধান।',
        teacherGuideSteps: [
          'ইবাদত ও প্রার্থনার ধাপসমূহ চার্টের মাধ্যমে শেখানো।',
          'সহপাঠীদের সাথে সৌহার্দ্য ও দানশীলতার গল্প আলোচনা।',
        ],
        teachingMaterials: ['উপাসনা ধাপ চার্ট', 'পাঠ্যবই'],
        assessmentFocus: 'ইবাদত/উপাসনার নিয়মাবলি ও সংক্ষিপ্ত প্রশ্নোত্তর।',
      },
      {
        partNumber: 2,
        partLabel: 'পার্ট ২',
        termWindow: '২য় প্রান্তিক (মে – আগস্ট)',
        chapters: [
          'অধ্যায় ২: নবি, রাসূল ও আদর্শ মনীষীদের জীবনচরিত',
          'অধ্যায় ৩: নৈতিক ও মানবিক গুণাবলি (সততা, আমানতদারিতা, ক্ষমা, কর্তব্যনিষ্ঠা)',
        ],
        bookSummary: 'মহৎ জীবনচরিত থেকে শিক্ষা, আমানত রক্ষা, ক্ষমাশীলতা ও প্রতিবেশীর হক।',
        teacherGuideSteps: [
          'শ্রেণিকক্ষে সঠিক উচ্চারণে প্রার্থনা-সূরা-শ্লোক আবৃত্তি অনুশীলন।',
          'ভালো চরিত্রের উদাহরণ নিয়ে নাটিকা উপস্থাপন।',
        ],
        teachingMaterials: ['জীবনী চার্ট', 'পাঠ্যবই'],
        assessmentFocus: 'আদর্শ জীবনী ও নৈতিক প্রশ্নের উত্তর।',
      },
      {
        partNumber: 3,
        partLabel: 'পার্ট ৩',
        termWindow: '৩য় প্রান্তিক (সেপ্টেম্বর – ডিসেম্বর)',
        chapters: [
          'অধ্যায় ৪: ধর্মীয় সম্প্রীতি ও উৎসব-তীর্থক্ষেত্র',
          'অধ্যায় ৫: জীবজগৎ-প্রকৃতির প্রতি ভালোবাসা, জীবসেবা ও দেশপ্রেম',
        ],
        bookSummary: 'ধর্মীয় সম্প্রীতি, জীবসেবা ও প্রকৃতির সুরক্ষা এবং বার্ষিক প্রস্তুতি।',
        teacherGuideSteps: [
          'প্রতিটি অধ্যায়ের সারসংক্ষেপ ও গুরুত্বপূর্ণ প্রশ্নব্যাংক অনুশীলন।',
          'সকল শিক্ষার্থীর নৈতিক ও আচরণগত উন্নতি মূল্যায়ন।',
        ],
        teachingMaterials: ['সম্প্রীতি চার্ট', 'মডেল প্রশ্নপত্র'],
        assessmentFocus: 'যোগ্যতাভিত্তিক কাঠামোবদ্ধ প্রশ্ন, শূন্যস্থান ও সঠিক উত্তর।',
      },
    ],
  },

  // ==================== পঞ্চম শ্রেণি (Class 5) ====================
  {
    id: 'c5-bangla',
    classLevel: 'পঞ্চম শ্রেণি',
    subject: 'আমার বাংলা বই',
    bookTitle: 'আমার বাংলা বই — পঞ্চম শ্রেণি',
    teacherGuideTitle: 'শিক্ষক সহায়িকা: আমার বাংলা বই (পঞ্চম শ্রেণি)',
    editionNote: 'NCTB · ২০২৬ সূচিপত্র অনুযায়ী ২৩টি পাঠ (পৃষ্ঠা ১–১৩৪)',
    nctbPortalUrl: NCTB_TEXTBOOK_PORTAL,
    parts: [
      {
        partNumber: 1,
        partLabel: 'পার্ট ১',
        termWindow: '১ম প্রান্তিক (জানুয়ারি – এপ্রিল)',
        chapters: [
          'পাঠ ১–৪: বৈচিত্র্যময় বাংলাদেশ (১), তিতুমীর (৬), দূরের পাল্লা (১৯), পত্র লিখি (২৪)',
          'পাঠ ৫–৮: ঠিক আছে (২৮), সুখু আর দুখু (৩২), সাইক্লোন (৩৮), রয়েল বেঙ্গল টাইগার (৪২–৪৬)',
        ],
        bookSummary: 'বৈচিত্র্যময় বাংলাদেশ, বীর তিতুমীর, দূরের পাল্লা কবিতা, পত্র লিখন, সুখু আর দুখু, সাইক্লোন ও সুন্দরবনের রয়েল বেঙ্গল টাইগার।',
        teacherGuideSteps: [
          'তিতুমীর ও বৈচিত্র্যময় বাংলাদেশ পাঠ বিশ্লেষণ এবং দূরের পাল্লা কবিতার ছন্দ আবৃত্তি।',
          'পত্র লেখার নিয়ম ও সাইক্লোন-সুন্দরবন সংরক্ষণের ওপর প্রশ্নোত্তর।',
        ],
        teachingMaterials: ['বাংলাদেশের মানচিত্র', 'সুন্দরবন ও তিতুমীর চার্ট', 'পত্র নমুনা'],
        assessmentFocus: 'পাঠ্য ও অদেখা অনুচ্ছেদের প্রশ্নোত্তর, কবিতার মূলভাব ও পত্র লিখন।',
      },
      {
        partNumber: 2,
        partLabel: 'পার্ট ২',
        termWindow: '২য় প্রান্তিক (মে – আগস্ট)',
        chapters: [
          'পাঠ ৯–১২: টুকটুক ও চিকু (৪৭), রাখাল ছেলে (৫৩), কুটির শিল্প (৫৭), শিষ্যের সাধনা (৬৩)',
          'পাঠ ১৩–১৫: পাখির মতো (৬৯), কুপোকাত (৭৪), সংকল্প (৮৪–৮৯)',
        ],
        bookSummary: 'রাখাল ছেলে ও সংকল্প কবিতা, বাংলার কুটির শিল্প, শিষ্যের সাধনা ও ব্যাকরণ-বিরামচিহ্ন অনুশীলন।',
        teacherGuideSteps: [
          'জসীমউদ্‌দীনের "রাখাল ছেলে" ও কাজী নজরুল ইসলামের "সংকল্প" আবৃত্তি ও ভাবার্থ লিখন।',
          'কুটির শিল্প (শখের হাঁড়ি, নকশিকাঁথা, তাঁত) নিয়ে প্রকল্প কাজ।',
        ],
        teachingMaterials: ['কুটির শিল্প নমুনা', 'কবিতার মূলভাব চার্ট'],
        assessmentFocus: 'বিরামচিহ্ন, এক কথায় প্রকাশ ও কবিতার মূলভাব (৫ বাক্যে)।',
      },
      {
        partNumber: 3,
        partLabel: 'পার্ট ৩',
        termWindow: '৩য় প্রান্তিক (সেপ্টেম্বর – ডিসেম্বর)',
        chapters: [
          'পাঠ ১৬–১৯: স্মরণীয় যাঁরা বরণীয় যাঁরা (৯০), মাটির নিচে পুরানো নগর (৯৮), ইচ্ছামতী (১০২), ভাষার খেলা (১০৭)',
          'পাঠ ২০–২৩: শিক্ষাগুরুর মর্যাদা (১১২), বিদায় হজের ভাষণ (১১৯), আমরা তোমাদের ভুলব না (১২৪), পোস্টার লিখি, প্ল্যাকার্ড লিখি (১৩০–১৩৪)',
        ],
        bookSummary: 'শহিদ বুদ্ধিজীবী, উয়ারী-বটেশ্বর, শিক্ষাগুরুর মর্যাদা, বিদায় হজের ভাষণ, সাত বীরশ্রেষ্ঠ এবং পোস্টার-প্ল্যাকার্ড-প্রবন্ধ রচনা।',
        teacherGuideSteps: [
          'উয়ারী-বটেশ্বর প্রত্নতত্ত্ব ও বিদায় হজের মানবতা সনদ আলোচনা।',
          'পোস্টার-প্ল্যাকার্ড তৈরি, ফরম পূরণ ও সমাপনী মডেল টেস্ট অনুশীলন।',
        ],
        teachingMaterials: ['উয়ারী-বটেশ্বর ও বীরশ্রেষ্ঠ ছবি', 'পোস্টার/মডেল প্রশ্নব্যাংক'],
        assessmentFocus: 'পূর্ণাঙ্গ মূল্যায়ন: অনুচ্ছেদ, আবেদনপত্র, পোস্টার-প্ল্যাকার্ড ও প্রবন্ধ রচনা।',
      },
    ],
  },
  {
    id: 'c5-english',
    classLevel: 'পঞ্চম শ্রেণি',
    subject: 'English for Today',
    bookTitle: 'English for Today — Class Five',
    teacherGuideTitle: "Teacher's Guide: English for Today (Class 5)",
    editionNote: 'NCTB · ২০২৬ সূচিপত্র অনুযায়ী Units 1–20 (Pages 1–112)',
    nctbPortalUrl: NCTB_TEXTBOOK_PORTAL,
    parts: [
      {
        partNumber: 1,
        partLabel: 'পার্ট ১',
        termWindow: '১ম প্রান্তিক (জানুয়ারি – এপ্রিল)',
        chapters: [
          'Units 1–4: At the Library (1), Our School Garden (7), Be Quiet, Please (12), My Home District (16)',
          'Units 5–7: Student Council (24), An Email from Indonesia (30), The Sundarbans (35–38)',
        ],
        bookSummary: 'At the library, school garden, classroom manners, Kishoreganj home district, Student Council, email & The Sundarbans.',
        teacherGuideSteps: [
          'Highlight Kishoreganj landmarks and Sundarbans mangrove facts for WH-questions.',
          'Practice email formatting from Unit 6.',
        ],
        teachingMaterials: ['Home District & Sundarbans maps', 'Email format template'],
        assessmentFocus: 'Seen Passage Q&A, WH-Questions, Email & Short Composition.',
      },
      {
        partNumber: 2,
        partLabel: 'পার্ট ২',
        termWindow: '২য় প্রান্তিক (মে – আগস্ট)',
        chapters: [
          'Units 8–11: A Field Trip to Remember (39), Get Ready to Listen (47), Poem: The Swing (52), Making Requests (54)',
          'Units 12–14: Eating Healthy (61), Quality Time Together (69), The Champion Girl (74–78)',
        ],
        bookSummary: 'Field trips, active listening, The Swing poem, polite requests, Food Pyramid (Eating Healthy) & The Champion Girl.',
        teacherGuideSteps: [
          'Draw the Food Pyramid tiers from Unit 12 and drill polite modals (Could you/Would you).',
          'Practice poem recitation ("The Swing") and unseen reading strategies.',
        ],
        teachingMaterials: ['Food Pyramid poster', 'Polite request strips'],
        assessmentFocus: 'Food Pyramid Q&A, WH-Questions, Polite requests & Friendly letter.',
      },
      {
        partNumber: 3,
        partLabel: 'পার্ট ৩',
        termWindow: '৩য় প্রান্তিক (সেপ্টেম্বর – ডিসেম্বর)',
        chapters: [
          'Units 15–17: Poem: The Secret Song (79), The Giving Tree (82), The Air We Share (91)',
          'Units 18–20: Nakshi Kantha (97), The Wind and the Sun (100), Writing a Story (106–112)',
        ],
        bookSummary: 'The Secret Song, The Giving Tree, clean air awareness, Nakshi Kantha heritage, Aesop\'s fable & story writing.',
        teacherGuideSteps: [
          'Role-play "The Wind and the Sun" and guide 3-part story writing (Unit 20).',
          'Conduct full model test practice (Seen, Unseen, WH-Q, Rearrange, Letter, Form, Story).',
        ],
        teachingMaterials: ['Nakshi Kantha design cards', 'Story frames', 'Model papers'],
        assessmentFocus: 'Full 100-mark assessment (Seen, Unseen, WH-Q, Rearrange, Letter, Story).',
      },
    ],
  },
  {
    id: 'c5-math',
    classLevel: 'পঞ্চম শ্রেণি',
    subject: 'প্রাথমিক গণিত',
    bookTitle: 'প্রাথমিক গণিত — পঞ্চম শ্রেণি',
    teacherGuideTitle: 'শিক্ষক সহায়িকা: প্রাথমিক গণিত (পঞ্চম শ্রেণি)',
    editionNote: 'NCTB · ২০২৬ সূচিপত্র অনুযায়ী ১০টি অধ্যায় (পৃষ্ঠা ১–১৮০)',
    nctbPortalUrl: NCTB_TEXTBOOK_PORTAL,
    parts: [
      {
        partNumber: 1,
        partLabel: 'পার্ট ১',
        termWindow: '১ম প্রান্তিক (জানুয়ারি – এপ্রিল)',
        chapters: [
          'অধ্যায় ১–২: গুণ ও ভাগ (১–১৬) এবং গাণিতিক বাক্য (১৭–৩০)',
          'অধ্যায় ৩: গুণিতক ও গুণনীয়ক — ল.সা.গু ও গ.সা.গু (পৃ. ৩১–৪৮)',
        ],
        bookSummary: 'সহজ পদ্ধতিতে গুণ ও বড় সংখ্যার ভাগ, বন্ধনী ও ঐকিক নিয়মসহ গাণিতিক বাক্য এবং ল.সা.গু ও গ.সা.গু।',
        teacherGuideSteps: [
          'বন্ধনী ও ঐকিক নিয়মের সমস্যা ধাপে ধাপে বোর্ডে সমাধান।',
          'ল.সা.গু ("ন্যূনতম/একত্রে") ও গ.সা.গু ("সর্বাধিক/সমান ভাগে") চেনার সূত্র অনুশীলন।',
        ],
        teachingMaterials: ['মৌলিক উৎপাদক বৃক্ষ চার্ট', 'কথার অঙ্ক কার্ড'],
        assessmentFocus: 'গুণ-ভাগ, গাণিতিক বাক্য ও ল.সা.গু/গ.সা.গু সংক্রান্ত যোগ্যতাভিত্তিক অঙ্ক।',
      },
      {
        partNumber: 2,
        partLabel: 'পার্ট ২',
        termWindow: '২য় প্রান্তিক (মে – আগস্ট)',
        chapters: [
          'অধ্যায় ৪–৫: সাধারণ ভগ্নাংশ (৪৯–৬২) এবং দশমিক ভগ্নাংশ (৬৩–৯০)',
          'অধ্যায় ৬–৭: শতকরা (৯১–১০৪) এবং গড় (১০৫–১১৪)',
        ],
        bookSummary: 'সাধারণ ভগ্নাংশের গুণ-ভাগ, দশমিকের গুণ-ভাগ, শতকরা-লাভ-ক্ষতি-সরল মুনাফা এবং গড় নির্ণয়।',
        teacherGuideSteps: [
          '১০০ ঘরের গ্রিডে শতকরা ও মুনাফার সূত্র বাস্তব উদাহরণে প্রয়োগ।',
          'ভগ্নাংশের "উল্টে গুণ" ও দশমিক বিন্দু স্থাপনের নিয়ম হাতে-কলমে বোঝানো।',
        ],
        teachingMaterials: ['১০০ গ্রিড পেপার', 'ভগ্নাংশ বোর্ড', 'সূত্র চার্ট'],
        assessmentFocus: 'ভগ্নাংশ, দশমিক, শতকরা-মুনাফা এবং গড় সংক্রান্ত সৃজনশীল অঙ্ক।',
      },
      {
        partNumber: 3,
        partLabel: 'পার্ট ৩',
        termWindow: '৩য় প্রান্তিক (সেপ্টেম্বর – ডিসেম্বর)',
        chapters: [
          'অধ্যায় ৮: পরিমাপ — দৈর্ঘ্য, ওজন, আয়তন ও ক্ষেত্রফল (পৃ. ১১৫–১৪৮)',
          'অধ্যায় ৯–১০: জ্যামিতি (১৪৯–১৭০) এবং উপাত্ত বিন্যস্তকরণ (১৭১–১৮০)',
        ],
        bookSummary: 'মেট্রিক পরিমাপ ও ত্রিভুজ-আয়তের ক্ষেত্রফল, চতুর্ভুজ ও বৃত্ত জ্যামিতি এবং আয়তলেখ ও জনসংখ্যার ঘনত্ব।',
        teacherGuideSteps: [
          'কম্পাস, চাঁদা ও ত্রিকোণী সেট দিয়ে বোর্ডে বৃত্ত ও চতুর্ভুজ অঙ্কন ও বৈশিষ্ট্য লিখন।',
          'গ্রাফ পেপারে শ্রেণিব্যবধান অনুযায়ী আয়তলেখ আঁকা অনুশীলন।',
        ],
        teachingMaterials: ['বোর্ড জ্যামিতি সেট', 'গ্রাফ পেপার', 'মডেল প্রশ্নব্যাংক'],
        assessmentFocus: 'ক্ষেত্রফল, জ্যামিতি চিত্র ও ৩টি বৈশিষ্ট্য এবং আয়তলেখ।',
      },
    ],
  },
  {
    id: 'c5-science',
    classLevel: 'পঞ্চম শ্রেণি',
    subject: 'প্রাথমিক বিজ্ঞান',
    bookTitle: 'প্রাথমিক বিজ্ঞান — পঞ্চম শ্রেণি',
    teacherGuideTitle: 'শিক্ষক সহায়িকা: প্রাথমিক বিজ্ঞান (পঞ্চম শ্রেণি)',
    editionNote: 'NCTB · ২০২৬ সূচিপত্র অনুযায়ী ১৩টি অধ্যায় ও শব্দকোষ (পৃষ্ঠা ১–১৫৯)',
    nctbPortalUrl: NCTB_TEXTBOOK_PORTAL,
    parts: [
      {
        partNumber: 1,
        partLabel: 'পার্ট ১',
        termWindow: '১ম প্রান্তিক (জানুয়ারি – এপ্রিল)',
        chapters: [
          'অধ্যায় ১–২: জীবের আবাসস্থল (১–১০) ও জীব ও পরিবেশের পারস্পরিক নির্ভরশীলতা (১১–২১)',
          'অধ্যায় ৩–৪: খাদ্য (২২–৩০) ও বয়ঃসন্ধিকাল (৩১–৩৯)',
        ],
        bookSummary: 'আবাসস্থল, সালোকসংশ্লেষণ, খাদ্যশৃঙ্খল ও খাদ্যজাল, নিরাপদ-জাঙ্ক খাদ্য ও বয়ঃসন্ধিকালের পরিবর্তন ও পরিচর্যা।',
        teacherGuideSteps: [
          'বোর্ডে খাদ্যশৃঙ্খল ও খাদ্যজালের ডায়াগ্রাম এঁকে শক্তির প্রবাহ ব্যাখ্যা।',
          'সুস্থ জীবন ও বয়ঃসন্ধিকালের পরিচ্ছন্নতা সম্পর্কে বিজ্ঞানভিত্তিক আলোচনা।',
        ],
        teachingMaterials: ['খাদ্যজাল চার্ট', 'সুষম খাদ্য পোস্টার'],
        assessmentFocus: 'খাদ্যশৃঙ্খল-জাল, খাদ্য সংরক্ষণ ও বয়ঃসন্ধিকালের করণীয়।',
      },
      {
        partNumber: 2,
        partLabel: 'পার্ট ২',
        termWindow: '২য় প্রান্তিক (মে – আগস্ট)',
        chapters: [
          'অধ্যায় ৫–৭: পদার্থের গঠন (৪০–৪৭), শক্তির রূপান্তর (৪৮–৬০) ও বলের ধারণা (৬১–৭১)',
          'অধ্যায় ৮–৯: ভূমিরূপ (৭২–৮৪) ও পরিবেশ সংরক্ষণ (৮৫–৯০)',
        ],
        bookSummary: 'অণু-পরমাণু, শক্তির রূপান্তর ও তাপ সঞ্চালন, ঘর্ষণ-মহাকর্ষ বল, বাংলাদেশের ভূমিরূপ এবং ৩-R পরিবেশ সংরক্ষণ।',
        teacherGuideSteps: [
          'পরিবহন, পরিচলন ও বিকিরণ তাপ সঞ্চালন উদাহরণসহ প্রদর্শন।',
          'মাটি-নদী-পাহাড় ভূমিরূপ ও পরিবেশ সংরক্ষণের ৩-R পদ্ধতি আলোচনা।',
        ],
        teachingMaterials: ['তাপ সঞ্চালন চিত্র', 'ভূমিরূপ ও পরিবেশ পোস্টার'],
        assessmentFocus: 'পরমাণু-অণু, শক্তির রূপান্তর, বল ও পরিবেশ সংরক্ষণ।',
      },
      {
        partNumber: 3,
        partLabel: 'পার্ট ৩',
        termWindow: '৩য় প্রান্তিক (সেপ্টেম্বর – ডিসেম্বর)',
        chapters: [
          'অধ্যায় ১০–১১: পৃথিবীর গতি (৯১–১০১) ও জলবায়ু পরিবর্তন (১০২–১১৭)',
          'অধ্যায় ১২–১৩ ও শব্দকোষ: আমাদের জীবনে প্রযুক্তি (১১৮–১২৮), সমস্যা সমাধানে তথ্য ও যোগাযোগ প্রযুক্তি (১২৯–১৫৫) ও শব্দকোষ (১৫৬–১৫৯)',
        ],
        bookSummary: 'আহ্নিক ও বার্ষিক গতি, গ্রিনহাউস প্রভাব ও জলবায়ু পরিবর্তন, আধুনিক প্রযুক্তি ও আইসিটি সমস্যা সমাধান।',
        teacherGuideSteps: [
          'গ্লোব ও টর্চ ব্যবহার করে দিন-রাত ও ঋতু পরিবর্তন প্রদর্শন।',
          'জলবায়ু পরিবর্তনে করণীয় (অভিযোজন ও প্রশমন) এবং তথ্য বিনিময় আলোচনা।',
        ],
        teachingMaterials: ['গ্লোব ও টর্চ', 'জলবায়ু পরিবর্তন চার্ট', 'আইসিটি কার্ড'],
        assessmentFocus: 'পৃথিবীর গতি, জলবায়ু পরিবর্তন ও প্রযুক্তি-আইসিটি প্রশ্নোত্তর।',
      },
    ],
  },
  {
    id: 'c5-bgs',
    classLevel: 'পঞ্চম শ্রেণি',
    subject: 'বাংলাদেশ ও বিশ্বপরিচয়',
    bookTitle: 'বাংলাদেশ ও বিশ্বপরিচয় — পঞ্চম শ্রেণি',
    teacherGuideTitle: 'শিক্ষক সহায়িকা: বাংলাদেশ ও বিশ্বপরিচয় (পঞ্চম শ্রেণি)',
    editionNote: 'NCTB · ২০২৬ সূচিপত্র অনুযায়ী ১৬টি অধ্যায় ও শব্দভাণ্ডার (পৃষ্ঠা ১–১৬৪)',
    nctbPortalUrl: NCTB_TEXTBOOK_PORTAL,
    parts: [
      {
        partNumber: 1,
        partLabel: 'পার্ট ১',
        termWindow: '১ম প্রান্তিক (জানুয়ারি – এপ্রিল)',
        chapters: [
          'অধ্যায় ১–৩: জলবায়ু পরিবর্তন (১), আমরা মানুষ (৯), বাংলাদেশের ক্ষুদ্র নৃগোষ্ঠী (১৯–৩১)',
          'অধ্যায় ৪–৫: আমাদের স্মরণীয় নেতা (৩২–৪০) ও আমাদের মুক্তিযুদ্ধ (৪১–৬০)',
        ],
        bookSummary: 'জলবায়ু ও দুর্যোগ ঝুঁকি, মানুষের সমতা ও নৃগোষ্ঠীর সংস্কৃতি, স্মরণীয় নেতা এবং ১৯৭১-এর মহান মুক্তিযুদ্ধ।',
        teacherGuideSteps: [
          'মুক্তিযুদ্ধের ১১টি সেক্টর, মুজিবনগর সরকার ও বীরশ্রেষ্ঠদের ছক তৈরি।',
          'গারো, খাসি, ত্রিপুরা, ম্রো ও ওঁরাও নৃগোষ্ঠীর উৎসব ও সংস্কৃতি তুলনা।',
        ],
        teachingMaterials: ['মুক্তিযুদ্ধের সময়রেখা', 'নৃগোষ্ঠী তুলনামূলক টেবিল'],
        assessmentFocus: 'মুক্তিযুদ্ধ, স্মরণীয় নেতা ও ক্ষুদ্র নৃগোষ্ঠী বিষয়ক কাঠামোবদ্ধ প্রশ্ন।',
      },
      {
        partNumber: 2,
        partLabel: 'পার্ট ২',
        termWindow: '২য় প্রান্তিক (মে – আগস্ট)',
        chapters: [
          'অধ্যায় ৬–৮: বাংলাদেশের ঐতিহাসিক স্থান ও নিদর্শন (৬১), দক্ষিণ এশিয়ার সাংস্কৃতিক বৈচিত্র্য (৭৭), আঞ্চলিক ও আন্তর্জাতিক সংস্থা (৮৭)',
          'অধ্যায় ৯–১০: রাষ্ট্র এবং সমাজে আমার অধিকার ও কর্তব্য (৯৪) ও নৈতিক ও সামাজিক আচরণ (১১০–১১৪)',
        ],
        bookSummary: 'মহাস্থানগড়-পাহাড়পুর-ময়নামতি-লালবাগ, দক্ষিণ এশিয়া, সার্ক-জাতিসংঘ, নাগরিক অধিকার ও কর্তব্য এবং সামাজিক আচরণ।',
        teacherGuideSteps: [
          'জাতিসংঘ, ইউনিসেফ, ইউনেস্কো ও সার্কের সদস্য দেশ ও কাজ ছকে সাজানো।',
          'ঐতিহাসিক স্থানসমূহের অবস্থান মানচিত্রে চিহ্নিত করা।',
        ],
        teachingMaterials: ['ঐতিহাসিক স্থানের অ্যালবাম', 'জাতিসংঘ ও সার্ক চার্ট'],
        assessmentFocus: 'ঐতিহাসিক নিদর্শন, জাতিসংঘ-সার্ক ও অধিকার-কর্তব্য।',
      },
      {
        partNumber: 3,
        partLabel: 'পার্ট ৩',
        termWindow: '৩য় প্রান্তিক (সেপ্টেম্বর – ডিসেম্বর)',
        chapters: [
          'অধ্যায় ১১–১৩: বাংলাদেশের যোগাযোগ মানচিত্র (১১৫), বনভূমি ও প্রাকৃতিক পর্যটন স্থান (১২৬), প্রাকৃতিক সম্পদ (১৩৩)',
          'অধ্যায় ১৪–১৬ ও শব্দভাণ্ডার: জনসংখ্যা ও জনসম্পদ (১৪১), ব্যক্তিগত বাজেট ও ব্যাংক (১৪৮), জরুরি পরিস্থিতি (১৫৪) ও শব্দভাণ্ডার (১৬০–১৬৪)',
        ],
        bookSummary: 'যোগাযোগ মানচিত্র, সুন্দরবন-বনভূমি ও পর্যটন, প্রাকৃতিক সম্পদ, জনসংখ্যাকে জনসম্পদে রূপান্তর, ব্যক্তিগত বাজেট ও ব্যাংক এবং জরুরি পরিস্থিতি।',
        teacherGuideSteps: [
          'মানচিত্রে সড়ক-রেল-নৌ-আকাশ পথ এবং একটি মাসিক ব্যক্তিগত বাজেটের নমুনা তৈরি।',
          'জরুরি পরিস্থিতি (অগ্নিকাণ্ড, ভূমিকম্প, ঘূর্ণিঝড়) মহড়া ও শব্দভাণ্ডার পুনরালোচনা।',
        ],
        teachingMaterials: ['যোগাযোগ ও বনভূমি মানচিত্র', 'ব্যক্তিগত বাজেট ফরম'],
        assessmentFocus: 'যোগাযোগ-পর্যটন, জনসম্পদ, ব্যক্তিগত বাজেট ও জরুরি পরিস্থিতি।',
      },
    ],
  },
  {
    id: 'c5-islam',
    classLevel: 'পঞ্চম শ্রেণি',
    subject: 'ইসলাম শিক্ষা',
    bookTitle: 'ইসলাম শিক্ষা — পঞ্চম শ্রেণি',
    teacherGuideTitle: 'শিক্ষক সহায়িকা: ইসলাম শিক্ষা (পঞ্চম শ্রেণি)',
    editionNote: 'NCTB · ২০২৬ সূচিপত্র অনুযায়ী ৫টি অধ্যায় (পৃষ্ঠা ১–৮০)',
    nctbPortalUrl: NCTB_TEXTBOOK_PORTAL,
    parts: [
      {
        partNumber: 1,
        partLabel: 'পার্ট ১',
        termWindow: '১ম প্রান্তিক (জানুয়ারি – এপ্রিল)',
        chapters: [
          'প্রথম অধ্যায়: আকাইদ ও ইবাদত — ১ম পরিচ্ছেদ: আকাইদ (১–১২); ২য় পরিচ্ছেদ: ইবাদত — সালাত, জাকাত ও হজ (১৩–৩৫)',
        ],
        bookSummary: 'আখিরাত ও তাওহিদে বিশ্বাস এবং সালাত, জাকাত ও হজের সামাজিক, আধ্যাত্মিক ও নৈতিক তাৎপর্য।',
        teacherGuideSteps: [
          'ইসলামের পঞ্চস্তম্ভের গুরুত্ব ও হজ-জাকাতের সাম্য ও ভ্রাতৃত্ববোধ আলোচনা।',
          'সালাতের তাসবিহ-দোয়া শুদ্ধ উচ্চারণে অনুশীলন।',
        ],
        teachingMaterials: ['আকাইদ ও ইবাদত চার্ট', 'পাঠ্যবই'],
        assessmentFocus: 'ইমান, সালাত, জাকাত ও হজ বিষয়ক কাঠামোবদ্ধ প্রশ্ন।',
      },
      {
        partNumber: 2,
        partLabel: 'পার্ট ২',
        termWindow: '২য় প্রান্তিক (মে – আগস্ট)',
        chapters: [
          'দ্বিতীয় অধ্যায়: নবি, রাসূল ও মহানবি (স.)-এর সাহাবিগণের জীবনচরিত (পৃ. ৩৬–৫৩)',
          'তৃতীয় অধ্যায়: নৈতিক ও মানবিক গুণাবলি অর্জন — দেশপ্রেম, শ্রমের মর্যাদা, ক্ষমা ও সহনশীলতা (পৃ. ৫৪–৬৫)',
        ],
        bookSummary: 'নবি-রাসূল ও খোলাফায়ে রাশেদিনের জীবনী, মদিনা সনদ ও বিদায় হজের শিক্ষা এবং দেশপ্রেম ও মানবিক গুণাবলি।',
        teacherGuideSteps: [
          'খোলাফায়ে রাশেদিন ও সাহাবিদের ন্যায়পরায়ণতার দৃষ্টান্ত বিশ্লেষণ।',
          'দেশপ্রেম ও শ্রমের মর্যাদা সম্পর্কে দলীয় আলোচনা।',
        ],
        teachingMaterials: ['জীবনীভিত্তিক চার্ট', 'মূল্যবোধ পোস্টার'],
        assessmentFocus: 'সাহাবিদের জীবনাদর্শ ও নৈতিক-মানবিক গুণাবলি।',
      },
      {
        partNumber: 3,
        partLabel: 'পার্ট ৩',
        termWindow: '৩য় প্রান্তিক (সেপ্টেম্বর – ডিসেম্বর)',
        chapters: [
          'চতুর্থ অধ্যায়: ধর্মীয় সম্প্রীতি — মদিনা সনদের আলোকে শান্তি ও সহাবস্থান (পৃ. ৬৬–৭১)',
          'পঞ্চম অধ্যায়: জীবজগৎ ও প্রকৃতির প্রতি ভালোবাসা — পরিবেশ ও জীববৈচিত্র্য সংরক্ষণ (পৃ. ৭২–৮০)',
        ],
        bookSummary: 'সাম্প্রদায়িক সম্প্রীতি, প্রতিবেশী ও অমুসলিম নাগরিকদের অধিকার এবং জীবজগৎ ও প্রকৃতি সংরক্ষণের ইসলামি শিক্ষা।',
        teacherGuideSteps: [
          'মদিনা সনদের সাম্প্রদায়িক সম্প্রীতির ধারা ও বৃক্ষরোপণের সাদাকায়ে জারিয়া ব্যাখ্যা।',
          'বার্ষিক মূল্যায়ন মডেল টেস্ট অনুশীলন।',
        ],
        teachingMaterials: ['সম্প্রীতি ও প্রকৃতি চার্ট', 'মডেল টেস্ট শিট'],
        assessmentFocus: 'ধর্মীয় সম্প্রীতি ও জীবজগৎ-প্রকৃতি সংরক্ষণ বিষয়ক মূল্যায়ন।',
      },
    ],
  },
  {
    id: 'c5-hindu',
    classLevel: 'পঞ্চম শ্রেণি',
    subject: 'হিন্দুধর্ম শিক্ষা',
    bookTitle: 'হিন্দুধর্ম শিক্ষা — পঞ্চম শ্রেণি',
    teacherGuideTitle: 'শিক্ষক সহায়িকা: হিন্দুধর্ম শিক্ষা (পঞ্চম শ্রেণি)',
    editionNote: 'NCTB · ২০২৬ সূচিপত্র অনুযায়ী ৫টি অধ্যায় (পৃষ্ঠা ১–৯৬)',
    nctbPortalUrl: NCTB_TEXTBOOK_PORTAL,
    parts: [
      {
        partNumber: 1,
        partLabel: 'পার্ট ১',
        termWindow: '১ম প্রান্তিক (জানুয়ারি – এপ্রিল)',
        chapters: [
          'প্রথম অধ্যায়: সৃষ্টিকর্তা ও হিন্দুধর্মের স্বরূপ — স্রষ্টার স্বরূপ, অবতারবাদ ও হিন্দুধর্মের মূল কথা (পৃ. ১–২০)',
        ],
        bookSummary: 'সৃষ্টিকর্তা ঈশ্বরের স্বরূপ, সনাতন হিন্দুধর্মের বৈশিষ্ট্য ও মানবকল্যাণে নিত্য ও নৈমিত্তিক কর্মের ধারণা।',
        teacherGuideSteps: [
          'ঈশ্বরের সর্বব্যাপী রূপ ও সৎ কর্মের গুরুত্ব সহজ উদাহরণে আলোচনা।',
          'প্রার্থনা ও শ্লোক শুদ্ধ উচ্চারণে আবৃত্তি।',
        ],
        teachingMaterials: ['শ্লোক ও ধর্মতত্ত্ব চার্ট', 'পাঠ্যবই'],
        assessmentFocus: 'ঈশ্বরের স্বরূপ ও হিন্দুধর্মের মূল নীতিমালা।',
      },
      {
        partNumber: 2,
        partLabel: 'পার্ট ২',
        termWindow: '২য় প্রান্তিক (মে – আগস্ট)',
        chapters: [
          'দ্বিতীয় অধ্যায়: অবতার ও আদর্শ জীবনচরিত — শ্রীকৃষ্ণ, শ্রীচৈতন্য, স্বামী বিবেকানন্দ ও সারদা দেবী (পৃ. ২১–৪০)',
          'তৃতীয় অধ্যায়: নৈতিক ও মানবিক গুণাবলি — উদারতা, সংযম, সত্যনিষ্ঠা ও অসাম্প্রদায়িকতা (পৃ. ৪১–৫৫)',
        ],
        bookSummary: 'অবতার ও মহাপুরুষদের জীবনাদর্শ এবং উদারতা, সংযম, সত্যনিষ্ঠা ও অসাম্প্রদায়িক চেতনা।',
        teacherGuideSteps: [
          'স্বামী বিবেকানন্দের "জীবে প্রেম করে যেই জন" আদর্শ ও শ্রীচৈতন্যের ভক্তি-সাম্য আলোচনা।',
          'নৈতিক গুণাবলি নিয়ে কাঠামোবদ্ধ প্রশ্ন অনুশীলন।',
        ],
        teachingMaterials: ['মহাপুরুষদের জীবনী চার্ট', 'নৈতিক পোস্টার'],
        assessmentFocus: 'অবতার ও আদর্শ জীবনী এবং নৈতিক গুণাবলি।',
      },
      {
        partNumber: 3,
        partLabel: 'পার্ট ৩',
        termWindow: '৩য় প্রান্তিক (সেপ্টেম্বর – ডিসেম্বর)',
        chapters: [
          'চতুর্থ অধ্যায়: ধর্মগ্রন্থ, দেব-দেবী ও পূজা, মন্দির ও তীর্থক্ষেত্র (পৃ. ৫৬–৮১)',
          'পঞ্চম অধ্যায়: জীবসেবা ও দেশপ্রেম — মানবকল্যাণ, পরিবেশ রক্ষা ও দেশপ্রেম (পৃ. ৮২–৯৬)',
        ],
        bookSummary: 'গীতা-বেদ-উপনিষদ, দেব-দেবী ও পূজানুষ্ঠান, ঐতিহাসিক মন্দির-তীর্থক্ষেত্র এবং জীবসেবা ও স্বদেশপ্রেম।',
        teacherGuideSteps: [
          'বাংলাদেশের বিখ্যাত মন্দির ও তীর্থক্ষেত্রের (ঢাকেশ্বরী, কান্তজিউ, চন্দ্রনাথ, লাঙ্গলবন্দ) পরিচিতি।',
          'মানবসেবা ও দেশপ্রেম নিয়ে প্রবন্ধ ও সমাপনী পুনরালোচনা।',
        ],
        teachingMaterials: ['তীর্থক্ষেত্র মানচিত্র ও ছবি', 'মডেল টেস্ট শিট'],
        assessmentFocus: 'ধর্মগ্রন্থ, পূজা-তীর্থক্ষেত্র এবং জীবসেবা ও দেশপ্রেম।',
      },
    ],
  },
  {
    id: 'c5-religion',
    classLevel: 'পঞ্চম শ্রেণি',
    subject: 'ধর্ম ও নৈতিক শিক্ষা',
    bookTitle: 'ইসলাম / হিন্দু / বৌদ্ধ / খ্রিষ্টধর্ম শিক্ষা — পঞ্চম শ্রেণি',
    teacherGuideTitle: 'শিক্ষক সহায়িকা: ধর্ম ও নৈতিক শিক্ষা (পঞ্চম শ্রেণি)',
    editionNote: 'NCTB · ২০২৬ সূচিপত্র ভিত্তিক বিশ্বাস, জীবনচরিত, নৈতিকতা, সম্প্রীতি ও জীবসেবা',
    nctbPortalUrl: NCTB_TEXTBOOK_PORTAL,
    parts: [
      {
        partNumber: 1,
        partLabel: 'পার্ট ১',
        termWindow: '১ম প্রান্তিক (জানুয়ারি – এপ্রিল)',
        chapters: [
          'অধ্যায় ১: সৃষ্টিকর্তা-আকাইদ ও ইবাদত/ধর্মের স্বরূপ',
        ],
        bookSummary: 'ধর্মীয় মূল বিশ্বাসের তাৎপর্য ও ইবাদত/উপাসনার সামাজিক ও নৈতিক গুরুত্ব।',
        teacherGuideSteps: [
          'ইবাদত/প্রার্থনা কীভাবে মানুষের চরিত্রকে সুন্দর করে তা উদাহরণসহ আলোচনা।',
          'সংক্ষিপ্ত ও কাঠামোবদ্ধ প্রশ্নোত্তর লেখার নিয়ম অনুশীলন।',
        ],
        teachingMaterials: ['পাঠ্যবই', 'মূল্যবোধ চার্ট'],
        assessmentFocus: 'শূন্যস্থান, মিলকরণ ও কাঠামোবদ্ধ প্রশ্ন।',
      },
      {
        partNumber: 2,
        partLabel: 'পার্ট ২',
        termWindow: '২য় প্রান্তিক (মে – আগস্ট)',
        chapters: [
          'অধ্যায় ২: অবতার, নবি-রাসূল ও আদর্শ মনীষীদের জীবনচরিত',
          'অধ্যায় ৩: নৈতিক ও মানবিক গুণাবলি অর্জন (দেশপ্রেম, ভ্রাতৃত্ববোধ, সততা, উদারতা)',
        ],
        bookSummary: 'মহাপুরুষদের জীবনাদর্শ, দেশপ্রেম, ন্যায়পরায়ণতা ও নৈতিক মূল্যবোধ চর্চা।',
        teacherGuideSteps: [
          'নির্ধারিত পাঠ্যাংশ অর্থসহ আবৃত্তি ও অর্থের মূল শিক্ষা বিশ্লেষণ।',
          'দেশপ্রেম ও সাম্প্রদায়িক সম্প্রীতির উদাহরণ নিয়ে আলোচনা।',
        ],
        teachingMaterials: ['জীবনী চার্ট', 'পাঠ্যবই'],
        assessmentFocus: 'সঠিক উচ্চারণে পাঠ ও নৈতিক প্রশ্নের উত্তর লিখন।',
      },
      {
        partNumber: 3,
        partLabel: 'পার্ট ৩',
        termWindow: '৩য় প্রান্তিক (সেপ্টেম্বর – ডিসেম্বর)',
        chapters: [
          'অধ্যায় ৪: ধর্মীয় সম্প্রীতি, ধর্মগ্রন্থ, পূজা-উৎসব ও তীর্থক্ষেত্র',
          'অধ্যায় ৫: জীবজগৎ-প্রকৃতির প্রতি ভালোবাসা, জীবসেবা ও দেশপ্রেম',
        ],
        bookSummary: 'শান্তিপূর্ণ সহাবস্থান, জীবসেবা, প্রকৃতি সংরক্ষণ এবং বার্ষিক মূল্যায়নের সামগ্রিক প্রস্তুতি।',
        teacherGuideSteps: [
          'পুরো বইয়ের অধ্যায়ভিত্তিক প্রশ্নোত্তর পুনরালোচনা ও মডেল টেস্ট গ্রহণ।',
        ],
        teachingMaterials: ['মডেল টেস্ট শিট', 'পাঠ্যবই'],
        assessmentFocus: 'বার্ষিক চূড়ান্ত মূল্যায়ন প্রস্তুতি।',
      },
    ],
  },
];
