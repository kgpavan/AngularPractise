import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  testMatch: '**/*.e2e-spec.ts',
  use: {
    baseURL: 'http://localhost:4200',
    ...devices['Desktop Chrome']
  },
  webServer: {
    command: 'npm start -- --no-open',
    url: 'http://localhost:4200',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000
  }
});
