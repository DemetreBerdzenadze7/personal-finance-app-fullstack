import Pagination from "@/components/ui/Pagination";
import type { TransactionsResponse } from "@/types/transactions";
import TransactionsFilters from "./TransactionsFilters";
import TransactionsList from "./TransactionsList";

interface TransactionsContentProps {
  data: TransactionsResponse;
  page: number;
}

export default function TransactionsContent({
  data,
  page,
}: TransactionsContentProps) {
  return (
    <section className="flex flex-col gap-s300 rounded-card bg-white px-s250 py-s300 tablet:p-s400">
      <TransactionsFilters />
      <TransactionsList transactions={data.transactions} />
      <Pagination page={page} totalPages={data.totalPages} />
    </section>
  );
}
