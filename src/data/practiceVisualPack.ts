import type { UniversalQuestion } from '../types/question';
import { PRACTICE_VISUAL_TIU_LOGIC } from './practiceVisualTiuLogic';
import { PRACTICE_VISUAL_TIU_QUANT } from './practiceVisualTiuQuant';
import { PRACTICE_VISUAL_TIU_FIGURAL } from './practiceVisualTiuFigural';
import { PRACTICE_VISUAL_TWK } from './practiceVisualTwk';

/**
 * 100 Soal Latihan Visual HOTS CPNS 2026 (pv-2026-*)
 * Menambal 10 sub-tes SKD paling tipis (10 soal per sub-tes):
 * - TIU Penalaran Induktif (10, trend_chart)
 * - TIU Penalaran Analitis (10, ranking_grid)
 * - TIU Deret & Pola Bilangan (10, number_sequence)
 * - TIU Berhitung & Aritmetika (10, calc_pipeline)
 * - TIU Perbandingan Kuantitatif (10, comparison_scale)
 * - TIU Analogi Figural (10, SVG stimulus + 50 SVG opsi + figural_transform)
 * - TIU Serial & Ketidaksamaan Figural (10, SVG stimulus + 50 SVG opsi + figural_transform)
 * - TIU Penalaran Matriks 3x3 (10, SVG stimulus + 50 SVG opsi + figural_transform)
 * - TWK Bela Negara (10, concept_map)
 * - TWK Integritas (10, concept_map)
 */
export const PRACTICE_VISUAL_QUESTIONS: UniversalQuestion[] = [
  ...PRACTICE_VISUAL_TWK,
  ...PRACTICE_VISUAL_TIU_LOGIC,
  ...PRACTICE_VISUAL_TIU_QUANT,
  ...PRACTICE_VISUAL_TIU_FIGURAL,
];
