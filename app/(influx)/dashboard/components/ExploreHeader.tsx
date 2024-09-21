import React from "react";

import SearchBar from "@/components/SearchBar";

import SearchResult from "./SearchResult";

export default function ExploreHeader() {
  return (
    <div>
      <div className="flex items-center justify-between">
        <h4 className="text-[18px] font-medium text-blueDarker">
          Explore Campaigns
        </h4>
        <SearchBar />
      </div>
      <SearchResult />
    </div>
  );
}
