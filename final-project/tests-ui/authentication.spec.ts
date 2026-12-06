import { test, expect } from "../fixtures/customer.fixture";
import { Login } from "../pages/Login";
import { Cart } from "../pages/Cart";

test.describe("Login, Logout, Guest access", () => {
  test.use({ storageState: { cookies: [], origins: [] } });
  let loginPage: Login;
  let cartPage: Cart;

  test.beforeEach(async ({ page }) => {
    loginPage = new Login(page);
    cartPage = new Cart(page);
  });

  test("A6: guest returns to cart after login", async ({
    page,
    registeredCustomer,
  }) => {
    await cartPage.goto();
    await expect(page).toHaveURL(/\/login\?returnTo=%2Fcart$/);

    await loginPage.login(
      registeredCustomer.email,
      registeredCustomer.password,
    );
    await expect(page).toHaveURL(/\/cart$/);
    await expect(cartPage.heading).toBeVisible();
  });

  test("A4 Wrong credentials do not log the user in, and the user is told so", async ({
    page,
    registeredCustomer,
  }) => {
    await loginPage.goto();
    await loginPage.login(registeredCustomer.email, "WrongPassword123");
    await expect(page).toHaveURL(/\/login$/);
    await expect(loginPage.errorMessage).toBeVisible();
  });
});
