import { test, expect } from "@playwright/test";

test.beforeEach("Open start URL", async ({ page }) => {
  await page.goto("/transfer.html");
});

test.describe("Transfer Validation Tests", () => {
  test("TC-TRF-03 — Send an empty form", async ({ page }) => {
    // click Send (9)
    await page.getByRole("button", { name: "Send" }).click();

    // ER1
    await expect(page.getByRole("status")).toHaveText(
      "Please choose a beneficiary and enter an amount",
    );

    // ER2
    await expect(page.getByLabel("Amount")).toBeEmpty();

    // ...
  });

  test("TC-TRF-04 — Beneficiary chosen, amount missing", async ({ page }) => {
    // select beneficiary using label selector
    await page
      .getByLabel("To beneficiary")
      .selectOption({ label: "Mona Samir" });
    await page.getByRole("button", { name: "Send" }).click();
    await expect(page.getByRole("status")).toHaveText(
      "Please choose a beneficiary and enter an amount",
    );
    await expect(page.getByLabel("To beneficiary")).toHaveValue("mona");

    // ...
  });

  test("TC-TRF-05 — Amount typed, beneficiary missing", async ({ page }) => {
    await page.getByLabel("Amount").fill("750");
    await page.getByRole("button", { name: "Send" }).click();

    await expect(page.getByRole("status")).toHaveText(
      "Please choose a beneficiary and enter an amount",
    );
    await expect(page.getByLabel("Amount")).toHaveValue("750");
    await expect(page.getByLabel("To beneficiary")).toHaveValue("");

    // ...
  });
});
