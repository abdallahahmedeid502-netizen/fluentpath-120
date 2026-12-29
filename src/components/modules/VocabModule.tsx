import React, { useState } from 'react';
import {
  Volume2,
  Plus,
  Check,
  CheckCircle2,
  Sparkles,
  BookOpen,
  RotateCw,
} from 'lucide-react';
import { DayLesson } from '../../types/curriculum';
import { useApp } from '../../context/AppContext';
import { speakText } from '../../lib/speech';

interface Props {
  lesson: DayLesson;
  isCompleted: boolean;
  onComplete: () => void;
}

export const VocabModule: React.FC<Props> = ({ lesson, isCompleted, onComplete }) => {
  const { progress, addVocabToSrs } = useApp();
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [revealedExamples, setRevealedExamples] = useState<Record<string, boolean>>({});
  const [addedBanner, setAddedBanner] = useState<string | null>(null);
  const [audioNotice, setAudioNotice] = useState<string | null>(null);

  const inSrsCount = lesson.vocabulary.filter((v) => Boolean(progress.srsCards[v.id])).length;
  const allInSrs = inSrsCount === lesson.vocabulary.length;

  const handleSpeak = (id: string, text: string) => {
    setAudioNotice(null);
    speakText(text, {
      accent: progress.settings.voiceAccent,
      rate: progress.settings.speechRate,
      onStart: () => setSpeakingId(id),
      onEnd: () => setSpeakingId(null),
      onError: (msg) => {
        setSpeakingId(null);
        setAudioNotice(msg);
      },
    });
  };

  const handleAddAll = () => {
    const added = addVocabToSrs(lesson.vocabulary);
    setAddedBanner(
      added > 0
        ? `Added ${added} word${added > 1 ? 's' : ''} to your SM-2 SRS review queue!`
        : 'All words from today are already in your SRS queue.'
    );
    window.setTimeout(() => setAddedBanner(null), 3500);
  };

  const handleAddOne = (index: number) => {
    addVocabToSrs([lesson.vocabulary[index]]);
  };

  return (
    <div className="space-y-5">
      {/* Header action bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 p-4 shadow-soft">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
            <BookOpen className="w-4 h-4" />
            <span>{lesson.vocabulary.length} Core Words & Collocations</span>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
            Tap any audio icon to hear pronunciation ({progress.settings.voiceAccent}), then queue words into SRS for long-term memory.
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddAll}
          className={`shrink-0 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition ${
            allInSrs
              ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
              : 'bg-brand-600 hover:bg-brand-700 text-white shadow-sm'
          }`}
        >
          {allInSrs ? <Check className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
          {allInSrs ? `All ${lesson.vocabulary.length} in SRS` : `Add All to SRS (${inSrsCount}/${lesson.vocabulary.length})`}
        </button>
      </div>

      {addedBanner && (
        <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 px-4 py-2.5 text-sm text-emerald-800 dark:text-emerald-200 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{addedBanner}</span>
        </div>
      )}

      {audioNotice && (
        <div className="rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 px-4 py-2.5 text-xs text-amber-800 dark:text-amber-200 font-ar leading-relaxed">
          {audioNotice}
        </div>
      )}

      {/* Vocabulary cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {lesson.vocabulary.map((item, idx) => {
          const inSrs = Boolean(progress.srsCards[item.id]);
          const isSpeakingWord = speakingId === item.id;
          const isSpeakingEx = speakingId === `${item.id}-ex`;
          const showArEx = revealedExamples[item.id] ?? progress.settings.showArabicByDefault;

          return (
            <article
              key={item.id}
              className="rounded-2xl bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 p-4 shadow-soft flex flex-col justify-between gap-3 transition hover:border-brand-300 dark:hover:border-brand-700"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center flex-wrap gap-2">
                      <span className="text-xs font-medium text-slate-400">#{idx + 1}</span>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
                        {item.word}
                      </h3>
                      <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                        {item.pos}
                      </span>
                    </div>
                    <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                      {item.ipa}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleSpeak(item.id, item.word)}
                      aria-label={`Pronounce ${item.word}`}
                      className={`p-2 rounded-xl border transition ${
                        isSpeakingWord
                          ? 'bg-brand-600 text-white border-brand-600'
                          : 'bg-slate-50 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-brand-50 dark:hover:bg-brand-950/50 hover:text-brand-600'
                      }`}
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAddOne(idx)}
                      disabled={inSrs}
                      aria-label={inSrs ? 'Already in SRS' : 'Add to SRS'}
                      className={`px-2.5 py-2 rounded-xl text-xs font-semibold border transition inline-flex items-center gap-1 ${
                        inSrs
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800 cursor-default'
                          : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-brand-500 hover:text-brand-600'
                      }`}
                    >
                      {inSrs ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                      <span>{inSrs ? 'SRS' : 'Add'}</span>
                    </button>
                  </div>
                </div>

                {/* Arabic Meaning */}
                <div className="mt-2.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200/60 dark:border-amber-900/50 px-3 py-2">
                  <p className="font-ar text-sm font-bold text-amber-900 dark:text-amber-200">
                    {item.arabic}
                  </p>
                </div>

                {/* Example Sentence */}
                <div className="mt-3 space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                      “{item.example}”
                    </p>
                    <button
                      type="button"
                      onClick={() => handleSpeak(`${item.id}-ex`, item.example)}
                      title="Listen to example sentence"
                      className={`p-1.5 rounded-lg shrink-0 transition ${
                        isSpeakingEx
                          ? 'bg-brand-600 text-white'
                          : 'text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  {showArEx ? (
                    <p className="font-ar text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {item.exampleAr}
                    </p>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedExamples((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className="inline-flex items-center gap-1 text-xs font-medium text-brand-600 dark:text-brand-400 hover:underline"
                    >
                      <RotateCw className="w-3 h-3" />
                      <span className="font-ar">إظهار ترجمة المثال</span>
                    </button>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Complete module CTA */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Tip: Queue today’s vocabulary into SRS before moving to Grammar Studio so cards schedule automatically.
        </p>
        <button
          type="button"
          onClick={() => {
            addVocabToSrs(lesson.vocabulary);
            onComplete();
          }}
          className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition ${
            isCompleted
              ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
              : 'bg-brand-600 hover:bg-brand-700 text-white shadow-sm'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>{isCompleted ? 'Vocabulary Completed (+5 XP Replay)' : 'Complete Vocabulary & Sync SRS (+25 XP)'}</span>
        </button>
      </div>
    </div>
  );
};
