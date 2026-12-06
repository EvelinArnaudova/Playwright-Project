import { test, expect } from "@playwright/test";
import { BooksApi } from "../api/BooksApi";

test("G4: requesting an unknown book returns 404", async ({ request }) => {
  const unknownId = 0;
  const response = await new BooksApi(request).getBookById(unknownId);

  expect(response.status()).toBe(404);
  expect(await response.json()).toEqual({
    error: `Book ${unknownId} not found`,
  });
});
