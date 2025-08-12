import React from "react";

import { doubleCheckMarkIcon, InProgressIcon } from "@/helpers/svgs";
import { CampaignStatusProps } from "@/types";

export default function EarningsStatus({
  status,
}: {
  status: CampaignStatusProps;
}) {
  return (
    <div
      className={`flex w-fit items-center justify-between gap-1 rounded-[4px] px-2 py-1 text-center text-[13px] font-medium minDesktop:text-[16px] ${status.styles}`}
    >
      {status.title.toLowerCase() === "completed" && doubleCheckMarkIcon()}
      {status.title.toLowerCase() === "processing" && InProgressIcon()}
      <p className="lg:text-[16px] text-[10px]">{status.title}</p>
    </div>
  );
}
