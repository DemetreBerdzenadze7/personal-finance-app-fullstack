"use client";

import SearchField from "@/components/ui/SearchField";
import Select from "@/components/ui/Select";
import { sortOptions } from "@/lib/transactionOptions";

interface BillsFiltersProps {
  search: string;
  sort: string;
  onSearchChange: (value: string) => void;
  onSortChange: (value: string) => void;
}

export default function BillsFilters({
  search,
  sort,
  onSearchChange,
  onSortChange,
}: BillsFiltersProps) {
  return (
    <div className="flex items-center justify-between gap-s300">
      <SearchField
        label="Search bills"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      <Select
        label="Sort by"
        icon="/images/icon-sort-mobile.svg"
        options={sortOptions}
        value={sort}
        size="sm"
        onChange={onSortChange}
      />
    </div>
  );
}
