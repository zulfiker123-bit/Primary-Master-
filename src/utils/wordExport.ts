/**
 * True OOXML Microsoft Word (.docx) generator from live printable DOM nodes.
 * Uses the `docx` library (genuine zipped Office Open XML) so exported files open cleanly
 * without format/corruption errors in Microsoft Word (Windows, macOS, Android, iOS),
 * WPS Office, LibreOffice Writer, and Google Docs.
 *
 * Preserves institutional letterheads, Govt Monogram & DPE logos, student photos,
 * A4 Portrait/Landscape orientation, Bengali Unicode script (`Kalpurush`),
 * bordered tables, shading/colors, col-span grids, flexbox rows, and page breaks.
 */

import {
  AlignmentType,
  BorderStyle,
  Document,
  ImageRun,
  Packer,
  PageBreak,
  PageOrientation,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableLayoutType,
  TableRow,
  TextRun,
  VerticalAlign,
  WidthType,
} from 'docx';
import { getPrintPreferences } from './printPreferences';

export interface WordExportOptions {
  orientation?: 'portrait' | 'landscape';
  marginMm?: number;
  preserveColors?: boolean;
  documentTitle?: string;
}

type WordBlock = Paragraph | Table;
type WordInlineChild = TextRun | ImageRun;
type DocxBorderStyle = (typeof BorderStyle)[keyof typeof BorderStyle];
type DocxAlignment = (typeof AlignmentType)[keyof typeof AlignmentType];

const BENGALI_FONT = {
  name: 'Kalpurush',
  ascii: 'Kalpurush',
  hAnsi: 'Kalpurush',
  cs: 'Kalpurush',
};

const A4_PORTRAIT_WIDTH_TWIPS = 11906;
const A4_PORTRAIT_HEIGHT_TWIPS = 16838;
const MM_TO_TWIPS = 56.6929;

let colorCanvasCtx: CanvasRenderingContext2D | null = null;
const UNSUPPORTED_COLOR_FN_RE = /(oklch|oklab|color-mix|light-dark|\bcolor|\blab|\blch|\bhwb)\s*\(/i;

function componentToHex(n: number): string {
  return Math.max(0, Math.min(255, Math.round(n)))
    .toString(16)
    .padStart(2, '0')
    .toUpperCase();
}

/**
 * Resolves any CSS color (including Tailwind v4 `oklch`/`color-mix`) to a clean 6-digit uppercase hex (no #).
 * Returns null if transparent or invalid.
 */
function cssColorToHex6(colorStr: string | null | undefined): string | null {
  if (!colorStr) return null;
  const trimmed = colorStr.trim();
  if (
    !trimmed ||
    trimmed === 'none' ||
    trimmed === 'initial' ||
    trimmed === 'inherit' ||
    trimmed === 'transparent'
  ) {
    return null;
  }

  // Normalize modern color functions with an offscreen canvas first
  let resolved = trimmed;
  if (UNSUPPORTED_COLOR_FN_RE.test(trimmed)) {
    try {
      if (!colorCanvasCtx && typeof document !== 'undefined') {
        const c = document.createElement('canvas');
        c.width = 1;
        c.height = 1;
        colorCanvasCtx = c.getContext('2d');
      }
      if (colorCanvasCtx) {
        colorCanvasCtx.fillStyle = '#010203';
        colorCanvasCtx.fillStyle = trimmed;
        const out = colorCanvasCtx.fillStyle;
        if (out && out !== '#010203' && !UNSUPPORTED_COLOR_FN_RE.test(out)) {
          resolved = out;
        } else {
          colorCanvasCtx.fillStyle = '#fefefe';
          colorCanvasCtx.fillStyle = trimmed;
          const out2 = colorCanvasCtx.fillStyle;
          if (out2 && out2 !== '#fefefe' && !UNSUPPORTED_COLOR_FN_RE.test(out2)) {
            resolved = out2;
          }
        }
      }
    } catch {
      return null;
    }
  }

  // Hex formats (#RGB or #RRGGBB or #RRGGBBAA)
  if (resolved.startsWith('#')) {
    const hex = resolved.slice(1).trim();
    if (hex.length === 3) {
      return (hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2]).toUpperCase();
    }
    if (hex.length === 6) {
      return hex.toUpperCase();
    }
    if (hex.length === 8) {
      if (hex.slice(6).toLowerCase() === '00') return null;
      return hex.slice(0, 6).toUpperCase();
    }
  }

  // rgb(r, g, b) or rgba(r, g, b, a) or space-separated rgb(r g b / a)
  const rgbMatch = resolved.match(
    /rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:[\s,/]+([\d.]+%?))?\s*\)/i
  );
  if (rgbMatch) {
    const r = Number(rgbMatch[1]);
    const g = Number(rgbMatch[2]);
    const b = Number(rgbMatch[3]);
    const alphaRaw = rgbMatch[4];
    let alpha = 1;
    if (alphaRaw !== undefined) {
      alpha = alphaRaw.endsWith('%')
        ? parseFloat(alphaRaw) / 100
        : parseFloat(alphaRaw);
    }
    if (!Number.isFinite(alpha) || alpha <= 0.02) return null;
    if (alpha < 0.98) {
      // Composite onto white paper background cleanly
      const wr = r * alpha + 255 * (1 - alpha);
      const wg = g * alpha + 255 * (1 - alpha);
      const wb = b * alpha + 255 * (1 - alpha);
      return `${componentToHex(wr)}${componentToHex(wg)}${componentToHex(wb)}`;
    }
    return `${componentToHex(r)}${componentToHex(g)}${componentToHex(b)}`;
  }

  return null;
}

function isDarkHex(hex6: string): boolean {
  if (!/^[0-9A-F]{6}$/.test(hex6)) return false;
  const r = parseInt(hex6.slice(0, 2), 16);
  const g = parseInt(hex6.slice(2, 4), 16);
  const b = parseInt(hex6.slice(4, 6), 16);
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return lum < 110;
}

function pxToHalfPoints(pxStr: string, fallbackHalfPt = 20): number {
  const num = parseFloat(pxStr);
  if (!Number.isFinite(num) || num <= 0) return fallbackHalfPt;
  // 1px = 0.75pt = 1.5 half-points
  return Math.max(14, Math.min(48, Math.round(num * 1.5)));
}

function mapTextAlign(align: string): DocxAlignment {
  const a = (align || '').toLowerCase();
  if (a === 'center' || a === '-webkit-center') return AlignmentType.CENTER;
  if (a === 'right' || a === 'end') return AlignmentType.RIGHT;
  if (a === 'justify') return AlignmentType.JUSTIFIED;
  return AlignmentType.LEFT;
}

function mapBorderStyle(cssStyle: string): DocxBorderStyle {
  const s = (cssStyle || '').toLowerCase();
  if (s === 'dashed') return BorderStyle.DASHED;
  if (s === 'dotted') return BorderStyle.DOTTED;
  if (s === 'double') return BorderStyle.DOUBLE;
  return BorderStyle.SINGLE;
}

function isBoldWeight(weight: string): boolean {
  const w = (weight || '').toLowerCase();
  if (w === 'bold' || w === 'bolder') return true;
  const n = Number(w);
  return Number.isFinite(n) && n >= 600;
}

function isWatermarkElement(el: HTMLElement, cls: string): boolean {
  if (cls.includes('official-watermark')) return true;
  if (
    el.getAttribute('aria-hidden') === 'true' &&
    cls.includes('pointer-events-none') &&
    cls.includes('absolute')
  ) {
    return true;
  }
  return false;
}

function shouldSkipElement(el: Element): boolean {
  if (!(el instanceof HTMLElement)) {
    return el instanceof SVGElement;
  }
  const cls = typeof el.className === 'string' ? el.className : '';
  if (
    cls.includes('no-print') ||
    isWatermarkElement(el, cls) ||
    el.tagName === 'BUTTON' ||
    el.tagName === 'INPUT' ||
    el.tagName === 'SELECT' ||
    el.tagName === 'TEXTAREA' ||
    el.tagName === 'SCRIPT' ||
    el.tagName === 'STYLE'
  ) {
    return true;
  }
  const cs = window.getComputedStyle(el);
  if (cs.display === 'none' || cs.visibility === 'hidden') return true;
  return false;
}

function hasPageBreakAfter(el: HTMLElement): boolean {
  const cls = typeof el.className === 'string' ? el.className : '';
  return (
    cls.includes('break-after-page') ||
    cls.includes('page-break') ||
    el.style.pageBreakAfter === 'always' ||
    el.style.breakAfter === 'page'
  );
}

function detectGridColumnCount(el: HTMLElement, cs: CSSStyleDeclaration): number {
  const cls = typeof el.className === 'string' ? el.className : '';

  const printMatch = cls.match(/print:grid-cols-(\d+)/);
  if (printMatch) {
    const n = Number(printMatch[1]);
    if (n >= 2 && n <= 6) return n;
  }

  const gtc = cs.gridTemplateColumns;
  if (gtc && gtc !== 'none') {
    const tracks = gtc.trim().split(/\s+/).filter(Boolean);
    if (tracks.length >= 2 && tracks.length <= 6) {
      return tracks.length;
    }
  }

  const prefixes = ['xl:grid-cols-', 'lg:grid-cols-', 'md:grid-cols-', 'sm:grid-cols-', 'grid-cols-'];
  for (const p of prefixes) {
    const regex = new RegExp(`${p.replace(':', '\\:')}(\\d+)`);
    const m = cls.match(regex);
    if (m) {
      const n = Number(m[1]);
      if (n >= 2 && n <= 6) return n;
    }
  }
  return 1;
}

function detectGridColSpan(el: HTMLElement): string | null {
  const cls = typeof el.className === 'string' ? el.className : '';
  if (!cls) return null;
  if (/(?:^|\s)(?:print:|lg:|md:|sm:)?col-span-full(?:\s|$)/.test(cls)) {
    return 'full';
  }
  const m = cls.match(/(?:^|\s)(?:print:|lg:|md:|sm:)?col-span-(\d+)(?:\s|$)/);
  return m ? m[1] : null;
}

interface EmbeddedImageData {
  bytes: Uint8Array;
  width: number;
  height: number;
}

async function loadImageBytesMap(root: HTMLElement): Promise<Map<HTMLImageElement, EmbeddedImageData>> {
  const map = new Map<HTMLImageElement, EmbeddedImageData>();
  const imgs = Array.from(root.querySelectorAll('img')).filter((img) => {
    let cur: HTMLElement | null = img;
    while (cur && cur !== root.parentElement) {
      if (shouldSkipElement(cur)) return false;
      cur = cur.parentElement;
    }
    return true;
  });

  await Promise.all(
    imgs.map(async (img) => {
      const src = img.currentSrc || img.getAttribute('src') || '';
      if (!src) return;
      try {
        const rect = img.getBoundingClientRect();
        const targetW = Math.max(18, Math.min(180, Math.round(rect.width || img.width || 44)));
        const targetH = Math.max(18, Math.min(180, Math.round(rect.height || img.height || 44)));

        const loaded = await new Promise<HTMLImageElement>((resolve, reject) => {
          const probe = new Image();
          probe.crossOrigin = 'anonymous';
          probe.onload = () => resolve(probe);
          probe.onerror = () => reject(new Error('Image load error'));
          probe.src = src;
        });

        const nw = Math.max(1, loaded.naturalWidth || targetW * 2);
        const nh = Math.max(1, loaded.naturalHeight || targetH * 2);
        const maxCanvasDim = 360;
        const scale = Math.min(1, maxCanvasDim / Math.max(nw, nh));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(nw * scale));
        canvas.height = Math.max(1, Math.round(nh * scale));
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.drawImage(loaded, 0, 0, canvas.width, canvas.height);

        const blob = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob((b) => resolve(b), 'image/png')
        );
        if (!blob) return;
        const buf = await blob.arrayBuffer();
        map.set(img, {
          bytes: new Uint8Array(buf),
          width: targetW,
          height: targetH,
        });
      } catch {
        // Gracefully skip unfetchable cross-origin images
      }
    })
  );

  return map;
}

interface ElementBorderSpec {
  top?: { style: DocxBorderStyle; size: number; color: string };
  bottom?: { style: DocxBorderStyle; size: number; color: string };
  left?: { style: DocxBorderStyle; size: number; color: string };
  right?: { style: DocxBorderStyle; size: number; color: string };
  hasAny: boolean;
}

function readElementBorders(cs: CSSStyleDeclaration): ElementBorderSpec {
  const out: ElementBorderSpec = { hasAny: false };
  (['top', 'right', 'bottom', 'left'] as const).forEach((side) => {
    const cap = side.charAt(0).toUpperCase() + side.slice(1);
    const w = parseFloat(cs[`border${cap}Width` as keyof CSSStyleDeclaration] as string);
    const s = cs[`border${cap}Style` as keyof CSSStyleDeclaration] as string;
    const c = cs[`border${cap}Color` as keyof CSSStyleDeclaration] as string;
    if (s && s !== 'none' && Number.isFinite(w) && w > 0.2) {
      const color = cssColorToHex6(c) || '334155';
      // OOXML border size is measured in 1/8 pt
      const sizeEighths = Math.max(4, Math.min(36, Math.round(w * 0.75 * 8)));
      out[side] = {
        style: mapBorderStyle(s),
        size: sizeEighths,
        color,
      };
      out.hasAny = true;
    }
  });
  return out;
}

const NO_BORDERS = {
  top: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
  bottom: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
  left: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
  right: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
  insideHorizontal: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
  insideVertical: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
};

const pageBreakParagraphs = new WeakSet<Paragraph>();

const BLOCK_TAG_NAMES = new Set([
  'DIV',
  'SECTION',
  'ARTICLE',
  'HEADER',
  'FOOTER',
  'MAIN',
  'ASIDE',
  'P',
  'H1',
  'H2',
  'H3',
  'H4',
  'H5',
  'H6',
  'UL',
  'OL',
  'LI',
  'TABLE',
  'BLOCKQUOTE',
  'PRE',
]);

interface ConvertContext {
  images: Map<HTMLImageElement, EmbeddedImageData>;
  preserveColors: boolean;
  isRoot?: boolean;
}

function normalizeTextChunk(str: string): string {
  return str.replace(/\s+/g, ' ');
}

/**
 * Ensures any TableCell always receives at least one non-empty-safe Paragraph (required by OOXML spec).
 */
function ensureCellBlocks(blocks: WordBlock[]): WordBlock[] {
  if (blocks.length === 0) {
    return [new Paragraph({ spacing: { before: 0, after: 0 }, children: [] })];
  }
  // OOXML requires TableCell's final child to be a Paragraph when ending with a Table
  if (blocks[blocks.length - 1] instanceof Table) {
    return [
      ...blocks,
      new Paragraph({ spacing: { before: 0, after: 0 }, children: [new TextRun({ text: '', size: 14 })] }),
    ];
  }
  return blocks;
}

function collectInlineChildren(
  node: Node,
  ctx: ConvertContext,
  inheritedStyle: {
    size: number;
    bold: boolean;
    italics: boolean;
    underline: boolean;
    color: string;
  }
): WordInlineChild[] {
  if (node.nodeType === Node.TEXT_NODE) {
    const raw = node.textContent || '';
    const cleaned = normalizeTextChunk(raw);
    if (!cleaned || cleaned === ' ') {
      // Preserve single meaningful separator spaces inside inline runs
      if (raw.includes(' ') || raw.includes('\n')) {
        return [
          new TextRun({
            text: ' ',
            size: inheritedStyle.size,
            bold: inheritedStyle.bold,
            italics: inheritedStyle.italics,
            color: inheritedStyle.color,
            font: BENGALI_FONT,
          }),
        ];
      }
      return [];
    }
    return [
      new TextRun({
        text: cleaned,
        size: inheritedStyle.size,
        bold: inheritedStyle.bold,
        italics: inheritedStyle.italics,
        underline: inheritedStyle.underline ? {} : undefined,
        color: inheritedStyle.color,
        font: BENGALI_FONT,
      }),
    ];
  }

  if (!(node instanceof Element) || shouldSkipElement(node)) {
    return [];
  }

  if (node instanceof HTMLBRElement) {
    return [new TextRun({ break: 1, font: BENGALI_FONT })];
  }

  if (node instanceof HTMLImageElement) {
    const imgData = ctx.images.get(node);
    if (!imgData) return [];
    return [
      new ImageRun({
        type: 'png',
        data: imgData.bytes,
        transformation: {
          width: imgData.width,
          height: imgData.height,
        },
      }),
    ];
  }

  if (!(node instanceof HTMLElement)) return [];

  const cs = window.getComputedStyle(node);
  const nextStyle = {
    size: pxToHalfPoints(cs.fontSize, inheritedStyle.size),
    bold:
      inheritedStyle.bold ||
      isBoldWeight(cs.fontWeight) ||
      node.tagName === 'STRONG' ||
      node.tagName === 'B' ||
      node.tagName === 'TH',
    italics: inheritedStyle.italics || cs.fontStyle === 'italic' || node.tagName === 'EM',
    underline:
      inheritedStyle.underline ||
      cs.textDecorationLine.includes('underline') ||
      node.tagName === 'U',
    color:
      (ctx.preserveColors ? cssColorToHex6(cs.color) : null) ||
      inheritedStyle.color,
  };

  const runs: WordInlineChild[] = [];
  node.childNodes.forEach((child, idx) => {
    // Insert a tidy space between adjacent inline spans/elements when CSS uses gap/flex-wrap
    if (
      idx > 0 &&
      runs.length > 0 &&
      child instanceof HTMLElement &&
      !BLOCK_TAG_NAMES.has(child.tagName)
    ) {
      const prev = node.childNodes[idx - 1];
      if (prev instanceof HTMLElement && cs.display.includes('flex')) {
        runs.push(new TextRun({ text: '  ', size: nextStyle.size, font: BENGALI_FONT }));
      }
    }
    runs.push(...collectInlineChildren(child, ctx, nextStyle));
  });

  return runs;
}

function buildInlineParagraph(
  el: HTMLElement,
  ctx: ConvertContext,
  overrideAlignment?: DocxAlignment
): Paragraph | null {
  const cs = window.getComputedStyle(el);
  const textColor = (ctx.preserveColors ? cssColorToHex6(cs.color) : null) || '0F172A';
  const baseStyle = {
    size: pxToHalfPoints(cs.fontSize, 20),
    bold: isBoldWeight(cs.fontWeight) || ['H1', 'H2', 'H3', 'H4', 'STRONG', 'B'].includes(el.tagName),
    italics: cs.fontStyle === 'italic',
    underline: cs.textDecorationLine.includes('underline'),
    color: textColor,
  };

  const inlineChildren = collectInlineChildren(el, ctx, baseStyle);
  // Trim leading/trailing pure whitespace TextRuns unless image is present
  const hasContent = inlineChildren.some(
    (item) => item instanceof ImageRun || (item instanceof TextRun && Boolean((el.textContent || '').trim()))
  );
  if (!hasContent && inlineChildren.length === 0) return null;

  const borders = readElementBorders(cs);
  const bgHex = cssColorToHex6(cs.backgroundColor);

  return new Paragraph({
    alignment: overrideAlignment || mapTextAlign(cs.textAlign),
    spacing: { before: 30, after: 45, line: 276 },
    shading:
      bgHex && (ctx.preserveColors || isDarkHex(bgHex))
        ? { fill: bgHex, type: ShadingType.CLEAR }
        : undefined,
    border: borders.hasAny
      ? {
          top: borders.top,
          bottom: borders.bottom,
          left: borders.left,
          right: borders.right,
        }
      : undefined,
    children: inlineChildren,
  });
}

function convertHtmlTableToDocx(tableEl: HTMLTableElement, ctx: ConvertContext): WordBlock[] {
  const trs = Array.from(tableEl.querySelectorAll('tr')).filter((tr) => {
    // Only direct rows of this table (avoid nested sub-table rows)
    return tr.closest('table') === tableEl && !shouldSkipElement(tr);
  });

  const rows: TableRow[] = [];

  trs.forEach((tr) => {
    const rawCells = Array.from(tr.children).filter(
      (cell): cell is HTMLTableCellElement =>
        (cell.tagName === 'TD' || cell.tagName === 'TH') && !shouldSkipElement(cell)
    );
    if (rawCells.length === 0) return;

    const trCs = window.getComputedStyle(tr);
    const trBgHex = cssColorToHex6(trCs.backgroundColor);
    const isHeaderRow =
      Boolean(tr.closest('thead')) || rawCells.every((c) => c.tagName === 'TH');

    const cells: TableCell[] = rawCells.map((cell) => {
      const cellCs = window.getComputedStyle(cell);
      const cellBgHex = cssColorToHex6(cellCs.backgroundColor) || trBgHex;
      const cellBorders = readElementBorders(cellCs);
      const isHeader = cell.tagName === 'TH';
      const defaultBorder = { style: BorderStyle.SINGLE, size: 4, color: '94A3B8' };

      const colSpan = Math.max(1, Number(cell.getAttribute('colspan') || 1) || 1);
      const rowSpan = Math.max(1, Number(cell.getAttribute('rowspan') || 1) || 1);

      const resolvedShadingHex =
        cellBgHex && (ctx.preserveColors || isDarkHex(cellBgHex) || isHeaderRow)
          ? cellBgHex
          : isHeaderRow
          ? 'F1F5F9'
          : undefined;

      // Convert cell inner HTML carefully (supports nested sub-divs/spans/paragraphs)
      const cellBlocks = convertContainerChildren(cell, ctx);
      const safeBlocks = ensureCellBlocks(cellBlocks);

      // Force crisp centered/bold appearance on table headers if plain text paragraph
      if (isHeader && safeBlocks.length === 1 && safeBlocks[0] instanceof Paragraph) {
        // Paragraph formatting already inherited computed <th> bold & textAlign
      }

      return new TableCell({
        columnSpan: colSpan > 1 ? colSpan : undefined,
        rowSpan: rowSpan > 1 ? rowSpan : undefined,
        verticalAlign: VerticalAlign.CENTER,
        margins: { top: 65, bottom: 65, left: 85, right: 85 },
        shading: resolvedShadingHex
          ? { fill: resolvedShadingHex, type: ShadingType.CLEAR }
          : undefined,
        borders: cellBorders.hasAny
          ? {
              top: cellBorders.top || defaultBorder,
              bottom: cellBorders.bottom || defaultBorder,
              left: cellBorders.left || defaultBorder,
              right: cellBorders.right || defaultBorder,
            }
          : {
              top: defaultBorder,
              bottom: defaultBorder,
              left: defaultBorder,
              right: defaultBorder,
            },
        children: safeBlocks,
      });
    });

    if (cells.length > 0) {
      rows.push(
        new TableRow({
          tableHeader: isHeaderRow || undefined,
          cantSplit: true,
          children: cells,
        })
      );
    }
  });

  if (rows.length === 0) return [];

  return [
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      layout: TableLayoutType.AUTOFIT,
      rows,
    }),
    new Paragraph({ spacing: { before: 0, after: 40 }, children: [] }),
  ];
}

function buildContainerCellStyle(
  el: HTMLElement,
  ctx: ConvertContext
): {
  shading?: { fill: string; type: typeof ShadingType.CLEAR };
  borders: {
    top: { style: DocxBorderStyle; size: number; color: string };
    bottom: { style: DocxBorderStyle; size: number; color: string };
    left: { style: DocxBorderStyle; size: number; color: string };
    right: { style: DocxBorderStyle; size: number; color: string };
    insideHorizontal: { style: DocxBorderStyle; size: number; color: string };
    insideVertical: { style: DocxBorderStyle; size: number; color: string };
  };
} {
  const cs = window.getComputedStyle(el);
  const bgHex = cssColorToHex6(cs.backgroundColor);
  const borders = readElementBorders(cs);

  const shading =
    bgHex && (ctx.preserveColors || isDarkHex(bgHex))
      ? { fill: bgHex, type: ShadingType.CLEAR }
      : undefined;

  return {
    shading,
    borders: {
      top: borders.top || NO_BORDERS.top,
      bottom: borders.bottom || NO_BORDERS.bottom,
      left: borders.left || NO_BORDERS.left,
      right: borders.right || NO_BORDERS.right,
      insideHorizontal: NO_BORDERS.insideHorizontal,
      insideVertical: NO_BORDERS.insideVertical,
    },
  };
}

function convertCssGridToDocx(gridEl: HTMLElement, cols: number, ctx: ConvertContext): WordBlock[] {
  const children = Array.from(gridEl.children).filter(
    (c): c is HTMLElement => c instanceof HTMLElement && !shouldSkipElement(c)
  );
  if (children.length === 0) return [];

  const cellWidthPct = Math.floor(100 / cols);
  const rows: TableRow[] = [];
  let currentCells: TableCell[] = [];
  let colCursor = 0;

  const flushRow = (padEmpty: boolean) => {
    if (padEmpty && colCursor > 0 && colCursor < cols) {
      for (let rem = colCursor; rem < cols; rem += 1) {
        currentCells.push(
          new TableCell({
            width: { size: cellWidthPct, type: WidthType.PERCENTAGE },
            borders: NO_BORDERS,
            children: [new Paragraph({ spacing: { before: 0, after: 0 }, children: [] })],
          })
        );
      }
    }
    if (currentCells.length > 0) {
      rows.push(
        new TableRow({
          cantSplit: true,
          children: currentCells,
        })
      );
    }
    currentCells = [];
    colCursor = 0;
  };

  children.forEach((child) => {
    const spanAttr = detectGridColSpan(child);
    const span =
      spanAttr === 'full'
        ? cols
        : spanAttr
        ? Math.min(cols, Math.max(1, Number(spanAttr) || 1))
        : 1;

    if (colCursor + span > cols) {
      flushRow(true);
    }

    const childStyle = buildContainerCellStyle(child, ctx);
    const childBlocks = ensureCellBlocks(convertContainerChildren(child, ctx));

    currentCells.push(
      new TableCell({
        columnSpan: span > 1 ? span : undefined,
        width: { size: Math.min(100, Math.round((span / cols) * 100)), type: WidthType.PERCENTAGE },
        verticalAlign: VerticalAlign.TOP,
        margins: { top: 75, bottom: 75, left: 90, right: 90 },
        shading: childStyle.shading,
        borders: childStyle.borders,
        children: childBlocks,
      })
    );
    colCursor += span;

    if (colCursor >= cols) {
      flushRow(false);
    }
  });

  if (colCursor > 0) {
    flushRow(true);
  }

  if (rows.length === 0) return [];

  const gridStyle = buildContainerCellStyle(gridEl, ctx);
  const gridTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    layout: TableLayoutType.FIXED,
    borders: gridStyle.borders,
    rows,
  });

  return [
    gridTable,
    new Paragraph({ spacing: { before: 0, after: 45 }, children: [] }),
  ];
}

function convertFlexRowToDocx(flexEl: HTMLElement, ctx: ConvertContext): WordBlock[] {
  const children = Array.from(flexEl.children).filter(
    (c): c is HTMLElement => c instanceof HTMLElement && !shouldSkipElement(c)
  );
  if (children.length === 0) return [];

  const flexCs = window.getComputedStyle(flexEl);
  const isBetween = flexCs.justifyContent === 'space-between';
  const containerStyle = buildContainerCellStyle(flexEl, ctx);

  const rawWeights = children.map((child) => {
    const hasImg = Boolean(child.querySelector('img') || child.tagName === 'IMG');
    const textLen = (child.textContent || '').trim().length;
    if (hasImg && textLen < 12) return 15;
    if (textLen === 0) return 15;
    return 50;
  });
  const totalWeight = rawWeights.reduce((a, b) => a + b, 0) || 100;

  const cells: TableCell[] = children.map((child, idx) => {
    const pct =
      idx === children.length - 1
        ? Math.max(
            10,
            100 -
              rawWeights
                .slice(0, -1)
                .reduce((s, w) => s + Math.round((w / totalWeight) * 100), 0)
          )
        : Math.max(10, Math.round((rawWeights[idx] / totalWeight) * 100));

    if (child instanceof HTMLImageElement) {
      const imgData = ctx.images.get(child);
      return new TableCell({
        width: { size: pct, type: WidthType.PERCENTAGE },
        verticalAlign: VerticalAlign.CENTER,
        margins: { top: 45, bottom: 45, left: 55, right: 55 },
        shading: containerStyle.shading,
        borders: NO_BORDERS,
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 0, after: 0 },
            children: imgData
              ? [
                  new ImageRun({
                    type: 'png',
                    data: imgData.bytes,
                    transformation: { width: imgData.width, height: imgData.height },
                  }),
                ]
              : [],
          }),
        ],
      });
    }

    let overrideAlign: DocxAlignment | undefined;
    if (isBetween && children.length === 2) {
      overrideAlign = idx === 0 ? AlignmentType.LEFT : AlignmentType.RIGHT;
    } else if (isBetween && children.length === 3) {
      overrideAlign =
        idx === 0
          ? AlignmentType.LEFT
          : idx === 1
          ? AlignmentType.CENTER
          : AlignmentType.RIGHT;
    }

    const innerBlocks = ensureCellBlocks(
      convertElementToDocxBlocks(child, ctx, true, overrideAlign)
    );

    return new TableCell({
      width: { size: pct, type: WidthType.PERCENTAGE },
      verticalAlign: VerticalAlign.CENTER,
      margins: { top: 45, bottom: 45, left: 65, right: 65 },
      shading: containerStyle.shading,
      borders: NO_BORDERS,
      children: innerBlocks,
    });
  });

  return [
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      layout: TableLayoutType.FIXED,
      borders: containerStyle.borders,
      rows: [
        new TableRow({
          cantSplit: true,
          children: cells,
        }),
      ],
    }),
    new Paragraph({ spacing: { before: 0, after: 30 }, children: [] }),
  ];
}

function convertListToDocx(listEl: HTMLUListElement | HTMLOListElement, ctx: ConvertContext): WordBlock[] {
  const isOrdered = listEl.tagName === 'OL';
  const items = Array.from(listEl.children).filter(
    (c): c is HTMLLIElement => c.tagName === 'LI' && !shouldSkipElement(c)
  );
  const blocks: WordBlock[] = [];
  items.forEach((li, idx) => {
    const cs = window.getComputedStyle(li);
    const size = pxToHalfPoints(cs.fontSize, 20);
    const color = (ctx.preserveColors ? cssColorToHex6(cs.color) : null) || '0F172A';
    const prefix = isOrdered ? `${idx + 1}. ` : '• ';
    const runs = collectInlineChildren(li, ctx, {
      size,
      bold: isBoldWeight(cs.fontWeight),
      italics: cs.fontStyle === 'italic',
      underline: cs.textDecorationLine.includes('underline'),
      color,
    });
    if (runs.length > 0) {
      blocks.push(
        new Paragraph({
          spacing: { before: 20, after: 35, line: 276 },
          indent: { left: 320, hanging: 180 },
          children: [
            new TextRun({ text: prefix, bold: true, size, color, font: BENGALI_FONT }),
            ...runs,
          ],
        })
      );
    }
  });
  return blocks;
}

function hasBlockElementChild(el: HTMLElement): boolean {
  return Array.from(el.children).some(
    (c) => !shouldSkipElement(c) && BLOCK_TAG_NAMES.has(c.tagName)
  );
}

function convertContainerChildren(container: HTMLElement, ctx: ConvertContext): WordBlock[] {
  const blocks: WordBlock[] = [];

  if (!hasBlockElementChild(container)) {
    const p = buildInlineParagraph(container, ctx);
    if (p) blocks.push(p);
    return blocks;
  }

  let inlineBuffer: ChildNode[] = [];
  const flushInlineBuffer = () => {
    if (inlineBuffer.length === 0) return;
    const cs = window.getComputedStyle(container);
    const size = pxToHalfPoints(cs.fontSize, 20);
    const color = (ctx.preserveColors ? cssColorToHex6(cs.color) : null) || '0F172A';
    const baseStyle = {
      size,
      bold: isBoldWeight(cs.fontWeight),
      italics: cs.fontStyle === 'italic',
      underline: cs.textDecorationLine.includes('underline'),
      color,
    };
    const runs: WordInlineChild[] = [];
    inlineBuffer.forEach((n) => runs.push(...collectInlineChildren(n, ctx, baseStyle)));
    const hasMeaningful = runs.some(
      (r) =>
        r instanceof ImageRun ||
        inlineBuffer.some((n) => (n.textContent || '').trim().length > 0)
    );
    if (hasMeaningful) {
      blocks.push(
        new Paragraph({
          alignment: mapTextAlign(cs.textAlign),
          spacing: { before: 20, after: 35 },
          children: runs,
        })
      );
    }
    inlineBuffer = [];
  };

  Array.from(container.childNodes).forEach((node) => {
    if (node instanceof HTMLElement && BLOCK_TAG_NAMES.has(node.tagName)) {
      flushInlineBuffer();
      blocks.push(...convertElementToDocxBlocks(node, ctx, false));
    } else if (!(node instanceof Element && shouldSkipElement(node))) {
      inlineBuffer.push(node);
    }
  });

  flushInlineBuffer();
  return blocks;
}

function convertElementToDocxBlocks(
  el: HTMLElement,
  ctx: ConvertContext,
  suppressOuterCardWrap = false,
  overrideAlignment?: DocxAlignment
): WordBlock[] {
  if (shouldSkipElement(el)) return [];

  // Cut line divider (`এখান থেকে কাটুন`)
  if ((el.textContent || '').includes('এখান থেকে কাটুন') && (el.textContent || '').trim().length < 40) {
    return [
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 60, after: 60 },
        border: {
          bottom: { style: BorderStyle.DASHED, size: 6, color: '94A3B8' },
        },
        children: [
          new TextRun({
            text: '✂ ———————— এখান থেকে কাটুন ———————— ✂',
            size: 16,
            color: '64748B',
            font: BENGALI_FONT,
          }),
        ],
      }),
    ];
  }

  let out: WordBlock[] = [];

  if (el instanceof HTMLTableElement) {
    out = convertHtmlTableToDocx(el, ctx);
  } else if (el instanceof HTMLUListElement || el instanceof HTMLOListElement) {
    out = convertListToDocx(el, ctx);
  } else {
    const cs = window.getComputedStyle(el);

    if (cs.display === 'grid' || cs.display === 'inline-grid') {
      const cols = detectGridColumnCount(el, cs);
      if (cols >= 2) {
        out = convertCssGridToDocx(el, cols, ctx);
      } else {
        out = convertContainerChildren(el, ctx);
      }
    } else if (
      (cs.display === 'flex' || cs.display === 'inline-flex') &&
      cs.flexDirection !== 'column' &&
      cs.flexDirection !== 'column-reverse'
    ) {
      const visibleChildren = Array.from(el.children).filter(
        (c): c is HTMLElement => c instanceof HTMLElement && !shouldSkipElement(c)
      );
      const isBetween = cs.justifyContent === 'space-between';
      const hasStructuralChild = visibleChildren.some(
        (ch) =>
          ch.tagName === 'IMG' ||
          ch.tagName === 'TABLE' ||
          ch.tagName === 'DIV' ||
          Boolean(ch.querySelector('img, table'))
      );

      if (
        visibleChildren.length >= 2 &&
        visibleChildren.length <= 6 &&
        (isBetween || (hasStructuralChild && cs.flexWrap !== 'wrap'))
      ) {
        out = convertFlexRowToDocx(el, ctx);
      } else {
        out = convertContainerChildren(el, ctx);
      }
    } else if (!hasBlockElementChild(el)) {
      const p = buildInlineParagraph(el, ctx, overrideAlignment);
      out = p ? [p] : [];
    } else {
      const childrenBlocks = convertContainerChildren(el, ctx);
      const borders = readElementBorders(cs);
      const bgHex = cssColorToHex6(cs.backgroundColor);
      const shouldWrapCardBox =
        !suppressOuterCardWrap &&
        !ctx.isRoot &&
        (borders.hasAny || (bgHex && isDarkHex(bgHex))) &&
        childrenBlocks.length > 0 &&
        !(childrenBlocks.length === 1 && childrenBlocks[0] instanceof Table);

      if (shouldWrapCardBox) {
        const style = buildContainerCellStyle(el, ctx);
        out = [
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            layout: TableLayoutType.AUTOFIT,
            borders: style.borders,
            rows: [
              new TableRow({
                children: [
                  new TableCell({
                    margins: { top: 80, bottom: 80, left: 105, right: 105 },
                    shading: style.shading,
                    borders: style.borders,
                    children: ensureCellBlocks(childrenBlocks),
                  }),
                ],
              }),
            ],
          }),
          new Paragraph({ spacing: { before: 0, after: 40 }, children: [] }),
        ];
      } else {
        out = childrenBlocks;
      }
    }
  }

  if (hasPageBreakAfter(el) && out.length > 0) {
    const brPara = new Paragraph({ children: [new PageBreak()] });
    pageBreakParagraphs.add(brPara);
    out.push(brPara);
  }

  return out;
}

function sanitizeDownloadFilename(raw: string): string {
  const cleaned = raw
    .replace(/[\\/:*?"<>|]/g, '-')
    .replace(/\.docx?$/i, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 80);
  return `${cleaned || 'primarymaster-document'}.docx`;
}

export function findActivePrintableElement(explicit?: HTMLElement | null): {
  element: HTMLElement | null;
  inferredOrientation: 'portrait' | 'landscape';
} {
  if (explicit) {
    const isLandscape = explicit.classList.contains('a4-landscape-sheet');
    return {
      element: explicit,
      inferredOrientation: isLandscape ? 'landscape' : 'portrait',
    };
  }
  if (typeof document === 'undefined') {
    return { element: null, inferredOrientation: 'portrait' };
  }

  const landscapeSheets = Array.from(
    document.querySelectorAll<HTMLElement>('.a4-landscape-sheet')
  ).filter((el) => el.offsetParent !== null);
  if (landscapeSheets.length > 0) {
    return {
      element: landscapeSheets[landscapeSheets.length - 1],
      inferredOrientation: 'landscape',
    };
  }

  const a4Sheets = Array.from(document.querySelectorAll<HTMLElement>('.a4-paper-sheet')).filter(
    (el) => el.offsetParent !== null
  );
  if (a4Sheets.length > 0) {
    return { element: a4Sheets[a4Sheets.length - 1], inferredOrientation: 'portrait' };
  }

  const printSheets = Array.from(document.querySelectorAll<HTMLElement>('.print-only-sheet')).filter(
    (el) => el.offsetParent !== null
  );
  if (printSheets.length > 0) {
    const target = printSheets[printSheets.length - 1];
    const wideTable = target.querySelector('table');
    const colCount = wideTable?.querySelectorAll('thead th').length || 0;
    return {
      element: target,
      inferredOrientation: colCount >= 11 ? 'landscape' : 'portrait',
    };
  }

  return {
    element: document.querySelector<HTMLElement>('main') || document.body,
    inferredOrientation: 'portrait',
  };
}

export async function buildDocxBlobFromElement(
  element: HTMLElement,
  options: WordExportOptions = {}
): Promise<Blob> {
  const prefs = getPrintPreferences();
  const orientation =
    options.orientation ||
    (element.classList.contains('a4-landscape-sheet') ? 'landscape' : 'portrait');
  const marginMm = Math.max(4, Math.min(25, options.marginMm ?? (prefs.marginMm > 0 ? prefs.marginMm : 8)));
  const marginTwips = Math.round(marginMm * MM_TO_TWIPS);
  const preserveColors =
    options.preserveColors ?? element.classList.contains('preserve-card-scale');

  const images = await loadImageBytesMap(element);

  const blocks = convertContainerChildren(element, {
    images,
    preserveColors,
    isRoot: true,
  });

  // Remove trailing PageBreak paragraph if present so Word doesn't create a blank extra page at end
  while (blocks.length > 0) {
    const last = blocks[blocks.length - 1];
    if (last instanceof Paragraph && pageBreakParagraphs.has(last)) {
      blocks.pop();
    } else {
      break;
    }
  }

  const safeBlocks: WordBlock[] =
    blocks.length > 0
      ? blocks
      : [
          new Paragraph({
            children: [
              new TextRun({
                text: options.documentTitle || 'প্রাথমিক শিক্ষা ডকুমেন্ট',
                size: 24,
                font: BENGALI_FONT,
              }),
            ],
          }),
        ];

  const doc = new Document({
    title: options.documentTitle || 'প্রাইমারি মাস্টার ডকুমেন্ট',
    creator: 'PrimaryMaster',
    sections: [
      {
        properties: {
          page: {
            size: {
              width: A4_PORTRAIT_WIDTH_TWIPS,
              height: A4_PORTRAIT_HEIGHT_TWIPS,
              orientation:
                orientation === 'landscape'
                  ? PageOrientation.LANDSCAPE
                  : PageOrientation.PORTRAIT,
            },
            margin: {
              top: marginTwips,
              right: marginTwips,
              bottom: marginTwips,
              left: marginTwips,
            },
          },
        },
        children: safeBlocks,
      },
    ],
  });

  return Packer.toBlob(doc);
}

export async function exportElementToWord(
  element: HTMLElement,
  filename: string,
  options: WordExportOptions = {}
): Promise<void> {
  const blob = await buildDocxBlobFromElement(element, {
    ...options,
    documentTitle: options.documentTitle || filename,
  });

  const url = URL.createObjectURL(blob);
  const safeName = sanitizeDownloadFilename(filename);

  const link = document.createElement('a');
  link.href = url;
  link.download = safeName;
  link.rel = 'noopener';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  // Defer revocation so Android/WebView & slow desktop download handlers never see an invalidated URL
  window.setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 60_000);
}

export async function smartExportWord(options: {
  element?: HTMLElement | null;
  filename?: string;
  orientation?: 'portrait' | 'landscape';
  preserveColors?: boolean;
}): Promise<boolean> {
  const { element, inferredOrientation } = findActivePrintableElement(options.element);
  if (!element) {
    window.dispatchEvent(
      new CustomEvent('app-print-status', {
        detail: {
          state: 'error',
          message: 'MS Word (.docx) ফাইল তৈরির জন্য কোনো প্রিন্টযোগ্য ডকুমেন্ট পাওয়া যায়নি।',
        },
      })
    );
    return false;
  }

  const fileSlug =
    options.filename || `primarymaster-document-${new Date().toISOString().slice(0, 10)}`;

  try {
    await exportElementToWord(element, fileSlug, {
      orientation: options.orientation || inferredOrientation,
      preserveColors: options.preserveColors,
      documentTitle: fileSlug,
    });
    window.dispatchEvent(
      new CustomEvent('app-print-status', {
        detail: {
          state: 'success',
          message:
            'ডকুমেন্টটি পূর্ণাঙ্গ ফরম্যাটসহ অরিজিনাল MS Word (.docx) ফাইলে ডাউনলোড হয়েছে।',
        },
      })
    );
    return true;
  } catch (err) {
    console.error('MS Word (.docx) export error:', err);
    window.dispatchEvent(
      new CustomEvent('app-print-status', {
        detail: {
          state: 'error',
          message: 'MS Word (.docx) ফাইল তৈরি করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।',
        },
      })
    );
    return false;
  }
}
