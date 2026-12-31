"use client";

import { useState } from "react";
import PrimaryButton from "@/components/ui/PrimaryButton";
import PotFormModal from "./PotFormModal";

interface AddPotButtonProps {
  usedThemes: string[];
}

export default function AddPotButton({ usedThemes }: AddPotButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="shrink-0">
      <PrimaryButton type="button" onClick={() => setIsOpen(true)}>
        + Add New Pot
      </PrimaryButton>

      {isOpen && (
        <PotFormModal
          usedThemes={usedThemes}
          onClose={() => setIsOpen(false)}
        />
      )}
    </div>
  );
}
