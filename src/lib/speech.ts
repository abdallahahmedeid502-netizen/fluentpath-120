/**
 * Mobile-safe Web Speech API (TTS) and Speech Recognition manager.
 * Hardened for Android Chrome, Desktop Chrome, Safari, and embedded previews:
 *  - Retains active SpeechSynthesisUtterance references to prevent Chromium GC cancellation.
 *  - Calls window.speechSynthesis.cancel() + resume() safely before speaking from direct user clicks.
 *  - Prefers offline/local OS voices (localService === true) over remote voices that can hang silently.
 *  - Chains multi-line dialogues cleanly via onend (avoids Android Chrome queue stalls).
 *  - Includes an automatic fallback retry (default OS voice) + silent-stall watchdog + visual sync fallback.
 */

export type VoiceAccent = 'US' | 'UK';

let cachedVoices: SpeechSynthesisVoice[] = [];
let voicesListenersInitialized = false;
let activeUtterance: SpeechSynthesisUtterance | null = null;
let activeWatchdogTimer: number | null = null;
let visualTimers: number[] = [];
let sequenceSessionId = 0;

export function isTtsSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined'
  );
}

export function initVoices(onUpdate?: (voices: SpeechSynthesisVoice[]) => void): SpeechSynthesisVoice[] {
  if (!isTtsSupported()) return [];
  const synth = window.speechSynthesis;

  const refresh = () => {
    try {
      const list = synth.getVoices();
      if (list && list.length > 0) {
        cachedVoices = list;
        onUpdate?.(list);
      }
    } catch {
      // Ignore Android WebView quirks
    }
  };

  refresh();

  if (!voicesListenersInitialized) {
    voicesListenersInitialized = true;
    try {
      synth.addEventListener?.('voiceschanged', refresh);
    } catch {
      // Fallback
    }
    try {
      synth.onvoiceschanged = refresh;
    } catch {
      // Ignore older WebView restrictions
    }
  }

  return cachedVoices;
}

export function getVoiceDiagnostics(accent: VoiceAccent): {
  supported: boolean;
  totalVoices: number;
  englishVoices: number;
  selectedVoiceName: string | null;
  selectedIsLocal: boolean;
  inIframe: boolean;
} {
  const supported = isTtsSupported();
  const voices = supported ? (cachedVoices.length > 0 ? cachedVoices : initVoices()) : [];
  const englishVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('en'));
  const picked = pickEnglishVoice(accent);
  let inIframe = false;
  try {
    inIframe = typeof window !== 'undefined' && window.self !== window.top;
  } catch {
    inIframe = true;
  }
  return {
    supported,
    totalVoices: voices.length,
    englishVoices: englishVoices.length,
    selectedVoiceName: picked ? `${picked.name} (${picked.lang})` : null,
    selectedIsLocal: Boolean(picked?.localService),
    inIframe,
  };
}

export function pickEnglishVoice(accent: VoiceAccent): SpeechSynthesisVoice | null {
  if (!isTtsSupported()) return null;
  const voices = cachedVoices.length > 0 ? cachedVoices : initVoices();
  if (voices.length === 0) return null;

  const targetLang = (accent === 'UK' ? 'en-gb' : 'en-us');
  const norm = (v: SpeechSynthesisVoice) => v.lang.toLowerCase().replace('_', '-');

  // 1. Prefer LOCAL exact-accent voice first (100% offline & never hangs silently on Chrome/Android)
  const localExact = voices.filter((v) => v.localService && norm(v) === targetLang);
  if (localExact.length > 0) {
    const nice = localExact.find((v) => /samantha|daniel|karen|moira|alex|natural|aria|guy|zira|david|android/i.test(v.name));
    return nice || localExact[0];
  }

  // 2. Any local English voice
  const localEn = voices.filter((v) => v.localService && norm(v).startsWith('en'));
  if (localEn.length > 0) {
    return localEn[0];
  }

  // 3. Exact accent remote voice
  const remoteExact = voices.filter((v) => norm(v) === targetLang);
  if (remoteExact.length > 0) {
    return remoteExact[0];
  }

  // 4. Any English voice
  const anyEn = voices.find((v) => norm(v).startsWith('en'));
  return anyEn || null;
}

function clearTimers() {
  if (activeWatchdogTimer !== null) {
    window.clearTimeout(activeWatchdogTimer);
    activeWatchdogTimer = null;
  }
  visualTimers.forEach((id) => window.clearTimeout(id));
  visualTimers = [];
}

export interface SpeakOptions {
  accent?: VoiceAccent;
  rate?: number;
  pitch?: number;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (reason: string) => void;
}

export function stopSpeaking(): void {
  sequenceSessionId += 1;
  clearTimers();
  if (activeUtterance) {
    activeUtterance.onstart = null;
    activeUtterance.onend = null;
    activeUtterance.onerror = null;
    activeUtterance = null;
  }
  if (!isTtsSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore
  }
}

export function pauseSpeaking(): void {
  if (!isTtsSupported()) return;
  try {
    window.speechSynthesis.pause();
  } catch {
    // Ignore
  }
}

export function resumeSpeaking(): void {
  if (!isTtsSupported()) return;
  try {
    window.speechSynthesis.resume();
  } catch {
    // Ignore
  }
}

/**
 * Plays a gentle Web Audio chime to verify device speakers work even if browser TTS is restricted.
 */
export function playTestBeep(): boolean {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return false;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
    osc.frequency.exponentialRampToValueAtTime(659.25, ctx.currentTime + 0.14); // E5
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.28);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.3);
    window.setTimeout(() => ctx.close().catch(() => {}), 400);
    return true;
  } catch {
    return false;
  }
}

function buildFallbackMessage(): string {
  let inIframe = false;
  try {
    inIframe = typeof window !== 'undefined' && window.self !== window.top;
  } catch {
    inIframe = true;
  }
  if (inIframe) {
    return 'الصوت محجوب داخل نافذة المعاينة المدمجة (Preview Sandbox) — افتح التطبيق في متصفح Chrome/Safari مباشرة بعد النشر أو التحميل ليعمل النطق الصوتي تلقائياً. تم تفعيل العرض النصي المتزامن حالياً.';
  }
  return 'محرك النطق (Web Speech) لم يستجب في هذا المتصفح أو لا توجد أصوات إنجليزية مثبتة على الجهاز. جرّب فتحه في Google Chrome وتأكد من تفعيل أصوات English في إعدادات Text-to-Speech.';
}

/**
 * Must be called directly inside a user click/tap handler on Android!
 */
export function speakText(text: string, options: SpeakOptions = {}): boolean {
  const session = ++sequenceSessionId;
  clearTimers();

  if (!isTtsSupported()) {
    options.onError?.(buildFallbackMessage());
    return false;
  }

  const synth = window.speechSynthesis;
  const accent = options.accent ?? 'US';
  const langCode = accent === 'UK' ? 'en-GB' : 'en-US';
  const rate = Math.min(1.5, Math.max(0.5, options.rate ?? 1.0));
  const pitch = options.pitch ?? 1.0;

  const attemptSpeak = (useSpecificVoice: boolean) => {
    if (session !== sequenceSessionId) return;
    try {
      // Android Chrome safe reset + Chromium un-pause fix
      synth.cancel();
      synth.resume();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = langCode;
      utterance.rate = rate;
      utterance.pitch = pitch;
      utterance.volume = 1.0;

      if (useSpecificVoice) {
        const voice = pickEnglishVoice(accent);
        if (voice) {
          utterance.voice = voice;
        }
      }

      // Retain strong reference so Chrome GC never kills the active utterance
      activeUtterance = utterance;
      let started = false;
      let finished = false;

      utterance.onstart = () => {
        if (session !== sequenceSessionId) return;
        started = true;
        if (activeWatchdogTimer !== null) {
          window.clearTimeout(activeWatchdogTimer);
          activeWatchdogTimer = null;
        }
        options.onStart?.();
      };

      utterance.onend = () => {
        if (session !== sequenceSessionId || finished) return;
        finished = true;
        if (activeWatchdogTimer !== null) {
          window.clearTimeout(activeWatchdogTimer);
          activeWatchdogTimer = null;
        }
        activeUtterance = null;
        options.onEnd?.();
      };

      utterance.onerror = (ev) => {
        if (session !== sequenceSessionId || finished) return;
        if (ev.error === 'interrupted' || ev.error === 'canceled') return;
        finished = true;
        if (activeWatchdogTimer !== null) {
          window.clearTimeout(activeWatchdogTimer);
          activeWatchdogTimer = null;
        }
        if (useSpecificVoice) {
          attemptSpeak(false);
        } else {
          activeUtterance = null;
          options.onError?.(buildFallbackMessage());
        }
      };

      synth.speak(utterance);

      // Watchdog: detect silent stalls (e.g. iframe block, 0 OS voices, or hung remote voice)
      activeWatchdogTimer = window.setTimeout(() => {
        if (session !== sequenceSessionId || started || finished) return;
        if (synth.speaking) {
          // Some Android browsers start speaking without firing onstart
          started = true;
          options.onStart?.();
          return;
        }
        if (useSpecificVoice && pickEnglishVoice(accent)) {
          // Retry once with default OS voice (utterance.voice unset)
          attemptSpeak(false);
        } else {
          synth.cancel();
          activeUtterance = null;
          options.onError?.(buildFallbackMessage());
        }
      }, 950);
    } catch {
      options.onError?.(buildFallbackMessage());
    }
  };

  attemptSpeak(true);
  return true;
}

/**
 * Plays a sequence of dialogue lines smoothly by chaining each line cleanly on end.
 * Automatically falls back to Visual Synchronized Highlight Playback if TTS is blocked/silent.
 */
export function speakSequence(
  lines: string[],
  options: SpeakOptions & { onLineChange?: (index: number) => void }
): boolean {
  const session = ++sequenceSessionId;
  clearTimers();

  if (lines.length === 0) return false;

  const rate = Math.min(1.5, Math.max(0.5, options.rate ?? 1.0));

  const runVisualSyncFallback = (reason: string) => {
    if (session !== sequenceSessionId) return;
    options.onError?.(reason);
    options.onStart?.();

    let elapsed = 0;
    lines.forEach((line, idx) => {
      const words = Math.max(4, line.split(/\s+/).length);
      const durationMs = Math.round(((words * 390) / rate));
      const tId = window.setTimeout(() => {
        if (session !== sequenceSessionId) return;
        options.onLineChange?.(idx);
      }, elapsed);
      visualTimers.push(tId);
      elapsed += durationMs;
    });

    const endId = window.setTimeout(() => {
      if (session !== sequenceSessionId) return;
      options.onLineChange?.(-1);
      options.onEnd?.();
    }, elapsed + 400);
    visualTimers.push(endId);
  };

  if (!isTtsSupported()) {
    runVisualSyncFallback(buildFallbackMessage());
    return false;
  }

  const synth = window.speechSynthesis;
  const accent = options.accent ?? 'US';
  const langCode = accent === 'UK' ? 'en-GB' : 'en-US';
  const chosenVoice = pickEnglishVoice(accent);

  const speakLineAt = (idx: number, useSpecificVoice: boolean) => {
    if (session !== sequenceSessionId) return;
    if (idx >= lines.length) {
      activeUtterance = null;
      options.onLineChange?.(-1);
      options.onEnd?.();
      return;
    }

    try {
      if (idx === 0) {
        synth.cancel();
      }
      synth.resume();

      const utt = new SpeechSynthesisUtterance(lines[idx]);
      utt.lang = langCode;
      utt.rate = rate;
      utt.pitch = idx % 2 === 0 ? 1.0 : 1.08;
      utt.volume = 1.0;
      if (useSpecificVoice && chosenVoice) {
        utt.voice = chosenVoice;
      }

      activeUtterance = utt;
      let started = false;
      let finished = false;

      utt.onstart = () => {
        if (session !== sequenceSessionId) return;
        started = true;
        if (activeWatchdogTimer !== null) {
          window.clearTimeout(activeWatchdogTimer);
          activeWatchdogTimer = null;
        }
        if (idx === 0) options.onStart?.();
        options.onLineChange?.(idx);
      };

      utt.onend = () => {
        if (session !== sequenceSessionId || finished) return;
        finished = true;
        if (activeWatchdogTimer !== null) {
          window.clearTimeout(activeWatchdogTimer);
          activeWatchdogTimer = null;
        }
        speakLineAt(idx + 1, useSpecificVoice);
      };

      utt.onerror = (ev) => {
        if (session !== sequenceSessionId || finished) return;
        if (ev.error === 'interrupted' || ev.error === 'canceled') return;
        finished = true;
        if (activeWatchdogTimer !== null) {
          window.clearTimeout(activeWatchdogTimer);
          activeWatchdogTimer = null;
        }
        if (idx === 0 && useSpecificVoice && chosenVoice) {
          speakLineAt(0, false);
        } else {
          runVisualSyncFallback(buildFallbackMessage());
        }
      };

      synth.speak(utt);

      if (idx === 0) {
        activeWatchdogTimer = window.setTimeout(() => {
          if (session !== sequenceSessionId || started || finished) return;
          if (synth.speaking) {
            started = true;
            options.onStart?.();
            options.onLineChange?.(0);
            return;
          }
          if (useSpecificVoice && chosenVoice) {
            synth.cancel();
            speakLineAt(0, false);
          } else {
            synth.cancel();
            runVisualSyncFallback(buildFallbackMessage());
          }
        }, 1000);
      }
    } catch {
      runVisualSyncFallback(buildFallbackMessage());
    }
  };

  speakLineAt(0, true);
  return true;
}

/* ---------------- Optional Web Speech Recognition ---------------- */

interface BrowserSpeechRecognition extends EventTarget {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
}

interface SpeechRecognitionEventLike {
  results: {
    length: number;
    [index: number]: {
      isFinal: boolean;
      0: { transcript: string; confidence: number };
    };
  };
}

function getSpeechRecognitionCtor(): (new () => BrowserSpeechRecognition) | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as Record<string, unknown>;
  const ctor = (w.SpeechRecognition || w.webkitSpeechRecognition) as
    | (new () => BrowserSpeechRecognition)
    | undefined;
  return ctor ?? null;
}

export function isSpeechRecognitionSupported(): boolean {
  return getSpeechRecognitionCtor() !== null;
}

export function createSpeechRecognizer(
  lang: string,
  callbacks: {
    onTranscript: (text: string, isFinal: boolean) => void;
    onError: (message: string) => void;
    onEnd: () => void;
  }
): BrowserSpeechRecognition | null {
  const Ctor = getSpeechRecognitionCtor();
  if (!Ctor) return null;
  try {
    const rec = new Ctor();
    rec.lang = lang;
    rec.interimResults = true;
    rec.continuous = false;
    rec.onresult = (event) => {
      let full = '';
      let isFinal = false;
      for (let i = 0; i < event.results.length; i++) {
        full += event.results[i][0].transcript + ' ';
        if (event.results[i].isFinal) isFinal = true;
      }
      callbacks.onTranscript(full.trim(), isFinal);
    };
    rec.onerror = (ev) => {
      callbacks.onError(
        ev.error === 'not-allowed'
          ? 'Microphone permission was denied.'
          : `Speech recognition unavailable (${ev.error}). You can still record & replay your voice.`
      );
    };
    rec.onend = () => callbacks.onEnd();
    return rec;
  } catch {
    return null;
  }
}
