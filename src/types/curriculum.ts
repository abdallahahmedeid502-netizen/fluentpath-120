export type CefrLevel = 'A2' | 'A2+' | 'B1' | 'B1+' | 'B2';

export type SkillKey =
  | 'vocabulary'
  | 'grammar'
  | 'listening'
  | 'reading'
  | 'speaking'
  | 'writing';

export interface VocabItem {
  id: string;
  word: string;
  ipa: string;
  pos: string;
  arabic: string;
  example: string;
  exampleAr: string;
  day: number;
}

export interface GrammarMcq {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanationEn: string;
  explanationAr: string;
}

export interface GrammarFillBlank {
  id: string;
  before: string;
  after: string;
  answer: string;
  acceptedAnswers?: string[];
  hint: string;
  explanationAr: string;
}

export interface GrammarSentenceBuilder {
  id: string;
  instruction: string;
  targetSentence: string;
  tokens: string[];
  translationAr: string;
}

export interface GrammarSection {
  title: string;
  titleAr: string;
  formula: string;
  explanationEn: string;
  explanationAr: string;
  commonMistake: {
    wrong: string;
    right: string;
    tipAr: string;
  };
  mcqs: GrammarMcq[];
  fillBlanks: GrammarFillBlank[];
  sentenceBuilder: GrammarSentenceBuilder;
}

export interface DialogueLine {
  speaker: string;
  text: string;
}

export interface ComprehensionQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ListeningSection {
  title: string;
  contextAr: string;
  dialogue: DialogueLine[];
  questions: ComprehensionQuestion[];
  dictationSentence: string;
  dictationHintAr: string;
}

export interface ReadingSection {
  title: string;
  estimatedMinutes: number;
  paragraphs: string[];
  highlightWords: string[]; // words present in day's vocabulary
  questions: ComprehensionQuestion[];
}

export interface SpeakingSection {
  scenarioTitle: string;
  scenarioAr: string;
  shadowingSentences: {
    id: string;
    text: string;
    focusTip: string;
    arabic: string;
  }[];
  promptEn: string;
  promptAr: string;
  targetExpressions: string[];
  roleplayPersona: string;
  roleplayStarter: string;
}

export interface WritingSection {
  taskType: string;
  promptEn: string;
  promptAr: string;
  minWords: number;
  maxWords: number;
  targetGrammarChecklist: string[];
  modelAnswer: string;
  rubricItems: {
    id: string;
    labelEn: string;
    labelAr: string;
  }[];
}

export interface DayLesson {
  day: number;
  phase: 1 | 2 | 3 | 4;
  cefr: CefrLevel;
  title: string;
  titleAr: string;
  theme: string;
  estimatedMinutes: number;
  vocabulary: VocabItem[];
  grammar: GrammarSection;
  listening: ListeningSection;
  reading: ReadingSection;
  speaking: SpeakingSection;
  writing: WritingSection;
}

/** Compact seed schema authored explicitly in phase1.ts .. phase4.ts */
export type VocabSeedTuple = [
  word: string,
  ipa: string,
  pos: string,
  arabic: string,
  example: string,
  exampleAr: string
];

export interface DaySeed {
  day: number;
  phase: 1 | 2 | 3 | 4;
  cefr: CefrLevel;
  title: string;
  titleAr: string;
  theme: string;
  grammarTitle: string;
  grammarTitleAr: string;
  grammarFormula: string;
  grammarEn: string;
  grammarAr: string;
  mistakeWrong: string;
  mistakeRight: string;
  mistakeTipAr: string;
  grammarDrills: {
    mcqPrompt: string;
    mcqOptions: [string, string, string, string];
    mcqCorrect: number;
    mcqExplainAr: string;
    fillBefore: string;
    fillAfter: string;
    fillAnswer: string;
    fillHint: string;
    builderSentence: string;
    builderAr: string;
  };
  vocab: VocabSeedTuple[];
  dialogue: [string, string][];
  listeningContextAr: string;
  listeningQ: {
    question: string;
    options: [string, string, string, string];
    correct: number;
    explanation: string;
  };
  readingParagraphs: string[];
  readingQ: {
    question: string;
    options: [string, string, string, string];
    correct: number;
    explanation: string;
  };
  speakingScenarioAr: string;
  speakingPromptEn: string;
  speakingPromptAr: string;
  writingType: string;
  writingPromptEn: string;
  writingPromptAr: string;
  writingModel: string;
}

/** SM-2 Spaced Repetition card state */
export interface SrsCardState {
  vocabId: string;
  day: number;
  word: string;
  ipa: string;
  pos: string;
  arabic: string;
  example: string;
  exampleAr: string;
  easeFactor: number; // default 2.5
  intervalDays: number; // days until next review
  repetitions: number;
  dueDate: number; // epoch ms
  lastReviewedAt?: number;
  lapses: number;
}

export type SrsQuality = 'again' | 'hard' | 'good' | 'easy';

export interface DayCompletionState {
  vocabulary: boolean;
  grammar: boolean;
  listening: boolean;
  reading: boolean;
  speaking: boolean;
  writing: boolean;
  completedAt?: number;
}

export interface MilestoneExamQuestion {
  id: string;
  skill: 'vocabulary' | 'grammar' | 'reading' | 'listening';
  passage?: string;
  audioScript?: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanationEn: string;
  explanationAr: string;
}

export interface MilestoneExam {
  id: string;
  dayGate: 0 | 30 | 60 | 90 | 120;
  title: string;
  titleAr: string;
  targetCefr: CefrLevel;
  descriptionEn: string;
  descriptionAr: string;
  passingScore: number; // percentage
  durationMinutes: number;
  questions: MilestoneExamQuestion[];
}

export interface ExamAttempt {
  examId: string;
  scorePercent: number;
  correctCount: number;
  totalCount: number;
  passed: boolean;
  cefrEstimate: CefrLevel;
  takenAt: number;
  skillBreakdown: Record<string, { correct: number; total: number }>;
}

export interface UserSettings {
  theme: 'light' | 'dark';
  freeNavigation: boolean;
  voiceAccent: 'US' | 'UK';
  speechRate: number;
  showArabicByDefault: boolean;
  geminiApiKey: string;
  dailyGoalMinutes: number;
}

export interface UserProgressData {
  version: number;
  currentDay: number;
  xp: number;
  streak: number;
  lastActiveDate: string; // YYYY-MM-DD
  todayMinutes: number;
  todayMinutesDate: string; // YYYY-MM-DD
  dayProgress: Record<number, DayCompletionState>;
  srsCards: Record<string, SrsCardState>;
  writingDrafts: Record<number, string>;
  examAttempts: Record<string, ExamAttempt>;
  skillPoints: Record<SkillKey, number>;
  settings: UserSettings;
}

export type ActiveNavTab = 'today' | 'map' | 'srs' | 'tests' | 'settings';
