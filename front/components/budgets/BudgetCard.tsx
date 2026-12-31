"use client";

import ColorItem from "@/components/ui/ColorItem";
import OptionsMenu from "@/components/ui/OptionsMenu";
import { formatCurrency } from "@/lib/format";
import type { BudgetDetails } from "@/types/budgets";
import LatestSpending from "./LatestSpending";

export default function BudgetCard({ budget }: { budget: BudgetDetails }) {
  const { category, maximum, theme, spent, latestTransactions } = budget;

  const percent = Math.min((spent / maximum) * 100, 100);
  const remaining = Math.max(maximum - spent, 0);

  return (
    <section className="flex flex-col gap-s250 rounded-card bg-white px-s250 py-s300 tablet:p-s400">
      <div className="flex items-center justify-between gap-s250">
        <div className="flex min-w-0 items-center gap-s200">
          <span
            aria-hidden="true"
            className="size-s200 shrink-0 rounded-full"
            style={{ backgroundColor: theme }}
          />
          <h2 className="truncate text-preset-2">{category}</h2>
        </div>
        <OptionsMenu name="Budget" />
      </div>

      <div className="flex flex-col gap-s200">
        <p className="text-grey-500">Maximum of {formatCurrency(maximum)}</p>

        <div className="h-s400 rounded-sm bg-beige-100 p-s50">
          <div
            className="h-full rounded-sm"
            style={{ width: `${percent}%`, backgroundColor: theme }}
          />
        </div>

        <ul className="grid grid-cols-2 gap-s200">
          <ColorItem
            label="Spent"
            value={formatCurrency(spent)}
            color={theme}
          />
          <ColorItem
            label="Remaining"
            value={formatCurrency(remaining)}
            color="var(--color-beige-100)"
          />
        </ul>
      </div>

      <LatestSpending category={category} transactions={latestTransactions} />
    </section>
  );
}
