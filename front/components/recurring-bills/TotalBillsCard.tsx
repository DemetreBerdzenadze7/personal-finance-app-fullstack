import Icon from "@/components/ui/Icon";
import { formatCurrency } from "@/lib/format";

export default function TotalBillsCard({ total }: { total: number }) {
  return (
    <section className="flex items-center gap-s250 rounded-card bg-grey-900 px-s250 py-s300 text-white tablet:flex-col tablet:items-start tablet:justify-end tablet:gap-s400 tablet:p-s300">
      <Icon src="/images/icon-recurring-bills.svg" size="size-s500" />

      <div className="flex min-w-0 flex-col gap-s150">
        <h2 className="text-preset-4">Total Bills</h2>
        <p className="text-preset-1">{formatCurrency(total)}</p>
      </div>
    </section>
  );
}
