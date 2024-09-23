import React from "react";

import { HowProps } from "@/types";

export default function HowCard({ how }: { how: HowProps }) {
  return (
    <div className="mx-auto flex max-w-[270px] flex-col items-center minDesktop:mx-0 minDesktop:items-start">
      <div className="mx-auto w-fit minDesktop:mx-0">{how.icon}</div>
      <h3 className="mb-1 mt-2 text-lg font-normal text-primary midDesktop:text-xl">
        {how.title}
      </h3>
      <p className="text-sm font-thin text-whiteDarker midDesktop:text-[16px]">
        {how.description}
      </p>
    </div>
  );
}
