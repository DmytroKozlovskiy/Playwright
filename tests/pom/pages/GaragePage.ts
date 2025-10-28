import { Page, Locator } from '@playwright/test';

export default class GaragePage {
  readonly addCarBtn: Locator;

  constructor(private readonly page: Page) {
    this.addCarBtn = this.page.getByRole('button', { name: /add car/i });
  }

  async goto() {
    await this.page.goto('/panel/garage');
  }
}
