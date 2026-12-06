import { test, expect } from "../fixtures/book.fixture";
import { ProductListingPage } from "../pages/PLP";
import { Header } from "../components/Header";
import { Login } from "../pages/Login";

test.describe("Cart functionality", () => {
  let plp: ProductListingPage;
  let header: Header;
  let login: Login;

  test.beforeEach(async ({ page, registeredCustomer }) => {
    plp = new ProductListingPage(page);
    header = new Header(page);
    login = new Login(page);
    await login.goto();
    await login.login(registeredCustomer.email, registeredCustomer.password);
    await expect(header.currentUser).toHaveText(
      `Hello, ${registeredCustomer.name}`,
    );
    await plp.goto();
  });

  test("C1 A customer can add books to the cart, and the cart badge shows the correct number of items.", async ({
    testBook,
  }) => {
    await plp.searchForProduct(testBook.title);
    await expect(plp.productByTitle(testBook.title)).toBeVisible();
    await plp.addProductToCart(testBook.title);
    await expect(header.cartItemCount).toHaveText("1");
  });
});
