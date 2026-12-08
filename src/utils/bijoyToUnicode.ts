// Bijoy (SutonnyMJ / ANSI legacy font) to Unicode Bangla converter + auto-detector
// Used when importing older NCTB PDF textbooks that embed ANSI/Bijoy glyph mappings instead of Unicode Bangla.

const BIJOY_PRE_KAR = new Set(['w', 'x', 'y', 'z', '‡', '†', 'ˆ']); // ি, ী (legacy), ে, ৈ
const BIJOY_POST_PATTERN_CHARS = /[AvBwefghijklmnpqrstuvxyz†‡ˆŠŒŽ‘’“”•–—˜™š›œžŸ¡¢£¤¥¦§¨©ª«¬­®¯°±²³´µ¶·¸¹º»¼½¾¿ÀÁÂÃÄÅÆÇÈÉÊËÌÍÎÏÐÑÒÓÔÕÖ×ØÙÚÛÜÝÞßàáâãäåæçèéêëìíîïðñòóôõö÷øùúûüýþÿ]/;

const MULTI_CHAR_MAP: Array<[string, string]> = [
  ['Av', 'আ'],
  ['A', 'অ'],
  ['B', 'ই'],
  ['C', 'ঈ'],
  ['D', 'উ'],
  ['E', 'ঊ'],
  ['F', 'ঋ'],
  ['G', 'এ'],
  ['H', 'ঐ'],
  ['I', 'ও'],
  ['J', 'ঔ'],
  ['†', 'ে'],
  ['‡', 'ে'],
  ['ˆ', 'ৈ'],
  ['‰', 'ৈ'],
  ['Š', 'ৌ'],
  ['‹', 'ৌ'],
  // Two-character conjuncts / glyphs in Bijoy
  ['¶', 'ক্ষ'],
  ['·', 'ক্ষ'],
  ['¸', 'জ্ঞ'],
  ['¹', 'ঞ্জ'],
  ['º', 'ঞ্চ'],
  ['»', 'ঞ্জ'],
  ['¼', 'ট্ট'],
  ['½', 'ড্ড'],
  ['¾', 'ত্থ'],
  ['¿', 'ত্ত'],
  ['À', 'ত্র'],
  ['Á', 'দ্ভ'],
  ['Â', 'দ্ধ'],
  ['Ã', 'দ্ব'],
  ['Ä', 'দ্ম'],
  ['Å', 'ন্ধ'],
  ['Æ', 'ন্ত'],
  ['Ç', 'ন্দ'],
  ['È', 'ন্ন'],
  ['É', 'ন্ম'],
  ['Ê', 'প্ট'],
  ['Ë', 'প্ত'],
  ['Ì', 'প্ন'],
  ['Í', 'প্প'],
  ['Î', 'প্স'],
  ['Ï', 'ফ্ল'],
  ['Ð', 'ব্দ'],
  ['Ñ', 'ব্ধ'],
  ['Ò', 'ব্ব'],
  ['Ó', 'ভ্র'],
  ['Ô', 'ম্ন'],
  ['Õ', 'ম্প'],
  ['×', 'ম্ভ'],
  ['Ø', 'ম্ম'],
  ['Ù', 'ল্ক'],
  ['Ú', 'ল্গ'],
  ['Û', 'ল্ট'],
  ['Ü', 'ল্ড'],
  ['Ý', 'ল্প'],
  ['Þ', 'ল্ম'],
  ['ß', 'ল্ল'],
  ['à', 'শ্চ'],
  ['á', 'শ্ন'],
  ['â', 'শ্ম'],
  ['ã', 'শ্ল'],
  ['ä', 'ষ্ক'],
  ['å', 'ষ্ট'],
  ['æ', 'ষ্ঠ'],
  ['ç', 'ষ্ণ'],
  ['è', 'ষ্প'],
  ['é', 'ষ্ফ'],
  ['ê', 'ষ্ম'],
  ['ë', 'স্ক'],
  ['ì', 'স্ট'],
  ['í', 'স্ত'],
  ['î', 'স্থ'],
  ['ï', 'স্ন'],
  ['ð', 'স্প'],
  ['ñ', 'স্ফ'],
  ['ò', 'স্ব'],
  ['ó', 'স্ম'],
  ['ô', 'স্ল'],
  ['õ', 'হু'],
  ['ö', 'হ্ন'],
  ['÷', 'হ্ম'],
  ['ø', 'হ্ল'],
  ['ù', 'ড়'],
  ['ú', 'ঢ়'],
  ['û', 'য়'],
  ['ü', 'গু'],
  ['ý', 'শু'],
  ['þ', 'হৃ'],
  ['ÿ', '্র'],
  // Core consonants (Bijoy standard ASCII positions)
  ['K', 'ক'],
  ['L', 'খ'],
  ['M', 'গ'],
  ['N', 'ঘ'],
  ['O', 'ঙ'],
  ['P', 'চ'],
  ['Q', 'ছ'],
  ['R', 'জ'],
  ['S', 'ঝ'],
  ['T', 'ঞ'],
  ['U', 'ট'],
  ['V', 'ঠ'],
  ['W', 'ড'],
  ['X', 'ঢ'],
  ['Y', 'ণ'],
  ['Z', 'ত'],
  ['_', 'থ'],
  ['`', 'দ'],
  ['a', 'ধ'],
  ['b', 'ন'],
  ['c', 'প'],
  ['d', 'ফ'],
  ['e', 'ব'],
  ['f', 'ভ'],
  ['g', 'ম'],
  ['h', 'য'],
  ['i', 'র'],
  ['j', 'ল'],
  ['k', 'শ'],
  ['l', 'ষ'],
  ['m', 'স'],
  ['n', 'হ'],
  ['o', 'ড়'],
  ['p', 'ঢ়'],
  ['q', 'য়'],
  ['r', 'ৎ'],
  ['s', 'ং'],
  ['t', 'ঃ'],
  ['u', 'ঁ'],
  // Post/combining signs
  ['v', 'া'],
  ['w', 'ি'],
  ['x', 'ী'],
  ['y', 'ু'],
  ['z', 'ূ'],
  ['~', 'ৃ'],
  ['&', '্'],
  ['Ö', '্র'],
  ['ª', '্র'],
  ['«', '্র'],
  ['¨', '্য'],
  ['©', 'র্'],
  ['|', '।'],
];

const CHAR_REPLACE_MAP = new Map<string, string>(MULTI_CHAR_MAP);

const BANGLA_DIGITS_MAP: Record<string, string> = {
  '0': '০',
  '1': '১',
  '2': '২',
  '3': '৩',
  '4': '৪',
  '5': '৫',
  '6': '৬',
  '7': '৭',
  '8': '৮',
  '9': '৯',
};

/**
 * Heuristic check to detect whether extracted PDF text uses Bijoy/ANSI encoding
 * instead of standard Unicode Bangla.
 */
export function looksLikeBijoyBangla(text: string): boolean {
  if (!text || text.length < 16) return false;
  const unicodeBanglaMatches = text.match(/[\u0980-\u09FF]/g);
  const unicodeRatio = (unicodeBanglaMatches?.length || 0) / Math.max(1, text.length);
  if (unicodeRatio > 0.15) return false;

  // Common Bijoy sequences in Bangla textbooks ("আমার", "বাংলা", "পাঠ", "অধ্যায়", "পৃষ্ঠা")
  const bijoyClues = [
    'Avgvi',
    'evsjv',
    'cvV',
    'Aa¨vq',
    'c„ôv',
    'wkÿv',
    'cÖv_wgK',
    'MwYZ',
    'weÁvb',
    '‡kÖwY',
    '†kÖwY',
    'Kwi',
    'AwfÁZv',
  ];
  let hits = 0;
  for (const clue of bijoyClues) {
    if (text.includes(clue)) hits += 2;
  }

  // Legacy Latin-1 symbols common in SutonnyMJ PDF text streams (`‡`, `†`, `©`, `¨`, `ª`, `v`)
  const glyphClues = text.match(/[‡†ˆ‰ŠŒŽª«¨©¯°±²³´µ¶·¸¹º»¼½¾¿ÀÁÂÃÄÅÆÇÈÉÊËÌÍÎÏ]/g);
  if (glyphClues && glyphClues.length >= 4) hits += 3;

  // Mixed uppercase+lowercase consonant sequences like "cÖv", "evsjv"
  const camelTokens = text.match(/\b[A-Za-z]*[A-Z][a-z]+[A-Z]?[A-Za-z]*\b/g);
  if (camelTokens && camelTokens.length >= 6 && BIJOY_POST_PATTERN_CHARS.test(text)) hits += 1;

  return hits >= 3;
}

/**
 * Converts Bijoy/SutonnyMJ encoded string into clean Unicode Bangla, reordering
 * pre-base vowel signs (ি, ে, ৈ) and Reph (©) to logical Unicode order.
 */
export function bijoyToUnicodeBangla(input: string): string {
  if (!input) return '';

  // 1. Pre-handle multi-char sequences like "Av" -> "আ", "†...v" -> "ো", "†...Š" -> "ৌ"
  let out = '';
  let i = 0;
  while (i < input.length) {
    if (input[i] === 'A' && input[i + 1] === 'v') {
      out += 'আ';
      i += 2;
      continue;
    }

    const ch = input[i];

    // Pre-base vowel sign in Bijoy precedes the consonant (or conjunct ending with consonant)
    if (BIJOY_PRE_KAR.has(ch) && i + 1 < input.length) {
      const mappedSign = CHAR_REPLACE_MAP.get(ch) || ch;
      // Consume next consonant cluster (C (& C)* + trailing phola)
      let j = i + 1;
      let cluster = '';
      while (j < input.length) {
        const cChar = CHAR_REPLACE_MAP.get(input[j]) ?? input[j];
        cluster += cChar;
        j++;
        if (input[j] === '&' && j + 1 < input.length) {
          cluster += '্';
          j++;
          continue;
        }
        // Keep trailing ra-phola / ja-phola if immediately attached
        while (input[j] === 'Ö' || input[j] === 'ª' || input[j] === '«' || input[j] === '¨' || input[j] === 'ÿ') {
          cluster += CHAR_REPLACE_MAP.get(input[j]) ?? input[j];
          j++;
        }
        break;
      }

      // Check for split ো (`ে` + consonant + `v`=`া`) or ৌ (`ে` + consonant + `Š`)
      if (mappedSign === 'ে' && input[j] === 'v') {
        out += cluster + 'ো';
        i = j + 1;
        continue;
      }
      if (mappedSign === 'ে' && (input[j] === 'Š' || input[j] === '‹')) {
        out += cluster + 'ৌ';
        i = j + 1;
        continue;
      }

      out += cluster + mappedSign;
      i = j;
      continue;
    }

    if (CHAR_REPLACE_MAP.has(ch)) {
      out += CHAR_REPLACE_MAP.get(ch);
      i += 1;
      continue;
    }

    out += ch;
    i += 1;
  }

  // 2. Normalize standalone Reph placement: move © (`র্`) before preceding consonant cluster
  out = out.replace(/([\u0995-\u09B9\u09DC-\u09DF](?:\u09CD[\u0995-\u09B9\u09DC-\u09DF])*)([\u09BE-\u09CC]*)(র্)/g, 'র্$1$2');

  // 3. Clean spaces before Bangla punctuation and normalize digits when surrounded by Bangla text
  out = out
    .replace(/\s+([।,?!;:])/g, '$1')
    .replace(/([\u0980-\u09FF])\s+([\u09BE-\u09CD])/g, '$1$2')
    .replace(/([\u0980-\u09FF][ \t]*)([0-9]+)/g, (_m, p1, digits: string) => {
      return p1 + digits.replace(/[0-9]/g, (d) => BANGLA_DIGITS_MAP[d] ?? d);
    });

  return out;
}

export function normalizeExtractedPdfText(
  rawText: string,
  mode: 'auto' | 'bijoy' | 'unicode' = 'auto'
): { text: string; usedBijoyConversion: boolean } {
  const cleaned = rawText
    .replace(/\r\n/g, '\n')
    .replace(/\u00A0/g, ' ')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();

  if (!cleaned) {
    return { text: '', usedBijoyConversion: false };
  }

  const shouldConvert =
    mode === 'bijoy' || (mode === 'auto' && looksLikeBijoyBangla(cleaned));

  if (shouldConvert) {
    return {
      text: bijoyToUnicodeBangla(cleaned),
      usedBijoyConversion: true,
    };
  }

  return { text: cleaned, usedBijoyConversion: false };
}
