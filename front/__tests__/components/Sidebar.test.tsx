import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, test, vi } from "vitest";
import Sidebar from "@/components/layout/Sidebar";
import SidebarProvider from "@/components/layout/SidebarProvider";

vi.mock("next/navigation", () => ({ usePathname: () => "/pots" }));

describe("Sidebar", () => {
  beforeEach(() => {
    render(
      <SidebarProvider>
        <Sidebar />
      </SidebarProvider>,
    );
  });

  test("marks only the current page", () => {
    expect(screen.getByRole("link", { current: "page" })).toHaveAccessibleName(
      "Pots",
    );
  });

  test("minimizes and expands the menu", async () => {
    const sidebar = screen.getByRole("complementary");

    await userEvent.click(
      screen.getByRole("button", { name: "Minimize menu" }),
    );
    expect(sidebar).toHaveAttribute("data-minimized", "true");

    await userEvent.click(screen.getByRole("button", { name: "Expand menu" }));
    expect(sidebar).toHaveAttribute("data-minimized", "false");
  });
});
