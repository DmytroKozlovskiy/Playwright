import { test, expect } from '@playwright/test';

test('mocked profile data is displayed correctly', async ({ page }) => {

  await page.route('**/api/users/profile', async (route) => {
    const fakeProfile = {
      status: 'ok',
      data: {
        userId: 999,
        photoFilename: null,
        name: 'Dmytro',
        lastName: 'Kozlovskyi',
        dateOfBirth: '1988-10-10T00:00:00.000Z',
      },
    };

    await route.fulfill({
      status: 200,
      body: JSON.stringify(fakeProfile),
    });
  });

  await page.goto('https://qauto.forstudy.space/panel/profile', {
    waitUntil: 'networkidle',
  });
  await expect(page.locator('p.profile_name')).toHaveText('Dmytro Kozlovskyi');
  await page.pause();
});
