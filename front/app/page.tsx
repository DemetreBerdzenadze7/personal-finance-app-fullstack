import type { Metadata } from "next";
import AppLayout from "@/components/layout/AppLayout";
import OverviewContent from "@/components/overview/OverviewContent";
import { getServerSession } from "next-auth";
import { option } from "./api/auth/[...nextauth]/option";
import { io } from "next/cache";
import { redirect } from "next/navigation";
import axios from "axios";
import { Suspense } from "react";

const API = process.env.API_URL;

export const metadata: Metadata = { title: "Overview | Finance" };

async function GetOverview() {
  await io();

  const session = await getServerSession(option);

  if (!session) redirect("/sign-in");

  const response = await axios.get(`${API}/overview`, {
    headers: { Authorization: `Bearer ${session.accessToken}` },
  });

  const data = response.data;

  return (
    <AppLayout title="Overview">
      <OverviewContent overview={data} />
    </AppLayout>
  );
}

export default function OverviewPage() {
  return (
    <Suspense>
      <GetOverview />
    </Suspense>
  );
}
