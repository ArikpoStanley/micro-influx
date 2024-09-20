import React from "react";

import { doubleCheckMarkIcon } from "@/helpers/svgs";
import { CampaignStatusProps } from "@/types";

type StatusClassMap = {
  [key in statusVariant]: string;
};
const statusClassMap: StatusClassMap = {
  info: "bg-blueish text-[#0D98FE]",
  primary: "bg-blueish text-primary",
  success: "bg-[#EAF9F8] text-[#259D92]",
  danger: "bg-[#FFEBF0] text-[#FF2121]",
};

export enum statusVariant {
  info = "info",
  primary = "primary",
  success = "success",
  danger = "danger",
}

export default function EarningsStatus({
  title,
  variant,
}: {
  title: string;
  variant: statusVariant;
}) {
  return (
    <div
      className={`flex w-fit items-center justify-between gap-2 rounded-lg px-3 py-2 text-center text-[13px] font-medium minDesktop:text-[16px] ${statusClassMap[variant]}`}
    >
      {title.toLowerCase() === "completed" && doubleCheckMarkIcon()}
      <p>{title}</p>
    </div>
  );
}
