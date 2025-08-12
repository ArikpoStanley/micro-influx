import React from "react";

interface ButtonProps {
  label: string;
  type: "fill" | "outline";
  onClick: () => void;
}

export default function FormSubmitBtn(props: ButtonProps) {
  return (
    <button
      className={`${props.type === "fill" ? "border border-primary bg-primary text-white hover:bg-white hover:text-primary" : "border border-primary bg-white text-primary hover:bg-primary hover:text-white"} flex w-full items-center justify-center rounded-lg py-3 font-medium`}
      onClick={props.onClick}
    >
      {props.label}
    </button>
  );
}
