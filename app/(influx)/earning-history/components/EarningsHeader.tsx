// import { GrAdd } from "react-icons/gr";
// import { IoIosNotifications } from "react-icons/io";
import HamburgerTrigger from "@/components/HamburgerTrigger";
import SearchBar, { SearchBarMobile } from "@/components/SearchBar";

import ExportButton from "./ExportButton";

export default function EarningsHeader() {
  return (
    <div className="overflow-x-hidden">
      <header className="hidden justify-between overflow-x-hidden minDesktop:flex">
        <h3 className="page-header text-[18px] font-medium text-primary">
          History
        </h3>
        <SearchBar />
        <div>
          <ExportButton />
        </div>
      </header>

      {/* Mobile Header */}
      <header className="overflow-x-hidden pr-1">
        <div className="flex justify-between minDesktop:hidden">
          <div className='h-8 w-8 rounded-md bg-[url("/images/think.png")] bg-cover'></div>
          <h3 className="font-medium text-primary">Earning History</h3>
          <div className="flex items-center gap-4">
            {/* <GrAdd size={24} />
            <IoIosNotifications size={24} /> */}
            <HamburgerTrigger />
          </div>
        </div>
        <SearchBarMobile />
      </header>
    </div>
  );
}
