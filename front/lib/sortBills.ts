import type { Bill } from "@/types/recurringBills";

export const sortBills = (bills: Bill[], sort: string) => {
  const sorted = [...bills];

  if (sort === "-date") sorted.sort((a, b) => a.day - b.day);
  if (sort === "date") sorted.sort((a, b) => b.day - a.day);
  if (sort === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));
  if (sort === "-name") sorted.sort((a, b) => b.name.localeCompare(a.name));
  if (sort === "-amount") sorted.sort((a, b) => b.amount - a.amount);
  if (sort === "amount") sorted.sort((a, b) => a.amount - b.amount);

  return sorted;
};
