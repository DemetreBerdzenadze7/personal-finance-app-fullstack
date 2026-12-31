"use client";

import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import axios from "axios";
import Modal from "@/components/ui/Modal";
import PrimaryButton from "@/components/ui/PrimaryButton";
import SelectField from "@/components/ui/SelectField";
import TextField from "@/components/ui/TextField";
import useError, { getErrorMessage } from "@/lib/error";
import useLoading from "@/lib/loading";
import { themes } from "@/lib/themes";
import { categoryOptions } from "@/lib/transactionOptions";
import { budgetSchema, type BudgetValues } from "@/lib/validation";
import type { BudgetDetails } from "@/types/budgets";

const API = process.env.NEXT_PUBLIC_API_URL;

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
  const router = useRouter();
  const { data: session } = useSession();
  const { error, setError } = useError();
  const { loading, setLoading } = useLoading();

  const categories = categoryOptions.filter((option) => option.value);

  const themeOptions = themes.map((theme) => ({
    ...theme,
    color: theme.value,
    disabled: usedThemes.includes(theme.value) && theme.value !== budget?.theme,
  }));

  const firstFreeTheme = themeOptions.find((theme) => !theme.disabled);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<BudgetValues>({
    resolver: yupResolver(budgetSchema),
    defaultValues: {
      category: budget?.category || "Entertainment",
      maximum: budget?.maximum,
      theme: budget?.theme || firstFreeTheme?.value || "",
    },
  });

  const onSubmit = async (values: BudgetValues) => {
    setError("");
    setLoading(true);

    const config = {
      headers: { Authorization: `Bearer ${session?.accessToken}` },
    };

    try {
      if (budget) {
        await axios.patch(`${API}/budget/${budget._id}`, values, config);
      } else {
        await axios.post(`${API}/budget`, values, config);
      }

      router.refresh();
      onClose();
    } catch (err) {
      setError(getErrorMessage(err));
      setLoading(false);
    }
  };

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
      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-s250"
      >
        <div className="flex flex-col gap-s200">
          <Controller
            name="category"
            control={control}
            render={({ field }) => (
              <SelectField
                id="category"
                label="Budget Category"
                options={categories}
                value={field.value}
                error={errors.category?.message}
                onChange={field.onChange}
              />
            )}
          />
          <TextField
            id="maximum"
            label="Maximum Spend"
            startText="$"
            inputMode="decimal"
            placeholder="e.g. 2000"
            error={errors.maximum?.message}
            {...register("maximum")}
          />
          <Controller
            name="theme"
            control={control}
            render={({ field }) => (
              <SelectField
                id="theme"
                label="Theme"
                options={themeOptions}
                value={field.value}
                error={errors.theme?.message}
                onChange={field.onChange}
              />
            )}
          />
        </div>

        {error && (
          <p role="alert" className="text-preset-5 text-red">
            {error}
          </p>
        )}

        <PrimaryButton type="submit" disabled={loading}>
          {loading ? "Saving..." : budget ? "Save Changes" : "Add Budget"}
        </PrimaryButton>
      </form>
    </Modal>
  );
}
