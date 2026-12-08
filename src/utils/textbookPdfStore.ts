// IndexedDB persistence for full-book NCTB PDF text imports
// Avoids 5MB localStorage limits when importing complete textbooks across Pre-Primary to Class 5.

export interface ImportedPdfPage {
  pdfPage: number;
  bookPage: number;
  text: string;
}

export interface ImportedTocEntry {
  id: string;
  title: string;
  startPage: number;
  endPage: number;
}

export interface ImportedPdfBookRecord {
  bookId: string;
  classLevel: string;
  subject: string;
  bookTitle: string;
  fileName: string;
  totalPdfPages: number;
  bookPageStartOffset: number; // e.g., if PDF page 5 corresponds to textbook page 1, offset = 4
  usedBijoyConversion: boolean;
  tocEntries: ImportedTocEntry[];
  pages: ImportedPdfPage[];
  importedAt: string;
}

export interface ImportedPdfBookMeta {
  bookId: string;
  classLevel: string;
  subject: string;
  bookTitle: string;
  fileName: string;
  totalPdfPages: number;
  bookPageStartOffset: number;
  usedBijoyConversion: boolean;
  tocCount: number;
  importedAt: string;
}

const DB_NAME = 'primary_master_nctb_books_v1';
const STORE_NAME = 'imported_books';
const DB_VERSION = 1;
export const NCTB_PDF_BOOKS_UPDATED_EVENT = 'nctb-pdf-books-updated';

function openBooksDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !('indexedDB' in window)) {
      reject(new Error('IndexedDB এই ব্রাউজারে সমর্থিত নয়।'));
      return;
    }
    const req = window.indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'bookId' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('IndexedDB খোলা যায়নি।'));
  });
}

function notifyUpdated(bookId?: string): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent(NCTB_PDF_BOOKS_UPDATED_EVENT, { detail: { bookId } })
  );
}

export function buildMetaFromRecord(rec: ImportedPdfBookRecord): ImportedPdfBookMeta {
  return {
    bookId: rec.bookId,
    classLevel: rec.classLevel,
    subject: rec.subject,
    bookTitle: rec.bookTitle,
    fileName: rec.fileName,
    totalPdfPages: rec.totalPdfPages,
    bookPageStartOffset: rec.bookPageStartOffset,
    usedBijoyConversion: rec.usedBijoyConversion,
    tocCount: rec.tocEntries.length,
    importedAt: rec.importedAt,
  };
}

export async function saveImportedPdfBook(record: ImportedPdfBookRecord): Promise<void> {
  const db = await openBooksDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    store.put(record);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error || new Error('বই সংরক্ষণ করা যায়নি।'));
  });
  db.close();
  notifyUpdated(record.bookId);
}

export async function getImportedPdfBook(bookId: string): Promise<ImportedPdfBookRecord | null> {
  try {
    const db = await openBooksDb();
    const result = await new Promise<ImportedPdfBookRecord | null>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(bookId);
      req.onsuccess = () => resolve((req.result as ImportedPdfBookRecord) || null);
      req.onerror = () => reject(req.error);
    });
    db.close();
    return result;
  } catch {
    return null;
  }
}

export async function listImportedPdfBooksMeta(): Promise<Record<string, ImportedPdfBookMeta>> {
  try {
    const db = await openBooksDb();
    const all = await new Promise<ImportedPdfBookRecord[]>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();
      req.onsuccess = () => resolve((req.result as ImportedPdfBookRecord[]) || []);
      req.onerror = () => reject(req.error);
    });
    db.close();
    const map: Record<string, ImportedPdfBookMeta> = {};
    for (const rec of all) {
      map[rec.bookId] = buildMetaFromRecord(rec);
    }
    return map;
  } catch {
    return {};
  }
}

export async function updateImportedPdfOffset(bookId: string, newOffset: number): Promise<ImportedPdfBookRecord | null> {
  const existing = await getImportedPdfBook(bookId);
  if (!existing) return null;
  const safeOffset = Math.max(0, Math.min(existing.totalPdfPages - 1, Math.trunc(newOffset)));
  const updated: ImportedPdfBookRecord = {
    ...existing,
    bookPageStartOffset: safeOffset,
    pages: existing.pages.map((p) => ({
      ...p,
      bookPage: p.pdfPage - safeOffset,
    })),
  };
  await saveImportedPdfBook(updated);
  return updated;
}

export async function updateImportedPdfToc(bookId: string, tocEntries: ImportedTocEntry[]): Promise<ImportedPdfBookRecord | null> {
  const existing = await getImportedPdfBook(bookId);
  if (!existing) return null;
  const updated: ImportedPdfBookRecord = {
    ...existing,
    tocEntries,
  };
  await saveImportedPdfBook(updated);
  return updated;
}

export async function deleteImportedPdfBook(bookId: string): Promise<void> {
  const db = await openBooksDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).delete(bookId);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  db.close();
  notifyUpdated(bookId);
}
