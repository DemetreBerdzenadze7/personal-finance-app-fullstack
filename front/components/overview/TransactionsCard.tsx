import Image from "next/image";
import CardHeader from "@/components/ui/CardHeader";
import { formatDate, formatSignedCurrency } from "@/lib/format";
import type { Transaction } from "@/types/overview";

interface TransactionsCardProps {
  transactions: Transaction[];
}

export default function TransactionsCard({
  transactions,
}: TransactionsCardProps) {
  return (
    <section className="flex flex-col gap-s400 rounded-card bg-white px-s250 py-s300 tablet:p-s400">
      <CardHeader
        title="Transactions"
        linkText="View All"
        href="/transactions"
      />

      <ul className="divide-y divide-grey-100">
        {transactions.map(({ _id, name, avatar, amount, date }) => (
          <li
            key={_id}
            className="flex items-center justify-between gap-s200 py-s250 first:pt-0 last:pb-0"
          >
            <div className="flex min-w-0 items-center gap-s200">
              <Image
                src={avatar.replace("./", "/")}
                alt=""
                width={40}
                height={40}
                className="size-s400 shrink-0 rounded-full tablet:size-s500"
              />
              <p className="truncate text-preset-4-bold">{name}</p>
            </div>

            <div className="flex shrink-0 flex-col items-end gap-s100">
              <p
                className={`text-preset-4-bold ${amount > 0 ? "text-green" : ""}`}
              >
                {formatSignedCurrency(amount)}
              </p>
              <time dateTime={date} className="text-preset-5 text-grey-500">
                {formatDate(date)}
              </time>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
