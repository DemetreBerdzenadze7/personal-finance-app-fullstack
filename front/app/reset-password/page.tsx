import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import AuthLayout from "@/components/auth/AuthLayout";
import ResetPasswordForm from "@/components/auth/ResetPasswordForm";

export const metadata: Metadata = { title: "Reset Password" };

interface ResetPasswordProps {
  searchParams: Promise<{ email?: string }>;
}

async function GetResetForm({ searchParams }: ResetPasswordProps) {
  const { email } = await searchParams;

  if (!email) redirect("/forgot-password");

  return <ResetPasswordForm email={email} />;
}

export default function ResetPasswordPage({
  searchParams,
}: ResetPasswordProps) {
  return (
    <AuthLayout title="Reset Password">
      <Suspense>
        <GetResetForm searchParams={searchParams} />
      </Suspense>
    </AuthLayout>
  );
}
