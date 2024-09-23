import React, { ReactNode } from "react";

interface OpenMessageButtonProps {
  children: ReactNode;
}

export function OpenMessageButton({ children }: OpenMessageButtonProps) {
  return (
    <div className="flex w-[] items-center justify-center rounded-lg border border-white bg-primary px-6 py-3 text-white minDesktop:h-[34px] minDesktop:w-[134px] minDesktop:text-nowrap">
      {children}
    </div>
  );
}
type Props = {
  text: string;
  userType?: "brand" | "influencer";
  onClick: () => void;
};

export default function SquareButton(props: Props) {
  return (
    <button
      onClick={props.onClick}
      className={`flex w-full items-center justify-center rounded-lg bg-primary font-medium minDesktop:text-white ${props.userType === "brand" ? "border border-white bg-white px-4 py-1 text-primary minDesktop:bg-primary minDesktop:text-white" : "px-6 py-3"}`}
    >
      {props.text}
    </button>
  );
}
