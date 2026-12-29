import React, { useRef, useState } from 'react';
import {
  Sun,
  Moon,
  Unlock,
  Download,
  Upload,
  KeyRound,
  Eye,
  EyeOff,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Volume2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getVoiceDiagnostics, playTestBeep, speakText, VoiceAccent } from '../lib/speech';

export const SettingsView: React.FC = () => {
  const { progress, updateSettings, exportData, importData, resetAllProgress } = useApp();
  const { settings } = progress;

  const [showKey, setShowKey] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleExport = () => {
    const json = exportData();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fluentpath-120-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg({ type: 'ok', text: 'Progress exported cleanly as JSON backup.' });
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      importData(text);
      setStatusMsg({ type: 'ok', text: 'Progress imported successfully! Your streak, SRS deck, and drafts are restored.' });
    } catch (err) {
      setStatusMsg({
        type: 'err',
        text: err instanceof Error ? err.message : 'Failed to parse backup JSON file.',
      });
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Settings & Offline Data
        </h1>
        <p className="font-ar text-sm text-slate-500 dark:text-slate-400 mt-0.5">
          تخصيص التجربة، النسخ الاحتياطي للتقدم، ومفتاح الذكاء الاصطناعي الاختياري
        </p>
      </div>

      {statusMsg && (
        <div
          className={`rounded-xl px-4 py-3 text-xs font-semibold flex items-center gap-2 border ${
            statusMsg.type === 'ok'
              ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200 border-emerald-200 dark:border-emerald-800'
              : 'bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200 border-rose-200 dark:border-rose-800'
          }`}
        >
          {statusMsg.type === 'ok' ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0" />
          )}
          <span>{statusMsg.text}</span>
        </div>
      )}

      {/* Appearance & Learning Preferences */}
      <section className="rounded-2xl bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 p-5 shadow-soft space-y-5">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          Learning Preferences
        </h2>

        {/* Theme */}
        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="text-sm font-semibold text-slate-900 dark:text-white">
              Appearance Theme
            </div>
            <div className="text-xs text-slate-500">Switch between warm Light and Dark modes</div>
          </div>
          <div className="flex gap-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => updateSettings({ theme: 'light' })}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                settings.theme === 'light'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-500'
              }`}
            >
              <Sun className="w-3.5 h-3.5" />
              Light
            </button>
            <button
              type="button"
              onClick={() => updateSettings({ theme: 'dark' })}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                settings.theme === 'dark'
                  ? 'bg-slate-700 text-white shadow-sm'
                  : 'text-slate-500'
              }`}
            >
              <Moon className="w-3.5 h-3.5" />
              Dark
            </button>
          </div>
        </div>

        {/* Free Navigation Mode */}
        <div className="flex items-center justify-between gap-4 pt-4 border-t border-slate-200/70 dark:border-slate-800">
          <div>
            <div className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Unlock className="w-4 h-4 text-brand-600" />
              <span>Free Navigation Mode</span>
            </div>
            <div className="text-xs text-slate-500">
              Unlock all 120 days immediately so you can jump to any phase or topic freely.
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={settings.freeNavigation}
            onClick={() => updateSettings({ freeNavigation: !settings.freeNavigation })}
            className={`relative inline-flex h-6 w-11 shrink-0 rounded-full transition-colors ${
              settings.freeNavigation ? 'bg-brand-600' : 'bg-slate-300 dark:bg-slate-700'
            }`}
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition mt-0.5 ${
                settings.freeNavigation ? 'translate-x-5' : 'translate-x-0.5'
              }`}
            />
          </button>
        </div>

        {/* Arabic Explanations Default */}
        <div className="flex items-center justify-between gap-4 pt-4 border-t border-slate-200/70 dark:border-slate-800">
          <div>
            <div className="text-sm font-semibold text-slate-900 dark:text-white">
              Show Arabic Explanations by Default
            </div>
            <div className="font-ar text-xs text-slate-500">
              إظهار الشرح والترجمة العربية تلقائياً داخل الدروس
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={settings.showArabicByDefault}
            onClick={() => updateSettings({ showArabicByDefault: !settings.showArabicByDefault })}
            className={`relative inline-flex h-6 w-11 shrink-0 rounded-full transition-colors ${
              settings.showArabicByDefault ? 'bg-brand-600' : 'bg-slate-300 dark:bg-slate-700'
            }`}
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition mt-0.5 ${
                settings.showArabicByDefault ? 'translate-x-5' : 'translate-x-0.5'
              }`}
            />
          </button>
        </div>

        {/* Audio Accent & Speed */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200/70 dark:border-slate-800">
          <div>
            <div className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Volume2 className="w-4 h-4 text-brand-600" />
              <span>Default Audio Accent & Speed</span>
            </div>
            <div className="text-xs text-slate-500">Used across Vocabulary, Listening, and Shadowing</div>
          </div>
          <div className="flex items-center gap-2">
            {(['US', 'UK'] as VoiceAccent[]).map((acc) => (
              <button
                key={acc}
                type="button"
                onClick={() => updateSettings({ voiceAccent: acc })}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
                  settings.voiceAccent === acc
                    ? 'bg-brand-600 text-white border-brand-600'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                }`}
              >
                {acc}
              </button>
            ))}
            <select
              value={settings.speechRate}
              onChange={(e) => updateSettings({ speechRate: Number(e.target.value) })}
              className="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
            >
              <option value={0.75}>0.75x</option>
              <option value={1}>1.0x</option>
              <option value={1.2}>1.2x</option>
            </select>
            <button
              type="button"
              onClick={() => {
                playTestBeep();
                const d = getVoiceDiagnostics(settings.voiceAccent);
                speakText('Hello! Your FluentPath 120 audio is ready.', {
                  accent: settings.voiceAccent,
                  rate: settings.speechRate,
                  onStart: () =>
                    setStatusMsg({
                      type: 'ok',
                      text: `Audio works! Voice: ${d.selectedVoiceName || settings.voiceAccent} (${d.englishVoices} English voices detected).`,
                    }),
                  onError: (msg) => setStatusMsg({ type: 'err', text: msg }),
                });
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-brand-50 dark:bg-brand-950/50 text-brand-700 dark:text-brand-300 border border-brand-200 dark:border-brand-800 hover:bg-brand-100"
            >
              Test Voice
            </button>
          </div>
        </div>
      </section>

      {/* Optional AI Tutor Mode (BYO Gemini API Key) */}
      <section className="rounded-2xl bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 p-5 shadow-soft space-y-3">
        <div className="flex items-center gap-2">
          <KeyRound className="w-5 h-5 text-amber-500" />
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Optional AI Tutor Mode (BYO Gemini API Key)
          </h2>
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          FluentPath 120 works <strong>100% offline</strong> with zero backend required. Optionally paste your own Google Gemini API key (stored strictly inside your browser’s local storage) to unlock:
        </p>
        <ul className="list-disc list-inside text-xs text-slate-600 dark:text-slate-300 space-y-1">
          <li><strong>AI Writing Evaluator</strong> inside Writing Workshop (CEFR A2–B2 grading, fixes, and B2 rewrite).</li>
          <li><strong>AI Speaking Roleplay</strong> inside Speaking Coach (interactive topic conversation).</li>
        </ul>

        <div className="flex gap-2 pt-1">
          <div className="relative flex-1">
            <input
              type={showKey ? 'text' : 'password'}
              value={settings.geminiApiKey}
              onChange={(e) => updateSettings({ geminiApiKey: e.target.value })}
              placeholder="AIzaSy... (optional)"
              className="w-full pr-10 pl-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
            <button
              type="button"
              onClick={() => setShowKey((s) => !s)}
              aria-label="Toggle API key visibility"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {settings.geminiApiKey && (
            <button
              type="button"
              onClick={() => updateSettings({ geminiApiKey: '' })}
              className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30"
            >
              Clear
            </button>
          )}
        </div>
        <p className="text-[11px] text-slate-400">
          Status:{' '}
          {settings.geminiApiKey.trim()
            ? 'AI Writing Evaluator & AI Speaking Roleplay are UNLOCKED.'
            : 'Pure Offline Mode active (no external API calls).'}
        </p>
      </section>

      {/* Export / Import Progress JSON */}
      <section className="rounded-2xl bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 p-5 shadow-soft space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Backup & Restore (JSON)
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            All progress is saved locally in IndexedDB (with localStorage fallback). Export a one-click JSON backup anytime so your streaks, SRS flashcards, drafts, and exam scores are never lost on mobile.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-sm transition"
          >
            <Download className="w-4 h-4" />
            <span>Export Progress (JSON)</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-xs font-bold transition"
          >
            <Upload className="w-4 h-4" />
            <span>Import Progress (JSON)</span>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFile}
            className="hidden"
          />
        </div>
      </section>

      {/* Danger Zone */}
      <section className="rounded-2xl bg-white dark:bg-surface-dark border border-rose-200/80 dark:border-rose-900/60 p-5 shadow-soft space-y-3">
        <h2 className="text-sm font-bold text-rose-700 dark:text-rose-400">Reset Local Progress</h2>
        <p className="text-xs text-slate-500">
          Clears completed days, SRS deck, exam scores, and drafts from this browser. Export a backup first if you may want to restore it later.
        </p>
        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-bold hover:bg-rose-50 dark:hover:bg-rose-950/30"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Reset All Progress</span>
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                resetAllProgress();
                setConfirmReset(false);
                setStatusMsg({ type: 'ok', text: 'All local progress has been reset to Day 1.' });
              }}
              className="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold"
            >
              Confirm Permanent Reset
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold"
            >
              Cancel
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
