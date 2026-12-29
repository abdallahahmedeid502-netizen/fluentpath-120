import React, { useMemo, useState } from 'react';
import {
  Lock,
  CheckCircle2,
  Unlock,
  Search,
  Award,
  Sparkles,
} from 'lucide-react';
import { getAllDays, PHASE_META } from '../data/curriculumEngine';
import { useApp } from '../context/AppContext';

export const MapView: React.FC = () => {
  const {
    progress,
    openDay,
    isDayUnlocked,
    getDayState,
    updateSettings,
    setActiveTab,
  } = useApp();

  const [selectedPhase, setSelectedPhase] = useState<0 | 1 | 2 | 3 | 4>(0);
  const [searchQuery, setSearchQuery] = useState('');

  const allDays = useMemo(() => getAllDays(), []);

  const filteredPhases = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PHASE_META.filter((pm) => selectedPhase === 0 || pm.phase === selectedPhase).map(
      (pm) => {
        const days = allDays.filter((d) => {
          if (d.phase !== pm.phase) return false;
          if (!q) return true;
          return (
            d.title.toLowerCase().includes(q) ||
            d.titleAr.includes(q) ||
            d.grammar.title.toLowerCase().includes(q) ||
            `day ${d.day}`.includes(q) ||
            String(d.day) === q
          );
        });
        return { meta: pm, days };
      }
    );
  }, [allDays, selectedPhase, searchQuery]);

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            120-Day Curriculum Map
          </h1>
          <p className="font-ar text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            خريطة المسار الكامل عبر 4 مراحل متدرجة من A2 حتى B2
          </p>
        </div>

        {/* Free Navigation Quick Toggle */}
        <button
          type="button"
          onClick={() =>
            updateSettings({ freeNavigation: !progress.settings.freeNavigation })
          }
          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
            progress.settings.freeNavigation
              ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200 border-emerald-300 dark:border-emerald-800'
              : 'bg-white dark:bg-surface-dark text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-brand-400'
          }`}
        >
          {progress.settings.freeNavigation ? (
            <Unlock className="w-3.5 h-3.5" />
          ) : (
            <Lock className="w-3.5 h-3.5" />
          )}
          <span>
            Free Navigation: {progress.settings.freeNavigation ? 'ON (All 120 Open)' : 'OFF'}
          </span>
        </button>
      </div>

      {/* Phase Filter + Search */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {[
            { id: 0 as const, label: 'All Phases (120)' },
            { id: 1 as const, label: 'Phase 1 · A2+' },
            { id: 2 as const, label: 'Phase 2 · B1' },
            { id: 3 as const, label: 'Phase 3 · B1+' },
            { id: 4 as const, label: 'Phase 4 · B2' },
          ].map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedPhase(p.id)}
              className={`shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
                selectedPhase === p.id
                  ? 'bg-brand-600 text-white border-brand-600'
                  : 'bg-white dark:bg-surface-dark text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-brand-400'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="relative flex-1 sm:max-w-xs ml-auto">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search day, topic, or grammar..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-dark text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
      </div>

      {/* Phases List */}
      <div className="space-y-8">
        {filteredPhases.map(({ meta, days }) => {
          const examId = `exam-day-${meta.gateExamDay}`;
          const examAttempt = progress.examAttempts[examId];

          return (
            <section
              key={meta.phase}
              className="rounded-3xl bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 p-5 shadow-soft space-y-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-slate-200/70 dark:border-slate-800">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                    <span>Phase {meta.phase}</span>
                    <span>•</span>
                    <span>Days {meta.range[0]}–{meta.range[1]}</span>
                    <span className="px-2 py-0.5 rounded-md bg-brand-50 dark:bg-brand-950/50">
                      {meta.cefrRange}
                    </span>
                  </div>
                  <h2 className="text-lg font-extrabold text-slate-900 dark:text-white mt-1">
                    {meta.title}
                  </h2>
                  <p className="font-ar text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {meta.titleAr}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {meta.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveTab('tests')}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs font-bold hover:bg-amber-100 dark:hover:bg-amber-950/60 transition"
                >
                  <Award className="w-3.5 h-3.5" />
                  <span>
                    Day {meta.gateExamDay} Gate{' '}
                    {examAttempt ? `(${examAttempt.scorePercent}%)` : 'Exam'}
                  </span>
                </button>
              </div>

              {days.length === 0 ? (
                <p className="text-xs text-slate-400 py-4 text-center">
                  No matching days in Phase {meta.phase}.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {days.map((d) => {
                    const unlocked = isDayUnlocked(d.day);
                    const state = getDayState(d.day);
                    const doneSkills = [
                      state.vocabulary,
                      state.grammar,
                      state.listening,
                      state.reading,
                      state.speaking,
                      state.writing,
                    ].filter(Boolean).length;
                    const completed = doneSkills === 6;
                    const isCurrent = d.day === progress.currentDay;

                    return (
                      <button
                        key={d.day}
                        type="button"
                        disabled={!unlocked}
                        onClick={() => openDay(d.day)}
                        className={`text-left rounded-2xl p-3.5 border transition flex flex-col justify-between gap-2 ${
                          completed
                            ? 'bg-emerald-50/70 dark:bg-emerald-950/25 border-emerald-200 dark:border-emerald-800 hover:border-emerald-400'
                            : isCurrent
                            ? 'bg-brand-50/70 dark:bg-brand-950/35 border-brand-400 dark:border-brand-600 ring-1 ring-brand-400/40'
                            : unlocked
                            ? 'bg-slate-50/70 dark:bg-slate-900/50 border-slate-200/80 dark:border-slate-800 hover:border-brand-400'
                            : 'bg-slate-100/50 dark:bg-slate-900/30 border-slate-200/50 dark:border-slate-800/60 opacity-60 cursor-not-allowed'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span
                              className={`w-8 h-8 rounded-xl text-xs font-extrabold flex items-center justify-center shrink-0 ${
                                completed
                                  ? 'bg-emerald-600 text-white'
                                  : isCurrent
                                  ? 'bg-brand-600 text-white'
                                  : unlocked
                                  ? 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700'
                                  : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                              }`}
                            >
                              {d.day}
                            </span>
                            <div className="min-w-0">
                              <div className="text-xs font-bold text-slate-900 dark:text-white line-clamp-1">
                                {d.title}
                              </div>
                              <div className="font-ar text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
                                {d.titleAr}
                              </div>
                            </div>
                          </div>

                          <div className="shrink-0 mt-0.5">
                            {completed ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                            ) : isCurrent ? (
                              <Sparkles className="w-4 h-4 text-brand-600 dark:text-brand-400" />
                            ) : !unlocked ? (
                              <Lock className="w-3.5 h-3.5 text-slate-400" />
                            ) : null}
                          </div>
                        </div>

                        <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 pt-1">
                          <span className="truncate pr-2">{d.grammar.title}</span>
                          <span className="shrink-0 font-bold text-slate-700 dark:text-slate-300">
                            {doneSkills}/6
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
};
