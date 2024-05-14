import React from "react";
interface TextFieldProps {
  placeholder?: string;
  type?: string;
}

export const TextField = ({ placeholder,type }: TextFieldProps) => {
  const typeCss = {
    full: "text-primary border-[1px] border-primary outline-none rounded-lg",
    transparent: "outline-none rounded-[5px] text-noir-800 bg-white",
  };

  return (
    <div>
      <input type="text" className={`${typeCss}`} />
    </div>
  );
};
