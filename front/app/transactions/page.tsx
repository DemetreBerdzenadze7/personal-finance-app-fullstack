import type { Metadata } from "next";
import AppLayout from "@/components/layout/AppLayout";
import TransactionsContent from "@/components/transactions/TransactionsContent";
import { option } from "../api/auth/[...nextauth]/option";
import { getServerSession } from "next-auth";
import { io } from "next/cache";
import { redirect } from "next/navigation";
import axios from "axios";
import { Suspense } from "react";

const API = process.env.API_URL;

export const metadata: Metadata = { title: "Transactions" };

interface TransactionsProps {
  searchParams: Promise<{
    page?: string;
    sort?: string;
    category?: string;
    search?: string;
  }>;
}

async function GetTransactions({ searchParams }: TransactionsProps) {
  await io();

  const session = await getServerSession(option);

  if (!session) redirect("/sign-in");

  const { page, sort, category, search } = await searchParams;

  const response = await axios.get(`${API}/transactions`, {
    params: { page, sort, category, search },
    headers: { Authorization: `Bearer ${session.accessToken}` },
  });

  const data = response.data;

  return <TransactionsContent data={data} page={Number(page) || 1} />;
}

export default function TransactionsPage({ searchParams }: TransactionsProps) {
  return (
    <AppLayout title="Transactions">
      <Suspense>
        <GetTransactions searchParams={searchParams} />
      </Suspense>
    </AppLayout>
  );
}
