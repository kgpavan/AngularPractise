import { Page } from '@playwright/test';

export class APMPage {
  constructor(private readonly page: Page) {}

  navigateTo(): Promise<unknown> {
    return this.page.goto('/');
  }

  getApplicationTitle(): Promise<string> {
    return this.page.locator('.navbar-brand').innerText();
  }
}
