import React from "react";

import { filterIcon } from "@/helpers/svgs";

export default function FilterBtn() {
  return (
    <button className="mt-2 flex h-[41px] items-center gap-2 rounded-lg bg-blueLight px-2 text-primary">
      <div>{filterIcon()}</div>
      <p>Filters</p>
    </button>
  );
}
