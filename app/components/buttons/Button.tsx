"use client";

import React, { ButtonHTMLAttributes } from "react";

import { cn } from "@/helpers/utility";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  className?: string;
  children: React.ReactNode;
  variant?: "blue" | "white" | "pink" | "disabled";
};

function Button({
  children,
  className,
  variant = "blue",
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      className={cn(
        "w-full rounded-[8px] px-6 py-3 text-base font-medium text-white transition duration-200 ease-in",
        {
          "bg-blueDarker hover:bg-navyBlueNormal": variant === "blue",
          "border border-blueDarker bg-white text-blueDarker hover:bg-whiteDark":
            variant === "white",
          "rounded-[32px] bg-pinkNormal hover:bg-pinkDark": variant === "pink",
          "bg-whiteDark hover:cursor-not-allowed": variant === "disabled",
        },
        className
      )}
    >
      {children}
    </button>
  );
}

export default Button;
