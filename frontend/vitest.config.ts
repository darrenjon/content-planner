import { defineConfig, mergeConfig } from 'vitest/config';
import viteConfig from './vite.config.ts';

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      environment: 'jsdom',
      globals: true,
      setupFiles: ['./src/test/setup.ts'],
      // Leave CPU headroom so integration renders don't flake under load.
      maxWorkers: '50%',
      // Keep above asyncUtilTimeout (setup.ts).
      testTimeout: 15000,
      // The project has no frontend tests; keep `pnpm test:run` green.
      passWithNoTests: true,
    },
  }),
);
