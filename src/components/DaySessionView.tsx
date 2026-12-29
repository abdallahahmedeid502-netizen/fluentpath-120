import React, { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  BookMarked,
  Headphones,
  BookOpenText,
  Mic,
  PenTool,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Trophy,
} from 'lucide-react';
import { SkillKey } from '../types/curriculum';
import { getDayLesson } from '../data/curriculumEngine';
import { useApp } from '../context/AppContext';
import { VocabModule } from './modules/VocabModule';
import { GrammarModule } from './modules/GrammarModule';
import { ListeningModule } from './modules/ListeningModule';
import { ReadingModule } from './modules/ReadingModule';
import { SpeakingModule } from './modules/SpeakingModule';
import { WritingModule } from './modules/WritingModule';

const SKILL_TABS: { key: SkillKey; label: string; short: string; icon: React.ElementType }[] = [
  { key: 'vocabulary', label: '1. Vocabulary', short: 'Vocab', icon: BookOpen },
  { key: 'grammar', label: '2. Grammar', short: 'Grammar', icon: BookMarked },
  { key: 'listening', label: '3. Listening', short: 'Listen', icon: Headphones },
  { key: 'reading', label: '4. Reading', short: 'Read', icon: BookOpenText },
  { key: 'speaking', label: '5. Speaking', short: 'Speak', icon: Mic },
  { key: 'writing', label: '6. Writing', short: 'Write', icon: PenTool },
];

export const DaySessionView: React.FC = () => {
  const {
    selectedDay,
    openDay,
    setDaySessionOpen,
    getDayState,
    markSkillComplete,
    isDayUnlocked,
  } = useApp();

  const [activeSkill, setActiveSkill] = useState<SkillKey>('vocabulary');
  const lesson = getDayLesson(selectedDay);
  const dayState = getDayState(selectedDay);

  const completedCount = SKILL_TABS.filter((t) => dayState[t.key]).length;
  const allComplete = completedCount === 6;

  const handleCompleteSkill = (skill: SkillKey) => {
    markSkillComplete(selectedDay, skill);
    const currentIndex = SKILL_TABS.findIndex((t) => t.key === skill);
    if (currentIndex < SKILL_TABS.length - 1) {
      setActiveSkill(SKILL_TABS[currentIndex + 1].key);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const canGoPrev = selectedDay > 1;
  const canGoNext = selectedDay < 120 && isDayUnlocked(selectedDay + 1);

  return (
    <div className="space-y-5">
      {/* Top Session Bar */}
      <div className="rounded-2xl bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 p-4 sm:p-5 shadow-soft space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setDaySessionOpen(false)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-brand-600 dark:hover:text-brand-400"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </button>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={!canGoPrev}
              onClick={() => {
                openDay(selectedDay - 1);
                setActiveSkill('vocabulary');
              }}
              aria-label="Previous day"
              className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-30 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="px-2.5 py-1 rounded-lg bg-brand-50 dark:bg-brand-950/50 text-brand-700 dark:text-brand-300 text-xs font-bold">
              Day {lesson.day} / 120 • {lesson.cefr}
            </span>
            <button
              type="button"
              disabled={!canGoNext}
              onClick={() => {
                openDay(selectedDay + 1);
                setActiveSkill('vocabulary');
              }}
              aria-label="Next day"
              className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-30 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              {lesson.title}
            </h1>
            <p className="font-ar text-sm font-semibold text-slate-500 dark:text-slate-400 mt-0.5">
              {lesson.titleAr}
            </p>
          </div>
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            Phase {lesson.phase} • ~{lesson.estimatedMinutes} min session •{' '}
            <span className="text-brand-700 dark:text-brand-300 font-bold">
              {completedCount}/6 modules done
            </span>
          </div>
        </div>

        {/* 6-Skill Progress Bar */}
        <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-brand-600 rounded-full transition-all duration-500"
            style={{ width: `${(completedCount / 6) * 100}%` }}
          />
        </div>

        {/* 6 Daily Skill Tabs */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 pt-1">
          {SKILL_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeSkill === tab.key;
            const done = dayState[tab.key];
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveSkill(tab.key)}
                className={`relative flex flex-col sm:flex-row items-center justify-center gap-1.5 px-2.5 py-2.5 rounded-xl border text-xs font-semibold transition ${
                  active
                    ? 'bg-brand-600 text-white border-brand-600 shadow-sm'
                    : done
                    ? 'bg-emerald-50/80 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-200 border-emerald-200 dark:border-emerald-800'
                    : 'bg-slate-50 dark:bg-slate-900/50 text-slate-600 dark:text-slate-300 border-slate-200/80 dark:border-slate-800 hover:border-brand-400'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{tab.short}</span>
                {done && !active && (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 absolute top-1 right-1 sm:static" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {allComplete && (
        <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-800 p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-emerald-900 dark:text-emerald-200">
                Day {lesson.day} Complete! All 6 skills mastered.
              </p>
              <p className="font-ar text-xs text-emerald-800 dark:text-emerald-300">
                أحسنت! أكملت جميع مهارات اليوم بنجاح وحصلت على مكافأة الإنجاز اليومي.
              </p>
            </div>
          </div>
          {selectedDay < 120 && (
            <button
              type="button"
              onClick={() => {
                openDay(selectedDay + 1);
                setActiveSkill('vocabulary');
              }}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition"
            >
              Continue to Day {selectedDay + 1} →
            </button>
          )}
        </div>
      )}

      {/* Active Skill Module */}
      {activeSkill === 'vocabulary' && (
        <VocabModule
          lesson={lesson}
          isCompleted={dayState.vocabulary}
          onComplete={() => handleCompleteSkill('vocabulary')}
        />
      )}
      {activeSkill === 'grammar' && (
        <GrammarModule
          lesson={lesson}
          isCompleted={dayState.grammar}
          onComplete={() => handleCompleteSkill('grammar')}
        />
      )}
      {activeSkill === 'listening' && (
        <ListeningModule
          lesson={lesson}
          isCompleted={dayState.listening}
          onComplete={() => handleCompleteSkill('listening')}
        />
      )}
      {activeSkill === 'reading' && (
        <ReadingModule
          lesson={lesson}
          isCompleted={dayState.reading}
          onComplete={() => handleCompleteSkill('reading')}
        />
      )}
      {activeSkill === 'speaking' && (
        <SpeakingModule
          lesson={lesson}
          isCompleted={dayState.speaking}
          onComplete={() => handleCompleteSkill('speaking')}
        />
      )}
      {activeSkill === 'writing' && (
        <WritingModule
          lesson={lesson}
          isCompleted={dayState.writing}
          onComplete={() => handleCompleteSkill('writing')}
        />
      )}
    </div>
  );
};
