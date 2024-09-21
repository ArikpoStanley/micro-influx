import React from "react";

import { downloadIcon } from "@/helpers/svgs";

export default function DownloadReceiptBtn() {
  return (
    <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-white px-4 py-3 text-primary">
      <div>{downloadIcon()}</div>
      <p className="text-[12px] font-bold minDesktop:text-[16px]">
        Download Receipt
      </p>
    </button>
  );
}
