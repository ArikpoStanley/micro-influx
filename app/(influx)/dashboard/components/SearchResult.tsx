import React from "react";

import CategoryDropdownBtn from "@/components/CategoryDropdownBtn";
import { SearchBar2 } from "@/components/SearchBar";
import FilterBtn from "@/components/buttons/FilterBtn";
import { gridIcon, tilesIcon } from "@/helpers/svgs";
import { ViewStoreType } from "@/stores/dashboardSlice";
import { useGlobalStore } from "@/stores/globalStore";

type Props = {
  userType?: "brand" | "influencer";
};

export default function SearchResult(props: Props) {
  const { view, setView } = useGlobalStore((state) => ({
    view: state.view,
    setView: state.setView,
  }));

  return (
    <div className="my-4 flex items-center justify-between">
      {props.userType === "brand" ? (
        <div className="hidden h-full w-1/2 items-center gap-4 minDesktop:flex">
          <SearchBar2 />
          <FilterBtn />
        </div>
      ) : (
        <div className="text-base font-normal text-navyBlueNormal">
          Search Results{" "}
          <span className="font-medium text-blueDarker">432 Blog Posts</span>{" "}
          Campaigns
        </div>
      )}
      <div className="flex items-center gap-4">
        <div className="hidden items-center justify-between gap-2 minDesktop:flex">
          <p className="text-[13px] fold:text-base">Sort by:</p>
          <CategoryDropdownBtn />
        </div>
        <div className="hidden items-center justify-between minDesktop:flex">
          <button
            onClick={() => setView("grid")}
            className={`rounded-lg p-[6px] ${view === "grid" ? "bg-[#DBF0FF]" : ""}`}
          >
            {gridIcon()}
          </button>
          <button
            onClick={() => setView("list")}
            className={`rounded-lg p-[6px] ${view === "list" ? "bg-[#DBF0FF]" : ""}`}
          >
            {tilesIcon()}
          </button>
        </div>
      </div>
    </div>
  );
}
