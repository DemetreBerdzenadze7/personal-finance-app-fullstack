import type { JWT } from "next-auth/jwt";
import { describe, expect, test, vi } from "vitest";
import proxy from "@/proxy";

vi.mock("next-auth/middleware", () => ({
  default: (options: unknown) => options,
}));

const { callbacks } = proxy as unknown as {
  callbacks: { authorized: (params: { token: JWT | null }) => boolean };
};

const createToken = (expiresAt: number) => ({ accessToken: "token", expiresAt });

describe("proxy", () => {
  test("blocks a user who is not logged in", () => {
    expect(callbacks.authorized({ token: null })).toBe(false);
  });

  test("blocks an expired token", () => {
    const token = createToken(Date.now() - 1000);

    expect(callbacks.authorized({ token })).toBe(false);
  });

  test("lets a valid token in", () => {
    const token = createToken(Date.now() + 60_000);

    expect(callbacks.authorized({ token })).toBe(true);
  });
});
