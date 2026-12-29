import React, { useEffect, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Square,
  Volume2,
  Eye,
  EyeOff,
  Headphones,
  CheckCircle2,
  XCircle,
  AlertCircle,
} from 'lucide-react';
import { DayLesson } from '../../types/curriculum';
import { useApp } from '../../context/AppContext';
import {
  getVoiceDiagnostics,
  isTtsSupported,
  pauseSpeaking,
  playTestBeep,
  resumeSpeaking,
  speakSequence,
  speakText,
  stopSpeaking,
  VoiceAccent,
} from '../../lib/speech';

interface Props {
  lesson: DayLesson;
  isCompleted: boolean;
  onComplete: () => void;
}

const SPEEDS = [0.75, 1.0, 1.2] as const;

export const ListeningModule: React.FC<Props> = ({ lesson, isCompleted, onComplete }) => {
  const { progress, updateSettings } = useApp();
  const { listening } = lesson;

  const [accent, setAccent] = useState<VoiceAccent>(progress.settings.voiceAccent);
  const [rate, setRate] = useState<number>(progress.settings.speechRate);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [activeLineIdx, setActiveLineIdx] = useState<number>(-1);
  const [showTranscript, setShowTranscript] = useState(false);
  const [audioDiagMsg, setAudioDiagMsg] = useState<string | null>(null);
  const [ttsFallbackMsg, setTtsFallbackMsg] = useState<string | null>(
    isTtsSupported()
      ? null
      : 'Speech synthesis is not available on this device. Visual synchronized transcript mode is enabled.'
  );

  // Comprehension quiz
  const [answers, setAnswers] = useState<Record<string, number>>({});

  // Dictation
  const [dictationInput, setDictationInput] = useState('');
  const [dictationChecked, setDictationChecked] = useState(false);

  // Clean up audio when switching day or unmounting
  useEffect(() => {
    return () => stopSpeaking();
  }, [lesson.day]);

  const handlePlayAll = () => {
    setTtsFallbackMsg(null);
    setIsPaused(false);
    const lines = listening.dialogue.map((d) => d.text);
    const ok = speakSequence(lines, {
      accent,
      rate,
      onStart: () => setIsPlaying(true),
      onLineChange: (idx) => setActiveLineIdx(idx),
      onEnd: () => {
        setIsPlaying(false);
        setIsPaused(false);
        setActiveLineIdx(-1);
      },
      onError: (msg) => {
        setIsPlaying(false);
        setIsPaused(false);
        setActiveLineIdx(-1);
        setShowTranscript(true);
        setTtsFallbackMsg(msg);
      },
    });
    if (!ok) {
      setShowTranscript(true);
    }
  };

  const handlePauseResume = () => {
    if (!isPlaying) return;
    if (isPaused) {
      resumeSpeaking();
      setIsPaused(false);
    } else {
      pauseSpeaking();
      setIsPaused(true);
    }
  };

  const handleStop = () => {
    stopSpeaking();
    setIsPlaying(false);
    setIsPaused(false);
    setActiveLineIdx(-1);
  };

  const handlePlayLine = (idx: number, text: string) => {
    setTtsFallbackMsg(null);
    speakText(text, {
      accent,
      rate,
      onStart: () => {
        setIsPlaying(true);
        setActiveLineIdx(idx);
      },
      onEnd: () => {
        setIsPlaying(false);
        setActiveLineIdx(-1);
      },
      onError: (msg) => {
        setIsPlaying(false);
        setActiveLineIdx(-1);
        setShowTranscript(true);
        setTtsFallbackMsg(msg);
      },
    });
  };

  const handlePlayDictation = () => {
    setTtsFallbackMsg(null);
    speakText(listening.dictationSentence, {
      accent,
      rate: Math.min(rate, 0.95),
      onError: (msg) => setTtsFallbackMsg(msg),
    });
  };

  // Word-by-word dictation accuracy
  const targetWords = listening.dictationSentence
    .replace(/[^\w\s']/g, '')
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);
  const typedWords = dictationInput
    .replace(/[^\w\s']/g, '')
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);
  const matchedWordCount = targetWords.filter((w, i) => typedWords[i] === w).length;
  const dictationScore =
    targetWords.length > 0 ? Math.round((matchedWordCount / targetWords.length) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Audio Player Card */}
      <section className="rounded-2xl bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 p-5 shadow-soft space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
              <Headphones className="w-4 h-4" />
              <span>Mobile-Safe Listening Lab</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-1">
              {listening.title}
            </h3>
            <p className="font-ar text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {listening.contextAr}
            </p>
          </div>

          {/* US / UK Selector */}
          <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-xl">
            {(['US', 'UK'] as VoiceAccent[]).map((acc) => (
              <button
                key={acc}
                type="button"
                onClick={() => {
                  setAccent(acc);
                  updateSettings({ voiceAccent: acc });
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                  accent === acc
                    ? 'bg-white dark:bg-slate-700 text-brand-700 dark:text-brand-300 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {acc === 'US' ? 'US Accent' : 'UK Accent'}
              </button>
            ))}
          </div>
        </div>

        {/* Speed Selector & Controls */}
        <div className="rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800 p-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePlayAll}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold shadow-sm transition"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>{isPlaying ? 'Replay' : 'Play Dialogue'}</span>
              </button>

              {isPlaying && (
                <>
                  <button
                    type="button"
                    onClick={handlePauseResume}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold"
                  >
                    {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                    <span>{isPaused ? 'Resume' : 'Pause'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleStop}
                    aria-label="Stop playback"
                    className="p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-rose-600"
                  >
                    <Square className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>

            {/* Speed controls */}
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-medium text-slate-500 mr-1">Speed:</span>
              {SPEEDS.map((spd) => (
                <button
                  key={spd}
                  type="button"
                  onClick={() => {
                    setRate(spd);
                    updateSettings({ speechRate: spd });
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition ${
                    Math.abs(rate - spd) < 0.05
                      ? 'bg-brand-600 text-white border-brand-600'
                      : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {spd}x
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <button
              type="button"
              onClick={() => {
                setTtsFallbackMsg(null);
                const diag = getVoiceDiagnostics(accent);
                playTestBeep();
                setAudioDiagMsg(
                  diag.englishVoices > 0
                    ? `Active voice: ${diag.selectedVoiceName || accent} (${diag.englishVoices} EN voices found). Playing test phrase...`
                    : `0 English TTS voices reported by browser${diag.inIframe ? ' (embedded preview)' : ''}. Trying default OS engine...`
                );
                speakText('Hello! Welcome to FluentPath 120.', {
                  accent,
                  rate,
                  onStart: () => setAudioDiagMsg('الصوت شغال بنجاح! (Audio engine active)'),
                  onError: (msg) => {
                    setAudioDiagMsg(null);
                    setTtsFallbackMsg(msg);
                    setShowTranscript(true);
                  },
                });
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-brand-400"
            >
              <Volume2 className="w-3.5 h-3.5 text-brand-600" />
              <span>Test Audio / اختبار الصوت</span>
            </button>
            {audioDiagMsg && (
              <span className="text-xs font-medium text-brand-700 dark:text-brand-300">
                {audioDiagMsg}
              </span>
            )}
          </div>

          {ttsFallbackMsg && (
            <div className="rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 px-3.5 py-2.5 text-xs text-amber-800 dark:text-amber-200 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span className="font-ar leading-relaxed">{ttsFallbackMsg}</span>
            </div>
          )}

          {/* Transcript Toggle */}
          <div className="flex items-center justify-between pt-1 border-t border-slate-200/70 dark:border-slate-800">
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Try listening once before revealing the script.
            </span>
            <button
              type="button"
              onClick={() => setShowTranscript((v) => !v)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-700 dark:text-brand-300 hover:underline"
            >
              {showTranscript ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              <span>{showTranscript ? 'Hide Transcript' : 'Show Transcript'}</span>
            </button>
          </div>

          {showTranscript && (
            <div className="space-y-2.5 pt-2">
              {listening.dialogue.map((turn, idx) => {
                const isActive = activeLineIdx === idx;
                return (
                  <div
                    key={idx}
                    className={`rounded-xl p-3 border transition flex items-start justify-between gap-3 ${
                      isActive
                        ? 'bg-brand-50 dark:bg-brand-950/50 border-brand-400 dark:border-brand-600'
                        : 'bg-white dark:bg-surface-dark border-slate-200/80 dark:border-slate-800'
                    }`}
                  >
                    <div className="space-y-0.5">
                      <span className="text-xs font-bold text-brand-700 dark:text-brand-300">
                        {turn.speaker}
                      </span>
                      <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                        {turn.text}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handlePlayLine(idx, turn.text)}
                      aria-label={`Play line by ${turn.speaker}`}
                      className="p-2 rounded-lg text-slate-400 hover:text-brand-600 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Comprehension Questions */}
      <section className="rounded-2xl bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 p-5 shadow-soft space-y-4">
        <h4 className="text-base font-bold text-slate-900 dark:text-white">
          Comprehension Check
        </h4>
        <div className="space-y-4">
          {listening.questions.map((q, idx) => {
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

      {/* Dictation Exercise */}
      <section className="rounded-2xl bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 p-5 shadow-soft space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="text-base font-bold text-slate-900 dark:text-white">
              Precision Dictation
            </h4>
            <p className="font-ar text-xs text-slate-500 dark:text-slate-400">
              {listening.dictationHintAr}
            </p>
          </div>
          <button
            type="button"
            onClick={handlePlayDictation}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold shadow-sm transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Play Dictation Clip</span>
          </button>
        </div>

        <textarea
          rows={2}
          value={dictationInput}
          onChange={(e) => {
            setDictationInput(e.target.value);
            setDictationChecked(false);
          }}
          placeholder="Type exactly what you hear..."
          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
        />

        <button
          type="button"
          onClick={() => setDictationChecked(true)}
          disabled={!dictationInput.trim()}
          className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 disabled:opacity-40 text-white text-xs font-semibold transition"
        >
          Check Dictation
        </button>

        {dictationChecked && (
          <div className="rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 p-3.5 space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-700 dark:text-slate-200">
                Accuracy Score:
              </span>
              <span
                className={`font-bold px-2 py-0.5 rounded-full ${
                  dictationScore >= 80
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                    : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                }`}
              >
                {dictationScore}% ({matchedWordCount}/{targetWords.length} words)
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-300">
              <span className="font-semibold">Original:</span> {listening.dictationSentence}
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
          <span>{isCompleted ? 'Listening Lab Completed (+5 XP Replay)' : 'Complete Listening Lab (+25 XP)'}</span>
        </button>
      </div>
    </div>
  );
};
