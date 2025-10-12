import { test, expect } from '@playwright/test';
import HomePage from './pom/pages/HomePage';
import SignUpForm from './pom/forms/SignUpForm';

test.describe('Registration form successful', () => {
  test.beforeEach(async ({ page }) => {
    const home = new HomePage(page);
    await home.navigate();
    await home.openSignUpForm();
  })
  test('Successful sign up', async ({ page }) => {
    const form = new SignUpForm(page);
    await form.fillName('Peter');
    await form.fillLastName('McIntyre');
    await form.fillEmail(`test+${Date.now()}@gmail.com`);
    await form.fillPassword('Qwerty123');
    await form.fillRepeatPassword('Qwerty123');
    await form.submit();
    await expect(page).toHaveURL('https://qauto.forstudy.space/panel/garage');
  })
});

test.describe('Registration form wrong data', () => {
  test.beforeEach(async ({ page }) => {
    const home = new HomePage(page);
    await home.navigate();
    await home.openSignUpForm();
  })

  test('Wrong name', async ({ page }) => {
    const form = new SignUpForm(page);
    await form.fillName('Peter123');
    await form.fillLastName('McIntyre');
    await form.fillEmail(`test+${Date.now()}@gmail.com`);
    await form.fillPassword('Qwerty123');
    await form.fillRepeatPassword('Qwerty123');
    await form.triggerValidation();
    await form.expectRegisterDisabled(expect);
    await form.expectFieldErrorText(expect, 'name', 'Name is invalid');
  })

  test('Wrong length of name', async ({ page }) => {
    const form = new SignUpForm(page);
    await form.fillName('P');
    await form.fillLastName('McIntyre');
    await form.fillEmail(`test+${Date.now()}@gmail.com`);
    await form.fillPassword('Qwerty123');
    await form.fillRepeatPassword('Qwerty123');
    await form.triggerValidation();
    await form.expectRegisterDisabled(expect);
    await form.expectFieldErrorText(expect, 'name', 'Name has to be from 2 to 20 characters long');
  })

  test('Wrong last name', async ({ page }) => {
    const form = new SignUpForm(page);
    await form.fillName('Peter');
    await form.fillLastName('McIntyre123');
    await form.fillEmail(`test+${Date.now()}@gmail.com`);
    await form.fillPassword('Qwerty123');
    await form.fillRepeatPassword('Qwerty123');
    await form.triggerValidation();
    await form.expectRegisterDisabled(expect);
    await form.expectFieldErrorText(expect, 'lastName', 'Last name is invalid');

  })

  test('Wrong length of last name', async ({ page }) => {
    const form = new SignUpForm(page);
    await form.fillName('Peter');
    await form.fillLastName('McIntyreMcIntyreMcIntyreMcIntyre');
    await form.fillEmail(`test+${Date.now()}@gmail.com`);
    await form.fillPassword('Qwerty123');
    await form.fillRepeatPassword('Qwerty123');
    await form.triggerValidation();
    await form.expectRegisterDisabled(expect);
    await form.expectFieldErrorText(expect, 'lastName', 'Last name has to be from 2 to 20 characters long');
  })

  test('Wrong email', async ({ page }) => {
    const form = new SignUpForm(page);
    await form.fillName('Peter');
    await form.fillLastName('McIntyre');
    await form.fillEmail(`test+${Date.now()}@gmail.`);
    await form.fillPassword('Qwerty123');
    await form.fillRepeatPassword('Qwerty123');
    await form.triggerValidation();
    await form.expectRegisterDisabled(expect);
    await form.expectErrorVisible(expect, 'Email is incorrect');
  })

  test('Wrong password', async ({ page }) => {
    const form = new SignUpForm(page);
    await form.fillName('Peter');
    await form.fillLastName('McIntyre');
    await form.fillEmail(`test+${Date.now()}@gmail.`);
    await form.fillPassword('Qwerty');
    await form.fillRepeatPassword('Qwerty123');
    await form.triggerValidation();
    await form.expectRegisterDisabled(expect);
    await form.expectErrorVisible(expect, 'Password has to be from 8 to 15 characters long');
  })

  test('Wrong repeat password', async ({ page }) => {
    const form = new SignUpForm(page);
    await form.fillName('Peter');
    await form.fillLastName('McIntyre');
    await form.fillEmail(`test+${Date.now()}@gmail.`);
    await form.fillPassword('Qwerty123');
    await form.fillRepeatPassword('Q');
    await form.triggerValidation();
    await form.expectRegisterDisabled(expect);
    await form.expectErrorVisible(expect, 'Password has to be from 8 to 15 characters long');
  })
});

test.describe('Registration form empty fields', () => {
  test.beforeEach(async ({ page }) => {
    const home = new HomePage(page);
    await home.navigate();
    await home.openSignUpForm();
  })


  test('Empty name', async ({ page }) => {
    const form = new SignUpForm(page);
    await form.name.focus();
    await form.name.blur();
    await form.fillLastName('McIntyre');
    await form.fillEmail(`test+${Date.now()}@gmail.com`);
    await form.fillPassword('Qwerty123');
    await form.fillRepeatPassword('Qwerty123');
    await form.triggerValidation();
    await form.expectRegisterDisabled(expect);
    await form.expectErrorVisible(expect, 'Name required');
  })

  test('Empty last name', async ({ page }) => {
    const form = new SignUpForm(page);
    await form.fillName('Peter');
    await form.lastName.focus();
    await form.lastName.blur();
    await form.fillEmail(`test+${Date.now()}@gmail.com`);
    await form.fillPassword('Qwerty123');
    await form.fillRepeatPassword('Qwerty123');
    await form.triggerValidation();
    await form.expectRegisterDisabled(expect);
    await form.expectErrorVisible(expect, 'Last name required');
  })

  test('Empty email', async ({ page }) => {
    const form = new SignUpForm(page);
    await form.fillName('Peter');
    await form.fillLastName('McIntyre');
    await form.email.focus();
    await form.email.blur();
    await form.fillPassword('Qwerty123');
    await form.fillRepeatPassword('Qwerty123');
    await form.triggerValidation();
    await form.expectRegisterDisabled(expect);
    await form.expectErrorVisible(expect, 'Email required');
  })

  test('Empty password', async ({ page }) => {
    const form = new SignUpForm(page);
    await form.fillName('Peter');
    await form.fillLastName('McIntyre');
    await form.fillEmail(`test+${Date.now()}@gmail.com`);
    await form.password.focus();
    await form.password.blur();
    await form.fillRepeatPassword('Qwerty123');
    await form.triggerValidation();
    await form.expectRegisterDisabled(expect);
    await form.expectErrorVisible(expect, 'Password required');
  })

  test('Empty repeat password', async ({ page }) => {
    const form = new SignUpForm(page);
    await form.fillName('Peter');
    await form.fillLastName('McIntyre');
    await form.fillEmail(`test+${Date.now()}@gmail.com`);
    await form.fillPassword('Qwerty123');
    await form.repeatPassword.focus();
    await form.repeatPassword.blur();
    await form.triggerValidation();
    await form.expectRegisterDisabled(expect);
    await form.expectErrorVisible(expect, 'Re-enter password required');
  })

  test('Empty all fields', async ({ page }) => {
    const form = new SignUpForm(page);
    await form.focusBlurAll();
    await form.expectErrorsForEmpty(expect);
  });

});

test.describe('Border color fields', () => {
  test.beforeEach(async ({ page }) => {
    const home = new HomePage(page);
    await home.navigate();
    await home.openSignUpForm();
  })

  const errorBorder = 'rgb(220, 53, 69)';

  test('signupName border color', async ({ page }) => {
    const form = new SignUpForm(page);
    await form.fillName('P');
    await form.fillLastName('McIntyre');
    await form.fillEmail(`test+${Date.now()}@gmail.com`);
    await form.fillPassword('Qwerty123');
    await form.fillRepeatPassword('Qwerty123');
    await form.triggerValidation();
    await form.expectRegisterDisabled(expect);
    await form.expectBorderColor(expect, 'name', errorBorder);

  })

  test('signupLastName border color', async ({ page }) => {
    const form = new SignUpForm(page);
    await form.fillName('Peter');
    await form.fillLastName('McIntyre123');
    await form.fillEmail(`test+${Date.now()}@gmail.com`);
    await form.fillPassword('Qwerty123');
    await form.fillRepeatPassword('Qwerty123');
    await form.triggerValidation();
    await form.expectRegisterDisabled(expect);
    await form.expectBorderColor(expect, 'lastName', errorBorder);

  })

  test('signupEmail border color', async ({ page }) => {
    const form = new SignUpForm(page);
    await form.fillName('Peter');
    await form.fillLastName('McIntyre');
    await form.fillEmail(`test+${Date.now()}@gmail.`);
    await form.fillPassword('Qwerty123');
    await form.fillRepeatPassword('Qwerty123');
    await form.triggerValidation();
    await form.expectRegisterDisabled(expect);
    await form.expectBorderColor(expect, 'email', errorBorder);

  })

  test('signupPassword border color', async ({ page }) => {
    const form = new SignUpForm(page);
    await form.fillName('Peter');
    await form.fillLastName('McIntyre');
    await form.fillEmail(`test+${Date.now()}@gmail.com`);
    await form.fillPassword('Qwerty');
    await form.fillRepeatPassword('Qwerty123');
    await form.triggerValidation();
    await form.expectRegisterDisabled(expect);
    await form.expectBorderColor(expect, 'password', errorBorder);

  })

  test('signupRepeatPassword border color', async ({ page }) => {
    const form = new SignUpForm(page);
    await form.fillName('Peter');
    await form.fillLastName('McIntyre');
    await form.fillEmail(`test+${Date.now()}@gmail.com`);
    await form.fillPassword('Qwerty123');
    await form.fillRepeatPassword('Q');
    await form.triggerValidation();
    await form.expectRegisterDisabled(expect);
    await form.expectBorderColor(expect, 'repeat', errorBorder);

  })

  test('All fields border color', async ({ page }) => {
    const form = new SignUpForm(page);
    await form.focusBlurAll();
    for (const f of ['name', 'lastName', 'email', 'password', 'repeat'] as const) {
      await form.expectBorderColor(expect, f, errorBorder);
    }
  });
});
