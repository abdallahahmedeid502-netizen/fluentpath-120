import { DayLesson, DaySeed } from '../types/curriculum';

export type { DayLesson, DaySeed };

export interface PhaseMeta {
  phase: 1 | 2 | 3 | 4;
  range: [number, number];
  cefrRange: string;
  title: string;
  titleAr: string;
  description: string;
  accent: 'teal' | 'sky' | 'amber' | 'emerald';
  gateExamDay: 30 | 60 | 90 | 120;
}
