import { type Page, type Locator } from "@playwright/test";
import { type RegistrationData } from "../api/AuthApi";

export class Registration {
  readonly errorMessage: Locator;

  constructor(private readonly page: Page) {
    this.errorMessage = page.getByRole("status");
  }

  async goto() {
    await this.page.goto("/register");
  }

  async register(data: RegistrationData) {
    await this.page.getByLabel("Full name").fill(data.name);
    await this.page.getByLabel("Email").fill(data.email);
    await this.page.getByLabel("Password").fill(data.password);
    await this.page.getByRole("button", { name: "Register" }).click();
  }
}