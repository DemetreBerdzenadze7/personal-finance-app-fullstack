import type { Overview } from "@/types/overview";
import BalanceCards from "./BalanceCards";
import BudgetsCard from "./BudgetsCard";
import PotsCard from "./PotsCard";
import RecurringBillsCard from "./RecurringBillsCard";
import TransactionsCard from "./TransactionsCard";

export default function OverviewContent({ overview }: { overview: Overview }) {
  return (
    <>
      <BalanceCards balance={overview.balance} />

      <div className="grid gap-s300 wide:grid-cols-[608fr_428fr] wide:items-start">
        <div className="flex min-w-0 flex-col gap-s200 tablet:gap-s300">
          <PotsCard pots={overview.pots} />
          <TransactionsCard transactions={overview.transactions} />
        </div>
        <div className="flex min-w-0 flex-col gap-s200 tablet:gap-s300">
          <BudgetsCard budgets={overview.budgets} />
          <RecurringBillsCard bills={overview.recurringBills} />
        </div>
      </div>
    </>
  );
}
