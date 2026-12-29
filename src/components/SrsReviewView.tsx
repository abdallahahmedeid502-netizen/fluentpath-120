import React, { useMemo, useState } from 'react';
import {
  Layers,
  Volume2,
  RotateCw,
  CheckCircle2,
  Sparkles,
  Plus,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  getDueCards,
  getSrsStats,
  previewNextIntervalLabel,
} from '../lib/srs';
import { getDayLesson } from '../data/curriculumEngine';
import { speakText } from '../lib/speech';
import { SrsQuality } from '../types/curriculum';

const RATING_BUTTONS: {
  quality: SrsQuality;
  label: string;
  labelAr: string;
  cls: string;
}[] = [
  {
    quality: 'again',
    label: 'Again',
    labelAr: 'أعد',
    cls: 'bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/50 dark:hover:bg-rose-900/60 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800',
  },
  {
    quality: 'hard',
    label: 'Hard',
    labelAr: 'صعب',
    cls: 'bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/50 dark:hover:bg-amber-900/60 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800',
  },
  {
    quality: 'good',
    label: 'Good',
    labelAr: 'جيد',
    cls: 'bg-brand-50 hover:bg-brand-100 dark:bg-brand-950/50 dark:hover:bg-brand-900/60 text-brand-800 dark:text-brand-300 border-brand-200 dark:border-brand-800',
  },
  {
    quality: 'easy',
    label: 'Easy',
    labelAr: 'سهل',
    cls: 'bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/50 dark:hover:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
  },
];

export const SrsReviewView: React.FC = () => {
  const { progress, reviewCard, addVocabToSrs, openDay } = useApp();
  const [flipped, setFlipped] = useState(false);
  const [sessionReviewed, setSessionReviewed] = useState(0);

  const dueCards = useMemo(() => getDueCards(progress.srsCards), [progress.srsCards]);
  const stats = useMemo(() => getSrsStats(progress.srsCards), [progress.srsCards]);
  const currentCard = dueCards[0] || null;

  const handleRate = (quality: SrsQuality) => {
    if (!currentCard) return;
    reviewCard(currentCard.vocabId, quality);
    setFlipped(false);
    setSessionReviewed((c) => c + 1);
  };

  const handleSeedCurrentDay = () => {
    const lesson = getDayLesson(progress.currentDay);
    addVocabToSrs(lesson.vocabulary);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            SM-2 Spaced Repetition
          </h1>
          <p className="font-ar text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            مراجعة البطاقات الذكية لترسيخ المفردات في الذاكرة طويلة المدى
          </p>
        </div>
        <button
          type="button"
          onClick={handleSeedCurrentDay}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-700 text-xs font-bold text-brand-700 dark:text-brand-300 hover:border-brand-400 transition"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Sync Day {progress.currentDay} Vocabulary</span>
        </button>
      </div>

      {/* Deck Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Due Now', value: stats.due, accent: 'text-amber-600 dark:text-amber-400' },
          { label: 'Learning', value: stats.learning, accent: 'text-brand-600 dark:text-brand-400' },
          { label: 'Mastered (21d+)', value: stats.mastered, accent: 'text-emerald-600 dark:text-emerald-400' },
          { label: 'Total in Deck', value: stats.total, accent: 'text-slate-800 dark:text-slate-100' },
        ].map((st) => (
          <div
            key={st.label}
            className="rounded-2xl bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 p-4 shadow-soft"
          >
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {st.label}
            </div>
            <div className={`text-2xl font-extrabold mt-1 ${st.accent}`}>{st.value}</div>
          </div>
        ))}
      </div>

      {/* Review Stage */}
      {stats.total === 0 ? (
        <section className="rounded-3xl bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 p-8 text-center shadow-soft space-y-4">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-brand-50 dark:bg-brand-950/50 text-brand-600 dark:text-brand-400 flex items-center justify-center">
            <Layers className="w-7 h-7" />
          </div>
          <div className="space-y-1 max-w-md mx-auto">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Your SRS Deck Is Ready to Start
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Load Day {progress.currentDay}’s vocabulary cards with one tap, or study any day’s Vocabulary module to automatically build your personal deck.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleSeedCurrentDay}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold shadow-sm transition"
            >
              <Sparkles className="w-4 h-4" />
              <span>Load Day {progress.currentDay} Cards Now</span>
            </button>
            <button
              type="button"
              onClick={() => openDay(progress.currentDay)}
              className="px-5 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm font-semibold"
            >
              Open Day {progress.currentDay} Lesson
            </button>
          </div>
        </section>
      ) : !currentCard ? (
        <section className="rounded-3xl bg-white dark:bg-surface-dark border border-emerald-200 dark:border-emerald-800/80 p-8 text-center shadow-soft space-y-4">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div className="space-y-1 max-w-md mx-auto">
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              All Caught Up!
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              You have reviewed {sessionReviewed} card{sessionReviewed === 1 ? '' : 's'} this session and zero cards are currently due.
            </p>
            <p className="font-ar text-xs text-slate-500 dark:text-slate-400">
              أحسنت! لا توجد بطاقات مستحقة الآن. يمكنك إضافة مفردات اليوم الحالي لمواصلة التقدم.
            </p>
          </div>
          <button
            type="button"
            onClick={handleSeedCurrentDay}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold"
          >
            <Plus className="w-4 h-4" />
            <span>Add Day {progress.currentDay} Vocabulary</span>
          </button>
        </section>
      ) : (
        <section className="max-w-xl mx-auto space-y-4">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400 px-1">
            <span>From Day {currentCard.day}</span>
            <span>{dueCards.length} remaining in queue</span>
          </div>

          {/* Interactive Flashcard */}
          <div
            onClick={() => setFlipped((f) => !f)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === ' ' || e.key === 'Enter') {
                e.preventDefault();
                setFlipped((f) => !f);
              }
            }}
            className="cursor-pointer rounded-3xl bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 shadow-card min-h-[290px] flex flex-col justify-between transition hover:border-brand-400"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                {currentCard.pos}
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  speakText(flipped ? currentCard.example : currentCard.word, {
                    accent: progress.settings.voiceAccent,
                    rate: progress.settings.speechRate,
                  });
                }}
                aria-label="Listen to card audio"
                className="p-2.5 rounded-xl bg-brand-50 dark:bg-brand-950/50 text-brand-700 dark:text-brand-300 hover:bg-brand-100"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>

            <div className="text-center py-6 space-y-3">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                {currentCard.word}
              </h2>
              <p className="font-mono text-sm text-slate-500 dark:text-slate-400">
                {currentCard.ipa}
              </p>

              {flipped ? (
                <div className="pt-4 mt-4 border-t border-slate-200/80 dark:border-slate-800 space-y-3">
                  <p className="font-ar text-xl font-extrabold text-amber-800 dark:text-amber-300">
                    {currentCard.arabic}
                  </p>
                  <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                    “{currentCard.example}”
                  </p>
                  <p className="font-ar text-xs text-slate-500 dark:text-slate-400">
                    {currentCard.exampleAr}
                  </p>
                </div>
              ) : (
                <p className="text-xs text-slate-400 pt-4 inline-flex items-center gap-1.5">
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>Tap card to reveal Arabic meaning & example</span>
                </p>
              )}
            </div>

            <div className="text-center text-[11px] text-slate-400">
              Ease {currentCard.easeFactor.toFixed(2)} • Repetitions {currentCard.repetitions}
            </div>
          </div>

          {/* SM-2 Rating Controls */}
          {flipped ? (
            <div className="grid grid-cols-4 gap-2">
              {RATING_BUTTONS.map((btn) => (
                <button
                  key={btn.quality}
                  type="button"
                  onClick={() => handleRate(btn.quality)}
                  className={`rounded-2xl border p-3 flex flex-col items-center gap-0.5 transition ${btn.cls}`}
                >
                  <span className="text-xs sm:text-sm font-extrabold">{btn.label}</span>
                  <span className="font-ar text-[11px] font-semibold opacity-80">
                    {btn.labelAr}
                  </span>
                  <span className="text-[10px] font-mono font-bold mt-0.5 opacity-75">
                    {previewNextIntervalLabel(currentCard, btn.quality)}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setFlipped(true)}
              className="w-full py-3.5 rounded-2xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold shadow-sm transition"
            >
              Show Answer
            </button>
          )}
        </section>
      )}
    </div>
  );
};
