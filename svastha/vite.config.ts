import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import pkg from './package.json' with { type: 'json' };

// Set SVASTHA_BASE (for example "/svastha/") when hosting in a subfolder.
export default defineConfig({
  base: process.env.SVASTHA_BASE ?? '/',
  plugins: [react(), tailwindcss()],
  define: { __APP_VERSION__: JSON.stringify(pkg.version) },
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  // The start-up chunk has its own budget (scripts/check-bundle.mjs); this warns about any other chunk that grows large.
  build: { target: 'es2022', chunkSizeWarningLimit: 620 },
  server: { port: 5173 },
  test: {
    include: ['src/**/*.test.{ts,tsx}'],
    environment: 'node',
    setupFiles: ['src/test/setup.ts'],
    css: false,
  },
});
