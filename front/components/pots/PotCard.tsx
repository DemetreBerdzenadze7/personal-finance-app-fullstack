"use client";

import OptionsMenu from "@/components/ui/OptionsMenu";
import PrimaryButton from "@/components/ui/PrimaryButton";
import type { Pot } from "@/types/overview";
import PotProgress from "./PotProgress";

export default function PotCard({ pot }: { pot: Pot }) {
  const { name, total, target, theme } = pot;

  return (
    <section className="flex min-w-0 flex-col gap-s400 rounded-card bg-white px-s250 py-s300 tablet:p-s300">
      <div className="flex items-center justify-between gap-s250">
        <div className="flex min-w-0 items-center gap-s200">
          <span
            aria-hidden="true"
            className="size-s200 shrink-0 rounded-full"
            style={{ backgroundColor: theme }}
          />
          <h2 className="truncate text-preset-2">{name}</h2>
        </div>
        <OptionsMenu name="Pot" />
      </div>

      <PotProgress
        label="Total Saved"
        total={total}
        target={target}
        color={theme}
      />

      <div className="flex gap-s200">
        <PrimaryButton type="button" variant="secondary">
          + Add Money
        </PrimaryButton>
        <PrimaryButton type="button" variant="secondary">
          Withdraw
        </PrimaryButton>
      </div>
    </section>
  );
}
