import BudgetsChart from "@/components/ui/BudgetsChart";
import CardHeader from "@/components/ui/CardHeader";
import ColorItem from "@/components/ui/ColorItem";
import { formatCurrency } from "@/lib/format";
import type { Budget } from "@/types/overview";

export default function BudgetsCard({ budgets }: { budgets: Budget[] }) {
  return (
    <section className="flex flex-col gap-s250 rounded-card bg-white px-s250 py-s300 tablet:p-s400">
      <CardHeader title="Budgets" linkText="See Details" href="/budgets" />

      <div className="@container">
        <div className="flex flex-col gap-s200 py-s100 @min-[22.5rem]:min-h-75.5 @min-[22.5rem]:flex-row @min-[22.5rem]:items-center">
          <div className="flex flex-1 justify-center">
            <BudgetsChart budgets={budgets} />
          </div>

          <ul className="grid grid-cols-2 gap-s200 @min-[22.5rem]:grid-cols-1">
            {budgets.slice(0, 4).map((budget) => (
              <ColorItem
                key={budget._id}
                label={budget.category}
                value={formatCurrency(budget.maximum)}
                color={budget.theme}
              />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
