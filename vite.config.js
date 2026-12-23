import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import pkg from './package.json' with { type: 'json' };

export default defineConfig(({ command, isPreview }) => ({
  // react-scripts built for the "homepage" sub-path and served development from /.
  base:
    command === 'build' || isPreview
      ? new URL(pkg.homepage).pathname.replace(/\/?$/, '/')
      : '/',
  plugins: [react()],
  server: { port: 3000 },
  build: { outDir: 'build' },
  test: { environment: 'jsdom', globals: true },
}));
