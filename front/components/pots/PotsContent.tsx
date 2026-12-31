import type { Pot } from "@/types/overview";
import PotCard from "./PotCard";

export default function PotsContent({ pots }: { pots: Pot[] }) {
  if (pots.length === 0) {
    return (
      <p className="rounded-card bg-white px-s250 py-s500 text-center text-grey-500">
        You don&apos;t have any pots yet.
      </p>
    );
  }

  const usedThemes = pots.map((pot) => pot.theme);

  return (
    <div className="grid gap-s300 wide:grid-cols-2">
      {pots.map((pot) => (
        <PotCard key={pot._id} pot={pot} usedThemes={usedThemes} />
      ))}
    </div>
  );
}
