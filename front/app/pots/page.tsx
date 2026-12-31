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
import { cache, Suspense } from "react";

const API = process.env.API_URL;

export const metadata: Metadata = { title: "Pots" };

const fetchPots = cache(async () => {
  await io();

  const session = await getServerSession(option);

  if (!session) redirect("/sign-in");

  const response = await axios.get(`${API}/pots`, {
    headers: { Authorization: `Bearer ${session.accessToken}` },
  });

  const data: Pot[] = response.data;

  return data;
});

async function GetPots() {
  const pots = await fetchPots();

  return <PotsContent pots={pots} />;
}

async function AddPotAction() {
  const pots = await fetchPots();
  const usedThemes = pots.map((pot) => pot.theme);

  return <AddPotButton usedThemes={usedThemes} />;
}

export default function PotsPage() {
  return (
    <AppLayout
      title="Pots"
      action={
        <Suspense>
          <AddPotAction />
        </Suspense>
      }
    >
      <Suspense>
        <GetPots />
      </Suspense>
    </AppLayout>
  );
}
