"use client";

import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useForm, useWatch } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import axios from "axios";
import Modal from "@/components/ui/Modal";
import PrimaryButton from "@/components/ui/PrimaryButton";
import TextField from "@/components/ui/TextField";
import useError, { getErrorMessage } from "@/lib/error";
import useLoading from "@/lib/loading";
import { moneySchema, type MoneyValues } from "@/lib/validation";
import type { Pot } from "@/types/overview";
import PotProgress from "./PotProgress";

const API = process.env.NEXT_PUBLIC_API_URL;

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
  const router = useRouter();
  const { data: session } = useSession();
  const { error, setError } = useError();
  const { loading, setLoading } = useLoading();

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<MoneyValues>({ resolver: yupResolver(moneySchema) });

  const isAdd = type === "add";
  const amount = Math.max(Number(useWatch({ control, name: "amount" })) || 0, 0);
  const change = isAdd ? amount : -Math.min(amount, pot.total);

  const onSubmit = async (values: MoneyValues) => {
    setError("");
    setLoading(true);

    try {
      await axios.patch(`${API}/pots/${pot._id}/${type}`, values, {
        headers: { Authorization: `Bearer ${session?.accessToken}` },
      });

      router.refresh();
      onClose();
    } catch (err) {
      setError(getErrorMessage(err));
      setLoading(false);
    }
  };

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
      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-s250"
      >
        <PotProgress
          label="New Amount"
          total={pot.total}
          target={pot.target}
          color="var(--color-grey-900)"
          change={change}
        />

        <TextField
          id="amount"
          label={isAdd ? "Amount to Add" : "Amount to Withdraw"}
          startText="$"
          inputMode="decimal"
          placeholder={isAdd ? "e.g. 400" : "e.g. 20"}
          autoComplete="off"
          error={errors.amount?.message}
          {...register("amount")}
        />

        {error && (
          <p role="alert" className="text-preset-5 text-red">
            {error}
          </p>
        )}

        <PrimaryButton type="submit" disabled={loading}>
          {loading ? "Saving..." : isAdd ? "Confirm Addition" : "Confirm Withdrawal"}
        </PrimaryButton>
      </form>
    </Modal>
  );
}
