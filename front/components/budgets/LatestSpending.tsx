import Image from "next/image";
import CardHeader from "@/components/ui/CardHeader";
import { formatDate, formatSignedCurrency } from "@/lib/format";
import type { Transaction } from "@/types/overview";

interface LatestSpendingProps {
  category: string;
  transactions: Transaction[];
}

export default function LatestSpending({
  category,
  transactions,
}: LatestSpendingProps) {
  return (
    <div className="flex flex-col gap-s250 rounded-card bg-beige-100 p-s200 tablet:p-s250">
      <CardHeader
        small
        title="Latest Spending"
        linkText="See All"
        href={`/transactions?category=${encodeURIComponent(category)}`}
      />

      {transactions.length === 0 && (
        <p className="text-preset-5 text-grey-500">No transactions yet.</p>
      )}

      <ul className="divide-y divide-grey-500/15">
        {transactions.map(({ _id, name, avatar, amount, date }) => (
          <li
            key={_id}
            className="flex items-center justify-between gap-s150 py-s150 first:pt-0 last:pb-0"
          >
            <div className="flex min-w-0 items-center gap-s200">
              <Image
                src={avatar.replace("./", "/")}
                alt=""
                width={32}
                height={32}
                className="hidden size-s400 shrink-0 rounded-full tablet:block"
              />
              <p className="truncate text-preset-5-bold">{name}</p>
            </div>

            <div className="flex shrink-0 flex-col items-end gap-s50 text-preset-5">
              <p
                className={`text-preset-5-bold ${amount > 0 ? "text-green" : ""}`}
              >
                {formatSignedCurrency(amount)}
              </p>
              <time dateTime={date} className="text-grey-500">
                {formatDate(date)}
              </time>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
