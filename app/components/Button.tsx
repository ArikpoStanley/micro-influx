import React from "react";

interface ButttonProps {
  label: string;
  type?: string;
  onClick?: () => void;
}

export const Button = ({ label, onClick, type = "fill" }: ButttonProps) => {
  const typeCss = {
    fill: "bg-primary text-white",
    outline: "bg-transparent text-primary border-[1px] border-primary",
    white: "bg-white text-primary border-[1px] border-primary",
    link: "text-blueNormal",
  };

  const buttonCss = `
  w-full flex justify-center gap-x-[10px] items-center px-[10px] text-xs py-[10px] rounded-lg font-normal
  ${typeCss[type as keyof typeof typeCss] ?? ""}
  `;
  return (
    <button type="button" className={`${buttonCss}`} onClick={onClick}>
      {label}
    </button>
  );
};
