"use client";

import Modal from "@/components/ui/Modal";
import PrimaryButton from "@/components/ui/PrimaryButton";
import SelectField from "@/components/ui/SelectField";
import TextField from "@/components/ui/TextField";
import { themes } from "@/lib/themes";
import type { Pot } from "@/types/overview";

interface PotFormModalProps {
  pot?: Pot;
  usedThemes: string[];
  onClose: () => void;
}

export default function PotFormModal({
  pot,
  usedThemes,
  onClose,
}: PotFormModalProps) {
  const themeOptions = themes.map((theme) => ({
    ...theme,
    color: theme.value,
    disabled: usedThemes.includes(theme.value) && theme.value !== pot?.theme,
  }));

  const firstFreeTheme = themeOptions.find((theme) => !theme.disabled);
  const nameLength = pot?.name.length || 0;

  return (
    <Modal
      title={pot ? "Edit Pot" : "Add New Pot"}
      description={
        pot
          ? "If your saving targets change, feel free to update your pots."
          : "Create a pot to set savings targets. These can help keep you on track as you save for special purchases."
      }
      onClose={onClose}
    >
      <form className="flex flex-col gap-s250">
        <div className="flex flex-col gap-s200">
          <TextField
            id="name"
            label="Pot Name"
            placeholder="e.g. Rainy Days"
            maxLength={30}
            helperText={`${30 - nameLength} characters left`}
            defaultValue={pot?.name}
          />
          <TextField
            id="target"
            label="Target"
            startText="$"
            inputMode="decimal"
            placeholder="e.g. 2000"
            defaultValue={pot?.target}
          />
          <SelectField
            id="theme"
            label="Theme"
            options={themeOptions}
            value={pot?.theme || firstFreeTheme?.value || ""}
          />
        </div>

        <PrimaryButton type="submit">
          {pot ? "Save Changes" : "Add Pot"}
        </PrimaryButton>
      </form>
    </Modal>
  );
}
