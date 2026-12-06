import { test, expect } from "../fixtures/book.fixture";
import { OrdersApi } from "../api/OrdersApi";
import { Login } from "../pages/Login";
import { MyOrders } from "../pages/MyOrders";

test("E1: a placed order appears with its status and total", async ({
  page,
  request,
  registeredCustomer,
  cartWithBook,
}) => {
  const ordersApi = new OrdersApi(request);

  // Prepare an order for this test's customer.
  const response = await ordersApi.createOrder(cartWithBook.customerToken, {
    fullName: "Test Customer",
    address: "123 Test Street",
    city: "Sofia",
    postcode: "1000",
  });
  expect(response.status()).toBe(201);

  // Check that the order appears in the UI.
  const login = new Login(page);
  const myOrders = new MyOrders(page);

  await login.goto();
  await login.login(registeredCustomer.email, registeredCustomer.password);
  await myOrders.goto();

  await expect(myOrders.orderRow).toHaveCount(1);
  await expect(myOrders.orderStatus).toHaveText("placed");
  await expect(myOrders.orderTotal).toHaveText("€14.99");
});
