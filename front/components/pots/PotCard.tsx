"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import axios from "axios";
import DeleteModal from "@/components/ui/DeleteModal";
import OptionsMenu from "@/components/ui/OptionsMenu";
import PrimaryButton from "@/components/ui/PrimaryButton";
import useError, { getErrorMessage } from "@/lib/error";
import useLoading from "@/lib/loading";
import type { Pot } from "@/types/overview";
import PotFormModal from "./PotFormModal";
import PotMoneyModal from "./PotMoneyModal";
import PotProgress from "./PotProgress";

const API = process.env.NEXT_PUBLIC_API_URL;

interface PotCardProps {
  pot: Pot;
  usedThemes: string[];
}

export default function PotCard({ pot, usedThemes }: PotCardProps) {
  const router = useRouter();
  const { data: session } = useSession();
  const { error, setError } = useError();
  const { loading, setLoading } = useLoading();
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isWithdrawOpen, setIsWithdrawOpen] = useState(false);

  const { name, total, target, theme } = pot;

  const handleDelete = async () => {
    setError("");
    setLoading(true);

    try {
      await axios.delete(`${API}/pots/${pot._id}`, {
        headers: { Authorization: `Bearer ${session?.accessToken}` },
      });

      router.refresh();
      setIsDeleteOpen(false);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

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
        <OptionsMenu
          name="Pot"
          onEdit={() => setIsEditOpen(true)}
          onDelete={() => {
            setError("");
            setIsDeleteOpen(true);
          }}
        />
      </div>

      <PotProgress
        label="Total Saved"
        total={total}
        target={target}
        color={theme}
      />

      <div className="flex gap-s200">
        <PrimaryButton
          type="button"
          variant="secondary"
          onClick={() => setIsAddOpen(true)}
        >
          + Add Money
        </PrimaryButton>
        <PrimaryButton
          type="button"
          variant="secondary"
          onClick={() => setIsWithdrawOpen(true)}
        >
          Withdraw
        </PrimaryButton>
      </div>

      {isEditOpen && (
        <PotFormModal
          pot={pot}
          usedThemes={usedThemes}
          onClose={() => setIsEditOpen(false)}
        />
      )}

      {isDeleteOpen && (
        <DeleteModal
          name={name}
          type="pot"
          loading={loading}
          error={error}
          onConfirm={handleDelete}
          onClose={() => setIsDeleteOpen(false)}
        />
      )}

      {isAddOpen && (
        <PotMoneyModal
          pot={pot}
          type="add"
          onClose={() => setIsAddOpen(false)}
        />
      )}

      {isWithdrawOpen && (
        <PotMoneyModal
          pot={pot}
          type="withdraw"
          onClose={() => setIsWithdrawOpen(false)}
        />
      )}
    </section>
  );
}
