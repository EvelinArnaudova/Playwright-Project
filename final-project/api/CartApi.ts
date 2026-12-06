import { type APIRequestContext, type APIResponse } from "@playwright/test";

export class CartApi {
  constructor(private readonly request: APIRequestContext) {}

  addItemtoCart(
    bookId: number,
    quantity: number,
    token: string,
  ): Promise<APIResponse> {
    return this.request.post("/api/cart/items", {
      headers: { Authorization: `Bearer ${token}` },
      data: { bookId, quantity },
    });
  }
}
