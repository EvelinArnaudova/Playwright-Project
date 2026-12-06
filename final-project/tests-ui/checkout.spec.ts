import { test, expect } from "../fixtures/book.fixture";
import { Checkout } from "../pages/Checkout";
import { Cart } from "../pages/Cart";
import { Login } from "../pages/Login";
import { Header } from "../components/Header";
import { OrderConfirmation } from "../pages/OrderConfirmation";

// Using the fixture to pre-fill the cart with a book for the test
// Adding a book through the UI is tested in C1 (Cart tests)
test("D1: a customer buys a book and sees the correct confirmation", async ({
  page,
  registeredCustomer,
  cartWithBook,
}) => {
  const login = new Login(page);
  const header = new Header(page);
  const cart = new Cart(page);
  const checkout = new Checkout(page);
  const order = new OrderConfirmation(page);

  await login.goto();
  await login.login(registeredCustomer.email, registeredCustomer.password);
  await expect(header.currentUser).toHaveText(
    `Hello, ${registeredCustomer.name}`,
  );

  await cart.goto();
  await expect(cart.totalAmount).toHaveText("€14.99");
  await cart.clickCheckout();

  await expect(checkout.totalAmount).toHaveText("€14.99");
  await checkout.placeOrder();

  await expect(order.orderConfirmationMessage).toHaveText(
    "Thank you! Your order has been placed.",
  );
  await expect(order.orderStatus).toHaveText("placed");
  await expect(order.orderItems).toHaveCount(1);
  await expect(order.orderItems).toContainText(cartWithBook.title);
  await expect(order.totalAmount).toHaveText("€14.99");
});
