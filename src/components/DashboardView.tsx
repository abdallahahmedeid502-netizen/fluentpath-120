import React from 'react';
import {
  Play,
  Flame,
  Zap,
  Clock,
  Layers,
  CheckCircle2,
  Circle,
  ArrowRight,
  Award,
  Map,
} from 'lucide-react';
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  Tooltip,
} from 'recharts';
import { useApp } from '../context/AppContext';
import {
  computeCefrFromCompletedDays,
  getDayLesson,
  PHASE_META,
} from '../data/curriculumEngine';
import { getDueCards } from '../lib/srs';
import { CefrLevel, SkillKey } from '../types/curriculum';

const CEFR_STEPS: CefrLevel[] = ['A2', 'A2+', 'B1', 'B1+', 'B2'];

const SKILL_LABELS: { key: SkillKey; label: string }[] = [
  { key: 'vocabulary', label: 'Vocabulary' },
  { key: 'grammar', label: 'Grammar' },
  { key: 'listening', label: 'Listening' },
  { key: 'reading', label: 'Reading' },
  { key: 'speaking', label: 'Speaking' },
  { key: 'writing', label: 'Writing' },
];

export const DashboardView: React.FC = () => {
  const {
    progress,
    openDay,
    getDayState,
    completedDaysCount,
    setActiveTab,
  } = useApp();

  const currentLesson = getDayLesson(progress.currentDay);
  const currentDayState = getDayState(progress.currentDay);
  const currentDoneCount = SKILL_LABELS.filter((s) => currentDayState[s.key]).length;
  const phaseInfo = PHASE_META[currentLesson.phase - 1];
  const cefrInfo = computeCefrFromCompletedDays(completedDaysCount);
  const dueSrsCount = getDueCards(progress.srsCards).length;
  const totalSrsCards = Object.keys(progress.srsCards).length;

  const radarData = SKILL_LABELS.map((s) => ({
    skill: s.label,
    score: Math.round(progress.skillPoints[s.key] ?? 15),
    fullMark: 100,
  }));

  const currentCefrIdx = CEFR_STEPS.indexOf(cefrInfo.level);
  const timeGoalPct = Math.min(
    100,
    Math.round((progress.todayMinutes / Math.max(1, progress.settings.dailyGoalMinutes)) * 100)
  );

  return (
    <div className="space-y-6">
      {/* Page Greeting */}
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Your Daily English Path
          </h1>
          <p className="font-ar text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            رحلتك المنظّمة من مستوى A2 إلى إتقان B2 خلال 120 يوماً
          </p>
        </div>
        <button
          type="button"
          onClick={() => setActiveTab('map')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-700 dark:text-brand-300 hover:underline"
        >
          <Map className="w-4 h-4" />
          <span>Explore 120-Day Map</span>
        </button>
      </div>

      {/* Hero Current Day Card */}
      <section className="rounded-3xl bg-gradient-to-br from-brand-700 via-brand-600 to-teal-700 text-white p-5 sm:p-7 shadow-card space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-100">
              <span>Day {currentLesson.day} of 120</span>
              <span>•</span>
              <span>Phase {currentLesson.phase}: {phaseInfo.title}</span>
              <span>•</span>
              <span className="px-2 py-0.5 rounded-md bg-white/15 text-white">
                CEFR {currentLesson.cefr}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug">
              {currentLesson.title}
            </h2>
            <p className="font-ar text-sm sm:text-base text-brand-100 font-medium">
              {currentLesson.titleAr}
            </p>
          </div>

          <button
            type="button"
            onClick={() => openDay(currentLesson.day)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white text-brand-800 hover:bg-brand-50 text-sm font-extrabold shadow-sm transition"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>
              {currentDoneCount > 0 && currentDoneCount < 6
                ? `Continue Day ${currentLesson.day} (${currentDoneCount}/6)`
                : currentDoneCount === 6
                ? `Review Day ${currentLesson.day}`
                : `Start Day ${currentLesson.day} Session`}
            </span>
          </button>
        </div>

        {/* 6 Daily Skill Status Pills */}
        <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 pt-1">
          {SKILL_LABELS.map((s) => {
            const done = currentDayState[s.key];
            return (
              <button
                key={s.key}
                type="button"
                onClick={() => openDay(currentLesson.day)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition ${
                  done
                    ? 'bg-white/25 text-white'
                    : 'bg-black/15 text-brand-100 hover:bg-black/25'
                }`}
              >
                {done ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                ) : (
                  <Circle className="w-3.5 h-3.5 opacity-60 shrink-0" />
                )}
                <span className="truncate">{s.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 4 Compact Stat Cards */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="rounded-2xl bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 p-4 shadow-soft">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Daily Streak
            </span>
            <Flame className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-2">
            {progress.streak} <span className="text-sm font-semibold text-slate-400">days</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-1">Keep learning daily</p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 p-4 shadow-soft">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Total XP
            </span>
            <Zap className="w-4 h-4 text-brand-600 dark:text-brand-400" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-2">
            {progress.xp.toLocaleString()}
          </div>
          <p className="text-[11px] text-slate-500 mt-1">
            {completedDaysCount}/120 days finished
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 p-4 shadow-soft">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Today’s Study Time
            </span>
            <Clock className="w-4 h-4 text-sky-500" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-2">
            {progress.todayMinutes}{' '}
            <span className="text-sm font-semibold text-slate-400">
              / {progress.settings.dailyGoalMinutes}m
            </span>
          </div>
          <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 mt-2 overflow-hidden">
            <div
              className="h-full bg-sky-500 rounded-full transition-all"
              style={{ width: `${Math.max(4, timeGoalPct)}%` }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => setActiveTab('srs')}
          className="text-left rounded-2xl bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 p-4 shadow-soft hover:border-brand-400 transition"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              SRS Flashcards Due
            </span>
            <Layers className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-2">
            {dueSrsCount}{' '}
            <span className="text-sm font-semibold text-slate-400">/ {totalSrsCards}</span>
          </div>
          <p className="text-[11px] font-semibold text-brand-600 dark:text-brand-400 mt-1 inline-flex items-center gap-1">
            <span>Open SRS Queue</span>
            <ArrowRight className="w-3 h-3" />
          </p>
        </button>
      </section>

      {/* CEFR Progression Bar + 6-Skill Radar Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: CEFR Ladder & Quick Milestone CTA */}
        <div className="lg:col-span-6 space-y-5">
          <section className="rounded-2xl bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 p-5 shadow-soft space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  CEFR Mastery Progress
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  A2 Foundation → B2 Independent Fluency
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-brand-50 dark:bg-brand-950/50 text-brand-700 dark:text-brand-300 text-xs font-extrabold">
                {cefrInfo.level} ({cefrInfo.percentToB2}%)
              </span>
            </div>

            <div className="relative pt-2">
              <div className="h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-brand-500 to-emerald-500 rounded-full transition-all duration-500"
                  style={{ width: `${Math.max(6, cefrInfo.percentToB2)}%` }}
                />
              </div>
              <div className="grid grid-cols-5 mt-3 text-center">
                {CEFR_STEPS.map((lvl, idx) => {
                  const reached = idx <= currentCefrIdx;
                  return (
                    <div key={lvl} className="space-y-1">
                      <div
                        className={`mx-auto w-2.5 h-2.5 rounded-full ${
                          reached
                            ? 'bg-brand-600 ring-4 ring-brand-100 dark:ring-brand-950'
                            : 'bg-slate-300 dark:bg-slate-700'
                        }`}
                      />
                      <div
                        className={`text-xs font-bold ${
                          reached
                            ? 'text-brand-700 dark:text-brand-300'
                            : 'text-slate-400 dark:text-slate-500'
                        }`}
                      >
                        {lvl}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Milestone Exams Quick Banner */}
          <section className="rounded-2xl bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 p-5 shadow-soft flex items-start justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 dark:text-amber-400">
                <Award className="w-4 h-4" />
                <span>5 CEFR Milestone Exams</span>
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {progress.examAttempts['exam-day-0']
                  ? `Placement Checked (${progress.examAttempts['exam-day-0'].scorePercent}%)`
                  : 'Take Your Day 0 Placement Check'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Benchmark your CEFR readiness at Days 0, 30, 60, 90, and 120 with instant skill-by-skill diagnostics.
              </p>
              <button
                type="button"
                onClick={() => setActiveTab('tests')}
                className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-bold hover:opacity-90 transition"
              >
                <span>Open Milestone Exams</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </section>
        </div>

        {/* Right: 6-Skill Radar Chart (Recharts) */}
        <section className="lg:col-span-6 rounded-2xl bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 p-5 shadow-soft flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                6-Skill Balance Radar
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Live growth across all core English competencies
              </p>
            </div>
          </div>

          <div className="w-full h-64 sm:h-72">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="74%" data={radarData}>
                <PolarGrid stroke="#94a3b8" strokeOpacity={0.3} />
                <PolarAngleAxis
                  dataKey="skill"
                  tick={{ fill: '#64748b', fontSize: 12, fontWeight: 600 }}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid rgba(148,163,184,0.3)',
                    fontSize: '12px',
                  }}
                />
                <Radar
                  name="Mastery"
                  dataKey="score"
                  stroke="#0D9488"
                  strokeWidth={2.5}
                  fill="#14B8A6"
                  fillOpacity={0.28}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>
    </div>
  );
};
