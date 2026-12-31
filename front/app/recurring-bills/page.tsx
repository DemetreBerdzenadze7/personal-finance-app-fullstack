import type { Metadata } from "next";
import AppLayout from "@/components/layout/AppLayout";
import RecurringBillsContent from "@/components/recurring-bills/RecurringBillsContent";
import { option } from "../api/auth/[...nextauth]/option";
import type { RecurringBills } from "@/types/recurringBills";
import { getServerSession } from "next-auth";
import { io } from "next/cache";
import { redirect } from "next/navigation";
import axios from "axios";
import { Suspense } from "react";

const API = process.env.API_URL;

export const metadata: Metadata = { title: "Recurring Bills" };

async function GetRecurringBills() {
  await io();

  const session = await getServerSession(option);

  if (!session) redirect("/sign-in");

  const response = await axios.get(`${API}/recurring-bills`, {
    headers: { Authorization: `Bearer ${session.accessToken}` },
  });

  const data: RecurringBills = response.data;

  return <RecurringBillsContent data={data} />;
}

export default function RecurringBillsPage() {
  return (
    <AppLayout title="Recurring Bills">
      <Suspense>
        <GetRecurringBills />
      </Suspense>
    </AppLayout>
  );
}
