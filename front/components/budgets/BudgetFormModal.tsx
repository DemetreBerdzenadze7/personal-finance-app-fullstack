"use client";

import Modal from "@/components/ui/Modal";
import PrimaryButton from "@/components/ui/PrimaryButton";
import SelectField from "@/components/ui/SelectField";
import TextField from "@/components/ui/TextField";
import { themes } from "@/lib/themes";
import { categoryOptions } from "@/lib/transactionOptions";
import type { BudgetDetails } from "@/types/budgets";

interface BudgetFormModalProps {
  budget?: BudgetDetails;
  usedThemes: string[];
  onClose: () => void;
}

export default function BudgetFormModal({
  budget,
  usedThemes,
  onClose,
}: BudgetFormModalProps) {
  const categories = categoryOptions.filter((option) => option.value);

  const themeOptions = themes.map((theme) => ({
    ...theme,
    color: theme.value,
    disabled: usedThemes.includes(theme.value) && theme.value !== budget?.theme,
  }));

  const firstFreeTheme = themeOptions.find((theme) => !theme.disabled);

  return (
    <Modal
      title={budget ? "Edit Budget" : "Add New Budget"}
      description={
        budget
          ? "As your budgets change, feel free to update your spending limits."
          : "Choose a category to set a spending budget. These categories can help you monitor spending."
      }
      onClose={onClose}
    >
      <form className="flex flex-col gap-s250">
        <div className="flex flex-col gap-s200">
          <SelectField
            id="category"
            label="Budget Category"
            options={categories}
            value={budget?.category || "Entertainment"}
          />
          <TextField
            id="maximum"
            label="Maximum Spend"
            startText="$"
            inputMode="decimal"
            placeholder="e.g. 2000"
            defaultValue={budget?.maximum}
          />
          <SelectField
            id="theme"
            label="Theme"
            options={themeOptions}
            value={budget?.theme || firstFreeTheme?.value || ""}
          />
        </div>

        <PrimaryButton type="submit">
          {budget ? "Save Changes" : "Add Budget"}
        </PrimaryButton>
      </form>
    </Modal>
  );
}
