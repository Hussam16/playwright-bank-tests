import {test , expect} from "@playwright/test";

test("TC-TRF-02: Transfer in arabic language", async ({ page }) => {
  await page.goto("/transfer.html");

  await expect(page).toHaveTitle("Demo Bank - Transfer");

  // ER2 The box (8) shows English , and the list (12) is hidden.
    await expect(page.getByRole("combobox", { name: "Receipt Language" })).toHaveText("English");

    //Click the Receipt language box (8).
    await page.getByRole("combobox", { name: "Receipt Language" } ).click();

    // ER3 The list (12) appears, 
     
    await expect(page.getByRole("listbox")).toBeVisible();
    await expect(page.getByRole("listbox").getByRole("option")).toHaveCount(3);

    // Select arabic from the list by using text 
    await page.getByRole("option", { name: "Arabic" }).click();

    
    await expect(page.getByRole("combobox", { name: "Receipt Language" })).toHaveText("Arabic");
    await expect(page.getByRole("listbox")).toBeHidden();

    //In To beneficiary (2), choose Khaled Nabil.  
    await page.getByLabel("To beneficiary").selectOption({ label: "Khaled Nabil" });

    //In Amount (3), enter 1000.  
    await page.getByLabel("Amount").fill("2500");

    // Click Send (9).
    await page.getByRole("button", { name: "Send" }).click();

    expect.soft(page.getByRole("status")).toHaveText(
      "Transfer of EGP 2500 to Khaled Nabil submitted (receipt in Arabic)",
    );

    //ER6 The error Please choose a beneficiary and enter an amount is not shown.
    expect.soft(page.getByRole("status")).not.toHaveText(
      "Please choose a beneficiary and enter an amount",
    );





  });