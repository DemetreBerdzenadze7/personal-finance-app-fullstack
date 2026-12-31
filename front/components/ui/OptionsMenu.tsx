"use client";

import { useState } from "react";
import Icon from "./Icon";

interface OptionsMenuProps {
  name: string;
  onEdit?: () => void;
  onDelete?: () => void;
}

export default function OptionsMenu({
  name,
  onEdit,
  onDelete,
}: OptionsMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleEdit = () => {
    setIsOpen(false);
    onEdit?.();
  };

  const handleDelete = () => {
    setIsOpen(false);
    onDelete?.();
  };

  return (
    <div className="relative shrink-0">
      <button
        type="button"
        aria-label={`${name} options`}
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-s300 items-center text-grey-300 transition-colors hover:text-grey-500"
      >
        <Icon src="/images/icon-ellipsis.svg" size="size-s200" />
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-10"
          onClick={() => setIsOpen(false)}
        />
      )}

      {isOpen && (
        <div className="absolute top-full right-0 z-20 mt-s100 divide-y divide-grey-100 rounded-control bg-white px-s250 py-s150 whitespace-nowrap shadow-dropdown">
          <button
            type="button"
            onClick={handleEdit}
            className="block w-full pb-s150 text-left transition-colors hover:text-grey-500"
          >
            Edit {name}
          </button>
          <button
            type="button"
            onClick={handleDelete}
            className="block w-full pt-s150 text-left text-red transition-colors hover:text-red/80"
          >
            Delete {name}
          </button>
        </div>
      )}
    </div>
  );
}
