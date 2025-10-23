import { test, expect } from '@playwright/test';
import { mkdir } from 'fs/promises';
import path from 'path';

test('login and save storage state', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: /sign in/i }).click();

  
  await page.getByLabel(/email/i).fill(process.env.QA_EMAIL!);
  await page.getByLabel(/password/i).fill(process.env.QA_PASSWORD!);
  await page.getByRole('button', { name: /Login/i }).click();

 
  await expect(page).toHaveURL(/\/panel\/garage/i);

  const statePath = path.resolve('storage/auth.json');
  await mkdir(path.dirname(statePath), { recursive: true });
  await page.context().storageState({ path: statePath });
});
