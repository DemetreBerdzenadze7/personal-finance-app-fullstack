"use client";

import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import axios from "axios";
import { signIn } from "next-auth/react";
import PrimaryButton from "@/components/ui/PrimaryButton";
import TextField from "@/components/ui/TextField";
import useError, { getErrorMessage } from "@/lib/error";
import useLoading from "@/lib/loading";
import { emailRules, nameRules, newPasswordRules } from "@/lib/validation";

const API = process.env.NEXT_PUBLIC_API_URL;

interface NewUser {
  name: string;
  email: string;
  password: string;
}

export default function SignUpForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<NewUser>({
    defaultValues: { name: "", email: "", password: "" },
  });

  const { error, setError } = useError();
  const { loading, setLoading } = useLoading();

  const onSubmit = async (newUser: NewUser) => {
    setError("");
    setLoading(true);

    try {
      await axios.post(`${API}/users/sign-up`, newUser);

      await signIn("credentials", {
        email: newUser.email,
        password: newUser.password,
        callbackUrl: "/",
      });
    } catch (error) {
      setError(getErrorMessage(error));
      setLoading(false);
    }
  };

  return (
    <form
      className="flex flex-col gap-s400"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
    >
      <div className="flex flex-col gap-s200">
        <TextField
          id="name"
          label="Name"
          autoComplete="name"
          error={errors.name?.message}
          {...register("name", nameRules)}
        />
        <TextField
          id="email"
          type="email"
          label="Email"
          autoComplete="email"
          error={errors.email?.message}
          {...register("email", emailRules)}
        />
        <TextField
          id="password"
          type="password"
          label="Create Password"
          autoComplete="new-password"
          error={errors.password?.message}
          {...register("password", newPasswordRules)}
          helperText="Passwords must be at least 8 characters"
          icon={
            <button type="button" aria-label="Show password">
              <Image
                src="/images/icon-show-password.svg"
                alt=""
                width={16}
                height={10}
              />
            </button>
          }
        />
      </div>

      {error && (
        <p role="alert" className="text-center text-red">
          {error}
        </p>
      )}

      <PrimaryButton type="submit" disabled={loading}>
        {loading ? "Creating Account..." : "Create Account"}
      </PrimaryButton>

      <p className="flex flex-wrap justify-center gap-s100 text-grey-500">
        Already have an account?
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
