import React from "react";

import { cn } from "@/helpers/utility";

import ColoredDot, { GreenOrBlue } from "./ColoredDot";

export type CardDotPosition =
  | "top-left"
  | "top-right"
  | "bottom-left"
  | "bottom-right";
type DottedCardProps = {
  dotPosition?: CardDotPosition;
  dotColor?: GreenOrBlue;
  dotSize?: number;
  children: React.ReactNode;
  customClassName?: string;
};
const DottedCard = ({
  dotPosition = "top-left",
  dotColor = "green",
  dotSize = 15,
  children,
  customClassName = "",
  ...rest
}: DottedCardProps) => {
  let dotPositionStyle: {
    top?: string;
    left?: string;
    bottom?: string;
    right?: string;
  } = {};
  switch (dotPosition) {
    case "top-left":
      dotPositionStyle = { top: "-10px", left: "-10px" };
      break;
    case "top-right":
      dotPositionStyle = { top: "-10px", right: "-10px" };
      break;
    case "bottom-left":
      dotPositionStyle = { bottom: "-10px", left: "-10px" };
      break;
    case "bottom-right":
      dotPositionStyle = { bottom: "-10px", right: "-10px" };
      break;
    default:
      dotPositionStyle = { top: "-10px", left: "-10px" };
      break;
  }

  return (
    <div
      className={cn(
        "dotted-card relative gap-2 rounded bg-[#65E4F51A] p-3 font-sf text-primary",
        customClassName
      )}
      {...rest}
    >
      {children}
      <div className={`dot absolute ${dotPosition}`} style={dotPositionStyle}>
        <ColoredDot color={dotColor} size={dotSize} />
      </div>
    </div>
  );
};

export default DottedCard;
