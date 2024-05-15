"use client";
import React, { useState } from "react";

interface TextFieldProps {
  placeholder?: string;
  type?: string;
  icon?: string;
  alignIcon?: string;
}

export const TextField = ({
  placeholder,
  type,
  icon = "",
  alignIcon = "",
}: TextFieldProps) => {
  

  

  const typeCss = {
    full: "text-primary border-[1px] border-primary outline-none rounded-lg",
    transparent: "outline-none rounded-[5px] text-noir-800 bg-white",
  };

  return (
    <div>
      <input
        type="text"
        className=" border-[1px] border-[#BFBFBF] rounded-lg w-full py-[9px] px-[9px] font-normal text-xs"
        placeholder={placeholder}
      />
     
    </div>
  );
};
