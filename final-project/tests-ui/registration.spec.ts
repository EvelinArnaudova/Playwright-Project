import { test, expect } from "@playwright/test";
import { Registration } from "../pages/Registration";
import { createCustomerData } from "../test-data/users";

const invalidCases = [
  {
    description: "name is too short",
    overrides: { name: "A" },
    expectedError: "Name must be at least 2 characters",
  },
  {
    description: "email is invalid",
    overrides: { email: "invalid-email" },
    expectedError: "Email is not valid",
  },
  {
    description: "password is too short",
    overrides: { password: "Pass12" },
    expectedError: "Password must be at least 8 characters and contain a number",
  },
  {
    description: "password has no number",
    overrides: { password: "Password" },
    expectedError: "Password must be at least 8 characters and contain a number",
  },
];

for (const testCase of invalidCases) {
  test(`A2: registration rejects input when ${testCase.description}`, async ({
    page,
  }) => {
    const registration = new Registration(page);

    const customer = {
      ...createCustomerData(),
      ...testCase.overrides,
    };

    await registration.goto();
    await registration.register(customer);

    await expect(registration.errorMessage).toHaveText(testCase.expectedError);
    await expect(page).toHaveURL(/\/register$/);
  });
}