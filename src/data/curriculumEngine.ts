import { DayLesson, DaySeed, PhaseMeta } from './curriculumTypesInternal';
import { PHASE_1_SEEDS } from './phase1';
import { PHASE_2_SEEDS } from './phase2';
import { PHASE_3_SEEDS } from './phase3';
import { PHASE_4_SEEDS } from './phase4';
import { CefrLevel, VocabItem } from '../types/curriculum';

export const PHASE_META: PhaseMeta[] = [
  {
    phase: 1,
    range: [1, 30],
    cefrRange: 'A2 → A2+',
    title: 'Foundation Bridge',
    titleAr: 'المرحلة الأولى: جسر التأسيس',
    description: 'Core tenses, everyday survival, basic fluency, and high-frequency vocabulary.',
    accent: 'teal',
    gateExamDay: 30,
  },
  {
    phase: 2,
    range: [31, 60],
    cefrRange: 'B1',
    title: 'Lower-Intermediate',
    titleAr: 'المرحلة الثانية: المتوسط الأدنى',
    description: 'Narrative tenses, conditionals 0/1/2, phrasal verbs, connected speech, and structured paragraphs.',
    accent: 'sky',
    gateExamDay: 60,
  },
  {
    phase: 3,
    range: [61, 90],
    cefrRange: 'B1+',
    title: 'Upper-Intermediate Transition',
    titleAr: 'المرحلة الثالثة: الانتقال فوق المتوسط',
    description: 'Passive voice, reported speech, academic & workplace collocations, and opinion essays.',
    accent: 'amber',
    gateExamDay: 90,
  },
  {
    phase: 4,
    range: [91, 120],
    cefrRange: 'B2',
    title: 'Mastery & Fluency',
    titleAr: 'المرحلة الرابعة: الإتقان والطلاقة',
    description: 'Advanced idioms, mixed conditionals, nuance, debating, complex listening, and formal/informal reports.',
    accent: 'emerald',
    gateExamDay: 120,
  },
];

/** Deterministic shuffle so sentence builder tiles stay consistent per day */
function deterministicShuffle(items: string[], seedNum: number): string[] {
  const arr = [...items];
  let s = seedNum * 9301 + 49297;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = s % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  // Ensure it's not identical to the sorted answer if > 2 tokens
  if (arr.length > 2 && arr.join(' ') === items.join(' ')) {
    [arr[0], arr[arr.length - 1]] = [arr[arr.length - 1], arr[0]];
  }
  return arr;
}

function getWordLimits(phase: 1 | 2 | 3 | 4): [number, number] {
  switch (phase) {
    case 1:
      return [45, 95];
    case 2:
      return [90, 150];
    case 3:
      return [130, 200];
    case 4:
      return [160, 250];
  }
}

function buildVocabMcq(seed: DaySeed, vocabItems: VocabItem[]) {
  const target = vocabItems[0];
  const distractors = vocabItems.slice(1, 4).map((v) => v.word);
  const options = deterministicShuffle([target.word, ...distractors], seed.day + 17);
  const correctIndex = options.indexOf(target.word);
  const escaped = target.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const blanked = target.example.replace(new RegExp(escaped, 'i'), '______');
  const prompt =
    blanked !== target.example
      ? `Choose the best word to complete the sentence: "${blanked}"`
      : `Which English word matches the Arabic meaning "${target.arabic}"?`;
  return {
    id: `d${seed.day}-mcq-2`,
    prompt,
    options,
    correctIndex,
    explanationEn: `"${target.word}" (${target.pos}) means "${target.arabic}". Example: ${target.example}`,
    explanationAr: `الكلمة الصحيحة هي "${target.word}" وتعني "${target.arabic}".`,
  };
}

function buildSecondFillBlank(seed: DaySeed, vocabItems: VocabItem[]) {
  const target = vocabItems[1] || vocabItems[0];
  const escaped = target.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = target.example.match(new RegExp(escaped, 'i'));
  if (match && match.index !== undefined) {
    const before = target.example.slice(0, match.index).trimEnd();
    const after = target.example.slice(match.index + match[0].length).trimStart();
    return {
      id: `d${seed.day}-fill-2`,
      before,
      after,
      answer: match[0],
      acceptedAnswers: [match[0].toLowerCase(), target.word.toLowerCase()],
      hint: `Arabic meaning: ${target.arabic} (${target.pos})`,
      explanationAr: `المطلوب استخدام كلمة اليوم "${target.word}" (${target.arabic}).`,
    };
  }
  return {
    id: `d${seed.day}-fill-2`,
    before: 'Write the English term for',
    after: `(${target.arabic}):`,
    answer: target.word,
    acceptedAnswers: [target.word.toLowerCase()],
    hint: `Starts with "${target.word.slice(0, 2)}..."`,
    explanationAr: `الإجابة هي "${target.word}" وتعني "${target.arabic}".`,
  };
}

function buildSecondListeningQ(seed: DaySeed) {
  const speakers = Array.from(new Set(seed.dialogue.map(([s]) => s)));
  const lastTurn = seed.dialogue[seed.dialogue.length - 1];
  const firstTurn = seed.dialogue[0];
  const otherSpeaker = speakers.find((s) => s !== lastTurn[0]) || 'their conversation partner';
  return {
    id: `d${seed.day}-lq-2`,
    question: `How does ${lastTurn[0]} wrap up the conversation with ${otherSpeaker}?`,
    options: [
      `By referencing the main theme of ${seed.title.toLowerCase()}`,
      'By abruptly ending the call because of a bad signal',
      'By refusing to discuss the topic at all',
      'By switching to an unrelated topic about sports',
    ],
    correctIndex: 0,
    explanation: `From "${firstTurn[1]}" to "${lastTurn[1]}", the dialogue stays focused on ${seed.title}.`,
  };
}

function buildSecondReadingQ(seed: DaySeed, vocabItems: VocabItem[]) {
  const matched = vocabItems.find((v) =>
    seed.readingParagraphs.join(' ').toLowerCase().includes(v.word.toLowerCase())
  ) || vocabItems[0];
  const distractors = vocabItems
    .filter((v) => v.word !== matched.word)
    .slice(0, 3)
    .map((v) => v.arabic);
  const options = deterministicShuffle([matched.arabic, ...distractors], seed.day + 41);
  return {
    id: `d${seed.day}-rq-2`,
    question: `In the reading passage, what is the closest Arabic meaning of "${matched.word}"?`,
    options,
    correctIndex: options.indexOf(matched.arabic),
    explanation: `"${matched.word}" (${matched.ipa}) translates to "${matched.arabic}" in this context.`,
  };
}

function hydrateSeed(seed: DaySeed): DayLesson {
  const vocabulary: VocabItem[] = seed.vocab.map((tuple, idx) => ({
    id: `d${seed.day}-v${idx + 1}`,
    word: tuple[0],
    ipa: tuple[1],
    pos: tuple[2],
    arabic: tuple[3],
    example: tuple[4],
    exampleAr: tuple[5],
    day: seed.day,
  }));

  const builderTokens = seed.grammarDrills.builderSentence.split(/\s+/).filter(Boolean);
  const [minWords, maxWords] = getWordLimits(seed.phase);
  const dictationLine =
    seed.dialogue[1]?.[1] || seed.dialogue[0]?.[1] || seed.grammarDrills.builderSentence;

  const shadowingSource = [
    {
      id: `d${seed.day}-sh-1`,
      text: seed.grammarDrills.builderSentence,
      focusTip: `Apply today's structure: ${seed.grammarTitle}`,
      arabic: seed.grammarDrills.builderAr,
    },
    {
      id: `d${seed.day}-sh-2`,
      text: vocabulary[0].example,
      focusTip: `Stress key term "${vocabulary[0].word}" ${vocabulary[0].ipa}`,
      arabic: vocabulary[0].exampleAr,
    },
    {
      id: `d${seed.day}-sh-3`,
      text: vocabulary[2]?.example || vocabulary[1].example,
      focusTip: `Keep natural rhythm and linking on "${(vocabulary[2] || vocabulary[1]).word}"`,
      arabic: vocabulary[2]?.exampleAr || vocabulary[1].exampleAr,
    },
  ];

  const fullReadingText = seed.readingParagraphs.join(' ').toLowerCase();
  const highlightWords = vocabulary
    .filter((v) => fullReadingText.includes(v.word.toLowerCase()))
    .map((v) => v.word);

  return {
    day: seed.day,
    phase: seed.phase,
    cefr: seed.cefr,
    title: seed.title,
    titleAr: seed.titleAr,
    theme: seed.theme,
    estimatedMinutes: seed.phase <= 2 ? 45 : 55,
    vocabulary,
    grammar: {
      title: seed.grammarTitle,
      titleAr: seed.grammarTitleAr,
      formula: seed.grammarFormula,
      explanationEn: seed.grammarEn,
      explanationAr: seed.grammarAr,
      commonMistake: {
        wrong: seed.mistakeWrong,
        right: seed.mistakeRight,
        tipAr: seed.mistakeTipAr,
      },
      mcqs: [
        {
          id: `d${seed.day}-mcq-1`,
          prompt: seed.grammarDrills.mcqPrompt,
          options: seed.grammarDrills.mcqOptions,
          correctIndex: seed.grammarDrills.mcqCorrect,
          explanationEn: `Target pattern: ${seed.grammarFormula}`,
          explanationAr: seed.grammarDrills.mcqExplainAr,
        },
        buildVocabMcq(seed, vocabulary),
      ],
      fillBlanks: [
        {
          id: `d${seed.day}-fill-1`,
          before: seed.grammarDrills.fillBefore,
          after: seed.grammarDrills.fillAfter,
          answer: seed.grammarDrills.fillAnswer,
          acceptedAnswers: [seed.grammarDrills.fillAnswer.toLowerCase()],
          hint: seed.grammarDrills.fillHint,
          explanationAr: seed.grammarDrills.mcqExplainAr,
        },
        buildSecondFillBlank(seed, vocabulary),
      ],
      sentenceBuilder: {
        id: `d${seed.day}-builder`,
        instruction: 'Tap the words in order to construct an accurate sentence using today’s grammar.',
        targetSentence: seed.grammarDrills.builderSentence,
        tokens: deterministicShuffle(builderTokens, seed.day + 7),
        translationAr: seed.grammarDrills.builderAr,
      },
    },
    listening: {
      title: `${seed.title} — Audio Lab`,
      contextAr: seed.listeningContextAr,
      dialogue: seed.dialogue.map(([speaker, text]) => ({ speaker, text })),
      questions: [
        {
          id: `d${seed.day}-lq-1`,
          question: seed.listeningQ.question,
          options: seed.listeningQ.options,
          correctIndex: seed.listeningQ.correct,
          explanation: seed.listeningQ.explanation,
        },
        buildSecondListeningQ(seed),
      ],
      dictationSentence: dictationLine,
      dictationHintAr: `استمع جيداً للجملة الثانية في الحوار ثم اكتبها بدقة (${dictationLine.split(/\s+/).length} كلمة).`,
    },
    reading: {
      title: seed.title,
      estimatedMinutes: seed.phase <= 2 ? 4 : 6,
      paragraphs: seed.readingParagraphs,
      highlightWords: highlightWords.length > 0 ? highlightWords : vocabulary.slice(0, 5).map((v) => v.word),
      questions: [
        {
          id: `d${seed.day}-rq-1`,
          question: seed.readingQ.question,
          options: seed.readingQ.options,
          correctIndex: seed.readingQ.correct,
          explanation: seed.readingQ.explanation,
        },
        buildSecondReadingQ(seed, vocabulary),
      ],
    },
    speaking: {
      scenarioTitle: seed.title,
      scenarioAr: seed.speakingScenarioAr,
      shadowingSentences: shadowingSource,
      promptEn: seed.speakingPromptEn,
      promptAr: seed.speakingPromptAr,
      targetExpressions: vocabulary.slice(0, 5).map((v) => v.word),
      roleplayPersona: `A friendly, realistic English conversation partner discussing "${seed.title}" at CEFR ${seed.cefr}`,
      roleplayStarter:
        seed.dialogue[0]?.[1] ||
        `Hi! Let’s practice talking about ${seed.title.toLowerCase()}. What are your thoughts on it?`,
    },
    writing: {
      taskType: seed.writingType,
      promptEn: seed.writingPromptEn,
      promptAr: seed.writingPromptAr,
      minWords,
      maxWords,
      targetGrammarChecklist: [
        `Apply today’s grammar structure: ${seed.grammarTitle} (${seed.grammarFormula})`,
        `Avoid the common error: "${seed.mistakeWrong}" → use "${seed.mistakeRight}"`,
        `Stay within the target length (${minWords}–${maxWords} words)`,
      ],
      modelAnswer: seed.writingModel,
      rubricItems: [
        {
          id: 'task-response',
          labelEn: 'Addressed every part of the prompt clearly',
          labelAr: 'أجبت على جميع عناصر المطلوب بوضوح',
        },
        {
          id: 'target-grammar',
          labelEn: `Used "${seed.grammarTitle}" accurately at least twice`,
          labelAr: `استخدمت قاعدة "${seed.grammarTitleAr}" بشكل صحيح مرتين على الأقل`,
        },
        {
          id: 'target-vocab',
          labelEn: 'Integrated 4+ vocabulary words naturally',
          labelAr: 'وظّفت 4 كلمات أو أكثر من مفردات اليوم بشكل طبيعي',
        },
        {
          id: 'clarity-flow',
          labelEn: 'Checked punctuation, capitalization, and sentence flow',
          labelAr: 'راجعت علامات الترقيم والحروف الكبيرة وسلاسة الربط',
        },
      ],
    },
  };
}

let cachedAllDays: DayLesson[] | null = null;
let cachedDayMap: Map<number, DayLesson> | null = null;

export function getAllDays(): DayLesson[] {
  if (!cachedAllDays) {
    const allSeeds: DaySeed[] = [
      ...PHASE_1_SEEDS,
      ...PHASE_2_SEEDS,
      ...PHASE_3_SEEDS,
      ...PHASE_4_SEEDS,
    ].sort((a, b) => a.day - b.day);
    cachedAllDays = allSeeds.map(hydrateSeed);
    cachedDayMap = new Map(cachedAllDays.map((d) => [d.day, d]));
  }
  return cachedAllDays;
}

export function getDayLesson(dayNumber: number): DayLesson {
  if (!cachedDayMap) getAllDays();
  const clamped = Math.min(120, Math.max(1, Math.round(dayNumber)));
  return cachedDayMap!.get(clamped) || getAllDays()[0];
}

export function getDaysByPhase(phase: 1 | 2 | 3 | 4): DayLesson[] {
  return getAllDays().filter((d) => d.phase === phase);
}

export function computeCefrFromCompletedDays(completedDaysCount: number): {
  level: CefrLevel;
  percentToB2: number;
} {
  const percentToB2 = Math.min(100, Math.round((completedDaysCount / 120) * 100));
  if (completedDaysCount >= 110) return { level: 'B2', percentToB2 };
  if (completedDaysCount >= 80) return { level: 'B1+', percentToB2 };
  if (completedDaysCount >= 45) return { level: 'B1', percentToB2 };
  if (completedDaysCount >= 20) return { level: 'A2+', percentToB2 };
  return { level: 'A2', percentToB2 };
}
