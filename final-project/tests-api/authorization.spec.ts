import { test, expect } from "../fixtures/customer.fixture";
import { AuthApi } from "../api/AuthApi";
import { BooksApi, type CreateBookData } from "../api/BooksApi";

const book: CreateBookData = {
  title: "Test Book",
  author: "Test Author",
  genre: "Kids",
  price: 9.99,
  stock: 5,
};

test("G2: creating a book without a token returns 401", async ({ request }) => {
  const response = await new BooksApi(request).createBook(book);

  expect(response.status()).toBe(401);
  expect(await response.json()).toEqual({ error: "Authentication required" });
});

test("G2: a customer cannot create a book, returns 403", async ({
  request,
  registeredCustomer,
}) => {
  const login = await new AuthApi(request).loginApiRequest(registeredCustomer);
  expect(login.status(), await login.text()).toBe(200);

  const { token, user } = await login.json();
  expect(token).toEqual(expect.any(String));
  expect(user.role).toBe("customer");

  const response = await new BooksApi(request).createBook(book, token);
  expect(response.status()).toBe(403);
  expect(await response.json()).toEqual({ error: "Admin role required" });
});
