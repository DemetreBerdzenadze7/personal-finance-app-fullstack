import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axios, { AxiosError, type AxiosResponse } from "axios";
import { beforeEach, describe, expect, test, vi } from "vitest";
import BudgetFormModal from "@/components/budgets/BudgetFormModal";

const refresh = vi.hoisted(() => vi.fn());
const onClose = vi.fn();

vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh }) }));
vi.mock("next-auth/react", () => ({
  useSession: () => ({ data: { accessToken: "test-token" } }),
}));

const post = vi.spyOn(axios, "post");

const submit = () =>
  userEvent.click(screen.getByRole("button", { name: "Add Budget" }));

describe("BudgetFormModal", () => {
  beforeEach(() => {
    render(<BudgetFormModal usedThemes={["#277C78"]} onClose={onClose} />);
  });

  test("does not send an empty maximum", async () => {
    await submit();

    expect(
      await screen.findByText("Please enter a number!"),
    ).toBeInTheDocument();
    expect(post).not.toHaveBeenCalled();
  });

  test("disables a used theme", async () => {
    await userEvent.click(screen.getByLabelText("Theme"));

    expect(
      screen.getByRole("button", { name: /^Green/ }),
    ).toBeDisabled();
  });

  test("sends the budget and closes the modal", async () => {
    post.mockResolvedValue({});

    await userEvent.type(screen.getByLabelText("Maximum Spend"), "50");
    await submit();

    expect(post).toHaveBeenCalledWith(
      "http://localhost/api/budget",
      { category: "Entertainment", maximum: 50, theme: "#F2CDAC" },
      { headers: { Authorization: "Bearer test-token" } },
    );
    expect(refresh).toHaveBeenCalled();
    expect(onClose).toHaveBeenCalled();
  });

  test("shows the server error and stays open", async () => {
    const message = "You already have a budget for this category!";

    post.mockRejectedValue(
      new AxiosError("Conflict", undefined, undefined, undefined, {
        status: 409,
        data: { message },
      } as AxiosResponse),
    );

    await userEvent.type(screen.getByLabelText("Maximum Spend"), "50");
    await submit();

    expect(await screen.findByRole("alert")).toHaveTextContent(message);
    expect(onClose).not.toHaveBeenCalled();
  });
});
