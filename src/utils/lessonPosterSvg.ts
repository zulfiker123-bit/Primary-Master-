import { LessonPlanItem } from '../types';

export interface LessonPosterAsset {
  posterDataUri: string;
  posterTitle: string;
  posterSubtitle: string;
  posterCaption: string;
  illustrationTheme: string;
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function truncateText(text: string, maxLen: number): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, maxLen - 1).trim()}…`;
}

type PosterThemeKey =
  | 'bangla'
  | 'english'
  | 'math_geo'
  | 'math_num'
  | 'science_bio'
  | 'science_astro'
  | 'bgs'
  | 'religion'
  | 'health_art';

function detectPosterTheme(plan: LessonPlanItem, hay: string): PosterThemeKey {
  const s = plan.subject.toLowerCase();
  if (s.includes('english')) return 'english';
  if (s.includes('গণিত')) {
    if (/জ্যামিতি|কোণ|ত্রিভুজ|চতুর্ভুজ|বৃত্ত|পরিমাপ|ক্ষেত্রফল|আয়ত/.test(hay)) {
      return 'math_geo';
    }
    return 'math_num';
  }
  if (s.includes('বিজ্ঞান')) {
    if (/মহাবিশ্ব|সৌর|পৃথিবী|গ্রহ|আবহাওয়া|জলবায়ু|পানিচক্র|বায়ু/.test(hay)) {
      return 'science_astro';
    }
    return 'science_bio';
  }
  if (s.includes('বিশ্বপরিচয়')) return 'bgs';
  if (s.includes('ইসলাম') || s.includes('হিন্দু') || s.includes('বৌদ্ধ') || s.includes('খ্রিষ্ট') || s.includes('ধর্ম')) {
    return 'religion';
  }
  if (s.includes('স্বাস্থ্য') || s.includes('শিল্পকলা') || s.includes('ছড়া')) {
    return 'health_art';
  }
  return 'bangla';
}

function buildIllustrationMarkup(theme: PosterThemeKey, keyWords: string[]): string {
  const k1 = escapeXml(truncateText(keyWords[0] || 'মূল পাঠ', 12));
  const k2 = escapeXml(truncateText(keyWords[1] || 'অনুশীলন', 12));

  switch (theme) {
    case 'english':
      return `
        <rect x="20" y="72" width="150" height="128" rx="10" fill="#EFF6FF" stroke="#93C5FD" stroke-width="2"/>
        <rect x="30" y="84" width="38" height="38" rx="7" fill="#2563EB"/>
        <text x="49" y="110" text-anchor="middle" font-size="22" font-weight="bold" fill="#FFFFFF" font-family="sans-serif">A</text>
        <rect x="75" y="84" width="38" height="38" rx="7" fill="#059669"/>
        <text x="94" y="110" text-anchor="middle" font-size="22" font-weight="bold" fill="#FFFFFF" font-family="sans-serif">B</text>
        <rect x="120" y="84" width="38" height="38" rx="7" fill="#D97706"/>
        <text x="139" y="110" text-anchor="middle" font-size="22" font-weight="bold" fill="#FFFFFF" font-family="sans-serif">C</text>
        <rect x="30" y="132" width="128" height="24" rx="5" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="1.2"/>
        <text x="94" y="148" text-anchor="middle" font-size="11" font-weight="bold" fill="#1E3A8A" font-family="sans-serif">${k1}</text>
        <rect x="30" y="164" width="128" height="24" rx="5" fill="#DBEAFE"/>
        <text x="94" y="180" text-anchor="middle" font-size="11" font-weight="bold" fill="#1D4ED8" font-family="sans-serif">${k2}</text>
      `;

    case 'math_geo':
      return `
        <rect x="20" y="72" width="150" height="128" rx="10" fill="#F0FDF4" stroke="#86EFAC" stroke-width="2"/>
        <polygon points="56,126 30,174 82,174" fill="#10B981" fill-opacity="0.25" stroke="#047857" stroke-width="2.5"/>
        <circle cx="122" cy="112" r="24" fill="#3B82F6" fill-opacity="0.2" stroke="#1D4ED8" stroke-width="2.5"/>
        <rect x="96" y="148" width="56" height="28" rx="3" fill="#F59E0B" fill-opacity="0.25" stroke="#B45309" stroke-width="2.2"/>
        <line x1="96" y1="148" x2="152" y2="176" stroke="#B45309" stroke-width="1.5" stroke-dasharray="3 3"/>
        <text x="56" y="98" text-anchor="middle" font-size="10" font-weight="bold" fill="#065F46" font-family="sans-serif">ত্রিভুজ ও বৃত্ত</text>
      `;

    case 'math_num':
      return `
        <rect x="20" y="72" width="150" height="128" rx="10" fill="#F5F3FF" stroke="#C4B5FD" stroke-width="2"/>
        <rect x="32" y="84" width="126" height="24" rx="6" fill="#FFFFFF" stroke="#DDD6FE" stroke-width="1.2"/>
        <rect x="36" y="88" width="58" height="16" rx="3" fill="#7C3AED"/>
        <rect x="96" y="88" width="58" height="16" rx="3" fill="#EDE9FE"/>
        <text x="65" y="100" text-anchor="middle" font-size="10" font-weight="bold" fill="#FFFFFF" font-family="sans-serif">১/২ অংশ</text>
        <text x="125" y="100" text-anchor="middle" font-size="10" font-weight="bold" fill="#5B21B6" font-family="sans-serif">১/২ অংশ</text>
        <line x1="36" y1="128" x2="154" y2="128" stroke="#6D28D9" stroke-width="2"/>
        <circle cx="52" cy="128" r="7" fill="#EC4899"/>
        <circle cx="72" cy="128" r="7" fill="#EC4899"/>
        <circle cx="118" cy="128" r="7" fill="#06B6D4"/>
        <circle cx="138" cy="128" r="7" fill="#06B6D4"/>
        <line x1="36" y1="154" x2="154" y2="154" stroke="#6D28D9" stroke-width="2"/>
        <circle cx="62" cy="154" r="7" fill="#10B981"/>
        <circle cx="84" cy="154" r="7" fill="#10B981"/>
        <circle cx="106" cy="154" r="7" fill="#F59E0B"/>
        <text x="95" y="186" text-anchor="middle" font-size="11" font-weight="bold" fill="#4C1D95" font-family="sans-serif">সংখ্যা ও হিসাব চার্ট</text>
      `;

    case 'science_astro':
      return `
        <rect x="20" y="72" width="150" height="128" rx="10" fill="#0F172A" stroke="#38BDF8" stroke-width="2"/>
        <circle cx="54" cy="112" r="18" fill="#FBBF24"/>
        <circle cx="54" cy="112" r="24" fill="none" stroke="#FDE68A" stroke-width="1" stroke-dasharray="3 3"/>
        <ellipse cx="95" cy="132" rx="54" ry="26" fill="none" stroke="#38BDF8" stroke-width="1.2" stroke-dasharray="4 3"/>
        <circle cx="122" cy="112" r="11" fill="#0EA5E9"/>
        <circle cx="138" cy="100" r="4" fill="#E2E8F0"/>
        <path d="M36 168 Q70 156 100 168 T156 168" fill="none" stroke="#38BDF8" stroke-width="2.5"/>
        <text x="95" y="189" text-anchor="middle" font-size="10" font-weight="bold" fill="#BAE6FD" font-family="sans-serif">প্রকৃতি, পানি ও সৌরচক্র</text>
      `;

    case 'science_bio':
      return `
        <rect x="20" y="72" width="150" height="128" rx="10" fill="#ECFDF5" stroke="#6EE7B7" stroke-width="2"/>
        <circle cx="136" cy="96" r="14" fill="#FBBF24"/>
        <rect x="24" y="172" width="142" height="22" rx="4" fill="#78350F" fill-opacity="0.2"/>
        <line x1="88" y1="172" x2="88" y2="112" stroke="#15803D" stroke-width="4" stroke-linecap="round"/>
        <ellipse cx="66" cy="136" rx="20" ry="9" transform="rotate(-22 66 136)" fill="#22C55E"/>
        <ellipse cx="110" cy="128" rx="20" ry="9" transform="rotate(20 110 128)" fill="#16A34A"/>
        <circle cx="88" cy="104" r="12" fill="#EF4444" fill-opacity="0.85"/>
        <circle cx="88" cy="104" r="5" fill="#FDE047"/>
        <text x="95" y="187" text-anchor="middle" font-size="10" font-weight="bold" fill="#064E3B" font-family="sans-serif">জীব, উদ্ভিদ ও পরিবেশ</text>
      `;

    case 'bgs':
      return `
        <rect x="20" y="72" width="150" height="128" rx="10" fill="#F0FDF4" stroke="#4ADE80" stroke-width="2"/>
        <rect x="34" y="84" width="66" height="42" rx="4" fill="#006A4E"/>
        <circle cx="64" cy="105" r="13" fill="#F42A41"/>
        <rect x="31" y="82" width="4" height="72" rx="2" fill="#475569"/>
        <path d="M26 172 Q65 158 95 170 T164 166 L164 192 L26 192 Z" fill="#BAE6FD"/>
        <polygon points="104,162 146,162 138,172 112,172" fill="#92400E"/>
        <polygon points="124,136 124,160 140,154" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1"/>
        <text x="128" y="102" text-anchor="middle" font-size="10" font-weight="bold" fill="#065F46" font-family="sans-serif">স্বদেশ ও</text>
        <text x="128" y="116" text-anchor="middle" font-size="10" font-weight="bold" fill="#065F46" font-family="sans-serif">মুক্তিযুদ্ধ</text>
      `;

    case 'religion':
      return `
        <rect x="20" y="72" width="150" height="128" rx="10" fill="#FFFBEB" stroke="#FCD34D" stroke-width="2"/>
        <circle cx="95" cy="120" r="34" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
        <polygon points="95,90 103,110 124,110 107,122 113,142 95,130 77,142 83,122 66,110 87,110" fill="#D97706" fill-opacity="0.28" stroke="#B45309" stroke-width="1.5"/>
        <path d="M52 168 Q95 154 138 168 L138 186 Q95 174 52 186 Z" fill="#FFFFFF" stroke="#D97706" stroke-width="1.8"/>
        <line x1="95" y1="160" x2="95" y2="180" stroke="#D97706" stroke-width="1.5"/>
        <text x="95" y="194" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#92400E" font-family="sans-serif">সততা, শ্রদ্ধা ও নৈতিকতা</text>
      `;

    case 'health_art':
      return `
        <rect x="20" y="72" width="150" height="128" rx="10" fill="#FFF1F2" stroke="#FDA4AF" stroke-width="2"/>
        <ellipse cx="95" cy="128" rx="48" ry="34" fill="#FFFFFF" stroke="#FB7185" stroke-width="2.2"/>
        <circle cx="72" cy="116" r="9" fill="#EF4444"/>
        <circle cx="98" cy="110" r="9" fill="#F59E0B"/>
        <circle cx="122" cy="120" r="9" fill="#10B981"/>
        <circle cx="106" cy="142" r="9" fill="#3B82F6"/>
        <circle cx="74" cy="140" r="7" fill="#FFE4E6" stroke="#FB7185" stroke-width="1.5"/>
        <text x="95" y="185" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#9F1239" font-family="sans-serif">সুস্থতা ও সৃজনশীলতা</text>
      `;

    case 'bangla':
    default:
      return `
        <rect x="20" y="72" width="150" height="128" rx="10" fill="#ECFDF5" stroke="#6EE7B7" stroke-width="2"/>
        <rect x="30" y="82" width="60" height="44" rx="8" fill="#047857"/>
        <text x="60" y="112" text-anchor="middle" font-size="22" font-weight="bold" fill="#FFFFFF" font-family="sans-serif">অ আ</text>
        <rect x="98" y="82" width="62" height="44" rx="8" fill="#B45309"/>
        <text x="129" y="112" text-anchor="middle" font-size="21" font-weight="bold" fill="#FFFFFF" font-family="sans-serif">ক খ</text>
        <path d="M34 150 Q64 140 95 150 Q126 140 156 150 L156 186 Q126 176 95 186 Q64 176 34 186 Z" fill="#FFFFFF" stroke="#059669" stroke-width="2"/>
        <line x1="95" y1="150" x2="95" y2="186" stroke="#059669" stroke-width="1.5"/>
        <text x="64" y="168" text-anchor="middle" font-size="10" font-weight="bold" fill="#065F46" font-family="sans-serif">${k1}</text>
        <text x="126" y="168" text-anchor="middle" font-size="10" font-weight="bold" fill="#065F46" font-family="sans-serif">${k2}</text>
      `;
  }
}

export function buildLessonPosterSvg(
  plan: LessonPlanItem,
  topicHeadline: string,
  keyWords: string[]
): LessonPosterAsset {
  const hay = `${plan.subject} ${plan.chapter} ${plan.lessonTitle} ${topicHeadline}`.toLowerCase();
  const theme = detectPosterTheme(plan, hay);

  const paletteMap: Record<PosterThemeKey, { headerBg: string; accent: string; pillBg: string; label: string }> = {
    bangla: { headerBg: '#065F46', accent: '#10B981', pillBg: '#D1FAE5', label: 'বাংলা ভাষা ও সাহিত্য পোস্টার' },
    english: { headerBg: '#1E40AF', accent: '#3B82F6', pillBg: '#DBEAFE', label: 'English Classroom Poster' },
    math_geo: { headerBg: '#0F766E', accent: '#14B8A6', pillBg: '#CCFBF1', label: 'জ্যামিতি ও পরিমাপ চার্ট' },
    math_num: { headerBg: '#5B21B6', accent: '#8B5CF6', pillBg: '#EDE9FE', label: 'গণিত ও সংখ্যা ধারণা চার্ট' },
    science_astro: { headerBg: '#0369A1', accent: '#0EA5E9', pillBg: '#E0F2FE', label: 'বিজ্ঞান ও প্রকৃতি ডায়াগ্রাম' },
    science_bio: { headerBg: '#166534', accent: '#22C55E', pillBg: '#DCFCE7', label: 'জীব ও পরিবেশ বিজ্ঞান চার্ট' },
    bgs: { headerBg: '#047857', accent: '#DC2626', pillBg: '#D1FAE5', label: 'বাংলাদেশ ও মানচিত্র পোস্টার' },
    religion: { headerBg: '#92400E', accent: '#D97706', pillBg: '#FEF3C7', label: 'নৈতিক শিক্ষা ও মূল্যবোধ কার্ড' },
    health_art: { headerBg: '#9F1239', accent: '#F43F5E', pillBg: '#FFE4E6', label: 'স্বাস্থ্য ও শিল্পকলা পোস্টার' },
  };

  const palette = paletteMap[theme];
  const shortClass = escapeXml(truncateText(plan.classLevel, 18));
  const shortSubject = escapeXml(truncateText(plan.subject, 24));
  const titleLine1 = escapeXml(truncateText(topicHeadline, 24));
  const titleLine2 =
    topicHeadline.length > 24
      ? escapeXml(truncateText(topicHeadline.slice(24).trim(), 24))
      : escapeXml(truncateText(plan.term || 'NCTB পাঠভিত্তিক সহায়ক ছবি', 24));

  const w1 = escapeXml(truncateText(keyWords[0] || plan.subject, 16));
  const w2 = escapeXml(truncateText(keyWords[1] || 'দলীয় অনুশীলন', 16));
  const w3 = escapeXml(truncateText(keyWords[2] || 'মূল্যায়ন ও চর্চা', 16));

  const illustration = buildIllustrationMarkup(theme, keyWords);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="252" viewBox="0 0 360 252">
  <rect x="0" y="0" width="360" height="252" rx="14" fill="#FFFFFF"/>
  <rect x="6" y="6" width="348" height="240" rx="11" fill="#F8FAFC" stroke="${palette.accent}" stroke-width="2"/>
  <rect x="12" y="12" width="336" height="46" rx="8" fill="${palette.headerBg}"/>
  <text x="24" y="31" font-size="11" font-weight="bold" fill="#FEF08A" font-family="sans-serif">${shortClass} · ${shortSubject}</text>
  <text x="24" y="48" font-size="12" font-weight="bold" fill="#FFFFFF" font-family="sans-serif">${escapeXml(palette.label)}</text>
  ${illustration}
  <rect x="180" y="72" width="162" height="128" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
  <text x="190" y="92" font-size="10" font-weight="bold" fill="${palette.headerBg}" font-family="sans-serif">পাঠের শিরোনাম ও মূল শব্দ</text>
  <line x1="190" y1="98" x2="332" y2="98" stroke="#E2E8F0" stroke-width="1.2"/>
  <text x="190" y="114" font-size="10.5" font-weight="bold" fill="#0F172A" font-family="sans-serif">${titleLine1}</text>
  <text x="190" y="129" font-size="9.5" fill="#475569" font-family="sans-serif">${titleLine2}</text>
  <rect x="190" y="140" width="142" height="16" rx="4" fill="${palette.pillBg}"/>
  <text x="196" y="151" font-size="9" font-weight="bold" fill="#0F172A" font-family="sans-serif">• ${w1}</text>
  <rect x="190" y="160" width="142" height="16" rx="4" fill="${palette.pillBg}"/>
  <text x="196" y="171" font-size="9" font-weight="bold" fill="#0F172A" font-family="sans-serif">• ${w2}</text>
  <rect x="190" y="180" width="142" height="16" rx="4" fill="${palette.pillBg}"/>
  <text x="196" y="191" font-size="9" font-weight="bold" fill="#0F172A" font-family="sans-serif">• ${w3}</text>
  <rect x="20" y="208" width="322" height="28" rx="6" fill="#F1F5F9" stroke="#E2E8F0" stroke-width="1"/>
  <text x="181" y="226" text-anchor="middle" font-size="10" font-weight="bold" fill="#334155" font-family="sans-serif">শ্রেণিকক্ষ প্রদর্শন পোস্টার · NCTB পাঠভিত্তিক ভিজ্যুয়াল উপকরণ</text>
</svg>`;

  return {
    posterDataUri: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`,
    posterTitle: `${palette.label}: ${truncateText(topicHeadline, 52)}`,
    posterSubtitle: `${plan.classLevel} · ${plan.subject}`,
    posterCaption: `পাঠ "${truncateText(topicHeadline, 45)}"-এর জন্য রঙিন শ্রেণিকক্ষ পোস্টার ও শব্দকার্ড চিত্র`,
    illustrationTheme: palette.label,
  };
}
