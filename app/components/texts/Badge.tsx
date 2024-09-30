import React from "react";

import { IoMdClose } from "react-icons/io";

import { cn } from "@/helpers/utility";

type BadgeProps = {
  className?: string;
  children: React.ReactNode;
  variant?: "blueLight" | "blueDarker" | "pinkLight" | "cyanLight";
  type?: "deselect";
  onCancel?: () => void;
  icon?: React.ReactNode;
};

function Badge({
  children,
  className,
  type,
  onCancel,
  icon,
  variant = "blueLight",
}: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center justify-start rounded-lg px-3 py-[6px] text-center text-base",
        {
          "bg-blueDarker text-white": variant === "blueDarker",
          "bg-blueLight text-blueDarker": variant === "blueLight",
          "bg-pinkLight text-error": variant === "pinkLight",
          "bg-cyanLight text-cyanNormal": variant === "cyanLight",
          "border border-blueDarker": type === "deselect",
        },
        className
      )}
    >
      {icon && icon}
      <div className="mx-2">{children}</div>
      {type === "deselect" && (
        <IoMdClose className="size-4 hover:cursor-pointer" onClick={onCancel} />
      )}
    </div>
  );
}

export default Badge;
