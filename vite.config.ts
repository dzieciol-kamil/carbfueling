/// <reference types="vitest/config" />
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import pkg from './package.json';
import { DISTANCE_PRESETS } from './src/domain/distancePresets';

export default defineConfig({
  base: '/',
  plugins: [react()],
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version),
  },
  build: {
    rollupOptions: {
      input: {
        en: 'en/planner/index.html',
        pl: 'pl/planner/index.html',
        de: 'de/planner/index.html',
        es: 'es/planner/index.html',
        it: 'it/planner/index.html',
        // The distance pages (scripts/generateDistancePages.mjs): same app, own <head> and headline.
        ...Object.fromEntries(
          DISTANCE_PRESETS.flatMap((p) =>
            p.langs.map((lang) => [`${lang}-${p.slug}`, `${lang}/planner/${p.slug}/index.html`]),
          ),
        ),
      },
    },
  },
  test: {
    environment: 'node',
    setupFiles: ['src/test/setup.ts'],
  },
});
