import type { ComponentProps } from "react";

type PrimaryButtonProps = ComponentProps<"button"> & {
  variant?: "primary" | "secondary" | "destroy";
};

const variants = {
  primary: "px-s200 bg-grey-900 text-white hover:bg-grey-500 disabled:bg-grey-500",
  secondary:
    "px-s100 bg-beige-100 text-grey-900 hover:bg-white hover:inset-ring hover:inset-ring-beige-500",
  destroy: "px-s200 bg-red text-white hover:bg-red/80 disabled:bg-red/80",
};

const PrimaryButton = ({
  variant = "primary",
  children,
  ...props
}: PrimaryButtonProps) => {
  return (
    <button
      className={`w-full rounded-control py-s200 text-preset-4-bold transition-colors disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-grey-900 ${variants[variant]}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default PrimaryButton;
