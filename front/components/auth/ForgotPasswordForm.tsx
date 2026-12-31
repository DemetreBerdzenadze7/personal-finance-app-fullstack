"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import axios from "axios";
import PrimaryButton from "@/components/ui/PrimaryButton";
import TextField from "@/components/ui/TextField";
import useError, { getErrorMessage } from "@/lib/error";
import useLoading from "@/lib/loading";
import {
  forgotPasswordSchema,
  type ForgotPasswordValues,
} from "@/lib/validation";

const API = process.env.NEXT_PUBLIC_API_URL;

export default function ForgotPasswordForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  const { error, setError } = useError();
  const { loading, setLoading } = useLoading();
  const router = useRouter();

  const onSubmit = async ({ email }: ForgotPasswordValues) => {
    setError("");
    setLoading(true);

    try {
      await axios.post(`${API}/users/forgot-password`, { email });

      reset();
      router.push(`/reset-password?email=${encodeURIComponent(email)}`);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      className="flex flex-col gap-s400"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
    >
      <p className="text-grey-500">
        Enter your email and we will send you a 6-digit code to reset your
        password.
      </p>

      <TextField
        id="email"
        type="email"
        label="Email"
        autoComplete="email"
        error={errors.email?.message}
        {...register("email")}
      />

      {error && (
        <p role="alert" className="text-center text-red">
          {error}
        </p>
      )}

      <PrimaryButton type="submit" disabled={loading}>
        {loading ? "Sending..." : "Send Code"}
      </PrimaryButton>

      <p className="flex flex-wrap justify-center gap-s100 text-grey-500">
        Remember your password?
        <Link
          href="/sign-in"
          className="text-preset-4-bold text-grey-900 underline-offset-2 hover:underline"
        >
          Login
        </Link>
      </p>
    </form>
  );
}
