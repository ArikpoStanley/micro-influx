import SearchBar from "@/components/SearchBar";

import SearchResult from "./SearchResult";

export default function ExploreHeader() {
  return (
    <div className="">
      <div className="flex items-center justify-between">
        <h4 className="text-[1.125rem] font-medium leading-[1.35rem] text-blueDarker">
          Explore Campaigns
        </h4>
        <SearchBar />
      </div>

      <SearchResult />
    </div>
  );
}
