import { expect, test as setup } from "@playwright/test";
import { login } from "./helpers";

setup("log in and save the session", async ({ page }) => {
  await login(page);
  await expect(page.getByRole("heading", { name: "Overview" })).toBeVisible();

  await page.context().storageState({ path: "__tests__/e2e/.auth/user.json" });
});
