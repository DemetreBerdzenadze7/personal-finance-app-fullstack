"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import axios from "axios";
import ColorItem from "@/components/ui/ColorItem";
import DeleteModal from "@/components/ui/DeleteModal";
import OptionsMenu from "@/components/ui/OptionsMenu";
import useError, { getErrorMessage } from "@/lib/error";
import { formatCurrency } from "@/lib/format";
import useLoading from "@/lib/loading";
import type { BudgetDetails } from "@/types/budgets";
import BudgetFormModal from "./BudgetFormModal";
import LatestSpending from "./LatestSpending";

const API = process.env.NEXT_PUBLIC_API_URL;

interface BudgetCardProps {
  budget: BudgetDetails;
  usedThemes: string[];
}

export default function BudgetCard({ budget, usedThemes }: BudgetCardProps) {
  const router = useRouter();
  const { data: session } = useSession();
  const { error, setError } = useError();
  const { loading, setLoading } = useLoading();
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const { category, maximum, theme, spent, latestTransactions } = budget;

  const percent = Math.min((spent / maximum) * 100, 100);
  const remaining = Math.max(maximum - spent, 0);

  const handleDelete = async () => {
    setError("");
    setLoading(true);

    try {
      await axios.delete(`${API}/budget/${budget._id}`, {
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
    <section className="flex flex-col gap-s250 rounded-card bg-white px-s250 py-s300 tablet:p-s400">
      <div className="flex items-center justify-between gap-s250">
        <div className="flex min-w-0 items-center gap-s200">
          <span
            aria-hidden="true"
            className="size-s200 shrink-0 rounded-full"
            style={{ backgroundColor: theme }}
          />
          <h2 className="truncate text-preset-2">{category}</h2>
        </div>
        <OptionsMenu
          name="Budget"
          onEdit={() => setIsEditOpen(true)}
          onDelete={() => {
            setError("");
            setIsDeleteOpen(true);
          }}
        />
      </div>

      <div className="flex flex-col gap-s200">
        <p className="text-grey-500">Maximum of {formatCurrency(maximum)}</p>

        <div className="h-s400 rounded-sm bg-beige-100 p-s50">
          <div
            className="h-full rounded-sm"
            style={{ width: `${percent}%`, backgroundColor: theme }}
          />
        </div>

        <ul className="grid grid-cols-2 gap-s200">
          <ColorItem
            label="Spent"
            value={formatCurrency(spent)}
            color={theme}
          />
          <ColorItem
            label="Remaining"
            value={formatCurrency(remaining)}
            color="var(--color-beige-100)"
          />
        </ul>
      </div>

      <LatestSpending category={category} transactions={latestTransactions} />

      {isEditOpen && (
        <BudgetFormModal
          budget={budget}
          usedThemes={usedThemes}
          onClose={() => setIsEditOpen(false)}
        />
      )}

      {isDeleteOpen && (
        <DeleteModal
          name={category}
          type="budget"
          loading={loading}
          error={error}
          onConfirm={handleDelete}
          onClose={() => setIsDeleteOpen(false)}
        />
      )}
    </section>
  );
}
