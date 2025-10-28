import { test, expect } from './fixtures/userGarage';

test('Garage: кнопка Add car видима', async ({ userGaragePage }) => {
  await expect(userGaragePage.addCarBtn).toBeVisible();
});
