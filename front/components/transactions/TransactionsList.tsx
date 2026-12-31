import Image from "next/image";
import { formatDate, formatSignedCurrency } from "@/lib/format";
import type { Transaction } from "@/types/overview";

const columns =
  "tablet:grid tablet:grid-cols-[272fr_80fr_88fr_88fr] tablet:gap-s400 wide:grid-cols-[428fr_120fr_120fr_200fr] wide:px-s200";

export default function TransactionsList({
  transactions,
}: {
  transactions: Transaction[];
}) {
  if (transactions.length === 0) {
    return (
      <p className="py-s500 text-center text-grey-500">
        No transactions found.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-s300">
      <div
        className={`hidden items-center border-b border-grey-100 py-s150 text-preset-5 text-grey-500 ${columns}`}
      >
        <span>Recipient / Sender</span>
        <span>Category</span>
        <span>Transaction Date</span>
        <span className="text-right">Amount</span>
      </div>

      <ul className="divide-y divide-grey-100">
        {transactions.map(({ _id, name, avatar, category, amount, date }) => (
          <li
            key={_id}
            className={`flex items-center justify-between gap-s100 py-s200 first:pt-0 last:pb-0 ${columns}`}
          >
            <div className="flex min-w-0 items-center gap-s150 tablet:gap-s200">
              <Image
                src={avatar.replace("./", "/")}
                alt=""
                width={40}
                height={40}
                className="size-s400 shrink-0 rounded-full tablet:size-s500"
              />
              <div className="flex min-w-0 flex-col gap-s50">
                <p className="truncate text-preset-4-bold">{name}</p>
                <p className="text-preset-5 text-grey-500 tablet:hidden">
                  {category}
                </p>
              </div>
            </div>

            <p className="hidden min-w-0 text-preset-5 whitespace-nowrap text-grey-500 tablet:block">
              {category}
            </p>

            <time
              dateTime={date}
              className="hidden min-w-0 text-preset-5 whitespace-nowrap text-grey-500 tablet:block"
            >
              {formatDate(date)}
            </time>

            <div className="flex min-w-0 shrink-0 flex-col items-end gap-s50">
              <p
                className={`text-preset-4-bold ${amount > 0 ? "text-green" : ""}`}
              >
                {formatSignedCurrency(amount)}
              </p>
              <time
                dateTime={date}
                className="text-preset-5 text-grey-500 tablet:hidden"
              >
                {formatDate(date)}
              </time>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
