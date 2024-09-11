import SearchBar, { SearchBarMobile } from "@/components/SearchBar";
import { GrAdd } from "react-icons/gr";
import { IoIosNotifications } from "react-icons/io";
import {
  messageNotificationIcon,
  notificationIcon,
  plusIcon,
} from "@/helpers/svgs";
import React from "react";
import ExportButton from "./ExportButton";

export default function BrandHistoryHeader() {
  return (
    <div>
      <header className="hidden minDesktop:flex justify-between">
        <h3 className="text-primary text-[31px] font-medium page-header">Transaction History</h3>
        <SearchBar />
        <div>
          <ExportButton />
        </div>
      </header>

      {/* Mobile Header */}
      <header className="pr-1">
        <div className="minDesktop:hidden flex justify-between">
          <div className='rounded-md bg-[url("/images/think.png")] bg-cover h-8 w-8'></div>
          <h3 className="text-primary font-medium">Transaction History</h3>
          <div className="flex items-center gap-4">
          <GrAdd size={24} />
          <IoIosNotifications size={24}  />
          </div>
        </div>
        <SearchBarMobile />
      </header>
    </div>
  );
}
