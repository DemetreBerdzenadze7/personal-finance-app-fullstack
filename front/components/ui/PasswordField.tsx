"use client";

import Image from "next/image";
import { useState, type ComponentProps } from "react";
import TextField from "./TextField";

type PasswordFieldProps = Omit<ComponentProps<typeof TextField>, "type" | "icon">;

const PasswordField = (props: PasswordFieldProps) => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <TextField
      {...props}
      type={isVisible ? "text" : "password"}
      icon={
        <button
          type="button"
          aria-label={isVisible ? "Hide password" : "Show password"}
          onClick={() => setIsVisible(!isVisible)}
          className="flex size-s200 shrink-0 items-center justify-center"
        >
          <Image
            src={
              isVisible
                ? "/images/icon-hide-password.svg"
                : "/images/icon-show-password.svg"
            }
            alt=""
            width={16}
            height={isVisible ? 12 : 10}
          />
        </button>
      }
    />
  );
};

export default PasswordField;
