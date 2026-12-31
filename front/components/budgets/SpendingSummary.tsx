import BudgetsChart from "@/components/ui/BudgetsChart";
import { formatCurrency } from "@/lib/format";
import type { BudgetDetails } from "@/types/budgets";

export default function SpendingSummary({
  budgets,
}: {
  budgets: BudgetDetails[];
}) {
  return (
    <section className="flex flex-col gap-s400 rounded-card bg-white px-s250 py-s300 tablet:flex-row tablet:items-center tablet:p-s400 wide:flex-col wide:items-stretch">
      <div className="flex flex-1 justify-center py-s250">
        <BudgetsChart budgets={budgets} />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-s300">
        <h2 className="text-preset-2">Spending Summary</h2>

        <ul className="divide-y divide-grey-100">
          {budgets.map(({ _id, category, maximum, spent, theme }) => (
            <li
              key={_id}
              className="flex items-center justify-between gap-s200 py-s200 first:pt-0 last:pb-0"
            >
              <div className="flex min-w-0 gap-s200">
                <span
                  aria-hidden="true"
                  className="w-s50 shrink-0 rounded-control"
                  style={{ backgroundColor: theme }}
                />
                <p className="truncate text-grey-500">{category}</p>
              </div>

              <p className="flex shrink-0 items-center gap-s100">
                <span className="text-preset-3 leading-none">
                  {formatCurrency(spent)}
                </span>
                <span className="text-preset-5 text-grey-500">
                  of {formatCurrency(maximum)}
                </span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
