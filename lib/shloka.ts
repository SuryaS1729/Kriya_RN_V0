import data from '../assets/shlokas.json';
import { daysSinceEpoch } from './date';
import type { Shloka } from './types';

const SHLOKAS: Shloka[] = data as Shloka[];

export function todaysShloka(date = new Date()): Shloka {
  const idx = daysSinceEpoch(date) % SHLOKAS.length;
  return SHLOKAS[idx];
}

export function getShlokaById(id: number): Shloka | undefined {
  return SHLOKAS.find(s => s.id === id);
}