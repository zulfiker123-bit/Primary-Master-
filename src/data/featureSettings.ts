import { FeatureSettings, ManagedModuleKey } from '../types';

export interface ManagedModuleDef {
  key: ManagedModuleKey;
  title: string;
  subtitle: string;
}

export const MANAGED_MODULES: ManagedModuleDef[] = [
  {
    key: 'evaluation',
    title: 'পরীক্ষা মূল্যায়ন, ফলাফল ও মার্কশিট',
    subtitle: 'সহজ মার্ক এন্ট্রি, পরীক্ষার ফলাফল, মেধাক্রম ও সকল শিক্ষার্থীর মার্কশিট',
  },
  {
    key: 'certificates',
    title: 'প্রত্যয়ন পত্র, প্রশংসা পত্র ও ছাড়পত্র',
    subtitle: 'সরকারি প্রাথমিক বিদ্যালয়ের A4 ফরম্যাটে সনদ ও ছাড়পত্র তৈরি',
  },
  {
    key: 'students',
    title: 'শিক্ষার্থী তথ্য, এডমিট কার্ড ও সিট প্লান',
    subtitle: 'শিক্ষার্থী নিবন্ধন, পরীক্ষার প্রবেশপত্র ও আসন বিন্যাস',
  },
];

export const DEFAULT_FEATURE_SETTINGS: FeatureSettings = {
  apkDownloadUrl:
    'https://github.com/zulfiker123-bit/Primary-Master-/releases/latest/download/primary-master.apk',
  enabledModules: {
    students: true,
    evaluation: true,
    certificates: true,
  },
};
