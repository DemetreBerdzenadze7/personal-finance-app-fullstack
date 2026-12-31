import type { ComponentProps } from "react";
import Icon from "./Icon";

type SearchFieldProps = ComponentProps<"input"> & {
  label: string;
};

export default function SearchField({ label, ...props }: SearchFieldProps) {
  return (
    <label className="flex h-field min-w-0 flex-1 items-center gap-s200 rounded-control border border-beige-500 bg-white px-s250 transition-colors focus-within:border-grey-900 hover:not-focus-within:border-grey-500 tablet:max-w-search">
      <span className="sr-only">{label}</span>
      <input
        type="text"
        placeholder={label}
        className="h-full min-w-0 flex-1 truncate bg-transparent text-preset-4 text-grey-900 outline-none placeholder:text-beige-500"
        {...props}
      />
      <Icon src="/images/icon-search.svg" size="size-s200" />
    </label>
  );
}
