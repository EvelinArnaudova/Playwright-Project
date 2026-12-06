import { type APIRequestContext, type APIResponse } from "@playwright/test";

export type RegistrationData = {
  name: string;
  email: string;
  password: string;
};

// API wrapper for authentication-related endpoints
export class AuthApi {
  constructor(private readonly request: APIRequestContext) {}

  registerApiRequest(data: RegistrationData): Promise<APIResponse> {
    return this.request.post("/api/auth/register", { data });
  }

  loginApiRequest(
    data: Pick<RegistrationData, "email" | "password">,
  ): Promise<APIResponse> {
    return this.request.post("/api/auth/login", { data });
  }

  profileApiRequest(token: string): Promise<APIResponse> {
    return this.request.get("/api/auth/me", {
      headers: { Authorization: `Bearer ${token}` },
    });
  }
}
