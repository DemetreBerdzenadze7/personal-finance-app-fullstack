"use client";

import SearchField from "@/components/ui/SearchField";
import Select from "@/components/ui/Select";
import { sortOptions } from "@/lib/transactionOptions";

export default function BillsFilters() {
  return (
    <div className="flex items-center justify-between gap-s300">
      <SearchField label="Search bills" />

      <Select
        label="Sort by"
        icon="/images/icon-sort-mobile.svg"
        options={sortOptions}
        value="-date"
        size="sm"
        onChange={() => {}}
      />
    </div>
  );
}
