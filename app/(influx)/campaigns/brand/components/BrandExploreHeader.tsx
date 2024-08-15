import { SearchBarMobile } from "@/components/SearchBar";
import SearchResult from "@/(influx)/dashboard/components/SearchResult";
import { linkIcon } from "@/helpers/svgs";
import React from "react";

export default function BrandExploreHeader() {
  return (
    <div>
      <div className="flex justify-between items-center">
        <h4 className="minDesktop:text-[31px] text-primary font-medium">
          Submitted Applications (437)
        </h4>
        <button className="flex  items-center gap-1 fold:gap-2 text-[8px] fold:text-[10px] minDesktop:text-base text-blueNormal">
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
