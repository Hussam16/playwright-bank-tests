import { test, expect } from "@playwright/test";
import { TransferPage } from "../pages/TransferPage";

test.describe("Transfer Validation Tests", () => {
  let transferPage: TransferPage;

  test.beforeEach("Open start URL", async ({ page }) => {
    transferPage = new TransferPage(page);
    await transferPage.goto();
  });

  test("TC-TRF-03 — Send an empty form", async () => {
    // click Send (9)
    await transferPage.send();

    // ER1
    await expect(transferPage.status).toHaveText(
      "Please choose a beneficiary and enter an amount",
    );

    // ER2
    await expect(transferPage.amount).toBeEmpty();

    // ...
  });

  test("TC-TRF-04 — Beneficiary chosen, amount missing", async () => {
    // select beneficiary using label selector
    await transferPage.chooseBeneficiary("Mona Samir");

    await transferPage.send();
    await expect(transferPage.status).toHaveText(
      "Please choose a beneficiary and enter an amount",
    );
    await expect(transferPage.beneficiary).toHaveValue("mona");

    // ...
  });

  test("TC-TRF-05 — Amount typed, beneficiary missing", async () => {
    await transferPage.enterAmount("750");
    await transferPage.send();

    await expect(transferPage.status).toHaveText(
      "Please choose a beneficiary and enter an amount",
    );
    await expect(transferPage.amount).toHaveValue("750");
    await expect(transferPage.beneficiary).toHaveValue("");

    // ...
  });
});
