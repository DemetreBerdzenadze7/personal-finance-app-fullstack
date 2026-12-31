import type { Metadata } from "next";
import AppLayout from "@/components/layout/AppLayout";
import RecurringBillsContent from "@/components/recurring-bills/RecurringBillsContent";
import { mockRecurringBills } from "@/lib/mockRecurringBills";

export const metadata: Metadata = { title: "Recurring Bills" };

export default function RecurringBillsPage() {
  return (
    <AppLayout title="Recurring Bills">
      <RecurringBillsContent data={mockRecurringBills} />
    </AppLayout>
  );
}
