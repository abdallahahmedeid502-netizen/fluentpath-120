import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  XCircle,
  Volume2,
  ArrowLeft,
  Clock,
  Trophy,
  RotateCcw,
} from 'lucide-react';
import { MILESTONE_EXAMS, estimateCefrFromExam } from '../data/milestoneExams';
import { ExamAttempt, MilestoneExam } from '../types/curriculum';
import { useApp } from '../context/AppContext';
import { speakText } from '../lib/speech';

export const ExamsView: React.FC = () => {
  const { progress, saveExamAttempt } = useApp();
  const [activeExam, setActiveExam] = useState<MilestoneExam | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submittedAttempt, setSubmittedAttempt] = useState<ExamAttempt | null>(null);

  const startExam = (exam: MilestoneExam) => {
    setActiveExam(exam);
    setAnswers({});
    setSubmittedAttempt(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = () => {
    if (!activeExam) return;
    let correctCount = 0;
    const skillBreakdown: Record<string, { correct: number; total: number }> = {};

    activeExam.questions.forEach((q) => {
      if (!skillBreakdown[q.skill]) {
        skillBreakdown[q.skill] = { correct: 0, total: 0 };
      }
      skillBreakdown[q.skill].total += 1;
      if (answers[q.id] === q.correctIndex) {
        correctCount += 1;
        skillBreakdown[q.skill].correct += 1;
      }
    });

    const scorePercent = Math.round((correctCount / activeExam.questions.length) * 100);
    const attempt: ExamAttempt = {
      examId: activeExam.id,
      scorePercent,
      correctCount,
      totalCount: activeExam.questions.length,
      passed: scorePercent >= activeExam.passingScore,
      cefrEstimate: estimateCefrFromExam(activeExam, scorePercent),
      takenAt: Date.now(),
      skillBreakdown,
    };

    saveExamAttempt(attempt);
    setSubmittedAttempt(attempt);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (activeExam) {
    const answeredCount = Object.keys(answers).length;
    const totalQ = activeExam.questions.length;

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              setActiveExam(null);
              setSubmittedAttempt(null);
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-brand-600"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Milestone Exams</span>
          </button>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-brand-50 dark:bg-brand-950/50 text-brand-700 dark:text-brand-300">
            Target: CEFR {activeExam.targetCefr} • Pass ≥ {activeExam.passingScore}%
          </span>
        </div>

        <div className="rounded-2xl bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 p-5 shadow-soft space-y-2">
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
            {activeExam.title}
          </h1>
          <p className="font-ar text-sm text-slate-500 dark:text-slate-400">
            {activeExam.titleAr}
          </p>
          <p className="text-xs text-slate-500">
            Answered: {answeredCount}/{totalQ} questions
          </p>
        </div>

        {/* Result Banner after submission */}
        {submittedAttempt && (
          <section
            className={`rounded-3xl border p-6 space-y-4 shadow-soft ${
              submittedAttempt.passed
                ? 'bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800'
                : 'bg-amber-50/80 dark:bg-amber-950/30 border-amber-300 dark:border-amber-800'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white ${
                    submittedAttempt.passed ? 'bg-emerald-600' : 'bg-amber-600'
                  }`}
                >
                  <Trophy className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    CEFR Readiness Estimate: {submittedAttempt.cefrEstimate}
                  </div>
                  <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                    {submittedAttempt.scorePercent}% ({submittedAttempt.correctCount}/
                    {submittedAttempt.totalCount})
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={() => startExam(activeExam)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retake Exam</span>
              </button>
            </div>

            <p className="font-ar text-sm text-slate-800 dark:text-slate-200">
              {submittedAttempt.passed
                ? `تهانينا! لقد اجتزت بوابة مستوى ${activeExam.targetCefr} بنجاح، وأداؤك يؤهلك بثقة للانتقال للمرحلة التالية.`
                : `أداء جيد كبداية! راجع الإجابات المشروحة بالأسفل وأعد التدريب على نقاط الضعف لتحقيق ${activeExam.passingScore}% فأكثر.`}
            </p>

            {/* Skill Breakdown */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {Object.entries(submittedAttempt.skillBreakdown).map(([skill, val]) => (
                <div
                  key={skill}
                  className="rounded-xl bg-white/80 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800 p-3"
                >
                  <div className="text-[11px] font-bold uppercase text-slate-500">{skill}</div>
                  <div className="text-base font-extrabold text-slate-900 dark:text-white mt-0.5">
                    {val.correct}/{val.total}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Questions List */}
        <div className="space-y-4">
          {activeExam.questions.map((q, idx) => {
            const chosen = answers[q.id];
            const showReview = submittedAttempt !== null;
            return (
              <div
                key={q.id}
                className="rounded-2xl bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 p-5 shadow-soft space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    Q{idx + 1} • {q.skill}
                  </span>
                </div>

                {q.passage && (
                  <blockquote className="rounded-xl bg-slate-50 dark:bg-slate-900/60 border-l-4 border-brand-500 p-3.5 text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                    {q.passage}
                  </blockquote>
                )}

                {q.audioScript && (
                  <div className="rounded-xl bg-brand-50/70 dark:bg-brand-950/30 border border-brand-200 dark:border-brand-900 p-3.5 flex flex-wrap items-center justify-between gap-3">
                    <div className="text-xs text-brand-900 dark:text-brand-200 font-medium">
                      Tap play to hear the exam audio clip ({progress.settings.voiceAccent} voice)
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        speakText(q.audioScript!, {
                          accent: progress.settings.voiceAccent,
                          rate: progress.settings.speechRate,
                        })
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold"
                    >
                      <Volume2 className="w-4 h-4" />
                      <span>Play Audio Clip</span>
                    </button>
                  </div>
                )}

                <p className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                  {q.question}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt, optIdx) => {
                    let cls =
                      chosen === optIdx
                        ? 'bg-brand-50 dark:bg-brand-950/50 border-brand-600 text-brand-900 dark:text-brand-200 font-semibold'
                        : 'bg-slate-50/70 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-brand-400';

                    if (showReview) {
                      if (optIdx === q.correctIndex) {
                        cls =
                          'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-semibold';
                      } else if (optIdx === chosen && chosen !== q.correctIndex) {
                        cls =
                          'bg-rose-50 dark:bg-rose-950/50 border-rose-500 text-rose-900 dark:text-rose-200';
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={showReview}
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                        className={`text-left px-3.5 py-2.5 rounded-xl border text-sm transition flex items-center justify-between gap-2 ${cls}`}
                      >
                        <span>{opt}</span>
                        {showReview && optIdx === q.correctIndex && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        )}
                        {showReview && optIdx === chosen && optIdx !== q.correctIndex && (
                          <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {showReview && (
                  <div className="rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 p-3 text-xs space-y-1">
                    <p className="text-slate-700 dark:text-slate-200 font-medium">
                      {q.explanationEn}
                    </p>
                    <p className="font-ar text-slate-500 dark:text-slate-400">{q.explanationAr}</p>
                    {q.audioScript && (
                      <p className="text-slate-500 italic pt-1">Transcript: “{q.audioScript}”</p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {!submittedAttempt && (
          <div className="flex justify-end">
            <button
              type="button"
              disabled={answeredCount < totalQ}
              onClick={handleSubmit}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-700 disabled:opacity-40 text-white text-sm font-bold shadow-sm transition"
            >
              {answeredCount < totalQ
                ? `Answer all questions (${answeredCount}/${totalQ})`
                : 'Submit & Score Exam'}
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          CEFR Milestone Exams
        </h1>
        <p className="font-ar text-sm text-slate-500 dark:text-slate-400 mt-0.5">
          5 اختبارات تقييمية مرحلية لقياس التقدم الفعلي من A2 إلى B2
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {MILESTONE_EXAMS.map((exam) => {
          const attempt = progress.examAttempts[exam.id];
          return (
            <article
              key={exam.id}
              className="rounded-2xl bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 p-5 shadow-soft flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-brand-50 dark:bg-brand-950/50 text-brand-700 dark:text-brand-300">
                    <Award className="w-3.5 h-3.5" />
                    <span>Day {exam.dayGate} • {exam.targetCefr}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                    <Clock className="w-3.5 h-3.5" />
                    {exam.durationMinutes} min • {exam.questions.length} Qs
                  </span>
                </div>

                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  {exam.title}
                </h2>
                <p className="font-ar text-xs font-semibold text-amber-800 dark:text-amber-300">
                  {exam.titleAr}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {exam.descriptionEn}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-200/70 dark:border-slate-800 flex items-center justify-between gap-3">
                {attempt ? (
                  <div>
                    <div
                      className={`text-sm font-extrabold ${
                        attempt.passed
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-amber-600 dark:text-amber-400'
                      }`}
                    >
                      Last Score: {attempt.scorePercent}% ({attempt.cefrEstimate})
                    </div>
                    <div className="text-[11px] text-slate-400">
                      {attempt.passed ? 'Gate Passed' : `Target ≥ ${exam.passingScore}%`}
                    </div>
                  </div>
                ) : (
                  <span className="text-xs font-medium text-slate-400">Not attempted yet</span>
                )}

                <button
                  type="button"
                  onClick={() => startExam(exam)}
                  className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-sm transition"
                >
                  {attempt ? 'Retake Exam' : 'Start Exam'}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
