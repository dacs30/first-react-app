import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: { port: 3000 },
  build: { outDir: 'build' },
  // tachyons ships legacy IE star hacks (e.g. `*zoom`) that lightningcss rejects
  css: { lightningcss: { errorRecovery: true } },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
  },
});
