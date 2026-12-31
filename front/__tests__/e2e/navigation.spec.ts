import { expect, test } from "@playwright/test";

test("opens every page and keeps the menu minimized", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Minimize menu" }).click();

  for (const name of ["Transactions", "Budgets", "Pots", "Recurring Bills"]) {
    await page.getByRole("link", { name, exact: true }).click();

    await expect(
      page.getByRole("heading", { name, level: 1, exact: true }),
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Expand menu" }),
    ).toBeVisible();
  }
});
