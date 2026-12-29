import { UserProgressData, UserSettings } from '../types/curriculum';

const DB_NAME = 'fluentpath_120_db';
const DB_VERSION = 1;
const STORE_NAME = 'app_state';
const STATE_KEY = 'user_progress_v1';
const LOCAL_STORAGE_FALLBACK_KEY = 'fluentpath_120_progress_v1';

export function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export const DEFAULT_SETTINGS: UserSettings = {
  theme: 'light',
  freeNavigation: false,
  voiceAccent: 'US',
  speechRate: 1.0,
  showArabicByDefault: true,
  geminiApiKey: '',
  dailyGoalMinutes: 50,
};

export function createInitialProgress(): UserProgressData {
  const today = getTodayIsoDate();
  return {
    version: 1,
    currentDay: 1,
    xp: 0,
    streak: 1,
    lastActiveDate: today,
    todayMinutes: 0,
    todayMinutesDate: today,
    dayProgress: {},
    srsCards: {},
    writingDrafts: {},
    examAttempts: {},
    skillPoints: {
      vocabulary: 18,
      grammar: 16,
      listening: 15,
      reading: 18,
      speaking: 12,
      writing: 14,
    },
    settings: { ...DEFAULT_SETTINGS },
  };
}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !('indexedDB' in window)) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const request = window.indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('Failed to open IndexedDB'));
  });
}

function mergeWithDefaults(raw: Partial<UserProgressData> | null | undefined): UserProgressData {
  const base = createInitialProgress();
  if (!raw || typeof raw !== 'object') return base;
  return {
    ...base,
    ...raw,
    dayProgress: raw.dayProgress ?? {},
    srsCards: raw.srsCards ?? {},
    writingDrafts: raw.writingDrafts ?? {},
    examAttempts: raw.examAttempts ?? {},
    skillPoints: {
      ...base.skillPoints,
      ...(raw.skillPoints ?? {}),
    },
    settings: {
      ...DEFAULT_SETTINGS,
      ...(raw.settings ?? {}),
    },
  };
}

export async function loadProgress(): Promise<UserProgressData> {
  try {
    const db = await openDb();
    const result = await new Promise<UserProgressData | undefined>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(STATE_KEY);
      req.onsuccess = () => resolve(req.result as UserProgressData | undefined);
      req.onerror = () => reject(req.error);
    });
    db.close();
    if (result) {
      return mergeWithDefaults(result);
    }
  } catch {
    // Fall back gracefully to localStorage
  }

  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_FALLBACK_KEY);
    if (raw) {
      return mergeWithDefaults(JSON.parse(raw) as Partial<UserProgressData>);
    }
  } catch {
    // Ignore storage read errors
  }

  return createInitialProgress();
}

export async function saveProgress(data: UserProgressData): Promise<void> {
  // Always mirror to localStorage as instant mobile backup
  try {
    window.localStorage.setItem(LOCAL_STORAGE_FALLBACK_KEY, JSON.stringify(data));
  } catch {
    // Quota or private-mode error; IndexedDB may still succeed
  }

  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.put(data, STATE_KEY);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
    db.close();
  } catch {
    // Already persisted in localStorage fallback
  }
}

export function exportProgressJson(data: UserProgressData): string {
  return JSON.stringify(
    {
      app: 'FluentPath 120',
      exportedAt: new Date().toISOString(),
      data,
    },
    null,
    2
  );
}

export function parseImportedProgressJson(jsonText: string): UserProgressData {
  const parsed = JSON.parse(jsonText) as { app?: string; data?: Partial<UserProgressData> } | Partial<UserProgressData>;
  const candidate =
    parsed && typeof parsed === 'object' && 'data' in parsed && parsed.data
      ? parsed.data
      : (parsed as Partial<UserProgressData>);
  if (!candidate || typeof candidate !== 'object' || typeof candidate.currentDay !== 'number') {
    throw new Error('Invalid FluentPath 120 backup file.');
  }
  return mergeWithDefaults(candidate);
}
