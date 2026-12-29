import { SrsCardState, SrsQuality, VocabItem } from '../types/curriculum';

const DAY_MS = 24 * 60 * 60 * 1000;

export function createSrsCardFromVocab(item: VocabItem): SrsCardState {
  return {
    vocabId: item.id,
    day: item.day,
    word: item.word,
    ipa: item.ipa,
    pos: item.pos,
    arabic: item.arabic,
    example: item.example,
    exampleAr: item.exampleAr,
    easeFactor: 2.5,
    intervalDays: 0,
    repetitions: 0,
    dueDate: Date.now(),
    lapses: 0,
  };
}

/**
 * Genuine SM-2 Spaced Repetition calculation supporting Again / Hard / Good / Easy.
 */
export function reviewSrsCard(card: SrsCardState, quality: SrsQuality, now = Date.now()): SrsCardState {
  const qMap: Record<SrsQuality, number> = {
    again: 1,
    hard: 3,
    good: 4,
    easy: 5,
  };
  const q = qMap[quality];

  let easeFactor = card.easeFactor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
  if (easeFactor < 1.3) easeFactor = 1.3;
  easeFactor = Math.round(easeFactor * 100) / 100;

  let repetitions = card.repetitions;
  let intervalDays = card.intervalDays;
  let lapses = card.lapses;

  if (quality === 'again') {
    repetitions = 0;
    intervalDays = 0; // Due again in 10 minutes
    lapses += 1;
    return {
      ...card,
      easeFactor,
      repetitions,
      intervalDays,
      lapses,
      lastReviewedAt: now,
      dueDate: now + 10 * 60 * 1000,
    };
  }

  if (repetitions === 0) {
    intervalDays = quality === 'hard' ? 1 : quality === 'good' ? 1 : 4;
  } else if (repetitions === 1) {
    intervalDays = quality === 'hard' ? 3 : quality === 'good' ? 6 : 9;
  } else {
    const raw = card.intervalDays * easeFactor;
    if (quality === 'hard') {
      intervalDays = Math.max(1, Math.round(card.intervalDays * 1.2));
    } else if (quality === 'easy') {
      intervalDays = Math.max(4, Math.round(raw * 1.3));
    } else {
      intervalDays = Math.max(1, Math.round(raw));
    }
  }

  repetitions += 1;

  return {
    ...card,
    easeFactor,
    repetitions,
    intervalDays,
    lapses,
    lastReviewedAt: now,
    dueDate: now + intervalDays * DAY_MS,
  };
}

export function previewNextIntervalLabel(card: SrsCardState, quality: SrsQuality): string {
  const simulated = reviewSrsCard(card, quality);
  if (quality === 'again') return '10m';
  if (simulated.intervalDays === 1) return '1d';
  if (simulated.intervalDays < 30) return `${simulated.intervalDays}d`;
  const months = Math.round((simulated.intervalDays / 30) * 10) / 10;
  return `${months}mo`;
}

export function getDueCards(cards: Record<string, SrsCardState>, now = Date.now()): SrsCardState[] {
  return Object.values(cards)
    .filter((c) => c.dueDate <= now)
    .sort((a, b) => a.dueDate - b.dueDate);
}

export function getSrsStats(cards: Record<string, SrsCardState>, now = Date.now()) {
  const all = Object.values(cards);
  const due = all.filter((c) => c.dueDate <= now).length;
  const mastered = all.filter((c) => c.intervalDays >= 21).length;
  const learning = all.filter((c) => c.repetitions > 0 && c.intervalDays < 21).length;
  const fresh = all.filter((c) => c.repetitions === 0).length;
  return { total: all.length, due, mastered, learning, fresh };
}
