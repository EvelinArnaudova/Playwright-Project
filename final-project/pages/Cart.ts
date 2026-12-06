import { type Page, Locator } from "@playwright/test";

export class Cart {
  readonly subtotalAmount: Locator;
  readonly shippingAmount: Locator;
  readonly totalAmount: Locator;
  readonly checkoutButton: Locator;
  constructor(private readonly page: Page) {
    this.subtotalAmount = this.page.getByTestId("subtotal");
    this.shippingAmount = this.page.getByTestId("shipping");
    this.totalAmount = this.page.getByTestId("total");
    this.checkoutButton = this.page.getByRole("link", {
      name: "Proceed to checkout",
    });
  }

  get heading() {
    return this.page.getByRole("heading", { name: "Your cart" });
  }

  async goto() {
    await this.page.goto("/cart");
  }

  async clickCheckout() {
    await this.checkoutButton.click();
  }
}
