"use client";

import { useState } from "react";
import Icon from "./Icon";

interface SelectProps {
  label: string;
  icon: string;
  options: { label: string; value: string }[];
  value: string;
  size: "sm" | "lg";
  onChange: (value: string) => void;
}

const buttonWidth = {
  sm: "tablet:w-select-sm",
  lg: "tablet:w-select-lg",
};

const listWidth = {
  sm: "w-select-sm",
  lg: "w-select-lg",
};

export default function Select({
  label,
  icon,
  options,
  value,
  size,
  onChange,
}: SelectProps) {
  const [isOpen, setIsOpen] = useState(false);

  const selected = options.find((option) => option.value === value);

  const handleSelect = (newValue: string) => {
    setIsOpen(false);
    onChange(newValue);
  };

  return (
    <div className="relative flex h-field shrink-0 items-center gap-s100">
      <span className="hidden text-grey-500 tablet:block">{label}</span>

      <button
        type="button"
        aria-label={`${label}: ${selected?.label}`}
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-s150 rounded-control transition-colors tablet:h-field tablet:border tablet:border-beige-500 tablet:bg-white tablet:px-s250 tablet:hover:border-grey-500 tablet:aria-expanded:border-grey-900 ${buttonWidth[size]}`}
      >
        <Icon src={icon} size="size-s250" className="tablet:hidden" />
        <span className="hidden flex-1 truncate text-left tablet:block">
          {selected?.label}
        </span>
        <Icon
          src="/images/icon-caret-down.svg"
          size="size-s200"
          className={`hidden tablet:block ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-10"
          onClick={() => setIsOpen(false)}
        />
      )}

      {isOpen && (
        <div
          className={`absolute top-full right-0 z-20 mt-s200 max-h-dropdown overflow-y-auto rounded-control bg-white px-s250 py-s150 shadow-dropdown ${listWidth[size]}`}
        >
          <p className="border-b border-grey-100 pb-s150 text-grey-500 tablet:hidden">
            {label}
          </p>

          <ul className="divide-y divide-grey-100">
            {options.map((option) => (
              <li
                key={option.value}
                className="py-s150 last:pb-0 tablet:first:pt-0"
              >
                <button
                  type="button"
                  aria-current={option.value === value}
                  onClick={() => handleSelect(option.value)}
                  className="block w-full text-left transition-colors hover:text-grey-500 aria-current:text-preset-4-bold"
                >
                  {option.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
