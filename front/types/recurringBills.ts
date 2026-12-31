import type { BillsSummary } from "./overview";

export interface Bill {
  _id: string;
  name: string;
  avatar: string;
  amount: number;
  day: number;
  status: "paid" | "dueSoon" | "upcoming";
}

export interface RecurringBills {
  bills: Bill[];
  summary: BillsSummary;
}
