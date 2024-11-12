import React from "react";

// import { GrAdd } from "react-icons/gr";
// import { IoIosNotifications } from "react-icons/io";
import {hamburgerMenu} from "@/helpers/svgs";

import SearchBar, { SearchBarMobile } from "@/components/SearchBar";

import ExportButton from "./ExportButton";

export default function BrandHistoryHeader() {
  return (
    <div>
      <header className="hidden justify-between minDesktop:flex">
        <h3 className="page-header text-[31px] font-medium text-primary">
          Transaction History
        </h3>
        <SearchBar />
        <div>
          <ExportButton />
        </div>
      </header>

      {/* Mobile Header */}
      <header className="pr-1">
        <div className="flex justify-between minDesktop:hidden">
          <div className='h-8 w-8 rounded-md bg-[url("/images/think.png")] bg-cover'></div>
          <h3 className="font-medium text-primary">Transaction History</h3>
          <div className="flex items-center gap-4">
            {/* <GrAdd size={24} />
            <IoIosNotifications size={24} /> */}
            <button>{hamburgerMenu()}</button>
          </div>
        </div>
        <SearchBarMobile />
      </header>
    </div>
  );
}
