import { test, expect } from "../fixtures/customer.fixture";
import { ProductListingPage } from "../pages/PLP";
import { randomUUID } from "node:crypto";

test.describe("Finding books", () => {
  let plp: ProductListingPage;

  test.beforeEach(async ({ page }) => {
    plp = new ProductListingPage(page);
    await plp.goto();
  });

  test("B1: searching by part of a title or an author shows only matching books.", async () => {
    await plp.searchForProduct("Dragons");
    await expect(plp.productTile).toHaveText(["Dragons of the North"]);
  });

  test("B4: a search with no matches tells the user nothing was found", async () => {
    await plp.searchForProduct(`no-match-${randomUUID()}`);

    await expect(plp.noResultsMessage).toBeVisible();
    await expect(plp.productTile).toHaveCount(0);
  });
});
