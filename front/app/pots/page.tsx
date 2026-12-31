import type { Metadata } from "next";
import AppLayout from "@/components/layout/AppLayout";
import AddPotButton from "@/components/pots/AddPotButton";
import PotsContent from "@/components/pots/PotsContent";
import { option } from "../api/auth/[...nextauth]/option";
import type { Pot } from "@/types/overview";
import { getServerSession } from "next-auth";
import { io } from "next/cache";
import { redirect } from "next/navigation";
import axios from "axios";
import { Suspense } from "react";

const API = process.env.API_URL;

export const metadata: Metadata = { title: "Pots" };

async function GetPots() {
  await io();

  const session = await getServerSession(option);

  if (!session) redirect("/sign-in");

  const response = await axios.get(`${API}/pots`, {
    headers: { Authorization: `Bearer ${session.accessToken}` },
  });

  const data: Pot[] = response.data;
  const usedThemes = data.map((pot) => pot.theme);

  return (
    <AppLayout
      title="Pots"
      action={<AddPotButton usedThemes={usedThemes} />}
    >
      <PotsContent pots={data} />
    </AppLayout>
  );
}

export default function PotsPage() {
  return (
    <Suspense>
      <GetPots />
    </Suspense>
  );
}
