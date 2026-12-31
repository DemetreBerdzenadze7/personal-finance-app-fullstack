"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { signIn } from "next-auth/react";
import PasswordField from "@/components/ui/PasswordField";
import PrimaryButton from "@/components/ui/PrimaryButton";
import TextField from "@/components/ui/TextField";
import useError from "@/lib/error";
import useLoading from "@/lib/loading";
import { signInSchema, type UserCredentials } from "@/lib/validation";

export default function SignInForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(signInSchema),
    defaultValues: { email: "", password: "" },
  });

  const { error, setError } = useError();
  const { loading, setLoading } = useLoading();
  const router = useRouter();

  const onSubmit = async (user: UserCredentials) => {
    setError("");
    setLoading(true);

    const response = await signIn("credentials", {
      email: user.email,
      password: user.password,
      redirect: false,
    });

    if (response?.error) {
      setError("Email or password is incorrect!");
      setLoading(false);
      return;
    }

    reset();
    setLoading(false);
    router.push("/");
  };

  return (
    <form
      className="flex flex-col gap-s400"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
    >
      <div className="flex flex-col gap-s200">
        <TextField
          id="email"
          type="email"
          label="Email"
          autoComplete="email"
          error={errors.email?.message}
          {...register("email")}
        />
        <PasswordField
          id="password"
          label="Password"
          autoComplete="current-password"
          error={errors.password?.message}
          {...register("password")}
        />
        <Link
          href="/forgot-password"
          className="self-end text-preset-5-bold text-grey-500 underline-offset-2 hover:text-grey-900 hover:underline"
        >
          Forgot password?
        </Link>
      </div>

      {error && (
        <p role="alert" className="text-center text-red">
          {error}
        </p>
      )}

      <PrimaryButton type="submit" disabled={loading}>
        {loading ? "Logging in..." : "Login"}
      </PrimaryButton>

      <p className="flex flex-wrap justify-center gap-s100 text-grey-500">
        Need to create an account?
        <Link
          href="/sign-up"
          className="text-preset-4-bold text-grey-900 underline-offset-2 hover:underline"
        >
          Sign Up
        </Link>
      </p>
    </form>
  );
}
