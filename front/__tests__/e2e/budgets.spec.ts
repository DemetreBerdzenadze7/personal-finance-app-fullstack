import { expect, test } from "@playwright/test";
import { deleteNew, getIds } from "./helpers";

let oldIds: string[];

test.beforeEach(async ({ page, request }) => {
  oldIds = await getIds(request, "budget");
  await page.goto("/budgets");
});

test.afterEach(async ({ request }) => {
  await deleteNew(request, "budget", oldIds);
});

test("creates, edits and deletes a budget", async ({ page }) => {
  const dialog = page.getByRole("dialog");
  const card = page
    .locator("section")
    .filter({ has: page.getByRole("heading", { name: "Shopping", level: 2 }) });

  await page.getByRole("button", { name: "+ Add New Budget" }).click();
  await dialog.getByLabel("Budget Category").click();
  await dialog.getByRole("button", { name: "Shopping" }).click();
  await dialog.getByLabel("Maximum Spend").fill("75");
  await dialog.getByRole("button", { name: "Add Budget" }).click();
  await expect(card.getByText("Maximum of $75.00")).toBeVisible();

  await card.getByRole("button", { name: "Budget options" }).click();
  await card.getByRole("button", { name: "Edit Budget" }).click();
  await dialog.getByLabel("Maximum Spend").fill("200");
  await dialog.getByRole("button", { name: "Save Changes" }).click();
  await expect(card.getByText("Maximum of $200.00")).toBeVisible();

  await card.getByRole("button", { name: "Budget options" }).click();
  await card.getByRole("button", { name: "Delete Budget" }).click();
  await dialog.getByRole("button", { name: "Yes, Confirm Deletion" }).click();
  await expect(card).toHaveCount(0);
});
