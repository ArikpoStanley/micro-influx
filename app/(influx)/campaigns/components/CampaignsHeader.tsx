import React from "react";

import SearchBar, { SearchBarMobile } from "@/components/SearchBar";
import HeaderNotifBtns, {
  HeaderNotifBtnsMobile,
} from "@/components/buttons/HeaderNotifBtns";
import {
  messageNotificationIcon,
  notificationIcon,
  plusIcon,
} from "@/helpers/svgs";

export default function CampaignsHeader() {
  return (
    <div>
      <header className="hidden justify-between minDesktop:flex">
        <h3 className="page-header text-[31px] font-medium text-primary">
          Campaigns
        </h3>
        <SearchBar />
        <HeaderNotifBtns />
      </header>

      {/* Mobile Header */}
      <header className="pr-1">
        <div className="flex justify-between minDesktop:hidden">
          <div className='h-8 w-8 rounded-md bg-[url("/images/think.png")] bg-cover'></div>
          <h3 className="font-medium text-primary">Campaigns</h3>
          <HeaderNotifBtns />
        </div>
        <SearchBarMobile />
      </header>
    </div>
  );
}
