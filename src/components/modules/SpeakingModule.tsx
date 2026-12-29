import React, { useEffect, useRef, useState } from 'react';
import {
  Mic,
  Square,
  Volume2,
  Play,
  Sparkles,
  Send,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  Loader2,
} from 'lucide-react';
import { DayLesson } from '../../types/curriculum';
import { useApp } from '../../context/AppContext';
import {
  createSpeechRecognizer,
  isSpeechRecognitionSupported,
  speakText,
} from '../../lib/speech';
import { RoleplayMessage, runSpeakingRoleplayTurn } from '../../lib/gemini';

interface Props {
  lesson: DayLesson;
  isCompleted: boolean;
  onComplete: () => void;
}

export const SpeakingModule: React.FC<Props> = ({ lesson, isCompleted, onComplete }) => {
  const { progress, setActiveTab } = useApp();
  const { speaking } = lesson;

  // MediaRecorder state per shadowing sentence or main task
  const [recordingKey, setRecordingKey] = useState<string | null>(null);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [recordings, setRecordings] = useState<Record<string, string>>({});
  const [micError, setMicError] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<MediaStream | null>(null);

  // Optional Web Speech Recognition state
  const srSupported = isSpeechRecognitionSupported();
  const [isListeningSr, setIsListeningSr] = useState(false);
  const [srTargetIdx, setSrTargetIdx] = useState<number>(0);
  const [srTranscript, setSrTranscript] = useState('');
  const [srError, setSrError] = useState<string | null>(null);
  const recognizerRef = useRef<ReturnType<typeof createSpeechRecognizer>>(null);

  // Optional AI Speaking Roleplay state
  const hasApiKey = Boolean(progress.settings.geminiApiKey.trim());
  const [roleplayOpen, setRoleplayOpen] = useState(false);
  const [roleplayHistory, setRoleplayHistory] = useState<RoleplayMessage[]>([
    { role: 'tutor', text: speaking.roleplayStarter },
  ]);
  const [roleplayInput, setRoleplayInput] = useState('');
  const [roleplayLoading, setRoleplayLoading] = useState(false);
  const [roleplayError, setRoleplayError] = useState<string | null>(null);

  // Reset roleplay starter when day changes
  useEffect(() => {
    setRoleplayHistory([{ role: 'tutor', text: speaking.roleplayStarter }]);
    setRoleplayError(null);
    setSrTranscript('');
  }, [lesson.day, speaking.roleplayStarter]);

  // Recording duration ticker
  useEffect(() => {
    if (!recordingKey) return;
    setRecordSeconds(0);
    const id = window.setInterval(() => setRecordSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [recordingKey]);

  // Revoke object URLs on unmount
  useEffect(() => {
    return () => {
      Object.values(recordings).forEach((url) => URL.revokeObjectURL(url));
      streamRef.current?.getTracks().forEach((t) => t.stop());
      recognizerRef.current?.abort();
    };
  }, []);

  const startRecording = async (key: string) => {
    setMicError(null);
    if (typeof navigator === 'undefined' || !navigator.mediaDevices || !('MediaRecorder' in window)) {
      setMicError('Voice recording (MediaRecorder) is not supported in this browser.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      chunksRef.current = [];
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) chunksRef.current.push(e.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || 'audio/webm' });
        const url = URL.createObjectURL(blob);
        setRecordings((prev) => {
          if (prev[key]) URL.revokeObjectURL(prev[key]);
          return { ...prev, [key]: url };
        });
        stream.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      };

      recorder.start();
      setRecordingKey(key);
    } catch {
      setMicError('Microphone access was denied or unavailable. Check browser permissions to record.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    setRecordingKey(null);
  };

  const startSpeechCheck = (idx: number) => {
    setSrError(null);
    setSrTranscript('');
    setSrTargetIdx(idx);
    const lang = progress.settings.voiceAccent === 'UK' ? 'en-GB' : 'en-US';
    const rec = createSpeechRecognizer(lang, {
      onTranscript: (text) => setSrTranscript(text),
      onError: (msg) => {
        setSrError(msg);
        setIsListeningSr(false);
      },
      onEnd: () => setIsListeningSr(false),
    });
    if (!rec) {
      setSrError('Live Speech Recognition is unavailable in this browser.');
      return;
    }
    recognizerRef.current = rec;
    setIsListeningSr(true);
    try {
      rec.start();
    } catch {
      setIsListeningSr(false);
      setSrError('Unable to start live speech recognition right now.');
    }
  };

  const stopSpeechCheck = () => {
    recognizerRef.current?.stop();
    setIsListeningSr(false);
  };

  const targetSentence = speaking.shadowingSentences[srTargetIdx]?.text || '';
  const matchRatio = (() => {
    if (!srTranscript || !targetSentence) return null;
    const expected = targetSentence
      .toLowerCase()
      .replace(/[^\w\s]/g, '')
      .split(/\s+/)
      .filter(Boolean);
    const spoken = new Set(
      srTranscript
        .toLowerCase()
        .replace(/[^\w\s]/g, '')
        .split(/\s+/)
        .filter(Boolean)
    );
    const hits = expected.filter((w) => spoken.has(w)).length;
    return Math.round((hits / Math.max(1, expected.length)) * 100);
  })();

  const handleSendRoleplay = async () => {
    if (!roleplayInput.trim() || roleplayLoading) return;
    const userMsg = roleplayInput.trim();
    setRoleplayInput('');
    setRoleplayError(null);
    const nextHistory: RoleplayMessage[] = [...roleplayHistory, { role: 'learner', text: userMsg }];
    setRoleplayHistory(nextHistory);
    setRoleplayLoading(true);
    try {
      const res = await runSpeakingRoleplayTurn({
        apiKey: progress.settings.geminiApiKey,
        dayTitle: lesson.title,
        cefr: lesson.cefr,
        persona: speaking.roleplayPersona,
        targetExpressions: speaking.targetExpressions,
        history: nextHistory,
        learnerMessage: userMsg,
      });
      setRoleplayHistory((prev) => [
        ...prev,
        { role: 'tutor', text: res.reply, feedbackAr: res.feedbackAr },
      ]);
    } catch (err) {
      setRoleplayError(err instanceof Error ? err.message : 'AI Roleplay failed.');
    } finally {
      setRoleplayLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {micError && (
        <div className="rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 p-3.5 text-xs text-amber-800 dark:text-amber-200 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{micError}</span>
        </div>
      )}

      {/* 1. Shadowing Studio */}
      <section className="rounded-2xl bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 p-5 shadow-soft space-y-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
            <Mic className="w-4 h-4" />
            <span>Shadowing & Side-by-Side Playback</span>
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-1">
            Listen, Record, and Compare Your Voice
          </h3>
          <p className="font-ar text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {speaking.scenarioAr}
          </p>
        </div>

        <div className="space-y-3.5">
          {speaking.shadowingSentences.map((sh, idx) => {
            const isRec = recordingKey === sh.id;
            const recordedUrl = recordings[sh.id];

            return (
              <div
                key={sh.id}
                className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/40 p-4 space-y-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Model #{idx + 1}
                    </span>
                    <span className="text-[11px] text-brand-700 dark:text-brand-300 font-medium">
                      {sh.focusTip}
                    </span>
                  </div>
                  <p className="text-base font-semibold text-slate-900 dark:text-white leading-relaxed">
                    “{sh.text}”
                  </p>
                  <p className="font-ar text-xs text-slate-500 dark:text-slate-400">{sh.arabic}</p>
                </div>

                {/* Side-by-side Controls: Model Audio + Record + Replay */}
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      speakText(sh.text, {
                        accent: progress.settings.voiceAccent,
                        rate: progress.settings.speechRate,
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:border-brand-400 transition"
                  >
                    <Volume2 className="w-3.5 h-3.5 text-brand-600" />
                    <span>Play Model ({progress.settings.voiceAccent})</span>
                  </button>

                  {isRec ? (
                    <button
                      type="button"
                      onClick={stopRecording}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold animate-pulse"
                    >
                      <Square className="w-3.5 h-3.5 fill-current" />
                      <span>Stop ({recordSeconds}s)</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={recordingKey !== null}
                      onClick={() => startRecording(sh.id)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 disabled:opacity-40 text-white text-xs font-semibold transition"
                    >
                      <Mic className="w-3.5 h-3.5" />
                      <span>{recordedUrl ? 'Re-record' : 'Record Voice'}</span>
                    </button>
                  )}

                  {srSupported && (
                    <button
                      type="button"
                      onClick={() => (isListeningSr ? stopSpeechCheck() : startSpeechCheck(idx))}
                      className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition ${
                        isListeningSr && srTargetIdx === idx
                          ? 'bg-amber-500 text-white border-amber-500'
                          : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-amber-400'
                      }`}
                    >
                      <span>
                        {isListeningSr && srTargetIdx === idx ? 'Listening...' : 'Live Transcript Check'}
                      </span>
                    </button>
                  )}
                </div>

                {recordedUrl && (
                  <div className="pt-1 flex items-center gap-3">
                    <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 shrink-0">
                      Your Recording:
                    </span>
                    <audio controls src={recordedUrl} className="h-8 w-full max-w-xs" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Live Transcript Result or Graceful Degradation Notice */}
        {srSupported ? (
          (srTranscript || srError) && (
            <div className="rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 p-3.5 text-xs space-y-1.5">
              {srError ? (
                <p className="text-amber-700 dark:text-amber-300">{srError}</p>
              ) : (
                <>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-700 dark:text-slate-200">
                      Live Speech Recognition (Model #{srTargetIdx + 1}):
                    </span>
                    {matchRatio !== null && (
                      <span
                        className={`px-2 py-0.5 rounded-full font-bold ${
                          matchRatio >= 75
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                            : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                        }`}
                      >
                        {matchRatio}% word match
                      </span>
                    )}
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 italic">“{srTranscript}”</p>
                </>
              )}
            </div>
          )
        ) : (
          <div className="rounded-xl bg-slate-100/80 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 px-3.5 py-2.5 text-xs text-slate-600 dark:text-slate-400">
            Note: Live Speech Recognition is not supported by this browser. Use the built-in voice recorder above to compare your pronunciation side-by-side with the model.
          </div>
        )}
      </section>

      {/* 2. Daily Free-Speaking Monologue Task */}
      <section className="rounded-2xl bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 p-5 shadow-soft space-y-3">
        <h4 className="text-base font-bold text-slate-900 dark:text-white">
          2-Minute Speaking Prompt
        </h4>
        <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
          {speaking.promptEn}
        </p>
        <p className="font-ar text-xs text-amber-800 dark:text-amber-300 bg-amber-50/70 dark:bg-amber-950/25 rounded-xl px-3.5 py-2">
          {speaking.promptAr}
        </p>

        <div className="flex flex-wrap gap-1.5 pt-1">
          <span className="text-xs font-semibold text-slate-500 mr-1">Try using:</span>
          {speaking.targetExpressions.map((exp) => (
            <span
              key={exp}
              className="px-2.5 py-0.5 rounded-lg text-xs font-semibold bg-brand-50 dark:bg-brand-950/40 text-brand-700 dark:text-brand-300"
            >
              {exp}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          {recordingKey === 'monologue' ? (
            <button
              type="button"
              onClick={stopRecording}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 text-white text-xs font-semibold animate-pulse"
            >
              <Square className="w-4 h-4 fill-current" />
              <span>Stop Monologue ({recordSeconds}s)</span>
            </button>
          ) : (
            <button
              type="button"
              disabled={recordingKey !== null}
              onClick={() => startRecording('monologue')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-semibold hover:opacity-90 disabled:opacity-40"
            >
              <Mic className="w-4 h-4" />
              <span>{recordings.monologue ? 'Re-record Answer' : 'Record 1–2 Min Answer'}</span>
            </button>
          )}
          {recordings.monologue && (
            <audio controls src={recordings.monologue} className="h-9 flex-1 min-w-[200px]" />
          )}
        </div>
      </section>

      {/* 3. Optional AI Speaking Roleplay (BYO Gemini Key) */}
      <section className="rounded-2xl bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 p-5 shadow-soft space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400">
              <Sparkles className="w-4 h-4" />
              <span>Optional AI Tutor Mode (BYO Gemini Key)</span>
            </div>
            <h4 className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
              AI Speaking Roleplay
            </h4>
          </div>
          {hasApiKey ? (
            <button
              type="button"
              onClick={() => setRoleplayOpen((o) => !o)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold transition"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>{roleplayOpen ? 'Hide Roleplay' : 'Start AI Roleplay'}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setActiveTab('settings')}
              className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold hover:bg-slate-200 dark:hover:bg-slate-700"
            >
              Add Gemini Key in Settings
            </button>
          )}
        </div>

        {!hasApiKey ? (
          <p className="text-xs text-slate-500 dark:text-slate-400">
            FluentPath 120 works 100% offline. If you paste your own free Gemini API key in Settings, you can unlock live AI conversation roleplay tailored to Day {lesson.day}.
          </p>
        ) : (
          roleplayOpen && (
            <div className="space-y-3 pt-1">
              <div className="max-h-72 overflow-y-auto space-y-2.5 pr-1">
                {roleplayHistory.map((msg, i) => (
                  <div
                    key={i}
                    className={`rounded-xl p-3 text-sm space-y-1.5 ${
                      msg.role === 'tutor'
                        ? 'bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 mr-6'
                        : 'bg-brand-600 text-white ml-6'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="leading-relaxed">{msg.text}</p>
                      {msg.role === 'tutor' && (
                        <button
                          type="button"
                          onClick={() =>
                            speakText(msg.text, {
                              accent: progress.settings.voiceAccent,
                              rate: progress.settings.speechRate,
                            })
                          }
                          aria-label="Hear tutor reply"
                          className="p-1 rounded-lg text-brand-600 hover:bg-brand-50 shrink-0"
                        >
                          <Play className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                    {msg.feedbackAr && (
                      <p className="font-ar text-xs text-amber-800 dark:text-amber-300 bg-amber-50/80 dark:bg-amber-950/30 rounded-lg px-2.5 py-1.5">
                        {msg.feedbackAr}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              {roleplayError && (
                <p className="text-xs text-rose-600 dark:text-rose-400">{roleplayError}</p>
              )}

              <div className="flex gap-2">
                <input
                  type="text"
                  value={roleplayInput}
                  onChange={(e) => setRoleplayInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSendRoleplay();
                  }}
                  placeholder="Type or dictate your spoken response..."
                  className="flex-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
                <button
                  type="button"
                  disabled={roleplayLoading || !roleplayInput.trim()}
                  onClick={handleSendRoleplay}
                  className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 disabled:opacity-40 text-white text-sm font-semibold inline-flex items-center gap-1.5"
                >
                  {roleplayLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          )
        )}
      </section>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={onComplete}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold shadow-sm transition"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>{isCompleted ? 'Speaking Coach Completed (+5 XP Replay)' : 'Complete Speaking Coach (+25 XP)'}</span>
        </button>
      </div>
    </div>
  );
};
