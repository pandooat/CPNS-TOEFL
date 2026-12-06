import type { UniversalQuestion } from '../types/question';
import { SKD_SESSION_5_TWK } from './skdSession5Twk';
import { SKD_SESSION_5_TIU } from './skdSession5Tiu';
import { SKD_SESSION_5_TKP } from './skdSession5Tkp';

export { SKD_SESSION_5_TWK } from './skdSession5Twk';
export { SKD_SESSION_5_TIU } from './skdSession5Tiu';
export { SKD_SESSION_5_TKP } from './skdSession5Tkp';

/**
 * 110 Soal Simulasi Real SKD Sesi 5 (FR 2024-2025 & Kisi-Kisi 2026)
 * Komposisi resmi CAT BKN: 30 TWK + 35 TIU + 45 TKP = 110 Soal.
 */
export const SKD_SESSION_5_QUESTIONS: UniversalQuestion[] = [
  ...SKD_SESSION_5_TWK,
  ...SKD_SESSION_5_TIU,
  ...SKD_SESSION_5_TKP,
];
