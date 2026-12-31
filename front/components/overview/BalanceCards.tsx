import { formatCurrency } from "@/lib/format";
import type { Balance } from "@/types/overview";

export default function BalanceCards({ balance }: { balance: Balance }) {
  const cards = [
    { label: "Current Balance", amount: balance.current, isDark: true },
    { label: "Income", amount: balance.income, isDark: false },
    { label: "Expenses", amount: balance.expenses, isDark: false },
  ];

  return (
    <dl className="grid gap-s150 tablet:grid-cols-3 tablet:gap-s300">
      {cards.map(({ label, amount, isDark }) => (
        <div
          key={label}
          className={`flex min-w-0 flex-col gap-s150 rounded-card p-s250 tablet:p-s300 ${
            isDark ? "bg-grey-900 text-white" : "bg-white"
          }`}
        >
          <dt className={isDark ? "" : "text-grey-500"}>{label}</dt>
          <dd className="text-preset-1">{formatCurrency(amount)}</dd>
        </div>
      ))}
    </dl>
  );
}
