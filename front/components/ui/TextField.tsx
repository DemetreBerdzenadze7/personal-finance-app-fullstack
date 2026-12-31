import type { ComponentProps, ReactNode } from "react";

type TextFieldProps = ComponentProps<"input"> & {
  id: string;
  label: string;
  helperText?: string;
  error?: string;
  startText?: string;
  icon?: ReactNode;
};

const TextField = ({
  id,
  label,
  helperText,
  error,
  startText,
  icon,
  ...props
}: TextFieldProps) => {
  const message = error || helperText;

  return (
    <div className="flex flex-col gap-s50">
      <label htmlFor={id} className="text-preset-5-bold text-grey-500">
        {label}
      </label>

      <div
        className={`flex h-field items-center gap-s200 rounded-control border bg-white px-s250 transition-colors ${
          error
            ? "border-red"
            : "border-beige-500 focus-within:border-grey-900 hover:not-focus-within:border-grey-500"
        }`}
      >
        {startText && (
          <span className="-mr-s50 text-preset-4 text-beige-500">
            {startText}
          </span>
        )}
        <input
          id={id}
          aria-invalid={Boolean(error)}
          aria-describedby={message ? `${id}-message` : undefined}
          className="h-full min-w-0 flex-1 bg-transparent text-preset-4 text-grey-900 outline-none placeholder:text-beige-500"
          {...props}
        />
        {icon}
      </div>

      {message && (
        <p
          id={`${id}-message`}
          className={`text-right text-preset-5 ${error ? "text-red" : "text-grey-500"}`}
        >
          {message}
        </p>
      )}
    </div>
  );
};

export default TextField;
