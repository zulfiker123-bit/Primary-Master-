import { FeatureSettings, ManagedModuleKey } from '../types';

export interface ManagedModuleDef {
  key: ManagedModuleKey;
  title: string;
  subtitle: string;
}

export const MANAGED_MODULES: ManagedModuleDef[] = [
  {
    key: 'continuous_attendance',
    title: 'ধারাবাহিক মূল্যায়ন হাজিরা',
    subtitle: 'শ্রেণিভিত্তিক দৈনিক হাজিরা, PI যাচাই ও ৮৫% উপস্থিতি রেজিস্টার',
  },
  {
    key: 'evaluation',
    title: 'মূল্যায়ন রেকর্ড ও রেজাল্ট',
    subtitle: 'ধারাবাহিক মূল্যায়ন, নম্বরপত্র ও প্রগতি রিপোর্ট',
  },
  {
    key: 'monthly_fln',
    title: 'মাসিক FLN (১২ মাস)',
    subtitle: '১২ মাস প্রান্তিক যোগ্যতা যাচাই ও প্রশাসনিক প্রতিবেদন',
  },
  {
    key: 'school_routine',
    title: 'ক্লাস রুটিন ও শিক্ষাপঞ্জি',
    subtitle: 'সাপ্তাহিক ক্লাস রুটিন, পরীক্ষার সময়সূচি ও ২০২৬ ছুটির তালিকা',
  },
  {
    key: 'applications',
    title: 'দাপ্তরিক রিপোর্ট ও আবেদন',
    subtitle: 'শিশু জরিপ, হোম ভিজিট, FLN রিপোর্ট ও ছুটির আবেদন',
  },
  {
    key: 'certificates',
    title: 'সনদ ও প্রত্যয়ন (TC)',
    subtitle: 'প্রশংসাপত্র, ছাড়পত্র (TC) ও অধ্যয়ন সনদ',
  },
  {
    key: 'students',
    title: 'শিক্ষার্থীর তথ্য ও হাজিরা খাতা',
    subtitle: 'প্রোফাইল, আইডি কার্ড, প্রবেশপত্র, আসন বিন্যাস ও A4 প্রিন্ট',
  },
  {
    key: 'school_portal',
    title: 'বিদ্যালয় পোর্টাল (ভর্তি ও কর্নার)',
    subtitle: 'অনলাইন ভর্তি, শিক্ষার্থী ফলাফল কর্নার, শিক্ষক-এসএমসি ও গ্যালারি',
  },
];

export const DEFAULT_FEATURE_SETTINGS: FeatureSettings = {
  showNoticeTicker: true,
  tickerLabel: 'জরুরি নোটিশ',
  showHeroVisual: false,
  showDeveloperSpotlight: true,
  apkDownloadUrl: '',
  enabledModules: {
    students: true,
    continuous_attendance: true,
    evaluation: true,
    monthly_fln: true,
    school_routine: true,
    applications: true,
    certificates: true,
    school_portal: true,
  },
};
