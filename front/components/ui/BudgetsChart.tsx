import { formatShortCurrency } from "@/lib/format";
import type { Budget } from "@/types/overview";

export default function BudgetsChart({ budgets }: { budgets: Budget[] }) {
  const totalSpent = budgets.reduce((sum, budget) => sum + budget.spent, 0);
  const totalLimit = budgets.reduce((sum, budget) => sum + budget.maximum, 0);

  const slices = budgets.map((budget, index) => {
    const before = budgets
      .slice(0, index)
      .reduce((sum, el) => sum + el.spent, 0);
    const start = (before / totalSpent) * 100;
    const end = ((before + budget.spent) / totalSpent) * 100;

    return `${budget.theme} ${start}% ${end}%`;
  });

  return (
    <div
      className="relative flex size-donut shrink-0 items-center justify-center rounded-full bg-grey-100"
      style={
        totalSpent > 0
          ? { backgroundImage: `conic-gradient(${slices.join(", ")})` }
          : undefined
      }
    >
      <span className="absolute size-donut-ring rounded-full bg-white/25" />
      <div className="relative flex size-donut-hole flex-col items-center justify-center gap-s100 rounded-full bg-white">
        <p className="text-preset-1">{formatShortCurrency(totalSpent)}</p>
        <p className="text-preset-5 text-grey-500">
          of {formatShortCurrency(totalLimit)} limit
        </p>
      </div>
    </div>
  );
}
