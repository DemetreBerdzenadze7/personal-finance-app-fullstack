import type { BudgetDetails } from "@/types/budgets";
import BudgetCard from "./BudgetCard";
import SpendingSummary from "./SpendingSummary";

export default function BudgetsContent({
  budgets,
}: {
  budgets: BudgetDetails[];
}) {
  if (budgets.length === 0) {
    return (
      <p className="rounded-card bg-white px-s250 py-s500 text-center text-grey-500">
        You don&apos;t have any budgets yet.
      </p>
    );
  }

  const usedThemes = budgets.map((budget) => budget.theme);

  return (
    <div className="grid gap-s300 wide:grid-cols-[428fr_608fr] wide:items-start">
      <SpendingSummary budgets={budgets} />

      <div className="flex min-w-0 flex-col gap-s300">
        {budgets.map((budget) => (
          <BudgetCard
            key={budget._id}
            budget={budget}
            usedThemes={usedThemes}
          />
        ))}
      </div>
    </div>
  );
}
