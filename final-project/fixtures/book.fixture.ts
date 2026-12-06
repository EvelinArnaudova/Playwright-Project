import { randomUUID } from "node:crypto";
import { test as base, expect } from "./customer.fixture";
import { AuthApi } from "../api/AuthApi";
import { BooksApi } from "../api/BooksApi";
import { CartApi } from "../api/CartApi";
import { demoAdmin } from "../test-data/users";

type TestBook = {
  id: number;
  title: string;
  customerToken: string;
};

function getToken(body: unknown): string {
  if (
    typeof body !== "object" ||
    body === null ||
    !("token" in body) ||
    typeof body.token !== "string"
  ) {
    throw new Error("Login response did not contain a token");
  }

  return body.token;
}

function getBookId(body: unknown): number {
  if (
    typeof body !== "object" ||
    body === null ||
    !("id" in body) ||
    typeof body.id !== "number"
  ) {
    throw new Error("Book response did not contain an ID");
  }

  return body.id;
}

export const test = base.extend<{
  testBook: TestBook; // Creating a book unique to one test
  cartWithBook: TestBook; // Depends on testBook and adds that book to the customer’s cart.
}>({
  testBook: async ({ request, registeredCustomer }, use) => {
    const auth = new AuthApi(request);
    const books = new BooksApi(request);

    const adminLogin = await auth.loginApiRequest(demoAdmin);
    expect(adminLogin.status()).toBe(200);
    const adminToken = getToken(await adminLogin.json());

    const customerLogin = await auth.loginApiRequest(registeredCustomer);
    expect(customerLogin.status()).toBe(200);
    const customerToken = getToken(await customerLogin.json());

    const title = `Test book ${randomUUID()}`;

    const creation = await books.createBook(
      {
        title,
        author: "Test Author",
        genre: "Kids",
        price: 10,
        stock: 5,
      },
      adminToken,
    );

    expect(creation.status()).toBe(201);
    const id = getBookId(await creation.json());

    try {
      await use({ id, title, customerToken });
    } finally {
      const deletion = await books.deleteBook(id, adminToken);

      expect(deletion.status(), "Could not delete test book").toBe(204);
    }
  },

  cartWithBook: async ({ request, testBook }, use) => {
    const response = await new CartApi(request).addItemtoCart(
      testBook.id,
      1,
      testBook.customerToken,
    );
    expect(response.status()).toBe(201);

    await use(testBook);
  },
});

export { expect } from "@playwright/test";
