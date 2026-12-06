import { Locator, type Page } from "@playwright/test";

export class Header {
  readonly cartButton: Locator;
  readonly cartItemCount: Locator;
  readonly currentUser: Locator;

  constructor(private readonly page: Page) {
    this.cartButton = page.getByRole("link", { name: "🛒 Cart" });
    this.cartItemCount = page.locator("#cart-count");
    this.currentUser = page.getByTestId("current-user");
  }
}
