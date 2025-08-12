import React from "react";

import { downArrowIcon } from "../helpers/svgs";

export default function CategoryDropdownBtn() {
  return (
    <button className="flex items-center gap-4 rounded-lg bg-[#E7F5FF] px-3 py-1 font-medium">
      <p className="text-[13px] text-primary fold:text-base">Best Match</p>
      {downArrowIcon()}
    </button>
  );
}
