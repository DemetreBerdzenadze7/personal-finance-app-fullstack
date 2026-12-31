import type { Metadata } from "next";
import AuthLayout from "@/components/auth/AuthLayout";
import SignInForm from "@/components/auth/SignInForm";

export const metadata: Metadata = { title: "Login" };

export default function SignInPage() {
  return (
    <AuthLayout title="Login">
      <SignInForm />
    </AuthLayout>
  );
}
