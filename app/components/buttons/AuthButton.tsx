import React from "react";

import { ButtonOptionProps } from "@/types";

type ButtonStyleOptions = {
  primary: string;
  outline: string;
  secondary: string;
};

const ButtonStyles: ButtonStyleOptions = {
  primary: "bg-primary",
  outline: "border border-white",
  secondary: "bg-secondary",
};

export default function AuthButton({
  options,
}: {
  options: ButtonOptionProps;
}) {
  return (
    <a
      href={options.path}
      className={`${ButtonStyles[options.type]} flex min-w-32 justify-center rounded-full py-3 text-white`}
    >
      {options.name}
    </a>
  );
}
