import { FeatureSettings, ManagedModuleKey } from '../types';

export interface ManagedModuleDef {
  key: ManagedModuleKey;
  title: string;
  subtitle: string;
}

export const MANAGED_MODULES: ManagedModuleDef[] = [
  { key: 'lesson_plan', title: 'দৈনিক পাঠ পরিকল্পনা', subtitle: 'পাঠ পরিকল্পনা, পাঠ্যপুস্তক ও শিক্ষক সহায়িকা (TG)' },
  { key: 'textbooks', title: 'পাঠ্যবই (NCTB ডিজিটাল)', subtitle: 'সূচিপত্র ও পৃষ্ঠাভিত্তিক সকল বই এবং NCTB PDF থেকে টেক্সট যুক্তকরণ' },
  { key: 'suggestions', title: 'প্রশ্নপত্র ও সাজেশন', subtitle: 'অধ্যায়ভিত্তিক প্রশ্ন ভান্ডার, সাজেশন ও A4 প্রশ্নপত্র' },
  { key: 'question_structure', title: 'প্রশ্ন কাঠামো (NCTB ২০২৬)', subtitle: 'সকল শ্রেণি ও বিষয়ের সরকারি প্রশ্ন কাঠামো ও ৫ সেট নমুনা প্রশ্ন' },
  { key: 'applications', title: 'দাপ্তরিক রিপোর্ট', subtitle: 'শিশু জরিপ, হোম ভিজিট, FLN রিপোর্ট ও ছুটি' },
  { key: 'monthly_fln', title: 'মাসিক FLN', subtitle: '১২ মাস প্রান্তিক যোগ্যতা যাচাই' },
  { key: 'terminal_competencies', title: 'প্রান্তিক যোগ্যতা', subtitle: 'শ্রেণি ও মাসভিত্তিক প্রান্তিক যোগ্যতা' },
  { key: 'evaluation', title: 'মূল্যায়ন রেকর্ড', subtitle: 'ধারাবাহিক মূল্যায়ন ও মার্কশিট' },
  { key: 'continuous_attendance', title: 'ধারাবাহিক মূল্যায়ন হাজিরা', subtitle: 'শ্রেণিভিত্তিক দৈনিক হাজিরা, PI যাচাই ও ৮৫% উপস্থিতি রেজিস্টার' },
  { key: 'school_routine', title: 'ক্লাস রুটিন ও শিক্ষাপঞ্জি', subtitle: 'সাপ্তাহিক ক্লাস রুটিন, পরীক্ষার সময়সূচি ও ২০২৬ ছুটির তালিকা' },
  { key: 'school_portal', title: 'বিদ্যালয় পোর্টাল (ভর্তি ও কর্নার)', subtitle: 'অনলাইন ভর্তি, শিক্ষার্থী ফলাফল কর্নার, শিক্ষক-এসএমসি ও গ্যালারি' },
  { key: 'certificates', title: 'সনদ ও প্রত্যয়ন', subtitle: 'প্রশংসাপত্র, ছাড়পত্র (TC)' },
  { key: 'students', title: 'শিক্ষার্থীর তথ্য', subtitle: 'প্রোফাইল তৈরি ও A4 প্রিন্ট' },
  { key: 'daily_stories', title: 'দৈনিক নৈতিক গল্প', subtitle: 'প্রতিদিন ১টি ইতিহাসভিত্তিক নৈতিক গল্প (২০০+)' },
  { key: 'cocurricular', title: 'সহপাঠ্যক্রমিক কার্যক্রম', subtitle: 'খেলা, কুইজ, ধাঁধা, বুদ্ধি ও সমস্যা সমাধান' },
  { key: 'club_management', title: 'ক্লাব পরিচালনা', subtitle: 'কাব স্কাউট, পরিবেশ, স্বাস্থ্য, বিতর্ক ও বিজ্ঞান ক্লাব' },
  { key: 'english_learning', title: 'ইংরেজি শব্দ শিখি', subtitle: '৫০০ শব্দার্থ, উচ্চারণ ও ১০০ মৌলিক বাক্য' },
];

export const DEFAULT_FEATURE_SETTINGS: FeatureSettings = {
  showNoticeTicker: true,
  tickerLabel: 'জরুরি নোটিশ',
  showHeroVisual: false,
  showDeveloperSpotlight: true,
  apkDownloadUrl: '',
  enabledModules: {
    lesson_plan: true,
    textbooks: true,
    questions: true,
    question_structure: true,
    suggestions: true,
    applications: true,
    monthly_fln: true,
    terminal_competencies: true,
    evaluation: true,
    continuous_attendance: true,
    school_routine: true,
    school_portal: true,
    certificates: true,
    students: true,
    daily_stories: true,
    cocurricular: true,
    club_management: true,
    english_learning: true,
  },
};
