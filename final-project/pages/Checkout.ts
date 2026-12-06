import { type Page, Locator } from "@playwright/test";
export class Checkout {
  readonly placeOrderButton: Locator;
  readonly fullNameInput: Locator;
  readonly addressInput: Locator;
  readonly cityInput: Locator;
  readonly postCodeInput: Locator;
  readonly subtotalAmount: Locator;
  readonly shippingAmount: Locator;
  readonly totalAmount: Locator;
  constructor(private readonly page: Page) {
    this.placeOrderButton = this.page.getByRole("button", {
      name: "Place order",
    });
    this.fullNameInput = this.page.getByLabel("Full name");
    this.addressInput = this.page.getByLabel("Address");
    this.cityInput = this.page.getByLabel("City");
    this.postCodeInput = this.page.getByLabel("Postcode");
    this.subtotalAmount = this.page.getByTestId("subtotal");
    this.shippingAmount = this.page.getByTestId("shipping");
    this.totalAmount = this.page.getByTestId("total");
  }

  get heading() {
    return this.page.getByRole("heading", { name: "Checkout" });
  }

  async goto() {
    await this.page.goto("/checkout");
  }

  async fillFullName(fullName: string) {
    await this.fullNameInput.fill(fullName);
  }
  async fillAddress(address: string) {
    await this.addressInput.fill(address);
  }
  async fillCity(city: string) {
    await this.cityInput.fill(city);
  }
  async fillPostCode(postCode: string) {
    await this.postCodeInput.fill(postCode);
  }

  async fillCheckoutForm(
    fullName: string,
    address: string,
    city: string,
    postCode: string,
  ) {
    await this.fillFullName(fullName);
    await this.fillAddress(address);
    await this.fillCity(city);
    await this.fillPostCode(postCode);
  }

  async clickPlaceOrder() {
    await this.placeOrderButton.click();
  }

  async placeOrder() {
    await this.fillCheckoutForm(
      "Jane Jones",
      "123 Main St",
      "Nantucket",
      "9010",
    );
    await this.clickPlaceOrder();
  }
}
