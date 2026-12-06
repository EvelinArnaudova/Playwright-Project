import { test as base, expect } from "@playwright/test";
import { AuthApi, type RegistrationData } from "../api/AuthApi";
import { createCustomerData } from "../test-data/users";

// Registers a unique customer without logging in the guest browser session
export const test = base.extend<{ registeredCustomer: RegistrationData }>({
  registeredCustomer: async ({ request }, use) => {
    const customer = createCustomerData();
    const response = await new AuthApi(request).registerApiRequest(customer);
    expect(
      response.status(),
      `Customer registration failed: ${await response.text()}`,
    ).toBe(201);
    await use(customer);
  },
});

export { expect } from "@playwright/test";
