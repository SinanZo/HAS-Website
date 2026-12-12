import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './tests/migration',
  use: { browserName: 'chromium', baseURL: 'http://127.0.0.1:3000' },
  workers: 1,
  timeout: 30000,
  webServer: { command: 'npm run preview', url: 'http://127.0.0.1:3000', reuseExistingServer: false, timeout: 60000 },
});
