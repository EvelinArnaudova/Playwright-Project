import { randomUUID } from "node:crypto";
import { type RegistrationData } from "../api/AuthApi";

// Creates unique customer registration data for testing purposes
export function createCustomerData(): RegistrationData {
  return {
    name: "Test Customer",
    email: `test-${randomUUID()}@example.com`,
    password: "TestPassword123",
  };
}

export const demoAdmin = {
  email: "admin@booknest.test",
  password: "Admin123!",
};
