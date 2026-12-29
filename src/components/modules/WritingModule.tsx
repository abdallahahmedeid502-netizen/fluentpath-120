import React, { useMemo, useState } from 'react';
import {
  PenTool,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Sparkles,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { DayLesson } from '../../types/curriculum';
import { useApp } from '../../context/AppContext';
import { AiWritingEvaluation, evaluateWritingWithGemini } from '../../lib/gemini';

interface Props {
  lesson: DayLesson;
  isCompleted: boolean;
  onComplete: () => void;
}

export const WritingModule: React.FC<Props> = ({ lesson, isCompleted, onComplete }) => {
  const { progress, saveWritingDraft, setActiveTab } = useApp();
  const { writing, vocabulary } = lesson;

  const draft = progress.writingDrafts[lesson.day] || '';
  const [showModel, setShowModel] = useState(false);
  const [rubricChecked, setRubricChecked] = useState<Record<string, boolean>>({});

  // Optional AI Writing Evaluator
  const hasApiKey = Boolean(progress.settings.geminiApiKey.trim());
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiResult, setAiResult] = useState<AiWritingEvaluation | null>(null);

  const wordCount = useMemo(() => {
    const trimmed = draft.trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).filter(Boolean).length;
  }, [draft]);

  // Auto-detect which of today's vocabulary words are used in the learner's text
  const detectedWords = useMemo(() => {
    const lower = draft.toLowerCase();
    return vocabulary.map((v) => {
      const term = v.word.toLowerCase();
      // Match whole word or simple root stem for natural verb/plural inflections
      const stem = term.length > 5 ? term.slice(0, term.length - 1) : term;
      const found = lower.includes(term) || (stem.length >= 4 && lower.includes(stem));
      return { vocab: v, found };
    });
  }, [draft, vocabulary]);

  const usedCount = detectedWords.filter((d) => d.found).length;
  const inWordRange = wordCount >= writing.minWords && wordCount <= writing.maxWords;

  const handleAiEvaluate = async () => {
    if (wordCount < 15) {
      setAiError('Write at least 15 words before requesting an AI evaluation.');
      return;
    }
    setAiError(null);
    setAiLoading(true);
    try {
      const res = await evaluateWritingWithGemini({
        apiKey: progress.settings.geminiApiKey,
        dayTitle: lesson.title,
        targetCefr: lesson.cefr,
        promptEn: writing.promptEn,
        targetWords: vocabulary.map((v) => v.word),
        submission: draft,
      });
      setAiResult(res);
    } catch (err) {
      setAiError(err instanceof Error ? err.message : 'Unable to evaluate writing.');
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Prompt & Task Overview */}
      <section className="rounded-2xl bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 p-5 shadow-soft space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
            <PenTool className="w-4 h-4" />
            <span>Writing Workshop • {writing.taskType}</span>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
            Target: {writing.minWords}–{writing.maxWords} words
          </span>
        </div>

        <p className="text-sm sm:text-base font-medium text-slate-900 dark:text-white leading-relaxed">
          {writing.promptEn}
        </p>
        <p className="font-ar text-xs text-amber-800 dark:text-amber-300 bg-amber-50/70 dark:bg-amber-950/25 rounded-xl px-3.5 py-2.5">
          {writing.promptAr}
        </p>
      </section>

      {/* Auto-Detecting Target Vocabulary & Grammar Checklist */}
      <section className="rounded-2xl bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 p-5 shadow-soft space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
            Live Target Vocabulary Detector
          </h4>
          <span className="text-xs font-bold text-brand-700 dark:text-brand-300">
            {usedCount}/{vocabulary.length} detected
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {detectedWords.map(({ vocab, found }) => (
            <span
              key={vocab.id}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold border transition ${
                found
                  ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200 border-emerald-400 dark:border-emerald-700'
                  : 'bg-slate-50 dark:bg-slate-900/60 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800'
              }`}
            >
              {found && <Check className="w-3.5 h-3.5 text-emerald-600" />}
              <span>{vocab.word}</span>
            </span>
          ))}
        </div>

        <div className="space-y-1.5 pt-2 border-t border-slate-200/70 dark:border-slate-800">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Grammar & Structure Targets
          </div>
          {writing.targetGrammarChecklist.map((item, idx) => (
            <p key={idx} className="text-xs text-slate-600 dark:text-slate-300 flex items-start gap-2">
              <span className="text-brand-600 font-bold">•</span>
              <span>{item}</span>
            </p>
          ))}
        </div>
      </section>

      {/* Editor + Live Word Counter */}
      <section className="rounded-2xl bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 p-5 shadow-soft space-y-3">
        <div className="flex items-center justify-between gap-2">
          <label htmlFor="writing-draft-box" className="text-sm font-bold text-slate-900 dark:text-white">
            Your Draft (Auto-saved offline)
          </label>
          <span
            className={`text-xs font-bold px-2.5 py-1 rounded-full ${
              inWordRange
                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                : wordCount > 0
                ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
            }`}
          >
            {wordCount} / {writing.minWords}–{writing.maxWords} words
          </span>
        </div>

        <textarea
          id="writing-draft-box"
          rows={7}
          value={draft}
          onChange={(e) => saveWritingDraft(lesson.day, e.target.value)}
          placeholder={`Write your ${writing.taskType.toLowerCase()} here...`}
          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/60 p-4 text-sm sm:text-base text-slate-900 dark:text-white leading-relaxed focus:outline-none focus:ring-2 focus:ring-brand-500"
        />

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <button
            type="button"
            onClick={() => setShowModel((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 transition"
          >
            {showModel ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            <span>{showModel ? 'Hide Model Answer' : 'Compare Model Answer'}</span>
          </button>

          {hasApiKey ? (
            <button
              type="button"
              onClick={handleAiEvaluate}
              disabled={aiLoading}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-white text-xs font-bold shadow-sm transition"
            >
              {aiLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Sparkles className="w-4 h-4" />
              )}
              <span>AI Writing Evaluator</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setActiveTab('settings')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-amber-300/80 dark:border-amber-800 bg-amber-50/60 dark:bg-amber-950/25 text-amber-800 dark:text-amber-300 text-xs font-semibold"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Unlock AI Evaluator in Settings</span>
            </button>
          )}
        </div>

        {aiError && (
          <div className="rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 px-3.5 py-2.5 text-xs text-rose-700 dark:text-rose-300 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{aiError}</span>
          </div>
        )}

        {/* Model Answer Comparison */}
        {showModel && (
          <div className="rounded-xl bg-brand-50/60 dark:bg-brand-950/25 border border-brand-200 dark:border-brand-900 p-4 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-brand-700 dark:text-brand-300">
              CEFR {lesson.cefr} Model Answer
            </div>
            <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-line">
              {writing.modelAnswer}
            </p>
          </div>
        )}

        {/* Optional AI Evaluation Result */}
        {aiResult && (
          <div className="rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-amber-300/80 dark:border-amber-800 p-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-brand-600 text-white text-xs font-bold">
                  CEFR {aiResult.cefrGrade}
                </span>
                <span className="text-sm font-bold text-slate-900 dark:text-white">
                  Score: {aiResult.scoreOutOf100}/100
                </span>
              </div>
              <span className="text-xs text-amber-700 dark:text-amber-300 font-semibold">
                Gemini AI Examiner
              </span>
            </div>

            {aiResult.summaryAr && (
              <p className="font-ar text-sm text-slate-800 dark:text-slate-200 bg-amber-50/80 dark:bg-amber-950/30 rounded-xl p-3">
                {aiResult.summaryAr}
              </p>
            )}

            {aiResult.strengths.length > 0 && (
              <div className="space-y-1">
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  Strengths
                </div>
                <ul className="list-disc list-inside text-xs text-slate-700 dark:text-slate-300 space-y-1">
                  {aiResult.strengths.map((s, idx) => (
                    <li key={idx}>{s}</li>
                  ))}
                </ul>
              </div>
            )}

            {aiResult.fixes.length > 0 && (
              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-rose-700 dark:text-rose-400">
                  Grammar & Vocabulary Fixes
                </div>
                {aiResult.fixes.map((fix, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 p-3 text-xs space-y-1"
                  >
                    <p>
                      <span className="line-through text-rose-600">{fix.original}</span> →{' '}
                      <span className="font-bold text-emerald-700 dark:text-emerald-400">
                        {fix.corrected}
                      </span>
                    </p>
                    <p className="font-ar text-slate-600 dark:text-slate-400">{fix.explanationAr}</p>
                  </div>
                ))}
              </div>
            )}

            {aiResult.b2Upgrade && (
              <div className="space-y-1">
                <div className="text-xs font-bold uppercase tracking-wider text-brand-700 dark:text-brand-300">
                  Polished B2 Upgrade
                </div>
                <p className="text-sm text-slate-800 dark:text-slate-200 bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-xl p-3 leading-relaxed">
                  {aiResult.b2Upgrade}
                </p>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Self-Check Rubric */}
      <section className="rounded-2xl bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 p-5 shadow-soft space-y-3">
        <h4 className="text-sm font-bold text-slate-900 dark:text-white">
          Self-Check Rubric Before Submitting
        </h4>
        <div className="space-y-2">
          {writing.rubricItems.map((r) => {
            const checked = Boolean(rubricChecked[r.id]);
            return (
              <label
                key={r.id}
                className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900/50 cursor-pointer transition"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={(e) =>
                    setRubricChecked((prev) => ({ ...prev, [r.id]: e.target.checked }))
                  }
                  className="mt-1 w-4 h-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                />
                <div className="space-y-0.5">
                  <div className="text-sm font-medium text-slate-800 dark:text-slate-200">
                    {r.labelEn}
                  </div>
                  <div className="font-ar text-xs text-slate-500 dark:text-slate-400">
                    {r.labelAr}
                  </div>
                </div>
              </label>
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
          <span>{isCompleted ? 'Writing Workshop Completed (+5 XP Replay)' : 'Complete Writing Workshop (+25 XP)'}</span>
        </button>
      </div>
    </div>
  );
};
