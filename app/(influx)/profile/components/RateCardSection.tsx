import React from "react";

import RateCard from "@/components/cards/RateCards";

export default function RateCardSection() {
  return (
    <div className="col-span-1 mx-0 my-2 bg-white px-2 md:-mx-5 minDesktop:mx-0 minDesktop:rounded-2xl minDesktop:py-4 minDesktop:shadow">
      <div className="mb-6 flex items-center justify-between border-b py-4">
        <h1 className="font-medium text-primary minDesktop:text-xl">
          My Rate Cards
        </h1>
      </div>
      <div className="flex flex-col gap-2 minDesktop:flex-row minDesktop:justify-center minDesktop:gap-4">
        <RateCard />
        <RateCard />
        <RateCard />
        <RateCard />
        <RateCard />
      </div>
    </div>
  );
}
