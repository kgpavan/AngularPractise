import { expect, test } from '@playwright/test';
import { APMPage } from './app.po';

test('displays the application title', async ({ page }) => {
  const app = new APMPage(page);
  await app.navigateTo();
  await expect(await app.getApplicationTitle()).toBe('ACME Product Management');
});
