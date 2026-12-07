import { expect, test } from "@playwright/test";

test("TC-TRF-01: Instant transfer to a beneficiary, saved as favorite", async ({
  page,
}) => {
  await page.goto("/transfer.html");

  // from account using label selct option saving
  await page
    .getByLabel("From account")
    .selectOption({ label: "Savings - 1002003005" });

  // from beneficiary using label selct option saving
  await page.getByLabel("To beneficiary").selectOption({ label: "Mona Samir" });

  // enter amount by using placeholder selector value 1500
  await page.getByLabel("Amount").fill("1500");

  // eneter note by using placeholder selector value " Rent"
  await page.getByPlaceholder("Optional note").fill("Rent");

  // 6. In Transfer speed, select "Instant (EGP 5 fee)" (6). by using label selector checked it
  await page.getByLabel("Instant (EGP 5 fee)").check();

  // 7. Tick "Save as favorite beneficiary" (7) using iD selector and check it
  await page.getByLabel("Save as favorite beneficiary").check();

  //8. Click Send (8)
  await page.getByRole("button", { name: "Send" }).click();

  //  1. "Instant (EGP 5 fee)" (6) is selected.

  await expect(page.getByLabel("Instant (EGP 5 fee)")).toBeChecked();

  //2. "Standard (free)" (5) is not selected.
  await expect(page.getByLabel("Standard (free)")).not.toBeChecked();
  //3. "Save as favorite beneficiary" (7) is ticked.
  await expect(page.getByLabel("Save as favorite beneficiary")).toBeChecked();

  //4. The status message (10) says exactly: Transfer of EGP 1500 to Mona Samir submitted (instant) and saved to favorites by locator id
  await expect(page.getByRole("status")).toHaveText(
    "Transfer of EGP 1500 to Mona Samir submitted (instant) and saved to favorites",
  );
});
