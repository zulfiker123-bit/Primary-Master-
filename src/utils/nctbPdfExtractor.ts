import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist';
import { normalizeExtractedPdfText } from './bijoyToUnicode';
import { ImportedPdfBookRecord, ImportedPdfPage, ImportedTocEntry } from './textbookPdfStore';

// Bundle PDF.js worker locally for 100% offline/sandbox reliability
if (typeof window !== 'undefined' && !GlobalWorkerOptions.workerSrc) {
  GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.mjs',
    import.meta.url
  ).toString();
}

const BN_TO_EN: Record<string, string> = {
  '০': '0',
  '১': '1',
  '২': '2',
  '৩': '3',
  '৪': '4',
  '৫': '5',
  '৬': '6',
  '৭': '7',
  '৮': '8',
  '৯': '9',
};

function parseAnyDigitInt(str: string): number | null {
  const ascii = str.replace(/[০-৯]/g, (d) => BN_TO_EN[d] ?? d).trim();
  if (!/^\d+$/.test(ascii)) return null;
  const n = Number(ascii);
  return Number.isFinite(n) && n > 0 ? n : null;
}

interface TextItemLike {
  str: string;
  transform: number[];
  hasEOL?: boolean;
}

/**
 * Reconstructs readable lines & paragraphs from PDF.js text items sorted top-to-bottom, left-to-right.
 */
function reconstructPageLines(items: TextItemLike[]): string {
  const cleanItems = items
    .map((it) => ({
      str: it.str || '',
      x: Array.isArray(it.transform) ? Number(it.transform[4] || 0) : 0,
      y: Array.isArray(it.transform) ? Number(it.transform[5] || 0) : 0,
      hasEOL: Boolean(it.hasEOL),
    }))
    .filter((it) => it.str.length > 0 || it.hasEOL);

  if (cleanItems.length === 0) return '';

  // Sort top-to-bottom (higher PDF Y first), then left-to-right
  cleanItems.sort((a, b) => {
    if (Math.abs(a.y - b.y) > 3.5) {
      return b.y - a.y;
    }
    return a.x - b.x;
  });

  const lines: Array<{ y: number; text: string }> = [];
  let currentY = cleanItems[0].y;
  let currentLine = '';

  for (const it of cleanItems) {
    if (Math.abs(it.y - currentY) > 4.2) {
      if (currentLine.trim()) {
        lines.push({ y: currentY, text: currentLine.trim() });
      }
      currentY = it.y;
      currentLine = it.str;
    } else {
      if (currentLine && it.str && !currentLine.endsWith(' ') && !it.str.startsWith(' ')) {
        currentLine += ' ';
      }
      currentLine += it.str;
    }
  }
  if (currentLine.trim()) {
    lines.push({ y: currentY, text: currentLine.trim() });
  }

  // Recombine with blank lines on vertical paragraph gaps
  const out: string[] = [];
  for (let i = 0; i < lines.length; i++) {
    if (i > 0 && Math.abs(lines[i - 1].y - lines[i].y) > 18) {
      out.push('');
    }
    out.push(lines[i].text.replace(/\s{2,}/g, ' '));
  }
  return out.join('\n').trim();
}

/**
 * Scans early pages (সূচিপত্র / Table of Contents) to extract chapter/lesson -> page mappings.
 */
export function parseTocFromPages(
  pages: Array<{ pdfPage: number; text: string }>,
  totalPages: number
): ImportedTocEntry[] {
  const candidates: Array<{ title: string; startPage: number }> = [];
  const earlyPages = pages.slice(0, Math.min(12, pages.length));

  // Look for lines like:
  // "১. এই দেশ এই মানুষ ............... ১" or "Unit 1: Hello! ......... 2" or "পাঠ ১: আমার পরিচয় .... ৫"
  const tocLineRegex =
    /^(.{4,95}?)[\s.…·\-–_]{2,}([০-৯0-9]{1,3})\s*$/;
  const tocAltRegex =
    /^((?:পাঠ|অধ্যায়|অধ্যায়|ইউনিট|Unit|Lesson|Chapter)\s*[০-৯0-9]+[^0-9০-৯\n]{2,70})\s+([০-৯0-9]{1,3})\s*$/i;

  let insideTocSection = false;

  for (const p of earlyPages) {
    const lines = p.text.split('\n').map((l) => l.trim()).filter(Boolean);
    for (const line of lines) {
      if (/সূচিপত্র|সূচি|contents|table of contents/i.test(line)) {
        insideTocSection = true;
        continue;
      }

      const m = line.match(tocLineRegex) || line.match(tocAltRegex);
      if (!m) continue;

      const rawTitle = m[1].replace(/[.…·_]+$/g, '').trim();
      const pageNum = parseAnyDigitInt(m[2]);
      if (!pageNum || pageNum > totalPages + 20) continue;
      if (rawTitle.length < 3 || /^[০-৯0-9\s]+$/.test(rawTitle)) continue;

      // Avoid matching date or year numbers like "২০২৬"
      if (pageNum >= 1900 || (!insideTocSection && p.pdfPage > 8)) continue;

      candidates.push({ title: rawTitle, startPage: pageNum });
    }
  }

  // Deduplicate by startPage + title similarity and keep monotonically plausible entries
  const deduped: Array<{ title: string; startPage: number }> = [];
  const seenKey = new Set<string>();
  for (const c of candidates) {
    const key = `${c.startPage}:${c.title.slice(0, 18)}`;
    if (seenKey.has(key)) continue;
    seenKey.add(key);
    deduped.push(c);
  }

  deduped.sort((a, b) => a.startPage - b.startPage);

  return deduped.map((item, idx) => {
    const nextStart = deduped[idx + 1]?.startPage;
    const endPage =
      nextStart && nextStart > item.startPage
        ? nextStart - 1
        : Math.max(item.startPage, totalPages);
    return {
      id: `pdf-toc-${idx + 1}`,
      title: item.title,
      startPage: item.startPage,
      endPage,
    };
  });
}

export interface ExtractPdfOptions {
  bookId: string;
  classLevel: string;
  subject: string;
  bookTitle: string;
  encodingMode?: 'auto' | 'bijoy' | 'unicode';
  bookPageStartOffset?: number; // If omitted, auto-estimated cleanly (usually ~4 for NCTB cover/preface pages)
  onProgress?: (processedPages: number, totalPages: number) => void;
}

export async function extractNctbPdfBook(
  file: File,
  options: ExtractPdfOptions
): Promise<ImportedPdfBookRecord> {
  const buffer = await file.arrayBuffer();
  const loadingTask = getDocument({ data: buffer });
  const pdf = await loadingTask.promise;
  const totalPdfPages = pdf.numPages;

  const rawPages: Array<{ pdfPage: number; text: string }> = [];
  let anyBijoyUsed = false;

  for (let pNum = 1; pNum <= totalPdfPages; pNum++) {
    const page = await pdf.getPage(pNum);
    const content = await page.getTextContent();
    const reconstructed = reconstructPageLines(content.items as TextItemLike[]);
    const normalized = normalizeExtractedPdfText(
      reconstructed,
      options.encodingMode || 'auto'
    );
    if (normalized.usedBijoyConversion) anyBijoyUsed = true;

    rawPages.push({
      pdfPage: pNum,
      text: normalized.text,
    });

    if (options.onProgress) {
      options.onProgress(pNum, totalPdfPages);
    }
  }

  // 1. Try extracting embedded PDF Outline / Bookmarks if available
  const outlineEntries: ImportedTocEntry[] = [];
  try {
    const outline = await pdf.getOutline();
    if (Array.isArray(outline) && outline.length > 0) {
      for (let i = 0; i < outline.length; i++) {
        const node = outline[i];
        let destPage = i + 1;
        if (Array.isArray(node.dest) && node.dest[0]) {
          try {
            const idx = await pdf.getPageIndex(node.dest[0]);
            destPage = idx + 1;
          } catch {
            // keep fallback
          }
        }
        const normTitle = normalizeExtractedPdfText(
          node.title || '',
          options.encodingMode || 'auto'
        ).text;
        if (normTitle) {
          outlineEntries.push({
            id: `pdf-bm-${i + 1}`,
            title: normTitle,
            startPage: destPage,
            endPage: destPage,
          });
        }
      }
    }
  } catch {
    // Outline optional
  }

  // 2. Parse printed সূচিপত্র (TOC) from early pages
  const printedToc = parseTocFromPages(rawPages, totalPdfPages);

  // Estimate page offset: if printed page 1 starts around PDF page 4..7 in standard NCTB PDFs,
  // detect the first page showing standalone numeral `1` or `১` on top/bottom or after সূচিপত্র.
  let estimatedOffset = options.bookPageStartOffset ?? 0;
  if (options.bookPageStartOffset === undefined) {
    let tocEndPdfPage = 0;
    for (let i = 0; i < Math.min(10, rawPages.length); i++) {
      if (/সূচিপত্র|contents/i.test(rawPages[i].text)) {
        tocEndPdfPage = rawPages[i].pdfPage;
      }
    }
    const candidateStartIdx = rawPages.findIndex(
      (p) =>
        p.pdfPage > Math.max(2, tocEndPdfPage) &&
        p.pdfPage <= 12 &&
        /(?:^|\n)\s*(?:১|1)\s*(?:\n|$)/.test(p.text)
    );
    if (candidateStartIdx >= 0) {
      estimatedOffset = rawPages[candidateStartIdx].pdfPage - 1;
    } else if (tocEndPdfPage > 0) {
      estimatedOffset = tocEndPdfPage;
    }
  }

  const tocEntries =
    printedToc.length >= 2
      ? printedToc
      : outlineEntries.length > 0
      ? outlineEntries.map((item, idx, arr) => ({
          ...item,
          startPage: Math.max(1, item.startPage - estimatedOffset),
          endPage:
            idx + 1 < arr.length
              ? Math.max(1, arr[idx + 1].startPage - estimatedOffset - 1)
              : Math.max(1, totalPdfPages - estimatedOffset),
        }))
      : [];

  const pages: ImportedPdfPage[] = rawPages.map((rp) => ({
    pdfPage: rp.pdfPage,
    bookPage: rp.pdfPage - estimatedOffset,
    text: rp.text,
  }));

  return {
    bookId: options.bookId,
    classLevel: options.classLevel,
    subject: options.subject,
    bookTitle: options.bookTitle,
    fileName: file.name,
    totalPdfPages,
    bookPageStartOffset: estimatedOffset,
    usedBijoyConversion: anyBijoyUsed,
    tocEntries,
    pages,
    importedAt: new Date().toISOString(),
  };
}
