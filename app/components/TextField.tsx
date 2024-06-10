"use client"
import React, { useState } from "react";
import { HiMiniLockOpen,HiMiniLockClosed } from "react-icons/hi2";

interface TextFieldProps {
  placeholder?: string;
  type?: string;
  icon?: string;
  alignIcon?: "left" | "right";
  width?: number;
  height?: number;
}

export const TextField = ({
  placeholder,
  type,
  icon = "",
  alignIcon = "right",
  width,
  height
}: TextFieldProps) => {
  const [showPassword, setShowPassword] = useState(false);

  const toggleVisibility = () => {
    setShowPassword((prevState) => !prevState);
  };

  const renderIcon = (icon: string) => {
    if (icon === "eye") {
      return (
        <div onClick={toggleVisibility} className="cursor-pointer">
          {showPassword ? (
            <HiMiniLockOpen />
          ) : (
            <HiMiniLockClosed />
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="relative w-full">
      <input
        type={type === "password" && showPassword ? "text" : type}
        className="border-[1px] border-[#BFBFBF] rounded-lg w-full px-3 py-[18px] font-normal text-[16px]"
        placeholder={placeholder}
        width={width}
        height={height}
      />
      {icon && (
        <div
          className={`absolute top-1/2 transform -translate-y-1/2 ${
            alignIcon === "left" ? "left-[20px]" : "right-[20px]"
          }`}
        >
          {renderIcon(icon)}
        </div>
      )}
    </div>
  );
};
