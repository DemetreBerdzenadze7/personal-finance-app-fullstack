"use client";

import { useState } from "react";
import PrimaryButton from "@/components/ui/PrimaryButton";
import BudgetFormModal from "./BudgetFormModal";

interface AddBudgetButtonProps {
  usedThemes: string[];
}

export default function AddBudgetButton({ usedThemes }: AddBudgetButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="shrink-0">
      <PrimaryButton type="button" onClick={() => setIsOpen(true)}>
        + Add New Budget
      </PrimaryButton>

      {isOpen && (
        <BudgetFormModal
          usedThemes={usedThemes}
          onClose={() => setIsOpen(false)}
        />
      )}
    </div>
  );
}
