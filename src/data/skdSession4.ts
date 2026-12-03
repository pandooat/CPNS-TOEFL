import type { UniversalQuestion } from '../types/question';
import { SKD_SESSION_4_TWK } from './skdSession4Twk';
import { SKD_SESSION_4_TIU } from './skdSession4Tiu';
import { SKD_SESSION_4_TKP } from './skdSession4Tkp';

export { SKD_SESSION_4_TWK } from './skdSession4Twk';
export { SKD_SESSION_4_TIU } from './skdSession4Tiu';
export { SKD_SESSION_4_TKP } from './skdSession4Tkp';

/**
 * 110 Soal Simulasi Real SKD Sesi 4 (FR CPNS 2024 & Kisi-Kisi 2026)
 * Komposisi resmi CAT BKN: 30 TWK + 35 TIU + 45 TKP = 110 Soal.
 */
export const SKD_SESSION_4_QUESTIONS: UniversalQuestion[] = [
  ...SKD_SESSION_4_TWK,
  ...SKD_SESSION_4_TIU,
  ...SKD_SESSION_4_TKP,
];
