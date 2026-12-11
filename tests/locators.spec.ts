import { test, expect } from "@playwright/test";

test.describe("Dashboard locators", () => {
  test.beforeEach("Open start URL", async ({ page }) => {
    await page.goto("/dashboard.html");
  });

  test("Dashboard shows the balance (test id)", async ({ page }) => {
    await expect(page.getByTestId("balance")).toHaveText("EGP 25,000.00");
  });

  test("Details of the Ahmed transfer (filter on rows)", async ({ page }) => {
    await page
      .getByRole("row")
      .filter({ hasText: "Transfer to Ahmed" })
      .getByRole("button", { name: "Details" })
      .click();

    await expect(page.getByRole("status")).toHaveText(
      "Transfer to Ahmed | -2,000.00 | Pending",
    );
  });

  test("Two transactions are completed (filter count)", async ({ page }) => {
    const completed = page.getByRole("row").filter({ hasText: "Completed" });
    await expect(completed).toHaveCount(2);
  });

  test("Status of the electricity bill (XPath sibling)", async ({ page }) => {
    const status = page.locator(
      "//td[text()='Electricity bill']/following-sibling::td[2]",
    );
    await expect(status).toHaveText("Completed");
  });
});

test.describe(" Transfer to Mona…", () => {
  test.beforeEach("Open start URL", async ({ page }) => {
    await page.goto("/transfer.html");
  });

  test("Transfer to Mona is submitted (label, placeholder, test id)", async ({
    page,
  }) => {
    await page.getByLabel("To beneficiary").selectOption("mona");
    await page.getByLabel("Amount").fill("500");
    await page.getByPlaceholder("Optional note").fill("Rent");
    await page.getByTestId("submit-transfer").click();

    await expect(page.getByRole("status")).toHaveText(
      "Transfer of EGP 500 to Mona Samir submitted",
    );
  });
});
