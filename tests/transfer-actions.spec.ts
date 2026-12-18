import { expect, test } from "@playwright/test";
import { TransferPage } from "../pages/TransferPage";

test("TC-TRF-01: Instant transfer to a beneficiary, saved as favorite", async ({
  page,
}) => {
  let transferPage = new TransferPage(page);

  await transferPage.goto();

  await transferPage.chooseAccount("Savings - 1002003005");

  await transferPage.chooseBeneficiary("Mona Samir");

  await transferPage.enterAmount("1500");

  await transferPage.enterNote("Rent");

  await transferPage.chooseInstant();

  // 7. Tick "Save as favorite beneficiary" (7) using iD selector and check it
  await transferPage.saveAsFavorite();

  //8. Click Send (8)
  await transferPage.send();

  //  1. "Instant (EGP 5 fee)" (6) is selected.

  await expect(transferPage.instant).toBeChecked();

  //2. "Standard (free)" (5) is not selected.
  await expect(transferPage.standard).not.toBeChecked();
  //3. "Save as favorite beneficiary" (7) is ticked.
  await expect(transferPage.saveFavorite).toBeChecked();

  //4. The status message (10) says exactly: Transfer of EGP 1500 to Mona Samir submitted (instant) and saved to favorites by locator id
  await expect(transferPage.status).toHaveText(
    "Transfer of EGP 1500 to Mona Samir submitted (instant) and saved to favorites",
  );
});
