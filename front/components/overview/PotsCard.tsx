import Image from "next/image";
import CardHeader from "@/components/ui/CardHeader";
import ColorItem from "@/components/ui/ColorItem";
import { formatShortCurrency } from "@/lib/format";
import type { Overview } from "@/types/overview";

export default function PotsCard({ pots }: { pots: Overview["pots"] }) {
  return (
    <section className="flex flex-col gap-s250 rounded-card bg-white px-s250 py-s300 tablet:p-s400">
      <CardHeader title="Pots" linkText="See Details" href="/pots" />

      <div className="@container">
        <div className="flex flex-col gap-s250 @lg:flex-row @lg:items-center">
          <div className="flex items-center gap-s200 rounded-card bg-beige-100 px-s200 py-s250 @lg:flex-247">
            <span className="flex size-s500 shrink-0 items-center justify-center">
              <Image
                src="/images/icon-pot.svg"
                alt=""
                width={28}
                height={36}
              />
            </span>
            <div className="flex flex-col gap-2.75">
              <p className="text-grey-500">Total Saved</p>
              <p className="text-preset-1">
                {formatShortCurrency(pots.totalSaved)}
              </p>
            </div>
          </div>

          <ul className="grid grid-cols-2 gap-s200 @lg:flex-277">
            {pots.items.map((pot) => (
              <ColorItem
                key={pot._id}
                label={pot.name}
                value={formatShortCurrency(pot.total)}
                color={pot.theme}
              />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
