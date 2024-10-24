import React from "react";

import ActiveAccountCard from "@/components/cards/ActiveAccountCard";
import Badge from "@/components/texts/Badge";

export default function ActiveAccount() {
  return (
    <div className="col-span-1 mx-0 my-2 bg-white px-2 md:-mx-5 minDesktop:mx-0 minDesktop:rounded-2xl minDesktop:py-4 minDesktop:shadow">
      <div className="mb-6 flex items-center justify-between gap-10 border-b py-4">
        <h1 className="whitespace-nowrap text-[16px] font-medium text-primary minDesktop:text-xl">
          Active Account
        </h1>
        <Badge
          variant="blueDarker"
          className="whitespace-nowrap py-2 text-[14px] minDesktop:hidden"
        >
          View Audience Demography
        </Badge>
      </div>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((item: number) => (
        <ActiveAccountCard key={item} />
      ))}
    </div>
  );
}
