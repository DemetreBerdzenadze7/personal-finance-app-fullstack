import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/transactions");
});

test("searches by name and keeps the search after reload", async ({ page }) => {
  const search = page.getByRole("textbox", { name: "Search transaction" });

  await search.fill("savory");

  await expect(page).toHaveURL(/search=savory/);
  await expect(
    page.getByRole("main").getByText("Savory Bites Bistro").first(),
  ).toBeVisible();
  await expect(page.getByText("Emma Richardson")).toHaveCount(0);

  await page.reload();
  await expect(search).toHaveValue("savory");
});

test("goes back to the first page when the category changes", async ({
  page,
}) => {
  await page.getByRole("button", { name: "Next page" }).click();
  await expect(page).toHaveURL(/page=2/);

  await page.getByRole("button", { name: /^Category/ }).click();
  await page.getByRole("button", { name: "Dining Out", exact: true }).click();

  await expect(page).toHaveURL(/category=Dining/);
  await expect(page).not.toHaveURL(/page=/);
});
