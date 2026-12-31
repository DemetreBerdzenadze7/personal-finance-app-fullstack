import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axios from "axios";
import { describe, expect, test, vi } from "vitest";
import PotMoneyModal from "@/components/pots/PotMoneyModal";

const refresh = vi.hoisted(() => vi.fn());
const onClose = vi.fn();

vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh }) }));
vi.mock("next-auth/react", () => ({
  useSession: () => ({ data: { accessToken: "test-token" } }),
}));

const patch = vi.spyOn(axios, "patch");

const pot = {
  _id: "1",
  name: "Savings",
  target: 2000,
  total: 400,
  theme: "#277C78",
};

describe("PotMoneyModal", () => {
  test("shows the new total while typing", async () => {
    render(<PotMoneyModal pot={pot} type="add" onClose={onClose} />);

    await userEvent.type(screen.getByLabelText("Amount to Add"), "100");

    expect(screen.getByText("$500.00")).toBeInTheDocument();
    expect(screen.getByText("25%")).toBeInTheDocument();
  });

  test("never shows a total below zero", async () => {
    render(<PotMoneyModal pot={pot} type="withdraw" onClose={onClose} />);

    await userEvent.type(screen.getByLabelText("Amount to Withdraw"), "900");

    expect(screen.getByText("$0.00")).toBeInTheDocument();
  });

  test("sends the withdrawal and closes the modal", async () => {
    patch.mockResolvedValue({});
    render(<PotMoneyModal pot={pot} type="withdraw" onClose={onClose} />);

    await userEvent.type(screen.getByLabelText("Amount to Withdraw"), "50");
    await userEvent.click(
      screen.getByRole("button", { name: "Confirm Withdrawal" }),
    );

    expect(patch).toHaveBeenCalledWith(
      "http://localhost/api/pots/1/withdraw",
      { amount: 50 },
      { headers: { Authorization: "Bearer test-token" } },
    );
    expect(refresh).toHaveBeenCalled();
    expect(onClose).toHaveBeenCalled();
  });
});
