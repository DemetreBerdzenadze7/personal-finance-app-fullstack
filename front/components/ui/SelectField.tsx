"use client";

import { useState } from "react";
import Icon from "./Icon";

interface SelectFieldProps {
  id: string;
  label: string;
  options: {
    label: string;
    value: string;
    color?: string;
    disabled?: boolean;
  }[];
  value: string;
  error?: string;
  onChange?: (value: string) => void;
}

export default function SelectField({
  id,
  label,
  options,
  value,
  error,
  onChange,
}: SelectFieldProps) {
  const [isOpen, setIsOpen] = useState(false);

  const selected = options.find((option) => option.value === value);

  const handleSelect = (newValue: string) => {
    setIsOpen(false);
    onChange?.(newValue);
  };

  return (
    <div className="flex flex-col gap-s50">
      <label htmlFor={id} className="text-preset-5-bold text-grey-500">
        {label}
      </label>

      <div className="relative">
        <button
          id={id}
          type="button"
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
          className={`flex h-field w-full items-center gap-s150 rounded-control border bg-white px-s250 text-left transition-colors ${
            error
              ? "border-red"
              : "border-beige-500 hover:border-grey-500 aria-expanded:border-grey-900"
          }`}
        >
          {selected?.color && (
            <span
              className="size-s200 shrink-0 rounded-full"
              style={{ backgroundColor: selected.color }}
            />
          )}
          <span className="flex-1 truncate">{selected?.label}</span>
          <Icon
            src="/images/icon-caret-down.svg"
            size="size-s200"
            className={isOpen ? "rotate-180" : ""}
          />
        </button>

        {isOpen && (
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
        )}

        {isOpen && (
          <ul className="absolute inset-x-0 top-full z-20 mt-s200 max-h-dropdown divide-y divide-grey-100 overflow-y-auto rounded-control bg-white px-s250 py-s150 shadow-dropdown">
            {options.map((option) => (
              <li key={option.value} className="py-s150 first:pt-0 last:pb-0">
                <button
                  type="button"
                  disabled={option.disabled}
                  aria-current={option.value === value}
                  onClick={() => handleSelect(option.value)}
                  className="group flex w-full items-center gap-s150 text-left transition-colors hover:text-grey-500 disabled:cursor-not-allowed disabled:text-grey-500 aria-current:text-preset-4-bold"
                >
                  {option.color && (
                    <span
                      className="size-s200 shrink-0 rounded-full group-disabled:opacity-25"
                      style={{ backgroundColor: option.color }}
                    />
                  )}
                  <span className="flex-1">{option.label}</span>
                  {option.disabled && (
                    <span className="text-preset-5">Already used</span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {error && (
        <p className="text-right text-preset-5 text-red">{error}</p>
      )}
    </div>
  );
}
