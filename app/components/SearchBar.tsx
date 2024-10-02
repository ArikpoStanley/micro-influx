import React from "react";

import { searchIcon } from "../helpers/svgs";

type Props = {
  placeholder?: string;
};

export default function SearchBar(props: Props) {
  return (
    <div className="hidden h-11 max-w-[450px] rounded-l-lg bg-[#E7F5FF] md:w-[450px] lg:h-[50px] minDesktop:flex minDesktop:max-w-[450px]">
      <input
        type="search"
        placeholder={props.placeholder ?? "Search Description"}
        className="h-full w-full rounded-lg bg-[#E7F5FF] px-4"
      />
      <button className="rounded-lg bg-primary p-4 text-white">
        {searchIcon()}
      </button>
    </div>
  );
}

export function SearchBar2(props: Props) {
  return (
    <div className="relative mt-2 hidden h-11 w-full rounded-lg bg-[#E7F5FF] minDesktop:block">
      <div className="absolute left-3 top-[55%] translate-y-[-50%] text-primary">
        {searchIcon()}
      </div>
      <input
        type="search"
        placeholder={props.placeholder ?? "Search Description"}
        className="h-full w-full rounded-lg bg-[#E7F5FF] pl-9 pr-2 placeholder:text-[13px] placeholder:font-medium placeholder:text-primary"
      />
    </div>
  );
}

export function SearchBarMobile() {
  return (
    <div className="relative mt-2 h-11 rounded-lg bg-[#E7F5FF] minDesktop:hidden">
      <div className="absolute left-3 top-[55%] translate-y-[-50%] text-primary">
        {searchIcon()}
      </div>
      <input
        type="search"
        placeholder="Search Campaigns"
        className="h-full w-full rounded-lg bg-[#E7F5FF] pl-9 placeholder:text-[13px] placeholder:font-medium placeholder:text-primary"
      />
    </div>
  );
}

export function SkillsSearchBar(props: Props) {
  return (
    <div className="flex h-[50px] rounded-lg border">
      <input
        type="search"
        placeholder={props.placeholder ?? "Search Description"}
        className="h-full w-full rounded-lg px-4"
      />
      <button className="rounded-lg bg-primary p-4 text-white">
        {searchIcon()}
      </button>
    </div>
  );
}
