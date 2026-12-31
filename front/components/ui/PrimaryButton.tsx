import type { ComponentProps } from "react";

const PrimaryButton = ({ children, ...props }: ComponentProps<"button">) => {
  return (
    <button
      className="w-full rounded-control bg-grey-900 p-s200 text-preset-4-bold text-white transition-colors hover:bg-grey-500 disabled:cursor-not-allowed disabled:bg-grey-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-grey-900"
      {...props}
    >
      {children}
    </button>
  );
};

export default PrimaryButton;
