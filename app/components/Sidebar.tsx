"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";

import { isRequiredPage } from "@/helpers";
import useScreenSize from "@/hooks/useScreenSize";
import { ROUTES } from "@/routes";
import { useUserStore } from "@/stores/userSlice.ts";

import { CampaignShortcuts } from "../data/dummyDatas";
import {
  campaignIcon,
  dropDownIcon,
  earningIcon,
  exploresIcon,
  homeIcon,
  messagesIcon,
  progressIcon,
  settingsIcon,
} from "../helpers/svgs";
import { SideButtonProps } from "../types";
import CampaignShortcut from "./CampaignShortcut";
import LinkTransition from "./LinkTransition";
import SideBarBtn from "./SideBarBtn";
import { Heading } from "./texts";

export default function Sidebar() {
  const pathName = usePathname();
  const router = useRouter();
  const currentPage = pathName.substring(1);

  const { width } = useScreenSize();
  const isSmallDevice = width < 1280;

  const userType = useUserStore((state) => state.userType);

  const handleLogout = () => {
    useUserStore.getState().reset();

    router.push(ROUTES.LOGIN);
  };

  const SidebarOptions: Record<string, SideButtonProps | null> = {
    dashboard: {
      name: "Dashboard",
      icon: homeIcon(),
      active: currentPage.startsWith("dashboard"),
      path: "/dashboard",
      hasVariant: true,
    },
    campaigns: {
      name: "Campaigns",
      icon: campaignIcon(),
      active:
        currentPage.startsWith("campaigns") ||
        isRequiredPage(pathName, "/campaigns"),
      path: "/campaigns",
      hasVariant: true,
    },
    messages: {
      name: "Messages",
      icon: messagesIcon(),
      active: currentPage.startsWith("messages"),
      path: "/messages",
      hasVariant: true,
    },
    explore:
      userType === "brand"
        ? {
            name: "Explore",
            icon: exploresIcon(),
            active: currentPage.startsWith("explore"),
            path: "/explore",
            hasVariant: true,
          }
        : null,
    transaction:
      userType === "brand"
        ? {
            name: "Transaction History",
            icon: earningIcon(),
            active: currentPage.startsWith("transaction-history"),
            path: "/transaction-history",
            hasVariant: true,
          }
        : {
            name: "Earning History",
            icon: earningIcon(),
            active: currentPage.startsWith("transaction-history"),
            path: "/transaction-history",
            hasVariant: true,
          },
    settings: {
      name: "Settings",
      icon: settingsIcon(),
      active: currentPage == "settings",
      path: `${isSmallDevice ? "/settings" : "/settings/account"}`,
      hasVariant: false,
    },
  };
  return (
    <aside className="chat hidden max-w-80 overflow-y-auto rounded-r-2xl border px-4 py-10 shadow scrollbar-none minDesktop:block minDesktop:max-h-screen minDesktop:rounded-none minDesktop:p-10">
      <div>
        <a href="/">
          <Heading className="text-[18px] font-bold">Micro-Influx</Heading>
        </a>
        <div className="relative mt-6 flex">
          <Image
            src="/images/Profile.png"
            height={48}
            width={48}
            className="rounded-[10px]"
            alt="User Avatar"
          />
          <div>
            <h5 className="text-[16px] font-bold leading-7 text-[#053559] minDesktop:text-[20px]">
              Olivia Jacobs
            </h5>
            <p className="text-[1rem] leading-7">Lifestyle Influencer</p>
          </div>
          <LinkTransition
            href="/profile/brand"
            className="absolute right-0 top-2"
          >
            {dropDownIcon()}
          </LinkTransition>
        </div>
      </div>

      {/* Pages */}
      <div className="mt-6">
        {Object.values(SidebarOptions)
          .filter((option): option is SideButtonProps => option !== null)
          .map((option, idx) => (
            <SideBarBtn option={option} key={idx} />
          ))}
      </div>

      {/* Profile Information */}
      {currentPage.startsWith("profile") ? (
        <div className="my-20"></div>
      ) : (
        <div className="my-12 flex flex-col items-center justify-center gap-y-2 rounded-lg bg-[#E7F5FF] p-4">
          {progressIcon()}
          <h5 className="text-[0.8125rem] font-bold text-primary minDesktop:text-[16px]">
            Profile Information
          </h5>
          <p className="text-center text-[0.625rem] text-[#737373] minDesktop:text-[0.75rem]">
            Enhance your chances of selection by completing your profile – a
            fully detailed profile attracts more opportunities!
          </p>
          <button className="mt-3 w-full rounded-md bg-primary py-2 text-center text-[0.625rem] font-medium text-white minDesktop:text-[0.75rem]">
            Complete my Profile
          </button>
        </div>
      )}

      {/* Campaign Shortcuts */}
      <div>
        <div className="mb-5 flex justify-between">
          <h6 className="text-[0.8125rem] font-medium minDesktop:text-[1rem]">
            Campaign Shortcuts
          </h6>
          <button className="rounded-[0.25rem] bg-[#E7F5FF] px-2 py-1 text-[0.625rem] font-medium text-primary">
            View All
          </button>
        </div>
        {CampaignShortcuts.map((campaign, idx) => (
          <CampaignShortcut campaign={campaign} key={idx} />
        ))}
      </div>

      <button
        onClick={handleLogout}
        className="ml-2 mt-12 flex items-center gap-2 pb-14 text-[0.8125rem] font-medium text-[#FF2121] minDesktop:text-[16px]"
      >
        <Image
          src="/svgs/logout-btn.svg"
          height={18}
          width={20}
          aria-label="Logout icon"
          alt=""
        />
        Log Out
      </button>
    </aside>
  );
}
