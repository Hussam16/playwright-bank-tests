import { test, expect } from '@playwright/test';

test('Transfer without a beneficiary shows an error', async ({ page }) => {
  await page.goto('/transfer.html');
  await page.getByLabel('Amount').fill('1000');
  await page.getByRole('button', { name: 'Send' }).click();
  await expect(page.getByRole('status')).toHaveText('Please choose a beneficiary and enter an amount');
});
