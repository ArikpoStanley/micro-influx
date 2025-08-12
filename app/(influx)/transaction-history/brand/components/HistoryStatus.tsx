import React from "react";

import { doubleCheckMarkIcon, doubleCheckMarkIconGreen, EscrowStatusIcon } from "@/helpers/svgs";
import { BrandTransactionStatusesProps } from "@/types";

export default function BrandStatus({
  status,
}: {
  status: BrandTransactionStatusesProps;
}) {
  return (
    <div
      className={`flex w-fit items-center justify-between gap-2 rounded-lg px-3 py-2 text-center text-[13px] font-medium minDesktop:text-[16px] ${status?.styles}`}
    >
      {status?.title.toLowerCase() === "paid out" && doubleCheckMarkIconGreen()}
      {status?.title.toLowerCase() === "completed" && doubleCheckMarkIcon()}
      {status?.title === "In Excrow" && EscrowStatusIcon()}
      <p>{status?.title}</p>
    </div>
    
  );
}
