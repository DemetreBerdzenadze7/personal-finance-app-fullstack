import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { signIn } from "next-auth/react";
import { beforeEach, describe, expect, test, vi } from "vitest";
import SignInForm from "@/components/auth/SignInForm";

const push = vi.hoisted(() => vi.fn());

vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));
vi.mock("next-auth/react", () => ({ signIn: vi.fn() }));

const response = { ok: true, status: 200, url: null, error: null };

const fillAndSubmit = async () => {
  await userEvent.type(screen.getByLabelText("Email"), "test@example.com");
  await userEvent.type(screen.getByLabelText("Password"), "password123");
  await userEvent.click(screen.getByRole("button", { name: "Login" }));
};

describe("SignInForm", () => {
  beforeEach(() => {
    render(<SignInForm />);
  });

  test("shows errors when the form is empty", async () => {
    await userEvent.click(screen.getByRole("button", { name: "Login" }));

    expect(
      await screen.findByText("Please enter your email!"),
    ).toBeInTheDocument();
    expect(screen.getByText("Please enter your password!")).toBeInTheDocument();
    expect(signIn).not.toHaveBeenCalled();
  });

  test("goes to the overview page after login", async () => {
    vi.mocked(signIn).mockResolvedValue(response);

    await fillAndSubmit();

    expect(signIn).toHaveBeenCalledWith("credentials", {
      email: "test@example.com",
      password: "password123",
      redirect: false,
    });
    expect(push).toHaveBeenCalledWith("/");
  });

  test("shows an error when the password is wrong", async () => {
    vi.mocked(signIn).mockResolvedValue({
      ...response,
      ok: false,
      status: 401,
      error: "CredentialsSignin",
    });

    await fillAndSubmit();

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Email or password is incorrect!",
    );
    expect(push).not.toHaveBeenCalled();
  });
});
