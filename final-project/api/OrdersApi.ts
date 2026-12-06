import { type APIRequestContext, type APIResponse } from "@playwright/test";

export type ShippingData = {
  fullName: string;
  address: string;
  city: string;
  postcode: string;
};

export class OrdersApi {
  constructor(private readonly request: APIRequestContext) {}

  createOrder(token: string, shipping: ShippingData): Promise<APIResponse> {
    return this.request.post("/api/orders", {
      headers: { Authorization: `Bearer ${token}` },
      data: { shipping },
    });
  }

  listOrders(token: string): Promise<APIResponse> {
    return this.request.get("/api/orders", {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  cancelOrder(id: number, token: string): Promise<APIResponse> {
    return this.request.post(`/api/orders/${id}/cancel`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }
}
