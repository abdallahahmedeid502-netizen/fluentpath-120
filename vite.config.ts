import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'lucide-react'],
          charts: ['recharts'],
          curriculum_p1: ['./src/data/phase1.ts'],
          curriculum_p2: ['./src/data/phase2.ts'],
          curriculum_p3: ['./src/data/phase3.ts'],
          curriculum_p4: ['./src/data/phase4.ts'],
        },
      },
    },
  },
});
