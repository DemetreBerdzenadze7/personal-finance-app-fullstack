import { describe, expect, test } from "vitest";
import { sortBills } from "@/lib/sortBills";
import { bills } from "../bills";

describe("sortBills", () => {
  test.each([
    ["-date", ["Spark Electric", "Pixel Playground", "Aqua Flow"]],
    ["date", ["Aqua Flow", "Pixel Playground", "Spark Electric"]],
    ["name", ["Aqua Flow", "Pixel Playground", "Spark Electric"]],
    ["-name", ["Spark Electric", "Pixel Playground", "Aqua Flow"]],
    ["-amount", ["Spark Electric", "Pixel Playground", "Aqua Flow"]],
    ["amount", ["Aqua Flow", "Pixel Playground", "Spark Electric"]],
  ])("sorts by %s", (sort, names) => {
    expect(sortBills(bills, sort).map((bill) => bill.name)).toEqual(names);
  });

  test("does not change the original array", () => {
    const list = [
      { ...bills[0], name: "B" },
      { ...bills[0], name: "A" },
    ];

    sortBills(list, "name");

    expect(list[0].name).toBe("B");
  });
});
