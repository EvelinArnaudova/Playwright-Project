import { type Page, Locator } from "@playwright/test";

export class MyOrders {
  readonly page: Page;
  readonly heading: Locator;
  readonly orderRow: Locator;
  readonly orderStatus: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { name: "My orders" });
    this.orderRow = page.getByTestId("order-row");
    this.orderStatus = page.getByTestId("order-status");
  }

  async goto() {
    await this.page.goto("/orders");
  }

  // async getOrderStatus(orderIndex: number): Promise<string> {
  //   return this.orderRow
  //     .nth(orderIndex)
  //     .getByTestId("order-status")
  //     .innerText();
  // }

  // async getOrderCount(): Promise<number> {
  //   return this.orderRow.count();
  // }

  // async getOrderTotal(orderIndex: number): Promise<string> {
  //   return this.orderRow.nth(orderIndex).getByRole("cell").nth(3).innerText();
  // }

  orderById(id: number): Locator {
    return this.orderRow.filter({
      has: this.page.getByRole("link", {
        name: `#${id}`,
        exact: true,
      }),
    });
  }

  statusFor(id: number): Locator {
    return this.orderById(id).getByTestId("order-status");
  }

  get orderTotal(): Locator {
    return this.orderRow.getByRole("cell").nth(3);
  }
}
