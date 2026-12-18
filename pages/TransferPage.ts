import { type Page, type Locator } from "@playwright/test";

export class TransferPage {
  readonly page: Page;
  readonly fromAccount: Locator;
  readonly beneficiary: Locator;
  readonly amount: Locator;
  readonly note: Locator;
  readonly standard: Locator;
  readonly instant: Locator;
  readonly saveFavorite: Locator;
  readonly sendButton: Locator;
  readonly status: Locator;

  constructor(page: Page) {
    this.page = page;
    this.fromAccount = page.getByLabel("From account");
    this.beneficiary = page.getByLabel("To beneficiary");
    this.amount = page.getByLabel("Amount");
    this.note = page.getByPlaceholder("Optional note");
    this.standard = page.getByLabel("Standard (free)");
    this.instant = page.getByLabel("Instant (EGP 5 fee)");
    this.saveFavorite = page.getByLabel("Save as favorite beneficiary");
    this.sendButton = page.getByRole("button", { name: "Send" });
    this.status = page.getByRole("status");
  }

  async goto() {
    await this.page.goto("/transfer.html");
  }

  async chooseAccount(account: string) {
    await this.fromAccount.selectOption({ label: account });
  }

  async chooseBeneficiary(name: string) {
    await this.beneficiary.selectOption({ label: name });
  }

  async enterAmount(amount: string) {
    await this.amount.fill(amount);
  }

  async enterNote(text: string) {
    await this.note.fill(text);
  }

  async chooseInstant() {
    await this.instant.check();
  }

  async saveAsFavorite() {
    await this.saveFavorite.check();
  }

  async send() {
    await this.sendButton.click();
  }

  async fillTransfer(name: string, amount: string) {
    await this.chooseBeneficiary(name);
    await this.enterAmount(amount);
  }
}
