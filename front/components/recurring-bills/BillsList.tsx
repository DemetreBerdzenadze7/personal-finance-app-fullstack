import Image from "next/image";
import Icon from "@/components/ui/Icon";
import { formatCurrency, formatOrdinal } from "@/lib/format";
import type { Bill } from "@/types/recurringBills";

const columns =
  "tablet:grid tablet:grid-cols-[340fr_120fr_100fr] tablet:gap-s400 wide:grid-cols-[319fr_120fr_100fr] wide:px-s200";

export default function BillsList({ bills }: { bills: Bill[] }) {
  if (bills.length === 0) {
    return (
      <p className="py-s500 text-center text-grey-500">No bills found.</p>
    );
  }

  return (
    <div className="flex flex-col gap-s300">
      <div
        className={`hidden items-center border-b border-grey-100 py-s150 text-preset-5 text-grey-500 ${columns}`}
      >
        <span>Bill Title</span>
        <span>Due Date</span>
        <span className="text-right">Amount</span>
      </div>

      <ul className="divide-y divide-grey-100">
        {bills.map(({ _id, name, avatar, amount, day, status }) => (
          <li
            key={_id}
            className={`flex flex-col gap-s100 py-s250 first:pt-0 last:pb-0 tablet:items-center ${columns}`}
          >
            <div className="flex min-w-0 items-center gap-s200">
              <Image
                src={avatar.replace("./", "/")}
                alt=""
                width={32}
                height={32}
                className="size-s400 shrink-0 rounded-full"
              />
              <p className="truncate text-preset-4-bold">{name}</p>
            </div>

            <div className="flex items-center justify-between gap-s400 tablet:contents">
              <p
                className={`flex min-w-0 items-center gap-s100 text-preset-5 whitespace-nowrap ${status === "paid" ? "text-green" : "text-grey-500"}`}
              >
                Monthly - {formatOrdinal(day)}
                {status === "paid" && (
                  <Icon src="/images/icon-bill-paid.svg" size="size-s200" />
                )}
                {status === "dueSoon" && (
                  <Icon
                    src="/images/icon-bill-due.svg"
                    size="size-s200"
                    className="text-red"
                  />
                )}
              </p>

              <p
                className={`text-right text-preset-4-bold ${status === "dueSoon" ? "text-red" : ""}`}
              >
                {formatCurrency(amount)}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
