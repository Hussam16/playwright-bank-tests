import { test, expect } from '@playwright/test';

test('Invalid password shows an error', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Username').fill('hossam');
  await page.getByLabel('Password').fill('wrong123');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.getByRole('alert')).toBeVisible();
  await expect(page.getByRole('alert')).toHaveText('Invalid username or password');
});

test('Valid user can log in', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Username').fill('hossam');
  await page.getByLabel('Password').fill('Pass@123');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Welcome, Hossam');
});
