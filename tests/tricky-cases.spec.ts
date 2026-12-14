import { test, expect } from "@playwright/test";
import * as fs from "node:fs";

test.describe("Transfer — cancel dialog", () => {
  test.beforeEach(async ({ page }) => {
    // open the transfer page
    await page.goto("/transfer.html");
  });

  test("TC-L12-01 — Cancel transfer, keep it", async ({ page }) => {
    // dialog: handler BEFORE the tap

    page.on("dialog", async (dialog) => {
      await dialog.dismiss();
    });

    await page.getByRole("button", { name: "Cancel" }).click();
    await expect(page.getByRole("status")).toHaveText("Transfer not cancelled");
        await expect(page).toHaveURL(/transfer\.html/);
  });
  test("TC-L12-02 — Cancel transfer, confirm it", async ({ page }) => {
    // save the message, accept, check AFTER the click

    let message = "";
    page.on("dialog", async (dialog) => {
      message = dialog.message();
      await dialog.accept();
    });

    await page.getByRole("button", { name: "Cancel" }).click();
    expect(message).toBe(
      "Cancel this transfer? Everything you entered will be cleared.",
    );
    await expect(page).toHaveURL("/dashboard.html");
  });
});
test("TC-L12-03 — View statement in a new tab", async ({ page }) => {
  await page.goto("/dashboard.html");
  const newTabPromise = page.waitForEvent("popup");
  await page.getByRole("link", { name: "View statement" }).click();
  const newTab = await newTabPromise;
  await expect(newTab).toHaveTitle("Demo Bank - Statement");
  await expect(
    newTab.getByText("Closing balance: EGP 25,000.00", { exact: true }),
  ).toBeVisible();
  await newTab.close();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Welcome, Hossam",
  );

  // LISTEN → CLICK → GET → CHECK
});
test.describe("Verify — OTP iframe", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/verify.html");
    // open verify.html
  });
  test("TC-L12-04 — right code", async ({ page }) => {
    // frameLocator first
    const frame = page.frameLocator("#otp-frame");
    await frame.getByLabel("One-time code").fill("123456");
    await frame.getByRole("button", { name: "Verify" }).click();
    await expect(frame.getByRole("status")).toHaveText(
      "Code verified — transfer confirmed",
    );
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Confirm your transfer",
    );
  });
  test("TC-L12-05 — wrong code", async ({ page }) => {
    const frame = page.frameLocator("#otp-frame");
    await frame.getByLabel("One-time code").fill("111111");
    await frame.getByRole("button", { name: "Verify" }).click();
    await expect(frame.getByRole("status")).toHaveText(
      "Wrong code — try again",
    );
  });
});
test.describe("Documents — upload", () => {
  test.beforeEach(async ({ page }) => {
    // open documents.html
    await page.goto("/documents.html");
  });
  test("TC-L12-06 — upload a PDF ID", async ({ page }) => {
    const filePath = "tests/files/national-id.pdf";
    await page.getByLabel("ID document").setInputFiles(filePath);
    await page.getByRole("button", { name: "Upload" }).click();
    await expect(page.getByRole("status")).toHaveText(
      "Uploaded: national-id.pdf (1 KB)",
    );
  });

  test("TC-L12-07 — wrong file type", async ({ page }) => {
    const filePath = "tests/files/notes.txt";
    await page.getByLabel("ID document").setInputFiles(filePath);
    await page.getByRole("button", { name: "Upload" }).click();
    await expect(page.getByRole("status")).toHaveText(
      "Only PDF, JPG or PNG files are allowed",
    );
  });
});

test("TC-L12-08 — Download the statement", async ({ page }) => {
  // LISTEN → CLICK → GET → CHECK (name + content)
  await page.goto("/statement.html");
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("link", { name: "Download statement (CSV)" }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("statement-dec-2026.csv");

  await download.saveAs("test-results/" + download.suggestedFilename());
  const text = fs.readFileSync(
    "test-results/" + download.suggestedFilename(),
    "utf8",
  );
  expect(text).toContain("Electricity bill,-850.00");
});
