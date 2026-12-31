import { formatCurrency } from "@/lib/format";
import type { BillsSummary } from "@/types/overview";

export default function BillsSummaryCard({
  summary,
}: {
  summary: BillsSummary;
}) {
  const rows = [
    { label: "Paid Bills", group: summary.paid },
    { label: "Total Upcoming", group: summary.upcoming },
    { label: "Due Soon", group: summary.dueSoon, isRed: true },
  ];

  return (
    <section className="flex flex-col gap-s250 rounded-card bg-white p-s250">
      <h2 className="text-preset-3">Summary</h2>

      <dl className="divide-y divide-grey-500/15">
        {rows.map(({ label, group, isRed }) => (
          <div
            key={label}
            className={`flex justify-between gap-s150 py-s200 text-preset-5 first:pt-0 last:pb-0 ${isRed ? "text-red" : ""}`}
          >
            <dt className={isRed ? "" : "text-grey-500"}>{label}</dt>
            <dd className="text-preset-5-bold">
              {group.count} ({formatCurrency(group.total)})
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
