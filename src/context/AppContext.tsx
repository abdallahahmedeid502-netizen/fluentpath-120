import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  ActiveNavTab,
  DayCompletionState,
  ExamAttempt,
  SkillKey,
  SrsQuality,
  UserProgressData,
  UserSettings,
  VocabItem,
} from '../types/curriculum';
import {
  createInitialProgress,
  exportProgressJson,
  getTodayIsoDate,
  loadProgress,
  parseImportedProgressJson,
  saveProgress,
} from '../lib/storage';
import { createSrsCardFromVocab, reviewSrsCard } from '../lib/srs';
import { initVoices } from '../lib/speech';

const EMPTY_DAY_STATE: DayCompletionState = {
  vocabulary: false,
  grammar: false,
  listening: false,
  reading: false,
  speaking: false,
  writing: false,
};

interface AppContextValue {
  progress: UserProgressData;
  isLoaded: boolean;
  activeTab: ActiveNavTab;
  setActiveTab: (tab: ActiveNavTab) => void;
  selectedDay: number;
  openDay: (day: number) => void;
  isDaySessionOpen: boolean;
  setDaySessionOpen: (open: boolean) => void;
  markSkillComplete: (day: number, skill: SkillKey, xpBonus?: number) => void;
  addVocabToSrs: (items: VocabItem[]) => number;
  reviewCard: (vocabId: string, quality: SrsQuality) => void;
  saveWritingDraft: (day: number, text: string) => void;
  saveExamAttempt: (attempt: ExamAttempt) => void;
  updateSettings: (patch: Partial<UserSettings>) => void;
  resetAllProgress: () => void;
  exportData: () => string;
  importData: (jsonText: string) => void;
  isDayUnlocked: (day: number) => boolean;
  getDayState: (day: number) => DayCompletionState;
  completedDaysCount: number;
}

const AppContext = createContext<AppContextValue | null>(null);

function computeUpdatedStreak(prev: UserProgressData): { streak: number; lastActiveDate: string } {
  const today = getTodayIsoDate();
  if (prev.lastActiveDate === today) {
    return { streak: prev.streak, lastActiveDate: today };
  }
  const prevDate = new Date(prev.lastActiveDate + 'T00:00:00');
  const currDate = new Date(today + 'T00:00:00');
  const diffDays = Math.round((currDate.getTime() - prevDate.getTime()) / (24 * 60 * 60 * 1000));
  if (diffDays === 1) {
    return { streak: prev.streak + 1, lastActiveDate: today };
  }
  return { streak: 1, lastActiveDate: today };
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<UserProgressData>(createInitialProgress);
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeTab, setActiveTab] = useState<ActiveNavTab>('today');
  const [selectedDay, setSelectedDay] = useState<number>(1);
  const [isDaySessionOpen, setDaySessionOpen] = useState<boolean>(false);
  const saveTimerRef = useRef<number | null>(null);

  useEffect(() => {
    initVoices();
    let mounted = true;
    loadProgress().then((loaded) => {
      if (!mounted) return;
      const today = getTodayIsoDate();
      const normalized: UserProgressData = {
        ...loaded,
        todayMinutes: loaded.todayMinutesDate === today ? loaded.todayMinutes : 0,
        todayMinutesDate: today,
      };
      setProgress(normalized);
      setSelectedDay(normalized.currentDay);
      setIsLoaded(true);
    });
    return () => {
      mounted = false;
    };
  }, []);

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (progress.settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [progress.settings.theme]);

  // Debounced persistence to IndexedDB + localStorage
  useEffect(() => {
    if (!isLoaded) return;
    if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);
    saveTimerRef.current = window.setTimeout(() => {
      saveProgress(progress);
    }, 250);
    return () => {
      if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);
    };
  }, [progress, isLoaded]);

  // Track active study minutes every 60 seconds while app is visible
  useEffect(() => {
    if (!isLoaded) return;
    const interval = window.setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      const today = getTodayIsoDate();
      setProgress((prev) => ({
        ...prev,
        todayMinutes: prev.todayMinutesDate === today ? prev.todayMinutes + 1 : 1,
        todayMinutesDate: today,
      }));
    }, 60000);
    return () => window.clearInterval(interval);
  }, [isLoaded]);

  const getDayState = useCallback(
    (day: number): DayCompletionState => progress.dayProgress[day] || EMPTY_DAY_STATE,
    [progress.dayProgress]
  );

  const completedDaysCount = useMemo(() => {
    return Object.values(progress.dayProgress).filter(
      (d) => d.vocabulary && d.grammar && d.listening && d.reading && d.speaking && d.writing
    ).length;
  }, [progress.dayProgress]);

  const isDayUnlocked = useCallback(
    (day: number): boolean => {
      if (progress.settings.freeNavigation) return true;
      if (day <= progress.currentDay) return true;
      const prevDay = progress.dayProgress[day - 1];
      if (!prevDay) return false;
      const completedCount = Object.values(prevDay).filter((v) => v === true).length;
      return completedCount >= 4;
    },
    [progress.settings.freeNavigation, progress.currentDay, progress.dayProgress]
  );

  const openDay = useCallback((day: number) => {
    setSelectedDay(Math.min(120, Math.max(1, day)));
    setActiveTab('today');
    setDaySessionOpen(true);
  }, []);

  const markSkillComplete = useCallback((day: number, skill: SkillKey, xpBonus = 25) => {
    setProgress((prev) => {
      const existing = prev.dayProgress[day] || { ...EMPTY_DAY_STATE };
      const alreadyDone = existing[skill];
      const updatedDay: DayCompletionState = { ...existing, [skill]: true };
      const allSixDone =
        updatedDay.vocabulary &&
        updatedDay.grammar &&
        updatedDay.listening &&
        updatedDay.reading &&
        updatedDay.speaking &&
        updatedDay.writing;

      if (allSixDone && !updatedDay.completedAt) {
        updatedDay.completedAt = Date.now();
      }

      const streakInfo = computeUpdatedStreak(prev);
      const nextCurrentDay =
        allSixDone && day === prev.currentDay && day < 120 ? day + 1 : prev.currentDay;

      const addedXp = alreadyDone ? 5 : xpBonus + (allSixDone && !existing.completedAt ? 50 : 0);
      const prevSkillVal = prev.skillPoints[skill] ?? 15;
      const nextSkillVal = alreadyDone ? prevSkillVal : Math.min(100, prevSkillVal + 2);

      return {
        ...prev,
        ...streakInfo,
        currentDay: nextCurrentDay,
        xp: prev.xp + addedXp,
        dayProgress: {
          ...prev.dayProgress,
          [day]: updatedDay,
        },
        skillPoints: {
          ...prev.skillPoints,
          [skill]: nextSkillVal,
        },
      };
    });
  }, []);

  const addVocabToSrs = useCallback((items: VocabItem[]): number => {
    let added = 0;
    setProgress((prev) => {
      const nextCards = { ...prev.srsCards };
      for (const item of items) {
        if (!nextCards[item.id]) {
          nextCards[item.id] = createSrsCardFromVocab(item);
          added += 1;
        }
      }
      if (added === 0) return prev;
      return {
        ...prev,
        srsCards: nextCards,
        xp: prev.xp + added * 2,
      };
    });
    return added;
  }, []);

  const reviewCard = useCallback((vocabId: string, quality: SrsQuality) => {
    setProgress((prev) => {
      const card = prev.srsCards[vocabId];
      if (!card) return prev;
      const updated = reviewSrsCard(card, quality);
      const streakInfo = computeUpdatedStreak(prev);
      return {
        ...prev,
        ...streakInfo,
        xp: prev.xp + (quality === 'again' ? 2 : 6),
        skillPoints: {
          ...prev.skillPoints,
          vocabulary: Math.min(100, prev.skillPoints.vocabulary + (quality === 'again' ? 0 : 0.4)),
        },
        srsCards: {
          ...prev.srsCards,
          [vocabId]: updated,
        },
      };
    });
  }, []);

  const saveWritingDraft = useCallback((day: number, text: string) => {
    setProgress((prev) => ({
      ...prev,
      writingDrafts: {
        ...prev.writingDrafts,
        [day]: text,
      },
    }));
  }, []);

  const saveExamAttempt = useCallback((attempt: ExamAttempt) => {
    setProgress((prev) => {
      const streakInfo = computeUpdatedStreak(prev);
      return {
        ...prev,
        ...streakInfo,
        xp: prev.xp + (attempt.passed ? 100 : 35),
        examAttempts: {
          ...prev.examAttempts,
          [attempt.examId]: attempt,
        },
      };
    });
  }, []);

  const updateSettings = useCallback((patch: Partial<UserSettings>) => {
    setProgress((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        ...patch,
      },
    }));
  }, []);

  const resetAllProgress = useCallback(() => {
    const fresh = createInitialProgress();
    setProgress(fresh);
    setSelectedDay(1);
    setDaySessionOpen(false);
    saveProgress(fresh);
  }, []);

  const exportData = useCallback(() => exportProgressJson(progress), [progress]);

  const importData = useCallback((jsonText: string) => {
    const imported = parseImportedProgressJson(jsonText);
    setProgress(imported);
    setSelectedDay(imported.currentDay);
    saveProgress(imported);
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      progress,
      isLoaded,
      activeTab,
      setActiveTab,
      selectedDay,
      openDay,
      isDaySessionOpen,
      setDaySessionOpen,
      markSkillComplete,
      addVocabToSrs,
      reviewCard,
      saveWritingDraft,
      saveExamAttempt,
      updateSettings,
      resetAllProgress,
      exportData,
      importData,
      isDayUnlocked,
      getDayState,
      completedDaysCount,
    }),
    [
      progress,
      isLoaded,
      activeTab,
      selectedDay,
      openDay,
      isDaySessionOpen,
      markSkillComplete,
      addVocabToSrs,
      reviewCard,
      saveWritingDraft,
      saveExamAttempt,
      updateSettings,
      resetAllProgress,
      exportData,
      importData,
      isDayUnlocked,
      getDayState,
      completedDaysCount,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
