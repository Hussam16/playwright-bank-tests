import { test, expect } from "@playwright/test";

test("TC-TRF-02: Transfer in arabic language", async ({ page }) => {
  await page.goto("/transfer.html");

  const languageBox = page.getByRole("combobox", { name: "Receipt Language" });
  const languageList = page.getByRole("listbox");

  await expect(page).toHaveTitle("Demo Bank - Transfer");

  // ER2 The box (8) shows English , and the list (12) is hidden.
  await expect(languageBox).toHaveText("English");
  await expect(languageList).toBeHidden();

  //Click the Receipt language box (8).
  await languageBox.click();

  // ER3 The list (12) appears,

  await expect(languageList).toBeVisible();
  await expect(languageList.getByRole("option")).toHaveCount(3);

  // Select arabic from the list by using text
  await page.getByRole("option", { name: "Arabic" }).click();

  await expect(languageBox).toHaveText("Arabic");
  await expect(languageList).toBeHidden();
  

  //In To beneficiary (2), choose Khaled Nabil.
  await page
    .getByLabel("To beneficiary")
    .selectOption({ label: "Khaled Nabil" });

  //In Amount (3), enter 2500.
  await page.getByLabel("Amount").fill("2500");

  // Click Send (9).
  await page.getByRole("button", { name: "Send" }).click();

  await expect
    .soft(page.getByRole("status"))
    .toHaveText(
      "Transfer of EGP 2500 to Khaled Nabil submitted (receipt in Arabic)",
    );

  //ER6 The error Please choose a beneficiary and enter an amount is not shown.
  await expect
    .soft(page.getByRole("status"))
    .not.toHaveText("Please choose a beneficiary and enter an amount");
});
