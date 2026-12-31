import type { ComponentProps } from "react";

type PrimaryButtonProps = ComponentProps<"button"> & {
  variant?: "primary" | "destroy";
};

const variants = {
  primary: "bg-grey-900 hover:bg-grey-500 disabled:bg-grey-500",
  destroy: "bg-red hover:bg-red/80 disabled:bg-red/80",
};

const PrimaryButton = ({
  variant = "primary",
  children,
  ...props
}: PrimaryButtonProps) => {
  return (
    <button
      className={`w-full rounded-control p-s200 text-preset-4-bold text-white transition-colors disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-grey-900 ${variants[variant]}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default PrimaryButton;
