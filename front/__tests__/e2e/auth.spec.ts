import { expect, test } from "@playwright/test";
import { login } from "./helpers";

test.use({ storageState: { cookies: [], origins: [] } });

for (const path of [
  "/",
  "/transactions",
  "/budgets",
  "/pots",
  "/recurring-bills",
]) {
  test(`${path} is closed without login`, async ({ page }) => {
    await page.goto(path);

    await expect(page).toHaveURL(/\/sign-in/);
  });
}

test("shows an error for a wrong password", async ({ page }) => {
  await login(page, "wrong-password");

  await expect(page.getByText("Email or password is incorrect!")).toBeVisible();
  await expect(page).toHaveURL(/\/sign-in/);
});
