import React from "react";

import SearchResult from "@/(influx)/dashboard/components/SearchResult";
import { SearchBarMobile } from "@/components/SearchBar";
import { linkIcon } from "@/helpers/svgs";

export default function BrandExploreHeader() {
  return (
    <div>
      <div className="flex items-center justify-between">
        <h4 className="font-medium text-primary minDesktop:text-[31px]">
          Submitted Applications (437)
        </h4>
        <button className="flex items-center gap-1 text-[8px] text-blueNormal fold:gap-2 fold:text-[10px] minDesktop:text-base">
          <p>10 Approved Applications</p>
          <div>{linkIcon()}</div>
        </button>
      </div>
      <div className="hidden">
        <SearchBarMobile />
      </div>
      <div className="h-full">
        <SearchResult userType="brand" />
      </div>
    </div>
  );
}
