"use client";

import React, { Fragment, InputHTMLAttributes, useState } from "react";

import { HiMiniLockClosed, HiMiniLockOpen } from "react-icons/hi2";

import { cn } from "@/helpers/utility";

type PasswordFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  labelClass?: string;
  inputClass?: string;
  hasError?: boolean;
  helperText?: string;
};

function PasswordField({
  inputClass,
  labelClass,
  helperText,
  label,
  hasError,
  ...props
}: PasswordFieldProps) {
  const [showPassword, setShowPassword] = useState(false);
  const toggleVisibility = () => {
    setShowPassword((prevState) => !prevState);
  };
  const handleBlur = () => {
    setShowPassword(false);
  };
  const renderIcon = () => {
    return (
      <div onClick={toggleVisibility} className="cursor-pointer">
        {showPassword ? <HiMiniLockOpen /> : <HiMiniLockClosed />}
      </div>
    );
    return null;
  };
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor=""
        className={cn("text-[16px] font-medium text-[#053559]", labelClass)}
      >
        {label}
      </label>
      <div className="relative w-full">
        <input
          type={showPassword ? "text" : "password"}
          onBlur={handleBlur}
          {...props}
          className={cn(
            "w-full rounded-[8px] border border-whiteDark px-3 py-3 text-blueDarker focus:border-blueDarker focus:outline-none focus:ring-[0.2px] focus:ring-blueDarker",
            {
              "border-error placeholder-pinkLight focus:border-error focus:ring-[0.2px] focus:ring-error":
                hasError,
            },
            inputClass
          )}
        />
        <div className={`absolute right-5 top-1/2 -translate-y-1/2 transform`}>
          {renderIcon()}
        </div>
      </div>

      {!!hasError && (
        <Fragment>
          <p className="text-sm text-error">{helperText}</p>
        </Fragment>
      )}
    </div>
  );
}

export default PasswordField;
