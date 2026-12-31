import type { RecurringBills } from "@/types/recurringBills";
import BillsFilters from "./BillsFilters";
import BillsList from "./BillsList";
import BillsSummaryCard from "./BillsSummaryCard";
import TotalBillsCard from "./TotalBillsCard";

export default function RecurringBillsContent({
  data,
}: {
  data: RecurringBills;
}) {
  return (
    <div className="grid gap-s300 wide:grid-cols-[337fr_699fr] wide:items-start">
      <div className="grid gap-s150 tablet:grid-cols-2 tablet:gap-s300 wide:grid-cols-1">
        <TotalBillsCard total={data.summary.total} />
        <BillsSummaryCard summary={data.summary} />
      </div>

      <section className="flex min-w-0 flex-col gap-s300 rounded-card bg-white px-s250 py-s300 tablet:p-s400">
        <BillsFilters />
        <BillsList bills={data.bills} />
      </section>
    </div>
  );
}
