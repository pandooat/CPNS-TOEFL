import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: ['pdfjs-dist']
  },
  build: {
    target: 'es2022',
    rollupOptions: {
      output: {
        manualChunks: {
          'bank-session-1': [
            './src/data/starterQuestions.ts',
            './src/data/questionLevels.ts',
            './src/data/skdExpansion.ts',
            './src/data/skbExpansion.ts',
          ],
          'bank-session-2': ['./src/data/skdSession2.ts', './src/data/skbSession2.ts'],
          'bank-session-3': ['./src/data/skdSession3.ts', './src/data/skbSession3.ts'],
          'bank-session-4': [
            './src/data/skdSession4.ts',
            './src/data/skdSession4Twk.ts',
            './src/data/skdSession4Tiu.ts',
            './src/data/skdSession4Tkp.ts',
            './src/data/figuralSvgBuilders.ts',
          ],
          'bank-skb-session-4': ['./src/data/skbSession4.ts'],
          'bank-session-5': [
            './src/data/skdSession5.ts',
            './src/data/skdSession5Twk.ts',
            './src/data/skdSession5Tiu.ts',
            './src/data/skdSession5Tkp.ts',
            './src/data/skdSession5FiguralSvg.ts',
          ],
          'bank-practice-visual': [
            './src/data/practiceVisualPack.ts',
            './src/data/practiceVisualTiuLogic.ts',
            './src/data/practiceVisualTiuQuant.ts',
            './src/data/practiceVisualTiuFigural.ts',
            './src/data/practiceVisualFiguralSvg.ts',
            './src/data/practiceVisualTwk.ts',
          ],
          'bank-toefl': [
            './src/data/toeflQuestions.ts',
            './src/data/toeflSession2.ts',
            './src/data/toeflSession3.ts',
            './src/data/toeflSession4.ts',
            './src/data/toeflMaterials.ts',
          ],
          'three-vendor': ['three'],
        },
      },
    },
  },
});
