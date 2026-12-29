import React from 'react';
import {
  Sun,
  Moon,
  Compass,
  Map,
  Layers,
  Award,
  Settings,
  Flame,
  Zap,
  GraduationCap,
} from 'lucide-react';
import { ActiveNavTab } from '../types/curriculum';
import { useApp } from '../context/AppContext';
import { getDueCards } from '../lib/srs';
import { computeCefrFromCompletedDays } from '../data/curriculumEngine';

interface Props {
  children: React.ReactNode;
}

const NAV_ITEMS: { id: ActiveNavTab; label: string; shortLabel: string; icon: React.ElementType }[] = [
  { id: 'today', label: 'Today', shortLabel: 'Today', icon: Compass },
  { id: 'map', label: '120-Day Map', shortLabel: 'Map', icon: Map },
  { id: 'srs', label: 'SRS Review', shortLabel: 'SRS', icon: Layers },
  { id: 'tests', label: 'Milestone Tests', shortLabel: 'Tests', icon: Award },
  { id: 'settings', label: 'Settings', shortLabel: 'Settings', icon: Settings },
];

export const Layout: React.FC<Props> = ({ children }) => {
  const {
    progress,
    activeTab,
    setActiveTab,
    setDaySessionOpen,
    updateSettings,
    completedDaysCount,
  } = useApp();

  const dueCount = getDueCards(progress.srsCards).length;
  const cefrInfo = computeCefrFromCompletedDays(completedDaysCount);
  const isDark = progress.settings.theme === 'dark';

  const handleNavSelect = (id: ActiveNavTab) => {
    setActiveTab(id);
    if (id === 'today') {
      setDaySessionOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-canvas-light dark:bg-canvas-dark text-slate-900 dark:text-slate-100 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-white dark:bg-surface-dark border-r border-slate-200/80 dark:border-slate-800 z-30">
        <div className="p-5 flex items-center gap-3 border-b border-slate-200/70 dark:border-slate-800">
          <div className="w-10 h-10 rounded-xl bg-brand-600 text-white flex items-center justify-center shadow-sm">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <div className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white">
              FluentPath <span className="text-brand-600 dark:text-brand-400">120</span>
            </div>
            <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              A2 → B2 Mastery Studio
            </div>
          </div>
        </div>

        {/* CEFR Compact Status */}
        <div className="px-4 pt-4">
          <div className="rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800 p-3 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-600 dark:text-slate-300">
                CEFR {cefrInfo.level}
              </span>
              <span className="font-bold text-brand-700 dark:text-brand-300">
                Day {progress.currentDay}/120
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-brand-600 rounded-full transition-all duration-500"
                style={{ width: `${Math.max(4, cefrInfo.percentToB2)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Sidebar Navigation */}
        <nav className="flex-1 p-4 space-y-1.5" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavSelect(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition ${
                  active
                    ? 'bg-brand-50 dark:bg-brand-950/50 text-brand-700 dark:text-brand-300'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100/80 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </span>
                {item.id === 'srs' && dueCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-500 text-white">
                    {dueCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom Stats & Theme Toggle */}
        <div className="p-4 border-t border-slate-200/70 dark:border-slate-800 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/60 dark:border-amber-900/50 px-3 py-2 flex items-center gap-2">
              <Flame className="w-4 h-4 text-amber-500 shrink-0" />
              <div>
                <div className="text-xs font-extrabold text-slate-900 dark:text-white">
                  {progress.streak}d
                </div>
                <div className="text-[10px] text-slate-500">Streak</div>
              </div>
            </div>
            <div className="rounded-xl bg-brand-50/70 dark:bg-brand-950/30 border border-brand-200/60 dark:border-brand-900/50 px-3 py-2 flex items-center gap-2">
              <Zap className="w-4 h-4 text-brand-600 dark:text-brand-400 shrink-0" />
              <div>
                <div className="text-xs font-extrabold text-slate-900 dark:text-white">
                  {progress.xp}
                </div>
                <div className="text-[10px] text-slate-500">XP</div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => updateSettings({ theme: isDark ? 'light' : 'dark' })}
            className="w-full flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
            <span>{isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col lg:pl-64 min-w-0">
        {/* Mobile Top Bar */}
        <header className="lg:hidden sticky top-0 z-20 bg-white/90 dark:bg-surface-dark/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 px-4 py-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-brand-600 text-white flex items-center justify-center">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-extrabold tracking-tight leading-none">
                FluentPath <span className="text-brand-600 dark:text-brand-400">120</span>
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                Day {progress.currentDay} • {cefrInfo.level}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 text-xs font-bold">
              <Flame className="w-3.5 h-3.5 text-amber-500" />
              {progress.streak}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand-50 dark:bg-brand-950/40 text-brand-700 dark:text-brand-300 text-xs font-bold">
              <Zap className="w-3.5 h-3.5" />
              {progress.xp}
            </span>
            <button
              type="button"
              onClick={() => updateSettings({ theme: isDark ? 'light' : 'dark' })}
              aria-label="Toggle theme"
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </header>

        <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-5 pb-24 lg:pb-10">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Mobile navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 dark:bg-surface-dark/95 backdrop-blur-md border-t border-slate-200/80 dark:border-slate-800 pb-safe"
      >
        <div className="grid grid-cols-5 max-w-lg mx-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavSelect(item.id)}
                className={`relative flex flex-col items-center justify-center py-2.5 gap-1 text-[11px] font-semibold transition ${
                  active
                    ? 'text-brand-600 dark:text-brand-400'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <div className="relative">
                  <Icon className="w-5 h-5" />
                  {item.id === 'srs' && dueCount > 0 && (
                    <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-amber-500 text-white text-[9px] font-bold flex items-center justify-center">
                      {dueCount > 99 ? '99+' : dueCount}
                    </span>
                  )}
                </div>
                <span>{item.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
