import { test, expect } from '@playwright/test';

test.describe('Registration form successful', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.locator('//button[contains(@class, "btn-primary")]').click();
})
test('Successful sign up', async ({ page }) => {
  await page.locator('//input[@id="signupName"]').fill('Peter');
  await page.locator('//input[@id="signupLastName"]').fill('McIntyre');
  await page.locator('//input[@id="signupEmail"]').fill(`test+${Date.now()}@gmail.com`);
  await page.locator('//input[@id="signupPassword"]').fill('Qwerty123');
  await page.locator('//input[@id="signupRepeatPassword"]').fill('Qwerty123');
  await page.getByRole('button', { name: 'Register' }).click();
  await expect(page).toHaveURL('https://qauto.forstudy.space/panel/garage');
})
});

test.describe('Registration form wrong data', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.locator('//button[contains(@class, "btn-primary")]').click();
})


test('Wrong name', async ({ page }) => {
  await page.locator('//input[@id="signupName"]').fill('Peter123');
  await page.locator('//input[@id="signupLastName"]').fill('McIntyre');
  await page.locator('//input[@id="signupEmail"]').fill(`test+${Date.now()}@gmail.com`);
  await page.locator('//input[@id="signupPassword"]').fill('Qwerty123');
  await page.locator('//input[@id="signupRepeatPassword"]').fill('Qwerty123');
  await expect(page.getByRole('button', { name: 'Register' })).toBeDisabled();
  await expect(page.locator('//div[@class="invalid-feedback"]//p')).toHaveText('Name is invalid');
})

test('Wrong length of name', async ({ page }) => {
  await page.locator('//input[@id="signupName"]').fill('P');
  await page.locator('//input[@id="signupLastName"]').fill('McIntyre');
  await page.locator('//input[@id="signupEmail"]').fill(`test+${Date.now()}@gmail.com`);
  await page.locator('//input[@id="signupPassword"]').fill('Qwerty123');
  await page.locator('//input[@id="signupRepeatPassword"]').fill('Qwerty123');
  await expect(page.getByRole('button', { name: 'Register' })).toBeDisabled();
  await expect(page.locator('//div[@class="invalid-feedback"]//p')).toHaveText('Name has to be from 2 to 20 characters long');
})

test('Wrong last name', async ({ page }) => {
  await page.locator('//input[@id="signupName"]').fill('Peter');
  await page.locator('//input[@id="signupLastName"]').fill('McIntyre123');
  await page.locator('//input[@id="signupEmail"]').fill(`test+${Date.now()}@gmail.com`);
  await page.locator('//input[@id="signupPassword"]').fill('Qwerty123');
  await page.locator('//input[@id="signupRepeatPassword"]').fill('Qwerty123');
  await expect(page.getByRole('button', { name: 'Register' })).toBeDisabled();
  await expect(page.locator('//div[@class="invalid-feedback"]//p')).toHaveText('Last name is invalid');
})

test('Wrong length of last name', async ({ page }) => {
  await page.locator('//input[@id="signupName"]').fill('Peter');
  await page.locator('//input[@id="signupLastName"]').fill('McIntyreMcIntyreMcIntyreMcIntyre');
  await page.locator('//input[@id="signupEmail"]').fill(`test+${Date.now()}@gmail.com`);
  await page.locator('//input[@id="signupPassword"]').fill('Qwerty123');
  await page.locator('//input[@id="signupRepeatPassword"]').fill('Qwerty123');
  await expect(page.getByRole('button', { name: 'Register' })).toBeDisabled();
  await expect(page.locator('//div[@class="invalid-feedback"]//p')).toHaveText('Last name has to be from 2 to 20 characters long');
})

test('Wrong email', async ({ page }) => {
  await page.locator('//input[@id="signupName"]').fill('Peter');
  await page.locator('//input[@id="signupLastName"]').fill('McIntyre');
  await page.locator('//input[@id="signupEmail"]').fill(`test+${Date.now()}@gmail.`);
  await page.locator('//input[@id="signupPassword"]').fill('Qwerty123');
  await page.locator('//input[@id="signupRepeatPassword"]').fill('Qwerty123');
  await expect(page.getByRole('button', { name: 'Register' })).toBeDisabled();
  await expect(page.getByText('Email is incorrect')).toBeVisible();
})

test('Wrong password', async ({ page }) => {
  await page.locator('//input[@id="signupName"]').fill('Peter');
  await page.locator('//input[@id="signupLastName"]').fill('McIntyre');
  await page.locator('//input[@id="signupEmail"]').fill(`test+${Date.now()}@gmail.com`);
  await page.locator('//input[@id="signupPassword"]').fill('Qwerty');
  await page.locator('//input[@id="signupRepeatPassword"]').fill('Qwerty123');
  await expect(page.getByRole('button', { name: 'Register' })).toBeDisabled();
  await expect(page.getByText('Password has to be from 8 to 15 characters long')).toBeVisible();
})

test('Wrong repeat password', async ({ page }) => {
  await page.locator('//input[@id="signupName"]').fill('Peter');
  await page.locator('//input[@id="signupLastName"]').fill('McIntyre');
  await page.locator('//input[@id="signupEmail"]').fill(`test+${Date.now()}@gmail.com`);
  await page.locator('//input[@id="signupPassword"]').fill('Qwerty123');
  await page.locator('//input[@id="signupRepeatPassword"]').fill('Q');
  await page.locator('body').click(); 
  await expect(page.getByRole('button', { name: 'Register' })).toBeDisabled();
  await expect(page.getByText('Password has to be from 8 to 15 characters long')).toBeVisible();
})
});

test.describe('Registration form empty fields', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.locator('//button[contains(@class, "btn-primary")]').click();
})


test('Empty name', async ({ page }) => {
  await page.locator('//input[@id="signupName"]').focus();
  await page.locator('//input[@id="signupName"]').blur();
  await page.locator('//input[@id="signupLastName"]').fill('McIntyre');
  await page.locator('//input[@id="signupEmail"]').fill(`test+${Date.now()}@gmail.com`);
  await page.locator('//input[@id="signupPassword"]').fill('Qwerty123');
  await page.locator('//input[@id="signupRepeatPassword"]').fill('Qwerty123');
  await expect(page.getByRole('button', { name: 'Register' })).toBeDisabled();
  await expect(page.locator('//div[@class="invalid-feedback"]//p')).toHaveText('Name required');
})

test('Empty last name', async ({ page }) => {
  await page.locator('//input[@id="signupName"]').fill('Peter');
  await page.locator('//input[@id="signupLastName"]').focus();
  await page.locator('//input[@id="signupLastName"]').blur();
  await page.locator('//input[@id="signupEmail"]').fill(`test+${Date.now()}@gmail.com`);
  await page.locator('//input[@id="signupPassword"]').fill('Qwerty123');
  await page.locator('//input[@id="signupRepeatPassword"]').fill('Qwerty123');
  await expect(page.getByRole('button', { name: 'Register' })).toBeDisabled();
  await expect(page.locator('//div[@class="invalid-feedback"]//p')).toHaveText('Last name required');
})

test('Empty email', async ({ page }) => {
  await page.locator('//input[@id="signupName"]').fill('Peter');
  await page.locator('//input[@id="signupLastName"]').fill('McIntyre');
  await page.locator('//input[@id="signupEmail"]').focus();
  await page.locator('//input[@id="signupEmail"]').blur();
  await page.locator('//input[@id="signupPassword"]').fill('Qwerty123');
  await page.locator('//input[@id="signupRepeatPassword"]').fill('Qwerty123');
  await expect(page.getByRole('button', { name: 'Register' })).toBeDisabled();
  await expect(page.getByText('Email required')).toBeVisible();
})

test('Empty password', async ({ page }) => {
  await page.locator('//input[@id="signupName"]').fill('Peter');
  await page.locator('//input[@id="signupLastName"]').fill('McIntyre');
  await page.locator('//input[@id="signupEmail"]').fill(`test+${Date.now()}@gmail.com`);
  await page.locator('//input[@id="signupPassword"]').focus();
  await page.locator('//input[@id="signupPassword"]').blur();
  await page.locator('//input[@id="signupRepeatPassword"]').fill('Qwerty123');
  await expect(page.getByRole('button', { name: 'Register' })).toBeDisabled();
  await expect(page.getByText('Password required')).toBeVisible();
})

test('Empty repeat password', async ({ page }) => {
  await page.locator('//input[@id="signupName"]').fill('Peter');
  await page.locator('//input[@id="signupLastName"]').fill('McIntyre');
  await page.locator('//input[@id="signupEmail"]').fill(`test+${Date.now()}@gmail.com`);
  await page.locator('//input[@id="signupPassword"]').fill('Qwerty123');
  await page.locator('//input[@id="signupRepeatPassword"]').focus();
  await page.locator('//input[@id="signupRepeatPassword"]').blur();
  await expect(page.getByRole('button', { name: 'Register' })).toBeDisabled();
  await expect(page.getByText('Re-enter password required')).toBeVisible();
})

test('Empty all fields', async ({ page }) => {
  await page.locator('//input[@id="signupName"]').focus();
  await page.locator('//input[@id="signupName"]').blur();
  await page.locator('//input[@id="signupLastName"]').focus();
  await page.locator('//input[@id="signupLastName"]').blur();
  await page.locator('//input[@id="signupEmail"]').focus();
  await page.locator('//input[@id="signupEmail"]').blur();
  await page.locator('//input[@id="signupPassword"]').focus();
  await page.locator('//input[@id="signupPassword"]').blur();
  await page.locator('//input[@id="signupRepeatPassword"]').focus();
  await page.locator('//input[@id="signupRepeatPassword"]').blur();
  await expect(page.getByRole('button', { name: 'Register' })).toBeDisabled();
  const errors = page.locator('.invalid-feedback p');
  await expect(errors).toHaveCount(5);
  await expect(errors).toHaveText([
    'Name required',
    'Last name required',
    'Email required',
    'Password required',
    'Re-enter password required',
  ]);
});

});

test.describe('Border color fields', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.locator('//button[contains(@class, "btn-primary")]').click();
})


test('signupName border color', async ({ page }) => {
  await page.locator('//input[@id="signupName"]').fill('P');
  await page.locator('//input[@id="signupLastName"]').fill('McIntyre');
  await page.locator('//input[@id="signupEmail"]').fill(`test+${Date.now()}@gmail.com`);
  await page.locator('//input[@id="signupPassword"]').fill('Qwerty123');
  await page.locator('//input[@id="signupRepeatPassword"]').fill('Qwerty123');
  await expect(page.getByRole('button', { name: 'Register' })).toBeDisabled();
  await expect(page.locator('#signupName')).toHaveCSS('border-color', 'rgb(220, 53, 69)');

})

test('signupLastName border color', async ({ page }) => {
  await page.locator('//input[@id="signupName"]').fill('Peter');
  await page.locator('//input[@id="signupLastName"]').fill('McIntyre123');
  await page.locator('//input[@id="signupEmail"]').fill(`test+${Date.now()}@gmail.com`);
  await page.locator('//input[@id="signupPassword"]').fill('Qwerty123');
  await page.locator('//input[@id="signupRepeatPassword"]').fill('Qwerty123');
  await expect(page.getByRole('button', { name: 'Register' })).toBeDisabled();
  await expect(page.locator('#signupLastName')).toHaveCSS('border-color', 'rgb(220, 53, 69)');

})

test('signupEmail border color', async ({ page }) => {
  await page.locator('//input[@id="signupName"]').fill('Peter');
  await page.locator('//input[@id="signupLastName"]').fill('McIntyre');
  await page.locator('//input[@id="signupEmail"]').fill(`test+${Date.now()}@gmail.`);
  await page.locator('//input[@id="signupPassword"]').fill('Qwerty123');
  await page.locator('//input[@id="signupRepeatPassword"]').fill('Qwerty123');
  await expect(page.getByRole('button', { name: 'Register' })).toBeDisabled();
  await expect(page.locator('#signupEmail')).toHaveCSS('border-color', 'rgb(220, 53, 69)');

})

test('signupPassword border color', async ({ page }) => {
  await page.locator('//input[@id="signupName"]').fill('Peter');
  await page.locator('//input[@id="signupLastName"]').fill('McIntyre');
  await page.locator('//input[@id="signupEmail"]').fill(`test+${Date.now()}@gmail.com`);
  await page.locator('//input[@id="signupPassword"]').fill('Qwerty');
  await page.locator('//input[@id="signupRepeatPassword"]').fill('Qwerty123');
  await expect(page.getByRole('button', { name: 'Register' })).toBeDisabled();
  await expect(page.locator('#signupPassword')).toHaveCSS('border-color', 'rgb(220, 53, 69)');

})

test('signupRepeatPassword border color', async ({ page }) => {
  await page.locator('//input[@id="signupName"]').fill('Peter');
  await page.locator('//input[@id="signupLastName"]').fill('McIntyre');
  await page.locator('//input[@id="signupEmail"]').fill(`test+${Date.now()}@gmail.com`);
  await page.locator('//input[@id="signupPassword"]').fill('Qwerty123');
  await page.locator('//input[@id="signupRepeatPassword"]').fill('Q');
  await page.locator('body').click(); 
  await expect(page.getByRole('button', { name: 'Register' })).toBeDisabled();
  await expect(page.getByText('Password has to be from 8 to 15 characters long')).toBeVisible();
  await expect(page.locator('#signupRepeatPassword')).toHaveCSS('border-color', 'rgb(220, 53, 69)');

})

test('All fields border color', async ({ page }) => {
  await page.locator('//input[@id="signupName"]').focus();
  await page.locator('//input[@id="signupName"]').blur();
  await page.locator('//input[@id="signupLastName"]').focus();
  await page.locator('//input[@id="signupLastName"]').blur();
  await page.locator('//input[@id="signupEmail"]').focus();
  await page.locator('//input[@id="signupEmail"]').blur();
  await page.locator('//input[@id="signupPassword"]').focus();
  await page.locator('//input[@id="signupPassword"]').blur();
  await page.locator('//input[@id="signupRepeatPassword"]').focus();
  await page.locator('//input[@id="signupRepeatPassword"]').blur();
  await expect(page.getByRole('button', { name: 'Register' })).toBeDisabled();
  const errors = page.locator('.invalid-feedback p');
  await expect(errors).toHaveCount(5);
  await expect(errors).toHaveText([
    'Name required',
    'Last name required',
    'Email required',
    'Password required',
    'Re-enter password required',
  ]);
  const errorBorder = 'rgb(220, 53, 69)';
  await expect(page.locator('#signupName')).toHaveCSS('border-color', errorBorder);
  await expect(page.locator('#signupLastName')).toHaveCSS('border-color', errorBorder);
  await expect(page.locator('#signupEmail')).toHaveCSS('border-color', errorBorder);
  await expect(page.locator('#signupPassword')).toHaveCSS('border-color', errorBorder);
  await expect(page.locator('#signupRepeatPassword')).toHaveCSS('border-color', errorBorder);
});

});

