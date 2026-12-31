import type { Metadata } from "next";
import AddBudgetButton from "@/components/budgets/AddBudgetButton";
import BudgetsContent from "@/components/budgets/BudgetsContent";
import AppLayout from "@/components/layout/AppLayout";
import { getServerSession } from "next-auth";
import { option } from "../api/auth/[...nextauth]/option";
import { redirect } from "next/navigation";
import axios from "axios";
import { Suspense } from "react";
import { io } from "next/cache";
import type { BudgetDetails } from "@/types/budgets";

export const metadata: Metadata = { title: "Budgets" };

const API = process.env.NEXT_PUBLIC_API_URL;

async function GetBudgets() {
  await io();
  const session = await getServerSession(option);

  if (!session) redirect("/sign-in");

  const response = await axios.get(`${API}/budget`, {
    headers: { Authorization: `Bearer ${session.accessToken}` },
  });

  const data: BudgetDetails[] = response.data;
  const usedThemes = data.map((budget) => budget.theme);

  return (
    <AppLayout
      title="Budgets"
      action={<AddBudgetButton usedThemes={usedThemes} />}
    >
      <BudgetsContent budgets={data} />
    </AppLayout>
  );
}

export default function BudgetsPage() {
  return (
    <Suspense>
      <GetBudgets />
    </Suspense>
  );
}
