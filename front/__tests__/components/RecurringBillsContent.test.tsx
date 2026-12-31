import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, test } from "vitest";
import RecurringBillsContent from "@/components/recurring-bills/RecurringBillsContent";
import { bills } from "../bills";

const summary = {
  total: 159.99,
  paid: { count: 1, total: 100 },
  upcoming: { count: 2, total: 59.99 },
  dueSoon: { count: 1, total: 50 },
};

const getNames = () =>
  screen
    .getAllByText(/Spark Electric|Aqua Flow|Pixel Playground/)
    .map((element) => element.textContent);

describe("RecurringBillsContent", () => {
  beforeEach(() => {
    render(<RecurringBillsContent data={{ bills, summary }} />);
  });

  test("shows the total and the earliest bill first", () => {
    expect(screen.getByText("$159.99")).toBeInTheDocument();
    expect(getNames()).toEqual([
      "Spark Electric",
      "Pixel Playground",
      "Aqua Flow",
    ]);
  });

  test("filters bills by name", async () => {
    await userEvent.type(screen.getByLabelText("Search bills"), "AQUA");

    expect(getNames()).toEqual(["Aqua Flow"]);
  });

  test("shows a message when nothing is found", async () => {
    await userEvent.type(screen.getByLabelText("Search bills"), "zzz");

    expect(screen.getByText("No bills found.")).toBeInTheDocument();
  });

  test("sorts bills from A to Z", async () => {
    await userEvent.click(screen.getByRole("button", { name: /Sort by/ }));
    await userEvent.click(screen.getByRole("button", { name: "A to Z" }));

    expect(getNames()).toEqual([
      "Aqua Flow",
      "Pixel Playground",
      "Spark Electric",
    ]);
  });
});
