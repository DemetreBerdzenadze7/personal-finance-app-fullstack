"use client";

import Modal from "@/components/ui/Modal";
import PrimaryButton from "@/components/ui/PrimaryButton";
import TextField from "@/components/ui/TextField";
import type { Pot } from "@/types/overview";
import PotProgress from "./PotProgress";

interface PotMoneyModalProps {
  pot: Pot;
  type: "add" | "withdraw";
  onClose: () => void;
}

export default function PotMoneyModal({
  pot,
  type,
  onClose,
}: PotMoneyModalProps) {
  const isAdd = type === "add";

  return (
    <Modal
      title={isAdd ? `Add to ‘${pot.name}’` : `Withdraw from ‘${pot.name}’`}
      description={
        isAdd
          ? "Add money to your pot to keep it separate from your main balance. As soon as you add this money, it will be deducted from your current balance."
          : "Withdraw from your pot to put money back in your main balance. This will reduce the amount you have in this pot."
      }
      onClose={onClose}
    >
      <form className="flex flex-col gap-s250">
        <PotProgress
          label="New Amount"
          total={pot.total}
          target={pot.target}
          color="var(--color-grey-900)"
        />

        <TextField
          id="amount"
          label={isAdd ? "Amount to Add" : "Amount to Withdraw"}
          startText="$"
          inputMode="decimal"
          placeholder={isAdd ? "e.g. 400" : "e.g. 20"}
        />

        <PrimaryButton type="submit">
          {isAdd ? "Confirm Addition" : "Confirm Withdrawal"}
        </PrimaryButton>
      </form>
    </Modal>
  );
}
