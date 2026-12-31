"use client";

import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import axios from "axios";
import Modal from "@/components/ui/Modal";
import PrimaryButton from "@/components/ui/PrimaryButton";
import SelectField from "@/components/ui/SelectField";
import TextField from "@/components/ui/TextField";
import useError, { getErrorMessage } from "@/lib/error";
import useLoading from "@/lib/loading";
import { themes } from "@/lib/themes";
import { potSchema, type PotValues } from "@/lib/validation";
import type { Pot } from "@/types/overview";

const API = process.env.NEXT_PUBLIC_API_URL;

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
  const router = useRouter();
  const { data: session } = useSession();
  const { error, setError } = useError();
  const { loading, setLoading } = useLoading();

  const themeOptions = themes.map((theme) => ({
    ...theme,
    color: theme.value,
    disabled: usedThemes.includes(theme.value) && theme.value !== pot?.theme,
  }));

  const firstFreeTheme = themeOptions.find((theme) => !theme.disabled);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<PotValues>({
    resolver: yupResolver(potSchema),
    defaultValues: {
      name: pot?.name || "",
      target: pot?.target,
      theme: pot?.theme || firstFreeTheme?.value || "",
    },
  });

  const name = useWatch({ control, name: "name" });

  const onSubmit = async (values: PotValues) => {
    setError("");
    setLoading(true);

    const config = {
      headers: { Authorization: `Bearer ${session?.accessToken}` },
    };

    try {
      if (pot) {
        await axios.patch(`${API}/pots/${pot._id}`, values, config);
      } else {
        await axios.post(`${API}/pots`, values, config);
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
      title={pot ? "Edit Pot" : "Add New Pot"}
      description={
        pot
          ? "If your saving targets change, feel free to update your pots."
          : "Create a pot to set savings targets. These can help keep you on track as you save for special purchases."
      }
      onClose={onClose}
    >
      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-s250"
      >
        <div className="flex flex-col gap-s200">
          <TextField
            id="name"
            label="Pot Name"
            placeholder="e.g. Rainy Days"
            maxLength={30}
            helperText={`${30 - name.length} characters left`}
            error={errors.name?.message}
            {...register("name")}
          />
          <TextField
            id="target"
            label="Target"
            startText="$"
            inputMode="decimal"
            placeholder="e.g. 2000"
            error={errors.target?.message}
            {...register("target")}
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
          {loading ? "Saving..." : pot ? "Save Changes" : "Add Pot"}
        </PrimaryButton>
      </form>
    </Modal>
  );
}
