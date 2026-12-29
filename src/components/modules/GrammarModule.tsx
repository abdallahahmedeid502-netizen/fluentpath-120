import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Languages,
  RotateCcw,
  Lightbulb,
  BookMarked,
} from 'lucide-react';
import { DayLesson } from '../../types/curriculum';
import { useApp } from '../../context/AppContext';

interface Props {
  lesson: DayLesson;
  isCompleted: boolean;
  onComplete: () => void;
}

export const GrammarModule: React.FC<Props> = ({ lesson, isCompleted, onComplete }) => {
  const { progress } = useApp();
  const { grammar } = lesson;
  const [showArabicRule, setShowArabicRule] = useState(progress.settings.showArabicByDefault);

  // MCQ state
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});

  // Fill-in-the-blank state
  const [fillInputs, setFillInputs] = useState<Record<string, string>>({});
  const [fillChecked, setFillChecked] = useState<Record<string, boolean>>({});
  const [fillHints, setFillHints] = useState<Record<string, boolean>>({});

  // Tap Sentence Builder state (stores indices from grammar.sentenceBuilder.tokens)
  const [selectedTokenIndices, setSelectedTokenIndices] = useState<number[]>([]);
  const [builderChecked, setBuilderChecked] = useState(false);

  const builtSentence = selectedTokenIndices
    .map((idx) => grammar.sentenceBuilder.tokens[idx])
    .join(' ');
  const isBuilderCorrect =
    builtSentence.trim().toLowerCase() ===
    grammar.sentenceBuilder.targetSentence.trim().toLowerCase();

  const toggleToken = (tokenIdx: number) => {
    setBuilderChecked(false);
    setSelectedTokenIndices((prev) =>
      prev.includes(tokenIdx) ? prev.filter((i) => i !== tokenIdx) : [...prev, tokenIdx]
    );
  };

  const normalize = (s: string) =>
    s
      .trim()
      .toLowerCase()
      .replace(/[’']/g, "'")
      .replace(/\s+/g, ' ');

  return (
    <div className="space-y-6">
      {/* 1. Grammar Explanation Card */}
      <section className="rounded-2xl bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 p-5 shadow-soft space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
              <BookMarked className="w-4 h-4" />
              <span>Grammar Studio</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
              {grammar.title}
            </h3>
            <p className="font-ar text-sm font-semibold text-slate-500 dark:text-slate-400 mt-0.5">
              {grammar.titleAr}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowArabicRule((v) => !v)}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
              showArabicRule
                ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-200 border-amber-300 dark:border-amber-800'
                : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
            }`}
          >
            <Languages className="w-4 h-4" />
            <span className="font-ar">{showArabicRule ? 'إخفاء الشرح بالعربي' : 'شرح بالعربي'}</span>
          </button>
        </div>

        {/* Formula Pill */}
        <div className="rounded-xl bg-brand-50/70 dark:bg-brand-950/30 border border-brand-200/70 dark:border-brand-900 px-4 py-3">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-brand-700 dark:text-brand-300">
            Structure / Formula
          </div>
          <p className="font-mono text-sm font-semibold text-slate-900 dark:text-white mt-1">
            {grammar.formula}
          </p>
        </div>

        {/* English Rule */}
        <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
          {grammar.explanationEn}
        </p>

        {/* Toggleable Arabic Explanation */}
        {showArabicRule && (
          <div className="rounded-xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200/70 dark:border-amber-900/60 p-4">
            <div className="font-ar text-xs font-bold text-amber-800 dark:text-amber-300 mb-1">
              الشرح المبسط بالعربية
            </div>
            <p className="font-ar text-sm text-slate-800 dark:text-slate-200 leading-loose">
              {grammar.explanationAr}
            </p>
          </div>
        )}

        {/* Common Mistake Alert */}
        <div className="rounded-xl bg-rose-50/60 dark:bg-rose-950/20 border border-rose-200/70 dark:border-rose-900/60 p-4 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-700 dark:text-rose-300">
            <AlertTriangle className="w-4 h-4" />
            <span>Common Arabic-to-English Mistake Alert</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
            <div className="rounded-lg bg-white/80 dark:bg-slate-900/60 px-3 py-2 border border-rose-200 dark:border-rose-900">
              <span className="text-xs font-bold text-rose-600 dark:text-rose-400 block">Avoid</span>
              <span className="line-through text-slate-600 dark:text-slate-400">
                {grammar.commonMistake.wrong}
              </span>
            </div>
            <div className="rounded-lg bg-white/80 dark:bg-slate-900/60 px-3 py-2 border border-emerald-200 dark:border-emerald-900">
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 block">
                Use Instead
              </span>
              <span className="font-semibold text-slate-900 dark:text-white">
                {grammar.commonMistake.right}
              </span>
            </div>
          </div>
          <p className="font-ar text-xs text-slate-700 dark:text-slate-300 pt-1">
            {grammar.commonMistake.tipAr}
          </p>
        </div>
      </section>

      {/* 2. Drill A: Multiple Choice */}
      <section className="rounded-2xl bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 p-5 shadow-soft space-y-4">
        <h4 className="text-base font-bold text-slate-900 dark:text-white">
          Drill 1 — Multiple Choice
        </h4>
        <div className="space-y-4">
          {grammar.mcqs.map((q, qIdx) => {
            const chosen = mcqAnswers[q.id];
            const isAnswered = chosen !== undefined;
            const isCorrect = chosen === q.correctIndex;

            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200/80 dark:border-slate-800 p-4 space-y-3 bg-slate-50/50 dark:bg-slate-900/40"
              >
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {qIdx + 1}. {q.prompt}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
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
                      } else {
                        cls =
                          'bg-white/60 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 text-slate-400';
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => setMcqAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                        className={`text-left px-3.5 py-2.5 rounded-xl border text-sm transition flex items-center justify-between gap-2 ${cls}`}
                      >
                        <span>{opt}</span>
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
                  <div
                    className={`rounded-xl px-3.5 py-2.5 text-xs space-y-1 ${
                      isCorrect
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200'
                        : 'bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200'
                    }`}
                  >
                    <p className="font-semibold">
                      {isCorrect ? 'Correct! ' : 'Not quite. '}
                      {q.explanationEn}
                    </p>
                    <p className="font-ar text-slate-700 dark:text-slate-300">{q.explanationAr}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Drill B: Fill in the Blank */}
      <section className="rounded-2xl bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 p-5 shadow-soft space-y-4">
        <h4 className="text-base font-bold text-slate-900 dark:text-white">
          Drill 2 — Fill in the Blank
        </h4>
        <div className="space-y-4">
          {grammar.fillBlanks.map((fb, idx) => {
            const val = fillInputs[fb.id] || '';
            const checked = fillChecked[fb.id];
            const accepted = [fb.answer, ...(fb.acceptedAnswers || [])].map(normalize);
            const ok = checked && accepted.includes(normalize(val));

            return (
              <div
                key={fb.id}
                className="rounded-xl border border-slate-200/80 dark:border-slate-800 p-4 space-y-3 bg-slate-50/50 dark:bg-slate-900/40"
              >
                <div className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-slate-500">{idx + 1}.</span>
                  <span>{fb.before}</span>
                  <input
                    type="text"
                    value={val}
                    onChange={(e) => {
                      setFillInputs((prev) => ({ ...prev, [fb.id]: e.target.value }));
                      setFillChecked((prev) => ({ ...prev, [fb.id]: false }));
                    }}
                    placeholder="Type answer..."
                    className="px-3 py-1.5 w-44 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-500"
                  />
                  <span>{fb.after}</span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setFillChecked((prev) => ({ ...prev, [fb.id]: true }))}
                    className="px-3.5 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold transition"
                  >
                    Check Answer
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setFillHints((prev) => ({ ...prev, [fb.id]: !prev[fb.id] }))
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300"
                  >
                    <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                    <span>Hint</span>
                  </button>
                  {fillHints[fb.id] && (
                    <span className="text-xs text-amber-700 dark:text-amber-300 font-medium">
                      {fb.hint}
                    </span>
                  )}
                </div>

                {checked && (
                  <div
                    className={`rounded-xl px-3.5 py-2.5 text-xs space-y-1 ${
                      ok
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200'
                        : 'bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200'
                    }`}
                  >
                    <p className="font-semibold">
                      {ok
                        ? `Spot on! "${fb.answer}" is correct.`
                        : `Expected: "${fb.answer}"`}
                    </p>
                    <p className="font-ar text-slate-700 dark:text-slate-300">{fb.explanationAr}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Drill C: Tap Sentence Builder */}
      <section className="rounded-2xl bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 p-5 shadow-soft space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h4 className="text-base font-bold text-slate-900 dark:text-white">
              Drill 3 — Tap Sentence Builder
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {grammar.sentenceBuilder.instruction}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setSelectedTokenIndices([]);
              setBuilderChecked(false);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>

        <p className="font-ar text-sm text-amber-800 dark:text-amber-300 bg-amber-50/70 dark:bg-amber-950/25 rounded-xl px-3.5 py-2 border border-amber-200/60 dark:border-amber-900/50">
          المعنى المستهدف: {grammar.sentenceBuilder.translationAr}
        </p>

        {/* Dropzone / Assembled Sentence */}
        <div className="min-h-[60px] rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/50 p-3 flex flex-wrap gap-2 items-center">
          {selectedTokenIndices.length === 0 ? (
            <span className="text-xs text-slate-400">
              Tap words below to assemble the sentence in order...
            </span>
          ) : (
            selectedTokenIndices.map((tokenIdx) => (
              <button
                key={`placed-${tokenIdx}`}
                type="button"
                onClick={() => toggleToken(tokenIdx)}
                className="px-3 py-1.5 rounded-lg bg-brand-600 text-white text-sm font-medium shadow-sm hover:bg-brand-700 transition"
              >
                {grammar.sentenceBuilder.tokens[tokenIdx]}
              </button>
            ))
          )}
        </div>

        {/* Word Bank */}
        <div className="flex flex-wrap gap-2">
          {grammar.sentenceBuilder.tokens.map((tok, idx) => {
            const used = selectedTokenIndices.includes(idx);
            return (
              <button
                key={`bank-${idx}`}
                type="button"
                disabled={used}
                onClick={() => toggleToken(idx)}
                className={`px-3 py-1.5 rounded-lg border text-sm font-medium transition ${
                  used
                    ? 'opacity-35 bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 cursor-default'
                    : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-100 hover:border-brand-500 hover:text-brand-600 shadow-sm'
                }`}
              >
                {tok}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            disabled={selectedTokenIndices.length === 0}
            onClick={() => setBuilderChecked(true)}
            className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 disabled:opacity-40 text-white text-xs font-semibold transition"
          >
            Check Sentence
          </button>
        </div>

        {builderChecked && (
          <div
            className={`rounded-xl px-4 py-3 text-xs space-y-1 ${
              isBuilderCorrect
                ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200'
                : 'bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200'
            }`}
          >
            <p className="font-semibold">
              {isBuilderCorrect
                ? 'Excellent word order!'
                : `Compare with target: "${grammar.sentenceBuilder.targetSentence}"`}
            </p>
          </div>
        )}
      </section>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={onComplete}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold shadow-sm transition"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>{isCompleted ? 'Grammar Studio Completed (+5 XP Replay)' : 'Complete Grammar Studio (+25 XP)'}</span>
        </button>
      </div>
    </div>
  );
};
