import type { Page, Locator } from '@playwright/test';

export default class HomePage {
  private readonly page: Page;
  private readonly signUpButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.signUpButton = page.locator('button.btn-primary');
   
  }

  async navigate(): Promise<void> {
    await this.page.goto('/'); 
  }

  async openSignUpForm(): Promise<void> {
    await this.signUpButton.click();
  }
}
