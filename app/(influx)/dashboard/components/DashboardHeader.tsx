import Image from "next/image";
import React from "react";

import SearchBar, { SearchBarMobile } from "@/components/SearchBar";
import HeaderNotifBtns from "@/components/buttons/HeaderNotifBtns";
import Logo from "@/components/logo";
import { messageNotificationIcon, notificationIcon } from "@/helpers/svgs";

export default function DashboardHeader() {
  return (
    <div className="">
      <header className="hidden justify-between lg:flex">
        <h3 className="text-[18px] font-medium text-blueDarker">Dashboard</h3>
        <HeaderNotifBtns />
      </header>

      {/* Mobile Header */}
      <header className="pr-1">
        <div className="flex justify-between lg:hidden">
          <div className='h-8 w-8 rounded-md bg-[url("/images/think.png")] bg-cover'></div>
          <Logo />
          <button>{notificationIcon()}</button>
        </div>
        <SearchBarMobile />
      </header>
    </div>
  );
}
