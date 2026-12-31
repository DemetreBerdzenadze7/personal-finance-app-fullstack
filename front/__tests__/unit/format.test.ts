import { describe, expect, test } from "vitest";
import {
  formatCurrency,
  formatDate,
  formatOrdinal,
  formatShortCurrency,
  formatSignedCurrency,
} from "@/lib/format";

describe("format", () => {
  test("formatCurrency always shows cents", () => {
    expect(formatCurrency(4836)).toBe("$4,836.00");
  });

  test("formatShortCurrency hides empty cents", () => {
    expect(formatShortCurrency(850)).toBe("$850");
    expect(formatShortCurrency(850.5)).toBe("$850.50");
  });

  test("formatSignedCurrency adds plus or minus", () => {
    expect(formatSignedCurrency(75.5)).toBe("+$75.50");
    expect(formatSignedCurrency(-55.5)).toBe("-$55.50");
  });

  test("formatDate shows day, month and year", () => {
    expect(formatDate("2026-12-19T20:23:11.000Z")).toBe("19 Dec 2026");
  });

  test.each([
    [1, "1st"],
    [2, "2nd"],
    [3, "3rd"],
    [4, "4th"],
    [11, "11th"],
    [12, "12th"],
    [13, "13th"],
    [21, "21st"],
    [30, "30th"],
  ])("formatOrdinal turns %i into %s", (day, result) => {
    expect(formatOrdinal(day)).toBe(result);
  });
});
