import { test, expect } from "@playwright/test";
import { AuthApi } from "../api/AuthApi";
import { createCustomerData } from "../test-data/users";

test("G5: authentication responses do not expose the password", async ({
  request,
}) => {
  const auth = new AuthApi(request);
  const customer = createCustomerData();

  const registration = await auth.registerApiRequest(customer);
  expect(registration.status()).toBe(201);

  const registeredUser = await registration.json();
  expect(registeredUser.email).toBe(customer.email);
  expect(registeredUser).not.toHaveProperty("password");
  expect(await registration.text()).not.toContain(customer.password);

  const login = await auth.loginApiRequest(customer);
  expect(login.status()).toBe(200);

  const loginBody = await login.json();
  expect(loginBody.token).toEqual(expect.any(String));
  expect(loginBody.user.email).toBe(customer.email);
  expect(loginBody.user).not.toHaveProperty("password");
  expect(await login.text()).not.toContain(customer.password);

  const profile = await auth.profileApiRequest(loginBody.token);
  expect(profile.status()).toBe(200);

  const profileBody = await profile.json();
  expect(profileBody.email).toBe(customer.email);
  expect(profileBody).not.toHaveProperty("password");
  expect(await profile.text()).not.toContain(customer.password);
});
