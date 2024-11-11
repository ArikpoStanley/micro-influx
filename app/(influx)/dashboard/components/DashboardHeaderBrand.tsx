import React from "react";

import { IoAdd } from "react-icons/io5";

import { SearchBarMobile } from "@/components/SearchBar";
import { Button } from "@/components/buttons";
import HeaderNotifBtns from "@/components/buttons/HeaderNotifBtns";
import Logo from "@/components/logo";
import { hamburgerMenu } from "@/helpers/svgs";

export default function DashboardHeaderBrand() {
  return (
    <div className="overflow-x-hidden relative max-w-full">
      <header className="hidden items-center justify-between lg:flex overflow-x-hidden">
        <p className="text-[18px] font-medium text-blueDarker">My Dashboard</p>
        <div className="flex items-center justify-center gap-4">
          <HeaderNotifBtns />
          <Button
            className=""
            leftIcon={<IoAdd className="size-6 text-white" />}
          >
            Create a New Campaign
          </Button>
        </div>
      </header>

      {/* Mobile Header */}
      <header className="pr-1">
        <div className="flex items-center justify-between lg:hidden">
          <div className='h-8 w-8 rounded-md bg-[url("/images/think.png")] bg-cover'></div>
          <Logo />
          <button>{hamburgerMenu()}</button>
        </div>
        <SearchBarMobile />
      </header>
    </div>
  );
}
