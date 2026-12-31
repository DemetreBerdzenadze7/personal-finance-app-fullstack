import CardHeader from "@/components/ui/CardHeader";
import { formatCurrency } from "@/lib/format";
import type { BillsSummary } from "@/types/overview";

export default function RecurringBillsCard({ bills }: { bills: BillsSummary }) {
  const rows = [
    { label: "Paid Bills", total: bills.paid.total, border: "border-green" },
    {
      label: "Total Upcoming",
      total: bills.upcoming.total,
      border: "border-yellow",
    },
    { label: "Due Soon", total: bills.dueSoon.total, border: "border-cyan" },
  ];

  return (
    <section className="flex flex-col gap-s400 rounded-card bg-white px-s250 py-s300 tablet:p-s400">
      <CardHeader
        title="Recurring Bills"
        linkText="See Details"
        href="/recurring-bills"
      />

      <dl className="flex flex-col gap-s150">
        {rows.map(({ label, total, border }) => (
          <div
            key={label}
            className={`flex items-center justify-between gap-s200 rounded-control border-l-4 bg-beige-100 py-s250 pr-s200 pl-s150 ${border}`}
          >
            <dt className="text-grey-500">{label}</dt>
            <dd className="text-preset-4-bold">{formatCurrency(total)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
