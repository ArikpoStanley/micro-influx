import React from "react";

import { HowProps } from "@/types";

export default function HowCard({ how }: { how: HowProps }) {
  return (
    <div className="flex lg:w-[400px] w-[246px] mx-auto flex-col items-center minDesktop:mx-0 minDesktop:items-start">
      <div className="mx-auto w-fit minDesktop:mx-0">{how.icon}</div>
      <h3 className="mb-1 mt-2 lg:text-[18px] text-[16px] font-medium text-primary midDesktop:text-xl">
        {how.title}
      </h3>
      <p className="lg:text-[16px] text-[14px] text-[#595959] midDesktop:text-[16px]">
        {how.description}
      </p>
    </div>
  );
}
