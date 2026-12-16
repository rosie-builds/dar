import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base قابل للتغيير: VITE_BASE=./ للنشر في أي مسار (GitHub Pages / custom domain)
// VITE_BASE=/dar/ لو الريبو اسمه dar
export default defineConfig({
  base: process.env.VITE_BASE || './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    chunkSizeWarningLimit: 1200,
    rollupOptions: { input: { main: 'index.html', app: 'app.html' } },
  },
});
