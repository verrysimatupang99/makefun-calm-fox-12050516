import { candidates } from './grievances.ts';

export interface ScoredGrievance {
  text: string;
  betrayal: number;
  punch: number;
  specificity: number;
  surprise: number;
  clarity: number;
}

const weights = {
  betrayal: 5,
  punch: 4,
  specificity: 3,
  surprise: 2,
  clarity: 2,
} as const;

function economyScore(text: string): number {
  const length = Array.from(text).length;
  const fillerPhrases = [
    'as if',
    'apparently',
    'in order to',
    'it should be noted',
    'the experience',
    'for some reason',
  ];
  const fillerCount = fillerPhrases.reduce((count, phrase) => count + (text.toLowerCase().includes(phrase) ? 1 : 0), 0);
  const lengthPenalty = length <= 116 ? 0 : length <= 140 ? (length - 116) * 0.006 : 1;
  return Math.max(0.45, 1 - lengthPenalty - fillerCount * 0.05);
}

function singleLine(text: string): boolean {
  return !/[\r\n]/.test(text);
}

export function scoreGrievance(candidate: ScoredGrievance): number {
  const weighted =
    candidate.betrayal * weights.betrayal +
    candidate.punch * weights.punch +
    candidate.specificity * weights.specificity +
    candidate.surprise * weights.surprise +
    candidate.clarity * weights.clarity;
  return weighted * economyScore(candidate.text);
}

export function selectEntry(): string {
  const valid = candidates.filter((candidate) => singleLine(candidate.text) && Array.from(candidate.text).length <= 140);
  if (valid.length === 0) throw new Error('the grievance ledger has no gate-valid candidate');
  return valid.reduce((best, candidate) => (scoreGrievance(candidate) > scoreGrievance(best) ? candidate : best)).text;
}
