import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpenText,
  Clock,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  CheckCircle2,
  XCircle,
  X,
} from 'lucide-react';
import { DayLesson, VocabItem } from '../../types/curriculum';
import { useApp } from '../../context/AppContext';
import { speakText } from '../../lib/speech';

interface Props {
  lesson: DayLesson;
  isCompleted: boolean;
  onComplete: () => void;
}

export const ReadingModule: React.FC<Props> = ({ lesson, isCompleted, onComplete }) => {
  const { progress } = useApp();
  const { reading, vocabulary } = lesson;

  const [selectedVocab, setSelectedVocab] = useState<VocabItem | null>(null);
  const [secondsElapsed, setSecondsElapsed] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => setSecondsElapsed((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  // Build regex to highlight any day vocabulary appearing in the reading passage
  const { vocabLookup, highlightRegex } = useMemo(() => {
    const map = new Map<string, VocabItem>();
    vocabulary.forEach((v) => map.set(v.word.toLowerCase(), v));
    const sortedTerms = [...vocabulary]
      .map((v) => v.word)
      .sort((a, b) => b.length - a.length)
      .map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const regex = sortedTerms.length > 0 ? new RegExp(`\\b(${sortedTerms.join('|')})\\b`, 'gi') : null;
    return { vocabLookup: map, highlightRegex: regex };
  }, [vocabulary]);

  const formatClock = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const renderHighlightedParagraph = (paragraph: string) => {
    if (!highlightRegex) return paragraph;
    const parts = paragraph.split(highlightRegex);
    return parts.map((part, i) => {
      const matched = vocabLookup.get(part.toLowerCase());
      if (!matched) return <React.Fragment key={i}>{part}</React.Fragment>;
      const isSelected = selectedVocab?.id === matched.id;
      return (
        <button
          key={i}
          type="button"
          onClick={() => setSelectedVocab(matched)}
          className={`inline px-1.5 py-0.5 mx-0.5 rounded-md font-semibold underline decoration-dotted underline-offset-4 transition ${
            isSelected
              ? 'bg-brand-600 text-white decoration-white'
              : 'bg-brand-50 dark:bg-brand-950/50 text-brand-800 dark:text-brand-300 decoration-brand-500 hover:bg-brand-100 dark:hover:bg-brand-900/60'
          }`}
        >
          {part}
        </button>
      );
    });
  };

  return (
    <div className="space-y-6">
      {/* Reading Passage Card */}
      <section className="rounded-2xl bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 p-5 shadow-soft space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200/70 dark:border-slate-800">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
              <BookOpenText className="w-4 h-4" />
              <span>CEFR {lesson.cefr} Reading Room • ~{reading.estimatedMinutes} min</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
              {reading.title}
            </h3>
          </div>

          {/* Interactive Reading Timer */}
          <div className="flex items-center gap-2 rounded-xl bg-slate-100 dark:bg-slate-800/80 px-3 py-1.5">
            <Clock className="w-4 h-4 text-brand-600 dark:text-brand-400" />
            <span className="font-mono text-sm font-bold text-slate-800 dark:text-slate-100">
              {formatClock(secondsElapsed)}
            </span>
            <button
              type="button"
              onClick={() => setTimerRunning((r) => !r)}
              aria-label={timerRunning ? 'Pause timer' : 'Start timer'}
              className="p-1 rounded-lg hover:bg-white dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200"
            >
              {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={() => {
                setTimerRunning(false);
                setSecondsElapsed(0);
              }}
              aria-label="Reset timer"
              className="p-1 rounded-lg hover:bg-white dark:hover:bg-slate-700 text-slate-500"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400">
          Tap any <span className="px-1.5 py-0.5 rounded bg-brand-50 dark:bg-brand-950/50 text-brand-700 dark:text-brand-300 font-semibold">highlighted word</span> in the passage to reveal its Arabic definition, IPA pronunciation, and audio.
        </p>

        {/* Tap-to-Reveal Vocabulary Popover Card */}
        {selectedVocab && (
          <div className="rounded-xl bg-amber-50/90 dark:bg-amber-950/35 border border-amber-300/80 dark:border-amber-800 p-4 flex items-start justify-between gap-3 shadow-sm">
            <div className="space-y-1">
              <div className="flex items-center flex-wrap gap-2">
                <span className="text-base font-bold text-slate-900 dark:text-white">
                  {selectedVocab.word}
                </span>
                <span className="text-xs font-mono text-slate-600 dark:text-slate-300">
                  {selectedVocab.ipa}
                </span>
                <span className="text-[11px] px-2 py-0.5 rounded bg-white/80 dark:bg-slate-900 text-slate-600 dark:text-slate-300">
                  {selectedVocab.pos}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    speakText(selectedVocab.word, {
                      accent: progress.settings.voiceAccent,
                      rate: progress.settings.speechRate,
                    })
                  }
                  className="p-1 rounded-lg bg-white dark:bg-slate-800 text-brand-600 hover:bg-brand-50"
                  aria-label="Listen to word"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="font-ar text-sm font-bold text-amber-900 dark:text-amber-200">
                {selectedVocab.arabic}
              </p>
              <p className="text-xs text-slate-700 dark:text-slate-300">
                Example: “{selectedVocab.example}”
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedVocab(null)}
              aria-label="Close definition"
              className="p-1 rounded-lg text-slate-500 hover:bg-amber-100 dark:hover:bg-amber-900/50"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Graded Paragraphs */}
        <div className="space-y-4 text-base sm:text-[17px] leading-[1.85] text-slate-800 dark:text-slate-200">
          {reading.paragraphs.map((p, idx) => (
            <p key={idx}>{renderHighlightedParagraph(p)}</p>
          ))}
        </div>

        {/* Quick Key Word Pills */}
        <div className="pt-3 border-t border-slate-200/70 dark:border-slate-800">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
            Tap any glossary word from today
          </div>
          <div className="flex flex-wrap gap-1.5">
            {vocabulary.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setSelectedVocab(v)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition ${
                  selectedVocab?.id === v.id
                    ? 'bg-brand-600 text-white border-brand-600'
                    : 'bg-slate-50 dark:bg-slate-900/60 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-brand-400'
                }`}
              >
                {v.word}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Reading Comprehension Questions */}
      <section className="rounded-2xl bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 p-5 shadow-soft space-y-4">
        <h4 className="text-base font-bold text-slate-900 dark:text-white">
          Reading Comprehension
        </h4>
        <div className="space-y-4">
          {reading.questions.map((q, idx) => {
            const chosen = answers[q.id];
            const isAnswered = chosen !== undefined;
            const isCorrect = chosen === q.correctIndex;
            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200/80 dark:border-slate-800 p-4 space-y-3 bg-slate-50/50 dark:bg-slate-900/40"
              >
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {idx + 1}. {q.question}
                </p>
                <div className="space-y-2">
                  {q.options.map((opt, optIdx) => {
                    let cls =
                      'bg-white dark:bg-surface-dark border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-brand-400';
                    if (isAnswered) {
                      if (optIdx === q.correctIndex) {
                        cls =
                          'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-semibold';
                      } else if (optIdx === chosen) {
                        cls =
                          'bg-rose-50 dark:bg-rose-950/50 border-rose-500 text-rose-900 dark:text-rose-200';
                      }
                    }
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                        className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-sm transition flex items-center justify-between gap-2 ${cls}`}
                      >
                        <span className={/[\u0600-\u06FF]/.test(opt) ? 'font-ar' : ''}>{opt}</span>
                        {isAnswered && optIdx === q.correctIndex && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        )}
                        {isAnswered && optIdx === chosen && optIdx !== q.correctIndex && (
                          <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
                {isAnswered && (
                  <p
                    className={`text-xs rounded-lg px-3 py-2 ${
                      isCorrect
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200'
                        : 'bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200'
                    }`}
                  >
                    {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={onComplete}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold shadow-sm transition"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>{isCompleted ? 'Reading Room Completed (+5 XP Replay)' : 'Complete Reading Room (+25 XP)'}</span>
        </button>
      </div>
    </div>
  );
};
