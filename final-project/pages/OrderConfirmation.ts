import { type Page, Locator } from "@playwright/test";

export class OrderConfirmation {
  readonly page: Page;
  readonly orderConfirmationMessage: Locator;
  readonly orderStatus: Locator;
  readonly myOrdersLink: Locator;
  readonly orderItems: Locator;
  readonly totalAmount: Locator;

  constructor(page: Page) {
    this.page = page;
    this.orderConfirmationMessage = page.locator("#message");
    this.orderStatus = page.getByTestId("order-status");
    this.myOrdersLink = page.getByRole("link", {
      name: "My orders",
      exact: true,
    });
    this.orderItems = page.getByTestId("order-item");
    this.totalAmount = page.getByTestId("total");
  }

  async clickMyOrdersLink(): Promise<void> {
    await this.myOrdersLink.click();
  }
}
