import { test, expect } from '@playwright/test';

test('Verify user as I should see my balance, my account number, my recent transactions and a way to transfer money.', async ({ page }) => {
  
  await page.goto('/dashboard.html');
  await expect(page.getByTestId('balance')).toHaveText('EGP 25,000.00');
  await expect(page.locator('#account-number')).toHaveText('1002003004');

 
    await expect(page.getByRole('heading', { name: 'Recent transactions' })).toBeVisible();

    
    await expect(page.getByRole('link', { name: 'Transfer money' })).toBeVisible();




});