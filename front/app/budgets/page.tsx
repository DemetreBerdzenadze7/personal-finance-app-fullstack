import type { Metadata } from "next";
import AddBudgetButton from "@/components/budgets/AddBudgetButton";
import BudgetsContent from "@/components/budgets/BudgetsContent";
import AppLayout from "@/components/layout/AppLayout";
import { getServerSession } from "next-auth";
import { option } from "../api/auth/[...nextauth]/option";
import { redirect } from "next/navigation";
import axios from "axios";
import { cache, Suspense } from "react";
import { io } from "next/cache";
import type { BudgetDetails } from "@/types/budgets";

export const metadata: Metadata = { title: "Budgets" };

const API = process.env.API_URL;

const fetchBudgets = cache(async () => {
  await io();

  const session = await getServerSession(option);

  if (!session) redirect("/sign-in");

  const response = await axios.get(`${API}/budget`, {
    headers: { Authorization: `Bearer ${session.accessToken}` },
  });

  const data: BudgetDetails[] = response.data;

  return data;
});

async function GetBudgets() {
  const budgets = await fetchBudgets();

  return <BudgetsContent budgets={budgets} />;
}

async function AddBudgetAction() {
  const budgets = await fetchBudgets();
  const usedThemes = budgets.map((budget) => budget.theme);

  return <AddBudgetButton usedThemes={usedThemes} />;
}

export default function BudgetsPage() {
  return (
    <AppLayout
      title="Budgets"
      action={
        <Suspense>
          <AddBudgetAction />
        </Suspense>
      }
    >
      <Suspense>
        <GetBudgets />
      </Suspense>
    </AppLayout>
  );
}
