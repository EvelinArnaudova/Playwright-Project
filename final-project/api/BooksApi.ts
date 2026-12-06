import { type APIRequestContext, type APIResponse } from "@playwright/test";

export type CreateBookData = {
  title: string;
  author: string;
  genre: string;
  price: number;
  stock: number;
};

export class BooksApi {
  constructor(private readonly request: APIRequestContext) {}

  createBook(data: CreateBookData, token?: string): Promise<APIResponse> {
    return this.request.post("/api/books", {
      data,
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    });
  }

  getBookById(id: number): Promise<APIResponse> {
    return this.request.get(`/api/books/${id}`);
  }

  deleteBook(id: number, token: string): Promise<APIResponse> {
    return this.request.delete(`/api/books/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }
}
