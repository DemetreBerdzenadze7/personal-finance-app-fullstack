"use client";

import { useEffect, useRef } from "react";
import SearchField from "@/components/ui/SearchField";
import Select from "@/components/ui/Select";
import { categoryOptions, sortOptions } from "@/lib/transactionOptions";
import useUrlParams from "@/lib/urlParams";

export default function TransactionsFilters() {
  const { searchParams, setParam } = useUrlParams();
  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  const search = searchParams.get("search") || "";

  const handleSearch = (value: string) => {
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setParam("search", value.trim()), 400);
  };

  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  useEffect(() => {
    const input = inputRef.current;

    if (input && input !== document.activeElement) input.value = search;
  }, [search]);

  return (
    <div className="flex items-center justify-between gap-s300">
      <SearchField
        label="Search transaction"
        ref={inputRef}
        defaultValue={search}
        onChange={(e) => handleSearch(e.target.value)}
      />

      <div className="flex shrink-0 items-center gap-s300">
        <Select
          label="Sort by"
          icon="/images/icon-sort-mobile.svg"
          options={sortOptions}
          value={searchParams.get("sort") || "-date"}
          size="sm"
          onChange={(value) => setParam("sort", value)}
        />
        <Select
          label="Category"
          icon="/images/icon-filter-mobile.svg"
          options={categoryOptions}
          value={searchParams.get("category") || ""}
          size="lg"
          onChange={(value) => setParam("category", value)}
        />
      </div>
    </div>
  );
}
