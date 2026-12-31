"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import axios from "axios";
import { signIn } from "next-auth/react";
import PasswordField from "@/components/ui/PasswordField";
import PrimaryButton from "@/components/ui/PrimaryButton";
import TextField from "@/components/ui/TextField";
import useError, { getErrorMessage } from "@/lib/error";
import useLoading from "@/lib/loading";
import {
  resetPasswordSchema,
  type ResetPasswordValues,
} from "@/lib/validation";

const API = process.env.NEXT_PUBLIC_API_URL;

export default function ResetPasswordForm({ email }: { email: string }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(resetPasswordSchema),
    defaultValues: { otpCode: "", newPassword: "" },
  });

  const { error, setError } = useError();
  const { loading, setLoading } = useLoading();

  const onSubmit = async ({ otpCode, newPassword }: ResetPasswordValues) => {
    setError("");
    setLoading(true);

    try {
      await axios.patch(`${API}/users/reset-password`, {
        email,
        otpCode,
        newPassword,
      });

      await signIn("credentials", {
        email,
        password: newPassword,
        callbackUrl: "/",
      });
    } catch (err) {
      setError(getErrorMessage(err));
      setLoading(false);
    }
  };

  return (
    <form
      className="flex flex-col gap-s400"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
    >
      <p className="break-words text-grey-500">
        We sent a 6-digit code to{" "}
        <span className="text-preset-4-bold text-grey-900">{email}</span>. It
        expires in 10 minutes.
      </p>

      <div className="flex flex-col gap-s200">
        <TextField
          id="otpCode"
          label="Code"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={6}
          error={errors.otpCode?.message}
          {...register("otpCode")}
        />
        <PasswordField
          id="newPassword"
          label="New Password"
          autoComplete="new-password"
          error={errors.newPassword?.message}
          {...register("newPassword")}
          helperText="Passwords must be at least 8 characters"
        />
      </div>

      {error && (
        <p role="alert" className="text-center text-red">
          {error}
        </p>
      )}

      <PrimaryButton type="submit" disabled={loading}>
        {loading ? "Saving..." : "Reset Password"}
      </PrimaryButton>

      <p className="flex flex-wrap justify-center gap-s100 text-grey-500">
        Didn&apos;t get a code?
        <Link
          href="/forgot-password"
          className="text-preset-4-bold text-grey-900 underline-offset-2 hover:underline"
        >
          Send Again
        </Link>
      </p>
    </form>
  );
}
