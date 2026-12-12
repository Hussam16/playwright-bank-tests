import { test, expect } from '@playwright/test';

// Lesson 11 — debugging task.
// All 4 tests FAIL right now. Each one fails for a different reason.
// Find out why with the error, the trace and --debug.
//   - TEST bug → fix the test.
//   - APP bug  → do NOT change the test: write a bug report (GitHub Issue).

test.describe('Debug practice', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/transfer.html');
  });

  test('DBG-01 — Transfer with the receipt in Arabic', async ({ page }) => {
    await page.getByLabel('To beneficiary').selectOption({ label: 'Ahmed Ali' });
    await page.getByLabel('Amount').fill('300');
    await page.getByRole('combobox', { name: 'Receipt language' }).click();
    await page.getByRole('option', { name: 'Arabic' }).click();
    await page.getByRole('button', { name: 'Send' }).click();

    await expect(page.getByRole('status')).toHaveText(
      'Transfer of EGP 300 to Ahmed Ali submitted (receipt in Arabic)',
    );
  });

  test('DBG-02 — Error when the amount is missing', async ({ page }) => {
    await page.getByLabel('To beneficiary').selectOption({ label: 'Khaled Nabil' });
    await page.getByRole('button', { name: 'Send' }).click();

    await expect(page.getByRole('status')).toHaveText(
      'Please choose a beneficiary and enter an amount',
    );
  });

  test('DBG-03 — Standard transfer with an English receipt', async ({ page }) => {
    await page.getByLabel('To beneficiary').selectOption({ label: 'Mona Samir' });
    await page.getByLabel('Amount').fill('800');
    await page.getByRole('button', { name: 'Send' }).click();

    await expect(page.getByRole('status')).toHaveText(
      'Transfer of EGP 800 to Mona Samir submitted (receipt in English)',
    );
  });

  test('DBG-04 — Instant transfer to Khaled', async ({ page }) => {
    await page.getByLabel('To beneficiary').selectOption({ label: 'Khaled Nabil' });
    await page.getByLabel('Amount').fill('2000');
    await page.getByLabel('Instant (EGP 5 fee)').check();
    await page.getByRole('button', { name: 'Send' }).click();

    await expect(page.getByRole('status')).toHaveText(
      'Transfer of EGP 2005 to Khaled Nabil submitted (instant)',
    );
  });
});
