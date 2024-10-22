"use client";

import React, { ButtonHTMLAttributes } from "react";

import { cn } from "@/helpers/utility";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  className?: string;
  children: React.ReactNode;
  rightIcon?: React.ReactNode;
  leftIcon?: React.ReactNode;
  variant?: "blue" | "white" | "pink" | "disabled";
};

function Button({
  children,
  className,
  rightIcon,
  leftIcon,
  variant = "blue",
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      className={cn(
        "flex w-full items-center justify-center text-nowrap rounded-[8px] px-6 py-3 text-base font-medium text-white transition duration-200 ease-in",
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
      {leftIcon && <div className="mr-2">{leftIcon}</div>}
      {children}
      {rightIcon && <div className="ml-2">{rightIcon}</div>}
    </button>
  );
}

export default Button;
