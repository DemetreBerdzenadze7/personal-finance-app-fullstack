"use client";

import { useState } from "react";
import { sortBills } from "@/lib/sortBills";
import type { RecurringBills } from "@/types/recurringBills";
import BillsFilters from "./BillsFilters";
import BillsList from "./BillsList";
import BillsSummaryCard from "./BillsSummaryCard";
import TotalBillsCard from "./TotalBillsCard";

export default function RecurringBillsContent({
  data,
}: {
  data: RecurringBills;
}) {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("-date");

  const filteredBills = data.bills.filter((bill) =>
    bill.name.toLowerCase().includes(search.trim().toLowerCase()),
  );

  const visibleBills = sortBills(filteredBills, sort);

  return (
    <div className="grid gap-s300 wide:grid-cols-[337fr_699fr] wide:items-start">
      <div className="grid gap-s150 tablet:grid-cols-2 tablet:gap-s300 wide:grid-cols-1">
        <TotalBillsCard total={data.summary.total} />
        <BillsSummaryCard summary={data.summary} />
      </div>

      <section className="flex min-w-0 flex-col gap-s300 rounded-card bg-white px-s250 py-s300 tablet:p-s400">
        <BillsFilters
          search={search}
          sort={sort}
          onSearchChange={setSearch}
          onSortChange={setSort}
        />
        <BillsList bills={visibleBills} />
      </section>
    </div>
  );
}
