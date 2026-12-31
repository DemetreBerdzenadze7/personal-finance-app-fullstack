import { expect, test } from "@playwright/test";
import { deleteNew, getIds } from "./helpers";

let oldIds: string[];

test.beforeEach(async ({ page, request }) => {
  oldIds = await getIds(request, "pots");
  await page.goto("/pots");
});

test.afterEach(async ({ request }) => {
  await deleteNew(request, "pots", oldIds);
});

test("creates a pot, adds and withdraws money, then deletes it", async ({
  page,
}) => {
  const dialog = page.getByRole("dialog");
  const card = page
    .locator("section")
    .filter({ has: page.getByRole("heading", { name: "E2E Pot", level: 2 }) });

  await page.getByRole("button", { name: "+ Add New Pot" }).click();
  await dialog.getByLabel("Pot Name").fill("E2E Pot");
  await dialog.getByLabel("Target").fill("100");
  await dialog.getByRole("button", { name: "Add Pot" }).click();
  await expect(card.getByText("$0.00")).toBeVisible();

  await card.getByRole("button", { name: "+ Add Money" }).click();
  await dialog.getByLabel("Amount to Add").fill("50");
  await dialog.getByRole("button", { name: "Confirm Addition" }).click();
  await expect(dialog).toHaveCount(0);
  await expect(card.getByText("$50.00")).toBeVisible();

  await card.getByRole("button", { name: "Withdraw" }).click();
  await dialog.getByLabel("Amount to Withdraw").fill("20");
  await dialog.getByRole("button", { name: "Confirm Withdrawal" }).click();
  await expect(dialog).toHaveCount(0);
  await expect(card.getByText("$30.00")).toBeVisible();

  await card.getByRole("button", { name: "Pot options" }).click();
  await card.getByRole("button", { name: "Delete Pot" }).click();
  await dialog.getByRole("button", { name: "Yes, Confirm Deletion" }).click();
  await expect(card).toHaveCount(0);
});
