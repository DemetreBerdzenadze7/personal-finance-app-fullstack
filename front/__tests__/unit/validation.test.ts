import { describe, expect, test } from "vitest";
import {
  budgetSchema,
  moneySchema,
  potSchema,
  resetPasswordSchema,
  signInSchema,
  signUpSchema,
} from "@/lib/validation";

describe("signUpSchema", () => {
  const user = {
    name: "Test User",
    email: "test@example.com",
    password: "password123",
  };

  test("accepts correct data", async () => {
    await expect(signUpSchema.validate(user)).resolves.toEqual(user);
  });

  test("rejects a wrong email", async () => {
    await expect(
      signUpSchema.validate({ ...user, email: "test@example" }),
    ).rejects.toThrow("Please enter a valid email!");
  });

  test("rejects a short password", async () => {
    await expect(
      signUpSchema.validate({ ...user, password: "1234567" }),
    ).rejects.toThrow("Password must be at least 8 characters!");
  });

  test("rejects a name with only spaces", async () => {
    await expect(
      signUpSchema.validate({ ...user, name: "   " }),
    ).rejects.toThrow("Please enter your name!");
  });
});

describe("signInSchema", () => {
  test("rejects an empty password", async () => {
    await expect(
      signInSchema.validate({ email: "test@example.com", password: "" }),
    ).rejects.toThrow("Please enter your password!");
  });
});

describe("resetPasswordSchema", () => {
  test.each(["12345", "1234567", "12345a"])(
    "rejects the code %s",
    async (otpCode) => {
      await expect(
        resetPasswordSchema.validate({ otpCode, newPassword: "password123" }),
      ).rejects.toThrow("Code must be 6 digits!");
    },
  );
});

describe("budgetSchema", () => {
  const budget = { category: "Bills", maximum: "50", theme: "#277C78" };

  test("turns the maximum into a number", async () => {
    const result = await budgetSchema.validate(budget);

    expect(result.maximum).toBe(50);
  });

  test("rejects text instead of a number", async () => {
    await expect(
      budgetSchema.validate({ ...budget, maximum: "abc" }),
    ).rejects.toThrow("Please enter a number!");
  });

  test("rejects zero", async () => {
    await expect(
      budgetSchema.validate({ ...budget, maximum: "0" }),
    ).rejects.toThrow("Maximum must be at least 1!");
  });
});

describe("potSchema", () => {
  test("rejects a name longer than 30 characters", async () => {
    await expect(
      potSchema.validate({
        name: "a".repeat(31),
        target: 100,
        theme: "#277C78",
      }),
    ).rejects.toThrow("Name must be at most 30 characters!");
  });
});

describe("moneySchema", () => {
  test("rejects a negative amount", async () => {
    await expect(moneySchema.validate({ amount: -5 })).rejects.toThrow(
      "Amount must be at least 1!",
    );
  });
});
