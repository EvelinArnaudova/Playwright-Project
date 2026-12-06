import { type Page, type Locator } from "@playwright/test";

export class ProductListingPage {
  readonly searchField: Locator;
  readonly searchButton: Locator;
  readonly productTile: Locator;

  readonly fisrtTile: Locator;

  constructor(private readonly page: Page) {
    this.searchField = page.getByLabel("Search");
    this.searchButton = page.getByRole("button", { name: "Search" });
    this.productTile = page
      .getByTestId("book-card")
      .getByRole("heading", { level: 2 });
    this.fisrtTile = page.getByTestId("book-card").first();
  }

  get noResultsMessage(): Locator {
    return this.page.getByText("No books match your search.");
  }

  async goto() {
    await this.page.goto("/?search=&genre=&sort=title");
  }
  async clickSearch() {
    await this.searchButton.click();
  }

  async searchForProduct(productName: string) {
    await this.searchField.fill(productName);
    await this.clickSearch();
  }

  async clickAddtoCart() {
    await this.fisrtTile.getByRole("button").click();
  }

  async addFirstProductToCart() {
    await this.clickAddtoCart();
  }

  productByTitle(title: string): Locator {
    return this.page.getByTestId("book-card").filter({
      has: this.page.getByRole("heading", { name: title, exact: true }),
    });
  }

  async addProductToCart(title: string) {
    await this.productByTitle(title)
      .getByRole("button", { name: `Add ${title} to cart` })
      .click();
  }
}
