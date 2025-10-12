import type { Page, Locator } from '@playwright/test';

export default class SignUpForm {
  private readonly page: Page;
  public readonly name: Locator;
  public readonly lastName: Locator;
  public readonly email: Locator;
  public readonly password: Locator;
  public readonly repeatPassword: Locator;
  private readonly registerBtn: Locator;
  private readonly allErrors: Locator;

  constructor(page: Page) {
    this.page = page;
    this.name = page.locator('#signupName');
    this.lastName = page.locator('#signupLastName');
    this.email = page.locator('#signupEmail');
    this.password = page.locator('#signupPassword');
    this.repeatPassword = page.locator('#signupRepeatPassword');
    this.registerBtn = page.getByRole('button', { name: 'Register' });
    this.allErrors = page.locator('.invalid-feedback p');
  }

  async fillName(name: string) { await this.name.fill(name); }
  async fillLastName(lastName: string) { await this.lastName.fill(lastName); }
  async fillEmail(email: string) { await this.email.fill(email); }
  async fillPassword(password: string) { await this.password.fill(password); }
  async fillRepeatPassword(repeatPassword: string) { await this.repeatPassword.fill(repeatPassword); }
  async triggerValidation() { await this.page.locator('body').click(); }
  async submit() { await this.registerBtn.click(); }



  async expectRegisterDisabled(expect: any) {
    await expect(this.registerBtn).toBeDisabled();
  }

  async expectErrorVisible(expect: any, text: string) {
    await expect(this.page.getByText(text)).toBeVisible();
  }

  async expectFieldErrorText(expect: any, field: 'name' | 'lastName' | 'email' | 'password' | 'repeat', text: string) {
    const map: Record<string, Locator> = {
      name: this.name,
      lastName: this.lastName,
      email: this.email,
      password: this.password,
      repeat: this.repeatPassword,
    };

    const container = map[field].locator('..');
    const localError = container.locator('.invalid-feedback p');
    if (await localError.count()) {
      await expect(localError).toHaveText(text);
    } else {
      await expect(this.page.getByText(text)).toBeVisible();
    }
  }

  async expectBorderColor(expect: any, field: 'name' | 'lastName' | 'email' | 'password' | 'repeat', color: string) {
    const map: Record<string, Locator> = {
      name: this.name,
      lastName: this.lastName,
      email: this.email,
      password: this.password,
      repeat: this.repeatPassword,
    };
    await expect(map[field]).toHaveCSS('border-color', color);
  }

  async expectAllErrors(expect: any, texts: string[]) {
    await expect(this.allErrors).toHaveCount(texts.length);
    await expect(this.allErrors).toHaveText(texts);
  }
  async clearAll() {
    await this.name.clear();
    await this.lastName.clear();
    await this.email.clear();
    await this.password.clear();
    await this.repeatPassword.clear();
  }

  async focusBlurAll() {
    for (const input of [this.name, this.lastName, this.email, this.password, this.repeatPassword]) {
      await input.focus();
      await input.blur();
    }
  }

  async expectErrorsForEmpty(expect: any) {
    await this.expectRegisterDisabled(expect);
    await this.expectAllErrors(expect, [
      'Name required',
      'Last name required',
      'Email required',
      'Password required',
      'Re-enter password required',
    ]);
  }
  getField(field: 'name' | 'lastName' | 'email' | 'password' | 'repeat'): Locator {
    const map = {
      name: this.name,
      lastName: this.lastName,
      email: this.email,
      password: this.password,
      repeat: this.repeatPassword,
    } as const;
    return map[field];
  }
}





